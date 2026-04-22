import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { loginUser } from '../../store/slices/authSlice';
import StarfieldCanvas from '../../components/common/StarfieldCanvas';
import { toast } from 'react-toastify';

import { Form, Input, Button, ConfigProvider, theme } from 'antd';
import {
  MailOutlined, LockOutlined, EyeInvisibleOutlined, EyeTwoTone,
  ArrowLeftOutlined, StarFilled,
} from '@ant-design/icons';

const antdTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#7B2FBE',
    colorBgContainer: 'rgba(18,0,42,0.85)',
    colorBgElevated: '#12002A',
    colorBorder: 'rgba(123,47,190,0.4)',
    colorText: '#F0E6FF',
    colorTextSecondary: '#9B7EC8',
    colorTextPlaceholder: '#6B5A8A',
    colorError: '#FF6B6B',
    borderRadius: 6,
    fontFamily: "'Space Grotesk', sans-serif",
    controlHeight: 34,      // ← smaller inputs
    fontSize: 13,
  },
  components: {
    Input: {
      colorBgContainer: 'rgba(123,47,190,0.08)',
      colorBorder: 'rgba(123,47,190,0.4)',
      colorText: '#F0E6FF',
      colorTextPlaceholder: '#6B5A8A',
      activeBorderColor: '#7B2FBE',
      hoverBorderColor: '#9B4FDE',
      activeShadow: '0 0 0 2px rgba(123,47,190,0.15)',
      paddingBlock: 5,
      paddingInline: 10,
    },
    Button: {
      colorPrimary: '#7B2FBE',
      colorPrimaryHover: '#9B4FDE',
      primaryShadow: '0 0 16px rgba(123,47,190,0.4)',
      contentFontSize: 12,
    },
    Form: {
      labelColor: '#9B7EC8',
      labelFontSize: 11,
      itemMarginBottom: 10,   // ← tighter gap
      verticalLabelPadding: '0 0 3px',
    },
  },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector(s => s.auth);
  const [form] = Form.useForm();

  const handleLogin = async () => {
    try {
      await form.validateFields();
    } catch {
      return;
    }
    const values = form.getFieldsValue();
    const result = await dispatch(loginUser({ email: values.email, password: values.password }));
    if (result.meta.requestStatus === 'fulfilled') {
      toast.success('Welcome back! ✦');
      navigate('/dashboard');
    } else {
      form.setFields([
        { name: 'password', errors: [result.payload?.message || 'Invalid email or password'] },
      ]);
    }
  };

  return (
    <ConfigProvider theme={antdTheme}>
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', background: 'var(--bg)', position: 'relative',
        padding: '24px 16px',
      }}>
        <StarfieldCanvas />
        <div className="scanlines" />

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          style={{
            position: 'fixed', top: 24, left: 24, zIndex: 10,
            padding: '10px 18px', borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--glass)', backdropFilter: 'blur(20px)',
            color: 'var(--text)', cursor: 'pointer',
            fontSize: 13, fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          <ArrowLeftOutlined /> Back
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            width: '100%', maxWidth: 400,
            background: 'var(--card-bg)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            padding: '32px 28px 28px',
            position: 'relative', zIndex: 2,
            boxShadow: '0 0 60px rgba(123,47,190,0.15)',
          }}
        >
          {/* Top glow line */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, transparent, #7B2FBE, #00D4FF, transparent)',
            borderRadius: '20px 20px 0 0',
          }} />

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ fontSize: 28, display: 'inline-block', marginBottom: 8, color: '#FFD700' }}
            >
              ✦
            </motion.div>
            <div style={{
              fontFamily: 'Orbitron, sans-serif', fontSize: 24, fontWeight: 900,
              color: '#7B2FBE', textShadow: '0 0 12px rgba(123,47,190,0.8)', letterSpacing: 2,
            }}>
              ASTRO<span style={{ color: '#FFD700', textShadow: '0 0 12px rgba(255,215,0,0.8)' }}>AI</span>
            </div>
            <div style={{ fontSize: 12, color: '#9B7EC8', marginTop: 4, fontFamily: 'Space Grotesk, sans-serif' }}>
              Sign in to your cosmic account
            </div>
          </div>

          <Form form={form} layout="vertical" requiredMark={false} size="large" onFinish={handleLogin}>
            <Form.Item
              name="email"
              label="Email Address"
              className=''
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' },
              ]}
            >
              <Input
                prefix={<MailOutlined style={{ color: '#6B5A8A' }} />}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#6B5A8A' }} />}
                placeholder="Your password"
                iconRender={v => v
                  ? <EyeTwoTone twoToneColor="#7B2FBE" />
                  : <EyeInvisibleOutlined style={{ color: '#6B5A8A' }} />
                }
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<StarFilled />}
              style={{
                width: '100%', height: 40, marginTop: 6,
                fontFamily: 'Orbitron, sans-serif',
                fontWeight: 700, fontSize: 12, letterSpacing: 1,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #7B2FBE, #9B4FDE)',
                border: 'none',
                boxShadow: '0 0 20px rgba(123,47,190,0.4)',
              }}
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </Button>
          </Form>

          <div style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: '#9B7EC8', fontFamily: 'Space Grotesk, sans-serif' }}>
            New here?{' '}
            <span
              onClick={() => navigate('/register')}
              style={{ color: '#9B4FDE', cursor: 'pointer', fontWeight: 700 }}
            >
              Create Account
            </span>
          </div>
        </motion.div>
      </div>
    </ConfigProvider>
  );
}
