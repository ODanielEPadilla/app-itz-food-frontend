import type { Order } from "@/api/types";
import { formatDeliveryAddress, formatOrderTotal } from "@/lib/orderUtils";
import { Separator } from "@/components/ui/separator";

type Props = {
  order: Order;
};

const OrderStatusDetail = ({ order }: Props) => {
  return (
    <div className="space-y-5">
      <div className="flex flex-col">
        <span className="font-bold">Entregar a:</span>
        <span>{order.deliveryDetails.name}</span>
        <span>{formatDeliveryAddress(order.deliveryDetails)}</span>
      </div>
      <div className="flex flex-col">
        <span className="font-bold">Tu orden</span>
        <ul>
          {order.cartItems.map((item, index) => (
            <li key={`${item.menuItemId}-${index}`}>
              {item.name} x {item.quantity}
            </li>
          ))}
        </ul>
      </div>
      <Separator />
      <div className="flex flex-col">
        <span className="font-bold">Total</span>
        <span>{formatOrderTotal(order.totalAmount)}</span>
      </div>
    </div>
  );
};

export default OrderStatusDetail;
