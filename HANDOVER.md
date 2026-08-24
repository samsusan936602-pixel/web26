# Candle Atelier — 网站交接文档

## 项目概述

| 项 | 内容 |
|---|---|
| 品牌 | Candle Atelier |
| Slogan | Create Candles. Create Moments. |
| 定位 | Candle Making Supplies & Tools For Creative Makers |
| 公司类型 | US Colorado 公司 (1247 Pearl Street, Denver, CO 80203) |
| 技术栈 | Next.js 14.2.5 (App Router) + React 18 + 纯CSS |
| 项目路径 | `E:\web\web26` |
| 运行命令 | `npm run dev` (开发) / `npm run build` (构建) / `npm start` (生产) |
| 产品约束 | 只卖工具+模具+套装，不卖蜡烛成品/香精油/化学添加剂/蜡 |

## 当前完成状态

### ✅ 已完成

| 模块 | 详情 |
|---|---|
| **网站框架** | Next.js 14 App Router, 124页, SSG静态生成, Build零错误 |
| **页面(26个路由)** | 首页/Shop全品类+5分类/产品详情[slug]/购物车/结账/订单确认/登录/注册/账户中心/学习中心/社区/关于/9个政策页/404 |
| **产品数据** | 95个产品(原97删除2个蜡产品CA-083/CA-084), 369张本地图片, 每个产品有真实标题+规格+features+variants+tags |
| **产品分类** | starter-kits:20 / molds:22 / tools:21 / workspace:10 / business:22 |
| **组件(10个)** | Navbar/Footer/ProductCard/CategoryPage/CartDrawer/FadeIn/Newsletter/CookieBanner/Providers |
| **状态管理** | CartContext(购物车localStorage) / AuthContext(认证) / ToastContext(通知) |
| **API层** | lib/api.js 封装所有CRUD接口, fetch失败自动fallback到localStorage, 后端接入只需改BASE_URL |
| **政策页(9个)** | Privacy / Terms / Refund / Shipping / Contact / Cookie / Accessibility / Safety / **FAQ(新增)** |
| **SEO** | sitemap.xml(133条URL) / robots.txt(禁止索引cart/checkout/account) / OG+Twitter Card / canonical URL / JSON-LD(Product+Organization) / noindex(购物车/结账/账户) |
| **购物车抽屉** | 右侧滑出, 增删改数量, 免运费进度条, 小计/运费/税/总价, body滚动锁定 |
| **移动端优化** | 筛选切换按钮, 导航面板滚动, 响应式布局, 卡片高度适配 |
| **性能优化** | prefers-reduced-motion, next/image(AVIF/WebP), 懒加载, GPU加速动画 |
| **图片** | 全部本地产品图片, 无外部依赖(Hero背景已从Unsplash替换为本地图) |
| **Cookie合规** | Accept All + Reject Non-Essential 双按钮 |
| **安全Headers** | nosniff/DENY/XSS/Referrer-Policy/Permissions-Policy |
| **JSON-LD结构化数据** | 产品页Product schema(name/image/sku/offers/price/availability/aggregateRating) + 全局Organization schema |
| **分类页筛选** | 5个分类页均已支持价格筛选+标签筛选+排序+Clear All+移动端切换(原仅有排序) |
| **产品页SEO** | generateMetadata动态输出title/description/canonical/OG/Twitter Card |
| **产品页面包屑** | Home > Shop > Category > Product Name |
| **Checkout** | 4步表单 + 全部50州+DC+PR+GU+VI + 加载状态(防重复提交) |
| **Login/Register** | 加载状态 + disabled按钮 |
| **无障碍** | aria-label(购物车数量按钮) / 焦点指示器 / 语义化HTML / WCAG 2.1 AA |
| **Navbar** | 9个导航项(Shop/Kits/Molds/Tools/Workspace/Business/Learn/Community/About), 去除冗余Home |
| **社媒** | 已删除Footer社交图标(Instagram/Facebook/Pinterest/YouTube), 不再使用 |

### 政策页审核 — 对标顶级DTC站

已对标 Shopify/Allbirds/Glossier, 9个政策页覆盖:

| 政策页 | 覆盖内容 |
|---|---|
| Privacy | GDPR法律基础 + CCPA/CPRA权利 + 第三方服务商清单 + 数据保留周期 + DNT + 敏感信息 + 国际传输 + 用户生成内容 + PCI-DSS + COPPA |
| Terms | 仲裁条款(AAA) + 集体诉讼豁免 + Force Majeure + Severability + E-SIGN + 产品安全免责 + 用户内容授权 + **Promotions/Discount Codes(§20)** + **Subscription(§21)** + **DMCA(§22)** |
| Refund | 7天退换 + 条件验收 + 部分退款 + 礼品退货 + 丢失包裹 + 订单取消 |
| Shipping | APO/FPO + PO Box限制 + Hazmat + 无法投递 + 地址更正 + 运费表 |
| Cookie | 4类Cookie详细表格 + 退出工具 + DNT |
| Accessibility | WCAG 2.1 AA + Colorado HB 21-1110 |
| Safety | 蜡温指南 + 火灾处理 + 精油安全 + 急救 + 召回机制 + **California Prop 65 Warning(§9)** |
| Contact | 表单 + 邮箱列表 + FAQ快捷问答 |
| **FAQ(新增)** | 20+常见问题, 6大类: Orders & Payment / Shipping / Returns / Products / Account / Company |

