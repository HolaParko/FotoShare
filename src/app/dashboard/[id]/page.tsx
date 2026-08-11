'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import QRDisplay from '@/components/QRDisplay'
import PhotoGallery from '@/components/PhotoGallery'
import { ArrowLeft, Calendar, Lock, Unlock, Loader2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export default function EventDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [event, setEvent] = useState<any>(null)
  const [photos, setPhotos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [togglingStatus, setTogglingStatus] = useState(false)
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  useEffect(() => {
    fetchEvent()
    fetchPhotos()
  }, [params.id])

  const fetchEvent = async () => {
    const { data } = await supabase
      .from('events')
      .select('*')
      .eq('id', params.id)
      .single()
    setEvent(data)
    setLoading(false)
  }

  const fetchPhotos = async () => {
    const { data } = await supabase
      .from('photos')
      .select('*')
      .eq('event_id', params.id)
      .order('uploaded_at', { ascending: false })
    setPhotos(data || [])
  }

  const toggleStatus = async () => {
    if (!event) return
    setTogglingStatus(true)
    const newStatus = event.status === 'active' ? 'closed' : 'active'
    await supabase.from('events').update({ status: newStatus }).eq('id', event.id)
    await fetchEvent()
    setTogglingStatus(false)
  }

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Cargando...</div>
  }

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Evento no encontrado</h1>
        <button
          onClick={() => router.push('/dashboard')}
          className="text-primary-600 hover:underline"
        >
          Volver al dashboard
        </button>
      </div>
    )
  }

  const isHost = user?.id === event.host_id

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <button
        onClick={() => router.push('/dashboard')}
        className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Volver a mis eventos
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{event.name}</h1>
          <div className="flex items-center gap-2 text-gray-500 mt-1">
            <Calendar size={16} />
            <span>{formatDate(event.date)}</span>
          </div>
        </div>
        {isHost && (
          <button
            onClick={toggleStatus}
            disabled={togglingStatus}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              event.status === 'active'
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {togglingStatus ? <Loader2 className="animate-spin" size={16} /> : (
              event.status === 'active' ? <Lock size={16} /> : <Unlock size={16} />
            )}
            {event.status === 'active' ? 'Cerrar evento' : 'Reabrir evento'}
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-10">
        <QRDisplay slug={event.slug} eventName={event.name} />

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Estadísticas</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-primary-600">{photos.length}</p>
              <p className="text-sm text-gray-500 mt-1">Fotos recibidas</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-primary-600">
                {Math.round(photos.reduce((acc, p) => acc + (p.size || 0), 0) / 1024 / 1024 * 10) / 10 || 0}
              </p>
              <p className="text-sm text-gray-500 mt-1">MB usados</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-primary-50 rounded-lg">
            <p className="text-sm text-primary-800">
              <strong>Link del evento:</strong>
              <br />
              <span className="font-mono text-xs break-all">
                {origin}/e/{event.slug}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Galería de fotos</h3>
        <PhotoGallery
          photos={photos}
          eventId={event.id}
          eventName={event.name}
          isHost={isHost}
          onPhotoDeleted={fetchPhotos}
        />
      </div>
    </div>
  )
}
