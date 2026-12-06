# AI Professional Learning Hub

以瀏覽器儲存進度、作答及研究紀錄的個人學習網站。網站為靜態 HTML 與 JavaScript，個人紀錄保存在目前瀏覽器，不會提交到 GitHub。

## 研究紀錄

1. 在課程中心輸入搜尋詞，選擇「記錄研究問題」；也可由課程的「記錄研究」開啟。
2. 確認來源課程，填入研究問題。參考網址與筆記可選填，網址每行一筆。
3. 選擇「儲存研究紀錄」。時間與瀏覽器時區會一起保存；不會記錄每次按鍵。
4. 選擇「匯出研究 JSON」，下載 `ai-learning-research.json`。

關鍵字最多 20 個、每個 200 字元；問題與筆記各最多 4000 字元，參考網址最多 20 筆。每個瀏覽器最多保存 1000 筆，序列化資料上限為 2 MB；瀏覽器自身配額仍可能更小。儲存失敗會保留表單，匯入失敗會顯示原因。

「學習紀錄」的完整備份也包含研究資料。舊版備份可繼續匯入，既有研究紀錄不會因舊備份缺少此欄位而被清除；新版研究資料依事件 ID 合併。同 ID 不同內容會拒絕整批匯入。學習進度仍採原本的覆寫方式，會先詢問確認。

## 匯入 COG／Obsidian

需要 Python 3.9 以上，不需安裝額外套件。下載匯出檔後，在此專案執行：

```bash
python3 tools/import_learning_events.py /path/to/ai-learning-research.json --vault /path/to/vault --dry-run
python3 tools/import_learning_events.py /path/to/ai-learning-research.json --vault /path/to/vault
```

接收端也接受含 `research` 的完整備份。僅讀取研究資料，不會把作答或考試目標轉入筆記。

| 輸出 | 路徑 |
|---|---|
| 每次搜尋與研究問題 | `00-inbox/learning-events/<event_id>.md` |
| 課程來源索引 | `05-knowledge/booklets/courses/ipas-<course_id>.md` |
| 參考網址索引 | `05-knowledge/booklets/reference/source-<URL雜湊>.md` |

先驗證整批資料與目標路徑，再建立新檔。同一事件重送會略過，既有筆記不會被覆寫；同一 ID 的內容改變則停止。不同搜尋事件可引用同一來源索引。研究筆記連到課程與參考頁後，Obsidian 可透過 Backlinks 找到相關紀錄。

來源索引只登錄網址，不會擷取頁面或替內容背書。後續可使用 COG 的 `url-dump` 補充摘要、`auto-research` 展開研究，再交給 `knowledge-consolidation`。整合 Skill 的掃描範圍需包含新增學習目錄；本版不會自動執行這些 Skills 或安排複習。

## 交換格式

研究匯出使用 `format: "ai-learning-research"`、`schema_version: 1`、`exported_at` 與 `events`。每個事件包含：

- `event_id`：由網站產生，獨立識別每次研究。
- `searched_at`、`timezone`：帶時區的搜尋時間及時區名稱。
- `search_keywords`、`research_question`：原始搜尋詞組及問題。
- `course_id`、`source_course`、`source_course_url`、`source_platform`：課程來源。
- `reference_urls`、`notes`：個人加入的來源及筆記。

課程網址的 query 與 fragment 會保留，例如 `?id=C02`。匯入日期與搜尋日期分開保存，不會根據備份時間補造過去搜尋紀錄。事件原始欄位應保持不變；後續理解可補充於 Vault 筆記，或新增一筆研究。

## 本地預覽與檢查

```bash
python3 -m http.server 8765 --bind 127.0.0.1
node --test tests/research.test.cjs
python3 -B -m unittest discover -s tests -p 'test_*.py'
```

在 `http://127.0.0.1:8765` 預覽。瀏覽器儲存空間依網站 origin 區隔，本地預覽不會讀到正式網站的紀錄。研究頁位於 `#research`，課程來源可由 `#research/C01` 預選。

## 資料保存

請定期下載備份；清除網站資料、使用不同瀏覽器或更換網址都可能讀不到原紀錄。JSON 匯出與 Vault 筆記可能含私人資料，請存放於自己的裝置。網站 Repository 的 `.gitignore` 已排除常見匯出檔名；Vault 的 Git 備份規則需另外管理。

若本機研究資料格式損壞，頁面會停止新增，提供「匯出原始研究資料」以保留內容，避免默默覆蓋。第一版採手動匯出及本機匯入，不提供常駐網站直寫 Vault 或跨裝置同步。
