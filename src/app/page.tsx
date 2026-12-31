"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import photoProducts from "@/data/photo-products.json";

const defaultBrands = ["Toyota", "Mitsubishi", "Komatsu", "Nissan", "TCM", "Linde"];

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Product = {
  name: string;
  sku: string;
  brand: string;
  model: string;
  price: string;
  tag: string;
  icon: string;
  image?: string;
};

const products: Product[] = [
  { name: "Toyota 4Y Fuel Supply Pump", sku: "TY-4Y-FSP", brand: "Toyota", model: "5FD / 7FD", price: "$186.00", tag: "OEM Compatible", icon: "pump" },
  { name: "Mitsubishi S4S Injection Pump", sku: "MI-S4S-IP", brand: "Mitsubishi", model: "S4S / FD20", price: "$342.00", tag: "Rebuilt", icon: "filter" },
  { name: "Komatsu 4D94 Fuel Pump", sku: "KO-4D94-FP", brand: "Komatsu", model: "4D94 / FG25", price: "$265.00", tag: "Fast shipping", icon: "pump" },
  { name: "Nissan H20-II Supply Pump", sku: "NI-H20-SP", brand: "Nissan", model: "H20-II", price: "$198.00", tag: "OEM Compatible", icon: "filter" },
  { name: "TCM K15 Fuel Injection Pump", sku: "TC-K15-IP", brand: "TCM", model: "K15 / FG20", price: "$224.00", tag: "New", icon: "pump" },
  { name: "Toyota 1DZ Feed Pump", sku: "TY-1DZ-FP", brand: "Toyota", model: "1DZ / 7FD", price: "$154.00", tag: "OEM Compatible", icon: "filter" },
  { name: "Part 32630-23330-71", sku: "32630-23330-71", brand: "Part", model: "32630-23330-71", price: "Ask for quote", tag: "Product photo", icon: "pump", image: "/products/TOYOTA/32630-23330-71.jpg" },
  ...(photoProducts as Product[]),
];

const brands = Array.from(new Set([...defaultBrands, ...products.map((product) => product.brand)]));

function PumpIllustration({ type = "pump" }: { type?: string }) {
  return (
    <svg viewBox="0 0 260 210" aria-hidden="true" className="product-art">
      <defs>
        <linearGradient id="metal" x1="0" x2="1">
          <stop stopColor="#adb6bc" />
          <stop offset=".45" stopColor="#eef1f2" />
          <stop offset="1" stopColor="#89939a" />
        </linearGradient>
        <linearGradient id="dark" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#39434a" />
          <stop offset="1" stopColor="#171d21" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="177" rx="82" ry="12" fill="#dfe4e6" />
      {type === "filter" ? (
        <>
          <rect x="62" y="46" width="136" height="112" rx="18" fill="url(#dark)" />
          <rect x="82" y="58" width="96" height="88" rx="10" fill="url(#metal)" />
          {[91, 112, 133, 154].map((x) => (
            <g key={x}><rect x={x} y="68" width="10" height="68" rx="5" fill="#77858c" /><circle cx={x + 5} cy="76" r="3" fill="#cfd6d9" /></g>
          ))}
          <rect x="94" y="30" width="72" height="23" rx="8" fill="#252d32" />
          <rect x="104" y="22" width="52" height="14" rx="7" fill="url(#metal)" />
        </>
      ) : (
        <>
          <rect x="69" y="52" width="122" height="104" rx="24" fill="url(#dark)" />
          <circle cx="130" cy="104" r="43" fill="url(#metal)" />
          <circle cx="130" cy="104" r="29" fill="#30383d" />
          <circle cx="130" cy="104" r="9" fill="#d99a42" />
          <rect x="113" y="31" width="34" height="29" rx="8" fill="url(#metal)" />
          <rect x="43" y="83" width="43" height="18" rx="8" fill="url(#metal)" />
          <rect x="174" y="83" width="46" height="18" rx="8" fill="url(#metal)" />
          {[79, 181].map((x) => <circle key={x} cx={x} cy="50" r="8" fill="#6d777c" />)}
          <rect x="101" y="146" width="58" height="19" rx="7" fill="#252d32" />
        </>
      )}
    </svg>
  );
}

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
            <a href="#brands">Brands</a>
            <a href="#support">Support</a>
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
            <h1>Reliable fuel pumps.<br /><em>Ready to ship.</em></h1>
            <p>Quality fuel system parts for major forklift brands, backed by expert fitment support and worldwide delivery.</p>
            <div className="hero-actions">
              <a className="primary" href="#parts">Browse fuel pumps <span>→</span></a>
              <button className="secondary" onClick={() => openQuote()}>Parts identification <span>?</span></button>
            </div>
            <div className="trust-row">
              <span><b>24h</b> Quote response</span>
              <span><b>50+</b> Markets served</span>
              <span><b>1 year</b> Warranty</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Fuel pump product illustration">
            <div className="technical-ring ring-one" />
            <div className="technical-ring ring-two" />
            <div className="hero-pump"><PumpIllustration /></div>
            <div className="status-card"><span className="status-dot" /><div><small>In stock</small><strong>Ships in 24–48h</strong></div></div>
            <div className="sku-card"><small>Popular fitment</small><strong>Toyota · 4Y</strong></div>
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

      <section className="catalog shell" id="parts">
        <div className="section-heading">
          <div><span className="kicker">Product catalog</span><h2>Fuel pumps & supply pumps</h2></div>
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
                {product.image ? (
                  <Image
                    alt={`${product.name} product photo`}
                    className="catalog-photo"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                    src={`${publicBasePath}${product.image}`}
                    unoptimized
                  />
                ) : (
                  <PumpIllustration type={product.icon} />
                )}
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
        <div className="support-card">
          <span className="support-number">01</span>
          <div className="support-icon">✓</div>
          <h3>Verified fitment</h3>
          <p>Match by engine, chassis, and OE number to avoid costly downtime.</p>
        </div>
        <div className="support-card">
          <span className="support-number">02</span>
          <div className="support-icon">↗</div>
          <h3>Worldwide dispatch</h3>
          <p>Fast export packing and dependable international shipping options.</p>
        </div>
        <div className="support-card">
          <span className="support-number">03</span>
          <div className="support-icon">◎</div>
          <h3>Technical support</h3>
          <p>Talk to a parts specialist before you order for the right specification.</p>
        </div>
      </section>

      <footer id="about">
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
