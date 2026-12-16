// Team chat for all staff: company channels and direct messages, live for everyone, with who's online.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Avatar, Button, Dialog, Empty, Field, Input, Message, Row, colors, fmtTime, useAction } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { call, loadPeople, must, useLive, write } from '../lib/live.js';
import { useOnline } from '../lib/presence.js';
import { friendlyError, supabase } from '../lib/supabase.js';
import { useIsMobile } from '../lib/useIsMobile.js';

async function loadChannels() {
  const [channels, recent] = await Promise.all([
    must(supabase.from('chat_channels').select('id, name, kind, topic, chat_members(user_id, last_read_at)').order('name')),
    must(supabase.from('chat_messages').select('channel_id, created_at, sender_id').order('created_at', { ascending: false }).limit(400)),
  ]);
  const latest = {};
  for (const m of recent) if (!latest[m.channel_id]) latest[m.channel_id] = m;
  return { channels, latest };
}

export default function Chat({ portal, active = 'Chat' }) {
  const me = useSession();
  const online = useOnline();
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState(null);
  const [picker, setPicker] = useState(null); // 'dm' | 'channel'
  const list = useLive(loadChannels, ['chat_channels', 'chat_members', 'chat_messages'], []);
  const people = useLive(loadPeople, ['profiles'], []);
  const byId = useMemo(() => Object.fromEntries((people.data || []).map((p) => [p.id, p])), [people.data]);

  const channels = list.data?.channels || [];
  const latest = list.data?.latest || {};
  const otherIn = (c) => c.chat_members?.find((m) => m.user_id !== me.id)?.user_id;
  const nameOf = (c) => (c.kind === 'dm' ? byId[otherIn(c)]?.full_name || 'Direct message' : `# ${c.name}`);
  const unread = (c) => {
    const last = latest[c.id];
    if (!last || last.sender_id === me.id) return false;
    const mine = c.chat_members?.find((m) => m.user_id === me.id);
    return !mine || new Date(last.created_at) > new Date(mine.last_read_at);
  };

  // ?with=<person> opens a direct message with them (from the sidebar, People and elsewhere).
  const withId = params.get('with');
  useEffect(() => {
    if (!withId || withId === me.id) return;
    call('open_dm', { other: withId })
      .then((id) => {
        setSelected(id);
        setParams({}, { replace: true });
        list.reload();
      })
      .catch(() => setParams({}, { replace: true }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [withId]);

  // Desktop opens #general (or the first channel) straight away.
  const current = channels.find((c) => c.id === selected) || (!isMobile && !withId ? channels.find((c) => c.name === 'general') || channels[0] : null);

  const sorted = (kind) =>
    channels
      .filter((c) => c.kind === kind)
      .sort((a, b) =>
        kind === 'dm'
          ? new Date(latest[b.id]?.created_at || 0) - new Date(latest[a.id]?.created_at || 0)
          : a.name.localeCompare(b.name),
      );

  const sideList = (
    <nav aria-label="Conversations" style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
      <Row justify="space-between" style={{ padding: '0 6px 6px' }}>
        <strong style={{ fontSize: '13px', color: '#E2C3C8' }}>Channels</strong>
        <Button kind="secondary" small onClick={() => setPicker('channel')}>
          New channel
        </Button>
      </Row>
      {sorted('channel').map((c) => (
        <ConvButton key={c.id} on={current?.id === c.id} unread={unread(c)} onClick={() => setSelected(c.id)}>
          {nameOf(c)}
        </ConvButton>
      ))}
      <Row justify="space-between" style={{ padding: '14px 6px 6px' }}>
        <strong style={{ fontSize: '13px', color: '#E2C3C8' }}>Direct messages</strong>
        <Button kind="secondary" small onClick={() => setPicker('dm')}>
          New message
        </Button>
      </Row>
      {sorted('dm').map((c) => (
        <ConvButton key={c.id} on={current?.id === c.id} unread={unread(c)} onClick={() => setSelected(c.id)}>
          <Dot status={online[otherIn(c)]} />
          {nameOf(c)}
        </ConvButton>
      ))}
      {!sorted('dm').length ? (
        <div style={{ padding: '4px 10px', fontSize: '13px', color: colors.muted }}>No direct messages yet.</div>
      ) : null}
    </nav>
  );

  const conversation = current ? (
    <Conversation
      key={current.id}
      channel={current}
      title={nameOf(current)}
      topic={current.kind === 'dm' ? byId[otherIn(current)]?.title : current.topic}
      byId={byId}
      me={me}
      online={online}
      onBack={isMobile ? () => setSelected(null) : null}
      onRead={list.reload}
    />
  ) : null;

  return (
    <PortalFrame
      portal={portal}
      active={active}
      icon="chat"
      title={isMobile && current ? nameOf(current) : 'Team chat'}
      subtitle={isMobile && current ? null : 'Channels for the whole company and direct messages. Messages arrive instantly for everyone.'}
      wide
    >
      <Message>{list.error || people.error}</Message>
      {isMobile ? (
        current ? conversation : sideList
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(220px, 280px) minmax(0, 1fr)',
            gap: '16px',
            height: 'calc(100dvh - 226px)', // fills the page under the top bar, title and note without scrolling
            minHeight: '480px',
          }}
        >
          <div style={{ overflowY: 'auto', paddingRight: '4px' }}>{sideList}</div>
          {conversation || <Empty>Pick a channel or a person on the left.</Empty>}
        </div>
      )}
      {picker === 'dm' ? (
        <PersonPicker
          people={(people.data || []).filter((p) => p.id !== me.id && p.active)}
          online={online}
          onClose={() => setPicker(null)}
          onPick={(p) => {
            setPicker(null);
            navigate(`/chat?with=${p.id}`);
          }}
        />
      ) : null}
      {picker === 'channel' ? (
        <NewChannel
          onClose={() => setPicker(null)}
          onCreated={(id) => {
            setPicker(null);
            setSelected(id);
            list.reload();
          }}
        />
      ) : null}
    </PortalFrame>
  );
}

function ConvButton({ on, unread, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={on ? 'true' : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        width: '100%',
        textAlign: 'left',
        padding: '8px 10px',
        borderRadius: '8px',
        border: 'none',
        background: on ? 'rgba(255,255,255,0.14)' : 'transparent',
        color: unread || on ? '#FFFFFF' : '#E3D3D6',
        font: `${unread ? 900 : 400} 15px Lato, sans-serif`,
        cursor: 'pointer',
      }}
    >
      <span style={{ flex: '1', minWidth: '0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px' }}>
        {children}
      </span>
      {unread ? <span aria-label="unread" style={{ width: '8px', height: '8px', borderRadius: '50%', background: colors.accent, flex: 'none' }} /> : null}
    </button>
  );
}

