import React from 'react';

const FILTER_DEFS = [
    { key: 'end_year', label: 'End Year' },
    { key: 'topic', label: 'Topic' },
    { key: 'sector', label: 'Sector' },
    { key: 'region', label: 'Region' },
    { key: 'pestle', label: 'PEST' },
    { key: 'source', label: 'Source' },
    { key: 'swot', label: 'SWOT' },
    { key: 'country', label: 'Country' },
    { key: 'city', label: 'City' },
];

const FilterPanel = ({ filters, options, onChange, onReset }) => (
    <div style={{
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '16px 20px',
        marginBottom: 24,
    }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                🎚 Filters
            </span>
            <button onClick={onReset} style={{ fontSize: 12, padding: '4px 12px' }}>↺ Reset all</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 10 }}>
            {FILTER_DEFS.map(({ key, label }) => (
                <div key={key}>
                    <label style={{ display: 'block', fontSize: 11, color: 'var(--text3)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {label}
                    </label>
                    <select
                        value={filters[key] || ''}
                        onChange={e => onChange(key, e.target.value)}
                    >
                        <option value="">All</option>
                        {(options[key] || []).map(v => (
                            <option key={v} value={v}>{v}</option>
                        ))}
                    </select>
                </div>
            ))}
        </div>
        {Object.values(filters).some(Boolean) && (
            <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {Object.entries(filters).filter(([, v]) => v).map(([k, v]) => (
                    <span key={k} style={{
                        background: 'rgba(79,156,249,0.12)',
                        color: 'var(--blue)',
                        border: '1px solid rgba(79,156,249,0.25)',
                        borderRadius: 20,
                        fontSize: 11,
                        padding: '3px 10px',
                        cursor: 'pointer',
                    }} onClick={() => onChange(k, '')}>
                        {k}: {v} ×
                    </span>
                ))}
            </div>
        )}
    </div>
);

export default FilterPanel;