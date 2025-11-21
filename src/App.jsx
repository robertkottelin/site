import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [codeLines, setCodeLines] = useState([])

  const codeSnippets = [
    ">>> INITIALIZING NEURAL_DATA_STREAM v3.7.2",
    "QUANTUM_BUFFER.allocate(nodes=1024, entropy=HIGH)",
    "SELECT * FROM nexus.temporal_events WHERE epoch > NOW()",
    "spark.quantum.entangle(dataframe, dimension='4D')",
    "SYNC: [=========>          ] 47% | ETA: 00:03:21",
    ":: MATRIX_TRANSFORM :: applying holographic_filter",
    "from cerebro.ai import NeuralPipeline, DataCortex",
    "pipeline.inject(stream, compression='QUANTUM_LZ4')",
    ">>> DECRYPTING DATA_VAULT... [OK]",
    "CLUSTER_NODE_07: processing 2.4TB/s | OPTIMAL",
    "mesh.broadcast(signal, targets=ALL_NODES)",
    "CREATE TEMPORAL TABLE flux_capacitor AS ...",
    "@neural_task def process(): return cortex.analyze()",
    "with HyperDAG('etl_nexus', schedule='@realtime'):",
    "ALERT: ANOMALY_DETECTED in sector_7g | confidence: 94.2%",
    "docker.swarm.deploy(replicas=∞, mode='SKYNET')",
    ">>> ESTABLISHING SECURE_TUNNEL... [ENCRYPTED]",
    "df.transform(algorithm='DEEP_LEARN', epochs=1000)",
    "SYSTEM: All neural pathways synchronized",
    "blob.upload(data, tier='CRYOGENIC_STORAGE')",
    ">>> COMPILING PREDICTIVE_MODEL... [OK]",
    "KAFKA_STREAM: 1.2M events/sec | latency: 0.3ms",
  ]

  useEffect(() => {
    const lines = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      text: codeSnippets[i % codeSnippets.length],
      left: Math.random() * 100,
      animationDuration: 20 + Math.random() * 25,
      animationDelay: -(Math.random() * 30), // Negative delay to start mid-animation
      opacity: 0.12 + Math.random() * 0.15,
    }))
    setCodeLines(lines)
  }, [])

  const techLogos = [
    { name: 'Databricks', icon: (
      <svg viewBox="0 0 100 100" fill="currentColor">
        <path d="M50 0L0 25v50l50 25 50-25V25L50 0zm0 10l40 20v40L50 90 10 70V30l40-20z"/>
        <path d="M50 20L20 35v30l30 15 30-15V35L50 20zm0 10l20 10v20L50 70 30 60V40l20-10z"/>
      </svg>
    )},
    { name: 'Airflow', icon: (
      <svg viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="8"/>
        <path d="M50 10v20M50 70v20M10 50h20M70 50h20"/>
        <path d="M22 22l14 14M64 64l14 14M22 78l14-14M64 36l14-14"/>
        <circle cx="50" cy="10" r="5"/><circle cx="50" cy="90" r="5"/>
        <circle cx="10" cy="50" r="5"/><circle cx="90" cy="50" r="5"/>
        <circle cx="22" cy="22" r="4"/><circle cx="78" cy="78" r="4"/>
        <circle cx="22" cy="78" r="4"/><circle cx="78" cy="22" r="4"/>
      </svg>
    )},
    { name: 'Azure', icon: (
      <svg viewBox="0 0 100 100" fill="currentColor">
        <path d="M33.3 10L10 55.5l15.7 27.8h8.7L16 55.5 33.3 10zm8.3 22.5L60 82.7l23.3.6-36.7-26 8-24.8z"/>
      </svg>
    )},
    { name: 'Python', icon: (
      <svg viewBox="0 0 100 100" fill="currentColor">
        <path d="M49.5 10c-15 0-14 6.5-14 6.5v6.8h14.3v2H24.5S10 23.8 10 39s12.7 14.6 14.7 14.6h8.8v-7s-.5-8.8 8.7-8.8h15s8.3.1 8.3-8V17.5S67 10 49.5 10zm-8.3 4.4c1.5 0 2.7 1.2 2.7 2.7s-1.2 2.7-2.7 2.7-2.7-1.2-2.7-2.7 1.2-2.7 2.7-2.7z"/>
        <path d="M50.5 90c15 0 14-6.5 14-6.5v-6.8H50.2v-2h25.3S90 76.2 90 61s-12.7-14.6-14.7-14.6h-8.8v7s.5 8.8-8.7 8.8h-15s-8.3-.1-8.3 8v12.3S33 90 50.5 90zm8.3-4.4c-1.5 0-2.7-1.2-2.7-2.7s1.2-2.7 2.7-2.7 2.7 1.2 2.7 2.7-1.2 2.7-2.7 2.7z"/>
      </svg>
    )},
    { name: 'SQL', icon: (
      <svg viewBox="0 0 100 100" fill="currentColor">
        <ellipse cx="50" cy="25" rx="35" ry="15"/>
        <path d="M15 25v50c0 8.3 15.7 15 35 15s35-6.7 35-15V25c0 8.3-15.7 15-35 15S15 33.3 15 25z"/>
        <ellipse cx="50" cy="50" rx="35" ry="15" fillOpacity="0.3"/>
      </svg>
    )},
  ]

  const services = [
    {
      title: 'System & Machine Integrations',
      description: 'Seamlessly connect your disparate systems for unified data flow and operational efficiency.'
    },
    {
      title: 'Big Data Pipelines',
      description: 'Scalable data pipelines that efficiently process and transform large volumes of data in real-time or batch.'
    },
    {
      title: 'Deliver Business Critical Insights',
      description: 'Transform raw data into actionable insights that drive strategic decision-making or control downstream processes.'
    }
  ]

  return (
    <div className="app">
      {/* Code Background */}
      <div className="code-background">
        {codeLines.map((line) => (
          <div
            key={line.id}
            className="code-line"
            style={{
              left: `${line.left}%`,
              animationDuration: `${line.animationDuration}s`,
              animationDelay: `${line.animationDelay}s`,
              opacity: line.opacity,
            }}
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Grid Overlay */}
      <div className="grid-overlay"></div>

      <nav className="nav">
        <div className="container">
          <h1 className="logo">RK<span className="logo-cursor">_</span></h1>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section className="hero">
        {/* Floating Tech Logos */}
        <div className="floating-logos">
          {techLogos.map((logo, index) => (
            <div
              key={logo.name}
              className="floating-logo"
              style={{
                animationDelay: `${index * 0.5}s`,
              }}
              title={logo.name}
            >
              {logo.icon}
            </div>
          ))}
        </div>

        <div className="container">
          <div className="hero-content">
            <div className="terminal-badge">
              <span className="terminal-dot"></span>
              <span className="terminal-dot"></span>
              <span className="terminal-dot"></span>
              <span className="terminal-text">data_engineer.py</span>
            </div>
            <h1 className="hero-title">
              <span className="glitch" data-text="Robert Kottelin">Robert Kottelin</span>
            </h1>
            <h2 className="hero-subtitle">
              <span className="typed-text">&lt;Data Engineer /&gt;</span>
            </h2>
            <p className="hero-description">
              Transforming data into business critical insights through robust data engineering solutions.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="cta-button">
                <span>Get in touch</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <div className="hero-contact-links">
                <a href="mailto:robert.kottelin@gmail.com" className="hero-contact-link">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  robert.kottelin@gmail.com
                </a>
                <a href="https://x.com/robertkottelin" target="_blank" rel="noopener noreferrer" className="hero-contact-link">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  @robertkottelin
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>

          {/* Data Pipeline Diagram */}
          <div className="pipeline-diagram">
            <h3 className="pipeline-title">End-to-End Data Pipeline Architecture</h3>
            <svg viewBox="0 0 720 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="pipeline-svg">
              {/* Background glow effects */}
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                <linearGradient id="dataFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00ff88" stopOpacity="0.8"/>
                  <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8"/>
                </linearGradient>
                <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#00d4ff"/>
                </marker>
                <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#00ff88"/>
                </marker>
              </defs>

              {/* SOURCE SYSTEMS - Left side */}
              <g className="source-systems">
                <text x="90" y="30" className="section-label">DATA SOURCES</text>

                {/* F22 Raptor */}
                <g filter="url(#glow)">
                  <rect x="20" y="50" width="140" height="70" rx="6" fill="#0a1628" stroke="#00ff88" strokeWidth="1.5"/>
                  {/* Raptor Engine - Turbine */}
                  <g transform="translate(90, 82)">
                    <circle cx="0" cy="0" r="14" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
                    <circle cx="0" cy="0" r="4" fill="#00ff88" opacity="0.6"/>
                    {/* Turbine blades */}
                    <path d="M0 -4 L3 -12 L0 -14 L-3 -12 Z" fill="#00ff88" opacity="0.7"/>
                    <path d="M4 0 L12 3 L14 0 L12 -3 Z" fill="#00ff88" opacity="0.7"/>
                    <path d="M0 4 L3 12 L0 14 L-3 12 Z" fill="#00ff88" opacity="0.7"/>
                    <path d="M-4 0 L-12 3 L-14 0 L-12 -3 Z" fill="#00ff88" opacity="0.7"/>
                    {/* Diagonal blades */}
                    <path d="M3 -3 L10 -8 L8 -10 L3 -8 Z" fill="#00ff88" opacity="0.5"/>
                    <path d="M3 3 L10 8 L8 10 L3 8 Z" fill="#00ff88" opacity="0.5"/>
                    <path d="M-3 3 L-10 8 L-8 10 L-3 8 Z" fill="#00ff88" opacity="0.5"/>
                    <path d="M-3 -3 L-10 -8 L-8 -10 L-3 -8 Z" fill="#00ff88" opacity="0.5"/>
                  </g>
                  <text x="90" y="110" textAnchor="middle" className="source-label">F22 RAPTOR ENGINE</text>
                </g>

                {/* Nuclear Reactor */}
                <g filter="url(#glow)">
                  <rect x="20" y="140" width="140" height="70" rx="6" fill="#0a1628" stroke="#00ff88" strokeWidth="1.5"/>
                  <circle cx="90" cy="168" r="14" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
                  <circle cx="90" cy="168" r="7" fill="#00ff88" opacity="0.4"/>
                  <path d="M90 154v-4M90 182v4M76 168h-4M104 168h4" stroke="#00ff88" strokeWidth="1"/>
                  <text x="90" y="200" textAnchor="middle" className="source-label">NUCLEAR REACTOR CORE</text>
                </g>

                {/* IoT Lab Machines */}
                <g filter="url(#glow)">
                  <rect x="20" y="230" width="140" height="70" rx="6" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5"/>
                  <rect x="40" y="248" width="18" height="22" rx="2" fill="#00d4ff" opacity="0.3"/>
                  <rect x="63" y="248" width="18" height="22" rx="2" fill="#00d4ff" opacity="0.3"/>
                  <rect x="86" y="248" width="18" height="22" rx="2" fill="#00d4ff" opacity="0.3"/>
                  <rect x="109" y="248" width="18" height="22" rx="2" fill="#00d4ff" opacity="0.3"/>
                  <text x="90" y="290" textAnchor="middle" className="source-label">LABORATORY INSTRUMENTS</text>
                </g>

                {/* Source Systems DB */}
                <g filter="url(#glow)">
                  <rect x="20" y="320" width="140" height="70" rx="6" fill="#0a1628" stroke="#3b82f6" strokeWidth="1.5"/>
                  <ellipse cx="90" cy="342" rx="28" ry="9" fill="none" stroke="#3b82f6" strokeWidth="1.5"/>
                  <path d="M62 342v22c0 5 12.5 9 28 9s28-4 28-9v-22" stroke="#3b82f6" strokeWidth="1.5" fill="none"/>
                  <text x="90" y="380" textAnchor="middle" className="source-label">SOURCE DATABASE</text>
                </g>
              </g>

              {/* Animated data flow lines to ingestion */}
              <g className="data-flows">
                <path d="M160 85h40" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
                <path d="M160 175h40" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
                <path d="M160 265h40" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
                <path d="M160 355h40" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
              </g>

              {/* INGESTION & PROCESSING - Center */}
              <g className="processing">
                <text x="350" y="30" className="section-label">INGESTION & TRANSFORM</text>

                {/* Main processing container */}
                <rect x="200" y="50" width="300" height="320" rx="8" fill="#0a1628" stroke="#1e3a5f" strokeWidth="2" strokeDasharray="4 2"/>

                {/* Airflow */}
                <g filter="url(#glow)">
                  <rect x="220" y="70" width="120" height="70" rx="6" fill="#0f172a" stroke="#00d4ff" strokeWidth="1.5"/>
                  {/* Airflow pinwheel logo */}
                  <g transform="translate(280, 95)">
                    <path d="M0 -12 Q8 -8 8 0 Q8 8 0 8 Q-4 4 0 0" fill="#00d4ff" opacity="0.8"/>
                    <path d="M12 0 Q8 8 0 8 Q-8 8 -8 0 Q-4 -4 0 0" fill="#00d4ff" opacity="0.6"/>
                    <path d="M0 12 Q-8 8 -8 0 Q-8 -8 0 -8 Q4 -4 0 0" fill="#00d4ff" opacity="0.8"/>
                    <path d="M-12 0 Q-8 -8 0 -8 Q8 -8 8 0 Q4 4 0 0" fill="#00d4ff" opacity="0.6"/>
                    <circle cx="0" cy="0" r="3" fill="#0f172a"/>
                  </g>
                  <text x="280" y="130" textAnchor="middle" className="tech-label">AIRFLOW</text>
                </g>

                {/* Databricks */}
                <g filter="url(#glow)">
                  <rect x="360" y="70" width="120" height="70" rx="6" fill="#0f172a" stroke="#ff6b6b" strokeWidth="1.5"/>
                  <path d="M420 85l-20 10 20 10 20-10z" fill="none" stroke="#ff6b6b" strokeWidth="1.5"/>
                  <path d="M420 95l-20 10 20 10 20-10z" fill="none" stroke="#ff6b6b" strokeWidth="1.5"/>
                  <text x="420" y="130" textAnchor="middle" className="tech-label">DATABRICKS</text>
                </g>

                {/* Azure */}
                <g filter="url(#glow)">
                  <rect x="220" y="160" width="120" height="70" rx="6" fill="#0f172a" stroke="#0078d4" strokeWidth="1.5"/>
                  {/* Azure logo - stylized A shape */}
                  <g transform="translate(280, 190)">
                    <path d="M-8 8 L-2 -8 L8 8 L4 8 L2 4 L-4 4 L-4 8 Z" fill="#0078d4" opacity="0.9"/>
                    <path d="M-1 -4 L1 -4 L3 0 L-3 0 Z" fill="#0f172a"/>
                    <path d="M-12 8 L-6 -4 L-2 -4 L-8 8 Z" fill="#0078d4" opacity="0.6"/>
                  </g>
                  <text x="280" y="220" textAnchor="middle" className="tech-label">AZURE</text>
                </g>

                {/* On-Premise Servers */}
                <g filter="url(#glow)">
                  <rect x="360" y="160" width="120" height="70" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.5"/>
                  <rect x="380" y="175" width="30" height="8" rx="1" fill="#10b981" opacity="0.4"/>
                  <rect x="380" y="186" width="30" height="8" rx="1" fill="#10b981" opacity="0.4"/>
                  <rect x="380" y="197" width="30" height="8" rx="1" fill="#10b981" opacity="0.4"/>
                  <circle cx="440" cy="179" r="2" fill="#10b981"/>
                  <circle cx="440" cy="190" r="2" fill="#10b981"/>
                  <circle cx="440" cy="201" r="2" fill="#10b981"/>
                  <text x="420" y="220" textAnchor="middle" className="tech-label">ON-PREM</text>
                </g>

                {/* Processing Steps */}
                <g>
                  <rect x="220" y="250" width="80" height="35" rx="4" fill="#0f172a" stroke="#00d4ff" strokeWidth="1"/>
                  <text x="260" y="272" textAnchor="middle" className="process-label">VALIDATE</text>

                  <path d="M300 267h10" stroke="#00d4ff" strokeWidth="1.5" markerEnd="url(#arrow)"/>

                  <rect x="310" y="250" width="80" height="35" rx="4" fill="#0f172a" stroke="#00d4ff" strokeWidth="1"/>
                  <text x="350" y="272" textAnchor="middle" className="process-label">TRANSFORM</text>

                  <path d="M390 267h10" stroke="#00d4ff" strokeWidth="1.5" markerEnd="url(#arrow)"/>

                  <rect x="400" y="250" width="80" height="35" rx="4" fill="#0f172a" stroke="#00d4ff" strokeWidth="1"/>
                  <text x="440" y="272" textAnchor="middle" className="process-label">LOAD</text>
                </g>

                {/* Status indicators */}
                <g className="status-indicators">
                  <circle cx="230" y="320" r="4" fill="#00ff88" className="pulse"/>
                  <text x="240" y="323" className="status-text">STREAM: 2.4M/s</text>
                  <circle cx="350" cy="320" r="4" fill="#00ff88" className="pulse"/>
                  <text x="360" y="323" className="status-text">LATENCY: 0.3ms</text>
                </g>
              </g>

              {/* Arrows to output */}
              <g className="data-flows">
                <path d="M500 85h60" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
                <path d="M500 175h60" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
                <path d="M500 265h60" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
                <path d="M500 355h60" stroke="#00d4ff" strokeWidth="2" markerEnd="url(#arrow)" className="flow-line"/>
              </g>

              {/* OUTPUT PRODUCTS - Right side */}
              <g className="outputs">
                <text x="630" y="30" className="section-label">OUTPUT PRODUCTS</text>

                {/* Dashboard */}
                <g filter="url(#glow)">
                  <rect x="560" y="50" width="140" height="70" rx="6" fill="#0a1628" stroke="#00ff88" strokeWidth="1.5"/>
                  <rect x="575" y="65" width="40" height="25" rx="2" fill="#00ff88" opacity="0.2"/>
                  <rect x="620" y="65" width="25" height="25" rx="2" fill="#00ff88" opacity="0.3"/>
                  <rect x="650" y="65" width="35" height="10" rx="1" fill="#00ff88" opacity="0.2"/>
                  <rect x="650" y="80" width="35" height="10" rx="1" fill="#00ff88" opacity="0.2"/>
                  <path d="M580 75h30M580 80h20M580 85h25" stroke="#00ff88" strokeWidth="1" opacity="0.5"/>
                  <text x="630" y="110" textAnchor="middle" className="output-label">DASHBOARDS</text>
                </g>

                {/* ML Models */}
                <g filter="url(#glow)">
                  <rect x="560" y="140" width="140" height="70" rx="6" fill="#0a1628" stroke="#00d4ff" strokeWidth="1.5"/>
                  <circle cx="600" cy="175" r="15" fill="none" stroke="#00d4ff" strokeWidth="1.5"/>
                  <circle cx="600" cy="175" r="8" fill="#00d4ff" opacity="0.3"/>
                  <path d="M615 160l20 15-20 15" fill="none" stroke="#00d4ff" strokeWidth="1.5"/>
                  <circle cx="660" cy="175" r="6" fill="#00d4ff" opacity="0.5"/>
                  <text x="630" y="200" textAnchor="middle" className="output-label">ML MODELS</text>
                </g>

                {/* Algorithms */}
                <g filter="url(#glow)">
                  <rect x="560" y="230" width="140" height="70" rx="6" fill="#0a1628" stroke="#a855f7" strokeWidth="1.5"/>
                  <text x="590" y="260" className="code-text">f(x)=</text>
                  <text x="620" y="275" className="code-text-sm">Σ aₙxⁿ</text>
                  <text x="630" y="290" textAnchor="middle" className="output-label">ALGORITHMS</text>
                </g>

                {/* APIs */}
                <g filter="url(#glow)">
                  <rect x="560" y="320" width="140" height="70" rx="6" fill="#0a1628" stroke="#f59e0b" strokeWidth="1.5"/>
                  <text x="580" y="350" className="api-text">GET</text>
                  <text x="610" y="350" className="api-endpoint">/api/v2</text>
                  <text x="580" y="365" className="api-text">POST</text>
                  <text x="615" y="365" className="api-endpoint">/data</text>
                  <text x="630" y="380" textAnchor="middle" className="output-label">REST APIs</text>
                </g>
              </g>

              {/* Decorative elements */}
              <g className="decorative" opacity="0.3">
                <circle cx="630" cy="200" r="120" fill="none" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2 4"/>
                <circle cx="630" cy="200" r="140" fill="none" stroke="#00d4ff" strokeWidth="0.5" strokeDasharray="2 4"/>
                <circle cx="630" cy="200" r="160" fill="none" stroke="#00ff88" strokeWidth="0.5" strokeDasharray="2 4"/>
              </g>

              {/* Scanning line animation */}
              <rect x="0" y="0" width="1000" height="2" fill="url(#dataFlow)" opacity="0.3" className="scan-line"/>

              {/* Live Data Flow Particles */}
              <g className="data-particles">
                {/* Source to Ingestion particles */}
                <circle r="3" fill="#00d4ff" className="particle particle-1">
                  <animateMotion dur="2s" repeatCount="indefinite" path="M160 85h40" />
                </circle>
                <circle r="3" fill="#00d4ff" className="particle particle-2">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M160 175h40" />
                </circle>
                <circle r="3" fill="#00d4ff" className="particle particle-3">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M160 265h40" />
                </circle>
                <circle r="3" fill="#00d4ff" className="particle particle-4">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M160 355h40" />
                </circle>

                {/* Processing to Output particles */}
                <circle r="3" fill="#00d4ff" className="particle particle-7">
                  <animateMotion dur="1.6s" repeatCount="indefinite" path="M500 85h60" />
                </circle>
                <circle r="3" fill="#00d4ff" className="particle particle-8">
                  <animateMotion dur="1.4s" repeatCount="indefinite" path="M500 175h60" />
                </circle>
                <circle r="3" fill="#00d4ff" className="particle particle-9">
                  <animateMotion dur="1.7s" repeatCount="indefinite" path="M500 265h60" />
                </circle>
                <circle r="3" fill="#00d4ff" className="particle particle-10">
                  <animateMotion dur="1.5s" repeatCount="indefinite" path="M500 355h60" />
                </circle>

                {/* Extra streaming particles for more activity */}
                <circle r="2" fill="#00d4ff" opacity="0.7" className="particle">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M160 85h40" begin="1s" />
                </circle>
                <circle r="2" fill="#00d4ff" opacity="0.7" className="particle">
                  <animateMotion dur="2.8s" repeatCount="indefinite" path="M500 85h60" begin="0.8s" />
                </circle>
                <circle r="2" fill="#00d4ff" opacity="0.7" className="particle">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M500 175h60" begin="0.6s" />
                </circle>
              </g>

              {/* Data stream trails */}
              <g className="stream-trails" opacity="0.4">
                <rect x="160" y="83" width="40" height="4" rx="2" fill="url(#dataFlow)" className="stream-trail trail-1"/>
                <rect x="160" y="173" width="40" height="4" rx="2" fill="url(#dataFlow)" className="stream-trail trail-2"/>
                <rect x="500" y="83" width="60" height="4" rx="2" fill="url(#dataFlow)" className="stream-trail trail-3"/>
                <rect x="500" y="173" width="60" height="4" rx="2" fill="url(#dataFlow)" className="stream-trail trail-4"/>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Let's Work Together</h2>
          <p className="contact-description">
            Ready to build something great?
          </p>
          <div className="contact-links">
            <a href="mailto:robert.kottelin@gmail.com" className="contact-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              robert.kottelin@gmail.com
            </a>
            <a href="https://x.com/robertkottelin" target="_blank" rel="noopener noreferrer" className="contact-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              @robertkottelin
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Robert Kottelin. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
