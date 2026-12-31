export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function requisicaoApi(endpoint, opcoes = {}) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const headers = { ...opcoes.headers };

  if (opcoes.body && !(opcoes.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  console.log("Requisição:", endpoint);
  console.log("Token encontrado:", Boolean(token));
  console.log("Authorization enviado:", Boolean(headers.Authorization));

  const resposta = await fetch(`${API_URL}${endpoint}`, {
    ...opcoes,
    headers,
  });

  console.log("Status da resposta:", resposta.status);

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(
      dados.mensagem || dados.message || "Erro ao comunicar com o servidor.",
    );
  }

  return dados;
}
