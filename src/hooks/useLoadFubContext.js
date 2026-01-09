import { useEffect } from "react";
import { useFubContext } from "../store/useFubContext";

export function useLoadFubContext() {
  const reloadFromUrl = useFubContext((s) => s.reloadFromUrl);

  useEffect(() => {
    // cargar al iniciar
    reloadFromUrl();

    // opcional: si cambia la URL (ej. popstate)
    const onUrlChange = () => reloadFromUrl();

    window.addEventListener("popstate", onUrlChange);

    return () => {
      window.removeEventListener("popstate", onUrlChange);
    };
  }, [reloadFromUrl]);
}
