import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { fetchMe } from '../../store/slices/authSlice';

const FREE_LIMIT = 3;

const TOPICS = [
  { id: 'general',   label: 'General',   icon: '✦' },
  { id: 'love',      label: 'Love',       icon: '❤️' },
  { id: 'career',    label: 'Career',     icon: '💼' },
  { id: 'health',    label: 'Health',     icon: '💚' },
  { id: 'education', label: 'Education',  icon: '📚' },
  { id: 'finance',   label: 'Finance',    icon: '💰' },
  { id: 'remedies',  label: 'Remedies',   icon: '📿' },
];

const QUICK_PROMPTS = {
  general:   ['What does my chart say?', 'Current planetary influences?', 'Lucky days this week?'],
  love:      ['Will I find love soon?', 'Is my partner compatible?', 'Best time for marriage?'],
  career:    ['Best career for me?', 'When to switch jobs?', 'Business or service?'],
  health:    ['Health precautions for me?', 'Weak planets affecting health?', 'Recommended yoga/diet?'],
  education: ['Best field of study?', 'Will I succeed in exams?', 'Foreign education prospects?'],
  finance:   ['Investment timing?', 'Wealth prospects this year?', 'Lucky business ventures?'],
  remedies:  ['Remedy for weak Saturn?', 'Gemstone for me?', 'Mantras for success?'],
};

