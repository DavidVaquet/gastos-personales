import { useObtenerGastos } from "../hooks/useGastos";
import { useGastosMutation } from "../hooks/useGastosMutation";
import type {
    Gasto,
    GastoActualizable,
    GastoFiltros,
} from "@/core/entities/Gastos";
import { useCallback, useState } from "react";
import {
    Table,
    TableBody,
    TableCaption,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import GastoTableRow from "./TablaRow";
import { GastoEditForm } from "./GastosEditForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import toast from "react-hot-toast";


export function GastoTable({ filtros }: { filtros?: GastoFiltros }) {
    // USESTATES
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [gastoAEditar, setGastoAEditar] = useState<Gasto | null>(null);

    // USEMUTATION
    const { deleteGasto, updateGasto } = useGastosMutation();

    // FETCH DE GASTOS
    const { data: gastos, isLoading, isError } = useObtenerGastos(filtros);
    const dataDisplay = gastos ?? [];

    // LOGICA PARA BOTON ELIMAR
    const handleDelete = useCallback(
        (id: number) => {
            deleteGasto.mutate(id, {
                onSuccess: (res) => {
                    toast.success(res.mensaje);
                },
                onError: (error) => {
                    toast.error(error.message || "Error desconocido al eliminar.");
                },
            });
        },
        [deleteGasto]
    );

    // ABRE EL MODAL Y GUARDA LA INFORMACION DEL GASTO A EDITAR
    const handleEdit = useCallback((gasto: Gasto) => {
        setGastoAEditar(gasto);
        setIsEditModalOpen(true);
    }, []);

    // CIERRA EL MODAL
    const handleCancelEdit = useCallback(() => {
        setIsEditModalOpen(false);
        setGastoAEditar(null);
    }, []);

    // GUARDA LA EDICION
    const handleSaveEdit = useCallback(
        (id: number, cambios: GastoActualizable) => {
            updateGasto.mutate({ id, cambios }, {
                onSuccess: () => {
                    toast.success("Gasto actualizado correctamente.");
                    handleCancelEdit();
                },
                onError: (error) => {
                    toast.error(error.message || "Error al actualizar el gasto.");
                },
            });
        },
        [updateGasto, handleCancelEdit]
    );

    if (isLoading) {
        return <p>Cargando gastos...</p>;
    }
    if (isError) {
        return <p className="text-red-500">Error al cargar los gastos.</p>;
    }
    if (!dataDisplay || dataDisplay.length === 0) {
        return (
            <TableCaption>No se encontraron gastos con estos filtros.</TableCaption>
        );
    }

    return (
        <>
            <Table>
                <TableCaption>
                    Tus transacciones recientes (Ingresos y Egresos).
                </TableCaption>

                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[120px]">Fecha</TableHead>
                        <TableHead>Descripción</TableHead>
                        <TableHead>Categoría</TableHead>
                        <TableHead>Tipo de Gasto</TableHead>
                        <TableHead>Tipo de Transacción</TableHead>
                        <TableHead className="text-right">Monto</TableHead>
                        <TableHead className="text-center w-[60px]">Acciones</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {dataDisplay.map((gasto) => (
                        <GastoTableRow
                            key={gasto.id}
                            gasto={gasto}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </TableBody>
            </Table>

            {/* MODAL DE EDICIÓN */}
            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>
                            {gastoAEditar ? "Editar Gasto" : "Cargando..."}
                        </DialogTitle>
                    </DialogHeader>
                    {/* FORM */}
                    {gastoAEditar && (
                        <GastoEditForm
                            gastoInicial={gastoAEditar}
                            onSave={handleSaveEdit}
                            onCancel={handleCancelEdit}
                            isUpdating={updateGasto.isPending}
                        />
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}