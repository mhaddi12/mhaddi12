import type { Metadata } from 'next';
import { Frame } from '@/components/redesign/PortfolioUI';
import { siteConfig } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: "Learn how Muhammad Haddi's portfolio handles anonymous blog views, advertising consent, cookies, and third-party services.",
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicy() {
  const updated = 'December 23, 2026';

  return (
    <Frame><main id="main" tabIndex={-1} className="container section narrow page-section prose">
      <h1>
        Privacy Policy
      </h1>
      <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '40px' }}>
        Last updated: {updated}
      </p>

      <div>
        <h2>What this site is</h2>
        <p>
          This is the personal portfolio and blog of Muhammad Haddi — a software engineer. The site
          displays project work, skills, and technical articles. No user accounts, registration, or
          login exist anywhere on this site.
        </p>
      </div>

      <div>
        <h2>Data we collect</h2>
        <p>
          <strong style={{ color: 'var(--ink)' }}>Blog view counts.</strong> When you open a blog
          post, an anonymous counter is incremented in our database (MongoDB Atlas). No IP address,
          device ID, or any personally identifying information is stored alongside the count.
        </p>
        <p>
          <strong style={{ color: 'var(--ink)' }}>No other personal data.</strong> We do not
          collect your name, email, location, or any other personal information. There are no
          comment forms, contact forms with stored submissions, or tracking pixels on this site.
        </p>
      </div>

      <div>
        <h2>Google AdSense</h2>
        <p>
          This site uses Google AdSense to display advertisements on the main portfolio page and
          within blog posts. AdSense is <strong style={{ color: 'var(--ink)' }}>opt-in</strong> —
          the AdSense script is not loaded until you click <em>Accept</em> on the cookie consent
          banner shown on your first visit.
        </p>
        <p>
          To change your choice later, select <strong>Advertising preferences</strong> in the footer. The page reloads and lets you choose again. Declining prevents this application from loading the AdSense script on the next page load. Your browser may retain cookies already set by third parties; you can remove those in your browser’s site settings.
        </p>
        <p>
          You can also opt out of personalised advertising at any time via{' '}
          <a href="https://www.google.com/settings/ads" style={{ color: 'var(--accent)' }}>
            Google Ads Settings
          </a>{' '}
          or{' '}
          <a href="https://www.aboutads.info/choices/" style={{ color: 'var(--accent)' }}>
            aboutads.info
          </a>.
        </p>
      </div>

      <div>
        <h2>Third-party services</h2>
        <p>
          <strong style={{ color: 'var(--ink)' }}>MongoDB Atlas</strong> — stores blog post
          content and anonymous view counters. Hosted on MongoDB&apos;s cloud infrastructure.
        </p>
        <p>
          <strong style={{ color: 'var(--ink)' }}>Vercel</strong> — hosts this website. Vercel
          may collect standard server access logs (IP, request path, timestamp) as part of normal
          infrastructure operation. See{' '}
          <a href="https://vercel.com/legal/privacy-policy" style={{ color: 'var(--accent)' }}>
            Vercel&apos;s Privacy Policy
          </a>.
        </p>
        <p>
          <strong style={{ color: 'var(--ink)' }}>Google AdSense</strong> — see the AdSense
          section above. See{' '}
          <a href="https://policies.google.com/privacy" style={{ color: 'var(--accent)' }}>
            Google&apos;s Privacy Policy
          </a>.
        </p>
      </div>

      <div>
        <h2>Cookies &amp; your consent</h2>
        <p>
          On your first visit a consent banner appears at the bottom of the screen. Your choice is
          saved in <code style={{ color: 'var(--accent)', background: 'var(--lavender)', padding: '1px 6px', borderRadius: '4px' }}>localStorage</code> (not a cookie) so the banner does not re-appear.
        </p>
        <p>
          <strong style={{ color: 'var(--ink)' }}>If you click Accept</strong> — Google AdSense
          loads and may set third-party cookies on <code style={{ color: 'var(--accent)', background: 'var(--lavender)', padding: '1px 6px', borderRadius: '4px' }}>doubleclick.net</code> and <code style={{ color: 'var(--accent)', background: 'var(--lavender)', padding: '1px 6px', borderRadius: '4px' }}>google.com</code> for
          ad personalisation.
        </p>
        <p>
          <strong style={{ color: 'var(--ink)' }}>If you click Decline</strong> — the AdSense
          script is never loaded and no third-party cookies are set.
        </p>
        <p>
          This site itself sets no first-party cookies.
        </p>
      </div>

      <div>
        <h2>Contact</h2>
        <p>
          Questions about this policy? Reach out at{' '}
          <a href={`mailto:${siteConfig.email}`} style={{ color: 'var(--accent)' }}>
            {siteConfig.email}
          </a>.
        </p>
      </div>

    </main></Frame>
  );
}
