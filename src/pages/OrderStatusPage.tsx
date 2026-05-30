import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useGetOrders } from "@/api/OrderApi";
import LoadingButton from "@/components/LoadingButton";
import OrderStatusDetail from "@/components/orders/OrderStatusDetail";
import OrderStatusHeader from "@/components/orders/OrderStatusHeader";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function OrderStatusPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: orders, isLoading } = useGetOrders();
  const success = searchParams.get("success");

  useEffect(() => {
    if (success !== "true") return;

    Object.keys(sessionStorage).forEach((key) => {
      if (key.startsWith("cartItems-")) {
        sessionStorage.removeItem(key);
      }
    });
    toast.success("¡Pago realizado con éxito!");
    setSearchParams({}, { replace: true });
  }, [success, setSearchParams]);

  if (isLoading) {
    return <LoadingButton />;
  }

  if (!orders || orders.length === 0) {
    return <h1>No hay ordenes para mostrar</h1>;
  }

  return (
    <div className="space-y-10">
      {orders.map((order) => (
        <div
          className="flex flex-col space-y-10 bg-gray-50 p-10 rounded-lg border border-gray-200"
          key={order._id}
        >
          <OrderStatusHeader order={order} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <OrderStatusDetail order={order} />
            <AspectRatio ratio={16 / 5}>
              <img
                src={order.restaurant.imageUrl}
                className="rounded-md object-cover h-full w-full"
                alt={order.restaurant.restaurantName || order.restaurant.restauranteName}
              />
            </AspectRatio>
          </div>
        </div>
      ))}
    </div>
  );
}
