import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const routeSEO = {
  '/': {
    title: 'Shreya Goel — Software Developer',
    description: 'Portfolio of Shreya Goel — B.Tech CS student at JIIT building software that solves real problems.'
  },
  '/projects': {
    title: 'Projects — Shreya Goel',
    description: 'Explore projects by Shreya Goel: AI-powered fintech, agri-market platforms, health apps, and more.'
  }
};

export const useDocumentTitle = () => {
  const location = useLocation();

  useEffect(() => {
    const seo = routeSEO[location.pathname] || routeSEO['/'];
    document.title = seo.title;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = seo.description;
  }, [location]);
};
