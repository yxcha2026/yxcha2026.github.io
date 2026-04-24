import { useEffect, useState } from 'react'
import { stripBasePath } from './pagesPath'

const TARGET_DOMAIN = 'https://yuexiangcha.com'
const WEIXIN_GUIDE_IMAGE = `${import.meta.env.BASE_URL}weixin.png`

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
        const redirectPath = stripBasePath(pathname, import.meta.env.BASE_URL)
        window.location.href = `${TARGET_DOMAIN}${redirectPath}${search}`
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
            background: `url(${WEIXIN_GUIDE_IMAGE}) no-repeat center top/contain`,
          }}
        />
      )}
    </div>
  )
}
