import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { Language } from './data/portfolioData';

export function App() {
  const [lang, setLang] = useState<Language>('es');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  return (
    <div className="min-h-screen bg-surface-950 font-sans text-slate-100">
      <Navbar lang={lang} onToggleLang={toggleLanguage} />
      <main>
        <Hero lang={lang} />
        <AboutSection lang={lang} />
        <TechStackSection lang={lang} />
        <ExperienceSection lang={lang} />
        <ProjectsSection lang={lang} />
        <CredentialsSection lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}

export default App;
