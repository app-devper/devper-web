import { useEffect } from 'react'
import Hero from '../sections/Hero'
import Products from '../sections/Products'
import Features from '../sections/Features'
import CTA from '../sections/CTA'

export default function Home() {
  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <Hero />
      <Products />
      <Features />
      <CTA />
    </>
  )
}
