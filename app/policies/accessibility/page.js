export const metadata = { title: 'Accessibility Statement — Candle Atelier' };

export default function AccessibilityPage() {
  return (
    <section className="policy-page">
      <div className="container">
        <div className="policy-content">
          <h1>Accessibility Statement</h1>
          <p className="last-updated">Last updated: July 24, 2025</p>
          <p>Candle Atelier LLC is committed to making our website, candleatelier.com, accessible to everyone, including people with disabilities. We strive to comply with the Americans with Disabilities Act (ADA), Section 508 of the Rehabilitation Act, and the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.</p>

          <h2>1. Our Commitment</h2>
          <p>We believe that every person should be able to access our products, services, and content regardless of ability. We are continuously working to improve the accessibility of our website through:</p>
          <ul>
            <li>Regular accessibility audits using automated tools and manual testing</li>
            <li>Training our team on accessible design and development practices</li>
            <li>Partnering with accessibility consultants to identify and resolve issues</li>
            <li>Gathering feedback from users with disabilities</li>
          </ul>

          <h2>2. Current Accessibility Features</h2>
          <ul>
            <li><strong>Semantic HTML:</strong> Our site uses proper heading structures and landmark regions for screen reader navigation.</li>
            <li><strong>Keyboard Navigation:</strong> All interactive elements are accessible via keyboard (Tab, Enter, Space, Escape).</li>
            <li><strong>Alt Text:</strong> Product images and decorative images include alt text or are marked as decorative.</li>
            <li><strong>Color Contrast:</strong> We maintain a minimum contrast ratio of 4.5:1 for body text and 3:1 for large text.</li>
            <li><strong>Resizable Text:</strong> Our site supports browser zoom up to 200% without loss of functionality.</li>
            <li><strong>Focus Indicators:</strong> Visible focus outlines are present on all interactive elements.</li>
            <li><strong>ARIA Labels:</strong> Form fields, buttons, and icons include appropriate ARIA labels and descriptions.</li>
            <li><strong>Video Captions:</strong> Where video content is provided, we aim to include closed captions and transcripts.</li>
          </ul>

          <h2>3. Known Limitations</h2>
          <p>While we strive for full accessibility, some areas of our site may not yet meet WCAG 2.1 AA standards:</p>
          <ul>
            <li>Some third-party widgets (social media embeds, payment modals) may not be fully accessible.</li>
            <li>Product images in the Maker Gallery may lack detailed alt text.</li>
            <li>Some older blog/tutorial content may need updated formatting.</li>
            <li>Mobile keyboard traps may occur in complex form fields on certain devices.</li>
          </ul>
          <p>We are actively working to resolve these limitations and prioritize fixes based on user feedback.</p>

          <h2>4. Third-Party Content</h2>
          <p>Our website integrates third-party services (payment processors, analytics, social media plugins). While we select partners who prioritize accessibility, we cannot guarantee that all third-party content meets the same accessibility standards. We encourage you to contact these providers directly if you encounter accessibility issues with their components.</p>

          <h2>5. Assistive Technology Compatibility</h2>
          <p>We test our website with the following assistive technologies:</p>
          <ul>
            <li>Screen readers: NVDA, JAWS, VoiceOver (macOS/iOS), TalkBack (Android)</li>
            <li>Screen magnifiers: ZoomText, browser-based zoom</li>
            <li>Voice control software: Dragon NaturallySpeaking</li>
            <li>Switch control devices and keyboard-only navigation</li>
          </ul>
          <p>We support the latest two versions of Chrome, Firefox, Safari, and Edge browsers.</p>

          <h2>6. Feedback &amp; Reporting Issues</h2>
          <p>If you encounter any accessibility barrier on our website, please let us know. We take all reports seriously and will work to resolve issues as quickly as possible.</p>
          <ul>
            <li><strong>Email:</strong> accessibility@candleatelier.com</li>
            <li><strong>Phone:</strong> (720) 555-0142</li>
            <li><strong>Mail:</strong> Candle Atelier LLC, Attn: Accessibility Team, 1247 Pearl Street, Denver, CO 80203</li>
          </ul>
          <p>Please include the following in your report:</p>
          <ul>
            <li>The web page URL where you encountered the issue</li>
            <li>A description of the problem and how it affected you</li>
            <li>The assistive technology and browser you were using</li>
            <li>Your contact information (so we can follow up)</li>
          </ul>
          <p>We will acknowledge your report within 2 business days and provide an estimated timeline for resolution.</p>

          <h2>7. Ongoing Efforts</h2>
          <p>Accessibility is an ongoing process. We conduct quarterly accessibility reviews and incorporate accessibility checks into our development workflow. Our goal is to achieve and maintain WCAG 2.1 AA compliance across all pages and continually improve the user experience for everyone.</p>

          <h2>8. Legal Framework</h2>
          <p>This Accessibility Statement is provided in accordance with:</p>
          <ul>
            <li>Americans with Disabilities Act (ADA) Title III</li>
            <li>Section 508 of the Rehabilitation Act of 1973 (as amended)</li>
            <li>Colorado House Bill 21-1110 (State Government Accessibility)</li>
            <li>Web Content Accessibility Guidelines (WCAG) 2.1</li>
          </ul>

          <h2>9. Updates to This Statement</h2>
          <p>We may update this Accessibility Statement as we improve our website&apos;s accessibility or as regulations change. The &quot;Last updated&quot; date reflects the most recent revision.</p>
        </div>
      </div>
    </section>
  );
}
