import { useEffect, useRef } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";
import LoadingButton from "@/components/LoadingButton";
import {
  Dialog,
  DialogHeader,
  DialogTrigger,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import UserProfileForm, { type UserFormData } from "@/forms/user-profile-form/UserProfileForm";
import { useCreateUser, useGetUser } from "@/api/UserApi";
import type { BackEndUser } from "@/api/types";

type Props = {
  onCheckOut: (useFormData: UserFormData) => void;
  disabled: boolean;
};

export default function CheckOutButton({ onCheckOut, disabled }: Props) {
  const {
    isAuthenticated,
    isLoading: isAuthLoading,
    loginWithRedirect,
    user,
  } = useAuth0();
  const { data: getUser } = useGetUser();
  const createUserRequest = useCreateUser();
  const { pathname } = useLocation();
  const ensuredUserInDb = useRef(false);

  useEffect(() => {
    if (!isAuthenticated || !user?.sub || !user?.email || ensuredUserInDb.current) {
      return;
    }

    ensuredUserInDb.current = true;
    createUserRequest.mutate({
      auth0Id: user.sub,
      email: user.email,
    });
  }, [isAuthenticated, user, createUserRequest]);

  const onLogin = async () => {
    await loginWithRedirect({
      appState: {
        returnTo: pathname,
      },
    });
  };

  if (!isAuthenticated) {
    return (
      <Button onClick={onLogin} className="bg-orange-500 flex-1">
        Inicia sesión para Procesar
      </Button>
    );
  }

  if (isAuthLoading) {
    return <LoadingButton />;
  }

  const profileUser: BackEndUser = getUser ?? {
    _id: "",
    email: user?.email ?? "",
    name: "",
    address: "",
    city: "",
    country: "",
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className="flex flex-1 bg-orange-500 text-white"
        >
          Confirmar Compra
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[700px] md:min-w-[400px] bg-gray-50">
        <DialogHeader>
          <DialogTitle>Datos para el pedido</DialogTitle>
          <DialogDescription>
            Edita o confirma los datos del usuario para el pedido.
          </DialogDescription>
        </DialogHeader>
        <UserProfileForm
          getUser={{
            ...profileUser,
            email: profileUser.email || user?.email || "",
          }}
          onSave={onCheckOut}
          title="Confirmar detalles de entrega"
          buttonText="Pagar"
        />
      </DialogContent>
    </Dialog>
  );
}
