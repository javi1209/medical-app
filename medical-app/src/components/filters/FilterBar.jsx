import React, { useState } from 'react';
import { Filter, Plus, Download, ChevronDown, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FilterBar({
    validators,
    activeFilter,
    setActiveFilter,
    customLabels,
    setEditingValidator,
    setTempLabel,
    setEditingRow,
    resetLabels,
    resetManualEdits,
    exportToExcel
}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="filters-container"
            style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}
        >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', width: '100%', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
                <button
                    className={`filter-pill ${activeFilter === 'FAVORITOS' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('FAVORITOS')}
                    style={{ padding: '0.75rem 1.5rem', fontWeight: 'bold', border: 'none' }}
                >
                    ★ Favoritos
                </button>
                <div style={{ position: 'relative', width: '100%', maxWidth: '350px' }}>
                    <button
                        className="glass-card"
                        style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '0.75rem 1rem',
                            cursor: 'pointer',
                            border: isOpen ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                            color: 'var(--text)',
                            background: 'var(--card-bg)',
                            fontWeight: 'bold'
                        }}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span style={{ display: 'flex', alignItems: 'center' }}>
                            <Filter size={16} style={{ marginRight: '0.5rem', color: 'var(--text-muted)' }} />
                            {activeFilter === 'ALL' ? 'Todas las Validaciones' :
                                activeFilter === 'FAVORITOS' ? '★ Favoritos' :
                                    (customLabels[activeFilter] || activeFilter)}
                        </span>
                        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                            <ChevronDown size={18} />
                        </motion.div>
                    </button>

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.15 }}
                                style={{
                                    position: 'absolute',
                                    top: '100%',
                                    left: 0,
                                    right: 0,
                                    marginTop: '0.5rem',
                                    background: 'var(--card-bg)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '0.5rem',
                                    maxHeight: '300px',
                                    overflowY: 'auto',
                                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                                }}
                            >
                                {validators.filter(v => v !== 'FAVORITOS').map(v => (
                                    <div
                                        key={v}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            padding: '0.5rem 1rem',
                                            borderBottom: '1px solid rgba(255,255,255,0.05)',
                                            background: activeFilter === v ? 'rgba(255, 255, 255, 0.1)' : 'transparent'
                                        }}
                                    >
                                        <div
                                            style={{ flex: 1, cursor: 'pointer', padding: '0.5rem 0', color: activeFilter === v ? '#fff' : 'var(--text-muted)' }}
                                            onClick={() => {
                                                setActiveFilter(v);
                                                setIsOpen(false);
                                            }}
                                        >
                                            {v === 'ALL' ? 'Todas las Validaciones' : v === 'FAVORITOS' ? '★ Favoritos' : (customLabels[v] || v)}
                                        </div>

                                        {v !== 'ALL' && v !== 'FAVORITOS' && (
                                            <button
                                                className="edit-btn"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setEditingValidator(v);
                                                    setTempLabel(customLabels[v] || v);
                                                    setIsOpen(false);
                                                }}
                                                title="Renombrar este validador"
                                            >
                                                <Edit3 size={14} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button
                    className="primary-btn"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    onClick={() => setEditingRow({ index: -1, rowData: { 'OBRA SOCIAL': '', 'MONODROGA': '', 'RECETARIO': '', 'OBSERVACIONES': '', 'VALIDADOR': 'ALL', 'DIAS': '', 'MEMBRETE': '', 'DIAGNOSTICO': '' } })}
                >
                    <Plus size={18} /> Añadir Obra Social
                </button>
                <button
                    className="secondary-btn"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--primary)', color: 'var(--primary)' }}
                    onClick={exportToExcel}
                >
                    <Download size={18} /> Exportar a Excel
                </button>
            </div>

            <div style={{ width: '100%', marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                <span className="reset-link" onClick={resetLabels}>Restablecer nombres botones</span>
                <span className="reset-link" onClick={resetManualEdits}>Borrar ediciones datos</span>
            </div>
        </motion.div>
    );
}
