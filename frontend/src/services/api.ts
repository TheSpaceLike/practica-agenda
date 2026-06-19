import type { Contacto, Direccion, Telefono, Choices } from '../types'

const BASE = '/api'

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw err
  }
  if (res.status === 204) return {} as T
  return res.json()
}

// ── Choices ───────────────────────────────────────────────────────────────────
export async function fetchChoices(): Promise<Choices> {
  const res = await fetch(`${BASE}/choices/`)
  return handleResponse<Choices>(res)
}

// ── Contactos ─────────────────────────────────────────────────────────────────
export async function fetchContactos(): Promise<Contacto[]> {
  const res = await fetch(`${BASE}/contactos/`)
  return handleResponse<Contacto[]>(res)
}

export async function fetchContacto(id: number): Promise<Contacto> {
  const res = await fetch(`${BASE}/contactos/${id}/`)
  return handleResponse<Contacto>(res)
}

export async function createContacto(data: FormData): Promise<Contacto> {
  const res = await fetch(`${BASE}/contactos/crear/`, {
    method: 'POST',
    body: data,
  })
  return handleResponse<Contacto>(res)
}

export async function updateContacto(id: number, data: FormData): Promise<Contacto> {
  const res = await fetch(`${BASE}/contactos/${id}/actualizar/`, {
    method: 'PATCH',
    body: data,
  })
  return handleResponse<Contacto>(res)
}

export async function deleteContacto(id: number): Promise<void> {
  const res = await fetch(`${BASE}/contactos/${id}/eliminar/`, { method: 'DELETE' })
  return handleResponse<void>(res)
}

// ── Dirección ─────────────────────────────────────────────────────────────────
export async function saveDireccion(contactoId: number, data: Omit<Direccion, 'id'>): Promise<Direccion> {
  const res = await fetch(`${BASE}/contactos/${contactoId}/direccion/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return handleResponse<Direccion>(res)
}

// ── Teléfonos ─────────────────────────────────────────────────────────────────
export async function createTelefono(contactoId: number, data: Omit<Telefono, 'id'>): Promise<Telefono> {
  const res = await fetch(`${BASE}/contactos/${contactoId}/telefonos/crear/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return handleResponse<Telefono>(res)
}

export async function deleteTelefono(contactoId: number, telId: number): Promise<void> {
  const res = await fetch(`${BASE}/contactos/${contactoId}/telefonos/${telId}/eliminar/`, {
    method: 'DELETE',
  })
  return handleResponse<void>(res)
}
