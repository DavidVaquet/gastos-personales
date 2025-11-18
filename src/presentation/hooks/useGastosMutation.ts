import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { GastoActualizable, GastoNuevo } from "@/core/entities/Gastos";
import { di } from "@/core/config/dependencies";

const { crearGasto, actualizarGasto, eliminarGasto } = di;

interface ActualizarGastoPayload {
    id: number;
    cambios: GastoActualizable;
}

export const useGastosMutation = () => {
    const qc = useQueryClient();
    const invalidar = () => qc.invalidateQueries({ queryKey: ['gastos'], exact: false });

    const crearNuevoGasto = useMutation({
        mutationFn: (data: GastoNuevo) => crearGasto.execute(data),
        onSuccess: () => {
            invalidar();
        }
    });

    const updateGasto = useMutation({
        mutationFn: (payload: ActualizarGastoPayload) => actualizarGasto.execute(payload.id, payload.cambios),
        onSuccess: () => {
            invalidar();
        }
    });

    const deleteGasto = useMutation({
        mutationFn: (id: number) => eliminarGasto.execute(id),
        onSuccess: () => {
            invalidar()
        }
    });

    return { crearNuevoGasto, updateGasto, deleteGasto };
}