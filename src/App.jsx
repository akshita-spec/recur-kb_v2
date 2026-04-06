import { useState, useEffect, useRef } from "react";
const CATEGORIES = [
  { id: "getting-started", label: "Getting Started", color: "#7C3AED", sections: [
    { id: "welcome", icon: "🏠", label: "About Recur Club", title: "About Recur Club", desc: "What we do, why we exist, and our mission" },
    { id: "products", icon: "📦", label: "Our Products", title: "Products \u2014 Recur Swift, Recur Scale & AICA", desc: "The product suite that powers everything" },
    { id: "ecosystem", icon: "🌐", label: "User Ecosystem", title: "The Recur Ecosystem", desc: "Borrowers, Lenders, Partners, and Internal Team" },
  ]},
  { id: "platform", label: "Platform Deep Dive", color: "#0891B2", sections: [
    { id: "platform-overview", icon: "💻", label: "AICA Platform", title: "AICA Platform Walkthrough", desc: "Every screen, tab, and feature explained" },
    { id: "aica-report", icon: "📊", label: "AICA Report", title: "The AICA Report \u2014 Company Credit Profile", desc: "10+ sections of AI-powered credit analysis" },
    { id: "admin", icon: "\u2699\uFE0F", label: "Admin & Config", title: "Admin, Settings & Configuration", desc: "Team, partners, lenders, investment preferences" },
  ]},
  { id: "workflows", label: "Workflows & Processes", color: "#059669", sections: [
    { id: "deal-lifecycle", icon: "🔄", label: "Deal Lifecycle", title: "Deal Lifecycle & Statuses", desc: "From lead to disbursal \u2014 the full journey" },
    { id: "borrower-journey", icon: "🧑\u200D💼", label: "Borrower Journey", title: "The Borrower Journey", desc: "What a company experiences end to end" },
    { id: "internal-roles", icon: "👥", label: "Team Roles", title: "Internal Team & Roles", desc: "CapC, DCM, Ops, Product \u2014 who does what" },
  ]},
  { id: "reference", label: "Reference", color: "#DC2626", sections: [
    { id: "debt-products", icon: "💰", label: "Debt Products", title: "Debt Products Explained", desc: "All products across Recur Swift & Scale" },
    { id: "glossary", icon: "📖", label: "Glossary", title: "Key Terms & Glossary", desc: "Finance + platform jargon decoded" },
  ]},
];
const ALL_SECTIONS = CATEGORIES.flatMap(c => c.sections);

function Screenshot({ src, caption }) {
  return (
    <div style={{ margin: "14px 0" }}>
      <div style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden", background: "#f9f9f9" }}>
        <img src={`/screenshots/${src}`} alt={caption || ""} style={{ width: "100%", display: "block" }} onError={(e) => { e.target.style.display = "none"; }} />
      </div>
      {caption && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 5, textAlign: "center", fontStyle: "italic" }}>\u2191 {caption}</div>}
    </div>
  );
}

function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {items.map((item, i) => (
        <div key={i} style={{ border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden", background: open === i ? "var(--card-active)" : "var(--card)" }}>
          <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", padding: "12px 15px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13, color: "var(--text-primary)", textAlign: "left" }}>
            <span>{item.q}</span>
            <span style={{ transform: open === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", fontSize: 10, opacity: 0.4 }}>\u25BC</span>
          </button>
          {open === i && <div style={{ padding: "0 15px 13px", fontSize: 13, lineHeight: 1.65, color: "var(--text-secondary)" }}>{item.a}</div>}
        </div>
      ))}
    </div>
  );
}

function WelcomeSection() {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #7C3AED08, #0891B208)", border: "1px solid var(--border)", borderRadius: 12, padding: 18, marginBottom: 20 }}>
        <div style={{ fontSize: 13.5, lineHeight: 1.7, color: "var(--text-secondary)" }}>
          <strong style={{ color: "var(--text-primary)" }}>Recur Club</strong> is India's first AI-native debt platform \u2014 advisory-led, AI-powered, and non-dilutive. We exist so that ambitious businesses never have to slow down for lack of capital. Our AI engine <strong style={{ color: "var(--text-primary)" }}>AICA</strong> evaluates businesses across 200+ parameters, and our team acts as an in-debt investment bank for every borrower.
        </div>
      </div>
      <Accordion items={[
        { q: "What is Recur Club?", a: "Recur Club is India's largest AI-native debt marketplace. Founded in 2021 by Eklavya Gupta and Abhinav Sherwal, we connect companies who need debt capital with 100+ institutional lenders \u2014 banks, NBFCs, AIFs, credit funds, and family offices. We act as a dedicated debt advisor, structuring the right capital at the right stage of a company's growth." },
        { q: "What problem do we solve?", a: "Raising debt in India has been slow, opaque, and fragmented. Recur Club makes it fast (unsecured loans in under 48 hours), transparent (borrowers see exactly where their deal stands), and founder-first (a dedicated Capital Consultant handles everything)." },
        { q: "Who are our customers?", a: "Startups (seed to Series D+), SMEs, MSMEs, and mid-sized corporates across SaaS, D2C, manufacturing, pharma, agriculture, solar, EVs, and more. Any business earning \u20B95 Cr+ in annual revenue can work with us." },
        { q: "How do we make money?", a: "We earn a fee (typically a % of the sanctioned amount) when a deal is successfully disbursed. For larger deals, we have mandate-based advisory fees. Fee is collected at the 'Fee Received' stage." },
        { q: "Our scale & milestones?", a: "Raised $50M Series A (Sept 2025) led by InfoEdge Ventures. Connected 2,000+ companies to 100+ lenders. Facilitated \u20B93,000+ Cr in debt sanctions. 30+ debt products. Goal: power 2% of India's $1T SME debt market by 2030." },
        { q: "Where are we based?", a: "Headquartered in Delhi, India. Expanding into Tier II and III cities. Platform: recur.aicatech.in (AICA). Website: recurclub.com." },
      ]} />
    </div>
  );
}

