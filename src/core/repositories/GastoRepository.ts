import type { Gasto, GastoActualizable, GastoFiltros, GastoNuevo } from "../entities/Gastos";

export interface GastoRepository {

    // Obtenemos todos los gastos
    obtenerTodos(filtros?: GastoFiltros): Promise<Gasto[]>;
    // Creamos un gasto
    crear(Gasto: GastoNuevo): Promise<Gasto>;
    // Actualziar un gasto
    actualizar(id: number, cambios: GastoActualizable): Promise<Gasto>;
    // Eliminar un gasto
    eliminar(id: number): Promise <{ ok: boolean, mensaje: string }>;
};