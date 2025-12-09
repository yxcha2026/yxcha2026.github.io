import { Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
    const footerLinks = {
        产品: ['云计算服务', '数据智能平台', 'AI开放平台', '开发者工具'],
        解决方案: ['金融科技', '智慧零售', '工业制造', '在线教育'],
        支持: ['帮助中心', 'API 文档', '技术博客', '联系我们'],
        公司: ['关于我们', '加入我们', '合作伙伴', '法律声明'],
    };

    return (
        <footer className="relative pt-24 pb-12 overflow-hidden border-t border-white/5 bg-[#020617]">
            {/* Background glow */}
            <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                            </div>
                            <span className="text-xl font-bold text-white">启明云智</span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
                            构建下一代数字基础设施，将人工智能与云计算深度融合，赋予企业前所未有的创新动力。
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-500 hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="#" className="text-slate-500 hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-slate-500 hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-white font-semibold mb-6">{title}</h4>
                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-600">
                        © 2025 启明云智 · QiMing Cloud Intelligence. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">
                            隐私政策
                        </a>
                        <a href="#" className="text-xs text-slate-500 hover:text-white transition-colors">
                            服务条款
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
