
import { createFileRoute, Link } from '@tanstack/react-router'
import Container from '../components/ui/Container'

export const Route = createFileRoute('/privacy')({
  head: () => ({
    meta: [
      {
        title: 'Privacy Policy | The Russo Cut — The Doomsday Project',
      },
      {
        name: 'description',
        content:
          'Read the privacy policy for The Russo Cut — The Doomsday Project, including how supporter information, authentication and website analytics are handled.',
      },
      {
        name: 'robots',
        content: 'index, follow',
      },
    ],
  }),
  component: PrivacyPolicyPage,
})

function PrivacyPolicyPage() {
  return (
    <main className="section privacy-page">
      <Container>
        <div className="privacy-content">
          <Link to="/" className="privacy-back-link">
            ← BACK TO CAMPAIGN
          </Link>

          <header className="privacy-header">
            <span className="eyebrow">LEGAL & TRANSPARENCY</span>
            <h1>PRIVACY POLICY.</h1>
            <p>
              Your privacy matters. Here's how we handle information
              when you visit or participate in our campaign.
            </p>
            <span className="privacy-updated">
              LAST UPDATED: DECEMBER 20, 2026
            </span>
          </header>

          <section>
            <h2>1. INTRODUCTION</h2>
            <p>
              Welcome to The Russo Cut — The Doomsday Project
              (&quot;we&quot;, &quot;our&quot; or &quot;the campaign&quot;).
              This is an independent fan-led campaign expressing
              support for the complete creative vision of Avengers:
              Doomsday.
            </p>
            <p>
              This Privacy Policy explains what information may be
              collected when you visit our website, participate in
              the petition or interact with our services, and how
              that information is used and protected.
            </p>
          </section>

          <section>
            <h2>2. INFORMATION WE COLLECT</h2>
            <p>
              Depending on how you use the website, we may collect
              the following information:
            </p>
            <h3>Information you provide</h3>
            <ul>
              <li>Your email address.</li>
              <li>Your country, where provided or detected for campaign statistics.</li>
              <li>Information submitted when signing or participating in the petition.</li>
            </ul>

            <h3>Authentication information</h3>
            <p>
              When you register or sign in, authentication information
              is processed through our authentication provider,
              Supabase. If you use Google sign-in, Google may provide
              account information such as your name, email address
              and profile information permitted by your authorization.
            </p>

            <h3>Automatically collected information</h3>
            <p>
              Our hosting, security and analytics services may
              process technical information such as IP address,
              browser type, device information, access times and
              website usage data.
            </p>
          </section>

          <section>
            <h2>3. HOW WE USE YOUR INFORMATION</h2>
            <p>Information may be used to:</p>
            <ul>
              <li>Register and manage supporter accounts.</li>
              <li>Record and verify petition participation.</li>
              <li>Display aggregate petition and country statistics.</li>
              <li>Prevent abuse, fraudulent submissions and unauthorized access.</li>
              <li>Maintain, troubleshoot and improve the website.</li>
              <li>Understand general website traffic and usage.</li>
              <li>Respond to privacy or support requests.</li>
            </ul>
            <p>
              We do not intend to display private information such
              as email addresses in public supporter displays.
              Public supporter information should only be displayed
              where the relevant feature and consent permit it.
            </p>
          </section>

          <section>
            <h2>4. PETITION AND PUBLIC INFORMATION</h2>
            <p>
              Information submitted through the petition may be
              stored to maintain supporter records and campaign
              statistics.
            </p>
            <p>
              Certain information, such as aggregate signature
              totals and country-level statistics, may be displayed
              publicly. Personal information should not be treated
              as public unless the website clearly asks for and
              receives permission to display it.
            </p>
          </section>

          <section>
            <h2>5. COOKIES AND ANALYTICS</h2>
            <p>
              Our website may use cookies or similar technologies
              for authentication, session management, security and
              website analytics.
            </p>
            <p>
              We use Google Tag Manager to manage website
              measurement and tracking integrations. Depending on
              the tags configured through that service, additional
              information may be processed by third-party analytics
              providers.
            </p>
            <p>
              You can manage cookies through your browser settings.
              Blocking certain cookies may affect authentication
              or other website functionality.
            </p>
          </section>

          <section>
            <h2>6. THIRD-PARTY SERVICES</h2>
            <p>
              We rely on third-party services to operate the website.
              These may include:
            </p>
            <ul>
              <li>
                <strong>Supabase:</strong> Authentication, database
                storage and related backend services.
              </li>
              <li>
                <strong>Google:</strong> Google sign-in and services
                associated with website measurement.
              </li>
              <li>
                <strong>Vercel:</strong> Website hosting and delivery.
              </li>
            </ul>
            <p>
              These providers may process information under their
              own privacy policies and applicable terms. We
              encourage you to review their policies when using
              their services.
            </p>
          </section>

          <section>
            <h2>7. DATA SECURITY</h2>
            <p>
              We take reasonable measures to protect information
              against unauthorized access, alteration, disclosure
              or destruction. However, no website, online service
              or electronic storage system can guarantee absolute
              security.
            </p>
          </section>

          <section>
            <h2>8. DATA RETENTION AND DELETION</h2>
            <p>
              Information may be retained for as long as reasonably
              necessary to operate the petition, maintain account
              records, protect the website and meet applicable
              legal obligations.
            </p>
            <p>
              You may contact us to request access to, correction
              of or deletion of personal information associated
              with your account or participation, subject to
              applicable legal and operational requirements.
            </p>
          </section>

          <section>
            <h2>9. CHILDREN'S PRIVACY</h2>
            <p>
              This website is not intentionally designed to collect
              personal information from children in violation of
              applicable privacy laws. If you believe a child has
              provided personal information without appropriate
              authorization, please contact us.
            </p>
          </section>

          <section>
            <h2>10. YOUR PRIVACY RIGHTS</h2>
            <p>
              Depending on your location and applicable law, you
              may have rights to access, correct, delete or restrict
              the processing of your personal information.
              You may also have the right to withdraw consent where
              processing is based on consent.
            </p>
            <p>
              Contact us to make a privacy-related request.
            </p>
          </section>

          <section>
            <h2>11. CHANGES TO THIS POLICY</h2>
            <p>
              We may update this Privacy Policy when our website,
              services or privacy practices change. The latest
              version will always be published on this page with
              its updated date.
            </p>
          </section>

          {/* <section>
            <h2>12. CONTACT US</h2>
            <p>
              For questions, concerns or requests relating to
              this Privacy Policy, contact the campaign team:
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:YOUR-CONTACT-EMAIL@example.com">
                YOUR-CONTACT-EMAIL@example.com
              </a>
            </p>
          </section> */}

          <footer className="privacy-footer">
            <p>
              THE RUSSO CUT — THE DOOMSDAY PROJECT
            </p>
            <Link to="/">RETURN TO THE MOVEMENT →</Link>
          </footer>
        </div>
      </Container>
    </main>
  )
}
