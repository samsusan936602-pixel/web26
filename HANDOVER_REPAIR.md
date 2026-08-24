# Candle Atelier 修复交接文档

本文件记录 75 件商品目录清洗后的真实状态，供下一次全新对话继续实施。旧的 `HANDOVER.md` 仍描述 95 件商品和“全部完成”，已不适合作为修复起点。

## 1. 项目与业务约束

| 项目 | 当前约束 |
|---|---|
| 品牌 | Candle Atelier |
| 技术栈 | Next.js 14 App Router、React 18、JavaScript、纯 CSS |
| 生产域名 | `https://candleatelier.com` |
| 公司所在地 | Colorado |
| 退换货期 | 7 天 |
| 商品范围 | 仅蜡烛制作工具、模具、工具套装、工作台用品、空容器和相关包装用品 |
| 禁售范围 | 蜡烛成品、蜡、香精油/精油、染料、化学添加剂，以及与蜡烛制作无关的商品 |
| 商品数据 | `public/products.json` |
| 商品图片 | `public/products/[category]/` |
| API 边界 | `lib/api.js`，当前存在 localStorage/模拟 fallback |
| 支付图标 | SVG 图形；不要用纯文字代替图标 |
| 社交媒体 | 不添加社媒图标 |

## 2. 必须使用的工作目录

项目根目录的 `master` 不是继续实施的位置。

```text
主目录：E:\web\web26
主分支：master
主分支 HEAD：4e7ab7c

修复工作树：E:\web\web26\.worktrees\catalog-seo-mobile-cleanup
修复分支：codex/catalog-seo-mobile-cleanup
当前 HEAD：a4e403f
```

进入正确工作树：

```powershell
cd E:\web\web26\.worktrees\catalog-seo-mobile-cleanup
git status --short --branch
git log --oneline -8
```

预期分支为 `codex/catalog-seo-mobile-cleanup`。

### 仓库安全提醒

这个仓库的 Git 历史并不完整。应用源代码（包括整个 `app/`）目前大多显示为未跟踪文件，但它们是项目本身，不是可删除的临时文件。

禁止：

- `git clean`
- `git reset --hard`
- `git checkout -- .`
- 删除未跟踪的 `app/`、`components/`、`lib/`、配置文件或政策页
- 在 `master` 上重复实施目录迁移

只添加和提交本次明确修改的文件。

## 3. 设计与实施依据

下一位执行者必须先读：

1. `E:\web\web26\.worktrees\catalog-seo-mobile-cleanup\docs\superpowers\specs\2026-07-28-catalog-seo-mobile-cleanup-design.md`
2. `E:\web\web26\.worktrees\catalog-seo-mobile-cleanup\docs\superpowers\plans\2026-07-28-catalog-seo-mobile-cleanup.md`
3. `E:\web\web26\FIX_PROMPT.md`

实施计划包含 8 个任务。Task 1 和 Task 2 已实际完成，但计划文件中的 checkbox 尚未更新。继续执行 Task 3 至 Task 8。

## 4. 已完成且不要重做的工作

### 商品目录结果

现有 `public/products.json`：

| 分类 | 数量 |
|---|---:|
| starter-kits | 2 |
| molds | 22 |
| tools | 22 |
| workspace | 5 |
| business | 24 |
| **合计** | **75** |

图片情况：

- 294 条活动商品图片引用；
- 282 个唯一活动图片文件；
- `public/products/` 下共保留 369 个物理图片文件；
- 未被活动商品引用的图片暂时保留，便于恢复，不需要在本轮删除。

### 已删除的 20 个商品

```text
CA-027
CA-031
CA-033
CA-035
CA-037
CA-038
CA-051
CA-054
CA-061
CA-086
CA-087
CA-088
CA-089
CA-090
CA-091
CA-092
CA-093
CA-094
CA-095
CA-096
```

其中 CA-051、CA-054、CA-061 是此前商品详情页返回 HTTP 500 的三个商品。其余删除项违反禁售范围或偏离蜡烛制作定位。

