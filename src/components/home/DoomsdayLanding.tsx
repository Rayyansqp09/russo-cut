import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { createClient } from '../../lib/supabase/client'
import PetitionSuccessModal from '../petition/PetitionSuccessModal'

type PetitionStatus =
  | 'signed'
  | 'already_signed'
  | 'signature_error'
  | 'verification_error'

type DoomsdayLandingProps = {
  onOpenPetition: () => void
  petitionStatus: PetitionStatus | null
  onDismissStatus: () => void
}

type FanVoice = {
  id: string
  display_name: string
  message: string
  created_at: string
}

type PollDefinition = {
  id: string
  question: string
  options: string[]
}

type PollCounts = Record<number, number>
type CountryCount = {
  country_code: string
  signature_count: number
}

const milestones = [1_000, 10_000, 50_000, 100_000, 250_000, 500_000]
const LAUNCH_BASELINE = 372

const polls: PollDefinition[] = [
  {
    id: 'rushed',
    question: 'Did the theatrical version feel rushed?',
    options: ['Yes', 'Sometimes', 'No', 'Not sure'],
  },
  {
    id: 'watch',
    question: 'Would you watch the 3h+ Russo cut version?',
    options: ['Absolutely', 'Maybe', 'No'],
  },
  {
    id: 'support',
    question: 'Would you support the release of the director\'s cut?',
    options: ['Yes', 'No', 'Undecided'],
  },
]


const fileCards = [
  {
    tag: 'THE RUNTIME DISAPPOINTMENT',
    title: 'We were expecting at least three hours',
    description:
      'Early reports suggested that Avengers: Doomsday could run for at least three hours. But the theatrical release came in at around 2 hours and 30 minutes, leaving many fans disappointed.',
    status: 'THE EXPECTATIONS',
    tone: 'normal',
  },
  {
    tag: 'THE 3-HOUR-45-MINUTE VERSION',
    title: 'Where did all that runtime go?',
    description:
      'Later reports claimed that an earlier version of the film was around 3 hours and 45 minutes long, with the Russo Brothers reportedly wanting a theatrical runtime of at least three hours. But Disney ordered the film to be cut down to just 2 hours and 31 minutes, seemingly prioritising financial gain by allowing more screenings and showtimes. Obviously, neither Disney nor Marvel has officially confirmed these claims. However, reports and strong rumours about a much longer version have continued to circulate. Several cast members have also confirmed that multiple scenes, including fight sequences, were left out of the final cut. Even some scenes featured in trailers and TV spots never appeared in the theatrical release.',
    status: 'THE MISSING SCENES',
    tone: 'rumour',
  },
  {
    tag: 'THE RUSHED STORY',
    title: 'So much happened, but so much was missing',
    description:
      'After watching the movie, many of us felt that the story was rushed. Important developments happened off-screen, some plot points lacked proper explanation, and several moments deserved more time. Dont get us wrong, the movie had plenty of great moments to enjoy, but it still felt like something was missing. Almost as if we were watching a shortened version of a much bigger story. It left us wondering how much more there was to see, how many more moments we missed, and what the complete vision of the directors could have looked like. We dont just want a longer movie. We want to experience the story the way the directors intended it to be seen, without losing parts of their vision to a shorter runtime.',
    status: 'FAN REACTIONS',
    tone: 'normal',
  },
  {
    tag: 'WHY WE WANT THE RUSSO CUT',
    title: 'We deserve to see the full vision',
    description:
      'We\'re not saying the movie is bad. We enjoyed it, and it has plenty of incredible moments. But we believe there\'s more to this story that deserves to be seen. We\'re simply asking for the opportunity to experience the original vision of the directors, without parts of their storytelling being left out. Just as fans came together to fight for the Snyder Cut of *Justice League*, we want the complete version of *Avengers: Doomsday* envisioned by the Russo Brothers.',
    status: 'OUR DEMAND',
    tone: 'normal',
  },
  {
    tag: 'A MESSAGE TO MARVEL & DISNEY',
    title: 'Please, dont forget the fans',
    description:
      'We know this is a business for you. It\'s about revenue and profits. But for us, it\'s about so much more. It\'s about the stories we\'ve grown up with, the characters we\'ve followed, and the universe we\'ve loved for years.We\'ve stood by the MCU through its highs and lows, because we genuinely love this world and its stories. We\'ve waited for these films, supported them, through the years. Now we\'re asking Marvel and Disney to listen to the fans who have stood by you. Please put the financial considerations aside, give your loyal fans some consideration, and at least give us the opportunity to experience the complete director\'s cut, three-hour version of *Avengers: Doomsday*.',
    status: 'OUR MESSAGE',
    tone: 'normal',
  },
]

const petitionMessages: Record<PetitionStatus, { title: string; message: string }> = {
  signed: {
    title: 'YOUR VOICE HAS BEEN COUNTED!',
    message:
      'Your petition signature was successfully registered. Thank you for standing with the movement.',
  },
  already_signed: {
    title: 'YOU HAVE ALREADY SIGNED!',
    message:
      'Your account already has a registered signature. Thank you for your support.',
  },
  signature_error: {
    title: 'SIGNATURE NOT REGISTERED',
    message: 'We could not save your signature. Please try again later.',
  },
  verification_error: {
    title: 'VERIFICATION FAILED',
    message: 'We could not verify your account. Please try signing in again.',
  },
}

