export type EstadoPrenda = 'disponible' | 'ocupado' | 'vendido'

export type Categoria = 'Hombre' | 'Mujer' | 'Niño' | 'Niña' | 'Novias' | '15 Años' | 'Primera Comunión' | 'Accesorios'

export type Vendedor = 'Jhoan Becerra' | 'Karen' | 'Barbara'

export type TipoItem = 'alquiler' | 'venta'

export interface Prenda {
  id: number
  codigo: string
  nombre: string
  imagen_url: string
  estado: EstadoPrenda
  precio: number
  categoria?: Categoria
  talla?: string | null // ej: 38, M, 10 (opcional)
  cantidad?: number // stock (solo accesorios); resto = 1
  fechas_ocupado?: { fecha_inicio: string; fecha_fin: string }[]
}

export interface Cliente {
  id: number
  nombre: string
  telefono: string
  cedula?: string
  direccion?: string
}

export interface Alquiler {
  id: number
  codigo: string
  customer_id: number
  vendedor: Vendedor
  cedula?: string
  direccion?: string
  quien_entrega?: string
  fecha_inicio: string
  fecha_fin: string
  monto_total: number
  abono: number
  saldo_pendiente: number
  deposito?: number // se devuelve al cliente cuando trae el traje
  estado: 'activo' | 'finalizado'
}

export interface AlquilerItem {
  id: number
  rental_id: number
  garment_id: number
  precio: number
  tipo: TipoItem
}

export interface Pago {
  id: number
  rental_id: number
  monto: number
  fecha: string
}

export interface Gasto {
  id: number
  concepto: string
  categoria?: string
  monto: number
  fecha: string
}

// ── Asistencia / Nómina diaria ──

export interface Empleada {
  id: number
  nombre: string
  pin: string
  activo: boolean
}

export type EstadoJornada = 'trabajando_am' | 'almuerzo' | 'trabajando_pm' | 'cerrado'

export interface Jornada {
  id: number
  empleada_id: number
  fecha: string
  hora_entrada: string | null
  inicio_almuerzo: string | null
  fin_almuerzo: string | null
  hora_salida: string | null
  estado: EstadoJornada
  minutos_trabajados: number | null
  pago: number | null
  empleadas?: { nombre: string } // join opcional para reportes
}

// ── Trajes a la medida (Encargos) ──

export type EstadoEncargo = 'pendiente' | 'listo' | 'entregado' | 'cancelado'

export interface EncargoPago {
  id: number
  encargo_id: number
  monto: number
  fecha: string
}

export interface Encargo {
  id: number
  codigo: string
  cliente_nombre: string
  cliente_telefono?: string
  cliente_cedula?: string
  descripcion: string
  notas?: string
  precio: number
  fecha_pedido: string
  fecha_entrega: string
  estado: EstadoEncargo
  aviso_5dias_enviado_at?: string | null // recordatorio "faltan 5 días" ya enviado al sastre
  aviso_1dia_enviado_at?: string | null  // recordatorio "se entrega mañana" ya enviado al sastre
  encargo_pagos?: EncargoPago[] // join opcional
}

// Ajustes del sastre (una sola fila, id = 1). Editable desde el tab "A la medida".
export interface ConfigEncargos {
  id: number
  sastre_nombre?: string | null
  sastre_telefono?: string | null   // WhatsApp: indicativo + número, solo dígitos
  callmebot_apikey?: string | null  // clave de CallMeBot para ese número
  dias_aviso_1: number              // primer aviso: N días antes (default 5)
  dias_aviso_2: number              // segundo aviso: N días antes (default 1)
  test_solicitado_at?: string | null // el botón "Prueba" lo marca; el bot lo recoge y envía
  updated_at?: string
}

// Lo que devuelve la función registrar_marca() de Supabase
export interface ResultadoMarca {
  ok: boolean
  error?: string
  accion?: 'entrada' | 'inicio_almuerzo' | 'fin_almuerzo' | 'salida'
  empleada?: string
  hora?: string
  minutos?: number
  almuerzo_min?: number
  pago?: number
}
