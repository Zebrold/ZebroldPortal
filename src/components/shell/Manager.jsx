// Navigation shared by every manager page. `active` is the page name from routes.js; `v` carries the presence dot.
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
const sideSubLinkActive = {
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
};
const sideSubLink = {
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
};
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
      <Link to="/manager/dashboard" aria-label="Back" style={{ display: 'flex', padding: '4px' }}>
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
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-label="K. Raman">
          <circle cx="12" cy="8.5" r="4.2" />
          <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
        </svg>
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
      <Link to="/manager/dashboard" style={active === 'Home' ? railLinkActive : railLink}>
        <span style={active === 'Home' ? railTileActive : railTile}>
          <Icon name="home" />
        </span>
        Home
      </Link>
      <Link
        to="/manager/tasks"
        style={
          ['Approvals', 'Assign', 'Certs', 'Files', 'Tasks', 'Team', 'Work'].includes(active)
            ? railLinkActive
            : railLink
        }
      >
        <span
          style={
            ['Approvals', 'Assign', 'Certs', 'Files', 'Tasks', 'Team', 'Work'].includes(active)
              ? railTileActive
              : railTile
          }
        >
          <Icon name="task" />
        </span>
        Tasks
      </Link>
      <Link to="/manager/projects" style={active === 'Projects' ? railLinkActive : railLink}>
        <span style={active === 'Projects' ? railTileActive : railTile}>
          <Icon name="folder" />
        </span>
        Projects
      </Link>
      <Link to="/manager/chat" style={railLink}>
        <span style={railTile}>
          <Icon name="chat" />
        </span>
        Chat
      </Link>
      <Link to="/manager/people" style={active === 'People' ? railLinkActive : railLink}>
        <span style={active === 'People' ? railTileActive : railTile}>
          <Icon name="people" />
        </span>
        People
      </Link>
      <Link
        to="/manager/lifestyle"
        style={['FoodCoupons', 'Insurance', 'TimeOff'].includes(active) ? railLinkActive : railLink}
      >
        <span style={['FoodCoupons', 'Insurance', 'TimeOff'].includes(active) ? railTileActive : railTile}>
          <Icon name="dining" />
        </span>
        Benefits
      </Link>
      <Link to="/manager/id-card" style={active === 'IdCard' ? railLinkActive : railLink}>
        <span style={active === 'IdCard' ? railTileActive : railTile}>
          <Icon name="person" />
        </span>
        ID
      </Link>
      <span style={{ flex: '1' }} />
      <Link
        to="/manager/hr-records"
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
            active === 'MyProfile'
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
        to="/manager/login"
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
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-label="K. Raman">
          <circle cx="12" cy="8.5" r="4.2" />
          <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
        </svg>
        <span
          style={
            v.presenceDot
              ? css(v.presenceDot)
              : {
                  position: 'absolute',
                  right: '-3px',
                  bottom: '-3px',
                  width: '11px',
                  height: '11px',
                  borderRadius: '50%',
                  background: '#2BAC76',
                  border: '2px solid #3B1117',
                }
          }
        />
      </Link>
    </nav>
  );
}

