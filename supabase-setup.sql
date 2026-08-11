-- Crear tabla de eventos
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  date DATE NOT NULL,
  host_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Crear tabla de fotos
CREATE TABLE IF NOT EXISTS photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  uploader_name TEXT,
  size INTEGER,
  type TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

-- Políticas para EVENTS

-- Cualquiera puede ver eventos activos (necesario para invitados)
CREATE POLICY "events_select_all" ON events
  FOR SELECT USING (status = 'active');

-- Solo el host puede crear eventos
CREATE POLICY "events_insert_host" ON events
  FOR INSERT WITH CHECK (auth.uid() = host_id);

-- Solo el host puede actualizar sus eventos
CREATE POLICY "events_update_host" ON events
  FOR UPDATE USING (auth.uid() = host_id);

-- Solo el host puede eliminar sus eventos
CREATE POLICY "events_delete_host" ON events
  FOR DELETE USING (auth.uid() = host_id);

-- Políticas para PHOTOS

-- Cualquiera puede ver fotos de eventos activos
CREATE POLICY "photos_select_all" ON photos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM events 
      WHERE events.id = photos.event_id 
      AND events.status = 'active'
    )
  );

-- Cualquiera puede subir fotos a eventos activos (sin auth)
CREATE POLICY "photos_insert_all" ON photos
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM events 
      WHERE events.id = photos.event_id 
      AND events.status = 'active'
    )
  );

-- Solo el host del evento puede eliminar fotos
CREATE POLICY "photos_delete_host" ON photos
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM events 
      WHERE events.id = photos.event_id 
      AND events.host_id = auth.uid()
    )
  );

-- Crear índices para performance
CREATE INDEX IF NOT EXISTS idx_photos_event_id ON photos(event_id);
CREATE INDEX IF NOT EXISTS idx_events_slug ON events(slug);
CREATE INDEX IF NOT EXISTS idx_events_host_id ON events(host_id);

-- Crear bucket de storage
INSERT INTO storage.buckets (id, name, public) 
VALUES ('photos', 'photos', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas para storage (permitir subidas públicas al bucket photos)
CREATE POLICY "photos_storage_select" ON storage.objects
  FOR SELECT USING (bucket_id = 'photos');

CREATE POLICY "photos_storage_insert" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'photos');

CREATE POLICY "photos_storage_delete" ON storage.objects
  FOR DELETE USING (bucket_id = 'photos');
