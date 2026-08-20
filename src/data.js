import myPhoto from './foto/portofilio.png';

export const portfolioData = {
    hero: {
        name: "Shahrul Alfa Rizky", // GANTI INI: e.g., "Budi Santoso"
        title: "Mahasiswa Manajemen Informatika",
        university: "Universitas Negeri Surabaya",
        tagline: "Building digital experiences with modern web technologies."
    },
    about: {
        title: "About Me",
        description: "I am a passionate web developer focusing on frontend technologies, especially React and Three.js. I love creating interactive and visually appealing web applications.",
        photo: myPhoto, // Foto yang ditambahkan
        stats: [
            { label: "Projects", value: "3+" },
            { label: "Experience", value: "1 Yr" }
        ]
    },
    skills: {
        title: "Skills & Expertise",
        list: [
            "React.js", "Three.js", "Tailwind CSS", "Laravel", "MySQL", "Android Studio"
        ]
    },
    projects: [
        {
            id: 1,
            title: "FORMAT-R UNESA",
            description: "Website organisasi kemahasiswaan dengan fitur manajemen data dan informasi kepengurusan.",
            tags: ["Laravel", "Blade", "Tailwind"],
            color: "#f87171", // Red
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400&h=300", // GANTI INI dengan link gambar asli
            icon: "🌐",
            link: "#" // GANTI INI dengan link demo/repo
        },
        {
            id: 2,
            title: "Sistem Informasi Akademik",
            description: "Aplikasi manajemen data akademik sederhana menggunakan database MySQL dengan 5 tabel relasional.",
            tags: ["PHP", "MySQL", "HTML/CSS"],
            color: "#60a5fa", // Blue
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400&h=300", // GANTI INI dengan link gambar asli
            icon: "📊",
            link: "#" // GANTI INI dengan link demo/repo
        },
        {
            id: 3,
            title: "Consensius Controller",
            description: "Aplikasi virtual gamepad Android untuk mengontrol game atau perangkat lain via jaringan.",
            tags: ["Android", "Java", "Networking"],
            color: "#34d399", // Green
            image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=400&h=300", // GANTI INI dengan link gambar asli
            icon: "🎮",
            link: "#" // GANTI INI dengan link demo/repo
        }
    ],
    contact: {
        email: "syahrulalfarizky1@gmail.com", // GANTI INI
        github: "https://github.com/shahrulalfarizky", // GANTI INI
        linkedin: "https://linkedin.com/in/shahrulalfarizky" // GANTI INI
    }
};
