# 宝可梦：开拓营地 · 开拓者手册

纯静态站点，直接 push 到 GitHub Pages 即可，无需构建产物依赖（构建只是为了重新生成数据与页面）。

## 一、站点结构

| 内容 | 路径 |
|---|---|
| 正文 21 章 | `c01.html … c21.html` |
| 专题 | `x1.html` 存档 × 时间、`x2.html` 神兽机制 |
| 附录 A–H | `a1` 伙伴索引（967）、`a2` 131 版档案、`a3` 数值速查、`a4` 资料来源、`a5` 珍宝图鉴、`a6` 概率总表、`a7` 道馆全阵容、`a8` 道具图鉴 |
| 附录 I–K（新增） | `a9` 招式图鉴（101 张学习器 + 325 个道馆招式编号）、`a10` 数值自测（群攻反推攻防）、`a11` 存档导入 |
| 伙伴详情页（新增） | `p/p0001.html … p/p1025.html`，共 967 页 |
| 站内搜索 / 导航 | `assets/search.js`（1103 条）、`assets/nav.js`（34 条） |
| 数据层 | `assets/pokedex-data.js`、`moves-data.js`、`species-data.js`、`gyms-data.js`、`items-data.js`、`changelog-data.js` |
| 样式 | `assets/style.css`（原站）、`assets/species.css`（新增页补充，不覆盖原样式） |

`sitemap.xml` 收录 1002 条 URL；`.nojekyll` 保留，防止 Pages 忽略下划线路径。

## 二、数据从哪来

所有数值来自 `../research_bundle/`（游戏运行时导出的原始数据），**不抄任何攻略站**：

- `02_pokedex/names_zh.json` — 967 物种的中文名 / 图鉴号 / slug
- `04_parsed/items.json` — 145 件道具，其中 101 张学习机带「招式 + 可学物种表」
- `04_parsed/gyms2.json` — 9 地区 129 场道馆阵容（含等级与招式编号）
- `01_site_capture/changelog.json` — 131 版更新档案

页面上的三类标记：

- <span>运行时数据</span>：直接从内存/数据表读出来的，可复查
- <span>官方档案</span>：来自 131 版更新档案的明文
- **本手册未取得**：确实拿不到的数字，不编、不借别的游戏的值

## 三、重新生成

```bash
npm run build      # 数据层 + 967 个物种页 + 附A
npm run extra      # 附I / 附J / 附K
npm run patch      # a7 道馆页、a8 道具页、c19 存档页的补丁
npm run finalize   # nav.js、search.js、首页入口
node tools/sitemap.mjs
npm run check      # 链接完整性 / 脚本引用 / 数据可解析
npm run serve      # http://127.0.0.1:8788/
npm run restore    # 回滚：恢复 originals/ 备份，删除 p/ 与新增资源
```

页面壳来自 `originals/`（原站 32 页的未改动副本），`tools/shell/` 是提取出来的头尾模板。改样式只动 `assets/style.css` 与 `assets/species.css`，不要再手改 967 个物种页。

## 四、上传到 GitHub Pages

1. 新建公开仓库 `pokemonwiki`。
2. 把 `pokemonwiki/` 里的**全部内容**（含 `p/`、`sitemap.xml`、`.nojekyll`）上传到仓库根目录。
3. Settings → Pages → Source：`Deploy from a branch` → `main` / `/ (root)` → Save。

## 五、版权

宝可梦相关素材版权归 Nintendo / Creatures / GAME FREAK / The Pokémon Company。本站为玩家自发整理的免费 Wiki，与原作者无隶属；游戏本体请走作者官网，站点不提供任何游戏文件。
