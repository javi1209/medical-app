import React from 'react';
import { motion } from 'framer-motion';

export default function EditLabelModal({
    editingValidator,
    setEditingValidator,
    tempLabel,
    setTempLabel,
    saveLabelChange,
}) {
    return (
        <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                className="glass-card modal-content"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
            >
                <h3>Editar Etiqueta</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
                    Original: {editingValidator}
                </p>

                <div className="form-group">
                    <label className="form-label">Nuevo Nombre</label>
                    <input
                        type="text"
                        className="form-input"
                        value={tempLabel}
                        onChange={(e) => setTempLabel(e.target.value)}
                        autoFocus
                    />
                </div>

                <div className="btn-group">
                    <button className="secondary-btn" onClick={() => setEditingValidator(null)}>Cancelar</button>
                    <button className="primary-btn" onClick={saveLabelChange}>Guardar</button>
                </div>
            </motion.div>
        </motion.div>
    );
}
