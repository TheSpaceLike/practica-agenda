import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TabContacto from '../components/TabContacto'
import TabDireccion from '../components/TabDireccion'
import TabTelefonos from '../components/TabTelefonos'
import { fetchContacto, fetchChoices } from '../services/api'
import type { Contacto, Choices, Telefono } from '../types'

type Tab = 'contacto' | 'direccion' | 'telefonos'

export default function EditarContactoPage() {
  const { pk } = useParams<{ pk: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const [contacto, setContacto] = useState<Contacto | null>(null)
  const [choices, setChoices] = useState<Choices | null>(null)
  const [loading, setLoading] = useState(true)

  const activeTab: Tab = (searchParams.get('tab') as Tab) ?? 'contacto'

  function setTab(tab: Tab) {
    setSearchParams({ tab })
  }

  useEffect(() => {
    if (!pk) return
    Promise.all([fetchContacto(Number(pk)), fetchChoices()])
      .then(([c, ch]) => { setContacto(c); setChoices(ch) })
      .finally(() => setLoading(false))
  }, [pk])

  if (loading) return (
    <>
      <Navbar title="Agenda - Editar" />
      <p className="text-gray-400 text-sm text-center mt-10">Cargando...</p>
    </>
  )

  if (!contacto || !choices) return (
    <>
      <Navbar title="Agenda - Editar" />
      <p className="text-red-500 text-sm text-center mt-10">Contacto no encontrado.</p>
    </>
  )

  const tabClass = (t: Tab) =>
    `px-4 py-2 text-sm border-b-2 cursor-pointer transition-colors ` +
    (activeTab === t
      ? 'border-gray-700 text-gray-800 font-medium'
      : 'border-transparent text-blue-500 hover:text-blue-700')

  return (
    <>
      <Navbar title="Agenda - Editar" />
      <div className="p-4">
        <div className="max-w-3xl mx-auto border border-gray-200 bg-white">

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button className={tabClass('contacto')} onClick={() => setTab('contacto')}>
              Contacto
            </button>
            <button className={tabClass('direccion')} onClick={() => setTab('direccion')}>
              Dirección
            </button>
            <button className={tabClass('telefonos')} onClick={() => setTab('telefonos')}>
              Teléfonos
            </button>
          </div>

          {/* Tab content */}
          {activeTab === 'contacto' && (
            <TabContacto
              contacto={contacto}
              onUpdated={setContacto}
              onBack={() => navigate('/')}
            />
          )}

          {activeTab === 'direccion' && (
            <TabDireccion
              contacto={contacto}
              estados={choices.estados}
              onBack={() => navigate('/')}
            />
          )}

          {activeTab === 'telefonos' && (
            <TabTelefonos
              contacto={contacto}
              tipos={choices.tipos_telefono}
              onBack={() => navigate('/')}
              onPhonesChanged={(telefonos: Telefono[]) =>
                setContacto(prev => prev ? { ...prev, telefonos } : prev)
              }
            />
          )}

        </div>
      </div>
    </>
  )
}
