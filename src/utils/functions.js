import { servidor } from "./config";

//obtener lista de personas repetidas
export const verifyEmailPhone = async (persona_selected) => {
    const url = `${servidor}/api/contactDetector/searchPerson`;
   
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            accept: 'application/json'
        },
        body: JSON.stringify({ persona_selected })
    };

    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();  
        const unicos = [...new Map(data.map(item => [item.id, item])).values()];
        return unicos  
    } catch (error) {
        console.error('Error en fetch:', error);
    }
}

function base64ToBytes(b64) {
  b64 = (b64 || "").trim().replace(/\s+/g, "");
  b64 = b64.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad) b64 += "=".repeat(4 - pad);

  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function decodeBase64Json(b64) {
  const bytes = base64ToBytes(b64);
  const text = new TextDecoder("utf-8").decode(bytes);
  return JSON.parse(text);
}

export function decodeContextParam(raw) {
  // 1) por si viene URL-encoded
  const value = decodeURIComponent(raw);

  // 2) si es JWT (xxx.yyy.zzz), decodifica payload
  if (value.includes(".")) {
    const parts = value.split(".");
    if (parts.length >= 2) return decodeBase64Json(parts[1]);
  }

  // 3) base64/base64url normal
  try {
    return decodeBase64Json(value);
  } catch (_) {
    // 4) fallback: a veces viene doble-encodificado (base64 de string base64)
    const once = new TextDecoder("utf-8").decode(base64ToBytes(value));
    return decodeBase64Json(once);
  }
}

export const cargarContexto = async () => {
  const urlParams = new URLSearchParams(location.search);
  const contextParam = urlParams.get("context");

  if (!contextParam) {
    console.log("No se encontró el parámetro context en la URL.");
    return { account: "", user: "", person: "" };
  }

  try {
    // OJO: esto ya regresa objeto
    const context = decodeContextParam(contextParam);

    const account = context.account || {};
    const user = context.user || {};
    const person = context.person || {};

    if (user?.id) {
      const response = await getRoleUser(user.id);
      return { account, user: response, person };
    }

    return { account: "", user: "", person: "" };
  } catch (error) {
    console.error("Error al decodificar o parsear el contexto:", error);
    return { account: "", user: "", person: "" };
  }
};