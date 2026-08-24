# Catalog, SEO, and Mobile Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a 75-product candle-making-only catalog, correct self-referencing canonicals, a working mobile filter, and storefront claims that match the seven-day return and standard-shipping policies.

**Architecture:** A deterministic Node migration owns catalog cleanup and category image moves, while Node's built-in test runner enforces catalog, source, and policy invariants. A small SEO helper produces canonicals for every indexable route, and a shipping helper keeps the $75 boundary consistent across cart surfaces. Production verification crawls the built application and checks status codes, canonical URLs, removed-product 404s, and the 94-entry sitemap.

**Tech Stack:** Next.js 14.2.5 App Router, React 18, JavaScript, CSS, Node.js built-in test runner.

---

## File Structure

- Create `scripts/clean-catalog.mjs`: idempotent product deletion, category migration, image relocation, and factual content normalization.
- Create `scripts/verify-runtime.mjs`: production HTTP, canonical, removed-route, and sitemap assertions.
- Create `tests/catalog.test.mjs`: catalog count, positioning, image, field, claim, and specification invariants.
- Create `tests/site-source.test.mjs`: metadata, sitemap, structured-data, mobile CSS, static image, and policy source invariants.
- Create `tests/shipping.test.mjs`: exact $75 shipping-boundary behavior.
- Create `lib/seo.js`: production origin and reusable canonical metadata construction.
- Create `lib/shipping.mjs`: free-shipping threshold and cost calculation.
- Create route metadata layouts under `app/(home)`, `app/about`, `app/community`, `app/learn`, `app/shop`, and `app/policies/contact`.
- Move `app/page.js` to `app/(home)/page.js`: preserve the client homepage while giving `/` a server metadata layout.
- Modify product/shop/category components to remove unsupported badges, ratings, comparison prices, variants, and tag/rating filters.
- Modify `app/globals.css`: ensure the base mobile-filter rule precedes its mobile override.
- Modify policy pages and cart surfaces to agree on seven-day returns and standard shipping at `$75` or more.
- Modify `HANDOVER.md`: record final catalog totals, deleted IDs, SEO behavior, and verification commands.

### Task 1: Add Catalog Contract Tests

**Files:**
- Create: `tests/catalog.test.mjs`
- Modify: `package.json`

- [ ] **Step 1: Add the test script**

Add these entries under `scripts` in `package.json`:

```json
{
  "test": "node --test tests/*.test.mjs",
  "catalog:clean": "node scripts/clean-catalog.mjs",
  "verify:runtime": "node scripts/verify-runtime.mjs"
}
```

- [ ] **Step 2: Write the failing catalog contract**

Create `tests/catalog.test.mjs` with:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const products = JSON.parse(fs.readFileSync(path.join(root, 'public/products.json'), 'utf8'));
const removedIds = new Set([
  'CA-027', 'CA-031', 'CA-033', 'CA-035', 'CA-037', 'CA-038',
  'CA-051', 'CA-054', 'CA-061',
  'CA-086', 'CA-087', 'CA-088', 'CA-089', 'CA-090', 'CA-091',
  'CA-092', 'CA-093', 'CA-094', 'CA-095', 'CA-096',
]);
const expectedCounts = {
  'starter-kits': 2,
  molds: 22,
  tools: 22,
  workspace: 5,
  business: 24,
};
const allowedFields = new Set([
  'id', 'slug', 'name', 'category', 'price', 'images',
  'description', 'features', 'stock', 'specs',
]);
const allowedSpecs = {
  molds: new Set(['Product Type', 'Material', 'Shape']),
  'starter-kits': new Set(['Product Type', 'Included Components', 'Capacity', 'Power', 'Skill Level']),
  tools: new Set(['Product Type', 'Material', 'Capacity', 'Count', 'Length', 'Dimensions']),
  workspace: new Set(['Product Type', 'Material', 'Dimensions', 'Heat Resistance']),
  business: new Set(['Product Type', 'Material', 'Pack Size', 'Capacity', 'Lid Type', 'Shape']),
};
const returnFeature = '7-day returns on eligible unused items in original packaging';
const forbiddenPositioning = /\b(earring|fishing|bait|truck bed|solder|electronic|resin|epoxy|jewelry|kids art|hardware tool|tool chest|candy|cookie|spice|car diffuser|aromatherapy)\b/i;
const unsupportedClaims = /\b(premium|professional grade|30-day|satisfaction guarantee|bestseller|best seller|top rated|food[- ]grade|FDA|LFGB|500\+ uses|no spray needed)\b/i;

test('catalog has the approved product count and category distribution', () => {
  assert.equal(products.length, 75);
  assert.deepEqual(
    Object.fromEntries(Object.keys(expectedCounts).map((category) => [
      category,
      products.filter((product) => product.category === category).length,
    ])),
    expectedCounts,
  );
});

test('deleted products and off-position names are absent', () => {
  for (const product of products) {
    assert.equal(removedIds.has(product.id), false, `${product.id} should be deleted`);
    assert.doesNotMatch(product.name, forbiddenPositioning, product.id);
  }
});

test('product schema contains only supported factual fields', () => {
  for (const product of products) {
    assert.deepEqual(
      Object.keys(product).filter((key) => !allowedFields.has(key)),
      [],
      `${product.id} contains unsupported top-level fields`,
    );
    assert.ok(product.description, `${product.id} needs a description`);
    assert.ok(Array.isArray(product.features), `${product.id} needs features`);
    assert.equal(product.features.at(-1), returnFeature, product.id);
    assert.doesNotMatch(
      JSON.stringify({ description: product.description, features: product.features, specs: product.specs }),
      unsupportedClaims,
      product.id,
    );
    assert.ok(
      product.description.includes('not included') || product.category === 'workspace',
      `${product.id} must state the listing boundary`,
    );
    for (const key of Object.keys(product.specs)) {
      assert.ok(allowedSpecs[product.category].has(key), `${product.id} has unsupported spec ${key}`);
    }
  }
});

test('every image is local, exists, and matches the product category directory', () => {
  for (const product of products) {
    assert.ok(product.images.length > 0, `${product.id} needs an image`);
    for (const image of product.images) {
      assert.match(image, new RegExp(`^/products/${product.category}/`), `${product.id}: ${image}`);
      const imagePath = path.join(root, 'public', ...image.split('/').filter(Boolean));
      assert.ok(fs.existsSync(imagePath), `${product.id} missing ${image}`);
    }
  }
});

