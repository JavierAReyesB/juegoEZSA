# EZSA Training Platform - Data Architecture

## 🏗️ Arquitectura del Patrón Adapter

Esta aplicación está diseñada con el **Patrón Adapter** para permitir el cambio transparente entre almacenamiento local (localStorage/JSON) y API remota (Postgres + Prisma) sin modificar el código de la UI.

## 📁 Estructura de Archivos

```
src/
├── domain/
│   ├── content.ts              # Modelos Zod para validación
│   └── types.ts               # Tipos existentes
├── data/
│   ├── adapters/
│   │   ├── DataAdapterV2.ts   # Interfaz común
│   │   ├── local/
│   │   │   └── LocalDataAdapterV2.ts
│   │   └── api/
│   │       └── ApiDataAdapter.ts
│   └── context/
│       ├── DataContext.tsx    # Contexto original
│       └── DataContextV2.tsx  # Nuevo contexto con selección de adapter
├── features/
│   └── admin/
│       ├── AdminPanel.tsx     # Panel original
│       └── AdminPanelV2.tsx   # Nuevo panel con import/export
└── components/...

server/                        # Backend futuro (no implementar aún)
├── app.ts                    # Servidor Express
├── routes/
│   ├── content-packs.ts      # Endpoints de contenido
│   └── users.ts              # Endpoints de usuarios
└── prisma/
    └── schema.prisma         # Esquema de base de datos
```

## 🔧 Configuración del Adapter

### Variables de Entorno

```bash
# .env.local para desarrollo local
VITE_DATA_SOURCE=local              # 'local' | 'api'
VITE_API_URL=http://localhost:3001/api

# Para producción con API
VITE_DATA_SOURCE=api
VITE_API_URL=https://api.ezsa.com
VITE_API_KEY=your-api-key
```

### Selección Automática

El sistema selecciona automáticamente el adapter:

1. **Variable de entorno**: `VITE_DATA_SOURCE` o `NEXT_PUBLIC_DATA_SOURCE`
2. **localStorage override**: Para cambio en runtime
3. **Fallback**: Usa `local` por defecto

## 📊 Modelos de Datos (Zod)

### ContentPack
```typescript
{
  id: string
  name: string
  version: string (semver)
  status: 'DRAFT' | 'PUBLISHED'
  lessons: Lesson[]
  updatedBy?: string
  updatedAt?: string
  // ... más campos
}
```

### Lesson
```typescript
{
  id: string
  title: string
  questions: Question[]
  order: number
  estimatedMinutes?: number
  // ... más campos
}
```

### Question
```typescript
{
  id: string
  type: 'mcq' | 'truefalse' | 'cards' | 'order' | 'match'
  prompt: string
  answer: string | string[]
  difficulty: 'easy' | 'medium' | 'hard'
  // ... más campos
}
```

## 🔄 Funcionalidades por Adapter

### LocalDataAdapterV2
- ✅ Almacenamiento en localStorage
- ✅ Validación con Zod
- ✅ Conversión desde formato antiguo
- ✅ Import/Export JSON
- ✅ Gestión de progreso de usuario
- ✅ Sistema de lecciones diarias

### ApiDataAdapter
- ✅ Comunicación con REST API
- ✅ Cache automático (5 min TTL)
- ✅ Manejo de errores
- ✅ Retry logic implícito
- ✅ Autorización con Bearer tokens

## 🎛️ Panel de Administración (AdminPanelV2)

### Funcionalidades
- **Import JSON**: Valida con Zod antes de importar
- **Export JSON**: Descarga contenido en formato estándar
- **Reset Demo**: Restaura datos de demostración
- **Clear All**: Limpia todos los datos (confirmación múltiple)
- **Switch Adapter**: Cambia entre local/API en runtime
- **Estadísticas**: Muestra métricas del sistema

### Validación de Imports
```typescript
// Formato esperado
{
  "version": "1.0.0",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "packs": [ContentPack, ...]
  "metadata": {
    "exportedBy": "admin",
    "exportedFrom": "EZSA Training Platform"
  }
}
```

