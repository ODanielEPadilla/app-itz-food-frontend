import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { toast } from "sonner";
import type { RestaurantFormData } from "@/forms/manage-restaurant-form/RestaurantFormSchema";
import type { Restaurant, RestaurantSearchResponse } from "./types";

export type SearchState = {
  searchQuery: string;
  page: number;
  selectedCuisines: string[];
  sortOptions: "bestMatch" | "deliveryPrice" | "estimatedDeliveryTime";
};

export const createRestaurantRequest = async (
  restaurantFormData: FormData,
  accessToken: string
) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/api/restaurante`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: restaurantFormData,
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Error al crear restaurante:", response.status, errorText);
    let message = "Error al crear restaurante";
    try {
      const parsed = JSON.parse(errorText) as {
        message?: string;
        details?: string;
      };
      message = parsed.details
        ? `${parsed.message ?? "Error"}: ${parsed.details}`
        : (parsed.message ?? message);
    } catch {
      if (errorText) message = errorText;
    }
    throw new Error(message);
  }

  return response.json();
};

export function useGetRestaurante() {
  const { getAccessTokenSilently } = useAuth0();

  const getRestaurante = async () => {
    const accessToken = await getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });

    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/api/restaurante`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error("Error al obtener el restaurante");
    }

    return response.json();
  };

  return useQuery({
    queryKey: ["restaurants"],
    queryFn: getRestaurante,
    retry: false,
  });
}

export function useCreateRestaurant() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently, getAccessTokenWithPopup, loginWithRedirect } = useAuth0();

  const obtainAccessToken = async () => {
    try {
      return await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
        cacheMode: "off",
      });
    } catch (err: any) {
      console.warn("getAccessTokenSilently fallo:", err);

      try {
        if (getAccessTokenWithPopup) {
          return await getAccessTokenWithPopup({
            authorizationParams: {
              audience: import.meta.env.VITE_AUTH0_AUDIENCE,
            },
          });
        }
      } catch (popupErr) {
        console.warn("getAccessTokenWithPopup fallo:", popupErr);
      }

      await loginWithRedirect?.({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
          prompt: "consent",
        },
      });

      throw new Error(
        "Consent required: Por favor concede permisos en la pantalla de autorización."
      );
    }
  };

  const createRestaurant = async (restaurantData: RestaurantFormData) => {
    const accessToken = await obtainAccessToken();
    if (!accessToken) {
      throw new Error("No se pudo obtener token de acceso");
    }

    const formData = new FormData();
    formData.append("restaurantName", restaurantData.restaurantName);
    formData.append("city", restaurantData.city);
    formData.append("country", restaurantData.country);
    formData.append("deliveryPrice", restaurantData.deliveryPrice.toString());
    formData.append(
      "estimatedDeliveryTime",
      restaurantData.estimatedDeliveryTime.toString()
    );
    formData.append("cuisines", JSON.stringify(restaurantData.cuisines));
    formData.append("menuItems", JSON.stringify(restaurantData.menuItems));

    if (restaurantData.imageFile) {
      formData.append("imageFile", restaurantData.imageFile);
    }

    return createRestaurantRequest(formData, accessToken);
  };

  return useMutation({
    mutationFn: createRestaurant,
    onSuccess: () => {
      toast.success("Restaurante creado correctamente");
      queryClient.invalidateQueries({ queryKey: ["restaurants"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Error al crear restaurante"
      );
    },
  });
}

export function useUpdateRestaurant() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const updateRestaurant = async (restaurantData: RestaurantFormData) => {
    const accessToken = await getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });

    const formData = new FormData();
    formData.append("restaurantName", restaurantData.restaurantName);
    formData.append("city", restaurantData.city);
    formData.append("country", restaurantData.country);
    formData.append("deliveryPrice", restaurantData.deliveryPrice.toString());
    formData.append(
      "estimatedDeliveryTime",
      restaurantData.estimatedDeliveryTime.toString()
    );
    formData.append("cuisines", JSON.stringify(restaurantData.cuisines));
    formData.append("menuItems", JSON.stringify(restaurantData.menuItems));
    if (restaurantData.imageFile) {
      formData.append("imageFile", restaurantData.imageFile);
    }

    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/api/restaurante`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Error al actualizar restaurante");
    }

    return response.json();
  };

  return useMutation({
    mutationFn: updateRestaurant,
    onSuccess: () => {
      toast.success("Restaurante actualizado correctamente");
      queryClient.invalidateQueries({ queryKey: ["restaurants"] });
    },
    onError: () => {
      toast.error("No se pudo actualizar el restaurante");
    },
  });
}

export function useSearchRestaurants(city: string, searchState: SearchState) {
  const createSearchRequest = async (): Promise<RestaurantSearchResponse> => {
    const params = new URLSearchParams();
    params.set("searchQuery", searchState.searchQuery);
    params.set("page", searchState.page.toString());
    params.set("selectedCuisines", searchState.selectedCuisines.join(","));
    params.set("sortOption", searchState.sortOptions);

    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/api/restaurante/search/${city}?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error("Error al buscar restaurantes");
    }

    return response.json();
  };

  return useQuery({
    queryKey: ["searchRestaurants", city, searchState],
    queryFn: createSearchRequest,
  });
}

export const useGetRestaurantById = (restaurantId?: string) => {
  const getRestaurantByIdRequest = async (): Promise<Restaurant> => {
    const url = `${import.meta.env.VITE_API_BASE_URL}/api/restaurante/${restaurantId}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Error al obtener el restaurante");
    }
    return response.json();
  };

  return useQuery({
    queryKey: ["fetchRestaurant", restaurantId],
    queryFn: getRestaurantByIdRequest,
    enabled: !!restaurantId,
  });
};