test('ids and slugs remain unique', () => {
  assert.equal(new Set(products.map(({ id }) => id)).size, products.length);
  assert.equal(new Set(products.map(({ slug }) => slug)).size, products.length);
});
```

- [ ] **Step 3: Run the catalog tests and confirm the red state**

Run:

```powershell
npm test -- --test-name-pattern="catalog|deleted|schema|image|ids"
```

Expected: failures showing 95 products, the 20 approved deletion IDs, unsupported fields and claims, and category/image mismatches.

- [ ] **Step 4: Commit the failing contract**

```powershell
git add -- package.json tests/catalog.test.mjs
git commit -m "test: define catalog cleanup contract"
```

### Task 2: Implement the Idempotent Catalog Migration

**Files:**
- Create: `scripts/clean-catalog.mjs`
- Modify: `public/products.json`
- Move: category-changed image files under `public/products/starter-kits/` to `public/products/tools/` or `public/products/business/`
- Test: `tests/catalog.test.mjs`

- [ ] **Step 1: Create the migration constants and safety boundary**

Start `scripts/clean-catalog.mjs` with these exact approved sets:

```js
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = path.join(root, 'public', 'products.json');
const publicPath = path.join(root, 'public');
const returnFeature = '7-day returns on eligible unused items in original packaging';

const removedIds = new Set([
  'CA-027', 'CA-031', 'CA-033', 'CA-035', 'CA-037', 'CA-038',
  'CA-051', 'CA-054', 'CA-061',
  'CA-086', 'CA-087', 'CA-088', 'CA-089', 'CA-090', 'CA-091',
  'CA-092', 'CA-093', 'CA-094', 'CA-095', 'CA-096',
]);

const categoryMoves = new Map([
  ...['CA-015', 'CA-016', 'CA-017', 'CA-019', 'CA-020', 'CA-021', 'CA-022',
    'CA-023', 'CA-024', 'CA-025', 'CA-026', 'CA-055', 'CA-056', 'CA-059']
    .map((id) => [id, 'tools']),
  ...['CA-058', 'CA-082', 'CA-085'].map((id) => [id, 'business']),
]);

function localAssetPath(assetPath) {
  const resolved = path.resolve(publicPath, ...assetPath.split('/').filter(Boolean));
  const relative = path.relative(publicPath, resolved);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`Asset escapes public directory: ${assetPath}`);
  }
  return resolved;
}
```

- [ ] **Step 2: Add factual names and mold shapes**

Add the exact overrides used to remove irrelevant/unsupported title language:

```js
const nameOverrides = {
  'CA-001': '3D Peony Silicone Candle Mold',
  'CA-005': '3D Yak Silicone Candle Mold',
  'CA-006': 'Halloween Pumpkin, Ghost, and Skull Silicone Candle Mold Set',
  'CA-007': 'Shabbat Candle Holder Silicone Mold Set, 3 Styles',
  'CA-008': 'Small Pumpkin Silicone Candle Mold',
  'CA-009': 'Eternal Flame Symbol Silicone Candle Mold',
  'CA-010': 'Mug Silicone Candle Mold',
  'CA-011': 'Bee Silicone Candle Mold',
  'CA-012': 'Wedding-Themed Silicone Candle Mold',
  'CA-013': 'Fingerprint Silicone Candle Mold',
  'CA-014': 'Pizza Silicone Candle Mold',
  'CA-039': '3D Pine Cone Silicone Candle Mold',
  'CA-040': '3D Pineapple Silicone Candle Mold',
  'CA-041': 'Raised Floral Boot Silicone Candle Mold',
  'CA-043': '3-Piece Peony Silicone Candle Mold Set',
  'CA-044': 'Playing Card King Silicone Candle Mold',
  'CA-045': 'Cute Elephant Silicone Candle Mold',
  'CA-046': '3D Stump Goddess Silicone Candle Mold',
  'CA-025': '44 oz Double-Boiler Candle Pouring Pot',
  'CA-028': 'Candle Mold and Pouring Tool Starter Set',
  'CA-029': 'Large Silicone Candle-Making Work Mat, 15.7 x 11.7 in',
  'CA-030': 'Silicone Candle-Making Work Mat with Cup Holder',
  'CA-032': 'Extra-Large Silicone Candle-Making Work Mat',
  'CA-034': 'Silicone Candle-Making Table Mat',
  'CA-036': 'Hexagon Silicone Candle-Making Work Mat',
  'CA-047': '100-Piece Candle Wick Tool Kit with 5 Centering Holders',
  'CA-057': 'Electric Candle-Making Tool Set with Melting Pots',
  'CA-062': 'Multi-Size Glass Candle Jar 2-Pack',
  'CA-063': '1-Gallon Wide-Mouth Glass Jar with Hinged Lid',
  'CA-064': '3.4 oz Small Glass Candle Jars with Cork Lids',
  'CA-065': 'Decorative Glass Candle Container, 8 Colors',
  'CA-066': 'Glass Votive Candle Containers with Lids',
  'CA-067': '30 ml Mini Glass Candle Containers, 12-48 Piece Set',
  'CA-071': 'Mini Glass Candle Containers with Cork Stoppers, 5-10 Piece Set',
  'CA-075': 'Round Empty Candle Jars with Lids',
  'CA-076': 'Christmas Tinplate Candle Containers with Lids',
  'CA-079': 'Round Christmas Tinplate Candle Containers',
  'CA-080': 'Vintage Tin Candle Container with Lid',
  'CA-081': 'Vintage Decorative Tin Candle Container with Lid',
  'CA-082': '4 oz Empty Candle Tins, 12-Piece Set',
  'CA-085': 'Floral Patterned Empty Candle Tins, 12-Piece Set',
  'CA-097': '34-Compartment Small-Parts Organizer with Adjustable Dividers',
};

const moldShapes = {
  'CA-001': 'Peony',
  'CA-002': 'Rotating Ball Snowman',
  'CA-003': 'Hebrew Prayer Cylinder',
  'CA-004': 'Textured Cylinder',
  'CA-005': 'Yak',
  'CA-006': 'Pumpkin, Ghost, and Skull',
  'CA-007': 'Shabbat Candle Holder',
  'CA-008': 'Small Pumpkin',
  'CA-009': 'Eternal Flame',
  'CA-010': 'Mug',
  'CA-011': 'Bee',
  'CA-012': 'Wedding Theme',
  'CA-013': 'Fingerprint',
  'CA-014': 'Pizza',
  'CA-039': 'Pine Cone',
  'CA-040': 'Pineapple',
  'CA-041': 'Floral Boot',
  'CA-042': 'Christmas Relief Cylinder',
  'CA-043': 'Peony',
  'CA-044': 'Playing Card King',
  'CA-045': 'Elephant',
  'CA-046': 'Stump Goddess',
};
```

- [ ] **Step 3: Add deterministic factual specification builders**

Add:

```js
function matchAll(name, pattern) {
  return [...name.matchAll(pattern)].map((match) => match[0].replace(/\s+/g, ' ').trim());
}

