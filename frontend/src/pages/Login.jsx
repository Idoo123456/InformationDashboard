import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';
import { Lock, User, ArrowRight, Eye, EyeOff, LayoutDashboard, MonitorPlay, Zap } from 'lucide-react';
import logoUnri from '../assets/logounri.png';
import bgPerpus from '../assets/bg-perpus.png';
import '../styles/modern-login.css';

export default function Login() {
  const appVersion = import.meta.env.VITE_APP_VERSION || '1.0.0';
  const { isAuthenticated, setIsAuthenticated, setCurrentUser, basePath, prefix } = useDashboard();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(basePath ? `${basePath}/admin` : '/admin', { replace: true });
    }
  }, [isAuthenticated, basePath, navigate]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, prefix })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsAuthenticated(true);
        localStorage.setItem('isAuthenticated', 'true');
        if (data.user) {
          setCurrentUser(data.user);
          localStorage.setItem('auth_user', JSON.stringify(data.user));
        }
        if (data.token) {
          localStorage.setItem('auth_token', data.token);
        }
        const targetPath = data.redirectPath || (basePath ? `${basePath}/admin` : '/admin');
        window.location.href = targetPath;
      } else {
        setError(data.message || 'Login gagal, periksa username dan password.');
        setIsLoading(false);
      }
    } catch (err) {
      setError('Gagal masuk! Koneksi ke server atau database MySQL terputus. Pastikan database MySQL aktif.');
      setIsLoading(false);
    }
  };

  return (
    <div className="premium-layout">
      {/* LEFT PANEL - IMMERSIVE IMAGE WITH GLASSMORPHISM */}
      <div className="premium-left" style={{ backgroundImage: `url(${bgPerpus})` }}>
        <div className="premium-overlay"></div>
        <div className="premium-left-content">
          
          <div className="premium-brand">
            <div className="premium-logo-box">
              <img src={logoUnri} alt="UNRI" />
            </div>
            <div className="premium-brand-text">
              <h2 className="premium-brand-title">
                SIAGAK <span className="premium-brand-accent">PERPUS</span>
              </h2>
              <p className="premium-brand-desc">Sistem Informasi Agenda Kegiatan Perpustakaan</p>
            </div>
          </div>

          <div className="premium-quote-card">
            <h3>"Memberikan pengalaman informasi terbaik untuk sivitas akademika."</h3>
            <p>Satu platform terintegrasi untuk mengelola jadwal kegiatan, pengumuman, dan tampilan layar informasi perpustakaan secara real-time.</p>
            
            <div className="premium-features-row">
              <div className="feat-chip">
                <LayoutDashboard size={14} /> Tata Letak Fleksibel
              </div>
              <div className="feat-chip">
                <MonitorPlay size={14} /> Tampilan Langsung
              </div>
              <div className="feat-chip">
                <Zap size={14} /> Sinkronisasi Cepat
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT PANEL - SUPER COOL FORM */}
      <div className="premium-right">
        <div className="cool-form-wrapper">
          
          <div className="cool-form-header">
            <div className="cool-version-badge">
              <span className="cool-version-dot" />
              <span className="cool-version-name">SIAGAK PERPUS</span>
              <span className="cool-version-tag">v{appVersion}</span>
            </div>
            <h2>Portal <span>Admin</span></h2>
            <p>Masukkan kredensial Anda untuk melanjutkan ke dasbor pengelolaan.</p>
          </div>

          {error && (
            <div className="premium-alert shake-animation">
              <div className="alert-icon">!</div>
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="cool-form">
            
            <div className="cool-input-group">
              <User size={20} className="cool-icon" />
              <input 
                type="text" 
                id="username"
                placeholder=" " 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={isLoading}
                autoComplete="off"
              />
              <label htmlFor="username">Nama Pengguna</label>
            </div>

            <div className="cool-input-group">
              <Lock size={20} className="cool-icon" />
              <input 
                type={showPassword ? "text" : "password"} 
                id="password"
                placeholder=" " 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
              <label htmlFor="password">Kata Sandi</label>
              
              <button 
                type="button" 
                className="cool-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="cool-form-actions">
              <label className="cool-checkbox">
                <input type="checkbox" />
                <div className="cool-checkmark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="cool-label-text">Tetap masuk</span>
              </label>
              <a href="#" className="cool-link">Lupa sandi?</a>
            </div>

            <div className="cool-buttons">
              <button type="submit" className={`cool-btn-primary ${isLoading ? 'btn-loading' : ''}`} disabled={isLoading}>
                {isLoading ? (
                  <div className="spinner"></div>
                ) : (
                  <>Autentikasi <ArrowRight size={18} className="btn-icon" /></>
                )}
              </button>
              
              <div className="cool-divider">
                <span>ATAU</span>
              </div>

              <button type="button" className="cool-btn-secondary" onClick={() => window.open(basePath ? `${basePath}/tv` : '/tv', '_blank')}>
                <MonitorPlay size={18} /> Kunjungi Layar TV
              </button>
            </div>
          </form>

          <div className="cool-footer">
            <div className="cool-footer-brand">
              <strong>SIAGAK PERPUS</strong> &bull; Sistem Informasi Agenda Kegiatan Perpustakaan
            </div>
            <div className="cool-footer-meta">
              <span>&copy; {new Date().getFullYear()} UPA Perpustakaan Universitas Riau</span>
              <span className="cool-footer-version">v{appVersion}</span>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
