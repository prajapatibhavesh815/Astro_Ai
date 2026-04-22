import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import RevealOnScroll from '../../components/common/RevealOnScroll';
import PageHeader from '../../components/common/PageHeader';

// Load Razorpay script
const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function PlansPage() {
  const { user } = useSelector(s => s.auth);
  const [packages, setPackages] = useState({});
  const [plans, setPlans] = useState({});
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('credits');

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const [pkgRes, planRes] = await Promise.all([
        api.get('/payment/packages'),
        api.get('/payment/plans')
      ]);
      setPackages(pkgRes.data.packages);
      setPlans(planRes.data.plans);
    } catch (err) {
      toast.error('Failed to load packages');
    }
  };

  const handlePurchaseCredits = async (packageId) => {
    setLoading(true);
    try {
      // Create order
      const { data } = await api.post('/payment/create-order', { packageId });

      // Check if demo mode
      if (data.demoMode) {
        toast.info('Running in demo mode - simulating payment');
        
        // Simulate payment success after 2 seconds
        setTimeout(async () => {
          try {
            const verifyRes = await api.post('/payment/verify', {
              razorpay_order_id: data.orderId,
              razorpay_payment_id: `demo_pay_${Date.now()}`,
              demoMode: true
            });
            toast.success(verifyRes.data.message);
            window.location.reload();
          } catch (err) {
            toast.error('Demo payment failed');
          }
        }, 2000);
        
        setLoading(false);
        return;
      }

      // Load Razorpay for real payment
      const res = await loadRazorpay();
      if (!res) {
        toast.error('Razorpay SDK failed to load');
        setLoading(false);
        return;
      }

      // Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_ScRlXxyKT4TFbr',
        amount: data.amount,
        currency: data.currency,
        name: 'AstroAI',
        description: `Purchase ${data.package.name}`,
        order_id: data.orderId,
        handler: async (response) => {
          try {
            const verifyRes = await api.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            toast.success(verifyRes.data.message);
            // Refresh user data
            window.location.reload();
          } catch (err) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email
        },
        theme: {
          color: '#7B2FBE'
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      toast.error('Failed to initiate payment');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchaseSubscription = async (planId) => {
    setLoading(true);
    try {
      const res = await loadRazorpay();
      if (!res) {
        toast.error('Razorpay SDK failed to load');
        setLoading(false);
        return;
      }

      const { data } = await api.post('/payment/create-subscription-order', { planId });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_ScRlXxyKT4TFbr',
        amount: data.amount,
        currency: data.currency,
        name: 'AstroAI',
        description: `Subscribe to ${data.plan.name}`,
        order_id: data.orderId,
        handler: async (response) => {
          try {
            const verifyRes = await api.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            toast.success(verifyRes.data.message);
            window.location.reload();
          } catch (err) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email
        },
        theme: {
          color: '#7B2FBE'
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      toast.error('Failed to initiate payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px' }}>
      <PageHeader
        tag="Pricing"
        title={<>Choose Your <span style={{ color: 'var(--gold)' }}>Plan</span></>}
        subtitle="Get more credits or upgrade to premium for unlimited access"
        icon="💎"
      />

      {/* Current Credits Display */}
      <RevealOnScroll>
        <div className="glass-card" style={{ textAlign: 'center', marginBottom: '32px', background: 'linear-gradient(135deg, rgba(123,47,190,0.15), rgba(255,215,0,0.08))' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✦
            </motion.span>
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text3)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '8px' }}>
            YOUR CURRENT BALANCE
          </div>
          <div style={{ fontSize: '48px', fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: 'var(--gold)', textShadow: '0 0 20px var(--gold)' }}>
            {user?.credits || 0}
          </div>
          <div style={{ fontSize: '16px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
            Credits Available
          </div>
        </div>
      </RevealOnScroll>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', justifyContent: 'center' }}>
        {['credits', 'subscription'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '12px 32px',
              borderRadius: '8px',
              border: `1px solid ${activeTab === tab ? 'var(--purple)' : 'var(--border)'}`,
              background: activeTab === tab ? 'var(--purple)' : 'transparent',
              color: activeTab === tab ? '#fff' : 'var(--text2)',
              cursor: 'pointer',
              fontSize: '14px',
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              textTransform: 'capitalize',
              transition: 'var(--transition)'
            }}
          >
            {tab === 'credits' ? '💰 Buy Credits' : '👑 Premium Plans'}
          </button>
        ))}
      </div>

      {/* Credit Packages */}
      {activeTab === 'credits' && (
        <RevealOnScroll>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            {Object.entries(packages).map(([id, pkg]) => (
              <motion.div
                key={id}
                whileHover={{ scale: 1.05, y: -8 }}
                className="glass-card"
                style={{
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  border: id === 'premium' ? '2px solid var(--gold)' : '1px solid var(--border)'
                }}
              >
                {id === 'premium' && (
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '-30px',
                    background: 'var(--gold)',
                    color: '#000',
                    padding: '4px 40px',
                    fontSize: '10px',
                    fontWeight: 700,
                    transform: 'rotate(45deg)',
                    fontFamily: 'Space Grotesk, sans-serif'
                  }}>
                    POPULAR
                  </div>
                )}

                <div style={{ fontSize: '40px', marginBottom: '12px' }}>💎</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '8px' }}>
                  {pkg.name}
                </div>
                <div style={{ fontSize: '36px', fontFamily: 'Orbitron, sans-serif', fontWeight: 900, color: 'var(--purple)', marginBottom: '4px' }}>
                  {pkg.credits}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '16px' }}>Credits</div>
                <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--gold)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '16px' }}>
                  ₹{pkg.price}
                </div>
                <button
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => handlePurchaseCredits(id)}
                  disabled={loading}
                >
                  {loading ? 'PROCESSING...' : 'BUY NOW'}
                </button>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>
      )}

      {/* Subscription Plans */}
      {activeTab === 'subscription' && (
        <RevealOnScroll>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {Object.entries(plans).map(([id, plan]) => (
              <motion.div
                key={id}
                whileHover={{ scale: 1.05, y: -8 }}
                className="glass-card"
                style={{
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  border: id === 'annual' ? '2px solid var(--gold)' : '1px solid var(--border)'
                }}
              >
                {id === 'annual' && (
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '-30px',
                    background: 'var(--gold)',
                    color: '#000',
                    padding: '4px 40px',
                    fontSize: '10px',
                    fontWeight: 700,
                    transform: 'rotate(45deg)',
                    fontFamily: 'Space Grotesk, sans-serif'
                  }}>
                    BEST VALUE
                  </div>
                )}

                <div style={{ fontSize: '48px', marginBottom: '12px' }}>👑</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif', marginBottom: '8px' }}>
                  {plan.name}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--text3)', marginBottom: '16px' }}>
                  {plan.duration} Days Access
                </div>
                <div style={{ fontSize: '36px', fontWeight: 900, color: 'var(--purple)', fontFamily: 'Orbitron, sans-serif', marginBottom: '4px' }}>
                  ₹{plan.price}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '24px' }}>
                  ₹{(plan.price / plan.duration).toFixed(2)}/day
                </div>

                <div style={{ textAlign: 'left', marginBottom: '24px' }}>
                  {[
                    'Unlimited AI Chat Messages',
                    'Unlimited Kundli Generation',
                    'Priority Support',
                    'Advanced Predictions',
                    'No Ads',
                    'Early Access to Features'
                  ].map((feature, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '13px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif' }}>
                      <span style={{ color: 'var(--green)' }}>✓</span>
                      {feature}
                    </div>
                  ))}
                </div>

                <button
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => handlePurchaseSubscription(id)}
                  disabled={loading}
                >
                  {loading ? 'PROCESSING...' : 'SUBSCRIBE NOW'}
                </button>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>
      )}

      {/* Info Section */}
      <RevealOnScroll delay={0.3}>
        <div className="glass-card" style={{ marginTop: '32px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: 'var(--text2)', fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1.8 }}>
            <div style={{ marginBottom: '12px' }}>
              💳 <strong>Secure Payment</strong> powered by Razorpay
            </div>
            <div style={{ marginBottom: '12px' }}>
              🔒 <strong>100% Safe</strong> - Your data is encrypted and secure
            </div>
            <div>
              ✨ <strong>Instant Activation</strong> - Credits added immediately after payment
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}
