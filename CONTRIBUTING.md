# Guía de contribución

¡Gracias por tu interés en contribuir a **START ERP**! Esta guía resume el flujo de trabajo y las convenciones del proyecto.

## Requisitos

- Node.js ≥ 18 y npm
- Familiaridad con React + TypeScript

## Puesta en marcha

```bash
npm install
cp .env.example .env
npm run dev
```

## Flujo de trabajo

1. Crea una rama a partir de `main`:
   ```bash
   git checkout -b feat/nombre-descriptivo
   ```
2. Realiza tus cambios siguiendo las convenciones de abajo.
3. Verifica que el proyecto compila y pasa el linter:
   ```bash
   npm run build
   npm run lint
   ```
4. Abre un Pull Request describiendo el cambio y su motivación.

## Convenciones

### Estructura
- Cada **dominio de negocio** vive en `src/modules/<modulo>/` y es autocontenido (`pages`, `components`, `store`, `types`, `mocks`).
- Los componentes **reutilizables y agnósticos de dominio** van en `src/shared/`.
- Usa el alias `@/` para imports absolutos (`@/shared/...`, `@/utils/...`).

### Código
- TypeScript estricto: evita `any`; prefiere tipos de dominio explícitos.
- Mantén los componentes pequeños y enfocados; extrae lógica reutilizable a `utils/` o a hooks.
- El estado de cada módulo se gestiona con su propio store de Zustand.

### Commits
Se recomienda [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: agrega filtro por zona en el dashboard
fix: corrige cálculo de días hasta próxima entrega
refactor: extrae lógica de tarifas a util
docs: actualiza README
```

## Reportar incidencias

Abre un *issue* describiendo el problema, los pasos para reproducirlo y el comportamiento esperado.
