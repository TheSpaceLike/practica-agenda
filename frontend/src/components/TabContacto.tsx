import { useState } from 'react'
import { updateContacto } from '../services/api'
import type { Contacto } from '../types'

interface Props {
  contacto: Contacto
  onUpdated: (c: Contacto) => void
  onBack: () => void
}

export default function TabContacto({ contacto, onUpdated, onBack }: Props) {
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(false)

  const inputClass = 'w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500'
  const labelClass = 'block text-sm text-gray-700 mb-1'
  const errorClass = 'text-red-500 text-xs mt-1'
  const today = new Date().toISOString().split('T')[0]

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({})
    setLoading(true)
    const fd = new FormData(e.currentTarget)
  
    const foto = fd.get('fotografia') as File
    if (!foto || foto.size === 0) fd.delete('fotografia')

    try {
      const updated = await updateContacto(contacto.id, fd)
      onUpdated(updated)
    } catch (err) {
      setErrors(err as Record<string, string[]>)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <div className="p-6 space-y-4">
        <div>
          <label className={labelClass}>Nombre*</label>
          <input name="nombre" type="text" defaultValue={contacto.nombre} className={inputClass} />
          {errors.nombre && <p className={errorClass}>{errors.nombre[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Apellidos*</label>
          <input name="apellidos" type="text" defaultValue={contacto.apellidos} className={inputClass} />
          {errors.apellidos && <p className={errorClass}>{errors.apellidos[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Fotografía*</label>
          {contacto.fotografia_url && (
            <div className="flex mb-1">
              <span className="border border-gray-300 text-xs px-2 py-1 bg-gray-50 text-gray-600">Actualmente</span>
              <a href={contacto.fotografia_url} target="_blank"
                className="border border-l-0 border-gray-300 text-xs px-2 py-1 text-blue-500 hover:underline bg-white">
                {contacto.fotografia?.split('/').pop()}
              </a>
            </div>
          )}
          <div className="flex items-center gap-2">
            {contacto.fotografia_url && (
              <span className="border border-gray-300 text-xs px-2 py-1 bg-gray-50 text-gray-600">Modificar</span>
            )}
            <input name="fotografia" type="file" accept="image/*"
              className="text-sm text-gray-500 file:mr-3 file:py-1 file:px-3 file:border file:border-gray-300 file:rounded file:text-sm file:bg-white file:text-gray-700 hover:file:bg-gray-50" />
          </div>
          {errors.fotografia && <p className={errorClass}>{errors.fotografia[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Fecha nacio</label>
          <input name="fecha_nacio" type="date" max={today} defaultValue={contacto.fecha_nacio ?? ''} className={inputClass} />
          {errors.fecha_nacio && <p className={errorClass}>{errors.fecha_nacio[0]}</p>}
        </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200 px-6 py-3 flex justify-end gap-2">
        <button type="button" onClick={onBack}
          className="bg-gray-600 hover:bg-gray-700 text-white text-sm px-4 py-2 rounded">
          Regresar
        </button>
        <button type="submit" disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm px-4 py-2 rounded">
          {loading ? 'Guardando...' : 'Actualizar contacto'}
        </button>
      </div>
    </form>
  )
}
