import { useEffect, useState } from "react";
import type { Order, OrderStatus } from "@/api/types";
import { useUpdateRestauranteOrder } from "@/api/OrderApi";
import { ORDER_STATUS } from "../../../config/order-status-config";
import { formatDeliveryAddress, formatOrderTotal } from "@/lib/orderUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  order: Order;
};

function OrderItemsCard({ order }: Props) {
  const updateRestauranteOrderRequest = useUpdateRestauranteOrder();
  const [status, setStatus] = useState<OrderStatus>(order.status);

  useEffect(() => {
    setStatus(order.status);
  }, [order.status]);

  const handleStatusChange = async (newStatus: OrderStatus) => {
    await updateRestauranteOrderRequest.mutateAsync({
      orderId: order._id,
      status: newStatus,
    });
    setStatus(newStatus);
  };

  const getTime = () => {
    const orderDateTime = new Date(order.createdAt);
    const hours = orderDateTime.getHours();
    const minutes = orderDateTime.getMinutes();
    const paddedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    return `${hours}:${paddedMinutes}`;
  };

  return (
    <Card className="mb-4 border border-gray-200 shadow-sm">
      <CardHeader>
        <CardTitle className="grid md:grid-cols-4 gap-4 justify-between mb-3">
          <div>
            Nombre del cliente:
            <span className="ml-2 font-normal">{order.deliveryDetails.name}</span>
          </div>
          <div>
            Dirección de entrega:
            <span className="ml-2 font-normal">
              {formatDeliveryAddress(order.deliveryDetails)}
            </span>
          </div>
          <div>
            Tiempo de entrega:
            <span className="ml-2 font-normal">{getTime()}</span>
          </div>
          <div>
            Costo total:
            <span className="ml-2 font-normal">
              {formatOrderTotal(order.totalAmount)}
            </span>
          </div>
        </CardTitle>
        <Separator />
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {order.cartItems.map((cartItem, key) => (
            <span key={key}>
              <Badge variant="outline" className="mr-2">
                {cartItem.quantity}
              </Badge>
              {cartItem.name}
            </span>
          ))}
        </div>
        <div className="flex flex-col space-y-1.5 mt-2 pt-2">
          <Label htmlFor={`status-${order._id}`}>
            ¿Cuál es el estatus de la orden?
          </Label>
          <Select
            value={status}
            onValueChange={(value) => handleStatusChange(value as OrderStatus)}
          >
            <SelectTrigger id={`status-${order._id}`} className="w-full max-w-md bg-white">
              <SelectValue placeholder="Selecciona estatus" />
            </SelectTrigger>
            <SelectContent position="popper" className="bg-white">
              {ORDER_STATUS.map((statusOption, key) => (
                <SelectItem key={key} value={statusOption.value}>
                  {statusOption.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}

export default OrderItemsCard;
