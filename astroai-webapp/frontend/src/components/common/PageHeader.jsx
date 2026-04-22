import React from 'react';
import { motion } from 'framer-motion';
import RevealOnScroll from './RevealOnScroll';

export default function PageHeader({ tag, title, subtitle, icon, gradient }) {
  return (
    <RevealOnScroll>
      <div style={{
        marginBottom: '32px',
        textAlign: 'center',
        position: 'relative',
        padding: '24px 16px',
        borderRadius: '16px',
        background: gradient || 'linear-gradient(135deg, rgba(123,47,190,0.08), rgba(0,212,255,0.04))',
        border: '1px solid var(--border)',
      }}>
        {icon && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              fontSize: '48px',
              display: 'inline-block',
              marginBottom: '12px',
            }}
          >
            {icon}
          </motion.div>
        )}
        
        {tag && (
          <div style={{
            fontSize: '11px',
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: 'var(--cyan)',
            marginBottom: '8px',
          }}>
            ✦ {tag}
          </div>
        )}
        
        <h1 style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 'clamp(24px, 5vw, 36px)',
          fontWeight: 900,
          color: 'var(--text)',
          marginBottom: subtitle ? '8px' : '0',
          lineHeight: 1.2,
        }}>
          {title}
        </h1>
        
        {subtitle && (
          <p style={{
            fontSize: '14px',
            color: 'var(--text2)',
            maxWidth: '500px',
            margin: '0 auto',
            lineHeight: 1.6,
            fontFamily: 'Space Grotesk, sans-serif',
          }}>
            {subtitle}
          </p>
        )}
      </div>
    </RevealOnScroll>
  );
}
