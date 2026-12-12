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
        "explanation": "期望金額相同不代表效用相同。"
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
        "explanation": "EU=0.5√2≈0.7071，CE=EU²=0.5百萬美元；B是EV，不是CE。詳見原始追問。"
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
        "explanation": "非線性價值函數反映95%後改善趨緩。"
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
        "explanation": "偏好萃取、敏感度分析；不得取代實證或合規。"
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
        "explanation": "MAUT同時考慮多屬性與不確定性。"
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
        "explanation": "排名忽略資源及依賴。"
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
        "explanation": "B+C=140，符合預算。"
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
        "explanation": "組合層級計入賦能價值，避免重複。"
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
        "explanation": "目標函數及資源、依賴限制。"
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
        "explanation": "計入重疊與交互作用。"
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
        "explanation": "標準需求、時程短、能力不足，優先成熟服務。"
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
        "explanation": "掌握差異化，通用元件可採購。"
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
        "explanation": "合作互補，IP和知識移轉保留長期能力。"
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
        "explanation": "比較TCO和治理、合規、合約。"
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
        "explanation": "混合策略掌握核心邏輯，重用成熟模型。"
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
        "explanation": "營運價值仍在，競爭者追上後相對優勢消失。"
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
        "explanation": "獨特、難模仿且能由組織實現的能力較可能持續。"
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
        "explanation": "依產業成熟度、競爭與價值決策。"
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
        "explanation": "Pilot成功不代表規模化有經濟效益。"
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
        "explanation": "未來價值不足，停止並重新配置，勿受沉沒成本影響。"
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
        "explanation": "實證增量價值及可持續成本、治理。"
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
        "explanation": "障礙可改善，設定恢復條件與重審。"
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
        "explanation": "四大評估面向，而非技術指標。"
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
        "explanation": "先適配目標、資料、行為。"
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
        "explanation": "共用基礎配合垂直資料、流程、治理。"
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
        "explanation": "依成熟度、價值、競爭、監管。"
      }
    ]
  }
];if(typeof module==='object'&&module.exports)module.exports=topics;else root.AIBResearchPart2=topics;})(globalThis);
