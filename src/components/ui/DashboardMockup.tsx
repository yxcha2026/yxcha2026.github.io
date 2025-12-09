import { useEffect, useState } from 'react';

export function DashboardMockup() {
    const [dataPoints, setDataPoints] = useState<number[]>([40, 60, 45, 70, 65, 80, 75, 90, 85, 100, 95, 110]);

    // Simulate live data updates
    useEffect(() => {
        const interval = setInterval(() => {
            setDataPoints(prev => {
                const next = [...prev.slice(1), Math.floor(Math.random() * 40) + 70];
                return next;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const generatePath = (data: number[]) => {
        const width = 800;
        const height = 300;
        const step = width / (data.length - 1);

        // Smooth curve generation
        let path = `M 0 ${height - data[0]}`;
        for (let i = 1; i < data.length; i++) {
            const x = i * step;
            const y = height - data[i] * 2; // amplify for visual effect
            // Simple line for now, can be cubic bezier for smoother look
            path += ` L ${x} ${y}`;
        }
        // Close the area
        path += ` L ${width} ${height} L 0 ${height} Z`;
        return path;

    };

    const generateLine = (data: number[]) => {
        const width = 800;
        const height = 300;
        const step = width / (data.length - 1);

        // Smooth curve generation
        let path = `M 0 ${height - data[0] * 2}`;
        for (let i = 1; i < data.length; i++) {
            const x = i * step;
            const y = height - data[i] * 2;
            path += ` L ${x} ${y}`;
        }
        return path;
    };

    return (
        <svg viewBox="0 0 800 450" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Background Grid */}
            <defs>
                <linearGradient id="grid-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
                    <stop offset="100%" stopColor="transparent" />
                </linearGradient>
                <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="area-gradient-2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                </linearGradient>
            </defs>

            {/* Main Dashboard Frame */}
            <rect x="0" y="0" width="800" height="450" rx="12" fill="rgba(2, 6, 23, 0.8)" stroke="rgba(255,255,255,0.1)" />

            {/* Top Bar */}
            <rect x="0" y="0" width="800" height="40" rx="12" fill="rgba(255,255,255,0.03)" />
            {/* Window Controls */}
            <circle cx="20" cy="20" r="4" fill="#ef4444" opacity="0.8" />
            <circle cx="36" cy="20" r="4" fill="#eab308" opacity="0.8" />
            <circle cx="52" cy="20" r="4" fill="#22c55e" opacity="0.8" />

            {/* Search Bar mock */}
            <rect x="200" y="10" width="400" height="20" rx="4" fill="rgba(255,255,255,0.05)" />

            {/* Sidebar */}
            <rect x="0" y="40" width="60" height="410" fill="rgba(255,255,255,0.01)" />
            {[...Array(6)].map((_, i) => (
                <rect key={i} x="18" y={60 + i * 40} width="24" height="24" rx="4" fill="rgba(255,255,255,0.1)" opacity={0.5 + i * 0.1} />
            ))}

            {/* Content Area */}
            <g transform="translate(80, 60)">
                {/* Stats Cards Row */}
                <g>
                    <rect x="0" y="0" width="160" height="80" rx="8" fill="rgba(99, 102, 241, 0.1)" stroke="rgba(99, 102, 241, 0.2)" />
                    <text x="20" y="30" fill="#a5b4fc" fontSize="12" fontFamily="sans-serif">Total Requests</text>
                    <text x="20" y="60" fill="white" fontSize="24" fontWeight="bold" fontFamily="sans-serif">2.4M</text>

                    <rect x="180" y="0" width="160" height="80" rx="8" fill="rgba(6, 182, 212, 0.1)" stroke="rgba(6, 182, 212, 0.2)" />
                    <text x="200" y="30" fill="#67e8f9" fontSize="12" fontFamily="sans-serif">Success Rate</text>
                    <text x="200" y="60" fill="white" fontSize="24" fontWeight="bold" fontFamily="sans-serif">99.99%</text>

                    <rect x="360" y="0" width="160" height="80" rx="8" fill="rgba(168, 85, 247, 0.1)" stroke="rgba(168, 85, 247, 0.2)" />
                    <text x="380" y="30" fill="#d8b4fe" fontSize="12" fontFamily="sans-serif">Active Nodes</text>
                    <text x="380" y="60" fill="white" fontSize="24" fontWeight="bold" fontFamily="sans-serif">842</text>

                    <rect x="540" y="0" width="160" height="80" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="rgba(16, 185, 129, 0.2)" />
                    <text x="560" y="30" fill="#6ee7b7" fontSize="12" fontFamily="sans-serif">Avg Latency</text>
                    <text x="560" y="60" fill="white" fontSize="24" fontWeight="bold" fontFamily="sans-serif">12ms</text>
                </g>

                {/* Main Chart Area */}
                <g transform="translate(0, 110)">
                    <rect x="0" y="0" width="700" height="260" rx="8" fill="rgba(0,0,0,0.2)" stroke="rgba(255,255,255,0.05)" />
                    <text x="20" y="30" fill="#94a3b8" fontSize="14">Real-time Traffic Overview</text>

                    {/* Grid lines */}
                    {[...Array(5)].map((_, i) => (
                        <line key={i} x1="20" y1={60 + i * 40} x2="680" y2={60 + i * 40} stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                    ))}

                    {/* Charts */}
                    <g transform="translate(20, 20) scale(0.82, 0.7)">
                        {/* Area 1 */}
                        <path d={generatePath(dataPoints)} fill="url(#area-gradient)" />
                        <path d={generateLine(dataPoints)} fill="none" stroke="#6366f1" strokeWidth="3" />

                        {/* Area 2 - Shifted data */}
                        <path d={generatePath(dataPoints.map(d => d * 0.7 + 20))} fill="url(#area-gradient-2)" style={{ mixBlendMode: 'screen' }} />
                        <path d={generateLine(dataPoints.map(d => d * 0.7 + 20))} fill="none" stroke="#06b6d4" strokeWidth="3" />
                    </g>
                </g>
            </g>

            {/* Scanning line animation overlay */}
            <rect x="0" y="0" width="800" height="450" fill="url(#scan-gradient)" rx="12" style={{ mixBlendMode: 'overlay', pointerEvents: 'none' }}>
                <animate attributeName="x" from="-800" to="800" dur="4s" repeatCount="indefinite" />
            </rect>
            <defs>
                <linearGradient id="scan-gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.1)" />
                    <stop offset="100%" stopColor="transparent" />
                </linearGradient>
            </defs>

        </svg>
    );
}
