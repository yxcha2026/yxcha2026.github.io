import { Link, Outlet, useLocation } from 'react-router-dom'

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

export default function Layout() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[var(--color-cream)] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <TeaLeafDecor className="absolute -top-20 -left-20 w-80 h-80 text-[var(--color-bamboo)] rotate-[-30deg]" />
        <TeaLeafDecor className="absolute top-1/3 -right-16 w-64 h-64 text-[var(--color-primary)] rotate-[45deg]" />
        <TeaLeafDecor className="absolute -bottom-10 left-1/4 w-48 h-48 text-[var(--color-bamboo)] rotate-[15deg]" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-[var(--color-tea-green)] rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-[var(--color-accent-light)] rounded-full blur-3xl opacity-20" />
      </div>

      <nav className="relative z-10 py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-[var(--color-primary-dark)] hover:text-[var(--color-primary)] transition-colors"
          >
            <span className="text-2xl">🍃</span>
            <span className="font-bold text-xl">悦享茶</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/'
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-primary)]/60 hover:text-[var(--color-primary)]'
              }`}
            >
              首页
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/about'
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-primary)]/60 hover:text-[var(--color-primary)]'
              }`}
            >
              关于我们
            </Link>
          </div>
        </div>
      </nav>

      <Outlet />

      <footer className="relative py-8 text-center border-t border-[var(--color-tea-green)]">
        <div className="flex justify-center gap-6 mb-4">
          <Link
            to="/about"
            className="text-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-colors"
          >
            关于我们
          </Link>
          <a href="#" className="text-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-colors">
            联系方式
          </a>
          <a href="#" className="text-[var(--color-primary)]/50 hover:text-[var(--color-primary)] transition-colors">
            隐私政策
          </a>
        </div>
        <p className="text-sm text-[var(--color-primary)]/40">© 2025 悦享茶 · 传承茶道，品味生活</p>
      </footer>

      <style>{`
        @keyframes steam {
          0%, 100% {
            opacity: 0;
            transform: translateY(0) scaleX(1);
          }
          50% {
            opacity: 0.6;
            transform: translateY(-12px) scaleX(1.2);
          }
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
        
        .animate-steam {
          animation: steam 2s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
