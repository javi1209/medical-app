import React from 'react';
import { Search, Activity, Stethoscope } from 'lucide-react';

export default function Header({ theme, setTheme, view, setView, searchTerm, setSearchTerm }) {
    return (
        <header className="header animate-fade-in">
            <h1>{theme === 'house' ? 'DIAGNOSTIC BOARD' : 'Vademécum Social'}</h1>
            <p style={{ color: 'var(--text-muted)' }}>
                {theme === 'house' ? 'Department of Diagnostic Medicine' : 'Organizador inteligente de coberturas médicas'}
            </p>

            <div className="tabs-container">
                <button
                    className={`tab-button ${view === 'EXCEL' ? 'active' : ''}`}
                    onClick={() => setView('EXCEL')}
                >
                    Mis Datos
                </button>
                <button
                    className={`tab-button ${view === 'CAMARA' ? 'active' : ''}`}
                    onClick={() => setView('CAMARA')}
                >
                    Cámara de Farmacias
                </button>
            </div>
            <button className="theme-toggle-btn" onClick={() => setTheme(prev => prev === 'house' ? 'default' : 'house')} title="Toggle Dr. House Theme">
                {theme === 'house' ? <><Activity size={18} color="var(--primary)" /> Salir de Guardia</> : <><Stethoscope size={18} /> Tema Dr. House </>}
            </button>

            <div className="search-container">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    className="search-input"
                    placeholder={view === 'EXCEL' ? "Buscar por obra social, droga o validador..." : "Buscar normativa en Cámara..."}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {view === 'CAMARA' && (
                <div style={{ marginBottom: '2rem' }}>
                    <a href="https://www.camaracba.org.ar/category/obras-sociales-novedades/" target="_blank" rel="noreferrer" className="filter-pill active" style={{ textDecoration: 'none', display: 'inline-block', marginRight: '1rem' }}>
                        Ver Novedades Recientes
                    </a>
                    <a href="https://www.camaracba.org.ar/vademecums/" target="_blank" rel="noreferrer" className="filter-pill active" style={{ textDecoration: 'none', display: 'inline-block' }}>
                        Descargar Vademécums
                    </a>
                </div>
            )}
        </header>
    );
}
