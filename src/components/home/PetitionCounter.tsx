
import { useEffect, useState } from 'react'
import { createClient } from '../../lib/supabase/client'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const milestones = [
  { value: '1K', label: 'FIRST STEP' },
  { value: '10K', label: 'MOMENTUM' },
  { value: '100K', label: 'MOVEMENT' },
  { value: '1M', label: 'GLOBAL VOICE' },
]

type PetitionCounterProps = {
  onOpenPetition: () => void
}

export default function PetitionCounter({
  onOpenPetition,
}: PetitionCounterProps) {
  const [count, setCount] = useState<number | null>(null)

  const target = 1000

  useEffect(() => {
    const supabase = createClient()
    let active = true

    async function loadCount() {
      const { data, error } = await supabase.rpc(
        'get_petition_signature_count',
      )

      if (error) {
        console.error('Failed to load petition count:', error.message)
        return
      }

      if (active) {
        setCount(Number(data))
      }
    }

    loadCount()

    return () => {
      active = false
    }
  }, [])

  const progress =
    count === null ? 0 : Math.min((count / target) * 100, 100)

  return (
    <section className="section petition-section" id="petition">
      <Container>
        <SectionHeading
          eyebrow="MAKE YOUR VOICE COUNT"
          title="ADD YOUR NAME TO THE MOVEMENT."
          description="We're asking for the complete creative vision of Avengers: Doomsday to be made available. Every verified signature will contribute to the campaign's public total."
        />

        <div className="petition-layout">
          <div className="panel petition-card">
            <span className="tag">THE PETITION</span>

            <h3>
              YOUR VOICE.
              <br />
              <span className="accent">ONE DEMAND.</span>
            </h3>

            <p>
              Stand with fans around the world asking for the release
              of any existing extended or alternate cut of
              Avengers: Doomsday.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenPetition}
            >
              SIGN THE PETITION <span aria-hidden="true">→</span>
            </button>

            <p className="form-note muted">
              One signature per account. Your email address will
              never appear publicly.
            </p>
          </div>

          <aside
            className="panel progress-card"
            aria-label="Campaign signature progress"
          >
            <div>
              <span className="stat-label">
                CURRENTLY STANDING TOGETHER
              </span>

              <div className="count-big">
                {count === null ? '—' : count.toLocaleString()}
              </div>

              <div className="count-caption">
                {count === null
                  ? 'Loading verified signatures...'
                  : 'Verified campaign signatures'}
              </div>

              <div
                className="progress-track"
                role="progressbar"
                aria-label="Campaign signature progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="progress-meta">
                <span>First milestone: {target.toLocaleString()}</span>
                <span>
                  {count === null
                    ? 'Not yet measured'
                    : `${progress.toFixed(1)}% complete`}
                </span>
              </div>
            </div>

            <div>
              <div className="milestones" aria-label="Campaign milestones">
                {milestones.map((milestone) => (
                  <div className="milestone" key={milestone.value}>
                    <b>{milestone.value}</b>
                    <small>{milestone.label}</small>
                  </div>
                ))}
              </div>

              <p className="form-note muted">
                Milestones are campaign goals, not current
                signature totals.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  )
}
