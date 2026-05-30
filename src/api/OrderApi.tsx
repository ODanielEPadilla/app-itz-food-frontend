import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { toast } from "sonner";
import type {
  CheckOutSessionRequest,
  CheckOutSessionResponse,
  Order,
  UpdateOrderStatusRequest,
} from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const authParams = {
  authorizationParams: {
    audience: import.meta.env.VITE_AUTH0_AUDIENCE,
  },
};

export function useCreateCheckOutSession() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const createCheckOutSessionRequest = async (
    checkOutSessionRequest: CheckOutSessionRequest
  ): Promise<CheckOutSessionResponse> => {
    const accessToken = await getAccessTokenSilently(authParams);

    const res = await fetch(
      `${API_BASE_URL}/api/order/checkout/create-checkout-session`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(checkOutSessionRequest),
      }
    );

    if (!res.ok) {
      throw new Error("Error al crear la sesión de checkout en stripe");
    }
    return res.json();
  };

  return useMutation<CheckOutSessionResponse, Error, CheckOutSessionRequest>({
    mutationFn: createCheckOutSessionRequest,
    onError: () => {
      toast.error("Error al crear la sesión de checkout en stripe");
    },
    onSuccess: () => {
      toast.success("Sesión de checkout en stripe creada correctamente");
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useGetOrders() {
  const { getAccessTokenSilently } = useAuth0();

  const getOrdersRequest = async (): Promise<Order[]> => {
    const accessToken = await getAccessTokenSilently(authParams);
    const res = await fetch(`${API_BASE_URL}/api/order`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Error al obtener las ordenes");
    }
    return res.json();
  };

  return useQuery({
    queryKey: ["orders"],
    queryFn: getOrdersRequest,
    refetchInterval: 5000,
  });
}

export function useGetRestaurantOrders(enabled = true) {
  const { getAccessTokenSilently } = useAuth0();

  const getRestaurantOrdersRequest = async (): Promise<Order[]> => {
    const accessToken = await getAccessTokenSilently(authParams);
    const res = await fetch(`${API_BASE_URL}/api/order/order`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Error al obtener las ordenes del restaurante");
    }
    return res.json();
  };

  return useQuery<Order[], Error>({
    queryKey: ["restaurant-orders"],
    queryFn: getRestaurantOrdersRequest,
    enabled,
    refetchInterval: 5000,
  });
}

export function useUpdateRestauranteOrder() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const updateRestauranteOrderRequest = async (
    updateRequest: UpdateOrderStatusRequest
  ): Promise<Order> => {
    const accessToken = await getAccessTokenSilently(authParams);
    const url = `${API_BASE_URL}/api/order/${updateRequest.orderId}/status`;

    const res = await fetch(url, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: updateRequest.status }),
    });

    if (!res.ok) {
      throw new Error("Error al actualizar la orden");
    }
    return res.json();
  };

  return useMutation<Order, Error, UpdateOrderStatusRequest>({
    mutationFn: updateRestauranteOrderRequest,
    onError: () => {
      toast.error("Error al actualizar la orden");
    },
    onSuccess: () => {
      toast.success("Orden actualizada");
      queryClient.invalidateQueries({ queryKey: ["restaurant-orders"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
