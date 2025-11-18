import { useQuery } from "@tanstack/react-query";
import { di } from "@/core/config/dependencies";
import type { GastoFiltros } from "@/core/entities/Gastos";

const { obtenerGastos } = di;

export const useObtenerGastos = (filtros?: GastoFiltros) => {
    return useQuery({
        queryKey: ['gastos', filtros],
        queryFn: () => obtenerGastos.execute(filtros),
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        placeholderData: (prev) => prev
    })
}