# APROS To Do List

Aplicación de gestión de tareas desarrollada con React, TypeScript y Tailwind CSS.

## Funcionalidades

- Agregar tareas
- Marcar tareas como completadas
- Eliminar tareas
- Visualizar cantidad total de tareas y completadas

## Tecnologías

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)

## Requisitos previos

- Node.js 18 o superior
- Yarn

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/apros-todo.git
cd apros-todo
```

### 2. Instalar dependencias

```bash
yarn
```

### 3. Iniciar el servidor de desarrollo

```bash
yarn dev
```

Abrí el navegador en `http://localhost:5173`

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `yarn dev` | Inicia el servidor de desarrollo |
| `yarn build` | Genera la build de producción |
| `yarn preview` | Previsualiza la build de producción |

## Estructura del proyecto

```
apros-todo/
├── src/
│   ├── App.tsx        ← componente principal con toda la lógica
│   ├── main.tsx       ← punto de entrada
│   └── index.css      ← estilos globales con Tailwind
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```