# Candle Atelier 全站修复提示词

请在本地项目中直接实施修复，不要只做审阅或给建议。

## 开始前必须读取

1. `E:\web\web26\HANDOVER_REPAIR.md`
2. `E:\web\web26\.worktrees\catalog-seo-mobile-cleanup\docs\superpowers\specs\2026-07-28-catalog-seo-mobile-cleanup-design.md`
3. `E:\web\web26\.worktrees\catalog-seo-mobile-cleanup\docs\superpowers\plans\2026-07-28-catalog-seo-mobile-cleanup.md`

## 正确工作目录与分支

- 工作目录：`E:\web\web26\.worktrees\catalog-seo-mobile-cleanup`
- 分支：`codex/catalog-seo-mobile-cleanup`
- 当前起点提交：`a4e403f`
- 不要在 `E:\web\web26` 的 `master` 上实施。
- 仓库的大量应用源文件目前是未跟踪文件，它们属于项目本身。严禁运行 `git clean`、`git reset --hard`、`git checkout -- .`，也不要删除或覆盖与本次任务无关的文件。

## 当前真实状态

目录清洗已经完成：

- 75 个有效商品；
- 分类数量：starter-kits 2、molds 22、tools 22、workspace 5、business 24；
- 已删除 20 个不合规/损坏商品，其中 CA-051、CA-054、CA-061 是此前返回 HTTP 500 的三个商品；
- `npm test` 当前为 25/25 通过；
- `scripts/clean-catalog.mjs` 已具备事务性、幂等和路径安全测试。

不要重新设计或重新决定商品删除名单，也不要恢复已删除商品。继续执行计划中的 Task 3 至 Task 8。

## 必须完成的修复

### 1. 清理前台虚假或无依据的商品卖点

- 删除商品卡片和详情页的默认五星、静态评论数、虚构折扣价、Sale/New/Bestseller 徽章和无来源 variants。
- Product JSON-LD 删除 `aggregateRating`，不得把 Candle Atelier 声称为未经验证的制造商品牌。
- 首页空掉的 “Best Sellers” 改成基于明确商品 ID 的 “Maker Essentials”。
- 删除依赖已移除字段的 Bestseller/New/On Sale 筛选及 Top Rated/Newest 排序。
- 修复分类描述中的 “Everything beginners need” 和 “professional results”等过度承诺。
- 商品描述、features、规格和页面卖点必须与 7 天退货政策一致，不得暗示销售蜡、香精油、精油、染料、化学添加剂或蜡烛成品。
- 修复首页、社区、学习页中因商品分类迁移而失效的图片路径。

### 2. 修复 canonical、404 和 sitemap

- 根布局不得把首页 canonical 继承给所有页面。
- 19 个可索引静态路由和 75 个商品路由都必须输出唯一的 self-referencing canonical。
- 未知商品 slug 和 20 个已删除商品 slug 必须返回真实 HTTP 404，不能是 200 soft 404，也不能再返回 500。
- sitemap 只能包含 94 个可索引 URL。
- 从 sitemap 删除 cart、checkout、order-confirmation 和全部 account 路由。
- 保留这些交易/账户路由原有的 noindex。
- canonical 与 sitemap 的生产域名统一为 `https://candleatelier.com`。

### 3. 修复移动端筛选

- 修正 `.mobile-filter-toggle` 的 CSS 级联顺序。
- 在 390×844 视口下，Shop 和分类页都必须显示 “Filters & Sort”。
- 初始隐藏筛选侧栏，点击后展开，再次点击后收起。
- 按钮补齐 `aria-expanded` 和 `aria-controls`，状态必须与界面一致。
- 不得产生横向溢出，1280px 桌面布局不能退化。

### 4. 统一运费、退货和政策文案

