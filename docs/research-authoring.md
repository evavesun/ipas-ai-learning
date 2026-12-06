# Research Hub V2.1 教材新增規格

## 檔案與責任
- assets/research-catalog.js：版本化公開主題目錄，schema_version=1；topics 與 edges。
- assets/research-archive.js：搜尋、分類、研究摘要、時間軸、關聯與自評，不應為單一教材改寫。
- pages/research-*.html：完整 HTML/SVG/JS 互動教材。
- 本機 research v1：私人搜尋日誌；mastery v1：私人掌握度。全站備份可還原兩者；舊備份仍相容。

## 新增主題
在 catalog 的 data.topics 追加一筆，或整理既有 topics 建構方式，維持穩定 ID。範例（示意，不是已發布教材）：

```json
{
  "id": "svm",
  "title": "SVM 支援向量機",
  "course": "C02",
  "tags": "Margin、Kernel、Support Vector",
  "question": "SVM 如何找到最佳分類邊界？",
  "icon": "◎",
  "date": "2026-12-06",
  "lesson": "pages/research-svm.html",
  "summary": "核心原理摘要",
  "formula": "核心公式",
  "history": [{"date":"2026-12-06","question":"整理後研究問題","kind":"整理後研究問題"}],
  "references": []
}
```

edges 每筆為 [來源ID, 目標ID, 關係名稱]；兩個 ID 都必須存在。可用關係：前置知識、組成原理、改良模型、比較概念、評估方法、商業應用。
同主題再次研究時保留 ID，追加 history 並修訂 summary；不要覆蓋舊版教材中有價值的圖表。

## 教材內容清單
1. 研究問題（公開版去識別化）
2. Why / How、完整原理與限制
3. SVG 圖解、圖表、可操作的互動模擬及結果說明
4. 公式、數值例題、百貨通用案例
5. 考點、易混淆概念
6. 測驗選項、答案、解析；個人作答與信心不提交公開倉庫
7. 延伸理論、來源及返回研究中心連結

## 發布檢查
先建立教材，再新增目錄及關係；檢查 ID、課程、教材路徑、錨點、手機版及互動功能。執行 Node 語法與 catalog 驗證，檢查 GitHub Pages 實際部署後再宣布可使用。目錄更新後調整 index.html 的 catalog cache 版本。

## Obsidian
研究中心可匯出一份包含摘要、公式、研究歷程、來源及互動網址的 Markdown 索引。雙向連結為候選筆記名稱，尚不自動建立獨立筆記或同步 Vault。完整圖表和互動功能留在 HTML。
私人原始聊天、作答、公司資料不直接發布至公開 GitHub。可使用原有本機研究表單保存私人原始問題與筆記。
