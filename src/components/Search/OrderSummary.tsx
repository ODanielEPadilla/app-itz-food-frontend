import type { CartItem, Restaurant } from "@/api/types";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Trash } from "lucide-react";

type Props = {
  restaurant: Restaurant;
  cartItems: CartItem[];
  removeFromCart: (cartItem: CartItem) => void;
};

export default function OrderSummary({ restaurant, cartItems, removeFromCart }: Props) {
  const getTotalCost = () => {
    const total = cartItems.reduce(
      (acc, cartItem) => acc + cartItem.price * cartItem.quantity,
      0
    );
    return total + Number(restaurant.deliveryPrice);
  };

  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight flex justify-between">
          <span>Su orden</span>
          <span>${getTotalCost().toFixed(2)}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {cartItems.map((item, key) => (
          <div className="flex justify-between mb-2 mt-2" key={key}>
            <span>
              <Badge variant="outline" className="mr-2">
                {item.quantity}
              </Badge>
              {item.name}
            </span>
            <span className="flex items-center gap-1">
              <Trash
                className="cursor-pointer"
                color="red"
                size={20}
                onClick={() => removeFromCart(item)}
              />
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
        <Separator />
        <div className="flex justify-between mb-2 mt-2">
          <span>Costo de envío</span>
          <span>${Number(restaurant.deliveryPrice).toFixed(2)}</span>
        </div>
        <Separator />
      </CardContent>
    </>
  );
}
