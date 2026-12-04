/**
 * YOUPI PG V2 — Public Core Utilities (Showcase Edition)
 *
 * Minimal subset of @youpi/core containing only the pure QR code and payment
 * stand generation utilities. These are non-proprietary, client-safe helpers
 * used by the checkout portal and demo storefront.
 *
 * The full payment core (state machine, queue engine, attribution engine,
 * webhook engine, verification pipeline) remains in the private repository.
 */
export { QrCode, generateQrSvg, generateQrMatrix } from './qr.js';
export { default as qrcode } from './qr-lib.js';
export { generateStandSvg, generateStandHtml, formatIndianMobile } from './stand-generator.js';
