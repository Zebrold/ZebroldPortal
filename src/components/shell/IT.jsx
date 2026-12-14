// Navigation shared by every it page. `active` is the page name from routes.js; `v` carries the presence dot.
import { Link } from 'react-router-dom';
import Icon from '../Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';

const railLinkActive = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4px',
  textDecoration: 'none',
  color: '#FFFFFF',
  fontSize: '11.5px',
  fontWeight: '700',
};
const railLink = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4px',
  textDecoration: 'none',
  color: '#FFFFFF',
  fontSize: '11.5px',
  fontWeight: '400',
};
const railTileActive = {
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255,255,255,0.2)',
};
const railTile = {
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'transparent',
};
const sideDiv = {
  fontSize: '13px',
  fontWeight: '700',
  color: '#E2C3C8',
  padding: '14px 10px 4px',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
};
const sideLinkActive = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '6px 10px',
  borderRadius: '7px',
  textDecoration: 'none',
  fontSize: '15px',
  background: 'rgba(255,255,255,0.26)',
  color: '#FFFFFF',
  fontWeight: '700',
};
const sideLink = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '6px 10px',
  borderRadius: '7px',
  textDecoration: 'none',
  fontSize: '15px',
  color: '#F3E3E6',
  fontWeight: '400',
};
const sideSpan = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
const sideLink2 = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '5px 10px',
  borderRadius: '7px',
  textDecoration: 'none',
  color: '#F3E3E6',
  fontSize: '15px',
};
const sideSpan2 = {
  position: 'relative',
  width: '22px',
  height: '22px',
  borderRadius: '6px',
  background: 'rgba(255,255,255,0.065)',
  color: '#F2B8C1',
  fontSize: '9px',
  fontWeight: '900',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};
const sideExternalLink = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '6px 10px',
  borderRadius: '9px',
  textDecoration: 'none',
  fontSize: '15px',
  color: '#F3E3E6',
  fontWeight: '500',
  cursor: 'pointer',
};
const sideSpan3 = {
  width: '34px',
  height: '26px',
  borderRadius: '7px',
  background: '#FFFFFF',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: 'none',
  overflow: 'hidden',
  boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
};
const sideImage = { width: '22px', height: '22px', objectFit: 'contain' };
const sideSpan4 = { marginLeft: 'auto', fontSize: '11px', opacity: '0.6' };
const tabLinkActive = {
  flex: '1',
  minWidth: '0',
  minHeight: '50px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2px',
  borderRadius: '999px',
  textDecoration: 'none',
  fontSize: '10.5px',
  fontWeight: '800',
  letterSpacing: '0.01em',
  color: '#FFFFFF',
  background: 'rgba(255,255,255,0.24)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
};
const tabLink = {
  flex: '1',
  minWidth: '0',
  minHeight: '50px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2px',
  borderRadius: '999px',
  textDecoration: 'none',
  fontSize: '10.5px',
  fontWeight: '600',
  letterSpacing: '0.01em',
  color: 'rgba(255,255,255,0.78)',
};

export function TopBar({ active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '8px 16px 8px 96px', color: '#F3E3E6' }}>
      <Link to="/it/dashboard" aria-label="Back" style={{ display: 'flex', padding: '4px' }}>
        <Icon name="arrow-left" />
      </Link>
      <span style={{ display: 'flex', padding: '4px' }}>
        <Icon name="arrow-right" />
      </span>
      <span style={{ display: 'flex', padding: '4px' }}>
        <Icon name="clock" />
      </span>
      <label
        style={{
          flex: '1',
          maxWidth: '900px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          height: '36px',
          padding: '0 14px',
          borderRadius: '8px',
          background: 'rgba(255,255,255,0.16)',
        }}
      >
        <Icon name="search" size={16} />
        <input
          aria-label="Search Zebrold IHL"
          placeholder="Search Zebrold IHL"
          style={{
            flex: '1',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: '#FFFFFF',
            font: '14px Lato, sans-serif',
          }}
        />
      </label>
      <span
        style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'rgba(255,255,255,0.065)',
          color: '#F2B8C1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '900',
          fontSize: '12px',
        }}
      >
        {['Assets', 'Dash', 'Tickets'].includes(active) ? 'SV' : 'SA'}
      </span>
      <span style={{ display: 'flex', padding: '4px' }}>
        <Icon name="help-circle" />
      </span>
    </div>
  );
}

