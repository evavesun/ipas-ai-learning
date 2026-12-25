# AI Professional Learning Hub

> 以「一套共同核心 × 四條 AI 證照路線 × 持續研究」為架構的個人 AI 學習、考照與知識管理網站。將正式課程、互動實驗、情境測驗、研究歷程及 Obsidian 筆記整合成可持續累積的學習流程。

**[開啟線上學習網站](https://evavesun.github.io/ipas-ai-learning/)** · **[GitHub 專案](https://github.com/evavesun/ipas-ai-learning)** · **[研究教材編寫規格](docs/research-authoring.md)**

**目前基準（2026-12-07）：** 網站導覽 V2.1／課綱資料版本 2026-12-07.1；4 張證照、36 門規劃課程，其中 **27 門已上架，9 門尚未上架**。本專案為**非官方自製備考平台**，不是認證機構的官方教材或題庫。

## README 導覽

- [網站功能與入口](#網站功能與入口)
- [如何開始學習](#如何開始學習)
- [四張證照與課程規劃](#四張證照與課程規劃)
- [36 門完整課程索引](#36-門完整課程索引)
- [研究中心與完整互動教材](#研究中心與完整互動教材)
- [測驗、錯題與學習證據](#測驗錯題與學習證據)
- [個人資料、備份及匯出途徑](#個人資料備份及匯出途徑)
- [技術架構與專案檔案](#技術架構與專案檔案)
- [教材維護及發布流程](#教材維護及發布流程)
- [已知限制與後續方向](#已知限制與後續方向)
- [直接送到 Obsidian](#直接送到-obsidian)
- [匯入 COG／Obsidian](#匯入-cogobsidian)
- [本地預覽與檢查](#本地預覽與檢查)

## 網站功能與入口

網站以 GitHub Pages 提供靜態 HTML／CSS／JavaScript，開啟後即可學習；不需要註冊，也沒有後端帳號或雲端學習進度同步服務。

| 模組 | 網站入口 | 已實作的核心能力 |
| --- | --- | --- |
| 學習儀表板 | [#dashboard](https://evavesun.github.io/ipas-ai-learning/#dashboard) | 繼續學習、課程完成統計、四張證照路徑概覽 |
| 互動知識地圖 | [#knowledge](https://evavesun.github.io/ipas-ai-learning/#knowledge) | 可操作關聯圖譜；證照、考綱、知識點、課程、模考的關聯探索；亦可切換清單 |
| 課程中心 | [#courses](https://evavesun.github.io/ipas-ai-learning/#courses) | 36 門課程、分支篩選、關鍵字搜尋、上架狀態與教材入口 |
| 證照專區 | [#certs](https://evavesun.github.io/ipas-ai-learning/#certs) | 各認證領域、官方資源、課程對照及個人完成進度 |
| 考綱對照 | [#mapping](https://evavesun.github.io/ipas-ai-learning/#mapping) | 同一課程對應 iPAS、AIF-C01、AB-731、AIB-C01 的規劃矩陣 |
| 考照時程 | [#schedule](https://evavesun.github.io/ipas-ai-learning/#schedule) | 自訂目標日期、預約註記、每週可學習時數與參考順序 |
| AIB-C01 模考中心 | [開啟模考](https://evavesun.github.io/ipas-ai-learning/pages/aib-mock.html) | 英文診斷、三回模考、計時、領域分析、信心標記、錯因分類 |
| 錯題與複習 | [#review](https://evavesun.github.io/ipas-ai-learning/#review) | 正式課最近一次錯題／低信心題、解析及已複習標記；模考另有逐題檢討 |
| 研究紀錄中心 | [#research](https://evavesun.github.io/ipas-ai-learning/#research) | 公開研究主題、完整教材入口、時間軸、主題關聯、自評、私人研究紀錄 |
| 學習紀錄 | [#progress](https://evavesun.github.io/ipas-ai-learning/#progress) | 章節進度、歷次測驗、模考紀錄、完整 JSON 備份／匯入 |
| 顧問知識庫 | [#library](https://evavesun.github.io/ipas-ai-learning/#library) | 顧問理論與 AI 商業、零售案例的延伸閱讀索引 |

> **狀態說明：**「規劃中」代表課程已有目錄與考綱對照，**不代表完整教材已發布**。完成某堂教材，也不等於已達官方考試通過標準。

## 如何開始學習

1. 開啟[學習儀表板](https://evavesun.github.io/ipas-ai-learning/)，查看下一堂建議課程與進度。
2. 在[證照專區](https://evavesun.github.io/ipas-ai-learning/#certs)選擇目標證照，或從[課程中心](https://evavesun.github.io/ipas-ai-learning/#courses)依主題搜尋；跨證照的共同核心只需學習一次。
3. 進入已上架教材，閱讀原理、零售應用、模型比較與互動實驗，依進度勾選已完成章節。
4. 完成課後測驗並標註「沒有把握」的題目，再到[錯題與複習](https://evavesun.github.io/ipas-ai-learning/#review)查漏補缺。
5. 遇到想深入研究的問題，進入[研究中心](https://evavesun.github.io/ipas-ai-learning/#research)，使用公開互動教材或另存私人研究問題。
6. 在[學習紀錄](https://evavesun.github.io/ipas-ai-learning/#progress)匯出 JSON 備份；若使用 Obsidian，可依後文的筆記匯出方式整理知識。

本機預覽請在專案根目錄執行下方「本地預覽與檢查」指令。**本機網址與正式 GitHub Pages 的瀏覽器資料彼此獨立**，不會自動互通。

## 四張證照與課程規劃

| 證照 | 代碼 | 課程定位 | 官方資訊 |
| --- | --- | --- | --- |
| iPAS AI 應用規劃師初級 | L11 / L12 | AI 基本觀念、資料、機器學習與導入應用 | [iPAS](https://www.ipas.org.tw/AIAP) |
| AWS Certified AI Practitioner | AIF-C01 | AWS AI／GenAI 核心知識、服務、治理與安全 | [AWS Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html) |
| Microsoft AI Transformation Leader | AB-731 | AI 商業價值、Microsoft AI 服務與組織導入 | [Microsoft Study Guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-731) |
| AWS Certified AI Business Strategist | AIB-C01 | AI 商業策略、價值、治理、準備度及變革 | [AWS Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/) |

考綱領域、權重、考試形式及 Beta 狀態可能變動。網站中 iPAS／AWS／Microsoft 的代碼對照包含**平台自訂學習映射**，並非保證逐項對應所有官方細節；例如 AIB-C01 Domain 3 細項仍有待再核對，請以報考當時的官方資訊為準。

### 五大課程分支

| 分支 | 編號 | 規劃 | 已上架 | 說明 |
| --- | --- | ---: | ---: | --- |
| 共同核心 | C01–C14 | 14 | 14 | ML、GenAI、RAG、Agent、模型評估、治理與 AI 導入 |
| iPAS 專屬 | I01–I04 | 4 | 0 | 台灣政策、No Code／Low Code、生成式 AI 工具及導入規劃 |
| AWS AIF-C01 專屬 | A01–A07 | 7 | 7 | AWS 雲端、AI 服務、Bedrock、SageMaker 與治理 |
| Microsoft 專屬 | M01–M05 | 5 | 0 | Copilot、Foundry、商業策略與組織採用 |
| AWS AIB-C01 專屬 | B01–B06 | 6 | 6 | AI 商業服務選型、策略、ROI、治理、準備度、變革 |
| **合計** | | **36** | **27** | **9 門仍為規劃索引** |

## 交錯學習路線

[開啟交錯學習路線](https://evavesun.github.io/ipas-ai-learning/#interleaved)：六階段涵蓋全部36門課，提供先備概念、建議先修、案例任務與教材連結，沿用章節完成進度推薦下一堂已上架課程。未上架課程保留規劃入口，先修不鎖定，不新增個人資料或備份欄位。

## 36 門完整課程索引

以下列表直接根據目前 main 分支的 assets/hub-data.js 編列。點選已上架課程會開啟教材；規劃中課程則前往現有大綱頁。

### 共同核心 C01–C14

| ID | 課程與入口 | 規劃時數 | 目前狀態 |
| --- | --- | ---: | --- |
| C01 | [機器學習基礎](https://evavesun.github.io/ipas-ai-learning/lessons/day01.html) | 1.5 小時 | 已上架 |
| C02 | [機器學習演算法](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C02) | 2 小時 | 已上架 |
| C03 | [資料科學與特徵工程](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C03) | 2.5 小時 | 已上架 |
| C04 | [模型評估與驗證](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C04) | 2.5 小時 | 已上架 |
| C05 | [AI 技術全貌與模型架構](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C05) | 2 小時 | 已上架 |
| C06 | [生成式 AI 與基礎模型](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C06) | 2 小時 | 已上架 |
| C07 | [Prompt 與 Context Engineering](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C07) | 2 小時 | 已上架 |
| C08 | [RAG 與知識檢索](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C08) | 2 小時 | 已上架 |
| C09 | [模型客製化與評估](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C09) | 2 小時 | 已上架 |
| C10 | [AI Agent 與工作流程](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C10) | 2 小時 | 已上架 |
| C11 | [AI 系統架構與生命週期](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C11) | 2 小時 | 已上架 |
| C12 | [Responsible AI](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C12) | 2 小時 | 已上架 |
| C13 | [AI 資安與治理](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C13) | 2 小時 | 已上架 |
| C14 | [AI 商業導入與效益評估](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C14) | 1.5 小時 | 已上架 |

### iPAS 專屬 I01–I04

| ID | 課程與入口 | 規劃時數 | 目前狀態 |
| --- | --- | ---: | --- |
| I01 | [台灣 AI 治理及政策指引](https://evavesun.github.io/ipas-ai-learning/#course/I01) | 2 小時 | 規劃中，僅有課綱大綱 |
| I02 | [No Code／Low Code](https://evavesun.github.io/ipas-ai-learning/#course/I02) | 1 小時 | 規劃中，僅有課綱大綱 |
| I03 | [生成式 AI 工具應用](https://evavesun.github.io/ipas-ai-learning/#course/I03) | 1.5 小時 | 規劃中，僅有課綱大綱 |
| I04 | [台灣企業 AI 導入規劃](https://evavesun.github.io/ipas-ai-learning/#course/I04) | 1.5 小時 | 規劃中，僅有課綱大綱 |

### AWS AI Practitioner 專屬 A01–A07

| ID | 課程與入口 | 規劃時數 | 目前狀態 |
| --- | --- | ---: | --- |
| A01 | [AWS 雲端架構基礎](https://evavesun.github.io/ipas-ai-learning/#course/A01) | 1.5 小時 | [已上架｜完整互動教材](https://evavesun.github.io/ipas-ai-learning/lessons/aws/lesson.html?id=A01) |
| A02 | [AWS AI 服務選型](https://evavesun.github.io/ipas-ai-learning/#course/A02) | 1.5 小時 | [已上架｜完整互動教材](https://evavesun.github.io/ipas-ai-learning/lessons/aws/lesson.html?id=A02) |
| A03 | [Amazon SageMaker AI](https://evavesun.github.io/ipas-ai-learning/#course/A03) | 2 小時 | [已上架｜完整互動教材](https://evavesun.github.io/ipas-ai-learning/lessons/aws/lesson.html?id=A03) |
| A04 | [Amazon Bedrock](https://evavesun.github.io/ipas-ai-learning/#course/A04) | 2 小時 | [已上架｜完整互動教材](https://evavesun.github.io/ipas-ai-learning/lessons/aws/lesson.html?id=A04) |
| A05 | [AWS RAG 與 Agent 架構](https://evavesun.github.io/ipas-ai-learning/#course/A05) | 2 小時 | [已上架｜完整互動教材](https://evavesun.github.io/ipas-ai-learning/lessons/aws/lesson.html?id=A05) |
| A06 | [AWS Responsible AI 與模型評估](https://evavesun.github.io/ipas-ai-learning/#course/A06) | 1.5 小時 | [已上架｜完整互動教材](https://evavesun.github.io/ipas-ai-learning/lessons/aws/lesson.html?id=A06) |
| A07 | [AWS AI 安全與合規](https://evavesun.github.io/ipas-ai-learning/#course/A07) | 1.5 小時 | [已上架｜完整互動教材](https://evavesun.github.io/ipas-ai-learning/lessons/aws/lesson.html?id=A07) |


### AIF-C01 A01–A07 互動教材（2026-12-07）

AWS 專屬七堂課已整合至 `lessons/aws/lesson.html?id=A01`～`A07`，共 50 個 Why／How 教學章節、21 組可操作試算與安全選型實驗、105 題**自製**英文情境測驗（每堂單選 10 題＋多選 5 題），包含繁體中文答案解析。正式教材保留側邊收合選單、章節完成標記、低信心題與歷次測驗，沿用 `aihub.core.<課程ID>` 本機儲存格式和完整 JSON 備份／匯入。

七堂課分別為雲端架構、AI 服務選型、SageMaker AI、Bedrock、RAG／Agent、Responsible AI／評估、安全與合規。服務內容核對 AWS [AIF-C01 Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html)、[修訂歷程](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-revisions.html)及 [In-Scope Services](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-in-scope-services.html)；參照 2026-04-30 官方 1.1 版新增的 Agentic AI、MCP、AgentCore、Strands Agents、Kiro、模型蒸餾、LLM-as-a-judge、Prompt Management 等考點。產品能力、計價與官方細項可能更新，實際以考前最新文件為準。

**限制：** 這七堂課的 105 題是課後練習，不是 AIF-C01 官方模考，也不是完整多回模考中心；互動試算用教學假設值，不代表 AWS 正式報價。研究中心既有公開主題未因新增課程而改寫，仍可由每堂課記錄私人研究問題。

### Microsoft 專屬 M01–M05

| ID | 課程與入口 | 規劃時數 | 目前狀態 |
| --- | --- | ---: | --- |
| M01 | [Microsoft AI 生態與產品定位](https://evavesun.github.io/ipas-ai-learning/#course/M01) | 2 小時 | 規劃中，僅有課綱大綱 |
| M02 | [Copilot Studio 與企業 Agent](https://evavesun.github.io/ipas-ai-learning/#course/M02) | 2 小時 | 規劃中，僅有課綱大綱 |
| M03 | [Microsoft Foundry 與 AI 服務](https://evavesun.github.io/ipas-ai-learning/#course/M03) | 2 小時 | 規劃中，僅有課綱大綱 |
| M04 | [企業 AI 商業策略與方案選型](https://evavesun.github.io/ipas-ai-learning/#course/M04) | 2 小時 | 規劃中，僅有課綱大綱 |
| M05 | [AI Adoption 與組織治理](https://evavesun.github.io/ipas-ai-learning/#course/M05) | 2 小時 | 規劃中，僅有課綱大綱 |

### AWS AI Business Strategist 專屬 B01–B06

| ID | 課程與入口 | 規劃時數 | 目前狀態 |
| --- | --- | ---: | --- |
| B01 | [AWS AI 商業服務選型](https://evavesun.github.io/ipas-ai-learning/lessons/strategist/lesson.html?id=B01) | 2 小時 | 已上架 |
| B02 | [AI 策略、投資組合與競爭優勢](https://evavesun.github.io/ipas-ai-learning/lessons/strategist/lesson.html?id=B02) | 2 小時 | 已上架 |
| B03 | [AI 商業價值與衡量](https://evavesun.github.io/ipas-ai-learning/lessons/strategist/lesson.html?id=B03) | 1.5 小時 | 已上架 |
| B04 | [AI 治理與責任領導](https://evavesun.github.io/ipas-ai-learning/lessons/strategist/lesson.html?id=B04) | 2 小時 | 已上架 |
| B05 | [企業 AI 準備度與資料基礎](https://evavesun.github.io/ipas-ai-learning/lessons/strategist/lesson.html?id=B05) | 2 小時 | 已上架 |
| B06 | [AI 組織變革與規模化](https://evavesun.github.io/ipas-ai-learning/lessons/strategist/lesson.html?id=B06) | 2 小時 | 已上架 |
## 研究中心與完整互動教材

本專案將「可以公開分享的結構化研究教材」和「個人搜尋、提問及心得」明確分開：

| 資料類型 | 內容 | 保存位置 | 入口／匯出 |
| --- | --- | --- | --- |
| **公開研究知識庫** | 研究主題、知識關係、公式摘要、問題歷程、參考來源、完整 HTML／SVG／JS 教材 | GitHub 倉庫 | [研究中心](https://evavesun.github.io/ipas-ai-learning/#research)、Markdown 索引、Obsidian JSON 資料包 |
| **個人研究紀錄** | 原始關鍵字、提問、時間、課程、參考連結、私人筆記 | 目前瀏覽器的 localStorage | 研究表單、研究 JSON、完整學習備份、Obsidian URI |
| **研究掌握度** | 每個公開主題的 0–5 階自評 | 目前瀏覽器的 localStorage | 研究中心的待複習篩選與完整備份 |

### 已發布的研究教材

- [Day 1 完整互動研究教材](https://evavesun.github.io/ipas-ai-learning/pages/research-day01-20261206.html)：機器學習任務、K-means、決策樹、隨機森林、CNN、RNN、Transformer、分類與回歸評估指標等研究內容。
- [C02 完整互動研究教材](https://evavesun.github.io/ipas-ai-learning/pages/research-c02-20261206.html)：KNN、SVM、DBSCAN、RF Regressor、Logistic Regression；包含可操作實驗與 20 題研究測驗。
- [C03 第一、二節](https://evavesun.github.io/ipas-ai-learning/pages/research-c03-20261213.html) 涵蓋分析粒度、時間窗與統計分布，共 10 個互動實驗、25 題練習。
- [C03 第三節｜資料清洗與品質](https://evavesun.github.io/ipas-ai-learning/pages/research-c03-20261225.html) 包含 POS 對帳、APP 可觀測性、缺失值填補、跨系統核實與完整率 5 個實驗。[6 題百貨情境練習](https://evavesun.github.io/ipas-ai-learning/pages/research-c03-20261225.html#quiz-quality) 可交卷後按「存入學習紀錄」或下載 JSON。重複存入同一場次會自動略過。草稿只在目前分頁暫存，研究練習與正式課程分開計分。
- [研究中心入口](https://evavesun.github.io/ipas-ai-learning/#research)：固定顯示「完整研究教材」入口，不受下方的關鍵字或課程篩選影響。可切換**研究主題／時間軸／知識關聯／待複習**。

公開研究主題的穩定 ID、教材連結、摘要、關聯與歷程維護於 assets/research-catalog.js；研究中心畫面由 assets/research-archive.js 產生。相同主題應沿用原 ID 並增補研究歷程，不應只用新內容覆蓋舊資料。

### Obsidian 匯出不是單一功能

- **研究中心的「匯出至 Obsidian」：** 下載 ai-learning-obsidian.json，內含公開主題、關聯、歷程及教材網址，並可選擇包含私人紀錄與掌握度。下載不等於已寫入 Vault；需配合本機匯入工具或既有自動歸檔流程。
- **私人研究表單的「儲存並送到 Obsidian」：** 先儲存在瀏覽器，並使用 Obsidian 官方 URI 請本機 Obsidian 建立單筆筆記。網站無法單靠 URI 確認筆記已成功建立，請在 Vault 核對。
- **研究 JSON／完整學習備份：** 適合離線備份、跨瀏覽器搬移及批次匯入，並非即時同步。

後續章節保留各種方式的完整參數、目錄結構、刪除安全措施與相容格式。

## 測驗、錯題與學習證據

### 匯入對話測驗作答 JSON

1. 在對話測驗交卷下載 JSON，或在 [C03 研究教材](https://evavesun.github.io/ipas-ai-learning/pages/research-c03-20261213.html) 交卷後點「下載作答 JSON」。已下載的 C03-02 示範檔可用來試匯入。
2. 到 [學習紀錄](https://evavesun.github.io/ipas-ai-learning/#progress) 最上方選「選擇作答 JSON」，可複選、拖放或貼上完整 JSON。確認課程、時間、題數與分數後按「確認匯入」。取消預覽不會寫入資料。
3. 展開「歷次作答」查看選項、正解與解析，可下載或移除單筆。儀表板按所有非示範場次的答對題數除以總題數計算答對率。示範檔只列在歷史紀錄。
4. [錯題與複習](https://evavesun.github.io/ipas-ai-learning/#review) 列出每次測驗的錯題及答對但沒把握的題目，可依課程和複習狀態篩選，標記後可從「已複習」切回待複習。

對話測驗與正式課程分開計分，不會自動完成章節或修改原測驗。所有個人內容只在瀏覽器內處理。可單獨「匯出作答紀錄」，也可用完整備份跨裝置移轉。完整備份依場次合併對話測驗，保留兩邊的已複習標記。未含對話測驗的舊備份不會清空此區。完整備份仍會覆寫正式課程進度。研究中心 Obsidian 資料包不含對話作答。請勿將私人檔案提交到公開倉庫。

<details><summary>格式與匯入限制</summary>

支援 ai-learning-chat-quiz v1 單份 JSON、單份物件的陣列，以及網站匯出的 ai-learning-chat-quiz-history v1。單批最多 100 個檔案、合計 3 MB。每份 1 至 200 題，瀏覽器累計最多 1,000 場、3 MB，仍受瀏覽器儲存空間限制。AIB 研究測驗舊格式請走原有的專用入口。

```json
{
  "format": "ai-learning-chat-quiz",
  "schema_version": 1,
  "course_id": "C03",
  "section_id": "C03-02",
  "quiz_id": "C03-02-demo",
  "title": "統計基礎與分布",
  "demo": true,
  "submitted_at": "2026-01-01T00:00:00.000Z",
  "score": {"correct": 1, "total": 1, "percentage": 100},
  "answers": [
    {"id":"q1","topic_id":"central-tendency","question":"排序後的中央位置指哪個量？","options":{"A":"平均數","B":"中位數"},"selected":["B"],"correct":["B"],"is_correct":true,"unsure":true,"explanation":"奇數筆取中間值，偶數筆取中央兩筆平均。"}
  ],
  "review_question_ids": ["q1"]
}
```

單選和複選都用選項代號陣列，複選須整組相符，順序不限。交卷時間須含時區。課程、章節、測驗編號及交卷時間共同識別場次。相同紀錄會略過，同一場內容衝突或檔案損壞時整批取消。正確率及複習清單由逐題資料重新計算，總題數與答對題數必須相符。系統以檔案所附正解比對選項，不會另向伺服器查題庫。

</details>

### 既有課程測驗

| 類型 | 目前內容 | 紀錄與檢討 |
| --- | --- | --- |
| C01（Day 1） | 10 題課後測驗 | 章節完成、作答、低信心、最近一次成績 |
| C02–C14 | 每堂 15 題課後測驗及互動實驗 | 可重新測驗、保留歷次提交、跨課程錯題 |
| B01–B06 | 每堂 15 題英文情境測驗（10 單選、5 多選） | 中文解析、信心標記、歷史紀錄與錯題複習 |
| AIB-C01 模考 | 40 題英文診斷＋3 回各 85 題模考 | 兩種計時設定、領域得分、逐題中文解析、錯題分類、弱項教材建議 |

**模考題庫揭露：** 雖然頁面提供 295 個題目位置（40＋85×3），題庫以 **42 個原創情境模板及變體**構成，並非 295 個彼此獨立的考點；多次重考可能熟悉題型。分數顯示原始正確率，不是 AWS 官方量尺分數，不應換算成官方及格分數。題目與教材均為自製，並非真題。

目前 iPAS、AIF-C01、AB-731 的獨立完整模考尚未上架；研究教材中的單獨測驗也不應誤認為正式課程的學分或官方考試成績。研究主題的自評目前不會自動與正式課測驗同步。

## 個人資料、備份及匯出途徑

網站不設帳號資料庫，學習進度、目標考日、答題、信心與私人研究資料主要保留在**目前瀏覽器與目前網站來源（origin）**的 localStorage。部署到 GitHub Pages 的公開程式碼及研究教材，不包含個人答題結果或私人聊天資料。

常用的本機資料識別碼（供維護與問題排除）：

| 儲存鍵 | 用途 |
| --- | --- |
| aihub.chat-quiz.v1 | 對話測驗歷史、個人選項與已複習題號 |
| aihub.v1 | 考照目標、學習時數、錯題複習註記 |
| ipas.d1.* | C01 章節、測驗、信心狀態 |
| aihub.core.C02 等 | C02–C14、B01–B06 的章節及歷次測驗 |
| aihub.research.v1 | 私人研究搜尋事件 |
| aihub.research.mastery.v1 | 公開研究主題掌握度自評 |
| aihub.aib.mock.v1 | AIB-C01 模考進行中與歷史作答 |

**建議習慣：** 每完成一個主題或一回模考，就在[學習紀錄](https://evavesun.github.io/ipas-ai-learning/#progress)匯出完整 ai-learning-backup.json。備份內含作答等個人資料，請勿提交到公開 GitHub。匯入備份會覆寫學習進度，研究紀錄則依事件 ID 合併；操作前請保留舊檔。

沒有內建自動跨裝置同步或雲端還原。更換網域、瀏覽器、裝置，或清除網站資料，都可能令原紀錄無法讀取。

## 技術架構與專案檔案

系統採**無框架依賴的靜態前端**：GitHub Pages 發布 HTML／CSS／JavaScript；可互動的課程、知識圖譜、模考與研究資料由前端程式處理。Python 工具只在使用者自己的電腦執行，用於 Obsidian 初始化、JSON 批次匯入及安全的本機筆記刪除橋接。


### 資料流與隱私界線

```mermaid
flowchart TB
    Repo["GitHub 公開教材與前端程式"] --> Pages["GitHub Pages 靜態網站"]
    Pages --> Browser["瀏覽器：互動教材／測驗／研究中心"]
    Browser <--> Storage["localStorage：個人進度與研究資料"]
    Storage --> Export["使用者手動匯出 JSON"]
    Export --> Import["本機 Python 匯入工具"]
    Import --> Vault["個人 Obsidian Vault"]
    Browser --> URI["Obsidian 官方 URI（單筆傳送請求）"]
    URI --> Vault
```

> 圖中的 JSON 匯出、URI 傳送都是使用者主動操作，並非持續背景同步。從瀏覽器傳送 URI 或下載檔案，也不代表 Obsidian 端已完成寫入。

### 目錄速覽

~~~text
.
├── index.html                    # 正式網站入口、側欄導覽
├── hub-preview.html              # 歷史預覽入口；功能與版本以 index.html 為準
├── assets/
│   ├── hub-data.js               # 36 門課程、4 張證照及考綱規劃資料
│   ├── hub.js / hub.css          # 主畫面、路由、介面
│   ├── core-lessons.js           # C02–C14 教材內容
│   ├── core-engine.js            # 共同核心教材與互動測驗
│   ├── strategist-lessons.js     # B01–B06 商業策略教材
│   ├── strategist-engine.js      # 商業策略實驗與測驗
│   ├── aib-mock-data.js          # AIB-C01 題庫
│   ├── aib-mock.js               # 模考計時、作答、分析及歷史
│   ├── knowledge-detail.js       # 考綱知識層級與對照
│   ├── knowledge-graph.js        # 跨證照互動知識圖譜
│   ├── research-catalog.js       # 公開研究主題、穩定 ID、關聯
│   ├── research-archive.js       # 研究中心索引、時間軸與自評
│   ├── research.js               # 私人研究資料與 Obsidian URI
│   ├── chat-quiz.js / chat-quiz-ui.js / chat-quiz.css  # 對話作答匯入、統計與複習
│   ├── backup.js                 # 完整學習備份驗證與匯入
│   └── vault-bridge.js           # 本機 Obsidian 刪除橋接
├── lessons/
│   ├── day01.html                # C01
│   ├── core/lesson.html          # C02–C14（以 ?id= 指定）
│   └── strategist/lesson.html    # B01–B06（以 ?id= 指定）
├── pages/
│   ├── aib-mock.html             # AIB-C01 模考中心
│   ├── research-day01-20261206.html
│   └── research-c02-20261206.html
├── docs/research-authoring.md    # Research Hub V2.1 編寫規格
├── tools/                        # Obsidian 匯入、課綱初始化、本機橋接
├── tests/                        # Node 與 Python 測試
└── README.md
~~~

## 教材維護及發布流程

### 新增課程教材

1. 以 assets/hub-data.js 的課程 ID 與證照映射為準，避免建立重複的正式課程。
2. 在對應教材內容與引擎中新增完整教學、互動實驗、零售案例、測驗與解析，並確認該 ID 的教材網址可正常使用。
3. 原先尚未上架的課程，只有在完整內容可開啟且可運作時，才將課程資料的 url 改為正式入口；不能僅因存在大綱就算已上架。
4. 驗證章節進度、作答紀錄、錯題複習、備份匯出與舊資料相容性。

### 新增或更新研究主題

請**先閱讀[Research Hub V2.1 教材新增規格](docs/research-authoring.md)**，以該文件的最新版為準：

1. 在 assets/research-catalog.js 建立或更新 topic（穩定 id、course、title、question、tags、history、references、lesson 等）。
2. 相同主題**沿用原 ID、追加研究歷程**；不得移除既有有價值的圖表、公式、考點或題目。
3. 將原理、公式、可操作的 HTML／SVG／JavaScript、百貨零售案例、模型比較及測驗實作於 pages/research-*.html。
4. 若新增跨主題關聯，確認 edges 的兩端 ID 都存在，並檢查列表、時間軸、關聯、搜尋及 Obsidian 匯出。
5. 更新 index.html 載入 research-catalog.js 的快取版本；不應把公開研究資料誤寫入私人 localStorage 或將私人對話放進公開檔案。
6. 完成語法、資料格式、既有測試與頁面互動檢查，並另外確認 GitHub Pages **實際部署可訪問**；提交成功不等同部署成功。

### 本地環境與測試

- 一般網站預覽：Python 3 的內建 HTTP server 即可；不需要安裝前端框架。
- 測試：使用 Node.js 的內建 test runner 與 Python unittest，具體指令見後面的「本地預覽與檢查」。
- Obsidian 批次工具：Python 3.9 以上；對本機 Vault 的寫入與刪除應先使用 --dry-run（支援的工具適用）。
- GitHub Pages：以專案正式入口 index.html 為準。此倉庫目前沒有 .github/workflows 自動 CI／部署驗證流程可供 README 宣稱。

## 已知限制與後續方向

- **未上架課程：** I01–I04、M01–M05 共 9 門，目前只有規劃索引，沒有完整互動課。
- **模考覆蓋：** 現有完整模考集中在 AIB-C01；iPAS、AIF-C01、AB-731 的多回完整模考尚待實作。
- **模考多樣性：** AIB-C01 的 295 題位置有模板變體，應補更多獨立情境；自製測驗不能代替官方樣題。
- **考綱精度：** 部分細部映射屬學習規劃，官方考試大綱與 Beta 資訊須定期核對。
- **複習整合：** 研究主題掌握度、正式課測驗與模考錯因尚未整合成同一套自動化複習排程。
- **資料同步：** 無帳號、後端或跨裝置同步；Obsidian URI／JSON 匯出需使用者確認目標端成功接收。
- **授權：** 倉庫目前未提供 LICENSE 檔；公開可瀏覽不代表已授權任意重製或再散布。

## 常見問題

**Q：為什麼課程在目錄裡，卻沒有「進入教材」？**  
A：該課程仍在規劃中，目錄提供先修與考綱定位；是否上架請以課程中心狀態與實際教材頁為準。

**Q：找不到 C02 的完整互動研究教材入口？**  
A：到[研究中心](https://evavesun.github.io/ipas-ai-learning/#research)頂端「完整研究教材」區塊，或[直接開啟 C02 研究教材](https://evavesun.github.io/ipas-ai-learning/pages/research-c02-20261206.html)。它與[正式 C02 課程](https://evavesun.github.io/ipas-ai-learning/lessons/core/lesson.html?id=C02)是不同入口，互為補充。

**Q：同一門課用手機或另一台電腦，進度怎麼不見了？**  
A：網站資料儲存在原裝置、原瀏覽器與原網站來源中。請用[學習紀錄](https://evavesun.github.io/ipas-ai-learning/#progress)匯出 JSON，再在另一端匯入。

**Q：按「匯出至 Obsidian」後，為什麼沒有看到筆記？**  
A：先確認使用的是公開研究中心的 JSON 資料包，還是私人研究表單的 Obsidian URI。前者需執行本機匯入流程；後者需 Obsidian 接受 URI，兩者都應到目標 Vault 核對。

**Q：網站內容是否為官方認證教材？**  
A：不是。課程、研究例題、評估結果及考綱映射均為自製學習資源；正式考試規格請以各認證機構最新公告為準。

---

## Obsidian 研究資料整合與本機工具

以下保留原有 README 的詳細操作說明，包括單筆事件、批次匯入、Vault 路徑、事件格式、刪除保護與舊版相容性。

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
