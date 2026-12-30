import json
import os
import re
import subprocess
import sys
import fitz
from playwright.sync_api import sync_playwright

ROOT = r"c:\Users\ratho\OneDrive\Desktop\aavora global"
PUBLIC_DIR = os.path.join(ROOT, "public")
OUT_PDF = os.path.join(PUBLIC_DIR, "catalogues", "aavora-essentials-agricultural-export-catalogue.pdf")
RAW_PDF = os.path.join(ROOT, "catalogue_scripts", "_raw_essentials.pdf")
TMP_HTML = os.path.join(ROOT, "catalogue_scripts", "_essentials_catalog.html")

os.makedirs(os.path.dirname(OUT_PDF), exist_ok=True)
os.makedirs(os.path.dirname(TMP_HTML), exist_ok=True)


def load_catalog_data():
    node_code = (
        "import('./src/data/essentialsCatalog.js').then(m => {"
        "  console.log(JSON.stringify({"
        "    disclaimer: m.ESSENTIALS_PRICE_DISCLAIMER,"
        "    veg: m.ESSENTIALS_FRESH_VEGETABLES,"
        "    whole: m.ESSENTIALS_WHOLE_SPICES,"
        "    ground: m.ESSENTIALS_GROUND_SPICES,"
        "    agri: m.ESSENTIALS_AGRI_PRODUCTS"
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
    return "file:///" + abs_p.replace("\\", "/")


def chunk_list(items, size):
    return [items[i : i + size] for i in range(0, len(items), size)]


def build_html(data):
    disclaimer = esc(data["disclaimer"])
    veg = data["veg"]
    whole = data["whole"]
    ground = data["ground"]
    agri = data["agri"]

    pages = []

    # Calculate exact 1-based page numbers deterministically!
    # Page 1: Cover
    # Page 2: Table of Contents (Index)
    # Page 3: Buyer-Focused Export Overview
    # Page 4: Master Pricing Summary & Incoterms Guide
    # Pages 5..10: Fresh Vegetables (24 items / 4 per page = 6 pages) -> starts p.5
    # Pages 11..16: Whole Spices (23 items / 4 per page = 6 pages) -> starts p.11
    # Pages 17..19: Ground Spices & Blends (12 items / 4 per page = 3 pages) -> starts p.17
    # Pages 20..22: Pulses, Rice & Oilseeds (9 items / 4 per page = 3 pages) -> starts p.20
    # Page 23: Packaging & Export Capabilities -> p.23
    # Page 24: Quality, Compliance & Export Regulatory Readiness -> p.24
    # Page 25: Export Enquiry & Global Trade Desk -> p.25
    veg_pages = chunk_list(veg, 4)
    whole_pages = chunk_list(whole, 4)
    ground_pages = chunk_list(ground, 4)
    agri_pages = chunk_list(agri, 4)

    p_cover = 1
    p_toc = 2
    p_overview = 3
    p_pricing = 4
    p_veg_start = 5
    p_whole_start = p_veg_start + len(veg_pages)
    p_ground_start = p_whole_start + len(whole_pages)
    p_agri_start = p_ground_start + len(ground_pages)
    p_packaging = p_agri_start + len(agri_pages)
    p_compliance = p_packaging + 1
    p_enquiry = p_compliance + 1
    total_pages = p_enquiry

    toc_entries = [
        ("01", "About Aavora Essentials · Why Source From India & Sourcing Approach", p_overview, "toc-overview"),
        ("02", "Master Indicative FOB Export Pricing Table (USD / MT)", p_pricing, "toc-pricing"),
        ("03", f"Fresh Indian Vegetables Collection ({len(veg)} Commodities)", p_veg_start, "toc-veg"),
        ("04", f"Whole Indian Spices Collection ({len(whole)} Commodities)", p_whole_start, "toc-whole"),
        ("05", f"Ground Indian Spices & Custom Blends ({len(ground)} Commodities)", p_ground_start, "toc-ground"),
        ("06", f"Additional Agricultural Products — Pulses, Rice & Oilseeds ({len(agri)} Commodities)", p_agri_start, "toc-agri"),
        ("07", "Packaging Specifications (100g–1kg Retail · 5kg–50kg Bulk)", p_packaging, "toc-pack"),
        ("08", "Quality Assurance, Lab Testing & Export Regulatory Readiness", p_compliance, "toc-comp"),
        ("09", "Export Quotation Request & Global Trade Desk", p_enquiry, "toc-enquiry"),
    ]

    # PAGE 1 — COVER
    pages.append(f"""
    <section class="page cover-page">
      <div class="cover-top">
        <div class="wordmark"><span>AAVORA</span> <small>GLOBAL</small></div>
        <div class="division-tag">AAVORA ESSENTIALS · AGRICULTURAL EXPORT DIVISION</div>
      </div>

      <div class="cover-hero-img">
        <img src="{file_uri('/images/essentials/essentials-entry-hero.webp')}" alt="Indian Agricultural Produce & Spices" />
      </div>

      <div class="cover-body">
        <p class="kicker">2026–2027 B2B INTERNATIONAL COMMODITY CATALOGUE</p>
        <h1>Comprehensive Indian<br/>Agricultural Export Catalogue</h1>
        <p class="lead">
          Fresh Indian Vegetables, Whole &amp; Ground Spices, Pulses, Basmati &amp; Non-Basmati Rice,
          and Oilseeds — Coordinated for Global Importers, Distributors, Wholesalers, Supermarkets,
          and Food Manufacturers.
        </p>

        <div class="cover-meta-grid">
          <div>
            <strong>Division</strong>
            <span>Aavora Essentials</span>
          </div>
          <div>
            <strong>Parent House</strong>
            <span>Aavora Global · Jodhpur, Rajasthan, India</span>
          </div>
          <div>
            <strong>Catalog Scope</strong>
            <span>{len(veg) + len(whole) + len(ground) + len(agri)} Indian Export Commodities</span>
          </div>
          <div>
            <strong>Trade Desk</strong>
            <span>https://aavoraglobal.in · WhatsApp +91 7300792827</span>
          </div>
        </div>
      </div>
    </section>
    """)

    def header_bar(section_label, page_num):
        return f"""
        <div class="page-head">
          <div class="ph-left">AAVORA GLOBAL · <strong>AAVORA ESSENTIALS</strong></div>
          <div class="ph-right">
            <span>{esc(section_label)}</span>
            <a href="#page-2" class="back-toc-link" data-goto="{p_toc}">Index ↑</a>
            <span class="page-num-pill">Page {page_num} / {total_pages}</span>
          </div>
        </div>
        """

    def footer_bar():
        return """
        <div class="page-foot">
          <span>Indicative B2B Agricultural Catalogue · Jodhpur, Rajasthan, India</span>
          <span>https://aavoraglobal.in · WhatsApp +91 7300792827</span>
        </div>
        """

    # PAGE 2 — TABLE OF CONTENTS
    toc_rows_html = "".join(
        f"""
        <a class="toc-row" href="#page-{pnum}" data-goto="{pnum}" id="{tid}">
          <span class="toc-num">{num}</span>
          <span class="toc-title">{esc(label)}</span>
          <span class="toc-dots"></span>
          <span class="toc-pg">Page {pnum:02d}</span>
        </a>
        """
        for num, label, pnum, tid in toc_entries
    )
    pages.append(f"""
    <section class="page content-page" id="page-2">
      {header_bar("Catalogue Contents", p_toc)}
      <div class="page-main">
        <p class="kicker">CLICKABLE TABLE OF CONTENTS &amp; SECTION NAVIGATION</p>
        <h2>Catalogue Index</h2>
        <p class="subcopy">Select any section below to navigate directly to commodity specifications, packaging matrices, regulatory notes, or indicative FOB USD/MT pricing.</p>
        <div class="toc-list">{toc_rows_html}</div>

        <div class="index-summary-cards">
          <div class="idx-box">
            <strong>24</strong>
            <span>Fresh Indian Vegetables (Common &amp; Specialty Export)</span>
          </div>
          <div class="idx-box">
            <strong>23</strong>
            <span>Whole Spices (Chillies, Turmeric, Seeds, Aromatics)</span>
          </div>
          <div class="idx-box">
            <strong>12</strong>
            <span>Ground Spices &amp; Custom Formulations (100g–25kg)</span>
          </div>
          <div class="idx-box">
            <strong>09</strong>
            <span>Pulses, Rice &amp; Selected Oilseed Commodities</span>
          </div>
        </div>

        <div class="disclaimer-box">
          <strong>Important Pricing &amp; Verification Notice:</strong> {disclaimer}
        </div>
      </div>
      {footer_bar()}
    </section>
    """)

    # PAGE 3 — BUYER-FOCUSED EXPORT OVERVIEW
    pillars = [
        ("01. Why Source From India?", "India ranks among the world's largest producers of spices, onions, okra, turmeric, cumin, chickpeas, and fragrant rice across diverse agro-climatic zones—enabling multi-season procurement and varied grade selection from one trading origin."),
        ("02. Our Sourcing Approach", "Operating from Jodhpur, Rajasthan, Aavora Essentials acts as an agricultural sourcing and export coordination partner connecting international importers with verified mandis, optical-sortex units, spice mills, and packhouses."),
        ("03. Quality Inspection", "Before contract lock-in, product moisture, visual sizing, foreign admixture, packaging integrity, and pre-shipment sampling are reviewed directly against importing-buyer specifications."),
        ("04. Product Selection", "Rather than forcing generic bulk substitutes, we distinguish specific regional harvests—including S17 Teja vs. Byadgi/Kashmiri chillies, Salem vs. Erode turmeric, Nashik red onions, and Kabuli vs. Desi chickpeas."),
        ("05. Bulk & Container Supply", "Coordinated across trial airfreight pallets (250–500 kg), LCL dry spice consignments, temperature-controlled 20ft/40ft sea reefer vegetables, and full 20ft/40ft dry container loads."),
        ("06. Export Documentation Coordination", "Commercial invoices, packing lists, certificates of origin, phytosanitary certificates, bill of lading/airway bill, and buyer-requested inspection certificates are organized per lot."),
        ("07. Packaging & Shipment Coordination", "Tailored outer leno mesh, ventilated corrugated CFB boxes, jute bags, foil-lined moisture barriers, and container palletization tailored to sea or air transit durations."),
        ("08. Private-Label Opportunities", "Custom 100 g, 250 g, 500 g, and 1 kg retail pouches or cartons and signature spice blends can be arranged where supplier capability, artwork MOQs, and regulatory labeling align."),
    ]
    pillars_html = "".join(
        f'<div class="pillar-card"><h3>{t}</h3><p>{d}</p></div>' for t, d in pillars
    )
    pages.append(f"""
    <section class="page content-page" id="page-{p_overview}">
      {header_bar("Export Positioning & Buyer Framework", p_overview)}
      <div class="page-main">
        <p class="kicker">INDIAN AGRICULTURAL SOURCING PARTNER</p>
        <h2>How Aavora Essentials Supports Global Buyers</h2>
        <p class="subcopy">Built for supermarkets, commodity importers, food manufacturers, spice packers, and wholesale distributors seeking transparent India sourcing without fabricated capacity or certification claims.</p>
        <div class="pillars-grid">{pillars_html}</div>
      </div>
      {footer_bar()}
    </section>
    """)

    # PAGE 4 — MASTER PRICING SUMMARY TABLE
    summary_rows = [
        ("Fresh Vegetables", "Red Onions", "Grade A 45–65mm · Mesh Bags (5/10/25/50kg)", "1 MT (Air) / 14–28 MT", "$240–420 / MT"),
        ("Fresh Vegetables", "White Onions", "45–70mm Calibrated · Mesh / Cartons", "2 MT / 20ft Container", "$280–480 / MT"),
        ("Fresh Vegetables", "Potatoes", "45–80mm Table/Process · 10/25/50kg Mesh", "5 MT / Reefer", "$200–300 / MT"),
        ("Fresh Vegetables", "Garlic / Fresh Ginger", "40–55mm Garlic / 100g+ Ginger · Mesh/Box", "1–2 MT / Bulk", "$800–1,500 / MT"),
        ("Fresh Vegetables", "Green Chillies / Okra", "G4 Chillies / Tender 6–9cm Okra · CFB Box", "500 kg (Air Freight)", "$500–1,200 / MT"),
        ("Fresh Vegetables", "Tomatoes / Peas / Brassica", "Cabbage, Cauliflower, Carrots, Peas, Tomato", "500 kg – 5 MT", "$250–800 / MT"),
        ("Whole Spices", "Teja / Kashmiri / Byadgi Chilli", "S17 / High-Colour · 5/10/25/50kg Bags", "500 kg – 14 MT", "$1,200–2,500 / MT"),
        ("Whole Spices", "Turmeric (Fingers / Salem / Erode)", "Single / Double Polished · 10/25/50kg", "1 MT – 18 MT", "$1,200–2,100 / MT"),
        ("Whole Spices", "Cumin / Coriander / Fennel / Methi", "Sortex 99%–99.5% Purity · 1–50kg", "500 kg – 20 MT", "$700–3,500 / MT"),
        ("Whole Spices", "Black Pepper / Cloves / Cardamom", "MG-1 Pepper / Handpicked Clove / Bold 8mm+", "100 kg – 5 MT", "$4,500–25,000 / MT"),
        ("Ground Spices", "Turmeric / Coriander / Cumin Powder", "Cold-Milled · 100g–1kg & 5–25kg Barrier", "250 kg – 15 MT", "$1,000–3,800 / MT"),
        ("Ground Spices", "Chilli / Black Pepper / Garlic / Onion", "Custom SHU/ASTA/Mesh · Barrier Packing", "250 kg – 14 MT", "$1,300–6,800 / MT"),
        ("Agri Commodities", "Basmati / Non-Basmati Rice", "1121 / 1509 / Pusa / IR-64 · 1–50kg Bags", "20–25 MT (20ft FCL)", "$340–1,315 / MT"),
        ("Agri Commodities", "Chickpeas / Lentils / Groundnuts / Sesame", "Kabuli/Desi / HPS Bold / 99.95% Sesame", "1–24 MT", "$780–1,950 / MT"),
    ]
    rows_html = "".join(
        f"<tr><td>{esc(c)}</td><td><strong>{esc(n)}</strong></td><td>{esc(g)}</td><td>{esc(m)}</td><td class='price-col'>{esc(p)}</td></tr>"
        for c, n, g, m, p in summary_rows
    )
    pages.append(f"""
    <section class="page content-page" id="page-{p_pricing}">
      {header_bar("Indicative FOB Export Pricing Summary", p_pricing)}
      <div class="page-main">
        <p class="kicker">FOB INDIAN PORT BENCHMARKS · USD PER METRIC TONNE</p>
        <h2>Export Price &amp; Quantity Tier Reference</h2>
        <p class="subcopy">Trial air/LCL consignments (100 kg–1 MT), regional wholesale runs (1–10 MT), and full container loads (14–28 MT) arranged across Indian ports (Nhava Sheva, Mundra, Kandla, Kochi) and international air cargo hubs.</p>
        <table class="price-table">
          <thead>
            <tr>
              <th>Collection</th>
              <th>Commodity Group</th>
              <th>Grade &amp; Packaging Example</th>
              <th>Trial / Bulk MOQ</th>
              <th>Indicative FOB (USD/MT)</th>
            </tr>
          </thead>
          <tbody>{rows_html}</tbody>
        </table>
        <div class="disclaimer-box">
          <strong>Pricing Disclaimer:</strong> {disclaimer}
        </div>
      </div>
      {footer_bar()}
    </section>
    """)

    # COMMODITY CARD RENDERER (4 cards per editorial page)
    def render_commodity_pages(chunked_items, section_code, section_title, section_kicker, start_pg, is_cond_note=False):
        out = []
        for idx, group in enumerate(chunked_items):
            pg_num = start_pg + idx
            cards_html = ""
            for item in group:
                extra_meta = ""
                if item.get("varieties"):
                    extra_meta = f"<div><dt>Varieties</dt><dd>{esc(item['varieties'])}</dd></div>"
                wa_link = (
                    "https://wa.me/917300792827?text="
                    + urllib_quote(f"Hello Aavora Global (Essentials), please quote {item['name']} ({item['aavoraRef']}).")
                )
                web_quote = f"https://aavoraglobal.in/essentials/request-quotation?product={urllib_quote(item['name'])}"
                cards_html += f"""
                <article class="comm-card">
                  <div class="comm-media">
                    <img src="{file_uri(item['image'])}" alt="{esc(item['name'])}" />
                    <span class="comm-ref">{esc(item['aavoraRef'])}</span>
                    <span class="comm-form">{esc(item['form'])}</span>
                  </div>
                  <div class="comm-body">
                    <div class="comm-head">
                      <h3>{esc(item['name'])}</h3>
                      <span class="comm-origin">Origin: {esc(item['origin'])}</span>
                    </div>
                    <p class="comm-desc">{esc(item['description'])}</p>
                    <dl class="comm-specs">
                      {extra_meta}
                      <div><dt>Grade / Specs</dt><dd>{esc(item['gradeSpecs'])}</dd></div>
                      <div><dt>Packaging</dt><dd>{esc(item['packaging'])}</dd></div>
                      <div><dt>Suggested MOQ</dt><dd>{esc(item['moq'])}</dd></div>
                      <div class="comm-price-row"><dt>Indicative FOB</dt><dd>{esc(item['indicativeFob'])}</dd></div>
                    </dl>
                    <div class="comm-actions">
                      <a href="{web_quote}" class="comm-btn-web">Request Quotation</a>
                      <a href="{wa_link}" class="comm-btn-wa">WhatsApp Inquiry</a>
                    </div>
                  </div>
                </article>
                """
            note_html = (
                "<p class='section-footnote'>* Sourcing of additional agricultural commodities is strictly subject to verified supplier confirmation, prevailing harvest balance, and active export regulations.</p>"
                if is_cond_note
                else "<p class='section-footnote'>* Prices shown are indicative FOB USD/MT ranges subject to current harvest arrivals, grade, packing format, and final written quotation.</p>"
            )
            out.append(f"""
            <section class="page content-page" id="page-{pg_num}">
              {header_bar(f"{section_code} · {section_title}", pg_num)}
              <div class="page-main">
                <div class="sec-title-row">
                  <div>
                    <p class="kicker">{esc(section_kicker)}</p>
                    <h2>{esc(section_title)} <small>({idx + 1} / {len(chunked_items)})</small></h2>
                  </div>
                </div>
                <div class="comm-grid-2x2">{cards_html}</div>
                {note_html}
              </div>
              {footer_bar()}
            </section>
            """)
        return out

    from urllib.parse import quote as urllib_quote

    pages.extend(render_commodity_pages(veg_pages, "01", "Fresh Indian Vegetables Collection", "COLLECTION A · FRESH PRODUCE EXPORTS (COMMON & SPECIALTY)", p_veg_start))
    pages.extend(render_commodity_pages(whole_pages, "02", "Whole Indian Spices Collection", "COLLECTION B1 · WHOLE SPICES & HARVEST COMMODITIES", p_whole_start))
    pages.extend(render_commodity_pages(ground_pages, "03", "Ground Spices & Custom Blends", "COLLECTION B2 · POWDERED SPICES & BLENDS", p_ground_start))
    pages.extend(render_commodity_pages(agri_pages, "04", "Pulses, Rice & Oilseeds", "ADDITIONAL AGRICULTURAL COMMODITIES (SUPPLIER VERIFIED)", p_agri_start, is_cond_note=True))

    # PAGE 23 — PACKAGING & EXPORT CAPABILITIES
    pages.append(f"""
    <section class="page content-page" id="page-{p_packaging}">
      {header_bar("Packaging & Export Capabilities", p_packaging)}
      <div class="page-main">
        <p class="kicker">EXPORT PACKING FORMATS BY COMMODITY CLASS</p>
        <h2>Packaging &amp; Containerization Capabilities</h2>
        <p class="subcopy">Packaging specifications are matched explicitly to product moisture sensitivity, shelf-life needs, air vs. sea transit duration, and importer retail or foodservice channel rules.</p>

        <table class="price-table">
          <thead>
            <tr>
              <th>Packaging Format</th>
              <th>Suitable Commodities</th>
              <th>Material &amp; Moisture / Airflow Spec</th>
              <th>Typical Export Mode</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>100g, 250g, 500g &amp; 1 kg Retail</strong></td>
              <td>Turmeric, Chilli, Cumin, Coriander, Pepper Powders, Whole Spices, Basmati Rice</td>
              <td>Food-grade laminated stand-up pouches, vacuum brick bags, or printed cartons (custom branding subject to supplier capability)</td>
              <td>Dry Container / Air Courier / LCL</td>
            </tr>
            <tr>
              <td><strong>5 kg &amp; 10 kg Cartons / Packs</strong></td>
              <td>Green Chillies, Okra, Curry Leaves, Leafy Greens, Tomatoes, Baby Corn, Spices</td>
              <td>5-ply ventilated perforated CFB export cartons with absorbent/breathable liners; foil inner barrier packs for spices</td>
              <td>Priority Air Cargo / Reefer Pallet</td>
            </tr>
            <tr>
              <td><strong>25 kg Bulk Trade Packs</strong></td>
              <td>All Whole &amp; Ground Spices, Garlic, Fresh Ginger, Onions, Potatoes, Pulses, Rice</td>
              <td>Double-poly-lined multi-wall kraft bags, food-grade PP sacks, woven jute, or high-barrier corrugated master boxes</td>
              <td>LCL / 20ft / 40ft Dry &amp; Reefer FCL</td>
            </tr>
            <tr>
              <td><strong>50 kg Bulk Wholesale Sacks</strong></td>
              <td>Red/White Onions, Potatoes, Whole Chillies, Turmeric Fingers, Rice, Chickpeas, Lentils</td>
              <td>Heavy-duty breathable leno mesh bags, Hessian jute, or laminated BOPP/PP woven sacks for high-volume port handling</td>
              <td>20ft / 40ft Full Container Load</td>
            </tr>
            <tr>
              <td><strong>Custom Private-Label</strong></td>
              <td>Ground Spices, Custom Blends, Selected Retail Packs</td>
              <td>Buyer-supplied print artwork, barcodes, nutrition panels, and language labeling — coordinated strictly subject to capability &amp; label MOQs</td>
              <td>Confirmed Per Artwork Brief</td>
            </tr>
          </tbody>
        </table>

        <div class="disclaimer-box">
          <strong>Important Distinction:</strong> Fresh perishable vegetables strictly use breathable mesh bags or ventilated CFB cartons, whereas hygroscopic ground spices (onion, garlic, cumin, cardamom) require food-grade moisture/aroma barriers.
        </div>
      </div>
      {footer_bar()}
    </section>
    """)

    # PAGE 24 — QUALITY & COMPLIANCE READINESS
    compliance_cards = [
        ("IEC (Importer-Exporter Code)", "Mandatory foundational Indian foreign trade registration under DGFT for commercial cross-border invoicing and customs clearance."),
        ("APEDA Registration", "Applicable Indian agricultural export board governance covering scheduled fresh fruits, vegetables, rice, groundnuts, and pulses where regulated."),
        ("Spices Board CRES", "Certificate of Registration as Exporter of Spices required for covered Indian spice shipments under Spices Board export oversight where applicable."),
        ("FSSAI Licensing", "Food Safety and Standards Authority of India licensing applicable to food-grade processing, grinding, and packing partners."),
        ("Phytosanitary Certification", "Official quarantine inspection certificates arranged through authorized Indian plant quarantine offices prior to port dispatch when required by destination."),
        ("Laboratory, MRL &amp; Aflatoxin Testing", "Independent NABL-accredited third-party testing for pesticide MRLs, aflatoxin limits (groundnuts/chillies/nutmeg), microbiological load, Sudan dye-free status, and moisture coordinated per shipment when specified."),
        ("Batch Traceability", "Lot marking linking supplier origin, harvest clean batch, pack date, and shipping container ID for commercial recall transparency."),
        ("Destination-Specific Rules", "Compliance documentation (e.g., EU Traces/MRL tolerances, GCC/SFDA standards, US FDA Prior Notice, poppy-seed import permits) verified prior to order dispatch."),
    ]
    comp_html = "".join(f'<div class="pillar-card"><h3>{t}</h3><p>{d}</p></div>' for t, d in compliance_cards)
    pages.append(f"""
    <section class="page content-page" id="page-{p_compliance}">
      {header_bar("Quality Assurance & Export Regulatory Framework", p_compliance)}
      <div class="page-main">
        <p class="kicker">TRANSPARENT TRADE COMPLIANCE · NO UNVERIFIED CERTIFICATION CLAIMS</p>
        <h2>Quality Control, Testing &amp; Export Documentation</h2>
        <p class="subcopy">Aavora Essentials coordinates regulatory filings and pre-shipment laboratory verifications cleanly alongside approved packhouses and customs brokers. Certifications and lab reports are verified specifically per lot and never overstated.</p>
        <div class="pillars-grid">{comp_html}</div>
      </div>
      {footer_bar()}
    </section>
    """)

    # PAGE 25 — ENQUIRY & CONTACT
    pages.append(f"""
    <section class="page content-page enquiry-page" id="page-{p_enquiry}">
      {header_bar("Export Enquiry & Contact Desk", p_enquiry)}
      <div class="page-main">
        <p class="kicker">REQUEST AN EXPORT QUOTATION</p>
        <h2>Start Your Agricultural Import Brief</h2>
        <p class="subcopy">Submit single or multi-product requirements online or via WhatsApp. Include the details below so our Jodhpur trade desk can obtain accurate supplier confirmations cleanly:</p>

        <div class="enquiry-checklist-grid">
          <div class="chk-card"><strong>1. Buyer &amp; Destination</strong><span>Company Name, Importing Country &amp; Target Port (e.g., Jebel Ali, Jeddah, Rotterdam, Singapore, London)</span></div>
          <div class="chk-card"><strong>2. Commodity &amp; Form</strong><span>Product Name(s), Reference Code (AV-ESS-*), Fresh / Whole / Powdered Form</span></div>
          <div class="chk-card"><strong>3. Grade &amp; Quantity</strong><span>Preferred Purity / Calibre / Sizing and Trial vs. Wholesale / Container Tonnage</span></div>
          <div class="chk-card"><strong>4. Packing &amp; Incoterm</strong><span>100g–1kg Retail or 5–50kg Bulk Spec + FOB, CIF, or CFR Preference</span></div>
        </div>

        <div class="contact-card-dark">
          <div class="wordmark"><span>AAVORA</span> <small>GLOBAL</small></div>
          <p class="cc-sub">AAVORA ESSENTIALS · AGRICULTURAL EXPORT DIVISION</p>
          <p class="cc-loc">Jodhpur, Rajasthan – India</p>
          <div class="cc-links">
            <a href="https://aavoraglobal.in/essentials/request-quotation" class="cc-btn-primary">Open Online Multi-Product Quote Form</a>
            <a href="https://wa.me/917300792827?text=Hello%20Aavora%20Global%20(Aavora%20Essentials)%2C%20we%20would%20like%20to%20request%20an%20export%20quotation." class="cc-btn-wa">WhatsApp Trade Desk: +91 7300792827</a>
          </div>
          <p class="cc-url">Website: <a href="https://aavoraglobal.in/essentials">https://aavoraglobal.in/essentials</a></p>
        </div>

        <div class="disclaimer-box">
          <strong>Disclaimer:</strong> {disclaimer}
        </div>
      </div>
      {footer_bar()}
    </section>
    """)

    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Aavora Essentials — Comprehensive Indian Agricultural Export Catalogue</title>
<style>
  @page {{
    size: A4 portrait;
    margin: 0;
  }}
  * {{
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }}
  body {{
    margin: 0;
    font-family: "DM Sans", "Segoe UI", Arial, sans-serif;
    color: #1b241d;
    background: #f8f6ef;
    font-size: 9.5pt;
    line-height: 1.45;
  }}
  .page {{
    width: 210mm;
    height: 297mm;
    padding: 12mm 13mm 11mm;
    position: relative;
    display: flex;
    flex-direction: column;
    background: #f8f6ef;
    page-break-after: always;
    overflow: hidden;
  }}
  .page:last-child {{
    page-break-after: auto;
  }}
  h1, h2, h3 {{
    font-family: "Playfair Display", Georgia, serif;
    font-weight: 400;
    margin: 0;
    color: #152b1d;
  }}
  .kicker {{
    margin: 0 0 4px;
    font-size: 7.5pt;
    font-weight: 700;
    letter-spacing: 0.18em;
    color: #6b4c35;
    text-transform: uppercase;
  }}
  .subcopy {{
    margin: 5px 0 12px;
    font-size: 8.8pt;
    color: #3f4e43;
    line-height: 1.5;
  }}

  /* Cover */
  .cover-page {{
    background: #1c412b;
    background-color: #1c412b;
    color: #f8f6ef;
    justify-content: space-between;
    padding: 16mm 16mm 14mm;
  }}
  .cover-top {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(248, 246, 239, 0.2);
    padding-bottom: 10px;
  }}
  .wordmark span {{
    font-family: "Playfair Display", Georgia, serif;
    font-size: 17pt;
    letter-spacing: 0.22em;
    color: #f8f6ef;
  }}
  .wordmark small {{
    font-size: 8.5pt;
    letter-spacing: 0.28em;
    color: #d6c5a3;
    margin-left: 4px;
  }}
  .division-tag {{
    font-size: 7.5pt;
    font-weight: 700;
    letter-spacing: 0.16em;
    color: #cce0ca;
  }}
  .cover-hero-img {{
    height: 122mm;
    border: 1px solid rgba(248, 246, 239, 0.25);
    overflow: hidden;
    margin: 10px 0;
  }}
  .cover-hero-img img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }}
  .cover-body .kicker {{
    color: #d6c5a3;
  }}
  .cover-body h1 {{
    font-size: 29pt;
    line-height: 1.08;
    color: #ffffff;
    margin-bottom: 10px;
  }}
  .cover-body .lead {{
    font-size: 10pt;
    line-height: 1.6;
    color: rgba(248, 246, 239, 0.88);
    margin: 0 0 14px;
  }}
  .cover-meta-grid {{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px 16px;
    padding-top: 12px;
    border-top: 1px solid rgba(248, 246, 239, 0.22);
  }}
  .cover-meta-grid strong {{
    display: block;
    font-size: 7pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #c5dfc7;
  }}
  .cover-meta-grid span {{
    font-size: 8.8pt;
    color: #fff;
  }}

  /* Running Header / Footer */
  .page-head {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 6px;
    margin-bottom: 9px;
    border-bottom: 1px solid rgba(28, 65, 43, 0.22);
    font-size: 7.5pt;
    color: #516747;
  }}
  .ph-left strong {{
    color: #1c412b;
  }}
  .ph-right {{
    display: flex;
    align-items: center;
    gap: 10px;
  }}
  .back-toc-link {{
    color: #1c412b;
    font-weight: 700;
    text-decoration: none;
    border: 1px solid rgba(28, 65, 43, 0.35);
    padding: 1px 6px;
    background: #eae3d3;
  }}
  .page-num-pill {{
    font-weight: 700;
    color: #6b4c35;
  }}
  .page-main {{
    flex: 1;
    display: flex;
    flex-direction: column;
  }}
  .page-main h2 {{
    font-size: 18pt;
    line-height: 1.12;
  }}
  .page-main h2 small {{
    font-size: 10.5pt;
    color: #6b4c35;
    font-family: "DM Sans", sans-serif;
    font-weight: 600;
  }}
  .page-foot {{
    margin-top: auto;
    padding-top: 6px;
    border-top: 1px solid rgba(28, 65, 43, 0.16);
    display: flex;
    justify-content: space-between;
    font-size: 7pt;
    color: #516747;
  }}

  /* TOC */
  .toc-list {{
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 8px 0 14px;
  }}
  .toc-row {{
    display: flex;
    align-items: baseline;
    gap: 10px;
    padding: 8px 10px;
    background: #fff;
    border: 1px solid rgba(28, 65, 43, 0.15);
    text-decoration: none;
    color: #1b241d;
  }}
  .toc-num {{
    font-weight: 700;
    color: #1c412b;
    font-size: 9pt;
    width: 22px;
  }}
  .toc-title {{
    font-weight: 600;
    font-size: 9.2pt;
  }}
  .toc-dots {{
    flex: 1;
    border-bottom: 1px dotted rgba(107, 76, 53, 0.45);
  }}
  .toc-pg {{
    font-weight: 700;
    color: #6b4c35;
    font-size: 8.5pt;
  }}
  .index-summary-cards {{
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-bottom: 14px;
  }}
  .idx-box {{
    padding: 10px;
    background: #eae3d3;
    border-left: 3px solid #1c412b;
  }}
  .idx-box strong {{
    display: block;
    font-family: "Playfair Display", Georgia, serif;
    font-size: 18pt;
    color: #1c412b;
  }}
  .idx-box span {{
    font-size: 7.5pt;
    color: #36453a;
    line-height: 1.35;
  }}
  .disclaimer-box {{
    margin-top: auto;
    padding: 9px 12px;
    background: #eae3d3;
    border-left: 3px solid #6b4c35;
    font-size: 7.8pt;
    color: #423326;
    line-height: 1.45;
  }}

  /* Overview & Compliance Grids */
  .pillars-grid {{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-top: 6px;
  }}
  .pillar-card {{
    padding: 11px 12px;
    background: #ffffff;
    border: 1px solid rgba(28, 65, 43, 0.16);
  }}
  .pillar-card h3 {{
    font-size: 11pt;
    color: #1c412b;
    margin-bottom: 4px;
  }}
  .pillar-card p {{
    margin: 0;
    font-size: 8.2pt;
    color: #39483d;
    line-height: 1.45;
  }}

  /* Tables */
  .price-table {{
    width: 100%;
    border-collapse: collapse;
    margin-top: 4px;
    background: #fff;
    font-size: 7.7pt;
  }}
  .price-table th {{
    background: #1c412b;
    color: #f8f6ef;
    text-align: left;
    padding: 6px 7px;
    font-size: 7.2pt;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }}
  .price-table td {{
    padding: 5.5px 7px;
    border-bottom: 1px solid rgba(28, 65, 43, 0.12);
    vertical-align: top;
  }}
  .price-table tr:nth-child(even) td {{
    background: #f5f2ea;
  }}
  .price-col {{
    font-weight: 700;
    color: #1c412b;
    white-space: nowrap;
  }}

  /* 2x2 Product Grid per Page */
  .sec-title-row {{
    margin-bottom: 8px;
  }}
  .comm-grid-2x2 {{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }}
  .comm-card {{
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border: 1px solid rgba(28, 65, 43, 0.2);
    height: 115mm;
    overflow: hidden;
  }}
  .comm-media {{
    position: relative;
    height: 39mm;
    background: #eae3d3;
    overflow: hidden;
  }}
  .comm-media img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }}
  .comm-ref, .comm-form {{
    position: absolute;
    top: 5px;
    padding: 2px 6px;
    font-size: 6.5pt;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }}
  .comm-ref {{
    left: 6px;
    background: rgba(28, 65, 43, 0.92);
    color: #fff;
  }}
  .comm-form {{
    right: 6px;
    background: rgba(248, 246, 239, 0.95);
    color: #6b4c35;
  }}
  .comm-body {{
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 7px 9px 7px;
  }}
  .comm-head {{
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 6px;
    margin-bottom: 2px;
  }}
  .comm-head h3 {{
    font-size: 11pt;
    line-height: 1.15;
    color: #152b1d;
  }}
  .comm-origin {{
    font-size: 6.5pt;
    font-weight: 700;
    color: #516747;
    white-space: nowrap;
  }}
  .comm-desc {{
    margin: 0 0 5px;
    font-size: 7.2pt;
    color: #465349;
    line-height: 1.32;
  }}
  .comm-specs {{
    margin: 0 0 6px;
    border-top: 1px solid rgba(28, 65, 43, 0.14);
  }}
  .comm-specs > div {{
    display: grid;
    grid-template-columns: 64px 1fr;
    gap: 5px;
    padding: 2.5px 0;
    border-bottom: 1px solid rgba(28, 65, 43, 0.08);
    font-size: 6.9pt;
    line-height: 1.25;
  }}
  .comm-specs dt {{
    font-weight: 700;
    color: #6b4c35;
  }}
  .comm-specs dd {{
    margin: 0;
    color: #1b241d;
  }}
  .comm-price-row dd {{
    font-weight: 700;
    color: #1c412b;
  }}
  .comm-actions {{
    margin-top: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5px;
  }}
  .comm-btn-web, .comm-btn-wa {{
    text-align: center;
    padding: 4px 5px;
    font-size: 6.8pt;
    font-weight: 700;
    text-decoration: none;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }}
  .comm-btn-web {{
    background: #1c412b;
    color: #fff;
  }}
  .comm-btn-wa {{
    border: 1px solid #1c412b;
    color: #1c412b;
    background: #f8f6ef;
  }}
  .section-footnote {{
    margin: 6px 0 0;
    font-size: 6.8pt;
    color: #516747;
    font-style: italic;
  }}

  /* Contact Final Page */
  .enquiry-checklist-grid {{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin: 8px 0 18px;
  }}
  .chk-card {{
    padding: 12px;
    background: #fff;
    border: 1px solid rgba(28, 65, 43, 0.16);
  }}
  .chk-card strong {{
    display: block;
    font-size: 9pt;
    color: #1c412b;
    margin-bottom: 4px;
  }}
  .chk-card span {{
    font-size: 8pt;
    color: #465349;
    line-height: 1.45;
  }}
  .contact-card-dark {{
    padding: 20px;
    background: #1c412b;
    color: #f8f6ef;
    margin-bottom: 16px;
  }}
  .cc-sub {{
    margin: 4px 0 8px;
    font-size: 7.5pt;
    letter-spacing: 0.16em;
    color: #c5dfc7;
  }}
  .cc-loc {{
    margin: 0 0 14px;
    font-size: 10pt;
  }}
  .cc-links {{
    display: flex;
    gap: 10px;
    margin-bottom: 12px;
  }}
  .cc-btn-primary, .cc-btn-wa {{
    padding: 9px 14px;
    text-decoration: none;
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }}
  .cc-btn-primary {{
    background: #eae3d3;
    color: #152b1d;
  }}
  .cc-btn-wa {{
    border: 1px solid rgba(248, 246, 239, 0.55);
    color: #fff;
  }}
  .cc-url {{
    margin: 0;
    font-size: 8.5pt;
  }}
  .cc-url a {{
    color: #d6c5a3;
  }}
