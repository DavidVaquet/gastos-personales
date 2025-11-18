import { useCallback } from "react";
import { GastoCreateForm } from "./components/GastosNewForm";
import { GastoTable } from "./components/Table";
import { useGastosMutation } from "./hooks/useGastosMutation";
import type { GastoNuevo } from "@/core/entities/Gastos";
import toast from "react-hot-toast";

function App() {
  const { crearNuevoGasto } = useGastosMutation();

  const handleCreateGasto = useCallback(
    (nuevoGasto: GastoNuevo) => {
      crearNuevoGasto.mutate(nuevoGasto, {
        onSuccess: () => {
          toast.success("Gasto creado exitosamente");
        },
        onError: (error) => {
          toast.error(error.message);
          console.error("Error al crear el gasto:", error);
        },
      });
    },
    [crearNuevoGasto]
  );

  return (
    <section className="w-full flex flex-col bg-white">
      <div className="mb-10">
        <GastoCreateForm
          onCreate={handleCreateGasto}
          isCreating={crearNuevoGasto.isPending}
        />
      </div>

      <div>
        <GastoTable />
      </div>
    </section>
  );
}

export default App;
