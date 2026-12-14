import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeTasksDesktop extends Component {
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
      st: {},
      ck: {},
      cm: {},
      fl: {},
      sel: 'T-118',
      q: '',
      fp: 'All projects',
      fr: 'All',
      view: 'Board',
      nt: '',
      np: 'Car 2 bogie fit-up',
      npr: 'Medium',
      nd: '2026-12-11',
      nd2: '',
      extra: [],
      draft: '',
      showNew: false,
      err: '',
    };
  }
  __rv() {
    const s = this.state;
    const tone = (v) => {
      const s = String(v).toLowerCase();
      const has = (a) => a.some((w) => s === w || s.indexOf(w) === 0);
      if (
        has([
          'rejected',
          'late',
          'failed',
          'blocked',
          'suspended',
          'overdue',
          'high',
          'critical',
          'expired',
          'declined',
          'down',
          'absent',
          'removed',
          'error',
          'major',
          'off',
          'not selected',
          'withdrawn',
          'cancelled',
          'at risk',
          're-upload',
          'lost',
          'fail',
          'busy',
          'exception',
          'escalated',
        ])
      )
        return 'background: rgba(201,71,90,0.18); color: #F38B99';
      if (
        has([
          'approved',
          'done',
          'active',
          'passed',
          'verified',
          'paid',
          'on track',
          'released',
          'completed',
          'accepted',
          'signed',
          'selected',
          'connected',
          'healthy',
          'ok',
          'up',
          'live',
          'published',
          'present',
          'granted',
          'closed',
          'resolved',
          'enabled',
          'shortlisted',
          'joined',
          'issued',
          'in stock',
          'valid',
          'sent',
          'read',
          'running',
          'success',
          'on',
          'hired',
          'online',
          'active',
          'driver assigned',
          'redeemed',
          'printed',
          'synced',
          'credentials issued',
          'pass',
        ])
      )
        return 'background: rgba(43,172,118,0.16); color: #5FD49B';
      if (
        has([
          'waiting',
          'pending',
          'review',
          'draft',
          'open',
          'due',
          'in progress',
          'scheduled',
          'medium',
          'minor',
          'new',
          'requested',
          'planned',
          'warning',
          'needs',
          'checking',
          'notice',
          'unread',
          'degraded',
          'partial',
          'queued',
          'to do',
          'on hold',
          'under review',
          'test completed',
          'certification check',
          'offer issued',
          'applied',
          'in review',
          'away',
          'half-day',
          'missing punch',
          'changes requested',
          'in meeting',
          'locked',
          'not started',
          'expiring',
        ])
      )
        return 'background: rgba(242,193,78,0.14); color: #F2C14E';
      return 'background: rgba(255,255,255,0.065); color: #CDBBBE';
    };
    const pill = (v) =>
      'font-size: 11px; font-weight: 700; padding: 4px 9px; border-radius: 999px; white-space: nowrap; ' + tone(v);
    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');
    const val = (e) => (e && e.target ? e.target.value : '');

    const T = [
      {
        id: 'T-118',
        t: 'Re-torque bogie mount 3 · SN-118',
        p: 'Car 2 bogie fit-up',
        pr: 'High',
        due: '2026-12-08',
        st: 'To Do',
        by: 'K. Raman',
        desc: 'Torque values on mount 3 were below spec on the last check. Re-torque all 8 bolts to 420 Nm in the star sequence from WI-118 and record each value on QC-14.',
        ck: [
          ['Collect calibrated wrench TW-05', false],
          ['Re-torque 8 bolts in star sequence', false],
          ['Mark bolts with paint line', false],
          ['Record values on QC-14', false],
        ],
        cm: [['K. Raman', 'Please finish before the 13:30 fit-up trial.', '07:42']],
        f: [],
        h: 0,
      },
      {
        id: 'T-121',
        t: 'Fit-up checklist car end B',
        p: 'Car 2 bogie fit-up',
        pr: 'Medium',
        due: '2026-12-09',
        st: 'To Do',
        by: 'K. Raman',
        desc: 'Prepare and walk through the fit-up checklist for car end B with Arun before frames arrive.',
        ck: [
          ['Print checklist', true],
          ['Walk through with Arun', false],
          ['Note missing tools', false],
        ],
        cm: [],
        f: [],
        h: 0.5,
      },
      {
        id: 'T-114',
        t: 'Upload torque sheet QC-14',
        p: 'Quality',
        pr: 'Medium',
        due: '2026-12-10',
        st: 'In Progress',
        by: 'Meera J.',
        desc: 'Fill the QC-14 template for car end A and upload it here for review.',
        ck: [
          ['Fill car end A values', true],
          ['Check against limits', true],
          ['Sign and scan', false],
        ],
        cm: [['Meera J.', 'Use the new template I sent in chat.', '5 Dec']],
        f: [],
        h: 2,
      },
      {
        id: 'T-109',
        t: 'Interior panel fit · car 1 bay 2',
        p: 'Car 1 final assembly',
        pr: 'Low',
        due: '2026-12-12',
        st: 'In Progress',
        by: 'Divya K.',
        desc: 'Fit side panels 2L and 2R. Two panels were damaged; use replacements from stores.',
        ck: [
          ['Collect panels from stores', true],
          ['Fit 2L', true],
          ['Fit 2R', false],
          ['Photo for Divya', false],
        ],
        cm: [],
        f: [],
        h: 3.5,
      },
      {
        id: 'T-102',
        t: 'Jig trial readings · line 2',
        p: 'Line 2 tooling setup',
        pr: 'Medium',
        due: '2026-12-05',
        st: 'In Review',
        by: 'Divya K.',
        desc: 'Record readings for fixtures 1–4 during the jig trial.',
        ck: [
          ['Fixture 1', true],
          ['Fixture 2', true],
          ['Fixture 3', true],
          ['Fixture 4', true],
        ],
        cm: [['Divya K.', 'Please add photos of fixture 3.', 'Yesterday']],
        f: ['jig_trial_readings.xlsx'],
        h: 4,
      },
      {
        id: 'T-097',
        t: 'Fit-up car end A',
        p: 'Car 2 bogie fit-up',
        pr: 'High',
        due: '2026-12-04',
        st: 'Completed',
        by: 'K. Raman',
        desc: 'Fit bogie frame to car end A.',
        ck: [
          ['Lift and place', true],
          ['Torque', true],
          ['QC sign-off', true],
        ],
        cm: [],
        f: ['QC-14_fitup_measurements.xlsx'],
        h: 9,
      },
    ].concat(s.extra);
    const C = ['To Do', 'In Progress', 'In Review', 'Completed'];
    const TODAY = '2026-12-08';
    const st = (t) => s.st[t.id] || t.st;
    const ck = (t) => t.ck.map((c, j) => [c[0], s.ck[t.id + '-' + j] !== undefined ? s.ck[t.id + '-' + j] : c[1]]);
    const cms = (t) => t.cm.concat(s.cm[t.id] || []);
    const fls = (t) => t.f.concat(s.fl[t.id] || []);
    const q = s.q.toLowerCase();
    const vis = T.filter(
      (t) =>
        (s.fp === 'All projects' || t.p === s.fp) &&
        (s.fr === 'All' || t.pr === s.fr) &&
        (!q || (t.t + ' ' + t.id + ' ' + t.desc).toLowerCase().indexOf(q) >= 0),
    );
    const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dd = (d) => {
      const p = d.split('-');
      return p.length === 3 ? Number(p[2]) + ' ' + M[Number(p[1]) - 1] : d;
    };
    const dueSt = (t) =>
      st(t) === 'Completed'
        ? 'background: rgba(43,172,118,0.16); color: #5FD49B'
        : t.due < TODAY
          ? 'background: rgba(201,71,90,0.18); color: #F38B99'
          : t.due === TODAY
            ? 'background: rgba(242,193,78,0.14); color: #F2C14E'
            : 'background: rgba(255,255,255,0.065); color: #CDBBBE';
    const dueL = (t) =>
      st(t) === 'Completed'
        ? 'Done'
        : t.due < TODAY
          ? 'Overdue · ' + dd(t.due)
          : t.due === TODAY
            ? 'Due today'
            : 'Due ' + dd(t.due);
    const strip = { High: '#F38B99', Medium: '#E8A33D', Low: '#8A9BB0' };
    const card = (t) => {
      const c = ck(t);
      const done = c.filter((x) => x[1]).length;
      return {
        id: t.id,
        t: t.t,
        p: t.p,
        pr: t.pr,
        prSt: pill(t.pr === 'Low' ? 'Planned' : t.pr),
        due: dueL(t),
        dueSt: 'font-size: 11px; font-weight: 900; padding: 3px 8px; border-radius: 999px; ' + dueSt(t),
        ck: done + '/' + c.length,
        ckBar:
          'height: 4px; border-radius: 999px; background: #2BAC76; width: ' + Math.round((done / c.length) * 100) + '%',
        cmN: String(cms(t).length),
        fN: String(fls(t).length),
        by: t.by
          .split(' ')
          .map((w) => w[0])
          .join('')
          .replace('.', '')
          .slice(0, 2),
        pick: () => this.setState({ sel: t.id, draft: '' }),
        style:
          'text-align: left; width: 100%; cursor: pointer; font: inherit; color: inherit; background: rgba(255,255,255,0.065); border-radius: 10px; padding: 12px 12px 12px 14px; display: flex; flex-direction: column; gap: 7px; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: ' +
          (t.id === s.sel ? '2px solid #7B2D36' : '1px solid #E5E5E5') +
          '; border-left: 4px solid ' +
          strip[t.pr],
      };
    };
    const sel = T.find((t) => t.id === s.sel) || T[0];
    const chOf = (t) => {
      const p = String(t.p || '').toLowerCase();
      return p.indexOf('bogie') >= 0
        ? ['bogie', '#m100a-bogie-fitup']
        : p.indexOf('quality') >= 0
          ? ['quality', '#m100a-quality']
          : p.indexOf('sequence') >= 0
            ? ['seq', '#assembly-seq-v4']
            : ['mfg', '#manufacturing-dept'];
    };
    const add = () => {
      if (!s.nt.trim()) return this.setState({ err: 'Give the task a title.' });
      const id = 'T-' + (130 + s.extra.length);
      this.setState({
        extra: s.extra.concat([
          {
            id,
            t: s.nt.trim(),
            p: s.np,
            pr: s.npr,
            due: s.nd || TODAY,
            st: 'To Do',
            by: 'Ananya Iyer',
            desc: s.nd2 || 'Personal task.',
            ck: [['First step', false]],
            cm: [],
            f: [],
            h: 0,
          },
        ]),
        nt: '',
        nd2: '',
        showNew: false,
        sel: id,
        err: '',
      });
    };
    const projects = ['All projects', 'Car 2 bogie fit-up', 'Car 1 final assembly', 'Line 2 tooling setup', 'Quality'];
    return {
      q: s.q,
      onQ: (e) => this.setState({ q: val(e) }),
      fps: projects.map((x) => ({ label: x, pick: () => this.setState({ fp: x }), style: chip(s.fp === x) })),
      frs: ['All', 'High', 'Medium', 'Low'].map((x) => ({
        label: x === 'All' ? 'Any priority' : x,
        pick: () => this.setState({ fr: x }),
        style: chip(s.fr === x),
      })),
      views: ['Board', 'List'].map((x) => ({
        label: x,
        pick: () => this.setState({ view: x }),
        style: chip(s.view === x),
      })),
      isBoard: s.view === 'Board',
      isList: s.view === 'List',
      toggleNew: () => this.setState({ showNew: !s.showNew, err: '' }),
      showNew: s.showNew,
      newL: s.showNew ? 'Close' : '+ New task',
      nt: s.nt,
      nd: s.nd,
      nd2: s.nd2,
      onNt: (e) => this.setState({ nt: val(e), err: '' }),
      onNd: (e) => this.setState({ nd: val(e) }),
      onNd2: (e) => this.setState({ nd2: val(e) }),
      nps: projects.slice(1).map((x) => ({ label: x, pick: () => this.setState({ np: x }), style: chip(s.np === x) })),
      nprs: ['High', 'Medium', 'Low'].map((x) => ({
        label: x,
        pick: () => this.setState({ npr: x }),
        style: chip(s.npr === x),
      })),
      add,
      err: s.err,
      errOn: !!s.err,
      cols: C.map((c) => {
        const items = vis.filter((t) => st(t) === c);
        return { name: c, n: String(items.length), items: items.map(card), empty: items.length === 0 };
      }),
      list: vis.map((t) => Object.assign(card(t), { st: st(t), stSp: pill(st(t)) })),
      count: vis.length + ' of ' + T.length + ' tasks',
      dId: sel.id + ' · ' + sel.p,
      dT: sel.t,
      dDesc: sel.desc,
      dBy: 'Assigned by ' + sel.by,
      dDue: dueL(sel),
      dDueSt: 'font-size: 12px; font-weight: 900; padding: 4px 10px; border-radius: 999px; ' + dueSt(sel),
      dPr: sel.pr,
      dPrSt: pill(sel.pr === 'Low' ? 'Planned' : sel.pr),
      dH: sel.h + ' h logged',
      dCk: ck(sel).map((c, j) => ({
        x: c[0],
        done: c[1],
        box:
          'width: 18px; height: 18px; border-radius: 5px; flex: none; display: flex; align-items: center; justify-content: center; color: #FFFFFF; font-size: 12px; font-weight: 900; ' +
          (c[1]
            ? 'background: #2BAC76; border: 1.5px solid #2BAC76'
            : 'background: rgba(255,255,255,0.065); border: 1.5px solid #C9BDC0'),
        mark: c[1] ? '✓' : '',
        txt: c[1] ? 'text-decoration: line-through; color: #8A7B7F' : '',
        tog: () => this.setState({ ck: Object.assign({}, s.ck, { [sel.id + '-' + j]: !c[1] }) }),
      })),
      dCm: cms(sel).map((c) => ({ w: c[0], m: c[1], t: c[2] })),
      noCm: cms(sel).length === 0,
      draft: s.draft,
      onDraft: (e) => this.setState({ draft: val(e) }),
      post: () =>
        s.draft.trim() &&
        this.setState({
          cm: Object.assign({}, s.cm, {
            [sel.id]: (s.cm[sel.id] || []).concat([['Ananya Iyer', s.draft.trim(), 'Just now']]),
          }),
          draft: '',
        }),
      dF: fls(sel).map((f) => ({ f })),
      noF: fls(sel).length === 0,
      up: (e) => {
        const f = e && e.target && e.target.files && e.target.files[0];
        this.setState({
          fl: Object.assign({}, s.fl, { [sel.id]: (s.fl[sel.id] || []).concat([f ? f.name : 'deliverable.pdf']) }),
        });
      },
      moves: ['To Do', 'In Progress', 'In Review'].map((x) => ({
        label: x === 'In Review' ? 'Submit for review' : x,
        pick: () => this.setState({ st: Object.assign({}, s.st, { [sel.id]: x }) }),
        style: chip(st(sel) === x),
      })),
      dSt: st(sel),
      done: st(sel) === 'Completed',
      notDone: st(sel) !== 'Completed',
      shCh: chOf(sel)[1],
      shTxt: s.shTxt || '',
      onSh: (e) => this.setState({ shTxt: e && e.target ? e.target.value : '' }),
      shDone: s.shDone === sel.id,
      share: () => {
        const c = ck(sel);
        const msg = {
          ch: chOf(sel)[0],
          who: 'Ananya Iyer',
          ini: 'AI',
          time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          text: (s.shTxt || '').trim() || 'Sharing my task for today.',
          card: {
            kind: 'TASK · ' + sel.pr.toUpperCase() + ' PRIORITY',
            title: sel.id + ' · ' + sel.t,
            meta:
              st(sel) +
              ' · ' +
              dueL(sel) +
              ' · checklist ' +
              c.filter((x) => x[1]).length +
              ' of ' +
              c.length +
              ' done',
            desc: sel.desc,
            btn: 'Open task',
            href: '/employee/tasks',
          },
        };
        try {
          const K = 'zebrold.chat.v1';
          const a = JSON.parse(window.localStorage.getItem(K) || '[]');
          a.push(msg);
          window.localStorage.setItem(K, JSON.stringify(a));
        } catch {}
        this.setState({ shTxt: '', shDone: sel.id });
      },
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
          <Rail active="Tasks" v={v} />
          <Sidebar active="Tasks" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Task Board</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <Link
                  to="/employee/chat"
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
                to="/employee/chat"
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
                to="/employee/hr-records"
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
                    Task Board
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Search, filter and update your tasks · checklists, comments and deliverables in one place
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/projects"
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
                    Project workspace
                  </Link>
                  <Link
                    to="/employee/dashboard"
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
                    Dashboard
                  </Link>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '16px',
                  alignItems: 'stretch',
                }}
              >
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Open tasks</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    4
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    2 due this week
                  </div>
                </div>
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Due today</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F38B99', fontWeight: '700', marginTop: '4px' }}>
                    Re-torque SN-118
                  </div>
                </div>
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>In review</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    With Divya K.
                  </div>
                </div>
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Completed this month</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    11
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    On time 91%
                  </div>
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
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      aria-label="Search tasks"
                      placeholder="Search tasks"
                      value={v.q ?? ''}
                      onInput={v.onQ}
                      style={{
                        height: '36px',
                        flex: '1 1 220px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '0 12px',
                        font: '13px Lato, sans-serif',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                      }}
                    />
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.views.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={v.toggleNew}
                      style={{
                        height: '34px',
                        padding: '0 12px',
                        border: 'none',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        borderRadius: '8px',
                        font: '700 12.5px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {v.newL}
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Project</span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.fps.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Priority</span>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.frs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', marginLeft: 'auto' }}>{v.count}</span>
                  </div>
                  {v.showNew ? (
                    <div
                      style={{
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '18px',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                      }}
                    >
                      <strong style={{ fontSize: '14px' }}>New task</strong>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                          gap: '12px',
                        }}
                      >
                        <label
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                            fontSize: '13px',
                            fontWeight: '700',
                          }}
                        >
                          Title
                          <input
                            type="text"
                            placeholder="What needs doing"
                            value={v.nt ?? ''}
                            onInput={v.onNt}
                            style={{
                              height: '42px',
                              border: '1.5px solid rgba(255,255,255,0.12)',
                              borderRadius: '8px',
                              padding: '0 10px',
                              font: '14px Lato, sans-serif',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F5ECEE',
                            }}
                          />
                        </label>
                        <label
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                            fontSize: '13px',
                            fontWeight: '700',
                          }}
                        >
                          Due date
                          <input
                            type="date"
                            placeholder=""
                            value={v.nd ?? ''}
                            onInput={v.onNd}
                            style={{
                              height: '42px',
                              border: '1.5px solid rgba(255,255,255,0.12)',
                              borderRadius: '8px',
                              padding: '0 10px',
                              font: '14px Lato, sans-serif',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F5ECEE',
                            }}
                          />
                        </label>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Project</span>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {v.nps.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Priority</span>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {v.nprs.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <label
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        Notes
                        <input
                          type="text"
                          placeholder="Optional details"
                          value={v.nd2 ?? ''}
                          onInput={v.onNd2}
                          style={{
                            height: '42px',
                            border: '1.5px solid rgba(255,255,255,0.12)',
                            borderRadius: '8px',
                            padding: '0 10px',
                            font: '14px Lato, sans-serif',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F5ECEE',
                          }}
                        />
                      </label>
                      {v.errOn ? (
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: 'rgba(201,71,90,0.18)',
                            color: '#F38B99',
                            fontSize: '13px',
                            fontWeight: '700',
                          }}
                        >
                          {v.err}
                        </div>
                      ) : null}
                      <button
                        type="button"
                        onClick={v.add}
                        style={{
                          height: '34px',
                          padding: '0 12px',
                          border: 'none',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          borderRadius: '8px',
                          font: '700 12.5px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Add to To Do
                      </button>
                    </div>
                  ) : null}
                </div>
              </section>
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
                {v.isBoard ? (
                  <div style={{ overflowX: 'auto' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, minmax(230px, 1fr))',
                        gap: '12px',
                        minWidth: '960px',
                      }}
                    >
                      {v.cols.map((c, ix) => (
                        <div
                          key={ix}
                          style={{
                            background: 'rgba(255,255,255,0.065)',
                            borderRadius: '12px',
                            padding: '10px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            minHeight: '420px',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              padding: '2px 4px',
                            }}
                          >
                            <strong style={{ fontSize: '13px' }}>{c.name}</strong>
                            <span
                              style={{
                                fontSize: '12px',
                                fontWeight: '900',
                                background: 'rgba(255,255,255,0.065)',
                                borderRadius: '999px',
                                padding: '2px 9px',
                              }}
                            >
                              {c.n}
                            </span>
                          </div>
                          {c.empty ? (
                            <div
                              style={{ fontSize: '12.5px', color: '#B9A6AA', textAlign: 'center', padding: '20px 0' }}
                            >
                              No tasks
                            </div>
                          ) : null}
                          {c.items.map((x, jx) => (
                            <button key={jx} type="button" onClick={x.pick} style={css(x.style)}>
                              <div
                                style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', width: '100%' }}
                              >
                                <span style={{ fontSize: '11px', fontWeight: '900', color: '#F2B8C1' }}>{x.id}</span>
                                <span style={css(x.prSt)}>{x.pr}</span>
                              </div>
                              <strong style={{ fontSize: '13.5px', lineHeight: '1.35' }}>{x.t}</strong>
                              <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#B9A6AA' }}>{x.p}</span>
                              <div style={{ width: '100%' }}>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    fontSize: '11px',
                                    color: '#B9A6AA',
                                  }}
                                >
                                  <span>Checklist</span>
                                  <span>{x.ck}</span>
                                </div>
                                <div
                                  style={{
                                    height: '4px',
                                    borderRadius: '999px',
                                    background: 'rgba(255,255,255,0.065)',
                                    marginTop: '3px',
                                  }}
                                >
                                  <div style={css(x.ckBar)} />
                                </div>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
                                <span style={css(x.dueSt)}>{x.due}</span>
                                <span style={{ fontSize: '11.5px', color: '#B9A6AA' }}>💬 {x.cmN}</span>
                                <span style={{ fontSize: '11.5px', color: '#B9A6AA' }}>📎 {x.fN}</span>
                                <span
                                  style={{
                                    marginLeft: 'auto',
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    background: '#7B2D36',
                                    color: '#FFFFFF',
                                    fontSize: '10px',
                                    fontWeight: '900',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  {x.by}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
                {v.isList ? (
                  <div style={{ overflowX: 'auto' }}>
                    <div style={{ minWidth: '640px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '0.6fr 2fr 1.3fr 0.7fr 0.9fr 0.9fr',
                          gap: '12px',
                          padding: '8px 4px',
                          color: '#B9A6AA',
                          fontSize: '11px',
                          fontWeight: '700',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                        }}
                      >
                        <span>Task</span>
                        <span>Title</span>
                        <span>Project</span>
                        <span>Priority</span>
                        <span>Due</span>
                        <span>Status</span>
                      </div>
                      {v.list.map((r, ix) => (
                        <div
                          key={ix}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '0.6fr 2fr 1.3fr 0.7fr 0.9fr 0.9fr',
                            gap: '12px',
                            padding: '11px 4px',
                            borderBottom: '1px solid rgba(255,255,255,0.12)',
                            alignItems: 'center',
                            fontSize: '13px',
                          }}
                        >
                          <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.id}</span>
                          <span style={{ fontWeight: '700', cursor: 'pointer' }} onClick={r.pick}>
                            {r.t}
                          </span>
                          <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.p}</span>
                          <span>
                            <span style={css(r.prSt)}>{r.pr}</span>
                          </span>
                          <span>
                            <span style={css(r.dueSt)}>{r.due}</span>
                          </span>
                          <span>
                            <span style={css(r.stSp)}>{r.st}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </section>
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
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                    marginBottom: '10px',
                  }}
                >
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Task details</h2>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(280px, 1fr)', gap: '20px' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.dId}</div>
                    <div style={{ fontSize: '19px', fontWeight: '900' }}>{v.dT}</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span style={css(v.dPrSt)}>{v.dPr}</span>
                      <span style={css(v.dDueSt)}>{v.dDue}</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        {v.dBy} · {v.dH}
                      </span>
                    </div>
                    <div style={{ fontSize: '14px', lineHeight: '1.6', color: '#E9DCDE' }}>{v.dDesc}</div>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                        marginTop: '4px',
                      }}
                    >
                      Checklist
                    </div>
                    {v.dCk.map((c, ix) => (
                      <button
                        key={ix}
                        type="button"
                        onClick={c.tog}
                        style={{
                          display: 'flex',
                          gap: '10px',
                          alignItems: 'center',
                          border: 'none',
                          background: 'transparent',
                          padding: '5px 0',
                          cursor: 'pointer',
                          font: '14px Lato, sans-serif',
                          color: '#F5ECEE',
                          textAlign: 'left',
                        }}
                      >
                        <span style={css(c.box)}>{c.mark}</span>
                        <span style={css(c.txt)}>{c.x}</span>
                      </button>
                    ))}
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                        marginTop: '4px',
                      }}
                    >
                      Move task
                    </div>
                    {v.notDone ? (
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.moves.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                    ) : null}
                    {v.done ? (
                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: '8px',
                          background: 'rgba(43,172,118,0.16)',
                          color: '#5FD49B',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        Completed and signed off by your manager.
                      </div>
                    ) : null}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                      }}
                    >
                      Deliverables
                    </div>
                    {v.noF ? <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>No files yet.</div> : null}
                    {v.dF.map((f, ix) => (
                      <div key={ix} style={{ fontSize: '13px', fontWeight: '700', overflowWrap: 'anywhere' }}>
                        📎 {f.f}
                      </div>
                    ))}
                    <label
                      style={{
                        height: '34px',
                        padding: '0 12px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                        borderRadius: '8px',
                        font: '700 12.5px Lato, sans-serif',
                        whiteSpace: 'nowrap',
                        display: 'inline-flex',
                        alignItems: 'center',
                        alignSelf: 'flex-start',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      Upload file
                      <input
                        type="file"
                        aria-label="Upload deliverable"
                        onChange={v.up}
                        style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                      />
                    </label>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                        marginTop: '6px',
                      }}
                    >
                      Comments
                    </div>
                    {v.noCm ? <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>No comments yet.</div> : null}
                    {v.dCm.map((c, ix) => (
                      <div
                        key={ix}
                        style={{ padding: '8px 10px', borderRadius: '10px', background: 'rgba(255,255,255,0.065)' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: '12.5px' }}>{c.w}</strong>
                          <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{c.t}</span>
                        </div>
                        <div style={{ fontSize: '13px', marginTop: '2px' }}>{c.m}</div>
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        aria-label="Write a comment"
                        placeholder="Write a comment or @mention"
                        value={v.draft ?? ''}
                        onInput={v.onDraft}
                        style={{
                          flex: '1',
                          height: '42px',
                          border: '1.5px solid rgba(255,255,255,0.12)',
                          borderRadius: '8px',
                          padding: '0 10px',
                          font: '14px Lato, sans-serif',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F5ECEE',
                        }}
                      />
                      <button
                        type="button"
                        onClick={v.post}
                        style={{
                          height: '34px',
                          padding: '0 12px',
                          border: 'none',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          borderRadius: '8px',
                          font: '700 12.5px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Post
                      </button>
                    </div>
                    <div
                      style={{
                        marginTop: '8px',
                        padding: '14px',
                        borderRadius: '14px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '11.5px',
                          fontWeight: '700',
                          letterSpacing: '0.08em',
                          color: '#B9A6AA',
                          textTransform: 'uppercase',
                        }}
                      >
                        Share in project group chat
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#D9C8CB', marginTop: '4px' }}>
                        Posts this task as a card in <strong style={{ color: '#F5ECEE' }}>{v.shCh}</strong> with your
                        message.
                      </div>
                      <textarea
                        aria-label="Message for the project chat"
                        placeholder="Add a message, e.g. Starting this after lunch, need TW-05 from the crib"
                        value={v.shTxt ?? ''}
                        onInput={v.onSh}
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          height: '70px',
                          marginTop: '10px',
                          padding: '10px 12px',
                          border: '1.5px solid rgba(255,255,255,0.12)',
                          borderRadius: '10px',
                          font: '14px Lato, sans-serif',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F5ECEE',
                          resize: 'vertical',
                        }}
                      />
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          marginTop: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        {v.shDone ? (
                          <Link
                            to="/employee/chat"
                            style={{ fontSize: '12.5px', fontWeight: '800', color: '#5FD49B', textDecoration: 'none' }}
                          >
                            Shared · open the chat →
                          </Link>
                        ) : null}
                        <span style={{ flex: '1' }} />
                        <button
                          type="button"
                          onClick={v.share}
                          style={{
                            height: '36px',
                            padding: '0 16px',
                            border: 'none',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '999px',
                            font: '800 13px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Share to chat
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Clocked in</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Mon 7 Dec · 06:52</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Task moved to review</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Jig trial readings · line 2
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Voucher used</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        ₹120 · plant cafeteria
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Coupon revealed</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Swiggy · ₹500 off</div>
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
                      to="/employee/dashboard"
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
                        <Icon name="home" size={14} />
                      </span>
                      Dashboard
                    </Link>
                    <Link
                      to="/employee/attendance"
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
                        <Icon name="clock" size={14} />
                      </span>
                      {'Attendance & Leave'}
                    </Link>
                    <Link
                      to="/employee/projects"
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
                        <Icon name="folder" size={14} />
                      </span>
                      Project Workspace
                    </Link>
                    <Link
                      to="/employee/people"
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
                        <Icon name="people" size={14} />
                      </span>
                      {'People & Status'}
                    </Link>
                    <Link
                      to="/employee/chat"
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
                      Team Chat
                    </Link>
                    <Link
                      to="/employee/lifestyle"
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
                        <Icon name="dining" size={14} />
                      </span>
                      Lifestyle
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
                      HR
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>{'HR & payroll desk'}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Mon–Sat · 09:00–18:00</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about task board and get an answer in the portal chat. Most questions are answered
                    the same day.
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <Link
                      to="/employee/chat"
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
                      Ask in chat
                    </Link>
                    <Link
                      to="/employee/hr-records"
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