export function Sidebar({ active, v, showPresence = true }) {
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
        to="/manager/profile"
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
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-label="K. Raman">
            <circle cx="12" cy="8.5" r="4.2" />
            <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
          </svg>
        </span>
        <span style={{ flex: '1', minWidth: '0' }}>
          <span style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#FFFFFF', lineHeight: '1.25' }}>
            K. Raman
          </span>
          <span style={{ display: 'block', fontSize: '12.5px', color: '#F3E3E6', lineHeight: '1.3' }}>
            Assembly lead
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
          Manager
        </span>
      </Link>
      {showPresence && (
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
      )}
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
      <div>
        <div style={sideDiv}>Manager tools</div>
        <Link to="/manager/work" style={active === 'Work' ? sideLinkActive : sideLink}>
          <Icon name="briefcase" size={18} />
          <span style={sideSpan}>Work from Executives</span>
        </Link>
        <Link to="/manager/team" style={active === 'Team' ? sideLinkActive : sideLink}>
          <Icon name="people" size={18} />
          <span style={sideSpan}>My Team</span>
        </Link>
        <Link to="/manager/assign-work" style={active === 'Assign' ? sideLinkActive : sideLink}>
          <Icon name="target" size={18} />
          <span style={sideSpan}>Assign Work</span>
        </Link>
        <Link to="/manager/approvals" style={active === 'Approvals' ? sideLinkActive : sideLink}>
          <Icon name="clock" size={18} />
          <span style={sideSpan}>Attendance Approvals</span>
        </Link>
        <Link to="/manager/certification-builder" style={active === 'Certs' ? sideLinkActive : sideLink}>
          <Icon name="clipboard-check" size={18} />
          <span style={sideSpan}>Certifications Builder</span>
        </Link>
        <Link to="/manager/files" style={active === 'Files' ? sideLinkActive : sideLink}>
          <Icon name="folder" size={18} />
          <span style={sideSpan}>Project Files</span>
        </Link>
      </div>
      <div style={sideDiv}>
        <Icon name="chevron-down" size={14} />
        My work
      </div>
      <Link to="/manager/dashboard" style={active === 'Home' ? sideLinkActive : sideLink}>
        <Icon name="home" size={17} />
        <span style={sideSpan}>My Home</span>
      </Link>
      <Link to="/manager/profile" style={active === 'Profile' ? sideLinkActive : sideLink}>
        <Icon name="person" size={17} />
        <span style={sideSpan}>My Profile</span>
      </Link>
      <Link to="/manager/attendance" style={active === 'Attendance' ? sideLinkActive : sideLink}>
        <Icon name="clock" size={17} />
        <span style={sideSpan}>{'Attendance & Leave'}</span>
      </Link>
      <Link to="/manager/projects" style={active === 'Projects' ? sideLinkActive : sideLink}>
        <Icon name="folder" size={17} />
        <span style={sideSpan}>Project Workspace</span>
      </Link>
      <Link to="/manager/tasks" style={active === 'Tasks' ? sideLinkActive : sideLink}>
        <Icon name="task" size={17} />
        <span style={sideSpan}>Task Board</span>
      </Link>
      <Link to="/manager/certifications" style={active === 'Perks' ? sideLinkActive : sideLink}>
        <Icon name="award" size={17} />
        <span style={sideSpan}>{'Certifications & Tests'}</span>
      </Link>
      <Link to="/manager/people" style={active === 'People' ? sideLinkActive : sideLink}>
        <Icon name="people" size={17} />
        <span style={sideSpan}>{'People & Status'}</span>
      </Link>
      <Link to="/manager/chat" style={sideLink}>
        <Icon name="chat" size={17} />
        <span style={sideSpan}>Team Chat</span>
      </Link>
      <Link
        to="/manager/lifestyle"
        style={
          ['FoodCoupons', 'Insurance', 'TimeOff'].includes(active)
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
        <Icon name="gift" size={17} />
        <span style={{ flex: '1' }}>Benefits</span>
        <Icon name="chevron-down" size={14} />
      </Link>
      <Link to="/manager/lifestyle" style={active === 'FoodCoupons' ? sideSubLinkActive : sideSubLink}>
        <Icon name="dining" size={15} />
        <span>Lifestyle</span>
      </Link>
      <Link to="/manager/insurance" style={active === 'Insurance' ? sideSubLinkActive : sideSubLink}>
        <Icon name="heart" size={15} />
        <span>{'Insurance & Wellbeing'}</span>
      </Link>
      <Link to="/manager/time-off" style={active === 'TimeOff' ? sideSubLinkActive : sideSubLink}>
        <Icon name="plane" size={15} />
        <span>{'Leave, Time-Off & Sabbaticals'}</span>
      </Link>
      <Link to="/manager/safety" style={active === 'Safety' ? sideLinkActive : sideLink}>
        <Icon name="shield" size={17} />
        <span style={sideSpan}>{'Safety, Compliance & Labs'}</span>
      </Link>
      <Link to="/manager/id-card" style={active === 'IdCard' ? sideLinkActive : sideLink}>
        <Icon name="person" size={17} />
        <span style={sideSpan}>Digital ID Card</span>
      </Link>
      <Link to="/manager/hr-records" style={active === 'MyProfile' ? sideLinkActive : sideLink}>
        <Icon name="file" size={17} />
        <span style={sideSpan}>{'Personal & HR Records'}</span>
      </Link>
      <div style={sideDiv}>
        <Icon name="chevron-down" size={14} />
        Project teammates
      </div>
      <Link to="/manager/chat" style={sideLink2}>
        <span style={sideSpan2}>
          SR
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
        S. Rao
      </Link>
      <Link to="/manager/chat" style={sideLink2}>
        <span style={sideSpan2}>
          MJ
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
        Meera J.
      </Link>
      <Link to="/manager/chat" style={sideLink2}>
        <span style={sideSpan2}>
          VN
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
        Vikram N.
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
          to="/manager/dashboard"
          style={active === 'Home' ? tabLinkActive : tabLink}
          aria-current={active === 'Home' ? 'page' : undefined}
        >
          <Icon name="home" color={active === 'Home' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Home</span>
        </Link>
        <Link
          to="/manager/team"
          style={active === 'Team' ? tabLinkActive : tabLink}
          aria-current={active === 'Team' ? 'page' : undefined}
        >
          <Icon name="people" color={active === 'Team' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Team</span>
        </Link>
        <Link
          to="/manager/work"
          style={active === 'Work' ? tabLinkActive : tabLink}
          aria-current={active === 'Work' ? 'page' : undefined}
        >
          <Icon name="briefcase" color={active === 'Work' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Work</span>
        </Link>
        <Link
          to="/manager/chat"
          style={active === 'Chat' ? tabLinkActive : tabLink}
          aria-current={active === 'Chat' ? 'page' : undefined}
        >
          <Icon name="chat" color={active === 'Chat' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Chat</span>
        </Link>
        <Link
          to="/manager/menu"
          aria-current={['Chat', 'Home', 'Team', 'Work'].includes(active) ? undefined : 'page'}
          style={['Chat', 'Home', 'Team', 'Work'].includes(active) ? tabLink : tabLinkActive}
        >
          <Icon
            name="more"
            color={['Chat', 'Home', 'Team', 'Work'].includes(active) ? 'rgba(255,255,255,0.78)' : undefined}
          />
          <span>More</span>
        </Link>
      </div>
      <Link
        to="/manager/menu"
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