</style>
</head>
<body>
{''.join(pages)}
</body>
</html>
"""
    return html, toc_entries, {
        "p_cover": p_cover,
        "p_toc": p_toc,
        "p_overview": p_overview,
        "p_pricing": p_pricing,
        "p_veg_start": p_veg_start,
        "p_whole_start": p_whole_start,
        "p_ground_start": p_ground_start,
        "p_agri_start": p_agri_start,
        "p_packaging": p_packaging,
        "p_compliance": p_compliance,
        "p_enquiry": p_enquiry,
        "total_pages": total_pages,
    }


def add_bookmarks_and_internal_links(raw_pdf_path, out_pdf_path, toc_entries, pmap):
    doc = fitz.open(raw_pdf_path)
    actual_pages = len(doc)

    # Optimize embedded image resolution/compression for crisp WhatsApp & email delivery (~3-5 MB)
    try:
        doc.rewrite_images(dpi_threshold=150, dpi_target=120, quality=72, lossy=True, lossless=True)
    except Exception as exc:
        print("rewrite_images note:", exc)

    # Set clean PDF document metadata (no supplier leaks, no unapproved email)
    doc.set_metadata({
        "title": "Aavora Essentials — Comprehensive Indian Agricultural Export Catalogue",
        "author": "Aavora Global",
        "subject": "Fresh Indian Vegetables, Whole & Ground Spices, Pulses, Rice & Oilseeds (B2B Export)",
        "keywords": "Aavora Essentials, Indian Agricultural Exports, Spices, Vegetables, Basmati Rice, Pulses, FOB USD/MT",
        "creator": "Aavora Global Export Desk (https://aavoraglobal.in)",
    })

    # Convert HTML #page-N links into native PDF internal goto links so they jump smoothly inside every PDF reader!
    for page in doc:
        for link in list(page.get_links()):
            uri = link.get("uri", "")
            m = re.match(r".*#page-(\d+)$", uri)
            if m:
                target_pg = max(0, min(actual_pages - 1, int(m.group(1)) - 1))
                page.delete_link(link)
                page.insert_link({
                    "kind": fitz.LINK_GOTO,
                    "from": link["from"],
                    "page": target_pg,
                    "to": fitz.Point(0, 0),
                })

    # Build PDF Outline / Bookmarks
    toc = [
        [1, "Cover — Aavora Essentials", min(actual_pages, pmap["p_cover"])],
        [1, "Table of Contents (Index)", min(actual_pages, pmap["p_toc"])],
        [1, "Export Positioning & Buyer Framework", min(actual_pages, pmap["p_overview"])],
        [1, "Indicative FOB Export Pricing Summary", min(actual_pages, pmap["p_pricing"])],
        [1, "01. Fresh Indian Vegetables (24)", min(actual_pages, pmap["p_veg_start"])],
        [1, "02. Whole Indian Spices (23)", min(actual_pages, pmap["p_whole_start"])],
        [1, "03. Ground Spices & Blends (12)", min(actual_pages, pmap["p_ground_start"])],
        [1, "04. Pulses, Rice & Oilseeds (9)", min(actual_pages, pmap["p_agri_start"])],
        [1, "05. Packaging & Export Capabilities", min(actual_pages, pmap["p_packaging"])],
        [1, "06. Quality & Export Regulatory Readiness", min(actual_pages, pmap["p_compliance"])],
        [1, "07. Export Enquiry & Contact Desk", min(actual_pages, pmap["p_enquiry"])],
    ]
    doc.set_toc(toc)
    doc.save(out_pdf_path, garbage=4, deflate=True, clean=True)
    doc.close()


def main():
    data = load_catalog_data()
    html, toc_entries, pmap = build_html(data)
    with open(TMP_HTML, "w", encoding="utf-8") as f:
        f.write(html)

    print("Rendering PDF via headless Chromium...", flush=True)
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

    add_bookmarks_and_internal_links(RAW_PDF, OUT_PDF, toc_entries, pmap)
    try:
        os.remove(RAW_PDF)
    except OSError:
        pass

    doc = fitz.open(OUT_PDF)
    sz = os.path.getsize(OUT_PDF)
    print(f"GENERATED PDF: {OUT_PDF} | Pages={len(doc)} (expected {pmap['total_pages']}) | Size={sz/1024:.1f} KB | Bookmarks={len(doc.get_toc())}", flush=True)
    doc.close()


if __name__ == "__main__":
    main()
