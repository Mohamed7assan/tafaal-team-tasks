/* Tafaal Sales & Customer Success UI — standalone module, no build step */
(function () {
  'use strict';

  const T = {
    ar: {
      sales: 'المبيعات',
      team_tab: 'لوحة الفريق',
      day_tab: 'يومي',
      field_tab: 'جولتي',
      board_tab: 'الفرص',
      clients_tab: 'العملاء',
      settings_tab: 'الإعدادات',
      quick_add: '+ إضافة سريعة',
      lang_btn: 'EN',
      today: 'اليوم',
      tomorrow: 'بكرة',
      week: 'الأسبوع',
      calls: 'مكالماتي',
      meetings: 'اجتماعاتي',
      visits: 'نزولاتي',
      my_clients: 'عملائي',
      on_behalf: 'مهام بالنيابة',
      missing_results: 'نتائج ناقصة',
      unassigned: 'وارد بلا توزيع',
      pending: 'بانتظار القبول',
      overdue: 'متأخرات',
      calls_stat: 'مكالمات',
      meetings_stat: 'اجتماعات',
      visits_stat: 'زيارات',
      missing_stat: 'نتائج لم تُسجّل',
      distribute: 'توزيع المحدد',
      all_tracks: 'كل المسارات',
      teacher: 'مدرس',
      school: 'مدرسة',
      center: 'سنتر',
      unknown: 'غير محدد (فرز)',
      accept: 'قبول',
      reschedule: 'طلب إعادة جدولة',
      call_btn: 'اتصال',
      open_link: 'فتح الرابط',
      log_result: 'تسجيل النتيجة',
      move_stage: 'نقل المرحلة',
      why: 'لماذا؟',
      back: 'رجوع',
      save: 'حفظ',
      cancel: 'إلغاء',
      confirm: 'اعتماد',
      close: 'إغلاق',
      no_data: 'لا توجد بيانات حاليًا',
      next_appt: 'الموعد القادم',
      pending_type: 'بانتظار تحديد النوع',
      no_open_opp: 'لا توجد فرصة مفتوحة',
      link_school: 'فرصة مدرسة مرتبطة',
      schedule_next: 'جدولة خطوة تالية',
      score: 'الدرجة',
      completeness: 'الاكتمال',
      confirmed_info: 'معلومات مؤكدة من',
      source: 'المصدر',
      area: 'المنطقة',
      campaign: 'الحملة',
      owner: 'المسؤول',
      status: 'الحالة',
      name: 'الاسم',
      phone: 'الهاتف',
      org_name: 'اسم المدرسة / السنتر',
      use_gps: 'استخدام موقعي الحالي',
      link_existing: 'ربط بالموجود',
      create_new: 'إنشاء جديد',
      search: 'بحث...',
      mode_ownership: 'نقل ملكية الفرصة',
      mode_task: 'إسناد مهمة فقط',
      split_equal: 'بالتساوي',
      split_capacity: 'حسب الأقل انشغالًا',
      split_manual: 'يدوي',
      outcome: 'النتيجة',
      summary: 'ملخص قصير',
      promised: 'ما وُعد به العميل',
      objection: 'الاعتراض',
      next_step_title: 'الخطوة التالية (مطلوبة أو سبب الإغلاق)',
      close_reason: 'أو سبب الإغلاق',
      move_reason: 'سبب الرجوع لمرحلة سابقة (مطلوب)',
      confirm_gate: 'أؤكد التحقق من شروط هذه المرحلة',
      members: 'أعضاء المبيعات والأدوار',
      settings_work: 'ساعات العمل والإعدادات',
      score_rules: 'أوزان السكور (الإصدار 1 — للعرض)',
      followup_rules: 'قواعد المتابعة التلقائية',
      suggestions_inbox: 'صندوق الاقتراحات',
      approve: 'اعتماد',
      postpone: 'تأجيل',
      reject: 'رفض',
      days_in_stage: 'يوم في المرحلة',
      timeline: 'السجل الزمني',
      roles: 'الأدوار والجهات',
      opportunities: 'الفرص',
      unknown_val: 'غير معروف',
      open_in_sales: 'فتح في المبيعات',
      redistribute: 'إعادة توزيع المعلّق',
      role_manager: 'مدير',
      role_rep: 'مبيعات',
      role_field: 'ميداني',
      role_support: 'دعم',
      role_finance: 'مالية',
      err_generic: 'حدث خطأ، يرجى المحاولة مرة أخرى',
      err_dup: 'توجد فرصة مفتوحة بالفعل لنفس العميل في هذا المسار والترم',
      err_ver: 'تم تحديث الفرصة من مستخدم آخر، حدّث الصفحة وأعد المحاولة',
      err_missing: 'يرجى استكمال الحقول المطلوبة أولًا',
      err_confirm: 'يجب تأكيد شروط هذه المرحلة قبل الانتقال',
      err_reason: 'يرجى كتابة السبب',
      err_next: 'يجب تحديد خطوة تالية أو سبب إغلاق',
      err_perm: 'ليست لديك صلاحية لهذا الإجراء',
    },
    en: {
      sales: 'Sales',
      team_tab: 'Team Board',
      day_tab: 'My Day',
      field_tab: 'My Route',
      board_tab: 'Pipeline',
      clients_tab: 'Clients',
      settings_tab: 'Settings',
      quick_add: '+ Quick Add',
      lang_btn: 'ع',
      today: 'Today',
      tomorrow: 'Tomorrow',
      week: 'Week',
      calls: 'Calls',
      meetings: 'Meetings',
      visits: 'Visits',
      my_clients: 'My Clients',
      on_behalf: 'On Behalf',
      missing_results: 'Missing Results',
      unassigned: 'Unassigned',
      pending: 'Pending Accept',
      overdue: 'Overdue',
      calls_stat: 'Calls',
      meetings_stat: 'Meetings',
      visits_stat: 'Visits',
      missing_stat: 'Results Missing',
      distribute: 'Distribute Selected',
      all_tracks: 'All Tracks',
      teacher: 'Teacher',
      school: 'School',
      center: 'Center',
      unknown: 'Unknown (Triage)',
      accept: 'Accept',
      reschedule: 'Request Reschedule',
      call_btn: 'Call',
      open_link: 'Open Link',
      log_result: 'Log Result',
      move_stage: 'Move Stage',
      why: 'Why?',
      back: 'Back',
      save: 'Save',
      cancel: 'Cancel',
      confirm: 'Confirm',
      close: 'Close',
      no_data: 'No records found',
      next_appt: 'Next Appointment',
      pending_type: 'Pending type classification',
      no_open_opp: 'No open opportunity',
      link_school: 'Linked School Opportunity',
      schedule_next: 'Schedule Next Step',
      score: 'Score',
      completeness: 'Completeness',
      confirmed_info: 'confirmed of',
      source: 'Source',
      area: 'Area',
      campaign: 'Campaign',
      owner: 'Owner',
      status: 'Status',
      name: 'Name',
      phone: 'Phone',
      org_name: 'School / Center Name',
      use_gps: 'Use my location',
      link_existing: 'Link existing',
      create_new: 'Create new',
      search: 'Search...',
      mode_ownership: 'Transfer Ownership',
      mode_task: 'Assign Task Only',
      split_equal: 'Equal Split',
      split_capacity: 'Least Busy',
      split_manual: 'Manual',
      outcome: 'Outcome',
      summary: 'Short Summary',
      promised: 'Promised by Client',
      objection: 'Objection',
      next_step_title: 'Next Step (or close reason)',
      close_reason: 'Or Close Reason',
      move_reason: 'Reason for moving backward (required)',
      confirm_gate: 'I confirm this stage requirement is verified',
      members: 'Sales Members & Roles',
      settings_work: 'Work Hours & Windows',
      score_rules: 'Score Weights (v1 — read-only)',
      followup_rules: 'Follow-up Rules',
      suggestions_inbox: 'Suggestions Inbox',
      approve: 'Approve',
      postpone: 'Postpone',
      reject: 'Reject',
      days_in_stage: 'days in stage',
      timeline: 'Timeline',
      roles: 'Roles & Organizations',
      opportunities: 'Opportunities',
      unknown_val: 'Unknown',
      open_in_sales: 'Open in Sales',
      redistribute: 'Redistribute failed',
      role_manager: 'Manager',
      role_rep: 'Rep',
      role_field: 'Field',
      role_support: 'Support',
      role_finance: 'Finance',
      err_generic: 'Something went wrong',
      err_dup: 'An open opportunity already exists for this client/track/term',
      err_ver: 'Opportunity was updated by someone else. Refresh and retry.',
      err_missing: 'Please fill the required fields first',
      err_confirm: 'Explicit confirmation is required for this stage',
      err_reason: 'Please enter a reason',
      err_next: 'Provide a next step or a close reason',
      err_perm: 'You are not allowed to perform this action',
    },
  };

  const OUTCOMES = {
    attended: { ar: 'حضر', en: 'Attended' },
    absent: { ar: 'لم يحضر', en: 'Absent' },
    postponed: { ar: 'تأجّل', en: 'Postponed' },
    cancelled: { ar: 'أُلغي', en: 'Cancelled' },
    reached: { ar: 'ردّ', en: 'Reached' },
    no_answer: { ar: 'بلا ردّ', en: 'No Answer' },
    agreed_time: { ar: 'اتفقنا على موعد', en: 'Agreed Time' },
    visited: { ar: 'تمت الزيارة', en: 'Visited' },
    closed_entry: { ar: 'تعذر الدخول', en: 'Entry Closed' },
  };

  const S = {
    sb: null, me: null, profiles: [], isAdminFn: () => false,
    role: null, visible: false,
    lang: localStorage.getItem('sales_lang') || 'ar',
    tab: 'day',
    dayRange: 'today',
    daySub: 'meetings',
    boardTrack: 'teacher',
    boardFilters: { status: '', owner_id: '', source: '', campaign: '', area: '' },
    teamFilter: 'unassigned',
    teamFilters: { range: 'today', user: '', track: '', area: '' },
    selectedOpps: new Set(),
    taskIds: new Set(),
    lastRefresh: 0,
    profileRef: null,
    cachedTeam: null,
    cachedDay: null,
    cachedBoard: null,
  };

  const t = k => (T[S.lang] && T[S.lang][k]) || T.ar[k] || k;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rootEl = () => document.getElementById('view-sales');
  const nameOf = id => {
    const p = (S.profiles || []).find(x => x.id === id);
    return p ? (p.full_name || p.email) : (id ? id.slice(0, 8) : t('unknown_val'));
  };
  const fmtDT = iso => {
    if (!iso) return t('unknown_val');
    try {
      return new Date(iso).toLocaleString(S.lang === 'ar' ? 'ar-EG' : 'en-GB', {
        timeZone: 'Africa/Cairo', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit',
      });
    } catch { return iso; }
  };
  const fmtDate = d => {
    if (!d) return t('unknown_val');
    try {
      return new Date(d + (d.length === 10 ? 'T00:00:00' : '')).toLocaleDateString(S.lang === 'ar' ? 'ar-EG' : 'en-GB', {
        timeZone: 'Africa/Cairo', weekday: 'short', day: 'numeric', month: 'short',
      });
    } catch { return d; }
  };
  const scoreClass = n => (n >= 75 ? 'score-hi' : n >= 40 ? 'score-md' : 'score-lo');
  const friendlyErr = err => {
    const m = String(err?.message || err || '');
    if (m.includes('DUPLICATE_OPP')) return t('err_dup');
    if (m.includes('VERSION_CONFLICT')) return t('err_ver');
    if (m.includes('MISSING_FIELDS')) return t('err_missing') + ': ' + m.split('MISSING_FIELDS:')[1];
    if (m.includes('CONFIRM_REQUIRED')) return t('err_confirm');
    if (m.includes('REASON_REQUIRED')) return t('err_reason');
    if (m.includes('NEXT_OR_CLOSE_REQUIRED')) return t('err_next');
    if (m.includes('RETURN_DATE_REQUIRED')) return t('err_missing') + ' (return_date)';
    if (m.includes('Not allowed') || m.includes('Only managers')) return t('err_perm');
    return m || t('err_generic');
  };
  const notify = (msg, isErr) => {
    if (typeof window.toast === 'function') window.toast(msg, !!isErr);
    else alert(msg);
  };
  const isMgr = () => S.role === 'manager' || (S.isAdminFn && S.isAdminFn());
  const dlgEl = () => {
    let el = document.getElementById('salesDlg');
    if (!el) {
      el = document.createElement('dialog');
      el.id = 'salesDlg';
      el.className = 'sales-dlg';
      document.body.appendChild(el);
    }
    el.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    el.lang = S.lang;
    return el;
  };
  const closeDlg = () => { const d = document.getElementById('salesDlg'); if (d?.open) d.close(); };

  async function init(ctx) {
    S.sb = ctx.sb; S.me = ctx.me; S.profiles = ctx.profiles || []; S.isAdminFn = ctx.isAdmin || (() => false);
    try {
      const { data } = await S.sb.rpc('sales_role');
      S.role = data || (S.isAdminFn() ? 'manager' : null);
    } catch { S.role = S.isAdminFn() ? 'manager' : null; }
    S.visible = !!S.role;
    S.tab = isMgr() ? 'team' : 'day';
    await loadTaskIds();
    Sales.visible = S.visible;
    if (S.visible && !S._onlineBound) {
      S._onlineBound = true;
      window.addEventListener('online', () => {
        if (S.visible) window.SalesField?.syncQueue(S.sb, S.me?.id).then(() => refresh());
      });
      if (navigator.onLine) window.SalesField?.syncQueue(S.sb, S.me?.id).catch(() => {});
    }
    return S.visible;
  }

  async function loadTaskIds() {
    if (!S.visible || !S.sb) return;
    try {
      const { data } = await S.sb.from('sales_task_links').select('task_id');
      S.taskIds = new Set((data || []).map(r => r.task_id));
    } catch { /* ignore */ }
  }

  function reset() {
    S.role = null; S.visible = false; Sales.visible = false; S.taskIds.clear(); S.profileRef = null;
    const r = rootEl(); if (r) r.innerHTML = '';
  }

  function isSalesTask(taskId) { return S.taskIds.has(taskId); }

  async function openTask(taskId) {
    if (typeof window.switchView === 'function') window.switchView('sales');
    S.tab = 'day';
    await open();
    const item = (S.cachedDay?.items || []).find(x => x.task_id === taskId);
    if (item) openResultDialog(item);
  }

  async function refresh() {
    if (!S.visible) return;
    if (Date.now() - S.lastRefresh < 400) return;
    S.lastRefresh = Date.now();
    await loadTaskIds();
    const r = rootEl();
    if (r && !r.hidden) await render();
  }

  async function open() {
    if (!S.visible) return;
    await loadTaskIds();
    await render();
  }

  async function render() {
    const root = rootEl();
    if (!root) return;
    root.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    root.lang = S.lang;

    const tabs = [];
    if (isMgr()) tabs.push(['team', t('team_tab')]);
    tabs.push(['day', t('day_tab')], ['field', t('field_tab')], ['board', t('board_tab')], ['clients', t('clients_tab')]);
    if (isMgr()) tabs.push(['settings', t('settings_tab')]);

    root.innerHTML = `
      <div class="s-topbar">
        <div class="s-tabs">
          ${tabs.map(([k, lbl]) => `<button class="s-tab ${S.tab === k ? 'on' : ''}" data-stab="${k}">${esc(lbl)}</button>`).join('')}
        </div>
        <div class="s-actions">
          ${isMgr() ? `<button class="btn ghost sm" id="sBulkBtn">📥 Bulk</button>` : ''}
          <button class="btn sm" id="sQuickAddBtn">${esc(t('quick_add'))}</button>
          <button class="btn ghost sm" id="sLangBtn">${esc(t('lang_btn'))}</button>
        </div>
      </div>
      <div id="sContent"><div class="s-empty">...</div></div>
    `;
    root.querySelectorAll('[data-stab]').forEach(b => b.onclick = () => {
      S.tab = b.dataset.stab; S.profileRef = null; render();
    });
    root.querySelector('#sLangBtn').onclick = () => {
      S.lang = S.lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('sales_lang', S.lang);
      render();
    };
    root.querySelector('#sQuickAddBtn').onclick = openQuickAdd;
    const bulkBtn = root.querySelector('#sBulkBtn');
    if (bulkBtn) bulkBtn.onclick = () => window.SalesField?.openBulkImportDialog({ sb: S.sb, me: S.me, profiles: S.profiles, dlgEl, closeDlg, rerender: render });

    const box = root.querySelector('#sContent');
    try {
      if (S.tab === 'team') await renderTeam(box);
      else if (S.tab === 'day') await renderDay(box);
      else if (S.tab === 'field') await window.SalesField?.renderFieldTab(box, { sb: S.sb, me: S.me, profiles: S.profiles, dlgEl, closeDlg, rerender: render });
      else if (S.tab === 'board') await renderBoard(box);
      else if (S.tab === 'clients') {
        if (S.profileRef) await renderProfile(box, S.profileRef.contact_id, S.profileRef.org_id);
        else await renderClients(box);
      } else if (S.tab === 'settings') await renderSettings(box);
    } catch (err) {
      box.innerHTML = `<div class="s-empty">${esc(friendlyErr(err))}</div>`;
    }
  }

  /* ================= 1) TEAM BOARD (MANAGER) ================= */
  async function renderTeam(box) {
    const tf = S.teamFilters;
    const today = new Date().toISOString().slice(0, 10);
    const weekEnd = new Date(Date.now() + 6 * 86400e3).toISOString().slice(0, 10);
    const { data, error } = await S.sb.rpc('sales_team_overview', {
      p_from: today,
      p_to: tf.range === 'week' ? weekEnd : today,
      p_user: tf.user || null,
      p_track: tf.track || null,
      p_area: tf.area || null,
    });
    if (error) return box.innerHTML = `<div class="s-empty">${esc(friendlyErr(error))}</div>`;
    S.cachedTeam = data;

    const stats = [
      ['unassigned', t('unassigned')],
      ['pending', t('pending')],
      ['overdue', t('overdue')],
      ['calls', t('calls_stat')],
      ['meetings', t('meetings_stat')],
      ['visits', t('visits_stat')],
      ['missing', t('missing_stat')],
    ];
    const rows = data[S.teamFilter]?.rows || [];
    const canBulk = S.teamFilter === 'unassigned' || rows.some(r => r.opp_id);

    box.innerHTML = `
      <div class="s-stats">
        ${stats.map(([k, lbl]) => `
          <button class="s-stat ${S.teamFilter === k ? 'on' : ''}" data-sf="${k}">
            <b>${data[k]?.count ?? 0}</b><small>${esc(lbl)}</small>
          </button>`).join('')}
      </div>
      <div class="s-panel">
        <div class="s-filters">
          <select id="tfRange">
            <option value="today" ${tf.range === 'today' ? 'selected' : ''}>${esc(t('today'))}</option>
            <option value="week" ${tf.range === 'week' ? 'selected' : ''}>${esc(t('week'))}</option>
          </select>
          <select id="tfUser">
            <option value="">${esc(t('owner'))}</option>
            ${(data.workload || []).map(w => `<option value="${w.user_id}" ${tf.user === w.user_id ? 'selected' : ''}>${esc(w.full_name)}</option>`).join('')}
          </select>
          <select id="tfTrack">
            <option value="">${esc(t('all_tracks'))}</option>
            <option value="teacher" ${tf.track === 'teacher' ? 'selected' : ''}>${esc(t('teacher'))}</option>
            <option value="school" ${tf.track === 'school' ? 'selected' : ''}>${esc(t('school'))}</option>
            <option value="center" ${tf.track === 'center' ? 'selected' : ''}>${esc(t('center'))}</option>
          </select>
          <input id="tfArea" placeholder="${esc(t('area'))}" value="${esc(tf.area)}">
          ${canBulk ? `<button class="btn sm" id="sDistBtn" ${S.selectedOpps.size ? '' : 'disabled'}>${esc(t('distribute'))} (${S.selectedOpps.size})</button>` : ''}
        </div>
        <div class="s-table-wrap">
          ${rows.length ? `<table class="s-table">
            <thead><tr>
              <th><input type="checkbox" id="sSelAll"></th>
              <th>${esc(t('name'))}</th>
              <th>${esc(t('area'))} / ${esc(t('owner'))}</th>
              <th>${esc(t('score'))}</th>
              <th></th>
            </tr></thead>
            <tbody>
              ${rows.map(r => `<tr>
                <td><input type="checkbox" data-sel="${r.opp_id}" ${S.selectedOpps.has(r.opp_id) ? 'checked' : ''}></td>
                <td><b>${esc(r.client_name)}</b> ${r.triage_unknown ? `<span class="s-pill warn">${esc(t('pending_type'))}</span>` : ''}</td>
                <td>${esc(r.area || nameOf(r.executor_id) || '—')} ${r.starts_at ? '· ' + fmtDT(r.starts_at) : (r.due_date ? '· ' + fmtDate(r.due_date) : '')}</td>
                <td>${r.score != null ? `<span class="s-pill ${scoreClass(r.score)}">${r.score}</span>` : '—'}</td>
                <td>${r.task_id ? `<button class="btn ghost sm" data-openres="${r.task_id}">${esc(t('log_result'))}</button>` : ''}</td>
              </tr>`).join('')}
            </tbody>
          </table>` : `<div class="s-empty">${esc(t('no_data'))}</div>`}
        </div>
      </div>
    `;

    box.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => {
      S.teamFilter = b.dataset.sf; S.selectedOpps.clear(); renderTeam(box);
    });
    box.querySelector('#tfRange').onchange = e => { tf.range = e.target.value; renderTeam(box); };
    box.querySelector('#tfUser').onchange = e => { tf.user = e.target.value; renderTeam(box); };
    box.querySelector('#tfTrack').onchange = e => { tf.track = e.target.value; renderTeam(box); };
    box.querySelector('#tfArea').onchange = e => { tf.area = e.target.value.trim(); renderTeam(box); };
    const selAll = box.querySelector('#sSelAll');
    if (selAll) selAll.onchange = e => {
      rows.forEach(r => e.target.checked ? S.selectedOpps.add(r.opp_id) : S.selectedOpps.delete(r.opp_id));
      renderTeam(box);
    };
    box.querySelectorAll('[data-sel]').forEach(ch => ch.onchange = e => {
      e.target.checked ? S.selectedOpps.add(ch.dataset.sel) : S.selectedOpps.delete(ch.dataset.sel);
      const db = box.querySelector('#sDistBtn');
      if (db) { db.disabled = !S.selectedOpps.size; db.textContent = `${t('distribute')} (${S.selectedOpps.size})`; }
    });
    const distBtn = box.querySelector('#sDistBtn');
    if (distBtn) distBtn.onclick = () => openDistributeDialog([...S.selectedOpps], data.workload || []);
    box.querySelectorAll('[data-openres]').forEach(b => b.onclick = () => {
      const item = rows.find(x => x.task_id === b.dataset.openres);
      if (item) openResultDialog(item);
    });
  }

  function openDistributeDialog(oppIds, workload) {
    const dlg = dlgEl();
    const batchId = crypto.randomUUID();
    dlg.innerHTML = `
      <div class="sd-head"><h3>${esc(t('distribute'))} (${oppIds.length})</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <div class="sd-grid">
          <div>
            <label>نوع الإجراء / Mode</label>
            <select id="dMode">
              <option value="task">${esc(t('mode_task'))}</option>
              <option value="ownership">${esc(t('mode_ownership'))}</option>
            </select>
          </div>
          <div>
            <label>التقسيم / Split</label>
            <select id="dSplit">
              <option value="equal">${esc(t('split_equal'))}</option>
              <option value="capacity">${esc(t('split_capacity'))}</option>
            </select>
          </div>
          <div>
            <label>نوع المهمة</label>
            <select id="dKind">
              <option value="call">${esc(t('calls_stat'))}</option>
              <option value="meeting">${esc(t('meetings_stat'))}</option>
              <option value="visit">${esc(t('visits_stat'))}</option>
              <option value="followup">متابعة</option>
            </select>
          </div>
          <div>
            <label>الموعد / Due date</label>
            <input type="date" id="dDue" value="${new Date().toISOString().slice(0, 10)}">
          </div>
        </div>
        <label>الأعضاء المتاحون</label>
        <div id="dMembers">
          ${workload.map(w => `
            <label style="display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink)">
              <input type="checkbox" style="width:auto" data-m="${w.user_id}">
              <span>${esc(w.full_name)}</span>
              <span class="s-pill info">${w.today_tasks} ${esc(t('today'))}</span>
              ${w.overdue_tasks ? `<span class="s-pill score-lo">${w.overdue_tasks} ${esc(t('overdue'))}</span>` : ''}
            </label>`).join('')}
        </div>
        <label style="display:flex;align-items:center;gap:8px;margin-top:10px">
          <input type="checkbox" style="width:auto" id="dConfirmOwner"> تأكيد نقل الملكية للفرص التي لها مسؤول حالي
        </label>
        <div id="dPreview"></div>
        <div class="sd-foot">
          <button class="btn ghost" data-x>${esc(t('cancel'))}</button>
          <button class="btn" id="dGo">${esc(t('confirm'))}</button>
        </div>
      </div>
    `;
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#dGo').onclick = async () => {
      const execs = [...dlg.querySelectorAll('[data-m]:checked')].map(c => c.dataset.m);
      if (!execs.length) return notify(t('err_missing'), true);
      const { data, error } = await S.sb.rpc('sales_assign', {
        p: {
          batch_id: batchId,
          mode: dlg.querySelector('#dMode').value,
          split: dlg.querySelector('#dSplit').value,
          task_kind: dlg.querySelector('#dKind').value,
          due_date: dlg.querySelector('#dDue').value || null,
          opp_ids: oppIds,
          executors: execs,
          confirm_owner_change: dlg.querySelector('#dConfirmOwner').checked,
        },
      });
      if (error) return notify(friendlyErr(error), true);
      const prev = dlg.querySelector('#dPreview');
      const failedIds = (data.failed || []).map(f => f.opp_id);
      prev.innerHTML = `<div class="sd-ok">✓ تم: ${(data.done || []).length} · تعذّر: ${failedIds.length}</div>` +
        (failedIds.length ? `<div class="sd-warn">${(data.failed || []).map(f => esc(f.reason)).join(', ')} <button class="btn sm ghost" id="dRedist">${esc(t('redistribute'))}</button></div>` : '');
      const rd = prev.querySelector('#dRedist');
      if (rd) rd.onclick = () => openDistributeDialog(failedIds, workload);
      S.selectedOpps.clear();
      await loadTaskIds();
      if (!failedIds.length) { notify('تم التوزيع بنجاح ✓'); closeDlg(); render(); }
    };
    dlg.showModal();
  }

  /* ================= 2) MY DAY ================= */
  async function renderDay(box) {
    const { data, error } = await S.sb.rpc('sales_my_day', { p_range: S.dayRange });
    if (error) return box.innerHTML = `<div class="s-empty">${esc(friendlyErr(error))}</div>`;
    S.cachedDay = data;

    const pinned = (data.items || []).find(i => i.starts_at && i.pin_order === 0);
    const c = data.counts || {};
    const subTabs = [
      ['calls', `${t('calls')} (${c.calls || 0})`],
      ['meetings', `${t('meetings')} (${c.meetings || 0})`],
      ['visits', `${t('visits')} (${c.visits || 0})`],
      ['my_clients', `${t('my_clients')} (${c.clients || 0})`],
      ['on_behalf', `${t('on_behalf')} (${c.on_behalf || 0})`],
      ['missing_results', `${t('missing_results')} (${c.missing_results || 0})`],
    ];

    let listHtml = '';
    if (S.daySub === 'my_clients') {
      const cls = data.my_clients || [];
      listHtml = cls.length ? cls.map(o => `
        <div class="s-card">
          <div class="s-card-head">
            <span class="s-card-title">${esc(o.client_name)}</span>
            <span class="s-pill ${scoreClass(o.score)}">${esc(t('score'))}: ${o.score}</span>
          </div>
          <div class="s-card-meta">
            <span>${esc(t(o.track))}</span> · <span>${esc(o.stage_ar)}</span> · <span>${esc(o.next_action_title || '—')}</span>
          </div>
          <div class="s-card-btns">
            <button class="btn ghost sm" data-openprof="${o.contact_id || ''}|${o.org_id || ''}">${esc(t('clients_tab'))}</button>
            <button class="btn sm" data-sched="${o.opp_id}">${esc(t('schedule_next'))}</button>
          </div>
        </div>`).join('') : `<div class="s-empty">${esc(t('no_data'))}</div>`;
    } else {
      const filtered = (data.items || []).filter(i => {
        if (S.daySub === 'calls') return i.kind === 'call';
        if (S.daySub === 'meetings') return i.kind === 'meeting';
        if (S.daySub === 'visits') return i.kind === 'visit';
        if (S.daySub === 'on_behalf') return i.owner_id && i.owner_id !== S.me.id;
        if (S.daySub === 'missing_results') return i.assign_state === 'needs_result';
        return true;
      });
      listHtml = filtered.length ? filtered.map(i => `
        <div class="s-card">
          <div class="s-card-head">
            <span class="s-card-title">${esc(i.client_name)} — ${esc(i.title)}</span>
            <span>
              ${i.overdue ? `<span class="s-pill score-lo">${esc(t('overdue'))}</span>` : ''}
              <span class="s-pill info">${esc(i.assign_state)}</span>
            </span>
          </div>
          <div class="s-card-meta">
            <span>${i.starts_at ? fmtDT(i.starts_at) : fmtDate(i.due_date)}</span>
            ${i.owner_id && i.owner_id !== S.me.id ? `<span>· ${esc(t('owner'))}: ${esc(nameOf(i.owner_id))}</span>` : ''}
            <span>· ${esc(t('score'))}: ${i.score}</span>
            ${i.purpose ? `<span>· ${esc(i.purpose)}</span>` : ''}
          </div>
          <div class="s-card-btns">
            ${i.assign_state === 'pending' ? `<button class="btn sm" data-acc="${i.task_id}">${esc(t('accept'))}</button>` : ''}
            ${i.assign_state !== 'done' ? `<button class="btn ghost sm" data-resch="${i.task_id}">${esc(t('reschedule'))}</button>` : ''}
            ${i.client_phone ? `<a class="btn ghost sm" href="tel:${esc(i.client_phone)}">${esc(t('call_btn'))}</a>` : ''}
            ${i.link ? `<a class="btn ghost sm" href="${esc(i.link)}" target="_blank" rel="noopener">${esc(t('open_link'))}</a>` : ''}
            <button class="btn ok sm" data-logres="${i.task_id}">${esc(t('log_result'))}</button>
          </div>
        </div>`).join('') : `<div class="s-empty">${esc(t('no_data'))}</div>`;
    }

    box.innerHTML = `
      ${pinned ? `<div class="s-pinned">
        <div><b>${esc(t('next_appt'))}:</b> ${esc(pinned.client_name)} — ${fmtDT(pinned.starts_at)}</div>
        <button class="btn sm ok" data-logres="${pinned.task_id}">${esc(t('log_result'))}</button>
      </div>` : ''}
      <div class="s-filters">
        ${['today', 'tomorrow', 'week'].map(rg => `<button class="btn ${S.dayRange === rg ? '' : 'ghost'} sm" data-rg="${rg}">${esc(t(rg))}</button>`).join('')}
      </div>
      <div class="s-subtabs">
        ${subTabs.map(([k, lbl]) => `<button class="s-subtab ${S.daySub === k ? 'on' : ''}" data-ds="${k}">${esc(lbl)}</button>`).join('')}
      </div>
      ${listHtml}
    `;

    box.querySelectorAll('[data-rg]').forEach(b => b.onclick = () => { S.dayRange = b.dataset.rg; renderDay(box); });
    box.querySelectorAll('[data-ds]').forEach(b => b.onclick = () => { S.daySub = b.dataset.ds; renderDay(box); });
    box.querySelectorAll('[data-acc]').forEach(b => b.onclick = async () => {
      const { error } = await S.sb.rpc('sales_task_respond', { p_task: b.dataset.acc, p_action: 'accept' });
      if (error) return notify(friendlyErr(error), true);
      notify('تم القبول ✓'); renderDay(box);
    });
    box.querySelectorAll('[data-resch]').forEach(b => b.onclick = async () => {
      const note = prompt(t('move_reason'));
      if (!note) return;
      const { error } = await S.sb.rpc('sales_task_respond', { p_task: b.dataset.resch, p_action: 'reschedule', p_note: note });
      if (error) return notify(friendlyErr(error), true);
      notify('تم إرسال طلب إعادة الجدولة'); renderDay(box);
    });
    box.querySelectorAll('[data-logres]').forEach(b => b.onclick = () => {
      const item = (data.items || []).find(x => x.task_id === b.dataset.logres);
      if (item) openResultDialog(item);
    });
    box.querySelectorAll('[data-openprof]').forEach(b => b.onclick = () => {
      const [cid, oid] = b.dataset.openprof.split('|');
      S.tab = 'clients'; S.profileRef = { contact_id: cid || null, org_id: oid || null }; render();
    });
    box.querySelectorAll('[data-sched]').forEach(b => b.onclick = () => openScheduleDialog(b.dataset.sched));
  }

  function openResultDialog(item) {
    const dlg = dlgEl();
    const clientId = crypto.randomUUID();
    const isMeet = item.kind === 'meeting';
    dlg.innerHTML = `
      <div class="sd-head"><h3>🎙️ ${esc(t('log_result'))}: ${esc(item.client_name || '')}</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <p style="font-size:13px;color:var(--muted);margin-top:0">سجّل Voice Note باللي حصل — النظام هيفرّغه ويستخرج الملخص والاعتراض والوعد والخطوة الجاية أوتوماتيك.</p>
        <div id="rVoice"></div>
        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--muted)">كتابة أو تعديل يدوي (اختياري)</summary>
          <label>${esc(t('outcome'))}</label>
          <select id="rOut">
            ${Object.entries(OUTCOMES).map(([k, v]) => `<option value="${k}">${esc(v[S.lang] || v.ar)}</option>`).join('')}
          </select>
          <label>${esc(t('summary'))}</label>
          <textarea id="rSum" rows="2"></textarea>
          <div class="sd-grid">
            <div><label>${esc(t('promised'))}</label><input id="rProm"></div>
            <div><label>${esc(t('objection'))}</label><input id="rObj"></div>
          </div>
          <hr style="border:0;border-top:1px solid var(--line);margin:14px 0">
          <label>${esc(t('next_step_title'))}</label>
          <div class="sd-grid">
            <div><input id="rNextTitle" placeholder="مثلاً: متابعة يوم الخميس"></div>
            <div>
              <select id="rNextKind">
                <option value="call">${esc(t('calls_stat'))}</option>
                <option value="meeting">${esc(t('meetings_stat'))}</option>
                <option value="visit">${esc(t('visits_stat'))}</option>
                <option value="followup">متابعة</option>
              </select>
            </div>
            <div><input type="datetime-local" id="rNextAt"></div>
            <div>
              <select id="rNextExec">
                ${(S.profiles || []).filter(p => p.active).map(p => `<option value="${p.id}" ${(item.owner_id || S.me.id) === p.id ? 'selected' : ''}>${esc(p.full_name || p.email)}</option>`).join('')}
              </select>
            </div>
          </div>
          <label>${esc(t('close_reason'))}</label>
          <input id="rClose" placeholder="${isMeet ? 'أو سبب إنهاء الاجتماع دون متابعة' : 'سبب إغلاق المتابعة'}">
        </details>
        <div class="sd-foot">
          <button class="btn ghost" data-x>${esc(t('cancel'))}</button>
          <button class="btn ok" id="rSave">${esc(t('save'))}</button>
        </div>
      </div>
    `;
    const rVoice = window.SalesField?.createVoiceRecorder(dlg.querySelector('#rVoice'));
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#rSave').onclick = async () => {
      const vBlob = rVoice?.getBlob?.();
      const nextTitle = dlg.querySelector('#rNextTitle').value.trim();
      let closeReason = dlg.querySelector('#rClose').value.trim();
      if (!nextTitle && !closeReason && vBlob) {
        closeReason = 'تم التسجيل الصوتي — جاري استخراج الخطوة التالية تلقائيًا';
      }
      if (!nextTitle && !closeReason) return notify(t('err_next'), true);
      const nextAt = dlg.querySelector('#rNextAt').value;
      const payload = {
        client_id: clientId,
        outcome: dlg.querySelector('#rOut').value,
        summary: dlg.querySelector('#rSum').value.trim() || (vBlob ? 'تسجيل صوتي' : ''),
        promised: dlg.querySelector('#rProm').value.trim(),
        objection: dlg.querySelector('#rObj').value.trim(),
        close_reason: closeReason || null,
        next: nextTitle ? {
          title: nextTitle,
          kind: dlg.querySelector('#rNextKind').value,
          starts_at: nextAt ? new Date(nextAt).toISOString() : null,
          executor_id: dlg.querySelector('#rNextExec').value,
        } : null,
      };
      const { data: resData, error } = await S.sb.rpc('sales_log_result', { p_task: item.task_id, p: payload });
      if (error) return notify(friendlyErr(error), true);
      if (vBlob && item.opp_id) {
        await window.SalesField?.uploadVoiceAndTranscribe(S.sb, item.opp_id, resData?.activity_id, vBlob, rVoice.getMime()).catch(() => {});
      }
      notify('تم تسجيل النتيجة بنجاح ✓');
      closeDlg();
      await loadTaskIds();
      render();
    };
    dlg.showModal();
  }

  /* ================= 3) PIPELINE BOARD ================= */
  async function renderBoard(box) {
    const { data, error } = await S.sb.rpc('sales_board', { p_track: S.boardTrack, p_filters: S.boardFilters });
    if (error) return box.innerHTML = `<div class="s-empty">${esc(friendlyErr(error))}</div>`;
    S.cachedBoard = data;
    const stages = data.stages || [];
    const cards = data.cards || [];
    const cols = [];
    const seen = new Set();
    for (const st of stages) {
      if (!seen.has(st.column_key)) {
        seen.add(st.column_key);
        cols.push({ key: st.column_key, label: S.lang === 'ar' ? st.column_ar : st.column_en });
      }
    }

    box.innerHTML = `
      <div class="s-filters">
        ${['teacher', 'school', 'center'].map(tr => `<button class="btn ${S.boardTrack === tr ? '' : 'ghost'} sm" data-tr="${tr}">${esc(t(tr))}</button>`).join('')}
        <input id="bfArea" placeholder="${esc(t('area'))}" value="${esc(S.boardFilters.area)}">
        <input id="bfSrc" placeholder="${esc(t('source'))}" value="${esc(S.boardFilters.source)}">
        <input id="bfCamp" placeholder="${esc(t('campaign'))}" value="${esc(S.boardFilters.campaign)}">
        <select id="bfStatus">
          <option value="">${esc(t('status'))}</option>
          <option value="open" ${S.boardFilters.status === 'open' ? 'selected' : ''}>Open</option>
          <option value="postponed" ${S.boardFilters.status === 'postponed' ? 'selected' : ''}>Postponed</option>
          <option value="won" ${S.boardFilters.status === 'won' ? 'selected' : ''}>Won</option>
          <option value="lost" ${S.boardFilters.status === 'lost' ? 'selected' : ''}>Lost</option>
        </select>
      </div>
      <div class="s-board">
        ${cols.map(col => {
          const cs = cards.filter(c => c.column_key === col.key);
          return `<div class="s-col">
            <div class="s-col-head"><span>${esc(col.label)}</span><span class="s-pill">${cs.length}</span></div>
            ${cs.map(c => `
              <div class="s-card">
                <div class="s-card-head">
                  <span class="s-card-title">${esc(c.client_name)}</span>
                  <span class="s-pill ${scoreClass(c.score)}">${c.score}</span>
                </div>
                <div class="s-card-meta">
                  <span>${esc(S.lang === 'ar' ? c.stage_ar : c.stage_en)}</span>
                  <span>· ${c.days_in_stage} ${esc(t('days_in_stage'))}</span>
                  <span>· ${esc(nameOf(c.owner_id))}</span>
                </div>
                ${c.blocker ? `<div class="s-card-meta"><span class="s-pill warn">${esc(c.blocker)}</span></div>` : ''}
                <div class="s-card-btns">
                  <button class="btn ghost sm" data-mv="${c.opp_id}">${esc(t('move_stage'))}</button>
                  <button class="btn ghost sm" data-cp="${c.contact_id || ''}|${c.org_id || ''}">${esc(t('clients_tab'))}</button>
                </div>
              </div>`).join('') || `<div class="s-empty" style="padding:10px">—</div>`}
          </div>`;
        }).join('')}
      </div>
    `;

    box.querySelectorAll('[data-tr]').forEach(b => b.onclick = () => { S.boardTrack = b.dataset.tr; renderBoard(box); });
    box.querySelector('#bfArea').onchange = e => { S.boardFilters.area = e.target.value.trim(); renderBoard(box); };
    box.querySelector('#bfSrc').onchange = e => { S.boardFilters.source = e.target.value.trim(); renderBoard(box); };
    box.querySelector('#bfCamp').onchange = e => { S.boardFilters.campaign = e.target.value.trim(); renderBoard(box); };
    box.querySelector('#bfStatus').onchange = e => { S.boardFilters.status = e.target.value; renderBoard(box); };
    box.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => {
      const card = cards.find(c => c.opp_id === b.dataset.mv);
      if (card) openMoveDialog(card, stages);
    });
    box.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => {
      const [cid, oid] = b.dataset.cp.split('|');
      S.tab = 'clients'; S.profileRef = { contact_id: cid || null, org_id: oid || null }; render();
    });
  }

  function openMoveDialog(card, stages) {
    const dlg = dlgEl();
    const curStage = stages.find(s => s.code === card.stage_code);
    dlg.innerHTML = `
      <div class="sd-head"><h3>${esc(t('move_stage'))}: ${esc(card.client_name)}</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <label>المرحلة الجديدة</label>
        <select id="mTo">
          ${stages.map(s => `<option value="${s.code}" ${s.code === card.stage_code ? 'selected' : ''}>${esc(S.lang === 'ar' ? s.name_ar : s.name_en)}</option>`).join('')}
        </select>
        <div id="mFields"></div>
        <label>${esc(t('move_reason'))}</label>
        <input id="mReason">
        <div id="mConfirmWrap" hidden>
          <label style="display:flex;align-items:center;gap:8px;color:var(--ink)">
            <input type="checkbox" style="width:auto" id="mConfirm"> ${esc(t('confirm_gate'))}
          </label>
        </div>
        <div class="sd-foot">
          <button class="btn ghost" data-x>${esc(t('cancel'))}</button>
          <button class="btn" id="mSave">${esc(t('save'))}</button>
        </div>
      </div>
    `;
    const syncGate = () => {
      const target = stages.find(s => s.code === dlg.querySelector('#mTo').value);
      dlg.querySelector('#mConfirmWrap').hidden = !target?.requires_confirm;
      const req = target?.required_fields || [];
      dlg.querySelector('#mFields').innerHTML = req.map(f => `
        <label>${esc(f)} *</label>
        <input data-rf="${f}" value="${esc(card[f] ?? '')}">
      `).join('');
    };
    dlg.querySelector('#mTo').onchange = syncGate;
    syncGate();
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#mSave').onclick = async () => {
      const to = dlg.querySelector('#mTo').value;
      const fields = {};
      dlg.querySelectorAll('[data-rf]').forEach(inp => { fields[inp.dataset.rf] = inp.value.trim(); });
      const { error } = await S.sb.rpc('sales_move_stage', {
        p_opp: card.opp_id,
        p_to: to,
        p_fields: fields,
        p_reason: dlg.querySelector('#mReason').value.trim() || null,
        p_version: card.version,
        p_confirm: dlg.querySelector('#mConfirm').checked,
      });
      if (error) return notify(friendlyErr(error), true);
      notify('تم نقل المرحلة ✓');
      closeDlg();
      render();
    };
    dlg.showModal();
  }

  /* ================= 4) CLIENTS & PROFILE ================= */
  async function renderClients(box) {
    const [{ data: opps }, { data: contacts }, { data: orgs }] = await Promise.all([
      S.sb.from('sales_opportunities').select('id,track,contact_id,org_id,stage_code,status,score,completeness,owner_id,next_action_title,updated_at,triage_unknown').order('updated_at', { ascending: false }).limit(200),
      S.sb.from('sales_contacts').select('id,full_name,phone,area').limit(200),
      S.sb.from('sales_orgs').select('id,kind,name,area').limit(200),
    ]);
    const cMap = Object.fromEntries((contacts || []).map(c => [c.id, c]));
    const oMap = Object.fromEntries((orgs || []).map(g => [g.id, g]));

    const rows = (opps || []).map(o => ({
      opp_id: o.id,
      name: o.track === 'teacher' ? (cMap[o.contact_id]?.full_name || '—') : (oMap[o.org_id]?.name || '—'),
      type: o.triage_unknown ? t('pending_type') : t(o.track),
      score: o.score,
      comp: Math.round((o.completeness || 0) * (o.track === 'school' ? 9 : 8)),
      total: o.track === 'school' ? 9 : 8,
      contact_id: o.contact_id,
      org_id: o.org_id,
      next: o.next_action_title || '—',
      updated: o.updated_at,
    }));

    box.innerHTML = `
      <div class="s-panel">
        <div class="s-filters">
          <input id="cSearch" placeholder="${esc(t('search'))}" style="min-width:220px">
        </div>
        <div class="s-table-wrap">
          <table class="s-table" id="cTbl">
            <thead><tr>
              <th>${esc(t('name'))}</th>
              <th>${esc(t('all_tracks'))}</th>
              <th>${esc(t('score'))}</th>
              <th>${esc(t('completeness'))}</th>
              <th>${esc(t('next_step_title'))}</th>
              <th></th>
            </tr></thead>
            <tbody>
              ${rows.map(r => `<tr>
                <td><b>${esc(r.name)}</b></td>
                <td>${esc(r.type)}</td>
                <td><span class="s-pill ${scoreClass(r.score)}">${r.score}</span> <button class="btn ghost sm" data-why="${r.contact_id || ''}|${r.org_id || ''}|${r.opp_id}">${esc(t('why'))}</button></td>
                <td>${r.comp} ${esc(t('confirmed_info'))} ${r.total}</td>
                <td>${esc(r.next)}</td>
                <td><button class="btn ghost sm" data-prof="${r.contact_id || ''}|${r.org_id || ''}">${esc(t('clients_tab'))}</button></td>
              </tr>`).join('') || `<tr><td colspan="6" class="s-empty">${esc(t('no_data'))}</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
    box.querySelector('#cSearch').oninput = e => {
      const q = e.target.value.trim().toLowerCase();
      box.querySelectorAll('#cTbl tbody tr').forEach(tr => {
        tr.hidden = q && !tr.textContent.toLowerCase().includes(q);
      });
    };
    box.querySelectorAll('[data-prof]').forEach(b => b.onclick = () => {
      const [cid, oid] = b.dataset.prof.split('|');
      S.profileRef = { contact_id: cid || null, org_id: oid || null };
      renderClientsOrProfile(box);
    });
    box.querySelectorAll('[data-why]').forEach(b => b.onclick = async () => {
      const [cid, oid, oppId] = b.dataset.why.split('|');
      const { data } = await S.sb.rpc('sales_profile', { p_contact: cid || null, p_org: oid || null });
      const opp = (data?.opportunities || []).find(o => o.opp_id === oppId);
      if (opp) openWhyDialog(opp);
    });
  }

  function renderClientsOrProfile(box) {
    if (S.profileRef) renderProfile(box, S.profileRef.contact_id, S.profileRef.org_id);
    else renderClients(box);
  }

  function openWhyDialog(opp) {
    const dlg = dlgEl();
    dlg.innerHTML = `
      <div class="sd-head"><h3>${esc(t('score'))}: ${opp.score} / 100 — ${esc(opp.client_name)}</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        ${(opp.evidence || []).map(ev => `
          <div class="sd-ev-row">
            <div><b>${esc(S.lang === 'ar' ? ev.label_ar : ev.label_en)}</b><br><small style="color:var(--muted)">${esc(ev.source || t('unknown_val'))} ${ev.observed_at ? '· ' + fmtDT(ev.observed_at) : ''}</small></div>
            <div><span class="s-pill ${ev.value === 'yes' ? 'score-hi' : ev.value === 'no' ? 'score-lo' : ''}">${ev.value} (${ev.points})</span></div>
          </div>`).join('')}
        <div class="sd-foot"><button class="btn" data-x>${esc(t('close'))}</button></div>
      </div>
    `;
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.showModal();
  }

  async function renderProfile(box, contactId, orgId) {
    const { data, error } = await S.sb.rpc('sales_profile', { p_contact: contactId || null, p_org: orgId || null });
    if (error) return box.innerHTML = `<div class="s-empty">${esc(friendlyErr(error))}</div>`;
    const head = data.contact?.full_name || data.org?.name || '—';
    box.innerHTML = `
      <div class="s-panel">
        <button class="btn ghost sm" id="pBack">← ${esc(t('back'))}</button>
        <h2 style="margin:10px 0 4px">${esc(head)}</h2>
        <div class="s-card-meta">${esc(data.contact?.phone || '')} ${esc(data.contact?.area || data.org?.area || '')}</div>
        ${data.contact ? `<div class="s-card-btns"><button class="btn sm ghost" id="pLinkSchool">${esc(t('link_school'))}</button></div>` : ''}
      </div>
      <div class="s-panel">
        <h3>${esc(t('opportunities'))}</h3>
        ${(data.opportunities || []).map(o => `
          <div class="s-card">
            <div class="s-card-head">
              <span class="s-card-title">${esc(t(o.track))} — ${esc(o.client_name)} (${esc(o.term)})</span>
              <span class="s-pill ${scoreClass(o.score)}">${o.score}/100</span>
            </div>
            <div class="s-card-meta">${esc(S.lang === 'ar' ? o.stage_ar : o.stage_en)} · ${esc(o.status)} · ${esc(nameOf(o.owner_id))}</div>
            <div class="s-card-btns">
              <button class="btn sm" data-sched="${o.opp_id}">${esc(t('schedule_next'))}</button>
              <button class="btn ghost sm" data-why-idx="${o.opp_id}">${esc(t('why'))}</button>
              ${isMgr() ? `<button class="btn ghost sm" data-share-opp="${o.opp_id}">🔐 مشاركة (${(o.shares || []).length})</button>` : ''}
            </div>
          </div>`).join('') || `<div class="s-empty">${esc(t('no_open_opp'))}</div>`}
      </div>
      <div class="s-panel">
        <h3>${esc(t('roles'))}</h3>
        ${(data.roles || []).map(r => `<div class="s-card-meta">• ${esc(r.contact_name)} — ${esc(r.role)} @ ${esc(r.org_name)}</div>`).join('') || `<div class="s-empty">—</div>`}
      </div>
      <div class="s-panel">
        <h3>${esc(t('timeline'))}</h3>
        ${(data.timeline || []).map(a => `
          <div class="s-timeline-item">
            <b>${esc(a.summary)}</b> ${a.is_extra_visit ? '<span class="s-pill info">زيارة إضافية</span>' : ''}
            ${a.objection ? `<div style="font-size:12.5px;color:var(--ret)">الاعتراض: ${esc(a.objection)}</div>` : ''}
            ${a.promised ? `<div style="font-size:12.5px;color:var(--ok)">الوعد: ${esc(a.promised)}</div>` : ''}
            ${a.voice_path ? `<div style="margin-top:6px"><button class="btn ghost sm" data-vplay-path="${esc(a.voice_path)}">▶ تشغيل الصوت</button></div>` : ''}
            ${a.transcript ? `<div class="s-transcript">📝 ${esc(a.transcript)}</div>` : (a.transcript_status === 'pending' ? `<div class="s-transcript">⏳ بانتظار التفريغ الصوتي...</div>` : '')}
            <small>${esc(a.source)} · ${esc(nameOf(a.actor))} · ${fmtDT(a.occurred_at)}</small>
          </div>`).join('') || `<div class="s-empty">${esc(t('no_data'))}</div>`}
      </div>
    `;
    box.querySelector('#pBack').onclick = () => { S.profileRef = null; renderClients(box); };
    box.querySelectorAll('[data-sched]').forEach(b => b.onclick = () => openScheduleDialog(b.dataset.sched));
    box.querySelectorAll('[data-why-idx]').forEach(b => b.onclick = () => {
      const opp = (data.opportunities || []).find(x => x.opp_id === b.dataset.whyIdx);
      if (opp) openWhyDialog(opp);
    });
    box.querySelectorAll('[data-share-opp]').forEach(b => b.onclick = () => {
      const opp = (data.opportunities || []).find(x => x.opp_id === b.dataset.shareOpp);
      if (opp) window.SalesField?.openShareDialog({ sb: S.sb, profiles: S.profiles, dlgEl, closeDlg, rerender: () => renderProfile(box, contactId, orgId) }, opp);
    });
    box.querySelectorAll('[data-vplay-path]').forEach(b => b.onclick = () => {
      window.SalesField?.loadVoiceAudio(S.sb, b, b.dataset.vplayPath);
    });
    const ls = box.querySelector('#pLinkSchool');
    if (ls) ls.onclick = () => openLinkSchoolDialog(contactId);
  }

  function openLinkSchoolDialog(contactId) {
    const dlg = dlgEl();
    dlg.innerHTML = `
      <div class="sd-head"><h3>${esc(t('link_school'))}</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <label>${esc(t('org_name'))}</label><input id="lsName" required>
        <label>${esc(t('area'))}</label><input id="lsArea">
        <div class="sd-foot">
          <button class="btn ghost" data-x>${esc(t('cancel'))}</button>
          <button class="btn" id="lsSave">${esc(t('save'))}</button>
        </div>
      </div>
    `;
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#lsSave').onclick = async () => {
      const nm = dlg.querySelector('#lsName').value.trim();
      if (!nm) return notify(t('err_missing'), true);
      const { error } = await S.sb.rpc('sales_quick_add', {
        p: { name: nm, org_name: nm, kind: 'school', contact_id: contactId, area: dlg.querySelector('#lsArea').value.trim(), purpose: 'فرصة مدرسة مرتبطة بمدرس داعم' },
      });
      if (error) return notify(friendlyErr(error), true);
      notify('تم إنشاء فرصة المدرسة ✓'); closeDlg(); render();
    };
    dlg.showModal();
  }

  function openScheduleDialog(oppId) {
    const dlg = dlgEl();
    dlg.innerHTML = `
      <div class="sd-head"><h3>${esc(t('schedule_next'))}</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <div class="sd-grid">
          <div><label>النوع</label><select id="scKind"><option value="call">${esc(t('calls_stat'))}</option><option value="meeting">${esc(t('meetings_stat'))}</option><option value="visit">${esc(t('visits_stat'))}</option><option value="followup">متابعة</option></select></div>
          <div><label>الموعد</label><input type="datetime-local" id="scAt"></div>
          <div><label>المنفّذ</label><select id="scExec">${(S.profiles || []).filter(p => p.active).map(p => `<option value="${p.id}" ${p.id === S.me.id ? 'selected' : ''}>${esc(p.full_name || p.email)}</option>`).join('')}</select></div>
          <div><label>المدة (دقيقة)</label><input type="number" id="scDur" value="30"></div>
        </div>
        <label>الغرض / العنوان</label><input id="scPurp">
        <label>رابط الاجتماع (إن وجد)</label><input id="scLink">
        <div id="scWarn"></div>
        <div class="sd-foot">
          <button class="btn ghost" data-x>${esc(t('cancel'))}</button>
          <button class="btn" id="scSave">${esc(t('save'))}</button>
        </div>
      </div>
    `;
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    dlg.querySelector('#scSave').onclick = async () => {
      const atVal = dlg.querySelector('#scAt').value;
      const { data, error } = await S.sb.rpc('sales_schedule', {
        p: {
          opp_id: oppId,
          kind: dlg.querySelector('#scKind').value,
          executor_id: dlg.querySelector('#scExec').value,
          starts_at: atVal ? new Date(atVal).toISOString() : null,
          duration_min: Number(dlg.querySelector('#scDur').value || 30),
          purpose: dlg.querySelector('#scPurp').value.trim(),
          link: dlg.querySelector('#scLink').value.trim(),
        },
      });
      if (error) return notify(friendlyErr(error), true);
      if (data?.conflict) {
        dlg.querySelector('#scWarn').innerHTML = `<div class="sd-warn">تعارض مع موعد آخر للمنفذ! اختر وقتًا آخر.</div>`;
        return;
      }
      notify('تمت الجدولة ✓'); closeDlg(); await loadTaskIds(); render();
    };
    dlg.showModal();
  }

  /* ================= 5) SETTINGS (MANAGER) ================= */
  async function renderSettings(box) {
    const [{ data: members }, { data: settings }, { data: sRules }, { data: fRules }, { data: sugs }] = await Promise.all([
      S.sb.from('sales_members').select('*'),
      S.sb.from('sales_settings').select('*').eq('id', 1).maybeSingle(),
      S.sb.from('sales_score_rules').select('*').eq('active', true).order('track').order('points', { ascending: false }),
      S.sb.from('sales_followup_rules').select('*').order('code'),
      S.sb.from('sales_suggestions').select('*').eq('state', 'proposed').order('created_at', { ascending: false }).limit(30),
    ]);
    const mMap = Object.fromEntries((members || []).map(m => [m.user_id, m]));

    box.innerHTML = `
      <div class="s-panel">
        <h3>${esc(t('suggestions_inbox'))} (${(sugs || []).length})</h3>
        ${(sugs || []).map(sg => `
          <div class="s-card">
            <div class="s-card-head"><b>${esc(sg.title_ar)}</b><small>${fmtDT(sg.due_at)}</small></div>
            <div class="s-card-btns">
              <button class="btn ok sm" data-sga="${sg.id}|approve">${esc(t('approve'))}</button>
              <button class="btn ghost sm" data-sga="${sg.id}|postpone">${esc(t('postpone'))}</button>
              <button class="btn danger sm" data-sga="${sg.id}|reject">${esc(t('reject'))}</button>
            </div>
          </div>`).join('') || `<div class="s-empty">${esc(t('no_data'))}</div>`}
      </div>
      <div class="s-panel">
        <h3>${esc(t('members'))}</h3>
        <div class="s-table-wrap"><table class="s-table">
          <tbody>
            ${(S.profiles || []).filter(p => p.active).map(p => {
              const cur = mMap[p.id];
              return `<tr>
                <td><b>${esc(p.full_name || p.email)}</b> ${p.role === 'admin' ? '<span class="s-pill info">Admin</span>' : ''}</td>
                <td><select data-mr="${p.id}">
                  <option value="">—</option>
                  ${['manager', 'rep', 'field', 'support', 'finance'].map(r => `<option value="${r}" ${cur?.sales_role === r ? 'selected' : ''}>${esc(t('role_' + r))}</option>`).join('')}
                </select></td>
                <td><button class="btn sm ghost" data-msave="${p.id}">${esc(t('save'))}</button></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table></div>
      </div>
      <div class="s-panel">
        <h3>${esc(t('settings_work'))}</h3>
        <div class="s-filters">
          <input type="time" id="stStart" value="${esc(settings?.work_start?.slice(0, 5) || '09:00')}">
          <input type="time" id="stEnd" value="${esc(settings?.work_end?.slice(0, 5) || '17:00')}">
          <input id="stSchool" value="${esc(settings?.school_window || '09:00-12:00')}">
          <input id="stCenter" value="${esc(settings?.center_window || '14:00-20:00')}">
          <button class="btn sm" id="stSave">${esc(t('save'))}</button>
        </div>
      </div>
      <div class="s-panel">
        <h3>${esc(t('followup_rules'))}</h3>
        ${(fRules || []).map(r => `
          <div class="s-card-head" style="padding:6px 0;border-bottom:1px solid var(--line)">
            <span><b>${esc(r.template_ar)}</b> <small style="color:var(--muted)">(${esc(r.code)})</small></span>
            <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" style="width:auto" data-rtog="${r.code}" ${r.active ? 'checked' : ''}> ${r.active ? 'Active' : 'Off'}</label>
          </div>`).join('')}
      </div>
      <div class="s-panel">
        <h3>${esc(t('score_rules'))}</h3>
        <div class="s-table-wrap"><table class="s-table">
          <thead><tr><th>المسار</th><th>الشرط</th><th>النقاط</th></tr></thead>
          <tbody>
            ${(sRules || []).map(r => `<tr><td>${esc(t(r.track))}</td><td>${esc(S.lang === 'ar' ? r.label_ar : r.label_en)}</td><td><b>${r.points}</b></td></tr>`).join('')}
          </tbody>
        </table></div>
      </div>
    `;

    box.querySelectorAll('[data-msave]').forEach(b => b.onclick = async () => {
      const uid = b.dataset.msave;
      const role = box.querySelector(`[data-mr="${uid}"]`).value;
      if (!role) return;
      const { error } = await S.sb.rpc('sales_member_set', { p_user: uid, p_role: role, p_active: true });
      if (error) return notify(friendlyErr(error), true);
      notify('تم حفظ الدور ✓');
    });
    box.querySelector('#stSave').onclick = async () => {
      const { error } = await S.sb.rpc('sales_settings_update', {
        p: {
          work_start: box.querySelector('#stStart').value,
          work_end: box.querySelector('#stEnd').value,
          school_window: box.querySelector('#stSchool').value,
          center_window: box.querySelector('#stCenter').value,
        },
      });
      if (error) return notify(friendlyErr(error), true);
      notify('تم حفظ الإعدادات ✓');
    };
    box.querySelectorAll('[data-rtog]').forEach(ch => ch.onchange = async () => {
      const { error } = await S.sb.rpc('sales_rule_toggle', { p_code: ch.dataset.rtog, p_active: ch.checked });
      if (error) return notify(friendlyErr(error), true);
      notify('تم التحديث ✓');
    });
    box.querySelectorAll('[data-sga]').forEach(b => b.onclick = async () => {
      const [id, act] = b.dataset.sga.split('|');
      let reason = null;
      if (act === 'reject') { reason = prompt(t('err_reason')); if (!reason) return; }
      const { error } = await S.sb.rpc('sales_suggestion_act', { p_id: id, p_action: act, p_edit: {}, p_reason: reason });
      if (error) return notify(friendlyErr(error), true);
      notify('تم التنفيذ ✓'); renderSettings(box);
    });
  }

  /* ================= QUICK ADD ================= */
  function openQuickAdd() {
    const dlg = dlgEl();
    let linkedContact = null, linkedOrg = null, coords = {};
    dlg.innerHTML = `
      <div class="sd-head"><h3>${esc(t('quick_add'))}</h3><button class="sd-x" data-x>×</button></div>
      <div class="sd-body">
        <div class="sd-grid">
          <div><label>${esc(t('name'))} *</label><input id="qaName"></div>
          <div><label>النوع</label><select id="qaKind">
            <option value="teacher">${esc(t('teacher'))}</option>
            <option value="school">${esc(t('school'))}</option>
            <option value="center">${esc(t('center'))}</option>
            <option value="unknown">${esc(t('unknown'))}</option>
          </select></div>
          <div><label>${esc(t('phone'))}</label><input id="qaPhone"></div>
          <div><label>${esc(t('area'))}</label><input id="qaArea"></div>
        </div>
        <label>${esc(t('org_name'))}</label><input id="qaOrg">
        <div id="qaCands"></div>
        <div class="sd-grid" style="margin-top:8px">
          <div><label>الموعد (اختياري)</label><input type="datetime-local" id="qaAt"></div>
          <div style="display:flex;align-items:flex-end"><button class="btn ghost sm" type="button" id="qaGps">📍 ${esc(t('use_gps'))}</button></div>
        </div>
        <div id="qaGpsMsg" style="font-size:12px;color:var(--muted);margin-top:4px"></div>
        <div class="sd-foot">
          <button class="btn ghost" data-x>${esc(t('cancel'))}</button>
          <button class="btn" id="qaSave">${esc(t('create_new'))}</button>
        </div>
      </div>
    `;
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = closeDlg);
    let st;
    dlg.querySelector('#qaName').oninput = e => {
      clearTimeout(st);
      const q = e.target.value.trim();
      if (q.length < 2) { dlg.querySelector('#qaCands').innerHTML = ''; return; }
      st = setTimeout(async () => {
        const { data } = await S.sb.rpc('sales_search', { q, kind: null });
        const cs = data?.contacts || [], os = data?.orgs || [];
        dlg.querySelector('#qaCands').innerHTML =
          cs.map(c => `<div class="sd-cand"><span>👤 ${esc(c.full_name)} ${esc(c.area || '')}</span><button class="btn ghost sm" data-lc="${c.id}">${esc(t('link_existing'))}</button></div>`).join('') +
          os.map(o => `<div class="sd-cand"><span>🏢 ${esc(o.name)} ${esc(o.area || '')}</span><button class="btn ghost sm" data-lo="${o.id}">${esc(t('link_existing'))}</button></div>`).join('');
        dlg.querySelectorAll('[data-lc]').forEach(b => b.onclick = () => { linkedContact = b.dataset.lc; notify('تم الربط بالسجل الموجود'); });
        dlg.querySelectorAll('[data-lo]').forEach(b => b.onclick = () => { linkedOrg = b.dataset.lo; notify('تم الربط بالجهة الموجودة'); });
      }, 300);
    };
    dlg.querySelector('#qaGps').onclick = () => {
      if (!navigator.geolocation) return notify('الموقع غير مدعوم', true);
      navigator.geolocation.getCurrentPosition(pos => {
        coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        dlg.querySelector('#qaGpsMsg').textContent = `✓ ${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`;
      }, () => notify('تعذّر تحديد الموقع', true));
    };
    dlg.querySelector('#qaSave').onclick = async () => {
      const nm = dlg.querySelector('#qaName').value.trim();
      if (!nm) return notify(t('err_missing'), true);
      const atVal = dlg.querySelector('#qaAt').value;
      const { error } = await S.sb.rpc('sales_quick_add', {
        p: {
          name: nm,
          kind: dlg.querySelector('#qaKind').value,
          phone: dlg.querySelector('#qaPhone').value.trim(),
          area: dlg.querySelector('#qaArea').value.trim(),
          org_name: dlg.querySelector('#qaOrg').value.trim(),
          contact_id: linkedContact,
          org_id: linkedOrg,
          starts_at: atVal ? new Date(atVal).toISOString() : null,
          ...coords,
        },
      });
      if (error) return notify(friendlyErr(error), true);
      notify('تمت الإضافة بنجاح ✓');
      closeDlg();
      await loadTaskIds();
      render();
    };
    dlg.showModal();
  }

  window.Sales = { init, open, refresh, reset, isSalesTask, openTask, visible: false };
})();