- 退换货期保持 7 天，公司注册地保持 Colorado。
- 免费标准运费边界必须是商品小计 `>= $75`，不是 `> $75`。
- 抽取共享运费逻辑，购物车抽屉、购物车页和 checkout 使用同一个计算结果。
- Shipping Policy 只保留当前真正实现的 Standard Shipping；删除 Express、Overnight、UPS Express 和 Hazmat 销售暗示。
- Refund Policy 删除“本店销售蜡、香精油、染料、添加剂”等矛盾表述。
- FAQ 删除 Express/Overnight、食品级/FDA/LFGB 等无证明承诺，并明确套装只包含页面展示的工具。
- 页面文案不得承诺仓库里没有实现的服务、认证、评价或支付处理能力。

### 5. 解决上线阻断项

- 当前 `next@14.2.5` 的本地 `npm audit --omit=dev` 报告 1 个 high、1 个 critical；报告给出的非主版本修复为 `next@14.2.35`。在保持 React 18 和 Next 14 App Router 的前提下升级到兼容的已修复版本，更新 lockfile，并重新审计。
- 安装与 Next 14 兼容的 ESLint 开发依赖，使 `npm run lint` 真正执行。当前 build 虽然退出码为 0，但输出包含 “ESLint must be installed” 和 “Static worker exited with code: 1”，这种状态不能算干净构建。
- 目前购物车和 checkout 对所有州硬编码 Colorado 2.9% 税率，必须移除。没有地址感知的税务后端时，不得向所有订单收取固定税率，也不得声称税额已正确计算。
- 当前 `lib/api.js` 在后端失败时伪造成功订单，checkout 也会展示未验证的信用卡/PayPal/Apple Pay 并生成订单号。不要把模拟流程伪装成真实支付：
  - 默认生产行为必须 fail closed；
  - 未配置真实 checkout API 时，不得清空购物车、生成真实感订单或声称已收费；
  - 如需保留演示流程，必须由明确的 demo 环境变量开启，并在页面清楚标注“演示结账，不会收费”；
  - 不得记录、发送或持久化卡号、有效期或 CVC；
  - FAQ/Terms 中的支付方式和 PCI-DSS 声明必须与实际实现一致。

## 实施方式

- 按测试驱动方式执行：先添加能复现问题的失败测试，确认失败原因正确，再做最小实现并运行完整回归。
- 优先遵循现有实施计划中的 Task 3–8；上述“上线阻断项”在 Task 8 最终验收前完成。
- 不做无关重构，不改变现有品牌视觉，不引入 Tailwind。
- 支付图标继续使用 SVG，不用文字替代图标。
- 保留 `lib/api.js` 的后端接口边界；可以把不安全的成功 fallback 改成显式 demo/fail-closed 行为。
- 我授权你启动本地开发/生产服务器，使用 Playwright 做桌面与移动端浏览器自动化和截图验收，安装必要的开发依赖与兼容安全补丁。
- 不要 merge、push 或部署；可以在当前修复分支做小而清晰的原子提交。

## 最终验收

必须提供本轮新鲜证据，而不是只说“应该可以”：

```powershell
cd E:\web\web26\.worktrees\catalog-seo-mobile-cleanup
npm run lint
npm test
npm run build
npm audit --omit=dev
git diff --check
```

然后启动隔离生产服务器并运行 `npm run verify:runtime`，确认：

- 94 个可索引页面均返回 200；
- 每页 canonical 与自身生产 URL 完全一致；
- 20 个已删除商品 slug 均返回 404；
- sitemap 恰好 94 个 URL，且没有 noindex 路由；
- Shop 和 `/shop/molds` 的移动筛选可展开/收起；
- 无控制台报错或明显横向溢出；
- `$75.00` 恰好免标准运费，`$74.99` 收取 `$7.99`；
- 无固定 Colorado 税率误收；
- 未配置真实支付时无法伪造成功订单。

完成后更新 `HANDOVER.md`，写明最终提交、测试结果、构建结果、运行时爬取结果、浏览器验证结果，以及任何仍需真实后端才能完成的事项。