### 已完成提交

```text
b47962f test: define catalog cleanup contract
017bb0c test: strengthen catalog cleanup contract
15bc518 feat: clean candle making catalog
2cd8420 fix: preserve approved catalog names
4de989a fix: make catalog migration transactional
7f38d6f fix: validate catalog migration boundaries
a4e403f fix: preserve catalog line endings
```

已实现：

- `scripts/clean-catalog.mjs`
- `tests/catalog.test.mjs`
- `tests/catalog-migration.test.mjs`
- 目录删除、分类迁移、图片移动和声明清洗
- 幂等性、事务性、路径越界、同名目标、内容篡改和换行符测试

不要修改已批准的删除名单、分类数量、稳定商品 ID/slug/price/stock，除非新测试证明现有数据违反明确需求。

## 5. 本轮新鲜验证结果

在修复工作树运行：

```powershell
npm test
```

结果：

```text
tests 25
pass 25
fail 0
```

运行：

```powershell
npm run build
```

结果：

- 进程退出码为 0；
- 编译成功并生成 104 个静态页面；
- 但输出同时包含：

```text
ESLint must be installed in order to run during builds
Static worker exited with code: 1 and signal: null
```

因此只能记录为“可生成页面但构建不干净”，不能当作最终通过。

运行：

```powershell
npm audit --omit=dev --json
```

结果：

```text
critical: 1
high: 1
total: 2
```

直接依赖 `next@14.2.5` 受影响；本地审计报告给出的非主版本修复为 `next@14.2.35`。

## 6. 尚未实施的问题

### P0：上线阻断

1. **Next.js 安全漏洞**
   - `package.json` 仍为 `next@14.2.5`。
   - 需要升级到兼容的安全修复版本、更新 lockfile，并重新运行 audit、tests 和 build。

2. **构建没有真正执行 ESLint**
   - 项目没有 ESLint 开发依赖。
   - `npm run lint` 当前不能作为有效质量门槛。
   - build 的退出码虽然为 0，却包含 ESLint 缺失和 static worker code 1。

3. **结账会伪造成功订单**
   - `lib/api.js` 的 checkout fallback 返回 `{ success: true, orderId: ... }`。
   - `app/checkout/page.js` 随后清空购物车、写 sessionStorage 并跳转订单确认页。
   - 页面展示信用卡、PayPal、Apple Pay，但没有真实支付处理，也没有可靠验证。
   - 生产默认必须 fail closed；演示模式如保留，必须显式开启并清楚标注“不会收费”。

4. **对所有地址硬编码 Colorado 2.9% 税率**
   - `components/CartDrawer.js`
   - `app/cart/page.js`
   - `app/checkout/page.js`
   - 在没有地址感知税务后端时不能展示或收取这个固定税率。

### P1：SEO、商品可信度与移动端

1. **全站 canonical 继承错误**
   - `app/layout.js` 仍设置首页 canonical，导致多数静态页面 canonical 指向首页。
   - 目前只有商品页单独设置 canonical。

2. **sitemap 包含 noindex 页面**
   - `app/sitemap.js` 仍包含 cart、checkout、account/login、account/register。
   - 目标是 19 个静态可索引路由 + 75 个商品路由 = 94。

3. **商品前台仍展示已删除的虚假字段**
   - `components/ProductCard.js` 对缺少评分的商品默认显示五星和 0 评论。
   - `app/product/[slug]/ProductDetailClient.js` 同样默认显示五星。
   - UI 仍保留 compareAtPrice、variants、badges 逻辑。
   - JSON-LD 仍保留 brand 和 aggregateRating 逻辑。

4. **首页商品区会为空**
   - `app/page.js` 的 “Best Sellers” 使用 tag 查询。
   - 清洗后商品不再有 tags，因此该区域没有数据。
   - 目标是使用明确商品 ID 的 “Maker Essentials”。

5. **筛选与排序存在空功能**
   - Shop 和 CategoryPage 仍展示 Bestseller、New Arrivals、On Sale、Top Rated、Newest。
   - 对应 tags、ratings、sale 字段已删除。

