import type { Gasto, GastoNuevo } from "@/core/entities/Gastos";
import { TIPO_GASTOS_VALIDOS, TIPO_TRANSACCION_VALIDO } from "../entities/Gastos";
import type { GastoRepository } from "@/core/repositories/GastoRepository";

export class CrearGasto {
    private readonly repository: GastoRepository;

    constructor(repository: GastoRepository) {
        this.repository = repository;
    };

    async execute(data: GastoNuevo): Promise<Gasto> {
        
        if (data.monto <= 0) {
            throw new Error('El monto debe ser un número positivo mayor a cero.');
        };

        if (!data.descripcion || data.descripcion.trim() === '' ) {
            throw new Error('La descripción no puede estar vacia');
        }

        if (!TIPO_GASTOS_VALIDOS.includes(data.tipo_gasto)) {
            throw new Error('Tipo inválido, valores posibles: Fijo o Variable');
        }

        if (!TIPO_TRANSACCION_VALIDO.includes(data.tipo_transaccion)) {
            throw new Error('Tipo de transacción inválido, valores posibles: Ingreso o Egreso');
        };

        try {
            const nuevoGasto = await this.repository.crear(data);
            return nuevoGasto;
        } catch (error) {
            console.error('Error en CrearGasto:', error);
            throw new Error("No se pudo registrar la transacción");
        }


    }
}