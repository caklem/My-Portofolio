# 🌟 Portfolio Website

Portfolio website modern dan responsif yang dibangun dengan Astro.js. Website ini menampilkan profil profesional, keahlian, proyek, dan informasi kontak dengan desain yang elegan dan interaktif.

## ✨ Fitur

- **Design Modern**: UI/UX yang clean dan profesional
- **Fully Responsive**: Tampilan optimal di semua perangkat
- **Interactive Animations**: Smooth scrolling dan animasi yang menarik
- **Performance Optimized**: Fast loading dengan Astro.js
- **SEO Friendly**: Optimized untuk mesin pencari
- **Dark/Light Theme Ready**: Siap untuk implementasi theme switcher

## 🛠️ Teknologi

- **Framework**: [Astro.js](https://astro.build/)
- **Styling**: CSS3 dengan custom properties
- **Icons**: Emoji untuk konsistensi cross-platform
- **Typography**: Inter font family
- **Animations**: CSS animations & transitions

## 📱 Sections

1. **Hero Section**: Introduction dengan animasi menarik
2. **About Section**: Profil personal dengan statistik
3. **Skills Section**: Keahlian teknis dengan progress bars
4. **Projects Section**: Portfolio proyek dengan preview
5. **Contact Section**: Form kontak dan informasi
6. **Footer**: Links dan social media

## 🚀 Quick Start

### Prerequisites

- Node.js 16.x atau lebih tinggi
- npm atau yarn

### Installation

1. Clone repository atau extract files
```bash
cd planetary-parallax
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open browser dan kunjungi `http://localhost:4321` (atau port yang tersedia)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
planetary-parallax/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.astro    # Navigation header
│   │   ├── Hero.astro      # Hero section
│   │   ├── About.astro     # About section
│   │   ├── Skills.astro    # Skills section
│   │   ├── Projects.astro  # Projects showcase
│   │   ├── Contact.astro   # Contact form
│   │   └── Footer.astro    # Footer section
│   ├── layouts/
│   │   └── Layout.astro    # Main layout template
│   └── pages/
│       └── index.astro     # Home page
├── public/                 # Static assets
├── astro.config.mjs       # Astro configuration
├── package.json           # Dependencies
├── tsconfig.json         # TypeScript config
└── README.md             # Project documentation
```

## 🎨 Customization

### Personal Information

Edit komponen-komponen berikut untuk menyesuaikan dengan informasi Anda:

1. **Hero.astro**: Nama dan deskripsi profil
2. **About.astro**: Cerita personal dan statistik
3. **Skills.astro**: Keahlian dan tingkat kemampuan
4. **Projects.astro**: Portfolio proyek Anda
5. **Contact.astro**: Informasi kontak dan social media

### Colors & Theme

Modifikasi CSS custom properties di `Layout.astro`:

```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-color: #333;
  --text-secondary: #666;
  --background: #ffffff;
  --surface: #f8fafc;
}
```

### Adding New Sections

1. Buat komponen baru di `src/components/`
2. Import dan tambahkan ke `src/pages/index.astro`
3. Update navigation di `Header.astro`

## 🔧 Development Tips

### Adding Interactive Features

- Gunakan `<script>` tags di komponen untuk JavaScript functionality
- TypeScript support built-in untuk type safety
- Intersection Observer untuk scroll animations

### Performance Optimization

- Astro automatically optimizes JavaScript bundles
- Use `client:` directives untuk hydration control
- Optimize images dengan Astro's built-in image optimization

### SEO Enhancement

- Update meta tags di `Layout.astro`
- Add structured data untuk rich snippets
- Optimize page titles dan descriptions

## 📞 Contact Form Integration

Form kontak saat ini menggunakan simulasi. Untuk implementasi nyata:

### Option 1: Netlify Forms
```html
<form name="contact" method="POST" data-netlify="true">
```

### Option 2: Formspree
```html
<form action="https://formspree.io/f/your-form-id" method="POST">
```

### Option 3: EmailJS
Integrate EmailJS untuk client-side email sending.

## 🌐 Deployment

### Netlify
1. Connect repository ke Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel
1. Import project ke Vercel
2. Framework preset: Astro
3. Deploy automatically

### GitHub Pages
```bash
npm run build
# Upload dist/ folder ke gh-pages branch
```

## 🤝 Contributing

1. Fork the project
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Astro.js](https://astro.build/) - Modern web framework
- [Inter Font](https://rsms.me/inter/) - Beautiful typography
- Design inspiration dari berbagai portfolio modern

---

**Happy Coding!** 🚀

Jika Anda menemukan bug atau memiliki saran, silakan buat issue atau contact langsung.
