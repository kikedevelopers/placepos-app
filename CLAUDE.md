# CLAUDE.md

Guía para Claude Code (claude.ai/code) cuando trabaje en este repositorio.

## Overview

**pos_app** es una app de Punto de Venta **solo informativa** construida con Expo SDK 54 + React Native 0.81 + Expo Router + NativeWind v4. Se conecta vía HTTP a un backend externo para consultar ventas, clientes, inventario y demás datos del negocio en tiempo real. **No hay base de datos local ni lógica de escritura compleja**: la app consulta, no opera.

La línea de diseño, la estructura modular y las reglas de código siguen el proyecto hermano `placepos` (`/Volumes/KiKe 1/development/placepos`).

## Commands

```bash
npm run start         # Inicia el dev server de Expo
npm run ios           # Inicia en iOS Simulator
npm run android       # Inicia en Android Emulator
npm run web           # Inicia en navegador web
npm run lint          # ESLint (expo lint)
npm run typecheck     # tsc --noEmit
```

> El proyecto usa **npm** (hay `package-lock.json`). No hay test runner configurado.

## Arquitectura

### Estructura de carpetas

```
pos_app/
├── app/                          # Expo Router (file-based routing)
│   ├── _layout.tsx               # Root layout: providers + AuthGate
│   ├── index.tsx                 # Redirect a /(auth)/login
│   ├── (auth)/                   # Grupo de rutas no autenticadas
│   │   ├── _layout.tsx
│   │   └── login.tsx             # Re-export de @/modules/Authentication/pages/Login
│   └── (app)/                    # Grupo de rutas autenticadas
│       ├── _layout.tsx
│       └── index.tsx             # Re-export del Dashboard
│
└── src/
    ├── api/
    │   ├── config.ts             # Singleton de Axios con interceptors (JWT + 401 handler)
    │   ├── queryClient.ts        # React Query client
    │   ├── secure-store/         # Wrapper de expo-secure-store (token)
    │   └── requests/             # Endpoints por dominio
    │       └── <entity>/
    │           ├── index.ts      # Funciones HTTP
    │           └── types.ts      # DTOs y respuestas
    ├── components/               # UI primitivos globales (Button, Input, Label, ...)
    ├── constants/                # env, queryKeys globales, enums
    ├── hooks/                    # Hooks globales reutilizables
    ├── modules/                  # Features autocontenidos por dominio
    │   └── <Feature>/
    │       ├── pages/<Page>/
    │       │   ├── index.tsx     # Vista
    │       │   ├── components/   # Componentes locales al page
    │       │   ├── hooks/        # Hooks locales (forms, mutations, queries)
    │       │   └── schemas/      # Schemas zod
    │       └── store/            # Zustand store del módulo (si aplica)
    ├── providers/                # AppProviders (QueryClient, SafeArea), AuthGate
    ├── store/                    # Zustand stores globales (useAuthStore)
    ├── styles/global.css         # Variables CSS de Tailwind (tema claro/oscuro)
    ├── types/                    # Tipos compartidos
    └── utils/                    # Helpers de formato, validación, cálculo
```

### Patrón de rutas

Las rutas en `app/` son **delgadas**: solo registran la ruta y re-exportan el componente del módulo. Toda la lógica vive en `src/modules/`. Esto preserva la arquitectura modular y aprovecha el file-based routing de Expo Router.

```tsx
// app/(auth)/login.tsx
export { default } from '@/modules/Authentication/pages/Login'
```

### Comunicación con el backend

Toda la data del negocio se consume por HTTP a través de la instancia singleton en `src/api/config.ts`. El interceptor inyecta el JWT del SecureStore en cada request. El interceptor de response captura 401 (excepto en endpoints de auth) y limpia el token.

**Storage del token:** `expo-secure-store` vía `src/api/secure-store/index.ts`. Nunca acceder a SecureStore directamente desde fuera de ese wrapper.

### State management

- **Zustand** para estado de cliente (auth, UI, selección actual).
- **React Query** para estado de servidor con caché (`refetchOnWindowFocus: false`, `retry: 1`, `staleTime: 30s`).
- **React Context** solo si un módulo necesita estado compartido entre varias pantallas hijas.

### Forms

`react-hook-form` + `zod` con `zodResolver`. El schema vive en `modules/<Feature>/pages/<Page>/schemas/`. Para inputs nativos usar `Controller` (no `register`).

### Estilos