### ⚠️ 已知限制

| 项 | 说明 |
|---|---|
| workspace分类偏少(10个) | AliExpress搜索"craft mat"等词返回0结果, 无法补齐 |
| 产品specs部分为智能生成 | AliExpress规格表提取成功率低, 部分specs根据产品类型智能填充 |
| 无后端 | 所有功能前端实现, API层已预留接口 |
| 产品评价为静态数字 | 评分/reviews数写在products.json中, 无动态评价卡片 |
| 账户Dashboard简陋 | 仅头像+用户名+3个按钮, 无订单历史/最近浏览 |

## 文件结构

```
E:\web\web26\
├── app/
│   ├── layout.js              ← 全局布局(Navbar+Footer+CartDrawer+CookieBanner+Organization JSON-LD)
│   ├── page.js                ← 首页(Hero+品类+Bestsellers+流程+Gallery+Newsletter)
│   ├── globals.css            ← 全局样式(436行, 含CartDrawer/骨架屏/移动端)
│   ├── not-found.js           ← 404页面
│   ├── sitemap.js             ← 动态sitemap(133条URL)
│   ├── viewport               ← themeColor #FAF6F0, width device-width
│   ├── shop/
│   │   ├── page.js            ← 全部商品(搜索+筛选+排序+移动端筛选)
│   │   ├── starter-kits/page.js
│   │   ├── molds/page.js
│   │   ├── tools/page.js
│   │   ├── workspace/page.js
│   │   └── business/page.js
│   ├── product/[slug]/
│   │   ├── page.js            ← 服务端组件(generateStaticParams+generateMetadata+JSON-LD)
│   │   └── ProductDetailClient.js ← 客户端组件(面包屑+图片画廊+变体+规格表+信任徽章)
│   ├── cart/
│   │   ├── layout.js          ← noindex metadata
│   │   └── page.js            ← 购物车页
│   ├── checkout/
│   │   ├── layout.js          ← noindex metadata
│   │   └── page.js            ← 结账(4步表单+50州+支付图标+加载状态)
│   ├── order-confirmation/
│   │   ├── layout.js          ← noindex metadata
│   │   └── page.js            ← 订单确认页
│   ├── account/
│   │   ├── layout.js          ← noindex metadata
│   │   ├── login/page.js      ← 登录(加载状态)
│   │   ├── register/page.js   ← 注册(加载状态+密码确认)
│   │   └── dashboard/page.js  ← 账户中心
│   ├── learn/page.js          ← 学习中心(6篇教程)
│   ├── community/page.js      ← 社区(12作品展示)
│   ├── about/page.js          ← 关于品牌
│   └── policies/
│       ├── privacy/page.js
│       ├── terms/page.js      ← 23条(含Promotions+Subscription+DMCA)
│       ├── refund/page.js
│       ├── shipping/page.js
│       ├── contact/page.js
│       ├── cookies/page.js
│       ├── accessibility/page.js
│       ├── safety/page.js     ← 11节(含California Prop 65)
│       └── faq/page.js        ← 新增FAQ页
├── components/
│   ├── Navbar.js              ← 导航(9项+搜索框+购物车弹跳+移动端菜单)
│   ├── Footer.js              ← 页脚(8个SVG支付图标+8个政策链接+Newsletter, 无社媒图标)
│   ├── ProductCard.js         ← 产品卡片(hover动画+加购)
│   ├── CategoryPage.js        ← 分类页通用组件(价格筛选+标签筛选+排序+移动端)
│   ├── CartDrawer.js          ← 购物车抽屉(滑出+进度条+汇总)
│   ├── FadeIn.js              ← 滚动动画(Intersection Observer)
│   ├── Newsletter.js          ← 邮件订阅
│   ├── CookieBanner.js        ← Cookie合规横幅(Accept All+Reject)
│   └── Providers.js           ← Context Provider组合
├── lib/
│   ├── api.js                 ← API封装(Products/Cart/Auth/Checkout/Newsletter/Contact)
│   ├── products.js            ← 产品数据层(查询/筛选/排序/相关推荐+specs搜索)
│   ├── CartContext.js         ← 购物车状态(localStorage + Context)
│   ├── AuthContext.js         ← 认证状态(mock login/register)
│   └── ToastContext.js        ← Toast通知
├── public/
│   ├── products.json          ← 95个产品数据(删除了CA-083/CA-084蜡产品)
│   ├── products/              ← 369张本地产品图片
│   │   ├── starter-kits/
│   │   ├── molds/
│   │   ├── tools/
│   │   ├── workspace/
│   │   └── business/
│   └── robots.txt             ← 禁止索引 /cart /checkout /account /order-confirmation
├── package.json               ← Next.js 14.2.5 + React 18.3.1
├── next.config.js             ← 图片优化(AVIF/WebP)+安全headers(无外部域名白名单)
├── jsconfig.json              ← @/ 路径别名
└── .eslintrc.json             ← next/core-web-vitals
```

