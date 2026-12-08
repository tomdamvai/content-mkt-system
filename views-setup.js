/* ============================================================================
 * Agency Content & Video Production OS (v2.5) — Tab 0: Start Here & Setup
 * Covers: Quick-Start & System Map, Clients & 3x2 Thresholds CRUD (_CONFIG!2A),
 *         Team & Capacities CRUD (_CONFIG!2D), Campaigns/Events (_CONFIG!2B/2F) & API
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
            <h1 class="text-xl font-extrabold text-slate-900">0. Start Here &amp; Environment Setup (_CONFIG)</h1>
            <p class="text-xs text-slate-500">Onboard in 60 seconds, register clients &amp; 3×2 KPIs, manage team capacities, campaigns, shoot events &amp; Google Sheets sync</p>
          </div>
          <div class="inline-flex flex-wrap rounded-lg border border-slate-300 bg-white p-1 gap-1 text-xs">
            <button data-setup-sub="quickstart" class="px-3 py-1.5 rounded-md font-semibold ${sub === 'quickstart' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Quick-Start &amp; Map</button>
            <button data-setup-sub="clients" class="px-3 py-1.5 rounded-md font-semibold ${sub === 'clients' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Clients &amp; 3×2 KPIs (${clients.length})</button>
            <button data-setup-sub="team" class="px-3 py-1.5 rounded-md font-semibold ${sub === 'team' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Team &amp; Capacities (${team.length})</button>
            <button data-setup-sub="api" class="px-3 py-1.5 rounded-md font-semibold ${sub === 'api' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Campaigns, Events &amp; API</button>
          </div>
        </div>

        <!-- 4-Step Environment Readiness Strip -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div class="p-3 rounded-xl border ${hasApi ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}">
            <div class="font-bold text-slate-700">Step 1: Sheet API Bridge</div>
            <div class="font-extrabold mt-1 ${hasApi ? 'text-emerald-800' : 'text-amber-800'}">${hasApi ? 'Live Connected' : 'Demo Mode (Click API tab)'}</div>
          </div>
          <div class="p-3 rounded-xl border ${hasCompleteClient ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}">
            <div class="font-bold text-slate-700">Step 2: Client &amp; 8-Field Brief</div>
            <div class="font-extrabold mt-1 ${hasCompleteClient ? 'text-emerald-800' : 'text-rose-800'}">${activeClients.length} Active Client(s)</div>
          </div>
          <div class="p-3 rounded-xl border ${hasTeam ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}">
            <div class="font-bold text-slate-700">Step 3: Team Roster &amp; Caps</div>
            <div class="font-extrabold mt-1 ${hasTeam ? 'text-emerald-800' : 'text-rose-800'}">${activeTeam.length} Active Member(s)</div>
          </div>
          <div class="p-3 rounded-xl border ${hasActiveCamp ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}">
            <div class="font-bold text-slate-700">Step 4: Campaigns &amp; Shoots</div>
            <div class="font-extrabold mt-1 ${hasActiveCamp ? 'text-emerald-800' : 'text-amber-800'}">${campaigns.length} Campaign(s) · ${events.length} Event(s)</div>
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
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
          <h2 class="text-sm font-bold text-slate-900">End-to-End Agency Operating Flow (7 + 1 Workspaces)</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 text-[11px] font-bold text-center">
            <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">0. Setup (_CONFIG)<div class="font-normal text-[10px] mt-0.5">Clients · Team · API</div></div>
            <div class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950">1. Executive Radar<div class="font-normal text-[10px] mt-0.5">Airing · Health · Caps</div></div>
            <div class="p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-950">2. Strategy Lab<div class="font-normal text-[10px] mt-0.5">Intel · Lenses · WIN</div></div>
            <div class="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-950">3. Brainstorm Studio<div class="font-normal text-[10px] mt-0.5">Quick Look · Scripts</div></div>
            <div class="p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-950">4. Client Hub<div class="font-normal text-[10px] mt-0.5">Calendar · Kanban</div></div>
            <div class="p-2.5 rounded-lg bg-purple-50 border border-purple-200 text-purple-950">5. Role Queues<div class="font-normal text-[10px] mt-0.5">Ready · Call Sheet</div></div>
            <div class="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950">6. 3×2 Impact<div class="font-normal text-[10px] mt-0.5">Matrix · Feedback Loop</div></div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${roles.map(r => `
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col justify-between gap-3">
              <div>
                <div class="text-xs font-extrabold text-slate-900">${App.esc(r.role)}</div>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">${App.esc(r.desc)}</p>
              </div>
              <div>
                <button data-jump-tab="${App.esc(r.tab)}" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-teal-600 text-white text-xs font-semibold transition">${App.esc(r.btn)}</button>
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
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 class="text-sm font-bold text-slate-900">Clients Registry, 8-Field Brief Lock, SLAs &amp; 3×2 KPI Thresholds</h2>
            <p class="text-[11px] text-slate-500">Edit any client's brief, revision cap, SLA hours, or 3×2 targets—changes sync to _CONFIG Table 2A.</p>
          </div>
          <button id="btn-new-client-modal" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold">+ Add Client</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-100 text-slate-600 font-semibold">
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
            <tbody class="divide-y divide-slate-100">
              ${clients.map(c => `
                <tr class="hover:bg-slate-50">
                  <td class="px-4 py-3 font-mono font-bold text-slate-900">${App.esc(c.Client_ID)}</td>
                  <td class="px-4 py-3 font-semibold text-slate-900">${App.esc(c.Client_Name)}<div class="text-[11px] text-slate-500 font-normal">${App.esc(c.Industry_Niche)}</div></td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${c.Client_Status === 'Active' ? 'bg-emerald-100 text-emerald-800' : c.Client_Status === 'Archived' ? 'bg-slate-200 text-slate-600' : 'bg-amber-100 text-amber-800'}">${App.esc(c.Client_Status)}</span></td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${c['Brief_Complete?'] ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${c['Brief_Complete?'] ? 'Complete' : 'Incomplete'}</span></td>
                  <td class="px-4 py-3 text-slate-700">${App.esc(c.Max_Revisions)} revs · ${App.esc(c.Review_SLA_Hours)}h (${App.esc(c.Timeout_Policy)})</td>
                  <td class="px-4 py-3 text-slate-600 font-mono text-[11px]">${App.fmtNum(c.Min_Scale_Views)} | ${App.fmtPct(c['Target_Hook_Rate_%'])} | ${App.fmtPct(c['Target_ER_%'])} | ${App.fmtPct(c['Target_CVR_%'])} | ${Number(c.Target_ROAS || 0).toFixed(1)}x</td>
                  <td class="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                    <button data-edit-client="${App.esc(c.Client_ID)}" class="px-2.5 py-1 rounded border border-blue-300 text-blue-700 font-semibold hover:bg-blue-50">Edit</button>
                    ${c.Client_Status !== 'Archived'
                      ? `<button data-archive-client="${App.esc(c.Client_ID)}" class="px-2.5 py-1 rounded border border-slate-300 text-slate-600 hover:bg-slate-100">Archive</button>`
                      : `<button data-activate-client="${App.esc(c.Client_ID)}" class="px-2.5 py-1 rounded border border-emerald-300 text-emerald-700 hover:bg-emerald-50">Restore</button>`}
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
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">${isEdit ? `Edit Client ${App.esc(c.Client_ID)}` : '+ Register New Client (_CONFIG Table 2A)'}</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <form id="client-crud-form" class="p-5 space-y-3 text-xs overflow-y-auto">
        <div class="grid grid-cols-3 gap-3">
          <div><label class="block font-semibold mb-1">Client_ID</label><input name="Client_ID" value="${App.esc(c.Client_ID)}" ${isEdit ? 'readonly class="w-full px-2 py-1.5 rounded border bg-slate-100 font-mono font-bold"' : 'required class="w-full px-2 py-1.5 rounded border border-slate-300 font-mono"'} /></div>
          <div><label class="block font-semibold mb-1">Client Name</label><input name="Client_Name" value="${App.esc(c.Client_Name || '')}" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Status</label><select name="Client_Status" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">${['Active', 'Paused', 'Archived'].map(s => `<option value="${s}" ${c.Client_Status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold mb-1">Industry / Niche</label><input name="Industry_Niche" value="${App.esc(c.Industry_Niche || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Brand Tone</label><input name="Brand_Tone" value="${App.esc(c.Brand_Tone || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Target Audience (ICP)</label><input name="Target_Audience_ICP" value="${App.esc(c.Target_Audience_ICP || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Core Offer / CTA</label><input name="Core_Offer_CTA" value="${App.esc(c.Core_Offer_CTA || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div class="col-span-2"><label class="block font-semibold mb-1 text-rose-800">Do Not Do Rules / Guardrails</label><input name="Do_Not_Do_Rules" value="${App.esc(c.Do_Not_Do_Rules || '')}" class="w-full px-2 py-1.5 rounded border border-rose-300 bg-rose-50" /></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Drive Root URL</label><input name="Drive_Root_URL" value="${App.esc(c.Drive_Root_URL || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
        </div>
        <div class="grid grid-cols-3 gap-3 border-t border-slate-200 pt-3">
          <div><label class="block font-semibold mb-1">Max Revisions</label><input type="number" name="Max_Revisions" value="${Number(c.Max_Revisions || 2)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Review SLA (Hours)</label><input type="number" name="Review_SLA_Hours" value="${Number(c.Review_SLA_Hours || 48)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Timeout Policy</label><select name="Timeout_Policy" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">${['Auto-Hold', 'Auto-Publish'].map(p => `<option value="${p}" ${c.Timeout_Policy === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
        </div>
        <div class="grid grid-cols-4 gap-2 border-t border-slate-200 pt-3">
          <div><label class="block font-semibold mb-1">Min Scale Views</label><input type="number" name="Min_Scale_Views" value="${Number(c.Min_Scale_Views || 15000)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target Hook %</label><input type="number" step="0.01" name="Target_Hook_Rate_%" value="${Number(c['Target_Hook_Rate_%'] || 0.35)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target ER %</label><input type="number" step="0.005" name="Target_ER_%" value="${Number(c['Target_ER_%'] || 0.045)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target CVR %</label><input type="number" step="0.005" name="Target_CVR_%" value="${Number(c['Target_CVR_%'] || 0.03)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target CTR %</label><input type="number" step="0.002" name="Target_CTR_%" value="${Number(c['Target_CTR_%'] || 0.018)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target CPM</label><input type="number" name="Target_CPM" value="${Number(c.Target_CPM || 45000)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target CPA</label><input type="number" name="Target_CPA" value="${Number(c.Target_CPA || 180000)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target ROAS</label><input type="number" step="0.1" name="Target_ROAS" value="${Number(c.Target_ROAS || 2.8)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700">${isEdit ? 'Save Client Changes' : 'Create Client'}</button>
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
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 class="text-sm font-bold text-slate-900">Team &amp; Weekly Capacity Registry (_CONFIG Table 2D)</h2>
            <p class="text-[11px] text-slate-500">Add teammates, adjust weekly asset capacity, or mark departed members Inactive without breaking historical records.</p>
          </div>
          <button id="btn-create-member" class="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold">+ Add Member</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-100 text-slate-600 font-semibold">
              <tr><th class="px-4 py-2.5">Member_ID</th><th class="px-4 py-2.5">Name</th><th class="px-4 py-2.5">Primary Role</th><th class="px-4 py-2.5">Weekly Cap</th><th class="px-4 py-2.5">Email</th><th class="px-4 py-2.5">Status</th><th class="px-4 py-2.5 text-right">Actions</th></tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${team.map(m => `
                <tr class="hover:bg-slate-50">
                  <td class="px-4 py-3 font-mono font-bold">${App.esc(m.Member_ID)}</td>
                  <td class="px-4 py-3 font-semibold">${App.esc(m.Member_Name)}</td>
                  <td class="px-4 py-3">${App.esc(m.Primary_Role)}</td>
                  <td class="px-4 py-3 font-bold">${App.esc(m.Weekly_Capacity)}</td>
                  <td class="px-4 py-3 text-slate-500">${App.esc(m.Email)}</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${m.Member_Status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">${App.esc(m.Member_Status)}</span></td>
                  <td class="px-4 py-3 text-right space-x-1.5">
                    <button data-edit-member="${App.esc(m.Member_ID)}" class="px-2.5 py-1 rounded border border-blue-300 text-blue-700 font-semibold hover:bg-blue-50">Edit</button>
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
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">${isEdit ? `Edit Member ${App.esc(m.Member_ID)}` : '+ Add Team Member (_CONFIG Table 2D)'}</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <form id="member-crud-form" class="p-5 space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold mb-1">Member_ID</label><input name="Member_ID" value="${App.esc(m.Member_ID)}" ${isEdit ? 'readonly class="w-full px-2 py-1.5 rounded border bg-slate-100 font-mono font-bold"' : 'required class="w-full px-2 py-1.5 rounded border border-slate-300 font-mono"'} /></div>
          <div><label class="block font-semibold mb-1">Member Name</label><input name="Member_Name" value="${App.esc(m.Member_Name || '')}" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Primary Role</label><select name="Primary_Role" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">${['PM', 'Strategist', 'Creator/Talent', 'Video Editor', 'Account Lead'].map(r => `<option value="${r}" ${m.Primary_Role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
          <div><label class="block font-semibold mb-1">Weekly Capacity</label><input type="number" min="1" name="Weekly_Capacity" value="${Number(m.Weekly_Capacity || 8)}" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Email</label><input type="email" name="Email" value="${App.esc(m.Email || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Member Status</label><select name="Member_Status" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">${['Active', 'Inactive'].map(s => `<option value="${s}" ${m.Member_Status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700">Save Member</button>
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
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3 text-xs">
          <div class="font-bold text-slate-900 text-sm">Google Apps Script Web App Bridge (2-Way Sync)</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="md:col-span-2">
              <label class="block font-semibold text-slate-700 mb-1">Web App URL</label>
              <input id="set-api-url" value="${App.esc(App.state.prefs.apiUrl)}" placeholder="https://script.google.com/macros/s/.../exec" class="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-[11px]" />
            </div>
            <div>
              <label class="block font-semibold text-slate-700 mb-1">API_SECRET Token</label>
              <input id="set-api-secret" type="password" value="${App.esc(App.state.prefs.apiSecret)}" class="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-[11px]" />
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label class="flex items-center gap-2 cursor-pointer bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
              <input id="set-demo-mode" type="checkbox" ${App.state.prefs.demoMode ? 'checked' : ''} class="w-4 h-4 text-teal-600" />
              <span class="font-semibold text-amber-900">Use Offline Demo Mode</span>
            </label>
            <button id="btn-save-api-settings" class="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold">Save &amp; Sync Now</button>
          </div>
        </div>

        <!-- Campaigns CRUD -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 class="text-sm font-bold text-slate-900">Campaigns &amp; Airing Offers (_CONFIG Table 2B)</h3>
            <button id="btn-create-campaign" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold">+ Add Campaign</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-100 text-slate-600 font-semibold">
                <tr><th class="px-4 py-2">Campaign_ID</th><th class="px-4 py-2">Client</th><th class="px-4 py-2">Name &amp; Airing Product</th><th class="px-4 py-2">Dates</th><th class="px-4 py-2">Airing?</th><th class="px-4 py-2 text-right">Edit</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${campaigns.map(c => `
                  <tr>
                    <td class="px-4 py-2.5 font-mono font-bold">${App.esc(c.Campaign_ID)}</td>
                    <td class="px-4 py-2.5">${App.esc(c.Client_ID)}</td>
                    <td class="px-4 py-2.5 font-semibold">${App.esc(c.Campaign_Name)}<div class="text-[11px] text-slate-500 font-normal">${App.esc(c.Airing_Product_Offer)}</div></td>
                    <td class="px-4 py-2.5 whitespace-nowrap">${App.esc(c.Start_Date)} → ${App.esc(c.End_Date)}</td>
                    <td class="px-4 py-2.5"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${c['Is_Airing_Now?'] ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}">${c['Is_Airing_Now?'] ? 'Airing Now' : App.esc(c.Campaign_Status)}</span></td>
                    <td class="px-4 py-2.5 text-right"><button data-edit-campaign="${App.esc(c.Campaign_ID)}" class="px-2.5 py-1 rounded border border-blue-300 text-blue-700 font-semibold">Edit</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Calendar Events & Batch Shoots CRUD -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 class="text-sm font-bold text-slate-900">Calendar Milestones &amp; Batch Shoot Events (_CONFIG Table 2F)</h3>
            <button id="btn-create-event" class="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold">+ Add Event / Shoot</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-100 text-slate-600 font-semibold">
                <tr><th class="px-4 py-2">Event_ID</th><th class="px-4 py-2">Client</th><th class="px-4 py-2">Date</th><th class="px-4 py-2">Type</th><th class="px-4 py-2">Title &amp; Location Notes</th><th class="px-4 py-2 text-right">Edit</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${events.map(ev => `
                  <tr>
                    <td class="px-4 py-2.5 font-mono font-bold">${App.esc(ev.Event_ID)}</td>
                    <td class="px-4 py-2.5">${App.esc(ev.Client_ID)}</td>
                    <td class="px-4 py-2.5 whitespace-nowrap">${App.esc(ev.Event_Date)}</td>
                    <td class="px-4 py-2.5">${App.esc(ev.Event_Type)}</td>
                    <td class="px-4 py-2.5 font-semibold">${App.esc(ev.Event_Title)}<div class="text-[11px] text-slate-500 font-normal">${App.esc(ev.Location_Notes)}</div></td>
                    <td class="px-4 py-2.5 text-right"><button data-edit-event="${App.esc(ev.Event_ID)}" class="px-2.5 py-1 rounded border border-blue-300 text-blue-700 font-semibold">Edit</button></td>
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
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">${isEdit ? `Edit Campaign ${App.esc(c.Campaign_ID)}` : '+ Add Campaign (_CONFIG Table 2B)'}</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <form id="campaign-crud-form" class="p-5 space-y-3 text-xs overflow-y-auto">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold mb-1">Campaign_ID</label><input name="Campaign_ID" value="${App.esc(c.Campaign_ID)}" ${isEdit ? 'readonly class="w-full px-2 py-1.5 rounded border bg-slate-100 font-mono font-bold"' : 'required class="w-full px-2 py-1.5 rounded border border-slate-300 font-mono"'} /></div>
          <div><label class="block font-semibold mb-1">Client_ID</label><select name="Client_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">${clients.map(cl => `<option value="${App.esc(cl.Client_ID)}" ${c.Client_ID === cl.Client_ID ? 'selected' : ''}>${App.esc(cl.Client_ID)} — ${App.esc(cl.Client_Name)}</option>`).join('')}</select></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Campaign Name</label><input name="Campaign_Name" value="${App.esc(c.Campaign_Name || '')}" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Airing Product / Offer</label><input name="Airing_Product_Offer" value="${App.esc(c.Airing_Product_Offer || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Campaign Big Idea</label><input name="Campaign_Big_Idea" value="${App.esc(c.Campaign_Big_Idea || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Start Date</label><input type="date" name="Start_Date" value="${App.esc(c.Start_Date)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">End Date</label><input type="date" name="End_Date" value="${App.esc(c.End_Date)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Target Assets</label><input type="number" name="Target_Asset_Count" value="${Number(c.Target_Asset_Count || 16)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Status</label><select name="Campaign_Status" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">${['Active', 'Completed', 'Archived'].map(s => `<option value="${s}" ${c.Campaign_Status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold">Save Campaign</button>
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
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">${isEdit ? `Edit Event ${App.esc(ev.Event_ID)}` : '+ Add Calendar Event / Batch Shoot (_CONFIG Table 2F)'}</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <form id="event-crud-form" class="p-5 space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-semibold mb-1">Event_ID</label><input name="Event_ID" value="${App.esc(ev.Event_ID)}" ${isEdit ? 'readonly class="w-full px-2 py-1.5 rounded border bg-slate-100 font-mono font-bold"' : 'required class="w-full px-2 py-1.5 rounded border border-slate-300 font-mono"'} /></div>
          <div><label class="block font-semibold mb-1">Client_ID</label><select name="Client_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white"><option value="ALL" ${ev.Client_ID === 'ALL' ? 'selected' : ''}>ALL (Agency-Wide)</option>${clients.map(cl => `<option value="${App.esc(cl.Client_ID)}" ${ev.Client_ID === cl.Client_ID ? 'selected' : ''}>${App.esc(cl.Client_ID)}</option>`).join('')}</select></div>
          <div><label class="block font-semibold mb-1">Event Date</label><input type="date" name="Event_Date" value="${App.esc(ev.Event_Date)}" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Event Type</label><select name="Event_Type" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">${types.map(t => `<option value="${App.esc(t)}" ${ev.Event_Type === t ? 'selected' : ''}>${App.esc(t)}</option>`).join('')}</select></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Event Title</label><input name="Event_Title" value="${App.esc(ev.Event_Title || '')}" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div class="col-span-2"><label class="block font-semibold mb-1">Location / Studio Notes</label><input name="Location_Notes" value="${App.esc(ev.Location_Notes || '')}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold">Save Event</button>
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
