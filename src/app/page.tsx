"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import photoProducts from "@/data/photo-products.json";

const defaultBrands = ["Toyota", "Mitsubishi", "Komatsu", "Nissan", "TCM"];

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Product = {
  name: string;
  sku: string;
  brand: string;
  model: string;
  price: string;
  tag: string;
  icon: string;
  image: string;
};

const products: Product[] = [
  { name: "Part 32630-23330-71", sku: "32630-23330-71", brand: "Part", model: "32630-23330-71", price: "Ask for quote", tag: "Product photo", icon: "pump", image: "/products/TOYOTA/32630-23330-71.jpg" },
  ...(photoProducts as Product[]),
];

const brands = Array.from(new Set([...defaultBrands, ...products.map((product) => product.brand)]));

const categories = Array.from(new Set((photoProducts as Product[]).map((item) => item.brand)))
  .sort((a, b) => defaultBrands.indexOf(a) - defaultBrands.indexOf(b))
  .map((brand) => {
    const items = (photoProducts as Product[]).filter((item) => item.brand === brand);
    return { brand, count: items.length, image: items[0]?.image ?? "" };
  });

export default function Home() {
  const [activeBrand, setActiveBrand] = useState("All");
  const [query, setQuery] = useState("");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesBrand = activeBrand === "All" || product.brand === activeBrand;
    const haystack = `${product.name} ${product.sku} ${product.model}`.toLowerCase();
    return matchesBrand && haystack.includes(query.toLowerCase());
  }), [activeBrand, query]);

  function openQuote(product = "") {
    setSelectedProduct(product);
    setSubmitted(false);
    setQuoteOpen(true);
  }

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <header className="topbar">
        <div className="shell topbar-inner">
          <a className="brand" href="#" aria-label="Forklift Parts home">
            <span className="brand-mark"><span /></span>
            <span><strong>FORKLIFT</strong><small>PARTS SUPPLY</small></span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#parts">Parts</a>
            <a href="#categories">Categories</a>
            <a href="#brands">Brands</a>
            <a href="#support">Why us</a>
            <a href="#about">About</a>
          </nav>
          <button className="quote-button" onClick={() => openQuote()}>Request a Quote <span>→</span></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="shell hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Global forklift parts specialist</div>
            <h1>Transmission Charging Pump<br /><em>Ready to ship.</em></h1>
            <p>Quality fuel system parts for major forklift brands, backed by expert fitment support and worldwide delivery.</p>
            <div className="hero-actions">
              <a className="primary" href="#parts">Browse Transmission Charging Pumps <span>→</span></a>
              <button className="secondary" onClick={() => openQuote()}>Parts identification <span>?</span></button>
            </div>
          </div>
          <div className="hero-visual" aria-label="Transmission charging pump product photos">
            <div className="technical-ring ring-one" />
            <div className="technical-ring ring-two" />
            <div className="hero-pump">
              <Image
                alt="Transmission charging pumps 31340-40K00 and 32560-23330-71"
                className="hero-pump-photo"
                fill
                sizes="(max-width: 640px) 280px, 520px"
                src={`${publicBasePath}/hero-pumps.jpg`}
                unoptimized
              />
            </div>
            <div className="status-card"><span className="status-dot" /><div><small>In stock</small><strong>Ships in 24–48h</strong></div></div>
          </div>
        </div>
      </section>

      <section className="brands-strip" id="brands">
        <div className="shell">
          <p>Trusted parts for leading brands</p>
          <div className="brand-list">
            {brands.map((brand) => <button key={brand} onClick={() => { setActiveBrand(brand); document.getElementById("parts")?.scrollIntoView({ behavior: "smooth" }); }}>{brand}</button>)}
          </div>
        </div>
      </section>

      <section className="forklift-showcase" aria-label="Forklift application">
        <div className="shell forklift-showcase-inner">
          <div className="forklift-showcase-copy">
            <span className="kicker">Forklift application</span>
            <h2>Built for forklift<br /><em>transmission systems.</em></h2>
            <p>Hebei Zuke Machinery Parts Co., Ltd.</p>
          </div>
          <div className="forklift-showcase-image">
            <Image
              alt="Forklift with transmission charging pump"
              className="forklift-cutout"
              fill
              sizes="(max-width: 900px) 100vw, 58vw"
              src={`${publicBasePath}/forklift-transmission.webp`}
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="categories" id="categories">
        <div className="shell">
          <div className="section-heading">
            <div><span className="kicker">Product categories</span><h2>Shop by forklift brand</h2></div>
            <p className="section-sub">Find the right transmission charging pump quickly by your forklift brand.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <button key={category.brand} className="category-card" onClick={() => { setActiveBrand(category.brand); document.getElementById("parts")?.scrollIntoView({ behavior: "smooth" }); }}>
                <div className="category-image">
                  {category.image && (
                    <Image
                      alt={`${category.brand} parts`}
                      className="catalog-photo"
                      fill
                      sizes="(max-width: 640px) 50vw, 220px"
                      src={`${publicBasePath}${category.image}`}
                      unoptimized
                    />
                  )}
                </div>
                <div className="category-info">
                  <strong>{category.brand}</strong>
                  <small>{category.count} parts</small>
                  <span>View parts →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="catalog shell" id="parts">
        <div className="section-heading">
          <div><span className="kicker">Product catalog</span><h2>Transmission Charging Pumps</h2></div>
          <div className="search-box">
            <span>⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by part or model..." />
          </div>
        </div>
        <div className="filters" role="group" aria-label="Filter by brand">
          {["All", ...brands].map((brand) => (
            <button key={brand} className={activeBrand === brand ? "active" : ""} onClick={() => setActiveBrand(brand)}>{brand}</button>
          ))}
        </div>
        <div className="product-grid">
          {filtered.map((product) => (
            <article className="product-card" key={product.image ?? product.sku}>
              <div className="product-image">
                <span className="tag">{product.tag}</span>
                <Image
                  alt={`${product.name} product photo`}
                  className="catalog-photo"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                  src={`${publicBasePath}${product.image}`}
                  unoptimized
                />
              </div>
              <div className="product-info">
                <small>{product.brand} / {product.model}</small>
                <h3>{product.name}</h3>
                <div className="sku">SKU: {product.sku}</div>
                <div className="product-footer">
                  <div><small>{product.price === "Ask for quote" ? "Pricing" : "Starting from"}</small><strong>{product.price}</strong></div>
                  <button onClick={() => openQuote(product.name)}>Quote <span>→</span></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <div className="empty">No matching parts found. <button onClick={() => { setQuery(""); setActiveBrand("All"); }}>Clear filters</button></div>}
      </section>

      <section className="support shell" id="support">
        <div className="section-heading support-head">
          <div><span className="kicker">Why choose us</span><h2>Parts you can rely on</h2></div>
          <p className="section-sub">Quality parts, fast quoting and fitment support for forklift operators worldwide.</p>
        </div>
        <div className="support-grid">
          <div className="support-card">
            <span className="support-number">01</span>
            <div className="support-icon">✓</div>
            <h3>Quality tested</h3>
            <p>Every part is checked for fitment and reliability before it leaves our warehouse.</p>
          </div>
          <div className="support-card">
            <span className="support-number">02</span>
            <div className="support-icon">↗</div>
            <h3>Worldwide delivery</h3>
            <p>Export-ready packing and dependable shipping to forklift markets around the world.</p>
          </div>
          <div className="support-card">
            <span className="support-number">03</span>
            <div className="support-icon">◎</div>
            <h3>Fitment support</h3>
            <p>Confirm the right part by OE number, engine or forklift model before ordering.</p>
          </div>
          <div className="support-card">
            <span className="support-number">04</span>
            <div className="support-icon">⬢</div>
            <h3>Full brand coverage</h3>
            <p>Transmission charging pumps for Toyota, Mitsubishi, Komatsu, Nissan and TCM.</p>
          </div>
          <div className="support-card">
            <span className="support-number">05</span>
            <div className="support-icon">✦</div>
            <h3>Direct supplier</h3>
            <p>Work directly with Hebei Zuke Machinery Parts for clear pricing and fast quotes.</p>
          </div>
          <div className="support-card">
            <span className="support-number">06</span>
            <div className="support-icon">☎</div>
            <h3>Personal service</h3>
            <p>Reach our team by phone, WhatsApp or email for one-to-one parts assistance.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="shell">
          <div className="section-heading about-head">
            <div><span className="kicker">About us</span><h2>河北祖克机械配件有限公司</h2></div>
            <p className="section-sub">Hebei Zuke Machinery Parts Co., Ltd.</p>
          </div>
          <div className="about-grid">
            <div className="about-panel">
              <span className="about-label">公司简介</span>
              <p>本公司是集科研，开发，生产，销售于一体的机械公司，专注各种机械总成、机械配件，液压油泵，齿轮，油缸修理包，有色金属配件，油封、O型圈等各种机械密封件以及摩擦片等工程机械配件，并拥有先进的实验检测和生产设备，产品广泛用于工程机械、汽车、叉车、船舶等各种机械厂家配套。</p>
              <p>工厂坐落于河北省巨鹿县王虎寨工业区，依托本地成熟的机械密封产业链，开发液压传动及各种先进的工程机械配件生产工艺，公司坚持品质优先、型号齐全、现货供应的经营理念，可为客户提供标准件、非标定制、整套修理包配套服务。</p>
              <div className="about-slogan">诚信天下　合作共赢</div>
            </div>
            <div className="about-panel">
              <span className="about-label">Company profile</span>
              <p>Hebei Zuke Machinery Parts Co., Ltd. integrates research, development, production and sales. We specialize in mechanical assemblies and components, hydraulic oil pumps, gears, cylinder repair kits, non-ferrous metal parts, oil seals, O-rings and other mechanical seals, as well as friction plates and construction machinery parts. Equipped with advanced testing and production facilities, our products are widely supplied for construction machinery, automotive, forklift and marine manufacturers.</p>
              <p>Our factory is located in Wanghuzhai Industrial Zone, Julu County, Hebei Province. Leveraging the region&apos;s mature mechanical sealing industry chain, we develop hydraulic transmission solutions and advanced production processes for construction machinery parts. Upholding quality first, complete model coverage and ready stock, we supply standard parts, custom non-standard parts and complete repair kit packages.</p>
              <div className="about-slogan">Integrity worldwide, win-win cooperation</div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="shell footer-inner">
          <div className="brand footer-brand"><span className="brand-mark"><span /></span><span><strong>FORKLIFT</strong><small>PARTS SUPPLY</small></span></div>
          <div className="footer-contact">
            <strong>孙考亮</strong>
            <span>河北祖克机械配件有限公司</span>
            <small>HEBEI ZUKE MACHINERY PARTS CO., LTD.</small>
            <a href="tel:+8613700395955">Mobile: +86 13700395955</a>
            <a href="https://wa.me/8618906717114" target="_blank" rel="noreferrer">WeChat / WhatsApp: +86 18906717114</a>
            <a href="mailto:lihong65116398@163.com">Email: lihong65116398@163.com</a>
          </div>
          <button onClick={() => openQuote()}>Request a quote <span>→</span></button>
        </div>
      </footer>

      {quoteOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuoteOpen(false); }}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">
            <button className="modal-close" onClick={() => setQuoteOpen(false)} aria-label="Close">×</button>
            {submitted ? (
              <div className="success">
                <div>✓</div>
                <h2 id="quote-title">Quote request sent</h2>
                <p>Our parts team will review your details and respond within 24 hours.</p>
                <button onClick={() => setQuoteOpen(false)}>Done</button>
              </div>
            ) : (
              <>
                <span className="kicker">Parts inquiry</span>
                <h2 id="quote-title">Request a quote</h2>
                <p>Tell us what you need. Our team will verify fitment and availability.</p>
                <form onSubmit={submitQuote}>
                  <label>Product or part number<input required defaultValue={selectedProduct} placeholder="e.g. Toyota 4Y fuel pump" /></label>
                  <div className="form-row">
                    <label>Name<input required placeholder="Your name" /></label>
                    <label>Company<input placeholder="Company name" /></label>
                  </div>
                  <div className="form-row">
                    <label>Email<input required type="email" placeholder="name@company.com" /></label>
                    <label>Quantity<input required type="number" min="1" defaultValue="1" /></label>
                  </div>
                  <label>Delivery country<input required placeholder="Country" /></label>
                  <button className="submit" type="submit">Send request <span>→</span></button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
