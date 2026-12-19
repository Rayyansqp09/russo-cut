
import { useState, type FormEvent } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { createClient } from '../../lib/supabase/client'
import { signInWithGoogle } from '../../lib/supabase/google-login'

type PetitionModalProps = {
  isOpen: boolean
  onClose: () => void
}

export default function PetitionModal({
  isOpen,
  onClose,
}: PetitionModalProps) {
  const [emailStep, setEmailStep] = useState(false)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleGoogleSignIn() {
    setLoading(true)
    setError('')

    try {
      await signInWithGoogle()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Google authentication failed. Please try again.',
      )
      setLoading(false)
    }
  }

  async function handleEmailSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      const supabase = createClient()

      const emailRedirectTo =
        `${window.location.origin}/auth/callback?next=` +
        encodeURIComponent('/?auth=petition#petition')

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo,
          shouldCreateUser: true,
        },
      })

      if (error) throw error

      setMessage(
        'Verification email sent! Open your inbox and click the verification link to sign the petition.',
      )
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not send verification email. Please try again.',
      )
    }

    setLoading(false)
  }

  function handleClose() {
    setEmailStep(false)
    setEmail('')
    setError('')
    setMessage('')
    setLoading(false)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="SIGN THE PETITION"
      className="petition-modal"
    >
      <p className="petition-modal-intro">
        Stand with fans around the world asking for the
        release of any existing extended or alternate
        version of Avengers: Doomsday.
      </p>

      <div className="petition-modal-form">
        {!emailStep ? (
          <>
            <Button
              fullWidth
              size="large"
              onClick={handleGoogleSignIn}
              disabled={loading}
            >
              {loading
                ? 'CONNECTING...'
                : 'CONTINUE WITH GOOGLE →'}
            </Button>

            <div className="petition-auth-divider">
              <span>OR</span>
            </div>

            <Button
              fullWidth
              size="large"
              variant="secondary"
              onClick={() => {
                setEmailStep(true)
                setError('')
              }}
              disabled={loading}
            >
              CONTINUE WITH EMAIL →
            </Button>
          </>
        ) : (
          <>
            <form onSubmit={handleEmailSubmit}>
              <div className="petition-field">
                <label htmlFor="petitionEmail">
                  YOUR EMAIL ADDRESS
                </label>

                <input
                  id="petitionEmail"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <p className="form-note muted">
                We'll send you a verification link. Click the link
                in your email to confirm your address and sign
                the petition. No password required.
              </p>

              <Button
                type="submit"
                fullWidth
                size="large"
                disabled={loading}
              >
                {loading
                  ? 'SENDING EMAIL...'
                  : 'SEND VERIFICATION LINK →'}
              </Button>
            </form>

            <button
              type="button"
              className="petition-email-back"
              onClick={() => {
                setEmailStep(false)
                setError('')
                setMessage('')
              }}
            >
              ← BACK TO OPTIONS
            </button>
          </>
        )}

        {error && (
          <p role="alert" className="petition-auth-error">
            {error}
          </p>
        )}

        {message && (
          <p role="status" className="petition-auth-message">
            {message}
          </p>
        )}

        <div className="petition-privacy-note">
          <span aria-hidden="true">🔒</span>
          <p>
            Your email address will never be displayed publicly.
            Only one signature is allowed per account.
          </p>
        </div>

        <p className="petition-modal-disclaimer">
          UNOFFICIAL FAN CAMPAIGN · NO AFFILIATION WITH MARVEL OR DISNEY
        </p>
      </div>
    </Modal>
  )
}
