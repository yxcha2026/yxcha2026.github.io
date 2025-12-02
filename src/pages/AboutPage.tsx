import { Link } from 'react-router-dom'

const TEAM_MEMBERS = [
  { name: '陈茶师', role: '首席茶艺师', avatar: '👨‍🍳' },
  { name: '李品鉴', role: '品质总监', avatar: '👩‍💼' },
  { name: '王传承', role: '文化顾问', avatar: '👴' },
]

const MILESTONES = [
  { year: '2018', event: '悦享茶品牌创立' },
  { year: '2019', event: '首家线下体验馆开业' },
  { year: '2021', event: '建立云南茶园基地' },
  { year: '2023', event: '用户突破百万' },
  { year: '2025', event: '开启国际化布局' },
]

export default function AboutPage() {
  return (
    <main className="relative">
      <section className="pt-16 pb-12 text-center">
        <div className="animate-fade-in-up" style={{ animationDelay: '0s' }}>
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-[var(--color-primary)] bg-[var(--color-tea-green)] rounded-full mb-6">
            关于我们
          </span>
        </div>

        <h1
          className="text-4xl md:text-5xl font-bold text-[var(--color-primary-dark)] mb-4 animate-fade-in-up"
          style={{ animationDelay: '0.1s' }}
        >
          传承茶道，品味生活
        </h1>

        <p
          className="text-lg text-[var(--color-primary)]/70 max-w-2xl mx-auto px-4 leading-relaxed animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          悦享茶成立于2018年，致力于将中国传统茶文化与现代生活方式完美融合， 为每一位茶友带来纯正、优质的茶叶体验。
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: '🌱', title: '源头直采', desc: '深入云南、福建、浙江等核心茶产区，与百年茶园建立长期合作' },
            { icon: '🔬', title: '品质检测', desc: '每批茶叶经过6道品质检测，确保农残零检出，口感优质稳定' },
            { icon: '📦', title: '新鲜直达', desc: '72小时从茶山到您手中，锁住茶叶最鲜活的风味与香气' },
          ].map((item, index) => (
            <div
              key={item.title}
              className="p-6 bg-white rounded-2xl shadow-sm border border-[var(--color-tea-green)] animate-fade-in-up"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <span className="text-4xl mb-4 block">{item.icon}</span>
              <h3 className="text-lg font-semibold text-[var(--color-primary-dark)] mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-tea-green)]/30 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] text-center mb-10">发展历程</h2>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[var(--color-primary)]/20 -translate-x-1/2" />

            <div className="space-y-8">
              {MILESTONES.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`flex items-center gap-4 animate-fade-in-up ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="inline-block p-4 bg-white rounded-xl shadow-sm">
                      <span className="block text-sm font-bold text-[var(--color-primary)] mb-1">{milestone.year}</span>
                      <span className="text-sm text-gray-600">{milestone.event}</span>
                    </div>
                  </div>

                  <div className="relative z-10 w-4 h-4 bg-[var(--color-primary)] rounded-full border-4 border-[var(--color-cream)] shadow" />

                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] text-center mb-10">核心团队</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={member.name}
              className="text-center p-6 bg-white rounded-2xl shadow-sm border border-[var(--color-tea-green)] animate-fade-in-up"
              style={{ animationDelay: `${0.8 + index * 0.1}s` }}
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[var(--color-tea-green)] to-[var(--color-accent-light)] rounded-full flex items-center justify-center text-4xl">
                {member.avatar}
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-primary-dark)]">{member.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-4">加入悦享茶大家庭</h2>
          <p className="text-white/80 mb-8">与百万茶友一起，探索茶的无限可能</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[var(--color-primary)] font-medium rounded-full hover:bg-[var(--color-cream)] transition-colors"
          >
            <span>立即开始</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  )
}
