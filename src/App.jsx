import { Suspense, lazy, useEffect, useState } from 'react';
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useNavigationType,
  useSearchParams,
} from 'react-router-dom';
import { portals } from './routes.js';
import { useIsMobile } from './lib/useIsMobile.js';
import { canOpen, isStaff, roles, safeReturnPath, signOut, startPage, useAuth, useSession } from './lib/auth.js';
import { usePresenceConnection } from './lib/presence.js';
import { CareerStepsProvider, useCareerPage } from './lib/careerSteps.jsx';

const files = import.meta.glob('./pages/**/*.jsx');
const load = (folder, page, layout) => {
  const file = files[`./pages/${folder}/${page}.${layout}.jsx`];
  return file ? lazy(file) : null;
};
const withLayouts = (screen, folder) => ({
  ...screen,
  Desktop: load(folder, screen.page, 'desktop'),
  Mobile: load(folder, screen.page, 'mobile'),
});

// Pages with real data (src/live). One lazy component per file, shared by every route that uses it.
const liveFiles = import.meta.glob('./live/*.jsx');
const liveCache = {};
const live = (name) => {
  const file = liveFiles[`./live/${name}.jsx`];
  if (!file) throw new Error(`No live page named ${name}`);
  return (liveCache[name] ??= lazy(file));
};
const Chat = live('Chat');
// The sign-in pages (src/auth): staff at /, candidates at /careers/login.
const StaffSignIn = lazy(() => import('./auth/StaffSignIn.jsx'));
const CareersAuth = lazy(() => import('./auth/CareersAuth.jsx'));
const Activate = lazy(() => import('./auth/AuthPages.jsx').then((m) => ({ default: m.Activate })));
const ResetPassword = lazy(() => import('./auth/AuthPages.jsx').then((m) => ({ default: m.ResetPassword })));
const Terms = lazy(() => import('./auth/Legal.jsx').then((m) => ({ default: m.Terms })));
const Security = lazy(() => import('./auth/Legal.jsx').then((m) => ({ default: m.Security })));

// Where someone who is not signed in goes: candidates' pages to the Careers sign-in, the rest to the staff one.
const signInFor = (portal) => (portal === 'careers' ? '/careers/login' : '/');
const portalScreens = Object.entries(portals).flatMap(([portal, { pages }]) =>
  pages.map((page) => ({
    ...(page.live ? page : withLayouts(page, portal)),
    portal,
    path: `/${portal}/${page.slug}`,
    Live: page.live ? live(page.live) : null,
  })),
);

