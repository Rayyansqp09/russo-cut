
import { campaignData } from '../../data/mockData'

type HeroProps = {
  onOpenPetition: () => void
}

export default function Hero({ onOpenPetition }: HeroProps) {
  const signatureCount =
    campaignData.signatureCount?.toLocaleString() ?? '—'

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="pulse-dot" />
            AN INDEPENDENT FAN CAMPAIGN
          </div>

          <h1>
            RELEASE THE
            <span>RUSSO CUT</span>
          </h1>

          <p className="hero-subtitle">
            GIVE US THE COMPLETE VISION.
          </p>

          <p className="hero-description">
            The story isn't over. We want the complete cut.
            Join fans around the world calling for the release
            of any existing extended or alternate version of
            Avengers: Doomsday.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenPetition}
            >
              SIGN THE PETITION <span>→</span>
            </button>

            <a href="#about" className="btn btn-outline">
              DISCOVER THE PROJECT
            </a>
          </div>

          <div className="hero-foot">
            <div className="hero-foot-rule" />
            <span>ONE MESSAGE. ONE MOVEMENT. ONE COMPLETE VISION.</span>
          </div>
        </div>
      </div>

      <div className="hero-count">
        <small>CAMPAIGN SIGNATURES</small>
        <strong>{signatureCount}</strong>
        <span>
          {campaignData.signatureCount === null
            ? 'Verified signatures will appear here.'
            : `Our goal: ${campaignData.signatureTarget.toLocaleString()} signatures`}
        </span>
      </div>

      <div className="scroll-cue">
        SCROLL TO EXPLORE ↓
      </div>
    </section>
  )
}
