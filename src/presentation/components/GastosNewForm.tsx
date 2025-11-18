import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { GastoNuevo, TipoGasto, TipoTransaccion } from "@/core/entities/Gastos"; 

const TIPO_GASTOS_VALIDOS = ["Fijo", "Variable"] as const;
const TIPO_TRANSACCION_VALIDO = ['Ingreso', 'Egreso'] as const;


type GastoFormValues = Omit<GastoNuevo, "fecha"> & { fecha: string };

interface GastoCreateFormProps {
    onCreate: (nuevoGasto: GastoNuevo) => void;
    isCreating: boolean; 
}

export function GastoCreateForm({ onCreate, isCreating }: GastoCreateFormProps) {
    
    const today = new Date().toISOString().substring(0, 10);
    const form = useForm<GastoFormValues>({
        defaultValues: {
            descripcion: "",
            monto: 0,
            fecha: today,
            categoria: "",
            tipo_gasto: TIPO_GASTOS_VALIDOS[0] as TipoGasto, 
            tipo_transaccion: TIPO_TRANSACCION_VALIDO[1] as TipoTransaccion, 
        },
    });

    
    const onSubmit = (data: GastoFormValues) => {
        const nuevoGasto: GastoNuevo = {
            descripcion: data.descripcion,
            monto: data.monto,
            fecha: data.fecha,
            categoria: data.categoria,
            tipo_gasto: data.tipo_gasto,
            tipo_transaccion: data.tipo_transaccion,
        };
        
        onCreate(nuevoGasto);
        
        form.reset({ 
            descripcion: "", 
            monto: 0, 
            fecha: data.fecha, 
            categoria: "",
            tipo_gasto: data.tipo_gasto, 
            tipo_transaccion: data.tipo_transaccion, 
        });
    };

    return (
        <div className="p-6 bg-white shadow-lg rounded-xl border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 uppercase">Registrar Nuevo Gasto / Ingreso</h2>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    
                    {/* DESCRIPCION */}
                    <FormField
                        control={form.control}
                        name="descripcion"
                        rules={{ required: "La descripción es obligatoria." }}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Descripción</FormLabel>
                                <FormControl>
                                    <Input placeholder="Detalle de la transacción" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        {/* MONTO */}
                        <FormField
                            control={form.control}
                            name="monto"
                            rules={{ 
                                required: "El monto es obligatorio.",
                                min: { value: 0.01, message: "El monto debe ser mayor a cero." }
                            }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Monto</FormLabel>
                                    <FormControl>
                                        <Input type="number" step="0.01" {...field} 
                                            // 💡 CAMBIO CRÍTICO: Esta conversión asegura que RHF almacene un 'number'.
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
                            rules={{ required: "La fecha es obligatoria." }}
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
                    </div>
                    
                    {/* CATEGORIA */}
                    <FormField
                        control={form.control}
                        name="categoria" 
                        rules={{ required: "La categoría es obligatoria." }}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Categoría</FormLabel>
                                <FormControl>
                                    <Input type="text" placeholder="Ej: Comida, Sueldo, Inversión..." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        {/* TIPO DE GASTO */}
                        <FormField
                            control={form.control}
                            name="tipo_gasto"
                            rules={{ required: "El tipo de gasto es obligatorio." }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Tipo de Gasto (Fijo/Variable)</FormLabel>
                                    <Select 
                                        onValueChange={field.onChange as (value: TipoGasto) => void} 
                                        defaultValue={field.value}
                                    >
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
                            rules={{ required: "El tipo de transacción es obligatorio." }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Tipo de Transacción</FormLabel>
                                    <Select 
                                        onValueChange={field.onChange as (value: TipoTransaccion) => void} 
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecciona el tipo" />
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
                    </div>


                    
                    <div className="flex justify-end pt-4">
                        <Button type="submit" disabled={isCreating}>
                            {isCreating ? 'Registrando...' : 'Registrar Gasto'}
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
}