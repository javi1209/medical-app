import React, { useState, useEffect, useMemo } from 'react';
import { Info, Activity, FileText, Star, Trash2, Edit3, Calendar, Bookmark, HeartPulse, Syringe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import obrasSocialesData from './data/obrasSociales.json';
import Header from './components/layout/Header';
import FilterBar from './components/filters/FilterBar';
import InsuranceCard from './components/cards/InsuranceCard';
import CamaraCard from './components/cards/CamaraCard';
import EditLabelModal from './components/modals/EditLabelModal';
import EditRowModal from './components/modals/EditRowModal';
import { Toaster, toast } from 'react-hot-toast';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import './index.css';

function App() {
  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem('vademecum_data');
    return savedData ? JSON.parse(savedData) : obrasSocialesData;
  });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [view, setView] = useState('EXCEL'); // 'EXCEL' or 'CAMARA'
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('vademecum_theme');
    return saved ? saved : 'default';
  });

  // Customization state (Labels)
  const [customLabels, setCustomLabels] = useState(() => {
    const saved = localStorage.getItem('vademecum_labels');
    return saved ? JSON.parse(saved) : {};
  });

  const [editingRow, setEditingRow] = useState(null); // { index: number | -1, rowData }
  const [expandedCardItem, setExpandedCardItem] = useState(null);

  // Favorites state
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('vademecum_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [editingValidator, setEditingValidator] = useState(null);

  const [tempLabel, setTempLabel] = useState('');

  // Live News State
  const [newsData, setNewsData] = useState([]);
  const [loadingNews, setLoadingNews] = useState(false);

  useEffect(() => {
    localStorage.setItem('vademecum_labels', JSON.stringify(customLabels));
  }, [customLabels]);

  useEffect(() => {
    localStorage.setItem('vademecum_data', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('vademecum_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (name) => {
    const isFav = favorites.includes(name);
    if (isFav) {
      toast.success("Eliminado de favoritos", { id: `fav-${name}` });
      setFavorites(prev => prev.filter(f => f !== name));
    } else {
      toast.success("Añadido a favoritos", { id: `fav-${name}` });
      setFavorites(prev => [...prev, name]);
    }
  };

  // Apply theme class and persist selection
  useEffect(() => {
    document.body.classList.toggle('house-theme', theme === 'house');
    localStorage.setItem('vademecum_theme', theme);
  }, [theme]);



  // Fetch Live News
  useEffect(() => {
    if (view === 'CAMARA' && newsData.length === 0) {
      setLoadingNews(true);
      fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.camaracba.org.ar/category/obras-sociales-novedades/feed/')
        .then(res => res.json())
        .then(data => {
          if (data.status === 'ok') {
            setNewsData(data.items);
          }
        })
        .catch(console.error)
        .finally(() => setLoadingNews(false));
    }
  }, [view, newsData.length]);

  const filteredData = useMemo(() => {
    if (view === 'EXCEL') {
      let filtered = data.filter(item => {
        const matchesSearch = Object.values(item).some(val =>
          String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );
        const isFav = favorites.includes(item['OBRA SOCIAL']);
        const matchesFilter = activeFilter === 'ALL' ||
          (activeFilter === 'FAVORITOS' && isFav) ||
          item['VALIDADOR'] === activeFilter;
        return matchesSearch && matchesFilter;
      });

      // Sort favorites to the top
      filtered.sort((a, b) => {
        const aFav = favorites.includes(a['OBRA SOCIAL']);
        const bFav = favorites.includes(b['OBRA SOCIAL']);
        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;
        return 0; // Maintain Excel order for the rest
      });
      return filtered;
    } else {
      return newsData.filter(item =>
        item.title && item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  }, [data, searchTerm, activeFilter, view, favorites, newsData]);

  const validators = useMemo(() => {
    const v = new Set(data.map(item => item['VALIDADOR']).filter(Boolean));
    return ['ALL', 'FAVORITOS', ...Array.from(v)];
  }, [data]);

  const saveLabelChange = () => {
    setCustomLabels(prev => ({
      ...prev,
      [editingValidator]: tempLabel
    }));
    setEditingValidator(null);
    toast.success("Etiqueta actualizada");
  };

  const saveRowChange = () => {
    const { index, rowData } = editingRow;
    const newData = [...data];
    if (index === -1) {
      // Adding new row
      newData.unshift(rowData); // Add to the beginning
      toast.success("Ficha añadida exitosamente");
    } else {
      // Updating existing row
      newData[index] = rowData;
      toast.success("Ficha actualizada exitosamente");
    }
    setData(newData);
    setEditingRow(null);
  };

  const deleteRow = (index) => {
    if (confirm("¿Seguro que quieres eliminar esta Obra Social?")) {
      const newData = [...data];
      const obra = newData[index];
      newData.splice(index, 1);
      setData(newData);

      // Remove from favorites if it was there
      if (favorites.includes(obra['OBRA SOCIAL'])) {
        toggleFavorite(obra['OBRA SOCIAL']);
      }
      toast.success("Obra social eliminada");
    }
  };

  const resetLabels = () => {
    if (confirm("¿Seguro que quieres restablecer todos los nombres originales?")) {
      setCustomLabels({});
      localStorage.removeItem('vademecum_labels');
      toast.success("Nombres originales restablecidos");
    }
  };

  const resetManualEdits = () => {
    if (confirm("¿Seguro que quieres borrar todos los cambios manuales y nuevas entidades? Volverás a la base de datos original.")) {
      localStorage.removeItem('vademecum_data');
      setData([...obrasSocialesData]);
      toast.success("Datos originales restablecidos");
    }
  };

  const exportToExcel = () => {
    // We export the entire 'data' array so the user has a backup of everything
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Obras Sociales");

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8' });

    saveAs(blob, 'vademecum_datos.xlsx');
    toast.success("Exportado a Excel correctamente");
  };

  return (
    <div className="app-container">
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--card-bg)',
            color: 'var(--text)',
            border: '1px solid var(--glass-border)',
            backdropFilter: 'blur(10px)',
          }
        }}
      />
      {/* Dr. House Background Texture */}
      {theme === 'house' && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'radial-gradient(circle at 50% 0%, #1f1f1f 0%, #000000 100%)',
          zIndex: -1,
          opacity: 0.8
        }}>
          {/* Subtle grid/diagnostic board lines */}
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
        </div>
      )}

      <Header
        theme={theme}
        setTheme={setTheme}
        view={view}
        setView={setView}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {view === 'EXCEL' && data.length > 0 && (
        <FilterBar
          validators={validators}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          customLabels={customLabels}
          setEditingValidator={setEditingValidator}
          setTempLabel={setTempLabel}
          setEditingRow={setEditingRow}
          resetLabels={resetLabels}
          resetManualEdits={resetManualEdits}
          exportToExcel={exportToExcel}
        />
      )}

      {/* Validator Edit Modal */}
      <AnimatePresence>
        {editingValidator && (
          <EditLabelModal
            editingValidator={editingValidator}
            setEditingValidator={setEditingValidator}
            tempLabel={tempLabel}
            setTempLabel={setTempLabel}
            saveLabelChange={saveLabelChange}
          />
        )}
      </AnimatePresence>

      {/* Row Edit/Add Modal */}
      <AnimatePresence>
        {editingRow && (
          <EditRowModal
            editingRow={editingRow}
            setEditingRow={setEditingRow}
            saveRowChange={saveRowChange}
            validators={validators.filter(v => v !== 'ALL' && v !== 'FAVORITOS')}
            customLabels={customLabels}
          />
        )}
      </AnimatePresence>

      {loading || (view === 'CAMARA' && loadingNews) ? (
        <div className="empty-state">
          {theme === 'house' ? 'Running diagnostics...' : 'Procesando datos...'}
        </div>
      ) : (
        <div className="data-grid">
          <AnimatePresence>
            {filteredData.map((item, index) => {
              // Find real index in the original data array for persistence
              const realIndex = data.indexOf(item);

              return view === 'EXCEL' ? (
                <InsuranceCard
                  key={realIndex !== -1 ? realIndex : index}
                  item={item}
                  realIndex={realIndex}
                  theme={theme}
                  favorites={favorites}
                  customLabels={customLabels}
                  toggleFavorite={toggleFavorite}
                  setEditingRow={setEditingRow}
                  deleteRow={deleteRow}
                  isExpanded={expandedCardItem === item}
                  onToggle={() => setExpandedCardItem(expandedCardItem === item ? null : item)}
                />
              ) : (
                <CamaraCard
                  key={index}
                  item={item}
                />
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {filteredData.length === 0 && (
        <div className="empty-state">
          No se encontraron resultados para "{searchTerm}"
        </div>
      )}
    </div>
  );
}

export default App;
