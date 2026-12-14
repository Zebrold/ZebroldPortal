// Navigation shared by every executive page. `active` is the page name from routes.js; `v` carries the presence dot.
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

export function TopBar() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '8px 16px 8px 96px', color: '#F3E3E6' }}>
      <Link to="/executive/dashboard" aria-label="Back" style={{ display: 'flex', padding: '4px' }}>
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
        HS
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
      <Link to="/executive/dashboard" style={active === 'Exec' ? railLinkActive : railLink}>
        <span style={active === 'Exec' ? railTileActive : railTile}>
          <Icon name="trend" />
        </span>
        Home
      </Link>
      <Link to="/executive/departments" style={active === 'Departments' ? railLinkActive : railLink}>
        <span style={active === 'Departments' ? railTileActive : railTile}>
          <Icon name="people" />
        </span>
        Depts
      </Link>
      <Link to="/executive/team-roster" style={active === 'TeamRoster' ? railLinkActive : railLink}>
        <span style={active === 'TeamRoster' ? railTileActive : railTile}>
          <Icon name="person" />
        </span>
        Team
      </Link>
      <Link to="/executive/projects" style={active === 'Projects' ? railLinkActive : railLink}>
        <span style={active === 'Projects' ? railTileActive : railTile}>
          <Icon name="folder" />
        </span>
        Projects
      </Link>
      <Link to="/executive/approvals" style={active === 'Approvals' ? railLinkActive : railLink}>
        <span style={active === 'Approvals' ? railTileActive : railTile}>
          <Icon name="task" />
        </span>
        Approve
      </Link>
      <Link to="/executive/reports" style={active === 'Reports' ? railLinkActive : railLink}>
        <span style={active === 'Reports' ? railTileActive : railTile}>
          <Icon name="bar-chart" />
        </span>
        Reports
      </Link>
      <Link to="/executive/assign-work" style={active === 'Assign' ? railLinkActive : railLink}>
        <span style={active === 'Assign' ? railTileActive : railTile}>
          <Icon name="target" />
        </span>
        Assign
      </Link>
      <Link to="/executive/manager-desk" style={['MgrTests', 'MgrWork'].includes(active) ? railLinkActive : railLink}>
        <span style={['MgrTests', 'MgrWork'].includes(active) ? railTileActive : railTile}>
          <Icon name="clipboard-check" />
        </span>
        Managers
      </Link>
      <span style={{ flex: '1' }} />
      <Link
        to="/executive/dashboard"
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
            active === 'Exec'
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
        to="/executive/login"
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
        HS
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
        to="/executive/dashboard"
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
          {['MgrTests', 'MgrWork'].includes(active) ? 'KR' : 'HS'}
        </span>
        <span style={{ flex: '1', minWidth: '0' }}>
          <span style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#FFFFFF', lineHeight: '1.25' }}>
            {['MgrTests', 'MgrWork'].includes(active) ? 'K. Raman' : 'Hemendrah Kumar Sadamsetty'}
          </span>
          <span style={{ display: 'block', fontSize: '12.5px', color: '#F3E3E6', lineHeight: '1.3' }}>
            {['MgrTests', 'MgrWork'].includes(active) ? 'Chief Production Manager' : 'President & Chairperson'}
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
          {['MgrTests', 'MgrWork'].includes(active) ? 'Manager' : 'Executive'}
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
        Group CEO / Executives
      </div>
      <Link to="/executive/dashboard" style={active === 'Exec' ? sideLinkActive : sideLink}>
        <Icon name="trend" size={17} />
        <span style={sideSpan}>Overview Dashboard</span>
      </Link>
      <Link to="/executive/departments" style={active === 'Departments' ? sideLinkActive : sideLink}>
        <Icon name="people" size={17} />
        <span style={sideSpan}>Departments</span>
      </Link>
      <Link to="/executive/team-roster" style={active === 'TeamRoster' ? sideLinkActive : sideLink}>
        <Icon name="person" size={17} />
        <span style={sideSpan}>Team Roster</span>
      </Link>
      <Link to="/executive/projects" style={active === 'Projects' ? sideLinkActive : sideLink}>
        <Icon name="folder" size={17} />
        <span style={sideSpan}>Projects</span>
      </Link>
      <Link to="/executive/approvals" style={active === 'Approvals' ? sideLinkActive : sideLink}>
        <Icon name="task" size={17} />
        <span style={sideSpan}>{'Approvals & Workflows'}</span>
      </Link>
      <Link to="/executive/reports" style={active === 'Reports' ? sideLinkActive : sideLink}>
        <Icon name="bar-chart" size={17} />
        <span style={sideSpan}>Reports</span>
      </Link>
      <Link to="/executive/divisions" style={active === 'Divisions' ? sideLinkActive : sideLink}>
        <Icon name="grid" size={17} />
        <span style={sideSpan}>Divisions</span>
      </Link>
      <Link to="/executive/roles-access" style={active === 'Access' ? sideLinkActive : sideLink}>
        <Icon name="key" size={17} />
        <span style={sideSpan}>{'Roles & Access'}</span>
      </Link>
      <Link to="/executive/assign-work" style={active === 'Assign' ? sideLinkActive : sideLink}>
        <Icon name="target" size={17} />
        <span style={sideSpan}>Assign Work</span>
      </Link>
      <Link
        to="/executive/manager-desk"
        style={
          ['MgrTests', 'MgrWork'].includes(active)
            ? {
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '6px 10px',
                borderRadius: '7px',
                textDecoration: 'none',
                fontSize: '15px',
                color: '#FFFFFF',
                fontWeight: '700',
              }
            : sideLink
        }
      >
        <Icon name="people" size={17} />
        <span style={{ flex: '1' }}>Managers</span>
        <Icon name="chevron-down" size={14} />
      </Link>
      <Link
        to="/executive/manager-desk"
        style={
          active === 'MgrWork'
            ? {
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                marginLeft: '26px',
                padding: '5px 10px',
                borderLeft: '1px solid rgba(255,255,255,0.22)',
                borderRadius: '0 7px 7px 0',
                textDecoration: 'none',
                fontSize: '14px',
                lineHeight: '1.35',
                background: 'rgba(255,255,255,0.26)',
                color: '#FFFFFF',
                fontWeight: '700',
              }
            : {
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                marginLeft: '26px',
                padding: '5px 10px',
                borderLeft: '1px solid rgba(255,255,255,0.22)',
                borderRadius: '0 7px 7px 0',
                textDecoration: 'none',
                fontSize: '14px',
                lineHeight: '1.35',
                color: '#F3E3E6',
                fontWeight: '400',
              }
        }
      >
        <Icon name="people" size={15} />
        <span>Manager Desk</span>
      </Link>
      <Link
        to="/executive/tests"
        style={
          active === 'MgrTests'
            ? {
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                marginLeft: '26px',
                padding: '5px 10px',
                borderLeft: '1px solid rgba(255,255,255,0.22)',
                borderRadius: '0 7px 7px 0',
                textDecoration: 'none',
                fontSize: '14px',
                lineHeight: '1.35',
                background: 'rgba(255,255,255,0.26)',
                color: '#FFFFFF',
                fontWeight: '700',
              }
            : {
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                marginLeft: '26px',
                padding: '5px 10px',
                borderLeft: '1px solid rgba(255,255,255,0.22)',
                borderRadius: '0 7px 7px 0',
                textDecoration: 'none',
                fontSize: '14px',
                lineHeight: '1.35',
                color: '#F3E3E6',
                fontWeight: '400',
              }
        }
      >
        <Icon name="clipboard-check" size={15} />
        <span>{'Tests & Certifications'}</span>
      </Link>
      <div style={sideDiv}>
        <Icon name="chevron-down" size={14} />
        Department Heads
      </div>
      <Link to="/executive/team-roster" style={sideLink2}>
        <span style={sideSpan2}>
          KR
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
        K. Raman
      </Link>
      <Link to="/executive/team-roster" style={sideLink2}>
        <span style={sideSpan2}>
          SM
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
        Dr. S. Menon
      </Link>
      <Link to="/executive/team-roster" style={sideLink2}>
        <span style={sideSpan2}>
          LV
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
        Lakshmi Venkataraman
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
          to="/executive/dashboard"
          style={active === 'Exec' ? tabLinkActive : tabLink}
          aria-current={active === 'Exec' ? 'page' : undefined}
        >
          <Icon name="trend" color={active === 'Exec' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Home</span>
        </Link>
        <Link
          to="/executive/team-roster"
          style={active === 'TeamRoster' ? tabLinkActive : tabLink}
          aria-current={active === 'TeamRoster' ? 'page' : undefined}
        >
          <Icon name="person" color={active === 'TeamRoster' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Team</span>
        </Link>
        <Link
          to="/executive/approvals"
          style={active === 'Approvals' ? tabLinkActive : tabLink}
          aria-current={active === 'Approvals' ? 'page' : undefined}
        >
          <Icon name="task" color={active === 'Approvals' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Approve</span>
        </Link>
        <Link
          to="/executive/reports"
          style={active === 'Reports' ? tabLinkActive : tabLink}
          aria-current={active === 'Reports' ? 'page' : undefined}
        >
          <Icon name="bar-chart" color={active === 'Reports' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Reports</span>
        </Link>
        <Link
          to="/executive/menu"
          aria-current={['Approvals', 'Exec', 'Reports', 'TeamRoster'].includes(active) ? undefined : 'page'}
          style={['Approvals', 'Exec', 'Reports', 'TeamRoster'].includes(active) ? tabLink : tabLinkActive}
        >
          <Icon
            name={active === 'Exec' ? 'more-vertical' : 'more'}
            color={
              ['Approvals', 'Reports', 'TeamRoster', 'Exec'].includes(active) ? 'rgba(255,255,255,0.78)' : undefined
            }
          />
          <span>More</span>
        </Link>
      </div>
      <Link
        to="/executive/menu"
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