## 🗄️ Base de Datos (Prisma Schema)

### Tablas Principales
- **content_packs**: Paquetes de contenido
- **lessons**: Lecciones
- **questions**: Preguntas
- **users**: Usuarios del sistema
- **user_progress**: Progreso individual
- **activity_events**: Feed de actividad
- **audit_logs**: Auditoría del sistema

### Características
- **Relaciones**: Foreign keys con CASCADE
- **Índices**: Optimización de consultas
- **Enums**: Tipos estrictos
- **JSON**: Metadatos flexibles
- **Auditoría**: createdAt, updatedAt, updatedBy

## 🌐 API Endpoints (Futuro)

### Content Packs
```
GET    /api/content-packs              # Listar packs
GET    /api/content-packs/:id          # Pack específico
PUT    /api/content-packs              # Reemplazar todos
POST   /api/content-packs/import       # Importar (merge)
POST   /api/content-packs/reset-demo   # Reset demo
DELETE /api/admin/clear-all            # Limpiar todo
GET    /api/admin/stats                # Estadísticas
```

### Users
```
GET    /api/users/:userId              # Perfil usuario
GET    /api/users/:userId/progress     # Progreso
PUT    /api/users/:userId/progress     # Actualizar progreso
POST   /api/users/:userId/progress/mastered # Marcar pregunta
GET    /api/users/:userId/daily-lesson # Lección diaria
POST   /api/users/:userId/daily-lesson/complete # Completar
GET    /api/users/:userId/activity     # Feed actividad
```

## 🚀 Migración Local → API

### Paso 1: Configurar Backend
```bash
# Instalar dependencias del servidor
npm install express prisma @prisma/client
npm install -D @types/express

# Configurar Prisma
npx prisma init
npx prisma migrate dev --name init
npx prisma generate
```

### Paso 2: Cambiar Variable de Entorno
```bash
# En .env.local
VITE_DATA_SOURCE=api
```

### Paso 3: Verificar
- El frontend seguirá funcionando idénticamente
- Los datos se cargarán desde la API
- El AdminPanel funcionará con la nueva fuente

## 🔐 Seguridad

### Autenticación
- JWT Bearer tokens
- Middleware de autenticación
- Rate limiting (100 req/15min)

### Autorización
- Roles: ADMIN, EDITOR, VIEWER
- Middleware de permisos
- Acceso por recursos

### Validación
- Zod en frontend y backend
- Sanitización de inputs
- Helmet.js para headers

## 📈 Optimizaciones

### Performance
- Cache con TTL configurable
- Índices de base de datos
- Paginación en listados
- Lazy loading de relaciones

### Empresa
- **React Query**: Cache avanzado con ETags
- **MSW**: Mock API para desarrollo
- **Backup**: Export automático a S3/GCS
- **Monitoring**: Logs estruturados
- **Multi-tenant**: Separación por organización

## 🧪 Testing

### Local Adapter
```bash
# Test del localStorage
npm run test:local
```

### API Adapter
```bash
# Test con mock server
npm run test:api
```

### E2E
```bash
# Test completo de import/export
npm run test:e2e
```

## 📝 Uso

### Desarrollo (Local)
```typescript
// src/app/page.tsx
import { DataProviderV2 } from '@/data/context/DataContextV2';
import { AdminPanelV2 } from '@/features/admin/AdminPanelV2';

export default function App() {
  return (
    <DataProviderV2>
      <AdminPanelV2 />
    </DataProviderV2>
  );
}
```

### Producción (API)
```bash
# Solo cambiar variable de entorno
VITE_DATA_SOURCE=api
# El código sigue igual
```

## 🎯 Próximos Pasos

1. **Hoy**: Todo funciona en local con JSON
2. **Mañana**: Cambiar a API sin tocar el frontend
3. **Futuro**: Añadir características empresariales

Esta arquitectura garantiza **cero cambios en el código de UI** al migrar de local a API, manteniendo la modularidad y escalabilidad del sistema.