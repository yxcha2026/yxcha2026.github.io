import { useState } from 'react'

const REPORT_URL = 'https://example.com/report'

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L3 7V12C3 17.55 6.84 22.74 12 24C17.16 22.74 21 17.55 21 12V7L12 2Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path
        d="M12 2L3 7V12C3 17.55 6.84 22.74 12 24C17.16 22.74 21 17.55 21 12V7L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 12L11 14L15 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const [copied, setCopied] = useState(false)
  const [showOverlay, setShowOverlay] = useState(false)

  const isWeixin = /MicroMessenger/i.test(window.navigator.userAgent)

  const handleClick = () => {
    if (isWeixin) {
      setShowOverlay(true)
    } else {
      window.location.href = REPORT_URL
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(REPORT_URL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const input = document.createElement('input')
      input.value = REPORT_URL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-indigo-200/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 w-72 h-72 bg-cyan-200/20 rounded-full blur-3xl" />
      </div>

      <div className="relative min-h-screen flex flex-col items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg shadow-blue-500/30">
              <ShieldIcon className="w-10 h-10 text-white" />
            </div>

            <h1 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">风控报告查询</h1>

            <p className="text-slate-500 text-sm">专业风控报告服务平台</p>
          </div>

          <div
            className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-6 mb-6 animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <p>
                在合法授权前提下，为机构客户提供<span className="font-medium text-slate-800">风险评估与决策辅助</span>
                数据服务。
              </p>
              <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100">
                <span className="text-lg">⚠️</span>
                <p className="text-amber-700 text-xs leading-relaxed">
                  本报告<span className="font-semibold">非央行征信报告</span>
                  ，我们不提供任何形式的放贷、下款、催收等金融服务，仅供机构风控参考使用。
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={handleClick}
              className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <SearchIcon className="w-5 h-5" />
              <span>查询报告</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="w-full py-3.5 px-6 bg-white text-slate-600 font-medium rounded-2xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <CopyIcon className="w-4 h-4" />
              <span>{copied ? '已复制链接' : '复制链接'}</span>
            </button>
          </div>

          <div className="mt-8 text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <p className="text-xs text-slate-400 leading-relaxed">数据服务由合规机构提供</p>
          </div>
        </div>

        <footer
          className="absolute bottom-0 left-0 right-0 py-4 text-center animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          <p className="text-xs text-slate-400">© 2025 风控报告服务平台</p>
        </footer>
      </div>

      {showOverlay && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65"
          onClick={() => setShowOverlay(false)}
        >
          <img src="/wx_alert.png" alt="" className="max-w-full max-h-full object-contain" />
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
