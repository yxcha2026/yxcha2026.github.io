import { Button } from '../ui/Button';

export function CTA() {
    return (
        <section className="py-32 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-950/50"></div>

            {/* Animated Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    准备好开启数字化转型之旅？
                </h2>
                <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
                    立即体验启明云智提供的强大能力。免费试用30天，享受专家级技术支持。
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto shadow-indigo-500/20 shadow-2xl">
                        免费开始试用
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg w-full sm:w-auto">
                        联系销售团队
                    </Button>
                </div>
            </div>
        </section>
    );
}
