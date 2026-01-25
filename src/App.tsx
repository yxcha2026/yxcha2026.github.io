import { useEffect, useState } from 'react'

const TARGET_DOMAIN = 'https://yxc.scmeteorite.com'

export default function App() {
  const isWeixin = /MicroMessenger/i.test(window.navigator.userAgent)
  const isEnvAlipay = /AlipayClient/i.test(window.navigator.userAgent)
  const [showOverlay] = useState(isWeixin || isEnvAlipay)
  const [isRedirecting, setIsRedirecting] = useState(false)
  useEffect(() => {
    if (!isWeixin && !isEnvAlipay) {
      setIsRedirecting(true)
      const timer = setTimeout(() => {
        const { pathname, search } = window.location
        window.location.href = `${TARGET_DOMAIN}${pathname}${search}`
      }, 800)

      return () => clearTimeout(timer)
    }
  }, [isWeixin, isEnvAlipay])

  return (
    <div>
      {isRedirecting && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-sm text-slate-500">正在跳转...</p>
        </div>
      )}

      {showOverlay && (
        <div
          className="fixed inset-0 z-50"
          style={{
            height: '100vh',
            background: 'url(/weixin.png) no-repeat center top/contain',
          }}
        />
      )}
    </div>
  )
}
