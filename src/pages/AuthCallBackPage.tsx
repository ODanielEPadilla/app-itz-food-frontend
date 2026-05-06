import { useCreateUser } from "@/api/UserApi";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function AuthCallBackPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth0();
    const createUserRequest = useCreateUser();
    const hasCreatedUser = useRef(false);

    const appState = location.state as { returnTo?: string };

    useEffect(() => {
        if (user?.sub && user?.email && !hasCreatedUser.current) {
            createUserRequest.mutate({ auth0Id: user.sub, email: user.email }, {
                onSuccess: () => {
                    navigate(appState?.returnTo ?? '/user-profile');
                }
            });
            hasCreatedUser.current = true;
        }
    }, [createUserRequest, navigate, user, appState]);

    return <div>Loading</div>;
}