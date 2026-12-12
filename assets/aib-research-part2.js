(function(root){'use strict';const topics=[
  {
    "id": "utility-theory",
    "title": "Utility Theory｜效用理論",
    "course": "B02",
    "skill": "2.1.3、2.2.3（延伸）",
    "tags": "Utility、EV、EU、CE、Risk Premium、MAVT、MAUT、Prospect Theory、非線性價值函數、Jensen、Standard Gamble",
    "question": "好，繼續 Utility Theory。",
    "followups": [
      "先跟我說 Q2 的公式怎麼算。",
      "我還是看不懂，有沒有什麼更簡單的說法？",
      "那這個問題的解答是什麼？"
    ],
    "summary": "效用描述偏好而非單純金額；先將結果轉換為效用再依機率加權，反函數得到確定等價。非線性價值函數可用於 MCDA，風險與多屬性交互需另建模。",
    "formula": "EV=Σpᵢxᵢ；EU=ΣpᵢU(xᵢ)；CE=U⁻¹(EU)；RP=EV−CE；V=Σwⱼvⱼ(xⱼ)",
    "flow": [
      "不確定的金額",
      "各結果轉成效用 U(x)",
      "機率加權 EU",
      "反函數 U⁻¹",
      "確定等價 CE",
      "風險溢酬 EV−CE"
    ],
    "sections": [
      [
        "邊際效用",
        "五杯水的假設邊際效用100、60、30、10、0，總效用100、160、190、200、200。資料覆蓋率20→40→60→80→100%的增量效用40、30、20、10；但合規或安全最後1%可能很重要。不能預設所有價值都遞減。"
      ],
      [
        "EV 與 EU",
        "穩定 A=確定100萬；探索 B=50%得200萬、50%得0。EV均100萬。風險趨避 U(x)=√x（凹）、中立 U=x、偏好 U=x²（凸，限非負）。以萬元為 x，A EU=10、B=0.5√200=7.071；前者較好。非線性 U(E[X]) 通常不等於 E[U(X)]，Jensen 不等式解釋曲率與風險。"
      ],
      [
        "CE 與風險溢酬",
        "U(CE)=EU；對平方根，CE=EU²。上述 B CE=50萬，RP=100−50=50萬。CE 是確定拿多少錢與有風險方案無差異，不是保證可取得的收益。凹函數下 CE≤EV；凸函數反向。企業現金流、原有財富和整體風險會改變偏好。"
      ],
      [
        "原始追問 Q2：從頭算",
        "題目金額單位為百萬美元：50%得2、50%得0。EV=0.5×2=1（100萬美元）；EU=0.5×√2+0.5×√0=0.70710678；CE=(0.70710678)²=0.5（50萬美元）；RP=0.5（50萬美元）。反函數不是倒數。√x↔y²，x²↔√y（x≥0），ln x↔eʸ，線性↔自身。"
      ],
      [
        "更簡單的信封故事與答案",
        "兩信封一個200萬、一個0，抽之前問直接給多少願意放棄機會。用題目指定的金額／心理價值對照表：0→0；25萬→0.5；50萬→0.7071；100萬→1；150萬→1.2247；200萬→1.4142。平均心理價值0.7071查回50萬。平方只是反向查表。若已知某專案 EV=300萬、主管 CE=180萬，直接算 RP=120萬，不必開根號。另例 A EV/CE 300/180，B250/230，C200/200，按 EV 選A、按CE選B、完全不承擔不確定性選C。"
      ],
      [
        "風險實驗",
        "U(x)=100(x/300)^α，α<1凹、=1線性、>1凸。B 成功收益 H、成功機率 p、失敗0，EU=pU(H)，CE=H×p^(1/α)，與確定收益 A 比較的成功門檻 p=(A/H)^α。α=.5、A100、H200，門檻70.71%；H300、p=.6，CE=108，B優於A。改變風險偏好、先PoC降低失敗損失、分階段決策。"
      ],
      [
        "價值函數與 MCDA",
        "Linear、Concave、Threshold、S-curve；同樣改善1分不一定有同樣價值。A智慧推薦100萬/6月，B行銷助理70萬/2月，權重70/30。線性效益100/70、速度42.86/100，總分82.86/79；非線性效益100/88、速度20/100，總分76/91.6，排名反轉。速度若已反映在淨效益則避免重複。MAVT處理較確定結果；MAUT 同時處理不確定性，多屬性效用未必可加法分解，需偏好獨立等條件。"
      ],
      [
        "偏好萃取",
        "定義指標與最差/最好範圍，價值錨點0/50/100，訪談等價、建曲線、Swing Weighting、敏感度。Standard Gamble：確定80萬與50%得200萬/50%零等價→U(80)=50分；冪次 α=ln(.5)/ln(.4)≈.756，需多情境校準，不可僅一次選擇定性。"
      ],
      [
        "百貨招商非線性評分",
        "重複率 x≤20%給100分，x≥60%給0；中間100[1−((x−20)/(60−20))^1.5]。線性則100−x。租金／坪效可遞減，客群契合可S型，空櫃可非線性懲罰；合規仍是硬限制。價值歸零不是自動淘汰。分開 Constraint、Criteria/Weight、Value Function、Risk Preference Editor。"
      ],
      [
        "Prospect Theory",
        "Kahneman 與 Tversky 1979：以參考點評估得失，損失趨避、決策權重、框架效應；不同於期望效用的機率直接加權。收益與損失應平衡陳述，勿放大恐懼。延伸：Decision Tree Analysis、Monte Carlo、CVaR、Bayesian Decision Theory、Real Options；Keeney & Raiffa, Decisions with Multiple Objectives。"
      ]
    ],
    "labs": [
      "utility",
      "ce",
      "value-functions",
      "duplication",
      "prospect"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://analysisfunction.civilservice.gov.uk/policy-store/an-introductory-guide-to-mcda/",
      "https://plato.stanford.edu/entries/rationality-normative-utility/",
      "https://doi.org/10.2307/1914185"
    ],
    "quiz": [
      {
        "question": "Two AI initiatives have identical expected monetary benefits, but one has significantly greater uncertainty. Why might a risk-averse organization prefer the more predictable initiative?",
        "options": [
          "The predictable initiative must have higher expected monetary value.",
          "The predictable initiative may provide higher expected utility.",
          "The uncertain initiative cannot be Pareto optimal.",
          "Risk aversion guarantees higher actual returns."
        ],
        "answer": [
          1
        ],
        "explanation": "風險趨避的效用函數呈凹形。在平均收益相同的情況下，較穩定的收益可帶來較高期望效用。",
        "zh": "兩個 AI 專案的期望貨幣效益相同，但其中一個的不確定性明顯較高。為何風險趨避的組織可能偏好較穩定的專案？",
        "optionsZh": [
          "穩定專案的期望金額一定較高。",
          "穩定專案可能提供較高的期望效用。",
          "不確定的專案不可能是帕累托最適。",
          "風險趨避保證實際報酬較高。"
        ]
      },
      {
        "question": "An AI initiative provides a 50% chance of a $2 million net benefit and a 50% chance of zero. A decision-maker uses U(x) = √x, where x is measured in millions of dollars. What is the certainty equivalent?",
        "options": [
          "$250,000",
          "$1,000,000",
          "$500,000",
          "$1,414,214"
        ],
        "answer": [
          2
        ],
        "explanation": "先算 EU＝0.5√2＋0.5√0≈0.7071，再用反函數平方，得 CE＝0.5 百萬美元。100 萬美元是 EV，√2 是成功情境的效用。完整推導見同頁 Q2。",
        "zh": "AI 專案有 50% 機率獲得 200 萬美元淨效益，另有 50% 機率為零。決策者採用 U(x)＝√x，x 以百萬美元計。確定等價是多少？",
        "optionsZh": [
          "25 萬美元。",
          "100 萬美元。",
          "50 萬美元。",
          "約 141.42 萬美元。"
        ]
      },
      {
        "question": "An enterprise assigns the same incremental value to every percentage-point improvement in model accuracy. However, stakeholders consider improvements above 95% to have minimal business value. What should the strategist do?",
        "options": [
          "Increase the accuracy weight for all initiatives.",
          "Use a nonlinear value function that reflects diminishing marginal value.",
          "Eliminate accuracy from the assessment entirely.",
          "Select the model with the highest accuracy regardless of cost."
        ],
        "answer": [
          1
        ],
        "explanation": "本題要改的是表現與價值的對應，例如 95% 以後拉平曲線。調整整體權重仍會把每個百分點視為等值。",
        "zh": "企業對模型準確率每提高一個百分點給相同分數，但利害關係人認為超過 95% 後的改善幾乎沒有商業價值。策略師應怎麼做？",
        "optionsZh": [
          "提高所有專案的準確率權重。",
          "用非線性價值函數反映遞減的邊際價值。",
          "將準確率完全排除於評估之外。",
          "不考慮成本，一律選擇準確率最高的模型。"
        ]
      },
      {
        "question": "Which TWO practices support a reliable utility-based AI investment decision? (Select TWO.)",
        "options": [
          "Elicit preferences using structured trade-off scenarios.",
          "Assume that all stakeholders have identical risk preferences.",
          "Use sensitivity analysis to test uncertain assumptions.",
          "Treat mandatory privacy requirements as tradeable utility scores.",
          "Replace empirical outcome estimates with stakeholder preferences."
        ],
        "answer": [
          0,
          2
        ],
        "explanation": "訪談可估計效用函數，敏感度分析檢查結果對偏好及機率假設的依賴。仍要保留實證與硬性合規門檻。",
        "zh": "哪兩項做法能支援可靠的效用型 AI 投資決策？（選兩項）",
        "optionsZh": [
          "用結構化取捨情境訪談以萃取偏好。",
          "假設所有利害關係人的風險偏好都相同。",
          "以敏感度分析檢驗不確定的假設。",
          "把強制隱私要求當成可取捨的效用分數。",
          "用利害關係人偏好取代實證的成果估計。"
        ]
      },
      {
        "question": "A business strategist evaluates several non-dominated AI solutions. Their financial, operational, and technical outcomes vary across uncertain future scenarios. Which approach BEST incorporates both stakeholder preferences and outcome uncertainty?",
        "options": [
          "Pareto dominance alone",
          "A simple ranking by model accuracy",
          "The Pareto 80/20 principle",
          "Multi-Attribute Utility Theory (MAUT)"
        ],
        "answer": [
          3
        ],
        "explanation": "MAUT 在適當偏好條件下，可對每個情境的多屬性結果評估效用，再按情境機率加權。",
        "zh": "策略師比較數個非支配 AI 方案，其財務、營運及技術成果會隨未來情境變動。哪種方式最能同時納入偏好與成果不確定性？",
        "optionsZh": [
          "只用帕累托支配。",
          "僅按模型準確率排序。",
          "帕累托 80/20 法則。",
          "多屬性效用理論（MAUT）。"
        ]
      }
    ]
  },
  {
    "id": "portfolio-optimization",
    "title": "Portfolio Optimization｜投資組合最佳化",
    "course": "B02",
    "skill": "2.1.3（顧問延伸）",
    "tags": "Knapsack、LP、IP、MILP、CP、NLP、Branch and Bound、Dependency、Synergy、Portfolio Frontier",
    "question": "好，可以繼續 Portfolio Optimization。",
    "summary": "以決策變數、目標函數、預算、人力及依賴限制，搜尋最佳專案組合；考慮綜效、重疊、風險關聯及多目標前緣。",
    "formula": "xᵢ∈{0,1}；max Σvᵢxᵢ；Σcᵢxᵢ≤B；Σhᵢxᵢ≤H；x_E≤x_A；V=Σvᵢxᵢ+Σᵢ<ⱼsᵢⱼxᵢxⱼ",
    "flow": [
      "目標與候選專案",
      "預測效益／價值函數",
      "硬限制與依賴",
      "組合最佳化",
      "Pareto 前緣",
      "MCDA／效用／敏感度",
      "人工提案"
    ],
    "sections": [
      [
        "背包問題",
        "容量10kg，A重6價90，B/C各重5價70。按價值或價值重量比先選A只得90；B+C得140，高55.6%。排名第一不一定在最佳組合中。"
      ],
      [
        "七專案資料",
        "A數據中台成本100/效益0/人月5；B流失80/150/3；C推薦90/190/4；D行銷50/90/2；E Agent150/310/6；F招商120/180/5；G客服60/95/2。B/C/E依賴A。成本與效益同期間，效益未扣成本。基礎平台沒有直接效益不代表無價值。"
      ],
      [
        "三元素與依賴",
        "x=0/1是決策變數；目標Σvᵢxᵢ；成本Σcᵢxᵢ≤300、人月Σhᵢxᵢ≤15；B/C/E≤A。例 A+D+E成本300、人月13、總效益400、淨100、ROI33.3%。依賴式保證共選，實際先後排程另建模。"
      ],
      [
        "目標不同答案不同",
        "預算300、人月15、依賴保留：最大化總效益 A+D+E=400；最大化淨效益 D+F+G，成本230、效益365、淨135、ROI58.7%。不必花完預算。實驗列出全部2⁷=128組、可行數、前五名及成本/效益Pareto前緣。"
      ],
      [
        "模型與搜尋",
        "LP連續變數（廣告預算）、IP整數（人數）、Binary IP選不選、MILP整數+連續（品牌與租金）、CP邏輯與排程、NLP非線性。2^n：5=32、10=1024、20=1,048,576、30=1,073,741,824、50=1,125,899,906,842,624。枚舉精確；Greedy快不保證最佳；DP適合特定結構；Branch and Bound使用有效上下界剪枝；GA、NSGA-II近似。"
      ],
      [
        "綜效與風險",
        "A獨立100、B80，共同額外50，重疊20→210。sᵢⱼ可正可負，只有兩者共選才生效。CE(組合)不一定等於CE相加；共同資料依賴可能使風險相關。EU(portfolio)=ΣpₛU(Vₛ)，須以整體情境估算，延伸Monte Carlo、Stochastic/Robust Optimization。"
      ],
      [
        "百貨招商配置",
        "六品牌四櫃位，一品牌最多一櫃且全部配置，6×5×4×3=360；每櫃三租金方案→29,160。設備、面積、業種、合約、品牌意願等硬限制；人流、坪效、客群、租金等目標；互補、競爭、空櫃風險。三櫃四品牌矩陣[95,90,60,50]、[92,65,55,50]、[70,60,88,85]，櫃2禁C。貪婪A/B/C=248；整體B/A/C=270。逐一最佳不等於全域最佳。"
      ],
      [
        "產品成熟路線",
        "V1人工建立方案+MCDA；V2限制建模+自動配置；V3 Pareto、Utility、隨機最佳化+取捨解釋。先驗證資料、規則與分數，避免精確求解錯誤問題。延伸Constraint Programming、Integer Programming、Decision Tree、Real Options、Robust、NSGA-II、DP。"
      ]
    ],
    "labs": [
      "optimization",
      "synergy",
      "assignment"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/portfolio-management.html",
      "https://developers.google.com/optimization/pack/knapsack",
      "https://developers.google.com/optimization/cp",
      "https://neos-guide.org/guide/types/integer/"
    ],
    "quiz": [
      {
        "question": "An enterprise has ranked its AI initiatives using a weighted scoring model. Why might selecting initiatives strictly in ranking order fail to maximize portfolio value?",
        "options": [
          "Weighted scoring always produces incorrect scores.",
          "Higher-ranked projects necessarily have higher risks.",
          "Resource constraints and project dependencies can make different combinations more valuable.",
          "Portfolio management requires all projects to be implemented."
        ],
        "answer": [
          2
        ],
        "explanation": "單案排名未考慮資源占用和依賴。兩個可同時執行的中段專案，可能勝過耗盡資源的首位專案。",
        "zh": "企業已用加權評分模型為 AI 專案排序。為何嚴格按名次選擇可能無法讓組合價值最大？",
        "optionsZh": [
          "加權評分永遠算出錯誤分數。",
          "排名較高的專案必有較高風險。",
          "資源限制及專案相依性可能使其他組合更有價值。",
          "投資組合管理要求上線所有專案。"
        ]
      },
      {
        "question": "A retailer has a budget of $100,000. Project A costs $60,000 and delivers 90 value units. Projects B and C each cost $50,000 and deliver 70 value units. Which portfolio maximizes total value?",
        "options": [
          "Project A only",
          "Projects A and B",
          "Project B only",
          "Projects B and C"
        ],
        "answer": [
          3
        ],
        "explanation": "B＋C 恰用 10 萬美元，價值 140。A＋B 超出預算，單選 A 或 B 的價值較低。",
        "zh": "零售商預算為 10 萬美元。A 成本 6 萬美元、價值 90；B 和 C 各成本 5 萬美元、價值各 70。哪個組合使總價值最大？",
        "optionsZh": [
          "只選 A。",
          "選 A 和 B。",
          "只選 B。",
          "選 B 和 C。"
        ]
      },
      {
        "question": "A data platform generates no direct revenue but is required for three high-value AI initiatives. How should it be evaluated?",
        "options": [
          "Include its cost and enabling value in the portfolio-level assessment.",
          "Exclude it because its standalone revenue is zero.",
          "Count the full revenue of every dependent project as platform revenue.",
          "Always fund it regardless of cost or feasibility."
        ],
        "answer": [
          0
        ],
        "explanation": "將平台成本只計一次，把相依的營收放在對應專案，並用依賴條件禁止缺少平台的組合。",
        "zh": "資料平台無直接營收，但三個高價值 AI 專案都必須依賴它。該如何評估？",
        "optionsZh": [
          "在投資組合層級納入成本與賦能價值。",
          "因其單獨營收為零而排除。",
          "把每個相依專案的全部營收再計入平台營收。",
          "不論成本或可行性一律投資。"
        ]
      },
      {
        "question": "Which TWO elements should be explicitly defined when formulating an AI portfolio optimization problem? (Select TWO.)",
        "options": [
          "The popularity of each AI technology",
          "The objective function representing desired business outcomes",
          "The amount of previously incurred sunk costs as the sole decision criterion",
          "Resource constraints and mandatory project dependencies",
          "A requirement to use the entire available budget"
        ],
        "answer": [
          1,
          3
        ],
        "explanation": "目標函數說明要最大化什麼，資源及依賴限制定義可行範圍。剩餘預算也可能出現在最佳解。",
        "zh": "定義 AI 投資組合最佳化問題時，哪兩個元素應明確寫出？（選兩項）",
        "optionsZh": [
          "各 AI 技術的熱門程度。",
          "代表目標商業成果的目標函數。",
          "把已發生的沉沒成本當作唯一規準。",
          "資源限制與強制的專案相依性。",
          "必須花完所有預算的規定。"
        ]
      },
      {
        "question": "Two AI initiatives target the same customer segment and may generate overlapping revenue benefits. What should the strategist do when estimating portfolio value?",
        "options": [
          "Add all projected benefits without adjustment.",
          "Account for benefit overlap and potential interactions between initiatives.",
          "Always terminate one of the initiatives.",
          "Evaluate technical accuracy instead of business value."
        ],
        "answer": [
          1
        ],
        "explanation": "對同一批轉換或營收去重，必要時另外估計互補效果。可用交互項表示兩案同時執行才出現的效益或重疊。",
        "zh": "兩項 AI 專案鎖定同一客群，預測的營收效益可能重疊。策略師應如何估計組合價值？",
        "optionsZh": [
          "不加調整，直接加總預測效益。",
          "納入效益重疊與專案間可能的交互作用。",
          "一律終止其中一項專案。",
          "以技術準確率取代商業價值。"
        ]
      }
    ]
  },
  {
    "id": "build-buy-partner",
    "title": "Build / Buy / Partner｜自建、採購、合作",
    "course": "B02",
    "skill": "2.1.2",
    "tags": "Build Buy Partner、TCO、Reuse、Hybrid、VRIO、Vendor Lock-in、IP、SLA、TCE、Make-or-Buy",
    "question": "AIB 的 Build / Buy / Partner 在說什麼？",
    "summary": "按預算、時程、內外部能力、廠商方案、合規決定能力取得方式；核心差異化可自建，通用成熟能力可採購／重用，合作補足專長。",
    "formula": "TCO(T)=初期建置+Σ年度營運、整合、治理、退出等成本；簡化=I+T×O",
    "flow": [
      "商業目標",
      "核心能力／非核心能力",
      "Build / Buy / Partner",
      "TCO／時程／合規",
      "分層混合架構",
      "契約與驗證"
    ],
    "sections": [
      [
        "正式考點",
        "預算、時程、能力、供應商提案、監管遵循。Build控制權與客製潛力高但開發、維運負擔；Buy通常快、可用成熟服務但須注意授權、鎖定、用量成本；Partner結合內部產業知識和外部資料／技術，協議IP、資料權、SLA、分潤、知識移轉和退出。都非絕對。"
      ],
      [
        "策略矩陣",
        "策略重要且內部能力高→評估Build；重要但能力不足→Partner；非核心、能力低→Buy；非核心、能力高→Buy/Reuse也可能更好。工程團隊有能力不代表應做，考慮機會成本。"
      ],
      [
        "TCO 例題",
        "Build初期180、每年30；Buy20、90；Partner90、50（萬）。1年210/110/140；3年270/290/240；5年330/470/340；10年480/920/590。兩兩交叉點：Build vs Buy=160/60≈2.67年，Build vs Partner=90/20=4.5年，Buy vs Partner=70/40=1.75年。真實模型加折現、用量、整合與退出。最低TCO不等於最高價值。"
      ],
      [
        "MCDA",
        "準則差異化/速度/成本效益/控制/內部適配，權重30/20/20/15/15%；Build[5,2,3,5,2]、Buy[2,5,4,2,5]、Partner[4,4,3,4,4]。先合規排除，調整策略權重比較。"
      ],
      [
        "分層 Hybrid",
        "零售垂直應用、MCDA/NBA/商業規則、企業資料與身分串接可掌握；模型API、OCR、發送通道可採購；外部商圈／人流資料可合作；開源求解器重用但自行定義商業模型。不是每層都自建或整套外購。"
      ],
      [
        "延伸與陷阱",
        "VRIO/RBV、核心能力、交易成本經濟學TCE、Make-or-Buy、Real Options先買後驗證、模組化降低鎖定、Strategic Sourcing。AWS Marketplace可評估供應商。自建不等於安全，採購不等於免除責任。"
      ]
    ],
    "labs": [
      "tco",
      "sourcing"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://aws.amazon.com/marketplace/",
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/"
    ],
    "quiz": [
      {
        "question": "A retailer needs to deploy a standard AI document extraction solution within six weeks. The organization has limited ML expertise, and document extraction is not a source of competitive differentiation. Which approach is MOST appropriate?",
        "options": [
          "Build a custom document extraction model from scratch.",
          "Purchase a mature managed AI document extraction service.",
          "Develop a new foundation model with a research partner.",
          "Postpone implementation until an internal ML team is established."
        ],
        "answer": [
          1
        ],
        "explanation": "成熟服務可縮短導入並減少自行維護。仍須確認擷取品質、整合、合規與費用符合需求。",
        "zh": "零售商須在六週內部署標準文件擷取 AI。組織的機器學習專業有限，而文件擷取不構成競爭差異。最適當的做法是什麼？",
        "optionsZh": [
          "從零建置客製文件擷取模型。",
          "採購成熟的託管 AI 文件擷取服務。",
          "和研究夥伴共同開發新基礎模型。",
          "等內部機器學習團隊成立後再實施。"
        ]
      },
      {
        "question": "An enterprise possesses proprietary customer data and unique industry-specific decision rules. Its proposed AI solution is expected to become a long-term competitive advantage. The enterprise has a capable engineering team. Which strategy should be considered FIRST?",
        "options": [
          "Purchase a generic solution solely because it has lower initial costs.",
          "Transfer all proprietary data and decision logic to an external vendor.",
          "Build the differentiated capabilities while evaluating managed services for commodity components.",
          "Select the vendor with the largest market share."
        ],
        "answer": [
          2
        ],
        "explanation": "先掌握會形成壁壘的資料、規則及決策流程。文件擷取或模型服務等成熟元件可以按需要採購。",
        "zh": "企業持有專屬客戶資料與獨特產業決策規則，預期方案將形成長期競爭優勢，且已有能勝任的工程團隊。應優先考慮哪種策略？",
        "optionsZh": [
          "只因初期成本低而採購通用方案。",
          "把所有專屬資料及決策邏輯交給外部供應商。",
          "自建差異化能力，同時評估以託管服務支援通用元件。",
          "選擇市占率最大的供應商。"
        ]
      },
      {
        "question": "A company has extensive industry knowledge but lacks the specialized AI expertise needed to develop a differentiated solution. It wants to retain strategic control and develop internal capabilities over time. What is the MOST appropriate approach?",
        "options": [
          "Establish a strategic partnership with clear IP ownership and knowledge transfer provisions.",
          "Purchase an unrelated off-the-shelf solution.",
          "Outsource all strategic decisions permanently.",
          "Train an internal team before conducting any feasibility assessment."
        ],
        "answer": [
          0
        ],
        "explanation": "夥伴提供互補技術，公司保留領域知識及控制。合約應寫清楚資料權、成果歸屬、移轉及退出方式。",
        "zh": "公司熟悉產業，但缺乏開發差異化方案所需的專業 AI 能力。希望保留策略控制，並逐步累積內部能力。最佳做法是什麼？",
        "optionsZh": [
          "建立策略合作，訂定清楚的智慧財產權與知識移轉條款。",
          "採購不相干的現成方案。",
          "永久外包所有策略決策。",
          "在做任何可行性評估前先訓練完整內部團隊。"
        ]
      },
      {
        "question": "An AI vendor offers a solution with significantly lower initial costs than an internal development proposal. Which TWO factors should the strategist evaluate before making a decision? (Select TWO.)",
        "options": [
          "The vendor's popularity on social media.",
          "Total lifecycle costs, including integration and migration.",
          "The number of AI-related features regardless of business needs.",
          "Data governance, regulatory compliance, and contractual restrictions.",
          "The amount already spent on unrelated AI projects."
        ],
        "answer": [
          1,
          3
        ],
        "explanation": "初始報價只涵蓋一段成本。還須評估維運、用量及退出費用，並確認資料流與合約能滿足治理要求。",
        "zh": "供應商方案的初期成本遠低於自建提案。策略師決策前應評估哪兩個因素？（選兩項）",
        "optionsZh": [
          "供應商在社群媒體上的熱門程度。",
          "包含整合與遷移在內的生命週期總成本。",
          "與業務需求無關的 AI 功能數量。",
          "資料治理、法規遵循與合約限制。",
          "其他無關 AI 專案已花的金額。"
        ]
      },
      {
        "question": "An organization needs a proprietary retail decision engine but does not need to differentiate itself through foundation model development. Which architecture BEST supports its business strategy?",
        "options": [
          "Develop every component internally to eliminate all external dependencies.",
          "Purchase the complete decision engine and relinquish control over business logic.",
          "Train a foundation model before defining the retail use cases.",
          "Build proprietary decision logic and integrate suitable commercial or open-source models."
        ],
        "answer": [
          3
        ],
        "explanation": "把零售規則、資料治理及最佳化目標留在可控制的模組，再選擇合適的模型作為元件。",
        "zh": "組織需要專屬零售決策引擎，但不必靠自行開發基礎模型形成差異。哪種架構最符合策略？",
        "optionsZh": [
          "所有元件一律自建以消除外部依賴。",
          "採購整套決策引擎，放棄業務邏輯的控制權。",
          "先訓練基礎模型，再定義零售應用情境。",
          "自建專屬決策邏輯，整合合適的商用或開源模型。"
        ]
      }
    ]
  },
  {
    "id": "competitive-advantage",
    "title": "Competitive Advantage｜競爭優勢",
    "course": "B02",
    "skill": "2.3.1–2.3.4",
    "tags": "Competitive Advantage、Parity、Porter、RBV、VRIO、Business Model Transformation、Moat、Dynamic Capabilities",
    "question": "AIB Competitive advantage 在說什麼？",
    "summary": "AI營運效益不等於相對競爭優勢；透過成本、差異化、集中策略及難模仿資源建立可持續優勢，依產業成熟度與競爭態勢投資。",
    "formula": "相對效率優勢=競爭者單位成本或工時−自身單位成本或工時（品質等條件相同）",
    "flow": [
      "競爭環境",
      "價值與差異化",
      "成本／差異／集中策略",
      "VRIO／資源能力",
      "商業模式轉型",
      "持續驗證與投資"
    ],
    "sections": [
      [
        "商業價值與相對優勢",
        "三家百貨原本企劃10小時；A率先導入縮至4小時，節省60%並相對領先。B/C也縮至4小時後，A仍有商業價值但只剩競爭均勢。Competitive Parity是基本水準，Sustainable Advantage須難模仿或替代。"
      ],
      [
        "Porter Generic Strategies",
        "低成本或差異化 × 廣泛或特定市場：Cost Leadership、Differentiation、Cost Focus、Differentiation Focus。AI排班／庫存降低成本；推薦與智慧決策改善體驗；垂直產業服務聚焦特定市場。零售決策產品可考慮差異化集中，不必與通用AI平台全面競爭。"
      ],
      [
        "VRIO／RBV（補全延伸）",
        "Valuable（價值）、Rare（稀有）、Inimitable（難模仿）、Organized（組織有能力實現）。無V→劣勢；V但不R→均勢；V/R但易模仿→暫時優勢；V/R/I但無O→潛在未實現；四項具備→可能持續優勢，不保證永久。通用文案生成易取得；具專屬資料、商業流程、驗證及組織能力的招商引擎可能難複製。須實證，不能假定。"
      ],
      [
        "四個官方重點",
        "競爭環境：比較競品、市場、採用成熟度；商業模式轉型：例如從一次性報表轉為持續營運決策服務；持續優勢：專屬數據、流程、回饋與信任；投資程度：視產業成熟度、競爭壓力、效益與風險，不是盲目跟進。"
      ],
      [
        "補充理論",
        "Porter Five Forces、Value Chain、RBV、Dynamic Capabilities（感知、掌握、重構）、Switching Costs、Network Effects；Build/Buy/Partner掌握核心，Scale機制持續驗證。原對話在VRIO段落中斷，本節後半與測驗為本次整理時的補充。"
      ]
    ],
    "labs": [
      "advantage",
      "vrio"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://doi.org/10.1177/014920639101700108",
      "https://www.isc.hbs.edu/strategy/business-strategy/Pages/competitive-advantage.aspx"
    ],
    "quiz": [
      {
        "question": "A retailer cuts campaign production time by adopting a widely available AI service. All major competitors soon achieve the same efficiency. What has most likely happened?",
        "options": [
          "Its operational value disappears.",
          "Its relative advantage becomes competitive parity, while operational value can remain.",
          "It has a permanent monopoly.",
          "The technology must be terminated."
        ],
        "answer": [
          1
        ],
        "explanation": "節省工時仍改善自身成本。因為競爭者已能達到同一水準，這項能力較難再支撐差異化。",
        "zh": "零售商採用市場普遍可得的 AI 服務縮短行銷製作時間，主要競爭者很快也達到同等效率。最可能發生什麼？",
        "optionsZh": [
          "它的營運價值完全消失。",
          "相對優勢消失，回到競爭均勢，營運價值仍可能存在。",
          "它取得了永久壟斷。",
          "必須終止該技術。"
        ]
      },
      {
        "question": "Which capability is more likely to support a sustainable advantage?",
        "options": [
          "Access to the same commodity API as every competitor.",
          "A proprietary, difficult-to-replicate data and decision workflow with organizational adoption.",
          "A high number of unused AI features.",
          "A one-time model accuracy improvement with no business effect."
        ],
        "answer": [
          1
        ],
        "explanation": "依 VRIO，資源須能創造價值、稀有、難模仿，並由組織有效運用。專有資料與流程較可能同時滿足這些條件。",
        "zh": "哪項能力比較可能支撐可持續的優勢？",
        "optionsZh": [
          "與競爭者使用完全相同的通用 API。",
          "難以複製的專有資料及決策流程，並已在組織內落實。",
          "大量從未使用的 AI 功能。",
          "一次提高模型準確率，但沒有業務成效。"
        ]
      },
      {
        "question": "How should an AI strategist determine AI investment levels in a new industry?",
        "options": [
          "Match every competitor's budget.",
          "Invest all resources in the most novel model.",
          "Assess industry maturity, competitive dynamics, business value and constraints.",
          "Ignore industry differences."
        ],
        "answer": [
          2
        ],
        "explanation": "根據成熟度、資料與治理條件估計可行價值，再依競爭情勢決定試點或擴張幅度。",
        "zh": "AI 策略師應如何決定在新產業的 AI 投資程度？",
        "optionsZh": [
          "比照每家競爭者的預算。",
          "投入所有資源到最新穎的模型。",
          "評估產業成熟度、競爭動態、商業價值及限制。",
          "忽略產業差異。"
        ]
      }
    ]
  },
  {
    "id": "scale-pause-terminate",
    "title": "Scale / Pause / Terminate｜擴大、暫停、終止",
    "course": "B02",
    "skill": "2.1.3；4（規模化延伸）",
    "tags": "Scale、Pause、Terminate、PoC、Pilot、Stage-Gate、Unit Economics、Sunk Cost、Resume Criteria、Kill Criteria",
    "question": "AWS AIB 的 Scale / Pause / Terminate 是什麼？",
    "summary": "依實際商業價值、可行性、永續性、策略一致性分階段審查；Scale須可複製且治理與成本可控；Pause有可改善障礙與恢復條件；Terminate基於未來價值而非沉沒成本。",
    "formula": "月淨效益=Q×(單位節省−單位變動成本)−固定成本；損益兩平 Q=F/(s−c)，s>c；ROI=(效益−成本)/成本",
    "flow": [
      "Business Case",
      "PoC 技術驗證",
      "Pilot 業務驗證",
      "KPI／ROI／風險審查",
      "Scale / Pause / Terminate",
      "再評估與效益實現"
    ],
    "sections": [
      [
        "生命週期",
        "PoC證明技術可行，Pilot證明商業環境有效，Scale確認跨場景可複製。前一階段成功不保證下一階段成功。每階段可重新評估。"
      ],
      [
        "Scale 案例",
        "單店喚醒回訪20%→26%（+6pp），控制實驗增量毛利180萬、總成本60萬，淨120萬、ROI200%。其他店資料、人力、合規、成本亦可控才分階段擴大。不是只增加伺服器。"
      ],
      [
        "Pause 案例",
        "推薦有價值但缺商品級POS資料、維運成本未驗證。設定恢復門檻（例覆蓋80%、身分識別70%，非官方標準）、責任人、改善工作及三月後重審。暫停不是無限擱置。重大合規問題先停止風險活動。"
      ],
      [
        "Terminate 案例",
        "已投入300萬不可回收；未來年營運成本150萬、增量毛利40萬→淨−110萬。使用率3% vs目標30%、轉換+0.2pp vs目標5pp，若無可行改善與新用途應終止；考慮終止成本、資料移轉與可重用資產。沉沒成本不是繼續理由。"
      ],
      [
        "Unit Economics",
        "每筆客服節省20元（可實現節省），變動8元，固定每月30萬，5萬筆效益100萬、成本70萬、淨30萬；Q損益兩平25,000筆。變動成本25>20時量越多虧越多。財務結果不能單獨決策。"
      ],
      [
        "Roadmap 治理",
        "策略目標、Success Criteria、Baseline、Actual Performance、Remaining Investment、Expected Future Value、Blocking Factors、Decision、Next Review Date。Stage-Gate、Real Options、BRM、Lean Startup、Kill Criteria、Escalation of Commitment。"
      ]
    ],
    "labs": [
      "unit-economics",
      "gate"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/portfolio-management.html",
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/introduction.html"
    ],
    "quiz": [
      {
        "question": "An AI recommendation pilot increases customer conversion rates by 12%. However, projected operating costs at enterprise scale exceed the expected incremental profit. What should the AI business strategist do NEXT?",
        "options": [
          "Scale immediately because the pilot achieved its target.",
          "Pause expansion and evaluate opportunities to improve economic sustainability.",
          "Terminate all AI recommendation initiatives permanently.",
          "Increase the implementation budget without further analysis."
        ],
        "answer": [
          1
        ],
        "explanation": "試點已提供價值訊號，規模化的單位經濟仍不成立。先測試降本、精準投放等改善方式，重新估算再決定。",
        "zh": "AI 推薦試點使顧客轉換率提高 12%，但預估全企業上線的營運成本超過增量利潤。AI 商業策略師下一步該做什麼？",
        "optionsZh": [
          "試點已達標，立即擴大。",
          "暫停擴展，評估改善經濟永續性的機會。",
          "永久終止所有 AI 推薦專案。",
          "直接增加導入預算。"
        ]
      },
      {
        "question": "An AI initiative has consumed substantial development resources. Recent market changes have eliminated the business need, and no viable alternative use case exists. What is the MOST appropriate decision?",
        "options": [
          "Continue development to recover sunk costs.",
          "Scale the initiative to attract new customers.",
          "Terminate the initiative and reallocate remaining resources.",
          "Increase the technical performance targets."
        ],
        "answer": [
          2
        ],
        "explanation": "從今天起比較未來效益與成本。已發生的不可回收成本不應促成再投資，到期或終止義務仍須計入。",
        "zh": "AI 專案已投入大量開發資源，近期市場變化使需求消失，也沒有可行的替代用途。最適當的決策是什麼？",
        "optionsZh": [
          "繼續開發以收回沉沒成本。",
          "擴大專案以吸引新客。",
          "終止專案並重新分配剩餘資源。",
          "提高技術指標的目標。"
        ]
      },
      {
        "question": "Which TWO conditions provide the strongest justification for scaling an AI initiative? (Select TWO.)",
        "options": [
          "The initiative demonstrates measurable incremental business value.",
          "The project has already consumed most of its original budget.",
          "The AI model uses the latest available technology.",
          "The organization can sustain operating costs and governance requirements at scale.",
          "Competitors have announced similar AI projects."
        ],
        "answer": [
          0,
          3
        ],
        "explanation": "擴大需要證據顯示有效，以及營運、成本與治理承接能力。過去支出和競爭者消息都無法取代這兩項。",
        "zh": "哪兩個條件最能支持擴大 AI 專案？（選兩項）",
        "optionsZh": [
          "已證明可衡量的增量商業價值。",
          "已花掉原始預算的大部分。",
          "AI 模型採用目前最新技術。",
          "組織能在更大規模下負擔營運成本並維持治理。",
          "競爭者已宣布類似 AI 專案。"
        ]
      },
      {
        "question": "A high-value AI initiative cannot proceed because essential customer data is incomplete. A data integration project is expected to resolve the issue within three months. What should the strategist recommend?",
        "options": [
          "Terminate the initiative because it is currently infeasible.",
          "Scale the initiative using incomplete data.",
          "Ignore the data dependency to meet the original schedule.",
          "Pause the initiative, define resumption criteria, and reassess after data integration."
        ],
        "answer": [
          3
        ],
        "explanation": "障礙有明確修復路徑，可定義資料完整度、責任人與審查日，達標後再決定是否恢復。",
        "zh": "某高價值 AI 專案因必要顧客資料不完整而無法推進，資料整合預計三個月內可解決。策略師應怎麼建議？",
        "optionsZh": [
          "目前不可行，立即終止。",
          "用不完整資料擴大部署。",
          "忽略資料依賴以維持原時程。",
          "先暫停，訂定恢復條件，資料整合後再評估。"
        ]
      },
      {
        "question": "An AI solution achieves high model accuracy but does not improve any business KPI. What should determine whether additional investment is justified?",
        "options": [
          "Model accuracy alone.",
          "The number of engineers assigned to the initiative.",
          "Evidence of future business value, strategic alignment, feasibility, and sustainability.",
          "The amount spent on model training."
        ],
        "answer": [
          2
        ],
        "explanation": "需確認改善技術表現能否帶來有用行動與成果，並評估後續導入是否可行及可持續。",
        "zh": "AI 方案模型準確率很高，卻沒有改善任何商業 KPI。決定是否追加投資時應依據什麼？",
        "optionsZh": [
          "僅看模型準確率。",
          "專案投入的工程師人數。",
          "未來商業價值、策略一致性、可行性及永續性的證據。",
          "過去模型訓練費用。"
        ]
      }
    ]
  },
  {
    "id": "cross-industry",
    "title": "Cross-industry｜跨產業 AI 應用",
    "course": "B02",
    "skill": "2.1.1、2.3.1、2.3.2、2.3.4（延伸）",
    "tags": "Cross-industry、Analogical Reasoning、Horizontal AI、Vertical AI、NBA、Revenue Management、Economies of Scope、Benchmarking",
    "question": "AIB 的 Cross-industry 是說什麼？",
    "summary": "辨識不同產業的共通商業問題、可重用技術及經營模式，依資料、流程、指標與法規重新適配，驗證價值而非照搬模型。",
    "formula": "跨產業方案=共通AI能力＋產業特徵、資料、流程、KPI與限制；非數學等式",
    "flow": [
      "Identify 原始案例",
      "Abstract 共通問題",
      "Map 目標產業",
      "Adapt 資料／規則／KPI",
      "Validate PoC／Pilot",
      "Scale 重用能力"
    ],
    "sections": [
      [
        "共通問題",
        "銀行信用卡流失、電信解約、零售失活、SaaS取消訂閱，都可抽象為留存。重用演算法／決策架構，不直接搬訓練模型；電信有解約標籤，零售未購買不等於永久流失。"
      ],
      [
        "跨產業矩陣",
        "預測：零售銷售／金融信用風險／製造故障／醫療再住院／旅宿訂房；分類：會員／詐欺／瑕疵／影像輔判／評論；推薦：商品／金融商品／維修／照護輔助／行程；最佳化：招商／資源配置／排程／醫療資源／房價房量；生成：素材／報告／技術文件／病歷摘要／企劃；Agent：營運／金融作業／生產／行政／訂房；異常：業績／交易／設備／生理／訂房。各自需合規及人工監督。"
      ],
      [
        "三種重用層級",
        "技術（異常偵測 Isolation Forest/Autoencoder）；商業方法（航空座位、旅館房間、百貨櫃位的Revenue Management，租期、品牌意願與組合效應須重建）；商業模式／創新（個人化內容→活動推薦，電信續約→升保等，金融NBA→喚醒，Digital Twin→場域模擬，SaaS→決策服務）。並非所有案例都構成真正商業模式變革。"
      ],
      [
        "銀行 NBA 到百貨",
        "Customer Feature 資產/收入/持有→RFM/CLV/等級；Behavior 信用卡/網銀→APP/POS/官網/場域；Context 市況/生命階段→檔期/樓層/品牌/商圈；Action 金融商品→券/點數/推薦；Objective 適合度/價值→增量毛利、回訪；Constraint 法規/授信→預算、權益、疲勞與隱私。"
      ],
      [
        "Horizontal × Vertical",
        "水平共用LLM、OCR、Agent框架、數據與特徵、身分、MCDA/NBA/Uplift/Optimization；垂直應用百貨招商、連鎖商品會員、餐飲回訪、旅宿定價。重用不等於資料可跨客戶共享；資料權限需隔離。跨產業降低重複成本但不能犧牲產業適配。"
      ],
      [
        "考點與延伸",
        "不是官方獨立Task，連結高影響 use case、競爭環境、商業模式轉型及產業成熟度。避免直接複製成功案例、模型、KPI、投資比重。延伸 Analogical Reasoning、Cross-industry Innovation、Benchmarking、Absorptive Capacity、Dynamic Capabilities、Platform Strategy、Economies of Scope、Business Model Innovation。"
      ]
    ],
    "labs": [
      "cross-industry"
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/pattern-multi-stage-ai.html",
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/introduction.html"
    ],
    "quiz": [
      {
        "question": "A retail company wants to adopt a customer churn prediction approach that has been successful in the telecommunications industry. What should an AI business strategist do FIRST?",
        "options": [
          "Deploy the telecommunications model without modification.",
          "Evaluate retail-specific objectives, data characteristics, and customer behavior.",
          "Use the same churn definition and success metrics as the telecommunications company.",
          "Increase the AI budget to match the telecommunications industry."
        ],
        "answer": [
          1
        ],
        "explanation": "先將主動解約改寫為零售的失活定義，檢查可用資料、干預方式及增量 KPI，再驗證模型。",
        "zh": "零售公司想借鏡電信業成功的顧客流失預測方法。AI 商業策略師應先做什麼？",
        "optionsZh": [
          "未經修改即部署電信模型。",
          "評估零售業特有的目標、資料特性及顧客行為。",
          "沿用電信公司的流失定義與成功指標。",
          "把 AI 預算提高到與電信業相同。"
        ]
      },
      {
        "question": "A company wants to reuse its AI capabilities across several industries while maintaining industry-specific differentiation. Which approach is MOST appropriate?",
        "options": [
          "Develop a completely independent AI platform for every industry.",
          "Use identical workflows and business rules across all industries.",
          "Build a reusable AI foundation with industry-specific data models and workflows.",
          "Eliminate industry-specific governance requirements."
        ],
        "answer": [
          2
        ],
        "explanation": "將模型接入及監控等基礎能力共用，再針對每個產業調整資料、決策規則、流程和合規門檻。",
        "zh": "公司希望在多個產業重用 AI 能力，同時保有產業差異化。最適合哪個做法？",
        "optionsZh": [
          "每個產業都各建一套完全獨立的平台。",
          "所有產業使用相同工作流程和商業規則。",
          "建置可重用的 AI 基礎，配合產業專屬的資料模型及流程。",
          "取消各產業特有的治理要求。"
        ]
      },
      {
        "question": "Two industries demonstrate different levels of AI maturity and face different regulatory risks. How should an organization determine its AI investment strategy?",
        "options": [
          "Allocate the same percentage of revenue to AI in both industries.",
          "Prioritize the industry with the most advanced AI technology.",
          "Replicate the investment strategy of the largest competitor.",
          "Assess industry maturity, business value, competitive dynamics, and regulatory requirements."
        ],
        "answer": [
          3
        ],
        "explanation": "用各產業的價值、風險和準備度決定投資節奏。相同預算比例或先進程度無法反映不同的治理約束。",
        "zh": "兩個產業的 AI 成熟度不同，也面臨不同監管風險。組織應如何制定投資策略？",
        "optionsZh": [
          "兩個產業投入相同營收比例。",
          "優先投資技術最先進的產業。",
          "複製最大競爭者的投資策略。",
          "評估產業成熟度、商業價值、競爭態勢及法規要求。"
        ]
      }
    ]
  }
];if(typeof module==='object'&&module.exports)module.exports=topics;else root.AIBResearchPart2=topics;})(globalThis);
