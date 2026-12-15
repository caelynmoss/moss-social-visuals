# 素材与字体

## 团队原件

Agent 有团队云盘权限时，按名称查找 `Moss Brand Assets`。在 `Moss Mascot` 里按 [12 张原图索引](../references/mascot.md) 选参考，或将这一组文件放进本地 `assets/brand/`，保留原文件名。浅底海报用 `Moss Logo SVG` 中的 `moss_logo_black.svg`。核对是绿底图标搭配黑色字标，白字版在浅底上会看不清。授权环境无法取到这些文件时可随任务附图。

## 本次新角色

先把新动作生成到项目工作目录，再通过 brief 的 `assets.mascot` 指定文件，或在排版工具中上传。推荐长边至少 900 px 的透明 PNG，检查轮廓和道具完整。附带的五张 `demo-*.png` 是 AI 绘制的示意图，脚本会标记为草稿。示例海报里的 MOSS 为排字示意。

以下是脚本在本地 `assets/` 里能自动识别的文件名。明确传入的文件优先。无需给新角色套用这些名称。

| 本地文件名 | 自动使用场景 |
|---|---|
| `moss_logo_black.svg` 或 `moss_logo_black.png` | 浅底官方组合，也支持 `moss-logo.svg` 或 `moss-logo.png` |
| `mascot-think.png` 或 `mascot-neutral.png` | 日常动态 |
| `mascot-wave.png` | 合作官宣 |
| `mascot-run.png` | 机制说明 |
| `mascot-mic.png` | X Space / AMA |
| `mascot-listen.png` 或 `mascot-key.png` | 问答 |

合作方 Logo 和嘉宾头像使用本次提供的版本。团队定稿可放在本地 `references/team/`。原件、活动资料和包含图片的项目 JSON 留在团队授权环境。

## 随包字体

两份完整可变字体取自 Google Fonts，转为 WOFF2 随包分发，支持 100–900 字重。内部排版别名为 MossLatin 和 MossSC。浏览器与脚本共用，无需联网加载。外部设计工具可按同名字族安装。

| 用途 | 字体来源 | 包内文件 | 许可 |
|---|---|---|---|
| 英文与数字 | [Inter](https://github.com/google/fonts/tree/main/ofl/inter) | [Inter.woff2](fonts/Inter.woff2) | [SIL OFL 1.1](fonts/Inter-OFL.txt) |
| 中文 | [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) | [NotoSansSC.woff2](fonts/NotoSansSC.woff2) | [SIL OFL 1.1](fonts/NotoSansSC-OFL.txt) |
