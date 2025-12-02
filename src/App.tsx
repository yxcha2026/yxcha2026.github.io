import { useState } from 'react'

const TARGET_DOMAIN = 'https://h5.uccha.cn'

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
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 flex flex-col relative">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          {/* 主卡片 */}
          <div
            className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-lg font-bold text-[#0F172A] tracking-tight">风险评估报告</h1>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 rounded text-xs font-medium text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>服务正常</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-2 flex items-center gap-2">
                    <span className="w-1 h-4 bg-[#0F172A] rounded-full" />
                    服务内容
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed text-justify">
                    在合法授权前提下，为机构客户提供
                    <span className="font-semibold text-[#0F172A]">风险评估与决策辅助</span>
                    数据服务。通过多维度数据分析，助力机构快速了解用户风险状况。
                  </p>
                </div>

                <div className="flex gap-3 text-xs text-slate-500 leading-relaxed">
                  <AlertIcon className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                  <p>
                    本报告<span className="text-slate-700 font-medium">非央行征信报告</span>
                    ，仅供风控参考。我们不提供任何放贷、催收等金融服务。
                  </p>
                </div>
              </div>
            </div>

            {/* 按钮区域 */}
            <div className="px-6 py-5 bg-slate-50 border-t border-slate-100">
              <button
                onClick={handleClick}
                className="group w-full py-3.5 px-4 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow active:translate-y-px transition-all duration-200 flex items-center justify-center gap-2.5"
              >
                <SearchIcon className="w-4 h-4 text-slate-300 group-hover:text-white transition-colors" />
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
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F172A]/90 backdrop-blur-sm"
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