function Dot({ status }) {
  return (
    <span
      aria-label={status === 'active' ? 'online' : status === 'away' ? 'away' : 'offline'}
      style={{
        width: '9px',
        height: '9px',
        borderRadius: '50%',
        flex: 'none',
        boxSizing: 'border-box',
        background: status === 'active' ? '#2BAC76' : status === 'away' ? '#9A9A9A' : 'transparent',
        border: status ? 'none' : '2px solid rgba(255,255,255,0.3)',
      }}
    />
  );
}

function Conversation({ channel, title, topic, byId, me, online, onBack, onRead }) {
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottom = useRef(null);

  // Load the latest messages, then add new ones as they arrive. If the realtime connection is down (some
  // networks block it), look for new messages every few seconds instead.
  useEffect(() => {
    let alive = true;
    let connected = false;
    const load = () =>
      must(
        supabase.from('chat_messages').select('id, sender_id, body, created_at').eq('channel_id', channel.id).order('created_at', { ascending: false }).limit(200),
      )
        .then((rows) => {
          if (!alive) return;
          setError('');
          setMessages(rows.reverse());
        })
        .catch((e) => alive && setError(friendlyError(e)));
    load();
    const sub = supabase
      .channel(`chat-${channel.id}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `channel_id=eq.${channel.id}` }, ({ new: m }) =>
        setMessages((list) => (list && !list.some((x) => x.id === m.id) ? [...list, m] : list)),
      )
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'chat_messages' }, ({ old }) =>
        setMessages((list) => list && list.filter((x) => x.id !== old.id)),
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED' && !connected) load(); // anything sent while connecting
        connected = status === 'SUBSCRIBED';
      });
    const poll = setInterval(() => !connected && document.visibilityState === 'visible' && load(), 8000);
    const wake = () => document.visibilityState === 'visible' && load();
    document.addEventListener('visibilitychange', wake);
    return () => {
      alive = false;
      clearInterval(poll);
      document.removeEventListener('visibilitychange', wake);
      supabase.removeChannel(sub);
    };
  }, [channel.id]);

  // Mark as read when opened and whenever a new message arrives while it is open.
  const count = messages?.length || 0;
  useEffect(() => {
    if (!count && messages === null) return;
    supabase
      .from('chat_members')
      .upsert({ channel_id: channel.id, user_id: me.id, last_read_at: new Date().toISOString() })
      .then(() => onRead());
    bottom.current?.scrollIntoView({ block: 'end' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, channel.id]);

  const send = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || sending) return;
    setSending(true);
    setError('');
    const { data, error: err } = await supabase.from('chat_messages').insert({ channel_id: channel.id, body }).select('id, sender_id, body, created_at').single();
    setSending(false);
    if (err) return setError(friendlyError(err));
    setText('');
    setMessages((list) => (list && !list.some((x) => x.id === data.id) ? [...list, data] : list));
  };

  const remove = async (id) => {
    const { error: err } = await supabase.from('chat_messages').delete().eq('id', id);
    if (err) setError(friendlyError(err));
    else setMessages((list) => list.filter((x) => x.id !== id));
  };

  const other = channel.kind === 'dm' ? channel.chat_members?.find((m) => m.user_id !== me.id)?.user_id : null;

  return (
    <section
      style={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: '0',
        minHeight: onBack ? 'calc(100dvh - 210px)' : '0',
        background: 'rgba(255,255,255,0.035)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '14px',
        overflow: 'hidden',
      }}
    >
      <header style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        {onBack ? (
          <Button kind="secondary" small onClick={onBack} aria-label="Back to conversations">
            ←
          </Button>
        ) : null}
        <div style={{ minWidth: '0' }}>
          <div style={{ fontWeight: '800', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {other ? <Dot status={online[other]} /> : null}
            {title}
          </div>
          {topic ? <div style={{ fontSize: '12.5px', color: colors.muted }}>{topic}</div> : null}
        </div>
      </header>
      <div style={{ flex: '1', overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {messages === null && !error ? <div style={{ color: colors.muted }}>Loading messages…</div> : null}
        {messages && !messages.length ? <Empty>No messages yet. Say hello.</Empty> : null}
        {(messages || []).map((m, i) => {
          const prev = messages[i - 1];
          const grouped = prev && prev.sender_id === m.sender_id && new Date(m.created_at) - new Date(prev.created_at) < 5 * 60 * 1000;
          const who = byId[m.sender_id];
          return (
            <div key={m.id} className="chat-line" style={{ display: 'flex', gap: '10px', paddingTop: grouped ? '0' : '10px' }}>
              <span style={{ width: '34px', flex: 'none' }}>{grouped ? null : <Avatar name={who?.full_name || '?'} />}</span>
              <div style={{ minWidth: '0', flex: '1' }}>
                {grouped ? null : (
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline' }}>
                    <strong style={{ fontSize: '14.5px' }}>{who?.full_name || 'Former colleague'}</strong>
                    <span style={{ fontSize: '12px', color: colors.faint }}>{fmtTime(m.created_at)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <div style={{ fontSize: '15px', lineHeight: '1.45', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', flex: '1' }}>{m.body}</div>
                  {m.sender_id === me.id ? (
                    <button
                      type="button"
                      className="chat-delete"
                      onClick={() => remove(m.id)}
                      aria-label="Delete message"
                      title="Delete message"
                      style={{ border: 'none', background: 'none', color: colors.faint, cursor: 'pointer', font: '12px Lato, sans-serif', padding: '2px 4px' }}
                    >
                      Delete
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottom} />
      </div>
      <form onSubmit={send} style={{ display: 'flex', gap: '8px', padding: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <textarea
          aria-label={`Message ${title}`}
          placeholder={`Message ${title}`}
          value={text}
          rows={1}
          maxLength={4000}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) send(e);
          }}
          style={{
            flex: '1',
            minWidth: '0',
            resize: 'none',
            minHeight: '42px',
            maxHeight: '140px',
            padding: '10px 12px',
            borderRadius: '8px',
            border: `1.5px solid ${colors.line}`,
            background: 'rgba(255,255,255,0.06)',
            color: colors.text,
            font: '15px Lato, sans-serif',
            boxSizing: 'border-box',
          }}
        />
        <Button type="submit" busy={sending} disabled={!text.trim()}>
          Send
        </Button>
      </form>
      {error ? (
        <div style={{ padding: '0 12px 12px' }}>
          <Message>{error}</Message>
        </div>
      ) : null}
    </section>
  );
}

function PersonPicker({ people, online, onPick, onClose }) {
  const [q, setQ] = useState('');
  const shown = people.filter((p) => `${p.full_name} ${p.title || ''} ${p.department || ''}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Dialog title="New message" onClose={onClose}>
      <Input autoFocus placeholder="Search people" aria-label="Search people" value={q} onChange={(e) => setQ(e.target.value)} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '50vh', overflowY: 'auto' }}>
        {shown.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onPick(p)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px',
              borderRadius: '8px',
              border: 'none',
              background: 'rgba(255,255,255,0.04)',
              color: colors.text,
              textAlign: 'left',
              cursor: 'pointer',
              font: '15px Lato, sans-serif',
            }}
          >
            <Avatar name={p.full_name} />
            <span style={{ flex: '1', minWidth: '0' }}>
              <strong style={{ display: 'block' }}>{p.full_name || p.email}</strong>
              <span style={{ fontSize: '13px', color: colors.muted }}>{[p.title, p.department].filter(Boolean).join(' · ')}</span>
            </span>
            <Dot status={online[p.id]} />
          </button>
        ))}
        {!shown.length ? <Empty>No one matches “{q}”.</Empty> : null}
      </div>
    </Dialog>
  );
}

function NewChannel({ onClose, onCreated }) {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const { busy, error, run } = useAction();
  const me = useSession();
  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return (
    <Dialog title="New channel" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(async () => {
            if (!slug) throw new Error('Give the channel a name.');
            const row = await write(supabase.from('chat_channels').insert({ name: slug, topic: topic.trim() || null, kind: 'channel', created_by: me.id }).select('id').single());
            onCreated(row.id);
          });
        }}
        style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <Field label="Name" hint={slug ? `#${slug} · everyone on staff can see and join it` : 'For example: m100a-quality'}>
          <Input autoFocus value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
        </Field>
        <Field label="What is it for? (optional)">
          <Input value={topic} onChange={(e) => setTopic(e.target.value)} maxLength={140} />
        </Field>
        <Message>{error}</Message>
        <Row justify="flex-end">
          <Button type="submit" busy={busy}>
            Create channel
          </Button>
        </Row>
      </form>
    </Dialog>
  );
}
