import { useState } from 'react'
import { saveDireccion } from '../services/api'
import type { Contacto, Direccion, Choice } from '../types'

interface Props {
  contacto: Contacto
  estados: Choice[]
  onBack: () => void
}

export default function TabDireccion({ contacto, estados, onBack }: Props) {
  const dir = contacto.direccion
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  const inputClass = 'w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500'
  const labelClass = 'block text-sm text-gray-700 mb-1'
  const errorClass = 'text-red-500 text-xs mt-1'

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({})
    setLoading(true)
    const fd = new FormData(e.currentTarget)
    const data = Object.fromEntries(fd.entries()) as Omit<Direccion, 'id'>

    try {
      await saveDireccion(contacto.id, data)
      setSaved(true)
    } catch (err) {
      setErrors(err as Record<string, string[]>)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="p-6 space-y-4">
        {saved && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2 rounded">
            Dirección actualizada correctamente.
          </div>
        )}

        <div>
          <label className={labelClass}>Calle*</label>
          <input name="calle" type="text" defaultValue={dir?.calle ?? ''} className={inputClass} />
          {errors.calle && <p className={errorClass}>{errors.calle[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Numero exterior*</label>
          <input name="numero_exterior" type="text" defaultValue={dir?.numero_exterior ?? ''} className={inputClass} />
          {errors.numero_exterior && <p className={errorClass}>{errors.numero_exterior[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Numero interior*</label>
          <input name="numero_interior" type="text" defaultValue={dir?.numero_interior ?? ''} className={inputClass} />
          {errors.numero_interior && <p className={errorClass}>{errors.numero_interior[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Colonia*</label>
          <input name="colonia" type="text" defaultValue={dir?.colonia ?? ''} className={inputClass} />
          {errors.colonia && <p className={errorClass}>{errors.colonia[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Municipio*</label>
          <input name="municipio" type="text" defaultValue={dir?.municipio ?? ''} className={inputClass} />
          {errors.municipio && <p className={errorClass}>{errors.municipio[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Estado*</label>
          <select name="estado" defaultValue={dir?.estado ?? ''} className={inputClass}>
            <option value="">---------</option>
            {estados.map(e => (
              <option key={e.value} value={e.value}>{e.label}</option>
            ))}
          </select>
          {errors.estado && <p className={errorClass}>{errors.estado[0]}</p>}
        </div>

        <div>
          <label className={labelClass}>Referencias*</label>
          <textarea name="referencias" rows={3} defaultValue={dir?.referencias ?? ''} className={inputClass} />
          {errors.referencias && <p className={errorClass}>{errors.referencias[0]}</p>}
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
