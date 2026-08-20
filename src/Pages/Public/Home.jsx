import { Head, Link } from '@inertiajs/react';
import { useEffect, useRef, useState, useMemo } from 'react';
import { DEPARTEMEN_BADGE_CLASSES } from '@/constants/departemen';

const PARTICLE_COUNT = 60;

function useParticles() {
    return useMemo(() => {
        return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 0.5 + 0.1,
            delay: Math.random() * 5,
            opacity: Math.random() * 0.3 + 0.1,
        }));
    }, []);
}

function ParticleBackground() {
    const particles = useParticles();
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-5">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="absolute rounded-full bg-sky-500/20 animate-float"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${8 + p.speed * 5}s`,
                        opacity: p.opacity,
                    }}
                />
            ))}
        </div>
    );
}

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled ? 'bg-gray-950/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-sky-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/25">
                            <span className="text-sm font-bold text-white">ISD</span>
                        </div>
                        <span className="font-bold text-white text-lg">isd.production</span>
                    </div>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#visi-misi" className="text-gray-300 hover:text-white transition-colors text-sm">Visi & Misi</a>
                        <a href="#struktur" className="text-gray-300 hover:text-white transition-colors text-sm">Struktur</a>
                        <a href="#proker" className="text-gray-300 hover:text-white transition-colors text-sm">Program Kerja</a>
                        <a href="#galeri" className="text-gray-300 hover:text-white transition-colors text-sm">Galeri</a>
                        <Link
                            href="/admin"
                            className="px-5 py-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-xl text-sm font-medium hover:from-sky-400 hover:to-blue-500 transition-all duration-200 shadow-lg shadow-sky-500/25"
                        >
                            Admin
                        </Link>
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden text-white p-2"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile menu */}
                {mobileOpen && (
                    <div className="md:hidden pb-4 space-y-2">
                        <a href="#visi-misi" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-gray-300 hover:text-white transition-colors">Visi & Misi</a>
                        <a href="#struktur" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-gray-300 hover:text-white transition-colors">Struktur</a>
                        <a href="#proker" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-gray-300 hover:text-white transition-colors">Program Kerja</a>
                        <a href="#galeri" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-gray-300 hover:text-white transition-colors">Galeri</a>
                        <Link href="/admin" className="block px-4 py-2 text-sky-400 font-medium">Admin →</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

function HeroSection({ kabinet }) {
    const canvasRef = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;
        const particles = Array.from({ length: 80 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 0.5,
        }));

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => {
                p.x += p.vx + (mousePos.current.x - canvas.width / 2) * 0.0001;
                p.y += p.vy + (mousePos.current.y - canvas.height / 2) * 0.0001;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(14, 165, 233, 0.15)';
                ctx.fill();
            });
            animId = requestAnimationFrame(animate);
        };
        animate();

        const onMouse = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', onMouse);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouse);
        };
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-b from-sky-950/20 via-transparent to-gray-950" />

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-500/10 border border-sky-500/20 rounded-full text-sky-300 text-sm mb-6">
                    <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
                    {kabinet ? kabinet.nama_kabinet : 'Ikatan Senat Daerah'}
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
                    Membangun
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-violet-400">
                        Sinergi Digital
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Platform resmi Ikatan Senat Daerah — wadah aspirasi, kolaborasi, dan inovasi
                    untuk membangun masa depan yang lebih baik.
                </p>

                <div className="flex flex-wrap gap-4 justify-center">
                    <a
                        href="#visi-misi"
                        className="px-8 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-xl font-semibold hover:from-sky-400 hover:to-blue-500 transition-all duration-200 shadow-lg shadow-sky-500/30"
                    >
                        Jelajahi
                    </a>
                    <a
                        href="#struktur"
                        className="px-8 py-3.5 bg-white/10 text-gray-200 rounded-xl font-semibold hover:bg-white/20 transition-all duration-200 border border-white/10"
                    >
                        Struktur Organisasi
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
}

