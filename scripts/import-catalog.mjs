import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const ROOT = process.cwd();
const DATA_OUT = path.join(ROOT, "src", "data", "catalog.json");
const IMG_ROOT = path.join(ROOT, "public", "images");
const PROD_IMG_DIR = path.join(IMG_ROOT, "products");
fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
fs.mkdirSync(PROD_IMG_DIR, { recursive: true });

const ARTIFACT_DIR =
  "C:\\Users\\PC\\.t3\\userdata\\providers\\antigravity\\86cd773f9c8b6ffcdbcce9a664e34d1bdfc309ba5237faa8544cc56478a3834c\\antigravity-acp\\brain\\499cd9d2-e3f7-410b-8e01-e935156a8fe1";

function parseJsonSafe(val, fallback) {
  if (!val) return fallback;
  if (typeof val !== "string") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function stripHtml(html) {
  if (!html) return "";
  return String(html)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function safeWebpName(url) {
  const u = new URL(url);
  const base = path
    .basename(u.pathname, path.extname(u.pathname))
    .replace(/[^a-zA-Z0-9_-]/g, "");
  const hash = crypto.createHash("sha1").update(url).digest("hex").slice(0, 8);
  const stem = base ? `${base.slice(0, 36)}-${hash}` : hash;
  return `${stem}.webp`;
}

async function fetchBufferWithRetry(url, attempts = 3) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  throw lastErr;
}

async function fetchPageProps(pageNum) {
  const res = await fetch(`https://waxkiss.mn/products?page=${pageNum}`, {
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`Page ${pageNum} HTTP ${res.status}`);
  const html = await res.text();
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error(`No __NEXT_DATA__ on page ${pageNum}`);
  return JSON.parse(m[1]).props.pageProps;
}

// Classify every product into one of WAXKISS's 6 core storefront groups
function classifyBeautyGroup(raw, categoryById) {
  const catId = raw.category_id;
  const cat = categoryById.get(catId);
  const parentId = cat?.parent_id || catId;
  const nameLower = `${raw.name || ""} ${cat?.name || ""}`.toLowerCase();

  // Wax Kit explicit group (category 177682 or kit/багц within wax)
  if (
    catId === 177682 ||
    (parentId === 151181 && /(wax\s*kit|багц|set|ком\b|иж\s*бүрэн)/i.test(nameLower))
  ) {
    return "wax-kits";
  }
  if (parentId === 151181 || catId === 151181) return "wax";
  if (parentId === 154442 || catId === 154442) return "press-on-nails";
  if (parentId === 151180 || catId === 151180) return "manicure-pedicure";
  if (parentId === 151177 || catId === 151177) return "lash-brow";
  if (parentId === 153707 || catId === 153707) return "makeup";

  // Fallback by keyword if uncategorized
  if (/(вакс|wax|халаагч|heater|strip|roll)/i.test(nameLower)) {
    return /(багц|kit|set)/i.test(nameLower) ? "wax-kits" : "wax";
  }
  if (/(хиймэл хумс|press.?on|uv.*наалт|almond|coffin|ballerina|oval)/i.test(nameLower)) {
    return "press-on-nails";
  }
  if (/(гель|gel|лак|маникюр|педикюр|хумс|nail|canni|poly)/i.test(nameLower)) {
    return "manicure-pedicure";
  }
  if (/(сормуус|хөмсөг|lash|brow|цавуу)/i.test(nameLower)) {
    return "lash-brow";
  }
  return "makeup";
}

function classifyWaxSubtype(raw, catName) {
  const s = `${raw.name || ""} ${catName || ""}`.toLowerCase();
  if (raw.category_id === 177682 || /(kit|багц|set)/i.test(s)) return "wax-kit";
  if (raw.category_id === 151594 || /(heater|халаагч|аппарат|warmer)/i.test(s)) return "heater";
  if (raw.category_id === 151371 || /(hard\s*wax|хатуу\s*вакс|үрэл|bean|bear)/i.test(s)) return "hard-wax";
  if (raw.category_id === 151367 || /(roll|картриж|өнхрүүш)/i.test(s)) return "roll-on";
  if (raw.category_id === 151370 || /(sugar|натурал|чихэр)/i.test(s)) return "sugar-wax";
  if (/(pre|post|өмнөх|дараах|тос|oil|lotion|лосьон|спрей|spray|цэвэрлэгч|cleaner)/i.test(s)) return "pre-post-care";
  return "wax-care";
}

async function convertLocalCampaignAssets() {
  const pairs = [
    ["waxkiss_hero_campaign_1796890560463.jpg", "hero-campaign.webp", 1600, 84],
    ["waxkiss_wax_ritual_1796890608146.jpg", "wax-ritual.webp", 1200, 82],
    ["waxkiss_nail_lash_1796890624443.jpg", "nail-lash.webp", 1200, 82],
  ];
  for (const [srcName, dstName, width, quality] of pairs) {
    const src = path.join(ARTIFACT_DIR, srcName);
    const dst = path.join(IMG_ROOT, dstName);
    if (fs.existsSync(src)) {
      await sharp(src)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 4 })
        .toFile(dst);
      console.log(`Converted campaign asset -> ${dstName} (${Math.round(fs.statSync(dst).size / 1024)}KB)`);
    }
  }
}