function ProductsSection() {
  const [active, setActive] = useState(0);
  const products = [
    { name: "Recur Swift", tagline: "Ultra-Fast Debt Up to \u20B910 Crores", color: "#7C3AED", audience: "Startups with \u20B95 Crores+ Revenue", what: "Fast-track product for early-stage startups. Unsecured, cashflow-based financing with minimal documentation. Capital in as little as 48 hours.", subs: ["Recurring Revenue Financing \u2014 SaaS/subscription businesses with MRR/ARR", "Working Capital Financing \u2014 short-term capital for ops, inventory, payroll"], url: "https://www.recurclub.com/products/recur-swift" },
    { name: "Recur Scale", tagline: "Larger Debt Up to \u20B9250 Crores", color: "#0891B2", audience: "Startups & SMEs with \u20B940 Crores+ Revenue", what: "For larger companies needing structured, higher-value debt. Covers secured and unsecured instruments with complex credit structuring.", subs: ["Secured Term Loans", "Venture Debt", "Invoice Financing (Sales/Purchase)", "Lease Financing (Operating + Finance)", "Structured Debt", "WCDL", "Bill Discounting", "Vendor Financing", "Channel Financing"], url: "https://www.recurclub.com/products/recur-scale" },
    { name: "AICA \u2014 AI Credit Analyst", tagline: "AI-Powered Credit Analysis Engine", color: "#059669", audience: "Used internally + trusted by 100+ lenders", what: "Proprietary AI engine evaluating businesses across 200+ parameters. Generates credit reports from GST, bank statements, MCA, bureaus, and financials. Not just internal \u2014 it's a product trusted by 100+ financial institutions.", subs: ["Auto-generated credit reports (Overview, Financials, Compliances, Risk Grade)", "Ask AICA chatbot for natural language queries", "Debt Options matching engine", "Magic Upload (smart document ingestion)", "PDF report generation for lenders"], url: "https://www.aicatech.in/" },
  ];
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 16 }}>
        Recur Club has three core products. <strong>Recur Swift</strong> and <strong>Recur Scale</strong> are borrower-facing (different scale/speed), while <strong>AICA</strong> is the AI engine powering everything.
      </p>
      <div style={{ display: "flex", gap: 7, marginBottom: 16, flexWrap: "wrap" }}>
        {products.map((p, i) => (
          <button key={i} onClick={() => setActive(i)} style={{ padding: "7px 15px", borderRadius: 20, border: active === i ? `2px solid ${p.color}` : "1px solid var(--border)", background: active === i ? `${p.color}10` : "var(--card)", color: active === i ? p.color : "var(--text-secondary)", fontWeight: active === i ? 700 : 500, fontSize: 12.5, cursor: "pointer" }}>{p.name}</button>
        ))}
      </div>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 22, borderLeft: `4px solid ${products[active].color}` }}>
        <div style={{ fontSize: 17, fontWeight: 800, color: "var(--text-primary)", marginBottom: 2 }}>{products[active].name}</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: products[active].color, marginBottom: 3 }}>{products[active].tagline}</div>
        <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginBottom: 14 }}>Target: {products[active].audience}</div>
        <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>{products[active].what}</div>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-primary)", marginBottom: 6 }}>Includes:</div>
        {products[active].subs.map((s, j) => (
          <div key={j} style={{ display: "flex", gap: 7, marginBottom: 4, fontSize: 12.5, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            <span style={{ color: products[active].color }}>\u2192</span> {s}
          </div>
        ))}
        <a href={products[active].url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 14, padding: "7px 15px", borderRadius: 7, background: products[active].color, color: "#fff", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>Learn more \u2197</a>
      </div>
    </div>
  );
}

function EcosystemSection() {
  const [a, setA] = useState(0);
  const users = [
    { type: "Borrower", color: "#7C3AED", who: "Startups, SMEs, MSMEs, corporates seeking debt", portal: "/company/*", what: ["Signs up on Recur or is added via 'Add Lead'", "Uploads financial data (bank statements, GST, financials, KYC)", "Gets AI-generated AICA credit report", "Receives debt product recommendations with lender matches", "Signs mandate to formalise advisory", "Tracks deal progress in Borrower Portal"] },
    { type: "Lender", color: "#0891B2", who: "Banks, NBFCs, AIFs, credit funds, family offices (100+)", portal: "/lender/*", what: ["Sets investment preferences (product, eligibility, sectors)", "Receives matched deals from DCM team", "Reviews AICA reports & dataroom", "Issues IPA \u2192 Sanction Letter \u2192 Disbursal", "Can accept, pass, or request more info"] },
    { type: "Partner", color: "#059669", who: "CAs, financial advisors, DSAs, consultants", portal: "Partner view (limited)", what: ["Signs up via partner invite link", "Refers companies to Recur Club", "Tracks deal progress for referrals", "Earns referral fees on disbursals", "Limited access \u2014 no admin controls"] },
    { type: "Recur Team", color: "#DC2626", who: "CapC, DCM, Ops, Product, Tech, Leadership", portal: "/investor/app/*", what: ["Manages entire deal pipeline via admin portal", "Assigns leads \u2192 creates mandates \u2192 shares deals", "Monitors data collection and deal progress", "Uses AICA reports for credit analysis", "Handles Magic Upload and borrower onboarding"] },
  ];
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>Four user types interact within the Recur ecosystem.</p>
      <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
        {users.map((u, i) => (
          <button key={i} onClick={() => setA(i)} style={{ padding: "6px 13px", borderRadius: 20, border: a === i ? `2px solid ${u.color}` : "1px solid var(--border)", background: a === i ? `${u.color}10` : "var(--card)", color: a === i ? u.color : "var(--text-secondary)", fontWeight: a === i ? 700 : 500, fontSize: 12, cursor: "pointer" }}>{u.type}</button>
        ))}
      </div>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18, borderLeft: `4px solid ${users[a].color}` }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: users[a].color, marginBottom: 2 }}>{users[a].type}</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12, fontStyle: "italic" }}>{users[a].who}</div>
        {users[a].what.map((item, j) => (
          <div key={j} style={{ display: "flex", gap: 7, marginBottom: 4, fontSize: 12.5, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            <span style={{ color: users[a].color, fontWeight: 700, minWidth: 14 }}>{j+1}.</span>{item}
          </div>
        ))}
        <div style={{ marginTop: 12, padding: "6px 10px", background: `${users[a].color}06`, borderRadius: 7, fontSize: 11, color: users[a].color, fontWeight: 600, fontFamily: "monospace" }}>Portal: {users[a].portal}</div>
      </div>
    </div>
  );
}