function VisiMisiSection() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.2 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="visi-misi" ref={sectionRef} className="relative py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Visi &amp; Misi</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Landasan perjuangan dan tujuan utama Ikatan Senat Daerah
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className={`bg-gradient-to-br from-sky-500/10 to-blue-600/5 backdrop-blur-sm rounded-2xl border border-sky-500/20 p-8 md:p-10 transition-all duration-1000 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <div className="w-14 h-14 bg-gradient-to-br from-sky-400 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Visi</h3>
                        <p className="text-gray-300 leading-relaxed text-lg">
                            Mewujudkan Ikatan Senat Daerah sebagai wadah yang solid, progresif, dan inovatif
                            dalam mengembangkan potensi mahasiswa serta berkontribusi nyata bagi masyarakat.
                        </p>
                    </div>

                    <div className={`bg-gradient-to-br from-violet-500/10 to-purple-600/5 backdrop-blur-sm rounded-2xl border border-violet-500/20 p-8 md:p-10 transition-all duration-1000 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <div className="w-14 h-14 bg-gradient-to-br from-violet-400 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Misi</h3>
                        <ul className="space-y-3 text-gray-300">
                            {[
                                'Memperkuat solidaritas dan kekeluargaan antar anggota ISD',
                                'Mengembangkan potensi akademik dan non-akademik mahasiswa',
                                'Menjalin kerjasama dengan berbagai pihak untuk kemajuan organisasi',
                                'Melaksanakan program kerja yang bermanfaat bagi masyarakat',
                                'Mengoptimalkan teknologi digital untuk transparansi dan efektivitas organisasi',
                            ].map((misi, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-2 flex-shrink-0" />
                                    <span>{misi}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

function StrukturSection({ anggota }) {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [activeDept, setActiveDept] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const departemenList = [...new Set(anggota.map((a) => a.departemen).filter(Boolean))];
    const filteredAnggota = activeDept
        ? anggota.filter((a) => a.departemen === activeDept)
        : anggota;

    return (
        <section id="struktur" ref={sectionRef} className="relative py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Struktur Organisasi</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Pengurus Ikatan Senat Daerah periode aktif
                    </p>
                </div>

                {/* Department filter */}
                <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-1000 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <button
                        onClick={() => setActiveDept(null)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                            !activeDept
                                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                                : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                        }`}
                    >
                        Semua
                    </button>
                    {departemenList.map((dept) => (
                        <button
                            key={dept}
                            onClick={() => setActiveDept(dept)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                                activeDept === dept
                                    ? `${DEPARTEMEN_BADGE_CLASSES[dept] || 'bg-sky-500/20 text-sky-300'} border border-white/20`
                                    : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                            }`}
                        >
                            {dept}
                        </button>
                    ))}
                </div>

                {/* Anggota grid */}
                <div className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {filteredAnggota.map((a, i) => (
                        <div
                            key={a.id}
                            className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:bg-white/10 hover:border-sky-500/30 transition-all duration-300"
                            style={{ animationDelay: `${i * 50}ms` }}
                        >
                            {/* Avatar */}
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center mb-4 mx-auto shadow-lg">
                                <span className="text-xl font-bold text-white">
                                    {a.nama.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                                </span>
                            </div>
                            <h3 className="text-white font-semibold text-center">{a.nama}</h3>
                            <p className="text-gray-400 text-sm text-center">{a.jabatan}</p>
                            {a.departemen && (
                                <div className="flex justify-center mt-3">
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${DEPARTEMEN_BADGE_CLASSES[a.departemen] || 'bg-gray-600 text-gray-200'}`}>
                                        {a.departemen}
                                    </span>
                                </div>
                            )}
                            {a.bio && (
                                <p className="text-gray-500 text-xs text-center mt-3 line-clamp-2">{a.bio}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProkerSection({ prokers }) {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const statusColor = {
        terlaksana: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', dot: 'bg-emerald-400' },
        berlangsung: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', dot: 'bg-blue-400' },
        tertunda: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', dot: 'bg-amber-400' },
        dibatalkan: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', dot: 'bg-red-400' },
    };

    return (
        <section id="proker" ref={sectionRef} className="relative py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Program Kerja</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Program kerja unggulan ISD yang telah, sedang, dan akan dilaksanakan
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {prokers.map((p, i) => {
                        const sc = statusColor[p.status] || statusColor.tertunda;
                        return (
                            <div
                                key={p.id}
                                className={`group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-sky-500/30 transition-all duration-500 delay-${i * 100} ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-white font-semibold text-lg">{p.nama_proker}</h3>
                                    <span className={`px-3 py-0.5 rounded-full text-xs font-medium ${sc.bg} ${sc.text} ${sc.border} border whitespace-nowrap ml-3`}>
                                        <span className={`w-1.5 h-1.5 ${sc.dot} rounded-full inline-block mr-1.5`} />
                                        {p.status}
                                    </span>
                                </div>
                                <p className="text-gray-400 text-sm leading-relaxed">{p.deskripsi}</p>
                                {p.prioritas && (
                                    <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                                        <span>Prioritas: {p.prioritas}</span>
                                        {p.penanggung_jawab && (
                                            <>
                                                <span className="text-gray-600">•</span>
                                                <span>PJ: {p.penanggung_jawab}</span>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function GaleriSection({ dokumentasis }) {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="galeri" ref={sectionRef} className="relative py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`text-center mb-16 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Galeri Kegiatan</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Dokumentasi momen-momen berharga kegiatan ISD
                    </p>
                </div>

                {dokumentasis.length === 0 ? (
                    <div className={`text-center py-16 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 transition-all duration-1000 delay-200 ${visible ? 'opacity-100' : 'opacity-0'}`}>
                        <p className="text-gray-500">Belum ada dokumentasi.</p>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dokumentasis.map((d, i) => (
                            <div
                                key={d.id}
                                className={`group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden hover:border-sky-500/30 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                                style={{ transitionDelay: `${i * 100}ms` }}
                            >
                                <div className="aspect-video bg-gradient-to-br from-gray-800/50 to-gray-900/50 flex items-center justify-center">
                                    <span className="text-5xl opacity-40 group-hover:opacity-60 transition-opacity">
                                        {d.tipe_media === 'video' ? '🎬' : '📸'}
                                    </span>
                                </div>
                                <div className="p-4">
                                    <h3 className="text-white font-medium">{d.judul}</h3>
                                    {d.deskripsi && (
                                        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{d.deskripsi}</p>
                                    )}
                                    {d.tanggal && (
                                        <p className="text-gray-600 text-xs mt-2">{d.tanggal}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="border-t border-white/5 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-sky-400 to-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-bold text-white">ISD</span>
                        </div>
                        <span className="text-gray-400 text-sm">isd.production</span>
                    </div>
                    <p className="text-gray-600 text-sm">
                        © {new Date().getFullYear()} Ikatan Senat Daerah. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default function Home({ kabinet, anggota, prokers, dokumentasis }) {
    return (
        <>
            <Head title="ISD - Ikatan Senat Daerah" />

            <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
                <ParticleBackground />
                <Navbar />
                <HeroSection kabinet={kabinet} />
                <VisiMisiSection />
                <StrukturSection anggota={anggota} />
                <ProkerSection prokers={prokers} />
                <GaleriSection dokumentasis={dokumentasis} />
                <Footer />
            </div>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    33% { transform: translateY(-20px) translateX(10px); }
                    66% { transform: translateY(10px) translateX(-10px); }
                }
                .animate-float {
                    animation: float linear infinite;
                }
            `}</style>
        </>
    );
}
