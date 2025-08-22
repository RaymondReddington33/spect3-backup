# Configuración de Supabase para Spect3

Esta guía te ayudará a configurar Supabase para tu proyecto Spect3.

## 🚀 Pasos para configurar Supabase

### 1. Crear cuenta en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto

### 2. Configurar el proyecto

1. **Nombre del proyecto**: `spect3-prod` (o el nombre que prefieras)
2. **Contraseña de base de datos**: Elige una contraseña segura
3. **Región**: Selecciona la región más cercana a tus usuarios

### 3. Obtener credenciales

1. Ve a **Settings > API** en tu dashboard de Supabase
2. Copia la **URL del proyecto** y la **anon key**
3. Crea un archivo `.env.local` en la raíz de tu proyecto con:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
```

### 4. Configurar la base de datos

1. Ve a **SQL Editor** en tu dashboard de Supabase
2. Copia y pega el contenido del archivo `supabase-schema.sql`
3. Ejecuta el script SQL

### 5. Verificar la configuración

Ejecuta el script de verificación:

```bash
npm run setup-supabase
```

Este script verificará:
- ✅ Variables de entorno
- ✅ Conexión a Supabase
- ✅ Tablas de la base de datos
- ✅ Permisos y políticas RLS

## 📋 Estructura de la base de datos

### Tablas creadas:

1. **user_profiles**: Perfiles de usuario
   - `id`: UUID (referencia a auth.users)
   - `email`: Email del usuario
   - `company`: Empresa del usuario
   - `created_at`: Fecha de creación
   - `updated_at`: Fecha de actualización

2. **analysis_results**: Resultados de análisis
   - `id`: UUID único
   - `user_id`: ID del usuario
   - `file_name`: Nombre del archivo
   - `file_size`: Tamaño del archivo
   - `file_type`: Tipo de archivo
   - `mime_type`: Tipo MIME
   - `risk_level`: Nivel de riesgo (low/medium/high)
   - `analysis_data`: Datos del análisis (JSONB)
   - `created_at`: Fecha de creación
   - `updated_at`: Fecha de actualización

### Características de seguridad:

- ✅ **Row Level Security (RLS)** habilitado
- ✅ Políticas de acceso por usuario
- ✅ Triggers automáticos para `updated_at`
- ✅ Creación automática de perfiles al registrarse

## 🔧 Funciones disponibles

### Servicios de análisis:
```typescript
import { analysisService } from '@/lib/database'

// Crear análisis
await analysisService.createAnalysis(analysisData)

// Obtener análisis del usuario
await analysisService.getUserAnalyses(userId)

// Obtener estadísticas
await analysisService.getAnalysisStats(userId)
```

### Servicios de perfil:
```typescript
import { profileService } from '@/lib/database'

// Obtener perfil
await profileService.getUserProfile(userId)

// Actualizar perfil
await profileService.updateUserProfile(userId, updates)
```

## 🚨 Solución de problemas

### Error: "Missing environment variables"
- Verifica que el archivo `.env.local` existe
- Asegúrate de que las variables estén correctamente nombradas

### Error: "Connection failed"
- Verifica que tu proyecto de Supabase esté activo
- Comprueba que la URL y clave sean correctas
- Asegúrate de que las tablas existan

### Error: "Table does not exist"
- Ejecuta el script SQL en el SQL Editor de Supabase
- Verifica que las tablas se hayan creado correctamente

## 📞 Soporte

Si tienes problemas con la configuración:

1. Revisa los logs del script `npm run setup-supabase`
2. Verifica la documentación de Supabase
3. Comprueba que todas las variables de entorno estén configuradas

## 🎯 Próximos pasos

Una vez configurado Supabase:

1. Ejecuta `npm run dev` para iniciar el servidor
2. Ve a `http://localhost:3000`
3. Registra un usuario para probar la autenticación
4. Sube un archivo para probar el análisis

¡Tu proyecto Spect3 estará listo para usar! 🎉 