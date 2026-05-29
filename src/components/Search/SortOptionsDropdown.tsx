import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const SORT_OPTIONS = [
  { value: "bestMatch", label: "Mejor coincidencia" },
  { value: "estimatedDeliveryTime", label: "Tiempo de entrega" },
  { value: "deliveryPrice", label: "Precio de entrega" },
] as const;

type Props = {
  onChange: (value: "bestMatch" | "estimatedDeliveryTime" | "deliveryPrice") => void;
  sortOptions: string;
};

export default function SortOptionsDropdown({ onChange, sortOptions }: Props) {
  const selectedSortLabel =
    SORT_OPTIONS.find((option) => option.value === sortOptions)?.label ??
    SORT_OPTIONS[0].label;

  return (
    <div className="text-xl font-bold flex flex-col gap-3 justify-between lg:items-center lg:flex-row">
      <DropdownMenu>
        <DropdownMenuTrigger className="cursor-pointer">
          <Button variant="outline" className="w-full">
            Ordenar por: {selectedSortLabel}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {SORT_OPTIONS.map((option) => (
            <DropdownMenuItem
              key={option.value}
              className="cursor-pointer bg-white"
              onClick={() => onChange(option.value)}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
