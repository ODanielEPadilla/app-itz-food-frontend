import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import UserNameMenu from "./UserNameMenu";

export default function MainNav() {
  const { loginWithRedirect, isAuthenticated } = useAuth0();

  return (
    <span className="flex space-x-2 items-center">
      {isAuthenticated ? (
        <>
          <Link
            to="/order-status"
            className="font-bold hover:text-orange-500"
          >
            Listado de Órdenes
          </Link>
          <UserNameMenu />
        </>
      ) : (
        <Button variant="ghost"
                className="font-bold hover:text-orange-500
                               hover:bg-white"
                onClick={ async ()=> await loginWithRedirect({ appState: { returnTo: '/manage-restaurant' } }) }

        >
          Log In
        </Button>
        )}
      </span>
    )
}