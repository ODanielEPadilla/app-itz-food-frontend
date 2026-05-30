import type { Order } from "@/api/types";
import { Progress } from "@/components/ui/progress";
import { ORDER_STATUS } from "../../../config/order-status-config";
import OrderStatusMessage from "./OrderStatusMessage";

type Props = {
  order: Order;
};

function OrderStatusHeader({ order }: Props) {
  const getExpectedDelivery = () => {
    const created = new Date(order.createdAt);

    created.setMinutes(
      created.getMinutes() + parseInt(order.restaurant.estimatedDeliveryTime.toString())
    );

    const hours = created.getHours();
    const minutes = created.getMinutes();
    const paddedMinutes = minutes < 10 ? `0${minutes}` : minutes;

    return `${hours}:${paddedMinutes}`;
  };

  const getOrderStatusInfo = () => {
    return (
      ORDER_STATUS.find((o) => o.value === order.status) || ORDER_STATUS[0]
    );
  };

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tighter flex flex-col gap-5 md:flex-row md:justify-between md:items-center">
        <span>Order Status: {getOrderStatusInfo().label}</span>
        <OrderStatusMessage status={getOrderStatusInfo().value} />
        <span className="text-base font-semibold">
          Expected by: {getExpectedDelivery()}
        </span>
      </h1>
      <Progress
        className="animate-pulse bg-orange-500"
        value={getOrderStatusInfo().progressValue}
      />
    </>
  );
}

export default OrderStatusHeader;
