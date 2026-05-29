import { CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import type { RestaurantFormData } from "./RestaurantFormSchema";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MenuSection() {
  const { control } = useFormContext<RestaurantFormData>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "menuItems",
  });

  return (
    <div className="space-y-2">
      <CardContent>
        <CardTitle className="text-2xl font-bold">
          Menú del Restaurante
        </CardTitle>

        <CardDescription>
          Crea tu menú y asigna a cada item un nombre y un precio
        </CardDescription>

        <FieldGroup className="mt-4 space-y-4">
          {fields.map((item, index) => (
            <div key={item.id} className="flex items-start gap-4">
              <Controller
                control={control}
                name={`menuItems.${index}.name`}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="flex-1">
                    <FieldLabel>Nombre del item</FieldLabel>
                    <Input
                      {...field}
                      placeholder="Ej: Hamburguesa"
                      className="bg-white"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                control={control}
                name={`menuItems.${index}.price`}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid} className="w-32">
                    <FieldLabel>Precio</FieldLabel>
                    <Input
                      {...field}
                      placeholder="Ej: 80"
                      className="bg-white"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Button
                type="button"
                variant="destructive"
                className="mt-6"
                onClick={() => remove(index)}
                disabled={fields.length === 1}
              >
                Eliminar
              </Button>
            </div>
          ))}
        </FieldGroup>

        <Button
          type="button"
          className="mt-4"
          onClick={() => append({ name: "", price: "" })}
        >
          Agregar item
        </Button>
      </CardContent>
    </div>
  );
}
