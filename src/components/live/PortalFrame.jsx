// Puts a live page inside its portal's own frame: top bar, icon rail and sidebar on desktop; header and
// bottom tab bar on phones. Same look as the design pages.
import { Link } from 'react-router-dom';
import Icon from '../Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { useIsMobile } from '../../lib/useIsMobile.js';
import { useSession } from '../../lib/auth.js';
import { usePresenceStyles } from '../../lib/presence.js';
import { colors, initials } from './ui.jsx';
import * as Executive from '../shell/Executive.jsx';
import * as Employee from '../shell/Employee.jsx';
import * as Manager from '../shell/Manager.jsx';
import * as Careers from '../shell/Careers.jsx';
import * as HR from '../shell/HR.jsx';
import * as Finance from '../shell/Finance.jsx';
import * as IT from '../shell/IT.jsx';

const shells = { executive: Executive, employee: Employee, manager: Manager, careers: Careers, hr: HR, finance: Finance, it: IT };

export function PortalFrame({ portal, active, title, subtitle, icon = 'home', actions, children, wide }) {
  const isMobile = useIsMobile();
  const user = useSession();
  const v = usePresenceStyles();
  const { TopBar, Rail, Sidebar, TabBar } = shells[portal];

  if (isMobile) {
    return (
      <div
        className="page-live"
        style={{
          width: '100%',
          minHeight: '100dvh',
          overflowX: 'clip',
          display: 'flex',
          flexDirection: 'column',
          background: 'radial-gradient(760px 560px at 50% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: colors.text,
        }}
      >
        <header style={{ padding: '14px 16px 16px', color: '#FFFFFF' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link
              to={`/${portal}/menu`}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#FFFFFF' }}
            >
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '9px',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img src={media.zebroldLogo} alt="Zebrold logo" style={{ height: '20px', width: '30px', objectFit: 'contain' }} />
              </span>
              <span style={{ fontWeight: '800', fontSize: '18px' }}>Zebrold IHL</span>
            </Link>
            <span
              title={user?.name}
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                borderRadius: '9px',
                background: 'rgba(255,255,255,0.065)',
                color: colors.pink,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800',
                fontSize: '12px',
              }}
            >
              {initials(user?.name)}
              <span style={css(v.presenceDotM)} />
            </span>
          </div>
          <h1 style={{ fontSize: '21px', fontWeight: '800', margin: '14px 0 0', color: '#FFFFFF' }}>{title}</h1>
          {subtitle ? <div style={{ fontSize: '13px', color: colors.muted, marginTop: '4px' }}>{subtitle}</div> : null}
        </header>
        <main style={{ padding: '0 16px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0', flex: '1' }}>
          {actions ? <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>{actions}</div> : null}
          {children}
        </main>
        <TabBar active={active} />
      </div>
    );
  }

  return (
    <div
      className="page-live"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'radial-gradient(1500px 760px at 55% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
        fontFamily: 'Lato, system-ui, sans-serif',
        color: colors.text,
      }}
    >
      <TopBar active={active} />
      <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
        <Rail active={active} v={v} />
        <Sidebar active={active} v={v} />
        <div
          style={{
            flex: '999 1 560px',
            minWidth: '0',
            background: 'rgba(255,255,255,0.035)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '0 12px 12px 0',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'clip', // clip, not hidden, so sticky bars inside still stick
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 24px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <span
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '8px',
                background: colors.brand,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={icon} size={17} />
            </span>
            <span style={{ fontSize: '22px', fontWeight: '900' }}>{title}</span>
          </div>
          <main
            style={{
              padding: '24px 32px 40px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              maxWidth: wide ? 'none' : '1280px',
              width: '100%',
            }}
          >
            {subtitle || actions ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ fontSize: '14px', color: colors.muted, maxWidth: '720px', lineHeight: '1.5' }}>{subtitle}</div>
                {actions ? <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>{actions}</div> : null}
              </div>
            ) : null}
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
