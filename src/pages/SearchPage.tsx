import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  useSearchRestaurants,
  type SearchState,
} from "@/api/RestauranteApi";
import SearchBar from "@/components/Search/SearchBar";
import SearchResultsInfo from "@/components/Search/SearchResultsInfo";
import SearchResultCard from "@/components/Search/SearchResultCard";
import PaginationSelector from "@/components/Search/PaginationSelector";
import CuisineFilter from "@/components/Search/CuisineFilter";
import SortOptionsDropdown from "@/components/Search/SortOptionsDropdown";

export default function SearchPage() {
  const { city = "" } = useParams();

  const [searchState, setSearchState] = useState<SearchState>({
    searchQuery: "",
    page: 1,
    selectedCuisines: [],
    sortOptions: "bestMatch",
  });
  const [isExpanded, setIsExpanded] = useState(false);

  const { data, isLoading } = useSearchRestaurants(city, searchState);

  const setPage = (page: number) => {
    setSearchState((prev) => ({ ...prev, page }));
  };

  const setSearchQuery = ({ searchQuery }: { searchQuery: string }) => {
    setSearchState((prev) => ({ ...prev, searchQuery, page: 1 }));
  };

  const resetSearch = () => {
    setSearchState((prev) => ({ ...prev, searchQuery: "", page: 1 }));
  };

  const setSelectedCuisines = (selectedCuisines: string[]) => {
    setSearchState((prev) => ({ ...prev, selectedCuisines, page: 1 }));
  };

  const setSortOption = (
    sortOptions: "bestMatch" | "estimatedDeliveryTime" | "deliveryPrice"
  ) => {
    setSearchState((prev) => ({ ...prev, sortOptions, page: 1 }));
  };

  if (isLoading) {
    return <span>Cargando resultados...</span>;
  }

  if (!data) {
    return <span>No hay resultados para mostrar.</span>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-5">
      <div id="cuisines-list">
        <CuisineFilter
          selectedCuisines={searchState.selectedCuisines}
          onChange={setSelectedCuisines}
          isExpanded={isExpanded}
          onExpandedClick={() => setIsExpanded((prev) => !prev)}
        />
      </div>

      <div id="main-content" className="flex flex-col gap-5">
        <SearchBar
          placeHolder="Búsqueda por cocina o nombre del restaurante"
          onSubmit={setSearchQuery}
          onReset={resetSearch}
          searchQuery={searchState.searchQuery}
        />

        <div className="flex justify-between flex-col gap-3 lg:flex-row">
          <SearchResultsInfo total={data.pagination.total} city={city} />
          <SortOptionsDropdown
            sortOptions={searchState.sortOptions}
            onChange={(value) => setSortOption(value)}
          />
        </div>

        {data.data.length === 0 ? (
          <div className="rounded-lg border bg-white p-8 text-center text-gray-600">
            No se encontraron restaurantes.
          </div>
        ) : (
          <div className="space-y-4">
            {data.data.map((restaurant, key) => (
              <SearchResultCard key={key} restaurant={restaurant} />
            ))}
          </div>
        )}

        <PaginationSelector
          page={data.pagination.page}
          pages={data.pagination.pages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
