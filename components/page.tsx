'use client'

import Script from 'next/script'
import { Intro } from '@/components/sections/intro'
import Shows from '@/components/sections/shows/shows'
import Music from '@/components/sections/music'
import About from '@/components/sections/about'
import Contact from '@/components/sections/contact'
import Footer from '@/components/sections/footer'



export function BlockPage() {
  return (
    <div className={`min-h-screen dark:bg-slate-900`}>
      {/* <header className="bg-slate-900 dark:bg-slate-800 shadow-md">
        <nav className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className={`text-2xl font-bold text-white dark:text-white ${ultra.className}`}>Gully G&apos;z</div>
            <div className="hidden md:flex space-x-4">
              <Link href="#home" className="text-white dark:text-white hover:text-slate-600 dark:hover:text-slate-300">Home</Link>
              <Link href="#shows" className="text-white dark:text-white hover:text-slate-600 dark:hover:text-slate-300">Shows</Link>
              <Link href="#music" className="text-white dark:text-white hover:text-slate-600 dark:hover:text-slate-300">Music</Link>
              <Link href="#about" className="text-white dark:text-white hover:text-slate-600 dark:hover:text-slate-300">About</Link>
            </div>
          </div>
        </nav>
      </header> */}

      <main className="flex flex-col items-center justify-center">
        <div className="mx-6 my-12 max-w-2xl mx-auto">
<h1 className="text-3xl font-bold text-slate-800 dark:text-white">Gully G&apos;z </h1>
<h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300">2021-2026</h2>
<p className="my-4">Gully G&apos;z was a three-piece band from Long Beach, CA, consisiting of Julie Goforth on bass, 
  Matt Lucca on drums and Patrick Goddard on guitar and vocals.</p>
  <p className="my-4">We played a few dozen shows in Long Beach, Lakewood and Orange County, and released 
    two EPs.
  </p>
  <p>Our bass player, Julie Goforth, passed away in 2026. Her passing ripped 
    a hole in our hearts and our music. We will always remember her and the music we made together.
  </p>
  <p className="my-4">We miss you and love you, Julie.</p>
        </div>
    
        {/* <Intro />
        <About />    
        <Shows />
        <Music /> */}
        {/* <Contact /> */}
      </main>

     {/* <Footer /> */}
    </div>
  )
}