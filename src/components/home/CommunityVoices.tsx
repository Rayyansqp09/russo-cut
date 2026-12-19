import { useState } from 'react'
import { pollData } from '../../data/mockData'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function CommunityVoices() {
  const [selectedVote, setSelectedVote] = useState<number | null>(null)

  return (
    <section className="section community-section" id="voices">
      <Container>
        <SectionHeading
          eyebrow="THE FANS HAVE SOMETHING TO SAY"
          title="MAKE YOUR VOICE HEARD."
          description="This movement belongs to the fans. Share your perspective and let the world know why the complete creative vision matters."
        />

        <div className="community-layout">
          <div className="panel community-panel">
            <span className="tag">FAN VOICES</span>

            <h3>WHY THE COMPLETE CUT MATTERS.</h3>

            <p>
              Every fan has their own reason for wanting to experience
              the complete creative vision. This space will feature
              thoughtful messages from supporters.
            </p>

            <div className="quote-card">
              <blockquote>
                “The story isn't over. We want the complete cut.”
              </blockquote>

              <small>
                Official campaign statement · Not a user-submitted testimonial
              </small>
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() =>
                alert(
                  'Fan submissions are not connected yet. This preview does not collect or publish messages.',
                )
              }
            >
              SHARE YOUR PERSPECTIVE <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="panel poll-panel">
            <span className="tag">THE COMMUNITY POLL</span>

            <h3>CAST YOUR VOTE.</h3>

            <p>
              Let us know what you think. This is a local preview;
              your selection will not be included in a global result.
            </p>

            <div className="poll-question">
              {pollData.question}
            </div>

            <div className="poll-options">
              {pollData.options.map((option, index) => (
                <button
                  type="button"
                  key={option}
                  className={`poll-option ${
                    selectedVote === index ? 'selected' : ''
                  }`}
                  disabled={selectedVote !== null}
                  onClick={() => setSelectedVote(index)}
                >
                  <span className="radio-dot" aria-hidden="true" />
                  {option}
                </button>
              ))}
            </div>

            {selectedVote !== null && (
              <div className="poll-preview-result" role="status">
                <strong>YOUR VOTE HAS BEEN SELECTED.</strong>
                <p>
                  Thanks for sharing your opinion. This is only a
                  browser preview and does not contribute to a
                  campaign-wide poll.
                </p>
              </div>
            )}

            <p className="poll-disclaimer">
              Local preview only · Results are not globally collected.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}