# 🎨 Gestor de Tareas - Frontend

Aplicación web moderna para gestión de tareas personales con autenticación Microsoft Entra ID OAuth2 y diseño responsive.

## 📋 Descripción

Frontend de aplicación full-stack construido con **React 18** que proporciona una interfaz intuitiva para gestionar tareas. Incluye autenticación OAuth2 con Microsoft Entra ID, enrutamiento moderno, manejo de estado y diseño limpio tipo dashboard.

## 🏗️ Arquitectura

```
Frontend (React)
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Login.js
│   │   │   ├── ProtectedRoute.js
│   │   │   └── SignOutButton.js
│   │   ├── layout/
│   │   │   ├── Navbar.js
│   │   │   └── Layout.js
│   │   ├── tasks/
│   │   │   ├── TaskList.js
│   │   │   ├── TaskFilters.js
│   │   │   ├── TaskForm.js
│   │   │   └── TaskItem.js
│   │   └── common/
│   │       ├── LoadingSpinner.js
│   │       └── ErrorMessage.js
│   ├── config/
│   │   ├── authConfig.js
│   │   └── apiConfig.js
│   ├── services/
│   │   ├── apiService.js
│   │   └── taskService.js
│   ├── hooks/
│   │   └── useTasks.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── Navbar.css
│   │   ├── TaskList.css
│   │   ├── TaskItem.css
│   │   ├── TaskForm.css
│   │   └── TaskFilters.css
│   ├── App.js
│   └── index.js
└── public/
    └── index.html
```

## 🔧 Stack Tecnológico

- **Librería UI**: React 18.2.0
- **Enrutamiento**: React Router v6
- **Autenticación**: @azure/msal-react 2.2.0
- **HTTP Client**: Axios 1.6.2
- **Bundler**: Webpack 5
- **Transpiler**: Babel 7
- **Estado**: React Hooks (useState, useEffect)
- **Node**: 14.0+

## 📦 Requisitos

- Node.js 14+
- npm 6+
- Navegador moderno (Chrome, Firefox, Edge, Safari)

## 🚀 Instalación

### Opción 1: Desarrollo Local

```bash
# 1. Clonar repositorio
git clone <repo-url>
cd davivenda-tareas-frontend

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus datos de Entra ID

# 4. Iniciar servidor de desarrollo
npm start

# La aplicación abrirá en http://localhost:3000
```

### Opción 2: Docker

```bash
# 1. Construir imagen
docker build -t davivenda-frontend .

# 2. Ejecutar contenedor
docker run -p 3000:3000 davivenda-frontend

# 3. Acceder en http://localhost:3000
```

### Opción 3: Docker Compose (Full Stack)

```bash
# Desde la raíz del proyecto (contiene docker-compose.yml)
docker-compose up --build

# Frontend estará en http://localhost:3000
# Backend estará en http://localhost:8080
```

## ⚙️ Configuración


### authConfig.js

Configuración de Microsoft Entra ID:

```javascript
export const msalConfig = {
  auth: {
    clientId: process.env.REACT_APP_ENTRA_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${process.env.REACT_APP_ENTRA_TENANT_ID}`,
    redirectUri: process.env.REACT_APP_REDIRECT_URI,
    navigateToLoginRequestUrl: true
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false
  }
};
```

## 🎯 Funcionalidades

### ✅ Autenticación
- Login con Microsoft Entra ID
- Logout seguro
- Gestión automática de tokens
- Rutas protegidas

### ✅ Gestión de Tareas
- Crear tareas
- Editar tareas
- Eliminar tareas
- Cambiar estado (Pendiente, En Progreso, Completada)
- Filtrar por estado y prioridad
- Buscar tareas

### ✅ UI/UX
- Diseño responsive
- Interfaz intuitiva tipo dashboard
- Tema claro y profesional
- Animaciones suaves
- Feedback visual inmediato

## 📚 Componentes Principales

### App.js
Componente raíz que configura MSAL, routing y autenticación.

```javascript
<MsalProvider instance={msalInstance}>
  <Router>
    <ProtectedRoute>
      <Layout>
        <TaskList />
      </Layout>
    </ProtectedRoute>
  </Router>
