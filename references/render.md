# Agent 出图方法

从 Skill 根目录定位资源，用当前任务的工作目录保存文案和成图。先按 [版式手册](layouts.md) 看参考图，提取新文案，再决定用脚本、可视化工具或自由排版。

## 先准备角色，再排版

按 [角色指南](mascot.md) 选择参考并设计动作。Agent 有生图能力时，先用参考图生成本次角色，保存透明 PNG。下方脚本负责排版、检查和导出。脚本不会自行生成插画。用同一版式连续出图时，在每份 brief 中分别传入角色路径。

## 用脚本从 JSON 生成成图

脚本需要 Node.js、可由 Node 加载的 `playwright` 和 Chromium。系统已有 Chromium 时可通过环境变量 `CHROMIUM_PATH` 指向其可执行文件。排版工具和脚本读取包内 Geist 与 Noto Sans SC 两套可变字体，等待它们加载后测量文字。所有英文与数字都用 Geist，中文使用 Noto Sans SC。字体加载失败会提示检查文件。脚本自动载入随包的官方横版 Logo，排版无需远程服务。

简短的 `brief.json` 示例可以直接渲染。用户只给主题时，由 Agent 自行组织字段。

```json
{
  "layout": "daily",
  "width": 1920,
  "logoPosition": "top-left",
  "background": "gradient-grid",
  "fields": {
    "title": "你的第一个 Agent",
    "highlight": "会做什么？",
    "body": "用一句话告诉我们。"
  }
}
```

在 Skill 根目录执行以下命令，输入路径和输出前缀随任务调整。

```sh
node scripts/render.cjs brief.json output/moss
```

脚本打印包含文件路径、尺寸、是否为草稿和待处理项的 JSON。出图后实际打开 PNG 检查，修正溢出或缺项再交付。输出包括同名前缀的 PNG 和可在 `poster-builder.html` 打开的项目 JSON。遇到问题或主动设置 `"draft": true` 时，文件名带 `-draft`。每次使用独立输出前缀，方便保留多个版本。

### 字段

`width` 可设为 1920 或 1200，默认 1920。高度固定为宽度的 9/16。`accent` 为六位十六进制品牌色，默认为 `#A3FF66`。所有 `fields` 的值都用字符串。

以下两个顶层字段可以省略，默认搭配见 [版式手册](layouts.md)。

| 字段 | 可选值 |
|---|---|
| `logoPosition` | `auto` 跟随版式、`top-left` 左上、`top-center` 顶部居中。合作官宣固定左框，忽略顶部位置设置 |
| `background` | `default` 跟随版式、`white-grid` 白底淡网格、`mint-grid` 浅苔底淡网格、`gradient` 浅绿渐变、`gradient-grid` 渐变叠淡网格 |

旧项目的 `#ffffff` 与 `#f5f9f0` 会分别载入白底淡网格和浅苔底淡网格。缺失 Logo 时自动补上内置版本，已有自定义 Logo 会保留。

| layout | 必填 fields | 可选 fields |
|---|---|---|
| `daily` | `title` 主题、`highlight` 强调短语 | `body` 一句说明、`footer` |
| `partner` | `title` 标题、`highlight` 合作关系 | `caption` 一行补充、`footer` |
| `explain` | `title`、`highlight`、`left`、`leftBody`、`right`、`rightBody` | `leftFoot`、`rightFoot`、`footer` |
| `ama` | `title` 类型、`topic` 主题、`time` 日期时间与时区、`guests` 名单 | 可在 assets 中加头像 |
| `faq` | `title` 问题、`highlight` 短答案、`left`、`leftTag`、`leftBody`、`right`、`rightTag`、`rightBody` | `footer` |

`guests` 每行写「角色｜姓名与身份｜@账号」，行间使用 JSON 的换行符 `\n`。超过六行请拆页。页脚只填本次确认的内容。

### 素材

脚本自动查找 [本地品牌文件](../assets/README.md)。常规海报无需填写 `assets.logo`，仅在指定其他授权版本时传入。如果素材在别处，在顶层加入 `assets` 对象，文件路径可相对 brief 所在目录或使用本机绝对路径。以下为合作图的素材字段。

```json
{
  "assets": {
    "mascot": "art/moss-lean.png",
    "partner": "campaign/partner.png"
  }
}
```

`layout` 为 `partner` 时，左框自动放 Moss 横版 Logo，右框等比居中放 `assets.partner`，中间为 ×。角色在左框外向右靠，上传透明图时让手掌从画面右侧探出并搭住框顶。预览中可检查手掌是否接触左上角、是否遮住图标。缺少合作方 Logo 或仅有示意角色时可导出草稿。

AMA 的头像依次为 `avatar0` 至 `avatar5`，与名单顺序一致。支持 PNG、WebP、SVG 和 JPG。缺少必备素材时用草稿表达构图，缺少的素材字段直接省略。示意角色只用于草稿。脚本按传入文件和已知的示意文件名识别素材，使用前由 Agent 确认来源。

## 其他可用方式

- 可操作浏览器时，打开 `poster-builder.html`，选择 16:9 分辨率和版式，用本次文案替换所有示例。可以在「给 Moss 设计新动作」下点「换个灵感」，复制提示词并附上两张角色图交给生图工具。将新 PNG 载入吉祥物栏，检查手机预览后导出图片和项目。切换版式将重置文案、保留已载入的素材。
- 新结构或不具备脚本运行条件时，使用可用的设计或生图工具。附所选参考图，说明浅底、绿块位置、黑字层级和角色动作。精确文案、Logo 和嘉宾信息用可编辑图层排版。按 16:9 导出，检查成图。
- 只有文本能力时，给出完整标题、文案、角色与素材需求、配色、构图和可运行的 brief。明确实际交付的文件和待完成的出图环节。
