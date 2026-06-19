import { useState } from 'react'
import { createTelefono, deleteTelefono } from '../services/api'
import type { Contacto, Telefono, Choice } from '../types'

interface NuevoTel {
  tipo: string
  alias: string
  numero: string
}

interface Props {
  contacto: Contacto
  tipos: Choice[]
  onBack: () => void
  onPhonesChanged: (telefonos: Telefono[]) => void
}

export default function TabTelefonos({ contacto, tipos, onBack, onPhonesChanged }: Props) {
  const [telefonos, setTelefonos] = useState<Telefono[]>(contacto.telefonos ?? [])

  const [nuevos, setNuevos] = useState<(NuevoTel & { _id: number })[]>([])
  const [nextId, setNextId] = useState(0)
  const [saving, setSaving] = useState<number | null>(null)
  const [deleting, setDeleting] = useState<number | null>(null)

  function addRow() {
    setNuevos(prev => [...prev, { _id: nextId, tipo: '', alias: '', numero: '' }])
    setNextId(n => n + 1)
  }

  function cancelRow(_id: number) {
    setNuevos(prev => prev.filter(n => n._id !== _id))
  }

  function updateRow(_id: number, field: keyof NuevoTel, value: string) {
    setNuevos(prev => prev.map(n => n._id === _id ? { ...n, [field]: value } : n))
  }

  async function saveRow(_id: number) {

  const row = nuevos.find(n => n._id === _id)

  if (!row || !row.tipo || !row.alias || !row.numero) {
    alert('Completa todos los campos del teléfono.')
    return
  }

  setSaving(_id)

  try {
    const saved = await createTelefono(contacto.id, {
      tipo: row.tipo,
      alias: row.alias,
      numero: row.numero
    })

    const updated = [...telefonos, saved]

    setTelefonos(updated)
    onPhonesChanged(updated)

    setNuevos(prev => prev.filter(n => n._id !== _id))

  } finally {
    setSaving(null)
  }
}

  async function handleDelete(telId: number) {
    if (!confirm('¿Eliminar este teléfono?')) return
    setDeleting(telId)
    try {
      await deleteTelefono(contacto.id, telId)
      const updated = telefonos.filter(t => t.id !== telId)
      setTelefonos(updated)
      onPhonesChanged(updated)
    } finally {
      setDeleting(null)
    }
  }

  const inputClass = 'w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500'
  const labelClass = 'block text-sm text-gray-700 mb-1'

  return (
    <div>
      <div className="p-6 space-y-3">

        {/* Existing phones */}
        {telefonos.map(tel => (
          <div key={tel.id} className="grid grid-cols-12 gap-2 items-end">
            <div className="col-span-4">
              <label className={labelClass}>Tipo*</label>
              <select className={inputClass} value={tel.tipo} disabled>
                {tipos.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div className="col-span-3">
              <label className={labelClass}>Alias*</label>
              <input type="text" className={inputClass} value={tel.alias} disabled />
            </div>
            <div className="col-span-3">
              <label className={labelClass}>Numero*</label>
              <input type="text" className={inputClass} value={tel.numero} disabled />
            </div>
            <div className="col-span-2">
              <button
                onClick={() => handleDelete(tel.id)}
                disabled={deleting === tel.id}
                className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 text-white text-sm px-3 py-2 rounded"
              >
                {deleting === tel.id ? '...' : 'Eliminar'}
              </button>
            </div>
          </div>
        ))}

        {/* New phone rows */}
        {nuevos.map(row => (
          <div key={row._id} className="grid grid-cols-12 gap-2 items-end">
            <div className="col-span-4">
              <label className={labelClass}>Tipo*</label>
              <select
                className={inputClass}
                value={row.tipo}
                onChange={e => updateRow(row._id, 'tipo', e.target.value)}
              >
                <option value="">----------</option>
                {tipos.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div className="col-span-3">
              <label className={labelClass}>Alias*</label>
              <input
                type="text"
                className={inputClass}
                value={row.alias}
                onChange={e => updateRow(row._id, 'alias', e.target.value)}
              />
            </div>
            <div className="col-span-3">
              <label className={labelClass}>Numero*</label>
              <input
                type="text"
                className={inputClass}
                value={row.numero}
                onChange={e => updateRow(row._id, 'numero', e.target.value)}
              />
            </div>
            <div className="col-span-2 flex gap-1">
              <button
                type="button"
                onClick={() => saveRow(row._id)}
                disabled={saving === row._id}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs px-2 py-2 rounded"
              >
                {saving === row._id ? '...' : 'OK'}
              </button>
              <button
                onClick={() => cancelRow(row._id)}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-xs px-2 py-2 rounded"
              >
                Cancelar
              </button>
            </div>
          </div>
        ))}

        {/* Add button */}
        <div className="flex justify-end pt-1">
          <button
            onClick={addRow}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
          >
            Agregar teléfono
          </button>
        </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200 px-6 py-3 flex justify-end gap-2">
        <button onClick={onBack}
          className="bg-gray-600 hover:bg-gray-700 text-white text-sm px-4 py-2 rounded">
          Regresar
        </button>
        <button onClick={onBack}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded">
          Actualizar contacto
        </button>
      </div>
    </div>
  )
}
