import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';
import { Menu, X } from 'lucide-react';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: '产品', href: '#' },
        { name: '解决方案', href: '#' },
        { name: '客户案例', href: '#' },
        { name: '价格', href: '#' },
        { name: '关于我们', href: '#' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
                isScrolled ? 'glass border-white/5 py-3' : 'bg-transparent py-5'
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative w-9 h-9">
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-cyan-500 rounded-full animate-pulse opacity-50 blur-sm"></div>
                        <div className="relative w-full h-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">启明云智</span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button size="sm" variant="primary">
                        立即开始
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 glass border-t border-white/5 p-6 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-4 fade-in duration-200">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-slate-300 hover:text-white py-2 block"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button className="w-full mt-2">立即开始</Button>
                </div>
            )}
        </nav>
    );
}
