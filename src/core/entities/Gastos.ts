
// TYPES FIJOS - EN BDD DEFINIMOS CON CHECK
export type TipoGasto = 'Fijo' | 'Variable';
export type TipoTransaccion = 'Ingreso' | 'Egreso';
export type DireccionOrdenamiento = 'asc' | 'desc';
export type GastoColumnaOrdenamiento = 'fecha' | 'monto';

// VALIDACIONES DE TIPO PARA EXPORTAR
export const TIPO_GASTOS_VALIDOS: TipoGasto[] = ['Fijo', 'Variable'];
export const TIPO_TRANSACCION_VALIDO: TipoTransaccion[] = ['Ingreso', 'Egreso'];
export const ORDEN_DIRECCION_VALIDO: DireccionOrdenamiento[] = ['asc', 'desc'];
export const ORDENAR_POR_VALIDO: GastoColumnaOrdenamiento[] = ['fecha', 'monto'];

// INTERFACES
export interface GastoFiltros {
    tipo_transaccion?: TipoTransaccion,
    tipo_gasto?: TipoGasto,
    orden?: DireccionOrdenamiento,
    ordenar_por?: GastoColumnaOrdenamiento,
    fecha_desde?: string,
    fecha_hasta?: string,
    busqueda?: string,
    limit?: number,
    offset?: number
};

export interface Gasto {
    id: number;
    created_at: string;
    descripcion: string;
    monto: number;
    fecha: string;
    categoria?: string;
    tipo_transaccion: TipoTransaccion;
    tipo_gasto: TipoGasto
};

export type GastoNuevo = Omit<Gasto, 'id' | 'created_at'>;
export type GastoActualizable = Partial<GastoNuevo>;
