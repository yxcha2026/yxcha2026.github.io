import { useState } from 'react'

interface LinkItem {
  id: string
  title: string
  description: string
  url: string
  icon: string
  category: string
}

const LINKS: LinkItem[] = [
  {
    id: '1',
    title: '茶叶商城',
    description: '精选优质茶叶，产地直供',
    url: 'https://example.com/shop',
    icon: '🍵',
    category: '商城',
  },
  {
    id: '2',
    title: '茶文化学堂',
    description: '传承千年茶道精髓',
    url: 'https://example.com/culture',
    icon: '📚',
    category: '文化',
  },
  {
    id: '3',
    title: '茶艺视频',
    description: '名师教学，品茗之道',
    url: 'https://example.com/video',
    icon: '🎬',
    category: '视频',
  },
  {
    id: '4',
    title: '茶友社区',
    description: '以茶会友，共享茶趣',
    url: 'https://example.com/community',
    icon: '👥',
    category: '社区',
  },
  {
    id: '5',
    title: '茶园直播',
    description: '走进茶山，感受自然',
    url: 'https://example.com/live',
    icon: '📺',
    category: '直播',
  },
  {
    id: '6',
    title: '客服中心',
    description: '专业服务，贴心解答',
    url: 'https://example.com/support',
    icon: '💬',
    category: '服务',
  },
]

function TeaLeafDecor({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 10C30 25 20 50 25 75C30 90 45 95 50 95C55 95 70 90 75 75C80 50 70 25 50 10Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path d="M50 20C50 20 50 50 50 80" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
    </svg>
  )
}

function SteamAnimation() {
  return (
    <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-1 h-8 bg-gradient-to-t from-[var(--color-primary)]/20 to-transparent rounded-full animate-steam"
          style={{
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
    </div>
  )
}

function LinkCard({ item }: { item: LinkItem }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block p-6 bg-white rounded-2xl shadow-sm border border-[var(--color-tea-green)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--color-primary)]/10 hover:-translate-y-1 hover:border-[var(--color-primary-light)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
        <TeaLeafDecor className="w-16 h-16 text-[var(--color-bamboo)] absolute -top-2 -right-2 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="relative">
        <div className="relative inline-block mb-4">
          <span className="text-4xl block transform group-hover:scale-110 transition-transform duration-300">
            {item.icon}
          </span>
          {isHovered && <SteamAnimation />}
        </div>

        <span className="inline-block px-2 py-0.5 text-xs font-medium text-[var(--color-primary)] bg-[var(--color-tea-green)] rounded-full mb-2">
          {item.category}
        </span>

        <h3 className="text-lg font-semibold text-[var(--color-primary-dark)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">
          {item.title}
        </h3>

        <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>

        <div className="mt-4 flex items-center text-sm font-medium text-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span>进入</span>
          <svg
            className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </a>
  )
}

export default function HomePage() {
  return (
    <>
      <header className="relative pt-12 pb-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-full shadow-lg shadow-[var(--color-primary)]/30">
          <span className="text-4xl">🍃</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-primary-dark)] mb-3 tracking-tight">悦享茶</h1>

        <p className="text-lg text-[var(--color-primary)]/70 max-w-md mx-auto px-4">品一杯香茗，享一刻宁静</p>

        <div className="flex justify-center gap-8 mt-8">
          <div className="flex items-center gap-2 text-sm text-[var(--color-primary)]/60">
            <span className="w-2 h-2 bg-[var(--color-bamboo)] rounded-full animate-pulse" />
            <span>匠心制茶</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[var(--color-primary)]/60">
            <span className="w-2 h-2 bg-[var(--color-accent)] rounded-full animate-pulse" />
            <span>源头直供</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[var(--color-primary)]/60">
            <span className="w-2 h-2 bg-[var(--color-primary-light)] rounded-full animate-pulse" />
            <span>品质保证</span>
          </div>
        </div>
      </header>

      <main className="relative max-w-4xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LINKS.map((item, index) => (
            <div
              key={item.id}
              className="animate-fade-in-up"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <LinkCard item={item} />
            </div>
          ))}
        </div>
      </main>
    </>
  )
}
