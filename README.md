# Juego Ezsa - Training App

Una aplicación de entrenamiento interactiva construida con React, TypeScript y Vite.

## 🚀 Inicio Rápido

### Para Visual Studio Code en Windows

1. **Instalar dependencias:**
   ```cmd
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```cmd
   npm run dev
   ```

3. **Abrir en el navegador:**
   - http://localhost:5173

### Scripts disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run dev:win` - Servidor con host expuesto (para redes)
- `npm run build` - Construir para producción
- `npm run build:check` - Construir con verificación de tipos
- `npm run typecheck` - Verificar tipos sin construir
- `npm run preview` - Vista previa de la construcción
- `npm run clean` - Limpiar archivos de construcción
- `npm run reinstall` - Reinstalar dependencias desde cero

## 🛠️ Configuración para VS Code

El proyecto incluye configuración optimizada para Visual Studio Code:

### Extensiones recomendadas
- TypeScript y JavaScript Language Features
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- Auto Rename Tag
- Path Intellisense
- Remote - WSL (para usar con WSL)

### Características
- ✅ IntelliSense completo para TypeScript
- ✅ Imports automáticos
- ✅ Formateo automático al guardar
- ✅ Path aliases (`@/*` apunta a la raíz)
- ✅ Compatibilidad con Windows y WSL

## 📁 Estructura del proyecto

```
juego-ezsa/
├── src/
│   ├── main.tsx          # Punto de entrada
│   └── index.css         # Estilos globales
├── components/
│   └── ui/               # Componentes UI personalizados
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── progress.tsx
├── .vscode/              # Configuración VS Code
├── page.tsx              # Componente principal de la app
├── tsconfig.json         # Configuración TypeScript
├── vite.config.ts        # Configuración Vite
└── package.json          # Dependencias y scripts
```

## 🔧 Tecnologías

- **React 19** - Framework UI
- **TypeScript 5** - Tipado estático
- **Vite 6** - Build tool y dev server
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos

## 🚨 Solución de problemas

### Error "vite no se reconoce como comando"

1. Asegúrate de estar en el directorio del proyecto
2. Ejecuta `npm install` para instalar dependencias
3. Usa `npm run dev` en lugar de `vite` directamente

### Errores de TypeScript

1. Ejecuta `npm run typecheck` para ver errores específicos
2. Verifica que VS Code esté usando la versión correcta de TypeScript
3. Reinicia el servidor TypeScript: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

### Problemas con path aliases

Los aliases `@/*` están configurados para apuntar a la raíz del proyecto. Si no funcionan:

1. Reinicia VS Code
2. Verifica que `tsconfig.json` esté configurado correctamente
3. Ejecuta `npm run typecheck` para validar la configuración