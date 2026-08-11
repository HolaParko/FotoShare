'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import LoginForm from '@/components/LoginForm'
import CreateEventForm from '@/components/CreateEventForm'
import { Calendar, ChevronRight, Plus, Camera } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      if (data.user) fetchEvents()
      else setLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) fetchEvents()
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const fetchEvents = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('events')
      .select('*')
      .order('created_at', { ascending: false })

    setEvents(data || [])
    setLoading(false)
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <LoginForm onSuccess={() => {}} />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mis Eventos</h1>
          <p className="text-gray-500 text-sm mt-1">Gestiona tus eventos y fotos</p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
        >
          {showCreate ? 'Cancelar' : <><Plus size={18} /> Nuevo evento</>}
        </button>
      </div>

      {showCreate && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Crear nuevo evento</h2>
          <CreateEventForm />
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-500">Cargando...</div>
      ) : events.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
          <Camera size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 mb-1">No tienes eventos aún</p>
          <p className="text-gray-400 text-sm">Crea tu primer evento para empezar</p>
        </div>
      ) : (
        <div className="space-y-3">
          {events.map((event) => (
            <button
              key={event.id}
              onClick={() => router.push(`/dashboard/${event.id}`)}
              className="w-full text-left bg-white rounded-xl border border-gray-200 p-4 hover:border-primary-300 hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Calendar size={18} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                      {event.name}
                    </h3>
                    <p className="text-sm text-gray-500">{formatDate(event.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    event.status === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {event.status === 'active' ? 'Activo' : 'Cerrado'}
                  </span>
                  <ChevronRight size={18} className="text-gray-400" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
