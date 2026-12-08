/* ============================================================================
 * Agency Content & Video Production OS (v3.0 — Liquid Glass)
 * Tab 0: Start Here & Environment Setup (_CONFIG)
 * ============================================================================ */

(function () {
  function renderSetupView(root) {
    const App = window.App;
    const sub = App.state.prefs.setupSubTab || 'quickstart';
    const clients = App.state.data.config.clients || [];
    const activeClients = App.getActiveClients();
    const team = App.state.data.config.team || [];
    const activeTeam = App.getActiveTeam();
    const campaigns = App.state.data.config.campaigns || [];
    const events = App.state.data.config.events || [];

    const hasApi = Boolean(App.state.prefs.apiUrl && !App.state.prefs.demoMode);
    const hasCompleteClient = activeClients.some(c => c['Brief_Complete?']);
    const hasTeam = activeTeam.length >= 1;
    const hasActiveCamp = campaigns.some(c => c.Campaign_Status === 'Active');

    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-semibold tracking-tight text-ink-primary">0. Start Here &amp; Environment Setup (_CONFIG)</h1>
            <p class="text-xs text-ink-secondary">Onboard in 60 seconds, register clients &amp; 3×2 KPIs, manage team capacities, campaigns, shoot events &amp; Google Sheets sync</p>
          </div>
          <div class="glass-card inline-flex flex-wrap p-1 gap-1 text-xs rounded-full">
            <button data-setup-sub="quickstart" class="px-3.5 py-1.5 rounded-full font-semibold transition ${sub === 'quickstart' ? 'glass-nav-active' : 'text-ink-secondary hover:text-ink-primary'}">Quick-Start &amp; Map</button>
            <button data-setup-sub="clients" class="px-3.5 py-1.5 rounded-full font-semibold transition ${sub === 'clients' ? 'glass-nav-active' : 'text-ink-secondary hover:text-ink-primary'}">Clients &amp; 3×2 KPIs (${clients.length})</button>
            <button data-setup-sub="team" class="px-3.5 py-1.5 rounded-full font-semibold transition ${sub === 'team' ? 'glass-nav-active' : 'text-ink-secondary hover:text-ink-primary'}">Team &amp; Capacities (${team.length})</button>
            <button data-setup-sub="api" class="px-3.5 py-1.5 rounded-full font-semibold transition ${sub === 'api' ? 'glass-nav-active' : 'text-ink-secondary hover:text-ink-primary'}">Campaigns, Events &amp; API</button>
          </div>
        </div>

        <!-- 4-Step Environment Readiness Strip -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div class="glass-card p-3.5 ${hasApi ? 'border-success-fg/30 bg-success-fg/5' : 'border-warning-fg/30 bg-warning-fg/5'}">
            <div class="font-semibold text-ink-secondary">Step 1: Sheet API Bridge</div>
            <div class="font-bold mt-1 ${hasApi ? 'text-success-fg' : 'text-warning-fg'}">${hasApi ? 'Live Connected' : 'Demo Mode (Click API tab)'}</div>
          </div>
          <div class="glass-card p-3.5 ${hasCompleteClient ? 'border-success-fg/30 bg-success-fg/5' : 'border-danger-fg/30 bg-danger-fg/5'}">
            <div class="font-semibold text-ink-secondary">Step 2: Client &amp; 8-Field Brief</div>
            <div class="font-bold mt-1 font-mono ${hasCompleteClient ? 'text-success-fg' : 'text-danger-fg'}">${activeClients.length} Active Client(s)</div>
          </div>
          <div class="glass-card p-3.5 ${hasTeam ? 'border-success-fg/30 bg-success-fg/5' : 'border-danger-fg/30 bg-danger-fg/5'}">
            <div class="font-semibold text-ink-secondary">Step 3: Team Roster &amp; Caps</div>
            <div class="font-bold mt-1 font-mono ${hasTeam ? 'text-success-fg' : 'text-danger-fg'}">${activeTeam.length} Active Member(s)</div>
          </div>
          <div class="glass-card p-3.5 ${hasActiveCamp ? 'border-success-fg/30 bg-success-fg/5' : 'border-warning-fg/30 bg-warning-fg/5'}">
            <div class="font-semibold text-ink-secondary">Step 4: Campaigns &amp; Shoots</div>
            <div class="font-bold mt-1 font-mono ${hasActiveCamp ? 'text-success-fg' : 'text-warning-fg'}">${campaigns.length} Campaign(s) · ${events.length} Event(s)</div>
          </div>
        </div>

        <div id="setup-sub-body"></div>
      </div>
    `;

    root.querySelectorAll('[data-setup-sub]').forEach(btn => {
      btn.onclick = () => {
        App.state.prefs.setupSubTab = btn.dataset.setupSub;
        App.savePrefs();
        renderSetupView(root);
      };
    });

    const body = document.getElementById('setup-sub-body');
    if (sub === 'quickstart') renderQuickStart(body);
    else if (sub === 'clients') renderClientsCrud(body);
    else if (sub === 'team') renderTeamCrud(body);
    else renderCampaignsEventsApi(body);
  }

  function renderQuickStart(container) {
    const App = window.App;
    const roles = [
      { role: 'Marketing Manager / Lead', tab: 'executive', btn: 'Open 1. Executive Radar', desc: 'Configure clients & capacities here in Tab 0, then monitor airing campaigns, Global Client Scorecard, and System Health exceptions in Tab 1.' },
      { role: 'Content Strategist / Writer', tab: 'strategy', btn: 'Open 2. Strategy Lab', desc: 'Ingest AI research (Prompt 1), build 6 Customer Lenses + Trend Funnel + WIN Bets in Tab 2, then shape Big Idea, 100% Pillars & Scripts in Tab 3.' },
      { role: 'Account Lead / PM', tab: 'clienthub', btn: 'Open 4. Client Hub & Calendar', desc: 'Review Client Guardrails, Pillar/70-20-10 Mix, Full-Month Dual-Layer Calendar, and QA-gated Kanban in Tab 4.' },
      { role: 'Creator / Talent / Video Editor', tab: 'rolequeues', btn: 'Open 5. Role Queues & Shoots', desc: 'Work from your Ready Queue and print Location → Talent Batch Shoot Call Sheets in Tab 5; log/optimize 3×2 ROI in Tab 6.' }
    ];

    container.innerHTML = `
      <div class="space-y-5">
        <div class="glass-card p-5 space-y-3">
          <h2 class="text-sm font-semibold text-ink-primary">End-to-End Agency Operating Flow (7 + 1 Workspaces)</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 text-[11px] font-bold text-center">
            <div class="p-2.5 rounded-lg bg-warning-fg/10 border border-warning-fg/30 text-warning-fg">0. Setup (_CONFIG)<div class="font-normal text-[10px] text-ink-secondary mt-0.5">Clients · Team · API</div></div>
            <div class="p-2.5 rounded-lg bg-primary/10 border border-primary/30 text-primary-ink">1. Executive Radar<div class="font-normal text-[10px] text-ink-secondary mt-0.5">Airing · Health · Caps</div></div>
            <div class="p-2.5 rounded-lg bg-secondary/10 border border-secondary/30 text-secondary">2. Strategy Lab<div class="font-normal text-[10px] text-ink-secondary mt-0.5">Intel · Lenses · WIN</div></div>
            <div class="p-2.5 rounded-lg bg-secondary/10 border border-secondary/30 text-secondary">3. Brainstorm Studio<div class="font-normal text-[10px] text-ink-secondary mt-0.5">Quick Look · Scripts</div></div>
            <div class="p-2.5 rounded-lg bg-primary/10 border border-primary/30 text-primary-ink">4. Client Hub<div class="font-normal text-[10px] text-ink-secondary mt-0.5">Calendar · Kanban</div></div>
            <div class="p-2.5 rounded-lg bg-secondary/10 border border-secondary/30 text-secondary">5. Role Queues<div class="font-normal text-[10px] text-ink-secondary mt-0.5">Ready · Call Sheet</div></div>
            <div class="p-2.5 rounded-lg bg-success-fg/10 border border-success-fg/30 text-success-fg">6. 3×2 Impact<div class="font-normal text-[10px] text-ink-secondary mt-0.5">Matrix · Feedback Loop</div></div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${roles.map(r => `
            <div class="glass-card glass-card-interactive p-4 flex flex-col justify-between gap-3">
              <div>
                <div class="text-xs font-bold text-ink-primary">${App.esc(r.role)}</div>
                <p class="text-xs text-ink-secondary mt-1 leading-relaxed">${App.esc(r.desc)}</p>
              </div>
              <div>
                <button data-jump-tab="${App.esc(r.tab)}" class="glass-cta px-3.5 h-8 text-xs font-semibold">${App.esc(r.btn)}</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-jump-tab]').forEach(btn => {
      btn.onclick = () => App.navigate(btn.dataset.jumpTab);
    });
  }

  function renderClientsCrud(container) {
    const App = window.App;
    const clients = App.state.data.config.clients || [];

    container.innerHTML = `
      <div class="glass-card overflow-hidden">
        <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between gap-3">
          <div>
            <h2 class="text-sm font-semibold text-ink-primary">Clients Registry, 8-Field Brief Lock, SLAs &amp; 3×2 KPI Thresholds</h2>
            <p class="text-[11px] text-ink-secondary">Edit any client's brief, revision cap, SLA hours, or 3×2 targets—changes sync to _CONFIG Table 2A.</p>
          </div>
          <button id="btn-new-client-modal" class="glass-cta px-3.5 h-8 text-xs font-semibold whitespace-nowrap shrink-0">+ Add Client</button>
        </div>
        <div class="overflow-x-auto">
          <table class="glass-table w-full text-left text-xs">
            <thead class="font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th class="px-4 py-2.5">Client_ID</th>
                <th class="px-4 py-2.5">Client Name</th>
                <th class="px-4 py-2.5">Status</th>
                <th class="px-4 py-2.5">Brief Lock</th>
                <th class="px-4 py-2.5">Rev Cap / SLA</th>
                <th class="px-4 py-2.5">3×2 Targets (Min / Hook / ER / CVR / ROAS)</th>
                <th class="px-4 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${clients.map(c => `
                <tr>
                  <td class="px-4 py-3 font-mono font-bold text-primary-ink">${App.esc(c.Client_ID)}</td>
                  <td class="px-4 py-3 font-semibold text-ink-primary">${App.esc(c.Client_Name)}<div class="text-[11px] text-ink-secondary font-normal">${App.esc(c.Industry_Niche)}</div></td>
                  <td class="px-4 py-3"><span class="glass-badge px-2.5 py-0.5 ${c.Client_Status === 'Active' ? 'glass-badge-success' : c.Client_Status === 'Archived' ? 'bg-subtle text-ink-secondary border border-border-strong' : 'glass-badge-warning'}">${App.esc(c.Client_Status)}</span></td>
                  <td class="px-4 py-3"><span class="glass-badge px-2.5 py-0.5 ${c['Brief_Complete?'] ? 'glass-badge-success' : 'glass-badge-danger'}">${c['Brief_Complete?'] ? 'Complete' : 'Incomplete'}</span></td>
                  <td class="px-4 py-3 text-ink-secondary font-mono">${App.esc(c.Max_Revisions)} revs · ${App.esc(c.Review_SLA_Hours)}h (${App.esc(c.Timeout_Policy)})</td>
                  <td class="px-4 py-3 text-ink-secondary font-mono text-[11px] tabular-nums">${App.fmtNum(c.Min_Scale_Views)} | ${App.fmtPct(c['Target_Hook_Rate_%'])} | ${App.fmtPct(c['Target_ER_%'])} | ${App.fmtPct(c['Target_CVR_%'])} | ${Number(c.Target_ROAS || 0).toFixed(1)}x</td>
                  <td class="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                    <button data-edit-client="${App.esc(c.Client_ID)}" class="glass-pill px-2.5 py-1 text-[11px] font-semibold text-primary-ink">Edit</button>
                    ${c.Client_Status !== 'Archived'
                      ? `<button data-archive-client="${App.esc(c.Client_ID)}" class="glass-pill px-2.5 py-1 text-[11px] font-semibold text-ink-secondary hover:text-danger-fg">Archive</button>`
                      : `<button data-activate-client="${App.esc(c.Client_ID)}" class="glass-badge glass-badge-success px-2.5 py-1 cursor-pointer">Restore</button>`}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('btn-new-client-modal').onclick = () => openClientModal(null);
    container.querySelectorAll('[data-edit-client]').forEach(btn => {
      btn.onclick = () => openClientModal(App.getClientById(btn.dataset.editClient));
    });
    container.querySelectorAll('[data-archive-client]').forEach(btn => {
      btn.onclick = async () => {
        const cid = btn.dataset.archiveClient;
        if (!confirm(`Archive client ${cid}? Historical analytics remain intact, and ${cid} will be hidden from active dropdowns.`)) return;
        await App.apiPost('updateCampaignPillar', { entityType: 'client', id: cid, fields: { Client_Status: 'Archived' } });
        App.toast(`Archived ${cid}`, 'info');
      };
    });
    container.querySelectorAll('[data-activate-client]').forEach(btn => {
      btn.onclick = async () => {
        const cid = btn.dataset.activateClient;
        await App.apiPost('updateCampaignPillar', { entityType: 'client', id: cid, fields: { Client_Status: 'Active' } });
        App.toast(`Restored ${cid} to Active`, 'success');
      };
    });
  }

  function openClientModal(existing) {
    const App = window.App;
    const isEdit = Boolean(existing);
    const c = existing || {
      Client_ID: `CLI-${String((App.state.data.config.clients || []).length + 1).padStart(3, '0')}`,
      Client_Status: 'Active', Max_Revisions: 2, Review_SLA_Hours: 48, Timeout_Policy: 'Auto-Hold',
      Min_Scale_Views: 15000, Target_CPM: 45000, 'Target_Hook_Rate_%': 0.35, 'Target_CTR_%': 0.018,
      'Target_ER_%': 0.045, 'Target_CVR_%': 0.03, Target_CPA: 180000, Target_ROAS: 2.8
    };

    App.openModal(`
      <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
        <h3 class="text-sm font-semibold text-ink-primary">${isEdit ? `Edit Client ${App.esc(c.Client_ID)}` : '+ Register New Client (_CONFIG Table 2A)'}</h3>
        <button type="button" onclick="window.App.closeModal()" aria-label="Close modal" class="glass-pill w-7 h-7 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary text-xs">✕</button>
      </div>
      <form id="client-crud-form" class="p-5 space-y-3 text-xs overflow-y-auto">
        <div class="grid grid-cols-3 gap-3">
          <div><label class="block font-semibold text-ink-secondary mb-1">Client_ID</label><input name="Client_ID" value="${App.esc(c.Client_ID)}" ${isEdit ? 'readonly class="glass-input w-full px-2.5 py-1.5 font-mono font-bold opacity-70"' : 'required class="glass-input w-full px-2.5 py-1.5 font-mono"'} /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Client Name</label><input name="Client_Name" value="${App.esc(c.Client_Name || '')}" required class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Status</label><select name="Client_Status" class="glass-input w-full px-2.5 py-1.5">${['Active', 'Paused', 'Archived'].map(s => `<option value="${s}" ${c.Client_Status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold text-ink-secondary mb-1">Industry / Niche</label><input name="Industry_Niche" value="${App.esc(c.Industry_Niche || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Brand Tone</label><input name="Brand_Tone" value="${App.esc(c.Brand_Tone || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Target Audience (ICP)</label><input name="Target_Audience_ICP" value="${App.esc(c.Target_Audience_ICP || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Core Offer / CTA</label><input name="Core_Offer_CTA" value="${App.esc(c.Core_Offer_CTA || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div class="col-span-2"><label class="block font-semibold text-danger-fg mb-1">Do Not Do Rules / Guardrails</label><input name="Do_Not_Do_Rules" value="${App.esc(c.Do_Not_Do_Rules || '')}" class="glass-input w-full px-2.5 py-1.5 border-danger-fg/40" /></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Drive Root URL</label><input name="Drive_Root_URL" value="${App.esc(c.Drive_Root_URL || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
        </div>
        <div class="grid grid-cols-3 gap-3 border-t border-border-hairline pt-3">
          <div><label class="block font-semibold text-ink-secondary mb-1">Max Revisions</label><input type="number" name="Max_Revisions" value="${Number(c.Max_Revisions || 2)}" class="glass-input w-full px-2.5 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Review SLA (Hours)</label><input type="number" name="Review_SLA_Hours" value="${Number(c.Review_SLA_Hours || 48)}" class="glass-input w-full px-2.5 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Timeout Policy</label><select name="Timeout_Policy" class="glass-input w-full px-2.5 py-1.5">${['Auto-Hold', 'Auto-Publish'].map(p => `<option value="${p}" ${c.Timeout_Policy === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
        </div>
        <div class="grid grid-cols-4 gap-2 border-t border-border-hairline pt-3">
          <div><label class="block font-semibold text-ink-secondary mb-1">Min Scale Views</label><input type="number" name="Min_Scale_Views" value="${Number(c.Min_Scale_Views || 15000)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target Hook %</label><input type="number" step="0.01" name="Target_Hook_Rate_%" value="${Number(c['Target_Hook_Rate_%'] || 0.35)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target ER %</label><input type="number" step="0.005" name="Target_ER_%" value="${Number(c['Target_ER_%'] || 0.045)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target CVR %</label><input type="number" step="0.005" name="Target_CVR_%" value="${Number(c['Target_CVR_%'] || 0.03)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target CTR %</label><input type="number" step="0.002" name="Target_CTR_%" value="${Number(c['Target_CTR_%'] || 0.018)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target CPM</label><input type="number" name="Target_CPM" value="${Number(c.Target_CPM || 45000)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target CPA</label><input type="number" name="Target_CPA" value="${Number(c.Target_CPA || 180000)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target ROAS</label><input type="number" step="0.1" name="Target_ROAS" value="${Number(c.Target_ROAS || 2.8)}" class="glass-input w-full px-2 py-1.5 font-mono" /></div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-border-hairline">
          <button type="button" onclick="window.App.closeModal()" class="glass-pill px-4 h-8 font-semibold text-ink-secondary hover:text-ink-primary">Cancel</button>
          <button type="submit" class="glass-cta px-4 h-8 font-semibold">${isEdit ? 'Save Client Changes' : 'Create Client'}</button>
        </div>
      </form>
    `);

    document.getElementById('client-crud-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const fields = Object.fromEntries(fd.entries());
      const cid = fields.Client_ID.trim();
      delete fields.Client_ID;
      ['Max_Revisions', 'Review_SLA_Hours', 'Min_Scale_Views', 'Target_CPM', 'Target_Hook_Rate_%', 'Target_CTR_%', 'Target_ER_%', 'Target_CVR_%', 'Target_CPA', 'Target_ROAS'].forEach(k => {
        fields[k] = Number(fields[k] || 0);
      });
      await App.apiPost('updateCampaignPillar', { entityType: 'client', id: cid, fields });
      if (!isEdit) {
        App.state.prefs.selectedClientId = cid;
        App.savePrefs();
      }
      App.toast(`${isEdit ? 'Updated' : 'Created'} client ${cid}`, 'success');
      App.closeModal();
    };
  }

  function renderTeamCrud(container) {
    const App = window.App;
    const team = App.state.data.config.team || [];
    container.innerHTML = `
      <div class="glass-card overflow-hidden">
        <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between gap-3">
          <div>
            <h2 class="text-sm font-semibold text-ink-primary">Team &amp; Weekly Capacity Registry (_CONFIG Table 2D)</h2>
            <p class="text-[11px] text-ink-secondary">Add teammates, adjust weekly asset capacity, or mark departed members Inactive without breaking historical records.</p>
          </div>
          <button id="btn-create-member" class="glass-cta px-3.5 h-8 text-xs font-semibold whitespace-nowrap shrink-0">+ Add Member</button>
        </div>
        <div class="overflow-x-auto">
          <table class="glass-table w-full text-left text-xs">
            <thead class="font-semibold uppercase text-[10px] tracking-wider">
              <tr><th class="px-4 py-2.5">Member_ID</th><th class="px-4 py-2.5">Name</th><th class="px-4 py-2.5">Primary Role</th><th class="px-4 py-2.5">Weekly Cap</th><th class="px-4 py-2.5">Email</th><th class="px-4 py-2.5">Status</th><th class="px-4 py-2.5 text-right">Actions</th></tr>
            </thead>
            <tbody>
              ${team.map(m => `
                <tr>
                  <td class="px-4 py-3 font-mono font-bold text-primary-ink">${App.esc(m.Member_ID)}</td>
                  <td class="px-4 py-3 font-semibold text-ink-primary">${App.esc(m.Member_Name)}</td>
                  <td class="px-4 py-3 text-ink-secondary">${App.esc(m.Primary_Role)}</td>
                  <td class="px-4 py-3 font-mono font-bold text-ink-primary">${App.esc(m.Weekly_Capacity)}</td>
                  <td class="px-4 py-3 text-ink-secondary">${App.esc(m.Email)}</td>
                  <td class="px-4 py-3"><span class="glass-badge px-2.5 py-0.5 ${m.Member_Status === 'Active' ? 'glass-badge-success' : 'bg-subtle text-ink-secondary border border-border-strong'}">${App.esc(m.Member_Status)}</span></td>
                  <td class="px-4 py-3 text-right space-x-1.5">
                    <button data-edit-member="${App.esc(m.Member_ID)}" class="glass-pill px-2.5 py-1 text-[11px] font-semibold text-primary-ink">Edit</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('btn-create-member').onclick = () => openMemberModal(null);
    container.querySelectorAll('[data-edit-member]').forEach(btn => {
      const m = (App.state.data.config.team || []).find(t => t.Member_ID === btn.dataset.editMember);
      btn.onclick = () => openMemberModal(m);
    });
  }

  function openMemberModal(existing) {
    const App = window.App;
    const isEdit = Boolean(existing);
    const m = existing || {
      Member_ID: `USR-${String((App.state.data.config.team || []).length + 1).padStart(2, '0')}`,
      Primary_Role: 'Video Editor', Weekly_Capacity: 8, Member_Status: 'Active'
    };
    App.openModal(`
      <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
        <h3 class="text-sm font-semibold text-ink-primary">${isEdit ? `Edit Member ${App.esc(m.Member_ID)}` : '+ Add Team Member (_CONFIG Table 2D)'}</h3>
        <button type="button" onclick="window.App.closeModal()" aria-label="Close modal" class="glass-pill w-7 h-7 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary text-xs">✕</button>
      </div>
      <form id="member-crud-form" class="p-5 space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold text-ink-secondary mb-1">Member_ID</label><input name="Member_ID" value="${App.esc(m.Member_ID)}" ${isEdit ? 'readonly class="glass-input w-full px-2.5 py-1.5 font-mono font-bold opacity-70"' : 'required class="glass-input w-full px-2.5 py-1.5 font-mono"'} /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Member Name</label><input name="Member_Name" value="${App.esc(m.Member_Name || '')}" required class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Primary Role</label><select name="Primary_Role" class="glass-input w-full px-2.5 py-1.5">${['PM', 'Strategist', 'Creator/Talent', 'Video Editor', 'Account Lead'].map(r => `<option value="${r}" ${m.Primary_Role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Weekly Capacity</label><input type="number" min="1" name="Weekly_Capacity" value="${Number(m.Weekly_Capacity || 8)}" required class="glass-input w-full px-2.5 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Email</label><input type="email" name="Email" value="${App.esc(m.Email || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Member Status</label><select name="Member_Status" class="glass-input w-full px-2.5 py-1.5">${['Active', 'Inactive'].map(s => `<option value="${s}" ${m.Member_Status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-border-hairline">
          <button type="button" onclick="window.App.closeModal()" class="glass-pill px-4 h-8 font-semibold text-ink-secondary hover:text-ink-primary">Cancel</button>
          <button type="submit" class="glass-cta px-4 h-8 font-semibold">Save Member</button>
        </div>
      </form>
    `);

    document.getElementById('member-crud-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const fields = Object.fromEntries(fd.entries());
      const mid = fields.Member_ID.trim();
      delete fields.Member_ID;
      fields.Weekly_Capacity = Number(fields.Weekly_Capacity || 8);
      await App.apiPost('updateCampaignPillar', { entityType: 'member', id: mid, fields });
      App.toast(`Saved member ${mid}`, 'success');
      App.closeModal();
    };
  }

  function renderCampaignsEventsApi(container) {
    const App = window.App;
    const campaigns = App.state.data.config.campaigns || [];
    const events = App.state.data.config.events || [];

    container.innerHTML = `
      <div class="space-y-5">
        <!-- Live Google Sheets API Connection -->
        <div class="glass-card p-5 space-y-3 text-xs">
          <div class="font-semibold text-ink-primary text-sm">Google Apps Script Web App Bridge (2-Way Sync)</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="md:col-span-2">
              <label class="block font-semibold text-ink-secondary mb-1">Web App URL</label>
              <input id="set-api-url" value="${App.esc(App.state.prefs.apiUrl)}" placeholder="https://script.google.com/macros/s/.../exec" class="glass-input w-full px-3 py-2 font-mono text-[11px]" />
            </div>
            <div>
              <label class="block font-semibold text-ink-secondary mb-1">API_SECRET Token</label>
              <input id="set-api-secret" type="password" value="${App.esc(App.state.prefs.apiSecret)}" class="glass-input w-full px-3 py-2 font-mono text-[11px]" />
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label class="glass-pill flex items-center gap-2 cursor-pointer px-3 py-1.5 border-warning-fg/30">
              <input id="set-demo-mode" type="checkbox" ${App.state.prefs.demoMode ? 'checked' : ''} class="w-4 h-4 accent-primary" />
              <span class="font-semibold text-warning-fg">Use Offline Demo Mode</span>
            </label>
            <button id="btn-save-api-settings" class="glass-cta px-4 h-8 font-semibold">Save &amp; Sync Now</button>
          </div>
        </div>

        <!-- Campaigns CRUD -->
        <div class="glass-card overflow-hidden">
          <div class="px-5 py-3 border-b border-border-hairline flex items-center justify-between">
            <h3 class="text-sm font-semibold text-ink-primary">Campaigns &amp; Airing Offers (_CONFIG Table 2B)</h3>
            <button id="btn-create-campaign" class="glass-cta px-3.5 h-8 text-xs font-semibold">+ Add Campaign</button>
          </div>
          <div class="overflow-x-auto">
            <table class="glass-table w-full text-left text-xs">
              <thead class="font-semibold uppercase text-[10px] tracking-wider">
                <tr><th class="px-4 py-2.5">Campaign_ID</th><th class="px-4 py-2.5">Client</th><th class="px-4 py-2.5">Name &amp; Airing Product</th><th class="px-4 py-2.5">Dates</th><th class="px-4 py-2.5">Airing?</th><th class="px-4 py-2.5 text-right">Edit</th></tr>
              </thead>
              <tbody>
                ${campaigns.map(c => `
                  <tr>
                    <td class="px-4 py-2.5 font-mono font-bold text-primary-ink">${App.esc(c.Campaign_ID)}</td>
                    <td class="px-4 py-2.5 font-mono text-ink-secondary">${App.esc(c.Client_ID)}</td>
                    <td class="px-4 py-2.5 font-semibold text-ink-primary">${App.esc(c.Campaign_Name)}<div class="text-[11px] text-ink-secondary font-normal">${App.esc(c.Airing_Product_Offer)}</div></td>
                    <td class="px-4 py-2.5 font-mono text-ink-secondary whitespace-nowrap">${App.esc(c.Start_Date)} → ${App.esc(c.End_Date)}</td>
                    <td class="px-4 py-2.5"><span class="glass-badge px-2.5 py-0.5 ${c['Is_Airing_Now?'] ? 'glass-badge-success' : 'bg-subtle text-ink-secondary border border-border-strong'}">${c['Is_Airing_Now?'] ? 'Airing Now' : App.esc(c.Campaign_Status)}</span></td>
                    <td class="px-4 py-2.5 text-right"><button data-edit-campaign="${App.esc(c.Campaign_ID)}" class="glass-pill px-2.5 py-1 text-[11px] font-semibold text-primary-ink">Edit</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Calendar Events & Batch Shoots CRUD -->
        <div class="glass-card overflow-hidden">
          <div class="px-5 py-3 border-b border-border-hairline flex items-center justify-between">
            <h3 class="text-sm font-semibold text-ink-primary">Calendar Milestones &amp; Batch Shoot Events (_CONFIG Table 2F)</h3>
            <button id="btn-create-event" class="glass-cta px-3.5 h-8 text-xs font-semibold">+ Add Event / Shoot</button>
          </div>
          <div class="overflow-x-auto">
            <table class="glass-table w-full text-left text-xs">
              <thead class="font-semibold uppercase text-[10px] tracking-wider">
                <tr><th class="px-4 py-2.5">Event_ID</th><th class="px-4 py-2.5">Client</th><th class="px-4 py-2.5">Date</th><th class="px-4 py-2.5">Type</th><th class="px-4 py-2.5">Title &amp; Location Notes</th><th class="px-4 py-2.5 text-right">Edit</th></tr>
              </thead>
              <tbody>
                ${events.map(ev => `
                  <tr>
                    <td class="px-4 py-2.5 font-mono font-bold text-primary-ink">${App.esc(ev.Event_ID)}</td>
                    <td class="px-4 py-2.5 font-mono text-ink-secondary">${App.esc(ev.Client_ID)}</td>
                    <td class="px-4 py-2.5 font-mono text-ink-secondary whitespace-nowrap">${App.esc(ev.Event_Date)}</td>
                    <td class="px-4 py-2.5"><span class="glass-badge glass-badge-iris px-2 py-0.5">${App.esc(ev.Event_Type)}</span></td>
                    <td class="px-4 py-2.5 font-semibold text-ink-primary">${App.esc(ev.Event_Title)}<div class="text-[11px] text-ink-secondary font-normal">${App.esc(ev.Location_Notes)}</div></td>
                    <td class="px-4 py-2.5 text-right"><button data-edit-event="${App.esc(ev.Event_ID)}" class="glass-pill px-2.5 py-1 text-[11px] font-semibold text-primary-ink">Edit</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-save-api-settings').onclick = async () => {
      App.state.prefs.apiUrl = document.getElementById('set-api-url').value.trim();
      App.state.prefs.apiSecret = document.getElementById('set-api-secret').value.trim();
      App.state.prefs.demoMode = document.getElementById('set-demo-mode').checked;
      App.savePrefs();
      await App.syncFromServer();
    };
    document.getElementById('btn-create-campaign').onclick = () => openCampaignModal(null);
    container.querySelectorAll('[data-edit-campaign]').forEach(btn => {
      btn.onclick = () => openCampaignModal(App.getCampaignById(btn.dataset.editCampaign));
    });
    document.getElementById('btn-create-event').onclick = () => openEventModal(null);
    container.querySelectorAll('[data-edit-event]').forEach(btn => {
      const ev = (App.state.data.config.events || []).find(x => x.Event_ID === btn.dataset.editEvent);
      btn.onclick = () => openEventModal(ev);
    });
  }

  function openCampaignModal(existing) {
    const App = window.App;
    const isEdit = Boolean(existing);
    const clients = App.getActiveClients();
    const today = new Date().toISOString().slice(0, 10);
    const end = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
    const c = existing || {
      Campaign_ID: `CMP-${String(App.state.prefs.selectedClientId || 'CLI-001').replace('CLI-', '')}-${String((App.state.data.config.campaigns || []).length + 1).padStart(2, '0')}`,
      Client_ID: App.state.prefs.selectedClientId || (clients[0] ? clients[0].Client_ID : 'CLI-001'),
      Primary_Objective: '1. Reach', Start_Date: today, End_Date: end,
      Target_Asset_Count: 16, Buffer_Slots_Reserved: 3, Campaign_Status: 'Active'
    };
    App.openModal(`
      <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
        <h3 class="text-sm font-semibold text-ink-primary">${isEdit ? `Edit Campaign ${App.esc(c.Campaign_ID)}` : '+ Add Campaign (_CONFIG Table 2B)'}</h3>
        <button type="button" onclick="window.App.closeModal()" aria-label="Close modal" class="glass-pill w-7 h-7 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary text-xs">✕</button>
      </div>
      <form id="campaign-crud-form" class="p-5 space-y-3 text-xs overflow-y-auto">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold text-ink-secondary mb-1">Campaign_ID</label><input name="Campaign_ID" value="${App.esc(c.Campaign_ID)}" ${isEdit ? 'readonly class="glass-input w-full px-2.5 py-1.5 font-mono font-bold opacity-70"' : 'required class="glass-input w-full px-2.5 py-1.5 font-mono"'} /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Client_ID</label><select name="Client_ID" class="glass-input w-full px-2.5 py-1.5">${clients.map(cl => `<option value="${App.esc(cl.Client_ID)}" ${c.Client_ID === cl.Client_ID ? 'selected' : ''}>${App.esc(cl.Client_ID)} — ${App.esc(cl.Client_Name)}</option>`).join('')}</select></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Campaign Name</label><input name="Campaign_Name" value="${App.esc(c.Campaign_Name || '')}" required class="glass-input w-full px-2.5 py-1.5" /></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Airing Product / Offer</label><input name="Airing_Product_Offer" value="${App.esc(c.Airing_Product_Offer || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Campaign Big Idea</label><input name="Campaign_Big_Idea" value="${App.esc(c.Campaign_Big_Idea || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Start Date</label><input type="date" name="Start_Date" value="${App.esc(c.Start_Date)}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">End Date</label><input type="date" name="End_Date" value="${App.esc(c.End_Date)}" class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Target Assets</label><input type="number" name="Target_Asset_Count" value="${Number(c.Target_Asset_Count || 16)}" class="glass-input w-full px-2.5 py-1.5 font-mono" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Status</label><select name="Campaign_Status" class="glass-input w-full px-2.5 py-1.5">${['Active', 'Completed', 'Archived'].map(s => `<option value="${s}" ${c.Campaign_Status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-border-hairline">
          <button type="button" onclick="window.App.closeModal()" class="glass-pill px-4 h-8 font-semibold text-ink-secondary hover:text-ink-primary">Cancel</button>
          <button type="submit" class="glass-cta px-4 h-8 font-semibold">Save Campaign</button>
        </div>
      </form>
    `);

    document.getElementById('campaign-crud-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const fields = Object.fromEntries(fd.entries());
      const id = fields.Campaign_ID.trim();
      delete fields.Campaign_ID;
      fields.Target_Asset_Count = Number(fields.Target_Asset_Count || 16);
      await App.apiPost('updateCampaignPillar', { entityType: 'campaign', id, fields });
      App.state.prefs.selectedCampaignId = id;
      App.savePrefs();
      App.toast(`Saved campaign ${id}`, 'success');
      App.closeModal();
    };
  }

  function openEventModal(existing) {
    const App = window.App;
    const isEdit = Boolean(existing);
    const clients = App.getActiveClients();
    const types = (App.state.data.config.enums && App.state.data.config.enums.Event_Types) || ['Batch Shoot Day', 'Campaign Launch', 'Client Review Sync', 'Key Holiday / Promo'];
    const ev = existing || {
      Event_ID: `EVT-202612-${String((App.state.data.config.events || []).length + 1).padStart(2, '0')}`,
      Client_ID: App.state.prefs.selectedClientId || 'ALL',
      Campaign_ID: App.state.prefs.selectedCampaignId || '',
      Event_Date: new Date().toISOString().slice(0, 10),
      Event_Type: 'Batch Shoot Day'
    };
    App.openModal(`
      <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
        <h3 class="text-sm font-semibold text-ink-primary">${isEdit ? `Edit Event ${App.esc(ev.Event_ID)}` : '+ Add Calendar Event / Batch Shoot (_CONFIG Table 2F)'}</h3>
        <button type="button" onclick="window.App.closeModal()" aria-label="Close modal" class="glass-pill w-7 h-7 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary text-xs">✕</button>
      </div>
      <form id="event-crud-form" class="p-5 space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold text-ink-secondary mb-1">Event_ID</label><input name="Event_ID" value="${App.esc(ev.Event_ID)}" ${isEdit ? 'readonly class="glass-input w-full px-2.5 py-1.5 font-mono font-bold opacity-70"' : 'required class="glass-input w-full px-2.5 py-1.5 font-mono"'} /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Client_ID</label><select name="Client_ID" class="glass-input w-full px-2.5 py-1.5"><option value="ALL" ${ev.Client_ID === 'ALL' ? 'selected' : ''}>ALL (Agency-Wide)</option>${clients.map(cl => `<option value="${App.esc(cl.Client_ID)}" ${ev.Client_ID === cl.Client_ID ? 'selected' : ''}>${App.esc(cl.Client_ID)}</option>`).join('')}</select></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Event Date</label><input type="date" name="Event_Date" value="${App.esc(ev.Event_Date)}" required class="glass-input w-full px-2.5 py-1.5" /></div>
          <div><label class="block font-semibold text-ink-secondary mb-1">Event Type</label><select name="Event_Type" class="glass-input w-full px-2.5 py-1.5">${types.map(t => `<option value="${App.esc(t)}" ${ev.Event_Type === t ? 'selected' : ''}>${App.esc(t)}</option>`).join('')}</select></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Event Title</label><input name="Event_Title" value="${App.esc(ev.Event_Title || '')}" required class="glass-input w-full px-2.5 py-1.5" /></div>
          <div class="col-span-2"><label class="block font-semibold text-ink-secondary mb-1">Location / Studio Notes</label><input name="Location_Notes" value="${App.esc(ev.Location_Notes || '')}" class="glass-input w-full px-2.5 py-1.5" /></div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-border-hairline">
          <button type="button" onclick="window.App.closeModal()" class="glass-pill px-4 h-8 font-semibold text-ink-secondary hover:text-ink-primary">Cancel</button>
          <button type="submit" class="glass-cta px-4 h-8 font-semibold">Save Event</button>
        </div>
      </form>
    `);

    document.getElementById('event-crud-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const fields = Object.fromEntries(fd.entries());
      const id = fields.Event_ID.trim();
      delete fields.Event_ID;
      fields.Campaign_ID = fields.Client_ID === 'ALL' ? '' : (App.state.prefs.selectedCampaignId || '');
      await App.apiPost('updateCampaignPillar', { entityType: 'event', id, fields });
      App.toast(`Saved event ${id}`, 'success');
      App.closeModal();
    };
  }

  window.App.openClientModal = openClientModal;
  window.App.openEventModal = openEventModal;
  window.App.openCampaignModal = openCampaignModal;
  window.App.registerView('setup', renderSetupView);
})();
