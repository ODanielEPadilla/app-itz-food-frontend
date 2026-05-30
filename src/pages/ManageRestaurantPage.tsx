import {
  useCreateRestaurant,
  useGetRestaurante,
  useUpdateRestaurant,
} from "@/api/RestauranteApi";
import { useGetRestaurantOrders } from "@/api/OrderApi";
import ManageRestaurantForm from "@/forms/manage-restaurant-form/ManageRestaurantForm";
import OrderItemsCard from "@/components/orders/OrderItemsCard";
import LoadingButton from "@/components/LoadingButton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tabTriggerClass =
  "border border-orange-500 rounded-md px-4 py-2 font-bold text-orange-600 bg-white hover:bg-orange-500 hover:text-white data-[state=active]:bg-orange-500 data-[state=active]:text-white";

export default function ManageRestaurantPage() {
  const createRestaurantRequest = useCreateRestaurant();
  const updateRestaurantRequest = useUpdateRestaurant();
  const { data: restaurante, isLoading: isGetLoading } = useGetRestaurante();
  const isEditing = !!restaurante;
  const { data: orders, isLoading: isOrdersLoading } =
    useGetRestaurantOrders(isEditing);

  return (
    <Tabs defaultValue="orders" className="w-full">
      <TabsList className="mb-6 h-auto gap-2 bg-transparent p-0">
        <TabsTrigger className={tabTriggerClass} value="orders">
          Ordenes
        </TabsTrigger>
        <TabsTrigger className={tabTriggerClass} value="manage-restaurant">
          Administrar restaurante
        </TabsTrigger>
      </TabsList>

      <TabsContent value="orders" className="space-y-4">
        {!isEditing ? (
          <p className="text-lg font-medium text-gray-600">
            Primero registra tu restaurante en la pestaña Administrar restaurante
          </p>
        ) : isOrdersLoading ? (
          <LoadingButton />
        ) : !orders || orders.length === 0 ? (
          <p className="text-lg font-medium text-gray-600">
            No hay ordenes para mostrar
          </p>
        ) : (
          orders.map((order) => <OrderItemsCard order={order} key={order._id} />)
        )}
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
