import json
import os
import re
import subprocess
from urllib.parse import quote as urllib_quote
import fitz
from playwright.sync_api import sync_playwright

ROOT = r"c:\Users\ratho\OneDrive\Desktop\aavora global"
PUBLIC_DIR = os.path.join(ROOT, "public")
OUT_PDF = os.path.join(PUBLIC_DIR, "catalogues", "aavora-luxury-brass-export-catalogue.pdf")
RAW_PDF = os.path.join(ROOT, "catalogue_scripts", "_raw_luxury_brass.pdf")
TMP_HTML = os.path.join(ROOT, "catalogue_scripts", "_luxury_brass_catalog.html")

os.makedirs(os.path.dirname(OUT_PDF), exist_ok=True)
os.makedirs(os.path.dirname(TMP_HTML), exist_ok=True)


def load_brass_data():
    node_code = (
        "import('./src/data/brassCatalog.js').then(m => {"
        "  console.log(JSON.stringify({"
        "    baseInr: m.BRASS_BASE_RATE_INR,"
        "    baseUsd: m.BRASS_BASE_RATE_USD,"
        "    disclaimer: m.BRASS_PRICING_DISCLAIMER,"
        "    statues: m.BRASS_STATUES_ALL,"
        "    decor: m.BRASS_HOME_DECOR_ALL,"
        "    lighting: m.BRASS_LIGHTING_ALL,"
        "    kitchen: m.BRASS_KITCHENWARE_ALL,"
        "    hospitality: m.BRASS_HOSPITALITY_ALL,"
        "    hardware: m.BRASS_HARDWARE_ALL,"
        "    handicrafts: m.BRASS_HANDICRAFTS_ALL"
        "  }));"
        "});"
    )
    proc = subprocess.run(
        ["node", "--input-type=module", "-e", node_code],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(proc.stdout)


def esc(text):
    return (
        str(text or "")
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def file_uri(rel_path):
    abs_p = os.path.join(PUBLIC_DIR, rel_path.lstrip("/").replace("/", os.sep))
    if not os.path.exists(abs_p):
        abs_p = os.path.join(PUBLIC_DIR, "images", "luxury", "brass-decor.webp")
    return "file:///" + abs_p.replace("\\", "/")


def chunk_list(items, size=4):
    return [items[i : i + size] for i in range(0, len(items), size)]


def build_html(data):
    disclaimer = esc(data["disclaimer"])
    statues = chunk_list(data["statues"], 4)
    decor = chunk_list(data["decor"], 4)
    lighting = chunk_list(data["lighting"], 4)
    kitchen = chunk_list(data["kitchen"], 4)
    hospitality = chunk_list(data["hospitality"], 4)
    hardware = chunk_list(data["hardware"], 4)
    handicrafts = chunk_list(data["handicrafts"], 4)

    total_items = sum(
        len(data[k]) for k in ("statues", "decor", "lighting", "kitchen", "hospitality", "hardware", "handicrafts")
    )

    p_cover = 1
    p_about = 2
    p_craft = 3
    p_toc = 4
    p_statues = 5
    p_decor = p_statues + len(statues)
    p_lighting = p_decor + len(decor)
    p_kitchen = p_lighting + len(lighting)
    p_hosp = p_kitchen + len(kitchen)
    p_hw = p_hosp + len(hospitality)
    p_craft_items = p_hw + len(hardware)
    p_specs = p_craft_items + len(handicrafts)
    p_pricing = p_specs + 1
    p_custom = p_pricing + 1
    p_export = p_custom + 1
    total_pages = p_export

    toc_entries = [
        ("01", "About Aavora Global & Trade Positioning", p_about),
        ("02", "Indian Brass Craftsmanship & Hub Overview", p_craft),
        ("03", f"Brass Statues & Religious Sculptures ({len(data['statues'])} Items)", p_statues),
        ("04", f"Brass Home Décor Collection ({len(data['decor'])} Items)", p_decor),
        ("05", f"Brass Lighting & Traditional Illumination ({len(data['lighting'])} Items)", p_lighting),
        ("06", f"Brass Kitchenware & Serveware ({len(data['kitchen'])} Items · Spec Segregated)", p_kitchen),
        ("07", f"Hotel, Restaurant & Hospitality Brass ({len(data['hospitality'])} Items)", p_hosp),
        ("08", f"Architectural Brass & Hardware ({len(data['hardware'])} Items)", p_hw),
        ("09", f"Traditional Indian Brass & Dokra Handicrafts ({len(data['handicrafts'])} Items)", p_craft_items),
        ("10", "Technical Alloy, Finish & Dimension Specifications", p_specs),
        ("11", "Commercial Pricing Model (₹1,600/kg Base vs. Quotation)", p_pricing),
        ("12", "Custom Manufacturing, OEM & Target Global Markets", p_custom),
        ("13", "Export Packaging, Documentation & Enquiry Desk", p_export),
    ]

    def header_bar(section_label, pg):
        return f"""
        <div class="page-head">
          <div class="ph-left">AAVORA GLOBAL · <strong>AAVORA LUXURY</strong></div>
          <div class="ph-right">
            <span>{esc(section_label)}</span>
            <a href="#page-{p_toc}" class="back-toc">Index ↑</a>
            <span class="pg-pill">Page {pg} / {total_pages}</span>
          </div>
        </div>
        """

    def footer_bar():
        return """
        <div class="page-foot">
          <span>Aavora Luxury · Brass Export Catalogue · Jodhpur, Rajasthan, India</span>
          <span>https://aavoraglobal.in · WhatsApp +91 7300792827</span>
        </div>
        """

    pages = []

    # 1. COVER PAGE (solid #171513 charcoal — zero PDF Pattern gradient bugs)
    pages.append(f"""
    <section class="page cover-page">
      <div class="cover-top">
        <div class="wordmark"><span>AAVORA</span> <small>GLOBAL</small></div>
        <div class="div-pill">AAVORA LUXURY · INDIAN BRASS EXPORTS</div>
      </div>

      <div class="cover-media">
        <img src="{file_uri('/images/luxury/luxury-entry-hero.webp')}" alt="Aavora Luxury Indian Brass & Interior Craft" />
      </div>

      <div class="cover-body">
        <p class="kicker">2026–2027 INTERNATIONAL B2B EXPORT CATALOGUE</p>
        <h1>Comprehensive Indian Brass<br/>Products Export Catalogue</h1>
        <p class="cover-lead">
          Sacred Statues, Luxury Home Décor, Architectural Lighting, Kitchenware, Hospitality
          Tableware, Builders Hardware, and Traditional Regional Handicrafts — Sourced Across
          India for Global Importers, Retailers &amp; Hospitality Procurement.
        </p>

        <div class="cover-grid">
          <div>
            <strong>Portfolio Scope</strong>
            <span>{total_items} Commercial Brass &amp; Craft Lines (7 Categories)</span>
          </div>
          <div>
            <strong>Base Eligible Brass Rate</strong>
            <span>{esc(data['baseInr'])} · {esc(data['baseUsd'])}</span>
          </div>
          <div>
            <strong>Target Markets</strong>
            <span>USA · UK · UAE · Saudi · EU · Australia · Canada · Singapore</span>
          </div>
          <div>
            <strong>Export Trade Desk</strong>
            <span>Jodhpur, India · https://aavoraglobal.in · +91 7300792827</span>
          </div>
        </div>
      </div>
    </section>
    """)

    # 2. ABOUT AAVORA GLOBAL
    about_cards = [
        ("International Sourcing & Trade Partner", "Based in Jodhpur, Rajasthan, Aavora Global connects international buyers directly with curated Indian metalwork, hardware, lighting, and decorative craft workshops—maintaining honest intermediary transparency without claiming false factory ownership."),
        ("Seven-Sector Buyer Coverage", "Structured specifically for home décor importers, giftware wholesalers, religious-product distributors, interior design studios, furniture retailers, hospitality procurement desks, and lighting/hardware distributors."),
        ("Commercial Clarity Before Quoting", "Every product distinction—plain weight-rated cast brass vs. fine hand-chased work, UL/CE lighting wiring specs, and decorative vs. food-contact kitchen lining—is confirmed strictly per specification sheet."),
        ("Global Consolidation Capability", "Brass décor, architectural hardware fittings, hospitality trays, and Jodhpur furniture orders can be coordinated and palletized neatly for air freight, LCL, or 20ft/40ft sea containers."),
    ]
    pages.append(f"""
    <section class="page content-page" id="page-{p_about}">
      {header_bar("About Aavora Global", p_about)}
      <div class="page-main">
        <p class="kicker">EXPORT POSITIONING &amp; BUYER SECTORS</p>
        <h2>India Brass Sourcing Built for Global Trade</h2>
        <p class="subcopy">From a single heirloom brass Nataraja lobby focal piece to repeatable multi-carton hardware, home décor, or hospitality container assortments.</p>
        <div class="grid-2">{''.join(f'<div class="info-box"><h3>{t}</h3><p>{d}</p></div>' for t, d in about_cards)}</div>
        <div class="disclaimer-box"><strong>Important Commercial Standard:</strong> {disclaimer}</div>
      </div>
      {footer_bar()}
    </section>
    """)

    # 3. BRASS CRAFTSMANSHIP OVERVIEW
    craft_cards = [
        ("Swamimalai & Lost-Wax Solid Casting", "Beeswax hand sculpting enclosed inside alluvial clay moulds to cast balanced Buddha, Nataraja, Ganesha, temple idols, and collector figurines with crisp facial detailing."),
        ("Moradabad Nakshi Engraving & Spinning", "Spun sheet brass plates, urns, lanterns, planters, and wall plaques elevated via hand-chiseled botanical vines (Nakshi), acid etching, dual-tone lacquer, and planishing hammering."),
        ("Aligarh Architectural Hardware Foundries", "Heavy extruded and sand-cast solid brass hinges, door handles, knockers, locks, and cabinet pulls engineered for standardized global metric & imperial center fixings."),
        ("Dhokra Alloy & Artisan Transparency", "Traditional Bastar/Bankura Dhokra craft utilizes coiled beeswax over fired clay cores using non-ferrous bell-metal / copper-tin-zinc alloys; each Dhokra piece is documented faithfully by true alloy rather than labeled uniformly as yellow sheet brass."),
    ]
    pages.append(f"""
    <section class="page content-page" id="page-{p_craft}">
      {header_bar("Craftsmanship & Regional Hubs", p_craft)}
      <div class="page-main">
        <p class="kicker">REGIONAL INDIAN METALWORK CLUSTERS</p>
        <h2>Techniques, Foundries &amp; Craft Hubs</h2>
        <p class="subcopy">India's brass export strength spans specialized craft cities—each delivering distinct metallurgical forming, chasing, and architectural surface patination.</p>
        <div class="grid-2">{''.join(f'<div class="info-box"><h3>{t}</h3><p>{d}</p></div>' for t, d in craft_cards)}</div>
        <div class="hub-strip">
          <div><strong>Moradabad</strong><span>Home Décor · Lighting · Serving</span></div>
          <div><strong>Aligarh</strong><span>Sculptures · Locks · Builders Hardware</span></div>
          <div><strong>Swamimalai</strong><span>Lost-Wax Temple Statues</span></div>
          <div><strong>Jaipur / Jodhpur</strong><span>FF&amp;E Inlay &amp; Brass Trims</span></div>
          <div><strong>Bastar / Bankura</strong><span>Lost-Wax Dokra Coiled Alloy</span></div>
        </div>
      </div>
      {footer_bar()}
    </section>
    """)

    # 4. INTERACTIVE CONTENTS PAGE
    toc_html = "".join(
        f'<a class="toc-row" href="#page-{pg}"><span class="toc-n">{n}</span><span class="toc-t">{esc(lbl)}</span><span class="toc-d"></span><span class="toc-p">Page {pg:02d}</span></a>'
        for n, lbl, pg in toc_entries
    )
    pages.append(f"""
    <section class="page content-page" id="page-{p_toc}">
      {header_bar("Catalogue Index", p_toc)}
      <div class="page-main">
        <p class="kicker">INTERACTIVE CLICKABLE CONTENTS</p>
        <h2>Aavora Luxury Brass Index</h2>
        <p class="subcopy">Click any category row below to jump straight to technical specifications, indicative pricing guidelines, and visual product spreads.</p>
        <div class="toc-list">{toc_html}</div>
        <div class="disclaimer-box"><strong>Note on Weights &amp; Photographs:</strong> Actual exact piece weight, casting thickness, and customs HS code confirmations are provided on individual written quotations.</div>
      </div>
      {footer_bar()}
    </section>
    """)

    # CATALOGUE ITEM PAGE RENDERER (4 cards/page)
    def render_cat_pages(chunks, sec_num, sec_title, sec_kicker, start_pg, footer_note):
        out = []
        for idx, group in enumerate(chunks):
            pg_num = start_pg + idx
            cards = ""
            for item in group:
                wa = "https://wa.me/917300792827?text=" + urllib_quote(
                    f"Hello Aavora Global (Aavora Luxury), please quote {item['name']} ({item['aavoraRef']})."
                )
                web_q = f"https://aavoraglobal.in/luxury/brass?product={urllib_quote(item['name'])}#luxury-quotation"
                cards += f"""
                <article class="b-card">
                  <div class="b-media">
                    <img src="{file_uri(item['image'])}" alt="{esc(item['name'])}" />
                    <span class="b-ref">{esc(item['aavoraRef'])}</span>
                    <span class="b-cat">{esc(item['category'])}</span>
                  </div>
                  <div class="b-body">
                    <h3>{esc(item['name'])}</h3>
                    <p class="b-desc">{esc(item['description'])}</p>
                    <dl class="b-specs">
                      <div><dt>Material</dt><dd>{esc(item['material'])}</dd></div>
                      <div><dt>Size &amp; Wt</dt><dd>{esc(item['dimensions'])} · {esc(item['weight'])}</dd></div>
                      <div><dt>Finishes</dt><dd>{esc(item['finishes'])}</dd></div>
                      <div><dt>Technique</dt><dd>{esc(item['technique'])}</dd></div>
                      <div><dt>Custom / Pack</dt><dd>{esc(item['customisation'])} · {esc(item['packaging'])}</dd></div>
                      <div><dt>MOQ</dt><dd>{esc(item['moq'])}</dd></div>
                      <div class="b-price"><dt>Price Guide</dt><dd>{esc(item['priceModel'])}</dd></div>
                    </dl>
                    <div class="b-actions">
                      <a href="{web_q}" class="btn-q">Request Quotation</a>
                      <a href="{wa}" class="btn-w">WhatsApp Desk</a>
                    </div>
                  </div>
                </article>
                """
            out.append(f"""
            <section class="page content-page" id="page-{pg_num}">
              {header_bar(f"{sec_num} · {sec_title}", pg_num)}
              <div class="page-main">
                <p class="kicker">{esc(sec_kicker)}</p>
                <h2>{esc(sec_title)} <small>({idx + 1} / {len(chunks)})</small></h2>
                <div class="grid-2x2">{cards}</div>
                <p class="fn-note">{esc(footer_note)}</p>
              </div>
              {footer_bar()}
            </section>
            """)
        return out

    pages.extend(render_cat_pages(statues, "03", "Brass Statues & Religious Sculptures", "SACRED CASTINGS · ₹1,600/KG ELIGIBLE BASE OR CHASED QUOTES", p_statues, "* Weight-rated plain brass pricing starts at ₹1,600/kg (~$17.20/kg indicative); intricate multi-arm and hand-chased idols priced by quotation."))
    pages.extend(render_cat_pages(decor, "04", "Brass Home Décor Collection", "URLIS, VASES, LANTERNS, WALL PLATES, MIRRORS & PLANTERS", p_decor, "* Mixed-material glass mirrors, clocks, planters, and detailed hammered work are quoted individually per dimension and craft hours."))
    pages.extend(render_cat_pages(lighting, "05", "Brass Lighting Fixtures", "TABLE LAMPS, FLOOR LAMPS, CHANDELIERS, SCONCES & DIYA LAMPS", p_lighting, "* Electric fixtures are wired and supplied strictly to destination voltage/socket target (CE / UL / BS regional specs confirmed before quoting)."))
    pages.extend(render_cat_pages(kitchen, "06", "Brass Kitchenware & Serveware", "DECORATIVE SERVEWARE VS. KALAI / SS-304 LINED CULINARY SPECS", p_kitchen, "* Decorative display brass vs. kalai tin-lined or SS-304 food-contact lined ware are kept distinct; no food-safety claims made without lab documentation."))
    pages.extend(render_cat_pages(hospitality, "07", "Hotel, Restaurant & Hospitality Brass", "BUFFET RISERS, TABLEWARE, BARWARE & TURNKEY GUESTROOM SUITES", p_hosp, "* Property MOQs, custom emblem etching, and durable matte anti-tarnish lacquer confirmed per hospitality BOQ brief."))
    pages.extend(render_cat_pages(hardware, "08", "Brass Architectural & Hardware", "SOLID BRASS DOOR PULLS, KNOBS, KNOCKERS, HINGES, LOCKS & TRIM", p_hw, "* Door hardware dimensions (metric/imperial center-to-center) and Brass Faucets manufacturing capability verified prior to commercial quotes."))
    pages.extend(render_cat_pages(handicrafts, "09", "Traditional Indian Brass & Dokra", "MORADABAD NAKSHI, ETCHED, HAMMERED & BASTAR DOKRA CRAFT", p_craft_items, "* Dokra sculptures are cast via traditional lost-wax clay-core coil process in non-ferrous bell-metal/brass-bronze alloy (distinct from yellow sheet brass)."))

    # 12. PRODUCT SPECIFICATIONS SUMMARY
    pages.append(f"""
    <section class="page content-page" id="page-{p_specs}">
      {header_bar("Technical Specifications & Finishes", p_specs)}
      <div class="page-main">
        <p class="kicker">METALLURGY, PATINATION &amp; FINISH ARCHITECTURE</p>
        <h2>Brass Material, Coating &amp; Dimension Standards</h2>
        <p class="subcopy">Every export order aligns surface alloy clarity, protective lacquer choices, and metric tolerances before casting begins.</p>
        <table class="b-table">
          <thead>
            <tr><th>Specification Dimension</th><th>Standard Options Coordinated</th><th>Commercial / Regional Guidance</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Primary Alloys</strong></td><td>Sand-Cast Yellow Brass · Sheet Brass (Cu-Zn) · Dokra Bell-Metal</td><td>Dokra coil sculptures &amp; Kansa bronze documented separately from sheet/cast brass</td></tr>
            <tr><td><strong>Signature Finishes</strong></td><td>Antique Gold · Champagne Brush · Mirror Polish · Oxidized Smoked Bronze</td><td>Electrophoretic clear lacquer (e-coat) available for marine &amp; humid climates</td></tr>
            <tr><td><strong>Interior Protection</strong></td><td>EVA Velvet Base Pads · Interior Waterproof Jar Lacquer</td><td>Felt/velvet felt pads applied cleanly on statues, bookends &amp; heavy bowls</td></tr>
            <tr><td><strong>Culinary Segregation</strong></td><td>Unlined Decorative Brass vs. Kalai Pure-Tin / Bonded SS-304 Liner</td><td>Acidic foods require tin/stainless interior barriers; verified before contract</td></tr>
            <tr><td><strong>Lighting Electrical</strong></td><td>E27 / E14 / B22 / UL Candelabra Holders · Braided Cord Options</td><td>Plug/voltage &amp; region certification readiness scoped before production</td></tr>
            <tr><td><strong>Custom Hardware</strong></td><td>96–320mm pull centres · M4/M6 metric or architectural bolt-through</td><td>Locking mortice &amp; faucet bodies confirmed against technical shop drawings</td></tr>
          </tbody>
        </table>
      </div>
      {footer_bar()}
    </section>
    """)

    # 13. COMMERCIAL PRICING STRUCTURE
    pages.append(f"""
    <section class="page content-page" id="page-{p_pricing}">
      {header_bar("Commercial Pricing Matrix", p_pricing)}
      <div class="page-main">
        <p class="kicker">TRANSPARENT SEPARATION OF BASE RATE, FINISH &amp; LOGISTICS</p>
        <h2>Commercial Pricing Framework</h2>
        <p class="subcopy">We strictly separate weight-based cast material economics from fine labour, electrical wiring, export packing, and cross-border freight so importers have clear cost visibility.</p>
        <table class="b-table">
          <thead>
            <tr><th>Pricing Component</th><th>Rate / Structure</th><th>Applicability &amp; Cost Treatment</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>1. Base Eligible Brass Rate</strong></td><td><strong>₹1,600 / kg</strong> ({esc(data['baseUsd'])})</td><td>Starting eligible product rate for standard weight-rated plain cast brass designs</td></tr>
            <tr><td><strong>2. Craftsmanship &amp; Assembly</strong></td><td><strong>Quotation-Based</strong></td><td>Applied for Nakshi engraving, stone/marble plinths, PVD plating, lighting wiring, or locks</td></tr>
            <tr><td><strong>3. Export Packing &amp; Crating</strong></td><td><strong>Itemized Per Shipment</strong></td><td>Individual foam unit boxes, moisture bags, 5-ply master cartons, ISPM-15 fumigated wood crates</td></tr>
            <tr><td><strong>4. FOB Indian Port Quote</strong></td><td><strong>Port-Specific Quotation</strong></td><td>Delivered cleanly onto vessel/aircraft at Mundra, Nhava Sheva (JNPT), ICD Moradabad, or Delhi Air</td></tr>
            <tr><td><strong>5. Freight, Insurance &amp; Duties</strong></td><td><strong>Excluded unless CIF/CFR</strong></td><td>Ocean LCL/FCL, air cargo, marine insurance, and destination import customs duties billed transparently</td></tr>
          </tbody>
        </table>
        <p class="kicker" style="margin-top:16px;">CATEGORY PRICING CLASSIFICATION SUMMARY</p>
        <table class="b-table">
          <thead>
            <tr><th>Portfolio Category</th><th>Baseline Model</th><th>Key Commercial Cost Drivers</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Statues &amp; Idols (15)</strong></td><td>From ₹1,600/kg + Chased Quotes</td><td>Hollow vs. solid pour, fine mukut chasing, stone plinths</td></tr>
            <tr><td><strong>Home Décor (17)</strong></td><td>Base Rate (Urlis/Bookends) / Quoted</td><td>Lathe spinning gauge, glass panels, quartz dials, e-coat lacquer</td></tr>
            <tr><td><strong>Lighting Fixtures (8)</strong></td><td>Quotation-Based (Oil Pillars Base Rated)</td><td>UL/CE wiring harness, frosted glass/linen shades, KD tubing</td></tr>
            <tr><td><strong>Kitchenware (14)</strong></td><td>Kalai / SS-304 Lined Quoted Separately</td><td>Pure tin lining, double-wall stainless steel insert, PVD finish</td></tr>
            <tr><td><strong>Hospitality &amp; Hardware (21)</strong></td><td>Project BOQ &amp; Lock Mechanism Quoted</td><td>M4/M6 machining, ball-bearing hinges, suite hotel packaging</td></tr>
            <tr><td><strong>Traditional Crafts (7)</strong></td><td>Artisanal Nakshi / Dokra Alloy Quoted</td><td>Chisel engraving hours, wax-resist etching, lost-wax alloy ratio</td></tr>
          </tbody>
        </table>
        <div class="disclaimer-box"><strong>Commercial Pricing Disclaimer:</strong> {disclaimer}</div>
      </div>
      {footer_bar()}
    </section>
    """)

    # 14. CUSTOM MANUFACTURING & TARGET MARKETS
    pages.append(f"""
    <section class="page content-page" id="page-{p_custom}">
      {header_bar("Custom Sourcing & Global Markets", p_custom)}
      <div class="page-main">
        <p class="kicker">GLOBAL B2B BUYERS &amp; BESPOKE OEM DEVELOPMENT</p>
        <h2>Custom Development Across Key Export Regions</h2>
        <div class="grid-2" style="margin-top:8px;">
          <div class="info-box"><h3>Priority Export Lanes</h3><p>Serving commercial buyers across the <strong>USA, UK, UAE, Saudi Arabia, Germany, France, Netherlands, Australia, Canada, and Singapore</strong>—matching destination packaging, brass finish tastes, and regional lighting specs.</p></div>
          <div class="info-box"><h3>Custom OEM &amp; Sample Prototyping</h3><p>Share CAD files, moodboard images, hand sketches, or wax/3D reference proportions to commission custom finishes, brand base-stamps, and boutique OEM runs subject to mould feasibility.</p></div>
          <div class="info-box"><h3>Retail &amp; Giftware Wholesalers</h3><p>Mixed SKU trial cartons spanning miniature deities, candle holders, bookends, wall plates, and masala boxes enabling low-risk seasonal range testing.</p></div>
          <div class="info-box"><h3>Designers, Hotels &amp; Hardware Trade</h3><p>Consolidated furniture-plus-brass container sourcing combining Jodhpur solid timber &amp; bone inlay silhouettes cleanly with architectural handles, urlis, and mirrors.</p></div>
        </div>
      </div>
      {footer_bar()}
    </section>
    """)

    # 15. EXPORT PACKAGING & ENQUIRY PROCESS
    pages.append(f"""
    <section class="page content-page" id="page-{p_export}">
      {header_bar("Export Packaging & Enquiry Desk", p_export)}
      <div class="page-main">
        <p class="kicker">HOW TO ORDER · MULTI-PRODUCT QUOTATION BRIEF</p>
        <h2>Export Packaging &amp; Enquiry Process</h2>
        <p class="subcopy">Multi-layer protective packaging ensures zero transit tarnish or impact damage. Share the details below to initiate a tailored written quotation:</p>
        <div class="grid-2" style="margin-bottom:14px;">
          <div class="info-box"><h3>1. Export Packaging Layers</h3><p>VCI anti-tarnish tissue/silica wrap &rarr; custom EPE foam shell &rarr; 3-ply unit inner box &rarr; heavy 5-ply export master carton &rarr; ISPM-15 treated wooden pallets/crates.</p></div>
          <div class="info-box"><h3>2. Buyer Quotation Checklist</h3><p>Share Buyer/Company, Country, Email, WhatsApp, Reference Code(s) (<strong>AV-LUX-*</strong>), Finish/Weight Preference, Quantity, Destination Port &amp; FOB/CIF/CFR preference.</p></div>
          <div class="info-box"><h3>3. Sample &amp; Finish Approval</h3><p>Dispatch coordinated material chips, antique/champagne finish swatches, or sample pieces via DHL/FedEx air courier prior to production lot commitment.</p></div>
          <div class="info-box"><h3>4. Dispatch &amp; Documentation</h3><p>Commercial invoice, detailed weight packing list, Certificate of Origin, fumigation records (ISPM-15 wood), and verified test/lining declarations where specified.</p></div>
        </div>

        <div class="lux-cta-panel">
          <div class="wordmark"><span>AAVORA</span> <small>GLOBAL</small></div>
          <p class="lcp-sub">AAVORA LUXURY · INDIAN BRASS &amp; ARCHITECTURAL CRAFT EXPORTS</p>
          <p class="lcp-loc">Jodhpur, Rajasthan – India · https://aavoraglobal.in</p>
          <div class="lcp-btns">
            <a href="https://aavoraglobal.in/luxury/brass#luxury-quotation" class="lcp-btn-gold">Open Online Brass Quotation Desk</a>
            <a href="https://wa.me/917300792827?text=Hello%20Aavora%20Global%20(Aavora%20Luxury)%2C%20please%20share%20a%20commercial%20brass%20export%20quotation." class="lcp-btn-dark">WhatsApp Trade Desk: +91 7300792827</a>
          </div>
        </div>

        <div class="disclaimer-box"><strong>Notice:</strong> {disclaimer}</div>
      </div>
      {footer_bar()}
    </section>
    """)

    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Aavora Luxury — Comprehensive Indian Brass Products Export Catalogue</title>
<style>
  @page {{ size: A4 portrait; margin: 0; }}
  * {{ box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }}
  body {{ margin: 0; font-family: "DM Sans", "Segoe UI", Arial, sans-serif; color: #241e18; background: #f6f2e8; font-size: 9pt; line-height: 1.42; }}
  .page {{ width: 210mm; height: 297mm; padding: 12mm 13mm 11mm; position: relative; display: flex; flex-direction: column; background: #f6f2e8; page-break-after: always; overflow: hidden; }}
  .page:last-child {{ page-break-after: auto; }}
  h1, h2, h3 {{ font-family: "Playfair Display", Georgia, serif; font-weight: 400; margin: 0; color: #171513; }}
  .kicker {{ margin: 0 0 3px; font-size: 7.2pt; font-weight: 700; letter-spacing: 0.18em; color: #7a5c32; text-transform: uppercase; }}
  .subcopy {{ margin: 4px 0 11px; font-size: 8.5pt; color: #4a3f34; line-height: 1.48; }}

  /* Cover */
  .cover-page {{ background: #171513; background-color: #171513; color: #f6f2e8; justify-content: space-between; padding: 16mm 16mm 14mm; }}
  .cover-top {{ display: flex; justify-content: space-between; align-items: center; padding-bottom: 10px; border-bottom: 1px solid rgba(196, 158, 88, 0.35); }}
  .wordmark span {{ font-family: "Playfair Display", Georgia, serif; font-size: 17pt; letter-spacing: 0.22em; color: #f6f2e8; }}
  .wordmark small {{ font-size: 8.5pt; letter-spacing: 0.28em; color: #c49e58; margin-left: 4px; }}
  .div-pill {{ font-size: 7.5pt; font-weight: 700; letter-spacing: 0.16em; color: #e4c78c; }}
  .cover-media {{ height: 122mm; border: 1px solid rgba(196, 158, 88, 0.45); overflow: hidden; margin: 10px 0; }}
  .cover-media img {{ width: 100%; height: 100%; object-fit: cover; display: block; }}
  .cover-body .kicker {{ color: #d6b26f; }}
  .cover-body h1 {{ font-size: 28pt; line-height: 1.08; color: #ffffff; margin-bottom: 10px; }}
  .cover-lead {{ font-size: 9.8pt; line-height: 1.58; color: rgba(246, 242, 232, 0.85); margin: 0 0 14px; }}
  .cover-grid {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 16px; padding-top: 12px; border-top: 1px solid rgba(196, 158, 88, 0.32); }}
  .cover-grid strong {{ display: block; font-size: 7pt; letter-spacing: 0.14em; text-transform: uppercase; color: #c49e58; }}
  .cover-grid span {{ font-size: 8.6pt; color: #fff; }}

  /* Header / Footer */
  .page-head {{ display: flex; justify-content: space-between; align-items: center; padding-bottom: 6px; margin-bottom: 8px; border-bottom: 1px solid rgba(122, 92, 50, 0.28); font-size: 7.4pt; color: #5c4e3e; }}
  .ph-left strong {{ color: #171513; }}
  .ph-right {{ display: flex; align-items: center; gap: 10px; }}
  .back-toc {{ color: #171513; font-weight: 700; text-decoration: none; border: 1px solid rgba(196, 158, 88, 0.5); padding: 1px 6px; background: #ede5d4; }}
  .pg-pill {{ font-weight: 700; color: #7a5c32; }}
  .page-main {{ flex: 1; display: flex; flex-direction: column; }}
  .page-main h2 {{ font-size: 17pt; line-height: 1.12; }}
  .page-main h2 small {{ font-size: 10pt; font-family: "DM Sans", sans-serif; color: #7a5c32; font-weight: 600; }}
  .page-foot {{ margin-top: auto; padding-top: 6px; border-top: 1px solid rgba(122, 92, 50, 0.2); display: flex; justify-content: space-between; font-size: 7pt; color: #6e5f4f; }}

  /* Info Grids & TOC */
  .grid-2 {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }}
  .info-box {{ padding: 11px 12px; background: #ffffff; border: 1px solid rgba(122, 92, 50, 0.2); }}
  .info-box h3 {{ font-size: 11pt; color: #171513; margin-bottom: 4px; }}
  .info-box p {{ margin: 0; font-size: 8.1pt; color: #463c32; line-height: 1.45; }}
  .hub-strip {{ display: grid; grid-template-columns: repeat(5, 1fr); gap: 7px; margin-top: 14px; }}
  .hub-strip div {{ padding: 8px; background: #171513; color: #f6f2e8; border-top: 2px solid #c49e58; }}
  .hub-strip strong {{ display: block; font-size: 8pt; color: #e4c78c; margin-bottom: 2px; }}
  .hub-strip span {{ font-size: 6.8pt; color: rgba(246,242,232,0.8); line-height: 1.3; display: block; }}

  .toc-list {{ display: flex; flex-direction: column; gap: 4.5px; margin: 6px 0 12px; }}
  .toc-row {{ display: flex; align-items: baseline; gap: 9px; padding: 6.5px 9px; background: #fff; border: 1px solid rgba(122, 92, 50, 0.18); text-decoration: none; color: #171513; }}
  .toc-n {{ font-weight: 700; color: #7a5c32; font-size: 8.5pt; width: 22px; }}
  .toc-t {{ font-weight: 600; font-size: 8.8pt; }}
  .toc-d {{ flex: 1; border-bottom: 1px dotted rgba(122, 92, 50, 0.4); }}
  .toc-p {{ font-weight: 700; color: #171513; font-size: 8pt; }}
  .disclaimer-box {{ margin-top: auto; padding: 9px 11px; background: #ede5d4; border-left: 3px solid #7a5c32; font-size: 7.5pt; color: #3d3124; line-height: 1.42; }}

  /* 2x2 Cards */
  .grid-2x2 {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 8.5px; margin-top: 7px; }}
  .b-card {{ display: flex; flex-direction: column; background: #ffffff; border: 1px solid rgba(122, 92, 50, 0.25); height: 117mm; overflow: hidden; }}
  .b-media {{ position: relative; height: 37mm; background: #1c1917; overflow: hidden; }}
  .b-media img {{ width: 100%; height: 100%; object-fit: cover; display: block; }}
  .b-ref, .b-cat {{ position: absolute; top: 5px; padding: 2px 6px; font-size: 6.2pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }}
  .b-ref {{ left: 6px; background: #171513; color: #e4c78c; border: 1px solid rgba(196, 158, 88, 0.55); }}
  .b-cat {{ right: 6px; background: rgba(246, 242, 232, 0.94); color: #4a3525; }}
  .b-body {{ flex: 1; display: flex; flex-direction: column; padding: 6.5px 8.5px 6.5px; }}
  .b-body h3 {{ font-size: 10.2pt; line-height: 1.15; color: #171513; margin-bottom: 2px; }}
  .b-desc {{ margin: 0 0 4px; font-size: 6.9pt; color: #4d4237; line-height: 1.28; }}
  .b-specs {{ margin: 0 0 5px; border-top: 1px solid rgba(122, 92, 50, 0.16); }}
  .b-specs > div {{ display: grid; grid-template-columns: 56px 1fr; gap: 4px; padding: 2px 0; border-bottom: 1px solid rgba(122, 92, 50, 0.08); font-size: 6.45pt; line-height: 1.22; }}
  .b-specs dt {{ font-weight: 700; color: #7a5c32; }}
  .b-specs dd {{ margin: 0; color: #241e18; }}
  .b-price dd {{ font-weight: 700; color: #171513; }}
  .b-actions {{ margin-top: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }}
  .btn-q, .btn-w {{ text-align: center; padding: 3.5px 5px; font-size: 6.5pt; font-weight: 700; text-decoration: none; letter-spacing: 0.04em; text-transform: uppercase; }}
  .btn-q {{ background: #171513; color: #e4c78c; }}
  .btn-w {{ border: 1px solid #7a5c32; color: #4a3525; background: #f6f2e8; }}
  .fn-note {{ margin: 5px 0 0; font-size: 6.6pt; color: #6b5b49; font-style: italic; }}

  /* Tables & Final CTA */
  .b-table {{ width: 100%; border-collapse: collapse; margin-top: 4px; background: #fff; font-size: 7.7pt; }}
  .b-table th {{ background: #171513; color: #e4c78c; text-align: left; padding: 6.5px 8px; font-size: 7pt; letter-spacing: 0.05em; text-transform: uppercase; }}
  .b-table td {{ padding: 6px 8px; border-bottom: 1px solid rgba(122, 92, 50, 0.14); vertical-align: top; }}
  .b-table tr:nth-child(even) td {{ background: #f3eee3; }}

  .lux-cta-panel {{ padding: 18px 20px; background: #171513; color: #f6f2e8; border: 1px solid #c49e58; margin-bottom: 12px; }}
  .lcp-sub {{ margin: 4px 0 6px; font-size: 7.5pt; letter-spacing: 0.15em; color: #c49e58; }}
  .lcp-loc {{ margin: 0 0 14px; font-size: 9.5pt; }}
  .lcp-btns {{ display: flex; gap: 10px; }}
  .lcp-btn-gold, .lcp-btn-dark {{ padding: 8px 14px; text-decoration: none; font-size: 7.8pt; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; }}
  .lcp-btn-gold {{ background: #c49e58; color: #171513; }}
  .lcp-btn-dark {{ border: 1px solid rgba(196, 158, 88, 0.55); color: #f6f2e8; }}
</style>
</head>
<body>
{''.join(pages)}
</body>
</html>
"""
    return html, p_cover, p_about, p_craft, p_toc, p_statues, p_decor, p_lighting, p_kitchen, p_hosp, p_hw, p_craft_items, p_specs, p_pricing, p_custom, p_export, total_pages


def main():
    data = load_brass_data()
    html, *page_nums = build_html(data)
    (p_cover, p_about, p_craft, p_toc, p_statues, p_decor, p_lighting, p_kitchen, p_hosp, p_hw, p_craft_items, p_specs, p_pricing, p_custom, p_export, total_pages) = page_nums

    with open(TMP_HTML, "w", encoding="utf-8") as f:
        f.write(html)

    print("Rendering Luxury Brass PDF via headless Chromium...", flush=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("file:///" + TMP_HTML.replace("\\", "/"), wait_until="load")
        page.evaluate("""async () => {
            const imgs = Array.from(document.querySelectorAll('img'));
            await Promise.all(imgs.map(i => i.complete ? i.decode().catch(()=>{}) : new Promise(r => { i.onload=r; i.onerror=r; setTimeout(r,2000); })));
        }""")
        page.pdf(
            path=RAW_PDF,
            format="A4",
            print_background=True,
            prefer_css_page_size=True,
            margin={"top": "0mm", "right": "0mm", "bottom": "0mm", "left": "0mm"},
        )
        browser.close()

    doc = fitz.open(RAW_PDF)
    actual_pages = len(doc)

    try:
        doc.rewrite_images(dpi_threshold=140, dpi_target=115, quality=72, lossy=True, lossless=True)
    except Exception as exc:
        print("rewrite_images note:", exc)

    doc.set_metadata({
        "title": "Aavora Luxury — Comprehensive Indian Brass Products Export Catalogue",
        "author": "Aavora Global",
        "subject": "Indian Brass Statues, Home Decor, Lighting, Kitchenware, Hospitality, Hardware & Handicrafts",
        "keywords": "Aavora Luxury, Indian Brass Export, Moradabad Brass, Aligarh Hardware, Brass Statues",
        "creator": "Aavora Global Export Desk (https://aavoraglobal.in)",
    })

    for pg in doc:
        for link in list(pg.get_links()):
            uri = link.get("uri", "")
            m = re.match(r".*#page-(\d+)$", uri)
            if m:
                target_pg = max(0, min(actual_pages - 1, int(m.group(1)) - 1))
                pg.delete_link(link)
                pg.insert_link({"kind": fitz.LINK_GOTO, "from": link["from"], "page": target_pg, "to": fitz.Point(0, 0)})

    doc.set_toc([
        [1, "Cover — Aavora Luxury Indian Brass", p_cover],
        [1, "01. About Aavora Global", p_about],
        [1, "02. Indian Brass Craftsmanship & Hubs", p_craft],
        [1, "03. Table of Contents (Index)", p_toc],
        [1, "04. Brass Statues & Religious Sculptures (15)", p_statues],
        [1, "05. Brass Home Décor Collection (17)", p_decor],
        [1, "06. Brass Lighting Fixtures (8)", p_lighting],
        [1, "07. Brass Kitchenware & Serveware (14)", p_kitchen],
        [1, "08. Hotel, Restaurant & Hospitality Brass (9)", p_hosp],
        [1, "09. Architectural Brass & Hardware (12)", p_hw],
        [1, "10. Traditional Indian Brass & Dokra (7)", p_craft_items],
        [1, "11. Alloy, Finish & Technical Specs", p_specs],
        [1, "12. Commercial Pricing Framework", p_pricing],
        [1, "13. Custom Manufacturing & Global Markets", p_custom],
        [1, "14. Export Packaging & Enquiry Desk", p_export],
    ])
    doc.save(OUT_PDF, garbage=4, deflate=True, clean=True)
    doc.close()

    try:
        os.remove(RAW_PDF)
    except OSError:
        pass

    check = fitz.open(OUT_PDF)
    sz = os.path.getsize(OUT_PDF)
    print(f"GENERATED LUXURY PDF: {OUT_PDF} | Pages={len(check)} (expected {total_pages}) | Size={sz/1024:.1f} KB | Bookmarks={len(check.get_toc())}", flush=True)
    check.close()


if __name__ == "__main__":
    main()
