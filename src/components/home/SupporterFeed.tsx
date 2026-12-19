import { supporters } from '../../data/mockData'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function SupporterFeed() {
  return (
    <section className="section supporter-feed-section" id="supporters">
      <Container>
        <SectionHeading
          eyebrow="THE PEOPLE BEHIND THE MOVEMENT"
          title="FANS STANDING TOGETHER."
          description="Every supporter adds another voice to this collective request. Meet the people standing behind the complete vision."
          align="center"
        />

        {supporters.length > 0 ? (
          <div className="supporter-feed-grid">
            {supporters.map((supporter) => (
              <article className="panel supporter-feed-card" key={supporter.id}>
                <div className="supporter-avatar">
                  {supporter.name.charAt(0).toUpperCase()}
                </div>

                <div className="supporter-feed-info">
                  <strong>{supporter.name}</strong>
                  <span>{supporter.country}</span>
                </div>

                <span className="supporter-status">
                  SUPPORTER
                </span>
              </article>
            ))}
          </div>
        ) : (
          <div className="panel supporter-feed-empty">
            <div className="supporter-empty-icon">✳</div>

            <h3>THE MOVEMENT STARTS WITH YOU.</h3>

            <p>
              No verified supporters to display yet. Once the petition
              system is connected, supporters who choose to appear
              publicly will be featured here.
            </p>

            <a href="#petition" className="btn btn-primary">
              BE THE FIRST TO JOIN <span aria-hidden="true">→</span>
            </a>
          </div>
        )}

        <p className="supporter-feed-note">
          Public display is optional. Private information, including
          email addresses, will never appear in this feed.
        </p>
      </Container>
    </section>
  )
}