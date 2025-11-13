// src/services/pesquisaJuris.js
import { apiRequest } from "./api";

/**
 * Consulta jurisprudências no backend local do JurisApp.
 * @param {string} termo - Palavra-chave ou tema jurídico.
 * @returns {Promise<object>} Resultado da consulta simulada.
 */
export async function consultarJuris(termo) {
  if (!termo || termo.trim() === "") {
    throw new Error("Informe um termo para pesquisa.");
  }

  try {
    const data = await apiRequest("/api/consulta", {
      method: "POST",
      body: JSON.stringify({ termo }),
    });
    return data;
  } catch (error) {
    console.error("Erro na consulta jurisprudencial:", error);
    throw error;
  }
}
