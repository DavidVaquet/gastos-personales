import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Gasto, GastoActualizable, TipoGasto, TipoTransaccion } from "@/core/entities/Gastos"; 

// TIPOS FIJOS PARA LOS SELECT
const TIPO_TRANSACCION_VALIDO = ['Ingreso', 'Egreso'];
const TIPO_GASTOS_VALIDOS = ['Fijo', 'Variable'];


// TIPOS INICIALES PARA EL FORM
type GastoFormValues = {
    descripcion: string;
    monto: number;
    fecha: string; 
    categoria: string;
    tipo_gasto: TipoGasto
    tipo_transaccion: TipoTransaccion
};

interface GastoEditFormProps {
    gastoInicial: Gasto;
    onSave: (id: number, cambios: GastoActualizable) => void;
    onCancel: () => void;
    isUpdating: boolean; 
}




export function GastoEditForm({ gastoInicial, onSave, onCancel, isUpdating }: GastoEditFormProps) {
    
    
    const form = useForm<GastoFormValues>({
        defaultValues: {
            descripcion: gastoInicial.descripcion ?? "",
            monto: gastoInicial.monto ?? 0,
            fecha: gastoInicial.fecha ?? new Date().toISOString().substring(0, 10),
            categoria: gastoInicial.categoria ?? "",
            tipo_gasto: gastoInicial.tipo_gasto ?? "",
            tipo_transaccion: gastoInicial.tipo_transaccion ?? "",
        },
    });

    
    const onSubmit = (data: GastoFormValues) => {
        
        const cambios: GastoActualizable = {};
        let hasChanges = false;
        
        
        if (data.descripcion !== gastoInicial.descripcion) {
            cambios.descripcion = data.descripcion;
            hasChanges = true;
        }
        if ((data.monto, gastoInicial.monto)) {
            cambios.monto = data.monto;
            hasChanges = true;
        }
        if (data.fecha !== gastoInicial.fecha) {
            cambios.fecha = data.fecha;
            hasChanges = true;
        }
        
        if (data.categoria !== gastoInicial.categoria) {
            cambios.categoria = data.categoria;
            hasChanges = true;
        }
        if (data.tipo_gasto !== gastoInicial.tipo_gasto) {
            cambios.tipo_gasto = data.tipo_gasto;
            hasChanges = true;
        }
        if (data.tipo_transaccion !== gastoInicial.tipo_transaccion) {
            cambios.tipo_transaccion = data.tipo_transaccion;
            hasChanges = true;
        }
        
        if (!hasChanges) {
            console.warn("No se detectaron cambios, cancelando edición.");
            onCancel();
            return;
        }

        onSave(gastoInicial.id, cambios);
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                
                {/* DESCRIPCION */}
                <FormField
                    control={form.control}
                    name="descripcion"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Descripción</FormLabel>
                            <FormControl>
                                <Input placeholder="Detalle del gasto" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* MONTO */}
                <FormField
                    control={form.control}
                    name="monto"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Monto</FormLabel>
                            <FormControl>
                                <Input type="number" step="0.01" {...field}  
                                    onChange={e => field.onChange(parseFloat(e.target.value))}
                                    value={field.value || 0}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                {/* FECHA */}
                <FormField
                    control={form.control}
                    name="fecha"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Fecha</FormLabel>
                            <FormControl>
                                <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                {/* CATEGORIA*/}
                <FormField
                    control={form.control}
                    name="categoria" 
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Categoría</FormLabel>
                            <FormControl>
                                <Input type="text" placeholder="Ej: Comida, Sueldo, Viajes..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* TIPO DE GASTO  */}
                <FormField
                    control={form.control}
                    name="tipo_gasto"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tipo de Gasto</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona el tipo" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {TIPO_GASTOS_VALIDOS.map(tipo => (
                                        <SelectItem key={tipo} value={tipo}>
                                            {tipo}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* TIPO DE TRANSACCION */}
                <FormField
                    control={form.control}
                    name="tipo_transaccion"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tipo de Transacción</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona la transacción" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {TIPO_TRANSACCION_VALIDO.map(tipo => (
                                        <SelectItem key={tipo} value={tipo}>
                                            {tipo}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />


                {/* Botones */}
                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={onCancel} disabled={isUpdating}>
                        Cancelar
                    </Button>
                    <Button type="submit" disabled={isUpdating}>
                        {isUpdating ? 'Guardando...' : 'Guardar Cambios'}
                    </Button>
                </div>
            </form>
        </Form>
    );
}