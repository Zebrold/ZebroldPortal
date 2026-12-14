import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersJobsDesktop extends Component {
  componentDidMount() {
    hiringFlow.listen(this);
    this.__last = Date.now();
    this.__timer = setInterval(() => {
      const away = Date.now() - this.__last > 300000;
      if (away !== !!(this.state && this.state.__away)) this.setState({ __away: away });
    }, 10000);
  }
  componentWillUnmount() {
    if (this.__zbOff) this.__zbOff();
    clearInterval(this.__timer);
  }

  constructor(p) {
    super(p);
    this.state = { q: '', d: 'All', l: 'All', t: 'All', sel: 0, saved: {} };
  }
  __rv() {
    const s = this.state;

    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');
    const val = (e) => (e && e.target ? e.target.value : '');

    const R = [
      {
        id: 'JB-1024',
        t: 'Quality engineer',
        d: 'Quality & Testing',
        l: 'Hyderabad',
        ty: 'Full-time',
        pay: '₹6–8 LPA',
        exp: '2–5 years',
        n: 2,
        posted: '2 days ago',
        apps: 46,
        mgr: 'Meera J., Head of Quality & Testing',
        sum: 'Inspect car bodies, bogies and wiring against drawings and test plans for the M100A metro car.',
        about:
          'As a Quality Engineer you own incoming and in-process inspection on the M100A metro car line. You check that every car body, bogie and wiring harness matches its drawing, record results in the quality system and work with suppliers and the line team to close defects quickly. You will also support the static and dynamic tests every finished car goes through before it leaves the plant.',
        pay2: 'The annual package is ₹6–8 lakh, depending on experience and the test and interview results. It includes basic pay, HRA, special allowance, employer PF and gratuity, plus a yearly performance bonus. On top of salary you get a ₹2,200 monthly food coupon wallet, family health cover of ₹5 lakh and term life cover.',
        loc: 'You will work at the Zebrold IHL plant in Hyderabad (Block C, quality lab and final inspection bay), Monday to Saturday, 09:00 to 17:30. Some test days start early or run late. A company cab picks you up on fixed routes across the city, and the plant has a canteen, first-aid room and secure parking.',
        fit: 'You hold a B.E. or B.Tech in Mechanical or Electrical engineering and have at least two years in manufacturing quality, ideally in rail, automotive or aerospace. You are confident with calipers, gauges and torque tools, and you write clear reports in English. Six Sigma Green Belt or knowledge of EN 15085 welding or IRIS is a plus.',
        test: '10 questions · 30 min · pass 60%',
        cert: 'Workplace safety induction and Six Sigma Green Belt',
      },
      {
        id: 'JB-1025',
        t: 'CAD designer',
        d: 'Engineering & Design',
        l: 'Hyderabad',
        ty: 'Full-time',
        pay: '₹5–7 LPA',
        exp: '1–4 years',
        n: 2,
        posted: '5 days ago',
        apps: 61,
        mgr: 'Dr. S. Menon, Head of Engineering & Design',
        sum: 'Prepare 2D drawings and 3D models for car body and interior parts.',
        about:
          'As a CAD Designer you turn engineering concepts into production-ready drawings and 3D models for the M100A car body and interiors. You manage revisions, release drawings to production and update models whenever an engineering change is approved. You work side by side with design engineers and check fit and access with the assembly team.',
        pay2: 'The annual package is ₹5–7 lakh, depending on your experience and portfolio. It includes basic pay, HRA, special allowance, employer PF and gratuity, and a yearly performance bonus. Benefits include the monthly food coupon wallet, family health cover and a paid CSWA or CSWP certification once you are confirmed.',
        loc: 'You will be based in the engineering office at the Hyderabad campus, Monday to Friday, 09:30 to 18:00, with one Saturday a month for design reviews. Regular visits to the assembly line are part of the job. Company cabs run on fixed routes and the office has quiet design rooms with dual-screen workstations.',
        fit: 'You have a diploma or degree in Mechanical engineering and at least one year in SolidWorks, CATIA or Creo. You understand GD&T and drawing standards and you are careful with revision control. CSWA or CSWP certification and sheet-metal or interior design experience help.',
        test: '12 questions · 40 min · pass 60%',
        cert: 'Workplace safety induction and CSWA',
      },
      {
        id: 'JB-1027',
        t: 'Electrical design engineer',
        d: 'Engineering & Design',
        l: 'Hyderabad',
        ty: 'Full-time',
        pay: '₹9–12 LPA',
        exp: '3–7 years',
        n: 1,
        posted: '1 week ago',
        apps: 22,
        mgr: 'Dr. S. Menon, Head of Engineering & Design',
        sum: 'Design wiring harnesses and electrical layouts for metro cars.',
        about:
          'As an Electrical Design Engineer you design the wiring harnesses and cabinet layouts of the M100A. You select cables, connectors and protection, review supplier drawings and test reports, and support harness fitting and electrical tests on the line. You work with suppliers in India and Germany.',
        pay2: 'The annual package is ₹9–12 lakh, depending on experience. It includes basic pay, HRA, special allowance, employer PF and gratuity, and a yearly performance bonus of up to 10%. Benefits include the food coupon wallet, family health cover, term life cover and paid travel for supplier visits.',
        loc: 'You will work from the Hyderabad engineering office, Monday to Friday, 09:30 to 18:00. Expect short trips to suppliers in India and, once or twice a year, to partners in Germany. Company cabs run on fixed routes.',
        fit: 'You hold a B.E. or B.Tech in Electrical or Electronics with three or more years in harness or vehicle electrical design. You work in EPLAN, E3.series or similar and know EN 45545 fire-safety rules. IPC/WHMA-A-620 and rail or tram project experience are a plus.',
        test: '10 questions · 40 min · pass 60%',
        cert: 'Workplace safety induction and IPC/WHMA-A-620',
      },
      {
        id: 'JB-1029',
        t: 'Assembly technician',
        d: 'Manufacturing & Assembly',
        l: 'Chennai',
        ty: 'Shift work',
        pay: '₹3–4 LPA',
        exp: '0–3 years',
        n: 4,
        posted: '3 days ago',
        apps: 13,
        mgr: 'K. Raman, Head of Manufacturing & Assembly',
        sum: 'Fit bogies, car bodies and interiors on the assembly line, following work instructions.',
        about:
          'As an Assembly Technician you build metro cars on the line in a small team led by a line supervisor. You fit bogies, panels, seats and fittings, tighten fasteners with calibrated torque tools and record every completed step in the work order. Safety comes first: you follow lifting and plant rules at all times.',
        pay2: 'The annual package is ₹3–4 lakh, plus a shift allowance for afternoon and night shifts and paid overtime. It includes employer PF and gratuity. You also get free meals in the canteen on every shift, the food coupon wallet, family health cover and safety shoes and uniform.',
        loc: 'You will work at the Chennai assembly plant on rotating shifts: morning 06:00–14:00, afternoon 14:00–22:00 and night 22:00–06:00, six days a week with one rotating day off. A company cab takes you to and from the plant on every shift.',
        fit: 'You have an ITI in Fitter, Electrician or Mechanic, can read simple drawings and are willing to work rotating shifts. Experience on an automotive or rail line, or crane signalling training, is welcome.',
        test: '8 questions · 20 min · pass 60%',
        cert: 'Workplace safety induction',
      },
      {
        id: 'JB-1031',
        t: 'Apprentice · rolling stock',
        d: 'Manufacturing & Assembly',
        l: 'Chennai',
        ty: 'Apprenticeship',
        pay: '₹15,000 / month',
        exp: 'Freshers',
        n: 6,
        posted: 'Today',
        apps: 9,
        mgr: 'Divya K., Line supervisor',
        sum: 'One-year paid apprenticeship on the M100A assembly line.',
        about:
          'A one-year paid programme where you learn metro-car assembly on the job. You rotate through the bogie, body and interior bays, learn tools, torque and inspection basics, keep a daily learning log and complete a skill check every month. Every Friday is a classroom day. Strong apprentices are offered a permanent Assembly Technician role.',
        pay2: 'You receive a stipend of ₹15,000 a month under the Apprentices Act, paid on the last working day of the month. Meals in the canteen, safety gear, uniform and accident cover are free. A certificate is issued when you complete the programme.',
        loc: 'You will train at the Chennai assembly plant, Monday to Saturday, 08:00 to 16:30 (general shift only, no nights). A company cab runs on fixed routes; help with finding shared accommodation near the plant is available for apprentices moving from other cities.',
        fit: 'You passed an ITI or diploma in 2025 or 2026, are 18 or older and are willing to relocate to Chennai. Basic English and any workshop experience help, but your eagerness to learn matters most.',
        test: '6 questions · 15 min · pass 50%',
        cert: 'Workplace safety induction',
      },
    ];
    const q = s.q.toLowerCase();
    const list = R.map((r, i) => [r, i]).filter(
      ([r]) =>
        (s.d === 'All' || r.d === s.d) &&
        (s.l === 'All' || r.l === s.l) &&
        (s.t === 'All' || r.ty === s.t) &&
        (!q || JSON.stringify(r).toLowerCase().indexOf(q) >= 0),
    );
    const ch = (k, opts) =>
      ['All'].concat(opts).map((x) => ({ label: x, pick: () => this.setState({ [k]: x }), style: chip(s[k] === x) }));
    return {
      q: s.q,
      onQ: (e) => this.setState({ q: val(e) }),
      depts: ch('d', ['Engineering & Design', 'Manufacturing & Assembly', 'Quality & Testing']),
      locs: ch('l', ['Hyderabad', 'Chennai']),
      types: ch('t', ['Full-time', 'Shift work', 'Apprenticeship']),
      clear: () => this.setState({ q: '', d: 'All', l: 'All', t: 'All' }),
      count: list.length + (list.length === 1 ? ' open role' : ' open roles'),
      none: list.length === 0,
      jobs: list.map(([r, i]) => {
        const open = i === s.sel;
        return {
          title: r.t,
          id: r.id,
          dept: r.d,
          loc: r.l,
          ty: r.ty,
          exp: r.exp,
          pay: r.pay,
          sum: r.sum,
          posted: 'Posted ' + r.posted + ' · ' + r.n + (r.n === 1 ? ' opening' : ' openings'),
          open,
          closed: !open,
          toggle: () => this.setState({ sel: open ? -1 : i }),
          arrow: open ? 'Hide details ▲' : 'View details ▼',
          card:
            'border-radius: 14px; background: linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16)); overflow: hidden; ' +
            (open
              ? 'border: 1.5px solid #C9475A; box-shadow: 0 6px 20px rgba(123,45,54,0.10)'
              : 'border: 1px solid rgba(255,255,255,0.12)'),
          about: r.about,
          pay2: r.pay2,
          loc2: r.loc,
          fit: r.fit,
          mgr: r.mgr,
          test: r.test,
          cert: r.cert,
          saveL: s.saved[i] ? '★ Saved' : '☆ Save role',
          save: () => this.setState({ saved: Object.assign({}, s.saved, { [i]: !s.saved[i] }) }),
        };
      }),
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersJobs', false);
    const away = !!(this.state && this.state.__away);
    const dot = (size, border) =>
      'position: absolute; right: -3px; bottom: -3px; width: ' +
      size +
      'px; height: ' +
      size +
      'px; border-radius: 50%; border: 2px solid ' +
      border +
      '; background: ' +
      (away ? '#9A9A9A' : '#2BAC76');
    return Object.assign({}, v, {
      presenceText: away ? 'Away' : 'Active',
      presenceDot: dot(11, '#3B1117'),
      presenceDotTop: dot(10, '#3B1117'),
      presenceDotM: dot(10, '#7B2D36'),
      presenceDotInline:
        'width: 9px; height: 9px; border-radius: 50%; box-sizing: border-box; ' +
        (away ? 'border: 2px solid rgba(255,255,255,0.12)' : 'background: #2BAC76'),
      onActivity: () => {
        this.__last = Date.now();
        if (this.state && this.state.__away) this.setState({ __away: false });
      },
    });
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'radial-gradient(1500px 760px at 55% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: '#F5ECEE',
        }}
      >
        <TopBar />
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
          <Rail active="Jobs" />
          <Sidebar active="Jobs" />
          <div
            style={{
              flex: '999 1 560px',
              minWidth: '0',
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '0 12px 12px 0',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '14px 24px 6px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Icon name="star" />
                <span
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '8px',
                    background: '#7B2D36',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="briefcase" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Open Roles</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <Link
                  to="/careers/reviews"
                  aria-label="Start a call"
                  style={{ display: 'flex', gap: '4px', alignItems: 'center' }}
                >
                  <Icon name="headset" size={21} />
                  <Icon name="chevron-down" size={14} />
                </Link>
                <span style={{ display: 'flex' }}>
                  <Icon name="bell" size={21} />
                </span>
                <span style={{ display: 'flex' }}>
                  <Icon name="search" size={21} />
                </span>
                <span style={{ display: 'flex' }}>
                  <Icon name="more-vertical" size={21} />
                </span>
              </div>
            </div>
            <div
              role="tablist"
              style={{
                display: 'flex',
                gap: '6px',
                padding: '0 24px',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  borderBottom: '2px solid rgba(255,255,255,0.4)',
                  fontWeight: '700',
                  fontSize: '15px',
                }}
              >
                <Icon name="chat" size={16} />
                Overview
              </span>
              <Link
                to="/careers/reviews"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  fontSize: '15px',
                  color: '#D9C8CB',
                  textDecoration: 'none',
                }}
              >
                <Icon name="pencil" size={16} />
                Reviews
              </Link>
              <Link
                to="/careers/documents"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  fontSize: '15px',
                  color: '#D9C8CB',
                  textDecoration: 'none',
                }}
              >
                <Icon name="folder" size={16} />
                Files and links
              </Link>
              <span style={{ display: 'flex', alignItems: 'center', padding: '10px 12px' }}>
                <Icon name="plus" size={16} />
              </span>
            </div>
            <main
              style={{
                padding: '24px 32px 40px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '16px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <h1 style={{ fontFamily: 'Lato, sans-serif', fontSize: '28px', fontWeight: '700', margin: '0' }}>
                    Open Roles
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Search and filter active openings · open a role to read about the work, salary and location
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/status"
                    style={{
                      padding: '10px 14px',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#F5ECEE',
                      textDecoration: 'none',
                    }}
                  >
                    Application status
                  </Link>
                  <Link
                    to="/careers/apply"
                    style={{
                      padding: '10px 16px',
                      background: '#7B2D36',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '700',
                      color: '#FFFFFF',
                      textDecoration: 'none',
                    }}
                  >
                    Apply
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '18px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                  padding: '18px',
                  minWidth: '0',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input
                    aria-label="Search roles"
                    placeholder="Search roles, skills or teams"
                    value={v.q ?? ''}
                    onInput={v.onQ}
                    style={{
                      height: '42px',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '0 10px',
                      font: '14px Lato, sans-serif',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#F5ECEE',
                      width: '100%',
                      boxSizing: 'border-box',
                    }}
                  />
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', width: '90px' }}>Department</span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.depts.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', width: '90px' }}>Location</span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.locs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', width: '90px' }}>Type</span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.types.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '15px' }}>{v.count}</strong>
                  <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                    Newest first · select a role to read the full description
                  </span>
                </div>
                {v.none ? (
                  <div
                    style={{
                      background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '18px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                      padding: '18px',
                      minWidth: '0',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontWeight: '700' }}>No roles match your filters</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', margin: '4px 0 10px' }}>
                      Try another department or location.
                    </div>
                    <button
                      type="button"
                      onClick={v.clear}
                      style={{
                        height: '34px',
                        padding: '0 12px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                        borderRadius: '8px',
                        font: '700 12.5px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                ) : null}
                {v.jobs.map((j, ix) => (
                  <article key={ix} style={css(j.card)}>
                    <button
                      type="button"
                      onClick={j.toggle}
                      aria-expanded={j.open}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        font: 'inherit',
                        color: 'inherit',
                        padding: '20px 28px',
                        display: 'flex',
                        gap: '20px',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            flexWrap: 'wrap',
                            fontSize: '12.5px',
                            color: '#B9A6AA',
                          }}
                        >
                          <span style={{ fontWeight: '900', color: '#F2B8C1' }}>{j.dept}</span>
                          <span
                            style={{
                              width: '4px',
                              height: '4px',
                              borderRadius: '50%',
                              background: 'rgba(255,255,255,0.22)',
                            }}
                          />
                          <span>{j.posted}</span>
                        </div>
                        <div style={{ fontSize: '19px', fontWeight: '900', marginTop: '4px' }}>{j.title}</div>
                        <div style={{ fontSize: '14px', lineHeight: '1.55', color: '#D9C8CB', marginTop: '4px' }}>
                          {j.sum}
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            flexWrap: 'wrap',
                            fontSize: '13px',
                            color: '#E9DCDE',
                            marginTop: '8px',
                          }}
                        >
                          <span>📍 {j.loc}</span>
                          <span
                            style={{
                              width: '4px',
                              height: '4px',
                              borderRadius: '50%',
                              background: 'rgba(255,255,255,0.22)',
                            }}
                          />
                          <span>{j.ty}</span>
                          <span
                            style={{
                              width: '4px',
                              height: '4px',
                              borderRadius: '50%',
                              background: 'rgba(255,255,255,0.22)',
                            }}
                          />
                          <span>{j.exp}</span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flex: 'none' }}>
                        <div style={{ fontSize: '17px', fontWeight: '900' }}>{j.pay}</div>
                        <div style={{ fontSize: '12.5px', fontWeight: '900', color: '#F2B8C1', marginTop: '8px' }}>
                          {j.arrow}
                        </div>
                      </div>
                    </button>{' '}
                    {j.open ? (
                      <div
                        style={{
                          borderTop: '1px solid #F0E6E8',
                          padding: '24px 28px 28px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '22px',
                        }}
                      >
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '10px' }}>
                          <div
                            style={{
                              padding: '12px 16px',
                              borderLeft: '3px solid #C9475A',
                              background: 'rgba(255,255,255,0.065)',
                              borderRadius: '0 8px 8px 0',
                            }}
                          >
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Salary</div>
                            <div style={{ fontWeight: '900', fontSize: '14.5px', marginTop: '2px' }}>{j.pay}</div>
                          </div>
                          <div
                            style={{
                              padding: '12px 16px',
                              borderLeft: '3px solid #C9475A',
                              background: 'rgba(255,255,255,0.065)',
                              borderRadius: '0 8px 8px 0',
                            }}
                          >
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Work location</div>
                            <div style={{ fontWeight: '900', fontSize: '14.5px', marginTop: '2px' }}>{j.loc}</div>
                          </div>
                          <div
                            style={{
                              padding: '12px 16px',
                              borderLeft: '3px solid #C9475A',
                              background: 'rgba(255,255,255,0.065)',
                              borderRadius: '0 8px 8px 0',
                            }}
                          >
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Work type</div>
                            <div style={{ fontWeight: '900', fontSize: '14.5px', marginTop: '2px' }}>{j.ty}</div>
                          </div>
                          <div
                            style={{
                              padding: '12px 16px',
                              borderLeft: '3px solid #C9475A',
                              background: 'rgba(255,255,255,0.065)',
                              borderRadius: '0 8px 8px 0',
                            }}
                          >
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Experience</div>
                            <div style={{ fontWeight: '900', fontSize: '14.5px', marginTop: '2px' }}>{j.exp}</div>
                          </div>
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: '13px',
                              fontWeight: '900',
                              letterSpacing: '0.06em',
                              color: '#F2B8C1',
                              textTransform: 'uppercase',
                              margin: '0 0 6px',
                            }}
                          >
                            About the role
                          </h3>
                          <p style={{ margin: '0', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                            {j.about}
                          </p>
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: '13px',
                              fontWeight: '900',
                              letterSpacing: '0.06em',
                              color: '#F2B8C1',
                              textTransform: 'uppercase',
                              margin: '0 0 6px',
                            }}
                          >
                            Salary and benefits
                          </h3>
                          <p style={{ margin: '0', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                            {j.pay2}
                          </p>
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: '13px',
                              fontWeight: '900',
                              letterSpacing: '0.06em',
                              color: '#F2B8C1',
                              textTransform: 'uppercase',
                              margin: '0 0 6px',
                            }}
                          >
                            Work location and hours
                          </h3>
                          <p style={{ margin: '0', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                            {j.loc2}
                          </p>
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: '13px',
                              fontWeight: '900',
                              letterSpacing: '0.06em',
                              color: '#F2B8C1',
                              textTransform: 'uppercase',
                              margin: '0 0 6px',
                            }}
                          >
                            Who we are looking for
                          </h3>
                          <p style={{ margin: '0', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                            {j.fit}
                          </p>
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: '13px',
                              fontWeight: '900',
                              letterSpacing: '0.06em',
                              color: '#F2B8C1',
                              textTransform: 'uppercase',
                              margin: '0 0 6px',
                            }}
                          >
                            How hiring works
                          </h3>
                          <p style={{ margin: '0', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                            Apply online and create your login, take a timed online test, then Talent Acquisition and
                            the hiring manager review your answers and interview you. Shortlisted candidates complete
                            the required certifications, receive the offer in this portal and upload their documents to
                            get an Employee ID. For this role you report to {j.mgr}. The online test is {j.test}, and
                            the required certifications are {j.cert}.
                          </p>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            paddingTop: '4px',
                          }}
                        >
                          <Link
                            to="/careers/apply"
                            style={{
                              height: '46px',
                              border: 'none',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              borderRadius: '8px',
                              font: '700 14px Lato, sans-serif',
                              cursor: 'pointer',
                              padding: '0 28px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </Link>
                          <button
                            type="button"
                            onClick={j.save}
                            style={{
                              height: '34px',
                              padding: '0 12px',
                              border: '1px solid rgba(255,255,255,0.12)',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F5ECEE',
                              borderRadius: '8px',
                              font: '700 12.5px Lato, sans-serif',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {j.saveL}
                          </button>
                          <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                            {j.id} · Zebrold IHL is an equal-opportunity employer and never charges candidates a fee.
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '16px',
                  alignItems: 'stretch',
                }}
              >
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    padding: '18px',
                    minWidth: '0',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>Recent activity</h2>
                    <span style={{ fontSize: '12px', color: '#B9A6AA' }}>Last 7 days</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Offer accepted</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Quality engineer · 27 Nov
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Document verified</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Address proof · 8 Dec
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Re-upload requested</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Bank / tax details</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Review received</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Technical interview · Pass
                      </div>
                    </div>
                  </div>
                </section>
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    padding: '18px',
                    minWidth: '0',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                  }}
                >
                  <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0 0 10px' }}>More pages</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                    <Link
                      to="/careers/apply"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="share" size={14} />
                      </span>
                      Apply
                    </Link>
                    <Link
                      to="/careers/test-room"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="clipboard-check" size={14} />
                      </span>
                      Test Room
                    </Link>
                    <Link
                      to="/careers/status"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="trend" size={14} />
                      </span>
                      Application Status
                    </Link>
                    <Link
                      to="/careers/reviews"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="chat" size={14} />
                      </span>
                      Reviews
                    </Link>
                    <Link
                      to="/careers/certifications"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="award" size={14} />
                      </span>
                      Certifications
                    </Link>
                    <Link
                      to="/careers/offer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 10px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="file" size={14} />
                      </span>
                      {'Offer & Joining Agreements'}
                    </Link>
                  </div>
                </section>
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    padding: '18px',
                    minWidth: '0',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>Need help with this?</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        position: 'relative',
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                      }}
                    >
                      TA
                      <span
                        style={{
                          position: 'absolute',
                          right: '-3px',
                          bottom: '-3px',
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          border: '2px solid rgba(255,255,255,0.12)',
                          background: '#2BAC76',
                        }}
                      />
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Talent Acquisition team</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Replies within 1 working day</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about open roles and get an answer in the portal chat. Most questions are answered
                    the same day.
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <Link
                      to="/careers/reviews"
                      style={{
                        padding: '9px 14px',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: '700',
                        textDecoration: 'none',
                      }}
                    >
                      Message the team
                    </Link>
                    <Link
                      to="/careers/status"
                      style={{
                        padding: '9px 14px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        color: '#F5ECEE',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: '700',
                        textDecoration: 'none',
                      }}
                    >
                      Help articles
                    </Link>
                  </div>
                </section>
              </div>
            </main>
          </div>
        </div>
      </div>
    );
  }
}
