import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function ShareMovement() {
  const campaignUrl =
    typeof window !== 'undefined' ? window.location.origin : ''

  const shareText =
    "The story isn't over. We want the complete cut. Join the movement and support the Release the Russo Cut campaign!"

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href.split('#')[0])
      alert('Campaign link copied!')
    } catch {
      alert('Unable to copy automatically. Please copy the website URL from your browser.')
    }
  }

  async function shareCampaign() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Release the Russo Cut',
          text: shareText,
          url: window.location.href.split('#')[0],
        })
      } catch {
        // Sharing was cancelled or unavailable.
      }
    } else {
      await copyLink()
    }
  }

  const encodedText = encodeURIComponent(shareText)
  const encodedUrl = encodeURIComponent(campaignUrl)

  return (
    <section className="section share-movement-section" id="share">
      <Container>
        <div className="panel share-movement-panel">
          <SectionHeading
            eyebrow="SPREAD THE MESSAGE"
            title="ONE VOICE BECOMES A MOVEMENT."
            description="The more fans who hear about the campaign, the further our message can travel. Share the project and invite others to stand together."
            align="center"
          />

          <div className="share-movement-actions">
            <a
              href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
              target="_blank"
              rel="noreferrer"
              className="share-action"
            >
              <span className="share-action-icon">W</span>
              <span>WHATSAPP</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
              target="_blank"
              rel="noreferrer"
              className="share-action"
            >
              <span className="share-action-icon">X</span>
              <span>SHARE ON X</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              className="share-action"
              onClick={copyLink}
            >
              <span className="share-action-icon">↗</span>
              <span>COPY CAMPAIGN LINK</span>
              <span aria-hidden="true">⧉</span>
            </button>

            <button
              type="button"
              className="share-action"
              onClick={shareCampaign}
            >
              <span className="share-action-icon">✳</span>
              <span>MORE SHARE OPTIONS</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <p className="share-movement-footer">
            SIGN. SHARE. STAND TOGETHER.
          </p>
        </div>
      </Container>
    </section>
  )
}