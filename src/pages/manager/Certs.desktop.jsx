import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Manager.jsx';

export default class ManagerCertsDesktop extends Component {
  componentDidMount() {
    this.__last = Date.now();
    this.__timer = setInterval(() => {
      const away = Date.now() - this.__last > 300000;
      if (away !== !!(this.state && this.state.__away)) this.setState({ __away: away });
    }, 10000);
  }
  componentWillUnmount() {
    clearInterval(this.__timer);
  }

  constructor(p) {
    super(p);
    this.state = {
      step: 0,
      tt: '',
      cert: '',
      proj: 'Car 2 bogie fit-up',
      pm: 70,
      dur: 20,
      val: 2,
      notes: '',
      docs: [],
      qt: '',
      o: ['', '', '', ''],
      right: 0,
      qlist: [],
      who: [],
      due: '2026-12-31',
      sMsg: '',
      sOk: true,
      pMsg: '',
      pOk: true,
      rtOk: {},
      lib: [
        { id: 'TST-311', n: 'Bogie fit-up', p: 'Car 2 bogie fit-up', d: 2, q: 4, pm: '70%', dur: '20 min', h: 4 },
        {
          id: 'TST-318',
          n: 'Calibrated tools user',
          p: 'Line 2 tooling setup',
          d: 1,
          q: 3,
          pm: '75%',
          dur: '15 min',
          h: 3,
        },
        { id: 'TST-296', n: 'Crane signalling', p: 'Car 2 bogie fit-up', d: 1, q: 5, pm: '70%', dur: '15 min', h: 2 },
        { id: 'TST-280', n: 'Harness routing', p: 'R160 harness', d: 2, q: 5, pm: '70%', dur: '25 min', h: 2 },
      ],
    };
  }
  __rv() {
    const s = this.state;
    const chip = (on) =>
      'height: 36px; padding: 0 14px; border-radius: 999px; cursor: pointer; font: 700 13px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid #F2B8C1'
        : 'background: rgba(255,255,255,0.05); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.14)');
    const pill = (t) =>
      'font-size: 11.5px; font-weight: 800; padding: 4px 10px; border-radius: 999px; white-space: nowrap; ' +
      ({
        ok: 'background: rgba(43,172,118,0.16); color: #5FD49B',
        warn: 'background: rgba(242,193,78,0.14); color: #F2C14E',
        bad: 'background: rgba(201,71,90,0.18); color: #F38B99',
      }[t] || 'background: rgba(255,255,255,0.08); color: #D9C8CB');
    const val = (e) => (e && e.target ? e.target.value : '');

