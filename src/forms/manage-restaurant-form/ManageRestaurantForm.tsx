import { Card } from "@/components/ui/card";
import { formSchema, type RestaurantFormData } from "./RestaurantFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import DetailsSection from "./DetailsSection";
import LoadingButton from "@/components/LoadingButton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import CuisinesSection from "./CuisinesSection";
import MenuSection from "./MenuSection";
import ImageSection from "./ImageSection";
import type { Restaurant } from "@/api/types";
import { useEffect } from "react";

type Props = {
  restaurant?: Restaurant;
  onSave: (restaurantFormData: RestaurantFormData) => void;
  isLoading: boolean;
};

export default function ManageRestaurantForm({
  onSave,
  isLoading,
  restaurant,
}: Props) {
  const form = useForm<RestaurantFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      restaurantName: "",
      city: "",
      country: "",
      deliveryPrice: "100",
      estimatedDeliveryTime: "30",
      cuisines: [],
      menuItems: [{ name: "", price: "0.00" }],
      imageUrl: "",
    },
  });

  useEffect(() => {
    if (!restaurant) return;

    form.reset({
      restaurantName:
        restaurant.restaurantName || restaurant.restauranteName || "",
      city: restaurant.city,
      country: restaurant.country,
      deliveryPrice: restaurant.deliveryPrice.toString(),
      estimatedDeliveryTime: restaurant.estimatedDeliveryTime.toString(),
      cuisines: restaurant.cuisines,
      menuItems: restaurant.menuItems.map((item) => ({
        name: item.name,
        price: item.price.toString(),
      })),
      imageUrl: restaurant.imageUrl,
    });
  }, [form, restaurant]);

  const onSubmit = (formData: RestaurantFormData) => {
    onSave(formData);
  };

  return (
    <Card>
      <FormProvider {...form}>
        <form
          id="manage-restaurant-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 rounded-lg bg-gray-50 p-10"
        >
          <DetailsSection />
          <Separator />
          <CuisinesSection />
          <Separator />
          <MenuSection />
          <Separator />
          <ImageSection />

          {isLoading ? (
            <LoadingButton />
          ) : (
            <Button type="submit" className="bg-black text-white">
              Guardar
            </Button>
          )}
        </form>
      </FormProvider>
    </Card>
  );
}