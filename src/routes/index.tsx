import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import DoomsdayLanding from '../components/home/DoomsdayLanding'
import PetitionModal from '../components/petition/PetitionModal'
import '../styles/campaign.css'

type PetitionStatus =
  | 'signed'
  | 'already_signed'
  | 'signature_error'
  | 'verification_error'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [petitionOpen, setPetitionOpen] = useState(false)
  const [petitionStatus, setPetitionStatus] = useState<PetitionStatus | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const status = params.get('auth')

    const validStatuses: PetitionStatus[] = [
      'signed',
      'already_signed',
      'signature_error',
      'verification_error',
    ]

    if (status && validStatuses.includes(status as PetitionStatus)) {
      setPetitionStatus(status as PetitionStatus)
      window.history.replaceState(
        {},
        '',
        window.location.pathname + window.location.hash,
      )
    }
  }, [])

  return (
    <>
      <DoomsdayLanding
        onOpenPetition={() => setPetitionOpen(true)}
        petitionStatus={petitionStatus}
        onDismissStatus={() => setPetitionStatus(null)}
      />

      <PetitionModal
        isOpen={petitionOpen}
        onClose={() => setPetitionOpen(false)}
      />
    </>
  )
}
