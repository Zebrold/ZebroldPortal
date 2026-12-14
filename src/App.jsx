import { Suspense, lazy, useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { portals } from './routes.js';
import { useIsMobile } from './lib/useIsMobile.js';

const files = import.meta.glob('./pages/**/*.jsx');
const load = (portal, page, layout) => {
  const file = files[`./pages/${portal}/${page}.${layout}.jsx`];
  return file ? lazy(file) : null;
};

const home = {
  path: '/',
  portal: 'home',
  page: 'Home',
  title: 'Zebrold IHL portal',
  style: { desktop: 'home', mobile: 'app' },
};
const screens = [
  home,
  ...Object.entries(portals).flatMap(([portal, { pages }]) =>
    pages.map((page) => ({ ...page, portal, path: `/${portal}/${page.slug}` })),
  ),
].map((screen) => ({
  ...screen,
  Desktop: load(screen.portal, screen.page, 'desktop'),
  Mobile: load(screen.portal, screen.page, 'mobile'),
}));

function Screen({ screen }) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { title, portal, style = 'app', mobileOnly } = screen;
  const Page = isMobile ? screen.Mobile : screen.Desktop;

  useEffect(() => {
    document.title = portal === 'home' ? title : `${title} · Zebrold IHL`;
  }, [portal, title]);

  // The phone "All sections" menu has no desktop counterpart: the sidebar does that job there.
  if (!isMobile && mobileOnly) {
    const start = portals[portal].pages.find(({ slug }) => slug !== 'login' && slug !== 'menu');
    return <Navigate to={`/${portal}/${start.slug}`} replace />;
  }

  const layout = isMobile ? 'mobile' : 'desktop';
  return (
    <div className={`page-${typeof style === 'string' ? style : style[layout]}`}>
      <Page key={layout} navigate={navigate} />
    </div>
  );
}

function NotFound() {
  return (
    <main className="page-missing">
      <h1>Page not found</h1>
      <p>This address is not part of the Zebrold IHL portal.</p>
      <Link to="/">Go to portal home</Link>
    </main>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0); // back and forward keep their scroll position
  }, [pathname, navigationType]);

  return (
    <Suspense fallback={null}>
      <Routes>
        {screens.map((screen) => (
          <Route key={screen.path} path={screen.path} element={<Screen key={screen.path} screen={screen} />} />
        ))}
        {Object.keys(portals).map((portal) => (
          <Route key={portal} path={`/${portal}`} element={<Navigate to={`/${portal}/login`} replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
