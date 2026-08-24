export const metadata = { title: 'Shipping Policy — Candle Atelier' };

export default function ShippingPage() {
  return (
    <section className="policy-page">
      <div className="container">
        <div className="policy-content">
          <h1>Shipping Policy</h1>
          <p className="last-updated">Last updated: July 24, 2025</p>

          <h2>1. Order Processing Time</h2>
          <ul>
            <li><strong>Standard Processing:</strong> 1-2 business days (Monday through Friday, excluding federal holidays).</li>
            <li><strong>Cutoff Time:</strong> Orders placed before 12:00 PM MT are processed the same business day. Orders placed after 12:00 PM MT on Friday are processed the following Monday.</li>
            <li><strong>Processing vs. Shipping:</strong> Processing time is separate from shipping time. Total delivery time = processing time + shipping time.</li>
            <li><strong>High Volume Periods:</strong> During sales, holidays, or product launches, processing may take an additional 1-2 business days. We will post notices on our Site during such periods.</li>
          </ul>

          <h2>2. Shipping Methods, Costs &amp; Delivery Times</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 20, fontSize: '.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--warm-beige)' }}>
                <th style={{ textAlign: 'left', padding: '10px 8px' }}>Method</th>
                <th style={{ textAlign: 'left', padding: '10px 8px' }}>Delivery Time</th>
                <th style={{ textAlign: 'left', padding: '10px 8px' }}>Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--warm-beige)' }}>
                <td style={{ padding: '10px 8px' }}>Standard Shipping</td>
                <td style={{ padding: '10px 8px' }}>5-7 business days</td>
                <td style={{ padding: '10px 8px' }}>FREE for orders $75+ / $7.99 under $75</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--warm-beige)' }}>
                <td style={{ padding: '10px 8px' }}>Express Shipping</td>
                <td style={{ padding: '10px 8px' }}>2-3 business days</td>
                <td style={{ padding: '10px 8px' }}>$14.99</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--warm-beige)' }}>
                <td style={{ padding: '10px 8px' }}>Overnight Shipping</td>
                <td style={{ padding: '10px 8px' }}>1 business day</td>
                <td style={{ padding: '10px 8px' }}>$29.99 (order before 12:00 PM MT)</td>
              </tr>
            </tbody>
          </table>
          <p><strong>Free Shipping Threshold:</strong> Free standard shipping applies automatically to orders of $75.00 or more (after discounts, before tax). The threshold is calculated on the subtotal, not including shipping or tax.</p>

          <h2>3. Shipping Destinations</h2>
          <h3>3.1 Domestic Shipping</h3>
          <p>We ship to all 50 U.S. states, including Alaska, Hawaii, and U.S. territories (Puerto Rico, Guam, U.S. Virgin Islands).</p>
          <h3>3.2 APO/FPO/DPO Military Addresses</h3>
          <p>We proudly ship to APO/FPO/DPO military addresses via USPS Priority Mail. Delivery times may vary (typically 7-14 business days) and are not guaranteed by the military postal system.</p>
          <h3>3.3 PO Boxes</h3>
          <p>Standard shipping via USPS is available for PO Boxes. Express shipping via UPS is not available for PO Boxes — please provide a physical address for express orders.</p>
          <h3>3.4 International Shipping</h3>
          <p>We do not currently ship internationally. International shipping may be available in the future — sign up for our newsletter to be notified.</p>

          <h2>4. Order Tracking</h2>
          <ul>
            <li>Once your order ships, you will receive a shipping confirmation email with your tracking number and carrier information.</li>
            <li>Track your order on the carrier&apos;s website: <a href="https://www.usps.com/shipping/trackandconfirm.htm" style={{ color: 'var(--soft-pink-dark)' }}>USPS</a>, <a href="https://www.ups.com/track" style={{ color: 'var(--soft-pink-dark)' }}>UPS</a>, or <a href="https://www.fedex.com/en-us/tracking" style={{ color: 'var(--soft-pink-dark)' }}>FedEx</a>.</li>
            <li>Tracking may take up to 24 hours to update after you receive the shipping confirmation.</li>
            <li>If you have not received tracking information within 3 business days of your order, please contact us at shipping@candleatelier.com.</li>
          </ul>

          <h2>5. Shipping Delays</h2>
          <ul>
            <li>Delivery times are estimates, not guarantees. We are not responsible for delays caused by carriers, weather, natural disasters, holidays, pandemics, or other events beyond our control.</li>
            <li>If your order is significantly delayed (more than 5 business days beyond the estimated delivery date), please contact us and we will investigate with the carrier.</li>
            <li>We do not offer refunds or compensation for shipping delays.</li>
          </ul>

          <h2>6. Lost or Stolen Packages</h2>
          <ul>
            <li><strong>Definition:</strong> A package is considered &quot;lost&quot; if tracking shows no updates for 7+ business days or if the carrier confirms loss.</li>
            <li><strong>Stolen Packages:</strong> We are not responsible for packages stolen after delivery confirmation. Please ensure someone is available to receive your package or use a secure delivery location.</li>
            <li><strong>Filing a Claim:</strong> Contact us within 30 days of the ship date. We will file a claim with the carrier and, if confirmed lost, send a replacement or issue a refund.</li>
            <li><strong>Carrier Investigation:</strong> Carrier investigations can take up to 10 business days. We appreciate your patience during this process.</li>
          </ul>

          <h2>7. Undeliverable &amp; Return-to-Sender Packages</h2>
          <p> Packages may be marked &quot;undeliverable&quot; and returned to us for the following reasons:</p>
          <ul>
            <li>Incorrect or incomplete shipping address provided by the customer</li>
            <li>Failed delivery attempts (3 or more attempts by the carrier)</li>
            <li>Package refused by the recipient</li>
            <li>PO Box size limitations exceeded</li>
            <li>Restricted delivery location</li>
          </ul>
          <p>If a package is returned to us as undeliverable:</p>
          <ul>
            <li>We will email you to arrange reshipment.</li>
            <li>Additional shipping charges will apply for reshipment.</li>
            <li>If you prefer a refund instead, we will refund the product price minus original shipping charges and a 10% restocking fee.</li>
          </ul>

          <h2>8. Incorrect or Incomplete Address</h2>
          <p>Please verify your shipping address carefully before placing your order. We are not responsible for packages delivered to an incorrect address provided by the customer.</p>
          <ul>
            <li>If you notice an address error before shipping, contact us immediately — we may be able to update it.</li>
            <li>If the order has already shipped, we must wait for the package to be returned to us before reshipping.</li>
            <li>Address change requests after shipping may incur a $12.50 carrier redirect fee.</li>
          </ul>

          <h2>9. Package Modification &amp; Address Correction</h2>
          <p>Once an order has been shipped, we cannot modify the shipping address, shipping method, or contents. Please contact the carrier directly for delivery hold or redirect options.</p>

          <h2>10. Sales Tax</h2>
          <p>Candle Atelier LLC is registered in the State of Colorado and collects applicable Colorado state and local sales tax based on the shipping address. For orders shipped to other states, we may collect sales tax where required by law. Applicable taxes are calculated and displayed at checkout.</p>

          <h2>11. Hazardous Materials (Hazmat) Notice</h2>
          <p>Some candle making products (e.g., fragrance oils, certain waxes) may be subject to hazmat shipping restrictions. We do not sell large quantities of flammable materials. All products are shipped in compliance with USPS, UPS, and FedEx hazmat regulations. For questions about shipping restrictions, contact us at shipping@candleatelier.com.</p>

          <h2>12. Contact</h2>
          <ul>
            <li><strong>Candle Atelier LLC</strong></li>
            <li>1247 Pearl Street, Denver, CO 80203</li>
            <li>Email: shipping@candleatelier.com</li>
            <li>Phone: (720) 555-0142</li>
            <li>Hours: Monday - Friday, 9:00 AM - 5:00 PM MT</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
