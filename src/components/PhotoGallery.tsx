'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import { Download, Trash2, Loader2, ImageIcon, User } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface PhotoGalleryProps {
  photos: any[]
  eventId: string
  eventName: string
  isHost: boolean
  onPhotoDeleted?: () => void
}

export default function PhotoGallery({ photos, eventId, eventName, isHost, onPhotoDeleted }: PhotoGalleryProps) {
  const [downloading, setDownloading] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  const handleDownloadAll = async () => {
    if (photos.length === 0) return
    setDownloading(true)

    try {
      const zip = new JSZip()
      const folder = zip.folder(eventName) || zip

      for (let i = 0; i < photos.length; i++) {
        const photo = photos[i]
        const response = await fetch(photo.url)
        const blob = await response.blob()
        const ext = photo.url.split('.').pop()?.split('?')[0] || 'jpg'
        folder.file(`foto-${i + 1}.${ext}`, blob)
      }

      const content = await zip.generateAsync({ type: 'blob' })
      saveAs(content, `${eventName.replace(/\s+/g, '-')}-fotos.zip`)
    } catch (err) {
      alert('Error al descargar fotos')
    } finally {
      setDownloading(false)
    }
  }

  const handleDelete = async (photoId: string) => {
    if (!confirm('¿Eliminar esta foto?')) return
    setDeletingId(photoId)

    try {
      const { error } = await supabase.from('photos').delete().eq('id', photoId)
      if (error) throw error
      onPhotoDeleted?.()
    } catch {
      alert('Error al eliminar foto')
    } finally {
      setDeletingId(null)
    }
  }

  if (photos.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
        <ImageIcon size={48} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-500">Aún no hay fotos en este evento</p>
        <p className="text-gray-400 text-sm mt-1">Las fotos aparecerán aquí cuando los invitados empiecen a subirlas</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {photos.length} foto{photos.length !== 1 ? 's' : ''}
        </p>
        <button
          onClick={handleDownloadAll}
          disabled={downloading}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white text-sm font-medium rounded-lg transition-colors"
        >
          {downloading ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />}
          Descargar todas
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {photos.map((photo) => (
          <div key={photo.id} className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200 cursor-pointer"
            onClick={() => setSelectedPhoto(photo.url)}
          >
            <img
              src={photo.url}
              alt=""
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
              loading="lazy"
            />

            {photo.uploader_name && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                <div className="flex items-center gap-1 text-white text-xs">
                  <User size={12} />
                  <span className="truncate">{photo.uploader_name}</span>
                </div>
              </div>
            )}

            {isHost && (
              <button
                onClick={(e) => { e.stopPropagation(); handleDelete(photo.id) }}
                disabled={deletingId === photo.id}
                className="absolute top-2 right-2 w-8 h-8 bg-red-500/80 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {deletingId === photo.id ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
              </button>
            )}
          </div>
        ))}
      </div>

      {selectedPhoto && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <img 
            src={selectedPhoto} 
            alt="" 
            className="max-w-full max-h-full object-contain rounded-lg"
          />
          <button 
            className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300"
            onClick={() => setSelectedPhoto(null)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  )
}
