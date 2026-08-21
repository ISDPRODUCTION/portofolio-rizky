import { portfolioData } from '../../data';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import { GithubIcon, Linkedin, Mail, ExternalLink, Code2, Rocket, Brain, Palette } from 'lucide-react';

export default function BentoUI({ onPageChange }) {
    const scroll = useScroll();
    
    // Refs for animations
    const heroRef = useRef();
    const aboutRef = useRef();
    const projectsRef = useRef();
    const contactRef = useRef();

    useFrame(() => {
        if (!scroll) return;
        const offset = scroll.offset; // Nilai dari 0.0 ke 1.0 (Values from 0.0 to 1.0)

        // Fungsi bantuan untuk efek "memudar dan menyusut ke belakang"
        // (Helper function for the "fade and shrink backwards" effect)
        const applyEffect = (ref, startIn, mid, startOut, endOut) => {
            if (!ref.current) return;

            let opacity = 0;
            let scale = 0.8;

            if (offset < startIn || offset > endOut) {
                opacity = 0;
                scale = 0.5;
            } else if (offset >= startIn && offset < mid) {
                const progress = (offset - startIn) / (mid - startIn);
                opacity = progress;
                scale = 0.8 + (progress * 0.2); 
            } else if (offset >= mid && offset < startOut) {
                opacity = 1;
                scale = 1;
            } else if (offset >= startOut && offset <= endOut) {
                const progress = (offset - startOut) / (endOut - startOut);
                opacity = 1 - progress;
                scale = 1 - (progress * 0.3);
            }

            ref.current.style.opacity = opacity;
            // Membatalkan efek gulir wadah utama dengan translateY berlawanan arah
            // (Cancel out the main container's scroll with an opposite translateY)
            ref.current.style.transform = `translateY(${scroll.offset * 300}vh) scale(${scale})`;
            ref.current.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
        };

        // Mengatur waktu kemunculan untuk setiap halaman (Timing for each page)
        // Determine active page based on offset
        if (offset < 0.25) onPageChange(0);
        else if (offset < 0.50) onPageChange(1);
        else if (offset < 0.75) onPageChange(2);
        else onPageChange(3);

        applyEffect(heroRef, 0.0, 0.0, 0.15, 0.25);
        applyEffect(aboutRef, 0.20, 0.30, 0.45, 0.55);
        applyEffect(projectsRef, 0.50, 0.60, 0.75, 0.85);
        applyEffect(contactRef, 0.80, 0.90, 1.0, 1.0);
    });

    const scrollToPage = (pageIndex) => {
        if (scroll) {
            // Scroll offset is from 0 to 1.
            // pages=4 means 0 is page 1, 0.33 is page 2, 0.66 is page 3, 1 is page 4.
            // Using scroll.el.scrollTo with vh calculation
            const targetY = pageIndex * window.innerHeight;
            scroll.el.scrollTo({ top: targetY, behavior: 'smooth' });
        }
    };

    return (
        <>
            {/* ----------------- HALAMAN 1: BERANDA (PAGE 1: HERO) ----------------- */}
            <div ref={heroRef} className="absolute top-0 left-0 w-screen h-screen flex flex-col justify-between py-[12vh] md:py-[15vh] px-6 md:px-16 lg:px-24 origin-center">
                
                {/* Tipografi Utama - Atas (Main Typography - Top) */}
                <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-start pointer-events-none gap-2 mt-4 md:mt-0 text-center md:text-left">
                    <h1 className="text-[14vw] md:text-[min(6vw,100px)] font-black leading-[0.85] font-['Bebas_Neue'] tracking-tight drop-shadow-sm text-white">
                        Creative <br className="hidden md:block"/><span className="text-[16vw] md:text-[min(8vw,140px)] text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500">FRONTEND</span>
                    </h1>
                    <h2 className="text-[10vw] md:text-[min(6vw,100px)] font-black leading-[0.85] font-['Bebas_Neue'] tracking-tight text-slate-300 md:text-right mt-2 md:mt-0">
                        Digital <br className="hidden md:block"/><span className="text-[12vw] md:text-[min(8vw,140px)] text-white">DEVELOPER</span>
                    </h2>
                </div>
                
                {/* Baris Bawah - Kartu (Bottom Row - Cards) */}
                <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-end gap-6 md:gap-10 pb-4">
                    
                    {/* Kiri Bawah - Kartu Intro (Bottom Left - Intro Card) */}
                    <div className="bg-gradient-to-br from-[#111]/90 to-[#050505]/90 backdrop-blur-md p-5 md:p-8 rounded-3xl max-w-[340px] border border-slate-800/50 shadow-2xl pointer-events-auto w-full md:w-auto text-center md:text-left">
                         <span className="text-[10px] md:text-xs font-bold text-violet-400 mb-1 md:mb-2 block tracking-wider uppercase">Hi, I'm {portfolioData.hero.name}</span>
                         <h3 className="font-bold text-xl md:text-3xl leading-tight mb-2 md:mb-3 tracking-tight text-white">
                            {portfolioData.hero.title.replace('Mahasiswa ', '')}
                         </h3>
                        <p className="hidden md:block font-medium text-slate-400 text-sm leading-relaxed">
                            {portfolioData.hero.tagline}
                        </p>
                    </div>

                    {/* Kanan Bawah - Keahlian & Proyek Unggulan (Bottom Right - Skills & Featured Project) */}
                    <div className="hidden md:flex flex-col md:items-end gap-6 items-center pointer-events-auto w-full md:w-auto">
                        <div className="flex gap-6 text-slate-300">
                            <div className="text-center group cursor-help">
                                <Code2 className="w-6 h-6 mb-2 mx-auto group-hover:scale-125 group-hover:text-violet-400 transition-all origin-bottom" />
                                <p className="font-bold text-[10px] tracking-wider uppercase">Frontend</p>
                            </div>
                            <div className="text-center group cursor-help">
                                <Brain className="w-6 h-6 mb-2 mx-auto group-hover:scale-125 group-hover:text-violet-400 transition-all origin-bottom" />
                                <p className="font-bold text-[10px] tracking-wider uppercase">Backend</p>
                            </div>
                             <div className="text-center group cursor-help">
                                <Palette className="w-6 h-6 mb-2 mx-auto group-hover:scale-125 group-hover:text-violet-400 transition-all origin-bottom" />
                                <p className="font-bold text-[10px] tracking-wider uppercase">Design</p>
                            </div>
                        </div>
                        
                        <div className="bg-[#111]/80 backdrop-blur-md p-4 rounded-2xl shadow-2xl max-w-full md:max-w-[280px] w-full border border-slate-800/50 text-center relative transform md:rotate-2 hover:rotate-0 transition-transform">
                            <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10">Latest Work</span>
                            <div className="w-full aspect-[4/3] bg-slate-900 rounded-xl mb-4 overflow-hidden relative flex items-center justify-center border border-slate-700/50 group">
                                <img src={portfolioData.projects[0].image} alt={portfolioData.projects[0].title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <h4 className="font-bold text-sm text-white leading-tight">{portfolioData.projects[0].title}</h4>
                            <p className="text-[10px] font-medium text-slate-400 mt-1 mb-3 line-clamp-2">{portfolioData.projects[0].description}</p>
                            <a href={portfolioData.projects[0].link} target="_blank" rel="noopener noreferrer" className="bg-slate-800 rounded-full py-2 px-4 flex items-center justify-center cursor-pointer hover:bg-violet-600 transition-colors">
                                 <span className="text-xs font-bold text-white flex items-center gap-2">View Demo/Repo <span className="text-violet-300">→</span></span>
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* ----------------- HALAMAN 2: TENTANG & KEAHLIAN (PAGE 2: ABOUT & SKILLS) ----------------- */}
            <div ref={aboutRef} className="absolute top-0 left-0 w-screen h-screen flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-12 lg:px-16 origin-center opacity-0 pointer-events-none">
                
                {/* Left Side - Photo */}
                <div className="hidden md:flex items-center justify-start pointer-events-auto h-full w-[35%] lg:w-[40%] xl:w-[45%]">
                    <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 group transform transition-transform hover:-translate-y-2 hover:rotate-1">
                        <div className="absolute inset-0 bg-gradient-to-t from-violet-900/60 to-transparent z-10 opacity-60 group-hover:opacity-30 transition-opacity duration-500"></div>
                        <img 
                            src={portfolioData.about.photo} 
                            alt="Profile" 
                            className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" 
                        />
                    </div>
                </div>

                {/* Right Side - About Cards */}
                <div className="w-full md:max-w-lg lg:max-w-xl grid grid-cols-2 gap-3 md:gap-4 mt-[5vh] md:mt-0 pointer-events-auto">
                    <div className="col-span-2 bg-gradient-to-br from-violet-900/40 to-fuchsia-900/20 backdrop-blur-md p-6 md:p-10 rounded-3xl shadow-xl text-white relative overflow-hidden border border-violet-500/30">
                        <div className="absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 bg-violet-500 opacity-10 rounded-full -mr-10 -mt-10 md:-mr-20 md:-mt-20 blur-2xl md:blur-3xl"></div>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-3 md:mb-4 font-['Bebas_Neue'] text-center md:text-left">
                            {portfolioData.about.title}
                        </h2>
                        <p className="text-slate-300 font-medium text-xs md:text-sm leading-relaxed relative z-10 mb-4 md:mb-6 text-center md:text-left">
                            {portfolioData.about.description}
                        </p>
                        <div className="flex gap-2 flex-wrap relative z-10 justify-center md:justify-start">
                             {portfolioData.skills.list.map(skill => (
                                 <span key={skill} className="px-2 md:px-3 py-1 bg-white/10 hover:bg-violet-600/50 transition-colors cursor-default rounded-full text-[10px] md:text-xs font-bold backdrop-blur-sm border border-white/10">
                                     {skill}
                                 </span>
                             ))}
                        </div>
                    </div>
                    
                    <div className="col-span-1 bg-[#111]/80 backdrop-blur-md p-4 md:p-6 rounded-3xl shadow-lg border border-slate-800/50 flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-400 rounded-xl mb-2 md:mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Rocket className="w-5 h-5 md:w-6 md:h-6" />
                        </div>
                        <div className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{portfolioData.about.stats[0].label}</div>
                        <div className="text-xl md:text-2xl font-black text-white">{portfolioData.about.stats[0].value}</div>
                    </div>
                    
                    <div className="col-span-1 bg-[#111]/80 backdrop-blur-md p-4 md:p-6 rounded-3xl shadow-lg border border-slate-800/50 flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform">
                         <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 text-violet-400 rounded-xl mb-2 md:mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Code2 className="w-5 h-5 md:w-6 md:h-6" />
                        </div>
                        <div className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{portfolioData.about.stats[1].label}</div>
                        <div className="text-xl md:text-2xl font-black text-white">{portfolioData.about.stats[1].value}</div>
                    </div>
                </div>
            </div>

            {/* ----------------- HALAMAN 3: PROYEK (PAGE 3: PROJECTS) ----------------- */}
            <div ref={projectsRef} className="absolute top-0 left-0 w-screen h-screen flex flex-col justify-start md:justify-center px-6 md:px-16 lg:px-24 origin-center opacity-0 pointer-events-none pt-[12vh] md:pt-0">
                <div className="w-full max-w-6xl mx-auto flex flex-col h-[80vh] md:h-auto pointer-events-auto">
                    
                    <div className="mb-4 text-center md:text-left shrink-0">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-1 font-['Bebas_Neue'] tracking-wide">Featured Work</h2>
                        <p className="text-slate-400 font-medium text-xs md:text-sm">A selection of my recent developments.</p>
                    </div>

                    {/* Container Proyek yang Bisa Di-scroll di HP */}
                    <div className="flex-1 overflow-y-auto overflow-x-hidden md:overflow-visible pr-2 md:pr-0 pb-4 md:pb-0 scrollbar-thin scrollbar-thumb-violet-500/50 scrollbar-track-transparent">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                            {portfolioData.projects.map((project) => (
                                <a 
                                    key={project.id}
                                    href={project.link}
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="bg-gradient-to-b from-[#111]/90 to-[#0a0a0a]/90 backdrop-blur-md p-3 md:p-4 rounded-3xl shadow-lg border border-slate-800/50 flex flex-col justify-between cursor-pointer group transform transition-all duration-300 hover:-translate-y-2 hover:shadow-violet-500/20 hover:border-violet-500/30"
                                >
                                    <div className="aspect-[16/9] md:aspect-[4/3] rounded-2xl mb-3 md:mb-5 flex items-center justify-center overflow-hidden relative transition-colors duration-500" style={{ backgroundColor: `${project.color}15` }}>
                                        <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-300"></div>
                                    </div>
                                    <div className="px-2 md:px-3 pb-1 md:pb-2">
                                        <div className="flex justify-between items-start mb-1 md:mb-2">
                                            <h3 className="text-base md:text-xl font-bold text-white group-hover:text-violet-400 transition-colors line-clamp-1 pr-2">{project.title}</h3>
                                            <ExternalLink className="w-3 h-3 md:w-4 md:h-4 text-slate-500 group-hover:text-violet-400 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                        </div>
                                        <p className="text-slate-400 font-medium text-[10px] md:text-xs lg:text-sm line-clamp-2 mb-2 md:mb-4 leading-relaxed">{project.description}</p>
                                        <div className="flex gap-1 md:gap-2 flex-wrap">
                                             {project.tags.map(tag => (
                                                <span key={tag} className="px-2 md:px-2.5 py-0.5 md:py-1 bg-slate-800/80 rounded-md text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-slate-300 border border-slate-700/50">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ----------------- HALAMAN 4: KONTAK (PAGE 4: CONTACT) ----------------- */}
            <div ref={contactRef} className="absolute top-0 left-0 w-screen h-screen flex items-center justify-center px-4 origin-center opacity-0 pointer-events-none">
                <div className="bg-[#111]/80 backdrop-blur-md text-white p-12 md:p-16 rounded-[3rem] shadow-2xl border border-slate-800 max-w-lg w-full text-center relative overflow-hidden pointer-events-auto">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600 rounded-full blur-[100px] opacity-20"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-10"></div>
                    
                    <span className="bg-white/5 text-slate-300 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-6 inline-block border border-white/10">Let's Talk</span>
                    
                    <h2 className="text-5xl md:text-6xl font-black mb-4 font-['Bebas_Neue'] tracking-wide">Start a Project?</h2>
                    <p className="text-slate-400 text-sm mb-10 font-medium max-w-sm mx-auto">
                        Interested in working together or just want to say hi? I'm always open to discussing new opportunities.
                    </p>
                    
                    <div className="flex flex-col items-center gap-6">
                        <a 
                            href={`mailto:${portfolioData.contact.email}`}
                            className="inline-flex items-center justify-center gap-3 bg-white text-slate-900 font-bold text-lg px-8 py-4 rounded-full hover:bg-slate-200 hover:scale-105 transition-all w-full shadow-xl"
                        >
                            <Mail className="w-5 h-5" /> {portfolioData.contact.email}
                        </a>
                        
                        <div className="flex justify-center gap-4 w-full relative z-50">
                            <a 
                                href={portfolioData.contact.github} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex-1 bg-white/5 border border-white/10 py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 transition-all text-sm font-bold text-slate-300 hover:text-white"
                            >
                                <GithubIcon className="w-5 h-5" /> GitHub
                            </a>
                            <a 
                                href={portfolioData.contact.linkedin} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex-1 bg-white/5 border border-white/10 py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-500/20 hover:border-blue-500/50 hover:-translate-y-1 transition-all text-sm font-bold text-slate-300 hover:text-blue-400"
                            >
                                <Linkedin className="w-5 h-5" /> LinkedIn
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
