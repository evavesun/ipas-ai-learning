// Public prompts and explanations. Individual responses stay on the learner's device.
(function(root){
  'use strict';
  const quiz=[
  {
    "topic": "data-grain",
    "anchor": "dedupe",
    "text": "POS 以「單號＋行號」識別一筆明細，已確認有一筆重送。退貨在當天扣回，當日淨銷售額是多少？",
    "tableId": "receipt-lines",
    "context": "明細依序為 T88／01 銷售 800 元、T88／02 銷售 200 元、T88／02 銷售 200 元、R09／01 退貨 −100 元。",
    "key": "B",
    "hint": "先看同一單號中的不同明細，再檢查退款方向。",
    "choices": [
      {
        "label": "700 元",
        "feedback": "只按單號保留第一列會少算 200 元的合法明細。"
      },
      {
        "label": "900 元",
        "feedback": "T88 的 01、02 是兩項商品，僅移除重送的第二筆 02。800 ＋ 200 − 100 ＝ 900 元。"
      },
      {
        "label": "1,000 元",
        "feedback": "銷售合計 1,000 元，還要沖減當日退貨 100 元。"
      },
      {
        "label": "1,100 元",
        "feedback": "所有列直接加總會把重送的 200 元算兩次。"
      }
    ]
  },
  {
    "topic": "missing-data",
    "anchor": "missing-data",
    "text": "要統計會員近七天開啟 APP 的次數。以下哪一種情況最有依據填入 0？",
    "key": "D",
    "hint": "要區分一整週都沒有行為，與只有部分時間能觀測行為。",
    "choices": [
      {
        "label": "會員七天內只有實體櫃位的消費紀錄",
        "feedback": "會員只在實體店消費，仍可能開啟 APP 查點數。"
      },
      {
        "label": "APP 的追蹤權限關閉，查不到開啟事件",
        "feedback": "關閉追蹤可能造成事件缺失，無法得知開啟次數。"
      },
      {
        "label": "會員已安裝 APP，昨天的資料還沒傳完",
        "feedback": "尚未傳完的資料可能包含開啟事件。"
      },
      {
        "label": "全期可追蹤、身分對應正確，資料到齊後查無開啟事件",
        "feedback": "完整觀測期間內確實沒有開啟，才能記為 0。消費渠道不能證明使用狀況，關閉追蹤和延遲都會留下觀測缺口。"
      }
    ]
  },
  {
    "topic": "data-quality",
    "anchor": "dimensions",
    "text": "POS 和 CRM 同一筆交易都記為 1,280 元，格式與範圍合規。核對原始收據和付款紀錄後，實際金額為 1,820 元。哪個品質面向已確定不合格？",
    "key": "A",
    "hint": "把兩個系統的紀錄、欄位規則和原始憑證分開檢查。",
    "choices": [
      {
        "label": "準確性",
        "feedback": "兩套系統的數字一致且符合規則，但都和實際付款金額不同，因此準確性有問題。"
      },
      {
        "label": "完整性",
        "feedback": "兩個欄位都有值，本例沒有顯示欄位空缺。"
      },
      {
        "label": "有效性",
        "feedback": "題目已說明數值格式與範圍合規。"
      },
      {
        "label": "一致性",
        "feedback": "兩套系統紀錄相同，彼此一致。"
      }
    ]
  },
  {
    "topic": "data-grain",
    "anchor": "transaction-reconciliation",
    "text": "一位會員有兩筆訂單，各 500 元，另有三筆領券紀錄。兩張明細表直接用會員 ID 配對後，將結果中的訂單金額逐列加總，報表會顯示多少？",
    "key": "C",
    "hint": "畫出每筆訂單可以配到幾張券，再數會產生幾列。",
    "choices": [
      {
        "label": "500 元",
        "feedback": "500 元是單筆金額，按金額去重也會錯失一筆合法交易。"
      },
      {
        "label": "1,000 元",
        "feedback": "1,000 元是真實消費，直接配對後的報表會重複加總。"
      },
      {
        "label": "3,000 元",
        "feedback": "每筆訂單各配到三張券，共六列，每列 500 元。若要按會員看消費與領券，兩表先分別彙總至每人一列再合併。兩筆訂單剛好同額，按金額去重也會算錯。"
      },
      {
        "label": "1,500 元",
        "feedback": "1,500 元只算一筆訂單配三張券，漏了另一筆訂單。"
      }
    ]
  },
  {
    "topic": "distribution-iqr",
    "anchor": "outliers",
    "text": "一筆珠寶交易超過 Q3 ＋ 1.5 IQR，已核對收據及付款皆為 98,000 元。要計算當日實際銷售總額，應如何處理？",
    "key": "B",
    "hint": "這份報表要反映實際成交的總額。",
    "choices": [
      {
        "label": "以同櫃交易的中位數取代",
        "feedback": "中位數可以代表典型消費，拿來代替實際成交額會少算收入。"
      },
      {
        "label": "保留原始金額並記錄核對結果",
        "feedback": "離群門檻用來篩出要檢查的資料。已確認是真實銷售，刪除或改小金額會低估當日業績。"
      },
      {
        "label": "把金額改成離群判定上界",
        "feedback": "把數值截在上界會改寫已核實的銷售額。"
      },
      {
        "label": "從當日銷售中移除，改列例外清單",
        "feedback": "可另列高額交易檢視，仍應計入實際總額。"
      }
    ]
  },
  {
    "topic": "time-windows",
    "anchor": "leakage",
    "text": "次月回館模型使用 1～9 月訓練、10 月驗證、11 月測試。決定用中位數填補缺失的會員年齡，評估這一版模型時該怎麼做？",
    "key": "C",
    "hint": "想想模型訓練時，哪些月份的資料還沒有出現。",
    "choices": [
      {
        "label": "用 1～11 月的中位數填補全部資料",
        "feedback": "把驗證與測試的數值帶入訓練期估計，會造成資料洩漏。"
      },
      {
        "label": "每個月份分別算自己的中位數填補",
        "feedback": "分月重算改變了前處理規則，也用了待評估月份的資訊。"
      },
      {
        "label": "用 1～9 月算出中位數，固定套用到三組資料",
        "feedback": "填補值也是從資料學來的參數。先切分，再用訓練集估計，驗證與測試沿用同一個值，避免引入未來資料的分布資訊。"
      },
      {
        "label": "用 10～11 月的中位數填補驗證與測試資料",
        "feedback": "合併後兩個月會使 10 月的處理用到 11 月的資料。"
      }
    ]
  }
];
  if(typeof module==='object'&&module.exports)module.exports=quiz;
  else root.C03QualityQuiz=quiz;
})(globalThis);
