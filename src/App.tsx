import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Stats } from './components/sections/Stats';
import { Features } from './components/sections/Features';
import { Testimonials } from './components/sections/Testimonials';
import { CTA } from './components/sections/CTA';
import { Footer } from './components/layout/Footer';
import { useEffect, useState } from 'react'

const TARGET_DOMAIN = 'https://h5.scyunshi.com'

export default function App() {

  const isWeixin = /MicroMessenger/i.test(window.navigator.userAgent)
  const [showOverlay] = useState(isWeixin)
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (!isWeixin) {
      setIsRedirecting(true)
      const timer = setTimeout(() => {
        const { pathname, search } = window.location
        window.location.href = `${TARGET_DOMAIN}${pathname}${search}`
      }, 800)

      return () => clearTimeout(timer)
    }
  }, [isWeixin])

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 selection:bg-indigo-500/30 selection:text-indigo-200 font-sans">
      <Navbar />

      <main className="relative overflow-hidden">
        <Hero />
        <Stats />
        <Features />
        <Testimonials />
        <CTA />
      </main>

      <Footer />

      {isRedirecting && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-sm text-slate-500">正在跳转...</p>
        </div>
      )}

      {showOverlay && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black">
          <img src="/wx_alert.png" alt="请在浏览器打开" className="max-w-full max-h-full object-contain" />
        </div>
      )}
    </div>
  )
}
