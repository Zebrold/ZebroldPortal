import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';

export default class EmployeeChatDesktop extends Component {
  constructor(p) {
    super(p);
    this.state = { ch: 'mfg', draft: '', extra: {}, away: false };
  }
  componentDidMount() {
    this.__st = () => this.setState({ __s: Date.now() });
    try {
      window.addEventListener('storage', this.__st);
    } catch {}
    this.last = Date.now();
    this.timer = setInterval(() => {
      const away = Date.now() - this.last > 300000;
      if (away !== this.state.away) this.setState({ away });
    }, 10000);
  }
  componentWillUnmount() {
    clearInterval(this.timer);
    try {
      window.removeEventListener('storage', this.__st);
    } catch {}
  }
  renderVals() {
    const C = {
      mfg: {
        title: 'manufacturing-dept',
        icon: '#',
        kind: 'ch',
        mention: '#manufacturing-dept',
        intro1: 'This is the very beginning of the ',
        intro2: ' channel for everyone in Manufacturing & Assembly. Every department has its own channel.',
        profileBtn: 'View department',
        profileHref: '/employee/people',
        notice: 'Department channel · 64 members',
        msgs: [
          {
            who: 'K. Raman',
            ini: 'KR',
            time: '07:00',
            text: 'Safety week starts today: toolbox talk at 07:00 in every bay. @Ananya Iyer please share the torque sheet template with the night shift.',
          },
          {
            who: 'Divya K.',
            ini: 'DK',
            time: '07:20',
            text: 'Night shift cab exception is approved for this week. Book your 23:15 drop with the transport desk.',
          },
        ],
      },
      bogie: {
        title: 'm100a-bogie-fitup',
        icon: '#',
        kind: 'ch',
        mention: '#m100a-bogie-fitup',
        intro1: 'This is the very beginning of the private ',
        intro2:
          ' channel. It was created when the company assigned the M100A demo car project, and only assigned members can read it.',
        profileBtn: 'View assignment',
        profileHref: '/employee/projects',
        notice: 'Private to the 6 people assigned to M100A demo car',
        msgs: [
          {
            who: 'K. Raman',
            ini: 'KR',
            time: '07:05',
            text: 'Morning team. Car end A fit-up today, car end B on Monday. Work orders are below.',
            card: {
              kind: 'WORK ORDER',
              title: 'WO-0412 · Bogie fit-up, car end A',
              meta: 'Bay 2 · owner Ananya I. · due today',
              btn: 'Open work order',
              href: '/employee/tasks',
            },
          },
          {
            who: 'Ananya Iyer',
            ini: 'AI',
            time: '10:24',
            text: 'Fit-up done on car end A. Torque readings uploaded to QC-14.',
            file: { ext: 'XLS', name: 'QC-14_fitup_measurements.xlsx', size: '84 KB', href: '/employee/tasks' },
          },
          {
            who: 'Meera J.',
            ini: 'MJ',
            time: '10:41',
            text: 'Found low torque on bogie mount 3. Raised a snag, please re-torque before the quality walk.',
            card: {
              kind: 'SNAG',
              title: 'SN-118 · Bolt torque low, bogie mount 3',
              meta: 'Major · Bay 2 · fix today',
              btn: 'Open snag',
              href: '/employee/tasks',
            },
          },
          {
            who: 'Vikram N.',
            ini: 'VN',
            time: '11:50',
            text: 'Harness drawings v4 are out from Frankfurt. Review call at 13:00.',
            file: {
              ext: 'PDF',
              name: 'M100A-EL-210 rev D · harness routing.pdf',
              size: '2.4 MB',
              href: '/employee/projects',
            },
            meet: { title: 'Harness routing review', time: 'Today 13:00–13:30 · 5 invited' },
          },
        ],
      },
      quality: {
        title: 'm100a-quality',
        icon: '#',
        kind: 'ch',
        mention: '#m100a-quality',
        intro1: 'This is the very beginning of the private ',
        intro2: ' channel for snags, inspections and supplier issues on the M100A demo car.',
        profileBtn: 'View assignment',
        profileHref: '/employee/projects',
        notice: 'Private to people assigned to M100A demo car',
        msgs: [
          {
            who: 'Meera J.',
            ini: 'MJ',
            time: '09:30',
            text: 'Car body receiving inspection passed. One paint chip logged as minor.',
            card: {
              kind: 'SNAG',
              title: 'SN-117 · Paint chip on body side B',
              meta: 'Minor · receiving',
              btn: 'Open snag',
              href: '/employee/tasks',
            },
          },
          {
            who: 'Divya K.',
            ini: 'DK',
            time: '11:10',
            text: 'Door 2 gap is out of tolerance. Waiting for design to confirm.',
          },
        ],
      },
      seq: {
        title: 'assembly-seq-v4',
        icon: '#',
        kind: 'ch',
        mention: '#assembly-seq-v4',
        intro1: 'This is the very beginning of the private ',
        intro2: ' channel for reviewing the assembly sequence you were assigned to write.',
        profileBtn: 'View assignment',
        profileHref: '/employee/projects',
        notice: 'Private to people assigned to Assembly sequence v4',
        msgs: [
          {
            who: 'Ananya Iyer',
            ini: 'AI',
            time: 'Yesterday',
            text: 'Draft v4 attached for review. Changes are in sections 3 and 5.',
            file: {
              ext: 'DOC',
              name: 'WI-AS-04 assembly sequence v4 (draft).docx',
              size: '310 KB',
              href: '/employee/projects',
            },
          },
          {
            who: 'K. Raman',
            ini: 'KR',
            time: 'Yesterday',
            text: 'Looks good. Add the torque sequence note from CR-015.',
          },
        ],
      },
      kr: {
        title: 'K. Raman',
        icon: 'KR',
        kind: 'dm',
        mention: '@K. Raman · Assembly lead',
        intro1: 'This conversation is just between you and ',
        intro2: '. You are both assigned to M100A demo car. Take a look at their profile to learn more about them.',
        profileBtn: 'View profile',
        profileHref: '/employee/people',
        notice: 'K. Raman is on the plant floor and has paused notifications until 15:30',
        msgs: [
          {
            who: 'K. Raman',
            ini: 'KR',
            time: '08:02',
            text: 'Can you take the 13:00 harness review? I will be on the floor.',
          },
          { who: 'Ananya Iyer', ini: 'AI', time: '08:05', text: 'Yes, I will join and share the notes here after.' },
        ],
      },
      mj: {
        title: 'Meera J.',
        icon: 'MJ',
        kind: 'dm',
        mention: '@Meera J. · Quality engineer',
        intro1: 'This conversation is just between you and ',
        intro2: '. You are both assigned to M100A demo car.',
        profileBtn: 'View profile',
        profileHref: '/employee/people',
        notice: 'Meera J. is active now',
        msgs: [
          {
            who: 'Meera J.',
            ini: 'MJ',
            time: '10:45',
            text: 'Ping me once mount 3 is re-torqued and I will close SN-118.',
          },
        ],
      },
      vn: {
        title: 'Vikram N.',
        icon: 'VN',
        kind: 'dm',
        mention: '@Vikram N. · Software, Frankfurt',
        intro1: 'This conversation is just between you and ',
        intro2: '. You are both assigned to M100A demo car.',
        profileBtn: 'View profile',
        profileHref: '/employee/people',
        notice: 'Vikram N. is in Frankfurt · local time 08:42',
        msgs: [{ who: 'Vikram N.', ini: 'VN', time: '11:52', text: 'Sending the 3D routing view before the call.' }],
      },
      am: {
        title: 'Arun M.',
        icon: 'AM',
        kind: 'dm',
        mention: '@Arun M. · Assembler',
        intro1: 'This conversation is just between you and ',
        intro2: '. You are both assigned to M100A demo car.',
        profileBtn: 'View profile',
        profileHref: '/employee/people',
        notice: 'Arun M. starts the evening shift at 14:00',
        msgs: [{ who: 'Arun M.', ini: 'AM', time: 'Yesterday', text: 'Handover notes received, thanks!' }],
      },
    };
    const ch = this.state.ch,
      cur0 = C[ch];
    const AV = {
      KR: '#4A4A4A',
      AI: '#7B2D36',
      MJ: '#2F4F6F',
      VN: '#3F5F3F',
      SR: '#6A5A2A',
      DK: '#5A3F6A',
      AM: '#4F4F70',
    };
    const IC = {
      mfg: 'M3 21V10l6 4V10l6 4V6l6 3v12zM7 17h2M12 17h2M17 17h2',
      bogie: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
      quality: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
      seq: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    };
    const cur = {
      ...cur0,
      isCh: cur0.kind !== 'dm',
      isDm: cur0.kind === 'dm',
      ic: IC[ch] || IC.mfg,
      badge:
        cur0.kind === 'dm'
          ? 'width: 30px; height: 30px; border-radius: 8px; background: ' +
            AV[cur0.icon] +
            '; color: #FFFFFF; font-size: 12px; font-weight: 900; display: flex; align-items: center; justify-content: center'
          : 'width: 30px; height: 30px; border-radius: 8px; background: #7B2D36; color: #FFFFFF; font-size: 16px; font-weight: 900; display: flex; align-items: center; justify-content: center',
      bigAvatar:
        'width: 150px; height: 150px; border-radius: 14px; background: ' +
        (cur0.kind === 'dm' ? AV[cur0.icon] : '#7B2D36') +
        '; color: #FFFFFF; font-size: 54px; font-weight: 900; display: flex; align-items: center; justify-content: center',
    };
    let SH = [];
    try {
      SH = JSON.parse(window.localStorage.getItem('zebrold.chat.v1') || '[]');
    } catch {}
    const all = cur0.msgs.concat(
      SH.filter((m) => m.ch === ch),
      this.state.extra[ch] || [],
    );
    const msgs = all.map((m) => ({
      ...m,
      hasCard: !!m.card,
      hasFile: !!m.file,
      hasMeet: !!m.meet,
      hasDesc: !!(m.card && m.card.desc),
      card: m.card || {},
      file: m.file || {},
      meet: m.meet || {},
      av:
        'width: 38px; height: 38px; border-radius: 8px; flex: none; background: ' +
        (AV[m.ini] || '#333333') +
        '; color: #FFFFFF; font-size: 13px; font-weight: 900; display: flex; align-items: center; justify-content: center',
    }));
    const row = (on) =>
      'display: flex; align-items: center; gap: 10px; width: 100%; padding: 6px 10px; border: none; border-radius: 7px; cursor: pointer; font: ' +
      (on ? '700' : '400') +
      ' 15px Lato, sans-serif; color: #FFFFFF; background: ' +
      (on ? 'rgba(255,255,255,0.26)' : 'transparent');
    const add = (msg) =>
      this.setState({ extra: { ...this.state.extra, [ch]: (this.state.extra[ch] || []).concat([msg]) } });
    const me = { who: 'Ananya Iyer', ini: 'AI', time: 'Now' };
    const send = () => {
      const t = (this.state.draft || '').trim();
      if (!t) return;
      add({ ...me, text: t });
      this.setState({ draft: '' });
    };
    const dot = (on, border) =>
      'position: absolute; right: -3px; bottom: -3px; width: 9px; height: 9px; border-radius: 50%; border: 2px solid ' +
      border +
      '; background: ' +
      (on ? '#2BAC76' : '#9A9A9A');
    const away = this.state.away;
    return {
      cur,
      msgs,
      draft: this.state.draft,
      presenceText: away ? 'Away' : 'Active',
      presenceDot: dot(!away, '#3B1117'),
      presenceDotRail: dot(!away, '#3B1117'),
      presenceDotInline:
        'width: 9px; height: 9px; border-radius: 50%; background: ' +
        (away ? 'transparent; border: 2px solid rgba(255,255,255,0.12)' : '#2BAC76'),
      onActivity: () => {
        this.last = Date.now();
        if (this.state.away) this.setState({ away: false });
      },
      onType: (e) => this.setState({ draft: e.target.value }),
      onKey: (e) => {
        if (e.key === 'Enter') send();
      },
      send,
      sendStyle:
        'width: 36px; height: 32px; border: none; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; ' +
        (this.state.draft ? 'background: #7B2D36; color: #FFFFFF' : 'background: transparent; color: #6B6D70'),
      tools: [
        { label: 'Threads', icon: 'M4 5h16v11H8l-4 4z', href: '#' },
        { label: 'Huddles', icon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z', href: '#' },
        { label: 'Drafts & sent', icon: 'M3 20l18-8L3 4v6l12 2-12 2z', href: '#' },
        { label: 'Saved', icon: 'M6 3h12v18l-6-4-6 4z', href: '#' },
        {
          label: 'Directories',
          icon: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0',
          href: '/employee/people',
        },
      ],
      rail: [
        { label: 'Home', icon: 'M3 11l9-7 9 7M5 10v10h14V10', href: '/employee/dashboard', on: false },
        {
          label: 'Tasks',
          icon: 'M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11',
          href: '/employee/tasks',
          on: false,
        },
        { label: 'Projects', icon: 'M3 6h6l2 2h10v11H3z', href: '/employee/projects', on: false },
        { label: 'Chat', icon: 'M4 5h16v11H8l-4 4z', href: '/employee/chat', on: true },
        {
          label: 'People',
          icon: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M21 20a6 6 0 0 0-4-5.7',
          href: '/employee/people',
          on: false,
        },
        {
          label: 'Benefits',
          icon: 'M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 2-2 6 0 8v10',
          href: '/employee/lifestyle',
          on: false,
        },
        {
          label: 'ID',
          icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
          href: '/employee/id-card',
          on: false,
        },
      ].map((r) => ({
        ...r,
        box:
          'width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; background: ' +
          (r.on ? 'rgba(255,255,255,0.2)' : 'transparent'),
      })),
      channels: [
        ['mfg', 'manufacturing-dept', 1],
        ['bogie', 'm100a-bogie-fitup', 0],
        ['quality', 'm100a-quality', 2],
        ['seq', 'assembly-seq-v4', 0],
      ]
        .map(([id, name, n]) => [id, name, n + SH.filter((m) => m.ch === id).length])
        .map(([id, name, n]) => ({
          name,
          ic: IC[id],
          unread: n > 0 && ch !== id,
          count: n,
          pick: () => this.setState({ ch: id, draft: '' }),
          style: row(ch === id),
        })),
      dms: [
        ['kr', 'K. Raman', 'KR', 0],
        ['mj', 'Meera J.', 'MJ', 1],
        ['vn', 'Vikram N.', 'VN', 1],
        ['am', 'Arun M.', 'AM', 0],
      ].map(([id, name, ini, on]) => ({
        name,
        ini,
        dot: dot(on, '#7B2D36'),
        pick: () => this.setState({ ch: id, draft: '' }),
        style: row(ch === id),
      })),
      shares: [
        {
          label: '+ Work order',
          go: () =>
            add({
              ...me,
              text: 'Sharing the next job.',
              card: {
                kind: 'WORK ORDER',
                title: 'WO-0413 · Bogie fit-up, car end B',
                meta: 'Bay 2 · due 1 Dec',
                btn: 'Open work order',
                href: '/employee/tasks',
              },
            }),
        },
        {
          label: '+ Drawing',
          go: () =>
            add({
              ...me,
              text: 'Latest interface drawing.',
              file: {
                ext: 'PDF',
                name: 'M100A-ME-104 rev C · bogie to body interface.pdf',
                size: '1.8 MB',
                href: '/employee/projects',
              },
            }),
        },
        {
          label: '+ Snag',
          go: () =>
            add({
              ...me,
              text: 'Raised a new snag.',
              card: {
                kind: 'SNAG',
                title: 'SN-119 · Washer missing, mount 1',
                meta: 'Minor · Bay 2',
                btn: 'Open snag',
                href: '/employee/tasks',
              },
            }),
        },
        {
          label: '+ Part request',
          go: () =>
            add({
              ...me,
              text: 'Requested bolts for car end B.',
              card: {
                kind: 'PART REQUEST',
                title: 'PR-0941 · M12 bolts × 200',
                meta: 'Stores · ready tomorrow',
                btn: 'Open in Parts & stores',
                href: '/employee/tasks',
              },
            }),
        },
        {
          label: '+ Meeting',
          go: () =>
            add({
              ...me,
              text: 'Quick sync on car end B?',
              meet: { title: 'Car end B fit-up sync', time: 'Now · 15 min' },
            }),
        },
      ],
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        onMouseMove={v.onActivity}
        onPointerDown={v.onActivity}
        onKeyDown={v.onActivity}
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'radial-gradient(1500px 760px at 55% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: '#D1D2D3',
        }}
      >
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '8px 16px 8px 96px', color: '#F3E3E6' }}
        >
          <Link
            to="/employee/dashboard"
            aria-label="Back to portal"
            style={{ color: '#F3E3E6', display: 'flex', padding: '4px' }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
          </Link>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />
          </svg>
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
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" />
            </svg>
            <input
              aria-label="Search"
              placeholder="Search Zebrold IHL"
              style={{
                flex: '1',
                border: 'none',
                background: 'transparent',
                color: '#FFFFFF',
                font: '15px Lato, sans-serif',
              }}
            />
          </label>
          <span
            title={v.presenceText}
            style={{
              position: 'relative',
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
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-label="Ananya Iyer">
              <circle cx="12" cy="8.5" r="4.2" />
              <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
            </svg>
            <span style={css(v.presenceDot)} />
          </span>
        </div>
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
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
              to="/employee/dashboard"
              aria-label="Zebrold portal"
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
            {v.rail.map((r, ix) => (
              <SmartLink
                key={ix}
                href={r.href}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11.5px',
                  fontWeight: '700',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                }}
              >
                <span style={css(r.box)}>
                  <Icon d={r.icon} />
                </span>
                <span>{r.label}</span>
              </SmartLink>
            ))}
            <span style={{ flex: '1' }} />
            <Link
              to="/employee/login"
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-label="Ananya Iyer">
                <circle cx="12" cy="8.5" r="4.2" />
                <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
              </svg>
              <span style={css(v.presenceDotRail)} />
            </Link>
          </nav>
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
              color: '#F6E9EB',
              display: 'flex',
              flexDirection: 'column',
              gap: '1px',
            }}
          >
            <div
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px 4px' }}
            >
              <span style={{ fontSize: '20px', fontWeight: '900', color: '#FFFFFF' }}>Zebrold IHL ▾</span>
            </div>
            <div
              style={{
                padding: '0 8px 12px',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: '#F3E3E6',
              }}
            >
              <span style={css(v.presenceDotInline)} />
              <span>{v.presenceText}</span>
              <span style={{ opacity: '0.7' }}>· Away after 5 min idle</span>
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
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" />
              </svg>
              <input
                aria-label="Find a conversation"
                placeholder="Find a conversation…"
                style={{
                  flex: '1',
                  border: 'none',
                  background: 'transparent',
                  color: '#FFFFFF',
                  font: '14px Lato, sans-serif',
                }}
              />
            </label>
            {v.tools.map((t, ix) => (
              <SmartLink
                key={ix}
                href={t.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '6px 10px',
                  borderRadius: '7px',
                  color: '#F3E3E6',
                  textDecoration: 'none',
                  fontSize: '15px',
                }}
              >
                <Icon d={t.icon} size={17} />
                <span>{t.label}</span>
              </SmartLink>
            ))}
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.18)', margin: '10px 6px' }} />
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#E2C3C8', padding: '6px 10px 4px' }}>
              {'▾ Channels · department & projects'}
            </div>
            {v.channels.map((c, ix) => (
              <button key={ix} type="button" onClick={c.pick} style={css(c.style)}>
                <span
                  style={{
                    opacity: '0.9',
                    width: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon d={c.ic} size={16} color="currentColor" strokeWidth={2} />
                </span>
                <span style={{ flex: '1', textAlign: 'left' }}>{c.name}</span>
                {c.unread ? (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '900',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#F2B8C1',
                      borderRadius: '999px',
                      padding: '1px 7px',
                    }}
                  >
                    {c.count}
                  </span>
                ) : null}
              </button>
            ))}
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#E2C3C8', padding: '12px 10px 4px' }}>
              ▾ Direct messages
            </div>
            {v.dms.map((c, ix) => (
              <button key={ix} type="button" onClick={c.pick} style={css(c.style)}>
                <span
                  style={{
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
                  }}
                >
                  <span>{c.ini}</span>
                  <span style={css(c.dot)} />
                </span>
                <span style={{ flex: '1', textAlign: 'left' }}>{c.name}</span>
              </button>
            ))}
            <div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '700',
                  color: '#E2C3C8',
                  padding: '14px 10px 4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                Quick links
              </div>
              <a
                href="https://meet.google.com/new"
                target="_blank"
                rel="noopener"
                style={{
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
                }}
              >
                <span
                  style={{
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
                  }}
                >
                  <img
                    src={media.googleMeetLogo}
                    alt="Google Meet logo"
                    style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                  />
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Google Meet</span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }}>↗</span>
              </a>
              <a
                href="https://zoom.us/start/videomeeting"
                target="_blank"
                rel="noopener"
                style={{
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
                }}
              >
                <span
                  style={{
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
                  }}
                >
                  <img
                    src={media.zoomLogo}
                    alt="Zoom logo"
                    style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                  />
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Zoom</span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }}>↗</span>
              </a>
              <a
                href="https://www.swiggy.com"
                target="_blank"
                rel="noopener"
                style={{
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
                }}
              >
                <span
                  style={{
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
                  }}
                >
                  <img
                    src={media.swiggyLogo}
                    alt="Swiggy logo"
                    style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                  />
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Order on Swiggy
                </span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }}>↗</span>
              </a>
              <a
                href="https://www.zomato.com"
                target="_blank"
                rel="noopener"
                style={{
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
                }}
              >
                <span
                  style={{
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
                  }}
                >
                  <img
                    src={media.zomatoLogo}
                    alt="Zomato logo"
                    style={{ width: '34px', height: '34px', objectFit: 'cover' }}
                  />
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Order on Zomato
                </span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }}>↗</span>
              </a>
              <a
                href="https://www.zebrold.de"
                target="_blank"
                rel="noopener"
                style={{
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
                }}
              >
                <span
                  style={{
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
                  }}
                >
                  <img
                    src={media.zebroldIhlLogo}
                    alt="Zebrold IHL logo"
                    style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                  />
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Zebrold IHL website
                </span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }}>↗</span>
              </a>
              <a
                href="https://www.linkedin.com/company/zebrold"
                target="_blank"
                rel="noopener"
                style={{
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
                }}
              >
                <span
                  style={{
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
                  }}
                >
                  <img
                    src={media.linkedinLogo}
                    alt="LinkedIn logo"
                    style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                  />
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Zebrold IHL on LinkedIn
                </span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }}>↗</span>
              </a>
              <a
                href="data:text/plain;charset=utf-8,Zebrold%20IHL%20employee%20handbook%20and%20policies%20(demo%20copy)"
                download="Zebrold_Handbook.txt"
                style={{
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
                }}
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
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {'Policies & handbook'}
                </span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }} />
              </a>
              <a
                href="mailto:it-helpdesk@zebrold.in?subject=Help%20request"
                style={{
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
                }}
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
                  <Icon name="help" size={15} strokeWidth={2.1} />
                </span>
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>IT help desk</span>
                <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: '0.6' }} />
              </a>
            </div>
            <div
              style={{
                marginTop: 'auto',
                padding: '10px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.1)',
                fontSize: '12.5px',
                lineHeight: '1.45',
                color: '#F3E3E6',
              }}
            >
              Your department and project channels, plus direct messages with any colleague.
            </div>
          </aside>
          <main
            style={{
              flex: '999 1 560px',
              minWidth: '0',
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#E3D3D6',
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
                padding: '14px 22px 4px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Icon name="star" size={22} strokeWidth={1.8} />
                <span style={css(v.cur?.badge)}>
                  {v.cur?.isCh ? <Icon d={v.cur?.ic} size={18} color="currentColor" strokeWidth={2.2} /> : null}
                  {v.cur?.isDm ? (
                    <>
                      <span>{v.cur?.icon}</span>
                    </>
                  ) : null}
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900', color: '#F5ECEE' }}>{v.cur?.title}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <Link
                  to="/employee/chat"
                  aria-label="Start a huddle or meeting"
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z" />
                  </svg>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </Link>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0" />
                </svg>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" />
                </svg>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5h.01M12 12h.01M12 19h.01" />
                </svg>
              </div>
            </div>
            <div
              role="tablist"
              style={{
                display: 'flex',
                gap: '6px',
                padding: '0 22px',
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
                  color: '#F5ECEE',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#F5ECEE" aria-hidden="true">
                  <path d="M4 5h16v11H8l-4 4z" />
                </svg>
                Messages
              </span>
              <Link
                to="/employee/projects"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  fontSize: '15px',
                  color: '#E3D3D6',
                  textDecoration: 'none',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 4h10l4 4v12H5zM12 9v6M9 12h6" />
                </svg>
                Add canvas
              </Link>
              <Link
                to="/employee/projects"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  fontSize: '15px',
                  color: '#E3D3D6',
                  textDecoration: 'none',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M8 4h9l3 3v13H8zM4 8v12h12" />
                </svg>
                Files and links
              </Link>
              <Link
                to="/employee/tasks"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  fontSize: '15px',
                  color: '#E3D3D6',
                  textDecoration: 'none',
                }}
              >
                Work orders
              </Link>
              <span style={{ padding: '10px 12px', fontSize: '18px', color: '#E3D3D6' }}>+</span>
            </div>
            <div
              style={{
                flex: '1',
                padding: '0 22px 10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div style={{ padding: '32px 0 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <span style={{ fontSize: '26px', fontWeight: '900', color: '#F5ECEE' }}>{v.cur?.title}</span>
                </div>
                <p
                  style={{
                    fontSize: '17px',
                    lineHeight: '1.55',
                    color: '#E3D3D6',
                    margin: '18px 0 0',
                    maxWidth: '900px',
                  }}
                >
                  {v.cur?.intro1}
                  <span
                    style={{
                      color: '#1D9BD1',
                      background: 'rgba(29,155,209,0.12)',
                      padding: '1px 4px',
                      borderRadius: '4px',
                    }}
                  >
                    {v.cur?.mention}
                  </span>
                  {v.cur?.intro2}
                </p>
                <SmartLink
                  href={v.cur?.profileHref}
                  style={{
                    display: 'inline-block',
                    marginTop: '14px',
                    padding: '9px 18px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    color: '#F5ECEE',
                    fontWeight: '700',
                    fontSize: '15px',
                    textDecoration: 'none',
                  }}
                >
                  {v.cur?.profileBtn}
                </SmartLink>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
                <span style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
                <span
                  style={{
                    padding: '6px 16px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '999px',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#F5ECEE',
                  }}
                >
                  Saturday, 28 November ▾
                </span>
                <span style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
              </div>
              {v.msgs.map((m, ix) => (
                <div key={ix} style={{ display: 'flex', gap: '12px', padding: '8px 8px', borderRadius: '6px' }}>
                  <span style={css(m.av)}>{m.ini}</span>
                  <div style={{ flex: '1', minWidth: '0' }}>
                    <div>
                      <span style={{ fontWeight: '900', fontSize: '15.5px', color: '#F5ECEE' }}>{m.who}</span>{' '}
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA', marginLeft: '6px' }}>{m.time}</span>
                    </div>
                    <div style={{ fontSize: '15.5px', lineHeight: '1.5', marginTop: '2px', color: '#E3D3D6' }}>
                      {m.text}
                    </div>
                    {m.hasCard ? (
                      <div
                        style={{
                          marginTop: '8px',
                          maxWidth: '540px',
                          background: 'rgba(255,255,255,0.065)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderLeft: '4px solid #B9A6AA',
                          borderRadius: '6px',
                          padding: '12px 14px',
                        }}
                      >
                        <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.08em', color: '#B9A6AA' }}>
                          {m.card?.kind}
                        </div>
                        <div style={{ fontWeight: '900', fontSize: '15px', marginTop: '3px', color: '#F5ECEE' }}>
                          {m.card?.title}
                        </div>
                        <div style={{ fontSize: '13.5px', color: '#B9A6AA', marginTop: '2px' }}>{m.card?.meta}</div>
                        {m.hasDesc ? (
                          <div style={{ fontSize: '13.5px', color: '#E9DCDE', lineHeight: '1.5', marginTop: '6px' }}>
                            {m.card?.desc}
                          </div>
                        ) : null}{' '}
                        <SmartLink
                          href={m.card?.href}
                          style={{
                            display: 'inline-block',
                            marginTop: '10px',
                            padding: '7px 14px',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '6px',
                            fontSize: '13.5px',
                            fontWeight: '700',
                            textDecoration: 'none',
                          }}
                        >
                          {m.card?.btn}
                        </SmartLink>
                      </div>
                    ) : null}{' '}
                    {m.hasFile ? (
                      <SmartLink
                        href={m.file?.href}
                        style={{
                          marginTop: '8px',
                          maxWidth: '440px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          background: 'rgba(255,255,255,0.065)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '8px',
                          padding: '10px 12px',
                          textDecoration: 'none',
                        }}
                      >
                        <span
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                            fontWeight: '900',
                          }}
                        >
                          {m.file?.ext}
                        </span>
                        <span style={{ flex: '1', minWidth: '0' }}>
                          <span style={{ display: 'block', fontWeight: '700', fontSize: '14.5px', color: '#F5ECEE' }}>
                            {m.file?.name}
                          </span>
                          <span style={{ display: 'block', fontSize: '12.5px', color: '#B9A6AA' }}>
                            {m.file?.size} · opens in the portal
                          </span>
                        </span>
                      </SmartLink>
                    ) : null}{' '}
                    {m.hasMeet ? (
                      <div
                        style={{
                          marginTop: '8px',
                          maxWidth: '480px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          background: 'rgba(255,255,255,0.065)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '8px',
                          padding: '12px',
                        }}
                      >
                        <span
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: '#7B2D36',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M3 7h12v10H3zM15 10l6-3v10l-6-3" />
                          </svg>
                        </span>
                        <span style={{ flex: '1' }}>
                          <span style={{ display: 'block', fontWeight: '900', fontSize: '14.5px', color: '#F5ECEE' }}>
                            {m.meet?.title}
                          </span>
                          <span style={{ display: 'block', fontSize: '12.5px', color: '#B9A6AA' }}>{m.meet?.time}</span>
                        </span>
                        <Link
                          to="/employee/chat"
                          style={{
                            padding: '8px 14px',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '6px',
                            fontSize: '13.5px',
                            fontWeight: '700',
                            textDecoration: 'none',
                          }}
                        >
                          Join
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: '0 22px 18px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  background: 'rgba(255,255,255,0.065)',
                  borderRadius: '8px 8px 0 0',
                  fontSize: '14px',
                  color: '#E3D3D6',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B9A6AA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0" />
                </svg>
                <span>{v.cur?.notice}</span>
              </div>
              <div
                style={{
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '0 0 8px 8px',
                  background: 'rgba(255,255,255,0.065)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '18px',
                    padding: '10px 14px',
                    color: '#B9A6AA',
                    fontSize: '16px',
                  }}
                >
                  <b>B</b>
                  <i style={{ fontFamily: 'Georgia, serif' }}>I</i>
                  <u>U</u>
                  <s>S</s>
                  <span>¶</span>
                  <span style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.12)' }} />
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B9A6AA"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />
                  </svg>
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B9A6AA"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M10 6h10M10 12h10M10 18h10M4 6h1M4 12h1M4 18h1" />
                  </svg>
                  <span style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.12)' }} />
                  <span>{'</>'}</span>
                </div>
                <input
                  aria-label="Message"
                  value={v.draft ?? ''}
                  onChange={v.onType}
                  onKeyDown={v.onKey}
                  placeholder={`Message ${v.cur?.title ?? ''}`}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    border: 'none',
                    padding: '10px 16px',
                    background: 'transparent',
                    color: '#F5ECEE',
                    font: '16px Lato, sans-serif',
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '8px 12px 10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#E3D3D6',
                      fontSize: '18px',
                    }}
                  >
                    +
                  </span>
                  <span style={{ color: '#B9A6AA', textDecoration: 'underline', fontSize: '15px' }}>Aa</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B9A6AA"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
                  </svg>
                  <span style={{ color: '#B9A6AA', fontSize: '17px' }}>@</span>
                  <span style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.12)' }} />
                  <Link to="/employee/chat" aria-label="Start video meeting" style={{ display: 'flex' }}>
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#B9A6AA"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M3 7h12v10H3zM15 10l6-3v10l-6-3" />
                    </svg>
                  </Link>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#B9A6AA"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3" />
                  </svg>
                  <span style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.12)' }} />
                  {v.shares.map((s, ix) => (
                    <button
                      key={ix}
                      type="button"
                      onClick={s.go}
                      style={{
                        height: '28px',
                        padding: '0 10px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'transparent',
                        color: '#E3D3D6',
                        borderRadius: '6px',
                        font: '700 12.5px Lato, sans-serif',
                        cursor: 'pointer',
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                  <span style={{ flex: '1' }} />
                  <button type="button" onClick={v.send} aria-label="Send" style={css(v.sendStyle)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M3 20l18-8L3 4v6l12 2-12 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }
}