export default function ChatPage() {
  const { topic: topicParam } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);

  const isPremium = user?.subscription?.plan !== 'free';

  const [topic, setTopic] = useState(topicParam || 'general');
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `🌟 Namaste! I'm AstroAI, your personal Vedic astrologer. Ask me anything about ${topicParam || 'astrology'} — I'm here to guide you with ancient wisdom. ✦` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const [remaining, setRemaining] = useState(isPremium ? 999 : FREE_LIMIT);
  const [limitReached, setLimitReached] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Sync remaining from user data on mount
  useEffect(() => {
    if (!isPremium && user?.dailyMsgCount !== undefined) {
      const left = Math.max(0, FREE_LIMIT - (user.dailyMsgCount || 0));
      setRemaining(left);
      if (left === 0) setLimitReached(true);
    }
  }, [user]);

  const sendMessage = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    if (limitReached) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: msg }]);
    setLoading(true);

    try {
      const { data } = await api.post('/chat/message', { message: msg, topic, chatId });
      setChatId(data.chatId);

      const newRemaining = data.remaining ?? remaining;
      setRemaining(newRemaining);
      if (newRemaining === 0 && !isPremium) setLimitReached(true);

      setMessages(prev => [...prev, { role: 'assistant', content: data.message, id: data.messageId }]);

      // Refresh user credits in store
      dispatch(fetchMe());
    } catch (err) {
      if (err.response?.status === 429) {
        setLimitReached(true);
        setRemaining(0);
      } else {
        const errMsg = err.response?.data?.error || 'Connection error. Please try again.';
        setMessages(prev => [...prev, { role: 'assistant', content: `⚠ ${errMsg}` }]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVoice = () => {
    if (!('webkitSpeechRecognition' in window)) return toast.info('Voice not supported in this browser');
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.onresult = (e) => setInput(e.results[0][0].transcript);
    recognition.start();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '16px', height: 'calc(100vh - 136px)', display: 'flex', flexDirection: 'column' }}>

      {/* Topic selector */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px', scrollbarWidth: 'none' }}>
        {TOPICS.map(t => (
          <button
            key={t.id}
            onClick={() => setTopic(t.id)}
            style={{
              flexShrink: 0, padding: '6px 14px', borderRadius: '20px',
              border: `1px solid ${topic === t.id ? 'var(--purple)' : 'var(--border)'}`,
              background: topic === t.id ? 'rgba(123,47,190,0.2)' : 'var(--glass)',
              color: topic === t.id ? 'var(--purple)' : 'var(--text2)',
              cursor: 'pointer', fontSize: '12px', fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 600, whiteSpace: 'nowrap', transition: 'var(--transition)',
            }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '4px' }}>
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                background: msg.role === 'user' ? 'var(--purple)' : 'rgba(123,47,190,0.12)',
                border: msg.role === 'user' ? 'none' : '1px solid rgba(123,47,190,0.3)',
                borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                padding: '12px 16px', fontSize: '14px',
                color: msg.role === 'user' ? '#fff' : 'var(--text)',
                lineHeight: 1.6, fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              {msg.content}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div style={{ alignSelf: 'flex-start', padding: '12px 16px', background: 'rgba(123,47,190,0.12)', border: '1px solid rgba(123,47,190,0.3)', borderRadius: '16px 16px 16px 4px', fontSize: '20px' }}>
            <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>✦ ✦ ✦</motion.span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* ── LIMIT REACHED WALL ── */}
      <AnimatePresence>
        {limitReached && !isPremium && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              margin: '12px 0',
              padding: '20px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(123,47,190,0.18), rgba(255,215,0,0.08))',
              border: '1px solid rgba(255,215,0,0.35)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔒</div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '14px', fontWeight: 900, color: 'var(--gold)', marginBottom: '6px', letterSpacing: 1 }}>
              DAILY LIMIT REACHED
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '16px', lineHeight: 1.6 }}>
              Free plan allows <strong style={{ color: 'var(--text)' }}>{FREE_LIMIT} messages per day</strong>.<br />
              Upgrade to Premium for <strong style={{ color: 'var(--purple)' }}>unlimited</strong> AI conversations.
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => navigate('/plans')}
                style={{
                  padding: '10px 24px', borderRadius: '8px',
                  background: 'linear-gradient(135deg, #7B2FBE, #9B4FDE)',
                  border: 'none', color: '#fff', cursor: 'pointer',
                  fontFamily: 'Orbitron, sans-serif', fontWeight: 700,
                  fontSize: '12px', letterSpacing: 1,
                  boxShadow: '0 0 20px rgba(123,47,190,0.5)',
                }}
              >
                👑 UPGRADE TO PREMIUM
              </button>
              <button
                onClick={() => navigate('/plans')}
                style={{
                  padding: '10px 20px', borderRadius: '8px',
                  background: 'rgba(255,215,0,0.1)',
                  border: '1px solid rgba(255,215,0,0.4)',
                  color: 'var(--gold)', cursor: 'pointer',
                  fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700,
                  fontSize: '12px',
                }}
              >
                💎 Buy Credits
              </button>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '12px', fontFamily: 'Space Grotesk, sans-serif' }}>
              Resets at midnight · Come back tomorrow for {FREE_LIMIT} more free messages
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick prompts — hide when limit reached */}
      {!limitReached && (
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', padding: '8px 0', scrollbarWidth: 'none' }}>
          {(QUICK_PROMPTS[topic] || []).map(p => (
            <button
              key={p}
              onClick={() => sendMessage(p)}
              style={{
                flexShrink: 0, padding: '5px 12px', borderRadius: '20px',
                border: '1px solid var(--border)', background: 'var(--glass)',
                color: 'var(--text2)', cursor: 'pointer', fontSize: '11px',
                fontFamily: 'Space Grotesk, sans-serif', whiteSpace: 'nowrap',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input — disabled when limit reached */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <input
          className="astro-input"
          style={{ flex: 1, opacity: limitReached ? 0.4 : 1 }}
          placeholder={limitReached ? 'Daily limit reached — upgrade to continue' : `Ask about ${topic}...`}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !limitReached && sendMessage()}
          disabled={limitReached}
        />
        <button
          onClick={handleVoice}
          disabled={limitReached}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--glass)', color: 'var(--text2)', cursor: limitReached ? 'not-allowed' : 'pointer', fontSize: '18px', opacity: limitReached ? 0.4 : 1 }}
        >
          🎤
        </button>
        <button
          className="btn-primary"
          style={{ padding: '12px 20px', opacity: limitReached ? 0.4 : 1 }}
          onClick={() => sendMessage()}
          disabled={loading || limitReached}
        >
          ✦
        </button>
      </div>

      {/* Message counter bar */}
      {!isPremium && !limitReached && (
        <div style={{ marginTop: '8px' }}>
          {/* Progress dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
            {Array.from({ length: FREE_LIMIT }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: i < (FREE_LIMIT - remaining) ? 'var(--purple)' : 'var(--bg3)',
                  border: '1px solid var(--border)',
                  transition: 'background 0.3s',
                  boxShadow: i < (FREE_LIMIT - remaining) ? '0 0 6px var(--purple)' : 'none',
                }}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif' }}>
            <span style={{ color: remaining <= 1 ? '#FF6B6B' : 'var(--text2)', fontWeight: 600 }}>
              {remaining} of {FREE_LIMIT}
            </span>
            {' '}free messages left today ·{' '}
            <span
              style={{ color: 'var(--gold)', cursor: 'pointer', fontWeight: 700 }}
              onClick={() => navigate('/plans')}
            >
              Upgrade
            </span>
          </div>
        </div>
      )}

      {isPremium && (
        <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--green)', marginTop: '6px', fontFamily: 'Space Grotesk, sans-serif' }}>
          ✦ Premium — Unlimited messages
        </div>
      )}
    </div>
  );
}
