import React from 'react';

const MetricCard = ({ label, value, color = '#4f9cf9', icon }) => (
    <div style={{
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
    }}>
        <span style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.07em', fontWeight: 500 }}>
            {icon && <span style={{ marginRight: 5 }}>{icon}</span>}{label}
        </span>
        <span style={{ fontSize: 26, fontWeight: 600, color, fontFamily: "'DM Mono', monospace" }}>
            {value ?? '—'}
        </span>
    </div>
);

export default MetricCard;