import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Banknote, Clock, Dot } from "lucide-react";
import type { Restaurant } from "@/api/types";

type Props = {
  restaurant: Restaurant;
};

export default function SearchResultCard({ restaurant }: Props) {
  const restaurantName =
    restaurant.restaurantName || restaurant.restauranteName || "Restaurante";

  const normalizedCuisines = restaurant.cuisines.flatMap((cuisine) => {
    const cleaned = cuisine.trim();
    if (cleaned.startsWith("[") && cleaned.endsWith("]")) {
      try {
        const parsed = JSON.parse(cleaned);
        return Array.isArray(parsed) ? parsed : [cleaned];
      } catch {
        return [cleaned];
      }
    }
    return [cleaned];
  });

  return (
    <Link
      to={`/detail/${restaurant._id}`}
      className="grid lg:grid-cols-[2fr_3fr] gap-5 group"
    >
      <AspectRatio ratio={16 / 6}>
        <img
          src={restaurant.imageUrl}
          alt={restaurantName}
          className="h-full w-full rounded-md object-cover"
        />
      </AspectRatio>

      <div>
        <h3 className="text-2xl font-bold tracking-tight mb-2 group-hover:underline">
          {restaurantName}
        </h3>
        <div id="card-content" className="grid md:grid-cols-2 gap-2">
          <div className="flex flex-row flex-wrap">
            {normalizedCuisines.map((item, index) => (
              <span className="flex" key={index}>
                <span>{item}</span>
                {index < normalizedCuisines.length - 1 && <Dot />}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1 text-green-600">
              <Clock className="text-green-600" />
              {restaurant.estimatedDeliveryTime} mins
            </div>
            <div className="flex items-center gap-1">
              <Banknote />
              Entrega por ${restaurant.deliveryPrice}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
