import { CardDescription, CardHeader,
     CardTitle, CardContent} from '@/components/ui/card';
import {useFormContext, Controller } from "react-hook-form";
import { type RestaurantFormData } from "./RestaurantFormSchema";
import { Field, FieldError,FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function DetailsSection() {
    const { control } = useFormContext();
    return (
        <div className="space-y-2">
            <div>
                <h2 className='text-2xl font-bold'>
                    Detalles
                </h2>
                <CardDescription>
                    Detalles del restaurante
                </CardDescription>
            </div>
            <CardContent>
                <FieldGroup>
                    <Controller
                        control={control}
                        name="restaurantName"
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Nombre del restaurante</FieldLabel>
                                <Input
                                {...field}
                                id="restaurantName"
                                placeholder="Ej: Restaurante ITZ"
                                aria-invalid={fieldState.invalid}
                                className='bg-white'
                                />
                                { fieldState.invalid && (
                                   <FieldError
                                   errors={[fieldState.error]}
                                   />
                                )}
                            </Field>
                        )}
                    />
                </FieldGroup>
                <div className='flex gap-4'>
                    <FieldGroup className='flex-1'>
                        <Controller
                            control={control}
                            name="city"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Ciudad</FieldLabel>
                                    <Input
                                    {...field}
                                    id="city"
                                    placeholder="Ej: Zacatecas"
                                    aria-invalid={fieldState.invalid}
                                    className='bg-white'
                                    />
                                    { fieldState.invalid && (
                                        <FieldError
                                        errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                    <FieldGroup className='flex-1'>
                        <Controller
                            control={control}
                            name="country"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>País</FieldLabel>
                                    <Input
                                    {...field}
                                    id="country"
                                    placeholder="Ej: México"
                                    aria-invalid={fieldState.invalid}
                                    className='bg-white'
                                    />
                                    { fieldState.invalid && (
                                        <FieldError
                                        errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                   </div>
                     <div className='flex gap-4'> 

                    <FieldGroup>
                        <Controller
                            control={control}
                            name="deliveryPrice"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}
                                       className='max-w-[25% md:max-w-[50%]'
                                       >
                                    <FieldLabel>Precio de entrega</FieldLabel>
                                    <Input
                                    {...field}
                                    id="deliveryPrice"
                                    placeholder="Ej: 100.00"
                                    aria-invalid={fieldState.invalid}
                                    className='bg-white'
                                    />
                                    { fieldState.invalid && (
                                        <FieldError
                                        errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                    <FieldGroup>
                        <Controller
                            control={control}
                            name="estimatedDeliveryTime"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}
                                        className='max-w-[25%] md:max-w-[50%]'
                                >
                                    <FieldLabel>Tiempo estimado de entrega (minutos)</FieldLabel>
                                    <Input
                                    {...field}
                                    id="estimatedDeliveryTime"
                                    placeholder="Ej: 30"
                                    aria-invalid={fieldState.invalid}
                                    className='bg-white'
                                    />
                                    { fieldState.invalid && (
                                        <FieldError
                                        errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>
                </div>
            </CardContent>
        </div>
    )
}
