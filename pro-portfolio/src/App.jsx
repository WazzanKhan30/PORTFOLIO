import React from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      <Nav />
      <main className="container mx-auto px-6 py-12">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