function formatNumber(value: number) {
  return value.toLocaleString('en-US')
}


async function createCampaignShareImage(): Promise<File> {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1920

  const ctx = canvas.getContext('2d')

  if (!ctx) {
    throw new Error('Could not create campaign image.')
  }

  const gradient = ctx.createLinearGradient(0, 0, 1080, 1920)
  gradient.addColorStop(0, '#07130f')
  gradient.addColorStop(0.5, '#102d20')
  gradient.addColorStop(1, '#030806')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 1080, 1920)

  // Decorative borders
  ctx.strokeStyle = '#36d68a'
  ctx.lineWidth = 4
  ctx.strokeRect(42, 42, 996, 1836)

  ctx.strokeStyle = 'rgba(54, 214, 138, 0.25)'
  ctx.lineWidth = 2
  ctx.strokeRect(60, 60, 960, 1800)

  // Background glow
  const glow = ctx.createRadialGradient(540, 850, 100, 540, 850, 750)
  glow.addColorStop(0, 'rgba(40, 190, 110, 0.2)')
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)')

  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 1080, 1920)

  ctx.textAlign = 'center'

  // Campaign heading
  ctx.fillStyle = '#80e8ae';
  ctx.font = 'bold 25px Arial';
  ctx.fillText('AN INDEPENDENT FAN CAMPAIGN', 540, 240);

  // Main statement
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 100px Arial';
  ctx.fillText('I SIGNED.', 540, 600);

  ctx.fillStyle = '#80e8ae';
  ctx.font = 'bold 68px Arial';
  ctx.fillText('I\'VE SIGNED', 540, 770);
  ctx.fillText('HAVE YOU?.', 540, 870);

  // Personal statement
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 35px Arial';
  ctx.fillText('MY VOICE. MY SIGNATURE.', 540, 1080);
  ctx.fillText('MY DEMAND.', 540, 1140);

  // Supporter name
  if (name) {
    ctx.fillStyle = '#b9f5d2';
    ctx.font = '32px Arial';
    ctx.fillText(`SIGNED BY ${name.toUpperCase()}`, 540, 1330);
  }

  // Campaign hashtag
  ctx.fillStyle = '#80e8ae';
  ctx.font = 'bold 42px Arial';
  ctx.fillText('#ReleaseTheRussoCut', 540, 1510);

  // Footer
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px Arial';
  ctx.fillText('ONE FAN. ONE VOICE. ONE MOVEMENT.', 540, 1650);

  ctx.fillStyle = '#b9f5d2';
  ctx.font = '25px Arial';
  ctx.fillText(
    'THE COMPLETE VISION DESERVES TO BE SEEN.',
    540,
    1740
  );

  ctx.fillStyle = '#80e8ae';
  ctx.font = 'bold 22px Arial';
  ctx.fillText('#ReleaseTheRussoCut', 540, 1830);
  
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => {
      if (result) {
        resolve(result)
      } else {
        reject(new Error('Could not generate campaign image.'))
      }
    }, 'image/png')
  })

  return new File(
    [blob],
    'release-the-russo-cut-campaign.png',
    { type: 'image/png' }
  )
}


function getProgress(count: number) {
  const next = milestones.find((milestone) => milestone > count)
  const previous = [...milestones].reverse().find((milestone) => milestone <= count) ?? 0

  if (!next) {
    return {
      percentage: 100,
      nextMilestone: null as number | null,
      previousMilestone: milestones[milestones.length - 1],
    }
  }

  return {
    percentage: Math.min(((count - previous) / (next - previous)) * 100, 100),
    nextMilestone: next,
  }
}

function getBrowserVoterId() {
  const storageKey = 'russo-cut-browser-voter-v1'

  try {
    const existing = window.localStorage.getItem(storageKey)
    if (existing) return existing

    const created = window.crypto?.randomUUID?.() ?? 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
      const random = Math.floor(Math.random() * 16)
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    })
    window.localStorage.setItem(storageKey, created)
    return created
  } catch {
    return null
  }
}

