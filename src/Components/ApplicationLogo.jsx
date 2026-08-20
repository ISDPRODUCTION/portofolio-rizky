import { portfolioData } from '../data';

export default function ApplicationLogo() {
    // Ambil inisial dari nama pangguna (misal: "Shahrul Alfa Rizky" -> "SAR")
    const getInitials = () => {
        if (!portfolioData.hero.name) return "DEV";

        const nameWords = portfolioData.hero.name.trim().split(' ').filter(word => word.length > 0);
        
        // Jika hanya 1 kata, ambil 2 huruf pertama
        if (nameWords.length === 1) {
            return nameWords[0].substring(0, 2).toUpperCase();
        }
        
        // Jika >= 2 kata, ambil huruf pertama dari maksimal 3 kata pertama
        const initials = nameWords.slice(0, 3).map(word => word[0]).join('');
        return initials.toUpperCase();
    };

    return (
        <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 p-[2px]">
                <div className="w-full h-full bg-[#050505] rounded-[6px] md:rounded-[10px] flex items-center justify-center">
                    <span className="font-bold text-white text-xs md:text-base tracking-tighter">{getInitials()}</span>
                </div>
            </div>
            <div className="flex flex-col">
                <span className="text-white font-black leading-none tracking-tight text-sm md:text-base uppercase">{portfolioData.hero.name}</span>
                <span className="text-violet-400 text-[8px] md:text-[10px] font-bold uppercase tracking-widest leading-none mt-0.5">Developer</span>
            </div>
        </div>
    );
}