const portalOf = (path) => path.split(/[/?#]/)[1];

function useTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

// Shows the desktop or phone layout of a screen, with the element defaults its `style` picks in global.css.
function Layout({ screen }) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const layout = isMobile ? 'mobile' : 'desktop';
  const Page = isMobile ? screen.Mobile : screen.Desktop;
  const { style = 'app' } = screen;
  return (
    <div className={`page-${typeof style === 'string' ? style : style[layout]}`}>
      <Page key={layout} navigate={navigate} />
    </div>
  );
}

// Design pages that are not connected to the database yet say so, so nobody takes their examples as real.
function SampleNote() {
  return (
    <div role="note" className="sample-note">
      <strong>Sample page.</strong> The names and figures here are examples from the design, not live data yet.
    </div>
  );
}

// The sign-in, create-account and activation pages. Anyone already signed in goes on to their own portal: to
// the page they first asked for if their role may open it, otherwise to their portal's start page.
function AuthScreen({ children }) {
  const session = useSession();
  const { state } = useLocation();
  if (session) {
    const wanted = safeReturnPath(state?.from);
    return <Navigate to={wanted && canOpen(session, portalOf(wanted)) ? wanted : startPage(session)} replace />;
  }
  return children;
}

// Every portal page: open only to a signed-in account whose role includes this portal.
function PortalScreen({ screen }) {
  const session = useSession();
  const isMobile = useIsMobile();
  const { pathname, search } = useLocation();
  const { title, portal, slug, mobileOnly, Live } = screen;
  const allowed = canOpen(session, portal);
  const step = useCareerPage(portal === 'careers' && allowed ? slug : null);
  useTitle(allowed ? `${title} · Zebrold IHL` : 'Zebrold IHL portal');

  if (!session) return <Navigate to={signInFor(portal)} replace state={{ from: pathname + search }} />;
  if (!allowed) return <NoAccess session={session} portal={portal} />;
  // A Careers page for a later hiring step opens once one of the candidate's applications gets there.
  if (step === 'wait') return <Splash />;
  if (step === 'closed') return <Navigate to="/careers/status" replace />;
  // The phone "All sections" menu has no desktop counterpart: the sidebar does that job there.
  if (!isMobile && mobileOnly) {
    const start = portals[portal].pages.find(({ slug }) => slug !== 'menu');
    return <Navigate to={`/${portal}/${start.slug}`} replace />;
  }
  if (Live) return <Live portal={portal} active={screen.page} title={title} {...screen.props} />;
  return (
    <>
      {mobileOnly ? null : <SampleNote />}
      <Layout screen={screen} />
    </>
  );
}

// Team chat belongs to every staff portal; it opens inside the person's own portal.
function ChatScreen() {
  const session = useSession();
  const { pathname, search } = useLocation();
  useTitle('Team chat · Zebrold IHL');
  if (!session) return <Navigate to="/" replace state={{ from: pathname + search }} />;
  if (!isStaff(session)) return <NoAccess session={session} portal="employee" />;
  return <Chat portal={roles[session.role].portals[0]} />;
}

function NoAccess({ session, portal }) {
  const { pathname, search } = useLocation();
  const name = portals[portal].name;
  // A candidate who was just hired is still on a Careers page when their account becomes an employee's.
  if (portal === 'careers' && isStaff(session)) {
    return (
      <main className="page-missing">
        <h1>Welcome to Zebrold IHL</h1>
        <p>
          Your account is now a {roles[session.role].label} account{session.employeeId ? ` (Employee ID ${session.employeeId})` : ''}. The
          Careers portal has closed for you and your own portal is ready.
        </p>
        <div className="page-missing-actions">
          <Link to={startPage(session)}>Open my portal</Link>
        </div>
      </main>
    );
  }
  return (
    <main className="page-missing">
      <h1>This page is not part of your portal</h1>
      <p>
        You are signed in as {session.name} ({roles[session.role].label}). {name} pages open only for {name} accounts.
      </p>
      <div className="page-missing-actions">
        <Link to={startPage(session)}>Go to my portal</Link>
        <Link to={`/logout?next=${encodeURIComponent(pathname + search)}`}>Sign in with another account</Link>
      </div>
    </main>
  );
}

// /logout ends the session and returns to the sign-in page (candidates to the Careers one); ?next= is where to go
// after signing in again.
function SignOut() {
  const session = useSession();
  const [params] = useSearchParams();
  const [wasCandidate] = useState(() => session?.role === 'candidate');
  useEffect(() => {
    signOut();
  }, []);
  if (session) return null;
  const next = safeReturnPath(params.get('next'));
  const careers = next ? portalOf(next) === 'careers' : wasCandidate;
  return <Navigate to={careers ? '/careers/login' : '/'} replace state={next ? { from: next } : null} />;
}

function NotFound() {
  useTitle('Page not found · Zebrold IHL');
  return (
    <main className="page-missing">
      <h1>Page not found</h1>
      <p>This address is not part of the Zebrold IHL portal.</p>
      <Link to="/">Go to the portal</Link>
    </main>
  );
}

function Splash() {
  return (
    <main className="page-missing" aria-busy="true">
      <p>Opening the Zebrold IHL portal…</p>
    </main>
  );
}

// Old chat addresses from before chat moved to /chat.
function ToChat() {
  const { search } = useLocation();
  return <Navigate to={`/chat${search}`} replace />;
}

export default function App() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const { status } = useAuth();
  usePresenceConnection();
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0); // back and forward keep their scroll position
  }, [pathname, navigationType]);

  // Wait until any saved session is restored, so a signed-in person is not sent to the sign-in page first.
  if (status === 'loading' && !pathname.endsWith('/reset-password')) return <Splash />;

  return (
    <Suspense fallback={<Splash />}>
      <CareerStepsProvider>
        <Routes>
          <Route path="/" element={<AuthScreen><StaffSignIn /></AuthScreen>} />
          <Route path="/careers/login" element={<AuthScreen><CareersAuth view="signin" /></AuthScreen>} />
          <Route path="/careers/register" element={<AuthScreen><CareersAuth view="register" /></AuthScreen>} />
          <Route path="/activate" element={<AuthScreen><Activate /></AuthScreen>} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/careers/reset-password" element={<ResetPassword careers />} />
          <Route path="/legal/terms" element={<Terms />} />
          <Route path="/legal/security" element={<Security />} />
          <Route path="/register" element={<Navigate to="/careers/register" replace />} />
          <Route path="/logout" element={<SignOut />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/chat" element={<ChatScreen />} />
          <Route path="/employee/chat" element={<ToChat />} />
          <Route path="/manager/chat" element={<ToChat />} />
          {portalScreens.map((screen) => (
            <Route key={screen.path} path={screen.path} element={<PortalScreen key={screen.path} screen={screen} />} />
          ))}
          {Object.keys(portals).flatMap((portal) =>
            portal === 'careers'
              ? [<Route key={portal} path="/careers" element={<Navigate to="/careers/login" replace />} />]
              : [
                  <Route key={portal} path={`/${portal}`} element={<Navigate to="/" replace />} />,
                  <Route key={`${portal}-login`} path={`/${portal}/login`} element={<Navigate to="/" replace />} />,
                ],
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CareerStepsProvider>
    </Suspense>
  );
}