    const box = (on) =>
      'width: 20px; height: 20px; flex: none; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 900; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid #F2B8C1'
        : 'background: rgba(255,255,255,0.06); color: transparent; border: 1px solid rgba(255,255,255,0.25)');
    const fmt = (d) => {
      try {
        return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        });
      } catch {
        return d;
      }
    };

    const TEAM = [
      ['Ananya Iyer', 'Assembly technician', 'AI', ['Bogie fit-up', 'Shop-floor safety', 'Crane signalling']],
      ['Arun M.', 'Assembler', 'AM', ['Shop-floor safety', 'Calibrated tools user']],
      [
        'Meera J.',
        'Quality engineer',
        'MJ',
        ['Shop-floor safety', 'Bogie fit-up', 'Calibrated tools user', 'Harness routing'],
      ],
      ['Vikram N.', 'Software engineer', 'VN', ['Shop-floor safety', 'Harness routing']],
      ['S. Prakash', 'Fitter', 'SP', ['Shop-floor safety', 'Calibrated tools user', 'Crane signalling']],
      ['Divya K.', 'Production planner', 'DK', ['Shop-floor safety']],
    ];
    const AVC = { AI: '#7B2D36', AM: '#4F4F70', MJ: '#2F4F6F', VN: '#3F6F4F', SP: '#6A5A2A', DK: '#5A3F6A' };
    const av = (ini) =>
      'width: 36px; height: 36px; flex: none; border-radius: 11px; background: ' +
      (AVC[ini] || '#555') +
      '; color: #FFFFFF; font-size: 12.5px; font-weight: 900; display: flex; align-items: center; justify-content: center';

    const ms = (ok) =>
      'padding: 10px 14px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' +
      (ok ? 'background: rgba(43,172,118,0.16); color: #5FD49B' : 'background: rgba(201,71,90,0.18); color: #F38B99');
    const ini = (n) => (TEAM.find((m) => m[0] === n) || ['', '', '?'])[2];
    const STEPS = [
      ['Details', 'Name, project, rules'],
      ['Study material', 'Upload documents'],
      ['Questions', 'Build the question bank'],
      ['Assign & publish', 'Choose people, review'],
    ];
    const valid = [
      () => (s.tt || '').trim().length >= 4 && (s.cert || '').trim().length >= 3,
      () => s.docs.length > 0,
      () => s.qlist.length >= 3,
      () => s.who.length > 0,
    ];
    const why = [
      'Add a test title and the certificate it earns.',
      'Upload at least one study document.',
      'Add at least three questions.',
      'Choose at least one person.',
    ];
    const go = (i) => {
      for (let k = 0; k < i; k++) if (!valid[k]()) return this.setState({ step: k, sMsg: why[k], sOk: false });
      this.setState({ step: i, sMsg: '' });
    };
    const upDoc = (e) => {
      const f = e && e.target && e.target.files && e.target.files[0];
      const n = f ? f.name : 'Study document.pdf';
      const kb = f ? Math.max(1, Math.round(f.size / 1024)) : 640;
      this.setState({ docs: s.docs.concat([{ n, kb, req: true }]), sMsg: '' });
    };
    const addQ = () => {
      if ((s.qt || '').trim().length < 8 || s.o.some((x) => !(x || '').trim()))
        return this.setState({ sMsg: 'Write the question and all four answers first.', sOk: false });
      this.setState({
        qlist: s.qlist.concat([[s.qt.trim(), s.o.slice(), s.right]]),
        qt: '',
        o: ['', '', '', ''],
        right: 0,
        sMsg: '',
      });
    };
    const sample = () =>
      this.setState({
        qlist: [
          [
            'Before starting, what must match on the work order?',
            ['Only the date', 'Serial numbers and tool tags', 'The shift roster', 'Nothing'],
            1,
          ],
          [
            'Who signs off the final record?',
            ['Any technician', 'Supervisor and quality inspector', 'HR', 'Stores'],
            1,
          ],
          [
            'A tool with an expired calibration tag should be…',
            ['Used carefully', 'Tagged out and sent to the lab', 'Lent to another line', 'Cleaned'],
            1,
          ],
        ],
      });
    const publish = () => {
      for (let k = 0; k < 4; k++) if (!valid[k]()) return this.setState({ step: k, sMsg: why[k], sOk: false });
      const id = 'TST-' + (319 + s.lib.length - 4);
      this.setState({
        lib: [
          {
            id,
            n: s.cert.trim(),
            p: s.proj,
            d: s.docs.length,
            q: s.qlist.length,
            pm: s.pm + '%',
            dur: s.dur + ' min',
            h: 0,
          },
        ].concat(s.lib),
        pMsg:
          id +
          ' “' +
          s.cert.trim() +
          '” published. ' +
          s.who.length +
          (s.who.length === 1 ? ' person has' : ' people have') +
          ' it on Certifications & Tests, with the study documents first.',
        pOk: true,
        step: 0,
        tt: '',
        cert: '',
        notes: '',
        docs: [],
        qlist: [],
        who: [],
      });
    };
    const RES = [
      ['Ananya Iyer', 'TST-296 Crane signalling · 86%', 'Passed', false],
      ['Ananya Iyer', 'TST-280 Harness routing · 58%', 'Failed', true],
      ['S. Prakash', 'TST-318 Torque tool calibration · 92%', 'Passed', false],
      ['Arun M.', 'TST-311 Bogie fit-up · 64%', 'Failed', true],
      ['Meera J.', 'TST-318 Torque tool calibration · 100%', 'Passed', false],
    ];
    const holders = s.lib.reduce((a, c) => a + c.h, 0);
    return {
      summary:
        s.lib.length +
        ' certifications are live across your projects and ' +
        holders +
        ' certificates are currently held by your team. Car 2 bogie fit-up is 4 of 6 certified, so Arun M. and Vikram N. cannot be put on fit-up work until they pass TST-311.',
      steps: STEPS.map((t, i) => ({
        n: i < s.step ? '✓' : String(i + 1),
        t: t[0],
        d: t[1],
        go: () => go(i),
        st:
          'display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 14px; cursor: pointer; color: #F5ECEE; ' +
          (i === s.step
            ? 'background: rgba(123,45,54,0.55); border: 1px solid #F2B8C1'
            : 'background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1)'),
        num:
          'width: 30px; height: 30px; flex: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; font: 900 13px Lato, sans-serif; ' +
          (i < s.step
            ? 'background: #2BAC76; color: #FFFFFF'
            : i === s.step
              ? 'background: #F2B8C1; color: #2A0F14'
              : 'background: rgba(255,255,255,0.08); color: #B9A6AA'),
      })),
      s1: s.step === 0,
      s2: s.step === 1,
      s3: s.step === 2,
      s4: s.step === 3,
      hasBack: s.step > 0,
      hasNext: s.step < 3,
      back: () => this.setState({ step: s.step - 1, sMsg: '' }),
      next: () => go(s.step + 1),
      nextL: 'Next · ' + (STEPS[s.step + 1] ? STEPS[s.step + 1][0] : '') + ' →',
      sMsgOn: !!s.sMsg,
      sMsg: s.sMsg,
      sMsgSt: ms(s.sOk),
      tt: s.tt,
      setTt: (e) => this.setState({ tt: val(e) }),
      cert: s.cert,
      setCert: (e) => this.setState({ cert: val(e) }),
      notes: s.notes,
      setNotes: (e) => this.setState({ notes: val(e) }),
      projs: ['Car 2 bogie fit-up', 'Line 2 tooling setup', 'M100A quality', 'R160 harness'].map((p) => ({
        label: p,
        pick: () => this.setState({ proj: p }),
        style: chip(s.proj === p),
      })),
      pms: [60, 70, 75, 80].map((p) => ({
        label: p + '%',
        pick: () => this.setState({ pm: p }),
        style: chip(s.pm === p),
      })),
      durs: [10, 15, 20, 30].map((d) => ({
        label: d + ' min',
        pick: () => this.setState({ dur: d }),
        style: chip(s.dur === d),
      })),
      vals: [1, 2, 3].map((v) => ({
        label: v + (v === 1 ? ' year' : ' years'),
        pick: () => this.setState({ val: v }),
        style: chip(s.val === v),
      })),
      upDoc,
      noDocs: !s.docs.length,
      docs: s.docs.map((d, i) => ({
        n: d.n,
        ext: (d.n.split('.').pop() || 'PDF').toUpperCase().slice(0, 4),
        m:
          (d.kb > 1024 ? (d.kb / 1024).toFixed(1) + ' MB' : d.kb + ' KB') +
          ' · about ' +
          Math.max(1, Math.round(d.kb / 220)) +
          ' pages · ' +
          (d.req ? 'must be read before the exam' : 'optional reading'),
        box: box(d.req),
        mk: '✓',
        tog: () => this.setState({ docs: s.docs.map((x, j) => (j === i ? Object.assign({}, x, { req: !x.req }) : x)) }),
        rm: () => this.setState({ docs: s.docs.filter((x, j) => j !== i) }),
      })),
      qt: s.qt,
      setQt: (e) => this.setState({ qt: val(e) }),
      qCount: s.qlist.length + ' of at least 3',
      noQs: !s.qlist.length,
      sample,
      addQ,
      qs: s.qlist.map((q, i) => ({
        n: i + 1 + '. ' + q[0],
        a: String.fromCharCode(65 + q[2]) + ' · ' + q[1][q[2]],
        rm: () => this.setState({ qlist: s.qlist.filter((x, j) => j !== i) }),
      })),
      opts: [0, 1, 2, 3].map((k) => ({
        v: s.o[k],
        l: String.fromCharCode(65 + k),
        ph: 'Answer ' + String.fromCharCode(65 + k),
        pick: () => this.setState({ right: k }),
        set: (e) => {
          const o = s.o.slice();
          o[k] = val(e);
          this.setState({ o });
        },
        st:
          'width: 36px; height: 36px; flex: none; border-radius: 50%; cursor: pointer; font: 900 13px Lato, sans-serif; ' +
          (s.right === k
            ? 'background: #2BAC76; color: #FFFFFF; border: none'
            : 'background: rgba(255,255,255,0.06); color: #D9C8CB; border: 1px solid rgba(255,255,255,0.2)'),
      })),
      who: TEAM.map((m) => {
        const on = s.who.indexOf(m[0]) >= 0;
        const has = s.cert && m[3].indexOf(s.cert.trim()) >= 0;
        return {
          n: m[0],
          r: m[1],
          box: box(on),
          mk: '✓',
          st: has ? 'Already holds it' : 'Needs it',
          sp: pill(has ? 'ok' : ''),
          row:
            'width: 100%; display: flex; align-items: center; gap: 12px; padding: 10px 12px; margin-bottom: 6px; border-radius: 12px; cursor: pointer; ' +
            (on
              ? 'background: rgba(123,45,54,0.35); border: 1px solid rgba(242,184,193,0.4)'
              : 'background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08)'),
          pick: () => this.setState({ who: on ? s.who.filter((x) => x !== m[0]) : s.who.concat([m[0]]) }),
        };
      }),
      due: s.due,
      setDue: (e) => this.setState({ due: val(e) }),
      review: [
        ['Certification', s.cert || '—'],
        ['Test title', s.tt || '—'],
        ['Project', s.proj],
        ['Study documents', s.docs.length + (s.docs.length === 1 ? ' document' : ' documents')],
        ['Questions', String(s.qlist.length)],
        ['Pass mark · time', s.pm + '% · ' + s.dur + ' min'],
        ['Valid for', s.val + (s.val === 1 ? ' year' : ' years')],
        ['Assigned to', s.who.length ? s.who.join(', ') : '—'],
        ['Complete by', fmt(s.due)],
      ].map((r) => ({
        a: r[0],
        b: r[1],
        st:
          'font-weight: 800; text-align: right; color: ' +
          (r[1] === '—' || r[1] === '0' || r[1] === '0 documents' ? '#F2C14E' : '#F5ECEE'),
      })),
      publish,
      pMsgOn: !!s.pMsg,
      pMsg: s.pMsg,
      pMsgSt: ms(s.pOk),
      lib: s.lib.map((c) => ({
        id: c.id,
        n: c.n,
        p: c.p,
        d: c.d + (c.d === 1 ? ' doc' : ' docs'),
        q: String(c.q),
        pm: c.pm,
        dur: c.dur,
        h: c.h + ' of 6',
        sp: pill(c.h >= 5 ? 'ok' : c.h >= 3 ? 'warn' : 'bad'),
        fn: c.id + '_study_pack.txt',
        dl:
          'data:text/plain;charset=utf-8,' +
          encodeURIComponent('Zebrold IHL · ' + c.id + ' ' + c.n + ' · study pack (demo copy)'),
      })),
      res: RES.map((r, i) => ({
        n: r[0],
        t: r[1],
        st: r[2],
        sp: pill(r[2] === 'Passed' ? 'ok' : 'bad'),
        ini: ini(r[0]),
        av: av(ini(r[0])),
        rt: r[3],
        rl: s.rtOk[i] ? 'Re-test approved ✓' : 'Approve re-test',
        ok: () => this.setState({ rtOk: Object.assign({}, s.rtOk, { [i]: true }) }),
      })),
    };
  }
  renderVals() {
    const v = this.__rv ? this.__rv() : {};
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
          <Rail active="Certs" v={v} />
          <Sidebar active="Certs" v={v} />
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
                  <Icon name="task" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Certifications Builder</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <Link
                  to="/manager/chat"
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
                to="/manager/chat"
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
                Discuss
              </Link>
              <Link
                to="/manager/hr-records"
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
                  <h1 style={{ fontFamily: 'Lato, sans-serif', fontSize: '30px', fontWeight: '900', margin: '0' }}>
                    Certifications Builder
                  </h1>
                  <div
                    style={{
                      fontSize: '14px',
                      color: '#B9A6AA',
                      marginTop: '6px',
                      maxWidth: '760px',
                      lineHeight: '1.55',
                    }}
                  >
                    Create the certifications your team must hold before they work on a project. Upload the study
                    documents, write the questions, set the rules and assign it. Employees read the documents first; the
                    exam only unlocks after the last page.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/manager/team"
                    style={{
                      height: '40px',
                      padding: '0 16px',
                      border: '1px solid rgba(255,255,255,0.18)',
                      background: 'rgba(255,255,255,0.06)',
                      color: '#F5ECEE',
                      borderRadius: '999px',
                      font: '700 13px Lato, sans-serif',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    My team
                  </Link>
                  <Link
                    to="/manager/files"
                    style={{
                      height: '42px',
                      padding: '0 20px',
                      border: 'none',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      borderRadius: '999px',
                      font: '800 14px Lato, sans-serif',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    Project files
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '22px 24px',
                  minWidth: '0',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  CERTIFICATION STATUS
                </div>
                <p
                  style={{
                    fontSize: '17px',
                    lineHeight: '1.6',
                    color: '#FFFFFF',
                    margin: '8px 0 0',
                    maxWidth: '920px',
                  }}
                >
                  {v.summary}
                </p>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: '1.65',
                    color: '#D9C8CB',
                    margin: '8px 0 0',
                    maxWidth: '860px',
                  }}
                >
                  A certificate is issued automatically the moment someone passes, and it is checked every time you
                  assign a task. Keeping each project’s certificates up to date is the simplest way to make sure only
                  trained people do critical work.
                </p>
              </section>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  minWidth: '0',
                  padding: '26px 28px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  NEW CERTIFICATION
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: '900', margin: '6px 0 0', color: '#FFFFFF' }}>
                  Build it in four steps
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gap: '8px',
                    marginTop: '18px',
                  }}
                >
                  {v.steps.map((z, ix) => (
                    <button key={ix} type="button" onClick={z.go} style={css(z.st)}>
                      <span style={css(z.num)}>{z.n}</span>
                      <span style={{ textAlign: 'left' }}>
                        <span style={{ display: 'block', font: '800 13.5px Lato, sans-serif' }}>{z.t}</span>
                        <span
                          style={{
                            display: 'block',
                            font: '600 11.5px Lato, sans-serif',
                            opacity: '0.75',
                            marginTop: '2px',
                          }}
                        >
                          {z.d}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: '22px', paddingTop: '22px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  {v.s1 ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '24px',
                      }}
                    >
                      <div>
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '14px 0 6px',
                          }}
                        >
                          Test title
                        </label>
                        <input
                          value={v.tt ?? ''}
                          onChange={v.setTt}
                          placeholder="For example: Wheelset handling basics"
                          style={{
                            width: '100%',
                            height: '44px',
                            boxSizing: 'border-box',
                            padding: '0 14px',
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.16)',
                            borderRadius: '12px',
                            color: '#F5ECEE',
                            font: '14px Lato, sans-serif',
                            colorScheme: 'dark',
                          }}
                        />
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '14px 0 6px',
                          }}
                        >
                          Certificate it earns
                        </label>
                        <input
                          value={v.cert ?? ''}
                          onChange={v.setCert}
                          placeholder="For example: Wheelset handling"
                          style={{
                            width: '100%',
                            height: '44px',
                            boxSizing: 'border-box',
                            padding: '0 14px',
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.16)',
                            borderRadius: '12px',
                            color: '#F5ECEE',
                            font: '14px Lato, sans-serif',
                            colorScheme: 'dark',
                          }}
                        />
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '14px 0 6px',
                          }}
                        >
                          Project that requires it
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {v.projs.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '14px 0 6px',
                          }}
                        >
                          Pass mark
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {v.pms.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '14px 0 6px',
                          }}
                        >
                          Time allowed
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {v.durs.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '14px 0 6px',
                          }}
                        >
                          Certificate valid for
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {v.vals.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                        <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#B9A6AA', margin: '14px 0 0' }}>
                          Holders are reminded 30 days before expiry and the certificate drops off their record on the
                          expiry date, which blocks new tasks on this project.
                        </p>
                      </div>
                    </div>
                  ) : null}
                  {v.s2 ? (
                    <>
                      <p
                        style={{
                          fontSize: '14px',
                          lineHeight: '1.7',
                          color: '#D9C8CB',
                          margin: '0',
                          maxWidth: '880px',
                        }}
                      >
                        {
                          'Upload the documents your team must read before the exam: the work instruction, the drawing extract, a safety sheet. Employees see them as a PDF reader on their Certifications & Tests page, and the exam only unlocks once they have opened every document and reached the last page.'
                        }
                      </p>
                      <div
                        style={{
                          marginTop: '16px',
                          padding: '22px',
                          borderRadius: '16px',
                          border: '1.5px dashed rgba(242,184,193,0.4)',
                          background: 'rgba(255,255,255,0.03)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '16px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: '900', fontSize: '15px' }}>Upload study documents</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '4px' }}>
                            PDF, DOCX or PPTX · up to 25 MB each · add as many as the topic needs
                          </div>
                        </div>
                        <label
                          style={{
                            height: '42px',
                            padding: '0 20px',
                            border: 'none',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '999px',
                            font: '800 14px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            display: 'inline-flex',
                            alignItems: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                          }}
                        >
                          Choose document
                          <input
                            type="file"
                            aria-label="Upload study document"
                            onChange={v.upDoc}
                            style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                          />
                        </label>
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        {v.docs.map((d, ix) => (
                          <div
                            key={ix}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '12px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.08)',
                            }}
                          >
                            <span
                              style={{
                                width: '42px',
                                height: '50px',
                                flex: 'none',
                                borderRadius: '6px',
                                background: '#FFFFFF',
                                color: '#7B2D36',
                                display: 'flex',
                                alignItems: 'flex-end',
                                justifyContent: 'center',
                                paddingBottom: '6px',
                                boxSizing: 'border-box',
                                font: '900 10px Lato, sans-serif',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                              }}
                            >
                              {d.ext}
                            </span>
                            <div style={{ flex: '1', minWidth: '0' }}>
                              <div style={{ fontWeight: '800', fontSize: '14px', overflowWrap: 'anywhere' }}>{d.n}</div>
                              <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{d.m}</div>
                            </div>
                            <label
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '12.5px',
                                color: '#D9C8CB',
                              }}
                            >
                              Required
                              <button type="button" onClick={d.tog} style={css(d.box)}>
                                {d.mk}
                              </button>
                            </label>
                            <button
                              type="button"
                              onClick={d.rm}
                              style={{
                                padding: '0 16px',
                                border: '1px solid rgba(255,255,255,0.18)',
                                background: 'rgba(255,255,255,0.06)',
                                color: '#F5ECEE',
                                borderRadius: '999px',
                                font: '700 13px Lato, sans-serif',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                height: '34px',
                                fontSize: '12.5px',
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        {v.noDocs ? (
                          <p style={{ fontSize: '13px', color: '#F2C14E', margin: '6px 0 0' }}>
                            Add at least one document; employees cannot start the exam without study material.
                          </p>
                        ) : null}
                      </div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '12px',
                          fontWeight: '800',
                          color: '#B9A6AA',
                          letterSpacing: '0.04em',
                          margin: '14px 0 6px',
                        }}
                      >
                        Summary for the first page (optional)
                      </label>
                      <textarea
                        value={v.notes ?? ''}
                        onChange={v.setNotes}
                        placeholder="A short introduction in your own words: why this certificate matters and what to focus on"
                        style={{
                          width: '100%',
                          height: '90px',
                          boxSizing: 'border-box',
                          padding: '12px 14px',
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.16)',
                          borderRadius: '12px',
                          color: '#F5ECEE',
                          font: '14px Lato, sans-serif',
                          colorScheme: 'dark',
                          resize: 'vertical',
                        }}
                      />
                    </>
                  ) : null}
                  {v.s3 ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '24px',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: '13px',
                            fontWeight: '900',
                            color: '#FFFFFF',
                            paddingBottom: '8px',
                            borderBottom: '1px solid rgba(255,255,255,0.14)',
                          }}
                        >
                          Question bank · {v.qCount}
                        </div>
                        {v.qs.map((q, ix) => (
                          <div
                            key={ix}
                            style={{
                              padding: '12px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.08)',
                              display: 'flex',
                              gap: '10px',
                              alignItems: 'flex-start',
                            }}
                          >
                            <div style={{ flex: '1' }}>
                              <div style={{ fontWeight: '800', fontSize: '13.5px', lineHeight: '1.45' }}>{q.n}</div>
                              <div style={{ fontSize: '12.5px', color: '#5FD49B', marginTop: '3px' }}>
                                Correct · {q.a}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={q.rm}
                              style={{
                                padding: '0 16px',
                                border: '1px solid rgba(255,255,255,0.18)',
                                background: 'rgba(255,255,255,0.06)',
                                color: '#F5ECEE',
                                borderRadius: '999px',
                                font: '700 13px Lato, sans-serif',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                height: '34px',
                                fontSize: '12.5px',
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        {v.noQs ? (
                          <>
                            <p style={{ fontSize: '13px', color: '#B9A6AA', lineHeight: '1.6', margin: '10px 0 0' }}>
                              No questions yet. Write your own, or start from three suggested questions drawn from the
                              uploaded document.
                            </p>
                            <button
                              type="button"
                              onClick={v.sample}
                              style={{
                                padding: '0 16px',
                                border: '1px solid rgba(255,255,255,0.18)',
                                background: 'rgba(255,255,255,0.06)',
                                color: '#F5ECEE',
                                borderRadius: '999px',
                                font: '700 13px Lato, sans-serif',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                height: '34px',
                                fontSize: '12.5px',
                                marginTop: '10px',
                              }}
                            >
                              Suggest questions from the document
                            </button>
                          </>
                        ) : null}
                      </div>
                      <div>
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '0 0 6px',
                          }}
                        >
                          Question
                        </label>
                        <textarea
                          value={v.qt ?? ''}
                          onChange={v.setQt}
                          placeholder="Ask about one clear fact from the study material"
                          style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '12px 14px',
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.16)',
                            borderRadius: '12px',
                            color: '#F5ECEE',
                            font: '14px Lato, sans-serif',
                            colorScheme: 'dark',
                            resize: 'vertical',
                            height: '70px',
                          }}
                        />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '10px' }}>
                          {v.opts.map((o, ix) => (
                            <div key={ix} style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                              <button type="button" onClick={o.pick} aria-label="Mark as correct" style={css(o.st)}>
                                {o.l}
                              </button>
                              <input
                                value={o.v ?? ''}
                                onChange={o.set}
                                placeholder={o.ph}
                                style={{
                                  width: '100%',
                                  boxSizing: 'border-box',
                                  padding: '0 14px',
                                  background: 'rgba(255,255,255,0.06)',
                                  border: '1px solid rgba(255,255,255,0.16)',
                                  borderRadius: '12px',
                                  color: '#F5ECEE',
                                  font: '14px Lato, sans-serif',
                                  colorScheme: 'dark',
                                  height: '40px',
                                }}
                              />
                            </div>
                          ))}
                        </div>
                        <p style={{ fontSize: '12.5px', color: '#B9A6AA', margin: '8px 0 0' }}>
                          Tap a letter to mark the correct answer. Answers are shuffled for each employee.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
                          <button
                            type="button"
                            onClick={v.addQ}
                            style={{
                              padding: '0 20px',
                              border: 'none',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              borderRadius: '999px',
                              font: '800 14px Lato, sans-serif',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              height: '36px',
                              fontSize: '13px',
                            }}
                          >
                            Add to question bank
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : null}
                  {v.s4 ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '24px',
                      }}
                    >
                      <div>
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '0 0 6px',
                          }}
                        >
                          Assign to
                        </label>
                        {v.who.map((p, ix) => (
                          <button key={ix} type="button" onClick={p.pick} style={css(p.row)}>
                            <span style={css(p.box)}>{p.mk}</span>
                            <span style={{ flex: '1', textAlign: 'left' }}>
                              <span style={{ display: 'block', font: '800 14px Lato, sans-serif', color: '#F5ECEE' }}>
                                {p.n}
                              </span>
                              <span
                                style={{
                                  display: 'block',
                                  font: '600 12px Lato, sans-serif',
                                  color: '#B9A6AA',
                                  marginTop: '2px',
                                }}
                              >
                                {p.r}
                              </span>
                            </span>
                            <span style={css(p.sp)}>{p.st}</span>
                          </button>
                        ))}
                        <label
                          style={{
                            display: 'block',
                            fontSize: '12px',
                            fontWeight: '800',
                            color: '#B9A6AA',
                            letterSpacing: '0.04em',
                            margin: '14px 0 6px',
                          }}
                        >
                          Complete by
                        </label>
                        <input
                          type="date"
                          value={v.due ?? ''}
                          onChange={v.setDue}
                          style={{
                            width: '100%',
                            height: '44px',
                            boxSizing: 'border-box',
                            padding: '0 14px',
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.16)',
                            borderRadius: '12px',
                            color: '#F5ECEE',
                            font: '14px Lato, sans-serif',
                            colorScheme: 'dark',
                          }}
                        />
                      </div>
                      <div
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '16px',
                          padding: '16px 18px',
                          minWidth: '0',
                        }}
                      >
                        <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                          REVIEW BEFORE PUBLISHING
                        </div>
                        {v.review.map((r, ix) => (
                          <div
                            key={ix}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: '12px',
                              padding: '9px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.08)',
                              fontSize: '13.5px',
                            }}
                          >
                            <span style={{ color: '#B9A6AA' }}>{r.a}</span>
                            <span style={css(r.st)}>{r.b}</span>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={v.publish}
                          style={{
                            height: '42px',
                            padding: '0 20px',
                            border: 'none',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '999px',
                            font: '800 14px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            width: '100%',
                            marginTop: '16px',
                          }}
                        >
                          Publish and assign
                        </button>
                        {v.pMsgOn ? <div style={css(`${v.pMsgSt ?? ''}; margin-top: 12px`)}>{v.pMsg}</div> : null}
                      </div>
                    </div>
                  ) : null}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '22px' }}>
                  <span>
                    {v.hasBack ? (
                      <button
                        type="button"
                        onClick={v.back}
                        style={{
                          height: '40px',
                          padding: '0 16px',
                          border: '1px solid rgba(255,255,255,0.18)',
                          background: 'rgba(255,255,255,0.06)',
                          color: '#F5ECEE',
                          borderRadius: '999px',
                          font: '700 13px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        ← Back
                      </button>
                    ) : null}
                  </span>
                  {v.hasNext ? (
                    <button
                      type="button"
                      onClick={v.next}
                      style={{
                        height: '42px',
                        padding: '0 20px',
                        border: 'none',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        borderRadius: '999px',
                        font: '800 14px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {v.nextL}
                    </button>
                  ) : null}
                </div>
                {v.sMsgOn ? <div style={css(`${v.sMsgSt ?? ''}; margin-top: 12px`)}>{v.sMsg}</div> : null}
              </section>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '22px 24px',
                  minWidth: '0',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  LIBRARY
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Certification library
                </h2>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: '1.65',
                    color: '#D9C8CB',
                    margin: '8px 0 0',
                    maxWidth: '860px',
                  }}
                >
                  Every certification you have published, the study material behind it and how many of your team hold
                  it. Download the documents to check what people are reading, or assign it to someone new.
                </p>
                <div style={{ marginTop: '12px', overflowX: 'auto' }}>
                  <div style={{ minWidth: '760px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 1.3fr 0.8fr 0.8fr 1fr 1.2fr',
                        gap: '12px',
                        padding: '8px 4px',
                        fontSize: '11px',
                        fontWeight: '800',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                        borderBottom: '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <span>Certification</span>
                      <span>Project</span>
                      <span>Docs</span>
                      <span>Questions</span>
                      <span>Holders</span>
                      <span />
                    </div>
                    {v.lib.map((c, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '2fr 1.3fr 0.8fr 0.8fr 1fr 1.2fr',
                          gap: '12px',
                          padding: '13px 4px',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                          alignItems: 'center',
                          fontSize: '13.5px',
                        }}
                      >
                        <span>
                          <span style={{ display: 'block', fontWeight: '800' }}>{c.n}</span>
                          <span style={{ display: 'block', fontSize: '12px', color: '#B9A6AA', marginTop: '2px' }}>
                            {c.id} · pass {c.pm} · {c.dur}
                          </span>
                        </span>
                        <span>{c.p}</span>
                        <span>{c.d}</span>
                        <span>{c.q}</span>
                        <span style={css(c.sp)}>{c.h}</span>
                        <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                          <SmartLink
                            href={c.dl}
                            download={c.fn}
                            style={{ fontSize: '12.5px', fontWeight: '800', color: '#F2B8C1', textDecoration: 'none' }}
                          >
                            Study pack
                          </SmartLink>
                          <Link
                            to="/manager/team"
                            style={{ fontSize: '12.5px', fontWeight: '800', color: '#F2B8C1', textDecoration: 'none' }}
                          >
                            Assign
                          </Link>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '22px 24px',
                  minWidth: '0',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  RESULTS
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Results and re-test requests
                </h2>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: '1.65',
                    color: '#D9C8CB',
                    margin: '8px 0 0',
                    maxWidth: '860px',
                  }}
                >
                  The latest attempt for each person. Approve a re-test once you have talked through what went wrong;
                  they get a fresh attempt the next working day and must re-read the study documents first.
                </p>
                <div style={{ marginTop: '10px' }}>
                  {v.res.map((r, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={css(r.av)}>{r.ini}</span>
                      <div style={{ flex: '1', minWidth: '180px' }}>
                        <div style={{ fontWeight: '800', fontSize: '14px' }}>{r.n}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.t}</div>
                      </div>
                      <span style={css(r.sp)}>{r.st}</span>
                      {r.rt ? (
                        <button
                          type="button"
                          onClick={r.ok}
                          style={{
                            padding: '0 16px',
                            border: '1px solid rgba(255,255,255,0.18)',
                            background: 'rgba(255,255,255,0.06)',
                            color: '#F5ECEE',
                            borderRadius: '999px',
                            font: '700 13px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            height: '34px',
                            fontSize: '12.5px',
                          }}
                        >
                          {r.rl}
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    );
  }
}
