import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardFooter, CardHeader, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { type BackEndUser } from '@/api/types';
import { useEffect } from 'react';

const formSchema = z.object({
    email: z.string().email('Email inválido').optional(),
    name: z.string().nonempty('El nombre debe de ser requerido')
            .min(3, 'El nombre debe de tener al menos 3 caracteres'),
    address: z
      .string()
      .min(5, "Escribe la calle y número (mínimo 5 caracteres)"),
    city: z.string().min(2, "Ciudad debe tener al menos 2 caracteres"),
    country: z.string().min(2, "País debe tener al menos 2 caracteres"),
}); // Fin de formSchema

export type UserFormData = z.infer<typeof formSchema>;

type Props = {
    onSave: (userProfileData: UserFormData) => void;
    getUser: BackEndUser;
    title?: string;
    buttonText?: string;
}

export default function UserProfileForm({
  onSave,
  getUser,
  title = "Perfil del Usuario",
  buttonText = "Actualizar",
}: Props) {

  const form = useForm<UserFormData>({
    defaultValues: {
      email: getUser.email ?? "",
      name: getUser.name ?? "",
      address: getUser.address ?? "",
      city: getUser.city ?? "",
      country: getUser.country ?? "",
    },
    resolver: zodResolver(formSchema),
    mode: "onSubmit",
  });

  function onSubmit(data: UserFormData) {
    onSave({
      ...data,
      email: data.email || getUser.email,
    });
  }

  useEffect(() => {
    form.reset({
      email: getUser.email ?? "",
      name: getUser.name ?? "",
      address: getUser.address ?? "",
      city: getUser.city ?? "",
      country: getUser.country ?? "",
    });
  }, [getUser, form]);

    return (
        <Card>
            <form
                id="user-profile-form"
                onSubmit={form.handleSubmit(onSubmit)}
                className='space-y-4 bg-gray-50 rounded-lg md:p-10'
            >
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            <CardDescription>
                {title === "Confirmar detalles de entrega"
                  ? "Confirma nombre y dirección completa para la entrega (calle, ciudad y país)."
                  : "Consulta y cambia la informacion de tu perfil aqui"}
            </CardDescription>
            </CardHeader>
            <CardContent>
                <FieldGroup>
                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Email</FieldLabel>
                                <Input
                                   {...field}
                                   readOnly
                                   id="email"
                                   aria-invalid={fieldState.invalid}
                                   placeholder="Ingresa tu email"
                                   className="bg-white"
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
                        name="name"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}
                                    className='mt-4'
                            >
                                <FieldLabel>Nombre</FieldLabel>
                                <Input 
                                   {...field} 
                                   id="name"
                                   aria-invalid={fieldState.invalid}
                                   placeholder="Ingresa tu nombre"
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

                <div className='flex flex-col md:flex-row gap-4 mt-4'>
                     <FieldGroup>
                    <Controller
                        name="address"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}
                                    className='flex-1'
                            >
                                <FieldLabel>Dirección de entrega</FieldLabel>
                                <Input 
                                   {...field} 
                                   id="address"
                                   aria-invalid={fieldState.invalid}
                                   placeholder="Ej: Carr. Panamericana Km 7 La Escondida"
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
                        name="city"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}
                                    className='flex-1'
                            >
                                <FieldLabel>Ciudad</FieldLabel>
                                <Input 
                                   {...field} 
                                   id="city"
                                   aria-invalid={fieldState.invalid}
                                   placeholder="Ej: Zacatecas, ZACATECAS"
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
                        name="country"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}
                                    className='flex-1'
                            >
                                <FieldLabel>País</FieldLabel>
                                <Input 
                                   {...field} 
                                   id="country"
                                   aria-invalid={fieldState.invalid}
                                   placeholder="Ej: México"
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
                <CardFooter className='mt-4'>
                    <Field orientation="horizontal">
                        <Button type="submit"
                        form="user-profile-form"
                        className="bg-orange-500 text-white"
                        >
                            {buttonText}
                        </Button>
                    </Field>
                </CardFooter>
            </CardContent>
            </form>
        </Card>
    )
}