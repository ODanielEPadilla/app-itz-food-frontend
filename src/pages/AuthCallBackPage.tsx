import { useCreateUser } from "@/api/UserApi";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function AuthCallBackPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth0();
  const createUserRequest = useCreateUser();
  const hasCreatedUser = useRef(false);

  const appState = location.state as { returnTo?: string } | null;

  useEffect(() => {
    if (!isAuthenticated || !user?.sub || !user?.email) {
      return;
    }

    if (hasCreatedUser.current) {
      return;
    }

    hasCreatedUser.current = true;

    createUserRequest.mutate(
      {
        auth0Id: user.sub,
        email: user.email,
      },
      {
        onSuccess: () => {
          navigate(appState?.returnTo ?? "/manage-restaurant", {
            replace: true,
          });
        },
        onError: () => {
          navigate(appState?.returnTo ?? "/manage-restaurant", {
            replace: true,
          });
        },
      }
    );
  }, [isAuthenticated, user, createUserRequest, navigate, appState]);

  return <div>Loading...</div>;
}