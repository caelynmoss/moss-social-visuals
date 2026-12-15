# moss-social-visuals
Moss Social Media Visuals

把今天的主题或文案发给 Agent。它会先读参考图，沿用 Moss 的白底或浅色底、黑色粗标题、局部亮绿和苔藓吉祥物，再按内容重新构图。默认交付 **16:9 横图，1920 × 1080 PNG** 和可编辑源文件，也支持 1200 × 675。

**[下载 Moss 社媒视觉 Skill ZIP](https://github.com/caelynmoss/moss-social-visuals/blob/main/downloads/moss-social-visuals.zip?raw=true)**

![日常互动示意图](references/examples/daily.png)

## 给 Agent 一句话

> 用 $moss-social-visuals 做一张中文社区互动图。主题是「你的第一个 Agent 会做什么？」希望大家在评论区用一句话回答。

> 用 $moss-social-visuals 给这次 AMA 做一张英文预告图。时间、嘉宾和头像见附件，突出主题，保留时区。

Agent 每次调用都会重新参考包里的样图和本次提供的设计。它结合主题决定用大字、对照卡、名单或新构图。团队可以在本地 `references/team/` 放入新的定稿，用于后续风格校准。

## 安装

解压 ZIP，把整个 `moss-social-visuals/` 放入项目对应目录。支持直接上传 Skill 的工具可导入 ZIP。

| 工具 | 安装位置 | 调用方式 |
|---|---|---|
| Codex | `.agents/skills/moss-social-visuals/` | `$moss-social-visuals` |
| Claude Code | `.claude/skills/moss-social-visuals/` | `/moss-social-visuals` |

首次使用时将团队的正式 Logo 和透明底吉祥物放进本地 `assets/`，后续可重复调用。也可随任务附上素材。公开包提供两种 AI 生成的示意姿态，缺正式素材时脚本会先出带标记的草稿。平面色值和字号依据运营样图整理，待设计师源文件校准。[素材命名与用法](assets/README.md)

## 参考图库

| 合作官宣 | 机制说明 |
|---|---|
| ![合作官宣](references/examples/partner.png) | ![机制说明](references/examples/explain.png) |
| **X Space / AMA** | **FAQ** |
| ![AMA](references/examples/ama.png) | ![FAQ](references/examples/faq.png) |

## 修改和导出

浏览器打开 `poster-builder.html`，用「打开项目」载入 Agent 生成的项目 JSON，或直接选版式制作。检查手机宽度预览后导出 PNG。项目 JSON 含上传的素材，可在本地继续编辑。

[Skill 工作流程](SKILL.md) · [配色与角色规范](references/visual-system.md) · [看图与构图](references/layouts.md) · [Agent 渲染方式](references/render.md)
