import type { Gasto, GastoActualizable } from "../entities/Gastos";
import type { GastoRepository } from "../repositories/GastoRepository";
import { TIPO_GASTOS_VALIDOS, TIPO_TRANSACCION_VALIDO } from "../entities/Gastos";

export class ActualizarGasto {

    private readonly repository: GastoRepository;

    constructor(repository: GastoRepository) {
        this.repository = repository;
    };

    async execute(id: number, cambios: GastoActualizable): Promise<Gasto> {

        if (typeof id !== 'number' || Number.isNaN(id)) {
            throw new Error("ID inválido");
        }

        // PREVIENE UNA LLAMADA INECESARIA A LA BD
        if (Object.keys(cambios).length === 0) {
            throw new Error("No se mandaron cambios para realizar");
        };

        if (cambios.tipo_gasto && !TIPO_GASTOS_VALIDOS.includes(cambios.tipo_gasto)) {
            throw new Error("Tipo de gasto inválido, se permite Fijo o Variable");
        };

        if (cambios.tipo_transaccion && !TIPO_TRANSACCION_VALIDO.includes(cambios.tipo_transaccion)) {
            throw new Error("Tipo de transacción inválido, se permite Ingreso o Egreso");
        };

        if (cambios.descripcion !== undefined) {
            if (cambios.descripcion.trim() === '') {
                throw new Error("La descripción no puede estar vacía")
            }
        };

        try {
            const productoActualizado = await this.repository.actualizar(id, cambios);
            return productoActualizado;
        } catch (error) {
            console.error('Error en ActualizarGasto:', error);
            throw new Error('Ocurrió un error al actualizar el gasto.')
        }

        
    }


}