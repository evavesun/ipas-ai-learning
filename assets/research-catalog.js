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

function validate(d){if(!d||d.schema_version!==1||!Array.isArray(d.topics)||!Array.isArray(d.edges))throw Error('Invalid research manifest');const ids=new Set();for(const t of d.topics){if(!t||!/^[-a-z0-9]{1,64}$/.test(t.id)||ids.has(t.id)||!/^([CIAMB])\d{2}$/.test(t.course)||!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||!/^pages\/[a-zA-Z0-9_-]+\.html(?:\?topic=[a-z0-9-]+)?(?:#[a-z0-9-]+)?$/.test(t.lesson)||!['title','tags','question','icon','summary','formula'].every(k=>typeof t[k]==='string')||!Array.isArray(t.history)||!t.history.every(h=>h&&typeof h.question==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(h.date))||!Array.isArray(t.references)||!t.references.every(u=>typeof u==='string'&&/^https:\/\//.test(u)))throw Error('Invalid topic: '+t?.id);ids.add(t.id)}for(const e of d.edges)if(!Array.isArray(e)||e.length!==3||!ids.has(e[0])||!ids.has(e[1])||typeof e[2]!=='string')throw Error('Invalid edge');return d}
const api={data:validate(data),validate};if(typeof module==='object'&&module.exports)module.exports=api;else root.ResearchCatalog=api;
})(globalThis);