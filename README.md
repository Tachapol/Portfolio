# Data Portfolio

A modern, responsive portfolio website for Data Engineers and Data Analysts built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional UI with gradient effects and animations
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Interactive Components**: Smooth scrolling, hover effects, and transitions
- **Project Showcase**: Display your data projects with technologies and links
- **Skills Section**: Visual representation of technical skills with progress bars
- **Contact Form**: Easy way for visitors to get in touch
- **SEO Optimized**: Meta tags and proper structure for better search engine visibility

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Deployment**: Vercel

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Update Personal Information

Edit the following files to customize your portfolio:

1. **Hero Section** (`components/Hero.tsx`):
   - Update your name
   - Change social media links
   - Modify the description

2. **About Section** (`components/About.tsx`):
   - Update your bio
   - Change statistics (years of experience, projects, etc.)

3. **Projects** (`data/projects.ts`):
   - Add your own projects
   - Update project descriptions, technologies, and links

4. **Skills** (`components/Skills.tsx`):
   - Add/remove skills and skill levels
   - Customize skill categories

5. **Contact** (`components/Contact.tsx`):
   - Update email and social media links

### Color Scheme

The default color scheme uses blue, purple, and pink gradients. To change:

- Edit `tailwind.config.ts` for custom colors
- Modify gradient classes in components (e.g., `from-blue-500 to-purple-600`)

## 📱 Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to deploy your site

### Option 2: Deploy via GitHub

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and configure settings
6. Click "Deploy"

### Environment Variables (Optional)

If you add any environment variables later, create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

## 📄 Project Structure

```
portfolio-data/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── About.tsx         # About section
│   ├── Contact.tsx       # Contact section
│   ├── Footer.tsx        # Footer
│   ├── Hero.tsx          # Hero section
│   ├── Navbar.tsx        # Navigation bar
│   ├── Projects.tsx      # Projects showcase
│   └── Skills.tsx        # Skills section
├── data/
│   └── projects.ts       # Project data
├── public/               # Static assets
├── next.config.mjs       # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## 🎯 Build for Production

```bash
npm run build
npm start
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

For support, email your.email@example.com or create an issue in the repository.

---

Built with ❤️ for Data Professionals
