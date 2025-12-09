import { Card } from '../ui/Card';
import { Cloud, Cpu, Shield, Zap, Globe, BarChart3, Lock, Share2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Badge } from '../ui/Badge';

const features = [
    {
        title: '弹性云计算',
        description: '秒级部署，智能扩缩容。基于K8s的新一代云原生架构，为您节省40%的IT成本。',
        icon: Cloud,
        className: 'col-span-1 lg:col-span-2',
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        badge: 'Core'
    },
    {
        title: '智能数据引擎',
        description: '亿级数据秒级查询，实时洞察业务价值。',
        icon: BarChart3,
        className: 'col-span-1',
        color: 'text-purple-400',
        bg: 'bg-purple-500/10'
    },
    {
        title: 'AI 驱动运维',
        description: '基于大模型的AIOps，自动发现并解决故障，将MTTR降低90%。',
        icon: Cpu,
        className: 'col-span-1',
        color: 'text-pink-400',
        bg: 'bg-pink-500/10',
        badge: 'AI'
    },
    {
        title: '全链路安全',
        description: '零信任安全架构，军工级加密标准。',
        icon: Shield,
        className: 'col-span-1 lg:col-span-2',
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10'
    }
];

export function Features() {
    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                        强大功能，
                        <span className="text-slate-500">开箱即用</span>
                    </h2>
                    <p className="text-slate-400 text-lg">
                        不仅仅是基础设施，更是一整套数字化转型的加速引擎。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <Card key={i} className={cn("group transition-all duration-300 hover:border-white/10", feature.className)}>
                            <div className="relative z-10 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-6">
                                    <div className={cn("p-3 rounded-xl w-fit", feature.bg)}>
                                        <feature.icon className={cn("w-6 h-6", feature.color)} />
                                    </div>
                                    {feature.badge && (
                                        <Badge variant={feature.badge === 'AI' ? 'warning' : 'default'}>{feature.badge}</Badge>
                                    )}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                        </Card>
                    ))}

                    <div className="grid grid-cols-2 gap-6 col-span-1 lg:col-span-3 lg:grid-cols-4 mt-6">
                        {[
                            { icon: Zap, label: "高性能" },
                            { icon: Globe, label: "全球覆盖" },
                            { icon: Lock, label: "私有部署" },
                            { icon: Share2, label: "开放API" },
                        ].map((item, j) => (
                            <Card key={j} className="flex flex-col items-center justify-center p-6 text-center hover:bg-white/5">
                                <item.icon className="w-8 h-8 text-slate-500 mb-3 group-hover:text-indigo-400 transition-colors" />
                                <span className="text-white font-medium">{item.label}</span>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
