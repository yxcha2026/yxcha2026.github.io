import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ArrowRight, Sparkles } from 'lucide-react';
import { DashboardMockup } from '../ui/DashboardMockup';

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[800px] bg-indigo-500/20 rounded-full blur-[120px] -z-10 pointer-events-none opacity-50 mix-blend-screen"></div>
            <div className="absolute top-[20%] right-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-500/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-indigo-500/30 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <Badge variant="default" className="bg-indigo-500 text-white border-none px-2 py-0.5 rounded-full text-[10px] tracking-wide uppercase">New</Badge>
                    <span className="text-sm text-indigo-100/80 font-medium tracking-wide">下一代智能云平台 2.0 发布</span>
                </div>

                <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                    数智引领未来 <br />
                    <span className="text-gradient-primary relative">
                        光启无限可能
                        <Sparkles className="absolute -top-8 -right-8 w-12 h-12 text-yellow-300 animate-pulse hidden lg:block" fill="currentColor" />
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                    构建下一代数字基础设施，将人工智能与云计算深度融合。为企业提供弹性计算、实时分析与AI智能优化，赋予前所未有的创新动力。
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                    <Button size="lg" className="h-14 px-10 text-lg group">
                        立即开启
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                    <Button size="lg" variant="secondary" className="h-14 px-10 text-lg">
                        预约演示
                    </Button>
                </div>

                {/* Floating UI Mockup */}
                <div className="mt-20 relative max-w-5xl mx-auto animate-in fade-in zoom-in duration-1000 delay-500 opacity-90">
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-2xl blur opacity-30"></div>
                    <div className="relative rounded-2xl glass border-white/10 p-2 shadow-2xl">
                        <div className="rounded-xl overflow-hidden bg-[#0a0a0a] border border-white/5 aspect-[16/9] flex items-center justify-center relative">
                            <DashboardMockup />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