export function Rail({ active, v }) {
  return (
    <nav
      aria-label="Workspace"
      style={{
        width: '84px',
        flex: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        padding: '4px 0 12px',
      }}
    >
      <Link
        to="/"
        aria-label="Zebrold IHL"
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '11px',
          background: 'rgba(255,255,255,0.065)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={media.zebroldLogo}
          alt="Zebrold logo"
          style={{ width: '34px', height: '22px', objectFit: 'contain' }}
        />
      </Link>
      <Link to="/it/dashboard" style={active === 'Dash' ? railLinkActive : railLink}>
        <span style={active === 'Dash' ? railTileActive : railTile}>
          <Icon name="home" />
        </span>
        Home
      </Link>
      <Link to="/it/tickets" style={active === 'Tickets' ? railLinkActive : railLink}>
        <span style={active === 'Tickets' ? railTileActive : railTile}>
          <Icon name="ticket" />
        </span>
        Tickets
      </Link>
      <Link to="/it/assets" style={active === 'Assets' ? railLinkActive : railLink}>
        <span style={active === 'Assets' ? railTileActive : railTile}>
          <Icon name="briefcase" />
        </span>
        Assets
      </Link>
      <Link to="/it/users" style={active === 'Users' ? railLinkActive : railLink}>
        <span style={active === 'Users' ? railTileActive : railTile}>
          <Icon name="people" />
        </span>
        Users
      </Link>
      <Link to="/it/permissions" style={active === 'Perms' ? railLinkActive : railLink}>
        <span style={active === 'Perms' ? railTileActive : railTile}>
          <Icon name="key" />
        </span>
        Access
      </Link>
      <Link to="/it/audit-logs" style={active === 'AuditLogs' ? railLinkActive : railLink}>
        <span style={active === 'AuditLogs' ? railTileActive : railTile}>
          <Icon name="log" />
        </span>
        Audit
      </Link>
      <span style={{ flex: '1' }} />
      <Link
        to="/it/permissions"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          textDecoration: 'none',
          color: '#FFFFFF',
          fontSize: '11.5px',
        }}
      >
        <span
          style={
            active === 'Perms'
              ? railTileActive
              : {
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }
          }
        >
          <Icon name="settings" />
        </span>
        Settings
      </Link>
      <span
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name="plus" size={18} />
      </span>
      <Link
        to="/it/login"
        aria-label="Sign out"
        style={{
          position: 'relative',
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: 'rgba(255,255,255,0.065)',
          color: '#F2B8C1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '900',
          fontSize: '13px',
          textDecoration: 'none',
        }}
      >
        SV
        <span style={css(v.presenceDot)} />
      </Link>
    </nav>
  );
}

