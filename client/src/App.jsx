import React, { useEffect, useState, useCallback } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, ArcElement, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Line, Doughnut, Scatter } from 'react-chartjs-2';

import { api } from './api';
import MetricCard from './components/MetricCard';
import ChartCard from './components/ChartCard';
import FilterPanel from './components/FilterPanel';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend, Filler);

const PALETTE = ['#4f9cf9', '#2dd4a0', '#f59e0b', '#f87171', '#a78bfa', '#f472b6', '#34d399', '#60a5fa', '#fbbf24', '#e879f9'];

const chartDefaults = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
};

function App() {
  const [filters, setFilters] = useState({});
  const [filterOptions, setFilterOptions] = useState({});
  const [stats, setStats] = useState(null);
  const [byTopic, setByTopic] = useState([]);
  const [byRegion, setByRegion] = useState([]);
  const [byCountry, setByCountry] = useState([]);
  const [bySector, setBySector] = useState([]);
  const [byPestle, setByPestle] = useState([]);
  const [byYear, setByYear] = useState([]);
  const [bySwot, setBySwot] = useState([]);
  const [byCity, setByCity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getFilters().then(setFilterOptions).catch(() => { });
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [s, t, r, c, sec, p, y, sw, ci] = await Promise.all([
        api.getStats(filters),
        api.getByTopic(filters),
        api.getByRegion(filters),
        api.getByCountry(filters),
        api.getBySector(filters),
        api.getByPestle(filters),
        api.getByYear(filters),
        api.getBySwot(filters),
        api.getByCity(filters),
      ]);
      setStats(s); setByTopic(t); setByRegion(r); setByCountry(c);
      setBySector(sec); setByPestle(p); setByYear(y); setBySwot(sw); setByCity(ci);
    } catch (err) {
      console.error('API error:', err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));
  const resetFilters = () => setFilters({});

  // Chart data builders
  const topicChart = {
    labels: byTopic.map(d => d.topic || 'Unknown'),
    datasets: [{
      label: 'Avg Intensity',
      data: byTopic.map(d => d.avgIntensity),
      backgroundColor: byTopic.map((_, i) => PALETTE[i % PALETTE.length] + 'bb'),
      borderColor: byTopic.map((_, i) => PALETTE[i % PALETTE.length]),
      borderWidth: 1,
      borderRadius: 5,
    }],
  };

  const regionChart = {
    labels: byRegion.map(d => d.region || 'Unknown'),
    datasets: [{
      label: 'Records',
      data: byRegion.map(d => d.count),
      backgroundColor: '#4f9cf9aa',
      borderColor: '#4f9cf9',
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  const countryChart = {
    labels: byCountry.slice(0, 10).map(d => d.country || 'Unknown'),
    datasets: [{
      label: 'Records',
      data: byCountry.slice(0, 10).map(d => d.count),
      backgroundColor: '#a78bfaaa',
      borderColor: '#a78bfa',
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  const sectorChart = {
    labels: bySector.map(d => d.sector || 'Unknown'),
    datasets: [{
      data: bySector.map(d => d.count),
      backgroundColor: PALETTE.map(c => c + 'cc'),
      borderColor: PALETTE,
      borderWidth: 1,
    }],
  };

  const pestleChart = {
    labels: byPestle.map(d => d.pestle || 'Unknown'),
    datasets: [{
      data: byPestle.map(d => d.count),
      backgroundColor: ['#4f9cf9bb', '#2dd4a0bb', '#f59e0bbb', '#f87171bb', '#a78bfabb', '#f472b6bb'],
      borderWidth: 1,
    }],
  };

  const swotChart = {
    labels: bySwot.map(d => d.swot || 'Unknown'),
    datasets: [{
      data: bySwot.map(d => d.count),
      backgroundColor: ['#2dd4a0bb', '#f87171bb', '#f59e0bbb', '#4f9cf9bb'],
      borderWidth: 1,
    }],
  };

  const yearLineChart = {
    labels: byYear.map(d => d.year),
    datasets: [
      { label: 'Intensity', data: byYear.map(d => d.avgIntensity), borderColor: '#4f9cf9', backgroundColor: '#4f9cf920', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 4 },
      { label: 'Likelihood', data: byYear.map(d => d.avgLikelihood), borderColor: '#2dd4a0', backgroundColor: '#2dd4a020', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 4 },
      { label: 'Relevance', data: byYear.map(d => d.avgRelevance), borderColor: '#f59e0b', backgroundColor: '#f59e0b20', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 4 },
    ],
  };

  const cityChart = {
    labels: byCity.map(d => d.city),
    datasets: [{
      label: 'Records',
      data: byCity.map(d => d.count),
      backgroundColor: '#2dd4a0aa',
      borderColor: '#2dd4a0',
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  const cityIntensityChart = {
    labels: byCity.map(d => d.city),
    datasets: [{
      label: 'Avg Intensity',
      data: byCity.map(d => d.avgIntensity),
      backgroundColor: '#f59e0baa',
      borderColor: '#f59e0b',
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  const doughnutOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'right', labels: { color: '#8892a4', font: { size: 11 }, padding: 12, boxWidth: 12 } },
    },
  };

  const lineOpts = {
    ...chartDefaults,
    plugins: {
      legend: { display: true, labels: { color: '#8892a4', font: { size: 11 }, padding: 16, boxWidth: 12 } },
    },
    scales: {
      x: { ticks: { color: '#5a6377' }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { beginAtZero: true, max: 10, ticks: { color: '#5a6377' }, grid: { color: 'rgba(255,255,255,0.04)' } },
    },
  };

  const barOpts = {
    ...chartDefaults,
    scales: {
      x: { ticks: { color: '#5a6377', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { beginAtZero: true, ticks: { color: '#5a6377' }, grid: { color: 'rgba(255,255,255,0.04)' } },
    },
  };

  const hbarOpts = {
    ...chartDefaults,
    indexAxis: 'y',
    scales: {
      x: { beginAtZero: true, ticks: { color: '#5a6377' }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { ticks: { color: '#5a6377', font: { size: 11 } }, grid: { color: 'rgba(255,255,255,0.04)' } },
    },
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        padding: '16px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--bg2)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)' }}>
            📊 BlackCoffer Insights Dashboard
          </div>
          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>
            Global intelligence analytics · MongoDB-powered
          </div>
        </div>
        <div style={{
          fontSize: 11,
          color: loading ? 'var(--amber)' : 'var(--teal)',
          fontFamily: "'DM Mono', monospace",
          background: loading ? 'rgba(245,158,11,0.1)' : 'rgba(45,212,160,0.1)',
          padding: '4px 12px',
          borderRadius: 20,
          border: `1px solid ${loading ? 'rgba(245,158,11,0.25)' : 'rgba(45,212,160,0.25)'}`,
        }}>
          {loading ? '⟳ Loading…' : `✓ ${stats?.count ?? 0} records`}
        </div>
      </div>

      <div style={{ padding: '24px 32px', maxWidth: 1400, margin: '0 auto' }}>
        {/* Metric Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, marginBottom: 24 }}>
          <MetricCard label="Total Records" value={stats?.count ?? '—'} color="#4f9cf9" icon="📋" />
          <MetricCard label="Avg Intensity" value={stats?.avgIntensity ?? '—'} color="#2dd4a0" icon="⚡" />
          <MetricCard label="Avg Likelihood" value={stats?.avgLikelihood ?? '—'} color="#f59e0b" icon="📈" />
          <MetricCard label="Avg Relevance" value={stats?.avgRelevance ?? '—'} color="#f87171" icon="🎯" />
          <MetricCard label="Countries" value={stats?.uniqueCountries ?? '—'} color="#a78bfa" icon="🌍" />
          <MetricCard label="Topics" value={stats?.uniqueTopics ?? '—'} color="#f472b6" icon="🏷" />
        </div>

        {/* Filters */}
        <FilterPanel
          filters={filters}
          options={filterOptions}
          onChange={handleFilter}
          onReset={resetFilters}
        />

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>

          {/* Intensity by Topic */}
          <ChartCard title="Avg Intensity by Topic" subtitle="Top 10 topics ranked by average intensity score">
            <div style={{ height: 260 }}>
              <Bar data={topicChart} options={{ ...barOpts, scales: { ...barOpts.scales, y: { ...barOpts.scales.y, max: 10 } } }} />
            </div>
          </ChartCard>

          {/* Records by Region */}
          <ChartCard title="Records by Region" subtitle="Count of insights per global region">
            <div style={{ height: 260 }}>
              <Bar data={regionChart} options={hbarOpts} />
            </div>
          </ChartCard>

          {/* Metrics over Years — full width */}
          <ChartCard
            title="Intensity · Likelihood · Relevance by End Year"
            subtitle="Average of key metrics across end year"
            style={{ gridColumn: '1 / -1' }}
          >
            <div style={{ height: 240 }}>
              <Line data={yearLineChart} options={lineOpts} />
            </div>
          </ChartCard>

          {/* Sector Doughnut */}
          <ChartCard title="Sector Distribution" subtitle="Share of records per sector">
            <div style={{ height: 260 }}>
              <Doughnut data={sectorChart} options={doughnutOpts} />
            </div>
          </ChartCard>

          {/* PEST Doughnut */}
          <ChartCard title="PEST Analysis" subtitle="Breakdown by Political, Economic, Social, Technological, etc.">
            <div style={{ height: 260 }}>
              <Doughnut data={pestleChart} options={doughnutOpts} />
            </div>
          </ChartCard>

          {/* Top Countries */}
          <ChartCard title="Top 10 Countries" subtitle="Countries with highest record count">
            <div style={{ height: 320 }}>
              <Bar data={countryChart} options={hbarOpts} />
            </div>
          </ChartCard>

          {/* SWOT */}
          <ChartCard title="SWOT Distribution" subtitle="Strengths, Weaknesses, Opportunities, Threats">
            <div style={{ height: 320 }}>
              <Doughnut data={swotChart} options={doughnutOpts} />
            </div>
          </ChartCard>

          {/* Top Cities by Record Count */}
          <ChartCard title="Top 15 Cities" subtitle="Cities with highest record count" style={{ gridColumn: '1 / -1' }}>
            <div style={{ height: 300 }}>
              <Bar data={cityChart} options={hbarOpts} />
            </div>
          </ChartCard>

          {/* Top Cities by Avg Intensity */}
          <ChartCard title="Avg Intensity by City" subtitle="Top 15 cities ranked by average intensity score" style={{ gridColumn: '1 / -1' }}>
            <div style={{ height: 300 }}>
              <Bar data={cityIntensityChart} options={{ ...hbarOpts, scales: { ...hbarOpts.scales, x: { ...hbarOpts.scales.x, max: 10 } } }} />
            </div>
          </ChartCard>

        </div>
      </div>
    </div>
  )
}

export default App;