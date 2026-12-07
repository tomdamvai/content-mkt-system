/* ============================================================================
 * Agency Content & Video Production OS (v2.0) — View 5 (3x2 Impact & AI Lab)
 * Enforces 3 Pocket Rules:
 *   1. 1 Primary Row per Tactic (1. Reach | 2. Engagement | 3. Conversion)
 *   2. Paired KPIs (1 Scale + 1 Efficiency) vs Client _CONFIG Targets
 *   3. Right-to-Left Optimization (Check Efficiency BEFORE Scale)
 * ============================================================================ */

(function () {
  const filters = {
    campaign: 'ALL',
    pillar: 'ALL',
    bet: 'ALL',
    channel: 'ALL',
    window: '7-Day',
    traffic: 'All'
  };

  function renderImpactView(root) {
    const App = window.App;
    const cid = App.state.prefs.selectedClientId;
    const client = App.getClientById(cid) || {};
    const campaigns = App.getCampaignsForClient(cid);
    const pillars = (App.state.data.config.pillars || []).filter(p => p.Client_ID === cid && p.Pillar_Status !== 'Archived');
    const winBets = (App.state.data.insights || []).filter(i => i.Client_ID === cid && i.Insight_Tier === 'Strategy_To_Win_Bet');
    const enums = App.state.data.config.enums || {};

    const contentMap = {};
    (App.state.data.content || []).forEach(a => { contentMap[a.Asset_ID] = a; });
    const pillarMap = {};
    pillars.forEach(p => { pillarMap[p.Pillar_ID] = p; });

    const metrics = (App.state.data.analytics || []).filter(m => {
      if (m.Client_ID !== cid) return false;
      if (filters.campaign !== 'ALL' && m.Campaign_ID !== filters.campaign) return false;
      if (filters.pillar !== 'ALL' && m.Pillar_ID !== filters.pillar) return false;
      if (filters.window !== 'ALL' && m.Snapshot_Window !== filters.window) return false;
      const spend = Number(m.Paid_Boost_Spend || 0);
      if (filters.traffic === 'Organic Only' && spend > 0) return false;
      if (filters.traffic === 'Paid Boosted' && spend <= 0) return false;
      const asset = contentMap[m.Asset_ID] || {};
      if (filters.channel !== 'ALL' && asset.Channel !== filters.channel) return false;
      const pil = pillarMap[m.Pillar_ID] || {};
      if (filters.bet !== 'ALL' && pil.Backed_By_Bet_ID !== filters.bet) return false;
      return true;
    });

    // 3x2 Matrix Aggregation (Pocket Rules 1, 2, 3)
    const minScale = Number(client.Min_Scale_Views || 15000);
    const matrixRows = [
      { stage: '1. Reach', effLabel: 'Hook_Rate_%', target: Number(client['Target_Hook_Rate_%'] || 0.35), isPct: true },
      { stage: '2. Engagement', effLabel: 'ER_%', target: Number(client['Target_ER_%'] || 0.045), isPct: true },
      { stage: '3. Conversion', effLabel: 'ROAS', target: Number(client.Target_ROAS || 2.8), isPct: false }
    ].map(spec => {
      const rows = metrics.filter(m => m.Primary_Funnel_Stage === spec.stage);
      const views = rows.reduce((s, m) => s + Number(m.Impressions_Views || 0), 0);
      let actualEff = 0;
      if (rows.length && views > 0) {
        if (spec.stage === '1. Reach') {
          actualEff = rows.reduce((s, m) => s + Number(m.ThreeSec_Views || 0), 0) / views;
        } else if (spec.stage === '2. Engagement') {
          actualEff = rows.reduce((s, m) => s + Number(m.Likes_Comments || 0) + Number(m.Shares_Saves || 0), 0) / views;
        } else {
          const spend = rows.reduce((s, m) => s + Number(m.Paid_Boost_Spend || 0), 0);
          const rev = rows.reduce((s, m) => s + Number(m.Revenue || 0), 0);
          actualEff = spend > 0 ? rev / spend : 0;
        }
      }
      // Rule 3: Right-to-Left (Check Efficiency BEFORE Scale)
      let diagnosis = 'No Data';
      if (rows.length) {
        const effOk = actualEff >= spec.target;
        const scaleOk = views >= minScale;
        diagnosis = effOk && scaleOk
          ? 'Healthy Scale — Replicate'
          : effOk ? 'Efficiency Winner — Boost / Expand'
          : scaleOk ? 'Vanity / Efficiency Leak — Fix Creative'
          : 'Underperforming — Iterate Hook/Offer';
      }
      return { ...spec, count: rows.length, views, actualEff, diagnosis };
    });

    // Feedback Loop Queue: Scale (Replicate) winners not yet promoted
    const feedbackQueue = (App.state.data.analytics || []).filter(m =>
      m.Client_ID === cid && m.Action_Decision === 'Scale (Replicate)' && !m['Promoted_To_Insight?']
    );

    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">3×2 Impact &amp; AI Optimization Lab</h1>
            <p class="text-xs text-slate-500">1 Row/Tactic · Paired Scale + Efficiency · Right-to-Left Optimization · Insight Feedback Loop</p>
          </div>
          <div class="flex gap-2">
            <button id="btn-copy-ai-opt" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold">Copy AI Prompt 3</button>
            <button id="btn-log-metric" class="px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold">+ Log Metric Snapshot</button>
          </div>
        </div>

        <!-- Hierarchy Slice Bar -->
        <div class="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap gap-2.5 text-xs">
          <select id="imp-flt-camp" class="px-2.5 py-1.5 rounded border border-slate-300 bg-amber-50 font-semibold">
            <option value="ALL">All Campaigns</option>
            ${campaigns.map(c => `<option value="${App.esc(c.Campaign_ID)}" ${filters.campaign === c.Campaign_ID ? 'selected' : ''}>${App.esc(c.Campaign_ID)}</option>`).join('')}
          </select>
          <select id="imp-flt-bet" class="px-2.5 py-1.5 rounded border border-slate-300 bg-amber-50 font-semibold">
            <option value="ALL">All WIN Bets</option>
            ${winBets.map(b => `<option value="${App.esc(b.Insight_ID)}" ${filters.bet === b.Insight_ID ? 'selected' : ''}>${App.esc(b.Insight_ID)}</option>`).join('')}
          </select>
          <select id="imp-flt-pil" class="px-2.5 py-1.5 rounded border border-slate-300 bg-amber-50 font-semibold">
            <option value="ALL">All Pillars</option>
            ${pillars.map(p => `<option value="${App.esc(p.Pillar_ID)}" ${filters.pillar === p.Pillar_ID ? 'selected' : ''}>${App.esc(p.Pillar_ID)}</option>`).join('')}
          </select>
          <select id="imp-flt-ch" class="px-2.5 py-1.5 rounded border border-slate-300 bg-amber-50 font-semibold">
            <option value="ALL">All Channels</option>
            ${(enums.Channels || []).map(ch => `<option value="${App.esc(ch)}" ${filters.channel === ch ? 'selected' : ''}>${App.esc(ch)}</option>`).join('')}
          </select>
          <select id="imp-flt-win" class="px-2.5 py-1.5 rounded border border-slate-300 bg-amber-50 font-semibold">
            ${['7-Day', '30-Day', 'Campaign_End', 'ALL'].map(w => `<option value="${w}" ${filters.window === w ? 'selected' : ''}>Window: ${w}</option>`).join('')}
          </select>
          <select id="imp-flt-trf" class="px-2.5 py-1.5 rounded border border-slate-300 bg-amber-50 font-semibold">
            ${['All', 'Organic Only', 'Paid Boosted'].map(t => `<option value="${t}" ${filters.traffic === t ? 'selected' : ''}>Traffic: ${t}</option>`).join('')}
          </select>
        </div>

        <!-- Module 1: 3x2 Funnel x Health Matrix -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3 bg-slate-900 text-white flex justify-between items-center">
            <h2 class="text-sm font-bold">Module 1: 3×2 Funnel × Health Matrix (Client Thresholds: ${App.esc(client.Client_Name || cid)})</h2>
            <span class="text-[11px] text-teal-300 font-semibold">Rule 3: Efficiency Verified Right-to-Left First</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-100 text-slate-600 font-semibold">
                <tr>
                  <th class="px-4 py-2.5">Funnel Stage (1 Row / Tactic)</th>
                  <th class="px-4 py-2.5">Assets</th>
                  <th class="px-4 py-2.5">Scale: Impressions / Views</th>
                  <th class="px-4 py-2.5">Scale Target Min</th>
                  <th class="px-4 py-2.5">Efficiency KPI</th>
                  <th class="px-4 py-2.5">Actual Efficiency</th>
                  <th class="px-4 py-2.5">Client Target</th>
                  <th class="px-4 py-2.5">Right-to-Left Diagnosis</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${matrixRows.map(r => {
                  const badge = r.diagnosis.startsWith('Healthy') ? 'bg-emerald-100 text-emerald-800'
                    : r.diagnosis.startsWith('Efficiency Winner') ? 'bg-amber-100 text-amber-800'
                    : r.diagnosis === 'No Data' ? 'bg-slate-100 text-slate-500'
                    : 'bg-rose-100 text-rose-800';
                  return `
                    <tr>
                      <td class="px-4 py-3 font-bold text-slate-900">${App.esc(r.stage)}</td>
                      <td class="px-4 py-3 font-semibold">${r.count}</td>
                      <td class="px-4 py-3 font-bold">${App.fmtNum(r.views)}</td>
                      <td class="px-4 py-3 text-slate-500">${App.fmtNum(minScale)}</td>
                      <td class="px-4 py-3 font-mono">${App.esc(r.effLabel)}</td>
                      <td class="px-4 py-3 font-extrabold text-slate-900">${r.isPct ? App.fmtPct(r.actualEff) : r.actualEff.toFixed(2)}</td>
                      <td class="px-4 py-3 text-slate-600">${r.isPct ? App.fmtPct(r.target) : r.target.toFixed(2)}</td>
                      <td class="px-4 py-3"><span class="px-2.5 py-1 rounded-full font-bold text-[11px] ${badge}">${App.esc(r.diagnosis)}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Module 2: Video-Level Diagnostic Leaderboard -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3 bg-slate-50 border-b border-slate-200">
            <h2 class="text-sm font-bold text-slate-800">Module 2: Video-Level Diagnostic &amp; Action Ledger (${metrics.length})</h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-100 text-slate-600 font-semibold">
                <tr>
                  <th class="px-4 py-2.5">Asset_ID</th>
                  <th class="px-4 py-2.5">Working Title</th>
                  <th class="px-4 py-2.5">Funnel</th>
                  <th class="px-4 py-2.5">Views</th>
                  <th class="px-4 py-2.5">Hook %</th>
                  <th class="px-4 py-2.5">ER %</th>
                  <th class="px-4 py-2.5">CVR %</th>
                  <th class="px-4 py-2.5">ROAS</th>
                  <th class="px-4 py-2.5">Pair Health</th>
                  <th class="px-4 py-2.5">Decision</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${metrics.length ? metrics.map(m => {
                  const asset = contentMap[m.Asset_ID] || {};
                  const healthBadge = m.Pair_Health_Status === 'Healthy Scale' ? 'bg-emerald-100 text-emerald-800'
                    : m.Pair_Health_Status === 'Efficiency Winner / Low Scale' ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800';
                  return `
                    <tr class="hover:bg-slate-50">
                      <td class="px-4 py-2.5"><button data-imp-asset="${App.esc(m.Asset_ID)}" class="font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white hover:bg-teal-600">${App.esc(m.Asset_ID)}</button></td>
                      <td class="px-4 py-2.5 font-semibold text-slate-900">${App.esc(asset.Working_Title || m.Asset_ID)}</td>
                      <td class="px-4 py-2.5">${App.esc(m.Primary_Funnel_Stage)}</td>
                      <td class="px-4 py-2.5 font-bold">${App.fmtNum(m.Impressions_Views)}</td>
                      <td class="px-4 py-2.5">${App.fmtPct(m['Hook_Rate_%'])}</td>
                      <td class="px-4 py-2.5">${App.fmtPct(m['ER_%'])}</td>
                      <td class="px-4 py-2.5">${App.fmtPct(m['CVR_%'])}</td>
                      <td class="px-4 py-2.5">${Number(m.ROAS || 0).toFixed(2)}</td>
                      <td class="px-4 py-2.5"><span class="px-2 py-0.5 rounded-full font-bold text-[10px] ${healthBadge}">${App.esc(m.Pair_Health_Status)}</span></td>
                      <td class="px-4 py-2.5 font-bold text-slate-800">${App.esc(m.Action_Decision)}</td>
                    </tr>
                  `;
                }).join('') : '<tr><td colspan="10" class="px-4 py-6 text-center text-slate-400">No metric snapshots match current filters</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Module 3: AI Optimization Advisor & 1-Click Insight Feedback Loop -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
            <h2 class="text-sm font-bold text-slate-900">Module 3A: AI Analytical &amp; Optimization Advisor</h2>
            ${metrics.length ? metrics.map(m => `
              <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div class="flex justify-between font-bold">
                  <span>${App.esc(m.Asset_ID)} (${App.esc(m.Pillar_ID)})</span>
                  <span class="text-blue-700">${App.esc(m.Action_Decision)}</span>
                </div>
                <div class="text-slate-700">${App.esc(m.AI_Optimization_Note || 'No diagnostic note logged yet.')}</div>
              </div>
            `).join('') : '<div class="text-xs text-slate-400">Log a metric snapshot to view AI diagnostics.</div>'}
          </div>

          <div class="bg-white rounded-xl border border-emerald-200 shadow-sm p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-bold text-emerald-950">Module 3B: Insight Feedback Loop Queue</h2>
              <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">${feedbackQueue.length} Ready to Promote</span>
            </div>
            ${feedbackQueue.length ? feedbackQueue.map(m => {
              const asset = contentMap[m.Asset_ID] || {};
              return `
                <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs space-y-2">
                  <div class="flex justify-between font-bold text-emerald-950">
                    <span>${App.esc(m.Asset_ID)} · ${App.esc(m.Pillar_ID)}</span>
                    <span>Hook: ${App.fmtPct(m['Hook_Rate_%'])} · ER: ${App.fmtPct(m['ER_%'])}</span>
                  </div>
                  <div class="text-slate-800"><strong>Winning Hook:</strong> ${App.esc(asset.Hook_3Sec)}</div>
                  <div class="text-emerald-800">${App.esc(m.AI_Optimization_Note)}</div>
                  <div class="flex justify-end">
                    <button data-promote-winner="${App.esc(m.Metric_ID)}" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]">Promote Winner → DB_INSIGHTS</button>
                  </div>
                </div>
              `;
            }).join('') : '<div class="p-4 text-center text-xs text-emerald-700 font-semibold">All Scale winners have been promoted to DB_INSIGHTS!</div>'}
          </div>
        </div>
      </div>
    `;

    document.getElementById('imp-flt-camp').onchange = e => { filters.campaign = e.target.value; renderImpactView(root); };
    document.getElementById('imp-flt-bet').onchange = e => { filters.bet = e.target.value; renderImpactView(root); };
    document.getElementById('imp-flt-pil').onchange = e => { filters.pillar = e.target.value; renderImpactView(root); };
    document.getElementById('imp-flt-ch').onchange = e => { filters.channel = e.target.value; renderImpactView(root); };
    document.getElementById('imp-flt-win').onchange = e => { filters.window = e.target.value; renderImpactView(root); };
    document.getElementById('imp-flt-trf').onchange = e => { filters.traffic = e.target.value; renderImpactView(root); };

    root.querySelectorAll('[data-imp-asset]').forEach(btn => {
      btn.onclick = () => App.openAssetDrawer(btn.dataset.impAsset);
    });

    document.getElementById('btn-copy-ai-opt').onclick = () => {
      const txt = `Analyze 3x2 ROI for ${client.Client_Name} (${filters.window}, ${filters.traffic}):\nTargets: MinScale=${minScale}, Hook=${App.fmtPct(client['Target_Hook_Rate_%'])}, ER=${App.fmtPct(client['Target_ER_%'])}, ROAS=${client.Target_ROAS}\nMetrics:\n` +
        metrics.map(m => `${m.Asset_ID} | ${m.Primary_Funnel_Stage} | Views=${m.Impressions_Views} | Hook=${App.fmtPct(m['Hook_Rate_%'])} | Health=${m.Pair_Health_Status}`).join('\n');
      navigator.clipboard && navigator.clipboard.writeText(txt).catch(() => {});
      App.toast('Copied AI Prompt 3 payload to clipboard', 'success');
    };

    document.getElementById('btn-log-metric').onclick = openLogMetricModal;

    root.querySelectorAll('[data-promote-winner]').forEach(btn => {
      btn.onclick = async () => {
        const met = (App.state.data.analytics || []).find(x => x.Metric_ID === btn.dataset.promoteWinner);
        if (!met) return;
        const asset = contentMap[met.Asset_ID] || {};
        await App.apiPost('promoteInsight', {
          metricId: met.Metric_ID,
          assetId: met.Asset_ID,
          insightFields: {
            Client_ID: met.Client_ID,
            Campaign_ID: met.Campaign_ID,
            Pillar_ID: met.Pillar_ID,
            Framework_Module: 'Post_Campaign_Learning',
            Insight_Tier: 'Validated_Finding',
            Used_For: 'Hook',
            Headline_Signal: `WINNING PATTERN (${met.Asset_ID}): ${asset.Working_Title || 'Scale Winner'}`,
            Core_Observation_Truth: `Achieved ${App.fmtPct(met['Hook_Rate_%'])} Hook Rate & ${App.fmtPct(met['ER_%'])} ER on ${App.fmtNum(met.Impressions_Views)} views.`,
            Actionable_Angle_HowToWin: met.AI_Optimization_Note || asset.Hook_3Sec,
            Evidence_Refs: `${met.Asset_ID} / ${met.Metric_ID}`,
            Confidence: 'High (2+ Sources)',
            Shelf_Life: 'Evergreen',
            Date_Logged: new Date().toISOString().slice(0, 10),
            Status: 'Go_Approved'
          }
        });
        App.toast(`Promoted ${met.Asset_ID} winner to DB_INSIGHTS`, 'success');
      };
    });
  }

  function openLogMetricModal() {
    const App = window.App;
    const cid = App.state.prefs.selectedClientId;
    const assets = (App.state.data.content || []).filter(a => a.Client_ID === cid && a.Current_Stage !== '99_Killed');
    const decisions = App.state.data.config.enums.Decision_Tags || [];

    App.openModal(`
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">+ Log Post-Publish Metric Snapshot (DB_ANALYTICS)</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <form id="log-metric-form" class="p-5 space-y-3 text-xs overflow-y-auto">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold mb-1">Asset_ID</label>
            <select name="Asset_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${assets.map(a => `<option value="${App.esc(a.Asset_ID)}">${App.esc(a.Asset_ID)} — ${App.esc(a.Working_Title)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold mb-1">Snapshot Window</label>
            <select name="Snapshot_Window" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              <option value="7-Day">7-Day</option>
              <option value="30-Day">30-Day</option>
              <option value="Campaign_End">Campaign_End</option>
            </select>
          </div>
          <div><label class="block font-semibold mb-1">Impressions / Views</label><input type="number" name="Impressions_Views" value="20000" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">3-Sec Views</label><input type="number" name="ThreeSec_Views" value="8000" required class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Likes + Comments</label><input type="number" name="Likes_Comments" value="950" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Shares + Saves</label><input type="number" name="Shares_Saves" value="420" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Clicks</label><input type="number" name="Clicks_Traffic" value="350" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Paid Boost Spend (0 = Organic)</label><input type="number" name="Paid_Boost_Spend" value="0" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Orders / New Users</label><input type="number" name="Orders_NewUsers" value="12" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
          <div><label class="block font-semibold mb-1">Revenue</label><input type="number" name="Revenue" value="4500000" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold mb-1">Action Decision</label>
            <select name="Action_Decision" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${decisions.map(d => `<option value="${App.esc(d)}">${App.esc(d)}</option>`).join('')}
            </select>
          </div>
          <div><label class="block font-semibold mb-1">Capture Date</label><input type="date" name="Capture_Date" value="${new Date().toISOString().slice(0, 10)}" class="w-full px-2 py-1.5 rounded border border-slate-300" /></div>
        </div>
        <div>
          <label class="block font-semibold mb-1">AI Optimization Note</label>
          <textarea name="AI_Optimization_Note" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300"></textarea>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold">Save Metric</button>
        </div>
      </form>
    `);

    document.getElementById('log-metric-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const fields = Object.fromEntries(fd.entries());
      ['Impressions_Views', 'ThreeSec_Views', 'Likes_Comments', 'Shares_Saves', 'Clicks_Traffic', 'Paid_Boost_Spend', 'Orders_NewUsers', 'Revenue'].forEach(k => {
        fields[k] = Number(fields[k] || 0);
      });
      fields.Reach = Math.round(fields.Impressions_Views * 0.85);
      fields['Promoted_To_Insight?'] = false;
      await App.apiPost('logAnalytics', { fields });
      App.toast('Logged metric snapshot to DB_ANALYTICS', 'success');
      App.closeModal();
    };
  }

  window.App.registerView('impact', renderImpactView);
})();
