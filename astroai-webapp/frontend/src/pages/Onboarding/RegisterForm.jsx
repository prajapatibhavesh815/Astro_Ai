import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { registerUser } from '../../store/slices/authSlice';
import StarfieldCanvas from '../../components/common/StarfieldCanvas';
import { toast } from 'react-toastify';
import api from '../../utils/api';

import {
  Form, Input, DatePicker, TimePicker, Select, Checkbox,
  Button, Steps, ConfigProvider, theme, AutoComplete
} from 'antd';
import {
  UserOutlined, MailOutlined, LockOutlined, EyeInvisibleOutlined,
  EyeTwoTone, EnvironmentOutlined, CalendarOutlined, ClockCircleOutlined,
  GlobalOutlined, CheckCircleFilled, CloseCircleFilled, LoadingOutlined,
  ArrowLeftOutlined, ArrowRightOutlined, StarFilled, ManOutlined,
  WomanOutlined, TeamOutlined, CompassOutlined, AimOutlined
} from '@ant-design/icons';

import dayjs from 'dayjs';

const { Option } = Select;

const STEPS = [
  { title: 'Account', icon: <UserOutlined /> },
  { title: 'Birth Details', icon: <CalendarOutlined /> },
  { title: 'Location', icon: <EnvironmentOutlined /> },
];

// Ant Design dark theme tokens matching the app's palette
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
    colorSuccess: '#00FF9F',
    colorWarning: '#FFD700',
    borderRadius: 6,
    fontFamily: "'Space Grotesk', sans-serif",
    controlHeight: 34,       // ← smaller input height
    fontSize: 13,            // ← smaller font
    colorBgSpotlight: 'rgba(123,47,190,0.2)',
    colorFillSecondary: 'rgba(123,47,190,0.1)',
    colorFillTertiary: 'rgba(123,47,190,0.05)',
    colorSplit: 'rgba(123,47,190,0.2)',
    colorLink: '#9B4FDE',
    colorLinkHover: '#7B2FBE',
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
      paddingBlock: 5,        // ← tighter vertical padding
      paddingInline: 10,
    },
    Select: {
      colorBgContainer: 'rgba(123,47,190,0.08)',
      colorBorder: 'rgba(123,47,190,0.4)',
      colorText: '#F0E6FF',
      optionSelectedBg: 'rgba(123,47,190,0.25)',
      colorBgElevated: '#12002A',
      optionPadding: '4px 10px',
    },
    DatePicker: {
      colorBgContainer: 'rgba(123,47,190,0.08)',
      colorBorder: 'rgba(123,47,190,0.4)',
      colorText: '#F0E6FF',
      colorBgElevated: '#12002A',
      colorTextHeading: '#F0E6FF',
      colorIcon: '#9B7EC8',
      paddingBlock: 5,
      paddingInline: 10,
    },
    Button: {
      colorPrimary: '#7B2FBE',
      colorPrimaryHover: '#9B4FDE',
      colorPrimaryActive: '#6B1FA8',
      primaryShadow: '0 0 16px rgba(123,47,190,0.4)',
      contentFontSize: 12,
      paddingBlock: 0,
    },
    Steps: {
      colorPrimary: '#7B2FBE',
      colorText: '#F0E6FF',
      colorTextDescription: '#9B7EC8',
      colorSplit: 'rgba(123,47,190,0.3)',
      navContentMaxWidth: 'none',
      iconSize: 22,           // ← smaller step icons
      titleLineHeight: 1.2,
    },
    Form: {
      labelColor: '#9B7EC8',
      labelFontSize: 11,      // ← smaller labels
      itemMarginBottom: 10,   // ← tighter gap between fields
      verticalLabelPadding: '0 0 3px',
    },
    Checkbox: {
      colorPrimary: '#7B2FBE',
      colorBorder: 'rgba(123,47,190,0.4)',
      fontSize: 12,
    },
  },
};

