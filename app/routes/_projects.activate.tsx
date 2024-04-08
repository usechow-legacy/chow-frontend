import { useSearchParams, useNavigate } from "@remix-run/react";
import { useEffect } from "react";
import { useFetcher } from "react-router-dom";
import Spinner from "~/components/ui/spinner";
import { ServiceResponse } from "~/interfaces/core.type";

export default function Activate() {
  const [searchParams] = useSearchParams();
  const fetcher = useFetcher();
  const navigate = useNavigate();

  useEffect(() => {
    if (searchParams && searchParams.get("session_id") && fetcher) {
      fetcher.load(`/api/activate/${searchParams.get("session_id")}`);
    }
  }, []);

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        navigate(`/${response.data.physical_name}/models/content`);
      } else {
        throw new Error("Errore durante l'attivazione del progetto");
      }
    }
  }, [fetcher]);

  return (
    <div className="flex items-center justify-center w-full h-full">
      <Spinner variant="secondary" />
    </div>
  );
}