function PlatformSection() {
  const [t, setT] = useState(0);
  const tabs = [
    { name: "Leads", desc: "Starting point \u2014 all companies in the pipeline", img: "leads.jpg", cap: "Leads page \u2014 12,000+ companies with status, owner, source tracking", details: [
      { l: "What it is", t: "Table of all companies added to Recur \u2014 inbound sign-ups, partner referrals, or manual additions." },
      { l: "Key columns", t: "Company Name, Lead Owner, Status, Relationship Status, Lead Source, Green Channel, Preliminary Check, Partner Name." },
      { l: "Key actions", t: "Search/Add Lead, Add Lead (CIN/PAN/GSTIN lookup), assign owners, comments, filter/sort, saved views." },
      { l: "Who uses it", t: "CapC team. They qualify leads and convert them into mandates." },
    ]},
    { name: "Deals", desc: "Active deals \u2014 Deal View and Mandate View", img: "deals-deal-view.jpg", cap: "Deal View \u2014 one row per company-lender pair with status, product, amount", details: [
      { l: "Deal View", t: "One row per company-lender pair. Columns: Company, Lender, Product, Status, Responsibility (CapC/DCM), Comments, Amount, Closing Month." },
      { l: "Mandate View", t: "Groups deals by mandate. Expandable rows show individual lender deals underneath." },
      { l: "Comments thread", t: "Side panel for timestamped notes, call logs, @mentions." },
    ]},
    { name: "Debt Options", desc: "AI-matched products by approval probability", img: "debt-options.jpg", cap: "Debt Options \u2014 product recommendations with probability scores and lender matches", details: [
      { l: "What it shows", t: "AICA recommends products ranked by match probability. Shows product, probability %, lenders matched, amount, tenure, ROI, security." },
      { l: "Edit Profile", t: "Adjust financials (Audited/Discussion/Actual) to re-run matching." },
      { l: "Share Mandate", t: "Creates actual deals with matched lenders. Bridges CapC and DCM work." },
    ]},
    { name: "Dataroom", desc: "Secure document vault per company", img: "dataroom.jpg", cap: "Dataroom \u2014 organized folders for financials, KYC, debt schedule", details: [
      { l: "Folders", t: "Audited Financials, Additional Documents, Shareholding, Debt Schedule & Sanction Letters, Company KYC, Ageing Details." },
      { l: "Features", t: "Active/Archived tabs, status tracking, 'Download New' for bulk download." },
    ]},
    { name: "Data Pending", desc: "Track missing documents", img: "data-pending.jpg", cap: "Data Pending \u2014 outstanding document requests with completion tracking", details: [
      { l: "What it is", t: "Lists all pending data requests \u2014 bank statements, GST connect, ageing, projections, bureau consent, PAN, Aadhaar." },
      { l: "Actions", t: "Mark Complete, Add Clarification, Update Duration, Archive, Compose Email." },
    ]},
    { name: "Magic Upload", desc: "Smart email document ingestion", img: "magic-upload.jpg", cap: "Magic Upload \u2014 auto-classifies emailed documents by type", details: [
      { l: "How it works", t: "Documents emailed to Recur inbox are auto-captured, classified by type, and tagged to the right org." },
      { l: "Tabs", t: "All, Tagged (auto-classified), Untagged (5,223+ files awaiting classification)." },
      { l: "Auto-classification", t: "Bank Statements, Debt Schedule, Sanction Letter, ITR Filings, GST Certificate, Director Aadhaar, and more." },
    ]},
  ];
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>The AICA platform is what the internal team uses daily. Click each section.</p>
      <div style={{ display: "flex", gap: 5, marginBottom: 14, flexWrap: "wrap" }}>
        {tabs.map((tab, i) => (
          <button key={i} onClick={() => setT(i)} style={{ padding: "6px 12px", borderRadius: 7, border: t === i ? "2px solid #0891B2" : "1px solid var(--border)", background: t === i ? "#0891B2" : "var(--card)", color: t === i ? "#fff" : "var(--text-secondary)", fontWeight: t === i ? 700 : 500, fontSize: 12, cursor: "pointer" }}>{tab.name}</button>
        ))}
      </div>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>{tabs[t].name}</div>
        <div style={{ fontSize: 12, color: "#0891B2", marginBottom: 10, fontStyle: "italic" }}>{tabs[t].desc}</div>
        <Screenshot src={tabs[t].img} caption={tabs[t].cap} />
        {tabs[t].details.map((d, j) => (
          <div key={j} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>{d.l}</div>
            <div style={{ fontSize: 12.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>{d.t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AicaReportSection() {
  const [t, setT] = useState(0);
  const tabs = [
    { name: "Overview", img: "aica-overview.jpg", cap: "AICA Report Overview \u2014 AI-generated company profile with Ask AICA chatbot", text: "The heart of every company profile. Shows: AI-generated company overview, sector tags, sectoral performance, basic details (PAN/CIN/GSTIN), industry outlook (market size, CAGR, growth drivers, risks), key competitors table, credit rating, management profiles with AI bios, financial summary (multi-year), funding history, and employee trends. The 'Ask AICA' chatbot lets you query anything about the company." },
    { name: "Risk Grade", img: "risk-grade.jpg", cap: "Credit Rating and Risk Grade \u2014 across 5 dimensions", text: "Credit ratings from CRISIL, CARE with outlook. Risk Grade across 5 dimensions: Business Operations, Financial, Management, Governance, Legal & Regulatory. Scale: Low \u2192 Medium \u2192 High \u2192 Severe." },
    { name: "Compliances", img: "compliances.jpg", cap: "GSTR-1, GSTR-3B, and EPF filing status month by month", text: "Month-by-month filing status. On-Time (\u2713), Delayed, Default (\u25CF), or Unavailable (\u2014). On-time % displayed prominently. Data source: MCA." },
    { name: "Financials", img: "financials.jpg", cap: "Audited Financials \u2014 Balance Sheet with multi-year data", text: "Three sub-tabs: Audited Financials (Balance Sheet, P&L, Cash Flow), Provisional Financials, Cashflow from Banking. Multi-year from FY19-20. Standalone/Consolidated toggle. AI actions: Summarize Auditor Comments, Key Audited Highlights." },
    { name: "Other Sections", text: "Related Parties \u2014 directors, holding cos, subsidiaries, shareholders >5%, JVs with risk scores. Legal & Risk Checks \u2014 regulatory checks (PEP, Sanctions, AML, Adverse Press, Watchlists) + legal cases. Credit Bureau \u2014 director scores (Equifax/Experian), DPD, overdue, enquiries. GST Revenue/Expenses \u2014 monthly trends. Banking \u2014 bank statement analysis. Debt Details \u2014 MCA charge details. Reconciliation \u2014 cross-source verification." },
  ];
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>When you click into any company, you see the AICA Report \u2014 a tabbed credit deep-dive powered by AI.</p>
      <div style={{ display: "flex", gap: 5, marginBottom: 14, flexWrap: "wrap" }}>
        {tabs.map((tab, i) => (
          <button key={i} onClick={() => setT(i)} style={{ padding: "6px 12px", borderRadius: 7, border: t === i ? "2px solid #0891B2" : "1px solid var(--border)", background: t === i ? "#0891B2" : "var(--card)", color: t === i ? "#fff" : "var(--text-secondary)", fontWeight: t === i ? 700 : 500, fontSize: 12, cursor: "pointer" }}>{tab.name}</button>
        ))}
      </div>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", marginBottom: 10 }}>{tabs[t].name}</div>
        {tabs[t].img && <Screenshot src={tabs[t].img} caption={tabs[t].cap} />}
        <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7 }}>{tabs[t].text}</div>
      </div>
      <Screenshot src="ask-aica.jpg" caption="Ask AICA \u2014 AI chatbot for querying company data" />
    </div>
  );
}

function AdminSection() {
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>Admin section controls team, partner, and lender management. Accessible via profile dropdown (top-right).</p>
      {[
        { title: "Manage Team", text: "Add/remove members, assign Admin roles, view verification status." },
        { title: "Manage Partners", text: "Track channel partners \u2014 Green Channel status, Profile Grade (Silver/Platinum), Partner Type, Partner Owner." },
        { title: "Manage Lenders", text: "100+ lender directory \u2014 Lender Type, Profile Grade, Lender Owner, active Investment Preferences count." },
        { title: "Investment Preferences", text: "27 loan templates defining what lenders look for. Completion %, last updated, active toggles. Powers the Debt Options matching." },
        { title: "Per-Company Actions (\u22EE menu)", text: "View Account, One Pager, Engagement Letter, Bureau & KYC Consent, NDA, Invite User, Export Report, Generate PDF, Compose Email, Manage Users." },
      ].map((item, i) => (
        <div key={i} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, marginBottom: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", marginBottom: 3 }}>{item.title}</div>
          <div style={{ fontSize: 12.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>{item.text}</div>
        </div>
      ))}
      <Screenshot src="settings.jpg" caption="Settings dropdown with all admin options" />
      <Screenshot src="manage-lenders.jpg" caption="Manage Lenders \u2014 lender directory with type, grade, owner" />
      <Screenshot src="investment-prefs.jpg" caption="Investment Preferences \u2014 27 loan templates with completion tracking" />
    </div>
  );
}

function DealLifecycleSection() {
  const [h, setH] = useState(null);
  const stages = [
    { s: "Lead Created", o: "CapC", d: "Company enters system. Lead owner assigned.", c: "#6B7280" },
    { s: "Data Collection", o: "CapC + Ops", d: "Borrower uploads docs. Team requests bank statements, GST, financials, KYC.", c: "#8B5CF6" },
    { s: "AICA Report Generated", o: "System / CapC", d: "AICA auto-generates credit report. CapC reviews and validates.", c: "#6366F1" },
    { s: "Mandate Created", o: "CapC", d: "Amount/tenure/product agreed. Mandate created + engagement letter shared.", c: "#3B82F6" },
    { s: "Debt Options Reviewed", o: "CapC", d: "AICA recommends products & lenders. CapC selects best-fit.", c: "#0EA5E9" },
    { s: "Deal Shared", o: "DCM", d: "Deals shared with lenders. DCM owns lender relationship from here.", c: "#14B8A6" },
    { s: "Interest Received", o: "DCM", d: "Lender indicates interest. May request more info or pass.", c: "#10B981" },
    { s: "IPA Received \u2192 Accepted", o: "DCM + CapC", d: "Lender issues In-Principle Approval. Borrower reviews and accepts.", c: "#22C55E" },
    { s: "SL Received \u2192 Accepted", o: "DCM", d: "Sanction Letter with final terms. Borrower signs.", c: "#84CC16" },
    { s: "Disbursed", o: "DCM + Ops", d: "Operational formalities completed. Funds hit borrower's account.", c: "#EAB308" },
    { s: "Fee Received", o: "Finance", d: "Recur's advisory fee collected. Deal closed. \u2705", c: "#F59E0B" },
  ];
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>Every deal follows this lifecycle. Hover/tap each stage for details.</p>
      {stages.map((st, i) => (
        <div key={i} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)} onClick={() => setH(h === i ? null : i)} style={{ display: "flex", gap: 12, marginBottom: 1, cursor: "pointer" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 24 }}>
            <div style={{ width: h === i ? 14 : 10, height: h === i ? 14 : 10, borderRadius: "50%", background: st.c, border: `3px solid ${st.c}20`, transition: "all 0.15s", flexShrink: 0, marginTop: 5 }} />
            {i < stages.length - 1 && <div style={{ width: 2, flex: 1, background: `linear-gradient(${st.c}, ${stages[i+1].c})`, minHeight: 14 }} />}
          </div>
          <div style={{ flex: 1, padding: "5px 10px 12px", borderRadius: 7, background: h === i ? "var(--card-active)" : "transparent", transition: "all 0.15s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
              <span style={{ fontWeight: 700, fontSize: 12.5, color: h === i ? st.c : "var(--text-primary)" }}>{i+1}. {st.s}</span>
              <span style={{ fontSize: 9.5, fontWeight: 600, padding: "2px 7px", borderRadius: 10, background: `${st.c}12`, color: st.c }}>{st.o}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5, maxHeight: h === i ? 100 : 0, overflow: "hidden", transition: "max-height 0.2s", opacity: h === i ? 1 : 0 }}>{st.d}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function BorrowerJourneySection() {
  const [s, setS] = useState(0);
  const steps = [
    { title: "Discovery & Sign-Up", screen: "Website / Login", detail: "Company discovers Recur (Google, referral, partner). Signs up with CIN/PAN/GSTIN. Info auto-fetched from MCA.", tip: "Can also be added by team via 'Add Lead'." },
    { title: "Data Upload & AICA Analysis", screen: "Upload Data", detail: "Connects GST, uploads bank statements, financials, KYC. AICA generates credit report within minutes.", tip: "Data Pending tracks missing documents." },
    { title: "Capital Advisory Call", screen: "Internal (CapC-led)", detail: "CapC reviews AICA report, recommends best debt structure \u2014 Recur Swift or Recur Scale.", tip: "CapC uses 'Edit Profile' to fine-tune matching." },
    { title: "Mandate Signing", screen: "Engagement Letter", detail: "Borrower signs mandate formalising Recur as debt advisor. Specifies amount, tenure, terms.", tip: "Mandate View groups all deals under one mandate." },
    { title: "Lender Matching", screen: "Debt Options \u2192 Share Mandate", detail: "AICA matches with eligible lenders. DCM shares deal packet with shortlisted lenders.", tip: "Investment Preferences define lender criteria." },
    { title: "Lender Evaluation", screen: "Deals page (DCM)", detail: "Lenders review. May request more data, express interest, or pass. DCM coordinates.", tip: "Comments thread for real-time collaboration." },
    { title: "Offer & Negotiation", screen: "IPA Received \u2192 Accepted", detail: "Lender issues IPA. CapC presents to borrower, negotiates, gets acceptance.", tip: "Borrower sees offers in Company Portal." },
    { title: "Sanction & Disbursal", screen: "SL \u2192 Disbursed", detail: "Sanction Letter issued. Formalities completed. Funds disbursed.", tip: "Fee collected after disbursal (Fee Received)." },
  ];
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>Walk through the borrower experience step by step.</p>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 20 }}>
        <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
          {steps.map((_, i) => (<div key={i} onClick={() => setS(i)} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= s ? "#7C3AED" : "var(--border)", cursor: "pointer" }} />))}
        </div>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#7C3AED", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>Step {s+1} of {steps.length}</div>
        <div style={{ fontSize: 16, fontWeight: 800, color: "var(--text-primary)", marginBottom: 3 }}>{steps[s].title}</div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 12, fontFamily: "monospace" }}>📍 {steps[s].screen}</div>
        <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 12 }}>{steps[s].detail}</div>
        <div style={{ padding: "9px 12px", background: "#7C3AED08", borderRadius: 7, borderLeft: "3px solid #7C3AED", fontSize: 12, color: "#7C3AED", lineHeight: 1.5 }}>💡 {steps[s].tip}</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
          <button onClick={() => setS(Math.max(0, s-1))} disabled={s===0} style={{ padding: "6px 16px", borderRadius: 7, border: "1px solid var(--border)", background: "var(--card)", color: s===0 ? "var(--text-muted)" : "var(--text-primary)", cursor: s===0 ? "default" : "pointer", fontWeight: 600, fontSize: 12, opacity: s===0 ? 0.4 : 1 }}>\u2190 Previous</button>
          <button onClick={() => setS(Math.min(steps.length-1, s+1))} disabled={s===steps.length-1} style={{ padding: "6px 16px", borderRadius: 7, border: "none", background: s===steps.length-1 ? "var(--border)" : "#7C3AED", color: s===steps.length-1 ? "var(--text-muted)" : "#fff", cursor: s===steps.length-1 ? "default" : "pointer", fontWeight: 600, fontSize: 12 }}>Next \u2192</button>
        </div>
      </div>
    </div>
  );
}

