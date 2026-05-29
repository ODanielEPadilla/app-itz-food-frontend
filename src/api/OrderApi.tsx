import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { toast } from "sonner";
import type { CheckOutSessionRequest, CheckOutSessionResponse } from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useCreateCheckOutSession() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const createCheckOutSessionRequest = async (
    checkOutSessionRequest: CheckOutSessionRequest
  ): Promise<CheckOutSessionResponse> => {
    const accessToken = await getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });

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
    onError: (err) => {
      toast.error("Error al crear la sesión de checkout en stripe");
      console.log(err);
    },
    onSuccess: (session) => {
      toast.success("Sesión de checkout en stripe creada correctamente");
      console.log(session);
      queryClient.invalidateQueries({ queryKey: ["order"] });
    },
  });
}
