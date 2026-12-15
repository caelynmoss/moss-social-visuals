# moss-social-visuals
Moss Social Media Visuals

运营团队可以用四套 1200 × 675 横图模板制作中英文海报。模板采用白底或浅色底、Moss 吉祥物和品牌绿色点缀。

**[下载 Moss 社媒视觉 Skill ZIP](https://github.com/caelynmoss/moss-social-visuals/blob/main/downloads/moss-social-visuals.zip?raw=true)**

## 直接出图

1. 解压 ZIP，打开 `moss-social-visuals/poster-builder.html`。工具可以离线运行。
2. 选择模板，填入本次文案，上传团队批准的 Moss Logo、透明底吉祥物和活动素材。
3. 点击「手机宽度预览」检查小屏效果。缺少素材时可导出带标记的草稿。
4. 点击「导出 PNG」生成横图。点击「保存项目」将文案和已上传的图片保存到 JSON 文件，下次点「打开项目」即可继续编辑。

| 模板 | 需要准备的内容 | 建议姿态 |
|---|---|---|
| 合作官宣 | 标题、强调词、合作方 Logo | 挥手或扶卡片 |
| 机制说明 | 标题、两组要点和各自条件 | 跑步或做手势 |
| X Space／AMA | 活动主题、日期、时间、时区和嘉宾名单 | 手持话筒 |
| FAQ | 问题、一句话回答、两组对照说明 | 拿钥匙或自然站立 |

## 安装为 Skill

把解压后的 `moss-social-visuals/` 文件夹完整放入对应项目目录。

| 工具 | 安装位置 | 调用方式 |
|---|---|---|
| Codex | `.agents/skills/moss-social-visuals/` | `$moss-social-visuals` |
| Claude Code | `.claude/skills/moss-social-visuals/` | `/moss-social-visuals` |

> 用 $moss-social-visuals 做一张中文 AMA 海报。文案、时区和嘉宾信息以附件为准，用我提供的 Logo 和话筒吉祥物。请给我 PNG 和可编辑项目。

## 视觉规范

色值与字级取自四张运营参考图的视觉特征，待设计稿校准。品牌 Logo 与吉祥物原件由团队提供。

[Skill 工作流程](SKILL.md) · [配色与排版](references/visual-system.md) · [版式手册](references/layouts.md) · [素材清单](assets/README.md)
