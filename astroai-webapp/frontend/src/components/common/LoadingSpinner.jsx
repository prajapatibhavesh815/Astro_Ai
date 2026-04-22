import React from 'react';
import { motion } from 'framer-motion';

export default function LoadingSpinner({ message = 'Loading...', size = 'medium' }) {
  const sizes = {
    small: { spinner: '24px', text: '12px' },
    medium: { spinner: '40px', text: '14px' },
    large: { spinner: '56px', text: '16px' },
  };

  const currentSize = sizes[size] || sizes.medium;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      gap: '16px',
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        style={{
          fontSize: currentSize.spinner,
          color: 'var(--purple)',
          filter: 'drop-shadow(0 0 10px var(--purple))',
        }}
      >
        ✦
      </motion.div>
      
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{
          fontSize: currentSize.text,
          color: 'var(--text2)',
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: 600,
        }}
      >
        {message}
      </motion.div>
    </div>
  );
}
