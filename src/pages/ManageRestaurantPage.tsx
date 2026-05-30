import {
  useCreateRestaurant,
  useGetRestaurante,
  useUpdateRestaurant,
} from "@/api/RestauranteApi";
import { useGetRestaurantOrders } from "@/api/OrderApi";
import ManageRestaurantForm from "@/forms/manage-restaurant-form/ManageRestaurantForm";
import OrderItemsCard from "@/components/orders/OrderItemsCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ManageRestaurantPage() {
  const createRestaurantRequest = useCreateRestaurant();
  const updateRestaurantRequest = useUpdateRestaurant();
  const { data: restaurante, isLoading: isGetLoading } = useGetRestaurante();
  const { data: orders } = useGetRestaurantOrders();
  const isEditing = !!restaurante;

  return (
    <Tabs defaultValue="orders">
      <TabsList>
        <TabsTrigger
          className="border-orange-500 hover:bg-orange-500 hover:border-gray-400 mr-2"
          value="orders"
        >
          Ordenes
        </TabsTrigger>
        <TabsTrigger
          className="border-orange-500 hover:bg-orange-500 hover:border-gray-400 mr-2"
          value="manage-restaurant"
        >
          Administrar restaurante
        </TabsTrigger>
      </TabsList>
      <TabsContent value="orders">
        {orders?.map((order) => (
          <OrderItemsCard order={order} key={order._id} />
        ))}
      </TabsContent>
      <TabsContent value="manage-restaurant">
        <ManageRestaurantForm
          restaurant={restaurante}
          onSave={
            isEditing
              ? updateRestaurantRequest.mutate
              : createRestaurantRequest.mutate
          }
          isLoading={
            createRestaurantRequest.isPending ||
            updateRestaurantRequest.isPending ||
            isGetLoading
          }
        />
      </TabsContent>
    </Tabs>
  );
}
