# HKWay

香港交通・過關・赴港出行實用查表網站（Astro 5 靜態網站，GitHub Actions 自動部署到 GitHub Pages）。本地居民與赴港旅客都啱用。

- 線上：https://hkway.github.io
- 倉庫：https://github.com/hkway/hkway.github.io
- 全站設定：`site.config.mjs`（品牌、網址、分類、作者、主題色、廣告、訂閱）
- 寫文章流程與檢查規則：見 `AGENTS.md`

```bash
npm ci
npm run check:content && npm run build
npm run preview
```
