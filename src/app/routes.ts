import { createBrowserRouter } from 'react-router';
import { HomePage } from './pages/home-page';
import { ExperiencePage } from './pages/experience-page';
import { ProjectsPage } from './pages/projects-page';
import { SkillsPage } from './pages/skills-page';
import { ContactPage } from './pages/contact-page';
import { Root } from './root';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'experience', Component: ExperiencePage },
      { path: 'projects', Component: ProjectsPage },
      { path: 'skills', Component: SkillsPage },
      { path: 'contact', Component: ContactPage },
    ],
  },
]);