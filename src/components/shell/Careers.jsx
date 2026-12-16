// Navigation shared by every careers page. `active` is the page name from routes.js; `v` carries the presence dot.
import { Link } from 'react-router-dom';
import Icon from '../Icon.jsx';
import { MeInitials, MeName, MeTitle } from '../live/Me.jsx';
import { PageFinder } from '../live/PageFinder.jsx';
import { CareerStep } from '../../lib/careerSteps.jsx';
import { media } from '../../assets/media.js';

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
const sideSpan2 = {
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
const sideSpan3 = { marginLeft: 'auto', fontSize: '11px', opacity: '0.6' };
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
    <div className="shell-top" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '8px 16px 8px 96px', color: '#F3E3E6' }}>
      <Link to="/careers/profile" aria-label="Back" style={{ display: 'flex', padding: '4px' }}>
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
        <PageFinder portal="careers" label="Search Zebrold IHL" placeholder="Search Zebrold IHL" style={{
            flex: '1',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: '#FFFFFF',
            font: '14px Lato, sans-serif',
          }} />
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
        <MeInitials />
      </span>
      <span style={{ display: 'flex', padding: '4px' }}>
        <Icon name="help-circle" />
      </span>
    </div>
  );
}

export function Rail({ active }) {
  return (
    <nav className="shell-rail"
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
      <Link to="/careers/jobs" style={active === 'Jobs' ? railLinkActive : railLink}>
        <span style={active === 'Jobs' ? railTileActive : railTile}>
          <Icon name="briefcase" />
        </span>
        Jobs
      </Link>
      <Link to="/careers/apply" style={active === 'Apply' ? railLinkActive : railLink}>
        <span style={active === 'Apply' ? railTileActive : railTile}>
          <Icon name="file" />
        </span>
        Apply
      </Link>
      <CareerStep slug="test-room">
        <Link to="/careers/test-room" style={active === 'Assess' ? railLinkActive : railLink}>
          <span style={active === 'Assess' ? railTileActive : railTile}>
            <Icon name="clipboard-check" />
          </span>
          Test
        </Link>
      </CareerStep>
      <Link to="/careers/status" style={active === 'Track' ? railLinkActive : railLink}>
        <span style={active === 'Track' ? railTileActive : railTile}>
          <Icon name="list" />
        </span>
        Status
      </Link>
      <CareerStep slug="offer">
        <Link to="/careers/offer" style={active === 'Offers' ? railLinkActive : railLink}>
          <span style={active === 'Offers' ? railTileActive : railTile}>
            <Icon name="award" />
          </span>
          Offer
        </Link>
      </CareerStep>
      <CareerStep slug="joining">
        <Link to="/careers/joining" style={active === 'Credentials' ? railLinkActive : railLink}>
          <span style={active === 'Credentials' ? railTileActive : railTile}>
            <Icon name="key" />
          </span>
          ID
        </Link>
      </CareerStep>
      <span style={{ flex: '1' }} />
      <Link
        to="/careers/apply"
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
            active === 'Apply'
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
        to="/logout"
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
        <MeInitials />
        <span
          style={{
            position: 'absolute',
            right: '-3px',
            bottom: '-3px',
            width: '11px',
            height: '11px',
            borderRadius: '50%',
            background: '#2BAC76',
            border: '2px solid #3B1117',
          }}
        />
      </Link>
    </nav>
  );
}

