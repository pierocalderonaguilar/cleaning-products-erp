# START ERP — Sistema de Gestión para Distribución de Productos de Limpieza

> ERP web modular para empresas distribuidoras de productos de limpieza. Centraliza la operación comercial y logística —clientes, CRM, ventas, pedidos, productos, inventario, logística y flota de conductores— en un panel ejecutivo con inteligencia de negocio en tiempo real.

Aplicación **Single Page Application** construida con **React 19 + TypeScript + Vite**, arquitectura **feature-based (modular)**, gestión de estado con **Zustand** y una capa de UI propia inspirada en el sistema de diseño de shadcn/ui sobre **Tailwind CSS**.

---

## 🎯 Problema que resuelve

Las distribuidoras de productos de limpieza operan con información dispersa: pedidos en hojas de cálculo, seguimiento comercial en el correo y logística coordinada por teléfono. Esto genera falta de visibilidad sobre la rentabilidad, retrasos en entregas y pérdida de oportunidades comerciales.

**START ERP** unifica todo el ciclo de negocio en una sola interfaz:

- Visión ejecutiva consolidada (ventas, logística, satisfacción y rendimiento por zona).
- Gestión de la relación con el cliente (pipeline comercial, evaluación crediticia, segmentación e historial 360°).
- Trazabilidad de pedidos, inventario y entregas con asignación de conductores.

---

## ✨ Funcionalidades

| Módulo | Descripción |
|--------|-------------|
| **Dashboard Ejecutivo** | KPIs, gráficos de ventas por mes y zona, rankings, alertas críticas, satisfacción del cliente y rendimiento de conductores, con filtros por período/zona/vendedor/conductor y exportación de reporte. |
| **Clientes** | CRUD completo (listado, alta, edición, detalle), estadísticas, búsqueda y categorización (Premium / Regular / Mayorista). |
| **CRM** | Pipeline de oportunidades por etapa, panel de actividades, evaluación y onboarding de clientes, segmentación dinámica, tarifas/listas de precio e historial 360°. |
| **Ventas** | Cotizaciones, pedidos, ventas recurrentes, facturación, comisiones y flujo de aprobaciones. |
| **Pedidos** | Listado, alta y detalle de pedidos con estados de negocio. |
| **Productos** | Catálogo con estadísticas y estados de stock. |
| **Inventario** | Control de existencias y movimientos. |
| **Logística** | Seguimiento de entregas, rutas, estados logísticos y asignación de conductores. |
| **Conductores** | Gestión de la flota y disponibilidad. |
| **Reportes / Configuración** | Secciones preparadas para evolución del producto. |

> ℹ️ **Nota de transparencia:** la aplicación funciona actualmente sobre una **capa de datos simulada** (mocks con latencia asíncrona dentro de cada store de Zustand). La estructura está diseñada para sustituir esos mocks por llamadas HTTP reales sin tocar la capa de presentación.

---

## 🛠️ Tecnologías

**Core**
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (bundler y dev server)

