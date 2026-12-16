# 素材与字体

## 内置 Logo

[绿标黑字横版 SVG](moss_logo_black.svg) 适合本包的全部浅底海报。原始画板 767 × 207，图形与字标保持一体。脚本自动读取该文件，离线编辑器也内置了同一份 SVG。合作官宣固定放入左侧白框，其他版式默认使用左上或顶部居中。上传替换版后可点「恢复内置 Logo」。团队需要指定别的正式版本时，可用 `assets.logo` 明确传入。

## 团队角色参考

Agent 有团队云盘权限时，按名称查找 `Moss Brand Assets`。在 `Moss Mascot` 里按 [12 张原图索引](../references/mascot.md) 选参考，或将这一组文件放进本地 `assets/brand/`，保留原文件名。授权环境无法取到这些文件时可随任务附图。

## 本次新角色

先把新动作生成到项目工作目录，再通过 brief 的 `assets.mascot` 指定文件，或在排版工具中上传。推荐长边至少 900 px 的透明 PNG，检查轮廓和道具完整。附带的五张 `demo-*.png` 是 AI 绘制的示意图，脚本会标记为草稿。`partner-preview.js` 内嵌了同一张搭框示意图，方便离线编辑器预览。示例已使用内置的官方 Logo。

以下是脚本在本地 `assets/` 里能自动识别的文件名。明确传入的文件优先。无需给新角色套用这些名称。

| 本地文件名 | 自动使用场景 |
|---|---|
| `moss_logo_black.svg` 或 `moss_logo_black.png` | 浅底官方组合，也支持 `moss-logo.svg` 或 `moss-logo.png` |
| `mascot-think.png` 或 `mascot-neutral.png` | 日常动态 |
| `mascot-lean.png` 或 `mascot-wave.png` | 合作官宣，优先选用向右搭框的姿态 |
| `mascot-run.png` | 机制说明 |
| `mascot-mic.png` | X Space / AMA |
| `mascot-listen.png` 或 `mascot-key.png` | 问答 |

合作方 Logo 和嘉宾头像使用本次提供的版本。团队定稿可放在本地 `references/team/`。角色原件、活动资料和包含图片的项目 JSON 留在团队授权环境。

## 随包字体

两份完整可变字体取自 Google Fonts，转为 WOFF2 随包分发，支持 100–900 字重。排版工具使用 Geist 和 MossSC 两个字体名称，后者对应 Noto Sans SC。浏览器与脚本共用，无需联网加载。外部设计工具可从下方来源安装同名字族。英文选用 Geist 无衬线体，保留字族提供的真实字重。

| 用途 | 字体来源 | 包内文件 | 许可 |
|---|---|---|---|
| 英文与数字 | [Geist](https://github.com/google/fonts/tree/main/ofl/geist) | [Geist.woff2](fonts/Geist.woff2) | [SIL OFL 1.1](fonts/Geist-OFL.txt) |
| 中文 | [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) | [NotoSansSC.woff2](fonts/NotoSansSC.woff2) | [SIL OFL 1.1](fonts/NotoSansSC-OFL.txt) |
