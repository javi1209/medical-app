import React, { useState } from 'react';
import { Info, Activity, FileText, Star, Trash2, Edit3, Calendar, Bookmark, HeartPulse, Syringe, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InsuranceCard({
    item,
    realIndex,
    theme,
    favorites,
    customLabels,
    toggleFavorite,
    setEditingRow,
    deleteRow,
    isExpanded,
    onToggle
}) {
    const colorMap = {
        'green': { label: 'Trámite Simple', hex: '#10b981' },
        'yellow': { label: 'Requiere Autorización', hex: '#fbbf24' },
        'red': { label: 'Alta Complejidad / Auditoría', hex: '#ef4444' },
        'blue': { label: 'PAMI / Oficial', hex: '#3b82f6' },
        'purple': { label: 'Pagos Atrasados', hex: '#a855f7' },
        'gray': { label: 'Suspendida / Alerta', hex: '#9ca3af' }
    };

    const tagColor = item['ETIQUETA_COLOR'];
    const tagInfo = colorMap[tagColor];

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="glass-card insurance-card"
        >
            <div
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', cursor: 'pointer', paddingBottom: isExpanded ? '1rem' : '0', borderBottom: isExpanded ? '1px solid var(--glass-border)' : 'none', marginBottom: isExpanded ? '1rem' : '0' }}
                onClick={onToggle}
            >
                <div className="card-title" style={{ flex: 1, display: 'flex', alignItems: 'center', marginBottom: 0, fontSize: '1.1rem', gap: '0.5rem' }}>
                    {isExpanded ? <ChevronUp size={18} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={18} style={{ color: 'var(--text-muted)' }} />}
                    {tagInfo && (
                        <span
                            title={tagInfo.label}
                            style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: tagInfo.hex,
                                display: 'inline-block',
                                boxShadow: `0 0 10px ${tagInfo.hex}80`
                            }}
                        ></span>
                    )}
                    {item['OBRA SOCIAL']}
                </div>
                <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }} onClick={(e) => e.stopPropagation()}>
                    <button
                        className="star-btn"
                        title={favorites.includes(item['OBRA SOCIAL']) ? "Quitar de favoritos" : "Añadir a favoritos"}
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(item['OBRA SOCIAL']);
                        }}
                    >
                        <Star
                            size={18}
                            fill={favorites.includes(item['OBRA SOCIAL']) ? "#fbbf24" : "none"}
                            color={favorites.includes(item['OBRA SOCIAL']) ? "#fbbf24" : "var(--text-muted)"}
                            style={{ transition: 'all 0.2s ease' }}
                        />
                    </button>
                    <button
                        className="edit-btn"
                        title="Editar esta ficha"
                        onClick={(e) => {
                            e.stopPropagation();
                            setEditingRow({ index: realIndex, rowData: { ...item } });
                        }}
                    >
                        <Edit3 size={14} />
                    </button>
                    <button
                        className="edit-btn"
                        style={{ color: '#ef4444' }}
                        title="Eliminar obra social"
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteRow(realIndex);
                        }}
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div style={{ paddingTop: '0.5rem' }}>
                            <div className="card-row">
                                <div className="card-label">
                                    {theme === 'house' ? <Syringe size={16} style={{ marginRight: 8, color: 'var(--text-muted)' }} /> : <Activity size={16} style={{ marginRight: 8 }} />}
                                    Validador
                                </div>
                                <div className="card-value">{customLabels[item['VALIDADOR']] || item['VALIDADOR']}</div>
                            </div>

                            <div className="card-row">
                                <div className="card-label"><Info size={16} style={{ marginRight: 8 }} /> Monodroga</div>
                                <div className="card-value">{item['MONODROGA']}</div>
                            </div>

                            <div className="card-row">
                                <div className="card-label"><FileText size={16} style={{ marginRight: 8 }} /> Recetario</div>
                                <div className="card-value">{item['RECETARIO']}</div>
                            </div>

                            {item['DIAS'] && (
                                <div className="card-row">
                                    <div className="card-label"><Calendar size={16} style={{ marginRight: 8 }} /> Días</div>
                                    <div className="card-value">{item['DIAS']}</div>
                                </div>
                            )}

                            {item['MEMBRETE'] && (
                                <div className="card-row">
                                    <div className="card-label"><Bookmark size={16} style={{ marginRight: 8 }} /> Membrete</div>
                                    <div className="card-value">{item['MEMBRETE']}</div>
                                </div>
                            )}

                            {item['DIAGNOSTICO'] && (
                                <div className="card-row">
                                    <div className="card-label"><HeartPulse size={16} style={{ marginRight: 8 }} /> Diagnóstico</div>
                                    <div className="card-value">{item['DIAGNOSTICO']}</div>
                                </div>
                            )}

                            {tagInfo && (
                                <div className="card-row" style={{ marginTop: '0.5rem' }}>
                                    <div className="card-label" style={{ color: tagInfo.hex }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: tagInfo.hex, marginRight: '8px' }}></div>
                                        Estado / Clasificación
                                    </div>
                                    <div className="card-value" style={{ color: tagInfo.hex, fontWeight: 'bold' }}>{tagInfo.label}</div>
                                </div>
                            )}

                            {item['OBSERVACIONES'] && (
                                <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem', fontSize: '0.85rem' }}>
                                    <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Observaciones:</div>
                                    {item['OBSERVACIONES']}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
