# AI Professional Learning Hub

以瀏覽器儲存進度、作答及研究紀錄的個人學習網站。保留目前主分支的四張證照、36 門課程、研究知識庫與互動教材。網站為靜態 HTML 與 JavaScript，個人紀錄保存在目前瀏覽器，不會提交到 GitHub。

## 直接送到 Obsidian

使用 Obsidian 官方的 [`new` URI](https://obsidian.md/help/Extending%2BObsidian/Obsidian%2BURI)，以 `vault`、`file`、`content` 傳送資料；空白使用 `%20` 編碼。

網站新增「儲存並送到 Obsidian」，由 Obsidian 原生 URI 建立筆記，不需社群外掛。預設儲存庫為「第二大腦」，可在表單修改。新紀錄依課程送往 `05-knowledge/learning/<學習分支>/<課程ID>/`；平台課綱版本、證照對應碼及版本會保存於 YAML。

第一次使用某個 Vault，先執行課綱初始化：

```bash
python3 tools/setup_learning_curriculum.py --vault /path/to/vault --dry-run
python3 tools/setup_learning_curriculum.py --vault /path/to/vault
```

會新增 36 個課程索引、5 個分支索引、學習首頁與一份課綱快照。共同核心課程保留一份，Properties 同時記錄 iPAS、AWS AIF、Microsoft、AWS AIB 對應；這些是平台規劃對照，沒有宣稱官方考綱已逐項驗證。初始化不覆寫既有索引。

送出前頁面會顯示目標資料夾與課綱碼。瀏覽器可能詢問是否開啟 Obsidian；送出要求不等於已確認寫入，請在 Obsidian 查看結果。筆記檔名使用研究問題，每筆事件有獨立資料夾，讓相同問題的不同研究仍能保留相同標題。不使用覆寫或追加參數。資料較長而超過本版 URI 上限時，完整紀錄仍留在瀏覽器，可改用 JSON 匯入。

一般問題會直接成為 Obsidian 標題，例如 `如何評估分類模型？.md`。檔名不允許的字元轉成全形，換行轉空白；過長檔名縮至 180 UTF-8 位元組內。完整問題保存在 YAML `title`、`research_question` 及內文標題。既有 ID 檔名不自動搬移或改名，JSON 匯入仍會辨識並保留。

## 研究紀錄與備份

1. 在課程中心輸入搜尋詞，選擇「記錄研究問題」；也可由課程的「記錄研究」開啟。
2. 確認來源課程，填入研究問題。參考網址與筆記可選填，網址每行一筆。
3. 選擇「儲存並送到 Obsidian」，或「僅儲存研究紀錄」。時間與瀏覽器時區會一起保存；不會記錄每次按鍵。
4. 選擇「匯出研究 JSON」，下載 `ai-learning-research.json`。

已儲存的紀錄可逐筆選擇「刪除紀錄」。確認視窗預設只刪網站紀錄；連線本機工具後，可以勾選「同時刪除 Obsidian 筆記」。其他學習進度、課綱及共用來源索引會保留。

## 同時刪除 Obsidian 筆記

Obsidian 官方 URI 沒有刪除動作，因此同步刪除使用本機工具。它只監聽 `127.0.0.1:8766`，固定操作啟動時指定的 Vault，要求指定網站來源與每次啟動產生的配對碼；不提供讀取筆記、列出檔案或任意路徑刪除的 API。

先在專案根目錄啟動工具，`--origin` 填入實際網站的來源（協定及主機，不含路徑）。本機預覽範例：

```bash
python3 tools/learning_vault_bridge.py --vault /path/to/vault --origin http://127.0.0.1:8765 --token-file /private/tmp/learning-vault-bridge-token
```

正式網站若是 GitHub Pages，可另外加上 `--origin https://evavesun.github.io`；自訂網域需改成實際來源。每個來源都要明確指定。配對碼檔案必須尚不存在，會以私人權限建立；關閉工具時自動清除。不要將配對碼加入 Git、備份或分享。

1. 在自己的裝置開啟配對碼檔案並複製內容。
2. 展開研究頁下方的「Obsidian 刪除連線設定」，貼入配對碼並按「連線本機工具」。配對碼只保留在頁面記憶體中，重新整理需再次配對。
3. 確認連線的儲存庫與表單目標相同，再選擇「刪除紀錄」，勾選「同時刪除 Obsidian 筆記」並確認。

工具核對事件 ID、課程、來源平台與原始事件指紋，將該事件的筆記移至 `.trash/cog-learning-events/<批次ID>/<原始路徑>`。同一事件的舊 ID 檔名和新問題檔名都會處理，其他筆記不會移動。自訂補充內容會隨筆記完整保留於垃圾桶，可手動搬回原始路徑。

本機工具成功回報後才刪網站紀錄；連線、驗證或移動失敗會保留網站紀錄。若筆記已移動但瀏覽器儲存失敗，頁面會明確提示。網站資料與檔案系統無法形成單一交易，遇到這類狀況請先檢查兩端結果。

瀏覽器可能要求允許本機網路連線；被瀏覽器阻擋時，本版不會繞過限制。已在本機預覽驗證完整流程，正式 HTTPS 網站的本機網路權限仍需在實際瀏覽器確認。關閉本機工具即可停止連線功能。既有匯出與備份不會連帶刪除，還原舊備份可能重新帶回先前刪除的紀錄。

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
node --test tests/research.test.cjs tests/vault-bridge.test.cjs
python3 -B -m unittest discover -s tests -p 'test_*.py'
```

在 `http://127.0.0.1:8765` 預覽。瀏覽器儲存空間依網站 origin 區隔，本地預覽不會讀到正式網站的紀錄。研究頁位於 `#research`，課程來源可由 `#research/C01` 預選。

## 資料保存

請定期下載備份；清除網站資料、使用不同瀏覽器或更換網址都可能讀不到原紀錄。JSON 匯出與 Vault 筆記可能含私人資料，請存放於自己的裝置。網站 Repository 的 `.gitignore` 已排除常見匯出檔名；Vault 的 Git 備份規則需另外管理。

若本機研究資料格式損壞，頁面會停止新增，提供「匯出原始研究資料」以保留內容，避免默默覆蓋。可由使用者點擊直接送出，另保留 JSON 批次匯入；不提供背景常駐同步或跨裝置同步。

課綱平台版本 `2026-12-06.2` 對應整合主分支 `58484cc021b469cdf2b2c5d8af5a9c140e6a4fb9` 的 36 門課程，新增 AWS AIB 分支與對應。既有 `.1` 事件與快照仍相容，不補造舊紀錄的 AIB 歷史欄位。

研究知識庫的 `ai-learning-obsidian` 匯入工具已沿用相同事件指紋；新版帶課綱事件與直接匯入使用相同歸檔位置，保留已存在且身分相符的筆記。更早期缺少來源指紋的事件筆記，會拒絕自動同步刪除，需先人工核對。
