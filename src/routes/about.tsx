import { createFileRoute } from '@tanstack/react-router'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <>
      <Header />

      <main>
        <section className="page-hero">
          <Container>
            <span className="eyebrow">ABOUT THE PROJECT</span>

            <h1 className="display">
              ONE STORY.
              <br />
              <span className="accent">ONE COMPLETE VISION.</span>
            </h1>

            <p>
              An independent fan campaign asking for the opportunity
              to experience any existing extended or alternate
              version of Avengers: Doomsday.
            </p>
          </Container>
        </section>

        <section className="section">
          <Container>
            <SectionHeading
              eyebrow="WHY WE EXIST"
              title="THE STORY ISN'T OVER."
            />

            <div className="panel about-page-panel">
              <p>
                The Russo Cut Project is an independent, unofficial
                fan campaign built around one simple request:
                give audiences the opportunity to experience the
                complete creative vision of Avengers: Doomsday.
              </p>

              <p>
                We believe fans should be able to express their
                interest in any existing extended or alternate
                version of a film they care about.
              </p>

              <p>
                This campaign brings supporters together through
                a petition, shared discussions, campaign updates,
                and responsible public outreach.
              </p>
            </div>
          </Container>
        </section>

        <section className="section">
          <Container>
            <SectionHeading
              eyebrow="OUR MISSION"
              title="WHAT WE STAND FOR."
            />

            <div className="about-values-grid">
              <article className="panel">
                <h3>THE COMPLETE VISION</h3>
                <p>
                  Request access to any existing extended or
                  alternate creative version.
                </p>
              </article>

              <article className="panel">
                <h3>THE FANS</h3>
                <p>
                  Bring together people who share the same
                  interest and passion.
                </p>
              </article>

              <article className="panel">
                <h3>TRANSPARENCY</h3>
                <p>
                  Separate confirmed information from reports,
                  rumours, and speculation.
                </p>
              </article>
            </div>
          </Container>
        </section>

        <section className="section">
          <Container>
            <div className="panel about-disclaimer">
              <span className="eyebrow">IMPORTANT NOTICE</span>

              <h2>AN INDEPENDENT FAN CAMPAIGN.</h2>

              <p>
                The Russo Cut Project is not affiliated with,
                endorsed by, or associated with Marvel Studios,
                Disney, the Russo brothers, or any related
                rights holders. All trademarks belong to their
                respective owners.
              </p>

              <a href="/#petition" className="btn btn-primary">
                SUPPORT THE CAMPAIGN →
              </a>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  )
}