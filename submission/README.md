# 英文助手（Zotero 插件）

> **2026 AI Vibe Coding 大赛**
> 主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部
>
> **2026 AI Vibe Coding Competition**
> Presented by the Division of Intercultural Communication
> School of Humanities and Social Science
> The Chinese University of Hong Kong, Shenzhen

适用于 Zotero 的英文阅读助手插件，功能包含：**划词翻译**、**整本 / 分部词频统计**、**单词本**。
本文档由 klskzyh 与 DeepSeek 共同编辑完成。参赛方向：**学习辅助 AI**。

![版本](https://img.shields.io/badge/版本-0.2.0-orange)
![Zotero](https://img.shields.io/badge/Zotero-7.0%20~%2010.x-blue)
![许可](https://img.shields.io/badge/许可-MIT-green)

## 为谁解决什么问题

**目标用户：** 用英文文献做研究的中文母语学生、研究者，用于提升阅读的准确度、提高阅读效率。

**问题：** 1、在阅读英文文献时，因为文献专业性较强，如果直接查词典或使用通用翻译软件，可能无法快速获得其在当前语境下的准确含义，甚至有可能会被误导。
2、第一次遇到某个生词时，有时很难判断这个单词是否有被记住的价值（如果这个单词只出现了一两次，那就不太有必要记忆；如果单词在这本书出现几十上百次，那么越早记住这个单词则越可以提高阅读效率。但我们通常很难在很早的阶段就意识到单词是否有这样的价值）
3、目前市面常见词典、翻译软件或插件，提供的大多是中文释义，阅读者在读英文文献时，需要频繁切换中英文语境，不利于阅读效率提升。

**回答：** 1、在文章中选取单词并点击翻译后，该插件可调取文章摘要等信息以及该单词的上下文，结合上下文给出最合适的解释。
2、插件包含“词频”功能，即统计文章里的所有单词，每个在全文中出现了多少次、以及在用户自己选定的文章片段中出现了多少次。插件提供独立卡片列出所有单词的词频，在用户查询某个单词时，翻译卡片上也会显示出该单词的词频。提供给用户一种可能性：在第一次遇到某个单词，甚至是正式开始阅读之前，就可以收集到有价值的单词提前背诵，以提高阅读效率。
3、插件提供“简单英文模式”，用一种类似于给英文母语的幼儿解释单词的语气，用非常简单的词汇和句子解释当前单词。

**评审试用：** 装 Zotero 7以上版本（通常最新版本Zotero即可），从 [Releases](https://github.com/klskzyh/zotero-english-assistant/releases/latest) 下载 `english-assistant.xpi` ，根据下文的指引安装此插件。可用本机 Ollama（免费、免密钥）或任意一家主流大模型的 API Key（硅基流动、智谱、DeepSeek 等，最为推荐的是DeepSeek的flash模型）。

## 界面一瞥

翻译卡片（右侧栏，简体中文模式）：

![翻译卡片](images/card.png)

简单英文模式：

![简单英文模式](images/simple-english.png)

单词本（独立窗口，卡片随窗口缩放）：

![单词本](images/wordbook.png)

整本词频（右侧栏）：

![整本词频](images/wordfreq.png)

分部词频（右侧栏，输入框上右键可填当前页码）：

![分部词频](images/parts.png)

## 完整介绍视频（18 分钟）

插件有完整的视频使用说明，从安装、配置 API、划词翻译到词频与单词本逐项演示：

[【自制插件】我制作了一款辅助英文文献阅读的 Zotero 插件](https://www.bilibili.com/video/BV17isH6sE4E)（B 站，18 分钟）

视频录制于较早的版本，界面细节与当前 0.2.0 略有差异，功能与操作方式一致。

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
| 区块开关 | 设置 → 右侧区块 | 三个区块可以分别隐藏 |

## 安装

1. 在 [Releases](https://github.com/klskzyh/zotero-english-assistant/releases) 中下载最新一版的 `english-assistant.xpi`。
2. Zotero 里「工具 → 插件」，右上角齿轮 → 「Install Plugin From File…」，选中刚下载的 `.xpi`。
3. 重启 Zotero。
4. 打开「编辑 → 设置 → 英文助手」，在「AI 服务」里选服务商、填 API Key、读取模型。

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

## 用法：整本词频

1. 打开一本 PDF（或 EPUB）格式文献。
2. 右侧「整本词频」区块点「统计词频」。
3. 结果写成 CSV 放在文献同目录（`storage/<附件 key>/`），区块里同时显示可翻页的词表。

- 这一功能不依赖 AI 大模型，因此建议在阅读任何英文文献前先扫描一遍整本词频，不用担心浪费 token。
- 目前插件主要支持英文文献阅读，因此判定为非英文的文献会被拒绝扫描词频，设置里可以关掉这个门槛（但是不太建议）。
- 词形默认归并：`dogs → dog`、`am/is/are → be`、`walked/walking → walk`；只并屈折变化，不并派生（`happiness` 不会并进 `happy`）。
- 词表里的单词可以点，弹出卡片直接看翻译（释义、短语解释、例句）。这条链路不带上下文，只查这个词本身。
- 自带一份默认自定义白名单（约三百个最简单的词），可以自行加词、移除、导入导出名单、恢复默认。
- 统计方式里的三个筛选项（忽略只出现一次的单词、最短词长、前 N 个）只管窗格里显示什么，CSV 始终写全量，数据可复现。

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

- **文件里包含用户的 API Key**，所以不要将导出的配置文件轻易发给别人，重要。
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
- **语境定位可能出错**：在定位非常常见的单词时，可能定位到另一处出现的位置，此时「原句」与「在本句中的含义」会以那一处为准，需要读者自行核对一眼。
- **翻译历史在内存里**：重启 Zotero 后清空。
- **只处理阅读器里的划词**：注释、条目字段、网页快照暂不支持。
- **词源和例句由模型生成，仅作参考。**
- **词频偶尔丢连字符**：`machine-generated` 有时被提取成 `machinegenerated`，当成没见过的词。数量很少，没有特殊处理。
- **EPUB 分部统计暂不支持。**
- 少数服务商的 `/models` 需要额外权限（如 Azure OpenAI 用的是部署名），可能需要手动填写模型名称。

## 真实用户反馈与改进

**用户 A（匿名用户）**

原话转述：「词频表里的单词能不能直接查看翻译，只有英文单词的话总感觉不太方便。」

- 原因：整本词频是一张独立的表，和划词翻译是两套界面，点词没有反应。
- 改动：词频表每行可点击，点开弹出与划词一致的翻译卡片（词频场景不带上下文，只给通用释义、音标、例句）。
- 判断：这条改动便宜，卡片渲染逻辑本来就有，缺的是一个入口。

**用户 B（匿名，同一学院的另一位博士生）**

原话转述：「（查询了一个非常简单的单词之后）为什么翻译界面没显示词频？（然后我告诉他是因为这个单词太简单，不列入统计范围，对方表示这样逻辑有点混乱）」

- 原因：三项筛选（最短词长、忽略单次词）原本作用在**统计阶段**，被过滤的词根本没进 CSV。
- 改动：统计先把全部单词写进 CSV，三项设置改为只控制界面是否显示。设置文本一字未改，含义从「不计入」变成「不显示」。
- 判断：用户说的方案是放宽统计，我改成「统计完整、显示可过滤」，数据完整与界面干净都保住。

两条反馈提出后，12-05发布 v0.2.0。

## 用了什么 AI 工具

| 项目 | 说明 |
|---|---|
| AI 工具 | **DeepSeek Harness**（DSH）编码智能体，会话模型 deepseek-flash |
| 协作方式 | 我提需求、给反馈、判断取舍；AI 写代码、跑自测、打包发布 |
| 规模 | 137 轮对话、111 次提交、26 个脚本模块、约 1.3 万行代码 |
| 验证 | 每次改动跑静态检查 + 翻译自测 232 项 + 词频自测 300 项 + 冒烟 32 项，全绿才打包 |

哪些地方是我判断的、哪些是 AI 改的，逐条写在 [AI 协作日志](https://github.com/klskzyh/zotero-english-assistant/blob/main/submission/AI-COLLABORATION-LOG.md) 里，六轮对话的原话逐字引用，AI 犯的错也照实写了。

## 相关链接

- 作品主页与源码：<https://github.com/klskzyh/zotero-english-assistant>
- 安装文件下载：<https://github.com/klskzyh/zotero-english-assistant/releases/latest>
- AI 协作日志：<https://github.com/klskzyh/zotero-english-assistant/blob/main/submission/AI-COLLABORATION-LOG.md>
- 完整介绍视频（18 分钟）：<https://www.bilibili.com/video/BV17isH6sE4E>

---

# English Assistant — a Zotero reading plugin

*This document is co-edited by klskzyh and DeepSeek. Competition track: Learning-assist AI.*

![version](https://img.shields.io/badge/version-0.2.0-orange)
![Zotero](https://img.shields.io/badge/Zotero-7.0%20~%2010.x-blue)
![license](https://img.shields.io/badge/license-MIT-green)

## At a glance

Translation card (right pane, Simplified Chinese mode):

![Translation card](images/card.png)

Simple English mode:

![Simple English mode](images/simple-english.png)

Word book (separate window, cards scale with the window):

![Word book](images/wordbook.png)

Whole-book frequency (right pane):

![Whole-book frequency](images/wordfreq.png)

Partial frequency (right pane; right-click the page box to fill in the current page):

![Partial frequency](images/parts.png)

## Full walkthrough video (18 minutes)

A complete video guide covers installation, API configuration, selection translation, word frequency and the word book:

[How I built a Zotero plugin for reading English literature](https://www.bilibili.com/video/BV17isH6sE4E) — Bilibili, 18 minutes.

The video was recorded on an earlier version; minor interface details differ from 0.2.0, the features and workflow are the same.

## Who it is for, and what it solves

**Audience:** Chinese-native students and researchers who read English literature, aiming for both accuracy and speed.

**Problem:**

1. Specialised literature is dense. A general dictionary or translation tool often cannot give the meaning a word carries *in this passage*, and can mislead the reader.
2. On meeting an unfamiliar word the first time, it is hard to tell whether it is worth memorising. A word that appears once or twice is not worth the effort; a word that appears a hundred times in the same book repays the effort immediately — but the reader rarely knows this early enough.
3. Most dictionaries and translation tools answer in Chinese, so reading English forces constant switching between two languages, which itself slows reading down.

**Answer:**

1. Select a word and translate: the plugin sends the paragraph around it together with the paper's abstract and metadata, so the answer fits the passage.
2. A built-in *word frequency* view counts every word in the whole document and also in any page range the reader selects, presented as its own card; the translation card shows the same counts for the word at hand. The reader can therefore collect the valuable words before starting the book, or on first encounter.
3. A *Simple English* mode explains the word in the tone used for a young native speaker, with very simple vocabulary and sentences.

**Try it:** install Zotero 7 (any recent version works), download `english-assistant.xpi` from [Releases](https://github.com/klskzyh/zotero-english-assistant/releases/latest) and follow the installation steps below. Use a local Ollama instance (free, no key) or an API key from any major provider — DeepSeek's flash model is what we recommend for speed and cost.

## What it does

- **Selection translation** — select a word, phrase, sentence or paragraph in a PDF or EPUB. The plugin sends the surrounding text plus the paper's title, authors, year and abstract, so words and phrases come back with a meaning that fits the passage, not just a list of dictionary senses.
- **Whole-book word frequency** — one click produces a CSV next to the file, so you know which vocabulary to prepare before reading.
- **Partial frequency** — count only a page range of a PDF, written to its own CSV.
- **Word book** — collect words and phrases; browse them as cards from Tools → Word Book.

Requires Zotero 7 or newer; developed and tested on Zotero 10.0.6 (Gecko 140).

## Feature overview

| Feature | Where | Notes |
|---|---|---|
| Selection translation | Reader selection → "AI Translate" | Four explanation modes: Simplified Chinese, Simplified Chinese Lite, Simple English, Simple English Minimal |
| Whole-book frequency | Right pane, "Whole Book Frequency" | CSV with metadata, reproducible |
| Partial frequency | Right pane, "Partial Frequency" | PDF only; the PDF must be open in the reader |
| Word book | Tools → Word Book | Collecting a word auto-fills phonetics and dictionary senses |
| Config backup | Settings → Config Backup | All preferences exported to one JSON |
| Pane switches | Settings → Right-side panes | Each of the three panes can be hidden |

## Install

1. Download the latest `english-assistant.xpi` from [Releases](https://github.com/klskzyh/zotero-english-assistant/releases).
2. In Zotero: Tools → Add-ons → gear icon → "Install Plugin From File…", pick the `.xpi`.
3. Restart Zotero.
4. Open Edit → Settings → English Assistant, choose a provider, paste an API key, load the model list.

## Supported formats

- **Non-scanned PDF** — well supported.
- **EPUB** — selection translation and whole-book frequency work; partial frequency is not supported yet.

## Contact

- Source and issues: <https://github.com/klskzyh/zotero-english-assistant>
- Full walkthrough video (18 min, Chinese narration): <https://www.bilibili.com/video/BV17isH6sE4E>
- AI collaboration log: <https://github.com/klskzyh/zotero-english-assistant/blob/main/submission/AI-COLLABORATION-LOG.md>

## License and credits

- Code generated with DeepSeek; released under the **MIT** license, see [LICENSE](LICENSE).
- Icons in the sidebar and settings come from [Lucide](https://github.com/lucide-icons/lucide), ISC license; full text in `addon/chrome/content/icons/LICENSE-lucide.txt`.
- Thanks to Zotero for an open plugin API, and to the model providers for their APIs.
