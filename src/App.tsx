import type {ComponentType} from 'react';
import {LazyMotion, MotionConfig, domAnimation} from 'motion/react';
import HomePage from './pages/HomePage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ContactPage from './pages/ContactPage.tsx';
import WorksPage from './pages/WorksPage.tsx';
import ServiceGroupPage from './pages/ServiceGroupPage.tsx';

interface PageProps {
  group?: string;
}

// Every HTML page names its page in <body data-page="..."> (and a service page its group in data-group)
const pages: Record<string, ComponentType<PageProps>> = {
  home: HomePage,
  about: AboutPage,
  works: WorksPage,
  contact: ContactPage,
  service: ServiceGroupPage,
};

// Used by the browser (main.tsx) and by the build, which renders every page once to HTML (entry-server.tsx).
// reducedMotion="user" makes the animations follow the visitor's "reduce motion" setting.
// LazyMotion with the lighter `m` components keeps the animation code to what the site needs (strict: using `motion` by mistake throws).
export default function App({page, group}: {page: string; group?: string}) {
  const Page = pages[page] ?? HomePage;

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Page group={group} />
      </LazyMotion>
    </MotionConfig>
  );
}
