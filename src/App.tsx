import { useState } from 'react'

const TARGET_DOMAIN = 'https://yxc.scyunshi.com'

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const [showOverlay, setShowOverlay] = useState(false)

  const isWeixin = /MicroMessenger/i.test(window.navigator.userAgent)

  const handleClick = () => {
    if (isWeixin) {
      setShowOverlay(true)
    } else {
      const { pathname, search } = window.location
      window.location.href = `${TARGET_DOMAIN}${pathname}${search}`
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col relative overflow-hidden">
      {/* 背景纹理 */}
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#F1F5F9_1px,transparent_1px),linear-gradient(to_bottom,#F1F5F9_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* 顶部光晕装饰 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none opacity-60" />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-sm">
          {/* 主卡片 */}
          <div
            className="bg-white/80 backdrop-blur-xl border border-white/60 ring-1 ring-slate-900/5 rounded-xl shadow-lg shadow-slate-200/50 overflow-hidden animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-lg font-bold text-slate-800 tracking-tight">风险评估报告</h1>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50/80 backdrop-blur-sm rounded-full text-[11px] font-medium text-emerald-700 border border-emerald-100/50">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  <span>服务正常</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50/50 rounded-lg border border-slate-100/60">
                  <p className="text-sm text-slate-600 leading-relaxed text-justify">
                    在合法授权前提下，为机构客户提供
                    <span className="font-semibold text-slate-800 mx-0.5">风险评估与决策辅助</span>
                    数据服务。通过多维度数据分析，助力机构快速了解用户风险状况。
                  </p>
                </div>

                <div className="flex gap-3 text-xs text-slate-500 leading-relaxed pl-1">
                  <AlertIcon className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                  <p>
                    本报告<span className="text-slate-700 font-medium mx-0.5">非央行征信报告</span>
                    ，仅供风控参考。我们不提供任何放贷、催收等金融服务。
                  </p>
                </div>
              </div>
            </div>

            {/* 按钮区域 */}
            <div className="px-6 py-5 bg-slate-50/50 border-t border-slate-100/60">
              <button
                onClick={handleClick}
                className="group w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm shadow-blue-200 hover:shadow-md hover:shadow-blue-200 active:translate-y-px transition-all duration-200 flex items-center justify-center gap-2.5"
              >
                <SearchIcon className="w-4 h-4 text-blue-100 group-hover:text-white transition-colors" />
                <span>立即查询报告</span>
              </button>
              <p className="mt-3 text-[10px] text-center text-slate-400">点击按钮将跳转至安全查询通道</p>
            </div>
          </div>

          {/* 底部信息 */}
          <footer className="mt-8 text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-xs font-medium text-slate-400">© 2025 风险评估报告服务平台</p>
            <p className="text-[10px] text-slate-300 mt-1">Data Service Provided by Compliant Institutions</p>
          </footer>
        </div>
      </div>

      {showOverlay && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/90 backdrop-blur-sm"
          onClick={() => setShowOverlay(false)}
        >
          <img src="/wx_alert.png" alt="请在浏览器打开" className="max-w-full max-h-full object-contain" />
        </div>
      )}

      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
