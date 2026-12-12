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
function validate(d){if(!d||d.schema_version!==1||!Array.isArray(d.topics)||!Array.isArray(d.edges))throw Error('Invalid research manifest');const ids=new Set();for(const t of d.topics){if(!t||!/^[-a-z0-9]{1,64}$/.test(t.id)||ids.has(t.id)||!/^([CIAMB])\d{2}$/.test(t.course)||!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||!/^pages\/[a-zA-Z0-9_-]+\.html(?:\?topic=[a-z0-9-]+)?(?:#[a-z0-9-]+)?$/.test(t.lesson)||!['title','tags','question','icon','summary','formula'].every(k=>typeof t[k]==='string')||!Array.isArray(t.history)||!t.history.every(h=>h&&typeof h.question==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(h.date))||!Array.isArray(t.references)||!t.references.every(u=>typeof u==='string'&&/^https:\/\//.test(u)))throw Error('Invalid topic: '+t?.id);ids.add(t.id)}for(const e of d.edges)if(!Array.isArray(e)||e.length!==3||!ids.has(e[0])||!ids.has(e[1])||typeof e[2]!=='string')throw Error('Invalid edge');return d}
const api={data:validate(data),validate};if(typeof module==='object'&&module.exports)module.exports=api;else root.ResearchCatalog=api;
})(globalThis);