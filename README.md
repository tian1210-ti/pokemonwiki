# 宝可梦：开拓营地 · 开拓者手册（多页站）

纯静态站点，直接放到 GitHub Pages 即可，无需构建。

## 上传到 https://tian1210-ti.github.io/pokemonwiki/

1. 在 GitHub 新建仓库 `pokemonwiki`（公开）。
2. 把本目录里的**全部文件**上传到仓库根目录（保持 `assets/` 相对结构）：
   - `index.html`、`c01.html … c21.html`、`a1.html … a5.html`
   - `assets/` 整个文件夹（style.css / app.js / 各页脚本与数据）
   - `.nojekyll`（空文件，别漏，防止 Pages 忽略下划线目录）
3. 仓库 Settings → Pages → Source 选 `Deploy from a branch` → 分支 `main`、目录 `/ (root)` → Save。
4. 等 1 分钟，访问 https://tian1210-ti.github.io/pokemonwiki/ 。

## 目录

- `index.html` 首页（概览 + 全书入口）
- `c01–c21` 正文 21 章（开局、操作、世界、建造、伙伴、生存、电力、物流、培养、闪光、对战、道馆、PVP、试炼塔、岛屿日常、珍宝兑换、图鉴道具、存档、下载、工具）
- `x1` 专题：存档 × 时间（回档对袭击 / 访客 / 每日次数的影响）
- `x2` 专题：神兽机制（来访判定、席位、光环）
- `a1` 伙伴索引 967 种（中文名 + 全国图鉴编号）
- `a2` 131 版更新档案
- `a3` 数值速查表
- `a4` 资料来源
- `a5` 珍宝图鉴（点数待更新）
- `a6` 概率总表（官方数值 / 机制随机构成 / 未公布清单 + 概率小算盘）
- `a7` 九地区道馆全阵容（129 场，含宝可梦与等级）
- `a8` 道具图鉴（145 件，含说明 / 稀有度 / 来源）

## 维护

- 改样式：`assets/style.css`
- 改导航/章节：`assets/nav.js`
- 改搜索索引：`assets/search.js`
- 伙伴数据：`assets/pokedex-data.js`；版本档案：`assets/changelog-data.js`