## 后端接入指南

### 1. 修改 API BASE_URL
```js
// lib/api.js 第5行
BASE_URL: process.env.NEXT_PUBLIC_API_URL || '/api',
// 改为真实后端地址, 例如:
BASE_URL: 'https://api.candleatelier.com/v1',
```

### 2. 需要实现的后端接口

| 方法 | 路径 | 功能 |
|---|---|---|
| GET | /api/products | 获取产品列表(?category=&tag=&sort=&q=) |
| GET | /api/products/:slug | 获取单个产品详情 |
| POST | /api/auth/login | 登录(返回token+user) |
| POST | /api/auth/register | 注册(返回token+user) |
| POST | /api/checkout | 创建订单(返回orderId) |
| POST | /api/newsletter/subscribe | 邮件订阅 |
| POST | /api/contact | 联系表单 |

### 3. 移除 localStorage fallback
`lib/api.js` 中所有方法都有 try/catch fallback 到 localStorage。接入真实后端后, 移除 fallback 逻辑即可。

## 建议的后续优化(P2-P3)

| 优先级 | 优化项 | 说明 |
|---|---|---|
| P2 | 产品评价展示 | 当前评分是静态数字, 加3-5条模拟评价卡片 |
| P2 | workspace分类补品 | 10个偏少, 可调整展示布局或补品 |
| P2 | Dashboard增强 | 加订单历史占位+最近浏览功能(localStorage记录最近5个产品) |
| P3 | CSS压缩 | 436行CSS可用PostCSS压缩 |
| P3 | Service Worker / PWA | 离线访问能力 (next-pwa) |
| P3 | 产品页图片放大镜 | hover放大效果, 提升购买决策 |
| P3 | 最近浏览功能 | localStorage记录最近5个产品, 首页/产品页展示 |

## 历次改动记录

### 第一轮: 政策页审核 + 产品合规 + 图片修复
- 新增 FAQ 政策页 (/policies/faq)
- Terms 补充 §20 Promotions, §21 Subscription, §22 DMCA
- Safety 补充 §9 California Proposition 65 Warning
- 删除 CA-083 (Soy Wax Flake), CA-084 (Soy Wax Beeswax Pellets) — 违反"只卖工具+模具+套装"约束
- Hero 背景 CSS 从外部 Unsplash URL 替换为本地产品图
- Footer 添加 FAQ 链接, sitemap 添加 FAQ 路由

### 第二轮: SEO + 安全 + 无障碍
- next.config.js 移除无用 remotePatterns (unsplash/pexels)
- products.js searchProducts 补 specs 搜索
- CookieBanner 加 Reject Non-Essential 按钮
- Checkout 州下拉补全全部50州+DC+PR+GU+VI
- 产品页加 generateMetadata (title/desc/canonical/OG/Twitter)
- 产品页加 JSON-LD Product structured data
- Navbar 去冗余 Home, 加 Workspace 分类
- Footer 删除社媒图标 (Instagram/Facebook/Pinterest/YouTube)

### 第三轮: noindex + 分类页筛选 + 加载状态
- cart/checkout/order-confirmation/account 添加 noindex layout
- layout.js 加 Organization JSON-LD + viewport themeColor
- robots.txt 禁止索引 /cart /checkout /account /order-confirmation
- Checkout Place Order 按钮加 loading 状态
- Login/Register 加 loading 状态
- Cart 数量按钮加 aria-label
- CategoryPage 从仅排序升级为完整筛选(价格+标签+排序+Clear All+移动端+空结果)

## 给新对话的提示词

```
我有一个 Next.js 14 蜡烛制作用品独立站项目，路径在 E:\web\web26。
项目已完成：26个路由页面、95个产品(369张本地图片)、9个政策页(对标顶级DTC站)、购物车抽屉、订单确认页、移动端优化、SEO配置(sitemap/robots/OG/Twitter Card/canonical/JSON-LD/noindex)、安全headers、Cookie合规(Accept+Reject)。

技术栈：Next.js 14.2.5 App Router + React 18 + 纯CSS(无Tailwind)
运行：cd E:\web\web26 && npm run dev
构建：cd E:\web\web26 && npm run build

关键约束：
- 政策页退换货7天，公司注册地 Colorado
- 产品数据在 public/products.json，图片在 public/products/[category]/
- 后端接口已预留 in lib/api.js，当前用 localStorage fallback
- 支付图标用 SVG 内联，不用文字
- 不要卖蜡烛成品/香精油/化学添加剂/蜡，只卖工具+模具+套装
- 无社媒图标(已删除)

请先阅读项目根目录的 HANDOVER.md 文件了解完整状态，然后帮我完成以下工作：
1. [你的具体需求]
```
