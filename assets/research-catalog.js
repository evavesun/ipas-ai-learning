(function(root){'use strict';const date='2026-12-06';const topics=[
['tasks','分類、回歸、分群','C01','監督式、非監督式、分類、回歸、分群','三種機器學習任務有什麼差異？','◎'],
['km','K-means','C02','質心、歐氏距離、WCSS、Silhouette、手肘法','K-means 如何反覆移動中心點？','◉'],
['tree','決策樹','C02','Gini、Entropy、Information Gain、CART、剪枝','決策樹為什麼知道第一個節點應該使用哪個特徵、哪個門檻？','♧'],
['rf','隨機森林','C02','Bootstrap、Bagging、OOB、Bias-Variance、Boosting','隨機森林為什麼不直接訓練 100 棵完全一樣的決策樹？','♧'],
['cnn','CNN','C05','Kernel、Convolution、Pooling、Stride、Padding','CNN 如何擷取局部特徵？','▦'],
['rnn','RNN','C05','Hidden State、LSTM、GRU、長期依賴','RNN 如何記住先前的資訊？','↻'],
['transformer','Transformer','C05','Attention、QKV、Embedding、位置資訊、BERT、GPT','Transformer 如何理解上下文？','⌘'],
['classification','Recall、Precision、F1','C04','混淆矩陣、Accuracy、TP、FP、FN、TN、Threshold','Recall、Precision、F1 如何衡量分類模型？','⊙'],
['regression','RMSE、MAE、MSE','C04','均方根誤差、平方誤差、離群誤差','RMSE 為什麼更加重視大誤差？','∿']
].map(([id,title,course,tags,question,icon])=>({id,title,course,tags,question,icon,date}));
const edges=[['tasks','km','任務應用'],['tasks','tree','任務應用'],['tree','rf','集成延伸'],['tree','classification','評估方法'],['rf','regression','評估方法'],['rnn','transformer','架構比較'],['cnn','transformer','架構比較'],['classification','regression','指標比較']];

const summaries=["分類預測類別；回歸預測連續數值；分群從無標籤資料探索相似群體。分類機率是數值，但仍是分類任務。","指定 K，初始化中心、分配最近群組、重新計算平均中心直到收斂。最小化 WCSS；縮放特徵避免單位主導距離，手肘法與輪廓係數輔助選 K。","分類樹比較候選特徵及門檻，以加權 Gini 或 Entropy 改善選擇切分。回歸樹可使用平方誤差；遞迴貪婪切分不保證全域最佳。限制深度、剪枝可降低過擬合。","Bootstrap 有放回抽樣與節點候選特徵隨機化降低樹之間相關性；分類整合投票或機率，回歸取平均。OOB 為未被該樹抽中的資料；Bagging 與 Boosting 不同。","Kernel 掃描局部區域，權重共享並產生特徵圖；多層學習階層特徵。Pooling 降低尺寸，Stride 控制步幅，Padding 處理邊界。","隱藏狀態依時間步傳遞並共享權重。傳統 RNN 長期依賴與梯度消失問題可由 LSTM、GRU 的門控改善。","Self-Attention 由 Q、K 匹配後加權整合 V；位置資訊表示順序，多頭注意力學習不同關係。GPT 自回歸生成通常逐步進行。","Precision=TP/(TP+FP)，Recall=TP/(TP+FN)，F1=2PR/(P+R)。類別不平衡時不可只看 Accuracy，降低門檻通常提高 Recall 但增加誤報。","MAE 為平均絕對誤差，MSE 為平均平方誤差，RMSE 為 MSE 開根號。RMSE 與原數值同單位，對大誤差更敏感，且同組誤差 RMSE≥MAE。"];
const formulas=["","WCSS = Σ‖x−μ‖²","Gini = 1−Σp²；IG = H(parent)−Σ(nᵢ/n)H(childᵢ)","Var(mean) = σ²[ρ+(1−ρ)/N]（等變異等相關假設）","","hₜ=f(Wₓxₜ+Wₕhₜ₋₁+b)","Attention(Q,K,V)=softmax(QKᵀ/√dₖ)V","F1=2TP/(2TP+FP+FN)","RMSE=√(Σ(y−ŷ)²/n)"];
const data={schema_version:1,topics:topics.map((t,i)=>({...t,lesson:'pages/research-day01-20261206.html?topic='+t.id+'#'+t.id,summary:summaries[i],formula:formulas[i],history:[{date:t.date,question:t.question,kind:'整理後研究問題'}],references:t.id==='transformer'?['https://arxiv.org/abs/1706.03762']:[]})),edges};

// 2026-12-06 C02 follow-up: preserve the existing rf node and all previous lessons.
const c02Topics=[
  {
    "id": "knn",
    "title": "KNN（K 最近鄰）",
    "course": "C02",
    "tags": "KNN、K-nearest neighbors、歐氏距離、距離加權、監督式、分類、回歸、標準化、維度災難",
    "question": "KNN 與 SVM 差異是什麼",
    "icon": "◎",
    "summary": "預測時搜尋距離最近的 K 筆已標記樣本，分類採多數決或距離加權，回歸取鄰居平均。K 過小對雜訊敏感，過大可能抹平局部結構。與 SVM 的最大間隔不同；K-means 無標籤，DBSCAN 用密度發現未知群。特徵縮放須避免資料洩漏。",
    "formula": "d(x,y)=√Σ(xᵢ−yᵢ)²；分類 = argmax 鄰居票數",
    "history": [
      {
        "date": "2026-12-06",
        "question": "KNN 與 SVM 差異是什麼",
        "kind": "原始研究問題"
      }
    ],
    "references": [
      "https://scikit-learn.org/stable/modules/neighbors.html"
    ],
    "date": "2026-12-06",
    "lesson": "pages/research-c02-20261206.html?topic=knn#knn"
  },
  {
    "id": "svm",
    "title": "SVM（支援向量機）",
    "course": "C02",
    "tags": "SVM、SVC、SVR、Hyperplane、Margin、Support Vector、Kernel Trick、RBF、Soft Margin、C、Gamma、Hinge Loss",
    "question": "KNN 與 SVM 差異是什麼",
    "icon": "∿",
    "summary": "監督式分類以最大間隔及分類違規代價學習決策邊界。硬間隔支援向量決定邊界；核技巧透過隱式內積建模非線性。C 控制違規懲罰；RBF Gamma 控制影響範圍；需驗證選參數。原生分數非機率，必要時另行校準。",
    "formula": "wᵀx+b=0；margin=2/‖w‖；min ½‖w‖²+CΣξᵢ；RBF=exp(−γ‖x−z‖²)",
    "history": [
      {
        "date": "2026-12-06",
        "question": "KNN 與 SVM 差異是什麼",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-06",
        "question": "SVM是什麼",
        "kind": "原始追問"
      }
    ],
    "references": [
      "https://scikit-learn.org/stable/modules/svm.html",
      "https://scikit-learn.org/stable/modules/calibration.html"
    ],
    "date": "2026-12-06",
    "lesson": "pages/research-c02-20261206.html?topic=svm#svm"
  },
  {
    "id": "dbscan",
    "title": "DBSCAN（密度分群）",
    "course": "C02",
    "tags": "DBSCAN、eps、Epsilon、MinPts、min_samples、Core Point、Border Point、Noise、OPTICS、HDBSCAN、階層式分群、人流熱區",
    "question": "DBSCAN 是什麼",
    "icon": "◉",
    "summary": "非監督式分群，以局部密度和核心點連通性形成群集，不需指定群數，可識別不規則群及雜訊。核心點鄰域達 MinPts（含自己），邊界點鄰近核心但不達標，其餘為雜訊。固定 ε 對不同密度較難兼顧，可延伸 OPTICS、HDBSCAN。零售人流熱區、會員探索、異常交易；雜訊不等於錯誤或詐欺。",
    "formula": "Nε(p)={q | d(p,q)≤ε}；|Nε(p)|≥MinPts → 核心點",
    "history": [
      {
        "date": "2026-12-06",
        "question": "DBSCAN 是什麼",
        "kind": "原始研究問題"
      }
    ],
    "references": [
      "https://scikit-learn.org/stable/modules/clustering.html"
    ],
    "date": "2026-12-06",
    "lesson": "pages/research-c02-20261206.html?topic=dbscan#dbscan"
  },
  {
    "id": "logistic",
    "title": "Logistic Regression（邏輯斯迴歸）",
    "course": "C02",
    "tags": "Logistic Regression、Sigmoid、Logit、Odds、Binary Cross Entropy、Log Loss、Threshold、機率校準、流失預測、Uplift",
    "question": "RF Regressor、Logistic 是什麼",
    "icon": "∿",
    "summary": "名稱含回歸但主要用於分類。線性分數經 Sigmoid 轉成機率，再以門檻判類；學習權重以最小化交叉熵（可加正則化）。門檻改變類別不改變機率。係數反映 log-odds 關聯而非因果。預測購買機率不等於行銷介入增量；Uplift 需因果識別與驗證。",
    "formula": "z=wᵀx+b；p=1/(1+e⁻ᶻ)；log(p/(1−p))=z；L=−[y ln p+(1−y)ln(1−p)]",
    "history": [
      {
        "date": "2026-12-06",
        "question": "RF Regressor、Logistic 是什麼",
        "kind": "原始研究問題"
      }
    ],
    "references": [
      "https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression",
      "https://scikit-learn.org/stable/modules/calibration.html",
      "https://scikit-learn.org/stable/modules/model_evaluation.html"
    ],
    "date": "2026-12-06",
    "lesson": "pages/research-c02-20261206.html?topic=logistic#logistic"
  }
];
const rfTopic=data.topics.find(t=>t.id==='rf');
rfTopic.tags += '、RF Regressor、RF Classifier、Regression Tree、SSE、MSE、CLV';
rfTopic.summary += ' 2026-12-06 延伸：回歸樹比較切分前後平方誤差，標準平方誤差葉節點輸出平均值；森林平均各樹數值預測。標準森林難以外推未見目標範圍。用 MAE、RMSE、R² 評估。';
rfTopic.formula += '；ŷ(x)=Σfₘ(x)/M；SSE=Σ(y−ȳ)²';
rfTopic.history.push({"date":"2026-12-06","question":"RF Regressor、Logistic 是什麼","kind":"原始研究問題"});
rfTopic.references.push('https://scikit-learn.org/stable/modules/ensemble.html','https://scikit-learn.org/stable/modules/tree.html');
rfTopic.lesson="pages/research-c02-20261206.html?topic=rf#rf";
data.topics.push(...c02Topics);
data.edges.push(...[["tasks","knn","監督式任務"],["tasks","svm","監督式任務"],["knn","svm","模型比較"],["knn","km","易混淆概念"],["knn","dbscan","鄰居與密度比較"],["km","dbscan","分群方法比較"],["tasks","dbscan","非監督式任務"],["tasks","logistic","分類任務"],["svm","logistic","分類目標比較"],["logistic","classification","門檻與分類評估"],["svm","classification","分類評估"],["knn","classification","分類評估"],["knn","regression","回歸評估"],["rf","logistic","預測模型選型"]]);

const aibTopics=[
  {
    "id": "business-alignment",
    "title": "Business Alignment｜商業目標對齊",
    "course": "B02",
    "tags": "Business Alignment、KPI、Baseline、Uplift、ROI、策略一致性",
    "question": "AIB 的 Business alignment 是說什麼？",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=business-alignment#business-alignment",
    "summary": "由商業目標辨識問題、AI 情境、所需能力、基準 KPI、增量效益。選擇最適工具而非為 AI 而 AI；技術分數不代表商業價值。",
    "formula": "ROI=(增量效益−成本)/成本；增量效果=實驗組結果−對照組結果（隨機實驗等適當設計）",
    "history": [
      {
        "date": "2026-12-12",
        "question": "AIB 的 Business alignment 是說什麼？",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回完整商業對齊流程、會員策略分支、F1 與 ROI 對照及雙語題解。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/benefits-management.html"
    ]
  },
  {
    "id": "value-driver-tree",
    "title": "Value Driver Tree｜價值驅動樹",
    "course": "B03",
    "tags": "VDT、KPI Tree、Sensitivity Analysis、What-if、ROI、因果迴路",
    "question": "Value Driver Tree 是什麼？",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=value-driver-tree#value-driver-tree",
    "summary": "把企業價值逐層分解為財務指標、營運驅動因子與可採取的行動；用數學關係做情境與敏感度分析，但不能證明因果。",
    "formula": "會員營收=會員數×月消費活躍率×活躍會員平均消費頻率×平均客單價；ROI=(增量毛利−成本)/成本",
    "history": [
      {
        "date": "2026-12-12",
        "question": "Value Driver Tree 是什麼？",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回價值驅動樹、因果迴路、營收敏感度與投資報酬的計算。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/what-is-value-based-management",
      "https://help.sap.com/docs/SAP_ANALYTICS_CLOUD"
    ]
  },
  {
    "id": "portfolio-prioritization",
    "title": "Portfolio Prioritization｜投資組合優先排序",
    "course": "B02",
    "tags": "Portfolio、Value Feasibility Matrix、Weighted Scoring、Enabler、Opportunity Cost、70–20–10、Sunk Cost",
    "question": "AIB 的 Portfolio prioritization｜投資組合內容是什麼？",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=portfolio-prioritization#portfolio-prioritization",
    "summary": "在價值、可行性、永續性、策略一致性下評估候選專案；排序不能取代資源配置，需考慮依賴、共用能力、時間及風險。",
    "formula": "Sᵢ=Σwⱼsᵢⱼ；ROI=(效益−成本)/成本；Σwⱼ=1",
    "history": [
      {
        "date": "2026-12-12",
        "question": "AIB 的 Portfolio prioritization｜投資組合內容是什麼？",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回四象限、70／20／10 示意與含前置條件的預算配置。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/portfolio-management.html",
      "https://analysisfunction.civilservice.gov.uk/policy-store/an-introductory-guide-to-mcda/"
    ]
  },
  {
    "id": "mcda",
    "title": "MCDA｜多準則決策分析",
    "course": "B02",
    "tags": "MCDA、MADM、MODM、WSM、AHP、TOPSIS、CR、Swing Weighting、Rank Reversal、敏感度",
    "question": "我想繼續研究 MCDA。",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=mcda#mcda",
    "summary": "多準則決策以明確準則、權重、價值尺度與可行條件比較方案；WSM 加總，AHP 兩兩比較，TOPSIS 以理想解距離排序。",
    "formula": "WSM=Σwⱼxᵢⱼ；AHP gᵢ=(Πaᵢⱼ)^(1/n), wᵢ=gᵢ/Σg；CI=(λmax−n)/(n−1), CR=CI/RI；TOPSIS Cᵢ=D⁻/(D⁺+D⁻)",
    "history": [
      {
        "date": "2026-12-12",
        "question": "我想繼續研究 MCDA。",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回 AHP、TOPSIS 計算、必要條件閘門與零售決策架構。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://analysisfunction.civilservice.gov.uk/policy-store/an-introductory-guide-to-mcda/",
      "https://www.gov.uk/government/publications/multi-criteria-analysis-manual-for-making-government-policy"
    ]
  },
  {
    "id": "pareto-optimality",
    "title": "Pareto Optimality｜帕累托最適",
    "course": "B02",
    "tags": "Pareto Dominance、Frontier、Knee Point、Epsilon Constraint、NSGA-II、80/20、非支撐解",
    "question": "請繼續教我 Pareto Optimality。",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=pareto-optimality#pareto-optimality",
    "summary": "非支配解在所有可行方案中無法不犧牲其他目標而改善任何目標。先找前緣，再按偏好、門檻選擇；不能僅以單一專案支配關係排除有相依性的組合。",
    "formula": "A支配B ⇔ ∀j fⱼ(A)≥fⱼ(B) 且 ∃k fₖ(A)>fₖ(B)（均最大化）；O(n²m)；邊際效益=ΔBenefit/ΔCost",
    "history": [
      {
        "date": "2026-12-12",
        "question": "請繼續教我 Pareto Optimality。",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回膝點、ε 限制法、加權無法涵蓋的非支撐解及招商配置應用。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://pymoo.org/getting_started/part_3.html",
      "https://kitchingroup.cheme.cmu.edu/discopt/notebooks/tutorial_multiobjective.html"
    ]
  },
  {
    "id": "utility-theory",
    "title": "Utility Theory｜效用理論",
    "course": "B02",
    "tags": "Utility、EV、EU、CE、Risk Premium、MAVT、MAUT、Prospect Theory、非線性價值函數、Jensen、Standard Gamble",
    "question": "好，繼續 Utility Theory。",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=utility-theory#utility-theory",
    "summary": "效用描述偏好而非單純金額；先將結果轉換為效用再依機率加權，反函數得到確定等價。非線性價值函數可用於 MCDA，風險與多屬性交互需另建模。",
    "formula": "EV=Σpᵢxᵢ；EU=ΣpᵢU(xᵢ)；CE=U⁻¹(EU)；RP=EV−CE；V=Σwⱼvⱼ(xⱼ)",
    "history": [
      {
        "date": "2026-12-12",
        "question": "好，繼續 Utility Theory。",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "先跟我說 Q2 的公式怎麼算。",
        "kind": "原始追問"
      },
      {
        "date": "2026-12-12",
        "question": "我還是看不懂，有沒有什麼更簡單的說法？",
        "kind": "原始追問"
      },
      {
        "date": "2026-12-12",
        "question": "那這個問題的解答是什麼？",
        "kind": "原始追問"
      },
      {
        "date": "2026-12-12",
        "question": "補回 Q2 百萬美元口徑、三段追問、反查曲線及非線性價值比較。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://analysisfunction.civilservice.gov.uk/policy-store/an-introductory-guide-to-mcda/",
      "https://plato.stanford.edu/entries/rationality-normative-utility/",
      "https://doi.org/10.2307/1914185"
    ]
  },
  {
    "id": "portfolio-optimization",
    "title": "Portfolio Optimization｜投資組合最佳化",
    "course": "B02",
    "tags": "Knapsack、LP、IP、MILP、CP、NLP、Branch and Bound、Dependency、Synergy、Portfolio Frontier",
    "question": "好，可以繼續 Portfolio Optimization。",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=portfolio-optimization#portfolio-optimization",
    "summary": "以決策變數、目標函數、預算、人力及依賴限制，搜尋最佳專案組合；考慮綜效、重疊、風險關聯及多目標前緣。",
    "formula": "xᵢ∈{0,1}；max Σvᵢxᵢ；Σcᵢxᵢ≤B；Σhᵢxᵢ≤H；x_E≤x_A；V=Σvᵢxᵢ+Σᵢ<ⱼsᵢⱼxᵢxⱼ",
    "history": [
      {
        "date": "2026-12-12",
        "question": "好，可以繼續 Portfolio Optimization。",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "依目標、資源與依賴自動套用最佳組合，並補回剪枝與招商配置例題。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/portfolio-management.html",
      "https://developers.google.com/optimization/pack/knapsack",
      "https://developers.google.com/optimization/cp",
      "https://neos-guide.org/guide/types/integer/"
    ]
  },
  {
    "id": "build-buy-partner",
    "title": "Build / Buy / Partner｜自建、採購、合作",
    "course": "B02",
    "tags": "Build Buy Partner、TCO、Reuse、Hybrid、VRIO、Vendor Lock-in、IP、SLA、TCE、Make-or-Buy",
    "question": "AIB 的 Build / Buy / Partner 在說什麼？",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=build-buy-partner#build-buy-partner",
    "summary": "按預算、時程、內外部能力、廠商方案、合規決定能力取得方式；核心差異化可自建，通用成熟能力可採購／重用，合作補足專長。",
    "formula": "TCO(T)=初期建置+Σ年度營運、整合、治理、退出等成本；簡化=I+T×O",
    "history": [
      {
        "date": "2026-12-12",
        "question": "AIB 的 Build / Buy / Partner 在說什麼？",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回自建、採購與合作的選型準則、累積 TCO 與分層採購架構。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://aws.amazon.com/marketplace/",
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/"
    ]
  },
  {
    "id": "competitive-advantage",
    "title": "Competitive Advantage｜競爭優勢",
    "course": "B02",
    "tags": "Competitive Advantage、Parity、Porter、RBV、VRIO、Business Model Transformation、Moat、Dynamic Capabilities",
    "question": "AIB Competitive advantage 在說什麼？",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=competitive-advantage#competitive-advantage",
    "summary": "AI營運效益不等於相對競爭優勢；透過成本、差異化、集中策略及難模仿資源建立可持續優勢，依產業成熟度與競爭態勢投資。",
    "formula": "相對效率優勢=競爭者單位成本或工時−自身單位成本或工時（品質等條件相同）",
    "history": [
      {
        "date": "2026-12-12",
        "question": "AIB Competitive advantage 在說什麼？",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回相對競爭優勢、Porter 策略與 VRIO 的證據判斷。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://doi.org/10.1177/014920639101700108",
      "https://www.isc.hbs.edu/strategy/business-strategy/Pages/competitive-advantage.aspx"
    ]
  },
  {
    "id": "scale-pause-terminate",
    "title": "Scale / Pause / Terminate｜擴大、暫停、終止",
    "course": "B02",
    "tags": "Scale、Pause、Terminate、PoC、Pilot、Stage-Gate、Unit Economics、Sunk Cost、Resume Criteria、Kill Criteria",
    "question": "AWS AIB 的 Scale / Pause / Terminate 是什麼？",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=scale-pause-terminate#scale-pause-terminate",
    "summary": "依實際商業價值、可行性、永續性、策略一致性分階段審查；Scale須可複製且治理與成本可控；Pause有可改善障礙與恢復條件；Terminate基於未來價值而非沉沒成本。",
    "formula": "月淨效益=Q×(單位節省−單位變動成本)−固定成本；損益兩平 Q=F/(s−c)，s>c；ROI=(效益−成本)/成本",
    "history": [
      {
        "date": "2026-12-12",
        "question": "AWS AIB 的 Scale / Pause / Terminate 是什麼？",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回試點、規模化損益兩平、安全閘門與退出條件。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/whitepapers/latest/aws-caf-business-perspective/portfolio-management.html",
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/introduction.html"
    ]
  },
  {
    "id": "cross-industry",
    "title": "Cross-industry｜跨產業 AI 應用",
    "course": "B02",
    "tags": "Cross-industry、Analogical Reasoning、Horizontal AI、Vertical AI、NBA、Revenue Management、Economies of Scope、Benchmarking",
    "question": "AIB 的 Cross-industry 是說什麼？",
    "icon": "◇",
    "date": "2026-12-12",
    "lesson": "pages/research-aib-20261212.html?topic=cross-industry#cross-industry",
    "summary": "辨識不同產業的共通商業問題、可重用技術及經營模式，依資料、流程、指標與法規重新適配，驗證價值而非照搬模型。",
    "formula": "跨產業方案=共通AI能力＋產業特徵、資料、流程、KPI與限制；非數學等式",
    "history": [
      {
        "date": "2026-12-12",
        "question": "AIB 的 Cross-industry 是說什麼？",
        "kind": "原始研究問題"
      },
      {
        "date": "2026-12-12",
        "question": "補回跨產業移轉步驟與水平基礎能力、垂直應用的混合架構。",
        "kind": "教材補充與互動驗證"
      }
    ],
    "references": [
      "https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01-domain2.html",
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/pattern-multi-stage-ai.html",
      "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-gen-ai-maturity-model/introduction.html"
    ]
  }
];
data.topics.push(...aibTopics);
data.edges.push(...[["business-alignment","value-driver-tree","商業應用"],["business-alignment","portfolio-prioritization","前置知識"],["value-driver-tree","portfolio-prioritization","評估方法"],["portfolio-prioritization","mcda","評估方法"],["mcda","pareto-optimality","比較概念"],["mcda","utility-theory","改良模型"],["pareto-optimality","portfolio-optimization","前置知識"],["utility-theory","portfolio-optimization","評估方法"],["portfolio-prioritization","portfolio-optimization","改良模型"],["business-alignment","build-buy-partner","商業應用"],["build-buy-partner","competitive-advantage","商業應用"],["competitive-advantage","cross-industry","商業應用"],["portfolio-prioritization","scale-pause-terminate","商業應用"],["value-driver-tree","scale-pause-terminate","評估方法"],["classification","business-alignment","評估方法"],["classification","pareto-optimality","商業應用"],["logistic","cross-industry","商業應用"],["portfolio-optimization","build-buy-partner","商業應用"]]);
// C03 · Units 1–2 share one research lesson. These IDs also name Obsidian notes.
const c03Date='2026-12-13';
const c03Reading={
  grain:'https://www.kimballgroup.com/2008/11/fact-tables/',
  types:'https://aws.amazon.com/compare/the-difference-between-structured-data-and-unstructured-data/',
  analytics:'https://aws.amazon.com/what-is/data-analytics/',
  time:'https://docs.feast.dev/getting-started/concepts/point-in-time-joins',
  leakage:'https://scikit-learn.org/stable/common_pitfalls.html',
  center:'https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm',
  spread:'https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm',
  normal:'https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm',
  skew:'https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm',
  box:'https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm',
  outlier:'https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm',
  pearson:'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.pearsonr.html',
  experiments:'https://online.stat.psu.edu/stat503/Lesson01',
  interval:'https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm'
};
const c03Topics=[
  {
    id:'data-grain', title:'分析單位、資料粒度與主鍵', icon:'▤',
    tags:'資料與分析目標、Unit of Analysis、Granularity、Grain、主鍵、複合主鍵、JOIN、購物籃、結構化、半結構化、非結構化、JSON、Fact Table、Dimension Table、GIGO',
    question:'同一份交易資料，為什麼每位會員平均消費 3,000 元，每筆交易卻是 1,500 元？',
    summary:'分析單位決定分母，粒度說明每列代表什麼。6 筆交易、3 人、2 櫃，共 5 組會員與櫃位。對齊明細與快照的主鍵，避免 2 筆交易與 3 張券直接關聯後營收被算成 3 倍。表格欄位和欄位中的自然語言可以有不同結構。',
    formula:'每人平均＝Σ金額 / 消費會員數；每筆平均＝Σ金額 / 交易數；回購率＝期間內回購人數 / 符合資格會員數',
    references:[c03Reading.grain,c03Reading.types]
  },
  {
    id:'time-windows', title:'時間窗與資料洩漏', icon:'◷',
    tags:'觀察窗、目標窗、Observation Window、Target Window、Data Leakage、Timestamp、事件時間、可用時間、Feature Store、Point-in-Time Correctness、特徵、標籤、回購預測',
    question:'事件已發生卻尚未入庫，可以當成預測特徵嗎？',
    summary:'以預測基準點切開建立特徵和觀察標籤的期間。回放歷史須同時檢查事件時間與可用時間。不可把未來核銷、未到資料或跨集合重複樣本帶入評估。先切分，再用訓練集估計前處理參數。',
    formula:'X 取自 [t−90天,t) 且預測前可取得；Y＝1{在 [t,t＋30天) 回購}；P(Y＝1|X)＝1/(1＋exp(−β₀−ΣβᵢXᵢ))',
    references:[c03Reading.time,c03Reading.leakage]
  },
  {
    id:'analytics-goals', title:'四大分析方法與發券決策', icon:'◇',
    tags:'描述分析、診斷分析、預測分析、處方分析、Descriptive、Diagnostic、Predictive、Prescriptive Analytics、Value Driver Tree、NBA、Uplift、MCDA',
    question:'預測流失率最高的人，應該優先拿到優惠券嗎？',
    summary:'從營收下降 15% 分解人流、轉換與人均消費，區分已發生結果、待驗證原因、未來機率和受限決策。A 風險最高，B 預估挽回效果最大；若成本高於增量毛利，應保留不發券選項。',
    formula:'營收＝人流 × 購買轉換率 × 每位購買者消費；淨效益＝(無券流失率−有券流失率) × 挽回毛利−發券成本',
    references:[c03Reading.analytics,c03Reading.experiments]
  },
  {
    id:'central-tendency', title:'集中趨勢與 VIP 消費', icon:'◎',
    tags:'統計基礎與分布、Mean、Median、Mode、平均數、中位數、眾數、雙眾數、Robustness、穩健性、極端值、會員消費',
    question:'平均每位消費 400 元，為什麼八成會員都低於平均？',
    summary:'平均數反映全部金額，排序中位數對極端值較穩健，眾數可用於品牌等無自然排序的類別。五人合計 2,000 元，一人貢獻 60%，典型消費僅 200 元。報表應一併呈現集中度與分布。',
    formula:'x̄＝Σxᵢ/n；偶數筆中位數＝排序後中央兩值的平均；眾數＝出現頻次最高的值',
    references:[c03Reading.center]
  },
  {
    id:'dispersion', title:'變異數、標準差與抽樣', icon:'∿',
    tags:'母體、樣本、離散程度、Variance、Standard Deviation、自由度、Bessel、貝塞爾校正、n−1、CV、變異係數、MAE、MSE、RMSE、MCDA',
    question:'兩櫃平均營收相同，如何量波動？為什麼樣本估計常除以 n−1？',
    summary:'平方離差避免正負抵銷，開根號還原單位。估計平均後只餘 n−1 個自由度，校正變異數不保證標準差也不偏。不同規模可以比較正且遠離零的比例尺度 CV，另須檢查趨勢與季節。',
    formula:'σ²＝Σ(xᵢ−μ)²/N；s²＝Σ(xᵢ−x̄)²/(n−1)；σ＝√σ²；CV＝σ/μ × 100%；A 櫃 250/5＝50，250/4＝62.5',
    references:[c03Reading.spread,c03Reading.interval]
  },
  {
    id:'distribution-iqr', title:'常態、偏態與 IQR 離群值', icon:'▥',
    tags:'Normal、Gaussian、68–95–99.7、Skewness、右偏、左偏、Z-score、四分位距、Box Plot、箱型圖、Outlier、RobustScaler、Winsorization、Log Transformation',
    question:'箱型圖標出的高消費，是真正的 VIP 還是錯誤資料？',
    summary:'近似常態才可套用經驗涵蓋比例。偏態看長尾。Q1＝300、Q3＝700，界線為 −300 和 1,300，最大界內值 800。3,000 是待查的離群點。核對單位、重複與研究範圍後，保留真實 VIP 並視目的分群。',
    formula:'Z＝(x−μ)/σ；IQR＝Q3−Q1；下界＝Q1−1.5 IQR；上界＝Q3＋1.5 IQR；穩健縮放＝(x−Median)/IQR（IQR 非零）',
    references:[c03Reading.normal,c03Reading.skew,c03Reading.box,c03Reading.outlier]
  },
  {
    id:'correlation', title:'Pearson 相關與非線性', icon:'∪',
    tags:'相關係數、共變異數、Covariance、Pearson、Spearman、Kendall、Mutual Information、互資訊、U 型、推播、行銷疲勞、非線性、零相關',
    question:'相關係數為 0，是否代表兩個變數完全沒有關係？',
    summary:'相關強度看絕對值，正負看方向。對稱取樣的 Y＝X² 和倒 U 型推播範例都有零線性相關，但仍存在可預測的關係。分母為零時 r 未定義。搭配散佈圖、排序關係或非線性模型評估。',
    formula:'r＝Σ[(xᵢ−x̄)(yᵢ−ȳ)] / √[Σ(xᵢ−x̄)² × Σ(yᵢ−ȳ)²]；ρ＝Cov(X,Y)/(σX σY)',
    references:[c03Reading.pearson]
  },
  {
    id:'causal-lift', title:'相關、因果與 A/B 增量', icon:'△',
    tags:'Correlation、Causation、Confounding、混淆變數、反向因果、隨機分派、A/B Test、Absolute Uplift、Relative Lift、因果森林、Causal Forest、Treatment Effect、增量效果',
    question:'核銷會員多花 150%，如何確認發券真的增加購買？',
    summary:'高購買意願與既有資格都可能造成觀察差異。對合格會員隨機發券或不發，依原分組比較。兩組各 5,000 人，20% 對 15% 代表增加 5 個百分點，估計多 250 人購買。檢查區間、成本與組間干擾。',
    formula:'絕對提升＝pT−pC；相對提升＝(pT−pC)/pC（pC≠0）；估計增量人數＝nT × (pT−pC)；τ(x)＝E[Y(1)−Y(0)|X＝x]',
    references:[c03Reading.experiments,c03Reading.interval]
  }
];
data.topics.push(...c03Topics.map((t,i)=>({
  ...t, course:'C03',date:c03Date,lesson:'pages/research-c03-20261213.html?topic='+t.id+'#'+t.id,
  history:[
    {date:c03Date,kind:i<3?'原始研究問題':'原始追問',question:i<3?'C03的 第一節的重點是什麼，有什麼概念或考題':'好繼續第二節的內容教學：統計基礎與分布'},
    {date:c03Date,kind:'教學延伸問題',question:t.question},
    {date:c03Date,kind:'實作與複習',question:[
      '切換交易分母，核對 5 組會員與櫃位，再重現多對多加總錯誤。',
      '調整觀察天數，檢驗遲到與邊界事件，辨識洩漏。',
      '試算發券成本與毛利。完成第一節 10 題題組設計，保留第 10 題複選與組合單選兩版。',
      '改變 VIP 消費，比較平均、中位、眾數與營收占比。',
      '切換兩個櫃位及母體、樣本分母，逐項展開平方離差。',
      '切換常態、左右偏態，移動最後一筆消費觀察上鬚與離群點。',
      '切換直線、U 型、倒 U 型與固定值，對照線性趨勢。',
      '比較兩組購買率、百分點與相對增幅，整理第二節 15 題計算與情境測驗。'
    ][i]}
  ]
})));
data.edges.push(
  ['data-grain','time-windows','前置知識'],['data-grain','analytics-goals','前置知識'],
  ['data-grain','central-tendency','前置知識'],['time-windows','logistic','商業應用'],
  ['time-windows','classification','評估方法'],['analytics-goals','value-driver-tree','組成原理'],
  ['analytics-goals','tasks','比較概念'],['analytics-goals','mcda','商業應用'],
  ['central-tendency','dispersion','前置知識'],['central-tendency','distribution-iqr','組成原理'],
  ['dispersion','distribution-iqr','前置知識'],['dispersion','regression','比較概念'],
  ['dispersion','mcda','商業應用'],['distribution-iqr','dbscan','比較概念'],
  ['dispersion','correlation','組成原理'],['correlation','causal-lift','比較概念'],
  ['causal-lift','analytics-goals','商業應用']
);
// C03 · Unit 03. The stable IDs also resolve earlier chat quiz topic links.
const unit3Date='2026-12-25';
const unit3Prompt='C03 的 資料清洗與品質有沒有什麼重點';
const unit3Sources={
  rules:'https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework',
  keys:'https://www.postgresql.org/docs/current/ddl-constraints.html',
  join:'https://pandas.pydata.org/docs/user_guide/merging.html',
  mechanisms:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4244574/',
  impute:'https://scikit-learn.org/stable/modules/impute.html'
};
const unit3Topics=[
  {
    id:'data-quality',title:'資料清洗與品質的六大維度',icon:'◎',
    question:'CRM 和 APP 同時記成 40 歲，如何區分有效性、一致性和準確性？',
    tags:'資料清洗與品質、Data Cleaning、Data Quality、完整性、唯一性、有效性、一致性、及時性、準確性、資料契約、完整率、SLA、零售分析',
    summary:'清洗前確認決策用途、資料粒度與截止時間，檢查缺失、重複、離群、格式及關聯。有效性看規則，一致性比系統，準確性要有事實依據。生日已填 8,500 筆、應填 10,000 筆，完整率為 85%。',
    formula:'完整率＝有值筆數 ÷ 應填筆數 × 100%。達標差額＝max(0, 向上取整(應填筆數 × 目標比例) − 已填筆數)。',
    references:[unit3Sources.rules,unit3Sources.keys],
    practice:'切換年齡與憑證，調整完整率目標，整理六題百貨情境練習與解析。'
  },
  {
    id:'transaction-reconciliation',title:'POS 明細去重、JOIN 倍增與銷售對帳',icon:'▤',
    question:'付款 3,000 元，合併領券明細後卻顯示 9,000 元，怎麼查是哪一步多算？',
    tags:'POS、交易去重、複合主鍵、外鍵、Referential Integrity、JOIN Fanout、多對多、重送、退貨、離群值、銷售對帳、零售分析',
    summary:'先釐清交易與明細的唯一鍵，再分辨重送、更正及退貨。兩筆訂單和三張券只按會員配對會得到六列。會員層級報表需兩邊各自彙總後合併，對照原始筆數、金額和未匹配交易。',
    formula:'同鍵兩表有 m、n 列，配對列數＝m × n。高估比例＝(合併後加總 − 原始金額) ÷ 原始金額。9,000 元高於 3,000 元達 200%。',
    references:[unit3Sources.keys,unit3Sources.join,c03Reading.outlier],
    practice:'改變券數與合併方式，再把兩筆訂單都改成 500 元，驗證金額去重會漏算真實訂單。'
  },
  {
    id:'missing-data',title:'缺失機制、填補與缺失指標',icon:'◫',
    question:'會員近 30 天沒有 APP 開啟紀錄，什麼條件下才能填 0？',
    tags:'NULL、缺失值、Missing Value、MCAR、MAR、MNAR、Imputation、中位數、眾數、Missing Indicator、SDK、資料洩漏、喚醒名單、零售分析',
    summary:'先確認適用範圍、追蹤權限、身分匹配、事件是否到齊。MCAR、MAR、MNAR 描述缺失與已知及未知資訊的關係。模型可搭配缺失指標，填補參數只由訓練集估計。不可拿填補值補登營業額。',
    formula:'M＝1 代表原值缺失，M＝0 代表已觀測。100、200、300、400、99,000 的平均數為 20,000，中位數為 300。',
    references:[unit3Sources.mechanisms,unit3Sources.impute,c03Reading.leakage],
    practice:'比較直接補零與限定全期可觀測兩種名單，再調整 VIP 消費，觀察兩種填補估計的差距。'
  }
];
data.topics.push(...unit3Topics.map(({practice,...t})=>({
  ...t,course:'C03',date:unit3Date,lesson:'pages/research-c03-20261213.html?topic='+t.id+'#'+t.id,
  history:[{date:unit3Date,kind:'原始研究問題',question:unit3Prompt},
    {date:unit3Date,kind:'教學延伸問題',question:t.question},
    {date:unit3Date,kind:'實作與複習',question:practice}]
})));
for(const [id,question] of [
  ['data-grain','去重須先定義明細鍵，再按會員層級核對合併前後的交易合計與領券數。'],
  ['central-tendency','研究金額缺失時平均值與中位數受極端消費影響的程度，區分模型填補與營業額核實。'],
  ['distribution-iqr','對照真實 VIP、負值退貨與輸入錯誤，檢查超出 IQR 界線後應調閱的憑證。'],
  ['time-windows','以 1～9 月估計填補值，固定套用到後續驗證與測試月份，檢查前處理洩漏。']
]){
  data.topics.find(t=>t.id===id).history.push({date:unit3Date,kind:'第三節延伸',question});
}
data.edges.push(
  ['data-grain','transaction-reconciliation','前置知識'],
  ['distribution-iqr','transaction-reconciliation','商業應用'],
  ['central-tendency','missing-data','前置知識'],
  ['time-windows','missing-data','前置知識'],
  ['transaction-reconciliation','data-quality','評估方法'],
  ['missing-data','data-quality','組成原理'],
  ['data-quality','analytics-goals','商業應用'],
  ['data-quality','value-driver-tree','商業應用']
);


// Keep quiz topic aliases separate from stable research IDs and original histories.
const c03Prompts=[
  "好，繼續 C03 第四節「尺度轉換」的教學，有什麼重點跟常見考題？",
  "請繼續「類別編碼與特徵工程」",
  "請繼續 C03 第六節「降維與資料洩漏」的教學，有什麼重點跟常見考題？",
  "請繼續 C03 第七節「零售案例、考點與顧問延伸」的教學，有什麼重點跟常見考題？"
];
const c03More=[
  {
    "id": "feature-scaling",
    "unit": 4,
    "title": "尺度轉換與距離",
    "aliases": [
      "min-max",
      "min-max-scaling",
      "minmax-scaling",
      "z-score",
      "zscore",
      "robust-scaling",
      "scaling",
      "standardization",
      "min-max-range",
      "min-max-extrapolation",
      "z-score-distribution",
      "zero-iqr"
    ],
    "tags": "Min-Max、Z-score、Robust Scaling、IQR、標準化、正規化、偏態、log1p、VIP",
    "question": "把金額改成千元，誰會成為最近鄰？",
    "summary": "量綱會改變距離。訓練範圍外可超界，標準化仍會偏態。分母為零須另訂規則。",
    "formula": "(x−min)/(max−min) ｜ (x−μ)/σ ｜ (x−median)/IQR",
    "practice": "換算三位會員距離並加入大額 VIP，再比較三種轉換。",
    "references": [
      "https://scikit-learn.org/stable/modules/preprocessing.html",
      "https://scikit-learn.org/stable/common_pitfalls.html"
    ]
  },
  {
    "id": "scale-models",
    "unit": 4,
    "title": "模型的尺度敏感性",
    "aliases": [
      "model-sensitivity",
      "scale-sensitivity",
      "scaling-models",
      "scaling-leakage"
    ],
    "tags": "KNN、DBSCAN、K-means、RBF、SVM、決策樹、梯度、MCDA",
    "question": "哪些方法對欄位單位敏感？",
    "summary": "距離、梯度與變異量受尺度影響，逐欄切分的樹通常保留排序。權重須另做決策。",
    "formula": "d = √Σwⱼ(Δzⱼ)²",
    "practice": "用並列距離檢查門檻與權重，固定訓練期的尺度。",
    "references": [
      "https://scikit-learn.org/stable/modules/preprocessing.html",
      "https://scikit-learn.org/stable/common_pitfalls.html"
    ]
  },
  {
    "id": "categorical-encoding",
    "unit": 5,
    "title": "類別編碼與高基數",
    "aliases": [
      "one-hot-encoding",
      "ordinal-encoding",
      "multi-hot-encoding",
      "feature-hashing",
      "target-encoding",
      "embedding"
    ],
    "tags": "One-Hot、Ordinal、Multi-Hot、Hashing、Embedding、頻率、目標編碼、Target Encoding、OOF",
    "question": "餐飲、美妝與服飾能直接編成 1、2、3 嗎？",
    "summary": "按順序與可複選性挑選表示方法。高基數考慮碰撞、稀疏及冷啟動，目標編碼要折外計算。",
    "formula": "平滑率 = (正例數 + α × 先驗率)/(樣本數 + α)",
    "practice": "比較多重標記和單一類別，再試算稀少通路的平滑值。",
    "references": [
      "https://scikit-learn.org/stable/modules/preprocessing.html",
      "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.TargetEncoder.html"
    ]
  },
  {
    "id": "member-features",
    "unit": 5,
    "title": "特徵工程與會員快照",
    "aliases": [
      "rfm",
      "cross-counter-rate",
      "prediction-target"
    ],
    "tags": "RFM、CLV、跨櫃消費日占比、購物趨勢、回購、時點、特徵字典",
    "question": "6/29 消費、7/1 入庫，6/30 的名單算得到嗎？",
    "summary": "依事件及可用時間還原會員的決策快照，交易筆數、消費日與跨櫃日要獨立定義。",
    "formula": "R = 快照日 − 最近交易日，F = 有效交易數，M = 金額合計，跨櫃日占比 = 跨櫃消費日 / 消費日",
    "practice": "切換四個預測日，重算 RFM、Multi-Hot 和跨櫃比例。",
    "references": [
      "https://docs.feast.dev/getting-started/concepts/point-in-time-joins",
      "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html"
    ]
  },
  {
    "id": "pca",
    "unit": 6,
    "title": "降維與主成分分析",
    "aliases": [
      "dimensionality-reduction",
      "pca-principles",
      "explained-variance",
      "pca-prediction"
    ],
    "tags": "PCA、維度災難、特徵選擇、萃取、共變異矩陣、正交、解釋變異、特徵值",
    "question": "解釋 96% 變異就能保留回購線索嗎？",
    "summary": "PCA 尋找最大變異方向，不讀標籤。比較投影與原始特徵的驗證表現，避免丟失低變異訊號。",
    "formula": "S = XᵀX/(n−1)，Sw = λw，累積解釋變異比 = Σ前 k 個 λ / Σ全部 λ",
    "practice": "將六位會員投影到兩個主成分，查看消費總量與增減。",
    "references": [
      "https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html",
      "https://scikit-learn.org/stable/modules/preprocessing.html"
    ]
  },
  {
    "id": "data-leakage",
    "unit": 6,
    "title": "資料洩漏與驗證切分",
    "aliases": [
      "preprocessing-leakage",
      "group-split",
      "point-in-time",
      "label-window",
      "model-evaluation"
    ],
    "tags": "目標洩漏、時間穿越、Group Split、交叉驗證、標籤成熟、右設限、Pipeline、過擬合",
    "question": "哪筆資料在訓練或決策當時尚不可得？",
    "summary": "部署情境決定時間與群組隔離方式。每折只擬合訓練資料，預留完整目標窗與回傳延遲。",
    "formula": "快照日 + 目標窗 + 回傳延遲 ≤ 訓練截止日",
    "practice": "推算 6/30 日終能採用的最後一個 30 天標籤。",
    "references": [
      "https://scikit-learn.org/stable/common_pitfalls.html",
      "https://scikit-learn.org/stable/modules/cross_validation.html",
      "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    ]
  },
  {
    "id": "retail-decision",
    "unit": 7,
    "title": "零售案例與商業問題",
    "aliases": [
      "business-understanding",
      "cohort-rate"
    ],
    "tags": "CRISP-DM、回館率、分母、群體、回訪、回購、零售顧問",
    "question": "回購和回館如何驗收？",
    "summary": "固定同館同群體，分開到館、消費和數位互動。用六個階段從商業問題走到部署。",
    "formula": "次月回館率 = 同館再訪的不重複會員數 / 基期符合條件的不重複會員數",
    "practice": "用 10,000 位會員驗算 35% 回館率，辨別整月與 30 天的差異。",
    "references": [
      "https://online.stat.psu.edu/stat503/Lesson01",
      "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    ]
  },
  {
    "id": "feature-store",
    "unit": 7,
    "title": "特徵庫、資料契約與代表性",
    "aliases": [
      "data-centric-ai",
      "representativeness",
      "privacy-minimization"
    ],
    "tags": "Feature Store、資料倉儲、Data-centric AI、Training-serving skew、資料最小化、隱私、再識別、偏差",
    "question": "訓練和上線各自怎麼算 F？",
    "summary": "共同維護實體鍵、定義、版本和可用時間。分層確認覆蓋率與再識別風險。",
    "formula": "同日兩筆交易 → 交易數 2，消費日數 1",
    "practice": "逐欄對照離線與上線特徵，檢查斷訊門市與適用人群。",
    "references": [
      "https://docs.aws.amazon.com/sagemaker/latest/dg/feature-store.html",
      "https://docs.feast.dev/getting-started/concepts/point-in-time-joins",
      "https://www.nist.gov/publications/de-identification-personal-information"
    ]
  },
  {
    "id": "incremental-lift",
    "unit": 7,
    "title": "發券實驗、增量與淨貢獻",
    "aliases": [
      "incremental-value",
      "campaign-design"
    ],
    "tags": "Uplift、A/B、對照組、發券、信賴區間、增量毛利、因果推論",
    "question": "回館率 80% 的會員該優先拿券嗎？",
    "summary": "群內隨機分派，用回館率差和平均成本比較發券價值，同時估計不確定性。",
    "formula": "增量率 = p₁ − p₀，淨貢獻 = 張數 × (增量率 × 毛利 − 每張平均成本)",
    "practice": "把千張券從 A 改給 B，計算損益兩平點。",
    "references": [
      "https://online.stat.psu.edu/stat503/Lesson01"
    ]
  },
  {
    "id": "retail-exam",
    "unit": 7,
    "title": "證照考點與顧問驗收",
    "aliases": [],
    "tags": "iPAS、L112、AWS AI Practitioner、AB-731、Precision@K、營運指標",
    "question": "模型命中率能否證明活動有效？",
    "summary": "資料品質、模型排序、業務增量分層驗收。加上退訂與客訴等限制。",
    "formula": "Precision@K = 前 K 名中的正例數 / K",
    "practice": "判讀限定名額、預測目標及營運實驗三種情境。",
    "references": [
      "https://ipd.nat.gov.tw/ipas/certification/AIAP/exam-info",
      "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html",
      "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-731"
    ]
  }
];
for(const {unit,practice,...t} of c03More){
  const date=unit===4?'2026-12-25':'2026-12-27';
  data.topics.push({...t,course:'C03',icon:'0'+unit,date,
    lesson:'pages/research-c03-20261213.html?topic='+t.id+'#'+t.id,
    history:[{date,kind:'研究追問',question:c03Prompts[unit-4]},
      {date,kind:'教學延伸問題',question:t.question},
      {date,kind:'實作與複習',question:practice}]});
}
data.edges.push(
  ["dispersion", "feature-scaling", "前置知識"],
  ["distribution-iqr", "feature-scaling", "前置知識"],
  ["feature-scaling", "scale-models", "組成原理"],
  ["scale-models", "knn", "商業應用"],
  ["scale-models", "svm", "商業應用"],
  ["scale-models", "tree", "比較概念"],
  ["categorical-encoding", "member-features", "組成原理"],
  ["data-grain", "member-features", "前置知識"],
  ["time-windows", "member-features", "前置知識"],
  ["feature-scaling", "pca", "前置知識"],
  ["correlation", "pca", "前置知識"],
  ["pca", "data-leakage", "評估方法"],
  ["time-windows", "data-leakage", "前置知識"],
  ["member-features", "feature-store", "商業應用"],
  ["data-quality", "feature-store", "前置知識"],
  ["data-leakage", "feature-store", "評估方法"],
  ["analytics-goals", "retail-decision", "商業應用"],
  ["retail-decision", "value-driver-tree", "商業應用"],
  ["causal-lift", "incremental-lift", "商業應用"],
  ["retail-decision", "incremental-lift", "評估方法"],
  ["classification", "retail-exam", "評估方法"],
  ["incremental-lift", "retail-exam", "評估方法"],
  ["feature-store", "retail-exam", "前置知識"]
);

function validate(d){if(!d||d.schema_version!==1||!Array.isArray(d.topics)||!Array.isArray(d.edges))throw Error('Invalid research manifest');const ids=new Set();for(const t of d.topics){if(!t||!/^[-a-z0-9]{1,64}$/.test(t.id)||ids.has(t.id)||!/^([CIAMB])\d{2}$/.test(t.course)||!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||!/^pages\/[a-zA-Z0-9_-]+\.html(?:\?topic=[a-z0-9-]+)?(?:#[a-z0-9-]+)?$/.test(t.lesson)||!['title','tags','question','icon','summary','formula'].every(k=>typeof t[k]==='string')||!Array.isArray(t.history)||!t.history.every(h=>h&&typeof h.question==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(h.date))||!Array.isArray(t.references)||!t.references.every(u=>typeof u==='string'&&/^https:\/\//.test(u)))throw Error('Invalid topic: '+t?.id);ids.add(t.id)}for(const e of d.edges)if(!Array.isArray(e)||e.length!==3||!ids.has(e[0])||!ids.has(e[1])||typeof e[2]!=='string')throw Error('Invalid edge');return d}
const lessons={
  'pages/research-c03-20261213.html': {
  "name": "C03 完整研究紀錄｜資料科學與特徵工程",
  "description": "七節從交易粒度、統計分布與清洗，延伸到尺度轉換、編碼、PCA、資料洩漏與零售發券決策。22 個互動實驗、69 題練習。",
  "question": "如何把零售原始資料轉成可靠的會員特徵，驗證行銷決策是否創造額外價值？",
  "date": "2026-12-27",
  "recordId": "c03-research",
  "sections": [
    {
      "title": "資料與分析目標",
      "anchor": "unit1",
      "topics": [
        "data-grain",
        "time-windows",
        "analytics-goals"
      ],
      "questions": 10
    },
    {
      "title": "統計基礎與分布",
      "anchor": "unit2",
      "topics": [
        "central-tendency",
        "dispersion",
        "distribution-iqr",
        "correlation",
        "causal-lift"
      ],
      "questions": 15
    },
    {
      "title": "資料清洗與品質",
      "anchor": "unit3",
      "topics": [
        "transaction-reconciliation",
        "missing-data",
        "data-quality"
      ],
      "questions": 6
    },
    {
      "title": "尺度轉換",
      "anchor": "unit4",
      "topics": [
        "feature-scaling",
        "scale-models"
      ],
      "questions": 8
    },
    {
      "title": "類別編碼與特徵工程",
      "anchor": "unit5",
      "topics": [
        "categorical-encoding",
        "member-features"
      ],
      "questions": 10
    },
    {
      "title": "降維與資料洩漏",
      "anchor": "unit6",
      "topics": [
        "pca",
        "data-leakage"
      ],
      "questions": 10
    },
    {
      "title": "零售案例、考點與顧問延伸",
      "anchor": "unit7",
      "topics": [
        "retail-decision",
        "feature-store",
        "incremental-lift",
        "retail-exam"
      ],
      "questions": 10
    }
  ]
}
};
const api={data:validate(data),validate,lessons};if(typeof module==='object'&&module.exports)module.exports=api;else root.ResearchCatalog=api;
})(globalThis);
