import { memo } from 'react';
import type { Gasto } from '@/core/entities/Gastos';
import { TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from 'lucide-react';

interface GastoRowProps {
    gasto: Gasto;
    onEdit: (gasto: Gasto) => void;
    onDelete: (id: number) => void;
}

const GastoTableRow = memo(({ gasto, onEdit, onDelete }: GastoRowProps) => {
    const montoClass = gasto.tipo_transaccion === 'Ingreso' ? 'text-green-500' : 'text-red-500';

    return (
        <TableRow key={gasto.id}>
            <TableCell className="font-medium">{gasto.fecha}</TableCell>
            <TableCell>{gasto.descripcion}</TableCell>
            <TableCell>{gasto.categoria}</TableCell>
            <TableCell>{gasto.tipo_gasto}</TableCell>
            <TableCell>{gasto.tipo_transaccion}</TableCell>
            <TableCell className={montoClass}>
                {gasto.monto.toFixed(2)}
            </TableCell>
            <TableCell>
                <div className='flex items-center gap-3'>
                    <Button 
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-primary/80 hover:bg-muted"
                        onClick={() => onEdit(gasto)}
                        title="Editar Gasto"
                    >
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar</span>
                    </Button>

                    
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-red-500/80 hover:bg-muted"
                        onClick={() => onDelete(gasto.id)}
                        title="Eliminar Gasto"
                    >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Eliminar</span>
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    );
});

GastoTableRow.displayName = 'GastoTableRow';
export default GastoTableRow;