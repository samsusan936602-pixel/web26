# Candle Atelier Catalog, SEO, and Mobile Cleanup Design

Date: 2026-07-28

## Objective

Prepare Candle Atelier for a trustworthy candle-making-supplies launch by:

- removing broken and off-position products;
- aligning product claims with the seven-day return policy;
- giving every indexable route a self-referencing canonical URL;
- removing noindex routes from the sitemap;
- restoring mobile access to category filters; and
- adding repeatable integrity checks.

The site remains limited to candle-making tools, molds, equipment kits, workspace tools, empty containers, labels, and other directly relevant business supplies. It must not sell finished candles, wax, fragrance or essential oils, dyes, chemical additives, jewelry supplies, fishing supplies, automotive storage, or general industrial tool storage.

## Catalog Outcome

The catalog will be reduced from 95 to 75 active products.

### Products to delete

Broken products whose image data currently causes product-detail HTTP 500 responses:

- CA-051
- CA-054
- CA-061

Products containing prohibited materials:

- CA-027 — the photographed kit includes wax and fragrance oils.

Products outside the candle-making position:

- CA-031 — resin/coaster mold
- CA-033 — earring backs
- CA-035 — fishing bait mat
- CA-037 — electronics soldering mat
- CA-038 — electronics heat-insulation pad
- CA-086 through CA-096 — general, automotive, industrial, and fishing tool storage

Deleted products must disappear from product data, generated product routes, internal recommendations, search results, JSON-LD, and the sitemap. Their physical image files will remain as unreferenced assets in this pass so deletion is recoverable.

### Category distribution

The resulting catalog will use:

| Category | Count |
|---|---:|
| starter-kits | 2 |
| molds | 22 |
| tools | 22 |
| workspace | 5 |
| business | 24 |
| **Total** | **75** |

Individual melting pots and pouring tools currently under `starter-kits` will move to `tools`. Empty jars, tins, and packaging sets currently under `starter-kits` will move to `business`. Only genuine multi-tool equipment sets will remain under `starter-kits`.

Exact category moves:

- move CA-015, CA-016, CA-017, CA-019, CA-020, CA-021, CA-022, CA-023, CA-024, CA-025, CA-026, CA-055, CA-056, and CA-059 to `tools`;
- move CA-058, CA-082, and CA-085 to `business`;
- keep only CA-028 and CA-057 in `starter-kits`.

When a product changes category, its referenced images will move to the matching `public/products/[category]/` directory and the JSON paths will be updated. Every active product image reference must remain local and resolve to an existing file.

## Product Content Rules

Product content must avoid unsupported marketing claims.

### Remove unsupported fields and claims

For all retained products:

- remove the `Warranty` specification and every “30-day satisfaction guarantee” statement;
- remove static `rating` and `reviews` values;
- remove all current `variants` because the existing options are template-generated and have no source mapping;
- remove every current `compareAtPrice` because the repository contains no documented source for those sale prices;
- remove all current `bestseller`, `sale`, and `new` tags because the repository contains no supporting sales or publication data;
- remove generic “premium quality,” “professional grade,” “500+ uses,” “no spray needed,” and similar claims from every retained product;
- remove duplicate or conflicting Brand/SKU values from `specs`; the stable product `id` remains the storefront SKU.

### Retained content

Each product will retain:

- stable `id` and `slug`;
- normalized, candle-making-focused name;
- correct category;
- current price;
- local product images;
- concise factual description;
- stock value;
- factual specifications that can be supported by the name, visible product media, or reliable existing attributes.

Specification fields will be restricted by category:

- `molds`: Product Type, Material, and clearly named Shape;
- `starter-kits`: Included Components plus visible Capacity, Power, and Skill Level where applicable;
- `tools`: Product Type plus title-supported Material, Capacity, Count, Length, or Dimensions;
- `workspace`: Product Type, Material, visible Dimensions, and Heat Resistance where supported;
- `business`: Product Type plus title-supported Material, Pack Size, Capacity, Lid Type, or Shape.

Fields outside these lists will be removed rather than guessed. CA-028 and CA-057 will receive manually defined included-component lists based on their product media.

Each `features` array will contain product-specific factual points followed by:

> 7-day returns on eligible unused items in original packaging

