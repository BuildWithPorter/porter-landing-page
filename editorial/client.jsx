import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/eb-garamond/latin-400.css'
import '@fontsource/eb-garamond/latin-400-italic.css'
import '../src/styles/tokens.css'
import './site.css'
import { Analytics } from '../src/components/Analytics'
import { WaitlistProvider, useWaitlist } from '../src/components/WaitlistDialog'
import { captureCampaignConversionContext } from '../src/lib/campaignAttribution'
import { initializeMetaPixel } from '../src/lib/metaPixel'
import { initializeOpenAiPixel } from '../src/lib/openaiPixel'
import './interactions.js'

captureCampaignConversionContext()
initializeMetaPixel()
initializeOpenAiPixel()

function Booking() {
  const { open } = useWaitlist()
  useEffect(() => {
    function book(event) {
      if (event.target.closest('[data-book]')) {
        event.preventDefault()
        open()
      }
    }
    document.addEventListener('click', book)
    return () => document.removeEventListener('click', book)
  }, [open])
  return null
}

createRoot(document.getElementById('booking')).render(
  <WaitlistProvider><Booking /><Analytics /></WaitlistProvider>
)
