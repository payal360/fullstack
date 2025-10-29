import React from 'react'
import Hero from '../components/Hero'

export default function HomePage({ scrollToSection }) {
  return (
    <div>
      <Hero scrollToSection={scrollToSection} />
    </div>
  )
}
