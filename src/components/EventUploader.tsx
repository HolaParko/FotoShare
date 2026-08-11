'use client'

import { useState, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import imageCompression from 'browser-image-compression'
import { Upload, Camera, CheckCircle, Loader2, ImagePlus, X } from 'lucide-react'

interface EventUploaderProps {
  eventId: string
  eventSlug: string
}

export default function EventUploader({ eventId, eventSlug }: EventUploaderProps) {
  const [files, setFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [uploaderName, setUploaderName] = useState('')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const handleFiles = useCallback((selectedFiles: FileList | null) => {
    if (!selectedFiles) return
    const newFiles = Array.from(selectedFiles).filter(f => f.type.startsWith('image/'))
    setFiles(prev => [...prev, ...newFiles])

    newFiles.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviews(prev => [...prev, reader.result as string])
      }
      reader.readAsDataURL(file)
    })
  }, [])

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
    setPreviews(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) return
    setUploading(true)
    setProgress(0)
    setError('')

    try {
      const total = files.length

      for (let i = 0; i < files.length; i++) {
        const file = files[i]

        // Compresión
        const compressed = await imageCompression(file, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
        })

        const fileExt = compressed.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = `${eventId}/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('photos')
          .upload(filePath, compressed)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('photos')
          .getPublicUrl(filePath)

        await supabase.from('photos').insert({
          event_id: eventId,
          url: publicUrl,
          uploader_name: uploaderName || null,
          size: compressed.size,
          type: compressed.type,
        })

        setProgress(Math.round(((i + 1) / total) * 100))
      }

      setDone(true)
      setFiles([])
      setPreviews([])
    } catch (err: any) {
      setError(err.message || 'Error al subir fotos')
    } finally {
      setUploading(false)
    }
  }

  if (done) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">¡Fotos subidas!</h3>
        <p className="text-gray-600 mb-6">Gracias por compartir tus fotos del evento.</p>
        <button
          onClick={() => setDone(false)}
          className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
        >
          Subir más fotos
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Tu nombre (opcional)
        </label>
        <input
          type="text"
          value={uploaderName}
          onChange={(e) => setUploaderName(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
          placeholder="Ej: Juan Pérez"
        />
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary-400 transition-colors">
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
          id="photo-input"
        />
        <label htmlFor="photo-input" className="cursor-pointer block">
          <ImagePlus size={40} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-700 font-medium mb-1">Toca para seleccionar fotos</p>
          <p className="text-gray-500 text-sm">o arrastra y suelta aquí</p>
        </label>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {previews.map((preview, i) => (
            <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200">
              <img src={preview} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => removeFile(i)}
                className="absolute top-1 right-1 w-6 h-6 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {uploading && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subiendo...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={files.length === 0 || uploading}
        className="w-full py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {uploading ? (
          <><Loader2 className="animate-spin" size={18} /> Subiendo...</>
        ) : (
          <><Upload size={18} /> Subir {files.length > 0 && `${files.length} foto${files.length > 1 ? 's' : ''}`}</>
        )}
      </button>
    </div>
  )
}
