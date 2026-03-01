import React from 'react';
import { Info, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CamaraCard({ item }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="glass-card insurance-card"
            onClick={() => window.open(item.link || item.url, '_blank')}
            style={{ cursor: 'pointer', position: 'relative' }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="card-title" style={{ flex: 1 }}>{item.title}</div>
            </div>

            <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                    <Calendar size={14} style={{ marginRight: 4 }} />
                    {new Date(item.pubDate).toLocaleDateString('es-AR', {
                        year: 'numeric', month: 'long', day: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                    })}
                </div>

                <div
                    style={{ fontSize: '0.9rem', color: 'var(--text)', marginBottom: '1.5rem', lineHeight: '1.5' }}
                >
                    {item.description ? item.description.replace(/<[^>]+>/g, '').substring(0, 150) + '...' : ''}
                </div>

                <div style={{ color: 'var(--accent)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', fontWeight: 'bold' }}>
                    <Info size={16} style={{ marginRight: 8 }} /> Leer Artículo Completo
                </div>
            </div>
        </motion.div>
    );
}
