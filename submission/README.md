# 英文助手（Zotero 插件）

> **2026 AI Vibe Coding 大赛**
> 主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部
>
> **2026 AI Vibe Coding Competition**
> Presented by the Division of Intercultural Communication
> School of Humanities and Social Science
> The Chinese University of Hong Kong, Shenzhen

适用于 Zotero 的英文阅读助手插件，功能包含：**划词翻译**、**整本 / 分部词频统计**、**单词本**。
本文档由 klskzyh 与 DeepSeek 共同编辑完成。参赛方向：**T. 语言与跨文化交流**。

AI 协作过程见 [AI 协作日志](AI-COLLABORATION-LOG.md)。

![版本](https://img.shields.io/badge/版本-0.2.0-orange)
![Zotero](https://img.shields.io/badge/Zotero-7.0%20~%2010.x-blue)
![许可](https://img.shields.io/badge/许可-MIT-green)

## 界面一瞥

翻译卡片（右侧栏，宽度约 380px）：

![翻译卡片](images/card.png)

单词本（独立窗口，卡片随窗口缩放）：

![单词本](images/wordbook.png)

## 为谁解决什么问题

**目标用户：** 用英文文献做研究的中文母语学生。典型情况是一周要读几十页英文专著或论文，一页遇上十来个生词，真正值得停下来查的只有三五个。

**现在的做法和毛病：**

| 现在的做法 | 毛病 |
|---|---|
| 切到网页翻译或词典 | 给的是脱离语境的义项列表，还得自己猜这句里是哪个意思 |
| 用 Zotero 的词典插件 | 只有词条义项，没有「这句话里指什么」 |
| 把生词抄进别的软件 | 抄的时候要重新打一遍，抄完基本不会再翻 |
| 想知道某个词在这本书里重要吗 | 没有工具回答 |

**插件要解决的就是四件事：** 不离开阅读器就能查词；给的是这一处的意思；值得记的词一键收进单词本；用词频回答「这个词在书里出现几次」。

## 怎么用（三分钟上手）

1. 装插件（见下面「安装」），打开「编辑 → 设置 → 英文助手」，选服务商、填 API Key、点「读取模型」。
2. 打开一篇英文 PDF 或 EPUB，选中一个词，划词弹窗里点「AI 翻译」。
3. 右侧「AI 翻译」区块出现卡片：音标、通用释义、**在本句中的含义**、原句与译文、例句、讲解。
4. 觉得值得记，点卡片右上角「收藏」，在「工具 → 单词本…」里能看到它。
5. 想知道这本书哪些词高频，回到右侧「整本词频」点「统计词频」。

## 真实用户反馈与改进

材料要求至少两位真实用户。第一条来自我本人（开发期间每天用它读文献），第二条来自一位同学的试用。

**用户 A：我本人（人文社科，读英文专著）**

| 反馈（原话） | 原因 | 改了什么 |
|---|---|---|
| 「取错句子的问题还存在，一些出现次数很多的单词，可能会取成别的句子」 | 早期实现拿整个文件搜文字，同一个词出现几十次时永远命中第一次；EPUB 更糟，选区捕获要求 DOM 里有页码容器，取不到就退回全文搜索 | 改成两侧锚点定位：用选区前面的原文当锚点，命中后在附近确认选中词，再用后文验证；都不中就用前后文相似度打分兜底。同时修 EPUB 的选区捕获 |
| 「单词本窗口默认太小，文字显示不全」 | 卡片尺寸写死成像素，窗口变大也不变 | 尺寸改成随窗口宽高计算，保持同一宽高比，窗口越大卡片越大 |
| 「整本词频取消后，再选回来就不显示了」 | 注销区块时把「已注册」标记也清了 | 注销时清标记，注册前判断是否已注册；补了三条冒烟断言 |
| 「取消显示只是不显示，之前统计过的数据应该还在」 | 注销时顺手清空了内存里的统计结果 | 保留缓存，只清区块标记 |

**用户 B：同学试用【待补充】**

需要填写：对方身份（专业与年级，可匿名）、实际用了哪些功能、遇到的**原话**级问题、我据此做的改动。这一栏必须由真实试用者提供，不能编造。

## 用了什么 AI 工具

| 项目 | 说明 |
|---|---|
| AI 工具 | **DeepSeek Harness**（DSH）编码智能体，会话模型 deepseek-flash |
| 协作方式 | 全程自然语言：我提需求、贴截图、指出哪里不对，AI 改代码并跑离线测试；我在本机 Zotero 10.0.6 里实际安装、用真实文献验收 |
| 规模 | 115 次提交；每次改动跑静态检查、翻译自测 232 项、词频自测 300 项、冒烟 32 项 |
| 人工参与 | 需求判断、功能取舍、真实测试、验收与否决。代码由 AI 生成，产品判断由人做 |
| 其它 | 图标取自开源图标库 Lucide（ISC 许可）；未使用他人项目代码，未基于现成模板 |

详细过程见 [AI 协作日志](docs/AI-COLLABORATION-LOG.md)（六轮迭代，含需求原话、AI 首版、问题、改法与本人判断）。

## 这个插件能做什么

- **划词翻译**：在 PDF 或 EPUB 里选中词、短语、句子、段落，交给任意一家带 API 的大模型服务翻译。插件会把选中位置前后的原文、文献的标题作者年份摘要一起送过去，所以单词和短语可以根据文献上下文给出释义，而不只是词典里的一串义项。
- **整本词频**：统计一篇英文文献的整本词频，结果写成 CSV 放在文献同目录，用于阅读整本文献之前大致判断哪些词语需要提前了解。
- **分部词频**：只统计 PDF 的某几页，单独出一份 CSV，不覆盖整本结果。
- **单词本**：值得记的词和短语收进插件自带的单词本，从「工具 → 单词本…」打开，卡片式浏览。

- 支持 Zotero 7 及以上，开发与实测环境是 Zotero 10.0.6（Gecko 140）

## 功能一览

| 功能 | 位置 | 说明 |
|---|---|---|
| 划词翻译 | 阅读器选区 → 「AI 翻译」 | 四档解释语言：简体中文、简体中文·精简、简单英文、简单英文·极简 |
| 整本词频 | 右侧「整本词频」区块 | 输出 CSV，带元信息，可复现 |
| 分部词频 | 右侧「分部词频」区块 | 只 PDF；PDF 要先在阅读器里打开 |
| 单词本 | 工具 → 单词本… | 收藏自动补音标与按词性的释义 |
| 配置备份 | 设置 → 配置备份 | 全部首选项导出成一个 JSON |
| 区块开关 | 设置 → 右侧区块 | 三个区块可以分别隐藏，隐藏后已统计的数据不丢 |

## 安装

1. 在 [Releases](../../releases) 中下载最新一版的 `english-assistant.xpi`。
2. Zotero 里「工具 → 插件」，右上角齿轮 → 「Install Plugin From File…」，选中刚下载的 `.xpi`。
3. 重启 Zotero。
4. 打开「编辑 → 设置 → 英文助手」，在「AI 服务」里选服务商、填 API Key、读取模型。

评审试用：装 Zotero 7，从 Releases 下载 `english-assistant.xpi` 装上，两分钟可用。模型两种选法——想零成本就用本机 Ollama（免费、免密钥），想要好效果就填任意一家的 API Key（硅基流动、智谱、DeepSeek 都有免费额度）。也可以直接看 1 分钟录屏（链接待补）。

## 支持的文件格式

- **非扫描格式 PDF**：支持良好。
- **EPUB**：划词翻译可用、整本词频可用；分部词频暂不支持。

## 用法：划词翻译

1. 打开 PDF，选中要查的内容。
2. 划词弹窗里点「AI 翻译」。
3. 结果显示在右侧「AI 翻译」区块，按文献归档，在目前的版本中，每次重启 Zotero，AI 翻译的历史结果会清空。

**四档解释语言**

| 档位 | 卡片内容 |
|---|---|
| 简体中文 | 音标、通用释义（按词性）、在本句中的含义、原句与译文、例句、讲解、词源 |
| 简体中文·精简 | 只给通用释义和在本句中的含义，回复更快 |
| 简单英文 | 两三段简单英文，像给母语幼儿解释；会话式说明 |
| 简单英文·极简 | 同上但更短，通常只给一句话 |

## 用法：单词本

使用插件时可从**翻译卡片**和**词频表**中随时收藏单词。

第一次收藏时会自动补音标和词典释义（由大模型自动生成）。

「工具 → 单词本…」打开独立窗口：每页 9 张卡片，3×3 排布，卡片尺寸跟着窗口走；翻页固定在底部；右上角「移除一整页」一次移出当前页（会先确认）。数据在 Zotero 数据目录的 `english-assistant/wordbook.json`，可以直接备份。

## 用法：整本词频

1. 打开一本 PDF（或 EPUB）格式文献。
2. 右侧「整本词频」区块点「统计词频」。
3. 结果写成 CSV 放在文献同目录（`storage/<附件 key>/`），区块里同时显示可翻页的词表。

- 这一功能不依赖 AI 大模型，因此建议在阅读任何英文文献前先扫描一遍整本词频，不用担心浪费 token。
- 目前插件主要支持英文文献阅读，因此判定为非英文的文献会被拒绝扫描词频，设置里可以关掉这个门槛（但是不太建议）。
- 词形默认归并：`dogs → dog`、`am/is/are → be`、`walked/walking → walk`；只并屈折变化，不并派生（`happiness` 不会并进 `happy`）。
- 自带一份默认自定义白名单（约三百个最简单的词），可以自行加词、移除、导入导出名单、恢复默认。
- 统计方式（最短词长、忽略只出现一次的词、前 N 个）会同时影响 CSV，元信息会写明这次用了哪些过滤，结果可复现。

## 用法：分部词频

1. 在阅读器里打开想要阅读的 PDF 文档。
2. 右侧「分部词频」区块填起始页和结束页，输入框上右键可以「填写当前页码」。
3. 区块里的词表带分页、隐藏自定义单词、单词本星标，行为和整本词频一样。

- EPUB 暂时不支持分部统计。

## 用法：配置备份

设置面板最下面的「配置备份」一组：

- **导出所有配置…**：把本插件的全部首选项写成 JSON（默认名 `english-assistant-config-20261031-183000.json`），含接口地址、模型、解释语言、上下文开关、词频统计方式、自定义名单。
- **导入所有配置…**：选一个之前导出的文件，确认后逐项写回；文件里没有的项保持不动，不认识的键跳过。

两件要注意的事：

- **文件里包含用户的 API Key**，所以不要将导出的配置文件轻易发给别人，重要
- **单词本不在里面**，它在 Zotero 数据目录的 `wordbook.json`。

## AI 服务

理论上支持 DeepSeek、OpenAI、月之暗面 Kimi、智谱 GLM、通义千问、硅基流动、OpenRouter、Groq、Ollama、LM Studio、Anthropic Claude、Google Gemini 及其他「自定义」大模型厂商服务，开发与测试使用的是 DeepSeek，其他厂商服务未经过验证。

## 隐私与数据

- 插件只把你**选中的文字、选区附近的原文、文献元数据**发给你在设置里指定的服务商；没有其它网络请求，也不收集任何遥测。
- API Key 明文存在 Zotero 自己的 `prefs.js` 里，和其他 Zotero 设置一样；共用电脑时留意。导出配置文件时会把 Key 一起导出。
- Gemini 的 Key 只能放在查询串里（这套协议如此），会出现在服务端与中间代理的访问日志里；走中转服务时留意。
- 单词本、词频 CSV 都写在本地，不上传。

## 已知限制

- **测试版**：界面与提示词还在调整。
- **扫描版 PDF 没有文字层时取不到上下文**：翻译会照常进行并标明上下文不可用，词频会因文本太短而拒绝。
- **语境定位可能失败**：PDF 文字层与选区不一致时（罕见字符、连字、断词），插件会说明定位失败。
- **翻译历史在内存里**：重启 Zotero 后清空。
- **只处理阅读器里的划词**：注释、条目字段、网页快照暂不支持。
- **词源和例句由模型生成，仅作参考。**
- **词频偶尔丢连字符**：`machine-generated` 有时被提取成 `machinegenerated`，当成没见过的词。数量很少，没有特殊处理。
- **EPUB 分部统计暂不支持**：分页与字符位置对不上，试过几种办法都不准，先停用。
- 少数服务商的 `/models` 需要额外权限（如 Azure OpenAI 用的是部署名），可能需要手动填写模型名称。

## 投稿材料

| 材料 | 位置 |
|---|---|
| 双语 README | 本文件 |
| AI 协作日志（≥3 轮） | [docs/AI-COLLABORATION-LOG.md](docs/AI-COLLABORATION-LOG.md) |
| 演示录屏脚本 | [docs/DEMO-VIDEO-SCRIPT.md](docs/DEMO-VIDEO-SCRIPT.md) |
| 材料清单与待办 | [docs/SUBMISSION-CHECKLIST.md](docs/SUBMISSION-CHECKLIST.md) |

## 许可与致谢

- 插件代码由 DeepSeek 生成，产品判断、测试与验收由本人完成。
- 代码以 **MIT** 许可发布，见 [LICENSE](LICENSE)。
- 侧栏与设置里的图标取自 [Lucide](https://github.com/lucide-icons/lucide)，ISC 许可，版权与许可全文见 `addon/chrome/content/icons/LICENSE-lucide.txt`。
- 感谢 Zotero 开放插件接口，以及各服务商提供的模型与 API。

---

# English Assistant (Zotero Plugin)

**2026 AI Vibe Coding Competition**
Presented by the Division of Intercultural Communication
School of Humanities and Social Science
The Chinese University of Hong Kong, Shenzhen

An English reading assistant that lives inside Zotero: **selection translation**, **whole-book and page-range word frequency**, and a **word book**. This document was edited together with DeepSeek. Category: **T. Language and Intercultural Communication**.

## Who it is for and what problem it solves

The target user is a Chinese-speaking student reading English literature for research: dozens of pages a week, ten unfamiliar words a page, and only three of them worth looking up.

Today those readers either switch to a browser translator, which returns context-free definitions and leaves the choice to the reader; use a dictionary add-on, which gives the headword but not what it means in this sentence; copy words into another application and never revisit them; or simply have no way to answer "is this word important in this book?"

The plugin answers four questions without leaving the reader: what does this word mean here, what does this sentence mean, which words are worth keeping, and which words recur in this book.

## How to use it (three minutes)

1. Install the plugin, open **Edit → Settings → English Assistant**, choose a provider, paste an API key, click **Read models**.
2. Open an English PDF or EPUB, select a word, click **AI 翻译** in the popup.
3. A card appears in the right pane: phonetics, general senses, **the meaning in this sentence**, the original sentence with translation, examples, and a short explanation.
4. Click **收藏** to keep the word; **Tools → Word Book…** lists it.
5. To see recurring words, use the **Word Frequency** section and click **Count words**.

## Feedback from real users and the changes it caused

**User A: the author (humanities and social sciences)**

| Feedback (verbatim) | Cause | Change |
|---|---|---|
| "It still picks the wrong sentence; for repeated words it picks a different sentence." | The first version searched the whole document, so repeated words always matched their first occurrence; in EPUB the selection capture required a page container that does not exist, so it fell back to whole-document search | Two-sided anchoring (the text before the selection anchors the position, the following text verifies it), with a similarity score as the last resort; EPUB selection capture fixed |
| "The word book window is too small; text is cut off." | Card sizes were hard-coded in pixels | Sizes now derive from the window's width and height, keeping a constant aspect ratio |
| "After hiding the frequency section and turning it back on, nothing shows." | Unregistering cleared the registration marker | Marker cleared on unregister; three smoke assertions added |
| "Hiding should only hide; the computed data should still be there." | Unregistering also dropped the cached results | The cache is preserved; only the marker is cleared |

**User B: a classmate's trial [to be filled in]** — background, what they tried, their complaint in their own words, and the change made in response. This entry must come from a real tester.

## AI tools used

**DeepSeek Harness** (DSH), a coding agent running the deepseek-flash model, was used for all code generation and offline testing. I described requirements in natural language, pasted screenshots, and reported what was wrong; the agent implemented changes and ran the test suite (static checks, 232 translation tests, 300 word-frequency tests, 32 smoke assertions). I installed every build into Zotero 10.0.6 and verified it against real literature. Product decisions, feature cuts, and acceptance were mine: the code is AI-generated, the judgement is human. Details: [docs/AI-COLLABORATION-LOG.md](docs/AI-COLLABORATION-LOG.md).

## Features

| Feature | Where | Notes |
|---|---|---|
| Selection translation | Reader selection → AI 翻译 | Four explanation modes |
| Whole-book frequency | Word Frequency section | CSV output with metadata |
| Page-range frequency | Page Range section | PDF only |
| Word book | Tools → Word Book… | Phonetics and senses added on first collect |
| Settings backup | Settings → Backup | All preferences to one JSON |
| Section toggles | Settings → Right Pane | Hide any section without losing computed data |

## Installation

1. Download `english-assistant.xpi` from [Releases](../../releases).
2. Zotero: **Tools → Add-ons**, gear → **Install Plugin From File…**, pick the file.
3. Restart Zotero.
4. **Edit → Settings → English Assistant**: choose a provider, paste a key, read the model list.

Any OpenAI-compatible provider works; free tiers are available. A one-minute demo recording is linked here once recorded.

## Privacy

The plugin sends only the selected text, nearby context, and item metadata to the provider you configure. No other network requests, no telemetry. API keys are stored in Zotero's own `prefs.js` in plain text. Word books and frequency CSVs stay local.

## Known limitations

- Beta software: wording and prompts are still changing.
- Scanned PDFs without a text layer cannot provide context.
- Context anchoring can fail when the PDF text layer disagrees with the selection; the plugin says so instead of guessing.
- Translation history lives in memory and is cleared when Zotero restarts.
- Etymology and example sentences are model-generated and for reference only.
- Page-range frequency is not available for EPUB.

## Licence

MIT. Icons from [Lucide](https://github.com/lucide-icons/lucide) (ISC). The plugin code was generated with DeepSeek; product judgement, testing, and acceptance were done by the author.
