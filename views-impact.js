/**
 * Agency Content & Video Production OS v2.5 — 3×2 Impact & ROI Engine
 * Tab 6: 3×2 Impact & ROI (impact)
 */
(function () {
  const {
    state, esc, fmtNum, fmtPct, toast, apiPost, openModal, closeModal,
    openAssetDrawer, getClientById, getCampaignsForClient, onClientChange, registerView
  } = window.App;

  const filters = {
    campaign: 'ALL',
    pillar: 'ALL',
    bet: 'ALL',
    channel: 'ALL',
    window: 'ALL',
    trafficMode: 'ALL'
  };

  onClientChange(() => {
    filters.campaign = 'ALL';
    filters.pillar = 'ALL';
    filters.bet = 'ALL';
  });

  const AI_PROMPT_3 = `You are a Performance Creative Strategist. Analyze these 3×2 Funnel × Health diagnostics (Reach, Engagement, Conversion × Scale, Efficiency).
Identify:
1. Weak Hook (<25% 3s Hook Rate) patterns and 3 replacement hooks.
2. Mid-Video Retention drops vs Offer/CTA Leaks.
3. Efficiency Winners Ready to Scale and how to promote them into DB_INSIGHTS.`;

  function renderImpact(root) {
    const client = getClientById(state.prefs.selectedClientId);
    if (!client) {
      root.innerHTML = `<div class="p-8 text-center text-slate-500">Select or create a client first.</div>`;
      return;
    }

    const campaigns = getCampaignsForClient(client.Client_ID);
    const pillars = state.data.config.pillars.filter(p => p.Client_ID === client.Client_ID && p.Pillar_Status !== 'Archived');
    const bets = state.data.insights.filter(i =>
      i.Client_ID === client.Client_ID &&
      (i.Insight_Tier === 'Strategy_To_Win_Bet' || i.Framework_Module === 'Strategy_To_Win_Bet') &&
      i.Status !== 'Archived'
    );

    const contentMap = new Map(state.data.content.map(a => [a.Asset_ID, a]));
    const pillarMap = new Map(state.data.config.pillars.map(p => [p.Pillar_ID, p]));

    const rows = state.data.analytics.filter(m => {
      if (m.Client_ID !== client.Client_ID) return false;
      const asset = contentMap.get(m.Asset_ID);
      const pillar = asset ? pillarMap.get(asset.Pillar_ID) : null;
      const trafficMode = Number(m.Paid_Boost_Spend || 0) === 0 ? 'Organic Only' : 'Paid Boost';
      const channel = asset?.Channel || '';
      if (filters.campaign !== 'ALL' && m.Campaign_ID !== filters.campaign && asset?.Campaign_ID !== filters.campaign) return false;
      if (filters.pillar !== 'ALL' && asset?.Pillar_ID !== filters.pillar) return false;
      if (filters.bet !== 'ALL' && pillar?.Backed_By_Bet_ID !== filters.bet) return false;
      if (filters.channel !== 'ALL' && channel !== filters.channel) return false;
      if (filters.window !== 'ALL' && m.Snapshot_Window !== filters.window) return false;
      if (filters.trafficMode !== 'ALL' && trafficMode !== filters.trafficMode) return false;
      return true;
    });

    const stages = ['1. Reach', '2. Engagement', '3. Conversion'];
    const matrix = stages.map(stage => {
      const stageRows = rows.filter(r => r.Primary_Funnel_Stage === stage);
      const count = stageRows.length;
      const views = stageRows.reduce((s, r) => s + (Number(r.Impressions_Views) || 0), 0);
      const reach = stageRows.reduce((s, r) => s + (Number(r.Reach) || 0), 0);
      const avgHook = count ? stageRows.reduce((s, r) => s + (Number(r['Hook_Rate_%']) || 0), 0) / count : 0;
      const avgER = count ? stageRows.reduce((s, r) => s + (Number(r['ER_%']) || 0), 0) / count : 0;
      const leadsOrders = stageRows.reduce((s, r) => s + (Number(r.Leads_Generated) || 0) + (Number(r.Orders_NewUsers) || 0), 0);
      const orders = stageRows.reduce((s, r) => s + (Number(r.Orders_NewUsers) || 0), 0);
      const clicks = stageRows.reduce((s, r) => s + (Number(r.Clicks_Traffic) || 0), 0);
      const spend = stageRows.reduce((s, r) => s + (Number(r.Paid_Boost_Spend) || 0), 0);
      const rev = stageRows.reduce((s, r) => s + (Number(r.Revenue) || 0), 0);
      const avgCVR = clicks > 0 ? orders / clicks : 0;
      const roas = spend > 0 ? rev / spend : 0;

      let scaleTarget = '';
      let effLabel = '';
      let effPass = false;

      if (stage === '1. Reach') {
        scaleTarget = `Target Views: ${fmtNum(client.Min_Scale_Views || 0)} | Actual: ${fmtNum(views)}`;
        effLabel = `Avg Hook: ${fmtPct(avgHook)} (Target ${fmtPct(client['Target_Hook_Rate_%'] || 0.25)})`;
        effPass = count > 0 && avgHook >= (Number(client['Target_Hook_Rate_%']) || 0.25);
      } else if (stage === '2. Engagement') {
        scaleTarget = `Target Reach: ${fmtNum(reach)} | Views: ${fmtNum(views)}`;
        effLabel = `Avg ER: ${fmtPct(avgER)} (Target ${fmtPct(client['Target_ER_%'] || 0.04)})`;
        effPass = count > 0 && avgER >= (Number(client['Target_ER_%']) || 0.04);
      } else {
        scaleTarget = `Leads+Orders: ${fmtNum(leadsOrders)} | Rev: $${fmtNum(rev)}`;
        if (spend === 0) {
          effLabel = `Organic CVR: ${fmtPct(avgCVR)} (Target ${fmtPct(client['Target_CVR_%'] || 0.03)})`;
          effPass = count > 0 && avgCVR >= (Number(client['Target_CVR_%']) || 0.03);
        } else {
          effLabel = `ROAS: ${roas.toFixed(2)}x (Target ${Number(client.Target_ROAS || 3).toFixed(2)}x)`;
          effPass = count > 0 && roas >= (Number(client.Target_ROAS) || 3);
        }
      }

      const healthyCount = stageRows.filter(r => r.Pair_Health_Status === 'Healthy Scale').length;
      return { stage, count, scaleTarget, effLabel, effPass, healthyCount };
    });

    const pillarRollup = pillars.map(p => {
      const pAssets = state.data.content.filter(a => a.Pillar_ID === p.Pillar_ID && a.Current_Stage !== '99_Killed');
      const pAssetIds = new Set(pAssets.map(a => a.Asset_ID));
      const pMetrics = rows.filter(m => pAssetIds.has(m.Asset_ID));
      const views = pMetrics.reduce((s, m) => s + (Number(m.Impressions_Views) || 0), 0);
      const hook = pMetrics.length ? pMetrics.reduce((s, m) => s + (Number(m['Hook_Rate_%']) || 0), 0) / pMetrics.length : 0;
      const er = pMetrics.length ? pMetrics.reduce((s, m) => s + (Number(m['ER_%']) || 0), 0) / pMetrics.length : 0;
      const leads = pMetrics.reduce((s, m) => s + (Number(m.Leads_Generated) || 0) + (Number(m.Orders_NewUsers) || 0), 0);
      const rev = pMetrics.reduce((s, m) => s + (Number(m.Revenue) || 0), 0);
      const ready = pAssets.filter(a => ['06_Internal_QA', '07_Client_Review', '08_Client_Approved', '10_Scheduled', '11_Published'].includes(a.Current_Stage)).length;
      const readiness = pAssets.length ? Math.round((ready / pAssets.length) * 100) : 0;
      const bet = bets.find(b => b.Insight_ID === p.Backed_By_Bet_ID);
      return {
        Pillar_ID: p.Pillar_ID,
        Pillar_Name: p.Pillar_Name,
        Funnel_Role: p.Funnel_Role,
        Backed_By_Bet: bet ? `${bet.Insight_ID}: ${bet.Headline_Signal}` : (p.Backed_By_Bet_ID || '—'),
        Assets: pAssets.length,
        Views: views,
        Hook: hook,
        ER: er,
        Leads: leads,
        Revenue: rev,
        Readiness: readiness
      };
    });

    const targetHook = Number(client['Target_Hook_Rate_%']) || 0.25;
    const weakHook = rows.filter(r => (Number(r['Hook_Rate_%']) || 0) < targetHook);
    const midDrop = rows.filter(r => (Number(r['Hook_Rate_%']) || 0) >= targetHook && (Number(r['ER_%']) || 0) < (Number(client['Target_ER_%']) || 0.04));
    const offerLeak = rows.filter(r => r.Primary_Funnel_Stage === '3. Conversion' && r.Pair_Health_Status !== 'Healthy Scale');
    const scaleWinners = rows.filter(r => r.Pair_Health_Status === 'Healthy Scale');
    const unpromotedWinners = scaleWinners.filter(r => !r['Promoted_To_Insight?']);

    const channels = [...new Set(
      state.data.analytics
        .filter(m => m.Client_ID === client.Client_ID)
        .map(m => contentMap.get(m.Asset_ID)?.Channel || '')
        .filter(Boolean)
    )];
    const windows = [...new Set(
      state.data.analytics
        .filter(m => m.Client_ID === client.Client_ID)
        .map(m => m.Snapshot_Window)
        .filter(Boolean)
    )];
    const decisions = state.data.config.enums?.Decision_Tags || ['Scale (Replicate)', 'Expand / Boost', 'Iterate (Hook/Edit)', 'Hold (Monitor)', 'Kill (Stop)'];

    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="text-xl font-bold text-slate-900">6. 3×2 Impact &amp; ROI Engine</h2>
            <p class="text-xs text-slate-500">Measure Scale × Efficiency across Reach, Engagement, and Conversion for <strong>${esc(client.Client_Name)}</strong>.</p>
          </div>
          <div class="flex items-center gap-2">
            <button id="btn-copy-ai-prompt-3" class="px-3 py-2 text-xs font-semibold bg-amber-50 border border-amber-200 text-amber-800 rounded-lg hover:bg-amber-100">Copy AI Prompt 3</button>
            <button id="btn-log-analytics" class="px-3 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">+ Log Metric Snapshot</button>
          </div>
        </div>

        <!-- 3 Pocket Rules Guide -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-900 text-white rounded-xl p-4">
          <div class="text-xs"><span class="font-bold text-indigo-300">Pocket Rule 1 — Reach:</span> Hook Rate &lt; 25% = weak first 3 seconds. Keep the body, reshoot 3 new hooks.</div>
          <div class="text-xs"><span class="font-bold text-emerald-300">Pocket Rule 2 — Engagement:</span> High Hook + Low ER = mid-video pacing drop. Cut filler &amp; tighten proof.</div>
          <div class="text-xs"><span class="font-bold text-amber-300">Pocket Rule 3 — Conversion:</span> Organic uses CVR% (Orders÷Clicks); Paid Boost uses ROAS (Rev÷Spend).</div>
        </div>

        <!-- Hierarchy Slice Bar -->
        <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-sm grid grid-cols-2 md:grid-cols-6 gap-2 text-xs">
          <select id="imp-f-camp" class="px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white">
            <option value="ALL">All Campaigns</option>
            ${campaigns.map(c => `<option value="${esc(c.Campaign_ID)}" ${filters.campaign === c.Campaign_ID ? 'selected' : ''}>${esc(c.Campaign_Name)}</option>`).join('')}
          </select>
          <select id="imp-f-bet" class="px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white">
            <option value="ALL">All Strategy Bets</option>
            ${bets.map(b => `<option value="${esc(b.Insight_ID)}" ${filters.bet === b.Insight_ID ? 'selected' : ''}>${esc(b.Insight_ID)} — ${esc(b.Headline_Signal)}</option>`).join('')}
          </select>
          <select id="imp-f-pillar" class="px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white">
            <option value="ALL">All Pillars</option>
            ${pillars.map(p => `<option value="${esc(p.Pillar_ID)}" ${filters.pillar === p.Pillar_ID ? 'selected' : ''}>${esc(p.Pillar_Name)}</option>`).join('')}
          </select>
          <select id="imp-f-channel" class="px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white">
            <option value="ALL">All Channels</option>
            ${channels.map(ch => `<option value="${esc(ch)}" ${filters.channel === ch ? 'selected' : ''}>${esc(ch)}</option>`).join('')}
          </select>
          <select id="imp-f-window" class="px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white">
            <option value="ALL">All Windows</option>
            ${windows.map(w => `<option value="${esc(w)}" ${filters.window === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}
          </select>
          <select id="imp-f-mode" class="px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white">
            <option value="ALL">All Traffic</option>
            <option value="Organic Only" ${filters.trafficMode === 'Organic Only' ? 'selected' : ''}>Organic Only</option>
            <option value="Paid Boost" ${filters.trafficMode === 'Paid Boost' ? 'selected' : ''}>Paid Boost</option>
          </select>
        </div>

        <!-- MODULE 1: 3×2 Measurement Matrix -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${matrix.map(m => `
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-slate-900">${esc(m.stage)}</h3>
                <span class="px-2 py-0.5 text-[11px] font-bold rounded-full ${m.effPass ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}">${m.healthyCount}/${m.count} Healthy</span>
              </div>
              <div class="p-2.5 bg-slate-50 rounded-lg text-xs">
                <div class="text-[10px] font-bold uppercase text-slate-400">Scale (Volume)</div>
                <div class="font-semibold text-slate-800 mt-0.5">${esc(m.scaleTarget)}</div>
              </div>
              <div class="p-2.5 ${m.effPass ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'} rounded-lg text-xs">
                <div class="text-[10px] font-bold uppercase ${m.effPass ? 'text-emerald-700' : 'text-rose-700'}">Efficiency (Quality)</div>
                <div class="font-semibold text-slate-900 mt-0.5">${esc(m.effLabel)}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- MODULE 2A: Strategy Bet -> Pillar -> Tactic Rollup -->
        <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm overflow-x-auto">
          <h3 class="text-sm font-bold text-slate-800 mb-3">Module 2A: Strategy Bet → Pillar → Tactic Rollup</h3>
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                <th class="py-2 pr-3">Pillar</th>
                <th class="py-2 pr-3">70/20/10</th>
                <th class="py-2 pr-3">Backed By Bet</th>
                <th class="py-2 pr-3 text-right">Assets</th>
                <th class="py-2 pr-3 text-right">Views</th>
                <th class="py-2 pr-3 text-right">Hook %</th>
                <th class="py-2 pr-3 text-right">ER %</th>
                <th class="py-2 pr-3 text-right">Leads+Orders</th>
                <th class="py-2 pr-3 text-right">Revenue</th>
                <th class="py-2 text-right">Readiness</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${pillarRollup.length ? pillarRollup.map(r => `
                <tr class="hover:bg-slate-50">
                  <td class="py-2 pr-3 font-semibold text-slate-900">${esc(r.Pillar_Name)}</td>
                  <td class="py-2 pr-3 text-slate-600">${esc(r.Funnel_Role)}</td>
                  <td class="py-2 pr-3 text-indigo-700">${esc(r.Backed_By_Bet)}</td>
                  <td class="py-2 pr-3 text-right font-mono">${r.Assets}</td>
                  <td class="py-2 pr-3 text-right font-mono">${fmtNum(r.Views)}</td>
                  <td class="py-2 pr-3 text-right font-mono">${fmtPct(r.Hook)}</td>
                  <td class="py-2 pr-3 text-right font-mono">${fmtPct(r.ER)}</td>
                  <td class="py-2 pr-3 text-right font-mono">${fmtNum(r.Leads)}</td>
                  <td class="py-2 pr-3 text-right font-mono">$${fmtNum(r.Revenue)}</td>
                  <td class="py-2 text-right font-mono">${r.Readiness}%</td>
                </tr>
              `).join('') : `<tr><td colspan="10" class="py-4 text-center text-slate-400 italic">No pillars configured for this client.</td></tr>`}
            </tbody>
          </table>
        </div>

        <!-- MODULE 2B: Video Diagnostic Leaderboard -->
        <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm overflow-x-auto">
          <h3 class="text-sm font-bold text-slate-800 mb-3">Module 2B: Video Diagnostic &amp; Action Ledger (${rows.length})</h3>
          <table class="w-full text-xs text-left border-collapse">
            <thead>
              <tr class="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                <th class="py-2 pr-3">Metric / Asset</th>
                <th class="py-2 pr-3">Stage</th>
                <th class="py-2 pr-3 text-right">Views</th>
                <th class="py-2 pr-3 text-right">Hook %</th>
                <th class="py-2 pr-3 text-right">ER %</th>
                <th class="py-2 pr-3 text-right">CVR % / ROAS</th>
                <th class="py-2 pr-3">Pair Health</th>
                <th class="py-2">Action Decision</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${rows.length ? rows.map(m => {
                const asset = contentMap.get(m.Asset_ID);
                const spend = Number(m.Paid_Boost_Spend) || 0;
                const convMetric = spend === 0 ? `${fmtPct(m['CVR_%'])} CVR` : `${Number(m.ROAS || 0).toFixed(2)}x ROAS`;
                const healthBadge = m.Pair_Health_Status === 'Healthy Scale'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-800';
                return `
                  <tr class="hover:bg-slate-50">
                    <td class="py-2 pr-3">
                      <button data-open-asset="${esc(m.Asset_ID)}" class="font-semibold text-indigo-700 hover:underline text-left">${esc(asset?.Working_Title || m.Asset_ID)}</button>
                      <div class="text-[10px] text-slate-400 font-mono">${esc(m.Metric_ID)} · ${esc(asset?.Channel || '')} · ${esc(m.Snapshot_Window || '')}</div>
                    </td>
                    <td class="py-2 pr-3">${esc(m.Primary_Funnel_Stage)}</td>
                    <td class="py-2 pr-3 text-right font-mono">${fmtNum(m.Impressions_Views)}</td>
                    <td class="py-2 pr-3 text-right font-mono">${fmtPct(m['Hook_Rate_%'])}</td>
                    <td class="py-2 pr-3 text-right font-mono">${fmtPct(m['ER_%'])}</td>
                    <td class="py-2 pr-3 text-right font-mono">${convMetric}</td>
                    <td class="py-2 pr-3"><span class="px-2 py-0.5 text-[10px] font-bold rounded-full ${healthBadge}">${esc(m.Pair_Health_Status)}</span></td>
                    <td class="py-2">
                      <select data-action-metric="${esc(m.Metric_ID)}" class="px-2 py-1 text-[11px] border border-slate-200 rounded bg-white">
                        ${decisions.map(d => `<option value="${esc(d)}" ${m.Action_Decision === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
                      </select>
                    </td>
                  </tr>
                `;
              }).join('') : `<tr><td colspan="8" class="py-4 text-center text-slate-400 italic">No metric snapshots match the current filters.</td></tr>`}
            </tbody>
          </table>
        </div>

        <!-- MODULE 3A & 3B: AI Diagnostics + Insight Feedback Loop -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <h3 class="text-sm font-bold text-slate-800">Module 3A: Automated Bottleneck Diagnostics</h3>
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-3 bg-rose-50 border border-rose-100 rounded-lg">
                <div class="font-bold text-rose-800">Weak Hook (&lt;Target)</div>
                <div class="text-lg font-extrabold text-rose-900">${weakHook.length}</div>
              </div>
              <div class="p-3 bg-amber-50 border border-amber-100 rounded-lg">
                <div class="font-bold text-amber-800">Mid-Video Drop</div>
                <div class="text-lg font-extrabold text-amber-900">${midDrop.length}</div>
              </div>
              <div class="p-3 bg-orange-50 border border-orange-100 rounded-lg">
                <div class="font-bold text-orange-800">Offer / CTA Leak</div>
                <div class="text-lg font-extrabold text-orange-900">${offerLeak.length}</div>
              </div>
              <div class="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                <div class="font-bold text-emerald-800">Scale Winners</div>
                <div class="text-lg font-extrabold text-emerald-900">${scaleWinners.length}</div>
              </div>
            </div>
            <div class="space-y-1.5 text-xs">
              ${rows.filter(r => r.AI_Optimization_Note).slice(0, 4).map(r => `
                <div class="p-2 bg-slate-50 border border-slate-200 rounded">
                  <span class="font-mono font-bold text-indigo-700">${esc(r.Metric_ID)}:</span> ${esc(r.AI_Optimization_Note)}
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <h3 class="text-sm font-bold text-slate-800">Module 3B: Insight Feedback Loop Queue (${unpromotedWinners.length} Ready)</h3>
            <p class="text-xs text-slate-500">Promote Healthy Scale winners directly into DB_INSIGHTS so Brainstorm Studio surfaces proven patterns.</p>
            <div class="space-y-2">
              ${unpromotedWinners.length ? unpromotedWinners.map(w => {
                const asset = contentMap.get(w.Asset_ID);
                return `
                  <div class="p-3 bg-emerald-50/60 border border-emerald-200 rounded-lg flex items-center justify-between gap-2">
                    <div class="text-xs">
                      <div class="font-bold text-slate-900">${esc(asset?.Working_Title || w.Asset_ID)}</div>
                      <div class="text-[11px] text-emerald-800">${esc(w.Metric_ID)} · ${esc(w.Primary_Funnel_Stage)} · ${fmtNum(w.Impressions_Views)} views</div>
                    </div>
                    <button data-promote-metric="${esc(w.Metric_ID)}" class="px-3 py-1.5 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shrink-0">Promote Winner → DB_INSIGHTS</button>
                  </div>
                `;
              }).join('') : `<div class="text-xs text-slate-400 italic py-4 text-center">All Healthy Scale winners have already been promoted.</div>`}
            </div>
          </div>
        </div>
      </div>
    `;

    const bindSelect = (id, key) => {
      document.getElementById(id)?.addEventListener('change', (e) => {
        filters[key] = e.target.value;
        renderImpact(root);
      });
    };
    bindSelect('imp-f-camp', 'campaign');
    bindSelect('imp-f-bet', 'bet');
    bindSelect('imp-f-pillar', 'pillar');
    bindSelect('imp-f-channel', 'channel');
    bindSelect('imp-f-window', 'window');
    bindSelect('imp-f-mode', 'trafficMode');

    document.getElementById('btn-copy-ai-prompt-3')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(AI_PROMPT_3);
      toast('Copied AI Prompt 3 to clipboard', 'success');
    });

    document.getElementById('btn-log-analytics')?.addEventListener('click', () => openLogMetricModal(client.Client_ID));

    root.querySelectorAll('[data-open-asset]').forEach(btn => {
      btn.addEventListener('click', () => openAssetDrawer(btn.getAttribute('data-open-asset')));
    });

    root.querySelectorAll('[data-action-metric]').forEach(sel => {
      sel.addEventListener('change', async (e) => {
        const metricId = sel.getAttribute('data-action-metric');
        await apiPost('updateAnalytics', { metricId, fields: { Action_Decision: e.target.value } });
        toast(`Updated ${metricId} → ${e.target.value}`, 'success');
      });
    });

    root.querySelectorAll('[data-promote-metric]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const metricId = btn.getAttribute('data-promote-metric');
        const w = unpromotedWinners.find(x => x.Metric_ID === metricId);
        const asset = w ? contentMap.get(w.Asset_ID) : null;
        await apiPost('promoteInsight', {
          metricId,
          insightFields: {
            Client_ID: client.Client_ID,
            Campaign_ID: w?.Campaign_ID || asset?.Campaign_ID || '',
            Framework_Module: 'Post_Campaign_Learning',
            Insight_Tier: 'Validated_Finding',
            Used_For: 'Hook',
            Headline_Signal: `Proven Winner: ${asset?.Working_Title || w?.Asset_ID}`,
            Core_Observation_Truth: `Metric ${metricId} (${w?.Primary_Funnel_Stage}) achieved Healthy Scale with ${fmtNum(w?.Impressions_Views || 0)} views and ${fmtPct(w?.['Hook_Rate_%'] || 0)} Hook Rate.`,
            Actionable_Angle_HowToWin: asset?.Hook_3Sec || 'Replicate winning hook & format',
            Confidence: 'High (2+ Sources)',
            Shelf_Life: 'Evergreen',
            Date_Logged: new Date().toISOString().slice(0, 10),
            Status: 'Go_Approved'
          }
        });
        toast(`Promoted ${metricId} to DB_INSIGHTS`, 'success');
      });
    });
  }

  function openLogMetricModal(clientId) {
    const assets = state.data.content.filter(a => a.Client_ID === clientId && a.Current_Stage !== '99_Killed');
    const decisions = state.data.config.enums?.Decision_Tags || ['Scale (Replicate)', 'Expand / Boost', 'Iterate (Hook/Edit)', 'Hold (Monitor)', 'Kill (Stop)'];
    const windows = ['48-Hour', '7-Day', '28-Day'];
    const today = new Date().toISOString().slice(0, 10);

    const bodyHtml = `
      <form id="log-metric-form" class="space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Asset *</label>
            <select name="Asset_ID" required class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${assets.map(a => `<option value="${esc(a.Asset_ID)}">${esc(a.Asset_ID)} — ${esc(a.Working_Title)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Snapshot Window</label>
            <select name="Snapshot_Window" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${windows.map(w => `<option value="${esc(w)}" ${w === '7-Day' ? 'selected' : ''}>${esc(w)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Capture Date</label>
            <input type="date" name="Capture_Date" value="${today}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg">
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div><label class="block text-[11px] font-semibold text-slate-600">Reach</label><input type="number" name="Reach" value="8500" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div><label class="block text-[11px] font-semibold text-slate-600">Views</label><input type="number" name="Impressions_Views" value="10000" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div><label class="block text-[11px] font-semibold text-slate-600">3s Views</label><input type="number" name="ThreeSec_Views" value="3200" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div><label class="block text-[11px] font-semibold text-slate-600">Clicks</label><input type="number" name="Clicks_Traffic" value="600" class="w-full px-2 py-1.5 text-xs border rounded"></div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div><label class="block text-[11px] font-semibold text-slate-600">Likes / Comments</label><input type="number" name="Likes_Comments" value="450" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div><label class="block text-[11px] font-semibold text-slate-600">Shares / Saves</label><input type="number" name="Shares_Saves" value="120" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div><label class="block text-[11px] font-semibold text-slate-600">Leads</label><input type="number" name="Leads_Generated" value="15" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div><label class="block text-[11px] font-semibold text-slate-600">Orders / New Users</label><input type="number" name="Orders_NewUsers" value="25" class="w-full px-2 py-1.5 text-xs border rounded"></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div><label class="block text-[11px] font-semibold text-slate-600">Paid Spend ($)</label><input type="number" step="0.01" name="Paid_Boost_Spend" value="0" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div><label class="block text-[11px] font-semibold text-slate-600">Revenue ($)</label><input type="number" step="0.01" name="Revenue" value="1200" class="w-full px-2 py-1.5 text-xs border rounded"></div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-600">Action Decision</label>
            <select name="Action_Decision" class="w-full px-2 py-1.5 text-xs border rounded bg-white">
              ${decisions.map(d => `<option value="${esc(d)}">${esc(d)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-600 mb-1">AI Optimization Note</label>
          <textarea name="AI_Optimization_Note" rows="2" class="w-full px-2 py-1.5 text-xs border rounded" placeholder="Diagnostic takeaway or next creative iteration..."></textarea>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-slate-200">
          <button type="button" id="lm-cancel" class="px-4 py-2 text-xs font-semibold bg-slate-100 text-slate-600 rounded-lg">Cancel</button>
          <button type="submit" class="px-4 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save Metric</button>
        </div>
      </form>
    `;
    openModal('Log Performance Snapshot', bodyHtml);
    document.getElementById('lm-cancel')?.addEventListener('click', closeModal);
    document.getElementById('log-metric-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const asset = assets.find(a => a.Asset_ID === fd.get('Asset_ID'));
      await apiPost('logAnalytics', {
        fields: {
          Asset_ID: fd.get('Asset_ID'),
          Client_ID: clientId,
          Campaign_ID: asset?.Campaign_ID || '',
          Snapshot_Window: fd.get('Snapshot_Window') || '7-Day',
          Capture_Date: fd.get('Capture_Date') || today,
          Reach: Number(fd.get('Reach')) || 0,
          Impressions_Views: Number(fd.get('Impressions_Views')) || 0,
          ThreeSec_Views: Number(fd.get('ThreeSec_Views')) || 0,
          Likes_Comments: Number(fd.get('Likes_Comments')) || 0,
          Shares_Saves: Number(fd.get('Shares_Saves')) || 0,
          Clicks_Traffic: Number(fd.get('Clicks_Traffic')) || 0,
          Leads_Generated: Number(fd.get('Leads_Generated')) || 0,
          Orders_NewUsers: Number(fd.get('Orders_NewUsers')) || 0,
          Paid_Boost_Spend: Number(fd.get('Paid_Boost_Spend')) || 0,
          Revenue: Number(fd.get('Revenue')) || 0,
          Action_Decision: fd.get('Action_Decision') || 'Hold (Monitor)',
          AI_Optimization_Note: fd.get('AI_Optimization_Note') || '',
          'Promoted_To_Insight?': false
        }
      });
      toast('Logged metric snapshot', 'success');
      closeModal();
    });
  }

  registerView('impact', renderImpact);
})();
