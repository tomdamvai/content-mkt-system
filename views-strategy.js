/**
 * Agency Content & Video Production OS v2.5 — Strategy & Brainstorm Studio
 * Tab 2: Strategy & Research (strategy)
 * Tab 3: Brainstorm Studio (studio)
 */
(function () {
  const {
    state, esc, fmtNum, toast, apiPost, openModal, closeModal,
    openAssetDrawer, getClientById, getCampaignsForClient, getCampaignById,
    onClientChange, registerView
  } = window.App;

  let stratSubTab = 'intel'; // 'intel' | 'lenses' | 'bets'
  let studioPillarFilter = 'ALL';
  let studioSelectedAssetId = null;

  onClientChange(() => {
    studioPillarFilter = 'ALL';
    studioSelectedAssetId = null;
  });

  const AI_PROMPT_1 = `You are a Senior Brand Strategist. Based on the client's 8-field Brief, Product/Service, Target Audience, and Do_Not_Do_Rules, generate a JSON array of 6-8 insights for DB_INSIGHTS.
Each object must have:
{
  "Framework_Module": "Mkt_Market" | "Mkt_Competitive" | "Mkt_Product" | "Social_Listening" | "Cust_Demographic" | "Framework_TTM" | "Trend_Funnel" | "STP_Where_To_Play" | "Strategy_To_Win_Bet",
  "Insight_Tier": "Validated_Finding" | "Strategy_To_Win_Bet" | "Raw_Capture",
  "Used_For": "Hook" | "Format" | "Angle" | "Positioning",
  "Headline_Signal": "Short punchy title",
  "Core_Observation_Truth": "2-3 sentences of concrete evidence or observation",
  "Actionable_Angle_HowToWin": "Specific creative angle, hook, or strategic bet",
  "Confidence": "High (2+ Sources)" | "Medium (1 Source)" | "Low / Hypothesis"
}`;

  function computeRefreshDueDate(shelfLife) {
    const days = shelfLife === 'Time-Sensitive' ? 30 : 90;
    return new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
  }

  // ---------------------------------------------------------------------------
  // HELPER: Open Insight Create/Edit Modal
  // ---------------------------------------------------------------------------
  function openInsightModal(existing = null, defaultModule = 'Mkt_Market', defaultTier = 'Validated_Finding') {
    const clientId = state.prefs.selectedClientId;
    const campaigns = getCampaignsForClient(clientId);
    const campId = (state.prefs.selectedCampaignId && state.prefs.selectedCampaignId !== 'ALL')
      ? state.prefs.selectedCampaignId
      : (campaigns[0]?.Campaign_ID || '');
    const isEdit = !!existing;
    const enums = state.data.config.enums || {};

    const modules = enums.Framework_Modules || [
      'Mkt_Market', 'Mkt_Competitive', 'Mkt_Product', 'Mkt_Customer', 'Social_Listening', 'Viral_Video_Audit',
      'Cust_Demographic', 'Cust_Psychographic', 'Cust_Behavioral', 'Cust_Journey', 'Cust_Feedback', 'Cust_Purchase',
      'Framework_Empathy_Map', 'Framework_VPC', 'Framework_JTBD', 'Framework_TTM',
      'Trend_Funnel', 'STP_Where_To_Play', 'Strategy_To_Win_Bet', 'Post_Campaign_Learning', 'Raw_Capture'
    ];
    const tiers = enums.Insight_Tiers || ['Raw_Capture', 'Validated_Finding', 'Strategy_To_Win_Bet'];
    const confLevels = enums.Confidence_Levels || ['High (2+ Sources)', 'Medium (1 Source)', 'Low / Hypothesis'];
    const usedForTags = enums.Used_For_Tags || ['Hook', 'Format', 'Angle', 'Positioning', 'Offer / CTA'];
    const shelfLives = ['Evergreen', 'Time-Sensitive'];
    const statuses = ['Active', 'Go_Approved', 'Parked', 'Archived'];
    const defaultShelf = existing?.Shelf_Life || 'Evergreen';
    const defaultRefresh = existing?.Refresh_Due_Date || computeRefreshDueDate(defaultShelf);

    const bodyHtml = `
      <form id="insight-form" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Client</label>
            <input type="text" disabled value="${esc(clientId)}" class="w-full px-3 py-2 text-xs bg-slate-100 border border-slate-200 rounded-lg font-mono">
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Campaign</label>
            <select name="Campaign_ID" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${campaigns.map(c => `<option value="${esc(c.Campaign_ID)}" ${(existing?.Campaign_ID || campId) === c.Campaign_ID ? 'selected' : ''}>${esc(c.Campaign_ID)} — ${esc(c.Campaign_Name)}</option>`).join('')}
              <option value="" ${!campId && !existing?.Campaign_ID ? 'selected' : ''}>(General Client Insight)</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Framework Module *</label>
            <select name="Framework_Module" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${modules.map(m => `<option value="${esc(m)}" ${(existing?.Framework_Module || defaultModule) === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Insight Tier</label>
            <select name="Insight_Tier" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${tiers.map(t => `<option value="${esc(t)}" ${(existing?.Insight_Tier || defaultTier) === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Used For</label>
            <select name="Used_For" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${usedForTags.map(u => `<option value="${esc(u)}" ${(existing?.Used_For || 'Hook') === u ? 'selected' : ''}>${esc(u)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Headline Signal *</label>
          <input type="text" name="Headline_Signal" required value="${esc(existing?.Headline_Signal || '')}" placeholder="Punchy headline for this insight or Strategy-to-Win Bet" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg">
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Core Observation / Truth</label>
          <textarea name="Core_Observation_Truth" rows="3" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg" placeholder="Supporting data, quotes, or research findings...">${esc(existing?.Core_Observation_Truth || '')}</textarea>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Actionable Angle / How To Win</label>
          <textarea name="Actionable_Angle_HowToWin" rows="2" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg" placeholder="How this translates into a video hook, pillar, or winning bet...">${esc(existing?.Actionable_Angle_HowToWin || '')}</textarea>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Evidence Refs</label>
            <input type="text" name="Evidence_Refs" value="${esc(existing?.Evidence_Refs || '')}" placeholder="Reddit / TikTok / URL..." class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Confidence</label>
            <select name="Confidence" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${confLevels.map(c => `<option value="${esc(c)}" ${(existing?.Confidence || confLevels[0]) === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
            <select name="Status" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${statuses.map(s => `<option value="${esc(s)}" ${(existing?.Status || 'Active') === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Shelf Life</label>
            <select name="Shelf_Life" id="insight-shelf-life" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${shelfLives.map(sl => `<option value="${esc(sl)}" ${defaultShelf === sl ? 'selected' : ''}>${esc(sl)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Refresh Due Date</label>
            <input type="date" name="Refresh_Due_Date" id="insight-refresh-due" value="${esc(defaultRefresh)}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg">
          </div>
        </div>

        <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
          <button type="button" id="modal-cancel-btn" class="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200">Cancel</button>
          <button type="submit" class="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">${isEdit ? 'Save Changes' : 'Create Insight'}</button>
        </div>
      </form>
    `;

    openModal(isEdit ? `Edit Insight ${existing.Insight_ID}` : 'New Strategy / Research Insight', bodyHtml);
    document.getElementById('modal-cancel-btn')?.addEventListener('click', closeModal);
    document.getElementById('insight-shelf-life')?.addEventListener('change', (e) => {
      const dueEl = document.getElementById('insight-refresh-due');
      if (dueEl && !isEdit) dueEl.value = computeRefreshDueDate(e.target.value);
    });
    document.getElementById('insight-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const shelfLife = fd.get('Shelf_Life') || 'Evergreen';
      const fields = {
        Client_ID: clientId,
        Campaign_ID: fd.get('Campaign_ID') || '',
        Framework_Module: fd.get('Framework_Module'),
        Insight_Tier: fd.get('Insight_Tier'),
        Used_For: fd.get('Used_For') || 'Hook',
        Headline_Signal: fd.get('Headline_Signal'),
        Core_Observation_Truth: fd.get('Core_Observation_Truth') || '',
        Actionable_Angle_HowToWin: fd.get('Actionable_Angle_HowToWin') || '',
        Evidence_Refs: fd.get('Evidence_Refs') || '',
        Confidence: fd.get('Confidence') || 'Medium (1 Source)',
        Shelf_Life: shelfLife,
        Date_Logged: existing?.Date_Logged || new Date().toISOString().slice(0, 10),
        Refresh_Due_Date: fd.get('Refresh_Due_Date') || computeRefreshDueDate(shelfLife),
        Status: fd.get('Status') || 'Active'
      };
      if (isEdit) {
        await apiPost('updateInsight', { insightId: existing.Insight_ID, fields });
        toast(`Updated insight ${existing.Insight_ID}`, 'success');
      } else {
        await apiPost('createInsight', { fields });
        toast('Created new insight', 'success');
      }
      closeModal();
    });
  }

  // ---------------------------------------------------------------------------
  // HELPER: AI Batch Importer Modal
  // ---------------------------------------------------------------------------
  function openAiBatchModal() {
    const clientId = state.prefs.selectedClientId;
    const campaigns = getCampaignsForClient(clientId);
    const campId = (state.prefs.selectedCampaignId && state.prefs.selectedCampaignId !== 'ALL')
      ? state.prefs.selectedCampaignId
      : (campaigns[0]?.Campaign_ID || '');

    const bodyHtml = `
      <div class="space-y-4">
        <div class="p-3 bg-indigo-50 border border-indigo-200 rounded-lg flex items-center justify-between gap-3">
          <div class="text-xs text-indigo-900">
            <strong>Step 1:</strong> Copy AI Prompt 1, paste into Claude/Gemini with your client brief, and paste the JSON array below.
          </div>
          <button type="button" id="btn-copy-ai-prompt-1" class="px-3 py-1.5 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shrink-0">Copy AI Prompt 1</button>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Target Campaign</label>
          <select id="batch-camp-id" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
            ${campaigns.map(c => `<option value="${esc(c.Campaign_ID)}" ${c.Campaign_ID === campId ? 'selected' : ''}>${esc(c.Campaign_ID)} — ${esc(c.Campaign_Name)}</option>`).join('')}
            <option value="">(General Client)</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Paste JSON Array</label>
          <textarea id="batch-json-input" rows="7" class="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg" placeholder='[{"Framework_Module":"Mkt_Market","Insight_Tier":"Validated_Finding","Headline_Signal":"...","Core_Observation_Truth":"...","Actionable_Angle_HowToWin":"..."}]'></textarea>
        </div>

        <div id="batch-preview-box" class="hidden p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700"></div>

        <div class="flex items-center justify-between pt-2 border-t border-slate-200">
          <button type="button" id="btn-preview-batch" class="px-3 py-2 text-xs font-semibold bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200">Validate &amp; Preview JSON</button>
          <div class="flex items-center gap-2">
            <button type="button" id="batch-cancel-btn" class="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg">Cancel</button>
            <button type="button" id="btn-submit-batch" class="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700">Import to DB_INSIGHTS</button>
          </div>
        </div>
      </div>
    `;

    openModal('AI Batch Insight Importer', bodyHtml);
    document.getElementById('batch-cancel-btn')?.addEventListener('click', closeModal);
    document.getElementById('btn-copy-ai-prompt-1')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(AI_PROMPT_1);
      toast('Copied AI Prompt 1 to clipboard', 'success');
    });

    const parseRecords = () => {
      const raw = document.getElementById('batch-json-input')?.value.trim() || '';
      const cleaned = raw.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
      const arr = JSON.parse(cleaned);
      if (!Array.isArray(arr) || !arr.length) throw new Error('Expected a non-empty JSON array.');
      const targetCamp = document.getElementById('batch-camp-id')?.value || '';
      const today = new Date().toISOString().slice(0, 10);
      const refresh = computeRefreshDueDate('Evergreen');
      return arr.map(r => ({
        Client_ID: clientId,
        Campaign_ID: r.Campaign_ID || targetCamp,
        Framework_Module: r.Framework_Module || 'Mkt_Market',
        Insight_Tier: r.Insight_Tier || 'Validated_Finding',
        Used_For: r.Used_For || 'Hook',
        Headline_Signal: r.Headline_Signal || 'Untitled Insight',
        Core_Observation_Truth: r.Core_Observation_Truth || '',
        Actionable_Angle_HowToWin: r.Actionable_Angle_HowToWin || '',
        Confidence: r.Confidence || 'Medium (1 Source)',
        Shelf_Life: r.Shelf_Life || 'Evergreen',
        Date_Logged: today,
        Refresh_Due_Date: r.Refresh_Due_Date || refresh,
        Status: 'Active'
      }));
    };

    document.getElementById('btn-preview-batch')?.addEventListener('click', () => {
      const box = document.getElementById('batch-preview-box');
      if (!box) return;
      try {
        const recs = parseRecords();
        box.classList.remove('hidden');
        box.innerHTML = `<div class="font-semibold text-emerald-700 mb-1">Valid JSON: ${recs.length} insight(s) ready to import</div>` +
          recs.slice(0, 4).map(r => `<div class="truncate">• [${esc(r.Framework_Module)}] ${esc(r.Headline_Signal)}</div>`).join('');
      } catch (err) {
        box.classList.remove('hidden');
        box.innerHTML = `<div class="font-semibold text-rose-600">Parse error: ${esc(err.message)}</div>`;
      }
    });

    document.getElementById('btn-submit-batch')?.addEventListener('click', async () => {
      try {
        const records = parseRecords();
        await apiPost('batchImportInsights', { rows: records });
        toast(`Imported ${records.length} insight(s)`, 'success');
        closeModal();
      } catch (err) {
        toast('Invalid JSON: ' + err.message, 'error');
      }
    });
  }

  // ---------------------------------------------------------------------------
  // HELPER: Pillar Create / Edit Modal
  // ---------------------------------------------------------------------------
  function openPillarModal(existing = null) {
    const clientId = state.prefs.selectedClientId;
    const campaigns = getCampaignsForClient(clientId);
    const campId = (state.prefs.selectedCampaignId && state.prefs.selectedCampaignId !== 'ALL')
      ? state.prefs.selectedCampaignId
      : (campaigns[0]?.Campaign_ID || '');
    const allClientPillars = (state.data.config.pillars || []).filter(p => p.Client_ID === clientId);
    const defaultPillarId = existing?.Pillar_ID || `PIL-${clientId.replace('CLI-', '')}-${String(allClientPillars.length + 1).padStart(2, '0')}`;
    const bets = state.data.insights.filter(i =>
      i.Client_ID === clientId &&
      (i.Insight_Tier === 'Strategy_To_Win_Bet' || i.Framework_Module === 'Strategy_To_Win_Bet') &&
      i.Status !== 'Archived'
    );
    const isEdit = !!existing;
    const roles = ['Reach (TOFU)', 'Engagement (MOFU)', 'Conversion (BOFU)'];
    const defaultMixPct = Math.round(Number(existing?.['Target_Mix_%'] ?? 0.35) * 100);

    const bodyHtml = `
      <form id="pillar-form" class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Pillar_ID *</label>
            <input type="text" name="Pillar_ID" value="${esc(defaultPillarId)}" ${isEdit ? 'readonly class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-100 font-mono font-bold"' : 'required class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg font-mono"'}>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Campaign *</label>
            <select name="Campaign_ID" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${campaigns.map(c => `<option value="${esc(c.Campaign_ID)}" ${(existing?.Campaign_ID || campId) === c.Campaign_ID ? 'selected' : ''}>${esc(c.Campaign_ID)} — ${esc(c.Campaign_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Funnel Role</label>
            <select name="Funnel_Role" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${roles.map(r => `<option value="${esc(r)}" ${(existing?.Funnel_Role || 'Reach (TOFU)') === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Pillar Name *</label>
          <input type="text" name="Pillar_Name" required value="${esc(existing?.Pillar_Name || '')}" placeholder="e.g. Ingredient Myth-Busting" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg">
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Target Mix (%)</label>
            <input type="number" name="Target_Mix_%" min="0" max="100" value="${defaultMixPct}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg">
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Backed By Strategy Bet</label>
            <select name="Backed_By_Bet_ID" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              <option value="">— Optional —</option>
              ${bets.map(b => `<option value="${esc(b.Insight_ID)}" ${existing?.Backed_By_Bet_ID === b.Insight_ID ? 'selected' : ''}>${esc(b.Insight_ID)} — ${esc(b.Headline_Signal)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Status</label>
            <select name="Pillar_Status" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${['Active', 'Paused', 'Archived'].map(s => `<option value="${esc(s)}" ${(existing?.Pillar_Status || 'Active') === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
          <button type="button" id="pillar-cancel-btn" class="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg">Cancel</button>
          <button type="submit" class="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">${isEdit ? 'Save Pillar' : 'Create Pillar'}</button>
        </div>
      </form>
    `;

    openModal(isEdit ? `Edit Pillar ${existing.Pillar_ID}` : 'Add Content Pillar', bodyHtml);
    document.getElementById('pillar-cancel-btn')?.addEventListener('click', closeModal);
    document.getElementById('pillar-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const pillarId = String(fd.get('Pillar_ID') || defaultPillarId).trim();
      const fields = {
        Client_ID: clientId,
        Campaign_ID: fd.get('Campaign_ID') || '',
        Pillar_Name: fd.get('Pillar_Name'),
        Funnel_Role: fd.get('Funnel_Role'),
        'Target_Mix_%': (Number(fd.get('Target_Mix_%')) || 0) / 100,
        Backed_By_Bet_ID: fd.get('Backed_By_Bet_ID') || '',
        Pillar_Status: fd.get('Pillar_Status') || 'Active'
      };
      await apiPost('updateCampaignPillar', {
        entityType: 'pillar',
        id: pillarId,
        fields
      });
      toast(`${isEdit ? 'Updated' : 'Created'} pillar ${pillarId}`, 'success');
      closeModal();
    });
  }

  // ---------------------------------------------------------------------------
  // RENDER INSIGHT CARD
  // ---------------------------------------------------------------------------
  function renderInsightCard(ins) {
    const isApproved = ins.Status === 'Go_Approved';
    const isStale = !!ins['Stale_Alert?'] || ins.Status === 'Expired';
    const statusBadge = isApproved
      ? '<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-700">Go_Approved</span>'
      : ins.Status === 'Parked'
        ? '<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 text-amber-700">Parked</span>'
        : '<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 text-slate-600">' + esc(ins.Status || 'Active') + '</span>';

    return `
      <div class="bg-white border ${isStale ? 'border-amber-300' : 'border-slate-200'} rounded-xl p-4 shadow-sm hover:shadow transition flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2 flex-wrap">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-mono text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">${esc(ins.Insight_ID)}</span>
              ${ins.Framework_Module ? `<span class="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">${esc(ins.Framework_Module)}</span>` : ''}
              ${ins.Used_For ? `<span class="text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">${esc(ins.Used_For)}</span>` : ''}
            </div>
            <div class="flex items-center gap-1.5">
              ${isStale ? '<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-300">STALE</span>' : ''}
              ${statusBadge}
            </div>
          </div>
          <h4 class="text-sm font-bold text-slate-900 mb-1">${esc(ins.Headline_Signal)}</h4>
          ${ins.Core_Observation_Truth ? `<p class="text-xs text-slate-600 leading-relaxed mb-2">${esc(ins.Core_Observation_Truth)}</p>` : ''}
          ${ins.Actionable_Angle_HowToWin ? `
            <div class="p-2.5 bg-indigo-50/60 border border-indigo-100 rounded-lg text-xs text-indigo-950">
              <span class="font-semibold text-indigo-700">Angle / Bet:</span> ${esc(ins.Actionable_Angle_HowToWin)}
            </div>
          ` : ''}
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
          <span class="text-slate-400">Conf: <strong class="text-slate-700">${esc(ins.Confidence || '-')}</strong> · Used: <strong>${esc(ins.Times_Used || 0)}</strong></span>
          <div class="flex items-center gap-1.5">
            <button data-edit-insight="${esc(ins.Insight_ID)}" class="px-2 py-1 font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded">Edit</button>
            ${!isApproved ? `<button data-approve-insight="${esc(ins.Insight_ID)}" class="px-2 py-1 font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded">Approve</button>` : ''}
            <button data-archive-insight="${esc(ins.Insight_ID)}" class="px-2 py-1 font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded">Archive</button>
          </div>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // TAB 2: STRATEGY & RESEARCH (strategy)
  // ---------------------------------------------------------------------------
  function renderStrategy(root) {
    const client = getClientById(state.prefs.selectedClientId);
    if (!client) {
      root.innerHTML = `<div class="p-8 text-center text-slate-500">Select or create a client in <strong>0. Start Here &amp; Setup</strong> first.</div>`;
      return;
    }

    const campaigns = getCampaignsForClient(client.Client_ID);
    const pillars = state.data.config.pillars.filter(p => p.Client_ID === client.Client_ID && p.Pillar_Status !== 'Archived');
    const campId = state.prefs.selectedCampaignId;
    const insights = state.data.insights.filter(i =>
      i.Client_ID === client.Client_ID &&
      i.Status !== 'Archived' &&
      (!campId || campId === 'ALL' || !i.Campaign_ID || i.Campaign_ID === campId)
    );

    const isColdStart = campaigns.length === 0 || insights.length <= 1 || pillars.length === 0;
    const betsCount = insights.filter(i => i.Insight_Tier === 'Strategy_To_Win_Bet' || i.Framework_Module === 'Strategy_To_Win_Bet').length;
    const approvedCount = insights.filter(i => i.Status === 'Go_Approved').length;
    const staleCount = insights.filter(i => i['Stale_Alert?'] || i.Status === 'Expired').length;

    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 class="text-xl font-bold text-slate-900">2. Strategy &amp; Research Lab</h2>
            <p class="text-xs text-slate-500">4-Quadrant Intelligence, 6 Customer Lenses, 6-Stage Trend Funnel &amp; Strategy-to-Win Bets for <strong>${esc(client.Client_Name)}</strong>.</p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button id="btn-edit-client-brief" class="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50">Edit Client Brief</button>
            <button id="btn-open-ai-batch" class="px-3 py-2 text-xs font-semibold bg-amber-50 border border-amber-200 text-amber-800 rounded-lg hover:bg-amber-100">AI Batch Import</button>
            <button id="btn-new-insight" class="px-3 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">+ Add Insight / Bet</button>
          </div>
        </div>

        ${isColdStart ? `
          <div class="p-4 bg-gradient-to-r from-indigo-50 to-sky-50 border border-indigo-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider text-indigo-700">Cold-Start Onboarding</div>
              <div class="text-sm font-semibold text-slate-900 mt-0.5">${campaigns.length === 0 ? 'This client has no campaigns yet.' : 'This client needs initial strategy setup (pillars &amp; research insights).'}</div>
              <p class="text-xs text-slate-600">Create a campaign and log your Strategy-to-Win Bets or Market Insights to unlock the Brainstorm Studio.</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button id="btn-cold-start-campaign" class="px-3 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">+ Create First Campaign</button>
              <button id="btn-cold-start-insight" class="px-3 py-2 text-xs font-semibold bg-white border border-indigo-300 text-indigo-700 rounded-lg hover:bg-indigo-50">+ Add Insight</button>
            </div>
          </div>
        ` : ''}

        <!-- 8-Field Brief Banner -->
        <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Locked 8-Field Client Brief &amp; Guardrails</span>
            <div class="flex items-center gap-3 text-xs">
              <span>Insights: <strong>${insights.length}</strong></span>
              <span>Approved: <strong class="text-emerald-600">${approvedCount}</strong></span>
              <span>WIN Bets: <strong class="text-indigo-600">${betsCount}</strong></span>
              ${staleCount > 0 ? `<span class="text-amber-600 font-semibold">${staleCount} Stale</span>` : ''}
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div class="p-2.5 bg-slate-50 rounded-lg"><div class="text-[10px] font-bold text-slate-400 uppercase">Industry / Tone</div><div class="font-semibold text-slate-800 mt-0.5">${esc(client.Industry_Niche || '—')} · ${esc(client.Brand_Tone || '—')}</div></div>
            <div class="p-2.5 bg-slate-50 rounded-lg"><div class="text-[10px] font-bold text-slate-400 uppercase">Target Audience (ICP)</div><div class="text-slate-700 mt-0.5">${esc(client.Target_Audience_ICP || '—')}</div></div>
            <div class="p-2.5 bg-slate-50 rounded-lg"><div class="text-[10px] font-bold text-slate-400 uppercase">Core Offer / CTA</div><div class="font-semibold text-slate-800 mt-0.5">${esc(client.Core_Offer_CTA || '—')}</div></div>
            <div class="p-2.5 bg-rose-50 border border-rose-100 rounded-lg"><div class="text-[10px] font-bold text-rose-600 uppercase">Do-Not-Do Guardrails</div><div class="text-rose-900 mt-0.5 font-medium">${esc(client.Do_Not_Do_Rules || 'None specified')}</div></div>
          </div>
        </div>

        <!-- Sub-Tab Navigation -->
        <div class="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
          <button data-strat-tab="intel" class="px-3 py-1.5 text-xs font-semibold rounded-lg ${stratSubTab === 'intel' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}">A. Intelligence &amp; 6-Stage Trend Funnel</button>
          <button data-strat-tab="lenses" class="px-3 py-1.5 text-xs font-semibold rounded-lg ${stratSubTab === 'lenses' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}">B. Customer Lenses &amp; Synthesis</button>
          <button data-strat-tab="bets" class="px-3 py-1.5 text-xs font-semibold rounded-lg ${stratSubTab === 'bets' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}">C. STP &amp; Strategy-to-Win Bets</button>
        </div>

        <div id="strat-sub-body"></div>
      </div>
    `;

    document.getElementById('btn-edit-client-brief')?.addEventListener('click', () => window.App.openClientModal(client));
    document.getElementById('btn-open-ai-batch')?.addEventListener('click', openAiBatchModal);
    document.getElementById('btn-new-insight')?.addEventListener('click', () => openInsightModal(null));
    document.getElementById('btn-cold-start-campaign')?.addEventListener('click', () => window.App.openCampaignModal(null));
    document.getElementById('btn-cold-start-insight')?.addEventListener('click', () => openInsightModal(null));

    root.querySelectorAll('[data-strat-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        stratSubTab = btn.getAttribute('data-strat-tab');
        renderStrategy(root);
      });
    });

    const subBody = document.getElementById('strat-sub-body');
    if (subBody) {
      if (stratSubTab === 'intel') renderIntelAndTrends(subBody, insights);
      else if (stratSubTab === 'lenses') renderCustomerLenses(subBody, insights);
      else renderStrategyBets(subBody, insights);
    }

    bindInsightCardActions(root, insights);
  }

  function renderIntelAndTrends(container, insights) {
    const quadrants = [
      { mods: ['Mkt_Market'], label: '1. Market Intelligence' },
      { mods: ['Mkt_Competitive'], label: '2. Competitor Intelligence' },
      { mods: ['Mkt_Product'], label: '3. Product Truth' },
      { mods: ['Social_Listening', 'Viral_Video_Audit', 'Mkt_Customer'], label: '4. Social Listening & Viral Hooks' }
    ];

    const trendStages = [
      { stage: '1. Trend Identity', key: 'Trend_1_Identity', desc: 'Named cultural or platform shift' },
      { stage: '2. Trend Drivers', key: 'Trend_2_Drivers', desc: 'Why it is happening now' },
      { stage: '3. Trend Audience', key: 'Trend_3_Audience', desc: 'Who adopts it first' },
      { stage: '4. Trend Behavior', key: 'Trend_4_Behavior', desc: 'Visible consumer/creator habits' },
      { stage: '5. Trend Impact', key: 'Trend_5_Impact', desc: 'Category & brand implications' },
      { stage: '6. Trend Opportunities', key: 'Trend_6_Opportunities', desc: 'Actionable video formats & hooks' }
    ];

    const trendItems = insights.filter(i => i.Framework_Module === 'Trend_Funnel' || (i.Framework_Module || '').startsWith('Trend_'));

    container.innerHTML = `
      <div class="space-y-6">
        <div>
          <h3 class="text-sm font-bold text-slate-800 mb-3">4-Quadrant Marketing Intelligence</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${quadrants.map(q => {
              const items = insights.filter(i => q.mods.includes(i.Framework_Module));
              return `
                <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <div class="flex items-center justify-between">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700">${esc(q.label)} (${items.length})</h4>
                    <button data-add-mod="${esc(q.mods[0])}" class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">+ Add</button>
                  </div>
                  ${items.length ? items.map(renderInsightCard).join('') : `<div class="text-xs text-slate-400 italic py-4 text-center">No entries yet</div>`}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div class="flex items-center justify-between mb-3">
            <div>
              <h3 class="text-sm font-bold text-slate-800">6-Stage Trend Funnel</h3>
              <p class="text-xs text-slate-500">Progress cultural signals from raw identity to concrete content opportunities.</p>
            </div>
            <button data-add-mod="Trend_Funnel" class="px-3 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100">+ Add Trend Signal</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${trendStages.map((ts, idx) => {
              const matched = trendItems.filter(i =>
                i.Framework_Module === ts.key ||
                (i.Headline_Signal || '').includes(ts.stage) ||
                (idx === 0 && i.Framework_Module === 'Trend_Funnel' && !(i.Headline_Signal || '').match(/^[2-6]\.\s/))
              );
              return `
                <div data-trend-stage="${esc(ts.key)}" class="border border-slate-200 rounded-xl p-3 bg-slate-50/70 space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-indigo-800">${esc(ts.stage)}</span>
                    <button data-add-mod="Trend_Funnel" class="text-[11px] font-semibold text-indigo-600 hover:underline">+ Add</button>
                  </div>
                  <div class="text-[11px] text-slate-500">${esc(ts.desc)}</div>
                  <div class="space-y-2 pt-1">
                    ${matched.length ? matched.map(renderInsightCard).join('') : `<div class="text-[11px] text-slate-400 italic">No ${esc(ts.key)} cards</div>`}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderCustomerLenses(container, insights) {
    const lenses = insights.filter(i => (i.Framework_Module || '').startsWith('Cust_'));
    const synth = insights.filter(i => ['Framework_Empathy_Map', 'Framework_VPC', 'Framework_JTBD', 'Framework_TTM'].includes(i.Framework_Module));
    const raw = insights.filter(i => i.Insight_Tier === 'Raw_Capture' || i.Framework_Module === 'Raw_Capture');

    container.innerHTML = `
      <div class="space-y-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-slate-800">6 Customer Lenses (${lenses.length})</h3>
              <button data-add-mod="Cust_Psychographic" class="text-xs font-semibold text-indigo-600 hover:underline">+ Add Lens</button>
            </div>
            ${lenses.length ? lenses.map(renderInsightCard).join('') : `<div class="text-xs text-slate-400 italic py-4 text-center">No Customer Lens insights yet.</div>`}
          </div>
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-slate-800">4 Synthesis Frameworks (Empathy / VPC / JTBD / TTM) (${synth.length})</h3>
              <button data-add-mod="Framework_TTM" class="text-xs font-semibold text-indigo-600 hover:underline">+ Add Synthesis</button>
            </div>
            ${synth.length ? synth.map(renderInsightCard).join('') : `<div class="text-xs text-slate-400 italic py-4 text-center">No Synthesis cards yet.</div>`}
          </div>
        </div>

        ${raw.length ? `
          <div class="bg-amber-50/50 border border-amber-200 rounded-xl p-4 space-y-3">
            <h3 class="text-sm font-bold text-amber-900">Raw Captures from Brainstorm Studio (${raw.length})</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${raw.map(renderInsightCard).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderStrategyBets(container, insights) {
    const stp = insights.filter(i => i.Framework_Module === 'STP_Where_To_Play');
    const bets = insights.filter(i => i.Insight_Tier === 'Strategy_To_Win_Bet' || i.Framework_Module === 'Strategy_To_Win_Bet');

    container.innerHTML = `
      <div class="space-y-6">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-slate-800">STP &amp; Where-to-Play Positioning (${stp.length})</h3>
            <button data-add-mod="STP_Where_To_Play" class="text-xs font-semibold text-indigo-600 hover:underline">+ Add STP</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${stp.length ? stp.map(renderInsightCard).join('') : `<div class="text-xs text-slate-400 italic py-4">No STP positioning cards yet.</div>`}
          </div>
        </div>

        <div class="bg-indigo-50/40 border border-indigo-200 rounded-xl p-4 space-y-3">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-sm font-bold text-indigo-950">Strategy-to-Win Bets (${bets.length})</h3>
              <p class="text-xs text-indigo-700">Approved bets appear directly in the Brainstorm Studio Left Rail and back Content Pillars.</p>
            </div>
            <button data-add-mod="Strategy_To_Win_Bet" data-add-tier="Strategy_To_Win_Bet" class="px-3 py-1.5 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">+ Add WIN Bet</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${bets.length ? bets.map(renderInsightCard).join('') : `<div class="text-xs text-slate-400 italic py-4">No Strategy-to-Win Bets yet.</div>`}
          </div>
        </div>
      </div>
    `;
  }

  function bindInsightCardActions(root, insights) {
    root.querySelectorAll('[data-add-mod]').forEach(btn => {
      btn.addEventListener('click', () => {
        openInsightModal(null, btn.getAttribute('data-add-mod'), btn.getAttribute('data-add-tier') || 'Validated_Finding');
      });
    });

    root.querySelectorAll('[data-edit-insight]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-insight');
        const ins = insights.find(i => i.Insight_ID === id);
        if (ins) openInsightModal(ins);
      });
    });

    root.querySelectorAll('[data-approve-insight]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-approve-insight');
        await apiPost('updateInsight', { insightId: id, fields: { Status: 'Go_Approved' } });
        toast(`Approved insight ${id}`, 'success');
      });
    });

    root.querySelectorAll('[data-archive-insight]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-archive-insight');
        if (!confirm(`Archive insight ${id}?`)) return;
        await apiPost('updateInsight', { insightId: id, fields: { Status: 'Archived' } });
        toast(`Archived insight ${id}`, 'info');
      });
    });
  }

  // ---------------------------------------------------------------------------
  // TAB 3: BRAINSTORM STUDIO (studio)
  // ---------------------------------------------------------------------------
  function renderStudio(root) {
    const client = getClientById(state.prefs.selectedClientId);
    if (!client) {
      root.innerHTML = `<div class="p-8 text-center text-slate-500">Select or create a client first.</div>`;
      return;
    }

    const campId = state.prefs.selectedCampaignId;
    const campaigns = getCampaignsForClient(client.Client_ID);
    const activeCamp = (campId && campId !== 'ALL') ? getCampaignById(campId) : campaigns[0];

    const pillars = state.data.config.pillars.filter(p =>
      p.Client_ID === client.Client_ID &&
      p.Pillar_Status !== 'Archived' &&
      (!campId || campId === 'ALL' || p.Campaign_ID === campId)
    );

    const insights = state.data.insights.filter(i =>
      i.Client_ID === client.Client_ID &&
      (i.Status === 'Go_Approved' || i.Status === 'Active') &&
      (!campId || campId === 'ALL' || !i.Campaign_ID || i.Campaign_ID === campId)
    );

    const railGroups = [
      { title: 'Strategy-to-Win Bets', items: insights.filter(i => i.Insight_Tier === 'Strategy_To_Win_Bet' || i.Framework_Module === 'Strategy_To_Win_Bet') },
      { title: 'Market & Trend Sparks', items: insights.filter(i => ['Mkt_Market', 'Trend_Funnel', 'Social_Listening', 'Viral_Video_Audit'].includes(i.Framework_Module)) },
      { title: 'Customer & TTM Insights', items: insights.filter(i => (i.Framework_Module || '').startsWith('Cust_') || (i.Framework_Module || '').startsWith('Framework_')) },
      { title: 'Product & Competitive Edge', items: insights.filter(i => ['Mkt_Product', 'Mkt_Competitive'].includes(i.Framework_Module)) },
      { title: 'Proven Winners (Feedback Loop)', items: insights.filter(i => i.Framework_Module === 'Post_Campaign_Learning') }
    ];

    const clientAssets = state.data.content.filter(a =>
      a.Client_ID === client.Client_ID &&
      a.Current_Stage !== '99_Killed' &&
      (!campId || campId === 'ALL' || a.Campaign_ID === campId)
    );

    const scriptAssets = clientAssets.filter(a =>
      a.Current_Stage !== '00_Spontaneous_Note' &&
      (studioPillarFilter === 'ALL' || a.Pillar_ID === studioPillarFilter)
    );
    const noteAssets = clientAssets.filter(a => a.Current_Stage === '00_Spontaneous_Note');

    if (!studioSelectedAssetId || !scriptAssets.some(a => a.Asset_ID === studioSelectedAssetId)) {
      studioSelectedAssetId = scriptAssets[0]?.Asset_ID || null;
    }
    const selectedAsset = scriptAssets.find(a => a.Asset_ID === studioSelectedAssetId) || null;

    root.innerHTML = `
      <div class="flex flex-col lg:flex-row gap-5 items-start">
        <!-- FROZEN LEFT RAIL: Live AI Quick Look & Strategy Triggers -->
        <aside class="w-full lg:w-[340px] shrink-0 lg:sticky lg:top-16 lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4">
          <div class="border-b border-slate-100 pb-3">
            <div class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Live Strategy Quick Look</div>
            <h3 class="text-sm font-bold text-slate-900 mt-0.5">${esc(client.Client_Name)}</h3>
            <p class="text-[11px] text-slate-500 mt-0.5">${activeCamp ? `${esc(activeCamp.Campaign_Name)} — ${esc(activeCamp.Campaign_Big_Idea || 'No Big Idea yet')}` : 'All Active Campaigns'}</p>
            <div class="mt-2 p-2 bg-rose-50 border border-rose-100 rounded text-[11px] text-rose-800">
              <strong>Guardrail:</strong> ${esc(client.Do_Not_Do_Rules || 'None')}
            </div>
          </div>

          ${railGroups.map(g => `
            <div class="space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${esc(g.title)} (${g.items.length})</div>
              ${g.items.length ? g.items.slice(0, 5).map(item => `
                <div class="p-2.5 bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 rounded-lg text-xs transition">
                  <div class="flex items-center justify-between gap-1 mb-0.5">
                    <span class="font-mono text-[10px] font-bold text-indigo-700">${esc(item.Insight_ID)}</span>
                    <span class="text-[10px] text-slate-400">${esc(item.Framework_Module)}</span>
                  </div>
                  <div class="font-semibold text-slate-800">${esc(item.Headline_Signal)}</div>
                  ${item.Actionable_Angle_HowToWin ? `<div class="text-[11px] text-indigo-700 mt-1">${esc(item.Actionable_Angle_HowToWin)}</div>` : ''}
                </div>
              `).join('') : `<div class="text-[11px] text-slate-400 italic">No approved items yet</div>`}
            </div>
          `).join('')}
        </aside>

        <!-- RIGHT WORKSPACE: Modules A, B, C -->
        <div class="flex-1 min-w-0 space-y-5 w-full">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 class="text-xl font-bold text-slate-900">3. Brainstorm &amp; Script Studio</h2>
              <p class="text-xs text-slate-500">Architect Content Pillars, draft 3-Second Hooks &amp; Scripts, and capture Spontaneous Notes.</p>
            </div>
            <div class="flex items-center gap-2">
              <button id="btn-add-pillar" class="px-3 py-2 text-xs font-semibold bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50">+ Add Pillar</button>
              <button id="btn-new-script" class="px-3 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">+ New Video Script</button>
            </div>
          </div>

          <!-- MODULE A: Content Pillars Architect -->
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-slate-800">Module A: Core Content Pillars Architect (70 / 20 / 10)</h3>
              <button data-filter-pillar="ALL" class="text-xs font-semibold ${studioPillarFilter === 'ALL' ? 'text-indigo-700 underline' : 'text-slate-500'}">Show All (${scriptAssets.length})</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              ${pillars.length ? pillars.map(p => {
                const isSelected = studioPillarFilter === p.Pillar_ID;
                const count = clientAssets.filter(a => a.Pillar_ID === p.Pillar_ID && a.Current_Stage !== '00_Spontaneous_Note').length;
                const mixPct = Math.round(Number(p['Target_Mix_%'] || 0) * 100);
                return `
                  <div class="p-3 rounded-xl border ${isSelected ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 bg-slate-50/60'} flex flex-col justify-between gap-2">
                    <div>
                      <div class="flex items-center justify-between gap-1">
                        <span class="font-mono text-[10px] font-bold text-indigo-700">${esc(p.Pillar_ID)}</span>
                        <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200">${esc(p.Funnel_Role || 'Reach (TOFU)')} · ${mixPct}%</span>
                      </div>
                      <div class="font-bold text-sm text-slate-900 mt-1">${esc(p.Pillar_Name)}</div>
                      ${p.Backed_By_Bet_ID ? `<div class="text-[10px] font-semibold text-indigo-700 mt-1">Bet: ${esc(p.Backed_By_Bet_ID)}</div>` : ''}
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-slate-200/70 text-[11px]">
                      <button data-filter-pillar="${esc(p.Pillar_ID)}" class="font-semibold text-indigo-600 hover:underline">Filter (${count} assets)</button>
                      <button data-edit-pillar="${esc(p.Pillar_ID)}" class="font-semibold text-slate-600 hover:text-slate-900">Edit</button>
                    </div>
                  </div>
                `;
              }).join('') : `<div class="col-span-3 text-xs text-slate-400 italic py-3">No pillars defined yet. Click "+ Add Pillar" above.</div>`}
            </div>
          </div>

          <!-- MODULE B: Video Script & Content Workbench -->
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-slate-800">Module B: Video Script &amp; Hook Workbench</h3>
              <div class="flex items-center gap-2">
                <select id="studio-asset-select" class="px-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-white max-w-xs">
                  ${scriptAssets.length ? scriptAssets.map(a => `<option value="${esc(a.Asset_ID)}" ${a.Asset_ID === studioSelectedAssetId ? 'selected' : ''}>${esc(a.Asset_ID)} — ${esc(a.Working_Title)}</option>`).join('') : '<option value="">No scripts in filter</option>'}
                </select>
                ${selectedAsset ? `<button id="btn-create-cutdown" class="px-2.5 py-1.5 text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200 rounded-lg hover:bg-sky-100">+ Create Cutdown</button>` : ''}
                ${selectedAsset ? `<button id="btn-open-studio-drawer" class="px-2.5 py-1.5 text-xs font-semibold bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200">Full Drawer</button>` : ''}
              </div>
            </div>

            ${selectedAsset ? `
              <form id="studio-script-form" class="space-y-3">
                <div class="flex items-center gap-2 flex-wrap text-xs">
                  <span class="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">${esc(selectedAsset.Asset_ID)}</span>
                  <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">${esc(selectedAsset.Current_Stage)}</span>
                  ${selectedAsset.Parent_Asset_ID ? `<span class="px-2 py-0.5 rounded bg-sky-50 text-sky-700 font-semibold">Cutdown of ${esc(selectedAsset.Parent_Asset_ID)}</span>` : ''}
                  <span class="text-slate-500">Format: <strong>${esc(selectedAsset.Channel || '—')} · ${esc(selectedAsset.Format || '—')}</strong></span>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">3-Second Hook (Hook_3Sec)</label>
                  <input type="text" name="Hook_3Sec" value="${esc(selectedAsset.Hook_3Sec || '')}" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-amber-50/40" placeholder="Opening 3-second visual + spoken hook...">
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Script Outline</label>
                    <textarea name="Script_Outline" rows="4" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg" placeholder="Beat-by-beat narrative...">${esc(selectedAsset.Script_Outline || '')}</textarea>
                  </div>
                  <div>
                    <label class="block text-xs font-semibold text-slate-600 mb-1">Shot List &amp; Visuals</label>
                    <textarea name="Shot_List_Visuals" rows="4" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg" placeholder="Camera angles, B-roll, text overlays...">${esc(selectedAsset.Shot_List_Visuals || '')}</textarea>
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-600 mb-1">Caption &amp; CTA Copy</label>
                  <textarea name="Caption_Copy" rows="2" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg" placeholder="Social caption, hashtags, CTA...">${esc(selectedAsset.Caption_Copy || '')}</textarea>
                </div>
                <div class="flex justify-end">
                  <button type="submit" class="px-4 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save Script Draft</button>
                </div>
              </form>
            ` : `<div class="text-xs text-slate-400 italic py-6 text-center">No scripts yet. Click "+ New Video Script" to start drafting.</div>`}
          </div>

          <!-- MODULE C: Spontaneous Notes Scratchpad -->
          <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3">
            <h3 class="text-sm font-bold text-slate-800">Module C: Spontaneous Notes Scratchpad (${noteAssets.length})</h3>
            <form id="spontaneous-note-form" class="flex flex-col sm:flex-row gap-2">
              <input type="text" name="Working_Title" required placeholder="Quick spark, hook idea, or observation..." class="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-lg">
              <button type="submit" class="px-4 py-2 text-xs font-semibold bg-slate-800 text-white rounded-lg hover:bg-slate-900 shrink-0">+ Save Note</button>
            </form>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${noteAssets.length ? noteAssets.map(n => `
                <div class="p-3 bg-amber-50/60 border border-amber-200 rounded-lg flex flex-col justify-between gap-2">
                  <div>
                    <div class="font-mono text-[10px] font-bold text-amber-800">${esc(n.Asset_ID)}</div>
                    <div class="text-xs font-semibold text-slate-900 mt-0.5">${esc(n.Working_Title)}</div>
                    ${n.Hook_3Sec ? `<div class="text-[11px] text-slate-600 mt-0.5">${esc(n.Hook_3Sec)}</div>` : ''}
                  </div>
                  <div class="flex items-center gap-2 pt-1.5 border-t border-amber-200/60 text-[11px]">
                    <button data-convert-note="${esc(n.Asset_ID)}" class="px-2 py-1 font-semibold bg-indigo-600 text-white rounded hover:bg-indigo-700">Convert → 02_Scripting</button>
                    <button data-send-to-insight="${esc(n.Asset_ID)}" class="px-2 py-1 font-semibold bg-white border border-amber-300 text-amber-900 rounded hover:bg-amber-100">Send → Raw Insight</button>
                  </div>
                </div>
              `).join('') : `<div class="text-xs text-slate-400 italic">No spontaneous notes yet.</div>`}
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind Studio events
    document.getElementById('btn-add-pillar')?.addEventListener('click', () => openPillarModal(null));
    document.getElementById('btn-new-script')?.addEventListener('click', () => openNewScriptModal(client.Client_ID, activeCamp?.Campaign_ID || '', pillars));

    root.querySelectorAll('[data-filter-pillar]').forEach(btn => {
      btn.addEventListener('click', () => {
        studioPillarFilter = btn.getAttribute('data-filter-pillar');
        renderStudio(root);
      });
    });

    root.querySelectorAll('[data-edit-pillar]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = pillars.find(x => x.Pillar_ID === btn.getAttribute('data-edit-pillar'));
        if (p) openPillarModal(p);
      });
    });

    document.getElementById('studio-asset-select')?.addEventListener('change', (e) => {
      studioSelectedAssetId = e.target.value;
      renderStudio(root);
    });

    document.getElementById('btn-open-studio-drawer')?.addEventListener('click', () => {
      if (selectedAsset) openAssetDrawer(selectedAsset.Asset_ID);
    });

    document.getElementById('btn-create-cutdown')?.addEventListener('click', async () => {
      if (!selectedAsset) return;
      await apiPost('createAsset', {
        fields: {
          Client_ID: selectedAsset.Client_ID,
          Campaign_ID: selectedAsset.Campaign_ID,
          Pillar_ID: selectedAsset.Pillar_ID,
          Parent_Asset_ID: selectedAsset.Asset_ID,
          Relation_Type: 'Platform Cutdown',
          Portfolio_Tier: selectedAsset.Portfolio_Tier || 'Proven (70%)',
          Primary_Funnel_Stage: selectedAsset.Primary_Funnel_Stage || '2. Engagement',
          Working_Title: `[Cutdown] ${selectedAsset.Working_Title}`,
          Channel: selectedAsset.Channel || 'TikTok',
          Format: selectedAsset.Format || 'Talking Head',
          Current_Stage: '02_Scripting',
          Hook_3Sec: selectedAsset.Hook_3Sec || '',
          Input_Dependency: 'Ready',
          Strategist_ID: state.prefs.selectedMemberId || selectedAsset.Strategist_ID || '',
          Revision_Count: 0,
          Internal_QA_Pass: false
        }
      });
      toast(`Created cutdown from ${selectedAsset.Asset_ID}`, 'success');
    });

    document.getElementById('studio-script-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!selectedAsset) return;
      const fd = new FormData(e.target);
      await apiPost('updateAsset', {
        assetId: selectedAsset.Asset_ID,
        fields: {
          Hook_3Sec: fd.get('Hook_3Sec') || '',
          Script_Outline: fd.get('Script_Outline') || '',
          Shot_List_Visuals: fd.get('Shot_List_Visuals') || '',
          Caption_Copy: fd.get('Caption_Copy') || ''
        }
      });
      toast(`Saved script draft for ${selectedAsset.Asset_ID}`, 'success');
    });

    document.getElementById('spontaneous-note-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await apiPost('createAsset', {
        fields: {
          Client_ID: client.Client_ID,
          Campaign_ID: activeCamp?.Campaign_ID || '',
          Working_Title: fd.get('Working_Title'),
          Current_Stage: '00_Spontaneous_Note',
          Relation_Type: 'Standalone (1:1)',
          Portfolio_Tier: 'Test (20%)',
          Primary_Funnel_Stage: '2. Engagement',
          Input_Dependency: 'Ready',
          Strategist_ID: state.prefs.selectedMemberId || '',
          Revision_Count: 0,
          Internal_QA_Pass: false
        }
      });
      toast('Saved spontaneous note', 'success');
    });

    root.querySelectorAll('[data-convert-note]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-convert-note');
        await apiPost('updateAsset', { assetId: id, fields: { Current_Stage: '02_Scripting' } });
        toast(`Converted ${id} → 02_Scripting`, 'success');
      });
    });

    root.querySelectorAll('[data-send-to-insight]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-send-to-insight');
        const note = noteAssets.find(n => n.Asset_ID === id);
        if (!note) return;
        await apiPost('createInsight', {
          fields: {
            Client_ID: note.Client_ID,
            Campaign_ID: note.Campaign_ID || '',
            Framework_Module: 'Raw_Capture',
            Insight_Tier: 'Raw_Capture',
            Used_For: 'Hook',
            Headline_Signal: note.Working_Title,
            Core_Observation_Truth: note.Hook_3Sec || note.Script_Outline || `Captured from Brainstorm Studio (${note.Asset_ID})`,
            Confidence: 'Medium (1 Source)',
            Shelf_Life: 'Evergreen',
            Date_Logged: new Date().toISOString().slice(0, 10),
            Refresh_Due_Date: computeRefreshDueDate('Evergreen'),
            Status: 'Active'
          }
        });
        toast(`Sent ${id} → Raw Insight in DB_INSIGHTS`, 'success');
      });
    });
  }

  function openNewScriptModal(clientId, defaultCampId, pillars) {
    const campaigns = getCampaignsForClient(clientId);
    const enums = state.data.config.enums || {};
    const channels = enums.Channels || ['TikTok', 'Instagram Reels', 'YouTube Shorts', 'YouTube Long'];
    const formats = enums.Content_Formats || ['Talking Head', 'B-Roll Voiceover', 'Skit / Story', 'Carousel', 'UGC / Testimonial'];
    const funnelStages = enums.Funnel_Stages_3x2 || ['1. Reach', '2. Engagement', '3. Conversion'];
    const tiers = enums.Portfolio_Tiers || ['Proven (70%)', 'Test (20%)', 'Trend (10%)'];

    const bodyHtml = `
      <form id="new-script-form" class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Video Title / Concept *</label>
          <input type="text" name="Working_Title" required class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg" placeholder="e.g. 3 Mistakes Ruining Your Barrier">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Campaign</label>
            <select name="Campaign_ID" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${campaigns.map(c => `<option value="${esc(c.Campaign_ID)}" ${c.Campaign_ID === defaultCampId ? 'selected' : ''}>${esc(c.Campaign_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Content Pillar</label>
            <select name="Pillar_ID" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              <option value="">— Optional —</option>
              ${pillars.map(p => `<option value="${esc(p.Pillar_ID)}">${esc(p.Pillar_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Channel</label>
            <select name="Channel" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${channels.map(ch => `<option value="${esc(ch)}">${esc(ch)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Format</label>
            <select name="Format" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${formats.map(f => `<option value="${esc(f)}">${esc(f)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Funnel Stage (3×2)</label>
            <select name="Primary_Funnel_Stage" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${funnelStages.map(st => `<option value="${esc(st)}">${esc(st)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Portfolio Tier</label>
            <select name="Portfolio_Tier" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white">
              ${tiers.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">3-Second Hook</label>
          <input type="text" name="Hook_3Sec" class="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg" placeholder="Opening hook...">
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-slate-200">
          <button type="button" id="ns-cancel" class="px-4 py-2 text-xs font-semibold bg-slate-100 text-slate-600 rounded-lg">Cancel</button>
          <button type="submit" class="px-4 py-2 text-xs font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Create Script</button>
        </div>
      </form>
    `;
    openModal('New Video Script', bodyHtml);
    document.getElementById('ns-cancel')?.addEventListener('click', closeModal);
    document.getElementById('new-script-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await apiPost('createAsset', {
        fields: {
          Client_ID: clientId,
          Campaign_ID: fd.get('Campaign_ID') || '',
          Pillar_ID: fd.get('Pillar_ID') || '',
          Relation_Type: 'Standalone (1:1)',
          Portfolio_Tier: fd.get('Portfolio_Tier') || 'Proven (70%)',
          Primary_Funnel_Stage: fd.get('Primary_Funnel_Stage') || '1. Reach',
          Channel: fd.get('Channel') || 'TikTok',
          Format: fd.get('Format') || 'Talking Head',
          Working_Title: fd.get('Working_Title'),
          Hook_3Sec: fd.get('Hook_3Sec') || '',
          Input_Dependency: 'Ready',
          Strategist_ID: state.prefs.selectedMemberId || '',
          Current_Stage: '02_Scripting',
          Revision_Count: 0,
          Internal_QA_Pass: false
        }
      });
      toast('Created new video script', 'success');
      closeModal();
    });
  }

  registerView('strategy', renderStrategy);
  registerView('studio', renderStudio);
})();
