'use client'

import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Download, Copy, Check, Share2 } from 'lucide-react'

interface QRDisplayProps {
  slug: string
  eventName: string
}

export default function QRDisplay({ slug, eventName }: QRDisplayProps) {
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const eventUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/e/${slug}` 
    : `https://fotoevento.app/e/${slug}`

  useEffect(() => {
    QRCode.toDataURL(eventUrl, {
      width: 400,
      margin: 2,
      color: {
        dark: '#1e3a8a',
        light: '#ffffff',
      },
    }).then(setQrDataUrl)
  }, [eventUrl])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(eventUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = qrDataUrl
    link.download = `qr-${slug}.png`
    link.click()
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: eventName,
          text: `Sube tus fotos de ${eventName}`,
          url: eventUrl,
        })
      } catch {}
    } else {
      handleCopy()
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
        Código QR del evento
      </h3>

      {qrDataUrl && (
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-white rounded-xl border-2 border-dashed border-gray-200">
            <img src={qrDataUrl} alt="QR Code" className="w-48 h-48" />
          </div>
        </div>
      )}

      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <p className="text-xs text-gray-500 mb-1">Link del evento:</p>
        <p className="text-sm font-mono text-primary-700 break-all">{eventUrl}</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={handleCopy}
          className="flex flex-col items-center gap-1 py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700"
        >
          {copied ? <Check size={20} className="text-green-600" /> : <Copy size={20} />}
          <span className="text-xs">{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
        <button
          onClick={handleDownload}
          className="flex flex-col items-center gap-1 py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700"
        >
          <Download size={20} />
          <span className="text-xs">Descargar</span>
        </button>
        <button
          onClick={handleShare}
          className="flex flex-col items-center gap-1 py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors text-sm text-gray-700"
        >
          <Share2 size={20} />
          <span className="text-xs">Compartir</span>
        </button>
      </div>
    </div>
  )
}