</MsalProvider>
```

### Login.js
Pantalla de login con botón de Microsoft Entra ID.

### TaskList.js
Pantalla principal que lista todas las tareas con filtros.

### TaskItem.js
Componente que muestra una tarea individual con acciones.

### TaskForm.js
Formulario para crear/editar tareas (modal).

### TaskFilters.js
Barra de filtros para búsqueda y filtrado de tareas.

## 🔄 Flujo de Datos

```
Usuario inicia sesión
    ↓
Login.js → Microsoft Entra ID (popup)
    ↓
Obtiene JWT Token
    ↓
Redirecciona a Dashboard
    ↓
TaskList.js carga tareas
    ↓
useTasks hook → apiService → Axios
    ↓
apiService agrega JWT al header
    ↓
Backend valida JWT
    ↓
Retorna tareas al frontend
```

## 🎨 Diseño & Estilos

- **Paleta de colores**: Grises neutros (#f8fafc a #1e293b)
- **Componentes**: Tarjetas blancas con bordes sutiles
- **Tipografía**: Sistema de fuentes del sistema
- **Responsive**: Mobile-first design

## 📝 Ejemplos de Uso

### Crear Tarea

```javascript
import useTasks from './hooks/useTasks';

const MyComponent = () => {
  const { createTask } = useTasks();
  
  const handleCreate = async () => {
    await createTask({
      titulo: 'Mi tarea',
      descripcion: 'Descripción',
      prioridad: 'ALTA',
      estado: 'PENDIENTE'
    });
  };
};
```

### Filtrar Tareas

```javascript
const filteredTasks = tasks.filter(task => {
  if (filters.status && task.estado !== filters.status) return false;
  if (filters.priority && task.prioridad !== filters.priority) return false;
  if (filters.search) {
    const search = filters.search.toLowerCase();
    return task.titulo.toLowerCase().includes(search);
  }
  return true;
});
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Ejecutar tests con cobertura
npm test -- --coverage
```

## 🏗️ Build para Producción

```bash
# Compilar
npm run build

# La aplicación compilada estará en ./dist
# Servir con servidor estático
npm install -g serve
serve -s dist -l 3000
```

## 🐛 Debugging

### Ver logs de MSAL

Los logs de autenticación estarán en la consola del navegador (F12).

### Verificar almacenamiento

```javascript
// En consola del navegador (F12)
sessionStorage.getItem('msal.account.keys');
sessionStorage.getItem('msal.idtoken');
```

## 🚨 Posibles Errores

### Error: Unauthorized - token invalid or expired
```
Solución: Limpiar sessionStorage y hacer login nuevamente
sessionStorage.clear()
```

### Error: CORS policy blocked request
```
Solución: Verificar que CORS está configurado en backend
Verificar REACT_APP_API_URL en .env
```

### Error: Module not found (useTasks)
```
Solución: Verificar que hooks/useTasks.js existe
npm install
```

### Popup de login bloqueado
```
Solución: Permitir popups en navegador
Chrome: Configuración → Privacidad → Configuración del sitio → Ventanas emergentes
```

## 📊 Performance

- ✅ Lazy loading de componentes
- ✅ Memoización de componentes
- ✅ Optimización de re-renders
- ✅ Code splitting con Webpack
- ✅ Compresión de assets

## 🔒 Seguridad

- ✅ HTTPS en producción
- ✅ Tokens almacenados en sessionStorage (no localStorage)
- ✅ CORS restrictivo
- ✅ Validación de JWT en backend
- ✅ Sin credenciales en código fuente

## 📦 Dependencias Principales

```json
{
  "@azure/msal-browser": "^3.30.0",
  "@azure/msal-react": "^2.2.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.1",
  "axios": "^1.6.2"
}
```

## 🚀 Scripts Disponibles

```bash
npm start          # Inicia servidor de desarrollo
npm run build      # Compila para producción
npm test           # Ejecuta tests
npm run clean      # Limpia node_modules y dist
```

## 📞 Soporte

Para reportar bugs o sugerir mejoras:
- 📧 Email: santiago.rodriguez@escuelaing.edu.co
- 🐛 Issues: Crear issue en el repositorio

## 📄 Licencia

MIT License - Ver LICENSE.md para más detalles

## 👥 Autores

- **Santiago Rodriguez Sanchez** - Desarrollo y diseño

## 🔗 Enlaces Útiles

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Microsoft MSAL React](https://github.com/AzureAD/microsoft-authentication-library-for-js)
- [Webpack Documentation](https://webpack.js.org)
- [Babel Documentation](https://babeljs.io)

---

**Última actualización**: 13 de noviembre de 2025