function materialFromName(name) {
  const materials = [
    ['Stainless Steel', /stainless steel/i],
    ['Silicone', /silicone/i],
    ['Glass', /glass/i],
    ['Aluminum', /aluminum/i],
    ['Tinplate', /tinplate/i],
    ['Iron', /\biron\b/i],
    ['Wood', /\bwood(?:en)?\b/i],
    ['Metal', /\bmetal\b/i],
  ];
  return materials.filter(([, pattern]) => pattern.test(name)).map(([label]) => label).join(' + ');
}

function productType(product, name) {
  if (product.category === 'molds') return 'Candle Mold';
  if (product.category === 'starter-kits') return 'Candle-Making Tool Kit';
  if (product.category === 'workspace') return 'Candle-Making Work Mat';
  if (product.category === 'business') {
    if (/labels?|stickers?/i.test(name)) return 'Candle Container Labels';
    if (/tins?|tinplate/i.test(name)) return 'Empty Candle Tin';
    return 'Empty Candle Container';
  }
  if (/wick/i.test(name)) return 'Candle Wick Tool';
  if (/organizer|compartment/i.test(name)) return 'Small-Parts Organizer';
  if (/melter|melting/i.test(name)) return 'Candle Melting Tool';
  return 'Candle Pouring Tool';
}

function sharedFacts(name) {
  const capacities = matchAll(name, /\b\d+(?:\.\d+)?\s?(?:ml|l|oz|gallon)\b/gi);
  const counts = matchAll(name, /\b\d+(?:-\s*)?(?:piece|pcs?|pack)\b/gi);
  const dimensions = matchAll(name, /\b\d+(?:\.\d+)?(?:\s*x\s*\d+(?:\.\d+)?)?\s?(?:mm|cm|in|inch|inches)\b/gi);
  return {
    material: materialFromName(name),
    capacity: [...new Set(capacities)].join(' / '),
    count: [...new Set(counts)].join(' / '),
    dimensions: [...new Set(dimensions)].join(' / '),
  };
}

function buildSpecs(product, name) {
  const facts = sharedFacts(name);
  const specs = { 'Product Type': productType(product, name) };
  if (product.category === 'molds') {
    if (facts.material) specs.Material = facts.material;
    specs.Shape = moldShapes[product.id];
  }
  if (product.category === 'starter-kits') {
    if (product.id === 'CA-028') {
      specs['Included Components'] = '500 ml pouring pitcher, thermometer, double-boiler insert, metal tin, wick holders, cotton wick spool, adhesive tabs, stirring sticks, and two silicone molds';
      specs.Capacity = '500 ml';
    }
    if (product.id === 'CA-057') {
      specs['Included Components'] = '500 W electric heater, 800 ml melting pot, 400 ml double-boiler insert, thermometer, and stirring spoon';
      specs.Capacity = '800 ml / 400 ml';
      specs.Power = '500 W';
    }
  }
  if (product.category === 'tools') {
    if (facts.material) specs.Material = facts.material;
    if (facts.capacity) specs.Capacity = facts.capacity;
    if (facts.count) specs.Count = facts.count;
    if (facts.dimensions) {
      if (/length/i.test(name) && !/x/i.test(facts.dimensions)) specs.Length = facts.dimensions;
      else specs.Dimensions = facts.dimensions;
    }
  }
  if (product.category === 'workspace') {
    if (facts.material) specs.Material = facts.material;
    if (facts.dimensions) specs.Dimensions = facts.dimensions;
  }
  if (product.category === 'business') {
    if (facts.material) specs.Material = facts.material;
    if (facts.count) specs['Pack Size'] = facts.count;
    if (facts.capacity) specs.Capacity = facts.capacity;
    const lid = name.match(/(?:wooden lids?|wood-grain lids?|cork (?:lids?|stoppers?)|hinged lid|lids?)/i);
    if (lid) specs['Lid Type'] = lid[0];
    if (/\bround\b/i.test(name)) specs.Shape = 'Round';
  }
  return specs;
}
```

- [ ] **Step 4: Add descriptions, features, safe image moves, and stable output**

Finish the script with:

```js
function descriptionFor(product, name) {
  if (product.category === 'molds') {
    return `${name} for shaping maker-supplied candle material. This listing is for the mold only; wax and finished candles are not included.`;
  }
  if (product.category === 'starter-kits') {
    return `${name} brings together the candle-making tools shown in the product photos. Wax, fragrance oils, dyes, additives, and finished candles are not included.`;
  }
  if (product.category === 'tools') {
    return `${name} for preparing or organizing candle-making projects. This listing is for the tool only; consumable candle materials are not included.`;
  }
  if (product.category === 'workspace') {
    return `${name} helps protect and organize a candle-making workspace. This listing includes the work-surface accessory shown.`;
  }
  return `${name} for packaging or presenting maker-produced candles. The container or packaging supply is sold empty; finished candles and consumable candle materials are not included.`;
}

function featuresFor(specs) {
  const features = [`${specs['Product Type']} for candle-making workflows`];
  for (const key of ['Material', 'Capacity', 'Count', 'Pack Size', 'Dimensions', 'Length', 'Shape', 'Power']) {
    if (specs[key]) features.push(`${key}: ${specs[key]}`);
  }
  features.push(returnFeature);
  return [...new Set(features)];
}

