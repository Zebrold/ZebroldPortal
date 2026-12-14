import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeePerksDesktop extends Component {
  componentDidMount() {
    this.__tick = setInterval(() => {
      if (this.state.open >= 0 && this.state.phase === 'exam') this.setState({ now: Date.now() });
    }, 1000);
    this.__last = Date.now();
    this.__timer = setInterval(() => {
      const away = Date.now() - this.__last > 300000;
      if (away !== !!(this.state && this.state.__away)) this.setState({ __away: away });
    }, 10000);
  }
  componentWillUnmount() {
    clearInterval(this.__timer);
    clearInterval(this.__tick);
  }

  constructor(p) {
    super(p);
    this.state = {
      open: 0,
      ans: {},
      done: {},
      tf: 'All',
      rt: [],
      dl: '',
      q: 0,
      t0: Date.now(),
      now: Date.now(),
      phase: 'study',
      pg: 0,
      seen: {},
      studied: {},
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

    const pad = (n) => String(n).padStart(2, '0');
    const T = [
      [
        'TST-311',
        'Bogie fit-up procedure',
        'M100A bogie line',
        'K. Raman',
        'Due 12 Dec',
        20,
        70,
        'Assigned',
        'Bogie fit-up certification',
        [
          ['What is the final torque for the M20 bogie frame bolts?', ['220 Nm', '410 Nm', '510 Nm', '650 Nm'], 2],
          [
            'Before lowering the frame onto the wheelset, you must first…',
            [
              'Remove the axle-box covers',
              'Check the gap gauge and log it',
              'Paint the frame',
              'Release the crane brake',
            ],
            1,
          ],
          [
            'Who signs off the fit-up record?',
            ['Any technician', 'Line supervisor and quality inspector', 'HR', 'The driver'],
            1,
          ],
          [
            'A bolt that was over-torqued must be…',
            ['Loosened and re-torqued', 'Left as it is', 'Replaced with a new bolt', 'Marked with paint only'],
            2,
          ],
        ],
      ],
      [
        'TST-318',
        'Torque tool calibration',
        'Line 2 tooling setup',
        'K. Raman',
        'Due 18 Dec',
        15,
        75,
        'Assigned',
        'Calibrated tools user',
        [
          [
            'How often must a torque wrench be calibrated here?',
            ['Every week', 'Every 6 months or 5,000 cycles', 'Once a year only', 'Never'],
            1,
          ],
          [
            'A tool with an expired calibration tag should be…',
            ['Used carefully', 'Tagged out and sent to the metrology lab', 'Lent to another line', 'Cleaned'],
            1,
          ],
          [
            'Where is the calibration record kept?',
            ['On the tool tag and in the tool register', 'Only in email', 'Nowhere', 'On the wall'],
            0,
          ],
        ],
      ],
      [
        'TST-296',
        'Crane signalling refresher',
        'M100A bogie line',
        'K. Raman',
        'Done 2 Dec',
        15,
        70,
        'Passed · 86%',
        'Crane signalling',
        [],
      ],
      [
        'TST-280',
        'Harness routing basics',
        'R160 harness',
        'Meera J.',
        'Done 18 Nov',
        25,
        70,
        'Failed · 58%',
        'Harness routing',
        [],
      ],
    ];
    const PC = [
      [
        'M100A bogie line',
        'K. Raman',
        [
          ['Shop-floor safety', 'Earned'],
          ['Crane signalling', 'Earned'],
          ['Bogie fit-up', 'Test assigned'],
          ['Torque and fastening', 'Earned'],
        ],
      ],
      [
        'Line 2 tooling setup',
        'K. Raman',
        [
          ['Calibrated tools user', 'Test assigned'],
          ['Lock-out / tag-out', 'Earned'],
          ['Fixture handling', 'Not started'],
        ],
      ],
      [
        'R160 harness',
        'Meera J.',
        [
          ['ESD handling', 'Earned'],
          ['Harness routing', 'Re-test needed'],
          ['Crimp inspection', 'Not started'],
        ],
      ],
    ];
    const MY = [
      ['Crane signalling', 'ZB-CERT-2296', '2 Dec 2026', '2 Dec 2028', 'M100A bogie line'],
      ['Torque and fastening', 'ZB-CERT-1844', '12 Aug 2025', '12 Aug 2027', 'Plant training'],
      ['Lock-out / tag-out', 'ZB-CERT-1790', '3 Jul 2025', '3 Jul 2027', 'Line 2 tooling setup'],
      ['ESD handling', 'ZB-CERT-1755', '20 Jun 2025', '20 Jun 2027', 'R160 harness'],
      ['Shop-floor safety', 'ZB-CERT-1701', '2 May 2025', '2 May 2027', 'Careers portal'],
    ];

    const NOTES = {
      'TST-311': [
        [
          '1',
          'Why the fit-up procedure matters',
          [
            'The bogie is the running gear that carries the whole weight of the M100A car body and passes every braking and traction force into the rails. A frame that is seated badly, or bolted with the wrong torque, may pass a visual check in the bay and still loosen under vibration after a few thousand kilometres in service. For that reason the fit-up of the bogie frame to the car body is a controlled operation: it follows written steps, it is measured, and it is signed off by two people.',
            'This note walks you through the procedure exactly as it is written in work instruction WI-BG-07. Read it end to end before your test. Every question in the test comes from these pages, and the same rules apply on the shop floor from the day you are certified.',
            'Before any work starts, confirm that the work order is open on your Task Board, that the frame and wheelsets carry matching serial numbers, and that the crane, slings and torque tools you will use have valid inspection and calibration tags. If any tag has expired, stop and tag the tool out; do not borrow one from another line.',
          ],
          'You may only start fit-up when the work order, serial numbers and tool tags all match.',
        ],
        [
          '2',
          'Lowering the frame and checking the gap',
          [
            'Lift the bogie frame with the overhead crane using the two-leg sling set marked BG-SL-2, with a signaller who holds the crane signalling certificate. Bring the frame over the wheelset slowly and stop about 50 mm above the axle-box seats. Nobody stands under the suspended load at any time, and the area is barriered off before the lift begins.',
            'Before the frame is lowered onto the wheelset, check the gap gauge at all four axle-box positions and write the readings in the fit-up record. The permitted gap is 2.0 to 3.5 mm. A reading outside this range means a seat or spring is wrong; do not force the frame down. Raise a snag on your Task Board and wait for the quality inspector.',
            'Lower the frame in a single smooth movement once the gaps are recorded. Release the crane only when the frame is fully seated on all four positions and the safety pins are in.',
          ],
          'Check the gap gauge and log it before you lower the frame.',
        ],
        [
          '3',
          'Torque, records and sign-off',
          [
            'Fit the M20 frame bolts by hand first, in the cross pattern shown on drawing M100A-ME-104. Then tighten in three stages with a calibrated torque wrench: first to 200 Nm, then to 400 Nm, and finally to the specified 510 Nm. Mark every bolt with a paint stripe once it has reached final torque, so a second person can see at a glance that nothing was missed.',
            'If a bolt is ever over-torqued, even by a small amount, it must not be loosened and re-used. The thread may already have stretched. Remove it, put it in the red quarantine bin, and fit a new bolt from stores before torquing again from the first stage.',
            'The fit-up record is complete only when it carries the torque readings, the gap readings and two signatures: the line supervisor, who confirms the work was done to the instruction, and the quality inspector, who confirms the readings are within limits. Upload a photo of the signed record to the work order and close it on your Task Board.',
          ],
          'Final torque for M20 frame bolts is 510 Nm. Over-torqued bolts are replaced with new ones.',
        ],
      ],
      'TST-318': [
        [
          '1',
          'How calibration keeps torque honest',
          [
            'A torque wrench drifts with use. After thousands of cycles the spring inside it no longer clicks at the value printed on the scale, and the joint you tighten is weaker or stronger than the drawing asks for. Calibration compares the tool against a reference in the metrology lab and corrects it, so that 510 Nm on the scale really means 510 Nm on the bolt.',
            'At Zebrold IHL every torque tool is calibrated every six months or every 5,000 cycles, whichever comes first. The date of the last calibration and the next due date are printed on the tag fixed to the tool, and the same details are kept in the tool register in the metrology lab.',
          ],
          'Calibration is due every 6 months or 5,000 cycles, whichever comes first.',
        ],
        [
          '2',
          'What to do with an out-of-date tool',
          [
            'Check the tag every time you pick up a torque tool. If the date has passed, or the tag is missing or unreadable, the tool must not be used, not even for a quick job. Put it in the tag-out tray, fill in the red tag-out label and send it to the metrology lab. Take a calibrated tool from the crib instead.',
            'Never lend an out-of-date tool to another line and never clean or reset it yourself. The lab records every tool that comes in, recalibrates it and updates the tool register before it goes back into use. Your Task Board will show a reminder two weeks before any tool booked to you falls due.',
          ],
          'An expired tool is tagged out and sent to the metrology lab.',
        ],
      ],
      'TST-296': [
        [
          '1',
          'Crane signalling refresher',
          [
            'Use only the standard hand signals agreed with the operator before the lift. One person signals; everyone else stays clear. If you lose sight of the operator, give the stop signal and wait. Never stand under a suspended load and never ride on the hook.',
          ],
          'One signaller, agreed signals, nobody under the load.',
        ],
      ],
      'TST-280': [
        [
          '1',
          'Harness routing basics',
          [
            'Route harnesses along the drawn path only, keeping bend radii above ten times the cable diameter. Secure every 300 mm with the specified clips, keep power and signal cables apart, and label both ends before you leave the job. Your re-test covers the same five rules; read them again before you ask Meera J. for a new slot.',
          ],
          'Follow the drawn route, minimum bend radius and 300 mm clip spacing.',
        ],
      ],
    };
    const st = (i) =>
      s.done[i] ? (s.done[i].pass ? 'Passed · ' + s.done[i].pct + '%' : 'Failed · ' + s.done[i].pct + '%') : T[i][7];
    const t = s.open >= 0 ? T[s.open] : null;
    const answered = t ? t[9].filter((q, j) => s.ans[j] !== undefined).length : 0;
    const submit = () => {
      if (!t) return;
      const ok = t[9].filter((q, j) => s.ans[j] === q[2]).length;
      const pct = Math.round((ok / t[9].length) * 100);
      this.setState({ done: Object.assign({}, s.done, { [s.open]: { pct, pass: pct >= t[6], ok } }) });
    };
    const res = t && s.done[s.open];
    const nt = t ? NOTES[t[0]] || [] : [];
    const pg = Math.min(s.pg || 0, Math.max(0, nt.length - 1));
    const np = nt[pg];
    const qi = t ? Math.min(s.q || 0, t[9].length - 1) : 0;
    const cq = t ? t[9][qi] : null;
    const left = t ? Math.max(0, t[5] * 60 - Math.floor(((s.now || Date.now()) - (s.t0 || Date.now())) / 1000)) : 0;
    const earned = Object.keys(s.done)
      .filter((k) => s.done[k].pass)
      .map((k) => T[k][8]);
    const certSt = (n, x) => (earned.includes(n + ' certification') || earned.includes(n) ? 'Earned' : x);
    return {
      tfs: ['All', 'To do', 'Completed'].map((x) => ({
        label: x,
        pick: () => this.setState({ tf: x }),
        style: chip(s.tf === x),
      })),
      tests: T.map((x, i) => ({ x, i }))
        .filter(({ x, i }) => s.tf === 'All' || (s.tf === 'To do' ? st(i) === 'Assigned' : st(i) !== 'Assigned'))
        .map(({ x, i }) => ({
          id: x[0],
          code: x[0].slice(4),
          n: x[1],
          p: x[2],
          m: 'Set by ' + x[3] + ' · ' + x[4],
          dur: x[5] + ' min',
          nq: (x[9].length || 5) + ' questions',
          pm: x[6] + '%',
          cert: x[8],
          st: st(i),
          sp: pill(st(i).startsWith('Passed') ? 'Completed' : st(i).startsWith('Failed') ? 'Rejected' : 'Pending'),
          row:
            'display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding: 14px 16px; border-radius: 16px; border: 1px solid ' +
            (s.open === i && !s.done[i]
              ? 'rgba(242,184,193,0.45); background: rgba(123,45,54,0.22)'
              : 'rgba(255,255,255,0.1); background: rgba(255,255,255,0.03)'),
          can: st(i) === 'Assigned',
          goL: s.open === i && !s.done[i] ? (s.phase === 'exam' ? 'Continue test' : 'Continue studying') : 'Start test',
          go: () =>
            this.setState(
              s.open === i
                ? {}
                : {
                    open: i,
                    ans: {},
                    q: 0,
                    pg: 0,
                    phase: s.studied[i] ? 'exam' : 'study',
                    t0: Date.now(),
                    now: Date.now(),
                  },
            ),
          notes: () => this.setState({ open: i, phase: 'study', pg: 0 }),
          retry: st(i).startsWith('Failed') && !s.rt.includes(i),
          askRt: () => this.setState({ rt: s.rt.concat([i]) }),
          rtd: s.rt.includes(i),
        })),
      inTest: !!t && !res && s.phase === 'exam',
      noTest: !t,
      inStudy: !!t && s.phase === 'study',
      pdfName: t ? t[0] + '_' + t[1].replace(/[^A-Za-z]+/g, '_') + '_study_notes.pdf' : '',
      pdfHref:
        'data:text/plain;charset=utf-8,' +
        encodeURIComponent(nt.map((p) => p[1] + '\n\n' + p[2].join('\n\n')).join('\n\n\n')),
      pgTxt: 'Page ' + (pg + 1) + ' of ' + nt.length,
      pgFoot: 'Page ' + (pg + 1) + ' of ' + nt.length,
      docCode: t ? 'TM-' + t[0].slice(4) + ' · ' + t[0] : '',
      secNo: 'SECTION ' + (np ? np[0] : ''),
      secTitle: np ? np[1] : '',
      paras: np ? np[2] : [],
      hasKey: !!(np && np[3]),
      keyPt: np ? np[3] : '',
      pgDots: nt.map((x, j) => ({
        n: String(j + 1),
        go: () => this.setState({ pg: j, seen: Object.assign({}, s.seen, { [s.open + ':' + j]: 1 }) }),
        st:
          'width: 34px; height: 34px; border-radius: 50%; cursor: pointer; font: 800 12.5px Lato, sans-serif; ' +
          (j === pg
            ? 'background: #F2B8C1; color: #2A0F14; border: none'
            : 'background: rgba(255,255,255,0.05); color: #D9C8CB; border: 1px solid rgba(255,255,255,0.16)'),
      })),
      pgPrev: () => this.setState({ pg: Math.max(0, pg - 1) }),
      pgNext: () => this.setState({ pg: Math.min(nt.length - 1, pg + 1) }),
      hasPgNext: pg < nt.length - 1,
      canBegin: !!t && pg === nt.length - 1 && st(s.open) === 'Assigned',
      lockHint: !!t && pg < nt.length - 1 && st(s.open) === 'Assigned',
      begin: () =>
        this.setState({
          phase: 'exam',
          studied: Object.assign({}, s.studied, { [s.open]: true }),
          q: 0,
          t0: Date.now(),
          now: Date.now(),
        }),
      t: t ? t[1] : '',
      tCode: t ? t[0] : '',
      tMeta: t ? t[2] + ' · set by ' + t[3] + ' · ' + t[9].length + ' questions · pass mark ' + t[6] + '%' : '',
      prog: t ? answered + ' of ' + t[9].length + ' answered' : '',
      progBar:
        'height: 6px; border-radius: 999px; background: linear-gradient(90deg, #7B2D36, #C9475A); width: ' +
        (t ? Math.round((answered / t[9].length) * 100) : 0) +
        '%',
      timer: left > 0 ? pad(Math.floor(left / 60)) + ':' + pad(left % 60) : '00:00',
      timerSt:
        'font-size: 30px; font-weight: 900; font-variant-numeric: tabular-nums; color: ' +
        (left < 120 ? '#F38B99' : '#FFFFFF'),
      nav: t
        ? t[9].map((x, j) => ({
            k: String(j + 1),
            go: () => this.setState({ q: j }),
            st:
              'width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font: 800 13px Lato, sans-serif; ' +
              (j === qi
                ? 'background: #F2B8C1; color: #2A0F14; border: none'
                : s.ans[j] !== undefined
                  ? 'background: #7B2D36; color: #FFFFFF; border: none'
                  : 'background: rgba(255,255,255,0.05); color: #B9A6AA; border: 1px solid rgba(255,255,255,0.16)'),
          }))
        : [],
      qNo: t ? qi + 1 + ' OF ' + t[9].length : '',
      qText: cq ? cq[0] : '',
      opts: cq
        ? cq[1].map((o, k) => {
            const on = s.ans[qi] === k;
            return {
              l: String.fromCharCode(65 + k),
              o,
              pick: () => this.setState({ ans: Object.assign({}, s.ans, { [qi]: k }) }),
              style:
                'display: flex; align-items: center; gap: 14px; width: 100%; text-align: left; padding: 14px 16px; border-radius: 14px; cursor: pointer; font: ' +
                (on ? '800' : '600') +
                ' 15px Lato, sans-serif; color: #F5ECEE; ' +
                (on
                  ? 'background: rgba(123,45,54,0.45); border: 1.5px solid #F2B8C1'
                  : 'background: rgba(255,255,255,0.04); border: 1.5px solid rgba(255,255,255,0.14)'),
              bub:
                'width: 30px; height: 30px; border-radius: 50%; flex: none; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 900; ' +
                (on ? 'background: #F2B8C1; color: #2A0F14' : 'background: rgba(255,255,255,0.08); color: #D9C8CB'),
            };
          })
        : [],
      hasPrev: qi > 0,
      hasNext: !!t && qi < t[9].length - 1,
      isLast: !!t && qi === t[9].length - 1,
      prev: () => this.setState({ q: Math.max(0, qi - 1) }),
      next: () => this.setState({ q: qi + 1 }),
      canSubmit: !!t && answered === (t ? t[9].length : 0),
      notReady: !!t && answered < (t ? t[9].length : 1),
      submit,
      close: () => this.setState({ open: -1 }),
      hasRes: !!res,
      resPct: res ? res.pct + '%' : '',
      resTxt: res
        ? res.pass
          ? 'Passed · ' + res.ok + ' of ' + t[9].length + ' correct'
          : 'Not passed · pass mark ' + t[6] + '%'
        : '',
      resHead: 'font-size: 22px; font-weight: 900; color: ' + (res && res.pass ? '#5FD49B' : '#F38B99'),
      resNote: res
        ? res.pass
          ? 'Certificate “' +
            t[8] +
            '” is issued to your records and shared with ' +
            t[3] +
            '. Your project readiness is updated below.'
          : t[3] + ' has been told. Review the study notes, then ask for a re-test.'
        : '',
      ring:
        'width: 124px; height: 124px; border-radius: 50%; flex: none; display: flex; align-items: center; justify-content: center; background: conic-gradient(' +
        (res && res.pass ? '#2BAC76' : '#C9475A') +
        ' ' +
        (res ? res.pct : 0) +
        '%, rgba(255,255,255,0.08) 0)',
      pc: PC.map((p) => {
        const items = p[2].map((c) => ({ n: c[0], st: certSt(c[0], c[1]) }));
        const got = items.filter((c) => c.st === 'Earned').length;
        return {
          p: p[0],
          m: 'Manager · ' + p[1],
          r: Math.round((got / items.length) * 100) + '% ready',
          bar:
            'height: 8px; border-radius: 999px; background: ' +
            (got === items.length ? '#5FD49B' : '#7B2D36') +
            '; width: ' +
            Math.round((got / items.length) * 100) +
            '%',
          items: items.map((c) => ({
            n: c.n,
            st: c.st,
            sp: pill(
              c.st === 'Earned'
                ? 'Completed'
                : c.st === 'Not started'
                  ? 'Draft'
                  : c.st === 'Re-test needed'
                    ? 'Rejected'
                    : 'Pending',
            ),
          })),
        };
      }),
      my: T.filter((x, i) => s.done[i] && s.done[i].pass)
        .map((x) => [x[8], 'ZB-CERT-' + x[0].slice(4) + '7', '8 Dec 2026', '8 Dec 2028', x[2]])
        .concat(MY)
        .map((c) => ({
          n: c[0],
          id: c[1],
          d: c[2],
          e: c[3],
          p: c[4],
          go: () => this.setState({ dl: c[1] + '.pdf downloaded.' }),
        })),
      dl: s.dl,
      dlOn: !!s.dl,
      nCert: String(MY.length + earned.length),
      nDue: String(T.filter((x, i) => st(i) === 'Assigned').length),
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
          <Rail active="Perks" v={v} />
          <Sidebar active="Perks" v={v} />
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
                  <Icon name="award" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Certifications & Tests'}</span>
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
                    {'Certifications & Tests'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Tests set by your manager for your projects, certificates you have earned and what each project
                    needs
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/tasks"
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
                    Task board
                  </Link>
                  <Link
                    to="/employee/safety"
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
                    {'Safety & labs'}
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Certificates earned</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    5
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    2 issued for projects this quarter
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Tests to do</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    2
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    From K. Raman · due this month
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Average test score</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    81%
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Last 6 tests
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Re-tests</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F38B99', fontWeight: '700', marginTop: '4px' }}>
                    Harness routing · ask Meera J.
                  </div>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '20px 22px',
                  minWidth: '0',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    marginBottom: '14px',
                  }}
                >
                  <div>
                    <h2 style={{ fontSize: '18px', fontWeight: '900', margin: '0' }}>Tests assigned to you</h2>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '3px' }}>
                      Set by your manager for your projects · pass to earn the certificate
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.tfs.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {v.tests.map((x, ix) => (
                    <div key={ix} style={css(x.row)}>
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '14px',
                          flex: 'none',
                          background: 'rgba(123,45,54,0.35)',
                          border: '1px solid rgba(242,184,193,0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '11px',
                          fontWeight: '900',
                          color: '#F2B8C1',
                        }}
                      >
                        {x.code}
                      </div>
                      <div style={{ flex: '1', minWidth: '220px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <span style={{ fontWeight: '900', fontSize: '15.5px' }}>{x.n}</span>
                          <span style={css(x.sp)}>{x.st}</span>
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '3px' }}>
                          {x.id} · {x.p} · {x.m}
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            gap: '14px',
                            flexWrap: 'wrap',
                            marginTop: '6px',
                            fontSize: '12.5px',
                            color: '#D9C8CB',
                          }}
                        >
                          <span>⏱ {x.dur}</span>
                          <span>{x.nq}</span>
                          <span>Pass mark {x.pm}</span>
                          <span>Earns “{x.cert}”</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          onClick={x.notes}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: '0',
                            cursor: 'pointer',
                            font: '700 13px Lato, sans-serif',
                            color: '#F2B8C1',
                          }}
                        >
                          Study notes
                        </button>
                        {x.can ? (
                          <button
                            type="button"
                            onClick={x.go}
                            style={{
                              height: '40px',
                              padding: '0 18px',
                              border: 'none',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              borderRadius: '999px',
                              font: '800 13.5px Lato, sans-serif',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {x.goL}
                          </button>
                        ) : null}
                        {x.retry ? (
                          <button
                            type="button"
                            onClick={x.askRt}
                            style={{
                              height: '40px',
                              padding: '0 16px',
                              border: '1px solid rgba(255,255,255,0.16)',
                              background: 'rgba(255,255,255,0.06)',
                              color: '#F5ECEE',
                              borderRadius: '999px',
                              font: '700 13px Lato, sans-serif',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            Ask for a re-test
                          </button>
                        ) : null}
                        {x.rtd ? (
                          <span style={{ fontSize: '12.5px', fontWeight: '800', color: '#F2C14E' }}>
                            Re-test requested
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '0',
                  overflow: 'hidden',
                  minWidth: '0',
                }}
              >
                {v.inStudy ? (
                  <>
                    <div
                      style={{
                        padding: '18px 24px',
                        background: 'linear-gradient(90deg, rgba(123,45,54,0.55), rgba(123,45,54,0.15))',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '14px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                          STEP 1 OF 2 · STUDY BEFORE THE EXAM · {v.tCode}
                        </div>
                        <div style={{ fontSize: '22px', fontWeight: '900', marginTop: '4px' }}>{v.t} · study notes</div>
                        <div style={{ fontSize: '12.5px', color: '#D9C8CB', marginTop: '3px' }}>
                          Read every page. The exam unlocks when you reach the last page.
                        </div>
                      </div>
                      <div style={{ fontSize: '13px', fontWeight: '800', color: '#F5ECEE' }}>{v.pgTxt}</div>
                    </div>
                    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div
                        style={{
                          borderRadius: '14px',
                          overflow: 'hidden',
                          border: '1px solid rgba(255,255,255,0.12)',
                          background: '#525659',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 14px',
                            background: '#323639',
                            color: '#FFFFFF',
                            font: '700 13px Lato, sans-serif',
                            flexWrap: 'wrap',
                          }}
                        >
                          <span
                            style={{
                              background: '#E33B2E',
                              color: '#FFFFFF',
                              fontSize: '10px',
                              fontWeight: '900',
                              padding: '3px 6px',
                              borderRadius: '4px',
                            }}
                          >
                            PDF
                          </span>
                          <span style={{ flex: '1', minWidth: '160px' }}>{v.pdfName}</span>
                          <button
                            type="button"
                            onClick={v.pgPrev}
                            aria-label="Previous page"
                            style={{
                              width: '30px',
                              height: '30px',
                              border: 'none',
                              borderRadius: '6px',
                              background: 'rgba(255,255,255,0.1)',
                              color: '#FFFFFF',
                              cursor: 'pointer',
                              fontSize: '15px',
                            }}
                          >
                            ‹
                          </button>
                          <span style={{ fontSize: '12.5px', color: '#D0D0D0' }}>{v.pgTxt}</span>
                          <button
                            type="button"
                            onClick={v.pgNext}
                            aria-label="Next page"
                            style={{
                              width: '30px',
                              height: '30px',
                              border: 'none',
                              borderRadius: '6px',
                              background: 'rgba(255,255,255,0.1)',
                              color: '#FFFFFF',
                              cursor: 'pointer',
                              fontSize: '15px',
                            }}
                          >
                            ›
                          </button>
                          <SmartLink
                            href={v.pdfHref}
                            download={v.pdfName}
                            style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '12.5px' }}
                          >
                            Download
                          </SmartLink>
                        </div>
                        <div style={{ padding: '26px 18px', display: 'flex', justifyContent: 'center' }}>
                          <div
                            style={{
                              background: '#FFFFFF',
                              width: '100%',
                              maxWidth: '760px',
                              minHeight: '900px',
                              boxSizing: 'border-box',
                              padding: '54px 60px 60px',
                              boxShadow: '0 4px 18px rgba(0,0,0,0.45)',
                              color: '#1F1A1B',
                              fontFamily: "Georgia, 'Times New Roman', serif",
                              position: 'relative',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-end',
                                borderBottom: '3px solid #7B2D36',
                                paddingBottom: '12px',
                              }}
                            >
                              <div>
                                <div
                                  style={{
                                    font: '900 18px Lato, sans-serif',
                                    color: '#7B2D36',
                                    letterSpacing: '0.02em',
                                  }}
                                >
                                  ZEBROLD IHL
                                </div>
                                <div
                                  style={{
                                    font: '700 10.5px Lato, sans-serif',
                                    color: '#6B5A5E',
                                    letterSpacing: '0.12em',
                                    marginTop: '2px',
                                  }}
                                >
                                  {'TRAINING & CERTIFICATION · PLANT HYDERABAD'}
                                </div>
                              </div>
                              <div style={{ font: '700 11px Lato, sans-serif', color: '#6B5A5E', textAlign: 'right' }}>
                                {v.docCode}
                                <br />
                                Rev 3 · Dec 2026
                              </div>
                            </div>
                            <div
                              style={{
                                font: '800 11px Lato, sans-serif',
                                color: '#7B2D36',
                                letterSpacing: '0.12em',
                                marginTop: '28px',
                              }}
                            >
                              {v.secNo}
                            </div>
                            <h3
                              style={{
                                fontFamily: 'Georgia, serif',
                                fontSize: '24px',
                                fontWeight: '700',
                                color: '#1F1A1B',
                                margin: '6px 0 18px',
                                lineHeight: '1.3',
                              }}
                            >
                              {v.secTitle}
                            </h3>
                            {v.paras.map((p, ix) => (
                              <p
                                key={ix}
                                style={{
                                  fontSize: '15px',
                                  lineHeight: '1.8',
                                  color: '#2E2427',
                                  margin: '0 0 16px',
                                  textAlign: 'justify',
                                }}
                              >
                                {p}
                              </p>
                            ))}{' '}
                            {v.hasKey ? (
                              <div
                                style={{
                                  marginTop: '10px',
                                  padding: '14px 18px',
                                  borderLeft: '4px solid #7B2D36',
                                  background: '#F7EEF0',
                                  fontSize: '14px',
                                  lineHeight: '1.7',
                                  color: '#2E2427',
                                }}
                              >
                                <strong style={{ fontFamily: 'Lato, sans-serif' }}>Key point · </strong>
                                {v.keyPt}
                              </div>
                            ) : null}
                            <div
                              style={{
                                position: 'absolute',
                                left: '60px',
                                right: '60px',
                                bottom: '24px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                font: '600 10.5px Lato, sans-serif',
                                color: '#8A7A7E',
                                borderTop: '1px solid #E6DCDE',
                                paddingTop: '8px',
                              }}
                            >
                              <span>Zebrold International Holdings Limited · Internal training material</span>
                              <span>{v.pgFoot}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        {v.pgDots.map((d, ix) => (
                          <button
                            key={ix}
                            type="button"
                            onClick={d.go}
                            aria-label={`Page ${d.n ?? ''}`}
                            style={css(d.st)}
                          >
                            {d.n}
                          </button>
                        ))}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '10px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <button
                          type="button"
                          onClick={v.close}
                          style={{
                            height: '40px',
                            padding: '0 16px',
                            border: '1px solid rgba(255,255,255,0.16)',
                            background: 'rgba(255,255,255,0.06)',
                            color: '#F5ECEE',
                            borderRadius: '999px',
                            font: '700 13px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Close notes
                        </button>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          {v.lockHint ? (
                            <span style={{ fontSize: '12.5px', color: '#F2C14E' }}>
                              Read to the last page to unlock the exam
                            </span>
                          ) : null}
                          {v.hasPgNext ? (
                            <button
                              type="button"
                              onClick={v.pgNext}
                              style={{
                                height: '40px',
                                padding: '0 16px',
                                border: '1px solid rgba(255,255,255,0.16)',
                                background: 'rgba(255,255,255,0.06)',
                                color: '#F5ECEE',
                                borderRadius: '999px',
                                font: '700 13px Lato, sans-serif',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              Next page →
                            </button>
                          ) : null}
                          {v.canBegin ? (
                            <button
                              type="button"
                              onClick={v.begin}
                              style={{
                                height: '40px',
                                padding: '0 18px',
                                border: 'none',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                borderRadius: '999px',
                                font: '800 13.5px Lato, sans-serif',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              I have studied · start the exam
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}{' '}
                {v.noTest ? (
                  <div style={{ padding: '44px 24px', textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: '900' }}>Exam room</div>
                    <div
                      style={{
                        fontSize: '13.5px',
                        color: '#B9A6AA',
                        marginTop: '6px',
                        maxWidth: '520px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        lineHeight: '1.55',
                      }}
                    >
                      Choose <strong style={{ color: '#F5ECEE' }}>Start test</strong> on an assigned test above. You
                      read the study notes first, then the paper opens here with a timer, one question at a time. Your
                      manager sees the result as soon as you submit.
                    </div>
                  </div>
                ) : null}{' '}
                {v.inTest ? (
                  <>
                    <div
                      style={{
                        padding: '18px 24px',
                        background: 'linear-gradient(90deg, rgba(123,45,54,0.55), rgba(123,45,54,0.15))',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '14px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                          STEP 2 OF 2 · EXAM IN PROGRESS · {v.tCode}
                        </div>
                        <div style={{ fontSize: '22px', fontWeight: '900', marginTop: '4px' }}>{v.t}</div>
                        <div style={{ fontSize: '12.5px', color: '#D9C8CB', marginTop: '3px' }}>{v.tMeta}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ textAlign: 'right' }}>
                          <div
                            style={{ fontSize: '11px', fontWeight: '800', color: '#B9A6AA', letterSpacing: '0.08em' }}
                          >
                            TIME LEFT
                          </div>
                          <div style={css(v.timerSt)}>{v.timer}</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {v.nav.map((n, ix) => (
                            <button
                              key={ix}
                              type="button"
                              onClick={n.go}
                              aria-label={`Question ${n.k ?? ''}`}
                              style={css(n.st)}
                            >
                              {n.k}
                            </button>
                          ))}
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.prog}</div>
                      </div>
                      <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)' }}>
                        <div style={css(v.progBar)} />
                      </div>
                      <div
                        style={{
                          padding: '22px',
                          borderRadius: '18px',
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)',
                        }}
                      >
                        <div style={{ fontSize: '12px', fontWeight: '900', letterSpacing: '0.1em', color: '#F2B8C1' }}>
                          QUESTION {v.qNo}
                        </div>
                        <div style={{ fontSize: '19px', fontWeight: '800', lineHeight: '1.4', marginTop: '8px' }}>
                          {v.qText}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '18px' }}>
                          {v.opts.map((o, ix) => (
                            <button key={ix} type="button" onClick={o.pick} style={css(o.style)}>
                              <span style={css(o.bub)}>{o.l}</span>
                              <span>{o.o}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '10px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <button
                          type="button"
                          onClick={v.close}
                          style={{
                            height: '40px',
                            padding: '0 16px',
                            border: '1px solid rgba(255,255,255,0.16)',
                            background: 'rgba(255,255,255,0.06)',
                            color: '#F5ECEE',
                            borderRadius: '999px',
                            font: '700 13px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Save and exit
                        </button>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          {v.hasPrev ? (
                            <button
                              type="button"
                              onClick={v.prev}
                              style={{
                                height: '40px',
                                padding: '0 16px',
                                border: '1px solid rgba(255,255,255,0.16)',
                                background: 'rgba(255,255,255,0.06)',
                                color: '#F5ECEE',
                                borderRadius: '999px',
                                font: '700 13px Lato, sans-serif',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              ← Previous
                            </button>
                          ) : null}
                          {v.hasNext ? (
                            <button
                              type="button"
                              onClick={v.next}
                              style={{
                                height: '40px',
                                padding: '0 18px',
                                border: 'none',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                borderRadius: '999px',
                                font: '800 13.5px Lato, sans-serif',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              Next question →
                            </button>
                          ) : null}
                          {v.isLast ? (
                            <>
                              {v.notReady ? (
                                <span style={{ fontSize: '12.5px', color: '#F2C14E' }}>
                                  Answer every question to submit
                                </span>
                              ) : null}
                              {v.canSubmit ? (
                                <button
                                  type="button"
                                  onClick={v.submit}
                                  style={{
                                    height: '40px',
                                    padding: '0 18px',
                                    border: 'none',
                                    background: '#7B2D36',
                                    color: '#FFFFFF',
                                    borderRadius: '999px',
                                    font: '800 13.5px Lato, sans-serif',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  Submit exam
                                </button>
                              ) : null}
                            </>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}{' '}
                {v.hasRes ? (
                  <div
                    style={{
                      padding: '30px 24px',
                      display: 'flex',
                      gap: '24px',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={css(v.ring)}>
                      <div
                        style={{
                          width: '104px',
                          height: '104px',
                          borderRadius: '50%',
                          background: '#1E0C10',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span style={{ fontSize: '28px', fontWeight: '900' }}>{v.resPct}</span>
                        <span style={{ fontSize: '11px', color: '#B9A6AA' }}>score</span>
                      </div>
                    </div>
                    <div style={{ flex: '1', minWidth: '260px' }}>
                      <div style={css(v.resHead)}>{v.resTxt}</div>
                      <div style={{ fontSize: '14px', color: '#D9C8CB', marginTop: '8px', lineHeight: '1.55' }}>
                        {v.resNote}
                      </div>
                      <div style={{ marginTop: '16px' }}>
                        <button
                          type="button"
                          onClick={v.close}
                          style={{
                            height: '40px',
                            padding: '0 16px',
                            border: '1px solid rgba(255,255,255,0.16)',
                            background: 'rgba(255,255,255,0.06)',
                            color: '#F5ECEE',
                            borderRadius: '999px',
                            font: '700 13px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Back to tests
                        </button>
                      </div>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                    Certifications needed for your projects
                  </h2>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}
                >
                  {v.pc.map((p, ix) => (
                    <div
                      key={ix}
                      style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: '18px', padding: '14px' }}
                    >
                      <div style={{ fontWeight: '900', fontSize: '14px' }}>{p.p}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{p.m}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0 4px' }}>
                        <div
                          style={{
                            flex: '1',
                            height: '8px',
                            borderRadius: '999px',
                            background: 'rgba(255,255,255,0.065)',
                          }}
                        >
                          <div style={css(p.bar)} />
                        </div>
                        <strong style={{ fontSize: '12.5px' }}>{p.r}</strong>
                      </div>
                      {p.items.map((c, jx) => (
                        <div
                          key={jx}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 0',
                            borderBottom: '1px solid rgba(255,255,255,0.12)',
                          }}
                        >
                          <span style={{ fontSize: '13px' }}>{c.n}</span>
                          <span style={css(c.sp)}>{c.st}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '10px' }}>
                  You can only be put on a project task once you hold every certificate that project needs.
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>My certificates</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '640px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr 1fr 0.8fr 0.8fr 1.1fr 0.5fr',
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
                      <span>Certificate</span>
                      <span>Certificate ID</span>
                      <span>Issued</span>
                      <span>Valid until</span>
                      <span>For</span>
                      <span />
                    </div>
                    {v.my.map((r, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.3fr 1fr 0.8fr 0.8fr 1.1fr 0.5fr',
                          gap: '12px',
                          padding: '11px 4px',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                          alignItems: 'center',
                          fontSize: '13px',
                        }}
                      >
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.n}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.id}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.d}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.e}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.p}</span>
                        <span>
                          <button
                            type="button"
                            onClick={r.go}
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
                            PDF
                          </button>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {v.dlOn ? (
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
                    {v.dl}
                  </div>
                ) : null}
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
                      My Home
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
                      to="/employee/tasks"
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
                        <Icon name="task" size={14} />
                      </span>
                      Task Board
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
                    {
                      'Ask a question about certifications & tests and get an answer in the portal chat. Most questions are answered the same day.'
                    }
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
