/* ============================================================================
 * Agency Content & Video Production OS (v2.0) — View 2 (Strategy Lab) &
 * View 3 (Brainstorm & Script Studio)
 * ============================================================================ */

(function () {
  let stratSubTab = 'mkt';
  let studioPillarFilter = 'ALL';

  function renderStrategyView(root) {
    const App = window.App;
    const cid = App.state.prefs.selectedClientId;
    const cmpId = App.state.prefs.selectedCampaignId;
    const client = App.getClientById(cid) || {};
    const insights = (App.state.data.insights || []).filter(i => i.Client_ID === cid && i.Status !== 'Archived');
    const pillars = (App.state.data.config.pillars || []).filter(p => p.Client_ID === cid && p.Campaign_ID === cmpId && p.Pillar_Status === 'Active');

    const mktItems = insights.filter(i => /^(Mkt_|Viral_Video_Audit|Social_Listening)/.test(i.Framework_Module));
    const custItems = insights.filter(i => /^(Cust_|Framework_)/.test(i.Framework_Module));
    const trendItems = insights.filter(i => i.Framework_Module === 'Trend_Funnel');
    const stpBets = insights.filter(i => i.Framework_Module === 'STP_Where_To_Play' || i.Insight_Tier === 'Strategy_To_Win_Bet');
    const goBets = insights.filter(i => i.Insight_Tier === 'Strategy_To_Win_Bet' && i.Status === 'Go_Approved');

    const pillarMixSum = Math.round(pillars.reduce((s, p) => s + Number(p['Target_Mix_%'] || 0), 0) * 100);
    const goVerdict = (client['Brief_Complete?'] && goBets.length >= 1 && pillarMixSum === 100)
      ? 'APPROVED — Unlock Brainstorm Studio'
      : goBets.length >= 1 ? 'REVISE (Check Brief or 100% Pillar Mix)' : 'NO-GO (Add Go_Approved WIN Bet)';

    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">Strategy Lab — Research &amp; Strategy-to-Win Engine</h1>
            <p class="text-xs text-slate-500">Situational intelligence, 6 customer lenses + 4 synthesis frameworks, Trend Funnel &amp; Go/No-Go Gate</p>
          </div>
          <div class="flex items-center gap-2">
            <button id="btn-open-ai-import" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold">AI Batch Importer (TSV/JSON)</button>
            <button id="btn-add-insight" class="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold">+ Add Insight / WIN Bet</button>
          </div>
        </div>

        <!-- Stage Readiness Stepper -->
        <div class="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <div class="bg-white rounded-xl border border-slate-200 p-3">
            <div class="text-[11px] font-semibold text-slate-500">1. Mkt Intel + AI Crawls</div>
            <div class="text-lg font-extrabold text-slate-900">${mktItems.length}</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-3">
            <div class="text-[11px] font-semibold text-slate-500">2. Customer Lenses &amp; Frameworks</div>
            <div class="text-lg font-extrabold text-slate-900">${custItems.length}</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-3">
            <div class="text-[11px] font-semibold text-slate-500">3. 6-Stage Trend Funnel</div>
            <div class="text-lg font-extrabold text-slate-900">${trendItems.length}</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-3">
            <div class="text-[11px] font-semibold text-slate-500">4. Go-Approved WIN Bets</div>
            <div class="text-lg font-extrabold text-blue-700">${goBets.length}</div>
          </div>
          <div class="rounded-xl border p-3 ${goVerdict.startsWith('APPROVED') ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'}">
            <div class="text-[11px] font-bold uppercase">5. Go / No-Go Gate</div>
            <div class="text-xs font-extrabold mt-1">${App.esc(goVerdict)}</div>
          </div>
        </div>

        <!-- Locked 8-Field Client Brief & Do Not Do Banner -->
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2 text-xs">
          <div class="flex items-center justify-between">
            <span class="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Locked 8-Field Client Brief — ${App.esc(client.Client_Name || cid)}</span>
            <span class="px-2 py-0.5 rounded font-bold text-[10px] ${client['Brief_Complete?'] ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${client['Brief_Complete?'] ? 'LOCKED & READY' : 'INCOMPLETE BRIEF'}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3 pt-1">
            <div><span class="font-semibold text-slate-500">Niche:</span> <span class="text-slate-900">${App.esc(client.Industry_Niche)}</span></div>
            <div><span class="font-semibold text-slate-500">ICP:</span> <span class="text-slate-900">${App.esc(client.Target_Audience_ICP)}</span></div>
            <div><span class="font-semibold text-slate-500">Core Offer:</span> <span class="text-slate-900">${App.esc(client.Core_Offer_CTA)}</span></div>
            <div><span class="font-semibold text-slate-500">Brand Tone:</span> <span class="text-slate-900">${App.esc(client.Brand_Tone)}</span></div>
          </div>
          <div class="bg-rose-50 border border-rose-200 text-rose-900 rounded-lg px-3 py-2 font-semibold">
            DO NOT DO / GUARDRAILS: ${App.esc(client.Do_Not_Do_Rules || 'None specified')}
          </div>
        </div>

        <!-- Sub-Tab Switcher -->
        <div class="inline-flex flex-wrap rounded-lg border border-slate-300 bg-white p-1 gap-1">
          <button data-strat-tab="mkt" class="px-3 py-1.5 rounded-md text-xs font-semibold ${stratSubTab === 'mkt' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">1. Marketing Intel &amp; AI Crawls</button>
          <button data-strat-tab="cust" class="px-3 py-1.5 rounded-md text-xs font-semibold ${stratSubTab === 'cust' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">2. Customer Lenses &amp; Frameworks</button>
          <button data-strat-tab="trend" class="px-3 py-1.5 rounded-md text-xs font-semibold ${stratSubTab === 'trend' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">3. 6-Stage Trend Funnel</button>
          <button data-strat-tab="stp" class="px-3 py-1.5 rounded-md text-xs font-semibold ${stratSubTab === 'stp' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">4. STP, WIN Bets &amp; Go/No-Go</button>
        </div>

        <div id="strat-sub-body"></div>
      </div>
    `;

    root.querySelectorAll('[data-strat-tab]').forEach(btn => {
      btn.onclick = () => {
        stratSubTab = btn.dataset.stratTab;
        renderStrategyView(root);
      };
    });
    document.getElementById('btn-open-ai-import').onclick = openAiBatchImportModal;
    document.getElementById('btn-add-insight').onclick = openAddInsightModal;

    const body = document.getElementById('strat-sub-body');
    if (stratSubTab === 'mkt') {
      const modules = ['Mkt_Product', 'Mkt_Customer', 'Mkt_Competitive', 'Mkt_Market', 'Viral_Video_Audit', 'Social_Listening'];
      body.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${modules.map(mod => {
            const list = mktItems.filter(i => i.Framework_Module === mod);
            return renderInsightModuleCard(mod, list);
          }).join('')}
        </div>
      `;
    } else if (stratSubTab === 'cust') {
      const lenses = ['Cust_Demographic', 'Cust_Psychographic', 'Cust_Behavioral', 'Cust_Feedback', 'Cust_Journey', 'Cust_Purchase'];
      const frameworks = ['Framework_Empathy_Map', 'Framework_VPC', 'Framework_JTBD', 'Framework_TTM'];
      body.innerHTML = `
        <div class="space-y-5">
          <div>
            <h3 class="text-xs font-bold uppercase text-slate-600 mb-2">6 Customer Insight Lenses</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              ${lenses.map(mod => renderInsightModuleCard(mod, custItems.filter(i => i.Framework_Module === mod))).join('')}
            </div>
          </div>
          <div>
            <h3 class="text-xs font-bold uppercase text-slate-600 mb-2">4 Synthesis Frameworks (Empathy Map, VPC, JTBD, Truth–Tension–Motivation)</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${frameworks.map(mod => renderInsightModuleCard(mod, custItems.filter(i => i.Framework_Module === mod))).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (stratSubTab === 'trend') {
      body.innerHTML = `
        <div class="space-y-4">
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900 font-semibold">
            6-Stage Trend Funnel: Trend Identity → Trend Drivers → Trend Consumers → Aspirational Touchpoints → Trend Location → Trend Opportunities
          </div>
          ${renderInsightModuleCard('Trend_Funnel', trendItems)}
        </div>
      `;
    } else {
      const gates = [
        { name: 'Gate 1: 8-Field Brief & Do_Not_Do_Rules locked', ok: Boolean(client['Brief_Complete?']), ev: client['Brief_Complete?'] ? 'Complete' : 'Missing' },
        { name: 'Gate 2: Marketing Intel / AI Crawls logged', ok: mktItems.length >= 1, ev: `${mktItems.length} record(s)` },
        { name: 'Gate 3: Customer Lenses / Frameworks logged', ok: custItems.length >= 1, ev: `${custItems.length} record(s)` },
        { name: 'Gate 4: >= 1 Go_Approved Strategy-to-Win Bet', ok: goBets.length >= 1, ev: `${goBets.length} WIN bet(s)` },
        { name: 'Gate 5: Active Content Pillars sum to 100%', ok: pillarMixSum === 100, ev: `${pillarMixSum}%` }
      ];
      body.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div class="lg:col-span-2 space-y-4">
            ${renderInsightModuleCard('STP_Where_To_Play & Strategy_To_Win_Bet', stpBets)}
          </div>
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3 h-fit">
            <h3 class="text-sm font-bold text-slate-900">5-Gate Go / No-Go Verification</h3>
            <div class="space-y-2 text-xs">
              ${gates.map(g => `
                <div class="flex items-center justify-between p-2 rounded-lg border ${g.ok ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}">
                  <span class="font-medium text-slate-800">${App.esc(g.name)}</span>
                  <span class="font-bold ${g.ok ? 'text-emerald-700' : 'text-amber-800'}">${g.ok ? 'PASS' : 'PENDING'} (${App.esc(g.ev)})</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }
  }

  function renderInsightModuleCard(title, list) {
    const App = window.App;
    return `
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div class="px-4 py-2.5 bg-slate-800 text-white flex items-center justify-between">
          <span class="text-xs font-bold">${App.esc(title)}</span>
          <span class="px-2 py-0.5 rounded-full bg-slate-700 text-[10px] font-bold">${list.length}</span>
        </div>
        <div class="p-3 space-y-2.5 flex-1">
          ${list.length ? list.map(i => `
            <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-xs space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${String(i.Insight_ID).startsWith('WIN-') ? 'bg-blue-600 text-white' : 'bg-slate-700 text-white'}">${App.esc(i.Insight_ID)}</span>
                <span class="text-[10px] font-semibold text-slate-500">${App.esc(i.Used_For)} · ${App.esc(i.Status)}</span>
              </div>
              <div class="font-bold text-slate-900">${App.esc(i.Headline_Signal)}</div>
              <div class="text-slate-600">${App.esc(i.Core_Observation_Truth)}</div>
              ${i.Actionable_Angle_HowToWin ? `<div class="text-teal-800 font-medium"><strong>How to Win:</strong> ${App.esc(i.Actionable_Angle_HowToWin)}</div>` : ''}
            </div>
          `).join('') : '<div class="text-xs text-slate-400 py-4 text-center">No entries yet</div>'}
        </div>
      </div>
    `;
  }

  function openAiBatchImportModal() {
    const App = window.App;
    App.openModal(`
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">AI Batch Importer (Prompt 1 TSV or JSON → DB_INSIGHTS)</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <div class="p-5 space-y-3 text-xs">
        <p class="text-slate-600">Paste tab-separated (TSV) rows from AI Prompt 1 (<code>Client_ID ... Status</code>) or a JSON array of insight objects.</p>
        <textarea id="ai-import-text" rows="8" placeholder="Paste TSV or JSON rows here..." class="w-full px-3 py-2 rounded border border-slate-300 font-mono text-[11px]"></textarea>
        <div class="flex justify-end gap-2">
          <button onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button id="btn-run-ai-import" class="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">Import to DB_INSIGHTS</button>
        </div>
      </div>
    `);

    document.getElementById('btn-run-ai-import').onclick = async () => {
      const raw = document.getElementById('ai-import-text').value.trim();
      if (!raw) return App.toast('Paste TSV or JSON rows first', 'error');
      let rows = [];
      try {
        if (raw.startsWith('[')) {
          rows = JSON.parse(raw);
        } else {
          const cols = ['Client_ID', 'Campaign_ID', 'Pillar_ID', 'Framework_Module', 'Insight_Tier', 'Used_For', 'Headline_Signal', 'Core_Observation_Truth', 'Actionable_Angle_HowToWin', 'Evidence_Refs', 'Confidence', 'Shelf_Life', 'Date_Logged', 'Refresh_Due_Date', 'Status'];
          const lines = raw.split(/\r?\n/).filter(l => l.trim() && !l.startsWith('Client_ID\t'));
          rows = lines.map(line => {
            const parts = line.split('\t');
            const obj = {};
            cols.forEach((c, idx) => { obj[c] = parts[idx] !== undefined ? parts[idx].trim() : ''; });
            if (!obj.Client_ID) obj.Client_ID = App.state.prefs.selectedClientId;
            return obj;
          });
        }
        if (!rows.length) throw new Error('No valid rows parsed');
        await App.apiPost('batchImportInsights', { rows });
        App.toast(`Imported ${rows.length} insight(s)`, 'success');
        App.closeModal();
      } catch (err) {
        App.toast('Parse error: ' + err.message, 'error');
      }
    };
  }

  function openAddInsightModal() {
    const App = window.App;
    const enums = App.state.data.config.enums || {};
    const pillars = (App.state.data.config.pillars || []).filter(p => p.Client_ID === App.state.prefs.selectedClientId);
    App.openModal(`
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">+ Add Insight or Strategy-to-Win Bet</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <form id="add-insight-form" class="p-5 space-y-3 text-xs overflow-y-auto">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold mb-1">Framework Module</label>
            <select name="Framework_Module" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Framework_Modules || []).map(m => `<option value="${App.esc(m)}">${App.esc(m)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold mb-1">Insight Tier</label>
            <select name="Insight_Tier" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Insight_Tiers || []).map(t => `<option value="${App.esc(t)}">${App.esc(t)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold mb-1">Pillar</label>
            <select name="Pillar_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              <option value="">Cross-Pillar</option>
              ${pillars.map(p => `<option value="${App.esc(p.Pillar_ID)}">${App.esc(p.Pillar_ID)} — ${App.esc(p.Pillar_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold mb-1">Used For</label>
            <select name="Used_For" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Used_For_Tags || []).map(u => `<option value="${App.esc(u)}">${App.esc(u)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block font-semibold mb-1">Headline Signal</label>
          <input name="Headline_Signal" required class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
        </div>
        <div>
          <label class="block font-semibold mb-1">Core Observation / Truth</label>
          <textarea name="Core_Observation_Truth" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300"></textarea>
        </div>
        <div>
          <label class="block font-semibold mb-1">Actionable Angle / How to Win</label>
          <textarea name="Actionable_Angle_HowToWin" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300"></textarea>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold mb-1">Status</label>
            <select name="Status" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              <option value="Go_Approved">Go_Approved</option>
              <option value="Active">Active</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold mb-1">Evidence Refs</label>
            <input name="Evidence_Refs" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold">Cancel</button>
          <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold">Save Insight</button>
        </div>
      </form>
    `);

    document.getElementById('add-insight-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const fields = Object.fromEntries(fd.entries());
      fields.Client_ID = App.state.prefs.selectedClientId;
      fields.Campaign_ID = App.state.prefs.selectedCampaignId;
      fields.Confidence = 'High (2+ Sources)';
      fields.Shelf_Life = 'Evergreen';
      fields.Date_Logged = new Date().toISOString().slice(0, 10);
      await App.apiPost('createInsight', { fields });
      App.toast('Saved new insight to DB_INSIGHTS', 'success');
      App.closeModal();
    };
  }

  // ==========================================================================
  // VIEW 3: BRAINSTORM & SCRIPT STUDIO (Sticky Left AI Rail + 3 Modules)
  // ==========================================================================
  function renderStudioView(root) {
    const App = window.App;
    const cid = App.state.prefs.selectedClientId;
    const cmpId = App.state.prefs.selectedCampaignId;
    const client = App.getClientById(cid) || {};
    const campaign = App.getCampaignById(cmpId) || {};
    const pillars = (App.state.data.config.pillars || []).filter(p => p.Client_ID === cid && p.Campaign_ID === cmpId && p.Pillar_Status === 'Active');
    const pillarMixSum = Math.round(pillars.reduce((s, p) => s + Number(p['Target_Mix_%'] || 0), 0) * 100);

    const insights = (App.state.data.insights || []).filter(i => i.Client_ID === cid && i.Status !== 'Archived');
    const winBets = insights.filter(i => i.Insight_Tier === 'Strategy_To_Win_Bet' && i.Status === 'Go_Approved');
    const quickLook = insights.filter(i => (i.Insight_Tier === 'Validated_Finding' || i.Framework_Module === 'Post_Campaign_Learning') && (studioPillarFilter === 'ALL' || !i.Pillar_ID || i.Pillar_ID === studioPillarFilter));
    const ttmSparks = insights.filter(i => i.Framework_Module === 'Framework_TTM');

    const provenWinners = (App.state.data.analytics || []).filter(m => m.Client_ID === cid && m.Action_Decision === 'Scale (Replicate)');

    const allCampAssets = (App.state.data.content || []).filter(a => a.Client_ID === cid && (!cmpId || a.Campaign_ID === cmpId) && a.Current_Stage !== '99_Killed');
    const scripts = allCampAssets.filter(a => a.Current_Stage !== '00_Spontaneous_Note' && (studioPillarFilter === 'ALL' || a.Pillar_ID === studioPillarFilter));
    const notes = allCampAssets.filter(a => a.Current_Stage === '00_Spontaneous_Note');

    const totalNonNote = scripts.length || 1;
    const pctProven = Math.round((scripts.filter(a => a.Portfolio_Tier === 'Proven (70%)').length / totalNonNote) * 100);
    const pctTest = Math.round((scripts.filter(a => a.Portfolio_Tier === 'Test (20%)').length / totalNonNote) * 100);
    const pctTrend = Math.round((scripts.filter(a => a.Portfolio_Tier === 'Trend (10%)').length / totalNonNote) * 100);

    root.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">Brainstorm &amp; Script Studio</h1>
            <p class="text-xs text-slate-500">Live AI Quick Look &amp; Strategy Triggers beside Big Idea, Pillars &amp; Beat-by-Beat Video Scripts</p>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <span class="font-semibold text-slate-600">Pillar Filter:</span>
            <select id="studio-pillar-filter" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold">
              <option value="ALL" ${studioPillarFilter === 'ALL' ? 'selected' : ''}>ALL Pillars</option>
              ${pillars.map(p => `<option value="${App.esc(p.Pillar_ID)}" ${studioPillarFilter === p.Pillar_ID ? 'selected' : ''}>${App.esc(p.Pillar_ID)} — ${App.esc(p.Pillar_Name)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="flex flex-col lg:flex-row gap-6 items-start">
          <!-- Sticky Left Rail (340px) -->
          <aside class="w-full lg:w-[340px] flex-shrink-0 studio-rail space-y-3">
            <div class="bg-slate-900 text-white rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <div class="text-xs font-extrabold uppercase tracking-wider text-teal-400">Live AI Quick Look Rail</div>
                <div class="text-[11px] text-slate-300">Auto-synced from Strategy Lab &amp; ROI</div>
              </div>
              <button id="btn-copy-quicklook" class="px-2.5 py-1 rounded bg-teal-500 text-slate-950 font-bold text-[11px] hover:bg-teal-400">Copy Prompt</button>
            </div>

            <div class="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs space-y-1">
              <div class="font-extrabold text-rose-900 text-[11px] uppercase">Brand USP &amp; Do Not Do Guardrails</div>
              <div class="text-slate-800"><strong>Offer:</strong> ${App.esc(client.Core_Offer_CTA)}</div>
              <div class="text-rose-800 font-semibold">${App.esc(client.Do_Not_Do_Rules)}</div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
              <div class="text-[11px] font-extrabold uppercase text-blue-700">Strategy-to-Win Bets (${winBets.length})</div>
              ${winBets.length ? winBets.map(b => `
                <div class="p-2 rounded-lg bg-blue-50 border border-blue-100 text-xs">
                  <div class="font-bold text-blue-950">${App.esc(b.Insight_ID)}: ${App.esc(b.Headline_Signal)}</div>
                  <div class="text-blue-800 text-[11px] mt-0.5">${App.esc(b.Actionable_Angle_HowToWin)}</div>
                </div>
              `).join('') : '<div class="text-xs text-slate-400">No Go-Approved bets</div>'}
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
              <div class="text-[11px] font-extrabold uppercase text-slate-700">Validated Insights &amp; TTM (${quickLook.length})</div>
              ${quickLook.length ? quickLook.map(i => `
                <div class="p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                  <div class="font-bold text-slate-900">[${App.esc(i.Insight_ID)}] ${App.esc(i.Headline_Signal)}</div>
                  <div class="text-slate-600 text-[11px] mt-0.5">${App.esc(i.Actionable_Angle_HowToWin || i.Core_Observation_Truth)}</div>
                </div>
              `).join('') : '<div class="text-xs text-slate-400">No validated findings for this filter</div>'}
              ${ttmSparks.length ? `<div class="text-[10px] text-slate-400 pt-1">TTM Sparks active: ${ttmSparks.map(t => App.esc(t.Insight_ID)).join(', ')}</div>` : ''}
            </div>

            <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-2">
              <div class="text-[11px] font-extrabold uppercase text-emerald-900">Proven Winners (Scale from DB_ANALYTICS)</div>
              ${provenWinners.length ? provenWinners.map(w => {
                const asset = (App.state.data.content || []).find(a => a.Asset_ID === w.Asset_ID) || {};
                return `
                  <div class="p-2 rounded-lg bg-white border border-emerald-200 text-xs">
                    <div class="flex justify-between font-bold text-emerald-900">
                      <span>${App.esc(w.Asset_ID)}</span>
                      <span>Hook: ${App.fmtPct(w['Hook_Rate_%'])}</span>
                    </div>
                    <div class="text-[11px] text-slate-700 mt-0.5">${App.esc(asset.Hook_3Sec)}</div>
                    <div class="text-[11px] text-emerald-700 mt-0.5">${App.esc(w.AI_Optimization_Note)}</div>
                  </div>
                `;
              }).join('') : '<div class="text-xs text-emerald-700">No Scale winners yet</div>'}
            </div>
          </aside>

          <!-- Main Right Creative Workspace -->
          <div class="flex-1 min-w-0 space-y-5">
            <!-- Module A: Campaign Big Idea & Content Pillars Architect -->
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-sm font-bold text-slate-900">Module A: Campaign Big Idea &amp; Content Pillars Architect</h2>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${pillarMixSum === 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">Mix Sum: ${pillarMixSum}% ${pillarMixSum === 100 ? '(Balanced)' : '(Must = 100%)'}</span>
              </div>
              <div class="flex gap-2">
                <input id="inp-big-idea" value="${App.esc(campaign.Campaign_Big_Idea || '')}" class="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold" placeholder="Campaign Big Idea..." />
                <button id="btn-save-big-idea" class="px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800">Save Big Idea</button>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-slate-100 text-slate-600 font-semibold">
                    <tr><th class="px-3 py-2">Pillar_ID</th><th class="px-3 py-2">Pillar Name</th><th class="px-3 py-2">Funnel Role</th><th class="px-3 py-2">Target Mix %</th><th class="px-3 py-2">WIN Bet</th><th class="px-3 py-2"></th></tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${pillars.map(p => `
                      <tr>
                        <td class="px-3 py-2 font-mono font-bold">${App.esc(p.Pillar_ID)}</td>
                        <td class="px-3 py-2 font-semibold">${App.esc(p.Pillar_Name)}</td>
                        <td class="px-3 py-2">${App.esc(p.Funnel_Role)}</td>
                        <td class="px-3 py-2"><input type="number" step="5" min="0" max="100" data-mix-pillar="${App.esc(p.Pillar_ID)}" value="${Math.round(Number(p['Target_Mix_%'] || 0) * 100)}" class="w-16 px-2 py-1 rounded border border-slate-300 font-bold" />%</td>
                        <td class="px-3 py-2 font-mono text-blue-700">${App.esc(p.Backed_By_Bet_ID)}</td>
                        <td class="px-3 py-2 text-right"><button data-save-pillar="${App.esc(p.Pillar_ID)}" class="px-2.5 py-1 rounded bg-teal-600 text-white font-semibold text-[11px]">Save</button></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Module B: Video Script & Concept Workbench -->
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-sm font-bold text-slate-900">Module B: Video Script &amp; Content Workbench (${scripts.length})</h2>
                <div class="flex items-center gap-2 text-[11px] font-bold">
                  <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800">Proven: ${pctProven}% (70%)</span>
                  <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800">Test: ${pctTest}% (20%)</span>
                  <span class="px-2 py-0.5 rounded bg-purple-100 text-purple-800">Trend: ${pctTrend}% (10%)</span>
                </div>
              </div>
              <div class="space-y-3">
                ${scripts.map(a => `
                  <div class="border border-slate-200 rounded-xl p-3.5 space-y-2.5 text-xs">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        <button data-open-script-drawer="${App.esc(a.Asset_ID)}" class="font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-white hover:bg-teal-600">${App.esc(a.Asset_ID)}</button>
                        <span class="font-bold text-slate-900">${App.esc(a.Working_Title)}</span>
                      </div>
                      <div class="flex items-center gap-1.5">
                        <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">${App.esc(a.Pillar_ID)} · ${App.esc(a.Channel)}</span>
                        <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">${App.esc(a.Current_Stage)}</span>
                      </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      <div>
                        <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">0–3s Hook</label>
                        <textarea data-hook="${App.esc(a.Asset_ID)}" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300">${App.esc(a.Hook_3Sec)}</textarea>
                      </div>
                      <div>
                        <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Body Beats &amp; CTA</label>
                        <textarea data-outline="${App.esc(a.Asset_ID)}" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300">${App.esc(a.Script_Outline)}</textarea>
                      </div>
                    </div>
                    <div class="flex justify-end gap-2">
                      <button data-save-script="${App.esc(a.Asset_ID)}" class="px-3 py-1 rounded-lg border border-slate-300 font-semibold hover:bg-slate-50">Save Script</button>
                      ${a.Current_Stage === '01_Idea_Drafting' || a.Current_Stage === '02_Scripting'
                        ? `<button data-promote-preprod="${App.esc(a.Asset_ID)}" class="px-3 py-1 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700">Promote → 03_PreProd_Ready</button>`
                        : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Module C: Spontaneous Notes Scratchpad -->
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
              <h2 class="text-sm font-bold text-slate-900">Module C: Spontaneous Notes Scratchpad (00_Spontaneous_Note)</h2>
              <div class="flex gap-2 text-xs">
                <input id="inp-new-note-title" placeholder="Quick spark title..." class="flex-1 px-3 py-1.5 rounded-lg border border-slate-300" />
                <input id="inp-new-note-hook" placeholder="Raw 0-3s hook..." class="flex-1 px-3 py-1.5 rounded-lg border border-slate-300" />
                <button id="btn-add-spontaneous" class="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold">+ Capture Note</button>
              </div>
              <div class="space-y-2">
                ${notes.length ? notes.map(n => `
                  <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div>
                      <span class="font-mono font-bold text-amber-900">${App.esc(n.Asset_ID)}</span> — <span class="font-bold">${App.esc(n.Working_Title)}</span>
                      <div class="text-amber-900 text-[11px]">${App.esc(n.Hook_3Sec)}</div>
                    </div>
                    <button data-convert-script="${App.esc(n.Asset_ID)}" class="px-2.5 py-1 rounded bg-slate-900 text-white font-semibold text-[11px]">Convert → 02_Scripting</button>
                  </div>
                `).join('') : '<div class="text-xs text-slate-400">No spontaneous notes in scratchpad</div>'}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('studio-pillar-filter').onchange = (e) => {
      studioPillarFilter = e.target.value;
      renderStudioView(root);
    };
    document.getElementById('btn-copy-quicklook').onclick = () => {
      const prompt = `Synthesize Quick Look for ${client.Client_Name} (${cmpId}):\nWIN Bets: ${winBets.map(b => b.Headline_Signal).join(' | ')}\nInsights: ${quickLook.map(i => i.Headline_Signal).join(' | ')}\nDo Not Do: ${client.Do_Not_Do_Rules}`;
      navigator.clipboard && navigator.clipboard.writeText(prompt).catch(() => {});
      App.toast('Copied AI Quick Look Prompt to clipboard', 'success');
    };
    document.getElementById('btn-save-big-idea').onclick = async () => {
      if (!cmpId) return;
      await App.apiPost('updateCampaignPillar', {
        entityType: 'campaign',
        id: cmpId,
        fields: { Campaign_Big_Idea: document.getElementById('inp-big-idea').value }
      });
      App.toast('Saved Campaign_Big_Idea', 'success');
    };
    root.querySelectorAll('[data-save-pillar]').forEach(btn => {
      btn.onclick = async () => {
        const pid = btn.dataset.savePillar;
        const pctVal = Number(root.querySelector(`[data-mix-pillar="${pid}"]`).value || 0) / 100;
        await App.apiPost('updateCampaignPillar', { entityType: 'pillar', id: pid, fields: { 'Target_Mix_%': pctVal } });
        App.toast(`Updated ${pid} Target Mix`, 'success');
      };
    });
    root.querySelectorAll('[data-open-script-drawer]').forEach(btn => {
      btn.onclick = () => App.openAssetDrawer(btn.dataset.openScriptDrawer);
    });
    root.querySelectorAll('[data-save-script]').forEach(btn => {
      btn.onclick = async () => {
        const aid = btn.dataset.saveScript;
        const hook = root.querySelector(`[data-hook="${aid}"]`).value;
        const outline = root.querySelector(`[data-outline="${aid}"]`).value;
        await App.apiPost('updateAsset', { assetId: aid, fields: { Hook_3Sec: hook, Script_Outline: outline } });
        App.toast(`Saved script for ${aid}`, 'success');
      };
    });
    root.querySelectorAll('[data-promote-preprod]').forEach(btn => {
      btn.onclick = async () => {
        await App.apiPost('updateAsset', { assetId: btn.dataset.promotePreprod, fields: { Current_Stage: '03_PreProd_Ready' } });
        App.toast(`Promoted ${btn.dataset.promotePreprod} to 03_PreProd_Ready`, 'success');
      };
    });
    document.getElementById('btn-add-spontaneous').onclick = async () => {
      const t = document.getElementById('inp-new-note-title').value.trim();
      const h = document.getElementById('inp-new-note-hook').value.trim();
      if (!t) return App.toast('Enter a note title first', 'error');
      await App.apiPost('createAsset', {
        fields: {
          Client_ID: cid,
          Campaign_ID: cmpId,
          Pillar_ID: pillars[0] ? pillars[0].Pillar_ID : '',
          Relation_Type: 'Standalone (1:1)',
          Portfolio_Tier: 'Trend (10%)',
          Primary_Funnel_Stage: '2. Engagement',
          Channel: 'TikTok',
          Format: 'Talking Head',
          Working_Title: t,
          Priority_Tier: 'Evergreen Buffer',
          Hook_3Sec: h,
          Script_Outline: h,
          Input_Dependency: 'Ready',
          Strategist_ID: App.state.prefs.selectedMemberId,
          Current_Stage: '00_Spontaneous_Note',
          Revision_Count: 0,
          Internal_QA_Pass: false
        }
      });
      App.toast('Added spontaneous note', 'success');
    };
    root.querySelectorAll('[data-convert-script]').forEach(btn => {
      btn.onclick = async () => {
        await App.apiPost('updateAsset', { assetId: btn.dataset.convertScript, fields: { Current_Stage: '02_Scripting' } });
        App.toast(`Converted ${btn.dataset.convertScript} to 02_Scripting`, 'success');
      };
    });
  }

  window.App.registerView('strategy', renderStrategyView);
  window.App.registerView('studio', renderStudioView);
})();
