import { Card } from '../ui/Card';

export function Stats() {
    const stats = [
        { label: '服务企业客户', value: '500+', sub: '各行业领军企业信赖' },
        { label: 'SLA 保障', value: '99.99%', sub: '金融级高可用架构' },
        { label: '数据处理量', value: '10 PB+', sub: '日均处理海量数据' },
        { label: 'API 调用', value: '10亿+', sub: '每月稳定承载请求' },
    ];

    return (
        <section className="py-20 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <Card key={index} className="text-center group hover:bg-white/5 transition-all duration-500 border-white/5">
                            <div className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 mb-2 font-mono">
                                {stat.value}
                            </div>
                            <div className="text-lg font-medium text-indigo-200 mb-1">{stat.label}</div>
                            <div className="text-sm text-slate-500">{stat.sub}</div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
