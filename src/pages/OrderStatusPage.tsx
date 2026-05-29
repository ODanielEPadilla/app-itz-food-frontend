import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import LoadingButton from "@/components/LoadingButton";

export default function OrderStatusPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");

  useEffect(() => {
    if (success === "true") {
      Object.keys(sessionStorage).forEach((key) => {
        if (key.startsWith("cartItems-")) {
          sessionStorage.removeItem(key);
        }
      });
      toast.success("¡Pago realizado con éxito!");
    }

    navigate("/", { replace: true });
  }, [success, navigate]);

  return <LoadingButton />;
}
