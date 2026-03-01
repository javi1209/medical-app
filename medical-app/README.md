# Vademécum Social 🏥

Una aplicación web moderna, rápida y premium diseñada para organizar, buscar y gestionar datos de coberturas médicas, obras sociales y vademécums con persistencia inteligente.

![Vista previa](https://raw.githubusercontent.com/lucide-react/lucide/main/icons/activity.svg)

## ✨ Características Principales

### 📊 Gestión Avanzada de Obras Sociales (CRUD)
- **Base de Datos Integrada**: Funciona de forma instantánea sin necesidad de subir archivos manuales.
- **Creación y Edición Libre**: Agrega, edita y elimina Obras Sociales libremente; la app siempre recordará tus cambios a nivel local.
- **Campos Detallados**: Incluye campos clave para facturación como *Validador*, *Monodroga*, *Recetario*, *Días*, *Membrete*, y *Diagnóstico*.
- **Exportación Automática**: Un botón que permite exportar toda tu base de datos actual (con tus ediciones y agregados) de nuevo a un archivo `.xlsx`.

### ⚡ Navegación y Filtrado Dinámico
- **Búsqueda Ultra-rápida**: Filtra instantáneamente por cualquier campo (Obra Social, Droga, Validador, Recetario) mientras escribes.
- **Filtros por Validador Desplegables**: Un menú moderno y pulcro en forma de lista para enfocarte solo en las validaciones que necesitas.
- **Expansión Inteligente (Acordeón)**: Cada Obra Social se presenta como un botón condensado que, al tocarlo, solo despliega su propia información sin abrumar visualmente.

### ⚙️ Personalización y Persistencia (Local Storage)
- **Sistema de Favoritos (★)**: Ancla tus obras sociales más consultadas a la parte superior de la lista con un solo clic.
- **Edición de Etiquetas de Validadores**: Renombra las categorías de validación para adaptarlas a tu lenguaje o flujo de trabajo.
- **Recuerdos a Largo Plazo**: Tus datos editados, etiquetas, tema elegido y favoritos permanecen guardados en el navegador.

### 🌐 Integración en Vivo: Cámara de Farmacias
- **Feed RSS en Tiempo Real**: Pestaña dedicada para recibir novedades y suspensiones directamente de la API de la Cámara de Farmacias de Córdoba.
- **Lectura Instantánea**: Acceso a la publicación con un solo click sin necesidad de abandonar la aplicación.

### 🎨 Interfaz de Usuario Premium & Accesibilidad
- **Arquitectura Limpia y Modular**: Componentes separados para Header, Tarjetas, Modales y Filtros.
- **Diseño Glassmorphism**: Estética moderna con efectos de cristal esmerilado, desenfoques y sombras agradables a la vista.
- **Notificaciones Flotantes (Toasts)**: Confirmaciones visuales interactivas y coloridas cuando se realizan acciones críticas en la base de datos.
- **Micro-Animaciones**: Transiciones fluidas impulsadas por `Framer Motion`.
- **Modo Dr. House Inmersivo**: Tema adicional inspiracional con temática médica oscura.

## 🚀 Tecnologías Utilizadas

- **Frontend**: [React.js](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Estilos**: Vanilla CSS (Variables modernas, Glassmorphism, CSS Grid & Flexbox)
- **Componentes Periféricos**: 
  - [Lucide React](https://lucide.dev/) (Iconografía)
  - [Framer Motion](https://www.framer.com/motion/) (Animaciones Layout y SVG)
  - [React Hot Toast](https://react-hot-toast.com/) (Notificaciones PUSH integradas)
- **Manejo de Datos & DOM**: 
  - [XLSX (SheetJS)](https://sheetjs.com/) y [File-Saver](https://github.com/eligrey/FileSaver.js) (Para la exportación Excel)

## 🛠️ Instalación y Uso

1. **Requisitos**: Tener instalado [Node.js](https://nodejs.org/).
2. **Instalar Dependencias**:
   ```bash
   npm install
   ```
3. **Iniciar Servidor de Desarrollo**:
   ```bash
   npm run dev
   ```
4. **Abrir en Navegador**: Ve a [http://localhost:5173](http://localhost:5173).

## 📂 Estructura del Proyecto

```text
src/
├── components/                # Arquitectura Modular
│   ├── cards/                 # Tarjetas individuales (InsuranceCard, CamaraCard)
│   ├── filters/               # Barra y lógica de filtrado (FilterBar)
│   ├── layout/                # Navegaciones y encabazados (Header)
│   └── modals/                # Ventanas emergentes nativas (EditRowModal, EditLabelModal)
├── data/
│   └── obrasSociales.json     # Base de datos pre-cargada del sistema
├── App.jsx                    # Cerebro de la aplicación (Manejo de estados y vistas)
├── index.css                  # Sistema de diseño de tokens globales
└── main.jsx                   # Punto de entrada primario
```

---
Desarrollado para transformar y acelerar drásticamente tu flujo de facturación, consultas farmacéuticas y control de obras sociales. 👨‍⚕️💊
