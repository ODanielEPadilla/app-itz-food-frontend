import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import { getLogoutOptions } from "@/lib/authUtils";

export default function MobileNavLinks() {
  const { logout } = useAuth0();

  const handleLogout = () => {
    logout(getLogoutOptions());
  };

  return (
    <>
      <Link
        to="/manage-restaurant"
        className="flex items-center px-3 font-bold hover:text-orange-500 mx-4"
      >
        Administrar Restaurante
      </Link>
      <Link
        to="/user-profile"
        className="flex items-center px-3 font-bold hover:text-orange-500 mx-4"
      >
        Perfil
      </Link>
      <Button
        className="flex flex-1 font-bold bg-orange-500 mx-4"
        onClick={handleLogout}
      >
        Salir
      </Button>
    </>
  );
}