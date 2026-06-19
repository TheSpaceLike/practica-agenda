import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { createContacto } from '../services/api'

export default function NuevoContactoPage() {
  const navigate = useNavigate()
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({})
    setLoading(true)

    const form = e.currentTarget
    const fd = new FormData(form)

    try {
      const contacto = await createContacto(fd)
      navigate(`/contacto/${contacto.id}/editar`)
    } catch (err) {
      setErrors(err as Record<string, string[]>)
    } finally {
      setLoading(false)
    }
  }

  const inputClass = 'w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500'
  const labelClass = 'block text-sm text-gray-700 mb-1'
  const errorClass = 'text-red-500 text-xs mt-1'

  return (
    <>
      <Navbar title="Agenda - Nuevo" />
      <div className="p-4">
        <div className="max-w-3xl mx-auto border border-gray-200 bg-white">
          <form id="form-nuevo" onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="p-6 space-y-4">
              <div>
                <label className={labelClass}>Nombre*</label>
                <input name="nombre" type="text" className={inputClass} />
                {errors.nombre && <p className={errorClass}>{errors.nombre[0]}</p>}
              </div>

              <div>
                <label className={labelClass}>Apellidos*</label>
                <input name="apellidos" type="text" className={inputClass} />
                {errors.apellidos && <p className={errorClass}>{errors.apellidos[0]}</p>}
              </div>

              <div>
                <label className={labelClass}>Fotografía*</label>
                <input name="fotografia" type="file" accept="image/*"
                  className="w-full text-sm text-gray-500 file:mr-3 file:py-1 file:px-3 file:border file:border-gray-300 file:rounded file:text-sm file:bg-white file:text-gray-700 hover:file:bg-gray-50" />
                {errors.fotografia && <p className={errorClass}>{errors.fotografia[0]}</p>}
              </div>

              <div>
                <label className={labelClass}>Fecha nacio</label>
                <input name="fecha_nacio" type="date" className={inputClass} />
                {errors.fecha_nacio && <p className={errorClass}>{errors.fecha_nacio[0]}</p>}
              </div>
            </div>

            <div className="bg-gray-50 border-t border-gray-200 px-6 py-3 flex justify-end gap-2">
              <button type="button" onClick={() => navigate('/')}
                className="bg-gray-600 hover:bg-gray-700 text-white text-sm px-4 py-2 rounded">
                Cancelar
              </button>
              <button type="submit" disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm px-4 py-2 rounded">
                {loading ? 'Guardando...' : 'Crear contacto'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
