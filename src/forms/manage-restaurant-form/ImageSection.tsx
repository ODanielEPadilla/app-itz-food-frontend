import { CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { RestaurantFormData } from "./RestaurantFormSchema";

export default function ImageSection() {
  const { control, watch } = useFormContext<RestaurantFormData>();

  const existingImageUrl = watch("imageUrl");

  return (
    <div className="space-y-2">
      <CardContent>
        <CardTitle className="text-2xl font-bold">Imagen</CardTitle>
        <CardDescription>
          Agrega una imagen del restaurante
        </CardDescription>

        <div className="flex flex-col gap-8 md:w-[50%]">
          {existingImageUrl && (
            <AspectRatio ratio={16 / 9}>
              <img
                src={existingImageUrl}
                alt="Imagen actual del restaurante"
                className="rounded-md object-cover h-full w-full"
              />
            </AspectRatio>
          )}

          <FieldGroup>
            <Controller
              control={control}
              name="imageFile"
              render={({ field: { onChange, ref, name }, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Imagen del restaurante</FieldLabel>

                  <Input
                    ref={ref}
                    name={name}
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    className="bg-white"
                    aria-invalid={fieldState.invalid}
                    onChange={(event) =>
                      onChange(event.target.files?.[0] ?? undefined)
                    }
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </div>
      </CardContent>
    </div>
  );
}