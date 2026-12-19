import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SpaceHeroCanvas } from './components/SpaceHeroCanvas';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary route pages for optimal initial bundle performance
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const SkillsPage = lazy(() =>
  import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const ResearchPage = lazy(() =>
  import('./pages/ResearchPage').then((m) => ({ default: m.ResearchPage }))
);
const ResearchDetailPage = lazy(() =>
  import('./pages/ResearchDetailPage').then((m) => ({ default: m.ResearchDetailPage }))
);
const ExperiencePage = lazy(() =>
  import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const EducationPage = lazy(() =>
  import('./pages/EducationPage').then((m) => ({ default: m.EducationPage }))
);
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ResumeModal = lazy(() =>
  import('./components/PortfolioModals').then((m) => ({ default: m.ResumeModal }))
);
const QuickJumpModal = lazy(() =>
  import('./components/PortfolioModals').then((m) => ({ default: m.QuickJumpModal }))
);

const ROUTE_TITLES: Record<string, string> = {
  '/': 'KUSHITHA. — Aragonda Kushitha | AI & Full-Stack Developer',
  '/about': 'About — KUSHITHA.',
  '/skills': 'Skills — KUSHITHA.',
  '/projects': 'Projects — KUSHITHA.',
  '/research': 'Research & Innovation — KUSHITHA.',
  '/experience': 'Experience & Leadership — KUSHITHA.',
  '/education': 'Education — KUSHITHA.',
  '/achievements': 'Achievements & Certifications — KUSHITHA.',
  '/contact': 'Contact — KUSHITHA.',
};

function RouteShell() {
  const location = useLocation();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);
  const [isOrbitPaused, setIsOrbitPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const primaryTagRef = useRef<HTMLButtonElement | null>(null);
  const secondaryTagRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 24) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickJumpOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll to top & update page SEO title on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScrollProgress(0);
    const exactTitle = ROUTE_TITLES[location.pathname];
    if (exactTitle) {
      document.title = exactTitle;
    } else if (location.pathname.startsWith('/projects/')) {
      document.title = 'Project Dossier — KUSHITHA.';
    } else if (location.pathname.startsWith('/research/')) {
      document.title = 'Research Publication — KUSHITHA.';
    }
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <div className="relative min-h-screen text-[#E6EBF2] flex flex-col">
      {/* Subtle Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#96caf5] via-[#C6DDD0] to-[#9ad8aa] transition-transform duration-75"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: scrollProgress > 0.01 ? 0.9 : 0,
          }}
        />
      </div>

      {/* Persistent Full-Viewport Cosmic Starfield & Sun-Centered 3D Solar System */}
      <SpaceHeroCanvas
        routePath={location.pathname}
        isPaused={isOrbitPaused}
        reducedMotion={reducedMotion}
        activeProjectIndex={featuredIndex}
        primaryTagRef={primaryTagRef}
        secondaryTagRef={secondaryTagRef}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-[#05070C] focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenQuickJump={() => setQuickJumpOpen(true)}
        isOrbitPaused={isOrbitPaused}
        onToggleOrbit={() => setIsOrbitPaused((p) => !p)}
      />

      <main id="main-content" className="relative z-10 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
          >
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center font-mono text-xs text-slate-400">
                  Loading...
                </div>
              }
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <HomePage
                      isOrbitPaused={isOrbitPaused}
                      onToggleOrbit={() => setIsOrbitPaused((p) => !p)}
                      featuredIndex={featuredIndex}
                      onChangeFeaturedIndex={setFeaturedIndex}
                      primaryTagRef={primaryTagRef}
                      secondaryTagRef={secondaryTagRef}
                      onOpenResume={() => setResumeOpen(true)}
                    />
                  }
                />
                <Route
                  path="/about"
                  element={<AboutPage onOpenResume={() => setResumeOpen(true)} />}
                />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/research/:researchId" element={<ResearchDetailPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/education" element={<EducationPage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
                <Route
                  path="/contact"
                  element={<ContactPage onOpenResume={() => setResumeOpen(true)} />}
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer on Secondary Pages */}
      {!isHome && <Footer />}

      <Suspense fallback={null}>
        {resumeOpen && (
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        )}
        {quickJumpOpen && (
          <QuickJumpModal
            open={quickJumpOpen}
            onClose={() => setQuickJumpOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteShell />
    </BrowserRouter>
  );
}
