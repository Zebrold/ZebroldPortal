import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeFoodCouponsDesktop extends Component {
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
    this.state = { cat: 'All', rev: {}, open: -1, qr: null, used: [], mt: 'Lunch', cart: {}, copied: false };
  }
  __rv() {
    const s = this.state;

    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');

    const B = [
      ['Swiggy', 'Food', '#FC8019', 'SW', 'Flat ₹500 off', 500, media.brandSwiggy],
      ['Zomato', 'Food', '#E23744', 'ZO', 'Flat ₹500 off', 500, media.brandZomato],
      ["McDonald's", 'Food', '#DA291C', 'MC', '₹400 meal voucher', 400, media.brandMcdonalds],
      ['KFC', 'Food', '#A3080C', 'KF', '₹400 bucket voucher', 400, media.brandKfc],
      ["Domino's", 'Food', '#006491', 'DO', '₹600 off any pizza', 600, media.brandDominos],
      ['Pizza Hut', 'Food', '#C8102E', 'PH', '₹600 off any pizza', 600, media.brandPizzaHut],
      ['Burger King', 'Food', '#F5EBDC', 'BK', '₹400 meal voucher', 400, media.brandBurgerKing],
      ['Subway', 'Food', '#008C15', 'SU', '₹250 off any sub', 250, media.brandSubway],
      ['Starbucks', 'Food', '#00704A', 'SB', '₹750 beverage card', 750, media.brandStarbucks],
      ["Haldiram's", 'Food', '#B8121B', 'HA', '₹500 off sweets', 500, media.brandHaldirams],
      ['Zepto', 'Groceries', '#7B2FD0', 'ZE', '₹400 off ₹999+', 400, media.brandZepto],
      ['Blinkit', 'Groceries', '#F8CB46', 'BL', '₹400 off ₹999+', 400, media.brandBlinkit],
      ['BigBasket', 'Groceries', '#84C225', 'BB', '₹500 off ₹2,499+', 500, media.brandBigbasket],
      ['Amazon', 'Shopping', '#232F3E', 'AM', '₹1,250 gift card', 1250, media.brandAmazon],
      ['Flipkart', 'Shopping', '#2874F0', 'FK', '₹1,250 gift card', 1250, media.brandFlipkart],
      ['Myntra', 'Fashion', '#FF3F6C', 'MY', '₹1,000 off ₹3,499+', 1000, media.brandMyntra],
      ['Ajio', 'Fashion', '#2C4152', 'AJ', '₹1,000 off ₹3,499+', 1000, media.brandAjio],
      ['Nykaa', 'Beauty', '#FC2779', 'NY', '₹750 off ₹2,499+', 750, media.brandNykaa],
      ['Croma', 'Electronics', '#00A79D', 'CR', '₹2,500 off ₹25,000+', 2500, media.brandCroma],
      ['Reliance Digital', 'Electronics', '#E42529', 'RD', '₹2,500 off ₹25,000+', 2500, media.brandRelianceDigital],
      ['boAt', 'Electronics', '#E21B23', 'bt', '₹1,250 off audio', 1250, media.brandBoat],
      ['BookMyShow', 'Entertainment', '#C4242B', 'BM', '4 movie tickets', 1000, media.brandBookmyshow],
      ['MakeMyTrip', 'Travel', '#E8352E', 'MM', '₹2,000 off hotels', 2000, media.brandMakemytrip],
      ['Decathlon', 'Sports', '#0082C3', 'DC', '₹1,250 off ₹5,999+', 1250, media.brandDecathlon],
      ['Barbeque Nation', 'Food', '#E8541E', 'BN', '₹750 off buffet', 750, media.brandBarbequeNation],
      ['Chaayos', 'Food', '#2E7D32', 'CH', '₹400 off ₹999+', 400, media.brandChaayos],
      ['Theobroma', 'Food', '#5D3A1A', 'TH', '₹500 off cakes', 500, media.brandTheobroma],
      ['JioMart', 'Groceries', '#0078AD', 'JM', '₹500 off ₹2,499+', 500, media.brandJiomart],
      ['Swiggy Instamart', 'Groceries', '#5E2CA5', 'SI', '₹400 off ₹1,499+', 400, media.brandSwiggyInstamart],
      ['DMart Ready', 'Groceries', '#00703C', 'DM', '₹500 off ₹4,000+', 500, media.brandDmartReady],
      ['Meesho', 'Shopping', '#9F2089', 'ME', '₹500 off ₹1,999+', 500, media.brandMeesho],
      ['Tata CLiQ', 'Shopping', '#DA1C5C', 'TC', '₹1,250 off ₹7,499+', 1250, media.brandTataCliq],
      ['Shoppers Stop', 'Shopping', '#1A1A1A', 'SS', '₹1,250 gift voucher', 1250, media.brandShoppersStop],
      ['H&M', 'Fashion', '#E50010', 'HM', '₹1,250 off ₹5,999+', 1250, media.brandHAndM],
      ['Lenskart', 'Fashion', '#000042', 'LK', '₹1,250 off eyewear', 1250, media.brandLenskart],
      ['Bata', 'Fashion', '#E31E24', 'BA', '₹1,000 off footwear', 1000, media.brandBata],
      ['Purplle', 'Beauty', '#6B1F7C', 'PU', '₹500 off ₹1,499+', 500, media.brandPurplle],
      ['Mamaearth', 'Beauty', '#2B9C4A', 'MA', '₹600 off ₹1,999+', 600, media.brandMamaearth],
      ['Vijay Sales', 'Electronics', '#E21F26', 'VS', '₹2,500 off ₹40,000+', 2500, media.brandVijaySales],
      ['Samsung Shop', 'Electronics', '#1428A0', 'SA', '₹4,000 off phones', 4000, media.brandSamsungShop],
      ['Noise', 'Electronics', '#111111', 'NO', '₹1,250 off wearables', 1250, media.brandNoise],
      ['PVR INOX', 'Entertainment', '#FBB40F', 'PV', '4 movie tickets', 1000, media.brandPvrInox],
      ['Spotify', 'Entertainment', '#1DB954', 'SP', '6 months Premium', 714, media.brandSpotify],
      ['Disney+ Hotstar', 'Entertainment', '#0F1D5E', 'DH', '12 months Super', 899, media.brandDisneyPlusHotstar],
      ['Goibibo', 'Travel', '#EB5B2D', 'GO', '₹2,000 off flights', 2000, media.brandGoibibo],
      ['IndiGo', 'Travel', '#1A1D6C', 'IN', '₹2,500 off flights', 2500, media.brandIndigo],
      ['OYO', 'Travel', '#EE2A24', 'OY', '₹1,250 off stays', 1250, media.brandOyo],
      ['IRCTC Tourism', 'Travel', '#2B3990', 'IR', '₹1,250 off packages', 1250, media.brandIrctcTourism],
      ['Apollo Pharmacy', 'Health', '#0B8A7E', 'AP', '₹750 off medicines', 750, media.brandApolloPharmacy],
      ['PharmEasy', 'Health', '#10847E', 'PE', '₹600 off ₹2,499+', 600, media.brandPharmeasy],
      ['Cult.fit', 'Health', '#111111', 'CF', '3 months cult pass', 2999, media.brandCultfit],
      ['IKEA', 'Home', '#0058A3', 'IK', '₹2,500 off ₹12,500+', 2500, media.brandIkea],
      ['Pepperfry', 'Home', '#F16521', 'PF', '₹2,500 off furniture', 2500, media.brandPepperfry],
      ['Urban Company', 'Home', '#111111', 'UC', '₹750 off any service', 750, media.brandUrbanCompany],
      ['Kindle Store', 'Books', '#146EB4', 'KS', '₹600 eBook credit', 600, media.brandKindleStore],
      ['Crossword', 'Books', '#C8102E', 'CW', '₹750 off books', 750, media.brandCrossword],
      ['IndianOil', 'Fuel', '#F37022', 'IO', '₹1,250 fuel voucher', 1250, media.brandIndianoil],
      ['Ather Grid', 'Fuel', '#00A39B', 'AG', '₹750 EV charging credit', 750, media.brandAtherGrid],
    ];
    const M = {
      Breakfast: [
        ['Idli, vada and sambar', 'Veg', 40],
        ['Pongal with chutney', 'Veg', 35],
        ['Egg dosa', 'Egg', 50],
        ['Upma and tea', 'Veg', 30],
      ],
      Lunch: [
        ['South Indian veg meals', 'Veg', 90],
        ['Chicken biryani with raita', 'Non-veg', 120],
        ['Curd rice and pickle', 'Veg', 45],
        ['Chapati, dal and sabzi', 'Veg', 70],
      ],
      Snacks: [
        ['Samosa (2) and tea', 'Veg', 30],
        ['Mirchi bajji', 'Veg', 25],
        ['Fruit bowl', 'Veg', 40],
        ['Egg puff and coffee', 'Egg', 45],
      ],
      Dinner: [
        ['Night-shift thali', 'Veg', 0],
        ['Chicken curry with rice', 'Non-veg', 0],
        ['Lemon rice and curd', 'Veg', 0],
        ['Parotta and kurma', 'Veg', 0],
      ],
    };
    const r = (n) => '₹' + Number(n).toLocaleString('en-IN');
    const code = (seed) => {
      let h = 0;
      for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
      const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let c = '';
      for (let i = 0; i < 10; i++) {
        h = (h * 1103515245 + 12345) >>> 0;
        c += A[(h >>> 16) % A.length];
      }
      return c.slice(0, 5) + '-' + c.slice(5);
    };
    const grid = (seed) => {
      let h = 7;
      for (const ch of seed) h = (h * 131 + ch.charCodeAt(0)) >>> 0;
      const N = 21,
        out = [];
      const finOn = (x, y) => {
        for (const [a, b] of [
          [0, 0],
          [14, 0],
          [0, 14],
        ]) {
          if (x >= a && x < a + 7 && y >= b && y < b + 7) {
            const i = x - a,
              j = y - b;
            return i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4);
          }
        }
        return null;
      };
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          h = (h * 1103515245 + 12345) >>> 0;
          const f = finOn(x, y);
          const on = f === null ? ((h >>> 16) & 3) < 2 : f;
          out.push({ c: 'background: ' + (on ? '#1F1A1B' : '#FFFFFF') });
        }
      return out;
    };
    const cats = ['All'].concat(B.map((b) => b[1]).filter((x, i, a) => a.indexOf(x) === i));
    const avail = B.filter((b, i) => !s.rev[i]);
    const cartItems = M[s.mt].map((m, i) => [m, i]).filter(([m, i]) => s.cart[s.mt + i]);
    const cartTot = cartItems.reduce((a, [m]) => a + m[2], 0);
    const q = s.qr;
    const ob = s.open >= 0 ? B[s.open] : null;
    const tnow = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    return {
      kCount: String(avail.length),
      kWorth: r(avail.reduce((a, b) => a + b[5], 0)),
      kUsed: String(Object.keys(s.rev).length),
      kBrands: String(B.length),
      cats: cats.map((c) => ({ label: c, pick: () => this.setState({ cat: c }), style: chip(s.cat === c) })),
      brands: B.map((b, i) => [b, i])
        .filter(([b]) => s.cat === 'All' || b[1] === s.cat)
        .map(([b, i]) => ({
          n: b[0],
          k: b[1],
          off: b[4],
          ini: b[3],
          logo: b[6],
          hasLogo: !!b[6],
          noLogo: !b[6],
          head: 'height: 110px; padding: 9px; box-sizing: border-box; display: flex; background: ' + b[2],
          mono:
            'font: 900 ' +
            (b[0].length > 9 ? 15 : 20) +
            'px/1.1 Lato, sans-serif; text-align: center; color: ' +
            (b[2] === 'rgba(255,255,255,0.065)' ? '#B5651D' : b[2]),
          fresh: !s.rev[i],
          gone: !!s.rev[i],
          when: s.rev[i] ? 'Code used · revealed ' + s.rev[i] : '',
          reveal: () => this.setState({ open: i, copied: false, rev: Object.assign({}, s.rev, { [i]: tnow() }) }),
        })),
      modal: !!ob,
      mName: ob ? ob[0] : '',
      mOff: ob ? ob[4] : '',
      mCode: ob ? code(ob[0] + s.rev[s.open]) : '',
      mLogo: ob ? ob[6] : '',
      mHasLogo: !!(ob && ob[6]),
      mNoLogo: !!(ob && !ob[6]),
      mIni: ob ? ob[3] : '',
      mHead: ob ? 'padding: 18px; display: flex; justify-content: center; background: ' + ob[2] : '',
      mMono: ob ? 'font: 900 26px Lato, sans-serif; color: ' + ob[2] : '',
      copy: () => this.setState({ copied: true }),
      copyL: s.copied ? 'Copied ✓' : 'Copy code',
      closeM: () => this.setState({ open: -1 }),
      mts: Object.keys(M).map((t) => ({ label: t, pick: () => this.setState({ mt: t }), style: chip(s.mt === t) })),
      menu: M[s.mt].map((m, i) => ({
        n: m[0],
        t: m[1],
        p: m[2] ? r(m[2]) : 'Free',
        tog: () => this.setState({ cart: Object.assign({}, s.cart, { [s.mt + i]: !s.cart[s.mt + i] }) }),
        box:
          'width: 22px; height: 22px; border-radius: 6px; flex: none; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; cursor: pointer; ' +
          (s.cart[s.mt + i]
            ? 'background: #7B2D36; color: #FFFFFF; border: none'
            : 'background: rgba(255,255,255,0.065); color: transparent; border: 2px solid rgba(255,255,255,0.12)'),
        dot:
          'width: 8px; height: 8px; border-radius: 50%; flex: none; background: ' +
          (m[1] === 'Veg' ? '#5FD49B' : '#F38B99'),
      })),
      cartN: cartItems.length
        ? cartItems.length +
          ' item' +
          (cartItems.length > 1 ? 's' : '') +
          ' · ' +
          r(cartTot) +
          ' from your ₹2,200 meal credit'
        : 'Select items from the menu',
      hasCart: cartItems.length > 0,
      cafe: () => {
        const seed = s.mt + cartTot + Date.now();
        this.setState({
          qr: {
            title: s.mt,
            amt: cartTot,
            detail: cartItems.map(([m]) => m[0]).join(', '),
            code: code(seed),
            grid: grid(seed),
            at: tnow(),
          },
          cart: {},
        });
      },
      cafeL: 'Generate one-time QR',
      qrOn: !!q,
      qrOff: !q,
      qrTitle: q ? q.title + ' · ' + (q.amt ? r(q.amt) : 'Free') : '',
      qrDet: q ? q.detail : '',
      qrCode: q ? q.code : '',
      qrGrid: q ? q.grid : [],
      qrAt: q ? 'Generated ' + q.at + ' · one scan only · expires in 15 minutes' : '',
      qrUsed: !!q && s.used.indexOf(q.code) >= 0,
      qrLive: !!q && s.used.indexOf(q.code) < 0,
      useIt: () => q && this.setState({ used: s.used.concat([q.code]) }),
      closeQr: () => this.setState({ qr: null }),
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
          <Rail active="FoodCoupons" v={v} />
          <Sidebar active="FoodCoupons" v={v} showPresence={false} />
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
                  <Icon name="dining" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Lifestyle</span>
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
                    Lifestyle
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Coupon codes from partner brands in food, shopping, electronics, travel and more, plus the plant
                    cafeteria · every code works once
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/id-card"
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
                    My ID card
                  </Link>
                </div>
              </div>
              <section
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  background:
                    'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                  color: '#FFFFFF',
                  padding: '22px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap',
                  rowGap: '16px',
                }}
              >
                <div style={{ paddingRight: '22px', minWidth: '200px', flex: '1' }}>
                  <div style={{ fontSize: '11.5px', fontWeight: '900', letterSpacing: '0.14em', opacity: '0.85' }}>
                    YOUR COUPONS · DECEMBER
                  </div>
                  <div style={{ fontSize: '14px', lineHeight: '1.6', marginTop: '6px', opacity: '0.92' }}>
                    Coupons from Zebrold IHL's partner brands, free for every employee. Each code can be revealed{' '}
                    <strong>once</strong>.
                  </div>
                </div>
                <div style={{ padding: '0 22px', borderLeft: '1px solid rgba(255,255,255,0.25)' }}>
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.8' }}>
                    AVAILABLE
                  </div>
                  <div style={{ fontSize: '30px', fontWeight: '900', marginTop: '2px' }}>{v.kCount}</div>
                  <div style={{ fontSize: '12px', opacity: '0.8' }}>coupons to use</div>
                </div>
                <div style={{ padding: '0 22px', borderLeft: '1px solid rgba(255,255,255,0.25)' }}>
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.8' }}>
                    TOTAL WORTH
                  </div>
                  <div style={{ fontSize: '30px', fontWeight: '900', marginTop: '2px' }}>{v.kWorth}</div>
                  <div style={{ fontSize: '12px', opacity: '0.8' }}>across all brands</div>
                </div>
                <div style={{ padding: '0 22px', borderLeft: '1px solid rgba(255,255,255,0.25)' }}>
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.8' }}>
                    USED
                  </div>
                  <div style={{ fontSize: '30px', fontWeight: '900', marginTop: '2px' }}>{v.kUsed}</div>
                  <div style={{ fontSize: '12px', opacity: '0.8' }}>this month</div>
                </div>
                <div style={{ padding: '0 22px', borderLeft: '1px solid rgba(255,255,255,0.25)' }}>
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.8' }}>
                    BRANDS
                  </div>
                  <div style={{ fontSize: '30px', fontWeight: '900', marginTop: '2px' }}>{v.kBrands}</div>
                  <div style={{ fontSize: '12px', opacity: '0.8' }}>partners</div>
                </div>
              </section>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '18px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                  minWidth: '0',
                  padding: '22px 24px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    gap: '12px',
                    flexWrap: 'wrap',
                    marginBottom: '14px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11.5px', fontWeight: '900', letterSpacing: '0.12em', color: '#F2B8C1' }}>
                      PARTNER BRANDS
                    </div>
                    <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '4px' }}>
                      Food, shopping, electronics, travel and more
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                      Reveal a code when you are ready to use it. It is shown only once and then marked as used.
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.cats.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '14px' }}
                >
                  {v.brands.map((b, ix) => (
                    <article
                      key={ix}
                      style={{
                        background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '14px',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        boxShadow: '0 1px 3px rgba(60,20,30,0.06)',
                      }}
                    >
                      <div style={css(b.head)}>
                        <span
                          style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '10px',
                            background: 'rgba(255,255,255,0.065)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '8px 12px',
                            boxSizing: 'border-box',
                          }}
                        >
                          {b.hasLogo ? (
                            <img
                              src={b.logo}
                              alt={`${b.n ?? ''} logo`}
                              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                            />
                          ) : null}
                          {b.noLogo ? <span style={css(b.mono)}>{b.n}</span> : null}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: '12px 14px 14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          flex: '1',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'baseline',
                            gap: '8px',
                          }}
                        >
                          <div style={{ fontSize: '14.5px', fontWeight: '900', color: '#F5ECEE' }}>{b.n}</div>
                          <span style={{ fontSize: '11px', fontWeight: '900', color: '#B3A0A4' }}>{b.k}</span>
                        </div>
                        <div style={{ fontSize: '13px', fontWeight: '900', color: '#F2B8C1' }}>{b.off}</div>
                        {b.fresh ? (
                          <button
                            type="button"
                            onClick={b.reveal}
                            style={{
                              height: '36px',
                              border: '1.5px dashed #C9475A',
                              borderRadius: '9px',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F2B8C1',
                              font: '800 12.5px Lato, sans-serif',
                              cursor: 'pointer',
                              marginTop: 'auto',
                              letterSpacing: '0.02em',
                            }}
                          >
                            Reveal coupon code
                          </button>
                        ) : null}
                        {b.gone ? (
                          <div
                            style={{
                              height: '36px',
                              borderRadius: '9px',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#B3A0A4',
                              font: '800 12px Lato, sans-serif',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginTop: 'auto',
                            }}
                          >
                            {b.when}
                          </div>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.5fr) minmax(300px, 1fr)',
                  gap: '16px',
                  alignItems: 'start',
                }}
              >
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    minWidth: '0',
                    padding: '22px 24px',
                  }}
                >
                  <div style={{ fontSize: '11.5px', fontWeight: '900', letterSpacing: '0.12em', color: '#F2B8C1' }}>
                    CAFETERIA
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: '900', margin: '4px 0 2px' }}>
                    Today's menu · Plant cafeteria
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '12px' }}>
                    Block B · 06:30–23:30 · paid from your ₹2,200 monthly meal credit · night-shift meals are free
                  </div>
                  <div style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.mts.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {v.menu.map((m, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'center',
                        padding: '12px 0',
                        borderBottom: '1px solid #F3ECEE',
                      }}
                    >
                      <button type="button" onClick={m.tog} aria-label="Select item" style={css(m.box)}>
                        ✓
                      </button>
                      <span style={css(m.dot)} />
                      <div style={{ flex: '1' }}>
                        <div style={{ fontWeight: '900', fontSize: '14px' }}>{m.n}</div>
                        <div style={{ fontSize: '12px', color: '#B9A6AA' }}>{m.t}</div>
                      </div>
                      <strong style={{ fontSize: '14px' }}>{m.p}</strong>
                    </div>
                  ))}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      marginTop: '14px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '13.5px', fontWeight: '900', color: '#D9C8CB' }}>{v.cartN}</span>
                    {v.hasCart ? (
                      <button
                        type="button"
                        onClick={v.cafe}
                        style={{
                          height: '42px',
                          padding: '0 18px',
                          border: 'none',
                          borderRadius: '10px',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          font: '800 13.5px Lato, sans-serif',
                          cursor: 'pointer',
                        }}
                      >
                        {v.cafeL}
                      </button>
                    ) : null}
                  </div>
                </section>
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    minWidth: '0',
                    padding: '22px 24px',
                  }}
                >
                  {v.qrOff ? (
                    <>
                      <div style={{ fontSize: '11.5px', fontWeight: '900', letterSpacing: '0.12em', color: '#F2B8C1' }}>
                        CAFETERIA QR
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: '900', margin: '4px 0 8px' }}>One-time QR</div>
                      <div
                        style={{
                          height: '220px',
                          border: '1.5px dashed rgba(255,255,255,0.12)',
                          borderRadius: '14px',
                          background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          padding: '20px',
                          fontSize: '13.5px',
                          color: '#B9A6AA',
                          lineHeight: '1.6',
                        }}
                      >
                        Pick items from today’s menu.
                        <br />
                        Your single-use QR appears here.
                      </div>
                    </>
                  ) : null}{' '}
                  {v.qrOn ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div
                          style={{ fontSize: '11.5px', fontWeight: '900', letterSpacing: '0.12em', color: '#F2B8C1' }}
                        >
                          CAFETERIA QR
                        </div>
                        <button
                          type="button"
                          onClick={v.closeQr}
                          style={{
                            border: 'none',
                            background: 'none',
                            color: '#B3A0A4',
                            cursor: 'pointer',
                            font: '700 12px Lato, sans-serif',
                            textDecoration: 'underline',
                          }}
                        >
                          Close
                        </button>
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: '900', margin: '4px 0 2px' }}>{v.qrTitle}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '14px' }}>{v.qrDet}</div>
                      <div
                        style={{
                          position: 'relative',
                          width: '210px',
                          margin: '0 auto',
                          padding: '12px',
                          background: '#FFFFFF',
                          border: '1px solid #E5E5E5',
                          borderRadius: '14px',
                        }}
                      >
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(21, 1fr)',
                            width: '186px',
                            height: '186px',
                          }}
                        >
                          {v.qrGrid.map((q, ix) => (
                            <span key={ix} style={css(q.c)} />
                          ))}
                        </div>
                        {v.qrUsed ? (
                          <div
                            style={{
                              position: 'absolute',
                              inset: '0',
                              borderRadius: '14px',
                              background: 'rgba(255,255,255,0.92)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              font: '900 18px Lato, sans-serif',
                              color: '#F2B8C1',
                              letterSpacing: '0.1em',
                            }}
                          >
                            USED
                          </div>
                        ) : null}
                      </div>
                      <div
                        style={{
                          textAlign: 'center',
                          fontFamily: 'ui-monospace, Menlo, monospace',
                          fontSize: '16px',
                          fontWeight: '900',
                          color: '#F2B8C1',
                          marginTop: '12px',
                        }}
                      >
                        {v.qrCode}
                      </div>
                      <div style={{ textAlign: 'center', fontSize: '12px', color: '#B9A6AA', marginTop: '4px' }}>
                        {v.qrAt}
                      </div>
                      <div style={{ marginTop: '14px', textAlign: 'center' }}>
                        {v.qrLive ? (
                          <button
                            type="button"
                            onClick={v.useIt}
                            style={{
                              height: '38px',
                              padding: '0 16px',
                              border: '1.5px solid #C9475A',
                              borderRadius: '10px',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F2B8C1',
                              font: '800 13px Lato, sans-serif',
                              cursor: 'pointer',
                            }}
                          >
                            Demo: scan at counter
                          </button>
                        ) : null}
                        {v.qrUsed ? (
                          <div style={{ fontSize: '13px', fontWeight: '900', color: '#F2B8C1' }}>
                            Scanned · this QR cannot be used again
                          </div>
                        ) : null}
                      </div>
                    </>
                  ) : null}
                </section>
              </div>
              {v.modal ? (
                <div
                  style={{
                    position: 'fixed',
                    inset: '0',
                    background: 'rgba(31,26,27,0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: '50',
                    padding: '20px',
                  }}
                >
                  <div
                    role="dialog"
                    aria-label="Coupon code"
                    style={{
                      width: '380px',
                      maxWidth: '100%',
                      background: 'rgba(255,255,255,0.065)',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
                    }}
                  >
                    <div style={css(v.mHead)}>
                      <span
                        style={{
                          width: '150px',
                          height: '74px',
                          borderRadius: '12px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '8px',
                          boxSizing: 'border-box',
                        }}
                      >
                        {v.mHasLogo ? (
                          <img
                            src={v.mLogo}
                            alt={`${v.mName ?? ''} logo`}
                            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                          />
                        ) : null}
                        {v.mNoLogo ? <span style={css(v.mMono)}>{v.mName}</span> : null}
                      </span>
                    </div>
                    <div style={{ padding: '22px 24px 24px', textAlign: 'center' }}>
                      <div style={{ fontSize: '18px', fontWeight: '900' }}>{v.mName}</div>
                      <div style={{ fontSize: '14px', fontWeight: '900', color: '#F2B8C1', marginTop: '2px' }}>
                        {v.mOff}
                      </div>
                      <div
                        style={{
                          margin: '18px 0 8px',
                          padding: '14px',
                          border: '2px dashed #C9475A',
                          borderRadius: '12px',
                          background: 'rgba(255,255,255,0.065)',
                          font: '900 24px ui-monospace, Menlo, monospace',
                          letterSpacing: '0.12em',
                          color: '#F2B8C1',
                        }}
                      >
                        {v.mCode}
                      </div>
                      <div style={{ fontSize: '12.5px', lineHeight: '1.6', color: '#B9A6AA' }}>
                        Copy this code now and apply it at checkout. <strong>It will not be shown again</strong> once
                        you close this window.
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '16px' }}>
                        <button
                          type="button"
                          onClick={v.copy}
                          style={{
                            height: '40px',
                            padding: '0 18px',
                            border: 'none',
                            borderRadius: '10px',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            font: '800 13px Lato, sans-serif',
                            cursor: 'pointer',
                          }}
                        >
                          {v.copyL}
                        </button>
                        <button
                          type="button"
                          onClick={v.closeM}
                          style={{
                            height: '40px',
                            padding: '0 16px',
                            border: '1.5px solid #C9475A',
                            borderRadius: '10px',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F2B8C1',
                            font: '800 13px Lato, sans-serif',
                            cursor: 'pointer',
                          }}
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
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
                      to="/employee/profile"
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
                        <Icon name="person" size={14} />
                      </span>
                      My Profile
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
                      to="/employee/certifications"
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
                      {'Certifications & Tests'}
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
                    Ask a question about lifestyle and get an answer in the portal chat. Most questions are answered the
                    same day.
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