async function main() {
  console.log("1. Fetching page 1 and shop metadata from waxkiss.mn...");
  const p1 = await fetchPageProps(1);
  const totalCount = Number(p1.totalCount || 0);
  const perPage = p1.products.length || 24;
  const totalPages = Math.max(1, Math.ceil(totalCount / perPage));
  console.log(`Total products reported: ${totalCount}, perPage: ${perPage}, pages: ${totalPages}`);

  const allRawProducts = [...p1.products];
  const pages = Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
  // Fetch remaining pages in small parallel batches
  for (let i = 0; i < pages.length; i += 4) {
    const batch = pages.slice(i, i + 4);
    const results = await Promise.all(batch.map((pg) => fetchPageProps(pg)));
    for (const res of results) {
      if (Array.isArray(res.products)) allRawProducts.push(...res.products);
    }
    console.log(`Fetched pages up to ${batch[batch.length - 1]}/${totalPages} (${allRawProducts.length} raw rows)`);
  }

  // Deduplicate products by id
  const byId = new Map();
  for (const p of allRawProducts) {
    if (p && p.id && !byId.has(p.id)) {
      byId.set(p.id, p);
    }
  }
  const uniqueRaw = [...byId.values()];
  console.log(`Unique products extracted: ${uniqueRaw.length}`);

  // Fetch videos and banners from Zochil v3 API
  const [vidRes, banRes] = await Promise.all([
    fetch("https://api.zochil.io/v3/storefront/product-videos/list/?shop_id=19395")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .catch(() => ({ data: [] })),
    fetch("https://api.zochil.io/v3/storefront/banners/19395")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .catch(() => ({ data: [] })),
  ]);

  const rawShop = p1.shop || p1.currentShop;
  const rawCategories = p1.categories || [];
  const rawBrands = p1.brands || [];
  const bestsellerIds = (p1.bestsellerIds || []).map((id) => Number(id));

  // Build flat category map
  const categoryById = new Map();
  for (const cat of rawCategories) {
    categoryById.set(cat.id, cat);
    for (const ch of cat.children || []) {
      categoryById.set(ch.id, ch);
    }
  }

  // Normalize products
  const brandById = new Map(rawBrands.map((b) => [b.id, b.name]));
  const remoteUrls = new Set();
  if (rawShop.logo) remoteUrls.add(rawShop.logo);
  for (const b of banRes.data || []) {
    if (b.image) remoteUrls.add(b.image);
  }
  for (const cat of rawCategories) {
    if (cat.image) remoteUrls.add(cat.image);
    for (const ch of cat.children || []) {
      if (ch.image) remoteUrls.add(ch.image);
    }
  }
  for (const br of rawBrands) {
    if (br.image) remoteUrls.add(br.image);
  }

  const products = uniqueRaw.map((raw) => {
    const imgsRaw = parseJsonSafe(raw.images, []);
    const images = [];
    if (Array.isArray(imgsRaw)) {
      for (const item of imgsRaw) {
        const u = typeof item === "string" ? item : item?.url;
        if (u && typeof u === "string" && u.startsWith("http")) {
          images.push(u);
          remoteUrls.add(u);
        }
      }
    }
    if (raw.image && typeof raw.image === "string" && raw.image.startsWith("http") && !images.includes(raw.image)) {
      images.unshift(raw.image);
      remoteUrls.add(raw.image);
    }

    const price = raw.price != null ? Math.round(Number(raw.price)) : null;
    const rawSale = raw.sale_price != null ? Math.round(Number(raw.sale_price)) : null;
    const salePrice = rawSale && price && rawSale > 0 && rawSale < price ? rawSale : null;

    const cat = categoryById.get(raw.category_id);
    const parentCat = cat?.parent_id ? categoryById.get(cat.parent_id) : cat;
    const beautyGroup = classifyBeautyGroup(raw, categoryById);
    const waxSubtype = beautyGroup === "wax" || beautyGroup === "wax-kits"
      ? classifyWaxSubtype(raw, cat?.name || "")
      : null;

    const rawOptions = parseJsonSafe(raw.options, []);
    const variants = Array.isArray(raw.variants)
      ? raw.variants.map((v) => ({
          id: v.id,
          label: v.name || v.title || v.option_value || "",
          price: v.price != null ? Math.round(Number(v.price)) : price,
          salePrice: v.sale_price != null && Number(v.sale_price) > 0 ? Math.round(Number(v.sale_price)) : null,
          stock: typeof v.stock === "number" ? v.stock : null,
        }))
      : [];

    const stockNum = typeof raw.stock === "number" ? raw.stock : Number(raw.stock ?? 0);

    return {
      id: Number(raw.id),
      name: String(raw.name || "").trim(),
      sku: String(raw.sku || "").trim(),
      price,
      salePrice,
      stock: Number.isFinite(stockNum) ? stockNum : 0,
      inStock: stockNum > 0,
      featured: Boolean(raw.featured),
      isBestseller: bestsellerIds.includes(Number(raw.id)),
      categoryId: raw.category_id ? Number(raw.category_id) : null,
      categoryName: cat?.name || "",
      parentCategoryId: parentCat?.id ? Number(parentCat.id) : null,
      parentCategoryName: parentCat?.name || "",
      beautyGroup,
      waxSubtype,
      brandId: raw.brand_id ? Number(raw.brand_id) : null,
      brandName: raw.brand_id ? brandById.get(raw.brand_id) || "" : "",
      thumbnail: images[0] || "",
      hoverImage: images[1] || "",
      images,
      description: stripHtml(raw.description || ""),
      videoUrl: raw.product_video_url || null,
      options: Array.isArray(rawOptions) ? rawOptions : [],
      variants,
      createdAt: raw.created_at || "",
      sourceUrl: `https://waxkiss.mn/products/${raw.id}`,
    };
  });

  // Collect videos from API + any product with videoUrl
  const videoMap = new Map();
  for (const v of vidRes.data || []) {
    const imgs = parseJsonSafe(v.images, []);
    const thumb = Array.isArray(imgs) && imgs[0]?.url ? imgs[0].url : "";
    if (thumb) remoteUrls.add(thumb);
    if (v.product_video_url) {
      videoMap.set(Number(v.id), {
        productId: Number(v.id),
        title: String(v.name || "").trim(),
        videoUrl: String(v.product_video_url).trim(),
        thumbnail: thumb,
        categoryId: v.category_id ? Number(v.category_id) : null,
      });
    }
  }
  for (const p of products) {
    if (p.videoUrl && !videoMap.has(p.id)) {
      videoMap.set(p.id, {
        productId: p.id,
        title: p.name,
        videoUrl: p.videoUrl,
        thumbnail: p.thumbnail,
        categoryId: p.categoryId,
      });
    }
  }

  console.log(`2. Converting 3 campaign assets + ${remoteUrls.size} remote Zochil images to WebP...`);
  await convertLocalCampaignAssets();

  const urlList = [...remoteUrls];
  const urlToLocal = new Map();
  let origBytes = 0;
  let webpBytes = 0;
  let ok = 0;
  let fail = 0;
  let idx = 0;

  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= urlList.length) break;
      const url = urlList[i];
      const isLogo = url === rawShop.logo;
      const fileName = isLogo ? "waxkiss-logo.webp" : safeWebpName(url);
      const outPath = isLogo ? path.join(IMG_ROOT, fileName) : path.join(PROD_IMG_DIR, fileName);
      const publicPath = isLogo ? `/images/${fileName}` : `/images/products/${fileName}`;

      try {
        if (fs.existsSync(outPath) && fs.statSync(outPath).size > 200) {
          webpBytes += fs.statSync(outPath).size;
          urlToLocal.set(url, publicPath);
          ok++;
        } else {
          const buf = await fetchBufferWithRetry(url);
          origBytes += buf.length;
          const width = isLogo ? 256 : 780;
          const quality = isLogo ? 85 : 75;
          const outBuf = await sharp(buf)
            .rotate()
            .resize({ width, withoutEnlargement: true })
            .webp({ quality, effort: 4 })
            .toBuffer();
          fs.writeFileSync(outPath, outBuf);
          webpBytes += outBuf.length;
          urlToLocal.set(url, publicPath);
          ok++;
        }
      } catch (err) {
        fail++;
        console.error(`IMG FAIL ${url}: ${err.message}`);
      }

      if ((ok + fail) % 100 === 0 || ok + fail === urlList.length) {
        console.log(`Images progress: ${ok + fail}/${urlList.length} (ok=${ok}, fail=${fail})`);
      }
    }
  }

  await Promise.all(Array.from({ length: 14 }, () => worker()));

  const mapUrl = (u) => (u && urlToLocal.has(u) ? urlToLocal.get(u) : u || "");

  const catalog = {
    importedAt: new Date().toISOString(),
    source: "https://waxkiss.mn/",
    shop: {
      id: Number(rawShop.id),
      name: rawShop.name || "WAXKISS",
      logo: mapUrl(rawShop.logo),
      description: String(rawShop.description || "").trim(),
      phone: String(rawShop.phone || "77006620").trim(),
      email: String(rawShop.email || "Royalcosmeticsmn@gmail.com").trim(),
      address: String(rawShop.address || "PEACE MALL shopping center 1 давхарт 101 тоот.").trim(),
      facebookUrl: "https://www.facebook.com/waxkissmongolia",
      instagramUrl: "https://www.instagram.com/wax_center_mongolia/",
      deliveryRule: String(rawShop.delivery_rule || "").trim(),
      paymentRule: String(rawShop.payment_rule || "").trim(),
      deliveryTimeframe: "Захиалга баталгаажсанаас хойш 24–72 цагийн дотор хүргэнэ.",
      deliveryZones: (rawShop.delivery_options || []).map((opt) => ({
        id: String(opt.id),
        title: String(opt.delivery_title || "").trim(),
        description: String(opt.delivery_description || "").trim(),
        fee: Math.round(Number(opt.delivery_price || 0)),
        freeThreshold: opt.delivery_price_limit ? Math.round(Number(opt.delivery_price_limit)) : null,
        isCountryside: Boolean(opt.delivery_is_countryside),
      })),
    },
    categories: rawCategories.map((c) => ({
      id: Number(c.id),
      name: String(c.name || "").trim(),
      productCount: Number(c.product_count || 0),
      image: mapUrl(c.image),
      children: (c.children || []).map((ch) => ({
        id: Number(ch.id),
        name: String(ch.name || "").trim(),
        parentId: Number(c.id),
        productCount: Number(ch.product_count || 0),
        image: mapUrl(ch.image),
      })),
    })),
    brands: rawBrands.map((b) => ({
      id: Number(b.id),
      name: String(b.name || "").trim(),
      productCount: Number(b.product_count || 0),
      image: mapUrl(b.image),
    })),
    banners: (banRes.data || []).map((b) => ({
      id: Number(b.id),
      title: String(b.title || "").trim(),
      image: mapUrl(b.image),
      url: String(b.url || "").trim(),
    })),
    videos: [...videoMap.values()].map((v) => ({
      ...v,
      thumbnail: mapUrl(v.thumbnail),
    })),
    bestsellerIds,
    products: products.map((p) => ({
      ...p,
      thumbnail: mapUrl(p.thumbnail),
      hoverImage: mapUrl(p.hoverImage),
      images: p.images.map(mapUrl),
    })),
  };

  fs.writeFileSync(DATA_OUT, JSON.stringify(catalog, null, 2) + "\n", "utf8");

  const groupCounts = {};
  for (const p of catalog.products) {
    groupCounts[p.beautyGroup] = (groupCounts[p.beautyGroup] || 0) + 1;
  }
  const onSaleCount = catalog.products.filter((p) => p.salePrice !== null).length;

  console.log("=== IMPORT SUMMARY ===");
  console.log({
    products: catalog.products.length,
    onSaleCount,
    bestsellers: catalog.bestsellerIds.length,
    categories: catalog.categories.length,
    brands: catalog.brands.length,
    videos: catalog.videos.length,
    groupCounts,
    imagesConverted: ok,
    imagesFailed: fail,
    originalMB: +(origBytes / 1024 / 1024).toFixed(2),
    webpMB: +(webpBytes / 1024 / 1024).toFixed(2),
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