6. **移动筛选按钮被 CSS 覆盖**
   - 移动媒体查询中的 `display:flex` 出现在后面的基础 `display:none` 之前。
   - Shop 和 CategoryPage 的按钮还缺少 `aria-expanded`、`aria-controls`。

7. **未知商品需要真实 404**
   - 商品路由必须在找不到商品时调用 App Router 的 `notFound()`。
   - 20 个删除 slug 和任意未知 slug 都必须返回 HTTP 404。

8. **迁移后的静态图片路径**
   - 首页、社区、学习页仍有若干 `/products/starter-kits/` 旧路径，需要改为实际新分类路径。

### P1：政策和价格逻辑

1. 免运费判断仍为 `cartTotal > 75`，导致 `$75.00` 不能免运费。
2. Shipping Policy 仍宣传 Express Shipping、UPS Express 和 Hazmat。
3. Refund Policy 仍把蜡、香精油、染料、添加剂描述为本店可售耗材。
4. FAQ 仍宣传 Express/Overnight、未经证明的模具认证、过度完整的 starter kit，以及未接入的支付处理能力。
5. 分类文案仍含 “Everything beginners need” 和 “professional results”等无依据承诺。

## 7. 推荐实施顺序

严格按现有计划执行：

1. Task 3：删除前台虚假卖点、空筛选和失效静态图片。
2. Task 4：canonical、真实 404、干净 sitemap。
3. Task 5：移动端筛选 CSS 与 ARIA 状态。
4. Task 6：共享运费逻辑和政策统一。
5. 上线阻断补充：Next 安全升级、ESLint、税务展示、checkout fail-closed/demo 模式。
6. Task 7：生产运行时爬取和浏览器验收。
7. Task 8：最终文档和新鲜验证。

每个行为变更先写失败测试并确认失败原因，再实施最小修复。

## 8. 最终验收标准

### 自动化

```powershell
npm run lint
npm test
npm run build
npm audit --omit=dev
git diff --check
```

要求：

- lint 退出 0；
- 全部测试通过，无 skipped/todo；
- build 退出 0，且没有 ESLint 缺失或 static worker code 1；
- npm audit 至少无 high/critical，目标为 0 vulnerability；
- `git diff --check` 无输出。

### 运行时

完成 `scripts/verify-runtime.mjs` 后，在独立端口启动 production server：

- 19 个静态可索引路由返回 200；
- 75 个商品路由返回 200；
- 共 94 个页面的 canonical 全部 self-reference；
- 20 个删除 slug 全部返回 404；
- sitemap 恰好 94 个 URL；
- sitemap 不包含 cart、checkout、order-confirmation 或 account。

### 浏览器

已授权使用 Playwright：

- 390×844：`/shop` 与 `/shop/molds` 的 Filters & Sort 可见、可展开、可收起；
- 按钮 `aria-expanded` 与可见状态一致；
- 移动端没有横向溢出；
- 1280px 桌面布局不退化；
- 首页 Maker Essentials 有商品；
- 商品卡片和详情页不再显示虚构五星、评论、折扣或 variants；
- 未配置真实支付时，checkout 不会伪造成功订单；
- 浏览器控制台无未处理错误。

### 价格边界

- 商品小计 `$74.99`：标准运费 `$7.99`；
- 商品小计 `$75.00`：标准运费 `$0.00`；
- 商品小计 `$75.01`：标准运费 `$0.00`；
- 不再给所有地址统一收取 Colorado 2.9%。

## 9. 最终交付要求

完成后更新修复工作树中的 `HANDOVER.md`，并在最终回复列出：

- 修改的提交；
- 75 件商品和分类数量；
- 20 个删除 slug 的 404 结果；
- canonical 和 sitemap 统计；
- lint/test/build/audit 的实际命令与结果；
- Playwright 桌面/移动验证结果；
- checkout 在未配置后端时的真实行为；
- 仍需外部支付、税务或订单后端才能完成的事项。

