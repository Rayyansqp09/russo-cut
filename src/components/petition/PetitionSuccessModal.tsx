
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase/client';

type PetitionSuccessModalProps = {
  status: 'signed' | 'already_signed';
  onClose: () => void;
};

export default function PetitionSuccessModal({
  status,
  onClose,
}: PetitionSuccessModalProps) {
  const [userName, setUserName] = useState('');
  const [cardUrl, setCardUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [notice, setNotice] = useState('');

  const isNewSignature = status === 'signed';

  useEffect(() => {
    let active = true;

    async function generateCard() {
      try {
        const supabase = createClient();
        const { data } = await supabase.auth.getUser();

        const metadata = data.user?.user_metadata ?? {};

        const name =
          metadata.full_name ||
          metadata.name ||
          metadata.display_name ||
          metadata.user_name ||
          metadata.given_name ||
          '';

        if (active) setUserName(name);

        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1920;

        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');

        // Load the hardcoded campaign background
        const backgroundImage = new Image();
        backgroundImage.src = '/images/doom-1.jpg';

        await new Promise<void>((resolve, reject) => {
          backgroundImage.onload = () => resolve();
          backgroundImage.onerror = () =>
            reject(new Error('Background image failed to load'));
        });

        // Draw image using cover sizing
        const scale = Math.max(
          1080 / backgroundImage.width,
          1920 / backgroundImage.height
        );

        const width = backgroundImage.width * scale;
        const height = backgroundImage.height * scale;

        ctx.drawImage(
          backgroundImage,
          (1080 - width) / 2,
          (1920 - height) / 2,
          width,
          height
        );

        // Dark overlay to keep text readable
        ctx.fillStyle = 'rgba(5, 20, 12, 0.58)';
        ctx.fillRect(0, 0, 1080, 1920);

        // Decorative border
        ctx.strokeStyle = '#36d68a';
        ctx.lineWidth = 4;
        ctx.strokeRect(42, 42, 996, 1836);

        ctx.strokeStyle = 'rgba(54, 214, 138, 0.25)';
        ctx.lineWidth = 2;
        ctx.strokeRect(60, 60, 960, 1800);

        // Background glow
        const glow = ctx.createRadialGradient(
          540, 850, 100,
          540, 850, 750
        );
        glow.addColorStop(0, 'rgba(40, 190, 110, 0.2)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, 1080, 1920);

        ctx.textAlign = 'center';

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
        ctx.fillText('I STAND WITH', 540, 770);
        ctx.fillText('THE RUSSO CUT.', 540, 870);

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
        ctx.fillText('THE DOOMSDAY PROJECT', 540, 1830);

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob((result) => {
            if (result) resolve(result);
            else reject(new Error('Image generation failed'));
          }, 'image/png');
        });

        const url = URL.createObjectURL(blob);

        if (active) {
          setCardUrl(url);
          setLoading(false);
        } else {
          URL.revokeObjectURL(url);
        }
      } catch (error) {
        console.error('Share card generation failed:', error);
        if (active) setLoading(false);
      }
    }

    generateCard();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (cardUrl) URL.revokeObjectURL(cardUrl);
    };
  }, [cardUrl]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  async function downloadCard() {
    if (!cardUrl) return;

    const link = document.createElement('a');
    link.href = cardUrl;
    link.download = 'release-the-russo-cut-story.png';
    link.click();
  }

  async function shareCard() {
    if (!cardUrl) return;

    try {
      setSharing(true);
      setNotice('');

      const response = await fetch(cardUrl);
      const blob = await response.blob();

      const file = new File(
        [blob],
        'release-the-russo-cut-story.png',
        { type: 'image/png' }
      );

      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: 'Release the Russo Cut',
          text: 'I stand with the release of the Russo Cut! #ReleaseTheRussoCut',
        });
      } else {
        await downloadCard();
        setNotice('Your image has been downloaded. Attach it when sharing.');
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        console.error('Sharing failed:', error);
        setNotice('Unable to share automatically. Please download the image.');
      }
    } finally {
      setSharing(false);
    }
  }

  async function shareWhatsApp() {
    const message = encodeURIComponent(
      'I stand with the release of the Russo Cut! Join the movement. #ReleaseTheRussoCut'
    );

    if (cardUrl) {
      const response = await fetch(cardUrl);
      const blob = await response.blob();

      const file = new File(
        [blob],
        'release-the-russo-cut-story.png',
        { type: 'image/png' }
      );

      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            files: [file],
            title: 'Release the Russo Cut',
            text: 'Join the movement! #ReleaseTheRussoCut',
          });
          return;
        } catch (error) {
          if ((error as Error).name === 'AbortError') return;
        }
      }

      await downloadCard();
      setNotice('Image downloaded. Attach it to your WhatsApp message.');
    }

    window.open(`https://wa.me/?text=${message}`, '_blank');
  }


  return (
    <div
      className="dc-confirmation-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="dc-confirmation-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dc-confirmation-title"
      >
        <button
          className="dc-confirmation-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className="dc-confirmation-brand">
          #ReleaseTheRussoCut
        </div>

        <div className="dc-confirmation-icon">
          <span>✓</span>
        </div>

        <div className="dc-confirmation-status">
          <span className="dc-confirmation-status-dot" />
          {isNewSignature ? 'SIGNATURE CONFIRMED' : 'ALREADY A SUPPORTER'}
        </div>

        <h2 id="dc-confirmation-title">
          {isNewSignature
            ? <>I'VE SIGNED.<br /><span>HAVE YOU?</span></>
            : <>YOU'RE ALREADY<br /><span>WITH US.</span></>}
        </h2>

        <p className="dc-confirmation-subtitle">
          YOUR VOICE MATTERS.
        </p>

        <p className="dc-confirmation-copy">
          {isNewSignature
            ? "I've added my signature to the movement. I stand with every fan who believes the complete vision of Avengers: Doomsday deserves to be seen."
            : "I've already signed the petition, and my support still stands. I believe the complete vision of Avengers: Doomsday deserves to be seen."}
        </p>

        <div className="dc-confirmation-card">
          <div className="dc-confirmation-card-top">
            <span>AN INDEPENDENT FAN CAMPAIGN</span>
            <span>✦</span>
          </div>

          <div className="dc-confirmation-card-message">
            <span>I STAND WITH</span>
            <strong>Release The Russo Cut</strong>
          </div>

          <div className="dc-confirmation-card-bottom">
            <strong>#ReleaseTheRussoCut</strong>
            <span>Your voice matters. Join the movement. Add your signature</span>
          </div>
        </div>

        <div className="dc-confirmation-share-heading">
          SPREAD THE MESSAGE
        </div>

        <div className="dc-confirmation-actions">
          <button
            className="dc-confirmation-primary"
            onClick={shareCard}
            disabled={!cardUrl || sharing}
          >
            {sharing ? 'PLEASE WAIT...' : '↗  SHARE'}
          </button>

          {/* <button
            className="dc-confirmation-secondary"
            onClick={shareWhatsApp}
            disabled={!cardUrl}
          >
            SHARE WITH YOUR COMMUNITY
          </button> */}

          <button
            className="dc-confirmation-secondary"
            onClick={downloadCard}
            disabled={!cardUrl}
          >
            ↓  DOWNLOAD MY CAMPAIGN CARD
          </button>
        </div>

        {loading && (
          <p className="dc-confirmation-notice">
            Preparing your personalised campaign card...
          </p>
        )}

        {!loading && !cardUrl && (
          <p className="dc-confirmation-notice">
            Your campaign card could not be generated. You can still continue to the campaign.
          </p>
        )}

        {notice && (
          <p className="dc-confirmation-notice" role="status">
            {notice}
          </p>
        )}

        <p className="dc-confirmation-hint">
          Your voice can inspire another fan to join.
        </p>

        <button
          className="dc-confirmation-done"
          onClick={onClose}
        >
          KEEP THE MOVEMENT GOING <span>→</span>
        </button>
      </div>
    </div>
  )
    ;
}
