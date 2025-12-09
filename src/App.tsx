export default function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-indigo-500/10 selection:text-indigo-600 antialiased">
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/8 via-purple-500/5 to-transparent blur-3xl"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-400/6 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-400/5 rounded-full blur-[100px] -translate-x-1/2"></div>
      </div>

      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-100/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <div className="w-4 h-4 bg-white rounded-full"></div>
              <div className="absolute inset-0 rounded-xl bg-white/20 animate-pulse"></div>
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">启明云智</span>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-24 px-6 text-center overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-200/60 bg-gradient-to-r from-indigo-50/80 to-purple-50/80 backdrop-blur-sm mb-10 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-xs font-semibold text-indigo-700 tracking-wider uppercase">Designing the Future</span>
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-slate-900 mb-10 pb-2 leading-[0.95]">
            数智引领未来
            <br />
            <span className="relative inline-block mt-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600">
                光启无限可能
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-cyan-600/20 blur-2xl -z-10"></div>
            </span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto mb-14 leading-relaxed font-light">
            构建下一代数字基础设施，将人工智能与云计算深度融合
            <br className="hidden sm:block" />
            赋予企业前所未有的创新动力
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button className="group relative px-10 py-4 rounded-full bg-slate-900 text-white font-semibold text-base shadow-lg shadow-slate-900/20 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-xl hover:shadow-slate-900/30">
              <span className="relative z-10">立即开启</span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button className="group px-10 py-4 rounded-full border-2 border-slate-200 bg-white/80 backdrop-blur-sm text-slate-700 font-semibold text-base hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 shadow-sm">
              了解更多
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      </section>

      <section className="py-20 px-6 border-y border-slate-100 bg-gradient-to-b from-white via-slate-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 flex items-center justify-center group-hover:shadow-md transition-shadow">
                  <svg className="w-7 h-7 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">500+</p>
              <p className="text-sm font-medium text-slate-500 tracking-wide">服务企业客户</p>
            </div>
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-100 flex items-center justify-center group-hover:shadow-md transition-shadow">
                  <svg className="w-7 h-7 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">99.9%</p>
              <p className="text-sm font-medium text-slate-500 tracking-wide">SLA 保障</p>
            </div>
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 flex items-center justify-center group-hover:shadow-md transition-shadow">
                  <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">ISO 27001</p>
              <p className="text-sm font-medium text-slate-500 tracking-wide">安全认证</p>
            </div>
            <div className="group text-center transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 flex items-center justify-center group-hover:shadow-md transition-shadow">
                  <svg className="w-7 h-7 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">24/7</p>
              <p className="text-sm font-medium text-slate-500 tracking-wide">技术支持</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
              强大功能 · 开箱即用
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light">
              六大核心能力，全面赋能企业数字化转型
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative p-8 rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:translate-y-[-4px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">弹性云计算</h3>
                <p className="text-slate-600 leading-relaxed">
                  秒级弹性扩容，智能负载均衡，按需付费模式。自动扩缩容机制，轻松应对业务高峰，成本节省高达40%。
                </p>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:translate-y-[-4px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <svg className="w-8 h-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">实时数据分析</h3>
                <p className="text-slate-600 leading-relaxed">
                  分布式计算引擎，亿级数据秒级查询。多维度分析报表，实时数据处理，助力精准决策。
                </p>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:translate-y-[-4px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">AI 智能优化</h3>
                <p className="text-slate-600 leading-relaxed">
                  AI驱动的自动化运维，智能预测资源需求，自动调优性能参数，大幅降低人工成本。
                </p>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:translate-y-[-4px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">企业级安全</h3>
                <p className="text-slate-600 leading-relaxed">
                  金融级安全防护，多层加密传输，零信任架构设计。通过ISO 27001认证，全方位保障数据安全。
                </p>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:translate-y-[-4px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">全链路监控</h3>
                <p className="text-slate-600 leading-relaxed">
                  秒级监控告警，分布式追踪系统，智能故障定位。自动恢复机制，保障99.9% SLA稳定运行。
                </p>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm shadow-[0_2px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:translate-y-[-4px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-50 to-red-50 border border-rose-100 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <svg className="w-8 h-8 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">开放生态</h3>
                <p className="text-slate-600 leading-relaxed">
                  丰富的API接口，支持主流开发语言。完善的SDK和文档，快速集成第三方服务，加速产品创新。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">三层技术架构 · 全栈能力</h2>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light">
              从底层基础设施到上层应用，完整的技术栈支撑
            </p>
          </div>

          <div className="space-y-8">
            <div className="relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 flex items-center justify-center">
                  <span className="text-2xl font-bold text-indigo-400">应</span>
                </div>
                <h3 className="text-2xl font-bold">应用层</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Web应用托管', '移动端SDK', 'RESTful API', 'GraphQL', '微服务治理', 'Serverless函数'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center">
                  <span className="text-2xl font-bold text-cyan-400">平</span>
                </div>
                <h3 className="text-2xl font-bold">平台层</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Kubernetes', 'Service Mesh', '消息队列', '分布式缓存', '对象存储', 'CDN加速'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 border border-emerald-400/30 flex items-center justify-center">
                  <span className="text-2xl font-bold text-emerald-400">基</span>
                </div>
                <h3 className="text-2xl font-bold">基础层</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {['分布式存储', '高速网络', 'DDoS防护', 'WAF防火墙', '多可用区部署', '异地容灾'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
              赋能千行百业
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light">
              深度服务金融、零售、制造、教育等多个行业
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-indigo-500 to-purple-500"></div>
              <div className="relative p-8 pt-20">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-6 -mt-8">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">金融科技</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  高并发交易系统，实时风控引擎，确保金融级安全与稳定性
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100">
                  <span className="text-2xl font-bold text-indigo-600">100万+</span>
                  <span className="text-sm text-slate-600">TPS处理能力</span>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-cyan-500 to-blue-500"></div>
              <div className="relative p-8 pt-20">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-6 -mt-8">
                  <svg className="w-8 h-8 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">智慧零售</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  全渠道数据整合，精准用户画像，智能推荐系统驱动销售增长
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100">
                  <span className="text-2xl font-bold text-cyan-600">5000万+</span>
                  <span className="text-sm text-slate-600">用户行为分析</span>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-emerald-500 to-green-500"></div>
              <div className="relative p-8 pt-20">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-6 -mt-8">
                  <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">工业制造</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  工业IoT平台，预测性维护系统，提升生产效率降低故障率
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100">
                  <span className="text-2xl font-bold text-emerald-600">10万+</span>
                  <span className="text-sm text-slate-600">设备实时接入</span>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-purple-500 to-pink-500"></div>
              <div className="relative p-8 pt-20">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center mb-6 -mt-8">
                  <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">在线教育</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  音视频直播系统，互动课堂平台，支持海量并发稳定运行
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-100">
                  <span className="text-2xl font-bold text-purple-600">100万+</span>
                  <span className="text-sm text-slate-600">并发在线支持</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <div>
                <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">客户信赖</p>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">用数据说话</h2>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-5xl font-bold text-slate-900 mb-2">500+</p>
                  <p className="text-slate-600">服务企业客户</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-slate-900 mb-2">40%</p>
                  <p className="text-slate-600">平均成本节省</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-slate-900 mb-2">5x</p>
                  <p className="text-slate-600">部署速度提升</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-slate-900 mb-2">98%</p>
                  <p className="text-slate-600">客户满意度</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative p-8 rounded-3xl bg-white border border-slate-200 shadow-lg">
                <div className="absolute top-6 left-6 text-6xl text-indigo-200 font-serif leading-none">"</div>
                <div className="relative z-10 pt-8">
                  <p className="text-lg text-slate-700 leading-relaxed mb-6">
                    启明云智帮助我们实现了核心系统的平滑迁移，全程无故障。技术团队专业且响应迅速，让我们对云计算充满信心。
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                      张
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">张伟</p>
                      <p className="text-sm text-slate-500">CTO · 某互联网金融公司</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative p-8 rounded-3xl bg-white border border-slate-200 shadow-lg">
                <div className="absolute top-6 left-6 text-6xl text-cyan-200 font-serif leading-none">"</div>
                <div className="relative z-10 pt-8">
                  <p className="text-lg text-slate-700 leading-relaxed mb-6">
                    数据分析平台性能卓越，帮我们挖掘出了很多商业洞察。运维成本下降了40%，投资回报率非常高。
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold">
                      李
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">李娜</p>
                      <p className="text-sm text-slate-500">技术总监 · 某零售集团</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-600">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>

        <div className="max-w-3xl mx-auto text-center relative z-10 text-white">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">准备好开启数字化转型之旅？</h2>
          <p className="text-lg md:text-xl text-white/90 mb-12 font-light">立即体验，免费试用 30 天，无需信用卡</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-8">
            <button className="group relative px-10 py-4 rounded-full bg-white text-indigo-600 font-semibold text-base shadow-2xl shadow-indigo-900/30 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <span className="relative z-10">免费试用</span>
            </button>
            <button className="px-10 py-4 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white font-semibold text-base hover:bg-white/20 hover:border-white/50 transition-all duration-300">
              预约演示
            </button>
          </div>

          <p className="text-sm text-white/70">
            已有账号？
            <a href="#" className="text-white underline underline-offset-4 hover:text-white/90 ml-2">
              立即登录
            </a>
          </p>
        </div>
      </section>

      <footer className="py-20 px-6 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <span className="text-2xl font-bold text-white">启明云智</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">构建下一代数字基础设施，赋能企业数字化转型</p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">产品</h4>
              <ul className="space-y-3">
                {['云计算服务', '数据智能平台', 'AI开放平台', '开发者工具'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">解决方案</h4>
              <ul className="space-y-3">
                {['金融科技', '智慧零售', '工业制造', '在线教育'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">支持</h4>
              <ul className="space-y-3">
                {['帮助中心', 'API 文档', '技术博客', '联系我们'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">© 2025 启明云智 · QiMing Cloud Intelligence. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm hover:text-white transition-colors">
                隐私政策
              </a>
              <a href="#" className="text-sm hover:text-white transition-colors">
                服务条款
              </a>
              <a href="#" className="text-sm hover:text-white transition-colors">
                网站地图
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
