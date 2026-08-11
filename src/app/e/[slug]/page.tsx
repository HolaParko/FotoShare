import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'
import EventUploader from '@/components/EventUploader'
import { Calendar, Camera, Heart } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { data: event } = await supabase
    .from('events')
    .select('name')
    .eq('slug', params.slug)
    .single()

  return {
    title: event?.name ? `${event.name} - FotoEvento` : 'FotoEvento',
  }
}

export default async function EventPage({ params }: { params: { slug: string } }) {
  const { data: event } = await supabase
    .from('events')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (!event || event.status === 'closed') {
    notFound()
  }

  const isExpired = new Date(event.expires_at) < new Date()
  if (isExpired) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Evento finalizado</h1>
          <p className="text-gray-600">Este evento ha expirado y ya no acepta fotos.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8 sm:py-12 animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium mb-4">
          <Camera size={14} />
          FotoEvento
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.name}</h1>
        <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
          <Calendar size={16} />
          <span>{formatDate(event.date)}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Heart size={24} className="text-primary-600" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Sube tus fotos</h2>
          <p className="text-gray-500 text-sm mt-1">
            Selecciona las fotos que tomaste en el evento
          </p>
        </div>

        <EventUploader eventId={event.id} eventSlug={event.slug} />
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">
        No necesitas crear cuenta. Tus fotos se suben directamente al álbum del evento.
      </p>
    </div>
  )
}
