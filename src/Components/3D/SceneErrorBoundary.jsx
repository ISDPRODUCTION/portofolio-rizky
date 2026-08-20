import React from 'react';

export default class SceneErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        // Memperbarui state sehingga render berikutnya menunjukkan UI fallback.
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        // Anda juga bisa mencatat error ke layanan pelaporan error di sini
        console.error("WebGL 3D Scene Error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            // Anda bisa merender UI fallback kustom apa pun
            return (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#050505] text-white p-8">
                    <div className="text-center max-w-lg">
                        <div className="w-16 h-16 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                            !
                        </div>
                        <h2 className="text-2xl font-bold mb-3">Ops, Kanvas 3D Gagal Dimuat</h2>
                        <p className="text-slate-400 mb-6">
                            Sepertinya perangkat atau browser Anda mengalami kendala saat merender elemen WebGL (Three.js).
                            Anda tetap dapat mengakses informasi portofolio saya melalui tautan alternatif.
                        </p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-slate-200 transition-colors"
                        >
                            Muat Ulang Halaman
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children; 
    }
}
