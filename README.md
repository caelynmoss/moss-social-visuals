# Moss Social Visuals

**[下载 Skill ZIP](https://github.com/caelynmoss/moss-social-visuals/blob/main/downloads/moss-social-visuals.zip?raw=true)**　·　[角色创作指南](references/mascot.md)　·　[字体与颜色](references/visual-system.md)　·　[五种构图](references/layouts.md)

给 Agent 一句主题，它会先看参考图，搭配官方横版 Logo、浅绿渐变或淡网格、品牌绿 `#A3FF66`、Geist 与 Noto Sans SC，再为内容设计 Moss 的新动作。默认交付 **16:9 横图，1920 × 1080 PNG** 和可编辑源文件，也支持 1200 × 675。

### 日常互动 · 左上角 Logo

![日常互动，左上角为绿色图标和黑色 MOSS 字标](references/previews/moss-daily-1080p.png)

## 英文海报统一用 Geist

英文标题、数字、说明、账号和网址都用随包的 **Geist**。浅底引题用 Medium 500，品牌绿上的重点用 Bold 700，底部补充用 SemiBold 600。中文仍用 Noto Sans SC，品牌 Logo 保留官方字标。[查看英文样图](references/previews/moss-partner-duo-1080p.png)

## Logo 和背景

五张样图都使用完整的 [Moss 横版 Logo](assets/moss_logo_black.svg)，绿色图标在左，黑色 MOSS 字标在右。两部分等比缩放、一起放置。Agent 和排版工具会自动加入随包提供的 SVG。合作图将 Moss Logo 固定在左侧白框中，其余四种版式可在左上和顶部居中之间切换。每种版式都能切换背景。

| 海报 | Logo | 背景 |
|---|---|---|
| 日常动态 | 左上 | 浅绿渐变叠淡网格 |
| 合作官宣 | 左框放 Moss，右框放合作方 | 浅苔底淡网格 |
| 机制说明 | 顶部居中 | 白底淡网格 |
| X Space / AMA | 左上 | 浅绿渐变 |
| FAQ | 顶部居中 | 浅绿渐变 |

## 给 Agent 一句话

> 用 $moss-social-visuals 做一张中文社区互动图。标题是「你的第一个 Agent 会做什么？」让 Moss 趴在桌边，把小话筒递给读者。自由设计表情，Logo 放左上，背景用浅绿渐变叠淡网格。

> 用 $moss-social-visuals 做三张同系列英文图，分别用于 AMA 预告、开场和回顾。时间、嘉宾与头像见附件。字体、配色和署名位置统一，三张分别设计不同的角色动作。

> 用 $moss-social-visuals 做一张英文 Ecosystem Partner 官宣图。标题用 MOSS ECOSYSTEM PARTNER。左框放内置 Moss Logo，右框放附件中的合作方 Logo，让 Moss 从左侧搭住左框，另一只手挥手。

## 安装与第一次使用

解压 ZIP，把整个 `moss-social-visuals/` 放入对应目录。支持直接上传 Skill 的工具可导入 ZIP。

| 工具 | 安装位置 | 调用方式 |
|---|---|---|
| Codex | `.agents/skills/moss-social-visuals/` | `$moss-social-visuals` |
| Claude Code | `.claude/skills/moss-social-visuals/` | `/moss-social-visuals` |

1. **给 Agent 参考图。** 有权限时读取团队的 Moss Brand Assets。也可以把角色参考放进 `assets/brand/`，近期海报放进 `references/team/`。具体见 [素材清单](assets/README.md)。
2. **描述今天的主题。** Agent 会重新看参考图、提取视觉规律，对照近期作品挑选动作。支持参考图生图的 Agent 可直接创作新角色，其他环境可使用已有素材或交付提示词。公开包提供五种 AI 示意姿态。使用示意角色时输出带标记的草稿。
3. **需要改稿时**，在浏览器中打开 `poster-builder.html`，用「打开项目」载入交付的 JSON。编辑器提供 15 个动作灵感，可复制提示词并连同角色参考交给生图工具。载入新 PNG 后看手机预览，再导出。字体已打包，解压时请保留目录结构。

## 更多 16:9 海报示例

### Ecosystem Partner · 双白框

左框放完整 Moss Logo，右框放合作方 Logo，两框之间留出「×」。Moss 从左侧靠着白框，手掌搭在左上角。图中的 STUDIO A 是示意字标，制作时请上传本次合作方的正式 Logo。

![Moss 吉祥物从左侧搭着白框，左框放绿色图标和黑色 MOSS 字标，右框放合作方 Logo](references/previews/moss-partner-duo-1080p.png)

### 机制说明 · 顶部居中 Logo

![机制说明，顶部居中为绿色图标和黑色 MOSS 字标](references/previews/moss-explain-1080p.png)

### X Space / AMA · 左上角 Logo

![AMA，左上角为绿色图标和黑色 MOSS 字标](references/previews/moss-ama-1080p.png)

### FAQ · 顶部居中 Logo

![FAQ，顶部居中为绿色图标和黑色 MOSS 字标](references/previews/moss-faq-1080p.png)

[Skill 工作流程](SKILL.md) · [Agent 渲染方式](references/render.md) · [字体来源和许可](assets/README.md)