Descriptions and features must not imply that Candle Atelier sells wax, finished candles, oils, dyes, or additives.

### UI and structured data

- Product cards and product details will hide the rating row when no verified ratings exist.
- Product JSON-LD will omit `aggregateRating`.
- JSON-LD will not claim Candle Atelier as the manufacturer brand when the manufacturer is not verified.
- The homepage “Best Sellers” section will become “Maker Essentials.”
- Sale and bestseller badges will not render without verified source data.

## Canonical and Sitemap Design

The root layout will keep `metadataBase`, the default site title, descriptions, Open Graph defaults, and Twitter defaults. It will no longer impose the homepage canonical on every descendant route.

Every indexable route will emit one explicit self-referencing canonical:

- `/`
- `/shop`
- all five shop category routes
- `/learn`
- `/community`
- `/about`
- all nine policy routes
- every retained product route

Client-only route pages that cannot export metadata will use a server wrapper or a route-specific layout so canonical metadata is generated on the server without changing visible behavior.

Noindex transactional/account routes will not be listed in the sitemap:

- `/cart`
- `/checkout`
- `/order-confirmation`
- `/account/*`

With 75 products and 19 indexable static routes, the expected sitemap size is 94 URLs.

The sitemap will continue to use the production origin `https://candleatelier.com`.

## Mobile Filter Fix

The base `.mobile-filter-toggle` rule must appear before the mobile media query, or the final mobile media query must override it after all base rules.

Acceptance behavior at widths up to 768px:

- the “Filters & Sort” button is visible;
- activating it reveals the sidebar;
- activating it again hides the sidebar;
- desktop behavior remains unchanged.

The existing filtering logic and visual language remain otherwise unchanged.

## Policy Alignment

The storefront and policy copy must agree:

- seven-day returns remain unchanged;
- Colorado company location remains unchanged;
- refund exclusions will not mention wax, fragrance oils, dyes, or additives as sold products;
- shipping policy will not imply that Candle Atelier sells hazmat waxes or fragrance oils;
- shipping policy will list only Standard Shipping because that is the only checkout method currently implemented;
- free standard shipping remains available on subtotals of $75 or more.

The `$75` boundary must use `>= 75`, not `> 75`, everywhere it is calculated.

Tax behavior is outside this cleanup’s implementation scope except that no new claim will be added. Production tax calculation still requires a location-aware backend before launch.

## Implementation Structure

### Repeatable catalog migration

A repository script will perform the deterministic catalog transformation:

1. load `public/products.json`;
2. remove the approved product IDs;
3. apply approved category moves;
4. normalize user-facing claims and safe specifications;
5. remove unsupported marketing fields;
6. rewrite the JSON with stable formatting.

The migration must be idempotent.

### Metadata

A small metadata helper will centralize canonical URL construction and shared page metadata. Route files or route-specific layouts will call the helper rather than manually duplicating the production origin.

### Tests

Node’s built-in test runner will validate the catalog and source invariants without adding a test framework dependency.

Tests will be written and observed failing before production changes.

## Verification and Acceptance

Automated tests must verify:

- exactly 75 active products;
- the deletion list is absent;
- expected category counts;
- every referenced image is local and exists;
- no forbidden off-position title patterns remain;
- no remote AliExpress image URLs remain;
- no product contains a 30-day warranty, static review claims, unsupported variants, or unsupported sale/bestseller claims;
- every product feature set includes the seven-day return statement;
- sitemap source excludes all noindex routes;
- mobile filter CSS resolves to visible at mobile width;
- product structured data contains no aggregate rating.

Runtime verification must then:

1. run the automated tests;
2. run a production build;
3. start the production server on an isolated port;
4. crawl every static route and retained product route;
5. confirm all expected routes return HTTP 200;
6. confirm removed product slugs return HTTP 404;
7. compare every indexable page’s canonical to its production URL;
8. confirm the sitemap contains exactly 94 URLs;
9. confirm the mobile filter at a mobile viewport when browser automation is available.

## Out of Scope

- real payment processing;
- backend tax calculation;
- replacing localStorage fallback;
- creating new product photography;
- adding replacement products to increase category counts;
- deleting unreferenced image files;
- redesigning unrelated pages.
