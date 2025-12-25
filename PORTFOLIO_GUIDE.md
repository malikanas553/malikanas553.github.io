# Portfolio Website Customization Guide

Welcome to your professional electrical engineering portfolio website! This guide will help you customize all the content to match your personal information, projects, and achievements.

## 🎯 Quick Start

All placeholder text is marked with square brackets `[like this]`. Simply search for `[` in your code editor to find all the places you need to update.

## 📁 File Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Navigation.tsx
│   ├── ProjectCard.tsx
│   └── SkillTag.tsx
├── sections/           # Main page sections
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── ElectricalProjects.tsx
│   ├── ProgrammingProjects.tsx
│   ├── Skills.tsx
│   ├── Extracurriculars.tsx
│   └── Contact.tsx
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## 🔧 Customization Instructions

### 1. Hero Section (`src/sections/Hero.tsx`)

**What to update:**
- Your full name
- Tagline (e.g., "Electrical Engineering Student | Embedded Systems & Python Developer")
- Professional summary (2-3 sentences)
- Location
- Resume link

**Example:**
```tsx
<h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
  Ahmed Hassan
</h1>
<p className="text-xl md:text-2xl text-blue-400 mb-6 font-semibold">
  Electrical Engineering Student | Embedded Systems & Python Developer
</p>
```

### 2. About Section (`src/sections/About.tsx`)

**What to update:**
- Your year (e.g., "third-year")
- University name
- Focus areas
- Current status and internship timeline
- What you're looking for in opportunities

Replace the placeholder photo with your own by either:
- Using an `<img>` tag instead of the User icon
- Keeping the icon for a professional, clean look

### 3. Electrical Engineering Projects (`src/sections/ElectricalProjects.tsx`)

**For each project, update:**
- `title`: Project name
- `overview`: 1-2 sentence description
- `tech`: Array of technologies used
- `highlights`: Array of key contributions and results
- `link`: External link (optional)
- `github`: GitHub repository link (optional)

**Example:**
```tsx
{
  title: "Three-Phase Inverter Design and Simulation",
  overview: "Designed and simulated a three-phase voltage source inverter for industrial motor drive applications using MATLAB and Simulink.",
  tech: ["MATLAB", "Simulink", "Power Electronics", "SPWM"],
  highlights: [
    "Designed complete inverter circuit with IGBT switches and gate drivers",
    "Implemented sinusoidal PWM control strategy achieving 95% efficiency",
    "Reduced total harmonic distortion to below 5% through filter optimization",
    "Validated design through extensive simulation and FFT analysis"
  ],
  link: "https://example.com/project-report.pdf",
  github: "https://github.com/yourusername/inverter-project"
}
```

**Add or remove projects** by adding/removing objects in the `projects` array.

### 4. Software & Programming Projects (`src/sections/ProgrammingProjects.tsx`)

Follow the same format as Electrical Projects. Focus on:
- Embedded systems projects
- Automation scripts
- Web applications
- Data analysis tools
- Any coding projects

### 5. Skills Section (`src/sections/Skills.tsx`)

Update the skills in each category:

```tsx
const skillCategories = [
  {
    title: "Electrical & Hardware",
    icon: <Cpu size={32} />,
    skills: [
      "Circuit Design",
      "PCB Layout",
      // Add your skills here
    ]
  },
  // ... other categories
];
```

### 6. Extracurriculars & Leadership (`src/sections/Extracurriculars.tsx`)

**For each activity, update:**
```tsx
{
  organization: "IEEE Student Branch",
  role: "Technical Team Lead",
  timeframe: "Sept 2023 - Present",
  achievements: [
    "Led team of 8 students in designing autonomous robot",
    "Organized workshop on PCB design attended by 50+ students"
  ]
}
```

**For certifications and achievements:**
Update the `certifications` array with your accomplishments.

### 7. Contact Section (`src/sections/Contact.tsx`)

**Update:**
- Email address
- LinkedIn URL
- GitHub URL
- Your name in the footer

**To make the contact form functional:**
The form currently shows an alert. To make it work:
1. Set up a backend API or use a service like Formspree, EmailJS, or Netlify Forms
2. Update the `handleSubmit` function to send data to your backend

### 8. Navigation (`src/components/Navigation.tsx`)

Update your name in the navigation bar:
```tsx
<button
  onClick={() => scrollToSection('home')}
  className="text-xl font-bold text-white hover:text-blue-400 transition-colors"
>
  Ahmed Hassan
</button>
```

### 9. Page Title (`index.html`)

Update the page title and meta tags:
```html
<title>Your Name - Electrical Engineering Portfolio</title>
```

## 🎨 Design Customization

### Colors

The site uses a professional blue/slate color scheme. To change colors:

**Primary accent color (blue):** Search for `blue-` classes
**Background colors:** Search for `slate-` classes

Common color classes:
- `bg-blue-600` - Primary button background
- `bg-slate-900` - Dark backgrounds
- `text-blue-400` - Accent text

### Fonts

The site uses Tailwind's default sans-serif font stack. To change:
1. Import your chosen font in `src/index.css`
2. Update `tailwind.config.js` to include the font

## 📦 Deployment

### Option 1: GitHub Pages

1. Push your code to GitHub
2. Go to Settings > Pages
3. Select your branch and save
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Option 2: Netlify

1. Create account at netlify.com
2. Connect your GitHub repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

### Option 3: Vercel

1. Create account at vercel.com
2. Import your repository
3. Vercel will auto-detect Vite and configure everything
4. Deploy!

## 🚀 Development

**Run locally:**
```bash
npm install
npm run dev
```

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

## ✅ Customization Checklist

- [ ] Update your name in Hero, Navigation, and Contact footer
- [ ] Add your tagline and bio
- [ ] Replace all project placeholders with real projects
- [ ] Update skills in all three categories
- [ ] Add your extracurricular activities
- [ ] Update contact information (email, LinkedIn, GitHub)
- [ ] Add your resume link
- [ ] Update page title in index.html
- [ ] Replace profile placeholder (optional)
- [ ] Test all navigation links
- [ ] Test responsive design on mobile
- [ ] Build and deploy!

## 💡 Tips

1. **Keep it concise:** Recruiters scan quickly. Use bullet points and clear language.
2. **Quantify results:** Include numbers, percentages, and measurable outcomes.
3. **Use real links:** Replace all `#` placeholders with actual URLs.
4. **Professional email:** Use a professional email address.
5. **Update regularly:** Keep your projects and skills current.
6. **Proofread:** Check for typos and grammar errors.

## 🐛 Troubleshooting

**Site not loading?**
- Check browser console for errors
- Ensure all imports are correct
- Run `npm install` to ensure dependencies are installed

**Styling looks broken?**
- Verify Tailwind CSS is working
- Check that `index.css` is imported in `main.tsx`
- Clear browser cache and rebuild

**Contact form not working?**
- The form currently just shows an alert
- Integrate with a backend or service like Formspree to make it functional

## 📞 Need Help?

If you encounter issues:
1. Check the browser console for errors
2. Verify all file paths are correct
3. Ensure all placeholder text has been replaced
4. Try rebuilding the project

Good luck with your portfolio! 🎉
