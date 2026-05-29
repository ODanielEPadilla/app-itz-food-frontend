import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Restaurant } from "@/api/types";
import { Dot } from "lucide-react";

type Props = {
  restaurant: Restaurant;
};

export default function RestaurantInfo({ restaurant }: Props) {
  const restaurantName = restaurant.restaurantName || restaurant.restauranteName || "Restaurante";

  return (
    <Card className="border-slate-400">
      <CardHeader>
        <CardTitle className="text-3xl font-bold tracking-tighter text-orange-500">
          {restaurantName}
        </CardTitle>
        <CardDescription>
          {restaurant.city}, {restaurant.country}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex">
        {restaurant.cuisines.map((item, index) => (
          <span className="flex" key={index}>
            <span>{item}</span>
            {index < restaurant.cuisines.length - 1 && <Dot />}
          </span>
        ))}
      </CardContent>
    </Card>
  );
}
