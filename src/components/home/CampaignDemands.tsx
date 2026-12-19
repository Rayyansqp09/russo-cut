import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const demands = [
  {
    number: '01',
    title: 'RELEASE ANY EXISTING EXTENDED CUT',
    description:
      'Make any existing extended version of Avengers: Doomsday available to audiences.',
  },
  {
    number: '02',
    title: 'PRESERVE THE COMPLETE CREATIVE VISION',
    description:
      'Give audiences the opportunity to experience the complete intended storytelling vision, wherever an alternate version exists.',
  },
  {
    number: '03',
    title: 'PROVIDE CLARITY TO THE FANS',
    description:
      'Offer clear communication about the availability of any existing extended or alternate versions.',
  },
]

export default function CampaignDemands() {
  return (
    <section className="section demands-section" id="demands">
      <Container>
        <SectionHeading
          eyebrow="WHAT WE ARE ASKING FOR"
          title="THREE DEMANDS. ONE MESSAGE."
          description="Our campaign has one central purpose: asking for the opportunity to experience any existing extended or alternate creative version of Avengers: Doomsday."
        />

        <div className="demands-grid">
          {demands.map((demand) => (
            <article className="panel demand-card" key={demand.number}>
              <span className="demand-number">{demand.number}</span>

              <h3>{demand.title}</h3>

              <p>{demand.description}</p>

              <span className="demand-bottom">
                THE COMPLETE VISION
              </span>
            </article>
          ))}
        </div>

        <p className="demands-note">
          These are campaign requests, not claims that an extended
          or alternate cut currently exists.
        </p>
      </Container>
    </section>
  )
}