**Estado y enrutado**
- [Zustand](https://zustand-demo.pmnd.rs/) — gestión de estado por módulo, con persistencia (`persist`) para preferencias de UI
- [React Router 7](https://reactrouter.com/) — enrutado con `createBrowserRouter`, rutas anidadas y *lazy loading*

**UI / Estilos**
- [Tailwind CSS](https://tailwindcss.com/) + `tailwindcss-animate`
- Sistema de componentes propio al estilo [shadcn/ui](https://ui.shadcn.com/) (`components.json`, variables CSS, tema claro/oscuro)
- [lucide-react](https://lucide.dev/) — iconografía
- `clsx` + `tailwind-merge` — composición de clases (`cn`)

**Tooling**
- ESLint (config plana) + `typescript-eslint`
- Docker (build multi-stage servido con Nginx)

---

## 🏗️ Arquitectura

El proyecto adopta una **arquitectura feature-based (modular)**, donde cada dominio de negocio es autocontenido (sus páginas, componentes, store, tipos y mocks viven juntos). Este enfoque escala mejor que una organización plana por tipo de archivo, reduce el acoplamiento entre dominios y facilita el trabajo en paralelo.

```
Punto de entrada (main.tsx)
        │
        ▼
   App.tsx  ──>  AppRoutes (React Router + lazy loading)
        │
        ├── MainLayout  (Sidebar + Topbar)  ──>  Módulos de negocio
        └── AuthLayout                       ──>  Autenticación

Cada módulo:  pages → components → store (Zustand) → types → mocks
Capa compartida (src/shared):  componentes de UI reutilizables (tablas, formularios, feedback, KPIs)
```

**Principios aplicados**
- **Separación por dominio** (`src/modules/*`) frente a infraestructura compartida (`src/shared/*`).
- **Estado encapsulado por módulo** con Zustand; el store de UI global se persiste en `localStorage`.
- **Code splitting** por ruta mediante `React.lazy` + `Suspense`.
- **Alias de importación** `@/` para imports absolutos y legibles.
- **Tipado estricto** (sin `noUnusedLocals`/`noUnusedParameters` permitidos), tipos de dominio explícitos por módulo.

---

## 📁 Estructura de carpetas

```
ERP_PRODUCTOS_LIMPIEZA/
├── public/                     # Assets estáticos (favicon, íconos)
├── src/
│   ├── assets/                 # Imágenes del bundle
│   ├── components/             # Sidebar y Topbar (chrome de la app)
│   ├── constants/              # Rutas, paths, ítems de sidebar, estados
│   ├── layouts/                # MainLayout y AuthLayout
│   ├── modules/                # 🧩 Dominios de negocio (feature-based)
│   │   ├── dashboard/          #    pages · components · widgets · charts · store · services
│   │   ├── clients/            #    pages · components · store · types · mocks
│   │   ├── crm/
│   │   ├── ventas/
│   │   ├── orders/
│   │   ├── products/
│   │   ├── inventory/
│   │   ├── logistics/
│   │   └── drivers/
│   ├── routes/                 # Definición central de rutas (AppRoutes)
│   ├── shared/                 # 🔁 Componentes de UI reutilizables
│   │   └── components/         #    data · forms · feedback · visuals · overlay · layout
│   ├── store/                  # Store global de UI (sidebar, tema, toasts)
│   ├── types/                  # Tipos transversales y enums de dominio
│   ├── utils/                  # Helpers (cn, fechas, moneda, formatters, logger, storage)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css               # Tailwind + variables de tema
├── Dockerfile
├── tailwind.config.js
├── tsconfig.*.json
├── vite.config.ts
└── package.json
```

---

## 🚀 Instalación

**Requisitos:** Node.js ≥ 18 y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/<usuario>/ERP_PRODUCTOS_LIMPIEZA.git
cd ERP_PRODUCTOS_LIMPIEZA

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env

# 4. Levantar el entorno de desarrollo
npm run dev
```

La aplicación quedará disponible en `http://localhost:5173`.

---

## 🔐 Variables de entorno

Definidas en `.env.example`. Copia el archivo a `.env` antes de ejecutar.

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_API_URL` | URL base de la API (reservada para la futura integración HTTP) | `http://localhost:3000/api` |
| `VITE_API_TIMEOUT` | Timeout de peticiones en ms | `30000` |
| `VITE_APP_NAME` | Nombre de la aplicación | `START_ERP` |
| `VITE_APP_ENV` | Entorno de ejecución | `development` |
| `VITE_ENABLE_LOGS` | Habilita el logger interno | `true` |
| `VITE_ENABLE_MOCKS` | Activa la capa de datos simulada | `true` |

---

## 🐳 Docker

El proyecto incluye un build **multi-stage** que compila la SPA y la sirve con **Nginx**.

```bash
# Construir la imagen
docker build -t start-erp .

# Ejecutar el contenedor (app en http://localhost:8080)
docker run -p 8080:80 start-erp
```

---

## 📜 Scripts disponibles

| Script | Acción |
|--------|--------|
| `npm run dev` | Servidor de desarrollo con HMR (Vite). |
| `npm run build` | Type-check (`tsc -b`) + build de producción optimizado. |
| `npm run preview` | Sirve localmente el build de producción. |
| `npm run lint` | Análisis estático con ESLint. |

---

## 🖼️ Capturas de pantalla

> _Sección preparada para añadir capturas. Coloca las imágenes en `docs/screenshots/` y enlázalas aquí._

| Panel Ejecutivo | CRM — Pipeline |
|-----------------|----------------|
| _`docs/screenshots/dashboard.png`_ | _`docs/screenshots/crm.png`_ |

| Clientes | Logística |
|----------|-----------|
| _`docs/screenshots/clientes.png`_ | _`docs/screenshots/logistica.png`_ |

---

## ☁️ Despliegue

Al ser una SPA estática, el resultado de `npm run build` (carpeta `dist/`) puede desplegarse en cualquier hosting de estáticos o CDN:

- **Vercel / Netlify:** importar el repositorio; comando de build `npm run build`, directorio de salida `dist`.
- **Contenedores / VPS:** usar la imagen Docker incluida (Nginx) detrás del proxy/balanceador correspondiente.
- **Nota SPA:** configurar el *fallback* de rutas a `index.html` para que el enrutado del cliente funcione en recargas profundas.

---

## 🧭 Mejoras futuras

- Conectar los stores a una API real reemplazando la capa de mocks (la `VITE_API_URL` ya está prevista).
- Implementar autenticación real (la ruta `/auth/login` está preparada como placeholder).
- Completar los módulos de **Reportes** y **Configuración**.
- Añadir suite de pruebas (Vitest + React Testing Library) y CI.
- Refactorizar cálculos basados en `Date.now()`/`Math.random()` fuera del render (pureza de componentes) y eliminar los `any` residuales.
- Internacionalización (i18n) y modo oscuro completo en todas las vistas.

---

## 🎓 Aprendizajes y competencias demostradas

- **Arquitectura frontend escalable:** organización feature-based con separación clara entre dominios de negocio e infraestructura de UI compartida.
- **React moderno:** hooks, `React.lazy` + `Suspense`, *error boundaries*, componentes memoizados y composición.
- **TypeScript aplicado:** tipos de dominio, *union types*, genéricos (`DataTable<T>`), enums y tipado estricto.
- **Gestión de estado:** múltiples stores Zustand desacoplados, derivación de estadísticas y persistencia selectiva.
- **UI/UX:** sistema de diseño consistente con Tailwind, tema con variables CSS, estados de carga (*skeletons*), *empty states*, *toasts* y microinteracciones.
- **Consumo de datos asíncrono:** flujos `async` con manejo de carga y error, listos para integrar un backend real.
- **Tooling y entrega:** Vite, ESLint, alias de imports, *code splitting* y empaquetado en Docker con Nginx.
- **Buenas prácticas:** eliminación de código muerto, build reproducible y type-check verde.

---

## 👤 Autor

**Piero Calderón Aguilar**
Ingeniero de Sistemas

---

## 📄 Licencia

Distribuido bajo licencia **MIT**. Consulta el archivo [`LICENSE`](./LICENSE).
