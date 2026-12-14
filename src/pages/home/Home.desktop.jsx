import { Component } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';

export default class HomeDesktop extends Component {
  renderVals() {
    return {};
  }

  render() {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'radial-gradient(1500px 760px at 55% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: '#F5ECEE',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <header style={{ borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
          <div
            style={{
              maxWidth: '1240px',
              margin: '0 auto',
              padding: '18px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src={media.zebroldLogo}
                alt="Zebrold logo"
                style={{ height: '40px', width: '66px', objectFit: 'contain' }}
              />
              <div
                style={{
                  fontFamily: 'Lato, sans-serif',
                  fontWeight: '900',
                  fontSize: '20px',
                  letterSpacing: '0.06em',
                  color: '#F2B8C1',
                }}
              >
                ZEBROLD IHL
              </div>
            </div>
            <nav style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to="/careers/login"
                style={{ padding: '12px 16px', textDecoration: 'none', fontWeight: '400', fontSize: '15px' }}
              >
                Open roles
              </Link>
              <Link
                to="/executive/login"
                style={{ padding: '12px 16px', textDecoration: 'none', fontWeight: '400', fontSize: '15px' }}
              >
                Executive
              </Link>
              <Link
                to="/hr/login"
                style={{ padding: '12px 16px', textDecoration: 'none', fontWeight: '400', fontSize: '15px' }}
              >
                HR
              </Link>
              <Link
                to="/finance/login"
                style={{ padding: '12px 16px', textDecoration: 'none', fontWeight: '400', fontSize: '15px' }}
              >
                Finance
              </Link>
              <Link
                to="/it/login"
                style={{ padding: '12px 16px', textDecoration: 'none', fontWeight: '400', fontSize: '15px' }}
              >
                IT
              </Link>
              <Link
                to="/manager/login"
                style={{ padding: '12px 16px', textDecoration: 'none', fontWeight: '400', fontSize: '15px' }}
              >
                Manager
              </Link>
              <Link
                to="/employee/login"
                style={{
                  padding: '12px 20px',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: '700',
                  fontSize: '15px',
                }}
              >
                Employee sign in
              </Link>
            </nav>
          </div>
        </header>
        <main
          style={{
            flex: '1',
            maxWidth: '1240px',
            width: '100%',
            margin: '0 auto',
            padding: '72px 32px 64px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <div
              style={{
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#F5ECEE',
              }}
            >
              Zebrold IHL portal
            </div>
            <h1
              style={{
                fontFamily: 'Lato, sans-serif',
                fontWeight: '900',
                fontSize: '56px',
                lineHeight: '1.05',
                margin: '16px 0 0',
                color: '#F5ECEE',
              }}
            >
              One platform for our executives, people, HR and future colleagues.
            </h1>
            <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#CDBBBE', margin: '20px 0 0' }}>
              {
                'Six portals connected to one central database and permission engine: Executive, HR, Finance, IT & Systems, Careers and Employees. Executives can add divisions such as Testing and decide who sees them.'
              }
            </p>
          </div>
          <section
            style={{
              marginTop: '56px',
              padding: '32px',
              border: '1.5px solid rgba(255,255,255,0.12)',
              borderRadius: '16px',
              background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '16px',
                flexWrap: 'wrap',
                marginBottom: '20px',
              }}
            >
              <h2 style={{ fontSize: '26px', fontWeight: '900', margin: '0' }}>How all portals connect</h2>
              <span style={{ fontSize: '14px', color: '#B9A6AA' }}>
                Click a box to open that portal · Department heads work inside the Executive portal within their scope
              </span>
            </div>
            <svg
              viewBox="0 0 1100 600"
              role="img"
              aria-label="How all portals connect: executives oversee HR and department heads; HR recruits candidates from Careers and onboards them as employees; department heads manage employees; every portal shares the central database and permission engine"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            >
              <defs>
                <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0 0L10 5L0 10z" fill="#9C878B" />
                </marker>
              </defs>
              <line x1="550" y1="96" x2="300" y2="150" stroke="#9C878B" strokeWidth="2" markerEnd="url(#ah)" />
              <line x1="550" y1="96" x2="800" y2="150" stroke="#9C878B" strokeWidth="2" markerEnd="url(#ah)" />
              <line x1="300" y1="236" x2="300" y2="290" stroke="#9C878B" strokeWidth="2" markerEnd="url(#ah)" />
              <line x1="800" y1="236" x2="800" y2="290" stroke="#9C878B" strokeWidth="2" markerEnd="url(#ah)" />
              <line x1="400" y1="333" x2="700" y2="333" stroke="#9C878B" strokeWidth="2" markerEnd="url(#ah)" />
              <text x="550" y="322" textAnchor="middle" fontFamily="Lato, sans-serif" fontSize="13" fill="#B9A6AA">
                selected candidates become employees
              </text>
              <line x1="300" y1="376" x2="300" y2="470" stroke="#9C878B" strokeWidth="2" markerEnd="url(#ah)" />
              <line x1="800" y1="376" x2="800" y2="470" stroke="#9C878B" strokeWidth="2" markerEnd="url(#ah)" />
              <Link to="/executive/login">
                <rect
                  x="330"
                  y="10"
                  width="440"
                  height="86"
                  rx="12"
                  fill="#F2B8C1"
                  stroke="#F2B8C1"
                  strokeWidth="1.5"
                />
                <text
                  x="550.0"
                  y="47.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="17"
                  fontWeight="900"
                  fill="#FFFFFF"
                  letterSpacing="1"
                >
                  GROUP CEO / EXECUTIVES
                </text>
                <text x="550.0" y="71.0" textAnchor="middle" fontFamily="Lato, sans-serif" fontSize="14" fill="#F3E3E6">
                  Company-wide authority within assigned scope
                </text>
              </Link>
              <Link to="/hr/login">
                <rect
                  x="150"
                  y="150"
                  width="300"
                  height="86"
                  rx="12"
                  fill="#2A1418"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                />
                <text
                  x="300.0"
                  y="187.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="17"
                  fontWeight="900"
                  fill="#F5ECEE"
                  letterSpacing="1"
                >
                  HR
                </text>
                <text
                  x="300.0"
                  y="211.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="14"
                  fill="#CDBBBE"
                >
                  Recruits and onboards
                </text>
              </Link>
              <Link to="/executive/login">
                <rect
                  x="650"
                  y="150"
                  width="300"
                  height="86"
                  rx="12"
                  fill="#2A1418"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                />
                <text
                  x="800.0"
                  y="187.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="17"
                  fontWeight="900"
                  fill="#F5ECEE"
                  letterSpacing="1"
                >
                  DEPARTMENT HEADS
                </text>
                <text
                  x="800.0"
                  y="211.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="14"
                  fill="#CDBBBE"
                >
                  Manage assigned teams
                </text>
              </Link>
              <Link to="/careers/login">
                <rect
                  x="150"
                  y="290"
                  width="250"
                  height="86"
                  rx="12"
                  fill="#2A1418"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                />
                <text
                  x="275.0"
                  y="327.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="17"
                  fontWeight="900"
                  fill="#F5ECEE"
                  letterSpacing="1"
                >
                  CAREERS
                </text>
                <text
                  x="275.0"
                  y="351.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="14"
                  fill="#CDBBBE"
                >
                  Candidates apply
                </text>
              </Link>
              <Link to="/employee/login">
                <rect
                  x="700"
                  y="290"
                  width="250"
                  height="86"
                  rx="12"
                  fill="#2A1418"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                />
                <text
                  x="825.0"
                  y="327.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="17"
                  fontWeight="900"
                  fill="#F5ECEE"
                  letterSpacing="1"
                >
                  EMPLOYEES
                </text>
                <text
                  x="825.0"
                  y="351.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="14"
                  fill="#CDBBBE"
                >
                  Work and collaborate
                </text>
              </Link>
              <Link to="/it/login">
                <rect
                  x="150"
                  y="470"
                  width="800"
                  height="100"
                  rx="12"
                  fill="#F2B8C1"
                  stroke="#F2B8C1"
                  strokeWidth="1.5"
                />
                <text
                  x="550.0"
                  y="514.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="17"
                  fontWeight="900"
                  fill="#FFFFFF"
                  letterSpacing="1"
                >
                  {'IT & SYSTEMS · CENTRAL DATABASE & PERMISSION ENGINE'}
                </text>
                <text
                  x="550.0"
                  y="538.0"
                  textAnchor="middle"
                  fontFamily="Lato, sans-serif"
                  fontSize="14"
                  fill="#E6E6E6"
                >
                  All portals share users, records, assignments and workflows
                </text>
              </Link>
            </svg>
          </section>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '24px',
              marginTop: '56px',
            }}
          >
            <div
              style={{
                background: '#7B2D36',
                color: '#FFFFFF',
                borderRadius: '16px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  <path d="M3 13h18" />
                </svg>
              </div>
              <div>
                <h2 style={{ fontFamily: 'Lato, sans-serif', fontSize: '30px', fontWeight: '700', margin: '0' }}>
                  Employee portal
                </h2>
                <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '10px 0 0', color: '#E6E6E6' }}>
                  Daily work, collaboration and benefits after you join.
                </p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '10px 20px',
                  fontSize: '15px',
                  color: '#FFFFFF',
                }}
              >
                <div>· Clock in / clock out</div>
                <div>· Attendance history</div>
                <div>{'· Projects & task board'}</div>
                <div>{'· Team chat & live directory'}</div>
                <div>· Food coupons</div>
                <div>· Cab services</div>
                <div>· Digital ID card</div>
                <div>{'· Personal & HR records'}</div>
              </div>
              <Link
                to="/employee/login"
                style={{
                  alignSelf: 'flex-start',
                  background: 'rgba(255,255,255,0.065)',
                  color: '#F5ECEE',
                  padding: '14px 24px',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '16px',
                  textDecoration: 'none',
                }}
              >
                Sign in as employee →
              </Link>
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.065)',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '16px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.065)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                  <path d="M8.5 11h5M11 8.5v5" />
                </svg>
              </div>
              <div>
                <h2
                  style={{
                    fontFamily: 'Lato, sans-serif',
                    fontSize: '30px',
                    fontWeight: '700',
                    margin: '0',
                    color: '#F5ECEE',
                  }}
                >
                  Careers portal
                </h2>
                <p style={{ fontSize: '16px', lineHeight: '1.6', margin: '10px 0 0', color: '#CDBBBE' }}>
                  Candidate self-service, from applying to your Employee ID.
                </p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '10px 20px',
                  fontSize: '15px',
                  color: '#F5ECEE',
                }}
              >
                <div>{'· Open roles & apply'}</div>
                <div>· Timed test room</div>
                <div>{'· Live status & reviews'}</div>
                <div>· Certifications</div>
                <div>{'· Offer letter & documents'}</div>
                <div>{'· Employee ID & password'}</div>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: 'auto' }}>
                <Link
                  to="/careers/login"
                  style={{
                    background: '#7B2D36',
                    color: '#FFFFFF',
                    padding: '14px 24px',
                    borderRadius: '8px',
                    fontWeight: '700',
                    fontSize: '16px',
                    textDecoration: 'none',
                  }}
                >
                  Candidate sign in
                </Link>
                <Link
                  to="/careers/jobs"
                  style={{
                    padding: '14px 20px',
                    borderRadius: '8px',
                    fontWeight: '700',
                    fontSize: '16px',
                    textDecoration: 'none',
                  }}
                >
                  See open roles
                </Link>
              </div>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
              marginTop: '24px',
            }}
          >
            <Link
              to="/executive/login"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '24px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '16px',
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                textDecoration: 'none',
                color: '#F5ECEE',
              }}
            >
              <span style={{ fontSize: '20px', fontWeight: '900' }}>Executive portal</span>
              <span style={{ fontSize: '14px', color: '#CDBBBE', lineHeight: '1.5', flex: '1' }}>
                Company KPIs, departments, team roster, approvals and reports. Department Heads work here within their
                own department.
              </span>
              <span
                style={{
                  alignSelf: 'flex-start',
                  background: '#7B2D36',
                  color: '#FFFFFF',
                  padding: '10px 16px',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '14px',
                }}
              >
                Executive sign in →
              </span>
            </Link>
            <Link
              to="/hr/login"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '24px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '16px',
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                textDecoration: 'none',
                color: '#F5ECEE',
              }}
            >
              <span style={{ fontSize: '20px', fontWeight: '900' }}>HR portal</span>
              <span style={{ fontSize: '14px', color: '#CDBBBE', lineHeight: '1.5', flex: '1' }}>
                Jobs and tests, candidate reviews, offers, document checks, credentials, attendance, ID cards, food
                coupons and cabs.
              </span>
              <span
                style={{
                  alignSelf: 'flex-start',
                  background: '#7B2D36',
                  color: '#FFFFFF',
                  padding: '10px 16px',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '14px',
                }}
              >
                HR sign in →
              </span>
            </Link>
            <Link
              to="/it/login"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '24px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '16px',
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                textDecoration: 'none',
                color: '#F5ECEE',
              }}
            >
              <span style={{ fontSize: '20px', fontWeight: '900' }}>{'IT & Systems portal'}</span>
              <span style={{ fontSize: '14px', color: '#CDBBBE', lineHeight: '1.5', flex: '1' }}>
                Helpdesk, system status, laptops and licences, plus the user directory, permissions, shared schemas and
                audit logs.
              </span>
              <span
                style={{
                  alignSelf: 'flex-start',
                  background: '#7B2D36',
                  color: '#FFFFFF',
                  padding: '10px 16px',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '14px',
                }}
              >
                IT sign in →
              </span>
            </Link>
            <Link
              to="/finance/login"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '24px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '16px',
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                textDecoration: 'none',
                color: '#F5ECEE',
              }}
            >
              <span style={{ fontSize: '20px', fontWeight: '900' }}>Finance portal</span>
              <span style={{ fontSize: '14px', color: '#CDBBBE', lineHeight: '1.5', flex: '1' }}>
                Payroll and payslips, expense claims, budgets for every division, invoices, vendors and payments.
              </span>
              <span
                style={{
                  alignSelf: 'flex-start',
                  background: '#7B2D36',
                  color: '#FFFFFF',
                  padding: '10px 16px',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '14px',
                }}
              >
                Finance sign in →
              </span>
            </Link>
          </div>
        </main>
        <footer style={{ borderTop: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.065)' }}>
          <div
            style={{
              maxWidth: '1240px',
              margin: '0 auto',
              padding: '28px 32px',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
              fontSize: '13px',
              color: '#B9A6AA',
            }}
          >
            <div>© 2026 ZEBROLD IHL · CIN U26109TS2026PTC210471</div>
            <div>Hyderabad · Frankfurt am Main · Chennai (upcoming) · info@zebrold.de</div>
          </div>
        </footer>
      </div>
    );
  }
}
