import {
  useCreateRestaurant,
  useGetRestaurante,
  useUpdateRestaurant,
} from "@/api/RestauranteApi";
import ManageRestaurantForm from "@/forms/manage-restaurant-form/ManageRestaurantForm";

export default function ManageRestaurantPage() {
  const createRestaurantRequest = useCreateRestaurant();
  const updateRestaurantRequest = useUpdateRestaurant();
  const { data: restaurante, isLoading: isGetLoading } = useGetRestaurante();
  const isEditing = !!restaurante;

  return (
    <ManageRestaurantForm
      restaurant={restaurante}
      onSave={isEditing ? updateRestaurantRequest.mutate : createRestaurantRequest.mutate}
      isLoading={
        createRestaurantRequest.isPending ||
        updateRestaurantRequest.isPending ||
        isGetLoading
      }
    />
  );
}