import { newsItems } from '../../data/mockData'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function LatestNews() {
  const featuredNews = newsItems.slice(0, 3)

  return (
    <section className="section latest-news-section" id="latest-news">
      <Container>
        <div className="latest-news-heading">
          <SectionHeading
            eyebrow="STAY INFORMED"
            title="THE LATEST DEVELOPMENTS."
            description="Follow campaign announcements, relevant movie updates, and reported developments. Every claim should be clearly labelled and linked to its source."
          />

          <a href="/news" className="btn btn-outline news-view-all">
            VIEW ALL UPDATES <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="latest-news-grid">
          {featuredNews.map((item) => (
            <article className="panel latest-news-card" key={item.id}>
              <div className="latest-news-card-top">
                <span className="tag">{item.category}</span>
                <span className="latest-news-date">{item.date}</span>
              </div>

              <div className="latest-news-card-content">
                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>

              <div className="latest-news-card-bottom">
                {item.isPlaceholder ? (
                  <span className="news-placeholder-label">
                    UPDATE PENDING
                  </span>
                ) : item.source ? (
                  <a
                    href={item.source}
                    className="text-link"
                    target={item.source.startsWith('http') ? '_blank' : undefined}
                    rel={item.source.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    READ UPDATE <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="news-placeholder-label">
                    SOURCE PENDING
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="latest-news-disclaimer">
          Reports and rumours are not confirmed facts. Original sources
          will be provided wherever applicable.
        </p>
      </Container>
    </section>
  )
}