async function moveCategoryImages(product, category) {
  const images = [];
  for (const image of product.images.filter((value) => value.startsWith('/products/'))) {
    const nextImage = image.replace(/^\/products\/[^/]+\//, `/products/${category}/`);
    if (nextImage !== image) {
      const source = localAssetPath(image);
      const destination = localAssetPath(nextImage);
      await fs.mkdir(path.dirname(destination), { recursive: true });
      try {
        await fs.access(source);
        try {
          await fs.access(destination);
        } catch {
          await fs.rename(source, destination);
        }
      } catch {
        await fs.access(destination);
      }
    }
    images.push(nextImage);
  }
  return images;
}

const original = JSON.parse(await fs.readFile(catalogPath, 'utf8'));
const cleaned = [];

for (const source of original) {
  if (removedIds.has(source.id)) continue;
  const category = categoryMoves.get(source.id) || source.category;
  const product = { ...source, category };
  const name = nameOverrides[product.id] || product.name;
  const specs = buildSpecs(product, name);
  const images = await moveCategoryImages(product, category);
  cleaned.push({
    id: product.id,
    slug: product.slug,
    name,
    category,
    price: product.price,
    images,
    description: descriptionFor(product, name),
    features: featuresFor(specs),
    stock: product.stock,
    specs,
  });
}

await fs.writeFile(catalogPath, `${JSON.stringify(cleaned, null, 2)}\n`, 'utf8');
console.log(`Catalog cleaned: ${original.length} -> ${cleaned.length} products`);
```

- [ ] **Step 5: Run the migration twice to prove idempotency**

Run:

```powershell
npm run catalog:clean
$first = (Get-FileHash -Algorithm SHA256 -LiteralPath 'public/products.json').Hash
npm run catalog:clean
$second = (Get-FileHash -Algorithm SHA256 -LiteralPath 'public/products.json').Hash
if ($first -ne $second) { throw 'Catalog migration is not idempotent' }
```

Expected:

```text
Catalog cleaned: 95 -> 75 products
Catalog cleaned: 75 -> 75 products
```

The two hashes must match.

- [ ] **Step 6: Run the catalog contract**

Run:

```powershell
npm test -- --test-name-pattern="catalog|deleted|schema|image|ids"
```

Expected: all catalog tests pass.

- [ ] **Step 7: Commit the catalog cleanup**

Stage the script, JSON, and only the files moved for the 17 category-changed products:

```powershell
git add -- scripts/clean-catalog.mjs public/products.json public/products/starter-kits public/products/tools public/products/business
git commit -m "feat: clean candle making catalog"
```

### Task 3: Remove Unsupported Merchandising Claims from the Storefront

**Files:**
- Modify: `lib/products.js`
- Modify: `components/ProductCard.js`
- Modify: `components/CategoryPage.js`
- Modify: `app/shop/page.js`
- Modify: `app/product/[slug]/ProductDetailClient.js`
- Modify: `app/product/[slug]/page.js`
- Modify: `app/page.js` before its metadata move in Task 4
- Modify: `app/layout.js`
- Modify: `app/learn/page.js`
- Modify: `app/community/page.js`
- Test: `tests/site-source.test.mjs`

- [ ] **Step 1: Write failing storefront source assertions**

Create `tests/site-source.test.mjs` with:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('storefront does not synthesize ratings, badges, comparison prices, or variants', () => {
  const files = [
    'components/ProductCard.js',
    'components/CategoryPage.js',
    'app/shop/page.js',
    'app/product/[slug]/ProductDetailClient.js',
    'app/product/[slug]/page.js',
  ];
  const source = files.map(read).join('\n');
  assert.doesNotMatch(source, /aggregateRating|StarRating|product\.rating\s*\|\||product\.reviews\s*\|\||compareAtPrice|selectedVariants|Bestsellers|Top Rated|On Sale/);
});

test('homepage uses a factual maker essentials collection', () => {
  const productsSource = read('lib/products.js');
  const homeSource = read('app/page.js');
  assert.match(productsSource, /getMakerEssentials/);
  assert.doesNotMatch(productsSource, /getBestsellers|getProductsByTag|sort === 'rating'/);
  assert.match(homeSource, /Maker Essentials/);
  assert.doesNotMatch(homeSource, /Best Sellers|Most Loved by Makers|getBestsellers/);
});

test('all statically referenced product images exist', () => {
  const files = [
    'app/layout.js',
    'app/page.js',
    'app/learn/page.js',
    'app/community/page.js',
  ];
  for (const file of files) {
    const source = read(file);
    const images = [...source.matchAll(/['"`](\/products\/[^'"`]+)['"`]/g)].map((match) => match[1]);
    for (const image of images) {
      assert.ok(fs.existsSync(path.join(root, 'public', ...image.split('/').filter(Boolean))), `${file}: ${image}`);
    }
  }
});

test('product structured data uses seller identity without invented brand or reviews', () => {
  const source = read('app/product/[slug]/page.js');
  assert.doesNotMatch(source, /aggregateRating|reviewCount|brand:/);
  assert.match(source, /seller:/);
});
```

- [ ] **Step 2: Run and confirm the storefront tests fail**

Run:

```powershell
npm test -- --test-name-pattern="storefront|homepage|statically|structured"
```

Expected: failures for synthetic ratings, badges, comparison prices, variants, bestseller language, and stale `/products/starter-kits/` image references.

- [ ] **Step 3: Replace tag-based homepage selection with a curated factual list**

In `lib/products.js`, remove `getProductsByTag`, `getBestsellers`, and the rating branch in `sortProducts`. Add:

```js
const makerEssentialIds = [
  'CA-028', 'CA-057', 'CA-015', 'CA-047',
  'CA-001', 'CA-029', 'CA-060', 'CA-097',
];