export function Sidebar({ active, v }) {
  return (
    <aside
      style={{
        width: '300px',
        flex: 'none',
        background: 'rgba(123,45,54,0.30)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRight: 'none',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderRadius: '12px 0 0 12px',
        padding: '14px 10px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: '1px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px 12px' }}>
        <span style={{ fontSize: '20px', fontWeight: '900', color: '#FFFFFF' }}>
          Zebrold IHL <span style={{ fontSize: '14px' }}>▾</span>
        </span>
        <span style={{ display: 'flex', gap: '12px' }}>
          <Icon name="settings" size={18} />
          <Icon name="pencil" size={18} />
        </span>
      </div>
      <Link
        to="/it/permissions"
        title="Role and title are set by HR · access by executives"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px',
          margin: '-4px 2px 12px',
          borderRadius: '10px',
          background: 'rgba(255,255,255,0.12)',
          textDecoration: 'none',
          alignSelf: 'stretch',
        }}
      >
        <span
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.065)',
            color: '#F2B8C1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '900',
            fontSize: '13px',
            flex: 'none',
          }}
        >
          SV
        </span>
        <span style={{ flex: '1', minWidth: '0' }}>
          <span style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#FFFFFF', lineHeight: '1.25' }}>
            S. Varma
          </span>
          <span style={{ display: 'block', fontSize: '12.5px', color: '#F3E3E6', lineHeight: '1.3' }}>
            {'Head of IT & Systems'}
          </span>
        </span>
        <span
          style={{
            flex: 'none',
            fontSize: '10px',
            fontWeight: '900',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            padding: '4px 7px',
            borderRadius: '6px',
            background: 'rgba(255,255,255,0.065)',
            color: '#F2B8C1',
          }}
        >
          IT Admin
        </span>
      </Link>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          padding: '0 8px 12px',
          marginTop: '-6px',
          fontSize: '13px',
          color: '#F3E3E6',
        }}
      >
        <span style={css(v.presenceDotInline)} />
        <strong>{v.presenceText}</strong>
        <span style={{ opacity: '0.75' }}>· turns Away after 5 min idle</span>
      </div>
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          height: '36px',
          padding: '0 10px',
          border: '1px solid rgba(255,255,255,0.28)',
          borderRadius: '8px',
          margin: '0 2px 12px',
        }}
      >
        <Icon name="search" size={15} />
        <input
          aria-label="Find a page"
          placeholder="Find a page…"
          style={{
            flex: '1',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: '#FFFFFF',
            font: '14px Lato, sans-serif',
          }}
        />
      </label>
      <div style={sideDiv}>
        <Icon name="chevron-down" size={14} />
        {'IT & Systems'}
      </div>
      <Link to="/it/dashboard" style={active === 'Dash' ? sideLinkActive : sideLink}>
        <Icon name="home" size={17} />
        <span style={sideSpan}>IT Dashboard</span>
      </Link>
      <Link to="/it/database" style={active === 'Home' ? sideLinkActive : sideLink}>
        <Icon name="grid" size={17} />
        <span style={sideSpan}>Database Overview</span>
      </Link>
      <Link to="/it/tickets" style={active === 'Tickets' ? sideLinkActive : sideLink}>
        <Icon name="ticket" size={17} />
        <span style={sideSpan}>Helpdesk Tickets</span>
      </Link>
      <Link to="/it/assets" style={active === 'Assets' ? sideLinkActive : sideLink}>
        <Icon name="briefcase" size={17} />
        <span style={sideSpan}>{'Assets & Devices'}</span>
      </Link>
      <Link to="/it/users" style={active === 'Users' ? sideLinkActive : sideLink}>
        <Icon name="people" size={17} />
        <span style={sideSpan}>Unified User Directory</span>
      </Link>
      <Link to="/it/permissions" style={active === 'Perms' ? sideLinkActive : sideLink}>
        <Icon name="key" size={17} />
        <span style={sideSpan}>{'Permission & Scope Matrix'}</span>
      </Link>
      <Link to="/it/schemas" style={active === 'Schemas' ? sideLinkActive : sideLink}>
        <Icon name="grid" size={17} />
        <span style={sideSpan}>Shared Schemas</span>
      </Link>
      <Link to="/it/sync-rules" style={active === 'Rules' ? sideLinkActive : sideLink}>
        <Icon name="share" size={17} />
        <span style={sideSpan}>{'Handoff & Sync Rules'}</span>
      </Link>
      <Link to="/it/audit-logs" style={active === 'AuditLogs' ? sideLinkActive : sideLink}>
        <Icon name="log" size={17} />
        <span style={sideSpan}>Audit Logs</span>
      </Link>
      <div style={sideDiv}>
        <Icon name="chevron-down" size={14} />
        IT team
      </div>
      <Link to="/employee/chat" style={sideLink2}>
        <span style={sideSpan2}>
          SV
          <span
            style={{
              position: 'absolute',
              right: '-3px',
              bottom: '-3px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              border: '2px solid #C9475A',
              background: '#2BAC76',
            }}
          />
        </span>
        S. Varma
      </Link>
      <Link to="/employee/chat" style={sideLink2}>
        <span style={sideSpan2}>
          SA
          <span
            style={{
              position: 'absolute',
              right: '-3px',
              bottom: '-3px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              border: '2px solid #C9475A',
              background: '#2BAC76',
            }}
          />
        </span>
        System admin
      </Link>
      <Link to="/employee/chat" style={sideLink2}>
        <span style={sideSpan2}>
          NE
          <span
            style={{
              position: 'absolute',
              right: '-3px',
              bottom: '-3px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              border: '2px solid #C9475A',
              background: '#9A9A9A',
            }}
          />
        </span>
        Network engineer
      </Link>
      <div>
        <div style={sideDiv}>Quick links</div>
        <a href="https://meet.google.com/new" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan3}>
            <img src={media.googleMeetLogo} alt="Google Meet logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Google Meet</span>
          <span style={sideSpan4}>↗</span>
        </a>
        <a href="https://zoom.us/start/videomeeting" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan3}>
            <img src={media.zoomLogo} alt="Zoom logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Zoom</span>
          <span style={sideSpan4}>↗</span>
        </a>
        <a href="https://www.swiggy.com" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan3}>
            <img src={media.swiggyLogo} alt="Swiggy logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Order on Swiggy</span>
          <span style={sideSpan4}>↗</span>
        </a>
        <a href="https://www.zomato.com" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan3}>
            <img
              src={media.zomatoLogo}
              alt="Zomato logo"
              style={{ width: '34px', height: '34px', objectFit: 'cover' }}
            />
          </span>
          <span style={sideSpan}>Order on Zomato</span>
          <span style={sideSpan4}>↗</span>
        </a>
        <a href="https://www.zebrold.de" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan3}>
            <img
              src={media.zebroldIhlLogo}
              alt="Zebrold IHL logo"
              style={{ width: '24px', height: '24px', objectFit: 'contain' }}
            />
          </span>
          <span style={sideSpan}>Zebrold IHL website</span>
          <span style={sideSpan4}>↗</span>
        </a>
        <a href="https://www.linkedin.com/company/zebrold" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan3}>
            <img src={media.linkedinLogo} alt="LinkedIn logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Zebrold IHL on LinkedIn</span>
          <span style={sideSpan4}>↗</span>
        </a>
        <a
          href="data:text/plain;charset=utf-8,Zebrold%20IHL%20employee%20handbook%20and%20policies%20(demo%20copy)"
          download="Zebrold_Handbook.txt"
          style={sideExternalLink}
        >
          <span
            style={{
              width: '34px',
              height: '26px',
              borderRadius: '7px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.14)',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <Icon name="handbook" size={15} strokeWidth={2.1} />
          </span>
          <span style={sideSpan}>{'Policies & handbook'}</span>
          <span style={sideSpan4} />
        </a>
        <a href="mailto:it-helpdesk@zebrold.in?subject=Help%20request" style={sideExternalLink}>
          <span
            style={{
              width: '34px',
              height: '26px',
              borderRadius: '7px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.14)',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <Icon name="help" size={15} strokeWidth={2.1} />
          </span>
          <span style={sideSpan}>IT help desk</span>
          <span style={sideSpan4} />
        </a>
      </div>
      <div style={sideDiv}>More sections</div>
    </aside>
  );
}

export function TabBar({ active }) {
  return (
    <nav
      aria-label="Main"
      style={{
        marginTop: 'auto',
        position: 'sticky',
        bottom: '0',
        zIndex: '30',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 14px 20px',
        background: 'transparent',
      }}
    >
      <div
        style={{
          flex: '1',
          minWidth: '0',
          display: 'flex',
          alignItems: 'center',
          padding: '5px',
          borderRadius: '999px',
          background: 'rgba(123,45,54,0.64)',
          backdropFilter: 'blur(22px) saturate(170%)',
          WebkitBackdropFilter: 'blur(22px) saturate(170%)',
          border: '1px solid rgba(255,255,255,0.3)',
          boxShadow: '0 12px 32px rgba(59,17,23,0.30), inset 0 1px 0 rgba(255,255,255,0.28)',
        }}
      >
        <Link
          to="/it/dashboard"
          style={active === 'Dash' ? tabLinkActive : tabLink}
          aria-current={active === 'Dash' ? 'page' : undefined}
        >
          <Icon name="home" color={active === 'Dash' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Home</span>
        </Link>
        <Link
          to="/it/tickets"
          style={active === 'Tickets' ? tabLinkActive : tabLink}
          aria-current={active === 'Tickets' ? 'page' : undefined}
        >
          <Icon name="ticket" color={active === 'Tickets' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Tickets</span>
        </Link>
        <Link
          to="/it/assets"
          style={active === 'Assets' ? tabLinkActive : tabLink}
          aria-current={active === 'Assets' ? 'page' : undefined}
        >
          <Icon name="briefcase" color={active === 'Assets' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Assets</span>
        </Link>
        <Link
          to="/it/permissions"
          style={active === 'Perms' ? tabLinkActive : tabLink}
          aria-current={active === 'Perms' ? 'page' : undefined}
        >
          <Icon name="key" color={active === 'Perms' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Access</span>
        </Link>
        <Link
          to="/it/menu"
          aria-current={['Assets', 'Dash', 'Perms', 'Tickets'].includes(active) ? undefined : 'page'}
          style={['Assets', 'Dash', 'Perms', 'Tickets'].includes(active) ? tabLink : tabLinkActive}
        >
          <Icon
            name="more"
            color={['Assets', 'Dash', 'Perms', 'Tickets'].includes(active) ? 'rgba(255,255,255,0.78)' : undefined}
          />
          <span>More</span>
        </Link>
      </div>
      <Link
        to="/it/menu"
        aria-label="Search all sections"
        style={{
          width: '60px',
          height: '60px',
          flex: 'none',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          background: 'rgba(123,45,54,0.64)',
          backdropFilter: 'blur(22px) saturate(170%)',
          WebkitBackdropFilter: 'blur(22px) saturate(170%)',
          border: '1px solid rgba(255,255,255,0.3)',
          boxShadow: '0 12px 32px rgba(59,17,23,0.30), inset 0 1px 0 rgba(255,255,255,0.28)',
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      </Link>
    </nav>
  );
}