NativeWind v4 con Tailwind. Los tokens de color se definen como variables CSS RGB en `src/styles/global.css` y se exponen en `tailwind.config.js` con `rgb(var(--color-X) / <alpha-value>)`. **Nunca hardcodear hex** — usar siempre las clases tematizadas (`bg-primary`, `text-foreground`, `border-border`, etc.).

Para iconos usar `lucide-react-native` (en RN se pasa color como prop, no className).

## Authentication

- El backend espera `POST /auth/user` con `{ username, password }` y devuelve `{ success, payload: { access_token, user } }`.
- El token se persiste en SecureStore (`pos_app.auth_token`).
- `AuthGate` (en `src/providers/AuthGate.tsx`) hidrata el token al arrancar y redirige entre `(auth)` y `(app)` según el estado.
- Errores típicos manejados: `USER_NOT_FOUND`, `INVALID_PASSWORD`, `LOGIN_DISABLED`.

## Patrón de módulo (cuando agregues un dominio nuevo)

Replicar 1:1 la estructura del módulo `Authentication`. Para un módulo de listado/detalle (ej. `Customers`, `Sales`, `Inventory`):

```
src/modules/<Module>/
  pages/
    List/
      index.tsx
      hooks/use<Entities>.ts          # useQuery del listado
      hooks/use<Entities>Filters.ts   # filtros, búsqueda, ordenamiento
      components/<Entity>Card.tsx
    Detail/
      index.tsx
      hooks/use<Entity>.ts            # useQuery por id
  constants/queryKeys.ts              # QUERY_KEYS del módulo
  store/use<Module>Store.ts           # Zustand del módulo (si aplica)
```

Las funciones HTTP se agregan en `src/api/requests/<entity>/` con su `types.ts`. Los `QUERY_KEYS` se definen en `constants/queryKeys.ts` del módulo y se usan tanto en `useQuery` como en invalidaciones.

## Code Standards

- **No `any` en TypeScript.** Todos los tipos deben usar `type` o `interface`.
- **Funciones máximo ~20-30 líneas.** Máximo 3 argumentos; si necesitas más, usa un objeto de configuración.
- **Componentes máximo ~100-150 líneas.** Si crece, separa en subcomponentes o extrae lógica a hooks.
- **No business logic en `components/`.** La lógica vive en hooks o utils.
- **No instalar librerías nuevas sin preguntar primero.**
- **No renombrar ni reestructurar archivos sin autorización explícita.**
- **Comentar solo el "porqué"**, no el "qué". El código se explica solo.
- **Imports con alias `@/`** (resuelve a `src/`). No usar rutas relativas profundas.

## Diseño (Emil Design Engineering)

El skill `emil-design-eng` (`/.claude/skills/emil-design-eng/SKILL.md`) está disponible para revisiones de UI/animaciones. Reglas que aplican siempre:

- Las animaciones de UI van bajo 300ms y usan `ease-out` (nunca `ease-in`).
- Botones con feedback al presionar: en RN usar `Pressable` con `active:opacity-80` o `active:scale-[0.97]` (NativeWind soporta `active:`).
- Nunca animar desde `scale(0)`; empezar desde `0.95` con `opacity: 0`.
- Respetar `prefers-reduced-motion` con `useReducedMotion()` de Reanimated.
- Solo animar `transform` y `opacity` (corren en el UI thread con Reanimated).

## Revisión obligatoria con subagente

Después de cualquier implementación o ajuste no trivial — antes de declarar la tarea completada — lanzar el agente `react-frontend-expert` (o `fullstack-reviewer` si toca múltiples capas) para auditar. El subagente NO escribe código; solo audita y devuelve hallazgos priorizados (BLOQUEANTE / IMPORTANTE / MENOR). Una tarea no se considera completa hasta que la lista de bloqueantes esté vacía.

NO aplica para: cambios cosméticos puros, renombres locales, typos.

## Commits

Mensajes en **español**, generales, concisos (~72 caracteres). Stagear con `git add .` salvo que el usuario indique lo contrario.

## Notas Expo SDK 54

- Requiere React Native 0.81 y React 19.1.
- `newArchEnabled: true` está activo (Fabric + TurboModules).
- `expo-router` v6 con `typedRoutes` activo: las rutas se infieren del filesystem.
- `reactCompiler: true` está activo: evitar `useMemo`/`useCallback` innecesarios, el compilador los inserta.
- Para instalar dependencias nativas: siempre `npx expo install <pkg>` (no `npm install` directo) para que resuelva la versión compatible con el SDK.
- Antes de escribir código nuevo de Expo, consultar la doc versionada: https://docs.expo.dev/versions/v54.0.0/.
