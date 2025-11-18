import type { GastoRepository } from "../repositories/GastoRepository";
import type { GastoFiltros, Gasto } from "../entities/Gastos";
import { ORDEN_DIRECCION_VALIDO, ORDENAR_POR_VALIDO, TIPO_GASTOS_VALIDOS, TIPO_TRANSACCION_VALIDO } from "../entities/Gastos";

export class ObtenerGastos {
    
    private readonly repository: GastoRepository;

    constructor(repository: GastoRepository) {
        this.repository = repository;
    };

    async execute(filtros?: GastoFiltros): Promise<Gasto[]> {

        if (filtros?.limit && (typeof filtros.limit != 'number' || filtros.limit <= 0)) {
            throw new Error('El limite de los resultados debe ser un numero positivo mayor a cero');
        };

        if (filtros?.offset && (typeof filtros.offset !== 'number' || filtros.offset < 0)) {
            throw new Error('El offset de los resultados debe ser de tipo número')
        };

        if (filtros?.orden && !ORDEN_DIRECCION_VALIDO.includes(filtros.orden)) {
            throw new Error('El filtro de orden debe contener los valores asc o desc');
        };

        if (filtros?.ordenar_por && !ORDENAR_POR_VALIDO.includes(filtros.ordenar_por)) {
            throw new Error('El filtro de ordenar por debe contener los valores fecha o monto');
        };

        if (filtros?.tipo_gasto && !TIPO_GASTOS_VALIDOS.includes(filtros.tipo_gasto)) {
            throw new Error('El filtro de tipo de gasto debe contener los valores fijo o variable');
        }

        if (filtros?.tipo_transaccion && !TIPO_TRANSACCION_VALIDO.includes(filtros.tipo_transaccion)) {
            throw new Error('El filtro de tipo de gasto debe contener los valores ingreso o egreso');
        }

        if (filtros?.busqueda !== undefined && filtros.busqueda.trim() === '') {
            throw new Error('El término de búsqueda no puede estar vacío.');
        }

        try {
            const gastos = await this.repository.obtenerTodos(filtros);
            return gastos;
        } catch (error) {
            console.error('Error al obtener los gastos', error);
            throw new Error("Hubo un error al obtener los gastos.");
        }

    }
}