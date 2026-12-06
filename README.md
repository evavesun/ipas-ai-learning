# AI Professional Learning Hub

以瀏覽器儲存進度、作答及研究紀錄的個人學習網站。網站為靜態 HTML 與 JavaScript，個人紀錄保存在目前瀏覽器，不會提交到 GitHub。

## 直接送到 Obsidian

使用 Obsidian 官方的 [`new` URI](https://obsidian.md/help/Extending%2BObsidian/Obsidian%2BURI)，以 `vault`、`file`、`content` 傳送資料；空白使用 `%20` 編碼。

網站新增「儲存並送到 Obsidian」，由 Obsidian 原生 URI 建立筆記，不需社群外掛。預設儲存庫為「第二大腦」，可在表單修改。新紀錄依課程送往 `05-knowledge/learning/<學習分支>/<課程ID>/`；平台課綱版本、證照對應碼及版本會保存於 YAML。

第一次使用某個 Vault，先執行課綱初始化：

```bash
python3 tools/setup_learning_curriculum.py --vault /path/to/vault --dry-run
python3 tools/setup_learning_curriculum.py --vault /path/to/vault
```

會新增 30 個課程索引、4 個分支索引、學習首頁與一份課綱快照。共同核心課程保留一份，Properties 同時記錄 iPAS、AWS、Microsoft 對應；這些是平台規劃對照，沒有宣稱官方考綱已逐項驗證。初始化不覆寫既有索引。

送出前頁面會顯示目標資料夾與課綱碼。瀏覽器可能詢問是否開啟 Obsidian；送出要求不等於已確認寫入，請在 Obsidian 查看結果。筆記檔名使用研究問題，每筆事件有獨立資料夾，讓相同問題的不同研究仍能保留相同標題。不使用覆寫或追加參數。資料較長而超過本版 URI 上限時，完整紀錄仍留在瀏覽器，可改用 JSON 匯入。

一般問題會直接成為 Obsidian 標題，例如 `如何評估分類模型？.md`。檔名不允許的字元轉成全形，換行轉空白；過長檔名縮至 180 UTF-8 位元組內。完整問題保存在 YAML `title`、`research_question` 及內文標題。既有 ID 檔名不自動搬移或改名，JSON 匯入仍會辨識並保留。

## 研究紀錄與備份

1. 在課程中心輸入搜尋詞，選擇「記錄研究問題」；也可由課程的「記錄研究」開啟。
2. 確認來源課程，填入研究問題。參考網址與筆記可選填，網址每行一筆。
3. 選擇「儲存並送到 Obsidian」，或「僅儲存研究紀錄」。時間與瀏覽器時區會一起保存；不會記錄每次按鍵。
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
| 新版研究問題 | `05-knowledge/learning/<學習分支>/<課程ID>/<event_id>/<研究問題>.md` |
| 舊版研究問題 | `00-inbox/learning-events/<event_id>/<研究問題>.md` |
| 課程來源索引 | `05-knowledge/booklets/courses/ipas-<course_id>.md` |
| 參考網址索引 | `05-knowledge/booklets/reference/source-<URL雜湊>.md` |

先驗證整批資料與目標路徑，再建立新檔。同一事件重送會略過，既有筆記不會被覆寫；同一 ID 的內容改變則停止。不同搜尋事件可引用同一來源索引。研究筆記連到課程與參考頁後，Obsidian 可透過 Backlinks 找到相關紀錄。

來源索引只登錄網址，不會擷取頁面或替內容背書。後續可使用 COG 的 `url-dump` 補充摘要、`auto-research` 展開研究，再交給 `knowledge-consolidation`。整合 Skill 的掃描範圍需包含新增學習目錄；本版不會自動執行這些 Skills 或安排複習。

## 交換格式

研究匯出使用 `format: "ai-learning-research"`、外層 `schema_version: 1`、`exported_at` 與 `events`。外層版本沿用以容納舊紀錄；新增事件使用 `schema_version: 2`。每個事件包含：

- `event_id`：由網站產生，獨立識別每次研究。
- `searched_at`、`timezone`：帶時區的搜尋時間及時區名稱。
- `search_keywords`、`research_question`：原始搜尋詞組及問題。
- `course_id`、`source_course`、`source_course_url`、`source_platform`：課程來源。
- `reference_urls`、`notes`：個人加入的來源及筆記。
- 新版另有 `learning_branch`、`curriculum_id`、`curriculum_version`、`curriculum_mapping_status`，以及各證照的 `*_objectives` 與 `*_syllabus_version`。

舊版事件不補造當年的課綱對應，仍使用 Inbox 路徑。直接建立的筆記與 Python 匯入共用內容指紋；再次透過 JSON 匯入會保留筆記，並可補齊參考來源索引。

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

若本機研究資料格式損壞，頁面會停止新增，提供「匯出原始研究資料」以保留內容，避免默默覆蓋。可由使用者點擊直接送出，另保留 JSON 批次匯入；不提供背景常駐同步或跨裝置同步。
