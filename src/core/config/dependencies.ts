import { SupabaseGastoRepository } from "@/data/repositories/SupabaseGastoRepository";
import { ObtenerGastos } from "../use-cases/ObtenerGastos";
import { CrearGasto } from "../use-cases/CrearGasto";
import { ActualizarGasto } from "../use-cases/ActualizarGasto";
import { EliminarGasto } from "../use-cases/EliminarGasto";

const supabaseRepo = new SupabaseGastoRepository();

export const di = {
    crearGasto: new CrearGasto(supabaseRepo),
    obtenerGastos: new ObtenerGastos(supabaseRepo),
    actualizarGasto: new ActualizarGasto(supabaseRepo),
    eliminarGasto: new EliminarGasto(supabaseRepo),
};