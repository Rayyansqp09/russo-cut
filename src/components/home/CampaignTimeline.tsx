import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const timeline = [
  {
    number: '01',
    status: 'CURRENT PHASE',
    title: 'THE CAMPAIGN BEGINS',
    description:
      'Establish the campaign, define its message, and bring fans together around one clear request.',
    state: 'active',
  },
  {
    number: '02',
    status: 'NEXT STEP',
    title: 'BUILD THE MOVEMENT',
    description:
      'Expand awareness, encourage supporters to participate, and spread the campaign across communities.',
    state: 'upcoming',
  },
  {
    number: '03',
    status: 'FUTURE GOAL',
    title: 'AMPLIFY THE MESSAGE',
    description:
      'Bring the collective request to a wider audience through responsible outreach and public discussion.',
    state: 'upcoming',
  },
  {
    number: '04',
    status: 'LONG-TERM GOAL',
    title: 'SEEK A RESPONSE',
    description:
      'Continue advocating for clarity and the availability of any existing extended or alternate version.',
    state: 'upcoming',
  },
]

export default function CampaignTimeline() {
  return (
    <section className="section campaign-timeline-section" id="timeline">
      <Container>
        <SectionHeading
          eyebrow="THE ROAD AHEAD"
          title="THIS IS JUST THE BEGINNING."
          description="A campaign grows through participation, awareness, and persistence. Here's the path we intend to follow."
        />

        <div className="campaign-timeline">
          {timeline.map((item) => (
            <article
              className={`timeline-item timeline-${item.state}`}
              key={item.number}
            >
              <div className="timeline-marker">
                {item.number}
              </div>

              <div className="timeline-content panel">
                <span className="timeline-status">
                  {item.status}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="timeline-disclaimer">
          This timeline represents intended campaign stages,
          not completed milestones or confirmed industry developments.
        </p>
      </Container>
    </section>
  )
}