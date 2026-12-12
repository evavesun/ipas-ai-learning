(function(root){'use strict';const topics=[
  {
    "id": "business-alignment",
    "title": "Business Alignment｜商業目標對齊",
    "course": "B02",
    "skill": "2.1.1、2.1.4；2.2.1–2.2.3",
    "tags": "Business Alignment、KPI、Baseline、Uplift、ROI、策略一致性",
    "question": "AIB 的 Business alignment 是說什麼？",
    "summary": "由商業目標辨識問題、AI 情境、所需能力、基準 KPI、增量效益。選擇最適工具而非為 AI 而 AI；技術分數不代表商業價值。",
    "formula": "ROI=(增量效益−成本)/成本；增量效果=實驗組結果−對照組結果（隨機實驗等適當設計）",
    "flow": [
      "商業目標",
      "業務問題",
      "AI use case",
      "技術／規則",
      "基準 KPI",
      "驗證商業效益"
    ],
    "sections": [
      [
        "Why：先有業務目標",
        "企業希望增加收益、降低成本、改善體驗或降低風險，先定義目標與問題，再選擇技術。假設百貨會員營收成長：消費會員數不足→潛客轉換；回訪不足→流失預測；客單價低→跨櫃推薦。資料、行動與衡量須一起定義。"
      ],
      [
        "How：從 KPI 到行動",
        "商業目標→價值驅動因子→問題假設→候選方案→基準與控制組→增量毛利、淨效益、ROI。五項實務檢查：策略一致性、商業價值、可行性、可衡量性、永續性。"
      ],
      [
        "不一定要 AI",
        "點數到期前 30 天提醒可用規則；預測誰會流失用 ML；產生文案用 GenAI；估計優惠造成的增量回訪用 Uplift；Agent 負責有界限的協調與執行。預測購買不等於促銷造成購買。"
      ],
      [
        "例題：模型分數與投資效益",
        "模型 A：F1=0.95，年度增量毛利60萬、成本100萬，ROI=(60−100)/100=−40%。模型 B：F1=0.85，毛利180萬、成本60萬，ROI=200%。在風險與其他條件相近時 B 更有吸引力。不能用 F1 單獨決定專案。"
      ],
      [
        "延伸",
        "KPI Tree、Balanced Scorecard、Strategic Alignment Model、Benefits Realization Management；先用 Value Driver Tree 拆解價值，再評估方案。"
      ]
    ],
    "labs": [
      "alignment"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/benefits-management.html"
    ],
    "quiz": [
      {
        "question": "A retail company wants to improve customer retention. What should an AI business strategist do FIRST to ensure business alignment?",
        "options": [
          "Select the most accurate machine learning model.",
          "Define retention objectives, identify business drivers, and establish baseline KPIs.",
          "Deploy a generative AI chatbot to improve engagement.",
          "Collect as much customer data as possible before defining the use case."
        ],
        "answer": [
          1
        ],
        "explanation": "先說清楚要留住哪些顧客、怎麼衡量以及現況如何，才能選擇方案。高準確率、聊天機器人或更多資料都無法先回答這些問題。",
        "zh": "零售公司想提高顧客留存率。為了使 AI 與商業目標對齊，策略師首先該做什麼？",
        "optionsZh": [
          "選擇最準確的機器學習模型。",
          "定義留存目標、找出業務驅動因素並建立 KPI 基準。",
          "部署生成式 AI 聊天機器人以提高互動。",
          "在定義應用情境前，盡量蒐集更多顧客資料。"
        ]
      }
    ]
  },
  {
    "id": "value-driver-tree",
    "title": "Value Driver Tree｜價值驅動樹",
    "course": "B03",
    "skill": "2.2.1–2.2.3（延伸）",
    "tags": "VDT、KPI Tree、Sensitivity Analysis、What-if、ROI、因果迴路",
    "question": "Value Driver Tree 是什麼？",
    "summary": "把企業價值逐層分解為財務指標、營運驅動因子與可採取的行動；用數學關係做情境與敏感度分析，但不能證明因果。",
    "formula": "會員營收=會員數×月消費活躍率×活躍會員平均消費頻率×平均客單價；ROI=(增量毛利−成本)/成本",
    "flow": [
      "企業利潤",
      "營收與成本",
      "會員與非會員營收",
      "消費會員數 × 頻率 × 客單價",
      "新客招募／喚醒／跨櫃推薦"
    ],
    "sections": [
      [
        "四層拆解",
        "L1 企業價值（利潤）；L2 財務指標（營收、成本）；L3 Value Drivers（消費會員數、頻率、客單）；L4 Operational Levers（招募、回訪、聯購）。零售銷售口徑不等於百貨租金／抽成收入，須依商業模式調整。"
      ],
      [
        "數學例題",
        "100,000 會員×30%活躍率×2次×1,000元=每月6,000萬。活躍率30%→35%增加1,000萬；頻率2→2.2增加600萬；客單1,000→1,100增加600萬；會員10萬→10.5萬增加300萬。此為其他條件不變的假設，任一乘數相對增加10%都使營收增加10%。"
      ],
      [
        "從營收到利潤",
        "假設增量毛利率30%，上述四策略的毛利為300、180、180、90萬，成本200、60、50、100萬，ROI分別50%、200%、260%、−10%。營收增量最高不等於 ROI 最高，還要看成本、風險、時間、規模。"
      ],
      [
        "AI 應用對照",
        "未首購→瀏覽／註冊特徵→轉換傾向模型→首購旅程→增量首購率；會員失活→RFM／點數→流失預測→喚醒→增量回訪；跨櫃不足→交易／偏好→推薦與 Uplift→增量客單／毛利。生成式 AI 可降低行銷製作成本，Agent 可減少分析時間。"
      ],
      [
        "與其他方法的界線",
        "KPI Tree 管衡量；Issue Tree 拆問題；Causal Loop Diagram 描述回饋（營收→投入→活躍→營收）；敏感度分析改變參數；Uplift 與實驗驗證行動因果。VDT 是會計／業務關係與假設，不會自動證明因果；需考慮季節、交互作用與優惠侵蝕毛利。"
      ],
      [
        "延伸",
        "Value-Based Management、Valuation、Sensitivity Analysis、Root Cause Analysis、BRM。"
      ]
    ],
    "labs": [
      "vdt"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/what-is-value-based-management",
      "https://help.sap.com/docs/SAP_ANALYTICS_CLOUD"
    ],
    "quiz": [
      {
        "question": "A retailer wants to increase profitability through AI. What is the PRIMARY purpose of creating a value driver tree?",
        "options": [
          "Identify the most advanced AI models available.",
          "Link business outcomes to measurable operational drivers.",
          "Replace financial forecasting with machine learning.",
          "Maximize the number of AI use cases."
        ],
        "answer": [
          1
        ],
        "explanation": "把獲利拆成營收和成本，再拆到活躍率、客單價等可量測變數，就能定位改善點。",
        "zh": "零售商想透過 AI 改善獲利。建立價值驅動樹的首要目的是什麼？",
        "optionsZh": [
          "找出最先進的 AI 模型。",
          "將商業成果連到可衡量的營運驅動因子。",
          "以機器學習取代財務預測。",
          "盡可能增加 AI 應用情境的數量。"
        ]
      },
      {
        "question": "Two AI initiatives generate different levels of incremental revenue. How should a strategist prioritize them?",
        "options": [
          "Select the initiative with the highest revenue uplift.",
          "Select the initiative with the highest model accuracy.",
          "Compare expected business value, costs, feasibility, and risks.",
          "Select the initiative with the largest available dataset."
        ],
        "answer": [
          2
        ],
        "explanation": "較高的增量營收可能伴隨更高的成本。把增量毛利、投入及風險放在同一期間比較才能判斷優先順序。",
        "zh": "兩項 AI 專案可帶來不同的增量營收。策略師該如何排序？",
        "optionsZh": [
          "選擇增量營收最高的專案。",
          "選擇模型準確率最高的專案。",
          "比較預期商業價值、成本、可行性及風險。",
          "選擇可用資料量最大的專案。"
        ]
      },
      {
        "question": "A value driver tree suggests that personalized recommendations could increase average basket size. What should the strategist do to validate this assumption?",
        "options": [
          "Assume the relationship is causal because it appears in the tree.",
          "Measure model accuracy only.",
          "Increase the number of recommendation messages.",
          "Conduct a controlled experiment and measure incremental business outcomes."
        ],
        "answer": [
          3
        ],
        "explanation": "適當分組後比較客單價與毛利，可估計推薦造成的增量。價值樹中的關係本身只是一項待驗證假設。",
        "zh": "價值驅動樹指出個人化推薦可能提高平均客單價。策略師應如何驗證這項假設？",
        "optionsZh": [
          "因為關係出現在樹上，所以假設有因果關係。",
          "只衡量模型準確率。",
          "增加推薦訊息的數量。",
          "進行有對照組的實驗並衡量增量商業成果。"
        ]
      }
    ]
  },
  {
    "id": "portfolio-prioritization",
    "title": "Portfolio Prioritization｜投資組合優先排序",
    "course": "B02",
    "skill": "2.1.3",
    "tags": "Portfolio、Value Feasibility Matrix、Weighted Scoring、Enabler、Opportunity Cost、70–20–10、Sunk Cost",
    "question": "AIB 的 Portfolio prioritization｜投資組合內容是什麼？",
    "summary": "在價值、可行性、永續性、策略一致性下評估候選專案；排序不能取代資源配置，需考慮依賴、共用能力、時間及風險。",
    "formula": "Sᵢ=Σwⱼsᵢⱼ；ROI=(效益−成本)/成本；Σwⱼ=1",
    "flow": [
      "Business Alignment",
      "Value Driver Tree",
      "Use case identification",
      "Portfolio prioritization",
      "Benefits realization"
    ],
    "sections": [
      [
        "四準則與四象限",
        "Business Value、Feasibility、Sustainability、Strategic Alignment。高價值高可行=Quick Wins；高價值低可行=Strategic Bets（補基礎能力／分階段）；低價值高可行=低優先；低低=避免或停止。象限取決於企業資料與策略。"
      ],
      [
        "加權評分",
        "例權重40%、25%、20%、15%，流失預測5、4、5、4：5×0.4+4×0.25+5×0.2+4×0.15=4.60。不是官方權重。評分前要定義尺度，避免重複計算。"
      ],
      [
        "排序不等於組合",
        "資源限制、專案依賴、機會成本、風險分散、Time to Value、共用能力。資料中台可能直接收益低卻解鎖流失、推薦與 Agent；不能重複計入同一收益。"
      ],
      [
        "平衡創新",
        "Core/Adjacent/Transformational 70/20/10 是示意，不是 AWS 規定。短期核心（分群、素材）、鄰近創新（NBA、招商）、轉型（自主 Agent）。成熟度、資源與市場變化會改變比例。"
      ],
      [
        "動態管理",
        "Scale、Pause、Terminate 基於未來價值、可行性、永續性和策略。沉沒成本（已不可回收）不是繼續投資的理由。延伸：RICE、WSJF、Stage-Gate、Real Options、Innovation Ambition Matrix、MCDA、背包問題。"
      ]
    ],
    "labs": [
      "quadrant",
      "prioritize",
      "allocation"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/portfolio-management.html",
      "https://analysisfunction.civilservice.gov.uk/policy-store/an-introductory-guide-to-mcda/"
    ],
    "quiz": [
      {
        "question": "An AI initiative has demonstrated high business value during a pilot. However, its operating costs are expected to exceed its benefits when deployed across the enterprise. What should the strategist do NEXT?",
        "options": [
          "Scale the initiative because the pilot was successful.",
          "Pause expansion and evaluate ways to improve economic sustainability.",
          "Continue deployment because significant resources have already been invested.",
          "Prioritize the initiative based on its technical performance."
        ],
        "answer": [
          1
        ],
        "explanation": "用規模化用量重估單位成本和實現效益，再測試可行的降本方法。既有投入是沉沒成本。",
        "zh": "某 AI 專案在試點展現高商業價值，但預期全企業導入後，營運成本會超過效益。策略師下一步該做什麼？",
        "optionsZh": [
          "試點既已成功，直接擴大。",
          "暫停擴展並評估如何改善經濟永續性。",
          "因為已投入大量資源，所以持續部署。",
          "按技術表現給予高優先順序。"
        ]
      },
      {
        "question": "A retailer identifies a high-value recommendation use case, but its customer data is fragmented across multiple systems. What is the MOST appropriate portfolio decision?",
        "options": [
          "Terminate the recommendation initiative permanently.",
          "Deploy the recommendation model using only available data without further assessment.",
          "Prioritize enabling data capabilities and implement the recommendation initiative in phases.",
          "Invest exclusively in low-value initiatives with high feasibility."
        ],
        "answer": [
          2
        ],
        "explanation": "資料整合是推薦的前置條件。先驗證整合可行性，再由小範圍測試推進，保留高價值機會。",
        "zh": "零售商找到一個高價值的推薦情境，但顧客資料分散在多個系統。最適當的投資組合決策為何？",
        "optionsZh": [
          "永久終止推薦專案。",
          "不再評估，僅用現有資料部署推薦模型。",
          "優先建設所需資料能力，分階段導入推薦。",
          "只投資高可行性、低價值的專案。"
        ]
      },
      {
        "question": "An organization has limited AI investment resources. Which TWO factors should be considered when constructing an AI portfolio? (Select TWO.)",
        "options": [
          "The amount already spent on each initiative.",
          "Expected business value and strategic alignment.",
          "The popularity of each AI technology.",
          "Resource constraints and dependencies across initiatives.",
          "The number of AI models included in each solution."
        ],
        "answer": [
          1,
          3
        ],
        "explanation": "先用策略和價值篩選，再將預算、人力與依賴寫入組合限制。沉沒成本、熱門度與模型數量無法替代這些條件。",
        "zh": "組織的 AI 投資資源有限。建構投資組合時應考慮哪兩項因素？（選兩項）",
        "optionsZh": [
          "各專案已花費的金額。",
          "預期商業價值與策略一致性。",
          "各 AI 技術的熱門程度。",
          "資源限制與專案之間的相依性。",
          "各方案包含的 AI 模型數量。"
        ]
      }
    ]
  },
  {
    "id": "mcda",
    "title": "MCDA｜多準則決策分析",
    "course": "B02",
    "skill": "2.1.3（顧問延伸；演算法非必背）",
    "tags": "MCDA、MADM、MODM、WSM、AHP、TOPSIS、CR、Swing Weighting、Rank Reversal、敏感度",
    "question": "我想繼續研究 MCDA。",
    "summary": "多準則決策以明確準則、權重、價值尺度與可行條件比較方案；WSM 加總，AHP 兩兩比較，TOPSIS 以理想解距離排序。",
    "formula": "WSM=Σwⱼxᵢⱼ；AHP gᵢ=(Πaᵢⱼ)^(1/n), wᵢ=gᵢ/Σg；CI=(λmax−n)/(n−1), CR=CI/RI；TOPSIS Cᵢ=D⁻/(D⁺+D⁻)",
    "flow": [
      "決策目標",
      "硬性限制",
      "決策矩陣",
      "權重與價值尺度",
      "WSM / AHP / TOPSIS",
      "敏感度與人工決策"
    ],
    "sections": [
      [
        "方法體系",
        "MADM：比較離散候選（WSM、AHP、TOPSIS、ELECTRE、PROMETHEE）；MODM：在限制下尋找解（Goal Programming、Pareto Optimization、多目標 LP）。WSM 是補償型方法，強制合規不可被高分抵銷。"
      ],
      [
        "決策矩陣與 WSM",
        "依序商業價值、技術可行性、策略一致性、永續性；A流失[5,3,5,4]，B素材[3,5,3,5]，C推薦[4,4,5,5]。權重[40,25,20,15]%，A=2+0.75+1+0.6=4.35，B=3.80，C=4.35。A/C 並列但優勢不同。"
      ],
      [
        "AHP：兩兩比較",
        "比較商業價值、可行性、永續性；Saaty 1、3、5、7、9 與中間值2、4、6、8，反向取倒數。矩陣 [[1,3,5],[1/3,1,2],[1/5,1/2,1]]，幾何平均為2.466、0.874、0.464，正規化約64.83%、22.97%、12.20%。主特徵向量也是常用方法。"
      ],
      [
        "AHP：一致性",
        "λmax 可由 (Aw)ᵢ/wᵢ 的平均估計，CI=(λmax−n)/(n−1)，CR=CI/RI，n=3 時 RI=0.58。常以 CR≤0.1 為參考門檻；一致不等於正確。若 A>B、B>C 卻 C>A，重新討論。完整 AHP 可對各準則下方案再兩兩比較。"
      ],
      [
        "TOPSIS：步驟",
        "向量正規化 rᵢⱼ=xᵢⱼ/√Σᵢxᵢⱼ²；加權 vᵢⱼ=wⱼrᵢⱼ；PIS A⁺=各準則最佳，NIS A⁻=最差；成本型方向反轉。D⁺=√Σ(v−A⁺)²，D⁻=√Σ(v−A⁻)²，C=D⁻/(D⁺+D⁻)。同矩陣 WSM 並列時 TOPSIS 可有不同排序，實驗以公式重算。加入／移除候選可能 Rank Reversal。"
      ],
      [
        "敏感度與權重",
        "固定其餘權重比例25:20:15，商業價值權重40%是 A/C 排序交點。35–45%不確定時應報告排序敏感，不假裝有唯一答案。Swing Weighting 評估從最差到最佳的改善價值，而不只問哪個因素重要。"
      ],
      [
        "避免五個陷阱",
        "營收、利潤、ROI 重複計入；1–5分評分規準不清；忽視準則改善幅度；允許重大風險被補償；把排序當資源配置。技術可行性可定義5=資料、人力、技術成熟，3=需一定開發，1=缺核心條件。"
      ],
      [
        "零售顧問應用",
        "招商（租金、坪效、人流、品牌契合）、選址（消費力、競爭、租金、交通）、NBA（CLV、優惠成本、接觸疲勞）、行銷活動、產品 Roadmap。數據基礎→預測／因果估計→MCDA→人工審查／執行→回饋。預測不等於決策，組合最佳化另處理資源限制。"
      ],
      [
        "延伸",
        "Smart Choices；Value-Focused Thinking；Hwang & Yoon, Multiple Attribute Decision Making；Decision Theory、MAUT、Pareto、Robust Decision Making。"
      ]
    ],
    "labs": [
      "ahp",
      "mcda",
      "sensitivity"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://analysisfunction.civilservice.gov.uk/policy-store/an-introductory-guide-to-mcda/",
      "https://www.gov.uk/government/publications/multi-criteria-analysis-manual-for-making-government-policy"
    ],
    "quiz": [
      {
        "question": "An organization is evaluating several AI initiatives. Different departments disagree on the relative importance of business value, feasibility, and sustainability. Which approach BEST supports structured consensus building?",
        "options": [
          "Select the initiative with the highest projected revenue.",
          "Use pairwise comparisons to derive criteria weights and examine consistency.",
          "Assign equal weights without consulting stakeholders.",
          "Prioritize the initiative with the highest technical maturity."
        ],
        "answer": [
          1
        ],
        "explanation": "AHP 讓各方說明準則間的權衡，CR 可以找出互相衝突的判斷。即使 CR 合格，仍要查核評分證據。",
        "zh": "組織正在評估多項 AI 專案，各部門對商業價值、可行性與永續性的相對重要性有分歧。哪種方式最能支援有結構的共識形成？",
        "optionsZh": [
          "選擇預測營收最高的專案。",
          "透過兩兩比較推導準則權重，並檢查一致性。",
          "跳過利害關係人諮詢，直接採等權重。",
          "優先選擇技術成熟度最高的專案。"
        ]
      },
      {
        "question": "An AI initiative receives the highest weighted score but fails a mandatory data privacy requirement. What should the strategist do?",
        "options": [
          "Approve it because its overall score is highest.",
          "Increase the business value weighting.",
          "Pause or exclude the initiative until mandatory requirements are satisfied.",
          "Average its score with another initiative."
        ],
        "answer": [
          2
        ],
        "explanation": "先過隱私與合規門檻才納入排序。提高權重或平均分數都無法消除具體違規。",
        "zh": "某 AI 專案加權總分最高，卻無法滿足強制資料隱私要求。策略師應如何處理？",
        "optionsZh": [
          "因為總分最高而核准。",
          "提高商業價值權重。",
          "暫停或排除該專案，直到符合強制要求。",
          "與另一項專案的分數取平均。"
        ]
      },
      {
        "question": "Two AI initiatives frequently exchange ranking positions when criteria weights change slightly. What does this indicate?",
        "options": [
          "The decision is sensitive to weighting assumptions.",
          "Both initiatives should be terminated.",
          "The scoring model proves that both initiatives have identical business value.",
          "The highest initial ranking is always correct."
        ],
        "answer": [
          0
        ],
        "explanation": "名次反轉表示排序對權重變動敏感。找出交叉點並檢查合理的權重區間，有助判斷排名是否穩健。",
        "zh": "準則權重略微調整時，兩項 AI 專案經常互換名次。這表示什麼？",
        "optionsZh": [
          "決策對權重假設敏感。",
          "應終止兩個專案。",
          "模型證明它們具有完全相同的商業價值。",
          "原始排名較高者一定正確。"
        ]
      },
      {
        "question": "An enterprise wants to improve AI portfolio decisions using MCDA. Which TWO practices are most appropriate? (Select TWO.)",
        "options": [
          "Treat mandatory compliance requirements as optional preferences.",
          "Define measurable scoring criteria and evidence requirements.",
          "Use only previously incurred development costs.",
          "Conduct sensitivity analysis on uncertain scores and weights.",
          "Assume that the highest-ranked projects always form the optimal portfolio."
        ],
        "answer": [
          1,
          3
        ],
        "explanation": "評分規準讓各部門能用同一尺度比較，敏感度分析則揭露結論依賴哪些假設。組合決策仍須另查預算和相依性。",
        "zh": "企業想用 MCDA 改善 AI 投資組合決策。哪兩種做法最適當？（選兩項）",
        "optionsZh": [
          "將強制合規要求當作可選偏好。",
          "定義可衡量的評分準則和證據要求。",
          "只使用已發生的開發成本。",
          "對不確定的評分和權重進行敏感度分析。",
          "假設排名最高的專案必然構成最佳組合。"
        ]
      },
      {
        "question": "Which statement BEST describes the relationship between machine learning and MCDA?",
        "options": [
          "MCDA automatically learns the best business strategy from historical data.",
          "Machine learning eliminates the need for stakeholder preferences.",
          "Both methods always produce identical recommendations.",
          "Machine learning can estimate outcomes, while MCDA evaluates alternatives against multiple decision criteria."
        ],
        "answer": [
          3
        ],
        "explanation": "模型可預測需求、利潤或風險，決策者再明定如何衡量與取捨這些結果。",
        "zh": "哪項敘述最能描述機器學習與 MCDA 的關係？",
        "optionsZh": [
          "MCDA 會從歷史資料自動學出最佳商業策略。",
          "機器學習使利害關係人偏好不再重要。",
          "兩種方法必然得出相同建議。",
          "機器學習可估計結果，MCDA 可依多項決策準則評估方案。"
        ]
      }
    ]
  },
  {
    "id": "pareto-optimality",
    "title": "Pareto Optimality｜帕累托最適",
    "course": "B02",
    "skill": "2.1.3（顧問延伸）",
    "tags": "Pareto Dominance、Frontier、Knee Point、Epsilon Constraint、NSGA-II、80/20、非支撐解",
    "question": "請繼續教我 Pareto Optimality。",
    "summary": "非支配解在所有可行方案中無法不犧牲其他目標而改善任何目標。先找前緣，再按偏好、門檻選擇；不能僅以單一專案支配關係排除有相依性的組合。",
    "formula": "A支配B ⇔ ∀j fⱼ(A)≥fⱼ(B) 且 ∃k fₖ(A)>fₖ(B)（均最大化）；O(n²m)；邊際效益=ΔBenefit/ΔCost",
    "flow": [
      "可行方案",
      "比較支配關係",
      "非支配集合",
      "前緣／膝點",
      "MCDA／策略偏好",
      "人工決策"
    ],
    "sections": [
      [
        "基本例題",
        "成本/年度效益（萬）：A素材50/80，B流失90/150，C推薦140/200，D Agent200/230，E客服100/120，F企劃160/160。B 支配 E，C 支配 F；A/B/C/D各有取捨。所有目標統一為最大化（成本取負）後，逐項不差且至少一項更好。非支配是相對於可行集合。"
      ],
      [
        "膝點、邊際報酬與 ROI",
        "A→B 額外成本40、效益70，比例1.75；B→C 50/50=1；C→D 60/30=0.5。A/B/C/D 淨效益30/60/60/30，ROI60%/66.7%/42.9%/15%。B與C淨效益相同，B成本更低；C可能有未納入的長期價值。膝點需尺度／演算法定義，C附近只是示意。"
      ],
      [
        "與 MCDA 結合",
        "四準則價值、可行性、策略、永續性：A[4,3,5,4]，B[2,5,3,2]，C[5,3,5,5]，C支配A但不支配B；先篩選，再對B/C按權重評分。只適用互斥可比較方案；賦能或專案依賴不能直接排除。"
      ],
      [
        "非凸前緣",
        "A=(1,5)、B=(2,2)、C=(5,1)，都非支配。WSM A=5−4w，B=2，C=1+4w，A+C=6，故至少一個≥3，B永遠非最高。這是 unsupported Pareto solution；ε限制法可找到：最大化X且Y≥2、X≤2時B可被選；更直接最大化X且Y≥2得到B。"
      ],
      [
        "搜尋方法",
        "完整枚舉、Weighted Sum、Epsilon-Constraint（例如成本≤150萬、風險≤3、工期≤6月時最大化價值）、NSGA-II/III、MOEA/D。連線只是離散前緣引導，不能假設中間點可行。"
      ],
      [
        "零售與 AI",
        "樓層招商同時最大化租金、坪效、人流、客群契合，最小化重複率、空櫃風險。收益導向[95,65,55,80]、均衡[80,80,75,85]、差異化[70,95,95,60]（收益/人流/差異/穩定）均可能合理。品牌組合要考慮互補與競爭，不只加總單一品牌分數。分類 Precision–Recall、LLM 品質–成本、RAG 完整性–延遲、Uplift 增量–優惠成本都有取捨。"
      ],
      [
        "易混淆",
        "80/20 Pareto Principle 是經驗比例，不是最適。Pareto efficiency 不保證公平、不保證每個目標都最大。先定義可行性，選擇策略仍需偏好。"
      ]
    ],
    "labs": [
      "pareto",
      "pareto-weights",
      "unsupported"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://pymoo.org/getting_started/part_3.html",
      "https://kitchingroup.cheme.cmu.edu/discopt/notebooks/tutorial_multiobjective.html"
    ],
    "quiz": [
      {
        "question": "An AI initiative costs less than another initiative and produces at least the same business value. All other evaluated criteria are equal. Which concept explains why the more expensive initiative may be excluded?",
        "options": [
          "Sunk cost analysis",
          "Pareto dominance",
          "Strategic diversification",
          "Model regularization"
        ],
        "answer": [
          1
        ],
        "explanation": "較便宜的方案在所有評估準則上至少持平，成本又嚴格更優，因此支配較昂貴的方案。",
        "zh": "某 AI 專案成本比另一項低，商業價值至少相同，其他評估準則也相等。哪個概念可以解釋為何可排除較昂貴的專案？",
        "optionsZh": [
          "沉沒成本分析。",
          "帕累托支配。",
          "策略多角化。",
          "模型正則化。"
        ]
      },
      {
        "question": "Two AI solutions are Pareto optimal. One delivers higher accuracy, while the other has lower operating costs. What should the strategist do NEXT?",
        "options": [
          "Always select the solution with higher accuracy.",
          "Remove both solutions from consideration.",
          "Evaluate stakeholder preferences and business constraints to select an appropriate trade-off.",
          "Assume that both solutions must have identical ROI."
        ],
        "answer": [
          2
        ],
        "explanation": "兩方案沒有支配關係。可先檢查必要的準確率和成本上限，再依可接受的成本與品質取捨選擇。",
        "zh": "兩個 AI 方案都屬於帕累托最適，一個較準確，另一個營運成本較低。策略師接下來該做什麼？",
        "optionsZh": [
          "一律選擇較準確的方案。",
          "將兩個方案都排除。",
          "評估利害關係人的偏好及商業限制，選擇合適的取捨。",
          "假設兩個方案的 ROI 必然相同。"
        ]
      },
      {
        "question": "Which TWO statements about Pareto optimality are correct? (Select TWO.)",
        "options": [
          "Every Pareto-optimal solution maximizes every objective simultaneously.",
          "A non-dominated solution cannot be improved in one objective without worsening another, within the feasible set.",
          "Pareto optimality guarantees fairness.",
          "Multiple Pareto-optimal solutions can exist for the same decision problem.",
          "Criteria weights must be established before identifying dominance."
        ],
        "answer": [
          1,
          3
        ],
        "explanation": "支配由各準則的方向及表現判斷，不需先加權。多個非支配解可代表不同取捨，公平仍須另行建模。",
        "zh": "關於帕累托最適，下列哪兩項正確？（選兩項）",
        "optionsZh": [
          "每個帕累托最適解都同時最大化所有目標。",
          "在可行集合中，非支配解無法改善一個目標而不使其他目標變差。",
          "帕累托最適保證公平。",
          "同一個決策問題可存在多個帕累托最適解。",
          "辨識支配前必須先訂定準則權重。"
        ]
      },
      {
        "question": "A retailer wants to select the highest-value AI initiative while ensuring that implementation costs do not exceed a fixed budget. Which approach is MOST appropriate?",
        "options": [
          "Maximize business value subject to a budget constraint.",
          "Maximize business value without considering costs.",
          "Assign zero weight to every criterion.",
          "Select the initiative with the highest sunk cost."
        ],
        "answer": [
          0
        ],
        "explanation": "先用預算排除不可行解，再在可行解中比較價值。預算在此是限制條件。",
        "zh": "零售商希望選到商業價值最高的 AI 專案，但導入成本不得超過固定預算。哪個做法最適當？",
        "optionsZh": [
          "在預算限制下最大化商業價值。",
          "不考慮成本，直接最大化商業價值。",
          "所有準則皆給零權重。",
          "選擇沉沒成本最高的專案。"
        ]
      },
      {
        "question": "An AI strategist removes a project because it is dominated on standalone cost and revenue. However, the project is a required data foundation for three other initiatives. What is the primary issue with this decision?",
        "options": [
          "Pareto dominance can never be applied to AI projects.",
          "The project must always receive the largest budget.",
          "The evaluation failed to account for dependencies and portfolio-level enabling value.",
          "The project should be selected based only on previous spending."
        ],
        "answer": [
          2
        ],
        "explanation": "需比較含前置基礎建設的完整投資組合。直接營收為零的前置專案，也可能使有價值的組合變得可行。",
        "zh": "策略師僅看單一專案的成本與營收，移除了一個受支配方案，但它是另外三個專案必要的資料基礎。此決策的主要問題為何？",
        "optionsZh": [
          "帕累托支配永遠無法應用於 AI 專案。",
          "該專案永遠應拿到最高預算。",
          "評估忽略專案相依性及其對整體組合的賦能價值。",
          "應只根據以往支出選擇該專案。"
        ]
      }
    ]
  }
];if(typeof module==='object'&&module.exports)module.exports=topics;else root.AIBResearchPart1=topics;})(globalThis);
