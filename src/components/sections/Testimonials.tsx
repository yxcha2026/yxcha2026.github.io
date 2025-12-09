import { Card } from '../ui/Card';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        content: "启明云智帮助我们实现了核心系统的平滑迁移，全程无故障。技术团队专业且响应迅速，让我们对云计算充满信心。",
        author: "张伟",
        role: "CTO",
        company: "某互联网金融公司",
        avatar: "Z"
    },
    {
        content: "数据分析平台性能卓越，帮我们挖掘出了很多商业洞察。运维成本下降了40%，投资回报率非常高。",
        author: "李娜",
        role: "技术总监",
        company: "某知名零售集团",
        avatar: "L"
    },
    {
        content: "API文档清晰，SDK好用，大大缩短了我们的开发周期。这是我用过最开发者友好的云平台。",
        author: "王强",
        role: "架构师",
        company: "高科技创业公司",
        avatar: "W"
    }
];

export function Testimonials() {
    return (
        <section className="py-24 px-6 relative bg-slate-900/50">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/10 to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-white">客户信赖</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, i) => (
                        <Card key={i} className="bg-white/5 border-white/5 hover:border-indigo-500/30">
                            <Quote className="w-10 h-10 text-indigo-500/20 mb-6" />
                            <p className="text-slate-300 mb-8 leading-relaxed italic">"{item.content}"</p>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                    {item.avatar}
                                </div>
                                <div>
                                    <div className="text-white font-medium">{item.author}</div>
                                    <div className="text-xs text-slate-500">{item.role} · {item.company}</div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
