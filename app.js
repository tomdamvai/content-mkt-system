/* ============================================================================
 * Agency Content & Video Production OS (v2.0) — Core Shell, State, API & Ops
 * Governance: CHARTER.md (Zero Hardcoded Entities, PK-Only Mutations)
 * ============================================================================ */

(function () {
  const STORAGE_KEY = 'agency_content_os_v2_state';

  const DEFAULT_PREFS = {
    apiUrl: '',
    apiSecret: 'CHANGE_ME_AGENCY_SECRET_2026',
    demoMode: true,
    selectedClientId: 'CLI-001',
    selectedCampaignId: 'CMP-001-01',
    selectedMemberId: 'USR-01',
    activeView: 'executive',
    prodSubView: 'kanban',
    calendarMonth: '2026-12',
    calendarScope: 'single',
    selectedShootBatchId: 'EVT-202612-01',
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
    views: {}
  };

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.prefs));
    } catch (_) {}
  }

  // Recomputes all [AUTO] fields in memory (mirrors Sheet Row-1 ARRAYFORMULAs in Demo Mode)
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
        if (m.Primary_Funnel_Stage === '1. Reach') effOk = m['Hook_Rate_%'] >= Number(cl['Target_Hook_Rate_%'] || 0);
        else if (m.Primary_Funnel_Stage === '2. Engagement') effOk = m['ER_%'] >= Number(cl['Target_ER_%'] || 0);
        else effOk = m.ROAS >= Number(cl.Target_ROAS || 0);
        const scaleOk = views >= Number(cl.Min_Scale_Views || 0);
        m.Pair_Health_Status = effOk && scaleOk ? 'Healthy Scale' : effOk ? 'Efficiency Winner / Low Scale' : scaleOk ? 'Vanity / Efficiency Leak' : 'Underperforming';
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
      // Refresh snapshot after mutation so Row-1 ARRAYFORMULAs are exact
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
    if (action === 'batchImportInsights') {
      const rows = payload.rows || [];
      rows.forEach(r => state.data.insights.push({ ...r, Updated_At: nowIso, Updated_By: user }));
      recomputeDerived();
      renderCurrentView();
      return { insertedCount: rows.length };
    }
    if (action === 'updateCampaignPillar') {
      const map = { client: ['clients', 'Client_ID'], campaign: ['campaigns', 'Campaign_ID'], pillar: ['pillars', 'Pillar_ID'], event: ['events', 'Event_ID'] };
      const spec = map[payload.entityType];
      if (!spec) throw new Error('Unknown entityType');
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
    savePrefs();
  }

  function populateTopSelectors() {
    const clientSel = document.getElementById('global-client-select');
    const campSel = document.getElementById('global-campaign-select');
    const memSel = document.getElementById('global-member-select');
    if (!clientSel || !campSel || !memSel) return;

    const clients = getActiveClients();
    clientSel.innerHTML = clients.map(c => `<option value="${esc(c.Client_ID)}">${esc(c.Client_ID)} — ${esc(c.Client_Name)}</option>`).join('');
    clientSel.value = state.prefs.selectedClientId;

    const cmps = getCampaignsForClient(state.prefs.selectedClientId);
    campSel.innerHTML = cmps.length
      ? cmps.map(c => `<option value="${esc(c.Campaign_ID)}">${esc(c.Campaign_ID)} — ${esc(c.Campaign_Name)}</option>`).join('')
      : '<option value="">No active campaigns</option>';
    campSel.value = state.prefs.selectedCampaignId;

    const team = getActiveTeam();
    memSel.innerHTML = team.map(m => `<option value="${esc(m.Member_ID)}">${esc(m.Member_Name)} (${esc(m.Primary_Role)})</option>`).join('');
    memSel.value = state.prefs.selectedMemberId;
  }

  function updateSyncBadge() {
    const el = document.getElementById('sync-status-badge');
    if (!el) return;
    if (state.syncing) {
      el.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Syncing...';
    } else if (state.prefs.demoMode || !state.prefs.apiUrl) {
      el.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-amber-500"></span> Demo Mode';
    } else if (state.lastSyncError) {
      el.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-rose-500"></span> Sync Error';
    } else {
      el.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800';
      el.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500"></span> Live Connected';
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
      success: 'bg-emerald-700 text-white',
      error: 'bg-rose-700 text-white',
      info: 'bg-slate-800 text-white'
    };
    const div = document.createElement('div');
    div.className = `${colors[type] || colors.info} px-4 py-2.5 rounded-lg shadow-lg text-xs font-semibold flex items-center gap-2 transition-opacity`;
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
      <div class="px-5 py-4 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-teal-500 text-slate-950 font-bold text-xs">${esc(asset.Asset_ID)}</span>
            <span class="text-xs text-slate-300 font-medium">${esc(asset.Client_ID)} · ${esc(asset.Campaign_ID)}</span>
          </div>
          <h3 class="text-sm font-bold mt-1 truncate max-w-[360px]">${esc(asset.Working_Title || 'Untitled Asset')}</h3>
        </div>
        <button id="btn-close-drawer" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">✕</button>
      </div>

      <div class="px-5 py-2.5 bg-slate-100 border-b border-slate-200 flex flex-wrap gap-2 text-[11px] font-semibold">
        <span class="px-2 py-0.5 rounded ${asset['Brief_Ready?'] ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">Brief: ${asset['Brief_Ready?'] ? 'Ready' : 'Incomplete'}</span>
        <span class="px-2 py-0.5 rounded ${outOfScope ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700'}">Revs: ${Number(asset.Revision_Count || 0)}/${maxRev} (${esc(asset.Scope_Alert || 'Within Cap')})</span>
        ${asset.SLA_Status ? `<span class="px-2 py-0.5 rounded ${slaBreached ? 'bg-rose-100 text-rose-800' : 'bg-blue-100 text-blue-800'}">SLA: ${esc(asset.SLA_Status)}</span>` : ''}
        ${asset.Gap_Audit_Flag ? `<span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800">Flag: ${esc(asset.Gap_Audit_Flag)}</span>` : ''}
      </div>

      <form id="drawer-asset-form" class="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
          <div class="text-[10px] font-bold uppercase text-slate-500">Standard Filename [AUTO]</div>
          <div class="font-mono text-[11px] font-semibold text-slate-800 mt-0.5 break-all">${esc(asset.Standard_Filename)}</div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="col-span-2">
            <label class="block font-semibold text-slate-700 mb-1">Working Title</label>
            <input name="Working_Title" value="${esc(asset.Working_Title)}" class="w-full px-2.5 py-1.5 rounded border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:outline-none" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Current Stage</label>
            <select name="Current_Stage" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Production_Stages || []).map(s => `<option value="${esc(s)}" ${s === asset.Current_Stage ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Pillar</label>
            <select name="Pillar_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${pillars.map(p => `<option value="${esc(p.Pillar_ID)}" ${p.Pillar_ID === asset.Pillar_ID ? 'selected' : ''}>${esc(p.Pillar_ID)} — ${esc(p.Pillar_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Funnel Stage (3×2 Lock)</label>
            <select name="Primary_Funnel_Stage" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Funnel_Stages_3x2 || []).map(f => `<option value="${esc(f)}" ${f === asset.Primary_Funnel_Stage ? 'selected' : ''}>${esc(f)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Portfolio Tier</label>
            <select name="Portfolio_Tier" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Portfolio_Tiers || []).map(t => `<option value="${esc(t)}" ${t === asset.Portfolio_Tier ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Channel</label>
            <select name="Channel" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Channels || []).map(ch => `<option value="${esc(ch)}" ${ch === asset.Channel ? 'selected' : ''}>${esc(ch)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Format</label>
            <select name="Format" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Content_Formats || []).map(fm => `<option value="${esc(fm)}" ${fm === asset.Format ? 'selected' : ''}>${esc(fm)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Relation Type</label>
            <select name="Relation_Type" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${(enums.Asset_Relation_Types || []).map(rt => `<option value="${esc(rt)}" ${rt === asset.Relation_Type ? 'selected' : ''}>${esc(rt)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Parent Asset ID</label>
            <input name="Parent_Asset_ID" value="${esc(asset.Parent_Asset_ID || '')}" placeholder="e.g. AST-0001" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
        </div>

        <div class="space-y-3 border-t border-slate-200 pt-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">0–3s Hook (Visual + Spoken)</label>
            <textarea name="Hook_3Sec" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300">${esc(asset.Hook_3Sec || '')}</textarea>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Script Outline &amp; Body Beats</label>
            <textarea name="Script_Outline" rows="3" class="w-full px-2.5 py-1.5 rounded border border-slate-300">${esc(asset.Script_Outline || '')}</textarea>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Shot List / B-Roll Visuals</label>
            <textarea name="Shot_List_Visuals" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300">${esc(asset.Shot_List_Visuals || '')}</textarea>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Caption Copy</label>
            <textarea name="Caption_Copy" rows="2" class="w-full px-2.5 py-1.5 rounded border border-slate-300">${esc(asset.Caption_Copy || '')}</textarea>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 border-t border-slate-200 pt-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Shoot Batch ID</label>
            <select name="Shoot_Batch_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              <option value="">— None —</option>
              ${events.map(ev => `<option value="${esc(ev.Event_ID)}" ${ev.Event_ID === asset.Shoot_Batch_ID ? 'selected' : ''}>${esc(ev.Event_ID)} (${esc(ev.Event_Date)})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Location / Set Tag</label>
            <input name="Location_Set_Tag" value="${esc(asset.Location_Set_Tag || '')}" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Input Dependency</label>
            <select name="Input_Dependency" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              ${['Ready', 'Awaiting Client Product', 'Awaiting Client Footage', 'Blocked'].map(d => `<option value="${esc(d)}" ${d === asset.Input_Dependency ? 'selected' : ''}>${esc(d)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Scheduled Date</label>
            <input type="date" name="Scheduled_Date" value="${esc(String(asset.Scheduled_Date || '').slice(0, 10))}" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Strategist</label>
            <select name="Strategist_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              <option value="">— Unassigned —</option>
              ${team.map(m => `<option value="${esc(m.Member_ID)}" ${m.Member_ID === asset.Strategist_ID ? 'selected' : ''}>${esc(m.Member_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Talent / Creator</label>
            <select name="Talent_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              <option value="">— Unassigned —</option>
              ${team.map(m => `<option value="${esc(m.Member_ID)}" ${m.Member_ID === asset.Talent_ID ? 'selected' : ''}>${esc(m.Member_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Video Editor</label>
            <select name="Editor_ID" class="w-full px-2 py-1.5 rounded border border-slate-300 bg-white">
              <option value="">— Unassigned —</option>
              ${team.map(m => `<option value="${esc(m.Member_ID)}" ${m.Member_ID === asset.Editor_ID ? 'selected' : ''}>${esc(m.Member_Name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Revision Count (Max ${maxRev})</label>
            <div class="flex items-center gap-1.5">
              <button type="button" id="btn-rev-dec" class="px-2.5 py-1 rounded border border-slate-300 bg-slate-100 font-bold">-</button>
              <input id="input-rev-count" type="number" min="0" name="Revision_Count" value="${Number(asset.Revision_Count || 0)}" class="w-16 text-center px-2 py-1 rounded border border-slate-300 font-bold" />
              <button type="button" id="btn-rev-inc" class="px-2.5 py-1 rounded border border-slate-300 bg-slate-100 font-bold">+</button>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
          <input id="chk-internal-qa" type="checkbox" name="Internal_QA_Pass" ${asset.Internal_QA_Pass ? 'checked' : ''} class="w-4 h-4 text-teal-600 rounded" />
          <label for="chk-internal-qa" class="font-semibold text-amber-950 cursor-pointer">Internal QA Pass (Required before 07_Client_Review)</label>
        </div>

        <div class="space-y-2 border-t border-slate-200 pt-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Raw Footage URL</label>
            <input name="Raw_Footage_URL" value="${esc(asset.Raw_Footage_URL || '')}" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Review Draft URL</label>
            <input name="Review_Draft_URL" value="${esc(asset.Review_Draft_URL || '')}" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Final Asset URL</label>
            <input name="Final_Asset_URL" value="${esc(asset.Final_Asset_URL || '')}" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Live Post URL</label>
            <input name="Live_Post_URL" value="${esc(asset.Live_Post_URL || '')}" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">UTM Destination URL</label>
            <input name="UTM_Destination_URL" value="${esc(asset.UTM_Destination_URL || '')}" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
        </div>
      </form>

      <div class="px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
        <button id="btn-drawer-cancel" type="button" class="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100">Cancel</button>
        <button id="btn-drawer-save" type="button" class="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-xs font-semibold text-white shadow-sm">Save to Sheet</button>
      </div>
    `;

    document.getElementById('asset-drawer-backdrop').classList.remove('hidden');
    document.getElementById('asset-drawer').classList.remove('translate-x-full');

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
      await apiPost('updateAsset', { assetId: asset.Asset_ID, fields });
      toast(`Saved ${asset.Asset_ID}`, 'success');
      closeAssetDrawer();
    };
  }

  function closeAssetDrawer() {
    state.activeDrawerAssetId = null;
    document.getElementById('asset-drawer').classList.add('translate-x-full');
    document.getElementById('asset-drawer-backdrop').classList.add('hidden');
  }

  // ==========================================================================
  // MODALS: QUICK CAPTURE, API SETTINGS / CLIENT MANAGER, 60-SEC SOP GUIDE
  // ==========================================================================
  function openModal(html) {
    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4">
        <div class="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
          ${html}
        </div>
      </div>
    `;
    root.classList.remove('hidden');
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
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">+ Quick Capture (Spontaneous Note or Raw Insight)</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <div class="p-5 space-y-4 overflow-y-auto text-xs">
        <div class="flex gap-2">
          <button id="qc-tab-note" class="px-3 py-1.5 rounded-lg bg-teal-600 text-white font-semibold">00_Spontaneous_Note (Asset)</button>
          <button id="qc-tab-insight" class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold">Raw_Capture (Insight)</button>
        </div>
        <form id="qc-form" class="space-y-3">
          <input type="hidden" name="mode" id="qc-mode" value="note" />
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-semibold text-slate-700 mb-1">Pillar</label>
              <select name="Pillar_ID" class="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                ${pillars.map(p => `<option value="${esc(p.Pillar_ID)}">${esc(p.Pillar_ID)} — ${esc(p.Pillar_Name)}</option>`).join('')}
              </select>
            </div>
            <div id="qc-channel-wrap">
              <label class="block font-semibold text-slate-700 mb-1">Channel</label>
              <select name="Channel" class="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white">
                ${(enums.Channels || []).map(ch => `<option value="${esc(ch)}">${esc(ch)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <label id="qc-title-label" class="block font-semibold text-slate-700 mb-1">Working Title / Spark</label>
            <input name="title" required placeholder="e.g. POV: 3-ingredient reset after winter windburn" class="w-full px-2.5 py-1.5 rounded border border-slate-300" />
          </div>
          <div>
            <label id="qc-body-label" class="block font-semibold text-slate-700 mb-1">0–3s Hook / Core Observation</label>
            <textarea name="body" rows="3" placeholder="Write the raw hook, quote, or creative beat..." class="w-full px-2.5 py-1.5 rounded border border-slate-300"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="button" onclick="window.App.closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 font-semibold text-slate-700">Cancel</button>
            <button type="submit" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700">Save Capture</button>
          </div>
        </form>
      </div>
    `);

    const tabNote = document.getElementById('qc-tab-note');
    const tabIns = document.getElementById('qc-tab-insight');
    const modeInp = document.getElementById('qc-mode');
    tabNote.onclick = () => {
      modeInp.value = 'note';
      tabNote.className = 'px-3 py-1.5 rounded-lg bg-teal-600 text-white font-semibold';
      tabIns.className = 'px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold';
      document.getElementById('qc-channel-wrap').classList.remove('hidden');
      document.getElementById('qc-title-label').textContent = 'Working Title / Spark';
      document.getElementById('qc-body-label').textContent = '0–3s Hook / Raw Concept';
    };
    tabIns.onclick = () => {
      modeInp.value = 'insight';
      tabIns.className = 'px-3 py-1.5 rounded-lg bg-teal-600 text-white font-semibold';
      tabNote.className = 'px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold';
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

  function openSettingsModal() {
    const clients = state.data.config.clients || [];
    openModal(`
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">API Connection &amp; Client Registry</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <div class="p-5 space-y-5 overflow-y-auto text-xs">
        <div class="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div class="font-bold text-slate-800 text-sm">Google Apps Script Web App Bridge</div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Web App URL (from Deploy → Manage Deployments)</label>
            <input id="set-api-url" value="${esc(state.prefs.apiUrl)}" placeholder="https://script.google.com/macros/s/.../exec" class="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-[11px]" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-semibold text-slate-700 mb-1">API_SECRET Token</label>
              <input id="set-api-secret" type="password" value="${esc(state.prefs.apiSecret)}" class="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono text-[11px]" />
            </div>
            <div class="flex items-end">
              <label class="flex items-center gap-2 cursor-pointer bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg w-full">
                <input id="set-demo-mode" type="checkbox" ${state.prefs.demoMode ? 'checked' : ''} class="w-4 h-4 text-teal-600" />
                <span class="font-semibold text-amber-900">Use Offline Demo Mode</span>
              </label>
            </div>
          </div>
          <div class="flex justify-end gap-2">
            <button id="btn-save-api-settings" class="px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold">Save &amp; Sync</button>
          </div>
        </div>

        <div class="space-y-3 border-t border-slate-200 pt-4">
          <div class="flex items-center justify-between">
            <div class="font-bold text-slate-800 text-sm">Clients Registry (_CONFIG Table 2A)</div>
            <button id="btn-toggle-new-client" class="px-2.5 py-1 rounded bg-blue-600 text-white font-semibold">+ Add Client</button>
          </div>
          <div id="new-client-form-wrap" class="hidden bg-blue-50 border border-blue-200 rounded-lg p-3 space-y-2">
            <div class="grid grid-cols-3 gap-2">
              <input id="nc-id" placeholder="CLI-002" class="px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-name" placeholder="Client Name" class="col-span-2 px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-niche" placeholder="Industry / Niche" class="px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-icp" placeholder="Target Audience ICP" class="px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-offer" placeholder="Core Offer / CTA" class="px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-tone" placeholder="Brand Tone" class="px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-donot" placeholder="Do Not Do Rules" class="col-span-2 px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-cmp" placeholder="Campaign ID (CMP-002-01)" class="px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-cmp-name" placeholder="Campaign Name" class="px-2 py-1 rounded border border-slate-300 bg-white" />
              <input id="nc-pil" placeholder="Pillar ID (PIL-002-01)" class="px-2 py-1 rounded border border-slate-300 bg-white" />
            </div>
            <div class="flex justify-end">
              <button id="btn-create-client" class="px-3 py-1.5 rounded bg-blue-600 text-white font-semibold">Provision Client + Campaign + Pillar</button>
            </div>
          </div>
          <div class="space-y-1.5">
            ${clients.map(c => `
              <div class="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 bg-white">
                <div>
                  <span class="font-bold text-slate-900">${esc(c.Client_ID)}</span> — ${esc(c.Client_Name)}
                  <span class="ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${c.Client_Status === 'Active' ? 'bg-emerald-100 text-emerald-800' : c.Client_Status === 'Archived' ? 'bg-slate-200 text-slate-600' : 'bg-amber-100 text-amber-800'}">${esc(c.Client_Status)}</span>
                </div>
                <div class="flex gap-1.5">
                  ${c.Client_Status !== 'Archived'
                    ? `<button data-archive-client="${esc(c.Client_ID)}" class="px-2 py-1 rounded border border-slate-300 text-slate-600 hover:bg-slate-100">Archive</button>`
                    : `<button data-activate-client="${esc(c.Client_ID)}" class="px-2 py-1 rounded border border-emerald-300 text-emerald-700 hover:bg-emerald-50">Restore Active</button>`}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `);

    document.getElementById('btn-save-api-settings').onclick = async () => {
      state.prefs.apiUrl = document.getElementById('set-api-url').value.trim();
      state.prefs.apiSecret = document.getElementById('set-api-secret').value.trim();
      state.prefs.demoMode = document.getElementById('set-demo-mode').checked;
      savePrefs();
      closeModal();
      await syncFromServer();
    };

    document.getElementById('btn-toggle-new-client').onclick = () => {
      document.getElementById('new-client-form-wrap').classList.toggle('hidden');
    };

    document.getElementById('btn-create-client').onclick = async () => {
      const cid = document.getElementById('nc-id').value.trim();
      const cname = document.getElementById('nc-name').value.trim();
      if (!cid || !cname) return toast('Client_ID and Client_Name required', 'error');
      const cmpId = document.getElementById('nc-cmp').value.trim() || `${cid.replace('CLI', 'CMP')}-01`;
      const cmpName = document.getElementById('nc-cmp-name').value.trim() || 'Launch Campaign';
      const pilId = document.getElementById('nc-pil').value.trim() || `${cid.replace('CLI', 'PIL')}-01`;
      const today = new Date().toISOString().slice(0, 10);
      const end = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);

      await apiPost('updateCampaignPillar', {
        entityType: 'client',
        id: cid,
        fields: {
          Client_Name: cname,
          Client_Status: 'Active',
          Industry_Niche: document.getElementById('nc-niche').value.trim() || 'General',
          Target_Audience_ICP: document.getElementById('nc-icp').value.trim() || 'Core ICP',
          Core_Offer_CTA: document.getElementById('nc-offer').value.trim() || 'Primary Offer',
          Brand_Tone: document.getElementById('nc-tone').value.trim() || 'Clear & direct',
          Do_Not_Do_Rules: document.getElementById('nc-donot').value.trim() || 'None specified',
          Max_Revisions: 2,
          Review_SLA_Hours: 48,
          Timeout_Policy: 'Auto-Hold',
          Min_Scale_Views: 10000,
          Target_CPM: 40000,
          'Target_Hook_Rate_%': 0.35,
          'Target_CTR_%': 0.02,
          'Target_ER_%': 0.045,
          'Target_CVR_%': 0.03,
          Target_CPA: 150000,
          Target_ROAS: 2.5
        }
      });
      await apiPost('updateCampaignPillar', {
        entityType: 'campaign',
        id: cmpId,
        fields: {
          Client_ID: cid,
          Campaign_Name: cmpName,
          Airing_Product_Offer: document.getElementById('nc-offer').value.trim() || 'Launch Bundle',
          Campaign_Big_Idea: 'Core Launch Big Idea',
          Primary_Objective: '1. Reach',
          Start_Date: today,
          End_Date: end,
          Target_Asset_Count: 12,
          Buffer_Slots_Reserved: 2,
          Campaign_Status: 'Active'
        }
      });
      await apiPost('updateCampaignPillar', {
        entityType: 'pillar',
        id: pilId,
        fields: {
          Client_ID: cid,
          Campaign_ID: cmpId,
          Pillar_Name: 'Core Value Pillar',
          Funnel_Role: 'Reach (TOFU)',
          'Target_Mix_%': 1.0,
          Backed_By_Bet_ID: '',
          Pillar_Status: 'Active'
        }
      });
      state.prefs.selectedClientId = cid;
      state.prefs.selectedCampaignId = cmpId;
      savePrefs();
      ensureValidSelectors();
      populateTopSelectors();
      toast(`Provisioned ${cid} with ${cmpId} & ${pilId}`, 'success');
      openSettingsModal();
    };

    document.querySelectorAll('[data-archive-client]').forEach(btn => {
      btn.onclick = async () => {
        await apiPost('updateCampaignPillar', { entityType: 'client', id: btn.dataset.archiveClient, fields: { Client_Status: 'Archived' } });
        toast(`Archived ${btn.dataset.archiveClient}`, 'info');
        openSettingsModal();
      };
    });
    document.querySelectorAll('[data-activate-client]').forEach(btn => {
      btn.onclick = async () => {
        await apiPost('updateCampaignPillar', { entityType: 'client', id: btn.dataset.activateClient, fields: { Client_Status: 'Active' } });
        toast(`Restored ${btn.dataset.activateClient}`, 'success');
        openSettingsModal();
      };
    });
  }

  function openSopModal() {
    openModal(`
      <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
        <h3 class="text-sm font-bold">60-Second Onboarding &amp; Role SOP Guide</h3>
        <button onclick="window.App.closeModal()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <div class="p-5 space-y-4 overflow-y-auto text-xs leading-relaxed">
        <div class="bg-teal-50 border border-teal-200 rounded-lg p-3">
          <div class="font-bold text-teal-900">Architecture: Google Sheets DB + Static Web App</div>
          <p class="text-teal-800 mt-1">All client selectors in the top bar save to your browser's <code class="font-mono">localStorage</code>—teammates never overwrite each other's active client or role filter.</p>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <div class="p-2.5 rounded-lg border border-slate-200"><span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Demo / Live Badge</span><p class="mt-1 text-slate-600">Connect your Google Apps Script Web App URL in <strong>API Settings</strong> to switch from Offline Demo Mode to live 2-way Google Sheets sync.</p></div>
          <div class="p-2.5 rounded-lg border border-slate-200"><span class="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">Alert Badges</span><p class="mt-1 text-slate-600">Flags <strong>OUT OF SCOPE</strong> revisions, <strong>BREACHED</strong> client SLAs, and <strong>Gap_Audit_Flag</strong> anomalies automatically.</p></div>
        </div>
        <div class="space-y-2">
          <div class="font-bold text-slate-900">Role Quick-Start Workflows</div>
          <ul class="list-disc pl-5 space-y-1 text-slate-700">
            <li><strong>Marketing Manager:</strong> Monitor <em>1. Executive Radar</em> for airing campaigns, team capacity, and clickable System Health exceptions.</li>
            <li><strong>Strategist / Writer:</strong> Synthesize research &amp; Go/No-Go gates in <em>2. Strategy Lab</em>, then draft Big Ideas, 100%-balanced Pillars, and 0–3s hooks in <em>3. Brainstorm &amp; Studio</em>.</li>
            <li><strong>Creator / Editor:</strong> Open <em>4. Production &amp; Calendar → Role Queue &amp; Call Sheet</em> to film by <code>Location_Set_Tag → Talent_ID</code> and drag cards across Kanban stages.</li>
            <li><strong>Account Lead / PM:</strong> Inspect any <code>AST-XXXX</code> in the 480px Slide-Over Drawer and evaluate 3×2 ROI Right-to-Left in <em>5. 3×2 Impact &amp; ROI</em>.</li>
          </ul>
        </div>
        <div class="bg-slate-100 rounded-lg p-3">
          <div class="font-bold text-slate-800">3-Step Apps Script Connection</div>
          <ol class="list-decimal pl-5 mt-1 space-y-0.5 text-slate-700">
            <li>Open your Google Sheet → <strong>Extensions → Apps Script</strong> and paste <code>backend/Code.gs</code>.</li>
            <li>Run <code>sanitizeSheetFoundation()</code> and <code>setupApiSecret()</code> once.</li>
            <li>Click <strong>Deploy → New deployment → Web app</strong> (Execute as: Me, Access: Anyone) and paste the URL in <strong>API Settings</strong>.</li>
          </ol>
        </div>
      </div>
    `);
  }

  // ==========================================================================
  // VIEW 1: EXECUTIVE RADAR
  // ==========================================================================
  function renderExecutiveView(root) {
    const clients = getActiveClients();
    const activeClientIds = new Set(clients.map(c => c.Client_ID));
    const airingCampaigns = (state.data.config.campaigns || []).filter(c => c['Is_Airing_Now?'] && activeClientIds.has(c.Client_ID));
    const allAssets = state.data.content || [];
    const activeAssets = allAssets.filter(a => a.Current_Stage !== '11_Published' && a.Current_Stage !== '99_Killed');
    const totalViews = (state.data.analytics || []).reduce((s, m) => s + Number(m.Impressions_Views || 0), 0);
    const totalLeadsOrders = (state.data.analytics || []).reduce((s, m) => s + Number(m.Leads_Generated || 0) + Number(m.Orders_NewUsers || 0), 0);

    const exceptions = [];
    allAssets.forEach(a => {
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
    (state.data.insights || []).forEach(ins => {
      if (ins['Stale_Alert?']) {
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

    const healthScore = allAssets.length ? Math.max(0, Math.round((1 - exceptions.length / allAssets.length) * 100)) : 100;
    const team = getActiveTeam();

    const goals = [
      { text: '100% Active Client Brief Locks Complete', target: '100%', owner: 'USR-01' },
      { text: 'Publish >= 1 Hero Master + Cutdown Cycle per Airing Campaign', target: '>=1 Cycle', owner: 'USR-02' },
      { text: 'Zero BREACHED SLAs across 07_Client_Review assets', target: '0 Breaches', owner: 'USR-01' },
      { text: 'Promote 100% of Scale (Replicate) winners to DB_INSIGHTS', target: '100%', owner: 'USR-02' },
      { text: 'Maintain Team Capacity Load <= 100%', target: '<=100%', owner: 'USR-01' }
    ];
    const doneCount = (state.prefs.execGoals || []).filter(Boolean).length;

    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">Executive Agency Radar</h1>
            <p class="text-xs text-slate-500">Global airing campaigns, system health exceptions, and team capacity</p>
          </div>
        </div>

        <!-- Global KPI Strip -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">Active Clients</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${clients.length}</div>
            <div class="text-[11px] text-teal-600 font-semibold mt-1">${airingCampaigns.length} Currently Airing Campaigns</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">Active Pipeline Assets</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${activeAssets.length}</div>
            <div class="text-[11px] text-slate-500 mt-1">${allAssets.filter(a => a.Current_Stage === '11_Published').length} Published</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">Logged Views / Leads+Orders</div>
            <div class="text-2xl font-extrabold text-slate-900 mt-1">${fmtNum(totalViews)}</div>
            <div class="text-[11px] text-emerald-600 font-semibold mt-1">${fmtNum(totalLeadsOrders)} Leads &amp; Orders</div>
          </div>
          <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div class="text-xs font-semibold text-slate-500">System Health Score</div>
            <div class="text-2xl font-extrabold ${healthScore >= 85 ? 'text-emerald-600' : healthScore >= 60 ? 'text-amber-600' : 'text-rose-600'} mt-1">${healthScore}%</div>
            <div class="text-[11px] ${exceptions.length ? 'text-rose-600 font-semibold' : 'text-slate-500'} mt-1">${exceptions.length} Open Exception(s)</div>
          </div>
        </div>

        <!-- Currently Airing Products & Campaigns -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <h2 class="text-sm font-bold text-slate-800">Currently Airing Products &amp; Active Campaigns</h2>
            <span class="text-[11px] font-semibold text-slate-500">Auto-filtered where Is_Airing_Now? = TRUE</span>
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
                  const cl = getClientById(cmp.Client_ID);
                  const cnt = allAssets.filter(a => a.Campaign_ID === cmp.Campaign_ID && a.Current_Stage !== '99_Killed').length;
                  const target = Number(cmp.Target_Asset_Count || 1);
                  const pct = Math.min(100, Math.round((cnt / target) * 100));
                  const views = (state.data.analytics || []).filter(m => m.Campaign_ID === cmp.Campaign_ID).reduce((s, m) => s + Number(m.Impressions_Views || 0), 0);
                  return `
                    <tr class="hover:bg-slate-50">
                      <td class="px-4 py-3 font-semibold text-slate-900">${esc(cl ? cl.Client_Name : cmp.Client_ID)}</td>
                      <td class="px-4 py-3 font-medium text-blue-700">${esc(cmp.Campaign_Name)}</td>
                      <td class="px-4 py-3 text-slate-700">${esc(cmp.Airing_Product_Offer)}</td>
                      <td class="px-4 py-3 text-slate-500 whitespace-nowrap">${esc(cmp.Start_Date)} → ${esc(cmp.End_Date)}</td>
                      <td class="px-4 py-3 w-48">
                        <div class="flex items-center justify-between text-[11px] mb-1"><span>${cnt} / ${target}</span><span>${pct}%</span></div>
                        <div class="w-full bg-slate-200 rounded-full h-1.5"><div class="bg-teal-600 h-1.5 rounded-full" style="width:${pct}%"></div></div>
                      </td>
                      <td class="px-4 py-3 text-right font-bold text-slate-900">${fmtNum(views)}</td>
                    </tr>
                  `;
                }).join('') : '<tr><td colspan="6" class="px-4 py-6 text-center text-slate-400">No campaigns currently airing</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- System Health Inspector -->
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h2 class="text-sm font-bold text-slate-800">System Health Inspector</h2>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${exceptions.length ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}">${exceptions.length} Flag(s)</span>
            </div>
            <div class="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              ${exceptions.length ? exceptions.map(ex => `
                <div class="px-4 py-3 flex items-center justify-between gap-3 hover:bg-rose-50/40 ${ex.type === 'asset' ? 'cursor-pointer' : ''}" ${ex.type === 'asset' ? `data-open-asset="${esc(ex.id)}"` : ''}>
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="px-1.5 py-0.5 rounded bg-slate-800 text-white font-mono text-[10px] font-bold">${esc(ex.id)}</span>
                      <span class="text-xs font-bold text-slate-900 truncate">${esc(ex.title)}</span>
                    </div>
                    <div class="text-[11px] text-rose-700 font-semibold mt-1">${esc(ex.issue)}</div>
                  </div>
                  <span class="text-[11px] text-slate-500 font-medium flex-shrink-0">${esc(ex.stage)}</span>
                </div>
              `).join('') : '<div class="p-6 text-center text-xs text-emerald-700 font-semibold">All content &amp; insight pipelines healthy — 0 exceptions.</div>'}
            </div>
          </div>

          <!-- Team Capacity & Monthly Goals -->
          <div class="space-y-6">
            <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div class="px-5 py-3.5 border-b border-slate-200 bg-slate-50">
                <h2 class="text-sm font-bold text-slate-800">Team Capacity Matrix</h2>
              </div>
              <div class="p-4 space-y-3">
                ${team.map(m => {
                  const assigned = activeAssets.filter(a => a.Strategist_ID === m.Member_ID || a.Talent_ID === m.Member_ID || a.Editor_ID === m.Member_ID).length;
                  const cap = Number(m.Weekly_Capacity || 1);
                  const ratio = assigned / cap;
                  const pct = Math.min(100, Math.round(ratio * 100));
                  const barColor = ratio > 1 ? 'bg-rose-600' : ratio >= 0.85 ? 'bg-amber-500' : 'bg-teal-600';
                  return `
                    <div>
                      <div class="flex justify-between text-xs mb-1">
                        <span class="font-semibold text-slate-800">${esc(m.Member_Name)} <span class="text-slate-400 font-normal">(${esc(m.Primary_Role)})</span></span>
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
                <h2 class="text-sm font-bold text-slate-800">Monthly Executive Goals</h2>
                <span class="text-xs font-bold text-teal-700">${Math.round((doneCount / goals.length) * 100)}% Complete</span>
              </div>
              <div class="p-4 space-y-2">
                ${goals.map((g, idx) => `
                  <label class="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer text-xs">
                    <div class="flex items-center gap-2.5">
                      <input type="checkbox" data-exec-goal="${idx}" ${state.prefs.execGoals[idx] ? 'checked' : ''} class="w-4 h-4 text-teal-600 rounded" />
                      <span class="${state.prefs.execGoals[idx] ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}">${esc(g.text)}</span>
                    </div>
                    <span class="text-[11px] font-mono text-slate-500">${esc(g.target)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-open-asset]').forEach(el => {
      el.onclick = () => openAssetDrawer(el.dataset.openAsset);
    });
    root.querySelectorAll('[data-exec-goal]').forEach(chk => {
      chk.onchange = () => {
        state.prefs.execGoals[Number(chk.dataset.execGoal)] = chk.checked;
        savePrefs();
        renderExecutiveView(root);
      };
    });
  }

  // ==========================================================================
  // VIEW 4: PRODUCTION HUB & FULL-MONTH DUAL-LAYER CALENDAR
  // ==========================================================================
  function renderProductionView(root) {
    const sub = state.prefs.prodSubView || 'kanban';
    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 no-print">
          <div>
            <h1 class="text-xl font-extrabold text-slate-900">Production Hub &amp; Full-Month Calendar</h1>
            <p class="text-xs text-slate-500">Drag-and-drop Kanban, Dual-Layer Monthly Calendar, Role Queues &amp; Batch Shoot Call Sheets</p>
          </div>
          <div class="inline-flex rounded-lg border border-slate-300 bg-white p-1 gap-1">
            <button data-prod-sub="kanban" class="px-3 py-1.5 rounded-md text-xs font-semibold ${sub === 'kanban' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Kanban Board</button>
            <button data-prod-sub="calendar" class="px-3 py-1.5 rounded-md text-xs font-semibold ${sub === 'calendar' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Full-Month Calendar</button>
            <button data-prod-sub="queue" class="px-3 py-1.5 rounded-md text-xs font-semibold ${sub === 'queue' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}">Role Queue &amp; Call Sheet</button>
          </div>
        </div>
        <div id="prod-sub-root"></div>
      </div>
    `;

    root.querySelectorAll('[data-prod-sub]').forEach(btn => {
      btn.onclick = () => {
        state.prefs.prodSubView = btn.dataset.prodSub;
        savePrefs();
        renderProductionView(root);
      };
    });

    const subRoot = document.getElementById('prod-sub-root');
    if (sub === 'kanban') renderProdKanban(subRoot);
    else if (sub === 'calendar') renderProdCalendar(subRoot);
    else renderProdQueueAndCallSheet(subRoot);
  }

  function renderProdKanban(container) {
    const stages = (state.data.config.enums.Production_Stages || []).filter(s => s !== '00_Spontaneous_Note' && s !== '99_Killed');
    const assets = (state.data.content || []).filter(a => a.Client_ID === state.prefs.selectedClientId && (!state.prefs.selectedCampaignId || a.Campaign_ID === state.prefs.selectedCampaignId));

    container.innerHTML = `
      <div class="flex gap-3 overflow-x-auto pb-4">
        ${stages.map(stage => {
          const cards = assets.filter(a => a.Current_Stage === stage);
          return `
            <div class="kanban-col flex-shrink-0 bg-slate-100 rounded-xl border border-slate-200 p-2.5 flex flex-col gap-2" data-stage="${esc(stage)}">
              <div class="flex items-center justify-between px-1 py-1">
                <span class="text-xs font-bold text-slate-800">${esc(stage)}</span>
                <span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">${cards.length}</span>
              </div>
              <div class="space-y-2 min-h-[120px]">
                ${cards.map(a => {
                  const slaBreached = String(a.SLA_Status || '').includes('BREACHED');
                  const oos = a.Scope_Alert === 'OUT OF SCOPE';
                  return `
                    <div draggable="true" data-asset-id="${esc(a.Asset_ID)}" class="kanban-card bg-white rounded-lg border border-slate-200 p-3 shadow-sm hover:border-teal-500 transition space-y-2">
                      <div class="flex items-center justify-between">
                        <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white">${esc(a.Asset_ID)}</span>
                        <span class="text-[10px] font-semibold text-slate-500">${esc(a.Channel)}</span>
                      </div>
                      <div class="text-xs font-bold text-slate-900 leading-snug">${esc(a.Working_Title)}</div>
                      <div class="flex flex-wrap gap-1 text-[10px] font-semibold">
                        <span class="px-1.5 py-0.5 rounded ${a['Brief_Ready?'] ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${a['Brief_Ready?'] ? 'Brief OK' : 'Locked'}</span>
                        ${a.Internal_QA_Pass ? '<span class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">QA Pass</span>' : ''}
                        ${oos ? '<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">OUT OF SCOPE</span>' : ''}
                        ${slaBreached ? '<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">SLA BREACH</span>' : ''}
                      </div>
                      ${a.Scheduled_Date ? `<div class="text-[10px] text-slate-500">Publish: ${esc(a.Scheduled_Date)}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    let draggedId = null;
    container.querySelectorAll('.kanban-card').forEach(card => {
      card.onclick = () => openAssetDrawer(card.dataset.assetId);
      card.addEventListener('dragstart', e => {
        draggedId = card.dataset.assetId;
        e.dataTransfer.effectAllowed = 'move';
      });
    });

    container.querySelectorAll('.kanban-col').forEach(col => {
      col.addEventListener('dragover', e => {
        e.preventDefault();
        col.classList.add('drag-over');
      });
      col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
      col.addEventListener('drop', async e => {
        e.preventDefault();
        col.classList.remove('drag-over');
        if (!draggedId) return;
        const targetStage = col.dataset.stage;
        await apiPost('updateAsset', { assetId: draggedId, fields: { Current_Stage: targetStage } });
        toast(`Moved ${draggedId} -> ${targetStage}`, 'success');
      });
    });
  }

  function renderProdCalendar(container) {
    const [yr, mo] = (state.prefs.calendarMonth || '2026-12').split('-').map(Number);
    const firstDay = new Date(yr, mo - 1, 1);
    const monthLabel = firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const gridStart = new Date(yr, mo - 1, 1 - startOffset);
    const scope = state.prefs.calendarScope || 'single';

    const activeClientIds = new Set(getActiveClients().map(c => c.Client_ID));
    const events = (state.data.config.events || []).filter(ev => scope === 'all' ? (activeClientIds.has(ev.Client_ID) || ev.Client_ID === 'ALL') : (ev.Client_ID === state.prefs.selectedClientId || ev.Client_ID === 'ALL'));
    const assets = (state.data.content || []).filter(a => a.Current_Stage !== '99_Killed' && (scope === 'all' ? activeClientIds.has(a.Client_ID) : a.Client_ID === state.prefs.selectedClientId));

    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const inMonth = d.getMonth() === (mo - 1);
      const dayEvents = events.filter(ev => ev.Event_Date === iso);
      const dayAssets = assets.filter(a => a.Scheduled_Date === iso);
      cells.push({ d, iso, inMonth, dayEvents, dayAssets });
    }

    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-4 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <button id="cal-prev" class="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold">&lt;</button>
            <span class="text-sm font-extrabold text-slate-900 min-w-[140px] text-center">${esc(monthLabel)}</span>
            <button id="cal-next" class="px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold">&gt;</button>
          </div>
          <div class="flex items-center gap-2 text-xs">
            <button id="cal-scope-single" class="px-3 py-1 rounded-lg font-semibold ${scope === 'single' ? 'bg-teal-600 text-white' : 'bg-white border border-slate-300 text-slate-700'}">Single Client</button>
            <button id="cal-scope-all" class="px-3 py-1 rounded-lg font-semibold ${scope === 'all' ? 'bg-teal-600 text-white' : 'bg-white border border-slate-300 text-slate-700'}">All Active Clients</button>
          </div>
        </div>
        <div class="grid grid-cols-7 bg-slate-100 border-b border-slate-200 text-center text-[11px] font-bold text-slate-600 py-2">
          <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div>
        </div>
        <div class="grid grid-cols-7 divide-x divide-y divide-slate-200">
          ${cells.map(c => `
            <div class="cal-cell p-2 ${c.inMonth ? 'bg-white' : 'bg-slate-50/70'} flex flex-col gap-1">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold ${c.inMonth ? 'text-slate-800' : 'text-slate-400'}">${c.d.getDate()}</span>
                ${c.dayAssets.length ? `<span class="text-[10px] font-semibold text-slate-400">${c.dayAssets.length} post(s)</span>` : ''}
              </div>
              ${c.dayEvents.map(ev => `
                <div class="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-950 text-[10px] font-bold truncate" title="${esc(ev.Location_Notes)}">★ ${esc(ev.Event_Title)}</div>
              `).join('')}
              ${c.dayAssets.map(a => {
                const pub = a.Current_Stage === '11_Published';
                return `
                  <button data-cal-asset="${esc(a.Asset_ID)}" class="text-left w-full px-1.5 py-1 rounded text-[10px] font-semibold truncate border ${pub ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-blue-50 border-blue-200 text-blue-900'} hover:opacity-80">
                    • [${esc(a.Asset_ID)}] ${esc(a.Working_Title)}
                  </button>
                `;
              }).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('cal-prev').onclick = () => {
      const d = new Date(yr, mo - 2, 1);
      state.prefs.calendarMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      savePrefs();
      renderProdCalendar(container);
    };
    document.getElementById('cal-next').onclick = () => {
      const d = new Date(yr, mo, 1);
      state.prefs.calendarMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      savePrefs();
      renderProdCalendar(container);
    };
    document.getElementById('cal-scope-single').onclick = () => {
      state.prefs.calendarScope = 'single';
      savePrefs();
      renderProdCalendar(container);
    };
    document.getElementById('cal-scope-all').onclick = () => {
      state.prefs.calendarScope = 'all';
      savePrefs();
      renderProdCalendar(container);
    };
    container.querySelectorAll('[data-cal-asset]').forEach(btn => {
      btn.onclick = () => openAssetDrawer(btn.dataset.calAsset);
    });
  }

  function renderProdQueueAndCallSheet(container) {
    const member = (state.data.config.team || []).find(m => m.Member_ID === state.prefs.selectedMemberId) || {};
    const isManager = member.Primary_Role === 'PM' || member.Primary_Role === 'Account Lead';
    const myAssets = (state.data.content || []).filter(a => {
      if (a.Current_Stage === '99_Killed' || a.Current_Stage === '11_Published') return false;
      if (isManager) return true;
      return a.Strategist_ID === member.Member_ID || a.Talent_ID === member.Member_ID || a.Editor_ID === member.Member_ID;
    });
    const readyList = myAssets.filter(a => a['Brief_Ready?']);
    const blockedList = myAssets.filter(a => !a['Brief_Ready?']);

    const events = (state.data.config.events || []).filter(ev => ev.Event_Type === 'Batch Shoot Day' || ev.Event_ID);
    const batchId = state.prefs.selectedShootBatchId || (events[0] ? events[0].Event_ID : '');
    const shootAssets = (state.data.content || [])
      .filter(a => a.Shoot_Batch_ID === batchId && a.Current_Stage !== '99_Killed')
      .sort((a, b) => String(a.Location_Set_Tag || '').localeCompare(String(b.Location_Set_Tag || '')) || String(a.Talent_ID || '').localeCompare(String(b.Talent_ID || '')));

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="space-y-4 no-print">
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-4 py-3 bg-emerald-50 border-b border-emerald-200 flex justify-between items-center">
              <h3 class="text-xs font-extrabold text-emerald-900">MY READY ACTION QUEUE — ${esc(member.Member_Name || '')} (${esc(member.Primary_Role || '')})</h3>
              <span class="text-xs font-bold text-emerald-800">${readyList.length} Ready</span>
            </div>
            <div class="divide-y divide-slate-100">
              ${readyList.length ? readyList.map(a => `
                <div data-q-asset="${esc(a.Asset_ID)}" class="px-4 py-2.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer text-xs">
                  <div>
                    <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-white">${esc(a.Asset_ID)}</span>
                    <span class="font-bold text-slate-900 ml-1.5">${esc(a.Working_Title)}</span>
                    <div class="text-[11px] text-slate-500 mt-0.5">${esc(a.Channel)} · ${esc(a.Standard_Filename)}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold">${esc(a.Current_Stage)}</span>
                </div>
              `).join('') : '<div class="p-4 text-xs text-slate-400">No ready tasks assigned</div>'}
            </div>
          </div>

          <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-4 py-3 bg-amber-50 border-b border-amber-200 flex justify-between items-center">
              <h3 class="text-xs font-extrabold text-amber-900">BLOCKED ITEMS (Brief_Ready? = FALSE)</h3>
              <span class="text-xs font-bold text-amber-800">${blockedList.length} Blocked</span>
            </div>
            <div class="divide-y divide-slate-100">
              ${blockedList.length ? blockedList.map(a => `
                <div data-q-asset="${esc(a.Asset_ID)}" class="px-4 py-2.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer text-xs">
                  <div><span class="font-mono font-bold">${esc(a.Asset_ID)}</span> — ${esc(a.Working_Title)}</div>
                  <span class="text-rose-700 font-semibold">${esc(a.Input_Dependency)}</span>
                </div>
              `).join('') : '<div class="p-4 text-xs text-emerald-700 font-semibold">0 blocked items — all assigned briefs ready!</div>'}
            </div>
          </div>
        </div>

        <!-- Batch Shoot Call Sheet (Grouped by Location_Set_Tag -> Talent_ID) -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-xs font-extrabold uppercase tracking-wider">Batch Shoot Day Call Sheet</h3>
              <div class="text-[11px] text-slate-300">Sorted by Location_Set_Tag → Talent_ID</div>
            </div>
            <div class="flex items-center gap-2 no-print">
              <select id="sel-shoot-batch" class="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white">
                ${events.map(ev => `<option value="${esc(ev.Event_ID)}" ${ev.Event_ID === batchId ? 'selected' : ''}>${esc(ev.Event_ID)} — ${esc(ev.Event_Title)}</option>`).join('')}
              </select>
              <button onclick="window.print()" class="px-2.5 py-1 rounded bg-teal-500 text-slate-950 font-bold text-xs hover:bg-teal-400">Print</button>
            </div>
          </div>
          <div class="p-4 space-y-3">
            ${shootAssets.length ? shootAssets.map(a => `
              <div data-q-asset="${esc(a.Asset_ID)}" class="call-sheet-group border border-slate-200 rounded-lg p-3 hover:border-teal-500 cursor-pointer text-xs space-y-1">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-teal-800">📍 ${esc(a.Location_Set_Tag || 'Unassigned Set')} · Talent: ${esc(a.Talent_ID || 'TBD')}</span>
                  <span class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">${esc(a.Asset_ID)}</span>
                </div>
                <div class="font-bold text-slate-900">${esc(a.Working_Title)}</div>
                <div class="text-slate-600"><strong>0–3s Hook:</strong> ${esc(a.Hook_3Sec)}</div>
                <div class="text-slate-500"><strong>Visuals:</strong> ${esc(a.Shot_List_Visuals)}</div>
              </div>
            `).join('') : '<div class="text-xs text-slate-400 text-center py-6">No assets assigned to this shoot batch.</div>'}
          </div>
        </div>
      </div>
    `;

    document.getElementById('sel-shoot-batch').onchange = (e) => {
      state.prefs.selectedShootBatchId = e.target.value;
      savePrefs();
      renderProdQueueAndCallSheet(container);
    };
    container.querySelectorAll('[data-q-asset]').forEach(el => {
      el.onclick = () => openAssetDrawer(el.dataset.qAsset);
    });
  }

  // ==========================================================================
  // ROUTER & INITIALIZATION
  // ==========================================================================
  function renderCurrentView() {
    const root = document.getElementById('view-root');
    if (!root) return;
    const view = state.prefs.activeView || 'executive';

    document.querySelectorAll('#sidebar-nav .nav-btn').forEach(btn => {
      const active = btn.dataset.view === view;
      btn.className = `nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition ${active ? 'nav-btn-active' : 'nav-btn-inactive'}`;
    });

    if (view === 'executive') renderExecutiveView(root);
    else if (view === 'production') renderProductionView(root);
    else if (state.views[view]) state.views[view](root);
    else root.innerHTML = `<div class="p-8 text-center text-sm text-slate-500">Loading view "${esc(view)}"...</div>`;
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
      btn.onclick = () => {
        state.prefs.activeView = btn.dataset.view;
        savePrefs();
        renderCurrentView();
      };
    });

    document.getElementById('global-client-select').onchange = (e) => {
      state.prefs.selectedClientId = e.target.value;
      ensureValidSelectors();
      populateTopSelectors();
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

    document.getElementById('btn-refresh-sync').onclick = syncFromServer;
    document.getElementById('btn-quick-capture').onclick = openQuickCaptureModal;
    document.getElementById('btn-open-settings').onclick = openSettingsModal;
    document.getElementById('btn-open-sop').onclick = openSopModal;
    document.getElementById('asset-drawer-backdrop').onclick = closeAssetDrawer;

    renderCurrentView();
    if (!state.prefs.demoMode && state.prefs.apiUrl) {
      syncFromServer();
    }
  }

  window.App = {
    state,
    init,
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
    toast,
    esc,
    fmtNum,
    fmtPct,
    getActiveClients,
    getClientById,
    getCampaignsForClient,
    getCampaignById,
    getActiveTeam,
    registerView: (name, fn) => { state.views[name] = fn; }
  };
})();
