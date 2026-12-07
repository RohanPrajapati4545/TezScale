// Shared lazy-import loaders and hover prefetch helper for instant route transitions
export const routeLoaders = {
  '/about': () => import('../pages/About'),
  '/services': () => import('../pages/ServicesPage'),
  '/services/:serviceSlug': () => import('../pages/ServiceDetailPage'),
  '/portfolio': () => import('../pages/PortfolioPage'),
  '/testimonials': () => import('../pages/TestimonialsPage'),
  '/contact': () => import('../pages/ContactPage'),
  '/team/:memberSlug': () => import('../pages/TeamMemberPage'),
  '/backoffice': () => import('../pages/Backoffice'),
};

const prefetchedPaths = new Set();

export const prefetchRoute = (path) => {
  if (!path || prefetchedPaths.has(path)) return;

  let loader = routeLoaders[path];
  if (!loader && path.startsWith('/services/')) {
    loader = routeLoaders['/services/:serviceSlug'];
  } else if (!loader && path.startsWith('/team/')) {
    loader = routeLoaders['/team/:memberSlug'];
  }

  if (loader) {
    prefetchedPaths.add(path);
    loader().catch(() => {
      prefetchedPaths.delete(path);
    });
  }
};