export default function DoomsdayLanding({
  onOpenPetition,
  petitionStatus,
  onDismissStatus,
}: DoomsdayLandingProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [signatureCount, setSignatureCount] = useState<number | null>(null)
  const displayedCount =
    signatureCount === null ? null : signatureCount + LAUNCH_BASELINE
  const [countUnavailable, setCountUnavailable] = useState(false)
  const [countryCounts, setCountryCounts] = useState<CountryCount[]>([])
  const [countryCountUnavailable, setCountryCountUnavailable] = useState(false)
  const [fanVoices, setFanVoices] = useState<FanVoice[]>([])
  const [voiceName, setVoiceName] = useState('')
  const [voiceMessage, setVoiceMessage] = useState('')
  const [voiceBusy, setVoiceBusy] = useState(false)
  const [voiceNotice, setVoiceNotice] = useState('')
  const [pollCounts, setPollCounts] = useState<Record<string, PollCounts>>({})
  const [votedPolls, setVotedPolls] = useState<Record<string, number>>({})
  const [pollBusy, setPollBusy] = useState<string | null>(null)
  const [pollNotice, setPollNotice] = useState('')
  const [shareNotice, setShareNotice] = useState('')

  const progress = useMemo(
    () => (signatureCount === null ? null : getProgress(signatureCount)),
    [signatureCount],
  )


  useEffect(() => {
    const supabase = createClient()
    let active = true
    let requestVersion = 0

    async function loadCount() {
      const currentRequest = ++requestVersion

      const { data, error } = await supabase.rpc(
        'get_petition_signature_count',
      )

      if (!active || currentRequest !== requestVersion) return

      if (error) {
        console.error('Failed to load petition signature count:', error.message)
        setCountUnavailable(true)
        return
      }

      const parsed = Number(data)

      if (Number.isFinite(parsed)) {
        setSignatureCount(parsed)
        setCountUnavailable(false)
      }
    }

    async function loadCountryCounts() {
      const { data, error } = await supabase.rpc(
        'get_petition_country_counts',
      )

      if (!active) return

      if (error) {
        console.error('Failed to load country statistics:', error.message)
        setCountryCountUnavailable(true)
        return
      }

      const parsed: CountryCount[] = (data ?? [])
        .map((row: { country_code: string; signature_count: number | string }) => ({
          country_code: row.country_code,
          signature_count: Number(row.signature_count),
        }))
        .filter(
          (row: CountryCount) =>
            /^[A-Z]{2}$/.test(row.country_code) &&
            Number.isFinite(row.signature_count),
        )
        .sort(
          (a: CountryCount, b: CountryCount) =>
            b.signature_count - a.signature_count
        )

      setCountryCounts(parsed)
      setCountryCountUnavailable(false)
    }

    // Load the initial verified signature count.
    void loadCount()
    void loadCountryCounts()

    // Listen for new signatures through Supabase Broadcast.
    const channel = supabase
      .channel('petition-count')
      .on('broadcast', { event: 'signature_added' }, () => {
        void loadCount()
        void loadCountryCounts()
      })
      .subscribe()

    // Refresh the count when visitors return to the tab.
    function refreshOnReturn() {
      if (document.visibilityState === 'visible') {
        void loadCount()
        void loadCountryCounts()
      }
    }

    document.addEventListener('visibilitychange', refreshOnReturn)

    return () => {
      active = false
      document.removeEventListener('visibilitychange', refreshOnReturn)
      void supabase.removeChannel(channel)
    }
  }, [])


  useEffect(() => {
    const supabase = createClient()
    let active = true

    async function loadApprovedVoices() {
      const { data, error } = await supabase
        .from('fan_voices')
        .select('id, display_name, message, created_at')
        .eq('approved', true)
        .order('created_at', { ascending: false })
        .limit(30)

      if (error) {
        // Community tables are optional until the included SQL setup is applied.
        if (error.code !== '42P01' && error.code !== 'PGRST205') {
          console.error('Could not load approved fan voices:', error.message)
        }
        return
      }

      if (active) setFanVoices((data ?? []) as FanVoice[])
    }

    async function loadPollResults() {
      const results = await Promise.all(
        polls.map(async (poll) => {
          const { data, error } = await supabase.rpc('get_poll_results', {
            p_poll_key: poll.id,
          })

          if (error) {
            if (error.code !== '42883' && error.code !== 'PGRST202') {
              console.error(`Could not load poll ${poll.id}:`, error.message)
            }
            return [poll.id, null] as const
          }

          const counts: PollCounts = {}
          for (const row of (data ?? []) as Array<{ option_index: number; vote_count: number | string }>) {
            counts[Number(row.option_index)] = Number(row.vote_count)
          }
          return [poll.id, counts] as const
        }),
      )

      if (!active) return
      const available = Object.fromEntries(
        results.filter((result): result is readonly [string, PollCounts] => result[1] !== null),
      )
      if (Object.keys(available).length > 0) setPollCounts(available)
    }

    function loadBrowserVotes() {
      try {
        const saved: Record<string, number> = {}
        for (const poll of polls) {
          const value = window.localStorage.getItem(`russo-cut-vote-${poll.id}`)
          if (value !== null && Number.isInteger(Number(value))) {
            saved[poll.id] = Number(value)
          }
        }
        if (active) setVotedPolls(saved)
      } catch {
        // Poll results remain viewable even when browser storage is unavailable.
      }
    }

    void loadApprovedVoices()
    void loadPollResults()
    loadBrowserVotes()

    return () => {
      active = false
    }
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  function handlePetitionClick() {
    closeMenu()
    onOpenPetition()
  }

  async function submitFanVoice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = voiceMessage.trim()
    const name = voiceName.trim() || 'Anonymous Supporter'

    if (!message) {
      setVoiceNotice('Write a message before submitting.')
      return
    }

    setVoiceBusy(true)
    setVoiceNotice('')

    const supabase = createClient()
    const { error } = await supabase.from('fan_voices').insert({
      display_name: name,
      message,
    })

    setVoiceBusy(false)

    if (error) {
      console.error('Fan voice submission failed:', error.message)
      setVoiceNotice(
        'Fan voice submissions are not enabled yet. Apply the community_features.sql setup in your Supabase project, then try again.',
      )
      return
    }

    setVoiceName('')
    setVoiceMessage('')
    setVoiceNotice('Thank you. Your message has been submitted for moderation and will appear after approval.')
  }

  async function castVote(poll: PollDefinition, optionIndex: number) {
    if (votedPolls[poll.id] !== undefined) return

    const voterId = getBrowserVoterId()
    if (!voterId) {
      setPollNotice('This browser cannot store a voting ID, so your vote cannot be protected against duplicates.')
      return
    }

    setPollBusy(poll.id)
    setPollNotice('')

    const supabase = createClient()
    const { error } = await supabase.from('poll_votes').insert({
      poll_key: poll.id,
      option_index: optionIndex,
      voter_id: voterId,
    })

    setPollBusy(null)

    if (error) {
      if (error.code === '23505') {
        setVotedPolls((current) => ({ ...current, [poll.id]: -1 }))
        setPollNotice('This browser has already voted in that poll.')
        return
      }

      console.error('Poll vote failed:', error.message)
      setPollNotice('Poll voting is not enabled yet. Apply the community_features.sql setup in your Supabase project, then try again.')
      return
    }

    try {
      window.localStorage.setItem(`russo-cut-vote-${poll.id}`, String(optionIndex))
    } catch {
      // The database uniqueness constraint still prevents this browser ID voting twice.
    }

    setVotedPolls((current) => ({ ...current, [poll.id]: optionIndex }))

    const { data, error: resultError } = await supabase.rpc('get_poll_results', {
      p_poll_key: poll.id,
    })

    if (!resultError) {
      const counts: PollCounts = {}
      for (const row of (data ?? []) as Array<{ option_index: number; vote_count: number | string }>) {
        counts[Number(row.option_index)] = Number(row.vote_count)
      }
      setPollCounts((current) => ({ ...current, [poll.id]: counts }))
    }
  }



  async function shareCampaign(
    channel: 'whatsapp' | 'x' | 'facebook' | 'copy'
  ) {
    const url = window.location.href.split('#')[0]

    const text =
      `I stand with the release of the Russo Cut!\n\n` +
      `The complete vision deserves to be seen.\n` +
      `Join the movement: ${url}\n\n` +
      `#ReleaseTheRussoCut`

    if (channel === 'copy') {
      try {
        await navigator.clipboard.writeText(url)
        setShareNotice('Campaign link copied.')
      } catch {
        setShareNotice(url)
      }
      return
    }

    try {
      setShareNotice('Preparing your campaign image...')

      const imageFile = await createCampaignShareImage()

      // Attempt to share the actual image file.
      if (
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [imageFile] })
      ) {
        await navigator.share({
          files: [imageFile],
          title: 'Release the Russo Cut',
          text,
        })

        setShareNotice('')
        return
      }

      // Fallback: download the image.
      const imageUrl = URL.createObjectURL(imageFile)

      const link = document.createElement('a')
      link.href = imageUrl
      link.download = 'release-the-russo-cut-campaign.png'
      document.body.appendChild(link)
      link.click()
      link.remove()

      window.setTimeout(() => URL.revokeObjectURL(imageUrl), 10000)

      setShareNotice(
        'Image downloaded. Attach it manually to your WhatsApp message.'
      )

      // Open text-sharing destination only for WhatsApp.
      if (channel === 'whatsapp') {
        window.location.href = `https://wa.me/?text=${encodeURIComponent(text)}`
      } else if (channel === 'x') {
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
          '_blank',
          'noopener,noreferrer'
        )
      } else if (channel === 'facebook') {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          '_blank',
          'noopener,noreferrer'
        )
      }
    } catch (error) {
      if ((error as Error).name === 'AbortError') {
        setShareNotice('')
        return
      }

      console.error('Campaign sharing failed:', error)
      setShareNotice('Sharing failed. Please try downloading the image.')
    }
  }



  return (
    <div className="dc-page">
      <header className="dc-nav">
        <a className="dc-logo" href="#home" onClick={closeMenu}>
          <span>#ReleaseTheRussoCut</span>
        </a>

        <button
          type="button"
          className="dc-burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="dc-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="dc-navigation" className={`dc-links${menuOpen ? ' is-open' : ''}`}>
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#sign" onClick={closeMenu}>SIGN THE PETITION</a>
          <a href="#files" onClick={closeMenu}>ABOUT #ReleaseTheRussoCut</a>
          <a href="#voices" onClick={closeMenu}>FAN VOICES</a>
          <a href="#polls" onClick={closeMenu}>POLLS</a>
          <a href="#about" onClick={closeMenu}>ABOUT</a>
          <button type="button" className="dc-button dc-nav-mobile-cta" onClick={handlePetitionClick}>
            SIGN THE PETITION
          </button>
        </nav>

        <button type="button" className="dc-button dc-nav-cta" onClick={onOpenPetition}>
          SIGN THE PETITION
        </button>
      </header>

      <main>
        {petitionStatus &&
          petitionStatus !== 'signed' &&
          petitionStatus !== 'already_signed' && (
            <div className={`dc-status dc-status-${petitionStatus}`} role="status">
              <div>
                <strong>{petitionMessages[petitionStatus].title}</strong>
                <p>{petitionMessages[petitionStatus].message}</p>
              </div>

              <button
                type="button"
                aria-label="Dismiss message"
                onClick={onDismissStatus}
              >
                ×
              </button>
            </div>
          )}

        <section className="dc-hero" id="home" aria-labelledby="dc-hero-title">
          <div className="dc-hero-inner">
            <div className="dc-eyebrow"><span className="dc-live-dot" /> #ReleaseTheRussoCut</div>
            <h1 id="dc-hero-title">RELEASE THE<br /><span>DOOMSDAY RUSSO CUT.</span></h1>
            <p className="dc-hero-lead">We deserve to see the full vision of Avengers: Doomsday.</p>

            <p className="dc-hero-copy">
              We believe we deserve to see the complete vision of <em>Avengers: Doomsday</em>. After waiting years for this film, many of us left the theatre feeling that the movie was rushed and that there was so much more left to see.
              We want the full three-hour version envisioned by the Russo Brothers. We're asking Marvel and Disney to release the complete cut and give fans the opportunity to experience the film as the directors intended. It's time to make our voices heard. Together, let's demand the 'Russo Cut'.
            </p>
            <div className="dc-hero-actions">
              <button type="button" className="dc-button" onClick={onOpenPetition}>SIGN THE PETITION <span aria-hidden="true">↗</span></button>
              <a className="dc-button dc-button-ghost" href="#files">EXPLORE THE MOVEMENT <span aria-hidden="true">↓</span></a>
            </div>

            <div className="dc-hero-count" aria-live="polite">
              <div className="dc-eyebrow">GLOBAL SUPPORTERS</div>
              <strong>{displayedCount === null ? '—' : formatNumber(displayedCount)}</strong>
              <span>
                {signatureCount !== null
                  ? 'Verified signatures.'
                  : countUnavailable
                    ? 'Verified signature data is temporarily unavailable.'
                    : 'Loading verified signatures...'}
              </span>
            </div>
          </div>
          {/* <a className="dc-scroll-cue" href="#progress">SCROLL TO JOIN THE MOVEMENT ↓</a> */}
        </section>

        <section className="dc-progress-band" id="progress" aria-labelledby="dc-progress-title">
          <div className="dc-shell">
            <div className="dc-eyebrow">CURRENTLY STANDING TOGETHER</div>
            <h2 id="dc-progress-title">
              {displayedCount === null ? '—' : formatNumber(displayedCount)} <span>VERIFIED SUPPORTERS</span>
            </h2>
            <div
              className="dc-progress-track"
              role="progressbar"
              aria-label="Progress toward next campaign milestone"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress?.percentage ?? 0}
            >
              <i style={{ width: `${progress?.percentage ?? 0}%` }} />
            </div>
            <p className="dc-progress-next">
              {signatureCount === null
                ? 'Loading campaign milestones...'
                : progress?.nextMilestone
                  ? `Next milestone: ${formatNumber(progress.nextMilestone)} signatures · ${progress.percentage.toFixed(1)}% of the way there`
                  : 'All listed milestones reached.'}
            </p>
            {/* <div className="dc-milestones" aria-label="Campaign milestones">
              {milestones.map((milestone) => (
                <span className={signatureCount !== null && signatureCount >= milestone ? 'is-reached' : ''} key={milestone}>
                  {signatureCount !== null && signatureCount >= milestone ? '★ ' : ''}{formatNumber(milestone)}
                </span>
              ))}
            </div> */}
            <p className="dc-fine-print">Only verified signatures are counted. This number is never estimated or inflated.</p>
          </div>
        </section>

        <section className="dc-section dc-sign" id="sign">
          <span className="dc-anchor-alias" id="petition" aria-hidden="true" />
          <div className="dc-shell dc-sign-layout">
            <div>
              <div className="dc-eyebrow">MAKE YOUR VOICE COUNT</div>
              <h2>ADD YOUR NAME TO THE <span>MOVEMENT.</span></h2>
              <p className="dc-section-copy">Every signature sends a message. Join fans worldwide who believe the complete director's cut deserves to be released.</p>
            </div>
            <div className="dc-card dc-sign-card">
              <span className="dc-tag">THE PETITION</span>
              <h3>YOUR VOICE.<br /><span>ONE DEMAND.</span></h3>
              <p>Stand with fans around the world asking for the release of the director's 3h version of Avengers: Doomsday.</p>
              <button type="button" className="dc-button dc-button-wide" onClick={onOpenPetition}>SIGN THE PETITION <span aria-hidden="true">↗</span></button>
              <p className="dc-privacy-note">Your email is used to verify your account and prevent duplicate signatures. It is never shown publicly.</p>
            </div>
          </div>
        </section>


        <section className="dc-section dc-band" id="global">
          <div className="dc-shell">
            <div className="dc-eyebrow">THE GLOBAL MOVEMENT</div>

            <h2>
              ONE WORLD. <span>ONE DEMAND.</span>
            </h2>

            <p className="dc-section-copy dc-copy-left">
              From different countries, fans are coming together with one
              shared demand. See where our verified supporters are joining
              the movement.
            </p>

            <div className="dc-global-overview">
              <div className="dc-global-stat">
                <strong>
                  {countryCountUnavailable
                    ? '—'
                    : countryCounts.length.toLocaleString('en-US')}
                </strong>
                <span>COUNTRIES REPRESENTED</span>
              </div>

              <div className="dc-global-stat">
                <strong>
                  {displayedCount === null ? '—' : formatNumber(displayedCount)}
                </strong>
                <span>TOTAL VERIFIED SIGNATURES</span>
              </div>
            </div>

            <div className="dc-country-heading">
              <div>
                <span className="dc-tag">GLOBAL REACH</span>
                <h3>SUPPORTERS AROUND THE WORLD</h3>
              </div>
              <span className="dc-country-subtitle">
                TOP COUNTRIES
              </span>
            </div>

            {countryCounts.length > 0 ? (
              <div className="dc-country-list">
                {countryCounts.slice(0, 10).map((country) => {
                  const countryName =
                    new Intl.DisplayNames(['en'], { type: 'region' })
                      .of(country.country_code) ?? country.country_code

                  const percentage =
                    signatureCount && signatureCount > 0
                      ? (country.signature_count / signatureCount) * 100
                      : 0

                  return (
                    <article
                      className="dc-country-item"
                      key={country.country_code}
                    >
                      <div className="dc-country-info">
                        <strong>{countryName}</strong>
                        <span>
                          {formatNumber(country.signature_count)} signatures
                        </span>
                      </div>

                      <div
                        className="dc-country-track"
                        role="progressbar"
                        aria-label={`${countryName} share of verified signatures`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.min(percentage, 100)}
                      >
                        <i
                          style={{
                            width: `${Math.min(percentage, 100)}%`,
                          }}
                        />
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="dc-empty">
                {countryCountUnavailable
                  ? 'Country statistics are temporarily unavailable.'
                  : 'Country statistics will appear as verified supporters join the movement.'}
              </div>
            )}

            <p className="dc-privacy-note">
              Country statistics are based on automatically detected
              country codes. Individual supporters' locations and
              personal information are never displayed.
            </p>
          </div>
        </section>



        <section className="dc-section dc-movement-section" id="files">
          <div className="dc-shell">

            <div className="dc-movement-heading">
              <div className="dc-eyebrow">THE STORY BEHIND THE MOVEMENT</div>

              <h2>
                EVERYTHING ABOUT <span>#ReleaseTheRussoCut MOVEMENT</span>
              </h2>

              <p className="dc-section-copy dc-copy-left">
                Why are we asking for the Russo Cut? What does this movement
                stand for, and what are we hoping to achieve? Explore the
                reasons behind our campaign and understand why fans want
                the complete vision of Avengers: Doomsday.
              </p>
            </div>

            <div className="dc-movement-list">
              {fileCards.map((card, index) => (
                <article
                  className={`dc-movement-item${card.tone === 'rumour' ? ' is-rumour' : ''}`}
                  key={card.tag}
                >
                  <div className="dc-movement-index">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="dc-movement-content">
                    <div className="dc-movement-meta">
                      <span className={`dc-tag${card.tone === 'rumour' ? ' dc-tag-rumour' : ''}`}>
                        {card.tag}
                      </span>

                      <span className="dc-movement-status">
                        {card.status}
                      </span>
                    </div>

                    <h3>{card.title}</h3>

                    <p>{card.description}</p>
                  </div>

                  <div className="dc-movement-arrow" aria-hidden="true">
                    ↗
                  </div>
                </article>
              ))}
            </div>

            <div className="dc-movement-closing">
              <span className="dc-live-dot" />
              ONE FAN. ONE VOICE. ONE MOVEMENT.
            </div>

          </div>
        </section>

        {/* <section className="dc-section dc-band" id="missing">
          <div className="dc-shell">
            <div className="dc-eyebrow">THE INVESTIGATION</div>
            <h2>WHAT DID <span>WE MISS?</span></h2>
            <p className="dc-section-copy dc-copy-left">Scene cards will compare official trailers and promotional stills with the theatrical release. No pirated footage is used. A scene missing from one trailer is not proof that it was deleted.</p>
            <div className="dc-label-row">
              <span className="dc-tag">CONFIRMED</span>
              <span className="dc-tag">REPORTED</span>
              <span className="dc-tag">UNDER INVESTIGATION</span>
              <span className="dc-tag dc-tag-rumour">UNVERIFIED RUMOUR</span>
            </div>
            <div className="dc-empty">No scenes have been verified yet. Evidence and original promotional sources are required before a scene is labelled missing.</div>

            <div className="dc-form-card">
              <h3>SUGGEST A SCENE</h3>
              <p>Send a description and, where possible, a link to the official trailer or promotional material. Suggestions are reviewed before publication.</p>
              <form onSubmit={submitSceneSuggestion}>
                <label htmlFor="dc-scene-description">SCENE DESCRIPTION</label>
                <textarea id="dc-scene-description" rows={3} maxLength={1000} value={sceneDescription} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setSceneDescription(event.target.value)} placeholder="Describe the scene..." required />
                <label htmlFor="dc-scene-link">OFFICIAL TRAILER OR PROMO LINK</label>
                <input id="dc-scene-link" type="url" value={sceneLink} onChange={(event: ChangeEvent<HTMLInputElement>) => setSceneLink(event.target.value)} placeholder="https://..." />
                <label htmlFor="dc-scene-reason">WHY DO YOU THINK IT IS MISSING?</label>
                <textarea id="dc-scene-reason" rows={2} maxLength={1500} value={sceneReason} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setSceneReason(event.target.value)} placeholder="Explain what you noticed..." />
                <button className="dc-button" type="submit" disabled={sceneBusy}>{sceneBusy ? 'SUBMITTING...' : 'SUBMIT FOR REVIEW'}</button>
              </form>
              {sceneNotice && <p className="dc-form-notice" role="status">{sceneNotice}</p>}
            </div>
          </div>
        </section> */}

        <section className="dc-section" id="voices">
          <div className="dc-shell">
            <div className="dc-eyebrow">THE FANS HAVE SOMETHING TO SAY</div>
            <h2>THE FANS HAVE <span>A VOICE.</span></h2>
            <p className="dc-section-copy dc-copy-left">This movement belongs to the fans. Tell the world why the complete cut matters to you.</p>


            <div className="dc-voices-layout">

              {/* EXISTING FAN MESSAGES FIRST */}
              <div className="dc-voices-list" aria-live="polite">
                {fanVoices.length > 0 ? fanVoices.map((voice) => (
                  <article className="dc-card dc-voice-card" key={voice.id}>
                    <p>“{voice.message}”</p>
                    <strong>{voice.display_name}</strong>
                  </article>
                )) : (
                  <div className="dc-empty">
                    No approved fan messages yet. Be among the first to share a thoughtful message.
                  </div>
                )}
              </div>

              {/* SUBMISSION FORM SECOND */}
              <div className="dc-form-card">
                <h3>SHARE YOUR MESSAGE</h3>
                <form onSubmit={submitFanVoice}>
                  <label htmlFor="dc-voice-name">
                    DISPLAY NAME <span>(OPTIONAL)</span>
                  </label>

                  <input
                    id="dc-voice-name"
                    value={voiceName}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => setVoiceName(event.target.value)}
                    maxLength={40}
                    placeholder="Name or alias"
                  />

                  <label htmlFor="dc-voice-message">YOUR MESSAGE</label>

                  <textarea
                    id="dc-voice-message"
                    rows={4}
                    maxLength={800}
                    value={voiceMessage}
                    onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setVoiceMessage(event.target.value)}
                    placeholder="Share your opinions and feedback about the #ReleaseTheRussoCut Movement."
                    required
                  />

                  <button className="dc-button" type="submit" disabled={voiceBusy}>
                    {voiceBusy ? 'SUBMITTING...' : 'SUBMIT YOUR VOICE'}
                  </button>
                </form>

                {voiceNotice && (
                  <p className="dc-form-notice" role="status">{voiceNotice}</p>
                )}

                <p className="dc-privacy-note">
                  Messages are reviewed before publication. Spam, harassment and abuse will not be published.
                </p>
              </div>

            </div>


          </div>
        </section>

        <section className="dc-section dc-band" id="polls">
          <div className="dc-shell">
            <div className="dc-eyebrow">COMMUNITY OPINION</div>
            <h2>THE FANS <span>DECIDE.</span></h2>
            <div className="dc-polls-grid">
              {polls.map((poll) => {
                const counts = pollCounts[poll.id] ?? {}
                const total = Object.values(counts).reduce((sum, value) => sum + value, 0)
                const selected = votedPolls[poll.id]
                const hasResults = pollCounts[poll.id] !== undefined

                return (
                  <article className="dc-card dc-poll-card" key={poll.id}>
                    <h3>{poll.question}</h3>
                    <div className="dc-poll-options">
                      {poll.options.map((option, index) => {
                        const count = counts[index] ?? 0
                        const percentage = total > 0 ? Math.round((count / total) * 100) : 0
                        return (
                          <button
                            type="button"
                            className={`dc-poll-option${selected === index ? ' is-selected' : ''}`}
                            key={option}
                            onClick={() => void castVote(poll, index)}
                            disabled={selected !== undefined || pollBusy !== null || !hasResults}
                          >
                            {hasResults && <i style={{ width: `${percentage}%` }} />}
                            <span>{option}</span>
                            {hasResults && <b>{percentage}%</b>}
                          </button>
                        )
                      })}
                    </div>
                    <small className="dc-poll-meta">
                      {hasResults ? `${total.toLocaleString()} vote${total === 1 ? '' : 's'}${selected !== undefined ? ' · you voted' : ''}` : 'Voting opens when the community database is configured.'}
                    </small>
                  </article>
                )
              })}
            </div>
            {pollNotice && <p className="dc-form-notice" role="status">{pollNotice}</p>}

          </div>
        </section>

        <section className="dc-section dc-share-section" id="share">
          <div className="dc-shell dc-share-panel">
            <div className="dc-eyebrow">SPREAD THE MESSAGE</div>
            <h2>ONE SIGNATURE IS A START. ONE SHARE CAN REACH THOUSANDS.</h2>
            <p>Help the message reach more fans. Share the campaign with your community.</p>
            <div className="dc-share-actions">
              <button className="dc-button" type="button" onClick={() => void shareCampaign('whatsapp')}>WHATSAPP ↗</button>
              <button className="dc-button dc-button-ghost" type="button" onClick={() => void shareCampaign('x')}>X ↗</button>
              <button className="dc-button dc-button-ghost" type="button" onClick={() => void shareCampaign('facebook')}>FACEBOOK ↗</button>
              <button className="dc-button dc-button-ghost" type="button" onClick={() => void shareCampaign('copy')}>COPY LINK</button>
            </div>
            {shareNotice && <p className="dc-form-notice" role="status">{shareNotice}</p>}
          </div>
        </section>

        <section className="dc-section dc-band" id="history">
          <div className="dc-shell">
            <div className="dc-eyebrow">THE CAMPAIGN HISTORY</div>
            <h2>THE ROAD TO THE <span>RUSSO CUT.</span></h2>
            <div className="dc-timeline">
              <div className="dc-timeline-item">
                <span>01</span>
                <div>
                  <h3>THE CAMPAIGN BEGINS</h3>
                  <p>The petition opens. Signature milestones and sourced developments will be added here as they happen.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dc-section" id="about">
          <div className="dc-shell dc-about">
            <div className="dc-eyebrow">WHY WE WANT THE RUSSO CUT</div>
            <h2>WE DESERVE TO SEE <span>THE FULL VISION.</span></h2>

            <p>This is a fan-led campaign, created by Marvel fans, We're bringing Marvel fans together through this petition to send one message to Marvel Studios and Disney: we want the Russo Cut of Avengers: Doomsday. We're collecting signatures from fans who believe we deserve the opportunity to experience the complete vision of the Russo Brothers.</p>

            <p>
              We're not saying <em>Avengers: Doomsday</em> is a bad movie. It gave us plenty of incredible moments, but something still felt missing. The rushed storytelling, important developments happening off-screen, and scenes that never made it into the theatrical release left us wondering how much more there was to this story.
            </p>

            <p>
              We want to experience the complete vision of the Russo Brothers. The scenes we missed, the moments that deserved more time, and the story as the directors intended it to be told. A film of this scale deserves the time and space its story needs. Cutting down a filmmaker's vision to accommodate business decisions shouldn't mean fans have to miss out on the complete experience.
            </p>

            <p>
              We've waited for this movie, stood by Marvel through its highs and lows, and supported this universe because we genuinely love its stories and characters. Disney needs to remember that behind every ticket sold is a fan who cares about this universe. We believe we deserve the opportunity to see the full version, experience the directors' vision, and decide for ourselves what the filmmakers originally wanted to bring to the screen.
            </p>

            {/* <div className="dc-disclaimer">
              <strong>AN INDEPENDENT, UNOFFICIAL FAN CAMPAIGN.</strong>
              <p>This project is not affiliated with, endorsed by, or connected to Marvel Studios, Disney, the Russo brothers, or any film rights holder. All applicable trademarks and copyrights belong to their respective owners.</p>
            </div> */}
          </div>
        </section>

        <section className="dc-final">
          <div className="dc-eyebrow">SIGN. SHARE. STAND TOGETHER.</div>
          <h2>THE MOVEMENT DOESN'T END HERE.</h2>
          <p>Do you believe we deserve to see Avengers: Doomsday the way the directors intended it to be seen? If you do, stand with us. Add your voice to the movement. Let's make it happen.</p>
          <div className="dc-final-count">{displayedCount === null ? '—' : formatNumber(displayedCount)}</div>
          <button className="dc-button" type="button" onClick={onOpenPetition}>SIGN THE PETITION NOW ↗</button>
        </section>
      </main>

      {(petitionStatus === 'signed' ||
        petitionStatus === 'already_signed') && (
          <PetitionSuccessModal
            status={petitionStatus}
            onClose={onDismissStatus}
          />
        )}

      <footer className="dc-footer" id="privacy">
        <a className="dc-footer-logo" href="#home">#ReleaseTheRussoCut</a>
        <p>One global movement. One demand. The director's version of the doomsday.</p>
        <nav aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#sign" onClick={closeMenu}>Sign the Petition</a>
          <a href="#files">What is #ReleaseTheRussoCut?</a>
          <a href="#voices">Fan Voices</a>
          <a href="#about">About the Movement</a>
          <a href="/privacy">Privacy Notice</a>
        </nav>
        <p className="dc-footer-notice">Petition email addresses are never displayed publicly or shared. This is an independent, unofficial fan campaign. It is not affiliated with, endorsed by, or connected to Marvel Studios, the Russo brothers, or any other film rights holder.</p>
        <small>© {new Date().getFullYear()} #ReleaseTheRussoCut</small>
      </footer>
    </div>
  )
}
