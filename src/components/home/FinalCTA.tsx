
import Container from '../ui/Container'

type FinalCTAProps = {
  onOpenPetition: () => void
}

export default function FinalCTA({ onOpenPetition }: FinalCTAProps) {
  return (
    <section className="final-cta-section">
      <Container>
        <div className="final-cta-content">
          <span className="eyebrow">
            THE MOVEMENT STARTS WITH US
          </span>

          <h2>
            THE STORY ISN'T OVER.
            <br />
            <span>WE WANT THE COMPLETE CUT.</span>
          </h2>

          <p>
            One movie. One vision. One global fan movement.
            Stand together and make the request heard.
          </p>

          <div className="final-cta-actions">
            <button
              type="button"
              className="btn btn-primary btn-large"
              onClick={onOpenPetition}
            >
              SIGN THE PETITION <span aria-hidden="true">→</span>
            </button>

            <a
              href="/news"
              className="btn btn-outline btn-large"
            >
              FOLLOW THE CAMPAIGN
            </a>
          </div>

          <div className="final-cta-footer">
            <span />
            RELEASE THE RUSSO CUT
            <span />
          </div>
        </div>
      </Container>
    </section>
  )
}
