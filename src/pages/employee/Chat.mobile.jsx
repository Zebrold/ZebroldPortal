import { Component, Fragment } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { TabBar } from '../../components/shell/Employee.jsx';

export default class EmployeeChatMobile extends Component {
  constructor(p) {
    super(p);
    this.state = { ch: 'kr', view: 'conv', q: '', draft: '', extra: {}, away: false };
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
      KR: '#5A5A5A',
      AI: '#7B2D36',
      MJ: '#2F4F6F',
      VN: '#3F6F4F',
      SR: '#6A5A2A',
      DK: '#5A3F6A',
      AM: '#4F4F70',
    };
    const ON = { kr: 0, mj: 1, vn: 1, am: 0 };
    const IC = {
      mfg: 'M3 21V10l6 4V10l6 4V6l6 3v12zM7 17h2M12 17h2M17 17h2',
      bogie: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
      quality: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
      seq: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    };
    const dot = (on, border) =>
      'position: absolute; right: -3px; bottom: -3px; width: 10px; height: 10px; border-radius: 50%; border: 2px solid ' +
      border +
      '; background: ' +
      (on ? '#2BAC76' : '#8A7A7D');
    const isDm = cur0.kind === 'dm';
    const role = isDm ? cur0.mention.split(' · ')[1] || '' : '';
    const cur = {
      ...cur0,
      isCh: !isDm,
      isDm,
      mention: isDm ? cur0.mention.split(' · ')[0] : cur0.mention,
      sub: isDm ? (ON[ch] ? 'Active' : 'Away') + ' · ' + role : cur0.notice,
      dot: isDm ? dot(ON[ch], '#2A0F14') : 'display: none',
      badge:
        'position: relative; width: 38px; height: 38px; flex: none; border-radius: 50%; background: ' +
        (isDm ? AV[cur0.icon] : '#7B2D36') +
        '; color: #FFFFFF; font-size: ' +
        (isDm ? '13px' : '18px') +
        '; font-weight: 900; display: flex; align-items: center; justify-content: center',
      bigAvatar:
        'width: 84px; height: 84px; border-radius: 22px; background: ' +
        (isDm ? AV[cur0.icon] : '#7B2D36') +
        '; color: #FFFFFF; font-size: 30px; font-weight: 900; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 28px rgba(0,0,0,0.35)',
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
        'width: 38px; height: 38px; border-radius: 11px; flex: none; background: ' +
        (AV[m.ini] || '#444444') +
        '; color: #FFFFFF; font-size: 13px; font-weight: 900; display: flex; align-items: center; justify-content: center',
    }));
    const add = (msg) =>
      this.setState({ sh: false, extra: { ...this.state.extra, [ch]: (this.state.extra[ch] || []).concat([msg]) } });
    const me = { who: 'Ananya Iyer', ini: 'AI', time: 'Now' };
    const send = () => {
      const t = (this.state.draft || '').trim();
      if (!t) return;
      add({ ...me, text: t });
      this.setState({ draft: '' });
    };
    const lastOf = (id) => {
      const a = C[id].msgs.concat(this.state.extra[id] || []);
      const l = a[a.length - 1];
      return l ? l : { text: '', time: '' };
    };
    const q = (this.state.q || '').toLowerCase();
    const open = (id) => () => this.setState({ ch: id, view: 'conv', draft: '' });
    return {
      isList: this.state.view === 'list',
      isConv: this.state.view === 'conv',
      cur,
      msgs,
      draft: this.state.draft,
      hasDraft: !!(this.state.draft || '').trim(),
      noDraft: !(this.state.draft || '').trim(),
      q: this.state.q,
      onQ: (e) => this.setState({ q: e.target.value }),
      back: () => this.setState({ view: 'list' }),
      newMsg: () => this.setState({ ch: 'mj', view: 'conv' }),
      toggleShares: () => this.setState({ sh: !this.state.sh }),
      showShares: !!this.state.sh,
      onActivity: () => {
        this.last = Date.now();
        if (this.state.away) this.setState({ away: false });
      },
      onType: (e) => this.setState({ draft: e.target.value }),
      onKey: (e) => {
        if (e.key === 'Enter') send();
      },
      send,
      tools: [
        { label: 'Threads', icon: 'M4 5h16v11H8l-4 4z', href: '/employee/chat' },
        { label: 'Huddles', icon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z', href: '/employee/chat' },
        { label: 'Saved', icon: 'M6 3h12v18l-6-4-6 4z', href: '/employee/chat' },
        { label: 'People', icon: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0', href: '/employee/people' },
      ],
      channels: [
        ['mfg', 'manufacturing-dept', 1],
        ['bogie', 'm100a-bogie-fitup', 0],
        ['quality', 'm100a-quality', 2],
        ['seq', 'assembly-seq-v4', 0],
      ]
        .map(([id, name, n]) => [id, name, n + SH.filter((m) => m.ch === id).length])
        .filter(([id, name]) => !q || name.includes(q))
        .map(([id, name, n]) => ({
          name,
          ic: IC[id],
          unread: n > 0,
          count: n,
          w: n > 0 ? 900 : 600,
          last: lastOf(id).text,
          pick: open(id),
        })),
      dms: [
        ['kr', 'K. Raman', 'KR'],
        ['mj', 'Meera J.', 'MJ'],
        ['vn', 'Vikram N.', 'VN'],
        ['am', 'Arun M.', 'AM'],
      ]
        .filter(([id, name]) => !q || name.toLowerCase().includes(q))
        .map(([id, name, ini]) => ({
          name,
          ini,
          time: lastOf(id).time,
          last: lastOf(id).text,
          dot: dot(ON[id], '#24100F'),
          av:
            'position: relative; width: 40px; height: 40px; flex: none; border-radius: 12px; background: ' +
            AV[ini] +
            '; color: #FFFFFF; font-size: 13px; font-weight: 900; display: flex; align-items: center; justify-content: center',
          pick: open(id),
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
        onPointerDown={v.onActivity}
        onKeyDown={v.onActivity}
        style={{
          width: '100%',
          minHeight: '100dvh',
          overflowX: 'clip',
          display: 'flex',
          flexDirection: 'column',
          background: 'radial-gradient(120% 60% at 50% 0%, #3A1219 0%, #1A0A0D 55%, #130709 100%)',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: '#F5ECEE',
        }}
      >
        {v.isList ? (
          <>
            <header
              style={{
                padding: '18px 16px 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Link
                to="/employee/dashboard"
                style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#F5ECEE' }}
              >
                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={media.zebroldLogo}
                    alt="Zebrold logo"
                    style={{ height: '22px', width: '32px', objectFit: 'contain' }}
                  />
                </span>
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: '900', fontSize: '20px' }}>Zebrold IHL</span>
                  <span style={{ fontSize: '12px', color: '#B9A6AA' }}>Team Chat</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={v.newMsg}
                aria-label="New message"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                  border: '1px solid rgba(255,255,255,0.13)',
                }}
              >
                <Icon name="pencil" />
              </button>
            </header>
            <div style={{ padding: '8px 16px 4px' }}>
              <label
                style={{
                  height: '44px',
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '0 16px',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                  border: '1px solid rgba(255,255,255,0.13)',
                }}
              >
                <Icon name="search-long" size={18} color="#B9A6AA" />
                <input
                  aria-label="Search chat"
                  value={v.q ?? ''}
                  onChange={v.onQ}
                  placeholder="Jump to or search…"
                  style={{
                    flex: '1',
                    minWidth: '0',
                    border: 'none',
                    background: 'transparent',
                    color: '#F5ECEE',
                    font: '15px Lato, sans-serif',
                  }}
                />
              </label>
            </div>
            <div
              style={{
                display: 'flex',
                gap: '8px',
                padding: '12px 16px 4px',
                overflowX: 'auto',
                scrollbarWidth: 'none',
              }}
            >
              {v.tools.map((t, ix) => (
                <SmartLink
                  key={ix}
                  href={t.href}
                  style={{
                    flex: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '9px 14px',
                    borderRadius: '999px',
                    textDecoration: 'none',
                    color: '#F5ECEE',
                    fontSize: '13.5px',
                    fontWeight: '700',
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(18px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                    border: '1px solid rgba(255,255,255,0.13)',
                  }}
                >
                  <Icon d={t.icon} size={16} color="#E7C6CC" strokeWidth={2} />
                  <span>{t.label}</span>
                </SmartLink>
              ))}
            </div>
            <section
              style={{
                margin: '14px 12px 0',
                padding: '8px',
                borderRadius: '22px',
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(18px) saturate(160%)',
                WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                border: '1px solid rgba(255,255,255,0.13)',
              }}
            >
              <div
                style={{
                  padding: '8px 10px 6px',
                  fontSize: '12px',
                  fontWeight: '900',
                  letterSpacing: '0.08em',
                  color: '#B9A6AA',
                }}
              >
                CHANNELS
              </div>
              {v.channels.map((c, ix) => (
                <Fragment key={ix}>
                  {' '}
                  <button
                    type="button"
                    onClick={c.pick}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '9px 10px',
                      border: 'none',
                      borderRadius: '14px',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: '#F5ECEE',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        width: '38px',
                        height: '38px',
                        flex: 'none',
                        borderRadius: '11px',
                        background: 'rgba(123,45,54,0.55)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon d={c.ic} size={19} />
                    </span>
                    <span style={{ flex: '1', minWidth: '0' }}>
                      <span style={css(`display: block; font-size: 15.5px; font-weight: ${c.w ?? ''}`)}>
                        # {c.name}
                      </span>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '12.5px',
                          color: '#B9A6AA',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {c.last}
                      </span>
                    </span>
                    {c.unread ? (
                      <span
                        style={{
                          minWidth: '22px',
                          height: '22px',
                          padding: '0 6px',
                          boxSizing: 'border-box',
                          borderRadius: '999px',
                          background: '#C9475A',
                          color: '#FFFFFF',
                          fontSize: '12px',
                          fontWeight: '900',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {c.count}
                      </span>
                    ) : null}
                  </button>{' '}
                </Fragment>
              ))}
            </section>
            <section
              style={{
                margin: '12px 12px 0',
                padding: '8px',
                borderRadius: '22px',
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(18px) saturate(160%)',
                WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                border: '1px solid rgba(255,255,255,0.13)',
              }}
            >
              <div
                style={{
                  padding: '8px 10px 6px',
                  fontSize: '12px',
                  fontWeight: '900',
                  letterSpacing: '0.08em',
                  color: '#B9A6AA',
                }}
              >
                DIRECT MESSAGES
              </div>
              {v.dms.map((d, ix) => (
                <Fragment key={ix}>
                  {' '}
                  <button
                    type="button"
                    onClick={d.pick}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '9px 10px',
                      border: 'none',
                      borderRadius: '14px',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: '#F5ECEE',
                      textAlign: 'left',
                    }}
                  >
                    <span style={css(d.av)}>
                      <span>{d.ini}</span>
                      <span style={css(d.dot)} />
                    </span>
                    <span style={{ flex: '1', minWidth: '0' }}>
                      <span style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                        <span style={{ fontSize: '15.5px', fontWeight: '700' }}>{d.name}</span>
                        <span style={{ fontSize: '12px', color: '#9C878B' }}>{d.time}</span>
                      </span>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '12.5px',
                          color: '#B9A6AA',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {d.last}
                      </span>
                    </span>
                  </button>{' '}
                </Fragment>
              ))}
            </section>
            <div style={{ flex: '1', minHeight: '18px' }} />
          </>
        ) : null}
        {v.isConv ? (
          <>
            <header
              style={{
                position: 'sticky',
                top: '0',
                zIndex: '20',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 12px 12px',
                background:
                  'linear-gradient(180deg, rgba(26,10,13,0.92) 0%, rgba(26,10,13,0.6) 75%, rgba(26,10,13,0) 100%)',
              }}
            >
              <button
                type="button"
                onClick={v.back}
                aria-label="Back to all chats"
                style={{
                  width: '46px',
                  height: '46px',
                  flex: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                  border: '1px solid rgba(255,255,255,0.13)',
                }}
              >
                <Icon name="chevron-left" size={22} />
              </button>
              <SmartLink
                href={v.cur?.profileHref}
                style={{
                  flex: '1',
                  minWidth: '0',
                  height: '52px',
                  boxSizing: 'border-box',
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '0 14px 0 6px',
                  textDecoration: 'none',
                  color: '#F5ECEE',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                  border: '1px solid rgba(255,255,255,0.13)',
                }}
              >
                <span style={css(v.cur?.badge)}>
                  {v.cur?.isCh ? <>#</> : null}
                  {v.cur?.isDm ? (
                    <>
                      <span>{v.cur?.icon}</span>
                    </>
                  ) : null}
                  <span style={css(v.cur?.dot)} />
                </span>
                <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '15.5px',
                      fontWeight: '900',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    <span>{v.cur?.title}</span>
                    <Icon name="chevron-right" size={14} color="#B9A6AA" strokeWidth={2.2} />
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      color: '#B9A6AA',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {v.cur?.sub}
                  </span>
                </span>
              </SmartLink>
              <span
                style={{
                  height: '52px',
                  boxSizing: 'border-box',
                  flex: 'none',
                  borderRadius: '999px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '0 6px',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                  border: '1px solid rgba(255,255,255,0.13)',
                }}
              >
                <Link
                  to="/employee/chat"
                  aria-label="Start a huddle"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="headset" />
                </Link>
                <Link
                  to="/employee/chat"
                  aria-label="Start a video call"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="video" />
                </Link>
              </span>
            </header>
            <div style={{ padding: '10px 18px 6px' }}>
              <div style={{ marginTop: '14px', fontSize: '24px', fontWeight: '900' }}>{v.cur?.title}</div>
              <p style={{ fontSize: '15px', lineHeight: '1.55', color: '#D9C8CB', margin: '8px 0 0' }}>
                {v.cur?.intro1}
                <span
                  style={{
                    color: '#F2B8C1',
                    background: 'rgba(201,71,90,0.22)',
                    padding: '1px 5px',
                    borderRadius: '5px',
                    fontWeight: '700',
                  }}
                >
                  {v.cur?.mention}
                </span>
                {v.cur?.intro2}
              </p>
              <SmartLink
                href={v.cur?.profileHref}
                style={{
                  display: 'inline-flex',
                  marginTop: '14px',
                  padding: '10px 18px',
                  borderRadius: '999px',
                  color: '#F5ECEE',
                  fontWeight: '700',
                  fontSize: '14px',
                  textDecoration: 'none',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                  border: '1px solid rgba(255,255,255,0.13)',
                }}
              >
                {v.cur?.profileBtn}
              </SmartLink>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', margin: '14px 18px 6px' }}>
              <span style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.1)' }} />
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  color: '#E7D6D9',
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(18px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                  border: '1px solid rgba(255,255,255,0.13)',
                }}
              >
                Today
              </span>
              <span style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.1)' }} />
            </div>
            <div style={{ padding: '0 10px 8px', display: 'flex', flexDirection: 'column' }}>
              {v.msgs.map((m, ix) => (
                <div key={ix} style={{ display: 'flex', gap: '11px', padding: '9px 8px' }}>
                  <span style={css(m.av)}>{m.ini}</span>
                  <div style={{ flex: '1', minWidth: '0' }}>
                    <div>
                      <span style={{ fontWeight: '900', fontSize: '15px', color: '#FFFFFF' }}>{m.who}</span>{' '}
                      <span style={{ fontSize: '12px', color: '#9C878B', marginLeft: '4px' }}>{m.time}</span>
                    </div>
                    <div style={{ fontSize: '15px', lineHeight: '1.5', marginTop: '2px', color: '#E9DCDE' }}>
                      {m.text}
                    </div>
                    {m.hasCard ? (
                      <div
                        style={{
                          marginTop: '8px',
                          borderRadius: '16px',
                          padding: '12px 14px',
                          borderLeft: '3px solid #C9475A',
                          background: 'rgba(255,255,255,0.08)',
                          backdropFilter: 'blur(18px) saturate(160%)',
                          WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                          border: '1px solid rgba(255,255,255,0.13)',
                        }}
                      >
                        <div
                          style={{ fontSize: '10.5px', fontWeight: '900', letterSpacing: '0.08em', color: '#E7A3AE' }}
                        >
                          {m.card?.kind}
                        </div>
                        <div style={{ fontWeight: '900', fontSize: '14.5px', marginTop: '3px' }}>{m.card?.title}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{m.card?.meta}</div>
                        {m.hasDesc ? (
                          <div style={{ fontSize: '12.5px', color: '#E9DCDE', lineHeight: '1.5', marginTop: '6px' }}>
                            {m.card?.desc}
                          </div>
                        ) : null}{' '}
                        <SmartLink
                          href={m.card?.href}
                          style={{
                            display: 'inline-block',
                            marginTop: '10px',
                            padding: '8px 14px',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '999px',
                            fontSize: '13px',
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
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          borderRadius: '16px',
                          padding: '10px 12px',
                          textDecoration: 'none',
                          color: '#F5ECEE',
                          background: 'rgba(255,255,255,0.08)',
                          backdropFilter: 'blur(18px) saturate(160%)',
                          WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                          border: '1px solid rgba(255,255,255,0.13)',
                        }}
                      >
                        <span
                          style={{
                            width: '40px',
                            height: '40px',
                            flex: 'none',
                            borderRadius: '11px',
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
                          <span
                            style={{
                              display: 'block',
                              fontWeight: '700',
                              fontSize: '13.5px',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {m.file?.name}
                          </span>
                          <span style={{ display: 'block', fontSize: '12px', color: '#B9A6AA' }}>
                            {m.file?.size} · opens in the portal
                          </span>
                        </span>
                      </SmartLink>
                    ) : null}{' '}
                    {m.hasMeet ? (
                      <div
                        style={{
                          marginTop: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          borderRadius: '16px',
                          padding: '10px 12px',
                          background: 'rgba(255,255,255,0.08)',
                          backdropFilter: 'blur(18px) saturate(160%)',
                          WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                          border: '1px solid rgba(255,255,255,0.13)',
                        }}
                      >
                        <span
                          style={{
                            width: '40px',
                            height: '40px',
                            flex: 'none',
                            borderRadius: '50%',
                            background: '#7B2D36',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Icon name="video" />
                        </span>
                        <span style={{ flex: '1', minWidth: '0' }}>
                          <span style={{ display: 'block', fontWeight: '900', fontSize: '14px' }}>{m.meet?.title}</span>
                          <span style={{ display: 'block', fontSize: '12px', color: '#B9A6AA' }}>{m.meet?.time}</span>
                        </span>
                        <Link
                          to="/employee/chat"
                          style={{
                            padding: '8px 14px',
                            background: '#2BAC76',
                            color: '#FFFFFF',
                            borderRadius: '999px',
                            fontSize: '13px',
                            fontWeight: '800',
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
            <div style={{ marginTop: 'auto', position: 'sticky', bottom: '90px', zIndex: '25', padding: '6px 12px 0' }}>
              {v.showShares ? (
                <div
                  style={{
                    display: 'flex',
                    gap: '6px',
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    paddingBottom: '8px',
                  }}
                >
                  {v.shares.map((x, ix) => (
                    <button
                      key={ix}
                      type="button"
                      onClick={x.go}
                      style={{
                        flex: 'none',
                        height: '30px',
                        padding: '0 12px',
                        borderRadius: '999px',
                        cursor: 'pointer',
                        color: '#E7D6D9',
                        fontSize: '12.5px',
                        fontWeight: '700',
                        background: 'rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(18px) saturate(160%)',
                        WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                        border: '1px solid rgba(255,255,255,0.13)',
                      }}
                    >
                      {x.label}
                    </button>
                  ))}
                </div>
              ) : null}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={v.toggleShares}
                  aria-label="Add"
                  style={{
                    width: '48px',
                    height: '48px',
                    flex: 'none',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(18px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                    border: '1px solid rgba(255,255,255,0.13)',
                  }}
                >
                  <Icon name="plus" size={22} />
                </button>
                <label
                  style={{
                    flex: '1',
                    minWidth: '0',
                    height: '48px',
                    boxSizing: 'border-box',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0 6px 0 18px',
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(18px) saturate(160%)',
                    WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                    border: '1px solid rgba(255,255,255,0.13)',
                  }}
                >
                  <input
                    aria-label="Message"
                    value={v.draft ?? ''}
                    onChange={v.onType}
                    onKeyDown={v.onKey}
                    placeholder={`Message ${v.cur?.title ?? ''}`}
                    style={{
                      flex: '1',
                      minWidth: '0',
                      border: 'none',
                      background: 'transparent',
                      color: '#F5ECEE',
                      font: '15.5px Lato, sans-serif',
                    }}
                  />
                  {v.hasDraft ? (
                    <button
                      type="button"
                      onClick={v.send}
                      aria-label="Send"
                      style={{
                        width: '38px',
                        height: '38px',
                        flex: 'none',
                        border: 'none',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        background: '#7B2D36',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="send" size={18} strokeWidth={2} />
                    </button>
                  ) : null}
                  {v.noDraft ? (
                    <span
                      aria-hidden="true"
                      style={{
                        width: '38px',
                        height: '38px',
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon name="microphone" color="#B9A6AA" />
                    </span>
                  ) : null}
                </label>
              </div>
            </div>
          </>
        ) : null}
        <TabBar active="Chat" />
      </div>
    );
  }
}