export default function RegisterForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector(s => s.auth);
  const [step, setStep] = useState(0);
  const [emailStatus, setEmailStatus] = useState(null); // null | 'checking' | 'available' | 'taken'
  const [locating, setLocating] = useState(false);
  const [locateSuccess, setLocateSuccess] = useState(false);
  const [cityOptions, setCityOptions] = useState([]);
  const [citySearching, setCitySearching] = useState(false);
  const [form] = Form.useForm();

  // Watch email field for availability check
  const emailValue = Form.useWatch('email', form);

  useEffect(() => {
    if (!emailValue || !emailValue.includes('@') || !emailValue.includes('.')) {
      setEmailStatus(null);
      return;
    }
    setEmailStatus('checking');
    const timer = setTimeout(async () => {
      try {
        const { data } = await api.get(`/auth/check-availability?email=${encodeURIComponent(emailValue)}`);
        setEmailStatus(data.available ? 'available' : 'taken');
      } catch (error) {
        console.error('Email availability check failed:', error);
        setEmailStatus(null);
      }
    }, 700);
    return () => clearTimeout(timer);
  }, [emailValue]);

  // GPS location handler
  const handleLocate = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }
    setLocating(true);
    setLocateSuccess(false);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        // Set lat/lng in form
        form.setFieldsValue({
          lat: parseFloat(latitude.toFixed(6)),
          lng: parseFloat(longitude.toFixed(6)),
        });
        // Reverse geocode using OpenStreetMap Nominatim (free, no key needed)
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
            { headers: { 'Accept-Language': 'en' } }
          );
          const data = await res.json();
          const addr = data.address || {};
          const place = [
            addr.city || addr.town || addr.village || addr.county,
            addr.state,
            addr.country,
          ].filter(Boolean).join(', ');
          if (place) form.setFieldsValue({ placeOfBirth: place });
        } catch {
          // Reverse geocode failed — lat/lng still filled, place left for user
        }
        setLocateSuccess(true);
        setLocating(false);
        toast.success('Location detected successfully ✦');
      },
      (err) => {
        setLocating(false);
        const msgs = {
          1: 'Location permission denied. Please allow access and try again.',
          2: 'Location unavailable. Enter coordinates manually.',
          3: 'Location request timed out. Try again.',
        };
        toast.error(msgs[err.code] || 'Could not detect location');
      },
      { timeout: 10000, maximumAge: 0 }
    );
  };

  // City search via backend → OpenWeatherMap geocoding
  const handleCitySearch = async (value) => {
    if (!value || value.trim().length < 2) { setCityOptions([]); return; }
    setCitySearching(true);
    try {
      const { data } = await api.get(`/location/search?q=${encodeURIComponent(value.trim())}`);
      setCityOptions(
        (data.results || []).map(r => ({
          value: r.label,
          label: (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
              <span style={{ color: '#F0E6FF' }}>
                <EnvironmentOutlined style={{ color: '#7B2FBE', marginRight: 6 }} />
                {r.name}
                {r.state ? <span style={{ color: '#9B7EC8' }}>, {r.state}</span> : null}
              </span>
              <span style={{ color: '#6B5A8A', fontSize: 11 }}>{r.country}</span>
            </div>
          ),
          lat: r.lat,
          lng: r.lng,
          place: r.label,
        }))
      );
    } catch {
      setCityOptions([]);
    } finally {
      setCitySearching(false);
    }
  };

  // When user selects a city from dropdown
  const handleCitySelect = (value, option) => {
    form.setFieldsValue({
      placeOfBirth: option.place,
      lat: option.lat,
      lng: option.lng,
    });
    setLocateSuccess(false); // reset GPS indicator
  };

  // Step validation rules
  const stepFields = [
    ['name', 'email', 'password', 'confirmPassword', 'gender'],
    ['dob', 'tob'],
    ['placeOfBirth', 'lat', 'lng', 'language'],
  ];

  const handleNext = async () => {
    try {
      await form.validateFields(stepFields[step]);
      if (step === 0 && emailStatus === 'taken') {
        toast.error('This email is already registered. Please use a different email.');
        return;
      }
      setStep(s => s + 1);
    } catch {
      // Ant Design shows inline errors automatically
    }
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields(stepFields[2]);
    } catch {
      return;
    }

    const values = form.getFieldsValue(true);
    const result = await dispatch(registerUser({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      password: values.password,
      dob: values.dob ? values.dob.format('YYYY-MM-DD') : '',
      tob: values.timeUnknown ? 'unknown' : (values.tob ? values.tob.format('HH:mm') : '12:00'),
      placeOfBirth: values.placeOfBirth,
      lat: parseFloat(values.lat),
      lng: parseFloat(values.lng),
      timezone: 5.5,
      gender: values.gender,
      language: values.language || 'en',
    }));

    if (result.meta.requestStatus === 'fulfilled') {
      toast.success('Welcome to AstroAI! Your cosmic journey begins ✦');
      navigate('/dashboard');
    } else {
      const payload = result.payload;
      if (payload?.field === 'email') {
        setStep(0);
        form.setFields([{ name: 'email', errors: ['This email is already registered'] }]);
        toast.error('Email already registered. Please login or use a different email.');
      } else {
        toast.error(payload?.message || 'Registration failed. Please try again.');
      }
    }
  };

  // Email suffix icon
  const emailSuffix = () => {
    if (emailStatus === 'checking') return <LoadingOutlined style={{ color: '#9B7EC8' }} spin />;
    if (emailStatus === 'available') return <CheckCircleFilled style={{ color: '#00FF9F' }} />;
    if (emailStatus === 'taken') return <CloseCircleFilled style={{ color: '#FF6B6B' }} />;
    return null;
  };

  const emailValidateStatus = emailStatus === 'taken' ? 'error'
    : emailStatus === 'available' ? 'success'
    : emailStatus === 'checking' ? 'validating'
    : '';

  const emailHelp = emailStatus === 'taken'
    ? <span>Email already registered. <a onClick={() => navigate('/login')} style={{ color: '#9B4FDE', cursor: 'pointer' }}>Login instead?</a></span>
    : emailStatus === 'available'
    ? 'Email is available ✓'
    : null;

  return (
    <ConfigProvider theme={antdTheme}>
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        position: 'relative',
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

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            width: '100%', maxWidth: 480,
            background: 'var(--card-bg)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--border)',
            borderRadius: 20,
            padding: '28px 28px 24px',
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
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ fontSize: 26, display: 'inline-block', marginBottom: 6, color: '#FFD700' }}
            >
              ✦
            </motion.div>
            <div style={{
              fontFamily: 'Orbitron, sans-serif', fontSize: 22, fontWeight: 900,
              color: '#7B2FBE', textShadow: '0 0 12px rgba(123,47,190,0.8)',
              letterSpacing: 2,
            }}>
              ASTRO<span style={{ color: '#FFD700', textShadow: '0 0 12px rgba(255,215,0,0.8)' }}>AI</span>
            </div>
            <div style={{ fontSize: 12, color: '#9B7EC8', marginTop: 3, fontFamily: 'Space Grotesk, sans-serif' }}>
              Create your cosmic profile
            </div>
          </div>

          {/* Steps */}
          <Steps
            current={step}
            items={STEPS.map((s, i) => ({
              title: <span style={{ fontSize: 11, fontFamily: 'Space Grotesk, sans-serif' }}>{s.title}</span>,
              icon: i < step
                ? <CheckCircleFilled style={{ color: '#00FF9F' }} />
                : s.icon,
            }))}
            style={{ marginBottom: 18 }}
            size="small"
          />

          {/* Step label */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: '#6B5A8A', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 2 }}>
              STEP {step + 1} OF {STEPS.length}
            </div>
            <div style={{ fontSize: 17, fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: '#F0E6FF' }}>
              {step === 0 ? 'Create Account' : step === 1 ? 'Birth Details' : 'Your Location'}
            </div>
          </div>

          <Form form={form} layout="vertical" requiredMark={false} size="large">

            {/* ── STEP 0: Account ── */}
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="step0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>

                  <Form.Item
                    name="name"
                    label="Full Name"
                    rules={[
                      { required: true, message: 'Please enter your full name' },
                      { min: 2, message: 'Name must be at least 2 characters' },
                      { max: 50, message: 'Name cannot exceed 50 characters' },
                      { pattern: /^[a-zA-Z\s]+$/, message: 'Name can only contain letters and spaces' },
                    ]}
                  >
                    <Input prefix={<UserOutlined style={{ color: '#6B5A8A' }} />} placeholder="e.g. Arjun Sharma" />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label="Email Address"
                    validateStatus={emailValidateStatus}
                    help={emailHelp}
                    rules={[
                      { required: true, message: 'Please enter your email' },
                      { type: 'email', message: 'Please enter a valid email address' },
                    ]}
                  >
                    <Input
                      prefix={<MailOutlined style={{ color: '#6B5A8A' }} />}
                      suffix={emailSuffix()}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </Form.Item>

                  <Form.Item
                    name="password"
                    label="Password"
                    rules={[
                      { required: true, message: 'Please enter a password' },
                      { min: 6, message: 'Password must be at least 6 characters' },
                      { max: 50, message: 'Password cannot exceed 50 characters' },
                      {
                        pattern: /^(?=.*[a-zA-Z])(?=.*\d)/,
                        message: 'Password must contain at least one letter and one number',
                      },
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined style={{ color: '#6B5A8A' }} />}
                      placeholder="Min 6 chars, include a number"
                      iconRender={v => v ? <EyeTwoTone twoToneColor="#7B2FBE" /> : <EyeInvisibleOutlined style={{ color: '#6B5A8A' }} />}
                    />
                  </Form.Item>

                  <Form.Item
                    name="confirmPassword"
                    label="Confirm Password"
                    dependencies={['password']}
                    rules={[
                      { required: true, message: 'Please confirm your password' },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (!value || getFieldValue('password') === value) return Promise.resolve();
                          return Promise.reject(new Error('Passwords do not match'));
                        },
                      }),
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined style={{ color: '#6B5A8A' }} />}
                      placeholder="Re-enter your password"
                      iconRender={v => v ? <EyeTwoTone twoToneColor="#7B2FBE" /> : <EyeInvisibleOutlined style={{ color: '#6B5A8A' }} />}
                    />
                  </Form.Item>

                  <Form.Item
                    name="gender"
                    label="Gender"
                    initialValue="male"
                    rules={[{ required: true, message: 'Please select your gender' }]}
                  >
                    <Select placeholder="Select gender">
                      <Option value="male"><ManOutlined style={{ marginRight: 8, color: '#00D4FF' }} />Male</Option>
                      <Option value="female"><WomanOutlined style={{ marginRight: 8, color: '#FF00AA' }} />Female</Option>
                      <Option value="other"><TeamOutlined style={{ marginRight: 8, color: '#9B4FDE' }} />Other</Option>
                    </Select>
                  </Form.Item>
                </motion.div>
              )}

              {/* ── STEP 1: Birth Details ── */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>

                  <Form.Item
                    name="dob"
                    label="Date of Birth"
                    rules={[
                      { required: true, message: 'Please select your date of birth' },
                      () => ({
                        validator(_, value) {
                          if (!value) return Promise.resolve();
                          const age = dayjs().diff(value, 'year');
                          if (age < 1) return Promise.reject(new Error('Date of birth cannot be in the future'));
                          if (age > 120) return Promise.reject(new Error('Please enter a valid date of birth'));
                          return Promise.resolve();
                        },
                      }),
                    ]}
                  >
                    <DatePicker
                      style={{ width: '100%' }}
                      placeholder="Select your birth date"
                      format="DD MMM YYYY"
                      disabledDate={d => d && d > dayjs()}
                      showToday={false}
                      suffixIcon={<CalendarOutlined style={{ color: '#6B5A8A' }} />}
                    />
                  </Form.Item>

                  <Form.Item
                    noStyle
                    shouldUpdate={(prev, cur) => prev.timeUnknown !== cur.timeUnknown}
                  >
                    {({ getFieldValue }) => (
                      <Form.Item
                        name="tob"
                        label="Time of Birth"
                        rules={[
                          {
                            required: !getFieldValue('timeUnknown'),
                            message: 'Please select your birth time or check "Time Unknown"',
                          },
                        ]}
                      >
                        <TimePicker
                          style={{ width: '100%' }}
                          placeholder="Select birth time"
                          format="hh:mm A"
                          use12Hours
                          disabled={getFieldValue('timeUnknown')}
                          suffixIcon={<ClockCircleOutlined style={{ color: '#6B5A8A' }} />}
                        />
                      </Form.Item>
                    )}
                  </Form.Item>

                  <Form.Item name="timeUnknown" valuePropName="checked" style={{ marginTop: -8 }}>
                    <Checkbox style={{ color: '#9B7EC8', fontFamily: 'Space Grotesk, sans-serif', fontSize: 13 }}>
                      Time Unknown — use 12:00 noon
                    </Checkbox>
                  </Form.Item>

                  {/* Info box */}
                  <div style={{
                    padding: '9px 12px', borderRadius: 6, marginTop: 2,
                    background: 'rgba(0,212,255,0.06)',
                    border: '1px solid rgba(0,212,255,0.2)',
                  }}>
                    <div style={{ fontSize: 11, color: '#00D4FF', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.5 }}>
                      💡 <strong>Why birth time matters?</strong> Accurate birth time helps calculate your Lagna (Ascendant) and precise house positions for a more accurate Kundli.
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── STEP 2: Location ── */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>

                  {/* City search — auto-fills lat/lng */}
                  <Form.Item
                    name="placeOfBirth"
                    label="Place of Birth"
                    rules={[
                      { required: true, message: 'Please enter your place of birth' },
                      { min: 2, message: 'Please enter a valid place name' },
                    ]}
                  >
                    <AutoComplete
                      options={cityOptions}
                      onSearch={handleCitySearch}
                      onSelect={handleCitySelect}
                      notFoundContent={
                        citySearching
                          ? <span style={{ color: '#9B7EC8', fontSize: 12 }}>
                              <LoadingOutlined spin style={{ marginRight: 6 }} />Searching…
                            </span>
                          : <span style={{ color: '#6B5A8A', fontSize: 12 }}>No cities found</span>
                      }
                      dropdownStyle={{ background: '#12002A', border: '1px solid rgba(123,47,190,0.4)' }}
                    >
                      <Input
                        prefix={<EnvironmentOutlined style={{ color: '#6B5A8A' }} />}
                        suffix={citySearching ? <LoadingOutlined spin style={{ color: '#7B2FBE' }} /> : null}
                        placeholder="Type city name to search…"
                        autoComplete="off"
                      />
                    </AutoComplete>
                  </Form.Item>

                  {/* GPS Button */}
                  <div style={{ marginBottom: 10 }}>
                    <Button
                      icon={locating
                        ? <LoadingOutlined spin />
                        : locateSuccess
                          ? <CheckCircleFilled style={{ color: '#00FF9F' }} />
                          : <AimOutlined />
                      }
                      onClick={handleLocate}
                      disabled={locating}
                      style={{
                        width: '100%', height: 34,
                        background: locateSuccess
                          ? 'rgba(0,255,159,0.08)'
                          : 'rgba(0,212,255,0.08)',
                        border: `1px solid ${locateSuccess ? 'rgba(0,255,159,0.4)' : 'rgba(0,212,255,0.35)'}`,
                        color: locateSuccess ? '#00FF9F' : '#00D4FF',
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontWeight: 700, fontSize: 12,
                        borderRadius: 6,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      }}
                    >
                      {locating ? 'Detecting location…' : locateSuccess ? 'Location detected ✓' : 'Use Current Location (GPS)'}
                    </Button>
                  </div>

                  {/* Lat / Lng — read-only display, filled by search or GPS */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
                    <Form.Item name="lat" label="Latitude"
                      rules={[{ required: true, message: 'Required' }]}
                      style={{ marginBottom: 0 }}
                    >
                      <Input
                        prefix={<CompassOutlined style={{ color: '#6B5A8A' }} />}
                        readOnly
                        style={{ cursor: 'default', background: 'rgba(123,47,190,0.05)' }}
                        placeholder="Auto-filled"
                      />
                    </Form.Item>
                    <Form.Item name="lng" label="Longitude"
                      rules={[{ required: true, message: 'Required' }]}
                      style={{ marginBottom: 0 }}
                    >
                      <Input
                        prefix={<CompassOutlined style={{ color: '#6B5A8A' }} />}
                        readOnly
                        style={{ cursor: 'default', background: 'rgba(123,47,190,0.05)' }}
                        placeholder="Auto-filled"
                      />
                    </Form.Item>
                  </div>

                  <Form.Item
                    name="language"
                    label="Preferred Language"
                    initialValue="en"
                    rules={[{ required: true, message: 'Please select a language' }]}
                  >
                    <Select suffixIcon={<GlobalOutlined style={{ color: '#6B5A8A' }} />}>
                      <Option value="en">🇬🇧 English</Option>
                      <Option value="hi">🇮🇳 हिन्दी (Hindi)</Option>
                      <Option value="gu">🇮🇳 ગુજરાતી (Gujarati)</Option>
                    </Select>
                  </Form.Item>

                  {/* Summary box */}
                  <div style={{
                    padding: '10px 12px', borderRadius: 8, marginTop: 4,
                    background: 'rgba(123,47,190,0.08)',
                    border: '1px solid rgba(123,47,190,0.3)',
                  }}>
                    <div style={{ fontSize: 10, letterSpacing: 2, color: '#6B5A8A', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 6 }}>
                      REGISTRATION SUMMARY
                    </div>
                    {[
                      ['Name', form.getFieldValue('name')],
                      ['Email', form.getFieldValue('email')],
                      ['Gender', form.getFieldValue('gender')],
                      ['Date of Birth', form.getFieldValue('dob')?.format('DD MMM YYYY')],
                      ['Birth Time', form.getFieldValue('timeUnknown') ? 'Unknown (noon)' : form.getFieldValue('tob')?.format('hh:mm A')],
                      ['Place', form.getFieldValue('placeOfBirth')],
                    ].map(([label, val]) => val ? (
                      <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3, fontFamily: 'Space Grotesk, sans-serif' }}>
                        <span style={{ color: '#6B5A8A' }}>{label}</span>
                        <span style={{ color: '#F0E6FF', fontWeight: 600, maxWidth: '60%', textAlign: 'right', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{val}</span>
                      </div>
                    ) : null)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </Form>

          {/* Navigation Buttons */}
          <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
            {step > 0 && (
              <Button
                onClick={() => setStep(s => s - 1)}
                icon={<ArrowLeftOutlined />}
                style={{
                  flex: 1, height: 38,
                  background: 'transparent',
                  border: '1px solid rgba(123,47,190,0.5)',
                  color: '#9B7EC8',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 700,
                  fontSize: 12,
                  borderRadius: 8,
                }}
              >
                Back
              </Button>
            )}

            {step < STEPS.length - 1 ? (
              <Button
                type="primary"
                onClick={handleNext}
                iconPosition="end"
                icon={<ArrowRightOutlined />}
                style={{
                  flex: 1, height: 38,
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: 1,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #7B2FBE, #9B4FDE)',
                  border: 'none',
                  boxShadow: '0 0 16px rgba(123,47,190,0.4)',
                }}
              >
                NEXT
              </Button>
            ) : (
              <Button
                type="primary"
                onClick={handleSubmit}
                loading={loading}
                icon={<StarFilled />}
                style={{
                  flex: 1, height: 38,
                  fontFamily: 'Orbitron, sans-serif',
                  fontWeight: 700,
                  fontSize: 11,
                  letterSpacing: 1,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #7B2FBE, #00D4FF)',
                  border: 'none',
                  boxShadow: '0 0 20px rgba(123,47,190,0.5)',
                }}
              >
                {loading ? 'CREATING...' : 'GENERATE MY KUNDLI'}
              </Button>
            )}
          </div>

          {/* Sign in link */}
          <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: '#9B7EC8', fontFamily: 'Space Grotesk, sans-serif' }}>
            Already have an account?{' '}
            <span
              onClick={() => navigate('/login')}
              style={{ color: '#9B4FDE', cursor: 'pointer', fontWeight: 700 }}
            >
              Sign In
            </span>
          </div>
        </motion.div>
      </div>
    </ConfigProvider>
  );
}
