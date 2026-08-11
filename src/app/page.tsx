import Link from 'next/link'
import { Camera, QrCode, Users, Download, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-gradient-to-b from-primary-50 to-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
            <Camera size={16} />
            La forma más fácil de recopilar fotos
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Todas las fotos de tu evento<br />
            <span className="text-primary-600">en un solo lugar</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Crea un evento, comparte un código QR y deja que tus invitados suban 
            sus fotos al instante. Sin apps, sin registro, sin complicaciones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors text-lg"
            >
              Crear mi evento
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ¿Cómo funciona?
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <QrCode size={28} className="text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">1. Crea tu evento</h3>
              <p className="text-gray-600 text-sm">
                Genera un código QR único para tu boda, fiesta o reunión en segundos.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users size={28} className="text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">2. Invitados escanean</h3>
              <p className="text-gray-600 text-sm">
                Tus invitados escanean el QR y suben sus fotos directamente desde su celular.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Download size={28} className="text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">3. Descarga todo</h3>
              <p className="text-gray-600 text-sm">
                Al final del evento, descarga todas las fotos en un solo archivo ZIP.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin fricción</h3>
              <p className="text-gray-600 text-sm">
                Los invitados no necesitan descargar apps ni crear cuentas. Escanean, suben y listo.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Compresión inteligente</h3>
              <p className="text-gray-600 text-sm">
                Las fotos se comprimen automáticamente antes de subirse, ahorrando datos y tiempo.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Privacidad controlada</h3>
              <p className="text-gray-600 text-sm">
                Tú decides cuándo cerrar el evento. Las fotos no son públicas para siempre.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Moderación simple</h3>
              <p className="text-gray-600 text-sm">
                Elimina fotos individuales desde tu dashboard con un solo clic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Listo para tu próximo evento?
          </h2>
          <p className="text-primary-100 mb-8">
            Crea tu primer evento gratis. Sin tarjeta de crédito.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-primary-700 font-semibold rounded-xl transition-colors text-lg"
          >
            Empezar ahora
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
