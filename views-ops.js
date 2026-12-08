/* ============================================================================
 * Agency Content & Video Production OS (v2.5) — Operational Views:
 *   Tab 1: Executive Radar (CMD_EXECUTIVE)
 *   Tab 4: Client Hub & Calendar (OPS_CLIENT_HUB)
 *   Tab 5: Role Queues & Shoots (OPS_ROLE_QUEUES)
 * ============================================================================ */

(function () {
  let hubSearch = '';
  let roleClientFilter = 'ALL';
  let roleShowPublished = false;
  const expandedCalDays = new Set();

  // ==========================================================================
  // TAB 1: EXECUTIVE RADAR (CMD_EXECUTIVE)
  // ==========================================================================
  function renderExecutiveView(root) {
    const App = window.App;
    const scope = App.state.prefs.execClientScope || 'Active';
    const timeWin = App.state.prefs.execTimeWindow || 'All Time';

    const allClients = App.state.data.config.clients || [];
    const activeClients = App.getActiveClients(); // Active + Paused (excludes Archived)
    const activeClientIds = new Set(activeClients.map(c => c.Client_ID));
    const scopedClients = allClients.filter(c => {
      if (c.Client_Status === 'Archived') return false;
      if (scope === 'All') return true;
      return c.Client_Status === scope;
    });

    const airingCampaigns = (App.state.data.config.campaigns || []).filter(c => c['Is_Airing_Now?'] && activeClientIds.has(c.Client_ID));
    // Strictly exclude Archived clients from operational pipeline & health inspector
    const allNonArchivedAssets = (App.state.data.content || []).filter(a => activeClientIds.has(a.Client_ID));
    const activePipelineAssets = allNonArchivedAssets.filter(a => a.Current_Stage !== '11_Published' && a.Current_Stage !== '99_Killed');

    const nowMs = Date.now();
    const curMonth = new Date().toISOString().slice(0, 7);
    const windowedAnalytics = (App.state.data.analytics || []).filter(m => {
      if (timeWin === 'All Time') return true;
      const d = Date.parse(m.Capture_Date);
      if (isNaN(d)) return false;
      if (timeWin === 'Last 30 Days') return (nowMs - d) <= 30 * 86400000;
      return String(m.Capture_Date || '').startsWith(curMonth);
    });

    const totalViews = windowedAnalytics.reduce((s, m) => s + Number(m.Impressions_Views || 0), 0);
    const totalLeadsOrders = windowedAnalytics.reduce((s, m) => s + Number(m.Leads_Generated || 0) + Number(m.Orders_NewUsers || 0), 0);

    const exceptions = [];
    allNonArchivedAssets.forEach(a => {
      const slaBreached = String(a.SLA_Status || '').includes('BREACHED');
      const oos = a.Scope_Alert === 'OUT OF SCOPE';
      if (a.Gap_Audit_Flag || slaBreached || oos) {
        exceptions.push({
          type: 'asset',
          id: a.Asset_ID,
          client: a.Client_ID,
          title: a.Working_Title,
          issue: [a.Gap_Audit_Flag, slaBreached ? a.SLA_Status : '', oos ? 'OUT OF SCOPE' : ''].filter(Boolean).join(' · '),
          stage: a.Current_Stage
        });
      }
    });
    (App.state.data.insights || []).forEach(ins => {
      if (ins['Stale_Alert?'] && (ins.Client_ID === 'GLOBAL' || activeClientIds.has(ins.Client_ID))) {
        exceptions.push({
          type: 'insight',
          id: ins.Insight_ID,
          client: ins.Client_ID,
          title: ins.Headline_Signal,
          issue: `Stale Insight (Due ${ins.Refresh_Due_Date})`,
          stage: ins.Status
        });
      }
    });

    const healthScore = allNonArchivedAssets.length ? Math.max(0, Math.round((1 - exceptions.length / allNonArchivedAssets.length) * 100)) : 100;
    const team = App.getActiveTeam();

    const goals = [
      { text: '100% Active Client Brief Locks Complete (_CONFIG!U = TRUE)', target: '100%' },
      { text: 'Publish >= 1 Hero Master + Cutdown Cycle per Airing Campaign', target: '>=1 Cycle' },
      { text: 'Zero BREACHED SLAs across 07_Client_Review assets', target: '0 Breaches' },
      { text: 'Promote 100% of Scale (Replicate) winners to DB_INSIGHTS', target: '100%' },
      { text: 'Maintain Team Capacity Load <= 100%', target: '<=100%' }
    ];
    const doneCount = (App.state.prefs.execGoals || []).filter(Boolean).length;

    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">1. Executive Agency Radar (CMD_EXECUTIVE)</h1>
            <p class="text-xs text-slate-500">Global pulse across active clients, currently airing products, team capacity &amp; system health exceptions</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <select id="exec-scope" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-amber-50 font-semibold">
              ${['Active', 'All', 'Paused'].map(s => `<option value="${s}" ${scope === s ? 'selected' : ''}>Client Scope: ${s}</option>`).join('')}
            </select>
            <select id="exec-win" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-amber-50 font-semibold">
              ${['All Time', 'Last 30 Days', 'This Month'].map(w => `<option value="${w}" ${timeWin === w ? 'selected' : ''}>Window: ${w}</option>`).join('')}
            </select>
          </div>
        </div>

        <!-- Global KPI Strip -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">Active Clients</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${allClients.filter(c => c.Client_Status === 'Active').length}</div>
            <div class="text-[11px] text-teal-600 font-semibold mt-1">${airingCampaigns.length} Currently Airing Campaign(s)</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">Active Pipeline Assets</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${activePipelineAssets.length}</div>
            <div class="text-[11px] text-slate-500 mt-1">${allNonArchivedAssets.filter(a => a.Current_Stage === '11_Published').length} Published</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">Logged Views (${App.esc(timeWin)})</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${App.fmtNum(totalViews)}</div>
            <div class="text-[11px] text-emerald-600 font-semibold mt-1">${App.fmtNum(totalLeadsOrders)} Leads &amp; Orders</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">System Health Score</div>
            <div class="text-2xl font-extrabold ${healthScore >= 85 ? 'text-emerald-600' : healthScore >= 60 ? 'text-amber-600' : 'text-rose-600'} mt-1">${healthScore}%</div>
            <div class="text-[11px] ${exceptions.length ? 'text-rose-600 font-semibold' : 'text-slate-500'} mt-1">${exceptions.length} Open Exception(s)</div>
          </div>
        </div>

        <!-- Zone 1: Currently Airing Products & Active Campaigns -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <h2 class="text-sm font-bold text-slate-800">Zone 1: Currently Airing Products &amp; Active Campaigns</h2>
            <span class="text-[11px] font-semibold text-slate-500">Is_Airing_Now? = TRUE (Archived Excluded)</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-100 text-slate-600 font-semibold">
                <tr>
                  <th class="px-4 py-2.5">Client</th>
                  <th class="px-4 py-2.5">Campaign</th>
                  <th class="px-4 py-2.5">Airing Product / Offer</th>
                  <th class="px-4 py-2.5">Window</th>
                  <th class="px-4 py-2.5">Delivery Pacing</th>
                  <th class="px-4 py-2.5 text-right">Logged Views</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${airingCampaigns.length ? airingCampaigns.map(cmp => {
                  const cl = App.getClientById(cmp.Client_ID);
                  const cnt = allNonArchivedAssets.filter(a => a.Campaign_ID === cmp.Campaign_ID && a.Current_Stage !== '99_Killed').length;
                  const target = Number(cmp.Target_Asset_Count || 1);
                  const pct = Math.min(100, Math.round((cnt / target) * 100));
                  const views = windowedAnalytics.filter(m => m.Campaign_ID === cmp.Campaign_ID).reduce((s, m) => s + Number(m.Impressions_Views || 0), 0);
                  return `
                    <tr class="hover:bg-slate-50">
                      <td class="px-4 py-3 font-semibold text-slate-900">${App.esc(cl ? cl.Client_Name : cmp.Client_ID)}</td>
                      <td class="px-4 py-3 font-medium text-blue-700">${App.esc(cmp.Campaign_Name)}</td>
                      <td class="px-4 py-3 text-slate-700">${App.esc(cmp.Airing_Product_Offer)}</td>
                      <td class="px-4 py-3 text-slate-500 whitespace-nowrap">${App.esc(cmp.Start_Date)} → ${App.esc(cmp.End_Date)}</td>
                      <td class="px-4 py-3 w-44">
                        <div class="flex items-center justify-between text-[11px] mb-1"><span>${cnt} / ${target}</span><span>${pct}%</span></div>
                        <div class="w-full bg-slate-200 rounded-full h-1.5"><div class="bg-teal-600 h-1.5 rounded-full" style="width:${pct}%"></div></div>
                      </td>
                      <td class="px-4 py-3 text-right font-bold text-slate-900">${App.fmtNum(views)}</td>
                    </tr>
                  `;
                }).join('') : '<tr><td colspan="6" class="px-4 py-6 text-center text-slate-400">No campaigns currently airing</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Zone 2A: Global Client Scorecard (Restored!) -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <h2 class="text-sm font-bold text-slate-800">Zone 2A: Global Client Scorecard (Scope: ${App.esc(scope)})</h2>
            <button id="btn-exec-manage-clients" class="text-xs font-semibold text-blue-700 hover:underline">Manage Clients &amp; Briefs →</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-100 text-slate-600 font-semibold">
                <tr>
                  <th class="px-4 py-2.5">Client_ID</th>
                  <th class="px-4 py-2.5">Client Name</th>
                  <th class="px-4 py-2.5">Status</th>
                  <th class="px-4 py-2.5">Brief_OK?</th>
                  <th class="px-4 py-2.5">In Pipeline</th>
                  <th class="px-4 py-2.5">Published</th>
                  <th class="px-4 py-2.5">Logged Views</th>
                  <th class="px-4 py-2.5">Healthy Scale %</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${scopedClients.length ? scopedClients.map(cl => {
                  const clAssets = allNonArchivedAssets.filter(a => a.Client_ID === cl.Client_ID && a.Current_Stage !== '99_Killed');
                  const inPipe = clAssets.filter(a => a.Current_Stage !== '11_Published').length;
                  const pub = clAssets.filter(a => a.Current_Stage === '11_Published').length;
                  const clAna = windowedAnalytics.filter(m => m.Client_ID === cl.Client_ID);
                  const views = clAna.reduce((s, m) => s + Number(m.Impressions_Views || 0), 0);
                  const healthyPct = clAna.length ? Math.round((clAna.filter(m => m.Pair_Health_Status === 'Healthy Scale').length / clAna.length) * 100) : 0;
                  return `
                    <tr class="hover:bg-slate-50">
                      <td class="px-4 py-2.5 font-mono font-bold">${App.esc(cl.Client_ID)}</td>
                      <td class="px-4 py-2.5 font-semibold text-slate-900">${App.esc(cl.Client_Name)}</td>
                      <td class="px-4 py-2.5"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${cl.Client_Status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${App.esc(cl.Client_Status)}</span></td>
                      <td class="px-4 py-2.5"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${cl['Brief_Complete?'] ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${cl['Brief_Complete?'] ? 'TRUE' : 'FALSE'}</span></td>
                      <td class="px-4 py-2.5">${inPipe}</td>
                      <td class="px-4 py-2.5">${pub}</td>
                      <td class="px-4 py-2.5 font-bold">${App.fmtNum(views)}</td>
                      <td class="px-4 py-2.5 font-bold">${healthyPct}%</td>
                    </tr>
                  `;
                }).join('') : '<tr><td colspan="8" class="px-4 py-5 text-center text-slate-400">No clients match selected scope</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Zone 3: System Health Inspector (Archived Excluded) -->
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h2 class="text-sm font-bold text-slate-800">Zone 3: System Health Inspector</h2>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${exceptions.length ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}">${exceptions.length} Flag(s)</span>
            </div>
            <div class="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              ${exceptions.length ? exceptions.map(ex => `
                <div class="px-4 py-3 flex items-center justify-between gap-3 hover:bg-rose-50/40 cursor-pointer" ${ex.type === 'asset' ? `data-open-asset="${App.esc(ex.id)}"` : `data-open-insight-tab="${App.esc(ex.client)}"`}>
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="px-1.5 py-0.5 rounded bg-slate-800 text-white font-mono text-[10px] font-bold">${App.esc(ex.id)}</span>
                      <span class="text-[10px] font-semibold text-slate-500">${App.esc(ex.client)}</span>
                      <span class="text-xs font-bold text-slate-900 truncate">${App.esc(ex.title)}</span>
                    </div>
                    <div class="text-[11px] text-rose-700 font-semibold mt-1">${App.esc(ex.issue)}</div>
                  </div>
                  <span class="text-[11px] text-slate-500 font-medium flex-shrink-0">${App.esc(ex.stage)}</span>
                </div>
              `).join('') : '<div class="p-6 text-center text-xs text-emerald-700 font-semibold">All active pipelines healthy — 0 exceptions.</div>'}
            </div>
          </div>

          <!-- Zone 2B & 2C: Team Capacity & Monthly Goals -->
          <div class="space-y-6">
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div class="px-5 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <h2 class="text-sm font-bold text-slate-800">Zone 2B: Team Capacity Matrix</h2>
                <button id="btn-exec-manage-team" class="text-xs font-semibold text-blue-700 hover:underline">Manage Team →</button>
              </div>
              <div class="p-4 space-y-3">
                ${team.map(m => {
                  const assigned = activePipelineAssets.filter(a => a.Strategist_ID === m.Member_ID || a.Talent_ID === m.Member_ID || a.Editor_ID === m.Member_ID).length;
                  const cap = Number(m.Weekly_Capacity || 1);
                  const ratio = assigned / cap;
                  const pct = Math.min(100, Math.round(ratio * 100));
                  const barColor = ratio > 1 ? 'bg-rose-600' : ratio >= 0.85 ? 'bg-amber-500' : 'bg-teal-600';
                  return `
                    <div>
                      <div class="flex justify-between text-xs mb-1">
                        <span class="font-semibold text-slate-800">${App.esc(m.Member_Name)} <span class="text-slate-400 font-normal">(${App.esc(m.Primary_Role)})</span></span>
                        <span class="font-bold ${ratio > 1 ? 'text-rose-600' : 'text-slate-700'}">${assigned} / ${cap} (${Math.round(ratio * 100)}%)</span>
                      </div>
                      <div class="w-full bg-slate-200 rounded-full h-2"><div class="${barColor} h-2 rounded-full" style="width:${pct}%"></div></div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div class="px-5 py-3 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                <h2 class="text-sm font-bold text-slate-800">Zone 2C: Monthly Executive Goals</h2>
                <span class="text-xs font-bold text-teal-700">${Math.round((doneCount / goals.length) * 100)}% Complete</span>
              </div>
              <div class="p-4 space-y-2">
                ${goals.map((g, idx) => `
                  <label class="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer text-xs">
                    <div class="flex items-center gap-2.5">
                      <input type="checkbox" data-exec-goal="${idx}" ${App.state.prefs.execGoals[idx] ? 'checked' : ''} class="w-4 h-4 text-teal-600 rounded" />
                      <span class="${App.state.prefs.execGoals[idx] ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}">${App.esc(g.text)}</span>
                    </div>
                    <span class="text-[11px] font-mono text-slate-500">${App.esc(g.target)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('exec-scope').onchange = e => { App.state.prefs.execClientScope = e.target.value; App.savePrefs(); renderExecutiveView(root); };
    document.getElementById('exec-win').onchange = e => { App.state.prefs.execTimeWindow = e.target.value; App.savePrefs(); renderExecutiveView(root); };
    document.getElementById('btn-exec-manage-clients').onclick = () => App.navigate('setup', 'clients');
    document.getElementById('btn-exec-manage-team').onclick = () => App.navigate('setup', 'team');
    root.querySelectorAll('[data-open-asset]').forEach(el => {
      el.onclick = () => App.openAssetDrawer(el.dataset.openAsset);
    });
    root.querySelectorAll('[data-open-insight-tab]').forEach(el => {
      el.onclick = () => App.navigate('strategy');
    });
    root.querySelectorAll('[data-exec-goal]').forEach(chk => {
      chk.onchange = () => {
        App.state.prefs.execGoals[Number(chk.dataset.execGoal)] = chk.checked;
        App.savePrefs();
        renderExecutiveView(root);
      };
    });
  }

  // ==========================================================================
  // TAB 4: CLIENT HUB & CALENDAR (OPS_CLIENT_HUB)
  // ==========================================================================
  function renderClientHubView(root) {
    const App = window.App;
    const cid = App.state.prefs.selectedClientId;
    const cmpId = App.state.prefs.selectedCampaignId;
    const client = App.getClientById(cid) || {};
    const campaign = App.getCampaignById(cmpId);
    const mode = App.state.prefs.hubMode || 'calendar';
    const pillars = (App.state.data.config.pillars || []).filter(p => p.Client_ID === cid && (!cmpId || p.Campaign_ID === cmpId) && p.Pillar_Status === 'Active');
    const campAssets = (App.state.data.content || []).filter(a => a.Client_ID === cid && (!cmpId || a.Campaign_ID === cmpId) && a.Current_Stage !== '99_Killed');
    const totalAssets = campAssets.length || 1;
    const pctProven = Math.round((campAssets.filter(a => a.Portfolio_Tier === 'Proven (70%)').length / totalAssets) * 100);
    const pctTest = Math.round((campAssets.filter(a => a.Portfolio_Tier === 'Test (20%)').length / totalAssets) * 100);
    const pctTrend = Math.round((campAssets.filter(a => a.Portfolio_Tier === 'Trend (10%)').length / totalAssets) * 100);

    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">4. Client Hub &amp; Dual-Layer Calendar (OPS_CLIENT_HUB)</h1>
            <p class="text-xs text-slate-500">Big Idea &amp; Guardrails, Pillar/70-20-10 Mix Pulse, Dual-Layer Calendar &amp; QA-Gated Production Kanban</p>
          </div>
          <div class="inline-flex rounded-lg border border-slate-300 bg-white p-1 gap-1 text-xs">
            <button data-hub-mode="calendar" class="px-3 py-1.5 rounded-md font-semibold ${mode === 'calendar' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Full-Month Calendar</button>
            <button data-hub-mode="kanban" class="px-3 py-1.5 rounded-md font-semibold ${mode === 'kanban' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Kanban Board</button>
          </div>
        </div>

        ${!campaign ? `
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div class="text-amber-900 font-semibold">No active campaign found for <strong>${App.esc(client.Client_Name || cid)}</strong>. Create a campaign &amp; pillars to start scheduling.</div>
            <button id="btn-hub-create-camp" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold">+ Create Campaign</button>
          </div>
        ` : `
          <!-- Big Idea & Guardrail Strip -->
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2 text-xs">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div><span class="font-bold text-slate-500 uppercase text-[10px]">Campaign Big Idea</span><div class="font-bold text-slate-900 mt-0.5">${App.esc(campaign.Campaign_Big_Idea || 'Not set')}</div></div>
              <div><span class="font-bold text-slate-500 uppercase text-[10px]">Core Offer / CTA</span><div class="font-semibold text-slate-800 mt-0.5">${App.esc(client.Core_Offer_CTA || 'Missing')}</div></div>
              <div><span class="font-bold text-slate-500 uppercase text-[10px]">Brand Tone</span><div class="text-slate-700 mt-0.5">${App.esc(client.Brand_Tone || 'Missing')}</div></div>
            </div>
            <div class="bg-rose-50 border border-rose-200 text-rose-900 rounded-lg px-3 py-1.5 font-semibold">
              DO NOT DO: ${App.esc(client.Do_Not_Do_Rules || 'None specified')}
            </div>
          </div>

          <!-- Module 1: Pillar & 70/20/10 Creative Mix Pulse -->
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-slate-800">Module 1: Pillar &amp; 70/20/10 Portfolio Mix Pulse</span>
              <div class="flex flex-wrap gap-2 text-[11px] font-bold">
                <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800">Proven: ${pctProven}% (Target 70%)</span>
                <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800">Test: ${pctTest}% (Target 20%)</span>
                <span class="px-2 py-0.5 rounded bg-purple-100 text-purple-800">Trend: ${pctTrend}% (Target 10%)</span>
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">Buffer Slots: ${Number(campaign.Buffer_Slots_Reserved || 0)}</span>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              ${pillars.map(p => {
                const cnt = campAssets.filter(a => a.Pillar_ID === p.Pillar_ID).length;
                const actualPct = Math.round((cnt / totalAssets) * 100);
                const targetPct = Math.round(Number(p['Target_Mix_%'] || 0) * 100);
                return `
                  <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <div class="flex justify-between font-bold text-slate-900"><span>${App.esc(p.Pillar_ID)} · ${App.esc(p.Pillar_Name)}</span><span>${actualPct}% / ${targetPct}%</span></div>
                    <div class="w-full bg-slate-200 rounded-full h-1.5 mt-1.5"><div class="bg-sky-600 h-1.5 rounded-full" style="width:${Math.min(100, actualPct)}%"></div></div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `}

        <div id="hub-main-body"></div>

        <!-- Module 3: Client Pipeline & Exception Ledger -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h2 class="text-sm font-bold text-slate-800">Module 3: Client Pipeline &amp; Exception Ledger (${campAssets.length})</h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-100 text-slate-600 font-semibold">
                <tr><th class="px-4 py-2">Asset_ID</th><th class="px-4 py-2">Working Title</th><th class="px-4 py-2">Channel</th><th class="px-4 py-2">Stage</th><th class="px-4 py-2">Sched Date</th><th class="px-4 py-2">SLA / Scope</th><th class="px-4 py-2">Gap Flag</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${campAssets.length ? campAssets.map(a => `
                  <tr class="hover:bg-slate-50 cursor-pointer" data-hub-asset="${App.esc(a.Asset_ID)}">
                    <td class="px-4 py-2.5 font-mono font-bold text-blue-700">${App.esc(a.Asset_ID)}</td>
                    <td class="px-4 py-2.5 font-semibold">${App.esc(a.Working_Title)}</td>
                    <td class="px-4 py-2.5">${App.esc(a.Channel)}</td>
                    <td class="px-4 py-2.5 font-semibold">${App.esc(a.Current_Stage)}</td>
                    <td class="px-4 py-2.5">${App.esc(a.Scheduled_Date || '—')}</td>
                    <td class="px-4 py-2.5">${App.esc(a.SLA_Status || a.Scope_Alert || '')}</td>
                    <td class="px-4 py-2.5 font-bold text-rose-700">${App.esc(a.Gap_Audit_Flag || '')}</td>
                  </tr>
                `).join('') : '<tr><td colspan="7" class="px-4 py-5 text-center text-slate-400">No assets for this client/campaign</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    const createBtn = document.getElementById('btn-hub-create-camp');
    if (createBtn) createBtn.onclick = () => App.openCampaignModal && App.openCampaignModal(null);

    root.querySelectorAll('[data-hub-mode]').forEach(btn => {
      btn.onclick = () => {
        App.state.prefs.hubMode = btn.dataset.hubMode;
        App.savePrefs();
        renderClientHubView(root);
      };
    });
    root.querySelectorAll('[data-hub-asset]').forEach(tr => {
      tr.onclick = () => App.openAssetDrawer(tr.dataset.hubAsset);
    });

    const body = document.getElementById('hub-main-body');
    if (mode === 'calendar') renderHubCalendar(body);
    else renderHubKanban(body);
  }

  function renderHubCalendar(container) {
    const App = window.App;
    const [yr, mo] = (App.state.prefs.calendarMonth || '2026-12').split('-').map(Number);
    const firstDay = new Date(yr, mo - 1, 1);
    const monthLabel = firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const startOffset = (firstDay.getDay() + 6) % 7;
    const gridStart = new Date(yr, mo - 1, 1 - startOffset);
    const scope = App.state.prefs.calendarScope || 'single';

    const activeClientIds = new Set(App.getActiveClients().map(c => c.Client_ID));
    const events = (App.state.data.config.events || []).filter(ev => scope === 'all' ? (activeClientIds.has(ev.Client_ID) || ev.Client_ID === 'ALL') : (ev.Client_ID === App.state.prefs.selectedClientId || ev.Client_ID === 'ALL'));
    const assets = (App.state.data.content || []).filter(a => a.Current_Stage !== '99_Killed' && (scope === 'all' ? activeClientIds.has(a.Client_ID) : a.Client_ID === App.state.prefs.selectedClientId));

    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      cells.push({
        d, iso,
        inMonth: d.getMonth() === (mo - 1),
        dayEvents: events.filter(ev => ev.Event_Date === iso),
        dayAssets: assets.filter(a => a.Scheduled_Date === iso)
      });
    }

    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-4 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <button id="cal-prev" class="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold">&lt;</button>
            <span class="text-sm font-extrabold text-slate-900 min-w-[140px] text-center">${App.esc(monthLabel)}</span>
            <button id="cal-next" class="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold">&gt;</button>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <button id="cal-add-event" class="px-3 py-1 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">+ Add Shoot/Event</button>
            <button id="cal-scope-single" class="px-3 py-1 rounded-lg font-semibold ${scope === 'single' ? 'bg-teal-600 text-white' : 'bg-white border border-slate-300 text-slate-700'}">Single Client</button>
            <button id="cal-scope-all" class="px-3 py-1 rounded-lg font-semibold ${scope === 'all' ? 'bg-teal-600 text-white' : 'bg-white border border-slate-300 text-slate-700'}">All Active Clients</button>
          </div>
        </div>
        <div class="grid grid-cols-7 bg-slate-100 border-b border-slate-200 text-center text-[11px] font-bold text-slate-600 py-2">
          <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div>
        </div>
        <div class="grid grid-cols-7 divide-x divide-y divide-slate-200">
          ${cells.map(c => {
            const isExp = expandedCalDays.has(c.iso);
            const shownAssets = isExp ? c.dayAssets : c.dayAssets.slice(0, 3);
            const hiddenCnt = c.dayAssets.length - shownAssets.length;
            return `
              <div class="cal-cell p-2 ${c.inMonth ? 'bg-white' : 'bg-slate-50/70'} flex flex-col gap-1">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-bold ${c.inMonth ? 'text-slate-800' : 'text-slate-400'}">${c.d.getDate()}</span>
                  ${c.dayAssets.length ? `<span class="text-[10px] font-semibold text-slate-400">${c.dayAssets.length} post(s)</span>` : ''}
                </div>
                ${c.dayEvents.map(ev => `
                  <div class="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-950 text-[10px] font-bold truncate" title="${App.esc(ev.Location_Notes)}">★ ${App.esc(ev.Event_Title)}</div>
                `).join('')}
                ${shownAssets.map(a => {
                  const pub = a.Current_Stage === '11_Published';
                  return `
                    <button data-cal-asset="${App.esc(a.Asset_ID)}" class="text-left w-full px-1.5 py-1 rounded text-[10px] font-semibold truncate border ${pub ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-blue-50 border-blue-200 text-blue-900'} hover:opacity-80">
                      • [${App.esc(a.Asset_ID)}] ${App.esc(a.Working_Title)}
                    </button>
                  `;
                }).join('')}
                ${hiddenCnt > 0 ? `<button data-cal-expand="${c.iso}" class="text-[10px] font-bold text-blue-700 hover:underline text-left">+${hiddenCnt} more</button>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('cal-prev').onclick = () => {
      const d = new Date(yr, mo - 2, 1);
      App.state.prefs.calendarMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      App.savePrefs();
      renderHubCalendar(container);
    };
    document.getElementById('cal-next').onclick = () => {
      const d = new Date(yr, mo, 1);
      App.state.prefs.calendarMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      App.savePrefs();
      renderHubCalendar(container);
    };
    document.getElementById('cal-add-event').onclick = () => App.openEventModal && App.openEventModal(null);
    document.getElementById('cal-scope-single').onclick = () => { App.state.prefs.calendarScope = 'single'; App.savePrefs(); renderHubCalendar(container); };
    document.getElementById('cal-scope-all').onclick = () => { App.state.prefs.calendarScope = 'all'; App.savePrefs(); renderHubCalendar(container); };
    container.querySelectorAll('[data-cal-asset]').forEach(btn => { btn.onclick = () => App.openAssetDrawer(btn.dataset.calAsset); });
    container.querySelectorAll('[data-cal-expand]').forEach(btn => {
      btn.onclick = () => { expandedCalDays.add(btn.dataset.calExpand); renderHubCalendar(container); };
    });
  }

  function renderHubKanban(container) {
    const App = window.App;
    const hideEmpty = Boolean(App.state.prefs.hideEmptyKanbanCols);
    const allStages = (App.state.data.config.enums.Production_Stages || []).filter(s => s !== '00_Spontaneous_Note' && s !== '99_Killed');
    const assets = (App.state.data.content || []).filter(a => {
      if (a.Client_ID !== App.state.prefs.selectedClientId) return false;
      if (App.state.prefs.selectedCampaignId && a.Campaign_ID !== App.state.prefs.selectedCampaignId) return false;
      if (hubSearch && !`${a.Asset_ID} ${a.Working_Title} ${a.Channel}`.toLowerCase().includes(hubSearch.toLowerCase())) return false;
      return true;
    });
    const stages = hideEmpty ? allStages.filter(st => assets.some(a => a.Current_Stage === st) || st === '07_Client_Review') : allStages;

    container.innerHTML = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <input id="kanban-search" value="${App.esc(hubSearch)}" placeholder="Search Asset_ID, title, or channel..." class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white w-64" />
          <label class="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
            <input id="chk-hide-empty-cols" type="checkbox" ${hideEmpty ? 'checked' : ''} class="w-4 h-4 text-teal-600 rounded" />
            Hide Empty Stage Columns
          </label>
        </div>
        <div class="flex gap-3 overflow-x-auto pb-4">
          ${stages.map(stage => {
            const cards = assets.filter(a => a.Current_Stage === stage);
            return `
              <div class="kanban-col flex-shrink-0 bg-slate-100 rounded-xl border border-slate-200 p-2.5 flex flex-col gap-2" data-stage="${App.esc(stage)}">
                <div class="flex items-center justify-between px-1 py-1">
                  <span class="text-xs font-bold text-slate-800">${App.esc(stage)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">${cards.length}</span>
                </div>
                <div class="space-y-2 min-h-[120px]">
                  ${cards.map(a => {
                    const slaBreached = String(a.SLA_Status || '').includes('BREACHED');
                    const oos = a.Scope_Alert === 'OUT OF SCOPE';
                    return `
                      <div draggable="true" data-asset-id="${App.esc(a.Asset_ID)}" class="kanban-card bg-white rounded-lg border border-slate-200 p-3 shadow-sm hover:border-teal-500 transition space-y-2">
                        <div class="flex items-center justify-between">
                          <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white">${App.esc(a.Asset_ID)}</span>
                          <span class="text-[10px] font-semibold text-slate-500">${App.esc(a.Channel)}</span>
                        </div>
                        <div class="text-xs font-bold text-slate-900 leading-snug">${App.esc(a.Working_Title)}</div>
                        <div class="flex flex-wrap gap-1 text-[10px] font-semibold">
                          <span class="px-1.5 py-0.5 rounded ${a['Brief_Ready?'] ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${a['Brief_Ready?'] ? 'Brief OK' : 'Locked'}</span>
                          ${a.Internal_QA_Pass ? '<span class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">QA Pass</span>' : ''}
                          ${oos ? '<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">OUT OF SCOPE</span>' : ''}
                          ${slaBreached ? '<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">SLA BREACH</span>' : ''}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('kanban-search').oninput = e => { hubSearch = e.target.value; renderHubKanban(container); };
    document.getElementById('chk-hide-empty-cols').onchange = e => { App.state.prefs.hideEmptyKanbanCols = e.target.checked; App.savePrefs(); renderHubKanban(container); };

    let draggedId = null;
    container.querySelectorAll('.kanban-card').forEach(card => {
      card.onclick = () => App.openAssetDrawer(card.dataset.assetId);
      card.addEventListener('dragstart', e => { draggedId = card.dataset.assetId; e.dataTransfer.effectAllowed = 'move'; });
    });

    container.querySelectorAll('.kanban-col').forEach(col => {
      col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('drag-over'); });
      col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
      col.addEventListener('drop', async e => {
        e.preventDefault();
        col.classList.remove('drag-over');
        if (!draggedId) return;
        const targetStage = col.dataset.stage;
        const asset = (App.state.data.content || []).find(a => a.Asset_ID === draggedId);
        // Hard QA Gate Enforcement before 07_Client_Review
        if (targetStage === '07_Client_Review' && asset && !asset.Internal_QA_Pass) {
          App.toast('Cannot move to 07_Client_Review: Internal_QA_Pass must be checked first.', 'error');
          return;
        }
        const fields = { Current_Stage: targetStage };
        if (targetStage === '07_Client_Review' && asset && !asset.Review_Submitted_At) {
          fields.Review_Submitted_At = new Date().toISOString();
        }
        await App.apiPost('updateAsset', { assetId: draggedId, fields });
        App.toast(`Moved ${draggedId} → ${targetStage}`, 'success');
      });
    });
  }

  // ==========================================================================
  // TAB 5: ROLE QUEUES & BATCH SHOOT CALL SHEET (OPS_ROLE_QUEUES)
  // ==========================================================================
  function renderRoleQueuesView(root) {
    const App = window.App;
    const member = (App.state.data.config.team || []).find(m => m.Member_ID === App.state.prefs.selectedMemberId) || {};
    const isManager = member.Primary_Role === 'PM' || member.Primary_Role === 'Account Lead';
    const activeClients = App.getActiveClients();
    const activeClientIds = new Set(activeClients.map(c => c.Client_ID));

    const myAssets = (App.state.data.content || []).filter(a => {
      if (!activeClientIds.has(a.Client_ID)) return false; // Strictly exclude Archived clients!
      if (roleClientFilter !== 'ALL' && a.Client_ID !== roleClientFilter) return false;
      if (a.Current_Stage === '99_Killed') return false;
      if (!roleShowPublished && a.Current_Stage === '11_Published') return false;
      if (isManager) return true;
      return a.Strategist_ID === member.Member_ID || a.Talent_ID === member.Member_ID || a.Editor_ID === member.Member_ID;
    });

    const readyList = myAssets.filter(a => a['Brief_Ready?']);
    const blockedList = myAssets.filter(a => !a['Brief_Ready?']);
    const dueSoonCount = myAssets.filter(a => a.Gap_Audit_Flag || String(a.SLA_Status || '').includes('BREACHED')).length;

    const events = (App.state.data.config.events || []).filter(ev => ev.Event_Type === 'Batch Shoot Day' || ev.Event_ID);
    const batchId = App.state.prefs.selectedShootBatchId || (events[0] ? events[0].Event_ID : '');
    const batchEvent = events.find(ev => ev.Event_ID === batchId) || {};
    const shootAssets = (App.state.data.content || [])
      .filter(a => a.Shoot_Batch_ID === batchId && activeClientIds.has(a.Client_ID) && a.Current_Stage !== '99_Killed')
      .sort((a, b) => String(a.Location_Set_Tag || '').localeCompare(String(b.Location_Set_Tag || '')) || App.getMemberName(a.Talent_ID).localeCompare(App.getMemberName(b.Talent_ID)));

    // Group shoot assets by Location_Set_Tag
    const shootGroups = {};
    shootAssets.forEach(a => {
      const loc = a.Location_Set_Tag || 'Unassigned Set';
      if (!shootGroups[loc]) shootGroups[loc] = [];
      shootGroups[loc].push(a);
    });

    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 no-print">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">5. Role Action Queues &amp; Batch Shoot Call Sheet (OPS_ROLE_QUEUES)</h1>
            <p class="text-xs text-slate-500">Personalized tasks for <strong>${App.esc(member.Member_Name || '')} (${App.esc(member.Primary_Role || '')})</strong> &amp; Location-grouped Shoot Call Sheets</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <select id="rq-client-filter" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-amber-50 font-semibold">
              <option value="ALL" ${roleClientFilter === 'ALL' ? 'selected' : ''}>All Active Clients</option>
              ${activeClients.map(c => `<option value="${App.esc(c.Client_ID)}" ${roleClientFilter === c.Client_ID ? 'selected' : ''}>${App.esc(c.Client_ID)} — ${App.esc(c.Client_Name)}</option>`).join('')}
            </select>
            <label class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold cursor-pointer">
              <input id="rq-show-pub" type="checkbox" ${roleShowPublished ? 'checked' : ''} class="w-4 h-4 text-teal-600 rounded" />
              Show Published
            </label>
          </div>
        </div>

        <!-- Queue KPI Strip -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs no-print">
          <div class="bg-white rounded-xl border border-slate-200 p-3"><div class="text-slate-500 font-semibold">Active In Queue</div><div class="text-xl font-extrabold text-slate-900">${myAssets.length}</div></div>
          <div class="bg-emerald-50 rounded-xl border border-emerald-200 p-3"><div class="text-emerald-800 font-semibold">Ready to Start</div><div class="text-xl font-extrabold text-emerald-900">${readyList.length}</div></div>
          <div class="bg-amber-50 rounded-xl border border-amber-200 p-3"><div class="text-amber-800 font-semibold">Blocked / Missing Input</div><div class="text-xl font-extrabold text-amber-900">${blockedList.length}</div></div>
          <div class="bg-rose-50 rounded-xl border border-rose-200 p-3"><div class="text-rose-800 font-semibold">Due &lt;=48h / SLA Flag</div><div class="text-xl font-extrabold text-rose-900">${dueSoonCount}</div></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Ready & Blocked Action Queues -->
          <div class="space-y-4 no-print">
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div class="px-4 py-3 bg-emerald-50 border-b border-emerald-200 flex justify-between items-center">
                <h3 class="text-xs font-extrabold text-emerald-900">READY ACTION QUEUE (Brief_Ready? = TRUE)</h3>
                <span class="text-xs font-bold text-emerald-800">${readyList.length} Ready</span>
              </div>
              <div class="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                ${readyList.length ? readyList.map(a => `
                  <div data-q-asset="${App.esc(a.Asset_ID)}" class="px-4 py-2.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer text-xs">
                    <div class="min-w-0 pr-2">
                      <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-white">${App.esc(a.Asset_ID)}</span>
                      <span class="font-bold text-slate-900 ml-1.5">${App.esc(a.Working_Title)}</span>
                      <div class="text-[11px] text-slate-500 mt-0.5 truncate">${App.esc(a.Client_ID)} · ${App.esc(a.Channel)} · ${App.esc(a.Standard_Filename)}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold flex-shrink-0">${App.esc(a.Current_Stage)}</span>
                  </div>
                `).join('') : '<div class="p-4 text-xs text-slate-400">No ready tasks assigned</div>'}
              </div>
            </div>

            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div class="px-4 py-3 bg-amber-50 border-b border-amber-200 flex justify-between items-center">
                <h3 class="text-xs font-extrabold text-amber-900">BLOCKED ITEMS (Brief_Ready? = FALSE)</h3>
                <span class="text-xs font-bold text-amber-800">${blockedList.length} Blocked</span>
              </div>
              <div class="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                ${blockedList.length ? blockedList.map(a => `
                  <div data-q-asset="${App.esc(a.Asset_ID)}" class="px-4 py-2.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer text-xs">
                    <div><span class="font-mono font-bold">${App.esc(a.Asset_ID)}</span> (${App.esc(a.Client_ID)}) — ${App.esc(a.Working_Title)}</div>
                    <span class="text-rose-700 font-semibold">${App.esc(a.Input_Dependency)}</span>
                  </div>
                `).join('') : '<div class="p-4 text-xs text-emerald-700 font-semibold">0 blocked items!</div>'}
              </div>
            </div>
          </div>

          <!-- Printable Batch Shoot Day Call Sheet -->
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-xs font-extrabold uppercase tracking-wider">Batch Shoot Day Call Sheet</h3>
                <div class="text-[11px] text-slate-300">${App.esc(batchEvent.Event_Date || '')} · ${App.esc(batchEvent.Location_Notes || 'Grouped by Location_Set_Tag → Talent')}</div>
              </div>
              <div class="flex items-center gap-2 no-print">
                <select id="sel-shoot-batch" class="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white">
                  ${events.map(ev => `<option value="${App.esc(ev.Event_ID)}" ${ev.Event_ID === batchId ? 'selected' : ''}>${App.esc(ev.Event_ID)} — ${App.esc(ev.Event_Title)}</option>`).join('')}
                </select>
                <button onclick="window.print()" class="px-2.5 py-1 rounded bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400">Print</button>
              </div>
            </div>
            <div class="p-4 space-y-4">
              ${Object.keys(shootGroups).length ? Object.entries(shootGroups).map(([loc, items]) => `
                <div class="call-sheet-group border border-slate-200 rounded-xl overflow-hidden">
                  <div class="px-3 py-2 bg-teal-50 border-b border-teal-200 text-xs font-extrabold text-teal-900 flex justify-between">
                    <span>📍 ${App.esc(loc)}</span>
                    <span>${items.length} Shot(s)</span>
                  </div>
                  <div class="divide-y divide-slate-100">
                    ${items.map(a => `
                      <div data-q-asset="${App.esc(a.Asset_ID)}" class="p-3 hover:bg-slate-50 cursor-pointer text-xs space-y-1">
                        <div class="flex items-center justify-between">
                          <span class="font-bold text-slate-900">Talent: ${App.esc(App.getMemberName(a.Talent_ID))} · ${App.esc(a.Working_Title)}</span>
                          <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">${App.esc(a.Asset_ID)}</span>
                        </div>
                        <div class="text-slate-600"><strong>0–3s Hook:</strong> ${App.esc(a.Hook_3Sec)}</div>
                        <div class="text-slate-500"><strong>Shot List:</strong> ${App.esc(a.Shot_List_Visuals)}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `).join('') : '<div class="text-xs text-slate-400 text-center py-6">No assets assigned to this shoot batch.</div>'}
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('rq-client-filter').onchange = e => { roleClientFilter = e.target.value; renderRoleQueuesView(root); };
    document.getElementById('rq-show-pub').onchange = e => { roleShowPublished = e.target.checked; renderRoleQueuesView(root); };
    document.getElementById('sel-shoot-batch').onchange = e => { App.state.prefs.selectedShootBatchId = e.target.value; App.savePrefs(); renderRoleQueuesView(root); };
    root.querySelectorAll('[data-q-asset]').forEach(el => { el.onclick = () => App.openAssetDrawer(el.dataset.qAsset); });
  }

  window.App.registerView('executive', renderExecutiveView);
  window.App.registerView('clienthub', renderClientHubView);
  window.App.registerView('rolequeues', renderRoleQueuesView);
})();
