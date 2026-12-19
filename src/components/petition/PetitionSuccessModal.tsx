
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

        const gradient = ctx.createLinearGradient(0, 0, 1080, 1920);
        gradient.addColorStop(0, '#07130f');
        gradient.addColorStop(0.5, '#102d20');
        gradient.addColorStop(1, '#030806');

        ctx.fillStyle = gradient;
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

        ctx.fillStyle = '#72e9ad';
        ctx.font = 'bold 25px Arial';
        ctx.fillText('AN INDEPENDENT FAN CAMPAIGN', 540, 240);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 76px Arial';
        ctx.fillText('I STAND WITH', 540, 550);

        ctx.fillStyle = '#63e6a0';
        ctx.font = 'bold 82px Arial';
        ctx.fillText('THE RELEASE OF', 540, 680);
        ctx.fillText('THE RUSSO CUT.', 540, 790);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 43px Arial';
        ctx.fillText('VIVA AVENGERS:', 540, 1030);
        ctx.fillText('DOOMSDAY!', 540, 1095);

        if (name) {
          ctx.fillStyle = '#b9f5d2';
          ctx.font = '32px Arial';
          ctx.fillText(`SIGNED BY ${name.toUpperCase()}`, 540, 1280);
        }

        ctx.fillStyle = '#63e6a0';
        ctx.font = 'bold 38px Arial';
        ctx.fillText('#ReleaseTheRussoCut', 540, 1450);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px Arial';
        ctx.fillText('ONE FAN. ONE VOICE. ONE MOVEMENT.', 540, 1600);

        ctx.fillStyle = '#b9f5d2';
        ctx.font = '25px Arial';
        ctx.fillText(
          'THE COMPLETE VISION DESERVES TO BE SEEN.',
          540,
          1690
        );

        ctx.fillStyle = '#72e9ad';
        ctx.font = 'bold 22px Arial';
        ctx.fillText('THE DOOMSDAY PROJECT', 540, 1790);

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
      className="dc-success-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="dc-success-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dc-success-title"
      >
        <button
          className="dc-success-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className="dc-success-check">
          {isNewSignature ? '✓' : '♥'}
        </div>

        <p className="dc-success-eyebrow">
          THE DOOMSDAY PROJECT
        </p>

        <h2 id="dc-success-title">
          {isNewSignature
            ? 'YOUR VOICE HAS BEEN COUNTED!'
            : 'YOU ALREADY SIGNED!'}
        </h2>

        <p className="dc-success-copy">
          {isNewSignature
            ? 'Thank you for standing with the movement. Every signature makes our collective voice stronger.'
            : 'You are already part of this movement. Thank you for supporting the campaign.'}
        </p>

        <div className="dc-share-card-wrap">
          {loading ? (
            <div className="dc-share-card-loading">
              Creating your campaign card...
            </div>
          ) : cardUrl ? (
            <img
              src={cardUrl}
              alt="Release the Russo Cut campaign story card"
              className="dc-share-card-preview"
            />
          ) : (
            <div className="dc-share-card-loading">
              Share card could not be generated.
            </div>
          )}
        </div>

        <div className="dc-success-actions">
          <button
            className="dc-success-primary"
            onClick={shareCard}
            disabled={!cardUrl || sharing}
          >
            {sharing ? 'PLEASE WAIT...' : 'SHARE MY CARD'}
          </button>

          <button
            className="dc-success-secondary"
            onClick={shareWhatsApp}
            disabled={!cardUrl}
          >
            SHARE ON WHATSAPP
          </button>

          <button
            className="dc-success-secondary"
            onClick={shareCard}
            disabled={!cardUrl || sharing}
          >
            SHARE TO INSTAGRAM / OTHER APPS
          </button>

          <button
            className="dc-success-download"
            onClick={downloadCard}
            disabled={!cardUrl}
          >
            ↓ DOWNLOAD IMAGE
          </button>
        </div>

        {notice && (
          <p className="dc-success-notice" role="status">
            {notice}
          </p>
        )}

        <p className="dc-success-hint">
          Share your support. Help the movement reach more fans.
        </p>

        <button className="dc-success-done" onClick={onClose}>
          CONTINUE TO CAMPAIGN
        </button>
      </div>
    </div>
  );
}
