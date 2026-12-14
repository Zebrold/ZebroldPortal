import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Manager.jsx';

export default class ManagerFilesDesktop extends Component {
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
      proj: 'Car 2 bogie fit-up',
      fol: 'Drawings',
      fMsg: '',
      fOk: true,
      sh: {},
      files: [
        {
          p: 'Car 2 bogie fit-up',
          f: 'Drawings',
          n: 'M100A-ME-104 bogie to body interface.pdf',
          rev: 'D',
          size: '1.9 MB',
          by: 'Uploaded by Vikram N. · today',
          st: 'Pending approval',
          acc: 'Team',
        },
        {
          p: 'Car 2 bogie fit-up',
          f: 'Drawings',
          n: 'M100A-ME-101 bogie frame general arrangement.dwg',
          rev: 'C',
          size: '6.4 MB',
          by: 'Approved by you · 18 Nov',
          st: 'Approved',
          acc: 'Team',
        },
        {
          p: 'Car 2 bogie fit-up',
          f: 'Work instructions',
          n: 'WI-BG-07 bogie fit-up procedure.pdf',
          rev: '3',
          size: '820 KB',
          by: 'Approved by you · 2 Dec',
          st: 'Approved',
          acc: 'Team',
        },
        {
          p: 'Car 2 bogie fit-up',
          f: 'Quality records',
          n: 'QC-14 fit-up measurements car 2.xlsx',
          rev: '2',
          size: '84 KB',
          by: 'Ananya Iyer · yesterday',
          st: 'Approved',
          acc: 'Project only',
        },
        {
          p: 'Car 2 bogie fit-up',
          f: 'Photos',
          n: 'Mount 3 bolt marks.jpg',
          rev: '1',
          size: '2.2 MB',
          by: 'Ananya Iyer · today',
          st: 'Approved',
          acc: 'Project only',
        },
        {
          p: 'Line 2 tooling setup',
          f: 'Drawings',
          n: 'L2-JIG-05 fixture plate.pdf',
          rev: 'B',
          size: '1.1 MB',
          by: 'Approved by you · 30 Nov',
          st: 'Approved',
          acc: 'Team',
        },
        {
          p: 'Line 2 tooling setup',
          f: 'Work instructions',
          n: 'WI-TL-02 torque tool handling.pdf',
          rev: '1',
          size: '540 KB',
          by: 'Uploaded by Arun M. · 8 Dec',
          st: 'Pending approval',
          acc: 'Team',
        },
        {
          p: 'M100A quality',
          f: 'Quality records',
          n: 'SN-118 snag report.pdf',
          rev: '1',
          size: '310 KB',
          by: 'Meera J. · 8 Dec',
          st: 'Approved',
          acc: 'Managers only',
        },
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

    const ms = (ok) =>
      'padding: 10px 14px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' +
      (ok ? 'background: rgba(43,172,118,0.16); color: #5FD49B' : 'background: rgba(201,71,90,0.18); color: #F38B99');
    const PROJ = ['Car 2 bogie fit-up', 'Line 2 tooling setup', 'M100A quality'];
    const FOL = ['Drawings', 'Work instructions', 'Quality records', 'Photos'];
    const CH = {
      'Car 2 bogie fit-up': ['bogie', '#m100a-bogie-fitup'],
      'Line 2 tooling setup': ['mfg', '#manufacturing-dept'],
      'M100A quality': ['quality', '#m100a-quality'],
    };
    const ACC = ['Team', 'Project only', 'Managers only'];
    const inP = s.files.filter((f) => f.p === s.proj);
    const vis = inP.filter((f) => f.f === s.fol);
    const pend = inP.filter((f) => f.st === 'Pending approval').length;
    const upd = (i, o) => this.setState({ files: s.files.map((x, j) => (j === i ? Object.assign({}, x, o) : x)) });
    const upload = (e) => {
      const file = e && e.target && e.target.files && e.target.files[0];
      const name = file ? file.name : 'New document.pdf';
      const ex = s.files.findIndex((x) => x.p === s.proj && x.n === name);
      if (ex >= 0) {
        const r = s.files[ex].rev;
        const nr = /^\d+$/.test(r) ? String(Number(r) + 1) : String.fromCharCode(r.charCodeAt(0) + 1);
        upd(ex, { rev: nr, by: 'Uploaded by you · just now', st: 'Approved' });
        return this.setState({
          fMsg: name + ' updated to rev ' + nr + '. The previous revision is kept in history.',
          fOk: true,
        });
      }
      this.setState({
        files: s.files.concat([
          {
            p: s.proj,
            f: s.fol,
            n: name,
            rev: '1',
            size: file ? Math.max(1, Math.round(file.size / 1024)) + ' KB' : '—',
            by: 'Uploaded by you · just now',
            st: 'Approved',
            acc: 'Team',
          },
        ]),
        fMsg: name + ' uploaded to ' + s.proj + ' › ' + s.fol + '.',
        fOk: true,
      });
    };
    return {
      projEyebrow: s.proj.toUpperCase(),
      summary:
        s.proj +
        ' has ' +
        inP.length +
        ' files across ' +
        FOL.filter((f) => inP.some((x) => x.f === f)).length +
        ' folders. ' +
        (pend
          ? pend +
            ' new revision' +
            (pend === 1 ? ' is' : 's are') +
            ' waiting for your approval before the shop floor can use ' +
            (pend === 1 ? 'it' : 'them') +
            '.'
          : 'Every revision is approved and live on the shop floor.'),
      projs: PROJ.map((p) => ({
        label: p,
        pick: () => this.setState({ proj: p, fMsg: '' }),
        style: chip(s.proj === p),
      })),
      folders: FOL.map((f) => ({
        label: f + ' · ' + inP.filter((x) => x.f === f).length,
        pick: () => this.setState({ fol: f, fMsg: '' }),
        style: chip(s.fol === f),
      })),
      folderName: s.proj + ' › ' + s.fol,
      files: vis.map((f) => {
        const i = s.files.indexOf(f);
        const ext = (f.n.split('.').pop() || '').toUpperCase();
        return {
          n: f.n,
          rev: f.rev,
          size: f.size,
          by: f.by,
          ext,
          st: f.st,
          sp: pill(f.st === 'Approved' ? 'ok' : 'warn'),
          pend: f.st === 'Pending approval',
          access: f.acc,
          approve: () => {
            upd(i, { st: 'Approved', by: 'Approved by you · just now' });
            this.setState({
              fMsg: f.n + ' rev ' + f.rev + ' approved. It replaces the previous revision on the shop floor now.',
              fOk: true,
            });
          },
          acc: () => upd(i, { acc: ACC[(ACC.indexOf(f.acc) + 1) % ACC.length] }),
          shL: s.sh[i] ? 'Shared ✓' : 'Share to ' + CH[f.p][1],
          share: () => {
            const m = {
              ch: CH[f.p][0],
              who: 'K. Raman',
              ini: 'KR',
              time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
              text: 'New file for ' + f.p + ', please use rev ' + f.rev + ' from now on.',
              file: { ext, name: f.n, size: f.size, href: '/manager/files' },
            };
            try {
              const K = 'zebrold.chat.v1';
              const a = JSON.parse(window.localStorage.getItem(K) || '[]');
              a.push(m);
              window.localStorage.setItem(K, JSON.stringify(a));
            } catch {}
            this.setState({ sh: Object.assign({}, s.sh, { [i]: true }) });
          },
          dl:
            'data:text/plain;charset=utf-8,' +
            encodeURIComponent('Zebrold IHL · ' + f.p + '\n' + f.n + ' · rev ' + f.rev + '\n(demo copy)'),
        };
      }),
      noFiles: vis.length === 0,
      upload,
      fMsgOn: !!s.fMsg,
      fMsg: s.fMsg,
      fMsgSt: ms(s.fOk),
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
          <Rail active="Files" v={v} />
          <Sidebar active="Files" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Project Files</span>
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
                    Project Files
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
                    Drawings, work instructions, quality records and photos for the projects you manage. Upload new
                    revisions, approve what your team submits, decide who can see each file and share it into the
                    project chat.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/manager/certification-builder"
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
                    Certifications builder
                  </Link>
                  <Link
                    to="/manager/chat"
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
                    Team chat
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
                  {v.projEyebrow}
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
                  Only the latest approved revision of a drawing is shown to the shop floor. When someone uploads a new
                  revision it waits here for your approval; until then everyone keeps working to the previous one. Files
                  marked Managers only never appear on employees’ Project Workspace.
                </p>
                <div style={{ marginTop: '16px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.projs.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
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
                  FILES
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Folders and documents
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
                  Choose a folder to see its files. Approve pending revisions, change who can see a file, or share it to
                  the project channel with a short note.
                </p>
                <div style={{ marginTop: '12px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.folders.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: '10px' }}>
                  {v.files.map((f, ix) => (
                    <div key={ix} style={{ padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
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
                            fontSize: '10.5px',
                            fontWeight: '900',
                          }}
                        >
                          {f.ext}
                        </span>
                        <div style={{ flex: '1', minWidth: '220px' }}>
                          <div style={{ fontWeight: '800', fontSize: '14.5px', overflowWrap: 'anywhere' }}>{f.n}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                            Rev {f.rev} · {f.size} · {f.by}
                          </div>
                        </div>
                        <span style={css(f.sp)}>{f.st}</span>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          flexWrap: 'wrap',
                          margin: '10px 0 0 52px',
                          alignItems: 'center',
                        }}
                      >
                        {f.pend ? (
                          <button
                            type="button"
                            onClick={f.approve}
                            style={{
                              padding: '0 20px',
                              border: 'none',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              borderRadius: '999px',
                              font: '800 14px Lato, sans-serif',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              height: '34px',
                              fontSize: '12.5px',
                            }}
                          >
                            Approve rev {f.rev}
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={f.acc}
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
                          Access: <span>{f.access}</span>
                        </button>
                        <button
                          type="button"
                          onClick={f.share}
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
                          {f.shL}
                        </button>
                        <SmartLink
                          href={f.dl}
                          download={f.n}
                          style={{ fontSize: '12.5px', fontWeight: '800', color: '#F2B8C1', textDecoration: 'none' }}
                        >
                          Download
                        </SmartLink>
                      </div>
                    </div>
                  ))}
                </div>
                {v.noFiles ? (
                  <p
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.65',
                      color: '#D9C8CB',
                      margin: '8px 0 0',
                      maxWidth: '860px',
                    }}
                  >
                    This folder is empty. Upload the first file below.
                  </p>
                ) : null}
                <div
                  style={{
                    marginTop: '18px',
                    padding: '16px 18px',
                    borderRadius: '16px',
                    border: '1px dashed rgba(255,255,255,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '14px' }}>Upload to {v.folderName}</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                      PDF, DWG, XLSX or photos · up to 50 MB · uploading a file with the same name creates a new
                      revision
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
                    Choose file
                    <input
                      type="file"
                      aria-label="Upload file"
                      onChange={v.upload}
                      style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                    />
                  </label>
                </div>
                {v.fMsgOn ? <div style={css(`${v.fMsgSt ?? ''}; margin-top: 12px`)}>{v.fMsg}</div> : null}
              </section>
            </main>
          </div>
        </div>
      </div>
    );
  }
}
