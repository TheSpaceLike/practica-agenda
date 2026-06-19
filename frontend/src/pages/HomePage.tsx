import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { fetchContactos, deleteContacto } from '../services/api'
import type { Contacto } from '../types'

function formatFecha(fecha: string | null | undefined): string {
  if (!fecha) return ''
  const [, mes, dia] = fecha.split('-')
  const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio',
                  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']
  return `${parseInt(dia)} de ${meses[parseInt(mes) - 1]}`
}

export default function HomePage() {
  const [contactos, setContactos] = useState<Contacto[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchContactos()
      .then(setContactos)
      .finally(() => setLoading(false))
  }, [])

  async function handleEliminar(id: number, nombre: string) {
    if (!confirm(`¿Eliminar a ${nombre}?`)) return
    await deleteContacto(id)
    setContactos(prev => prev.filter(c => c.id !== id))
  }

  return (
    <>
      <Navbar title="Agenda - Contactos" />
      <div className="p-4">
        <div className="flex justify-end mb-4">
          <button
            onClick={() => navigate('/contacto/nuevo')}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
          >
            Agregar contacto
          </button>
        </div>

        {loading && (
          <p className="text-gray-500 text-sm text-center mt-10">Cargando...</p>
        )}

        {!loading && contactos.length === 0 && (
          <p className="text-gray-400 text-sm text-center mt-10">No hay contactos aún.</p>
        )}

        <div className="max-w-3xl mx-auto space-y-px">
          {contactos.map(c => (
            <div
              key={c.id}
              className="bg-white border border-gray-200 px-5 py-3 flex justify-between items-center"
            >
              <div>
                <p className="text-gray-800 font-medium">{c.nombre} {c.apellidos}</p>
                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() => navigate(`/contacto/${c.id}/editar`)}
                    className="bg-gray-700 hover:bg-gray-800 text-white text-xs px-2 py-0.5 rounded"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleEliminar(c.id, `${c.nombre} ${c.apellidos}`)}
                    className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-0.5 rounded"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
              {c.fecha_nacio && (
                <span className="text-blue-400 text-sm">{formatFecha(c.fecha_nacio)}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
