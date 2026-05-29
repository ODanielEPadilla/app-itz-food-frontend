import { z } from "zod";

export const formSchema = z
  .object({
  restaurantName: z.string().min(1, "El nombre del restaurante es requerido"),

  city: z.string().min(1, "El nombre de la ciudad es requerido"),

  country: z.string().min(1, "El nombre del país es requerido"),

  deliveryPrice: z
    .string()
    .min(1, "Precio de entrega es requerido")
    .refine((val) => !isNaN(Number(val)), {
      message: "El precio de entrega debe ser un número válido",
    }),

  estimatedDeliveryTime: z
    .string()
    .min(1, "El tiempo estimado de entrega es requerido")
    .refine((val) => !isNaN(Number(val)), {
      message: "El tiempo estimado de entrega debe ser un número válido",
    }),

  cuisines: z
    .array(z.string())
    .min(1, "Por favor selecciona un item de cocina"),

  menuItems: z
    .array(
      z.object({
        name: z.string().min(1, "El nombre debe tener al menos 1 caracter"),
        price: z
          .string()
          .min(1, "El precio es requerido")
          .refine((val) => !isNaN(Number(val)), {
            message: "El precio debe ser un número válido",
          }),
      })
    )
    .min(1, "El menú debe contener al menos un item"),

    imageFile: z.instanceof(File, { message: "Imagen inválida" }).optional(),
    imageUrl: z.string().optional(),
  })
  .refine((data) => data.imageFile || data.imageUrl, {
    message: "Imagen es requerida",
    path: ["imageFile"],
  });

export type RestaurantFormData = z.infer<typeof formSchema>;
