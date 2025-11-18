import { supabase } from "../supabase-client";
import type { GastoRepository } from "@/core/repositories/GastoRepository";
import type { Gasto, GastoNuevo, GastoActualizable, GastoFiltros } from "@/core/entities/Gastos";

const TABLA = 'gastos';

export class SupabaseGastoRepository implements GastoRepository {

    // CREAR GASTOS
    async crear(gasto: GastoNuevo): Promise<Gasto> {
        const { data, error } = await supabase.from(TABLA).insert(gasto).select().single();

        if (error) {
            console.error('Error al insertar el gasto', error);
            throw new Error(`Error en la base de datos al crear: ${error.message}`);
        }

        return data as Gasto;
    };

    // OBTENER GASTOS
    async obtenerTodos(filtros?: GastoFiltros): Promise<Gasto[]> {
        let query = supabase.from(TABLA).select('*');

        if (filtros?.tipo_transaccion) {
            query = query.eq('tipo_transaccion', filtros.tipo_transaccion);
        };

        if (filtros?.fecha_desde) {
            query = query.gte('fecha', filtros.fecha_desde);
        };

        if (filtros?.fecha_hasta) {
            query = query.lte('fecha', filtros.fecha_hasta);
        };

        if (filtros?.busqueda) {
            const termino = `%${filtros.busqueda}%`; 
            query = query.ilike('descripcion', termino);
        };

        const columnaOrden = filtros?.ordenar_por || 'fecha';
        const direccion = filtros?.orden || 'desc';
        const direccionAscendente = direccion === 'asc';
        query = query.order(columnaOrden, { ascending: direccionAscendente });

        // PAGINACION
        if (filtros?.limit) {
            query = query.limit(filtros.limit);
        }

        if (filtros?.offset) {
            query = query.range(filtros.offset, filtros.offset + (filtros.limit || 100) - 1);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error al obtener los gastos', error);
            throw new Error(`Error en la base de datos al obtener los gastos: ${error.message}`);
        };

        if (!data) throw new Error(`No hay gastos para mostrar`);

        return data as Gasto[];
    }

    // ACTUALIZAR GASTOS
    async actualizar(id: number, cambios: GastoActualizable): Promise<Gasto> {
        const { data, error } = await supabase.from(TABLA).update(cambios).eq('id', id).select().single();

        if (error) {
            console.error('Error al actualizar el gasto', error);
            throw new Error(`Error en la base de datos al actualizar: ${error.message}`);
        }

        if (!data) {
             throw new Error(`No se encontró el gasto con ID ${id} para actualizar.`);
        }

        return data as Gasto
    };

    // ELIMINAR GASTOS
    async eliminar(id: number): Promise<{ ok: boolean; mensaje: string; }> {
        const { error, status } = await supabase.from(TABLA).delete().eq('id', id);

        if (error) {
            console.error('Error al eliminar el gasto', error);
            throw new Error(`Error en la base de datos al eliminar: ${error.message}`);
        };

        return {
            ok: status === 204,
            mensaje: `Gasto ID:${id} eliminado con éxito`
        };

    }


}