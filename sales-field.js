/* Tafaal Sales Package 2: Field Roadmap, Street Add (3 modes), Voice Recorder + Auto-Transcribe,
   Bulk CSV Import, Admin Handoff Sharing, Follow-up Drafts, and Offline IndexedDB Queue */
(function () {
  'use strict';

  const DB_NAME = 'tafaal_sales_offline_v1';
  let idbPromise = null;

  function openIDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('bundle')) db.createObjectStore('bundle', { keyPath: 'user_id' });
        if (!db.objectStoreNames.contains('queue')) db.createObjectStore('queue', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return idbPromise;
  }

  async function idbPut(store, val) {
    const db = await openIDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(val);
      tx.oncomplete = () => res(true);
      tx.onerror = () => rej(tx.error);
    });
  }

  async function idbGet(store, key) {
    const db = await openIDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readonly');
      const r = tx.objectStore(store).get(key);
      r.onsuccess = () => res(r.result || null);
      r.onerror = () => rej(r.error);
    });
  }

  async function idbAll(store) {
    const db = await openIDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readonly');
      const r = tx.objectStore(store).getAll();
      r.onsuccess = () => res(r.result || []);
      r.onerror = () => rej(r.error);
    });
  }

  async function idbDel(store, key) {
    const db = await openIDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(key);
      tx.oncomplete = () => res(true);
      tx.onerror = () => rej(tx.error);
    });
  }

  const DRAFTS = [
    { key: 'after_demo', label: 'بعد العرض (فيديو الامتحانات)', text: 'اتفضل يا مستر، ده شرح إنشاء الامتحان اللي اتفقنا عليه. تحب نطبقه على درس أنهي صف؟' },
    { key: 'no_reg_3d', label: 'بعد 3 أيام بلا تسجيل', text: 'تحب نفتح درس من صفك سوا في عشر دقايق؟ أنهي وقت يناسبك؟' },
    { key: 'first_lesson', label: 'مساعدة في أول درس', text: 'نبدأ سوا بالدرس اللي هتشرحه الحصة الجاية؟' },
    { key: 'first_group', label: 'إنشاء أول مجموعة', text: 'تحب أوريك إزاي تجرّب أول مجموعة بخطوات بسيطة؟' },
    { key: 'school_summary', label: 'ملخص للمدرسة (للمشرف)', text: 'اتفضل ملخص سريع من صفحة واحدة عن تفاعَل تقدر تمرره لمشرف الإنجليزي، وقولّي أنسب وقت نعمل عرض 10 دقايق.' },
  ];

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const notify = (m, err) => (typeof window.toast === 'function' ? window.toast(m, !!err) : alert(m));

  /* ---------- Voice Recorder Widget (MediaRecorder) ---------- */
  function createVoiceRecorder(container) {
    let recorder = null, chunks = [], blob = null, mime = 'audio/webm', timer = null, secs = 0;
    container.innerHTML = `
      <div class="s-voice-box">
        <button type="button" class="btn sm" data-vrec>🎙️ تسجيل Voice Note</button>
        <button type="button" class="btn danger sm" data-vstop hidden>⏹ إيقاف (<span data-vsec>0</span>ث)</button>
        <button type="button" class="btn ghost sm" data-vclr hidden>مسح</button>
        <audio controls data-vplay hidden style="width:100%;margin-top:8px;height:36px"></audio>
      </div>
    `;
    const bRec = container.querySelector('[data-vrec]');
    const bStop = container.querySelector('[data-vstop]');
    const bClr = container.querySelector('[data-vclr]');
    const sSec = container.querySelector('[data-vsec]');
    const audio = container.querySelector('[data-vplay]');

    bRec.onclick = async () => {
      if (!navigator.mediaDevices?.getUserMedia) return notify('التسجيل الصوتي غير مدعوم في هذا المتصفح', true);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm'
          : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : 'audio/webm');
        recorder = new MediaRecorder(stream, { mimeType: mime });
        chunks = []; secs = 0;
        recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
        recorder.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          blob = new Blob(chunks, { type: mime });
          audio.src = URL.createObjectURL(blob);
          audio.hidden = false; bClr.hidden = false;
        };
        recorder.start();
        bRec.hidden = true; bStop.hidden = false;
        timer = setInterval(() => { secs++; sSec.textContent = String(secs); }, 1000);
      } catch {
        notify('يرجى السماح بصلاحية الميكروفون', true);
      }
    };
    bStop.onclick = () => {
      clearInterval(timer);
      if (recorder && recorder.state !== 'inactive') recorder.stop();
      bStop.hidden = true; bRec.hidden = false;
    };
    bClr.onclick = () => {
      blob = null; audio.hidden = true; audio.src = ''; bClr.hidden = true;
    };
    return { getBlob: () => blob, getMime: () => mime };
  }

  async function uploadVoiceAndTranscribe(sb, oppId, activityId, blob, mime) {
    if (!blob || !oppId) return null;
    const ext = (mime || '').includes('mp4') ? 'm4a' : 'webm';
    const path = `${oppId}/${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await sb.storage.from('sales-voice').upload(path, blob, { contentType: mime || 'audio/webm', upsert: false });
    if (upErr) throw upErr;
    const { data: att, error: attErr } = await sb.rpc('sales_attach_voice', {
      p_opp: oppId, p_voice_path: path, p_activity: activityId || null, p_summary: null,
    });
    if (attErr) throw attErr;
    // Trigger Edge Function asynchronously for auto-transcription (fails gracefully if not deployed)
    const actId = att?.activity_id || activityId;
    if (actId) {
      sb.functions.invoke('transcribe', { body: { activity_id: actId, voice_path: path, mime_type: mime } }).catch(() => {});
    }
    return path;
  }

  /* ---------- Offline Queue + Auto-Sync ---------- */
  async function enqueueOffline(userId, item) {
    await idbPut('queue', { id: item.client_id || crypto.randomUUID(), user_id: userId, created_at: Date.now(), ...item });
  }

  async function getPendingCount(userId) {
    const all = await idbAll('queue');
    return all.filter(x => x.user_id === userId).length;
  }

  async function syncQueue(sb, userId) {
    if (!navigator.onLine || !sb || !userId) return { synced: 0, remaining: await getPendingCount(userId) };
    const items = (await idbAll('queue')).filter(x => x.user_id === userId).sort((a, b) => a.created_at - b.created_at);
    let synced = 0;
    for (const it of items) {
      try {
        let voicePath = null;
        if (it.voice_blob && it.opp_id) {
          const ext = (it.voice_mime || '').includes('mp4') ? 'm4a' : 'webm';
          voicePath = `${it.opp_id}/${it.id}.${ext}`;
          await sb.storage.from('sales-voice').upload(voicePath, it.voice_blob, { contentType: it.voice_mime || 'audio/webm', upsert: true });
        }
        let actId = null;
        if (it.op === 'stop_action') {
          const payload = { ...it.payload, client_id: it.id, voice_path: voicePath || it.payload.voice_path || null };
          const { data, error } = await sb.rpc('sales_stop_action', { p_stop: it.stop_id, p_action: it.action, p: payload });
          if (error) throw error;
          actId = data?.activity_id;
        } else if (it.op === 'add_place') {
          const payload = { ...it.payload, client_id: it.id, voice_path: voicePath || null };
          const { data, error } = await sb.rpc('sales_add_place_street', { p: payload });
          if (error) throw error;
          actId = data?.activity_id;
          if (it.voice_blob && !voicePath && data?.opp_id) {
            voicePath = await uploadVoiceAndTranscribe(sb, data.opp_id, actId, it.voice_blob, it.voice_mime);
          }
        }
        if (voicePath && actId) {
          sb.functions.invoke('transcribe', { body: { activity_id: actId, voice_path: voicePath, mime_type: it.voice_mime } }).catch(() => {});
        }
        await idbDel('queue', it.id);
        synced++;
      } catch (e) {
        console.warn('Offline sync retry later:', it.id, e);
      }
    }
    const remaining = await getPendingCount(userId);
    if (synced > 0) notify(`تمت مزامنة ${synced} عملية ميدانية أوتوماتيك ✓`);
    return { synced, remaining };
  }

  async function prepareOffline(sb, userId) {
    const { data, error } = await sb.rpc('sales_offline_bundle', {});
    if (error) return notify(error.message, true);
    await idbPut('bundle', { user_id: userId, data, saved_at: new Date().toISOString() });
    notify('✓ جاهز للعمل بدون نت (تم حفظ جولتك وبياناتك محليًا)');
    return data;
  }

  /* ---------- Field Roadmap Tab Renderer ("جولتي") ---------- */
  async function renderFieldTab(box, ctx) {
    const { sb, me, dlgEl, closeDlg, rerender } = ctx;
    const online = navigator.onLine;
    const pending = await getPendingCount(me.id);
    let tripData = null;

    if (online) {
      const today = new Date().toISOString().slice(0, 10);
      const { data: tr } = await sb.from('sales_field_trips').select('id').eq('user_id', me.id).eq('trip_date', today).maybeSingle();
      if (tr?.id) {
        const { data } = await sb.rpc('sales_trip_report', { p_trip: tr.id });
        tripData = data;
      }
    } else {
      const cached = await idbGet('bundle', me.id);
      tripData = cached?.data?.trip || null;
    }

    const stops = tripData?.stops || [];
    const rep = tripData?.report || null;
    const trip = tripData?.trip || null;
    const morning = stops.filter(s => s.stop_kind === 'fixed' || s.window_slot === 'morning');
    const afternoon = stops.filter(s => s.stop_kind !== 'fixed' && s.window_slot !== 'morning');

    const renderStop = s => `
      <div class="s-card">
        <div class="s-card-head">
          <span class="s-card-title">${s.sort_order}. ${esc(s.org_name)} ${s.is_extra ? '<span class="s-pill info">إضافية</span>' : ''}</span>
          <span>
            ${s.stop_kind === 'fixed' ? '<span class="s-pill warn">موعد ثابت</span>' : ''}
            ${s.needs_location ? '<span class="s-pill score-lo">ناقص موقع</span>' : ''}
            <span class="s-pill ${s.status === 'done' ? 'score-hi' : s.status === 'rolled_over' ? 'score-lo' : 'info'}">${esc(s.status)}</span>
          </span>
        </div>
        <div class="s-card-meta">
          ${s.est_leg_km != null ? `<span>📍 ${s.est_leg_km} كم</span>` : ''}
          ${s.address ? `<span>· ${esc(s.address)}</span>` : ''}
          ${s.area ? `<span>· ${esc(s.area)}</span>` : ''}
        </div>
        <div class="s-card-btns">
          ${s.maps_url ? `<a class="btn ghost sm" href="${esc(s.maps_url)}" target="_blank" rel="noopener">🗺️ اتجاهات</a>` : ''}
          ${s.org_id ? `<button class="btn ghost sm" data-pin="${s.org_id}">📍 تثبيت موقعي هنا</button>` : ''}
          ${s.status === 'planned' ? `<button class="btn ghost sm" data-sa="${s.stop_id}|arrive">✓ وصلت</button>` : ''}
          ${['planned', 'arrived'].includes(s.status) ? `<button class="btn ok sm" data-slog="${s.stop_id}">🎙️ إنهاء وتسجيل</button>` : ''}
          ${['planned', 'arrived'].includes(s.status) ? `<button class="btn warn sm" data-sa="${s.stop_id}|closed_entry">مغلق / تعذّر</button>` : ''}
          ${s.status === 'rolled_over' ? `<button class="btn ok sm" data-siv="${s.stop_id}">✓ أنا زرتها</button>` : ''}
        </div>
      </div>`;

    box.innerHTML = `
      <div class="s-panel">
        <div class="s-card-head" style="margin-bottom:10px">
          <h3 style="margin:0">🗺️ خطط جولتي (Roadmap)</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="s-pill ${online ? 'score-hi' : 'score-lo'}">${online ? '● متصل' : '● بدون نت'}</span>
            ${pending ? `<button class="btn sm warn" id="fSyncNow">مزامنة (${pending})</button>` : ''}
            <button class="btn ghost sm" id="fPrepOff">📥 جهّز يومي بدون نت</button>
            <button class="btn sm" id="fAddStreet">+ إضافة مكان</button>
          </div>
        </div>
        <div class="s-filters">
          <input id="fArea" placeholder="المنطقة (مثلاً: المرج / مصر الجديدة)" value="${esc(trip?.area || '')}">
          <input id="fMax" type="number" min="1" max="20" value="${trip?.max_visits || 6}" style="width:90px" title="أقصى عدد زيارات">
          <button class="btn sm" id="fPlanBtn">⚡ رتب الجولة من موقعي</button>
          <button class="btn ghost sm" id="fDraftsBtn">📋 مسودات الردود</button>
        </div>
      </div>

      ${stops.length ? `
        ${morning.length ? `<div class="s-panel"><h3>🏫 أولاً: المواعيد الثابتة والمدارس (الصبح)</h3>${morning.map(renderStop).join('')}</div>` : ''}
        ${afternoon.length ? `<div class="s-panel"><h3>🏢 ثانياً: السناتر (بعد الظهر)</h3>${afternoon.map(renderStop).join('')}</div>` : ''}
      ` : `<div class="s-panel"><div class="s-empty">اكتب المنطقة واضغط «رتب الجولة من موقعي» لبناء خط السير بالأقرب فالأقرب.</div></div>`}

      ${rep ? `
        <div class="s-panel">
          <h3>📊 تقرير نهاية اليوم</h3>
          <div class="s-stats">
            <div class="s-stat"><b>${rep.done_planned}/${rep.planned}</b><small>منفّذ من الخطة</small></div>
            <div class="s-stat"><b>${rep.extra_visits}</b><small>زيارات إضافية (مستقلة)</small></div>
            <div class="s-stat"><b>${rep.discovered_places}</b><small>أماكن مكتشفة لبعدين</small></div>
            <div class="s-stat"><b>${rep.skipped_or_closed}</b><small>مغلق / تخطّي</small></div>
            <div class="s-stat"><b>${rep.rolled_over}</b><small>مرحّل</small></div>
          </div>
        </div>` : ''}
    `;

    const syncBtn = box.querySelector('#fSyncNow');
    if (syncBtn) syncBtn.onclick = async () => { await syncQueue(sb, me.id); rerender(); };
    box.querySelector('#fPrepOff').onclick = () => prepareOffline(sb, me.id);
    box.querySelector('#fAddStreet').onclick = () => openStreetAddDialog(ctx, trip?.id || null, trip?.area || '');
    box.querySelector('#fDraftsBtn').onclick = () => openDraftsDialog(dlgEl, closeDlg);

    box.querySelector('#fPlanBtn').onclick = () => {
      if (!navigator.onLine) return notify('تخطيط جولة جديدة يحتاج إنترنت (أو استخدم النسخة المحفوظة)', true);
      const area = box.querySelector('#fArea').value.trim();
      const max = Number(box.querySelector('#fMax').value || 6);
      const runPlan = async (lat, lng) => {
        const { error } = await sb.rpc('sales_plan_trip', {
          p: { area: area || null, start_lat: lat, start_lng: lng, max_visits: max },
        });
        if (error) return notify(error.message, true);
        notify('تم ترتيب خط السير بنجاح ✓');
        rerender();
      };
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          pos => runPlan(pos.coords.latitude, pos.coords.longitude),
          () => runPlan(null, null),
          { timeout: 6000 }
        );
      } else runPlan(null, null);
    };

    box.querySelectorAll('[data-pin]').forEach(b => b.onclick = () => {
      if (!navigator.geolocation) return notify('GPS غير متاح', true);
      navigator.geolocation.getCurrentPosition(async pos => {
        const { error } = await sb.rpc('sales_org_set_location', {
          p_org: b.dataset.pin, p_lat: pos.coords.latitude, p_lng: pos.coords.longitude, p_accuracy: 'gps_door',
        });
        if (error) return notify(error.message, true);
        notify('تم تثبيت إحداثيات الباب للأبد ✓'); rerender();
      }, () => notify('يرجى تفعيل صلاحية الموقع', true));
    });

    box.querySelectorAll('[data-sa]').forEach(b => b.onclick = async () => {
      const [stopId, act] = b.dataset.sa.split('|');
      const cid = crypto.randomUUID();
      if (!navigator.onLine) {
        await enqueueOffline(me.id, { op: 'stop_action', client_id: cid, stop_id: stopId, action: act, payload: {} });
        notify('محفوظ محليًا — سيُرفع عند عودة النت'); return rerender();
      }
      const { error } = await sb.rpc('sales_stop_action', { p_stop: stopId, p_action: act, p: { client_id: cid } });
      if (error) return notify(error.message, true);
      notify('تم التحديث ✓'); rerender();
    });

    box.querySelectorAll('[data-slog]').forEach(b => b.onclick = () => {
      const st = stops.find(x => x.stop_id === b.dataset.slog);
      if (st) openStopLogDialog(ctx, st, 'done');
    });
    box.querySelectorAll('[data-siv]').forEach(b => b.onclick = () => {
      const st = stops.find(x => x.stop_id === b.dataset.siv);
      if (st) openStopLogDialog(ctx, st, 'i_visited');
    });
  }

  function openStopLogDialog(ctx, stop, action) {
    const { sb, me, dlgEl, closeDlg, rerender } = ctx;
    const dlg = dlgEl();
    const cid = crypto.randomUUID();
    dlg.innerHTML = `
      <div class="sd-head"><h3>🎙️ تسجيل زيارة: ${esc(stop.org_name)}</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <p style="font-size:13px;color:var(--muted);margin-top:0">سجّل Voice Note باللي حصل (مين قابلت، إيه الاعتراض، والخطوة الجاية) والنظام هيفرّغه ويطلّع كل البيانات أوتوماتيك.</p>
        <div id="slVoice"></div>
        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--muted)">تعديل أو كتابة يدوية (اختياري)</summary>
          <label>النتيجة</label>
          <select id="slOut">
            <option value="visited">تمت الزيارة بنجاح</option>
            <option value="agreed_time">اتفقنا على موعد</option>
            <option value="closed_entry">مغلق / تعذّر الدخول</option>
          </select>
          <label>ملخص نصي (اختياري)</label>
          <textarea id="slSum" rows="2"></textarea>
          <div class="sd-grid">
            <div><label>الاعتراض (اختياري)</label><input id="slObj"></div>
            <div><label>الوعد / الخطوة الجاية (اختياري)</label><input id="slProm"></div>
          </div>
        </details>
        <div class="sd-foot">
          <button class="btn ghost" data-x>إلغاء</button>
          <button class="btn ok" id="slSave">حفظ الزيارة</button>
        </div>
      </div>
    `;
    const vr = createVoiceRecorder(dlg.querySelector('#slVoice'));
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#slSave').onclick = async () => {
      const blob = vr.getBlob();
      const payload = {
        client_id: cid,
        outcome: dlg.querySelector('#slOut').value,
        summary: dlg.querySelector('#slSum').value.trim(),
        objection: dlg.querySelector('#slObj').value.trim(),
        promised: dlg.querySelector('#slProm').value.trim(),
      };
      if (!navigator.onLine) {
        await enqueueOffline(me.id, {
          op: 'stop_action', client_id: cid, stop_id: stop.stop_id, opp_id: stop.opp_id,
          action, payload, voice_blob: blob, voice_mime: vr.getMime(),
        });
        notify('✓ محفوظ محليًا (مع الصوت) — سيُرفع ويتفرّغ عند عودة النت');
        closeDlg(); return rerender();
      }
      const { data, error } = await sb.rpc('sales_stop_action', { p_stop: stop.stop_id, p_action: action, p: payload });
      if (error) return notify(error.message, true);
      if (blob && stop.opp_id) {
        try {
          await uploadVoiceAndTranscribe(sb, stop.opp_id, data?.activity_id, blob, vr.getMime());
        } catch (e) { notify('تم حفظ الزيارة ولكن تعذّر رفع الصوت: ' + e.message, true); }
      }
      notify('تم تسجيل الزيارة ✓'); closeDlg(); rerender();
    };
    dlg.showModal();
  }

  function openStreetAddDialog(ctx, tripId, defaultArea) {
    const { sb, me, dlgEl, closeDlg, rerender } = ctx;
    const dlg = dlgEl();
    let coords = {};
    dlg.innerHTML = `
      <div class="sd-head"><h3>+ إضافة مكان من الشارع</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <div class="sd-grid">
          <div><label>اسم المدرسة / السنتر *</label><input id="saName"></div>
          <div><label>النوع</label><select id="saKind"><option value="school">مدرسة</option><option value="center">سنتر</option></select></div>
          <div><label>المنطقة</label><input id="saArea" value="${esc(defaultArea)}"></div>
          <div><label>علامة مميزة / عنوان</label><input id="saAddr"></div>
        </div>
        <div style="margin:10px 0"><button type="button" class="btn ghost sm" id="saGps">📍 التقاط موقعي الحالي (باب المكان)</button> <span id="saGpsTxt" style="font-size:12px;color:var(--muted)"></span></div>
        <label>ماذا تريد أن تفعل الآن؟</label>
        <select id="saMode">
          <option value="save_later">احفظها لبعدين (تظهر في الجولة القادمة دون احتساب زيارة اليوم)</option>
          <option value="visit_now">أزورها الآن (أضفها كمحطة إضافية في جولتي)</option>
          <option value="visited_already">زرتها بالفعل (سجّل النتيجة كزيارة إضافية)</option>
        </select>
        <div id="saVisitedExtra" hidden>
          <label>Voice Note للزيارة 🎙️</label>
          <div id="saVoice"></div>
          <label>ملخص قصير</label>
          <textarea id="saSum" rows="2"></textarea>
        </div>
        <div class="sd-foot">
          <button class="btn ghost" data-x>إلغاء</button>
          <button class="btn" id="saSave">حفظ المكان</button>
        </div>
      </div>
    `;
    const vr = createVoiceRecorder(dlg.querySelector('#saVoice'));
    dlg.querySelector('#saMode').onchange = e => { dlg.querySelector('#saVisitedExtra').hidden = e.target.value !== 'visited_already'; };
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#saGps').onclick = () => {
      if (!navigator.geolocation) return notify('GPS غير متاح', true);
      navigator.geolocation.getCurrentPosition(p => {
        coords = { lat: p.coords.latitude, lng: p.coords.longitude };
        dlg.querySelector('#saGpsTxt').textContent = `✓ ${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`;
      }, () => notify('تعذّر تحديد الموقع', true));
    };
    dlg.querySelector('#saSave').onclick = async () => {
      const name = dlg.querySelector('#saName').value.trim();
      if (!name) return notify('اكتب اسم المكان', true);
      const cid = crypto.randomUUID();
      const payload = {
        client_id: cid, name, kind: dlg.querySelector('#saKind').value,
        area: dlg.querySelector('#saArea').value.trim(),
        address: dlg.querySelector('#saAddr').value.trim(),
        mode: dlg.querySelector('#saMode').value,
        trip_id: tripId,
        summary: dlg.querySelector('#saSum').value.trim(),
        ...coords,
      };
      const blob = vr.getBlob();
      if (!navigator.onLine) {
        await enqueueOffline(me.id, { op: 'add_place', client_id: cid, payload, voice_blob: blob, voice_mime: vr.getMime() });
        notify('✓ محفوظ محليًا — سيُرفع عند عودة النت'); closeDlg(); return rerender();
      }
      const { data, error } = await sb.rpc('sales_add_place_street', { p: payload });
      if (error) return notify(error.message, true);
      if (blob && data?.opp_id) {
        await uploadVoiceAndTranscribe(sb, data.opp_id, data.activity_id, blob, vr.getMime()).catch(() => {});
      }
      notify('تم حفظ المكان بنجاح ✓'); closeDlg(); rerender();
    };
    dlg.showModal();
  }

  /* ---------- Multi-Format Universal Bulk Import (XLSX, CSV, TSV, JSON — Linkia English + Arabic) ---------- */
  const COL_MAP = {
    'name': 'name', 'full name': 'name', 'full_name': 'name', 'contact name': 'name', 'contact': 'name', 'lead name': 'name',
    'الاسم': 'name', 'اسم المكان': 'name', 'الجهة': 'name', 'اسم المدرسة': 'name', 'اسم السنتر': 'name', 'اسم العميل': 'name',
    'kind': 'kind', 'type': 'kind', 'entity type': 'kind', 'lead type': 'kind', 'النوع': 'kind',
    'stage': 'stage', 'pipeline stage': 'stage', 'status': 'stage', 'stage name': 'stage', 'المرحلة': 'stage',
    'stage_key': 'stage_key', 'stage key': 'stage_key', 'internal key': 'stage_key',
    'area': 'area', 'city': 'area', 'region': 'area', 'district': 'area', 'location': 'area', 'المنطقة': 'area', 'الحي': 'area',
    'address': 'address', 'street': 'address', 'العنوان': 'address',
    'lat': 'lat', 'latitude': 'lat', 'خط العرض': 'lat',
    'lng': 'lng', 'lon': 'lng', 'longitude': 'lng', 'خط الطول': 'lng',
    'phone': 'phone', 'phone number': 'phone', 'mobile': 'phone', 'tel': 'phone', 'الهاتف': 'phone', 'التليفون': 'phone', 'موبايل': 'phone', 'رقم': 'phone',
    'whatsapp': 'whatsapp', 'واتساب': 'whatsapp',
    'email': 'email', 'e-mail': 'email', 'الايميل': 'email',
    'source': 'source', 'first source': 'source', 'lead source': 'source', 'المصدر': 'source',
    'channel': 'channel', 'القناة': 'channel',
    'campaign': 'campaign', 'ad': 'campaign', 'الحملة': 'campaign',
    'tags': 'tags', 'tag': 'tags', 'labels': 'tags', 'الوسوم': 'tags',
    'notes': 'notes', 'note': 'notes', 'summary': 'notes', 'ملاحظات': 'notes',
    'opted_out': 'opted_out', 'opted out': 'opted_out', 'unsubscribed': 'opted_out', 'انسحاب': 'opted_out',
    'expected_students': 'expected_students', 'students': 'expected_students', 'students count': 'expected_students', 'عدد الطلاب': 'expected_students',
    'id': 'external_id', 'contact id': 'external_id', 'conversation id': 'external_id', 'external_id': 'external_id', 'lead id': 'external_id',
  };

  function normRow(raw) {
    const out = {};
    const extra = {};
    for (const [k, v] of Object.entries(raw || {})) {
      const cleanK = String(k).trim().toLowerCase();
      const mapped = COL_MAP[cleanK];
      const val = String(v ?? '').trim();
      if (mapped) {
        if (out[mapped] == null || out[mapped] === '') out[mapped] = val;
      } else if (val !== '') {
        extra[k] = val;
      }
    }
    if (Object.keys(extra).length) out.extra = extra;
    return out;
  }

  function parseDelimited(text) {
    const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length < 2) return [];
    const hLine = lines[0];
    const sep = hLine.includes('\t') ? '\t' : (hLine.split(';').length > hLine.split(',').length ? ';' : ',');
    const splitLine = ln => {
      const res = []; let cur = '', inQ = false;
      for (let i = 0; i < ln.length; i++) {
        const ch = ln[i];
        if (ch === '"') { inQ = !inQ; continue; }
        if (ch === sep && !inQ) { res.push(cur.trim()); cur = ''; } else cur += ch;
      }
      res.push(cur.trim());
      return res;
    };
    const headers = splitLine(hLine);
    return lines.slice(1).map(ln => {
      const vals = splitLine(ln);
      const obj = {};
      headers.forEach((h, i) => { obj[h] = vals[i] ?? ''; });
      return normRow(obj);
    }).filter(r => r.name);
  }

  async function parseXlsx(file) {
    if (typeof window.JSZip === 'undefined') throw new Error('JSZip غير متاح');
    const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
    const dp = new DOMParser();
    let shared = [];
    const ssFile = zip.file('xl/sharedStrings.xml');
    if (ssFile) {
      const doc = dp.parseFromString(await ssFile.async('string'), 'application/xml');
      shared = [...doc.getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join(''));
    }
    const shFile = zip.file('xl/worksheets/sheet1.xml');
    if (!shFile) throw new Error('لم يتم العثور على sheet1 داخل ملف Excel');
    const sdoc = dp.parseFromString(await shFile.async('string'), 'application/xml');
    const colIdx = ref => {
      const letters = (ref || '').replace(/[0-9]/g, '');
      let n = 0;
      for (let i = 0; i < letters.length; i++) n = n * 26 + (letters.charCodeAt(i) - 64);
      return Math.max(0, n - 1);
    };
    const grid = [...sdoc.getElementsByTagName('row')].map(row => {
      const arr = [];
      for (const c of row.getElementsByTagName('c')) {
        const idx = colIdx(c.getAttribute('r'));
        const t = c.getAttribute('t');
        const vEl = c.getElementsByTagName('v')[0];
        const isEl = c.getElementsByTagName('is')[0];
        let val = '';
        if (t === 's' && vEl) val = shared[Number(vEl.textContent)] || '';
        else if (t === 'inlineStr' && isEl) val = isEl.textContent || '';
        else if (vEl) val = vEl.textContent || '';
        arr[idx] = val.trim();
      }
      return arr;
    }).filter(r => r.some(Boolean));
    if (grid.length < 2) return [];
    const headers = grid[0];
    return grid.slice(1).map(r => {
      const obj = {};
      headers.forEach((h, i) => { if (h) obj[h] = r[i] ?? ''; });
      return normRow(obj);
    }).filter(r => r.name);
  }

  function parseAnyText(txt) {
    const trimmed = txt.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      try {
        const j = JSON.parse(trimmed);
        const arr = Array.isArray(j) ? j : (Array.isArray(j.rows) ? j.rows : []);
        return arr.map(normRow).filter(r => r.name);
      } catch { /* fall through */ }
    }
    return parseDelimited(trimmed);
  }

  function openBulkImportDialog(ctx) {
    const { sb, dlgEl, closeDlg, rerender } = ctx;
    const dlg = dlgEl();
    let parsedRows = [];
    let srcName = 'bulk_import';
    dlg.innerHTML = `
      <div class="sd-head"><h3>📥 استيراد جماعي (Excel / CSV / TSV / JSON)</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <p style="font-size:13px;color:var(--muted);margin-top:0">يقبل ملفات <b>.xlsx</b> و <b>.csv</b> و <b>.tsv</b> و <b>.json</b> (أو نسخ ولصق مباشر من Excel/Google Sheets)، بعناوين عربي أو إنجليزي: <code>الاسم, النوع, المنطقة, العنوان, الهاتف, lat, lng</code>.</p>
        <input type="file" id="biFile" accept=".xlsx,.csv,.tsv,.json,.txt">
        <label>أو الصق البيانات مباشرة (CSV / JSON / نسخ من Excel):</label>
        <textarea id="biText" rows="5" placeholder="الاسم,النوع,المنطقة,العنوان,lat,lng,الهاتف&#10;مدرسة النور الخاصة,مدرسة,المرج,شارع مؤسسة الزكاة,30.155,31.338,01000000000"></textarea>
        <label style="display:flex;align-items:center;gap:8px;margin-top:8px;color:var(--ink)">
          <input type="checkbox" style="width:auto" id="biDemo"> وضع تجربة (is_demo — يمكن مسحها بالكامل بـ sales-demo-remove.sql)
        </label>
        <div id="biPrev" style="margin-top:10px"></div>
        <div class="sd-foot">
          <button class="btn ghost" data-x>إلغاء</button>
          <button class="btn" id="biRun" disabled>اعتماد الاستيراد</button>
        </div>
      </div>
    `;
    const showPreview = rows => {
      parsedRows = rows;
      const noGeo = parsedRows.filter(r => !r.lat || !r.lng).length;
      dlg.querySelector('#biPrev').innerHTML = parsedRows.length
        ? `<div class="sd-ok">✓ تمت قراءة ${parsedRows.length} مكان (${noGeo} بدون إحداثيات — ستظهر بشارة «ناقص موقع»).</div>`
        : `<div class="sd-warn">تأكد من وجود عمود الاسم (name أو الاسم).</div>`;
      dlg.querySelector('#biRun').disabled = !parsedRows.length;
    };
    dlg.querySelector('#biFile').onchange = async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      srcName = f.name;
      try {
        if (f.name.toLowerCase().endsWith('.xlsx')) {
          showPreview(await parseXlsx(f));
        } else {
          const txt = await f.text();
          dlg.querySelector('#biText').value = txt;
          showPreview(parseAnyText(txt));
        }
      } catch (err) {
        notify('تعذّر قراءة الملف: ' + err.message, true);
      }
    };
    dlg.querySelector('#biText').oninput = e => showPreview(parseAnyText(e.target.value));
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#biRun').onclick = async () => {
      const { data, error } = await sb.rpc('sales_bulk_import_crm', {
        p: { source_name: srcName, rows: parsedRows, is_demo: dlg.querySelector('#biDemo').checked },
      });
      if (error) return notify(error.message, true);
      notify(`✓ تمت إضافة ${data.added} سجل (مكرر: ${data.duplicates} · ناقص موقع: ${data.missing_geo})`);
      closeDlg(); rerender();
    };
    dlg.showModal();
  }

  /* ---------- Admin Share Modal ("مشاركة مع زميل") ---------- */
  function openShareDialog(ctx, opp) {
    const { sb, profiles, dlgEl, closeDlg, rerender } = ctx;
    const dlg = dlgEl();
    const shares = opp.shares || [];
    dlg.innerHTML = `
      <div class="sd-head"><h3>🔐 مشاركة الملف مع زميل (بإذن الإدارة)</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <p style="font-size:13px;color:var(--muted);margin-top:0">لا يرى أي مندوب تفاصيل أو فويسات هذا العميل إلا بعد إسناد مهمة له أو مشاركته من هنا.</p>
        <div class="sd-grid">
          <div><label>اختر الزميل</label><select id="shUser">${profiles.filter(p => p.active).map(p => `<option value="${p.id}">${esc(p.full_name || p.email)}</option>`).join('')}</select></div>
          <div><label>سبب المشاركة</label><input id="shReason" placeholder="مثلاً: استكمال زيارة المدرسة"></div>
        </div>
        <button class="btn sm" id="shAdd" style="margin-top:10px">منح صلاحية العرض والمتابعة</button>
        <div style="margin-top:14px">
          <b>المشارَكون حاليًا:</b>
          ${shares.map(s => `<div class="sd-cand"><span>${esc((profiles.find(p => p.id === s.user_id)?.full_name) || s.user_id)} ${s.reason ? '— ' + esc(s.reason) : ''}</span><button class="btn danger sm" data-rev="${s.user_id}">سحب</button></div>`).join('') || '<div class="s-empty" style="padding:8px">لا يوجد مشاركون إضافيون</div>'}
        </div>
        <div class="sd-foot"><button class="btn ghost" data-x>إغلاق</button></div>
      </div>
    `;
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#shAdd').onclick = async () => {
      const { error } = await sb.rpc('sales_opp_share', {
        p_opp: opp.opp_id, p_user: dlg.querySelector('#shUser').value, p_grant: true, p_reason: dlg.querySelector('#shReason').value.trim(),
      });
      if (error) return notify(error.message, true);
      notify('تمت المشاركة وإشعار الزميل ✓'); closeDlg(); rerender();
    };
    dlg.querySelectorAll('[data-rev]').forEach(b => b.onclick = async () => {
      const { error } = await sb.rpc('sales_opp_share', { p_opp: opp.opp_id, p_user: b.dataset.rev, p_grant: false });
      if (error) return notify(error.message, true);
      notify('تم سحب الصلاحية ✓'); closeDlg(); rerender();
    });
    dlg.showModal();
  }

  /* ---------- Follow-up Drafts Modal (PDF p19) ---------- */
  function openDraftsDialog(dlgEl, closeDlg) {
    const dlg = dlgEl();
    dlg.innerHTML = `
      <div class="sd-head"><h3>📋 مسودات الردود الجاهزة (نسخ لـ Linkia)</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        ${DRAFTS.map(d => `
          <div class="s-card">
            <div class="s-card-head"><b>${esc(d.label)}</b><button class="btn ghost sm" data-cp="${esc(d.text)}">نسخ</button></div>
            <div style="font-size:13px;color:var(--muted);margin-top:4px">${esc(d.text)}</div>
          </div>`).join('')}
        <div class="sd-foot"><button class="btn" data-x>إغلاق</button></div>
      </div>
    `;
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelectorAll('[data-cp]').forEach(b => b.onclick = async () => {
      await navigator.clipboard?.writeText(b.dataset.cp).catch(() => {});
      notify('تم نسخ المسودة ✓ — الصقها في Linkia');
    });
    dlg.showModal();
  }

  /* ---------- Load Signed Audio URL for Timeline Player ---------- */
  async function loadVoiceAudio(sb, btn, path) {
    btn.disabled = true; btn.textContent = '...';
    const { data, error } = await sb.storage.from('sales-voice').createSignedUrl(path, 3600);
    if (error || !data?.signedUrl) { btn.disabled = false; btn.textContent = '▶ تشغيل الصوت'; return notify('تعذّر تحميل الصوت', true); }
    const audio = document.createElement('audio');
    audio.controls = true; audio.autoplay = true; audio.src = data.signedUrl;
    audio.style.cssText = 'width:100%;height:34px;margin-top:6px';
    btn.replaceWith(audio);
  }

  window.SalesField = {
    renderFieldTab,
    openBulkImportDialog,
    openShareDialog,
    openDraftsDialog,
    createVoiceRecorder,
    uploadVoiceAndTranscribe,
    syncQueue,
    prepareOffline,
    loadVoiceAudio,
  };
})();
