<div align="center">

```
██╗   ██╗ ██████╗ ██╗   ██╗██████╗ ██╗    ██████╗  ██████╗
╚██╗ ██╔╝██╔═══██╗██║   ██║██╔══██╗██║    ██╔══██╗██╔════╝
 ╚████╔╝ ██║   ██║██║   ██║██████╔╝██║    ██╔══██╗██║  ██╗
  ╚██╔╝  ██║   ██║██║   ██║██╔═══╝ ██║    ██║     ╚██║   ██║
   ██║   ╚██████╔╝╚██████╝██║     ██║    ██║     ╚██████╔╝
   ╚═╝    ╚═════╝  ╚═════╝ ╚═╝     ╚═╝    ╚═╝      ╚═════╝
```

# YOUPI PG V2 — Public Showcase Edition

### A Self-Hosted UPI Payment Gateway — Developer SDK & Demo Storefront

**Maintained by [Nadeem Qureshi](https://github.com/nadeemmx)**
**0% Gateway Fees • Direct-to-Bank Settlement • Universal Merchant SDK**

> [!IMPORTANT]
>
> ## Research Project — Experimental Use Only
>
> **YOUPI PG V2 is an independent, experimental research and learning project. It is not represented as a certified, bank-approved, NPCI-approved, audited, or production-ready payment gateway.** It is published primarily for external developers to study, test, review, and contribute to.
>
> - **Appropriate scope:** local development, test environments, demos, learning, and carefully controlled experiments.
> - **Not for critical payments:** do not rely on it for essential, high-value, high-volume, time-sensitive, or business-critical transactions.
> - **No official affiliation:** this repository is not affiliated with, endorsed by, or sponsored by NPCI, RBI, any bank, or any UPI app.
> - **No compliance guarantee:** using this software does not itself authorise you to operate a payment aggregator, payment system, or other regulated service. Before accepting payments from customers or serving third-party merchants, seek qualified legal/compliance advice and confirm requirements with your bank/acquirer and the relevant authorities.
> - **Use test data where possible:** never commit bank alerts, customer information, OTPs, access tokens, API keys, webhook secrets, or other credentials. Use isolated test accounts and rotate any secret that may have been exposed.
> - **Verify every payment independently:** browser callbacks, screenshots, SMS/email parsing, and this software's status are not by themselves conclusive proof of settlement. Reconcile against the bank's official records and handle duplicates, delayed alerts, refunds, disputes, and failed payments safely.
> - **No warranty:** the software is provided for research and experimentation, without guarantees of accuracy, availability, security, compliance, or suitability for a particular purpose.
>
> Read the applicable bank terms and current official UPI requirements before any real-money use. See the [NPCI UPI FAQ](https://www.npci.org.in/what-we-do/upi/faqs) for merchant onboarding context. This notice is informational and is not legal advice.

<br/>

[![Node.js](https://img.shields.io/badge/Node.js-v24%2B%20LTS-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Zero Aggregator Fees](https://img.shields.io/badge/Fees-0%25%20Forever-10b981?style=for-the-badge&logo=cashapp&logoColor=white)](#)
[![Direct Settlement](https://img.shields.io/badge/Settlement-Instant%20P2P%20Bank-3b82f6?style=for-the-badge&logo=buffer&logoColor=white)](#)
[![WhatsApp OTP Auth](https://img.shields.io/badge/Auth-WhatsApp%20OTP-25d366?style=for-the-badge&logo=whatsapp&logoColor=white)](#)
[![SQLite WAL](https://img.shields.io/badge/Database-SQLite%20Native%20WAL-003b57?style=for-the-badge&logo=sqlite&logoColor=white)](#)
[![Public Showcase](https://img.shields.io/badge/Edition-Public%20Showcase-blue?style=for-the-badge&logo=github&logoColor=white)](#)

<br/>

<p align="center">
  <a href="#-public-edition-what-is-included">Public Edition</a> •
  <a href="#-architecture-at-a-glance">Architecture</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-quickstart-in-60-seconds">Quickstart</a> •
  <a href="#-universal-merchant-integration">Merchant Integration</a> •
  <a href="#-public-vs-private-edition">Public vs Private</a> •
  <a href="#-documentation">Docs</a>
</p>

---

## Public Edition — What Is Included

This public repository contains the **showcase edition** of YOUPI PG V2 — approximately 50% of the project's total functionality, selected to demonstrate engineering capability and provide a working merchant integration path.

### Included (Public)

| Component | Description |
|-----------|-------------|
| **`packages/merchant-sdk`** | Universal `youpi.js` embed SDK — zero-JavaScript button configuration (`data-youpi-pay`) and programmatic `Youpi.pay({...})` API for merchant websites |
| **`packages/common`** | Shared protocols, types, currency utilities (paise minor units), UPI URI builders, and cryptographic helpers |
| **`packages/core`** | Public subset: pure QR code engine (ISO/IEC 18004 compliant SVG generation) and payment stand SVG generator |
| **`apps/checkout-portal`** | White-label responsive customer checkout portal with dynamic vector QR, WhatsApp OTP modal, and outcome pages |
| **`apps/coin-wallet-store`** | Reference demo merchant storefront — integrates `youpi.js` and demonstrates the full checkout flow |
| **Documentation** | Merchant integration guide, developer integration guide, white-label customization, installation, configuration |
| **Assets** | Demo screenshots, desktop/mobile demo GIFs, payment icon set |

### Not Included (Private Edition Only)

The following components are maintained in the **private** repository (`youpi-pg-full`) and are not part of this public showcase:

- **Payment Core Engine** — state machine, FIFO queue arbiter, dual timers, attribution engine, verification pipeline, fraud detection
- **Database Layer** — SQLite WAL schema, repositories, migrations
- **Payment REST API** — auth guard, webhook dispatch, payment processing routes, admin routes
- **Merchant Admin Panel** — white-label customizer, cashier till desk, device pairing
- **Banking Observers** — SMS observer (Google Messages CDP), Gmail observer (OAuth2/CDP), native Android observer APK
- **Control Center** — process supervisor for all gateway services
- **Help Portal** — customer support portal
- **Operational Scripts** — database init, build, test, verification, and deployment scripts
- **Operational Reports** — deployment runbooks, security audits, reconciliation reports

> The public edition is **independently understandable and buildable**, but the checkout portal requires the private Payment REST API backend for full payment processing. The SDK and demo storefront can be evaluated standalone.

---

## Architecture at a Glance

YOUPI PG is designed to use standard Indian personal or business UPI receiving accounts for payment collection by coupling **pure vector SVG QR codes** with an **automated multi-channel banking observation mesh**.

```mermaid
flowchart LR
    subgraph Storefront["Merchant Storefront"]
        Buyer[Buyer Browser]
        Cart[Checkout Button]
    end

    subgraph Gateway["YOUPI Gateway (Public Showcase)"]
        SDK[youpi.js Embed SDK<br/>Zero-JS Button Binding]
        Portal[Checkout Portal<br/>Dynamic Vector QR<br/>Outcome Pages]
    end

    subgraph DemoStore["Demo Storefront"]
        Store[Coin Wallet Store<br/>Reference Integration]
    end

    Buyer -->|Clicks Checkout| Cart
    Cart -->|youpi.js Embed| SDK
    SDK -->|Launches| Portal
    Store -->|Embeds youpi.js| SDK
```

The checkout portal communicates with the Payment REST API (private edition) for payment state, webhook verification, and order fulfillment.

---

## Key Features

### 1. Universal One-Script Merchant Integration

Add a single script to any merchant website and tag payment buttons with `data-youpi-pay`:

```html
<script
  src="https://pay.yourdomain.com/youpi.js"
  data-youpi-key="YOUR_MERCHANT_PUBLIC_KEY"
></script>

<button
  data-youpi-pay
  data-order-id="ORDER-1001"
  data-amount="499.00"
  data-currency="INR"
>
  Buy Now with YOUPI PG
</button>
```

The SDK auto-binds click events, opens a responsive checkout modal (desktop) or bottom sheet (mobile), and emits normalized browser payment events.

### 2. Programmatic API for SPAs

For React, Next.js, Vue, Nuxt, Svelte:

```javascript
Youpi.pay({
  order_id: "ORDER-1001",
  amount: 499.0,
  currency: "INR",
  customer: { name: "Mohit", email: "mohit@example.com", phone: "9876543210" },
  metadata: { sku: "TSHIRT-01" },
  handler: function (response) {
    console.log("Payment confirmed:", response.status, response.utr);
  },
  onClose: function () {
    console.log("Modal closed");
  },
});
```

### 3. Pure Vector SVG QR Code Engine

Generates mathematically genuine ISO/IEC 18004 compliant vector SVG QR codes for standard UPI URIs (`upi://pay?pa=...&pn=...&am=...&cu=INR&tn=...`).

- Zero reliance on external QR generation APIs
- Sub-second vector generation that scales crisply to any resolution

### 4. 5 Standardized Merchant Outcome Pages

- `/order-success` — Payment verified, order marked paid
- `/order-failed` — Verification timed out
- `/order-suspicious` — Flagged for manual review
- `/order-expired` — Session expired, slot released
- `/order-cancelled` — Customer cancelled

### 5. White-Label Configuration

Rebrand the checkout portal through environment variables:
- `DEFAULT_APP_NAME`, `DEFAULT_PRIMARY_COLOR`, `DEFAULT_SUPPORT_EMAIL`
- `DEFAULT_SUPPORT_PHONE`, `DEFAULT_LOGO_URL`, `DEFAULT_FOOTER_GUARANTEE`
- `DEFAULT_HIDE_POWERED_BY=true` to eliminate platform attribution

### 6. Integer Minor Units (Paise) Arithmetic

All financial values represented as 64-bit integers (₹499.00 = `49900` paise). Floating-point rounding errors are mathematically impossible.

---

## Quickstart in 60 Seconds

### Prerequisites

- **Node.js `>= 24.22.1` LTS** for native `node:sqlite` (`DatabaseSync`) engine
- Standard Linux, macOS, or Windows host

### 1. Clone & Install

```bash
git clone https://github.com/nadeemmx/youpi-pg.git youpi-pg
cd youpi-pg
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your service URLs, port preferences, and branding defaults. All secret values reference environment variables — nothing is hardcoded.

### 3. Start the Services

```bash
npm run dev
# or
npm start
```

Services available at:

- **Customer Checkout Portal:** `http://localhost:7000`
- **Reference Demo Store:** `http://localhost:5000`

> The checkout portal can start and serve pages in demo mode, but full payment processing requires the private Payment REST API backend (`youpi-pg-full`). The demo storefront and SDK can be evaluated without it.

### 4. Run the Test Suite

```bash
npm test
```

---

## Universal Merchant Integration

### Step 1: Add the Universal Script

```html
<script
  src="https://pay.yourdomain.com/youpi.js"
  data-youpi-key="YOUR_MERCHANT_PUBLIC_KEY"
  data-currency="INR"
></script>
```

### Step 2: Declarative Button (Zero JavaScript)

```html
<button
  data-youpi-pay
  data-order-id="ORDER-1001"
  data-amount="499.00"
  data-currency="INR"
  data-customer-name="Mohit"
  data-customer-email="mohit@example.com"
  data-customer-phone="9876543210"
>
  Buy Now
</button>
```

### Step 3: Programmatic API (React, Vue, Next.js, etc.)

```javascript
window.Youpi.pay({
  order_id: "ORDER-1001",
  amount: 499.0,
  currency: "INR",
  customer: { name: "Acme Store", email: "customer@example.com", phone: "9876543210" },
  handler: function (response) {
    console.log(`Status: ${response.status}; UTR: ${response.utr}`);
  },
});
```

### Step 4: Server-to-Server Webhook Verification

Browser events are strictly for UI updates. Never fulfill orders based on frontend callbacks. Verify the authoritative server-to-server webhook with HMAC-SHA256 signature over raw request bytes (see `docs/MERCHANT_INTEGRATION.md` for full implementation examples in Node.js, Python, PHP, and Go).

---

## Public vs Private Edition

| Aspect | Public Showcase (`youpi-pg`) | Private Complete (`youpi-pg-full`) |
|--------|------------------------------|------------------------------------|
| Visibility | Public | Private |
| Purpose | Developer showcase, merchant SDK demo | Complete working payment gateway |
| Merchant SDK (`youpi.js`) | ✅ Included | ✅ Included |
| Checkout Portal (frontend) | ✅ Included | ✅ Included |
| Demo Storefront | ✅ Included | ✅ Included |
| QR Code & Stand Generator | ✅ Included | ✅ Included |
| Payment Core Engine | ❌ Private | ✅ Included |
| Payment REST API | ❌ Private | ✅ Included |
| Merchant Admin Panel | ❌ Private | ✅ Included |
| Banking Observers (SMS/Gmail/Android) | ❌ Private | ✅ Included |
| Database Layer & Migrations | ❌ Private | ✅ Included |
| Control Center | ❌ Private | ✅ Included |
| Full Test Suite | ✅ Included | ✅ Included |

> **The private repository remains the authoritative source of the complete 100% working project.** Changes are developed in the private repository first, then selectively promoted to the public showcase.

---

## Documentation

| Document | Description |
|----------|-------------|
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | System architecture & engineering blueprint |
| [`docs/INSTALLATION.md`](docs/INSTALLATION.md) | Host installation, prerequisites & environment setup |
| [`docs/CONFIGURATION.md`](docs/CONFIGURATION.md) | Environment configuration variables & secret management |
| [`docs/MERCHANT_INTEGRATION.md`](docs/MERCHANT_INTEGRATION.md) | Merchant integration guide, SDK methods & webhooks |
| [`docs/DEVELOPER_INTEGRATION.md`](docs/DEVELOPER_INTEGRATION.md) | Developer integration, SPA examples & API usage |
| [`docs/WHITE_LABEL.md`](docs/WHITE_LABEL.md) | White-label branding customizer & custom domains |
| [`docs/PAYMENT_QR_STAND_GUIDE.md`](docs/PAYMENT_QR_STAND_GUIDE.md) | Physical payment QR stand generation guide |
| [`openapi.yaml`](openapi.yaml) | OpenAPI 3.0 REST API specification |

---

## Security & Repository Hygiene

- No real secrets are committed. `.env` is gitignored; `.env.example` contains placeholders only.
- All cryptographic secrets (encryption keys, JWT secrets, webhook secrets, observer tokens) are resolved at runtime from environment variables or generated and stored under `data/.secrets/` (gitignored).
- No production credentials, API keys, or private keys are included in this repository.
- No private customer data is included.

If you discover an exposed secret, rotate it immediately. Removing it from the latest commit alone is insufficient — the secret must be revoked and replaced.

---

## License

See [`LICENSE`](LICENSE) for the actual license terms. A license to use the code does not imply regulatory approval, bank approval, security certification, or permission to operate a regulated payment service.

---

## Author

**Nadeem Qureshi** — [https://github.com/nadeemmx](https://github.com/nadeemmx)

Contributions and feedback are welcome.

</div>