function InternalRolesSection() {
  const [a, setA] = useState(null);
  const roles = [
    { abbr: "CapC", title: "Capital Consultant", color: "#7C3AED", owns: "Lead \u2192 Mandate \u2192 Deal Shared", resp: ["First contact for borrowers", "Reviews AICA report & understands needs", "Advises on Recur Swift vs Recur Scale", "Creates mandates, manages expectations", "Owns deal until shared with lenders", "Coordinates data collection"] },
    { abbr: "DCM", title: "Debt Capital Markets", color: "#0891B2", owns: "Deal Shared \u2192 Disbursed \u2192 Fee Received", resp: ["Owns lender relationship per deal", "Shares deals and follows up", "Handles Need Info, negotiation, objections", "Tracks IPA \u2192 SL \u2192 Disbursal", "Manages lender portfolio"] },
    { abbr: "Ops", title: "Operations", color: "#059669", owns: "Data management, documents", resp: ["Manages Data Pending & follow-ups", "Processes Magic Upload \u2014 tags/classifies", "Validates document quality", "Supports CapC and DCM"] },
    { abbr: "Prod", title: "Product & Tech", color: "#DC2626", owns: "Platform, AICA engine", resp: ["Builds AICA platform (React + TS)", "Improves AI accuracy", "Develops Magic Upload, Debt Options, reporting", "Resolves workflow bottlenecks"] },
    { abbr: "Lead", title: "Leadership", color: "#F59E0B", owns: "Strategy, partnerships", resp: ["Sets strategy and growth targets", "Manages institutional partnerships", "Reviews pipeline health", "Drives Tier II/III expansion"] },
  ];
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>Click each role to see responsibilities.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {roles.map((r, i) => (
          <div key={i} style={{ border: `1px solid ${a === i ? r.color : "var(--border)"}`, borderRadius: 10, overflow: "hidden", background: "var(--card)" }}>
            <button onClick={() => setA(a === i ? null : i)} style={{ width: "100%", padding: "11px 14px", display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: 7, background: `${r.color}10`, color: r.color, fontWeight: 800, fontSize: 11, flexShrink: 0 }}>{r.abbr}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text-primary)" }}>{r.title}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Owns: {r.owns}</div>
              </div>
              <span style={{ transform: a === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", opacity: 0.3, fontSize: 10 }}>\u25BC</span>
            </button>
            {a === i && <div style={{ padding: "0 14px 12px 58px" }}>
              {r.resp.map((rp, j) => <div key={j} style={{ display: "flex", gap: 6, marginBottom: 3, fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}><span style={{ color: r.color }}>\u2192</span>{rp}</div>)}
            </div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function DebtProductsSection() {
  const [f, setF] = useState("all");
  const products = [
    { name: "Recurring Revenue Financing", cat: "swift", desc: "SaaS/subscription businesses with MRR/ARR.", t: "6-24m" },
    { name: "Working Capital Financing", cat: "swift", desc: "Short-term capital for operations.", t: "6-12m" },
    { name: "Over Draft / Cash Credit", cat: "swift", desc: "Revolving credit facility.", t: "12m" },
    { name: "Secured Term Loan", cat: "scale", desc: "Backed by collateral. Lower rates, higher amounts.", t: "3-7 yrs" },
    { name: "Venture Debt", cat: "scale", desc: "For VC-backed startups. May include warrants.", t: "24-36m" },
    { name: "Invoice Financing", cat: "scale", desc: "Sales/Purchase invoice discounting.", t: "30-120d" },
    { name: "Lease Financing", cat: "scale", desc: "Operating + Finance Lease for assets.", t: "3-7 yrs" },
    { name: "Structured Debt", cat: "scale", desc: "Custom instruments for complex needs.", t: "Varies" },
    { name: "WCDL", cat: "scale", desc: "Working Capital Demand Loan at scale.", t: "6-12m" },
    { name: "Bill Discounting", cat: "scale", desc: "Against bills of exchange.", t: "30-90d" },
    { name: "Vendor Financing", cat: "scale", desc: "Lender pays vendor, borrower repays.", t: "3-6m" },
    { name: "Channel Financing", cat: "scale", desc: "For distribution/dealer networks.", t: "3-12m" },
    { name: "Import/Export Factoring", cat: "scale", desc: "Trade finance against invoices/LCs.", t: "3-12m" },
    { name: "Loan Against Property", cat: "scale", desc: "Against commercial/residential property.", t: "5-15 yrs" },
    { name: "Drop Line Over Draft", cat: "scale", desc: "OD with reducing limit, secured.", t: "5-10 yrs" },
  ];
  const cats = [{ key: "all", label: "All", color: "#6B7280" }, { key: "swift", label: "Recur Swift", color: "#7C3AED" }, { key: "scale", label: "Recur Scale", color: "#0891B2" }];
  const filtered = f === "all" ? products : products.filter(p => p.cat === f);
  return (
    <div>
      <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.7, marginBottom: 14 }}>Products mapped to Recur Swift (fast, smaller) or Recur Scale (larger, structured).</p>
      <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
        {cats.map(c => (
          <button key={c.key} onClick={() => setF(c.key)} style={{ padding: "6px 14px", borderRadius: 20, border: f === c.key ? `2px solid ${c.color}` : "1px solid var(--border)", background: f === c.key ? `${c.color}10` : "var(--card)", color: f === c.key ? c.color : "var(--text-secondary)", fontWeight: f === c.key ? 700 : 500, fontSize: 12, cursor: "pointer" }}>{c.label}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 7 }}>
        {filtered.map((p, i) => {
          const cat = cats.find(c => c.key === p.cat);
          return (
            <div key={i} style={{ padding: 13, background: "var(--card)", border: "1px solid var(--border)", borderRadius: 9, borderTop: `3px solid ${cat?.color}` }}>
              <div style={{ fontWeight: 700, fontSize: 12.5, color: "var(--text-primary)", marginBottom: 3 }}>{p.name}</div>
              <div style={{ display: "flex", gap: 5, marginBottom: 5 }}>
                <span style={{ fontSize: 9.5, padding: "2px 6px", borderRadius: 8, background: `${cat?.color}10`, color: cat?.color, fontWeight: 600 }}>{cat?.label}</span>
                <span style={{ fontSize: 9.5, padding: "2px 6px", borderRadius: 8, background: "var(--card-active)", color: "var(--text-muted)", fontWeight: 600 }}>\u23F1 {p.t}</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>{p.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GlossarySection() {
  const [q, setQ] = useState("");
  const terms = [
    { t: "AICA", d: "AI Credit Analyst \u2014 Recur's AI engine. 200+ parameters from GST, banking, MCA, bureaus." },
    { t: "Recur Swift", d: "Fast debt up to \u20B910 Cr for startups with \u20B95 Cr+ revenue." },
    { t: "Recur Scale", d: "Structured debt up to \u20B9250 Cr for companies with \u20B940 Cr+ revenue." },
    { t: "IPA", d: "In-Principle Approval \u2014 preliminary lender approval with indicative terms." },
    { t: "SL", d: "Sanction Letter \u2014 formal binding approval with final terms." },
    { t: "Mandate", d: "Formal advisory agreement between borrower and Recur." },
    { t: "CapC", d: "Capital Consultant \u2014 owns deal from lead to lender sharing." },
    { t: "DCM", d: "Debt Capital Markets \u2014 owns lender relationships post-sharing." },
    { t: "DPD", d: "Days Past Due \u2014 overdue days in credit bureau reports." },
    { t: "NBFC", d: "Non-Banking Financial Company (Ugro, InCred, etc.)." },
    { t: "AIF", d: "Alternative Investment Fund \u2014 credit funds, venture debt funds." },
    { t: "MCA", d: "Ministry of Corporate Affairs \u2014 company registration, filings, charges." },
    { t: "Magic Upload", d: "Email-based smart document ingestion and auto-classification." },
    { t: "Investment Prefs", d: "Lender-defined criteria for deal matching." },
    { t: "Green Channel", d: "Fast-track flag for leads/partners." },
    { t: "Risk Grade", d: "AICA score: Low \u2192 Medium \u2192 High \u2192 Severe across 5 dimensions." },
    { t: "Bureau Score", d: "Director credit score (Equifax/Experian). 300-900 range." },
    { t: "One Pager", d: "Single-page company summary for quick lender evaluation." },
    { t: "GTV", d: "Gross Transaction Value \u2014 total deals processed." },
    { t: "ROI", d: "Rate of Interest charged by lender." },
    { t: "Dataroom", d: "Secure document vault per company." },
    { t: "Engagement Letter", d: "Formal doc when mandate is created. Outlines scope and fees." },
  ];
  const filtered = terms.filter(t => t.t.toLowerCase().includes(q.toLowerCase()) || t.d.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <input type="text" placeholder="🔍  Search terms..." value={q} onChange={e => setQ(e.target.value)} style={{ width: "100%", padding: "10px 13px", borderRadius: 9, border: "1px solid var(--border)", background: "var(--card)", color: "var(--text-primary)", fontSize: 13, marginBottom: 14, outline: "none", boxSizing: "border-box" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {filtered.map((term, i) => (
          <div key={i} style={{ display: "flex", gap: 10, padding: "9px 12px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 7 }}>
            <span style={{ fontWeight: 800, fontSize: 12, color: "#7C3AED", minWidth: 120, flexShrink: 0 }}>{term.t}</span>
            <span style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>{term.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionContent({ id }) {
  const map = { "welcome": WelcomeSection, "products": ProductsSection, "ecosystem": EcosystemSection, "platform-overview": PlatformSection, "aica-report": AicaReportSection, "admin": AdminSection, "deal-lifecycle": DealLifecycleSection, "borrower-journey": BorrowerJourneySection, "internal-roles": InternalRolesSection, "debt-products": DebtProductsSection, "glossary": GlossarySection };
  const C = map[id];
  return C ? <C /> : null;
}

function Footer() {
  return (
    <div style={{ borderTop: "1px solid var(--border)", padding: "18px 24px", background: "var(--card)", marginTop: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <a href="https://www.recurclub.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: "#7C3AED", fontWeight: 600, textDecoration: "none" }}>🌍 Go to Recur Club</a>
          <a href="https://www.aicatech.in" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: "#059669", fontWeight: 600, textDecoration: "none" }}>🤖 Explore AICA</a>
          <a href="https://www.recurclub.com/careers" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500, textDecoration: "none" }}>Careers</a>
          <a href="https://www.recurclub.com/blog" target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500, textDecoration: "none" }}>Blog</a>
        </div>
        <div style={{ fontSize: 10.5, color: "var(--text-muted)" }}>\u00A9 2026 Recur Club Technologies Pvt. Ltd. All rights reserved.</div>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("welcome");
  const [sidebar, setSidebar] = useState(true);
  const [progress, setProgress] = useState({});
  const ref = useRef(null);
  const cur = ALL_SECTIONS.find(s => s.id === active);
  const idx = ALL_SECTIONS.findIndex(s => s.id === active);
  const done = Object.values(progress).filter(Boolean).length;
  const markDone = () => { setProgress(p => ({ ...p, [active]: true })); if (idx < ALL_SECTIONS.length - 1) setActive(ALL_SECTIONS[idx + 1].id); };
  useEffect(() => { ref.current?.scrollTo({ top: 0, behavior: "smooth" }); }, [active]);

  return (
    <div style={{ fontFamily: "'DM Sans','Segoe UI',sans-serif", height: "100vh", display: "flex", background: "var(--bg)", color: "var(--text-primary)", overflow: "hidden", "--bg": "#F7F6F3", "--card": "#FFFFFF", "--card-active": "#F3F0FF", "--border": "#E5E2DC", "--text-primary": "#1A1817", "--text-secondary": "#5C5752", "--text-muted": "#9C9790" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      {/* Sidebar */}
      <div style={{ width: sidebar ? 248 : 0, minWidth: sidebar ? 248 : 0, background: "#FFF", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", transition: "all 0.2s", overflow: "hidden" }}>
        <div style={{ padding: "14px 14px 10px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 12 }}>R</div>
            <div><div style={{ fontWeight: 800, fontSize: 13.5, letterSpacing: -0.3 }}>Recur Club</div><div style={{ fontSize: 9.5, color: "var(--text-muted)", fontWeight: 500 }}>New Joiner Knowledge Base</div></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ flex: 1, height: 3, borderRadius: 2, background: "var(--border)" }}><div style={{ width: `${(done/ALL_SECTIONS.length)*100}%`, height: "100%", borderRadius: 2, background: "#7C3AED", transition: "width 0.3s" }} /></div>
            <span style={{ fontSize: 9.5, color: "var(--text-muted)", fontWeight: 600 }}>{done}/{ALL_SECTIONS.length}</span>
          </div>
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: "6px 6px" }}>
          {CATEGORIES.map(cat => (
            <div key={cat.id} style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.1, color: cat.color, padding: "5px 8px 3px", opacity: 0.8 }}>{cat.label}</div>
              {cat.sections.map(s => (
                <button key={s.id} onClick={() => setActive(s.id)} style={{ width: "100%", padding: "7px 9px", display: "flex", alignItems: "center", gap: 7, background: active === s.id ? "#7C3AED08" : "transparent", border: active === s.id ? "1px solid #7C3AED20" : "1px solid transparent", borderRadius: 7, cursor: "pointer", marginBottom: 1, textAlign: "left" }}>
                  <span style={{ fontSize: 13, width: 20, textAlign: "center" }}>{progress[s.id] ? "\u2705" : s.icon}</span>
                  <span style={{ fontWeight: active === s.id ? 700 : 500, fontSize: 12, color: active === s.id ? "#7C3AED" : "var(--text-primary)" }}>{s.label}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <a href="https://www.recurclub.com" target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "9px 14px", borderTop: "1px solid var(--border)", fontSize: 10.5, color: "#7C3AED", textAlign: "center", textDecoration: "none", fontWeight: 600 }}>recurclub.com \u2197</a>
      </div>
      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "12px 22px", borderBottom: "1px solid var(--border)", background: "#FFF", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setSidebar(!sidebar)} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 5, padding: "4px 8px", cursor: "pointer", fontSize: 12, color: "var(--text-muted)" }}>{sidebar ? "\u25C0" : "\u25B6"}</button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: -0.4 }}>{cur?.title}</div>
            <div style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 1 }}>{cur?.desc}</div>
          </div>
          {!progress[active] ? (
            <button onClick={markDone} style={{ padding: "6px 16px", borderRadius: 7, border: "none", background: "#7C3AED", color: "#fff", fontWeight: 700, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>Mark Complete \u2713</button>
          ) : idx < ALL_SECTIONS.length - 1 ? (
            <button onClick={() => setActive(ALL_SECTIONS[idx+1].id)} style={{ padding: "6px 16px", borderRadius: 7, border: "1px solid var(--border)", background: "var(--card)", color: "var(--text-primary)", fontWeight: 600, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>Next \u2192</button>
          ) : null}
        </div>
        <div ref={ref} style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "22px 26px 36px", flex: 1 }}><SectionContent id={active} /></div>
          <Footer />
        </div>
      </div>
    </div>
  );
}
