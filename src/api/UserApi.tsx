import type { User, UpdateUser, BackEndUser } from "./types";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useAuth0 } from "@auth0/auth0-react";
import { toast } from "sonner";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const createUserRequest = async (user: User) => {
    const accessToken = await getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });

    const res = await fetch(`${API_BASE_URL}/api/user`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    if (!res.ok) {
      throw new Error("Error al crear el usuario");
    }

    return res.json();
  };

  return useMutation({
    mutationFn: createUserRequest,
    onError: (err) => {
      console.log(err);
      toast.error(err.toString());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { getAccessTokenSilently } = useAuth0();

  const updateUserRequest = async (formData: UpdateUser) => {
    const accessToken = await getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });

    const res = await fetch(`${API_BASE_URL}/api/user`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      throw new Error("Error al actualizar el usuario");
    }

    return res.json();
  };

  return useMutation({
    mutationFn: updateUserRequest,
    onError: (err) => {
      console.log(err);
      toast.error(err.toString());
    },
    onSuccess: () => {
      toast.success("Perfil de usuario actualizado exitosamente");
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}

export function useGetUser() {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();

  const getUserRequest = async (): Promise<BackEndUser> => {
    let accessToken: string;
    try {
      accessToken = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });
    } catch (error) {
      console.error("Error al obtener token de Auth0:", error);
      throw new Error("AUTH_TOKEN_ERROR");
    }

    const res = await fetch(`${API_BASE_URL}/api/user`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (res.status === 404) {
      throw new Error("USER_NOT_FOUND");
    }

    if (!res.ok) {
      throw new Error("Error al obtener datos del usuario");
    }

    return res.json();
  };

  return useQuery({
    queryKey: ["user"],
    queryFn: getUserRequest,
    enabled: isAuthenticated,
    retry: (failureCount, error) => {
      if (error.message === "USER_NOT_FOUND") return false;
      return failureCount < 1;
    },
  });
}