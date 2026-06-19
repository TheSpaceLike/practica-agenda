export interface Contacto {
  id: number
  nombre: string
  apellidos: string
  fotografia?: string | null
  fotografia_url?: string | null
  fecha_nacio?: string | null
  direccion?: Direccion | null
  telefonos?: Telefono[]
}

export interface Direccion {
  id?: number
  calle: string
  numero_exterior: string
  numero_interior?: string
  colonia: string
  municipio: string
  estado: string
  referencias?: string
}

export interface Telefono {
  id: number
  tipo: string
  alias: string
  numero: string
}

export interface Choice {
  value: string
  label: string
}

export interface Choices {
  estados: Choice[]
  tipos_telefono: Choice[]
}