export function getMakerEssentials(limit = 8) {
  return makerEssentialIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean)
    .slice(0, limit);
}
```

In `app/page.js`, import `getMakerEssentials`, use:

```js
const essentials = getMakerEssentials(8);
```

Render `essentials`, rename the comment and heading to `Maker Essentials`, and replace `Most Loved by Makers` with `Tools for the Workbench`.

- [ ] **Step 4: Remove synthetic card/detail merchandising**

In `components/ProductCard.js`, delete `StarRating`, the `badge` calculation, the badge render, the rating row, and the comparison-price render. Keep the current price and Add to Cart button.

In `app/product/[slug]/ProductDetailClient.js`:

```js
// Remove StarRating, selectedVariants, the rating row, compare price,
// variant selectors, and variant payload construction.
const handleAddToCart = () => {
  addToCart(product.id, qty);
  showToast('Added to cart!', 'success');
};
```

In `app/product/[slug]/page.js`, keep `sku`, `offers`, and `seller`, but delete the `brand` and `aggregateRating` properties.

- [ ] **Step 5: Remove filters that depend on deleted claims**

In `components/CategoryPage.js` and `app/shop/page.js`:

- delete `tagFilter` state;
- delete all `setTagFilter` calls;
- delete tag filtering from `useMemo`;
- delete the entire `Tags` sidebar section;
- remove `Top Rated` and `Newest` sort options;
- compute `hasActiveFilters` as `priceFilter || sort`.

The sort select must contain exactly:

```jsx
<option value="">Sort by</option>
<option value="price-asc">Price: Low to High</option>
<option value="price-desc">Price: High to Low</option>
```

- [ ] **Step 6: Update static references for moved product images**

Use `/products/tools/candle-making-pouring-pot-larg_*.jpg` for retained CA-015 references where a pouring tool is intended. Use `/products/starter-kits/diy-candle-mold-sets-candle-ma_*.jpg` for homepage starter-kit hero/category imagery and organization Open Graph defaults. Change `/products/starter-kits/candle-making-pouring-pot-32oz_2.jpg` to `/products/tools/candle-making-pouring-pot-32oz_2.jpg`.

- [ ] **Step 7: Run storefront tests**

Run:

```powershell
npm test -- --test-name-pattern="storefront|homepage|statically|structured"
```

Expected: all four tests pass.

- [ ] **Step 8: Commit storefront claim cleanup**

```powershell
git add -- lib/products.js components/ProductCard.js components/CategoryPage.js app/shop/page.js app/product app/page.js app/layout.js app/learn/page.js app/community/page.js tests/site-source.test.mjs
git commit -m "fix: remove unsupported product claims"
```

### Task 4: Implement Self-Referencing Canonicals and a Clean Sitemap

**Files:**
- Create: `lib/seo.js`
- Move: `app/page.js` to `app/(home)/page.js`
- Create: `app/(home)/layout.js`
- Create: `app/about/layout.js`
- Create: `app/community/layout.js`
- Create: `app/learn/layout.js`
- Create: `app/shop/layout.js`
- Create: `app/policies/contact/layout.js`
- Modify: `app/layout.js`
- Modify: `app/about/page.js`
- Modify: `app/community/page.js`
- Modify: `app/learn/page.js`
- Modify: `app/shop/business/page.js`
- Modify: `app/shop/molds/page.js`
- Modify: `app/shop/starter-kits/page.js`
- Modify: `app/shop/tools/page.js`
- Modify: `app/shop/workspace/page.js`
- Modify: all eight server policy `page.js` files
- Modify: `app/product/[slug]/page.js`
- Modify: `app/sitemap.js`
- Test: `tests/site-source.test.mjs`

- [ ] **Step 1: Add failing metadata and sitemap source tests**

Append to `tests/site-source.test.mjs`:

```js
test('root layout does not impose a canonical on descendants', () => {
  assert.doesNotMatch(read('app/layout.js'), /alternates:\s*\{\s*canonical:/);
});

test('every indexable static route declares its canonical path', () => {
  const declarations = {
    'app/(home)/layout.js': '/',
    'app/shop/layout.js': '/shop',
    'app/shop/starter-kits/page.js': '/shop/starter-kits',
    'app/shop/molds/page.js': '/shop/molds',
    'app/shop/tools/page.js': '/shop/tools',
    'app/shop/workspace/page.js': '/shop/workspace',
    'app/shop/business/page.js': '/shop/business',
    'app/learn/layout.js': '/learn',
    'app/community/layout.js': '/community',
    'app/about/layout.js': '/about',
    'app/policies/privacy/page.js': '/policies/privacy',
    'app/policies/terms/page.js': '/policies/terms',
    'app/policies/refund/page.js': '/policies/refund',
    'app/policies/shipping/page.js': '/policies/shipping',
    'app/policies/contact/layout.js': '/policies/contact',
    'app/policies/cookies/page.js': '/policies/cookies',
    'app/policies/accessibility/page.js': '/policies/accessibility',
    'app/policies/safety/page.js': '/policies/safety',
    'app/policies/faq/page.js': '/policies/faq',
  };
  for (const [file, route] of Object.entries(declarations)) {
    assert.match(read(file), new RegExp(`canonicalMetadata\\(['"\`]${route.replaceAll('/', '\\/')}['"\`]`), file);
  }
});

test('sitemap includes 19 indexable static routes and excludes noindex routes', () => {
  const source = read('app/sitemap.js');
  for (const route of ['/cart', '/checkout', '/order-confirmation', '/account/login', '/account/register', '/account/dashboard']) {
    assert.doesNotMatch(source, new RegExp(`baseUrl\\}${route.replaceAll('/', '\\/')}`), route);
  }
  const staticUrlEntries = [...source.matchAll(/\{ url: (?:baseUrl|`\$\{baseUrl\}\/[^`]+`)/g)];
  assert.equal(staticUrlEntries.length, 19);
});

test('unknown product slugs call Next notFound', () => {
  const source = read('app/product/[slug]/page.js');
  assert.match(source, /import \{ notFound \} from 'next\/navigation'/);
  assert.match(source, /if \(!product\) notFound\(\)/);
});
```

- [ ] **Step 2: Run and confirm metadata tests fail**

Run:

```powershell
npm test -- --test-name-pattern="root layout|indexable|sitemap|unknown product"
```

Expected: failures for the inherited root canonical, missing route metadata, four noindex sitemap entries, and product pages returning a soft 404.

- [ ] **Step 3: Create the canonical helper**

Create `lib/seo.js`:

```js
export const SITE_URL = 'https://candleatelier.com';

export function canonicalMetadata(pathname, metadata = {}) {
  const canonical = pathname === '/' ? SITE_URL : `${SITE_URL}${pathname}`;
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical,
    },
  };
}
```

- [ ] **Step 4: Move the homepage into a route group and add metadata layouts**

Move `app/page.js` unchanged to `app/(home)/page.js`.

In `tests/site-source.test.mjs`, change both homepage source reads from:

```js
read('app/page.js')
```

to:

```js
read('app/(home)/page.js')
```

Also replace the `app/page.js` entry in the static-image `files` array with `app/(home)/page.js`.

Create `app/(home)/layout.js`:

```js
import { canonicalMetadata } from '@/lib/seo';

export const metadata = canonicalMetadata('/');

export default function HomeLayout({ children }) {
  return children;
}
```

Create equivalent layouts with descriptive titles:

```js
// app/about/layout.js
import { canonicalMetadata } from '@/lib/seo';
export const metadata = canonicalMetadata('/about', { title: 'About Candle Atelier' });
export default function AboutLayout({ children }) { return children; }

// app/community/layout.js
import { canonicalMetadata } from '@/lib/seo';
export const metadata = canonicalMetadata('/community', { title: 'Maker Community — Candle Atelier' });
export default function CommunityLayout({ children }) { return children; }

// app/learn/layout.js
import { canonicalMetadata } from '@/lib/seo';
export const metadata = canonicalMetadata('/learn', { title: 'Candle Making Learning Center — Candle Atelier' });
export default function LearnLayout({ children }) { return children; }

// app/shop/layout.js
import { canonicalMetadata } from '@/lib/seo';
export const metadata = canonicalMetadata('/shop', { title: 'Shop Candle Making Supplies — Candle Atelier' });
export default function ShopLayout({ children }) { return children; }

// app/policies/contact/layout.js
import { canonicalMetadata } from '@/lib/seo';
export const metadata = canonicalMetadata('/policies/contact', { title: 'Contact Us — Candle Atelier' });
export default function ContactLayout({ children }) { return children; }
```

- [ ] **Step 5: Add explicit metadata to server routes**

For each category and server policy page, import `canonicalMetadata` and wrap the existing metadata:

```js
import { canonicalMetadata } from '@/lib/seo';

export const metadata = canonicalMetadata('/shop/molds', {
  title: 'Candle Molds — Candle Atelier',
  description: 'Shop silicone candle molds for maker-supplied candle material.',
});
```

Use the exact route paths in the test declaration map. Preserve every existing policy title and description.

In `app/product/[slug]/page.js`, import `canonicalMetadata` and `notFound`:

```js
import { notFound } from 'next/navigation';
import { canonicalMetadata, SITE_URL } from '@/lib/seo';
```

Wrap the product metadata object with:

```js
return canonicalMetadata(`/product/${product.slug}`, {
  title: `${product.name} — Candle Atelier`,
  description: product.description,
  openGraph: {
    title: product.name,
    description: product.description,
    type: 'website',
    url: `${SITE_URL}/product/${product.slug}`,
    images: product.images.slice(0, 3).map((image) => ({
      url: image,
      width: 1200,
      height: 630,
      alt: product.name,
    })),
  },
  twitter: {
    card: 'summary_large_image',
    title: product.name,
    description: product.description,
    images: product.images.slice(0, 1),
  },
});
```

At the start of `ProductDetailPage`:

```js
const product = getProductBySlug(params.slug);
if (!product) notFound();
```

- [ ] **Step 6: Remove the inherited canonical and noindex sitemap entries**

Delete `alternates` from `app/layout.js`.

In `app/sitemap.js`, keep exactly:

```js
const staticPages = [
  { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
  { url: `${baseUrl}/shop`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
  { url: `${baseUrl}/shop/starter-kits`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  { url: `${baseUrl}/shop/molds`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  { url: `${baseUrl}/shop/tools`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  { url: `${baseUrl}/shop/workspace`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  { url: `${baseUrl}/shop/business`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  { url: `${baseUrl}/learn`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  { url: `${baseUrl}/community`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.5 },
  { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
  { url: `${baseUrl}/policies/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/refund`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/shipping`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/cookies`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/accessibility`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/safety`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: `${baseUrl}/policies/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
];
```

- [ ] **Step 7: Run metadata tests**

Run:

```powershell
npm test -- --test-name-pattern="root layout|indexable|sitemap|unknown product"
```

Expected: all four tests pass.

- [ ] **Step 8: Commit metadata and sitemap fixes**

```powershell
git add -- lib/seo.js app
git commit -m "fix: add self referencing canonicals"
```

### Task 5: Fix the Mobile Filter Cascade

**Files:**
- Modify: `app/globals.css`
- Modify: `components/CategoryPage.js`
- Modify: `app/shop/page.js`
- Test: `tests/site-source.test.mjs`

- [ ] **Step 1: Add the failing CSS ordering test**

Append:

```js
test('mobile filter base style precedes the mobile visible override', () => {
  const css = read('app/globals.css');
  const baseRule = '.mobile-filter-toggle{display:none;';
  const mobileRule = '@media(max-width:768px){';
  const mobileDisplay = '.mobile-filter-toggle{display:flex}';
  assert.ok(css.indexOf(baseRule) >= 0);
  assert.ok(css.indexOf(mobileRule) > css.indexOf(baseRule));
  assert.ok(css.indexOf(mobileDisplay, css.indexOf(mobileRule)) > css.indexOf(mobileRule));
  assert.equal(css.indexOf(baseRule, css.indexOf(mobileRule)), -1);
});
```

- [ ] **Step 2: Run and confirm the CSS test fails**

Run:

```powershell
npm test -- --test-name-pattern="mobile filter"
```

Expected: failure because the later `display:none` base rule overrides the mobile rule.

- [ ] **Step 3: Move the base rule and expose button state**

Move:

```css
.mobile-filter-toggle{display:none;align-items:center;gap:8px;width:100%;padding:12px 16px;background:var(--white);border:1px solid var(--warm-beige);border-radius:var(--radius-sm);font-size:.85rem;font-weight:600;color:var(--deep-brown);margin-bottom:16px;cursor:pointer}
```

to immediately before `/* Responsive */`. Keep the existing mobile rule inside `@media(max-width:768px)`.

Give the shop and category buttons stable accessible state:

```jsx
<button
  className="mobile-filter-toggle"
  type="button"
  aria-expanded={mobileFilterOpen}
  aria-controls="shop-filters"
  onClick={() => setMobileFilterOpen((open) => !open)}
>
```

Give each matching aside:

```jsx
<aside id="shop-filters" className={`shop-sidebar ${mobileFilterOpen ? 'mobile-open' : ''}`}>
```

- [ ] **Step 4: Run the mobile source test**

Run:

```powershell
npm test -- --test-name-pattern="mobile filter"
```

Expected: pass.

- [ ] **Step 5: Commit the mobile fix**

```powershell
git add -- app/globals.css app/shop/page.js components/CategoryPage.js tests/site-source.test.mjs
git commit -m "fix: restore mobile shop filters"
```

### Task 6: Align Shipping and Policy Copy

**Files:**
- Create: `lib/shipping.mjs`
- Create: `tests/shipping.test.mjs`
- Modify: `app/cart/page.js`
- Modify: `app/checkout/page.js`
- Modify: `components/CartDrawer.js`
- Modify: `app/policies/refund/page.js`
- Modify: `app/policies/shipping/page.js`
- Modify: `app/policies/faq/page.js`
- Test: `tests/site-source.test.mjs`

- [ ] **Step 1: Write the failing shipping-boundary test**

Create `tests/shipping.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  calculateShipping,
  amountToFreeShipping,
} from '../lib/shipping.mjs';

test('standard shipping becomes free at exactly $75', () => {
  assert.equal(FREE_SHIPPING_THRESHOLD, 75);
  assert.equal(STANDARD_SHIPPING_COST, 7.99);
  assert.equal(calculateShipping(74.99), 7.99);
  assert.equal(calculateShipping(75), 0);
  assert.equal(calculateShipping(100), 0);
  assert.equal(amountToFreeShipping(74.99), 0.01);
  assert.equal(amountToFreeShipping(75), 0);
});
```

Append policy assertions to `tests/site-source.test.mjs`:

```js
test('return and shipping policies match the product boundary', () => {
  const refund = read('app/policies/refund/page.js');
  const shipping = read('app/policies/shipping/page.js');
  const faq = read('app/policies/faq/page.js');
  assert.match(refund, /7-day return policy/);
  assert.doesNotMatch(refund, /Consumable Products|opened wax|fragrance oils|dye blocks|additive packages/);
  assert.match(shipping, /Standard Shipping/);
  assert.doesNotMatch(shipping, /Express Shipping|Hazardous Materials|Hazmat|fragrance oils|certain waxes/);
  assert.doesNotMatch(faq, /Express takes|Overnight takes|food-grade|FDA-compliant|LFGB-certified|include everything you need/);
});
```

- [ ] **Step 2: Run and confirm the policy tests fail**

Run:

```powershell
npm test -- --test-name-pattern="shipping|return and shipping"
```

Expected: module-not-found for `lib/shipping.mjs` and policy-copy failures.

- [ ] **Step 3: Add the shared shipping helper**

Create `lib/shipping.mjs`:

```js
export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_COST = 7.99;

export function calculateShipping(subtotal) {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
}

export function amountToFreeShipping(subtotal) {
  return Math.max(0, Number((FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)));
}
```

In all three cart surfaces, import and use the helper:

```js
import {
  FREE_SHIPPING_THRESHOLD,
  calculateShipping,
  amountToFreeShipping,
} from '@/lib/shipping.mjs';

const shipping = calculateShipping(cartTotal);
const remainingForFreeShipping = amountToFreeShipping(cartTotal);
```

Use `remainingForFreeShipping` in messages and `FREE_SHIPPING_THRESHOLD` in progress calculations.

- [ ] **Step 4: Remove policy contradictions and unsupported product claims**

In `app/policies/refund/page.js`:

- keep the seven-calendar-day window;
- change the condition to `No residue, stains, odors, pour marks, deformation, or heat damage`;
- delete the `Consumable Products` final-sale item;
- keep unused/original-packaging requirements;
- retain the Colorado return address.

In `app/policies/shipping/page.js`:

- keep only the Standard Shipping row at 5-7 business days;
- keep `$7.99 under $75` and free standard shipping at `$75 or more`;
- remove Express/UPS wording from the PO Box section;
- replace carrier-specific tracking language with `the carrier shown in your shipping confirmation`;
- delete the Hazardous Materials section;
- renumber Contact as the final section.

In `app/policies/faq/page.js`, use:

```jsx
<p>Standard shipping takes 5-7 business days. Processing takes 1-2 business days separately. Total delivery time is processing time plus shipping time. See our <a href="/policies/shipping" style={{ color: 'var(--soft-pink-dark)' }}>Shipping Policy</a> for full details.</p>
```

Replace the mold-certification answer with:

```jsx
<p>Our molds are listed for candle-making use. Review the material and care details on each product page, and do not assume a mold is food-safe unless a documented certification is shown on that listing.</p>
```

Replace the starter-kit answer with:

```jsx
<p>Our starter kits combine the tools shown on each product page. Wax, fragrance oils, dyes, additives, and finished candles are not included. Always read our <a href="/policies/safety" style={{ color: 'var(--soft-pink-dark)' }}>Product Safety Warnings</a> before use.</p>
```

Set the updated date on refund, shipping, and FAQ to `July 28, 2026`.

- [ ] **Step 5: Run shipping and policy tests**

Run:

```powershell
npm test -- --test-name-pattern="shipping|return and shipping"
```

Expected: all shipping and policy tests pass.

- [ ] **Step 6: Commit policy alignment**

```powershell
git add -- lib/shipping.mjs tests/shipping.test.mjs tests/site-source.test.mjs app/cart/page.js app/checkout/page.js components/CartDrawer.js app/policies/refund/page.js app/policies/shipping/page.js app/policies/faq/page.js
git commit -m "fix: align storefront with shipping policies"
```

### Task 7: Add Production Runtime Verification

**Files:**
- Create: `scripts/verify-runtime.mjs`
- Modify: `tests/site-source.test.mjs`

- [ ] **Step 1: Create the runtime crawler**

Create `scripts/verify-runtime.mjs`:

```js
import fs from 'node:fs/promises';

const localOrigin = process.env.BASE_URL || 'http://127.0.0.1:4310';
const productionOrigin = 'https://candleatelier.com';
const products = JSON.parse(await fs.readFile(new URL('../public/products.json', import.meta.url), 'utf8'));
const staticRoutes = [
  '/', '/shop', '/shop/starter-kits', '/shop/molds', '/shop/tools',
  '/shop/workspace', '/shop/business', '/learn', '/community', '/about',
  '/policies/privacy', '/policies/terms', '/policies/refund',
  '/policies/shipping', '/policies/contact', '/policies/cookies',
  '/policies/accessibility', '/policies/safety', '/policies/faq',
];
const removedSlugs = [
  'diy-candle-making-kit-soy-candle-kits-making-for-k-773608',
  'silicone-mold-for-resin-large-rectangle-tea-plate--184026',
  '160pcs-11x6mm-silicone-earring-backs-with-pad-repl-834269',
  'silicone-bait-mat-for-craft-workspace-633449',
  'toolour-silicone-soldering-mat-heat-resistant-elec-250138',
  'sunshine-ss-004f-heat-insulation-silicone-pad-extr-056063',
  'premium-diy-candle-making-kit-200ft-candle-wick-wi-763891',
  'wax-candle-holder-stand-for-candle-making-801465',
  '200ml-empty-candle-jars-for-making-7oz-small-glass-478180',
  'succebuy-5-drawer-metal-tool-box-red-black-portabl-313251',
  'succebuy-metal-tool-box-2-tier-3-tray-portable-fol-663614',
  'rolling-tool-chest-with-6-drawers-detachable-top-t-624995',
  'succebuy-18in-metal-tool-box-3-tier-5-tray-portabl-721799',
  'succebuy-8-6in-3-drawers-metal-tool-box-portable-t-755634',
  'succebuy-20in-3-drawer-metal-tool-box-black-red-to-505482',
  '12-inch-portable-abs-plastic-tool-box-with-handle--464994',
  'aluminum-truck-bed-tool-box-30-39-48-in-diamond-pl-958840',
  'succebuy-20-5in-metal-tool-box-portable-4-drawers--573418',
  'portable-multifunction-hardware-tool-box-lightweig-235646',
  '4-tier-multi-functional-fishing-handheld-storage-b-353308',
];

function canonicalFrom(html) {
  return html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
}

for (const route of [...staticRoutes, ...products.map(({ slug }) => `/product/${slug}`)]) {
  const response = await fetch(`${localOrigin}${route}`);
  if (response.status !== 200) throw new Error(`${route} returned ${response.status}`);
  const html = await response.text();
  const expectedCanonical = route === '/' ? productionOrigin : `${productionOrigin}${route}`;
  const actualCanonical = canonicalFrom(html);
  if (actualCanonical !== expectedCanonical) {
    throw new Error(`${route} canonical ${actualCanonical} !== ${expectedCanonical}`);
  }
}

for (const slug of removedSlugs) {
  const response = await fetch(`${localOrigin}/product/${slug}`, { redirect: 'manual' });
  if (response.status !== 404) throw new Error(`${slug} returned ${response.status}, expected 404`);
}

const sitemapResponse = await fetch(`${localOrigin}/sitemap.xml`);
if (sitemapResponse.status !== 200) throw new Error(`sitemap returned ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (locations.length !== 94) throw new Error(`sitemap contains ${locations.length} URLs, expected 94`);
for (const route of ['/cart', '/checkout', '/order-confirmation', '/account/']) {
  if (locations.some((location) => location.includes(route))) throw new Error(`sitemap contains noindex route ${route}`);
}

console.log(`Runtime verification passed: ${staticRoutes.length + products.length} pages, ${removedSlugs.length} removed slugs, ${locations.length} sitemap URLs`);
```

- [ ] **Step 2: Run the complete source suite**

Run:

```powershell
npm test
```

Expected: all tests pass with no skipped tests.

- [ ] **Step 3: Run a clean production build**

Run:

```powershell
npm run build
```

Expected: build exits 0 and generates all retained product routes.

- [ ] **Step 4: Start an isolated production server and crawl it**

Run in PowerShell:

```powershell
$node = (Get-Command node).Source
$nextCli = 'E:\web\web26\node_modules\next\dist\bin\next'
$server = Start-Process -FilePath $node -ArgumentList @($nextCli,'start','-p','4310') -WorkingDirectory 'E:\web\web26' -WindowStyle Hidden -PassThru
try {
  $ready = $false
  for ($attempt = 0; $attempt -lt 30; $attempt++) {
    try {
      $response = Invoke-WebRequest -Uri 'http://127.0.0.1:4310' -UseBasicParsing -TimeoutSec 2
      if ($response.StatusCode -eq 200) { $ready = $true; break }
    } catch {}
    Start-Sleep -Seconds 1
  }
  if (-not $ready) { throw 'Production server did not become ready' }
  $env:BASE_URL = 'http://127.0.0.1:4310'
  npm run verify:runtime
} finally {
  if ($server -and -not $server.HasExited) { Stop-Process -Id $server.Id }
  Remove-Item Env:BASE_URL -ErrorAction SilentlyContinue
}
```

Expected:

```text
Runtime verification passed: 94 pages, 20 removed slugs, 94 sitemap URLs
```

- [ ] **Step 5: Verify the mobile interaction in a browser**

At a 390 × 844 viewport:

1. open `/shop`;
2. confirm `Filters & Sort` is visible;
3. confirm `#shop-filters` is hidden initially;
4. activate the button and confirm the aside is visible and `aria-expanded="true"`;
5. activate the button again and confirm the aside is hidden;
6. repeat on `/shop/molds`;
7. capture one screenshot showing the open filter state.

Expected: both shop views toggle without horizontal overflow and desktop layout remains unchanged at 1280 px.

- [ ] **Step 6: Commit runtime verification**

```powershell
git add -- scripts/verify-runtime.mjs tests/site-source.test.mjs
git commit -m "test: verify production catalog routes"
```

### Task 8: Update the Handover and Run Final Verification

**Files:**
- Modify: `HANDOVER.md`

- [ ] **Step 1: Record the shipped state**

Update `HANDOVER.md` with:

```markdown
## 2026-07-28 Catalog / SEO / Mobile Cleanup

- Catalog: 75 active products
  - starter-kits: 2
  - molds: 22
  - tools: 22
  - workspace: 5
  - business: 24
- Removed: CA-027, CA-031, CA-033, CA-035, CA-037, CA-038, CA-051, CA-054, CA-061, CA-086 through CA-096
- Product claims: no synthetic ratings, reviews, sale prices, variants, badges, or 30-day guarantees
- Returns: 7 days for eligible unused items in original packaging
- Shipping: Standard Shipping only; free at a subtotal of $75 or more
- Canonicals: 19 static indexable routes and all 75 product routes self-reference
- Sitemap: 94 indexable URLs; cart, checkout, order confirmation, and account routes excluded
- Mobile filters: visible and toggleable at widths up to 768 px

Verification:

    npm test
    npm run build
    npm run verify:runtime
```

- [ ] **Step 2: Run fresh final checks**

Run:

```powershell
npm test
npm run build
git diff --check
git status --short
```

Expected:

- all Node tests pass;
- production build exits 0;
- `git diff --check` produces no output;
- only intended implementation and generated plan files are pending.

- [ ] **Step 3: Commit the handover**

```powershell
git add -- HANDOVER.md docs/superpowers/plans/2026-07-28-catalog-seo-mobile-cleanup.md
git commit -m "docs: update launch readiness handover"
```

- [ ] **Step 4: Report evidence**

Report:

- final product and category counts;
- all removed IDs and their 404 result;
- 94 successful canonical checks;
- 94 sitemap URLs;
- passing mobile filter interaction;
- exact test/build commands and their fresh results;
- any remaining launch risks that were explicitly out of scope.
