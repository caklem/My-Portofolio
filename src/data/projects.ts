export interface ProjectDetail {
    slug: string;
    title: string;
    shortDescription: string;
    longDescription: string;
    type: string;
    duration: string;
    stack: string[];
    highlights: string[];
    liveUrl?: string;
    codeUrl?: string;
    image: string;
}

export const projects: ProjectDetail[] = [
    {
        slug: "sipark",
        title: "Sipark (Sistem Parkir)",
        shortDescription:
            "Sistem parkir terintegrasi untuk Hotel Golden Hill dengan booking slot dan dashboard operator real-time.",
        longDescription:
            "Sipark adalah website manajemen parkir untuk Hotel Golden Hill yang memudahkan reservasi slot parkir, mempercepat proses check-in/check-out tamu, serta membantu tim operasional memantau kapasitas parkir secara real-time. Sistem ini menggabungkan antarmuka pengguna yang sederhana dengan dashboard operator yang fokus pada efisiensi alur kerja.",
        type: "Full-Stack Development",
        duration: "3 months",
        stack: ["Laravel", "MySQL", "Bootstrap", "PayPal API"],
        highlights: [
            "Reservasi slot parkir online",
            "Dashboard operator real-time",
            "Integrasi pembayaran digital",
            "Optimasi utilisasi area parkir",
        ],
        liveUrl: "https://sipark.my.id/",
        codeUrl: "https://github.com/caklem/SIstem-Parkir-Skripsi.git",
        image: "/project/placeholder-ecommerce.png",
    },
    {
        slug: "berkah-cakra-solusindo",
        title: "Berkah Cakra Solusindo Company Profile",
        shortDescription:
            "Website company profile profesional untuk menampilkan layanan, profil perusahaan, dan kontak bisnis.",
        longDescription:
            "Project ini berfokus pada pembuatan website company profile yang modern, cepat, dan responsif untuk PT Berkah Cakra Solusindo. Tujuan utamanya adalah meningkatkan kredibilitas brand melalui tampilan yang rapi, struktur informasi yang jelas, dan pengalaman pengguna yang nyaman di perangkat mobile maupun desktop.",
        type: "Company Profile",
        duration: "2 months",
        stack: ["HTML5", "CSS3", "JavaScript", "Astro"],
        highlights: [
            "Desain profesional untuk kebutuhan B2B",
            "Struktur konten layanan yang jelas",
            "Navigasi ringan dan cepat",
            "Responsif di berbagai ukuran layar",
        ],
        liveUrl: "https://berkahcakrasolusindo.com/",
        codeUrl: "https://github.com/caklem/Company-profile.git",
        image: "/project/cakra.png",
    },
    {
        slug: "malang-holy-fun",
        title: "Malang Holy Fun Tourism Platform",
        shortDescription:
            "Platform wisata untuk menampilkan destinasi, paket perjalanan, dan informasi tempat wisata religi di Malang.",
        longDescription:
            "Malang Holy Fun adalah website pariwisata dengan fokus pada pengalaman eksplorasi destinasi secara visual. Website ini dirancang untuk memperlihatkan informasi tempat wisata, paket perjalanan, dan konten inspiratif dalam format yang mudah dipahami pengunjung.",
        type: "Tourism Website",
        duration: "3 months",
        stack: ["HTML5", "CSS3", "JavaScript", "Astro"],
        highlights: [
            "Katalog destinasi wisata interaktif",
            "Layout visual yang kuat untuk storytelling",
            "Konten paket wisata yang mudah dibaca",
            "Optimasi tampilan mobile",
        ],
        liveUrl: "https://caklem.github.io/Holy-fun/",
        codeUrl: "https://github.com/caklem/Holy-fun.git",
        image: "/project/Holy-fun.png",
    },
    {
        slug: "explore-indonesia",
        title: "Explore Indonesia",
        shortDescription:
            "Landing page wisata Indonesia dengan visual immersif, parallax header, dan CTA pemesanan.",
        longDescription:
            "Explore Indonesia adalah landing page bertema wisata yang menonjolkan kekayaan pulau-pulau Indonesia melalui visual besar, komposisi modern, dan alur narasi yang langsung mengarahkan pengguna ke call-to-action. Fokus utamanya adalah pengalaman first impression yang kuat tanpa mengorbankan performa.",
        type: "Tourism Website",
        duration: "3 months",
        stack: ["HTML5", "CSS3", "JavaScript", "Astro"],
        highlights: [
            "Hero section imersif dengan parallax",
            "Narasi visual yang terarah ke CTA",
            "Struktur konten sederhana dan fokus",
            "Performa halaman tetap terjaga",
        ],
        liveUrl: "https://explore-indonesia1.vercel.app/",
        codeUrl: "https://github.com/caklem/Explore-Indonesia1.git",
        image: "/project/Explore-Indonesia.png",
    },
    {
        slug: "kurnia-jaya-teknik",
        title: "Kurnia Jaya Teknik Company Profile",
        shortDescription:
            "Website company profile untuk perusahaan engineering industri dengan katalog layanan dan profil bisnis.",
        longDescription:
            "Website ini dibuat untuk PT Kurnia Jaya Teknik sebagai media presentasi profil perusahaan dan layanan engineering. Fokus implementasinya ada pada kejelasan informasi, visual yang profesional, dan kemudahan pengunjung dalam menghubungi perusahaan melalui integrasi kontak yang rapi.",
        type: "Company Profile",
        duration: "2 months",
        stack: ["HTML5", "CSS3", "JavaScript", "Next JS", "Jsonbin"],
        highlights: [
            "Informasi layanan tersusun sistematis",
            "Tampilan enterprise dan kredibel",
            "Integrasi kontak untuk lead generation",
            "Ramah mobile dan desktop",
        ],
        liveUrl: "https://kurniajayatek.com/",
        image: "/project/KJT.png",
    },
    {
        slug: "business-landing-page",
        title: "Business Landing Page",
        shortDescription:
            "Landing page bisnis berfokus konversi dengan animasi modern dan pendekatan mobile-first.",
        longDescription:
            "Project ini menonjolkan pendekatan conversion-oriented melalui copy yang ringkas, visual modern, dan alur CTA yang jelas. Dibangun dengan performa tinggi agar cocok untuk kampanye pemasaran digital dan kebutuhan validasi produk yang cepat.",
        type: "Landing Page",
        duration: "2 weeks",
        stack: ["Astro", "Tailwind CSS", "GSAP", "Netlify"],
        highlights: [
            "Fokus pada konversi dan CTA",
            "Animasi ringan untuk meningkatkan engagement",
            "Optimasi kecepatan halaman",
            "Struktur mobile-first",
        ],
        image: "/project/placeholder-crm.png",
    },
    {
        slug: "restful-api-gateway",
        title: "RESTful API Gateway",
        shortDescription:
            "API gateway scalable dengan autentikasi, rate limiting, dan dokumentasi endpoint.",
        longDescription:
            "RESTful API Gateway ini dikembangkan untuk menyatukan berbagai endpoint dalam satu pintu akses yang aman dan mudah dikelola. Fokus utama project ada pada keamanan autentikasi, kestabilan trafik melalui rate limiting, serta dokumentasi API yang memudahkan integrasi tim frontend maupun pihak ketiga.",
        type: "Backend Development",
        duration: "3 months",
        stack: ["Laravel", "JWT", "Swagger", "Docker"],
        highlights: [
            "Arsitektur endpoint yang terstruktur",
            "Autentikasi berbasis JWT",
            "Rate limiting untuk stabilitas trafik",
            "Dokumentasi API siap konsumsi developer",
        ],
        image: "/project/placeholder-ecommerce.png",
    },
];

export const projectMap = new Map(projects.map((project) => [project.slug, project]));
