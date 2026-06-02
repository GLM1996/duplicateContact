import { create } from "zustand";
import { decodeContextParam } from "../utils/functions";

export const useFubContext = create((set, get) => ({
  account: null,
  user: null,
  person: null,
  raw: null,
  loading: true,
  error: null,

  setContext: ({ account, user, person, raw }) =>
    set({
      account,
      user,
      person,
      raw,
      loading: false,
      error: null,
    }),

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),

  reloadFromUrl: () => {
    set({ loading: true, error: null });

    try {
      const urlParams = new URLSearchParams(window.location.search);
      const contextParam = urlParams.get("context");

      if (!contextParam) {
        set({
          loading: false,
          error: "No se encontró el parámetro context en la URL.",
        });
        return;
      }

      // Decodificar Base64
      //const decodedContext = atob(contextParam);

      // Parsear JSON
      //const context = JSON.parse(decodedContext);
      const context = decodeContextParam(contextParam)

      const account = context.account || {};
      const user = context.user || {};
      const person = context.person || {};

      set({
        account,
        user,
        person,
        raw: context,
        loading: false,
        error: null,
      });
     
    } catch (err) {
      console.error("Error al decodificar o parsear el contexto:", err);
      set({ loading: false, error: err.message });
    }
  },
}));
