/* ============================================================================
 * Agency Content & Video Production OS (v2.5) — Core Shell, State & API Client
 * Governance: CHARTER.md (Zero Hardcoded Entities, PK-Only Mutations)
 * ============================================================================ */

(function () {
  const STORAGE_KEY = 'agency_content_os_v25_state';

  const DEFAULT_PREFS = {
    apiUrl: '',
    apiSecret: 'CHANGE_ME_AGENCY_SECRET_2026',
    demoMode: true,
    selectedClientId: 'CLI-001',
    selectedCampaignId: 'CMP-001-01',
    selectedMemberId: 'USR-01',
    activeView: 'executive',
    setupSubTab: 'quickstart',
    hubMode: 'calendar',
    calendarMonth: '2026-12',
    calendarScope: 'single',
    hideEmptyKanbanCols: true,
    selectedShootBatchId: 'EVT-202612-01',
    execClientScope: 'Active',
    execTimeWindow: 'All Time',
    execGoals: [true, true, false, false, false]
  };

  function buildDemoData() {
    return {
      ok: true,
      serverTime: new Date().toISOString(),
      config: {
        clients: [
          {
            Client_ID: 'CLI-001',
            Client_Name: 'Lumiere Botanical Skincare',
            Client_Status: 'Active',
            Industry_Niche: 'Clean Clinical Skincare',
            Target_Audience_ICP: 'Women 25-40 dealing with sensitive barrier damage & ingredient fatigue',
            Core_Offer_CTA: '20% Off Barrier Repair Starter Kit (Code: BARRIER20)',
            Brand_Tone: 'Clinical, empathetic, myth-busting, zero fluff',
            Do_Not_Do_Rules: 'No medical cure claims; no before/after filters; never bash dermatologists',
            Drive_Root_URL: 'https://drive.google.com/drive/folders/sample-cli-001',
            Max_Revisions: 2,
            Review_SLA_Hours: 48,
            Timeout_Policy: 'Auto-Hold',
            Min_Scale_Views: 15000,
            Target_CPM: 45000,
            'Target_Hook_Rate_%': 0.35,
            'Target_CTR_%': 0.018,
            'Target_ER_%': 0.045,
            'Target_CVR_%': 0.03,
            Target_CPA: 180000,
            Target_ROAS: 2.8,
            'Brief_Complete?': true
          }
        ],
        campaigns: [
          {
            Campaign_ID: 'CMP-001-01',
            Client_ID: 'CLI-001',
            Campaign_Name: '2026-12 Winter Barrier Reset',
            Airing_Product_Offer: 'Ceramide Barrier Repair Serum + Mini Cleanser Bundle',
            Campaign_Big_Idea: 'Stop Stripping Your Skin: The 3-Ingredient Barrier Reset',
            Primary_Objective: '2. Engagement',
            Start_Date: '2026-11-15',
            End_Date: '2026-12-31',
            Target_Asset_Count: 20,
            Buffer_Slots_Reserved: 4,
            Campaign_Status: 'Active',
            'Is_Airing_Now?': true
          }
        ],
        pillars: [
          {
            Pillar_ID: 'PIL-001-01',
            Client_ID: 'CLI-001',
            Campaign_ID: 'CMP-001-01',
            Pillar_Name: 'Ingredient Myth-Busting',
            Funnel_Role: 'Reach (TOFU)',
            'Target_Mix_%': 0.45,
            Backed_By_Bet_ID: 'WIN-0004',
            Pillar_Status: 'Active'
          },
          {
            Pillar_ID: 'PIL-001-02',
            Client_ID: 'CLI-001',
            Campaign_ID: 'CMP-001-01',
            Pillar_Name: '3-Step Routine & Proof',
            Funnel_Role: 'Engagement (MOFU)',
            'Target_Mix_%': 0.35,
            Backed_By_Bet_ID: 'WIN-0004',
            Pillar_Status: 'Active'
          },
          {
            Pillar_ID: 'PIL-001-03',
            Client_ID: 'CLI-001',
            Campaign_ID: 'CMP-001-01',
            Pillar_Name: 'Starter Kit Offer & UGC',
            Funnel_Role: 'Conversion (BOFU)',
            'Target_Mix_%': 0.20,
            Backed_By_Bet_ID: 'WIN-0004',
            Pillar_Status: 'Active'
          }
        ],
        team: [
          { Member_ID: 'USR-01', Member_Name: 'Mai Vu', Primary_Role: 'PM', Weekly_Capacity: 12, Email: 'mai@agency.com', Member_Status: 'Active' },
          { Member_ID: 'USR-02', Member_Name: 'Linh Tran', Primary_Role: 'Strategist', Weekly_Capacity: 10, Email: 'linh@agency.com', Member_Status: 'Active' },
          { Member_ID: 'USR-03', Member_Name: 'Minh Pham', Primary_Role: 'Video Editor', Weekly_Capacity: 8, Email: 'minh@agency.com', Member_Status: 'Active' },
          { Member_ID: 'USR-04', Member_Name: 'An Nguyen', Primary_Role: 'Creator/Talent', Weekly_Capacity: 10, Email: 'an@agency.com', Member_Status: 'Active' }
        ],
        enums: {
          Channels: ['TikTok', 'Instagram Reels', 'Instagram Feed', 'YouTube Shorts', 'YouTube Long', 'LinkedIn', 'Facebook', 'Threads'],
          Content_Formats: ['Talking Head', 'B-Roll Voiceover', 'Skit / Story', 'Carousel', 'Static Graphic', 'Podcast Clip', 'UGC / Testimonial'],
          Asset_Relation_Types: ['Standalone (1:1)', 'Hero Master (1:Many)', 'Platform Cutdown', 'Paid Ad Variant'],
          Portfolio_Tiers: ['Proven (70%)', 'Test (20%)', 'Trend (10%)'],
          Production_Stages: [
            '00_Spontaneous_Note', '01_Idea_Drafting', '02_Scripting', '03_PreProd_Ready',
            '04_Filming', '05_Editing', '06_Internal_QA', '07_Client_Review',
            '08_Revisions', '09_Approved', '10_Scheduled', '11_Published', '99_Killed'
          ],
          Funnel_Stages_3x2: ['1. Reach', '2. Engagement', '3. Conversion'],
          Framework_Modules: [
            'Mkt_Product', 'Mkt_Customer', 'Mkt_Competitive', 'Mkt_Market',
            'Viral_Video_Audit', 'Social_Listening',
            'Cust_Demographic', 'Cust_Psychographic', 'Cust_Behavioral', 'Cust_Feedback', 'Cust_Journey', 'Cust_Purchase',
            'Framework_Empathy_Map', 'Framework_VPC', 'Framework_JTBD', 'Framework_TTM',
            'Trend_Funnel', 'STP_Where_To_Play', 'Strategy_To_Win_Bet', 'Post_Campaign_Learning'
          ],
          Insight_Tiers: ['Raw_Capture', 'Validated_Finding', 'Strategy_To_Win_Bet'],
          Confidence_Levels: ['High (2+ Sources)', 'Medium (1 Source)', 'Low / Hypothesis'],
          Used_For_Tags: ['Hook', 'Angle', 'Format', 'CTA', 'Objection Handling', 'Positioning'],
          Decision_Tags: ['Scale (Replicate)', 'Expand / Boost', 'Iterate (Hook/Edit)', 'Hold (Monitor)', 'Kill (Stop)'],
          Event_Types: ['Batch Shoot Day', 'Campaign Launch', 'Client Review Sync', 'Key Holiday / Promo']
        },
        events: [
          {
            Event_ID: 'EVT-202612-01',
            Client_ID: 'CLI-001',
            Campaign_ID: 'CMP-001-01',
            Event_Date: '2026-12-03',
            Event_Type: 'Batch Shoot Day',
            Event_Title: 'Dec Batch Shoot (12 Short Videos)',
            Location_Notes: 'Studio Room B - Daylight Setup'
          },
          {
            Event_ID: 'EVT-202612-02',
            Client_ID: 'CLI-001',
            Campaign_ID: 'CMP-001-01',
            Event_Date: '2026-12-12',
            Event_Type: 'Key Holiday / Promo',
            Event_Title: '12.12 Double-Day Bundle Push',
            Location_Notes: 'All Channels Live'
          }
        ]
      },
      insights: [
        {
          Insight_ID: 'INS-0001',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-01',
          Framework_Module: 'Social_Listening',
          Insight_Tier: 'Validated_Finding',
          Used_For: 'Hook',
          Headline_Signal: 'Over-exfoliation sting is the #1 comment complaint',
          Core_Observation_Truth: 'Customers layer 3+ acids after TikTok advice and wonder why moisturizer burns.',
          Actionable_Angle_HowToWin: 'Open with tactile burn/sting moment and show how cutting down to 3 ingredients calms skin in 72h.',
          Evidence_Refs: 'Reddit r/SkincareAddiction + 42 TikTok comments',
          Confidence: 'High (2+ Sources)',
          Shelf_Life: 'Evergreen',
          Date_Logged: '2026-11-20',
          Refresh_Due_Date: '2027-02-20',
          Status: 'Go_Approved',
          'Stale_Alert?': false,
          Times_Used: 1
        },
        {
          Insight_ID: 'INS-0002',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-01',
          Framework_Module: 'Viral_Video_Audit',
          Insight_Tier: 'Validated_Finding',
          Used_For: 'Format',
          Headline_Signal: 'Ingredient label zoom-in + 3-second verdict outperforms talking head',
          Core_Observation_Truth: 'Top 6 viral skincare clips hold 44% at 3s by pointing directly at back-of-bottle INCI lists.',
          Actionable_Angle_HowToWin: 'Start frame on macro texture/label shot before cutting to creator face at second 3.',
          Evidence_Refs: 'Viral Audit V01, V04, V09',
          Confidence: 'High (2+ Sources)',
          Shelf_Life: 'Time-Sensitive',
          Date_Logged: '2026-11-22',
          Refresh_Due_Date: '2027-01-15',
          Status: 'Go_Approved',
          'Stale_Alert?': false,
          Times_Used: 1
        },
        {
          Insight_ID: 'INS-0003',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-02',
          Framework_Module: 'Framework_TTM',
          Insight_Tier: 'Validated_Finding',
          Used_For: 'Angle',
          Headline_Signal: 'Truth-Tension-Motivation: Routine minimalist rebellion',
          Core_Observation_Truth: 'Truth: 10-step routines feel productive. Tension: Skin barrier is wrecked and wallet is drained. Motivation: Permission to throw away half your shelf.',
          Actionable_Angle_HowToWin: 'Film "Things I stopped buying as a skincare formulator" anti-haul series.',
          Evidence_Refs: 'INS-0001, INS-0002',
          Confidence: 'High (2+ Sources)',
          Shelf_Life: 'Evergreen',
          Date_Logged: '2026-11-24',
          Refresh_Due_Date: '2027-03-01',
          Status: 'Go_Approved',
          'Stale_Alert?': false,
          Times_Used: 1
        },
        {
          Insight_ID: 'WIN-0004',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-01',
          Framework_Module: 'Strategy_To_Win_Bet',
          Insight_Tier: 'Strategy_To_Win_Bet',
          Used_For: 'Positioning',
          Headline_Signal: 'WIN BET 01: Own "Anti-Overload Barrier Minimalism" on Short Video',
          Core_Observation_Truth: 'Competitors push aggressive active percentages; we win by owning safe, clinical barrier recovery.',
          Actionable_Angle_HowToWin: 'Anchor every video hook in subtraction (what to remove) before introducing the Starter Kit.',
          Evidence_Refs: 'INS-0001, INS-0002, INS-0003',
          Confidence: 'High (2+ Sources)',
          Shelf_Life: 'Evergreen',
          Date_Logged: '2026-11-25',
          Refresh_Due_Date: '2027-03-31',
          Status: 'Go_Approved',
          'Stale_Alert?': false,
          Times_Used: 1
        }
      ],
      content: [
        {
          Asset_ID: 'AST-0001',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-01',
          Relation_Type: 'Hero Master (1:Many)',
          Parent_Asset_ID: '',
          Portfolio_Tier: 'Proven (70%)',
          Source_Insight_ID: 'INS-0001',
          Primary_Funnel_Stage: '1. Reach',
          Channel: 'TikTok',
          Format: 'Talking Head',
          Working_Title: '3 Signs Your Skin Barrier Is Burned Out',
          Priority_Tier: 'Planned',
          Hook_3Sec: 'Macro dropper + "If your moisturizer stings right now, stop using these 2 acids tonight."',
          Script_Outline: 'Beat 1: Why stinging happens. Beat 2: The 3-ingredient reset. Beat 3: Save this checklist.',
          Shot_List_Visuals: '0-3s macro texture shot -> medium studio framing -> text overlay checklist',
          Caption_Copy: 'Save this before your next night routine #skinbarrier #minimalistskincare',
          UTM_Destination_URL: 'https://lumiere.example.com/starter?utm_source=tiktok&utm_campaign=cmp00101',
          Shoot_Batch_ID: 'EVT-202612-01',
          Location_Set_Tag: 'Bathroom Vanity Set',
          Input_Dependency: 'Ready',
          'Brief_Ready?': true,
          Strategist_ID: 'USR-02',
          Talent_ID: 'USR-04',
          Editor_ID: 'USR-03',
          Current_Stage: '11_Published',
          Standard_Filename: 'CLI-001_CMP-001-01_AST-0001_TikTok_v2',
          Raw_Footage_URL: 'https://drive.google.com/raw1',
          Review_Draft_URL: 'https://drive.google.com/draft1',
          Final_Asset_URL: 'https://drive.google.com/final1',
          Internal_QA_Pass: true,
          Revision_Count: 1,
          Scope_Alert: 'Within Cap',
          Review_Submitted_At: '2026-11-18T10:00:00+07:00',
          SLA_Deadline: '2026-11-20T10:00:00+07:00',
          SLA_Status: '',
          Scheduled_Date: '2026-11-20',
          Live_Post_URL: 'https://tiktok.com/@lumiere/video/101',
          'Analytics_Logged?': true,
          Gap_Audit_Flag: ''
        },
        {
          Asset_ID: 'AST-0002',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-01',
          Relation_Type: 'Platform Cutdown',
          Parent_Asset_ID: 'AST-0001',
          Portfolio_Tier: 'Proven (70%)',
          Source_Insight_ID: 'INS-0002',
          Primary_Funnel_Stage: '1. Reach',
          Channel: 'Instagram Reels',
          Format: 'B-Roll Voiceover',
          Working_Title: '15s Cutdown: Why Moisturizer Stings',
          Priority_Tier: 'Planned',
          Hook_3Sec: 'Close-up label scan + "3 seconds to check if your cleanser is wrecking your barrier."',
          Script_Outline: 'Fast 15s cutdown from AST-0001 B-roll with bold captions.',
          Shot_List_Visuals: 'Vertical 9:16 crop, high-contrast captions, pattern interrupt every 3s',
          Caption_Copy: 'Check your bathroom shelf tonight. Link in bio for the 3-step reset.',
          UTM_Destination_URL: 'https://lumiere.example.com/starter?utm_source=ig&utm_campaign=cmp00101',
          Shoot_Batch_ID: 'EVT-202612-01',
          Location_Set_Tag: 'Bathroom Vanity Set',
          Input_Dependency: 'Ready',
          'Brief_Ready?': true,
          Strategist_ID: 'USR-02',
          Talent_ID: 'USR-04',
          Editor_ID: 'USR-03',
          Current_Stage: '07_Client_Review',
          Standard_Filename: 'CLI-001_CMP-001-01_AST-0002_InstagramReels_v2',
          Raw_Footage_URL: 'https://drive.google.com/raw1',
          Review_Draft_URL: 'https://drive.google.com/draft2',
          Final_Asset_URL: '',
          Internal_QA_Pass: true,
          Revision_Count: 1,
          Scope_Alert: 'Within Cap',
          Review_Submitted_At: '2026-11-29T14:00:00+07:00',
          SLA_Deadline: '2026-12-01T14:00:00+07:00',
          SLA_Status: 'BREACHED: Auto-Hold',
          Scheduled_Date: '2026-12-02',
          Live_Post_URL: '',
          'Analytics_Logged?': false,
          Gap_Audit_Flag: 'Due <=48h Unapproved'
        },
        {
          Asset_ID: 'AST-0003',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-03',
          Relation_Type: 'Standalone (1:1)',
          Parent_Asset_ID: '',
          Portfolio_Tier: 'Test (20%)',
          Source_Insight_ID: 'INS-0003',
          Primary_Funnel_Stage: '3. Conversion',
          Channel: 'TikTok',
          Format: 'UGC / Testimonial',
          Working_Title: '72-Hour Barrier Reset Kit Unboxing',
          Priority_Tier: 'Planned',
          Hook_3Sec: 'POV unboxing + "I threw out 6 serums and used only this $38 kit for 3 days."',
          Script_Outline: 'Day 1 redness -> Day 2 texture calm -> Day 3 makeup glide + BARRIER20 code.',
          Shot_List_Visuals: 'Natural window light, handheld UGC feel, close-up texture swatch',
          Caption_Copy: 'Use code BARRIER20 for 20% off the Starter Kit before 12.12.',
          UTM_Destination_URL: 'https://lumiere.example.com/starter?utm_source=tiktok_ugc&utm_campaign=cmp00101',
          Shoot_Batch_ID: 'EVT-202612-01',
          Location_Set_Tag: 'Daylight Window Desk',
          Input_Dependency: 'Ready',
          'Brief_Ready?': true,
          Strategist_ID: 'USR-02',
          Talent_ID: 'USR-04',
          Editor_ID: 'USR-03',
          Current_Stage: '03_PreProd_Ready',
          Standard_Filename: 'CLI-001_CMP-001-01_AST-0003_TikTok_v1',
          Raw_Footage_URL: '',
          Review_Draft_URL: '',
          Final_Asset_URL: '',
          Internal_QA_Pass: false,
          Revision_Count: 0,
          Scope_Alert: 'Within Cap',
          Review_Submitted_At: '',
          SLA_Deadline: '',
          SLA_Status: '',
          Scheduled_Date: '2026-12-08',
          Live_Post_URL: '',
          'Analytics_Logged?': false,
          Gap_Audit_Flag: 'Due <=48h Unapproved'
        },
        {
          Asset_ID: 'AST-0004',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-02',
          Relation_Type: 'Standalone (1:1)',
          Parent_Asset_ID: '',
          Portfolio_Tier: 'Trend (10%)',
          Source_Insight_ID: 'WIN-0004',
          Primary_Funnel_Stage: '2. Engagement',
          Channel: 'Threads',
          Format: 'Carousel',
          Working_Title: 'Spontaneous Spark: Formulator Anti-Haul List',
          Priority_Tier: 'Evergreen Buffer',
          Hook_3Sec: '5 trending skincare steps I refuse to spend money on in 2027:',
          Script_Outline: 'Drafting bullet points from INS-0003 truth-tension-motivation.',
          Shot_List_Visuals: '',
          Caption_Copy: '',
          UTM_Destination_URL: '',
          Shoot_Batch_ID: '',
          Location_Set_Tag: '',
          Input_Dependency: 'Ready',
          'Brief_Ready?': true,
          Strategist_ID: 'USR-02',
          Talent_ID: '',
          Editor_ID: '',
          Current_Stage: '00_Spontaneous_Note',
          Standard_Filename: 'CLI-001_CMP-001-01_AST-0004_Threads_v1',
          Raw_Footage_URL: '',
          Review_Draft_URL: '',
          Final_Asset_URL: '',
          Internal_QA_Pass: false,
          Revision_Count: 0,
          Scope_Alert: 'Within Cap',
          Review_Submitted_At: '',
          SLA_Deadline: '',
          SLA_Status: '',
          Scheduled_Date: '',
          Live_Post_URL: '',
          'Analytics_Logged?': false,
          Gap_Audit_Flag: ''
        }
      ],
      analytics: [
        {
          Metric_ID: 'MET-0001',
          Asset_ID: 'AST-0001',
          Client_ID: 'CLI-001',
          Campaign_ID: 'CMP-001-01',
          Pillar_ID: 'PIL-001-01',
          Primary_Funnel_Stage: '1. Reach',
          Snapshot_Window: '7-Day',
          Capture_Date: '2026-11-27',
          Reach: 38200,
          Impressions_Views: 44500,
          ThreeSec_Views: 19135,
          Frequency: 1.16,
          'Target_Reach_Fit_%': 0.84,
          Avg_Watch_Sec: 14.2,
          Clicks_Traffic: 890,
          Likes_Comments: 2140,
          Shares_Saves: 1290,
          Leads_Generated: 64,
          Orders_NewUsers: 28,
          Revenue: 12600000,
          Paid_Boost_Spend: 0,
          CPM: 0,
          'Hook_Rate_%': 0.43,
          'CTR_%': 0.02,
          'ER_%': 0.07707865,
          'Save_Share_Rate_%': 0.02898876,
          CPC_CPL: 0,
          'CVR_%': 0.03146067,
          CPA_CAC: 0,
          ROAS: 0,
          Pair_Health_Status: 'Healthy Scale',
          Action_Decision: 'Scale (Replicate)',
          AI_Optimization_Note: '43% 3s hook rate driven by macro dropper + sting callout; replicate hook structure for PIL-001-02.',
          'Promoted_To_Insight?': false
        }
      ]
    };
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PREFS };
      return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
    } catch (_) {
      return { ...DEFAULT_PREFS };
    }
  }

  const state = {
    prefs: loadPrefs(),
    data: buildDemoData(),
    syncing: false,
    lastSyncError: null,
    activeDrawerAssetId: null,
    views: {},
    clientChangeHooks: []
  };

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.prefs));
    } catch (_) {}
  }

  // Recomputes all [AUTO] fields in memory (mirrors Sheet Row-1 ARRAYFORMULAs)
  function recomputeDerived() {
    const cfg = state.data.config;
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayMs = Date.parse(todayStr);

    const clientMap = {};
    cfg.clients.forEach(c => {
      c['Brief_Complete?'] = Boolean(c.Industry_Niche && c.Target_Audience_ICP && c.Core_Offer_CTA && c.Brand_Tone && c.Do_Not_Do_Rules);
      clientMap[c.Client_ID] = c;
    });

    cfg.campaigns.forEach(cmp => {
      const parentActive = clientMap[cmp.Client_ID] && clientMap[cmp.Client_ID].Client_Status === 'Active';
      const s = Date.parse(cmp.Start_Date);
      const e = Date.parse(cmp.End_Date);
      cmp['Is_Airing_Now?'] = Boolean(cmp.Campaign_Status === 'Active' && parentActive && !isNaN(s) && !isNaN(e) && s <= todayMs && e >= todayMs);
    });

    state.data.insights.forEach((ins, idx) => {
      if (!ins.Insight_ID) {
        const prefix = ins.Insight_Tier === 'Strategy_To_Win_Bet' ? 'WIN-' : 'INS-';
        ins.Insight_ID = prefix + String(idx + 1).padStart(4, '0');
      }
      const dueMs = Date.parse(ins.Refresh_Due_Date);
      ins['Stale_Alert?'] = Boolean(!isNaN(dueMs) && ins.Status === 'Active' && todayMs > dueMs);
      ins.Times_Used = state.data.content.filter(a => a.Source_Insight_ID === ins.Insight_ID).length;
    });

    const analyticsAssetSet = new Set(state.data.analytics.map(m => m.Asset_ID));

    state.data.content.forEach((a, idx) => {
      if (!a.Asset_ID) {
        a.Asset_ID = 'AST-' + String(idx + 1).padStart(4, '0');
      }
      const cl = clientMap[a.Client_ID];
      a['Brief_Ready?'] = Boolean(a.Campaign_ID && a.Pillar_ID && a.Primary_Funnel_Stage && a.Channel && a.Format && a.Hook_3Sec && a.Script_Outline && a.Input_Dependency === 'Ready');
      const rev = Number(a.Revision_Count || 0);
      a.Standard_Filename = `${a.Client_ID}_${a.Campaign_ID}_${a.Asset_ID}_${String(a.Channel || '').replace(/\s+/g, '')}_v${rev + 1}`;
      if (cl) {
        a.Scope_Alert = rev > Number(cl.Max_Revisions || 0) ? 'OUT OF SCOPE' : 'Within Cap';
        if (a.Review_Submitted_At) {
          const subMs = Date.parse(a.Review_Submitted_At);
          if (!isNaN(subMs)) {
            const deadMs = subMs + (Number(cl.Review_SLA_Hours || 48) * 3600000);
            a.SLA_Deadline = new Date(deadMs).toISOString();
            if (a.Current_Stage === '07_Client_Review') {
              a.SLA_Status = Date.now() > deadMs ? `BREACHED: ${cl.Timeout_Policy || 'Hold'}` : 'On Track';
            } else {
              a.SLA_Status = '';
            }
          }
        } else if (a.Current_Stage === '07_Client_Review') {
          a.SLA_Status = 'Missing Timestamp';
        } else {
          a.SLA_Status = '';
        }
      }
      a['Analytics_Logged?'] = analyticsAssetSet.has(a.Asset_ID);

      let flag = '';
      if (a.Current_Stage === '07_Client_Review' && !a.Internal_QA_Pass) {
        flag = 'Missing Internal QA';
      } else if (a.Scheduled_Date && /^0[0-8]_/.test(String(a.Current_Stage || ''))) {
        const diffDays = (Date.parse(a.Scheduled_Date) - todayMs) / 86400000;
        if (!isNaN(diffDays) && diffDays <= 2) flag = 'Due <=48h Unapproved';
      } else if (a.Current_Stage === '11_Published' && !a.Live_Post_URL) {
        flag = 'Missing Live URL';
      } else if (a.Current_Stage === '11_Published' && a.Scheduled_Date) {
        const ageDays = (todayMs - Date.parse(a.Scheduled_Date)) / 86400000;
        if (!isNaN(ageDays) && ageDays >= 7 && !a['Analytics_Logged?']) flag = 'Missing 7D Analytics';
      }
      a.Gap_Audit_Flag = flag;
    });

    const contentMap = {};
    state.data.content.forEach(a => { contentMap[a.Asset_ID] = a; });

    state.data.analytics.forEach((m, idx) => {
      if (!m.Metric_ID) m.Metric_ID = 'MET-' + String(idx + 1).padStart(4, '0');
      const asset = contentMap[m.Asset_ID];
      if (asset) {
        m.Client_ID = asset.Client_ID;
        m.Campaign_ID = asset.Campaign_ID;
        m.Pillar_ID = asset.Pillar_ID;
        m.Primary_Funnel_Stage = asset.Primary_Funnel_Stage;
      }
      const views = Number(m.Impressions_Views || 0);
      const spend = Number(m.Paid_Boost_Spend || 0);
      const clicks = Number(m.Clicks_Traffic || 0);
      const likes = Number(m.Likes_Comments || 0);
      const shares = Number(m.Shares_Saves || 0);
      const leads = Number(m.Leads_Generated || 0);
      const orders = Number(m.Orders_NewUsers || 0);
      const rev = Number(m.Revenue || 0);
      const threeSec = Number(m.ThreeSec_Views || 0);

      m.CPM = views > 0 ? (spend / views) * 1000 : 0;
      m['Hook_Rate_%'] = views > 0 ? threeSec / views : 0;
      m['CTR_%'] = views > 0 ? clicks / views : 0;
      m['ER_%'] = views > 0 ? (likes + shares) / views : 0;
      m['Save_Share_Rate_%'] = views > 0 ? shares / views : 0;
      const cpcDen = leads > 0 ? leads : clicks;
      m.CPC_CPL = cpcDen > 0 ? spend / cpcDen : 0;
      m['CVR_%'] = clicks > 0 ? orders / clicks : 0;
      m.CPA_CAC = orders > 0 ? spend / orders : 0;
      m.ROAS = spend > 0 ? rev / spend : 0;

      const cl = clientMap[m.Client_ID];
      if (cl) {
        let effOk = false;
        if (m.Primary_Funnel_Stage === '1. Reach') {
          effOk = m['Hook_Rate_%'] >= Number(cl['Target_Hook_Rate_%'] || 0);
        } else if (m.Primary_Funnel_Stage === '2. Engagement') {
          effOk = m['ER_%'] >= Number(cl['Target_ER_%'] || 0);
        } else {
          // Organic Conversion (Paid_Boost_Spend === 0) evaluates CVR_% >= Target_CVR_%; Paid evaluates ROAS >= Target_ROAS
          effOk = spend > 0
            ? m.ROAS >= Number(cl.Target_ROAS || 0)
            : m['CVR_%'] >= Number(cl['Target_CVR_%'] || 0);
        }
        const scaleOk = views >= Number(cl.Min_Scale_Views || 0);
        m.Pair_Health_Status = effOk && scaleOk
          ? 'Healthy Scale'
          : effOk ? 'Efficiency Winner / Low Scale'
          : scaleOk ? 'Vanity / Efficiency Leak'
          : 'Underperforming';
      }
    });
  }

  // ==========================================================================
  // API CLIENT (GET + CORS-Safe text/plain POST + Demo Mode Handler)
  // ==========================================================================
  async function syncFromServer() {
    if (state.prefs.demoMode || !state.prefs.apiUrl) {
      recomputeDerived();
      updateSyncBadge();
      populateTopSelectors();
      renderCurrentView();
      return;
    }
    state.syncing = true;
    state.lastSyncError = null;
    updateSyncBadge();
    try {
      const url = `${state.prefs.apiUrl}?token=${encodeURIComponent(state.prefs.apiSecret)}`;
      const res = await fetch(url, { method: 'GET' });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'GET failed');
      state.data = json;
      ensureValidSelectors();
      toast('Synced live data from Google Sheets', 'success');
    } catch (err) {
      state.lastSyncError = err.message;
      toast('Sync failed: ' + err.message, 'error');
    } finally {
      state.syncing = false;
      updateSyncBadge();
      populateTopSelectors();
      renderCurrentView();
    }
  }

  async function apiPost(action, payload) {
    if (state.prefs.demoMode || !state.prefs.apiUrl) {
      return handleDemoMutation(action, payload);
    }
    state.syncing = true;
    updateSyncBadge();
    try {
      const res = await fetch(state.prefs.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          token: state.prefs.apiSecret,
          action,
          payload,
          user: state.prefs.selectedMemberId || 'WebApp_User'
        })
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Mutation failed');
      await syncFromServer();
      return json.data;
    } catch (err) {
      toast('Save error: ' + err.message, 'error');
      throw err;
    } finally {
      state.syncing = false;
      updateSyncBadge();
    }
  }

  function handleDemoMutation(action, payload) {
    const cfg = state.data.config;
    const nowIso = new Date().toISOString();
    const user = state.prefs.selectedMemberId || 'Demo_User';

    if (action === 'createAsset') {
      const newRec = { ...(payload.fields || {}), Updated_At: nowIso, Updated_By: user };
      state.data.content.push(newRec);
      recomputeDerived();
      ensureValidSelectors();
      populateTopSelectors();
      renderCurrentView();
      return newRec;
    }
    if (action === 'updateAsset') {
      const rec = state.data.content.find(a => a.Asset_ID === payload.assetId);
      if (!rec) throw new Error('Asset not found: ' + payload.assetId);
      Object.assign(rec, payload.fields || {}, { Updated_At: nowIso, Updated_By: user });
      recomputeDerived();
      renderCurrentView();
      return rec;
    }
    if (action === 'createInsight') {
      const newIns = { ...(payload.fields || {}), Updated_At: nowIso, Updated_By: user };
      state.data.insights.push(newIns);
      recomputeDerived();
      renderCurrentView();
      return newIns;
    }
    if (action === 'updateInsight') {
      const ins = state.data.insights.find(i => i.Insight_ID === payload.insightId);
      if (!ins) throw new Error('Insight not found: ' + payload.insightId);
      Object.assign(ins, payload.fields || {}, { Updated_At: nowIso, Updated_By: user });
      recomputeDerived();
      renderCurrentView();
      return ins;
    }
    if (action === 'batchImportInsights') {
      const rows = payload.rows || payload.records || [];
      rows.forEach(r => state.data.insights.push({ ...r, Updated_At: nowIso, Updated_By: user }));
      recomputeDerived();
      renderCurrentView();
      return { insertedCount: rows.length };
    }
    if (action === 'updateCampaignPillar') {
      const map = {
        client: ['clients', 'Client_ID'],
        campaign: ['campaigns', 'Campaign_ID'],
        pillar: ['pillars', 'Pillar_ID'],
        member: ['team', 'Member_ID'],
        event: ['events', 'Event_ID']
      };
      const spec = map[payload.entityType];
      if (!spec) throw new Error('Unknown entityType: ' + payload.entityType);
      const [arrKey, pk] = spec;
      const arr = cfg[arrKey];
      let target = arr.find(x => x[pk] === payload.id);
      if (!target) {
        target = { [pk]: payload.id, ...(payload.fields || {}) };
        arr.push(target);
      } else {
        Object.assign(target, payload.fields || {});
      }
      recomputeDerived();
      ensureValidSelectors();
      populateTopSelectors();
      renderCurrentView();
      return target;
    }
    if (action === 'logAnalytics') {
      const newMet = { ...(payload.fields || {}), Updated_At: nowIso, Updated_By: user };
      state.data.analytics.push(newMet);
      recomputeDerived();
      renderCurrentView();
      return newMet;
    }
    if (action === 'updateAnalytics') {
      const met = state.data.analytics.find(m => m.Metric_ID === payload.metricId);
      if (!met) throw new Error('Metric not found: ' + payload.metricId);
      Object.assign(met, payload.fields || {}, { Updated_At: nowIso, Updated_By: user });
      recomputeDerived();
      renderCurrentView();
      return met;
    }
    if (action === 'promoteInsight') {
      const newIns = { ...(payload.insightFields || {}), Updated_At: nowIso, Updated_By: user };
      state.data.insights.push(newIns);
      const met = state.data.analytics.find(m => m.Metric_ID === payload.metricId);
      if (met) met['Promoted_To_Insight?'] = true;
      recomputeDerived();
      renderCurrentView();
      return { insight: newIns, metric: met };
    }
    throw new Error('Unsupported action: ' + action);
  }

  // ==========================================================================
  // SELECTORS, HELPERS & FORMATTING
  // ==========================================================================
  function getActiveClients() {
    return (state.data.config.clients || []).filter(c => c.Client_Status !== 'Archived');
  }

  function getClientById(id) {
    return (state.data.config.clients || []).find(c => c.Client_ID === id) || null;
  }

  function getCampaignsForClient(clientId) {
    return (state.data.config.campaigns || []).filter(c => c.Client_ID === clientId && c.Campaign_Status !== 'Archived');
  }

  function getCampaignById(id) {
    return (state.data.config.campaigns || []).find(c => c.Campaign_ID === id) || null;
  }

  function getActiveTeam() {
    return (state.data.config.team || []).filter(m => m.Member_Status !== 'Inactive');
  }

  function getMemberName(memberId) {
    if (!memberId) return 'Unassigned';
    const m = (state.data.config.team || []).find(t => t.Member_ID === memberId);
    return m ? m.Member_Name : memberId;
  }

  function ensureValidSelectors() {
    const activeClients = getActiveClients();
    if (!activeClients.some(c => c.Client_ID === state.prefs.selectedClientId)) {
      state.prefs.selectedClientId = activeClients[0] ? activeClients[0].Client_ID : '';
    }
    const cmps = getCampaignsForClient(state.prefs.selectedClientId);
    if (!cmps.some(c => c.Campaign_ID === state.prefs.selectedCampaignId)) {
      state.prefs.selectedCampaignId = cmps[0] ? cmps[0].Campaign_ID : '';
    }
    const team = getActiveTeam();
    if (!team.some(m => m.Member_ID === state.prefs.selectedMemberId)) {
      state.prefs.selectedMemberId = team[0] ? team[0].Member_ID : '';
    }
    if (activeClients.length === 0) {
      state.prefs.activeView = 'setup';
    }
    savePrefs();
  }

  function populateTopSelectors() {
    const clientSel = document.getElementById('global-client-select');
    const campSel = document.getElementById('global-campaign-select');
    const memSel = document.getElementById('global-member-select');
    if (!clientSel || !campSel || !memSel) return;

    const clients = getActiveClients();
    clientSel.innerHTML = clients.length
      ? clients.map(c => `<option value="${esc(c.Client_ID)}">${esc(c.Client_ID)} — ${esc(c.Client_Name)}</option>`).join('')
      : '<option value="">No active clients</option>';
    clientSel.value = state.prefs.selectedClientId;

    const cmps = getCampaignsForClient(state.prefs.selectedClientId);
    campSel.innerHTML = cmps.length
      ? cmps.map(c => `<option value="${esc(c.Campaign_ID)}">${esc(c.Campaign_ID)} — ${esc(c.Campaign_Name)}</option>`).join('')
      : '<option value="">No active campaigns</option>';
    campSel.value = state.prefs.selectedCampaignId;

    const team = getActiveTeam();
    memSel.innerHTML = team.length
      ? team.map(m => `<option value="${esc(m.Member_ID)}">${esc(m.Member_Name)} (${esc(m.Primary_Role)})</option>`).join('')
      : '<option value="">No active members</option>';
    memSel.value = state.prefs.selectedMemberId;
  }

  function updateSyncBadge() {
    const el = document.getElementById('sync-status-badge');
    if (!el) return;
    if (state.syncing) {
      el.className = 'glass-badge glass-badge-iris px-3 h-8 cursor-pointer';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span> Syncing...';
    } else if (state.prefs.demoMode || !state.prefs.apiUrl) {
      el.className = 'glass-badge glass-badge-warning px-3 h-8 cursor-pointer';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-warning-fg"></span> Demo Mode · Setup';
    } else if (state.lastSyncError) {
      el.className = 'glass-badge glass-badge-danger px-3 h-8 cursor-pointer';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-danger-fg"></span> Sync Error';
    } else {
      el.className = 'glass-badge glass-badge-success px-3 h-8 cursor-pointer';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-success-fg"></span> Live Connected';
    }
  }

  function esc(val) {
    return String(val === null || val === undefined ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtNum(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  function fmtPct(n, decimals = 1) {
    return (Number(n || 0) * 100).toFixed(decimals) + '%';
  }

  function toast(msg, type = 'info') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const colors = {
      success: 'glass-chrome border-success-fg/40 text-success-fg',
      error: 'glass-chrome border-danger-fg/40 text-danger-fg',
      info: 'glass-chrome border-primary/40 text-ink-primary'
    };
    const div = document.createElement('div');
    div.className = `${colors[type] || colors.info} px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-opacity`;
    div.textContent = msg;
    root.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      setTimeout(() => div.remove(), 300);
    }, 3200);
  }

  // ==========================================================================
  // UNIVERSAL 480px SLIDE-OVER ASSET INSPECTOR DRAWER
  // ==========================================================================
  function openAssetDrawer(assetId) {
    const asset = state.data.content.find(a => a.Asset_ID === assetId);
    if (!asset) {
      toast('Asset not found: ' + assetId, 'error');
      return;
    }
    state.activeDrawerAssetId = assetId;
    const client = getClientById(asset.Client_ID);
    const maxRev = client ? Number(client.Max_Revisions || 2) : 2;
    const enums = state.data.config.enums || {};
    const pillars = (state.data.config.pillars || []).filter(p => p.Client_ID === asset.Client_ID && p.Pillar_Status !== 'Archived');
    const team = getActiveTeam();
    const events = (state.data.config.events || []).filter(ev => ev.Client_ID === asset.Client_ID || ev.Client_ID === 'ALL');

    const slaBreached = String(asset.SLA_Status || '').includes('BREACHED');
    const outOfScope = asset.Scope_Alert === 'OUT OF SCOPE';

    const contentEl = document.getElementById('asset-drawer-content');
    contentEl.innerHTML = `
      <div class="px-5 py-4 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
        <div>
          <div class="flex items-center gap-2">
            <span class="glass-badge glass-badge-teal px-2.5 py-0.5 font-mono">${esc(asset.Asset_ID)}</span>
            <span class="text-xs text-ink-secondary font-mono">${esc(asset.Client_ID)} · ${esc(asset.Campaign_ID)}</span>
          </div>
          <h3 class="text-sm font-semibold text-ink-primary mt-1 truncate max-w-[360px]">${esc(asset.Working_Title || 'Untitled Asset')}</h3>
        </div>
        <button id="btn-close-drawer" type="button" aria-label="Close drawer" class="glass-pill w-8 h-8 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary">✕</button>
      </div>

      <div class="px-5 py-2.5 bg-subtle/50 border-b border-border-hairline flex flex-wrap gap-2 text-[11px] font-semibold">
        <span class="glass-badge px-2.5 py-0.5 ${asset['Brief_Ready?'] ? 'glass-badge-success' : 'glass-badge-warning'}">Brief: ${asset['Brief_Ready?'] ? 'Ready' : 'Incomplete'}</span>
        <span class="glass-badge px-2.5 py-0.5 ${outOfScope ? 'glass-badge-danger' : 'bg-subtle text-ink-secondary border border-border-strong'}">Revs: ${Number(asset.Revision_Count || 0)}/${maxRev} (${esc(asset.Scope_Alert || 'Within Cap')})</span>
        ${asset.SLA_Status ? `<span class="glass-badge px-2.5 py-0.5 ${slaBreached ? 'glass-badge-danger' : 'glass-badge-iris'}">SLA: ${esc(asset.SLA_Status)}</span>` : ''}
        ${asset.Gap_Audit_Flag ? `<span class="glass-badge glass-badge-danger px-2.5 py-0.5">Flag: ${esc(asset.Gap_Audit_Flag)}</span>` : ''}
      </div>

      <form id="drawer-asset-form" class="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
        <div class="glass-card p-3">
          <div class="text-[10px] font-bold uppercase text-ink-secondary tracking-wider">Standard Filename [AUTO]</div>
          <div class="font-mono text-[11px] font-semibold text-primary-ink mt-0.5 break-all">${esc(asset.Standard_Filename)}</div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="col-span-2">
            <label class="block font-semibold text-ink-secondary mb-1">Working Title</label>
            <input name="Working_Title" value="${esc(asset.Working_Title)}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Current Stage</label>
            <select name="Current_Stage" class="glass-input w-full px-3 py-2 text-xs">
              ${(enums.Production_Stages || []).map(s => `<option value="${esc(s)}" ${s === asset.Current_Stage ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Pillar</label>
            <select name="Pillar_ID" class="glass-input w-full px-3 py-2 text-xs">
              ${pillars.map(p => `<option value="${esc(p.Pillar_ID)}" ${p.Pillar_ID === asset.Pillar_ID ? 'selected' : ''}>${esc(p.Pillar_ID)} — ${esc(p.Pillar_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Funnel Stage (3×2 Lock)</label>
            <select name="Primary_Funnel_Stage" class="glass-input w-full px-3 py-2 text-xs">
              ${(enums.Funnel_Stages_3x2 || []).map(f => `<option value="${esc(f)}" ${f === asset.Primary_Funnel_Stage ? 'selected' : ''}>${esc(f)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Portfolio Tier</label>
            <select name="Portfolio_Tier" class="glass-input w-full px-3 py-2 text-xs">
              ${(enums.Portfolio_Tiers || []).map(t => `<option value="${esc(t)}" ${t === asset.Portfolio_Tier ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Channel</label>
            <select name="Channel" class="glass-input w-full px-3 py-2 text-xs">
              ${(enums.Channels || []).map(ch => `<option value="${esc(ch)}" ${ch === asset.Channel ? 'selected' : ''}>${esc(ch)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Format</label>
            <select name="Format" class="glass-input w-full px-3 py-2 text-xs">
              ${(enums.Content_Formats || []).map(fm => `<option value="${esc(fm)}" ${fm === asset.Format ? 'selected' : ''}>${esc(fm)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Relation Type</label>
            <select name="Relation_Type" class="glass-input w-full px-3 py-2 text-xs">
              ${(enums.Asset_Relation_Types || []).map(rt => `<option value="${esc(rt)}" ${rt === asset.Relation_Type ? 'selected' : ''}>${esc(rt)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Parent Asset ID</label>
            <input name="Parent_Asset_ID" value="${esc(asset.Parent_Asset_ID || '')}" placeholder="e.g. AST-0001" class="glass-input w-full px-3 py-2 text-xs font-mono" />
          </div>
        </div>

        <div class="space-y-3 border-t border-border-hairline pt-3">
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">0–3s Hook (Visual + Spoken)</label>
            <textarea name="Hook_3Sec" rows="2" class="glass-input w-full px-3 py-2 text-xs">${esc(asset.Hook_3Sec || '')}</textarea>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Script Outline &amp; Body Beats</label>
            <textarea name="Script_Outline" rows="3" class="glass-input w-full px-3 py-2 text-xs">${esc(asset.Script_Outline || '')}</textarea>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Shot List / B-Roll Visuals</label>
            <textarea name="Shot_List_Visuals" rows="2" class="glass-input w-full px-3 py-2 text-xs">${esc(asset.Shot_List_Visuals || '')}</textarea>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Caption Copy</label>
            <textarea name="Caption_Copy" rows="2" class="glass-input w-full px-3 py-2 text-xs">${esc(asset.Caption_Copy || '')}</textarea>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 border-t border-border-hairline pt-3">
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Shoot Batch ID</label>
            <select name="Shoot_Batch_ID" class="glass-input w-full px-3 py-2 text-xs">
              <option value="">— None —</option>
              ${events.map(ev => `<option value="${esc(ev.Event_ID)}" ${ev.Event_ID === asset.Shoot_Batch_ID ? 'selected' : ''}>${esc(ev.Event_ID)} (${esc(ev.Event_Date)})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Location / Set Tag</label>
            <input name="Location_Set_Tag" value="${esc(asset.Location_Set_Tag || '')}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Input Dependency</label>
            <select name="Input_Dependency" class="glass-input w-full px-3 py-2 text-xs">
              ${['Ready', 'Awaiting Client Product', 'Awaiting Client Footage', 'Blocked'].map(d => `<option value="${esc(d)}" ${d === asset.Input_Dependency ? 'selected' : ''}>${esc(d)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Scheduled Date</label>
            <input type="date" name="Scheduled_Date" value="${esc(String(asset.Scheduled_Date || '').slice(0, 10))}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Strategist</label>
            <select name="Strategist_ID" class="glass-input w-full px-3 py-2 text-xs">
              <option value="">— Unassigned —</option>
              ${team.map(m => `<option value="${esc(m.Member_ID)}" ${m.Member_ID === asset.Strategist_ID ? 'selected' : ''}>${esc(m.Member_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Talent / Creator</label>
            <select name="Talent_ID" class="glass-input w-full px-3 py-2 text-xs">
              <option value="">— Unassigned —</option>
              ${team.map(m => `<option value="${esc(m.Member_ID)}" ${m.Member_ID === asset.Talent_ID ? 'selected' : ''}>${esc(m.Member_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Video Editor</label>
            <select name="Editor_ID" class="glass-input w-full px-3 py-2 text-xs">
              <option value="">— Unassigned —</option>
              ${team.map(m => `<option value="${esc(m.Member_ID)}" ${m.Member_ID === asset.Editor_ID ? 'selected' : ''}>${esc(m.Member_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Revision Count (Max ${maxRev})</label>
            <div class="flex items-center gap-1.5">
              <button type="button" id="btn-rev-dec" class="glass-pill px-2.5 py-1 font-bold">-</button>
              <input id="input-rev-count" type="number" min="0" name="Revision_Count" value="${Number(asset.Revision_Count || 0)}" class="glass-input w-16 text-center px-2 py-1 font-mono font-bold" />
              <button type="button" id="btn-rev-inc" class="glass-pill px-2.5 py-1 font-bold">+</button>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2.5 glass-card border-primary/30 bg-primary/10 p-3">
          <input id="chk-internal-qa" type="checkbox" name="Internal_QA_Pass" ${asset.Internal_QA_Pass ? 'checked' : ''} class="w-4 h-4 accent-primary rounded cursor-pointer" />
          <label for="chk-internal-qa" class="font-semibold text-primary-ink cursor-pointer">Internal QA Pass (Required before 07_Client_Review)</label>
        </div>

        <div class="space-y-2 border-t border-border-hairline pt-3">
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Raw Footage URL</label>
            <input name="Raw_Footage_URL" value="${esc(asset.Raw_Footage_URL || '')}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Review Draft URL</label>
            <input name="Review_Draft_URL" value="${esc(asset.Review_Draft_URL || '')}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Final Asset URL</label>
            <input name="Final_Asset_URL" value="${esc(asset.Final_Asset_URL || '')}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">Live Post URL</label>
            <input name="Live_Post_URL" value="${esc(asset.Live_Post_URL || '')}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label class="block font-semibold text-ink-secondary mb-1">UTM Destination URL</label>
            <input name="UTM_Destination_URL" value="${esc(asset.UTM_Destination_URL || '')}" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
        </div>
      </form>

      <div class="px-5 py-3 border-t border-border-hairline flex items-center justify-between gap-3 flex-shrink-0">
        <button id="btn-drawer-cancel" type="button" class="glass-pill px-4 h-8 text-xs font-semibold text-ink-secondary hover:text-ink-primary">Cancel</button>
        <button id="btn-drawer-save" type="button" class="glass-cta px-5 h-8 text-xs font-semibold">Save to Sheet</button>
      </div>
    `;

    document.getElementById('asset-drawer-backdrop').classList.remove('hidden');
    document.getElementById('asset-drawer').classList.remove('translate-x-full', 'opacity-0', 'pointer-events-none');

    document.getElementById('btn-close-drawer').onclick = closeAssetDrawer;
    document.getElementById('btn-drawer-cancel').onclick = closeAssetDrawer;
    document.getElementById('btn-rev-dec').onclick = () => {
      const inp = document.getElementById('input-rev-count');
      inp.value = Math.max(0, Number(inp.value || 0) - 1);
    };
    document.getElementById('btn-rev-inc').onclick = () => {
      const inp = document.getElementById('input-rev-count');
      inp.value = Number(inp.value || 0) + 1;
    };
    document.getElementById('btn-drawer-save').onclick = async () => {
      const form = document.getElementById('drawer-asset-form');
      const fd = new FormData(form);
      const fields = {};
      for (const [k, v] of fd.entries()) {
        fields[k] = k === 'Revision_Count' ? Number(v || 0) : v;
      }
      fields.Internal_QA_Pass = document.getElementById('chk-internal-qa').checked;
      if (fields.Current_Stage === '07_Client_Review' && !fields.Internal_QA_Pass) {
        toast('Cannot move to 07_Client_Review: Internal_QA_Pass must be checked first.', 'error');
        return;
      }
      if (fields.Current_Stage === '07_Client_Review' && !asset.Review_Submitted_At) {
        fields.Review_Submitted_At = new Date().toISOString();
      }
      await apiPost('updateAsset', { assetId: asset.Asset_ID, fields });
      toast(`Saved ${asset.Asset_ID}`, 'success');
      closeAssetDrawer();
    };
  }

  function closeAssetDrawer() {
    state.activeDrawerAssetId = null;
    document.getElementById('asset-drawer').classList.add('translate-x-full', 'opacity-0', 'pointer-events-none');
    document.getElementById('asset-drawer-backdrop').classList.add('hidden');
  }

  // ==========================================================================
  // MODALS: QUICK CAPTURE & 60-SECOND SOP GUIDE
  // ==========================================================================
  function openModal(titleOrHtml, bodyHtml) {
    const root = document.getElementById('modal-root');
    const contentHtml = bodyHtml !== undefined
      ? `
        <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
          <h3 class="text-sm font-semibold text-ink-primary">${esc(titleOrHtml)}</h3>
          <button type="button" onclick="window.App.closeModal()" aria-label="Close modal" class="glass-pill w-7 h-7 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary text-xs">✕</button>
        </div>
        <div class="p-5 overflow-y-auto flex-1">${bodyHtml}</div>
      `
      : titleOrHtml;

    root.innerHTML = `
      <div id="modal-backdrop" class="fixed inset-0 bg-canvas/70 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="glass-chrome rounded-shell max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
          ${contentHtml}
        </div>
      </div>
    `;
    root.classList.remove('hidden');
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target && e.target.id === 'modal-backdrop') closeModal();
      };
    }
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    root.classList.add('hidden');
    root.innerHTML = '';
  }

  function openQuickCaptureModal() {
    const pillars = (state.data.config.pillars || []).filter(p => p.Client_ID === state.prefs.selectedClientId && p.Pillar_Status !== 'Archived');
    const enums = state.data.config.enums || {};
    openModal(`
      <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
        <h3 class="text-sm font-semibold text-ink-primary">+ Quick Capture (Spontaneous Note or Raw Insight)</h3>
        <button type="button" onclick="window.App.closeModal()" aria-label="Close modal" class="glass-pill w-7 h-7 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary text-xs">✕</button>
      </div>
      <div class="p-5 space-y-4 overflow-y-auto text-xs">
        <div class="flex gap-2">
          <button id="qc-tab-note" class="glass-cta px-3.5 py-1.5 font-semibold">00_Spontaneous_Note (Asset)</button>
          <button id="qc-tab-insight" class="glass-pill px-3.5 py-1.5 font-semibold text-ink-secondary">Raw_Capture (Insight)</button>
        </div>
        <form id="qc-form" class="space-y-3">
          <input type="hidden" name="mode" id="qc-mode" value="note" />
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-semibold text-ink-secondary mb-1">Pillar</label>
              <select name="Pillar_ID" class="glass-input w-full px-3 py-2 text-xs">
                ${pillars.length ? pillars.map(p => `<option value="${esc(p.Pillar_ID)}">${esc(p.Pillar_ID)} — ${esc(p.Pillar_Name)}</option>`).join('') : '<option value="">No active pillars</option>'}
              </select>
            </div>
            <div id="qc-channel-wrap">
              <label class="block font-semibold text-ink-secondary mb-1">Channel</label>
              <select name="Channel" class="glass-input w-full px-3 py-2 text-xs">
                ${(enums.Channels || []).map(ch => `<option value="${esc(ch)}">${esc(ch)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <label id="qc-title-label" class="block font-semibold text-ink-secondary mb-1">Working Title / Spark</label>
            <input name="title" required placeholder="e.g. POV: 3-ingredient reset after winter windburn" class="glass-input w-full px-3 py-2 text-xs" />
          </div>
          <div>
            <label id="qc-body-label" class="block font-semibold text-ink-secondary mb-1">0–3s Hook / Core Observation</label>
            <textarea name="body" rows="3" placeholder="Write the raw hook, quote, or creative beat..." class="glass-input w-full px-3 py-2 text-xs"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-2 border-t border-border-hairline">
            <button type="button" onclick="window.App.closeModal()" class="glass-pill px-4 h-8 font-semibold text-ink-secondary hover:text-ink-primary">Cancel</button>
            <button type="submit" class="glass-cta px-4 h-8 font-semibold">Save Capture</button>
          </div>
        </form>
      </div>
    `);

    const tabNote = document.getElementById('qc-tab-note');
    const tabIns = document.getElementById('qc-tab-insight');
    const modeInp = document.getElementById('qc-mode');
    tabNote.onclick = () => {
      modeInp.value = 'note';
      tabNote.className = 'glass-cta px-3.5 py-1.5 font-semibold';
      tabIns.className = 'glass-pill px-3.5 py-1.5 font-semibold text-ink-secondary';
      document.getElementById('qc-channel-wrap').classList.remove('hidden');
      document.getElementById('qc-title-label').textContent = 'Working Title / Spark';
      document.getElementById('qc-body-label').textContent = '0–3s Hook / Raw Concept';
    };
    tabIns.onclick = () => {
      modeInp.value = 'insight';
      tabIns.className = 'glass-cta px-3.5 py-1.5 font-semibold';
      tabNote.className = 'glass-pill px-3.5 py-1.5 font-semibold text-ink-secondary';
      document.getElementById('qc-channel-wrap').classList.add('hidden');
      document.getElementById('qc-title-label').textContent = 'Headline Signal';
      document.getElementById('qc-body-label').textContent = 'Core Observation / Customer Verbatim';
    };

    document.getElementById('qc-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const mode = fd.get('mode');
      if (mode === 'note') {
        await apiPost('createAsset', {
          fields: {
            Client_ID: state.prefs.selectedClientId,
            Campaign_ID: state.prefs.selectedCampaignId,
            Pillar_ID: fd.get('Pillar_ID'),
            Relation_Type: 'Standalone (1:1)',
            Portfolio_Tier: 'Test (20%)',
            Primary_Funnel_Stage: '2. Engagement',
            Channel: fd.get('Channel'),
            Format: 'Talking Head',
            Working_Title: fd.get('title'),
            Priority_Tier: 'Reactive/Urgent',
            Hook_3Sec: fd.get('body'),
            Script_Outline: fd.get('body'),
            Input_Dependency: 'Ready',
            Strategist_ID: state.prefs.selectedMemberId,
            Current_Stage: '00_Spontaneous_Note',
            Revision_Count: 0,
            Internal_QA_Pass: false
          }
        });
        toast('Captured 00_Spontaneous_Note in DB_CONTENT', 'success');
      } else {
        await apiPost('createInsight', {
          fields: {
            Client_ID: state.prefs.selectedClientId,
            Campaign_ID: state.prefs.selectedCampaignId,
            Pillar_ID: fd.get('Pillar_ID'),
            Framework_Module: 'Social_Listening',
            Insight_Tier: 'Raw_Capture',
            Used_For: 'Hook',
            Headline_Signal: fd.get('title'),
            Core_Observation_Truth: fd.get('body'),
            Actionable_Angle_HowToWin: '',
            Confidence: 'Medium (1 Source)',
            Shelf_Life: 'Evergreen',
            Date_Logged: new Date().toISOString().slice(0, 10),
            Status: 'Active'
          }
        });
        toast('Captured Raw_Capture in DB_INSIGHTS', 'success');
      }
      closeModal();
    };
  }

  function openSopModal() {
    openModal(`
      <div class="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between flex-shrink-0">
        <h3 class="text-sm font-semibold text-ink-primary">60-Second Onboarding &amp; Role SOP Guide</h3>
        <button type="button" onclick="window.App.closeModal()" aria-label="Close modal" class="glass-pill w-7 h-7 inline-flex items-center justify-center text-ink-secondary hover:text-ink-primary text-xs">✕</button>
      </div>
      <div class="p-5 space-y-4 overflow-y-auto text-xs leading-relaxed">
        <div class="glass-card border-primary/30 bg-primary/10 p-3.5">
          <div class="font-bold text-primary-ink">7 + 1 Architecture: Google Sheets DB + Static Web App</div>
          <p class="text-ink-secondary mt-1">Start in <strong class="text-ink-primary">0. Start Here &amp; Setup</strong> to configure Clients, Team Members, Campaigns, Events, and your Apps Script API URL. All top-bar selectors save to your browser's <code class="font-mono text-primary-ink">localStorage</code>—teammates never overwrite each other's session.</p>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <div class="glass-card p-3"><span class="glass-badge glass-badge-warning px-2.5 py-0.5">Demo / Live Pill</span><p class="mt-1.5 text-ink-secondary">Click the top-right pill anytime to jump to <strong class="text-ink-primary">API &amp; Master Setup</strong> and connect your live Google Sheet.</p></div>
          <div class="glass-card p-3"><span class="glass-badge glass-badge-danger px-2.5 py-0.5">Governance Flags</span><p class="mt-1.5 text-ink-secondary">Flags <strong class="text-ink-primary">OUT OF SCOPE</strong> revisions, <strong class="text-ink-primary">BREACHED</strong> SLAs, <strong class="text-ink-primary">Missing QA</strong>, and <strong class="text-ink-primary">Stale Insights</strong> automatically.</p></div>
        </div>
        <div class="space-y-1.5">
          <div class="font-bold text-ink-primary">7 + 1 Workspace Map</div>
          <ul class="list-disc pl-5 space-y-1 text-ink-secondary">
            <li><strong class="text-ink-primary">0. Start Here &amp; Setup:</strong> Manage Clients (Briefs/SLAs/3×2 KPIs), Team Members, Campaigns, Events, and API connection.</li>
            <li><strong class="text-ink-primary">1. Executive Radar:</strong> Monitor airing campaigns, Global Client Scorecard, Team Capacity, and System Health Inspector.</li>
            <li><strong class="text-ink-primary">2. Strategy Lab:</strong> Marketing Intel + AI Batch Importer, 6 Customer Lenses, Empathy/VPC/JTBD/TTM, 6-Stage Trend Funnel, WIN Bets &amp; Go/No-Go.</li>
            <li><strong class="text-ink-primary">3. Brainstorm Studio:</strong> Sticky AI Quick Look Rail beside Big Idea, 100%-balanced Pillars, Video Scripts &amp; Spontaneous Notes.</li>
            <li><strong class="text-ink-primary">4. Client Hub &amp; Calendar:</strong> Client Guardrails, Pillar &amp; 70/20/10 Mix Pulse, Full-Month Dual-Layer Calendar, and QA-gated Kanban.</li>
            <li><strong class="text-ink-primary">5. Role Queues &amp; Shoots:</strong> Ready vs. Blocked personal queues + printable <code class="font-mono text-primary-ink">Location → Talent</code> Batch Shoot Call Sheet.</li>
            <li><strong class="text-ink-primary">6. 3×2 Impact &amp; ROI:</strong> 3×2 Matrix (Right-to-Left), Strategy → Pillar Rollup, Video Diagnostics, AI Advisor &amp; 1-Click Insight Promotion.</li>
          </ul>
        </div>
      </div>
    `);
  }

  // ==========================================================================
  // ROUTER & INITIALIZATION
  // ==========================================================================
  function navigate(viewName, subTab) {
    state.prefs.activeView = viewName;
    if (viewName === 'setup' && subTab) state.prefs.setupSubTab = subTab;
    savePrefs();
    renderCurrentView();
    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function renderCurrentView() {
    const root = document.getElementById('view-root');
    if (!root) return;
    const view = state.prefs.activeView || 'executive';

    document.querySelectorAll('#sidebar-nav .nav-btn').forEach(btn => {
      const active = btn.dataset.view === view;
      btn.className = `nav-btn w-full flex items-center gap-2.5 px-3 py-2 rounded-full text-xs font-semibold text-left transition duration-state-change ${active ? 'nav-btn-active' : 'nav-btn-inactive'}`;
    });

    if (state.views[view]) state.views[view](root);
    else root.innerHTML = `<div class="p-8 text-center text-sm text-ink-secondary">Loading view "${esc(view)}"...</div>`;
  }

  function init() {
    recomputeDerived();
    ensureValidSelectors();
    populateTopSelectors();
    updateSyncBadge();

    document.getElementById('btn-toggle-sidebar').onclick = () => {
      document.getElementById('app-sidebar').classList.toggle('sidebar-collapsed');
    };
    document.querySelectorAll('#sidebar-nav .nav-btn').forEach(btn => {
      btn.onclick = () => navigate(btn.dataset.view);
    });

    document.getElementById('global-client-select').onchange = (e) => {
      state.prefs.selectedClientId = e.target.value;
      ensureValidSelectors();
      populateTopSelectors();
      state.clientChangeHooks.forEach(fn => { try { fn(state.prefs.selectedClientId); } catch (_) {} });
      renderCurrentView();
    };
    document.getElementById('global-campaign-select').onchange = (e) => {
      state.prefs.selectedCampaignId = e.target.value;
      savePrefs();
      renderCurrentView();
    };
    document.getElementById('global-member-select').onchange = (e) => {
      state.prefs.selectedMemberId = e.target.value;
      savePrefs();
      renderCurrentView();
    };

    document.getElementById('sync-status-badge').onclick = () => navigate('setup', 'api');
    document.getElementById('btn-refresh-sync').onclick = syncFromServer;
    document.getElementById('btn-quick-capture').onclick = openQuickCaptureModal;
    document.getElementById('btn-open-settings').onclick = () => navigate('setup', 'clients');
    document.getElementById('btn-open-sop').onclick = openSopModal;
    document.getElementById('asset-drawer-backdrop').onclick = closeAssetDrawer;
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modalRoot = document.getElementById('modal-root');
        if (modalRoot && !modalRoot.classList.contains('hidden')) closeModal();
      }
    });

    renderCurrentView();
    if (!state.prefs.demoMode && state.prefs.apiUrl) {
      syncFromServer();
    }
  }

  window.App = {
    state,
    init,
    navigate,
    savePrefs,
    apiPost,
    syncFromServer,
    recomputeDerived,
    ensureValidSelectors,
    populateTopSelectors,
    renderCurrentView,
    openAssetDrawer,
    closeAssetDrawer,
    openModal,
    closeModal,
    openSopModal,
    toast,
    esc,
    fmtNum,
    fmtPct,
    getActiveClients,
    getClientById,
    getCampaignsForClient,
    getCampaignById,
    getActiveTeam,
    getMemberName,
    onClientChange: (fn) => { state.clientChangeHooks.push(fn); },
    registerView: (name, fn) => { state.views[name] = fn; }
  };
})();
