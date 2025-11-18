import type { GastoRepository } from "../repositories/GastoRepository";

export class EliminarGasto {

    private readonly repository: GastoRepository;

    constructor(repository: GastoRepository) {
        this.repository = repository;
    };

    async execute(id: number): Promise<{ ok: boolean, mensaje: string}> {
        
        if (typeof id !== 'number' || Number.isNaN(id)) {
            throw new Error("ID inválido");
        }

        try {
            const resultado = await this.repository.eliminar(id);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error('Error al eliminar el gasto.');
        }

    }
};