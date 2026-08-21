import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import { Suspense, useState } from 'react';
import Scene from './Components/3D/Scene';
import BentoUI from './Components/UI/BentoUI';
import SceneErrorBoundary from './Components/3D/SceneErrorBoundary';
import ApplicationLogo from './Components/ApplicationLogo';
import { portfolioData } from './data';

export default function App() {
    // Shared state to track which page is currently active (0 to 3)
    const [activePage, setActivePage] = useState(0);

    return (
        <div className="w-screen h-screen bg-[#050505] overflow-hidden text-white relative">
            
            {/* The Navbar - Fixed on top of everything (z-50) */}
            <nav className="fixed top-0 left-0 w-full p-4 md:p-8 px-6 md:px-12 flex justify-between items-center z-50 pointer-events-auto">
                <div className="hidden md:flex gap-8 text-xs font-bold tracking-widest uppercase items-center">
                    <span className={`transition-colors cursor-pointer ${activePage === 0 ? 'text-violet-400' : 'text-slate-400 hover:text-white'}`}>Beranda</span>
                    <span className={`transition-colors cursor-pointer ${activePage === 1 ? 'text-violet-400' : 'text-slate-400 hover:text-white'}`}>Tentang</span>
                    <span className={`transition-colors cursor-pointer ${activePage === 2 ? 'text-violet-400' : 'text-slate-400 hover:text-white'}`}>Proyek</span>
                    <span className={`transition-colors cursor-pointer ${activePage === 3 ? 'text-violet-400' : 'text-slate-400 hover:text-white'}`}>Kontak</span>
                </div>
                
                {/* Logo Area */}
                <div className="md:absolute md:left-1/2 md:-translate-x-1/2">
                    <ApplicationLogo />
                </div>
                
                {/* Action Button */}
                <div className="flex items-center relative z-50">
                    <a href={`mailto:${portfolioData.contact.email}?subject=Tawaran%20Proyek/Pekerjaan`} className="bg-violet-600 text-white px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[10px] md:text-xs font-bold hover:bg-violet-500 transition-colors shadow-lg shadow-violet-600/30 whitespace-nowrap">
                        Rekrut Saya
                    </a>
                </div>
            </nav>

            {/* Scroll Progress Dots */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3 pointer-events-none">
                {[0, 1, 2, 3].map((index) => (
                    <div 
                        key={index}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                            activePage === index 
                                ? 'bg-violet-500 scale-125 shadow-[0_0_10px_rgba(139,92,246,0.8)]' 
                                : 'bg-slate-700 hover:bg-slate-500'
                        }`}
                    />
                ))}
            </div>

            <SceneErrorBoundary>
                <Canvas
                    camera={{ position: [0, 0, 10], fov: 45 }}
                    dpr={[1, 2]}
                    gl={{ antialias: true, alpha: true }}
                >
                    <ScrollControls pages={4} damping={0.2}>
                        <Suspense fallback={null}>
                            {/* 3D Scene */}
                            <Scene />
                            
                            {/* HTML Overlay */}
                            <Scroll html style={{ width: '100vw' }}>
                                <BentoUI onPageChange={setActivePage} />
                            </Scroll>
                        </Suspense>
                    </ScrollControls>
                </Canvas>
            </SceneErrorBoundary>
        </div>
    );
}