export function Sidebar({ active }) {
  return (
    <aside className="shell-side"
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
        to="/careers/profile"
        title="Role and title are set by Talent Acquisition · access by executives"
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
          <MeInitials />
        </span>
        <span style={{ flex: '1', minWidth: '0' }}>
          <span style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#FFFFFF', lineHeight: '1.25' }}>
            <MeName />
          </span>
          <span style={{ display: 'block', fontSize: '12.5px', color: '#F3E3E6', lineHeight: '1.3' }}>
            <MeTitle />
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
          Candidate
        </span>
      </Link>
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
        <PageFinder portal="careers" label="Find a page" placeholder="Find a page…" style={{
            flex: '1',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: '#FFFFFF',
            font: '14px Lato, sans-serif',
          }} />
      </label>
      <div style={sideDiv}>
        <Icon name="chevron-down" size={14} />
        Menu
      </div>
      <Link to="/careers/profile" style={active === 'Profile' ? sideLinkActive : sideLink}>
        <Icon name="person" size={17} />
        <span style={sideSpan}>My Profile</span>
      </Link>
      <Link to="/careers/jobs" style={active === 'Jobs' ? sideLinkActive : sideLink}>
        <Icon name="briefcase" size={17} />
        <span style={sideSpan}>Open Roles</span>
      </Link>
      <Link to="/careers/apply" style={active === 'Apply' ? sideLinkActive : sideLink}>
        <Icon name="share" size={17} />
        <span style={sideSpan}>Apply</span>
      </Link>
      <CareerStep slug="test-room">
        <Link to="/careers/test-room" style={active === 'Assess' ? sideLinkActive : sideLink}>
          <Icon name="clipboard-check" size={17} />
          <span style={sideSpan}>Test Room</span>
        </Link>
      </CareerStep>
      <Link to="/careers/status" style={active === 'Track' ? sideLinkActive : sideLink}>
        <Icon name="trend" size={17} />
        <span style={sideSpan}>Application Status</span>
      </Link>
      <CareerStep slug="reviews">
        <Link to="/careers/reviews" style={active === 'Reviews' ? sideLinkActive : sideLink}>
          <Icon name="chat" size={17} />
          <span style={sideSpan}>Reviews</span>
        </Link>
      </CareerStep>
      <CareerStep slug="certifications">
        <Link to="/careers/certifications" style={active === 'Certifications' ? sideLinkActive : sideLink}>
          <Icon name="award" size={17} />
          <span style={sideSpan}>Certifications</span>
        </Link>
      </CareerStep>
      <CareerStep slug="offer">
        <Link to="/careers/offer" style={active === 'Offers' ? sideLinkActive : sideLink}>
          <Icon name="file" size={17} />
          <span style={sideSpan}>{'Offer & Joining Agreements'}</span>
        </Link>
      </CareerStep>
      <CareerStep slug="documents">
        <Link to="/careers/documents" style={active === 'Docs' ? sideLinkActive : sideLink}>
          <Icon name="folder" size={17} />
          <span style={sideSpan}>Onboarding Documents</span>
        </Link>
      </CareerStep>
      <CareerStep slug="joining">
        <Link to="/careers/joining" style={active === 'Credentials' ? sideLinkActive : sideLink}>
          <Icon name="key" size={17} />
          <span style={sideSpan}>{'Joining & System Access'}</span>
        </Link>
      </CareerStep>
      <div>
        <div style={sideDiv}>Quick links</div>
        <a href="https://meet.google.com/new" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan2}>
            <img src={media.googleMeetLogo} alt="Google Meet logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Google Meet</span>
          <span style={sideSpan3}>↗</span>
        </a>
        <a href="https://zoom.us/start/videomeeting" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan2}>
            <img src={media.zoomLogo} alt="Zoom logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Zoom</span>
          <span style={sideSpan3}>↗</span>
        </a>
        <a href="https://www.swiggy.com" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan2}>
            <img src={media.swiggyLogo} alt="Swiggy logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Order on Swiggy</span>
          <span style={sideSpan3}>↗</span>
        </a>
        <a href="https://www.zomato.com" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan2}>
            <img
              src={media.zomatoLogo}
              alt="Zomato logo"
              style={{ width: '34px', height: '34px', objectFit: 'cover' }}
            />
          </span>
          <span style={sideSpan}>Order on Zomato</span>
          <span style={sideSpan3}>↗</span>
        </a>
        <a href="https://www.zebrold.de" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan2}>
            <img
              src={media.zebroldIhlLogo}
              alt="Zebrold IHL logo"
              style={{ width: '24px', height: '24px', objectFit: 'contain' }}
            />
          </span>
          <span style={sideSpan}>Zebrold IHL website</span>
          <span style={sideSpan3}>↗</span>
        </a>
        <a href="https://www.linkedin.com/company/zebrold" target="_blank" rel="noopener" style={sideExternalLink}>
          <span style={sideSpan2}>
            <img src={media.linkedinLogo} alt="LinkedIn logo" style={sideImage} />
          </span>
          <span style={sideSpan}>Zebrold IHL on LinkedIn</span>
          <span style={sideSpan3}>↗</span>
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
          <span style={sideSpan3} />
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
          to="/careers/jobs"
          style={active === 'Jobs' ? tabLinkActive : tabLink}
          aria-current={active === 'Jobs' ? 'page' : undefined}
        >
          <Icon name="briefcase" color={active === 'Jobs' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Jobs</span>
        </Link>
        <Link
          to="/careers/status"
          style={active === 'Track' ? tabLinkActive : tabLink}
          aria-current={active === 'Track' ? 'page' : undefined}
        >
          <Icon name="list" color={active === 'Track' ? undefined : 'rgba(255,255,255,0.78)'} />
          <span>Status</span>
        </Link>
        <CareerStep slug="test-room">
          <Link
            to="/careers/test-room"
            style={active === 'Assess' ? tabLinkActive : tabLink}
            aria-current={active === 'Assess' ? 'page' : undefined}
          >
            <Icon name="clipboard-check" color={active === 'Assess' ? undefined : 'rgba(255,255,255,0.78)'} />
            <span>Test</span>
          </Link>
        </CareerStep>
        <CareerStep slug="offer">
          <Link
            to="/careers/offer"
            style={active === 'Offers' ? tabLinkActive : tabLink}
            aria-current={active === 'Offers' ? 'page' : undefined}
          >
            <Icon name="award" color={active === 'Offers' ? undefined : 'rgba(255,255,255,0.78)'} />
            <span>Offer</span>
          </Link>
        </CareerStep>
        <Link
          to="/careers/menu"
          aria-current={['Assess', 'Jobs', 'Offers', 'Track'].includes(active) ? undefined : 'page'}
          style={['Assess', 'Jobs', 'Offers', 'Track'].includes(active) ? tabLink : tabLinkActive}
        >
          <Icon
            name="more"
            color={['Assess', 'Jobs', 'Offers', 'Track'].includes(active) ? 'rgba(255,255,255,0.78)' : undefined}
          />
          <span>More</span>
        </Link>
      </div>
      <Link
        to="/careers/menu"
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
