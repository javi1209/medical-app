import React from 'react';
import { motion } from 'framer-motion';

export default function EditRowModal({
    editingRow,
    setEditingRow,
    saveRowChange,
    validators,
    customLabels
}) {
    const colorOptions = [
        { value: '', label: 'Ninguna', color: 'transparent' },
        { value: 'green', label: '🟢 Trámite Simple', color: '#10b981' },
        { value: 'yellow', label: '🟡 Requiere Autorización', color: '#fbbf24' },
        { value: 'red', label: '🔴 Alta Complejidad / Auditoría', color: '#ef4444' },
        { value: 'blue', label: '🔵 PAMI / Oficial', color: '#3b82f6' },
        { value: 'purple', label: '🟣 Pagos Atrasados', color: '#a855f7' },
        { value: 'gray', label: '⚪ Suspendida / Alerta', color: '#9ca3af' }
    ];

    return (
        <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 1100 }}
        >
            <motion.div
                className="glass-card modal-content"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
            >
                <h3>{editingRow.index === -1 ? 'Añadir Nueva Obra Social' : 'Editar Ficha'}</h3>

                <div className="form-group">
                    <label className="form-label">Obra Social (Nombre)</label>
                    <input
                        type="text"
                        className="form-input"
                        value={editingRow.rowData['OBRA SOCIAL'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'OBRA SOCIAL': e.target.value } })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Validador</label>
                    <input
                        type="text"
                        list="validators-list"
                        className="form-input"
                        placeholder="Empezar a escribir o elegir de la lista..."
                        value={editingRow.rowData['VALIDADOR'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'VALIDADOR': e.target.value } })}
                    />
                    <datalist id="validators-list">
                        {validators?.map(v => (
                            <option key={v} value={v}>
                                {customLabels?.[v] || v}
                            </option>
                        ))}
                    </datalist>
                </div>

                <div className="form-group">
                    <label className="form-label">Monodroga</label>
                    <input
                        type="text"
                        className="form-input"
                        value={editingRow.rowData['MONODROGA'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'MONODROGA': e.target.value } })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Recetario</label>
                    <input
                        type="text"
                        className="form-input"
                        value={editingRow.rowData['RECETARIO'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'RECETARIO': e.target.value } })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Días</label>
                    <input
                        type="text"
                        className="form-input"
                        value={editingRow.rowData['DIAS'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'DIAS': e.target.value } })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Membrete</label>
                    <input
                        type="text"
                        className="form-input"
                        value={editingRow.rowData['MEMBRETE'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'MEMBRETE': e.target.value } })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Diagnóstico</label>
                    <input
                        type="text"
                        className="form-input"
                        value={editingRow.rowData['DIAGNOSTICO'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'DIAGNOSTICO': e.target.value } })}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Etiqueta de Color (Opcional)</label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {colorOptions.map(opt => (
                            <button
                                key={opt.value}
                                title={opt.label}
                                style={{
                                    padding: '0.4rem 0.8rem',
                                    borderRadius: '2rem',
                                    border: editingRow.rowData['ETIQUETA_COLOR'] === opt.value ? `2px solid ${opt.color || 'var(--text)'}` : '1px solid var(--glass-border)',
                                    background: editingRow.rowData['ETIQUETA_COLOR'] === opt.value ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    color: 'var(--text)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.3rem',
                                    fontSize: '0.8rem'
                                }}
                                onClick={() => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'ETIQUETA_COLOR': opt.value } })}
                            >
                                {opt.value !== '' && <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: opt.color, display: 'inline-block' }}></span>}
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Observaciones</label>
                    <textarea
                        className="form-input"
                        style={{ minHeight: '100px', resize: 'vertical' }}
                        value={editingRow.rowData['OBSERVACIONES'] || ''}
                        onChange={(e) => setEditingRow({ ...editingRow, rowData: { ...editingRow.rowData, 'OBSERVACIONES': e.target.value } })}
                    />
                </div>

                <div className="btn-group">
                    <button className="secondary-btn" onClick={() => setEditingRow(null)}>Cancelar</button>
                    <button className="primary-btn" onClick={saveRowChange}>
                        {editingRow.index === -1 ? 'Crear' : 'Guardar Cambios'}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}
