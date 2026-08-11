# FotoEvento - App de Fotos para Eventos

Recopila todas las fotos de tu evento con un simple código QR. Los invitados escanean, suben sus fotos y tú las descargas en un ZIP.

## Stack

- **Next.js 14** + TypeScript + Tailwind CSS
- **Supabase** (Base de datos, Auth, Storage)
- **Vercel** (Hosting)

---

## Paso 1: Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) e inicia sesión
2. Crea un nuevo proyecto (elige la región más cercana a tus usuarios)
3. Espera a que termine de provisionarse

## Paso 2: Configurar la base de datos

1. En Supabase, ve a **SQL Editor** > **New query**
2. Copia y pega todo el contenido del archivo `supabase-setup.sql`
3. Ejecuta el script (botón **Run**)

Esto creará:
- Tablas `events` y `photos`
- Políticas de seguridad (RLS)
- Bucket de storage `photos`

## Paso 3: Obtener credenciales de Supabase

1. Ve a **Project Settings** > **API**
2. Copia:
   - `URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Paso 4: Configurar Auth en Supabase

1. Ve a **Authentication** > **Providers**
2. Asegúrate de que **Email** esté habilitado
3. Desactiva "Confirm email" si quieres que el registro sea inmediato (opcional para MVP)

## Paso 5: Subir código a GitHub

1. Crea un nuevo repositorio en GitHub
2. Sube estos archivos (puedes usar GitHub Desktop o la terminal)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/foto-evento-app.git
git push -u origin main
```

## Paso 6: Deploy en Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Click en **Add New Project**
3. Importa tu repositorio de GitHub
4. En **Environment Variables**, agrega:
   - `NEXT_PUBLIC_SUPABASE_URL` = tu URL de Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = tu anon key
5. Click en **Deploy**

¡Listo! Tu app estará en vivo en minutos.

---

## Estructura del proyecto

```
src/
  app/
    page.tsx              # Landing page
    layout.tsx            # Layout global
    globals.css           # Estilos
    e/[slug]/page.tsx     # Página del evento (para invitados)
    dashboard/page.tsx    # Dashboard del host
    dashboard/[id]/       # Detalle de evento + QR + galería
    auth/callback/        # Callback de autenticación
  components/
    Navbar.tsx
    LoginForm.tsx
    CreateEventForm.tsx
    QRDisplay.tsx
    EventUploader.tsx
    PhotoGallery.tsx
  lib/
    supabase.ts           # Cliente de Supabase
    utils.ts              # Utilidades
  types/
    index.ts              # Tipos TypeScript
```

## Flujo de uso

1. **Host**: Va al dashboard, se registra/inicia sesión, crea un evento
2. **Host**: Descarga el QR o copia el link
3. **Host**: Imprime el QR o lo muestra en pantalla en el evento
4. **Invitado**: Escanea el QR → llega a la página del evento → sube fotos sin registro
5. **Host**: Ve las fotos llegar en tiempo real y las descarga en ZIP cuando quiera

## Funcionalidades incluidas

- ✅ Crear eventos con QR único
- ✅ Subir fotos sin registro (invitados)
- ✅ Compresión automática de imágenes (client-side)
- ✅ Galería en vivo para el host
- ✅ Descarga de todas las fotos en ZIP
- ✅ Eliminación de fotos individuales
- ✅ Cierre/reapertura de eventos
- ✅ Expiración automática (30 días)

## Notas importantes

- El plan gratuito de Supabase incluye 500MB de base de datos y 1GB de storage
- Las fotos se comprimen a máximo 1MB cada una antes de subirse
- Los eventos expiran automáticamente a los 30 días
- No hay límite de fotos por evento (más allá del storage disponible)
