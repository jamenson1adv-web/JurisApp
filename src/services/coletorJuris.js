// src/services/coletorJuris.js

import axios from "axios";
import cheerio from "cheerio";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { fontesTribunais } from "./fontesTribunais";
import { gerarTesePrevalente } from "./tesePrevalecente";

/**
 * Faz coleta leve de ementas públicas nos portais de jurisprudência dos tribunais.
 * Usa scraping leve, sem autenticação, respeitando os termos de uso dos sites oficiais.
 *
 * @param {string} tribunal - Sigla do tribunal (ex: STJ, TJSP, CNJ)
 * @param {string} tema - Palavra-chave da busca
 * @returns {Promise<{sucesso: boolean, total?: number, erro?: string, tese?: object}>}
 */
export async function coletarJurisprudencia(tribunal, tema) {
  const base = fontesTribunais[tribunal];
  if (!base) throw new Error(`Tribunal ${tribunal} não suportado.`);

  const db = getFirestore();
  const termo = encodeURIComponent(tema);
  const url = `${base}?query=${termo}`;

  try {
    // 🔹 Requisição da página
    const { data } = await axios.get(url, { timeout: 15000 });
    const $ = cheerio.load(data);

    const decisoes = [];

    // 🔹 Extrai decisões ou ementas públicas (varia entre portais)
    $("article, .decisao, .ementa, .resultado, .card-decisao").each((i, el) => {
      const ementa =
        $(el).find("p, div").first().text().trim() ||
        $(el).text().slice(0, 400).trim();

      if (ementa) {
        const entendimento = inferirEntendimento(ementa);
        decisoes.push({
          tribunal,
          tema,
          ementa,
          entendimento,
        });
      }
    });

    // 🔹 Armazena no Firestore
    for (const d of decisoes) {
      await addDoc(collection(db, "decisoesJuris"), {
        ...d,
        timestamp: serverTimestamp(),
        origem: url,
      });
    }

    // 🔹 Consolida tese predominante
    const tese = gerarTesePrevalente(decisoes);

    console.log(`✅ ${tribunal}: ${decisoes.length} ementas coletadas.`);
    return { sucesso: true, total: decisoes.length, tese };

  } catch (err) {
    console.error(`❌ Erro ao coletar jurisprudência (${tribunal}):`, err.message);
    return { sucesso: false, erro: err.message };
  }
}

/**
 * Função auxiliar para tentar identificar o entendimento predominante
 * a partir de palavras-chave da ementa.
 *
 * @param {string} ementa
 * @returns {string}
 */
function inferirEntendimento(ementa) {
  const texto = ementa.toLowerCase();

  // Exemplos de classificação simples
  if (texto.includes("direito líquido e certo") && texto.includes("não configurado")) {
    return "Mandado de segurança indeferido por ausência de direito líquido e certo.";
  }

  if (texto.includes("direito líquido e certo") && texto.includes("configurado")) {
    return "Mandado de segurança concedido — direito líquido e certo reconhecido.";
  }

  if (texto.includes("recurso especial") && texto.includes("não conhecido")) {
    return "Recurso especial não conhecido — ausência de prequestionamento.";
  }

  if (texto.includes("recurso extraordinário") && texto.includes("repercussão geral")) {
    return "Tema julgado sob repercussão geral — tese vinculante fixada.";
  }

  if (texto.includes("licitação") && texto.includes("impugnação")) {
    return "Discussão sobre impugnação de edital licitatório.";
  }

  if (texto.includes("servidor público") && texto.includes("progressão funcional")) {
    return "Tema relativo à progressão funcional de servidor público.";
  }

  if (texto.includes("habeas corpus") && texto.includes("ordem denegada")) {
    return "Habeas corpus indeferido — ausência de ilegalidade flagrante.";
  }

  if (texto.includes("habeas corpus") && texto.includes("ordem concedida")) {
    return "Habeas corpus concedido — reconhecida ilegalidade na prisão.";
  }

  if (texto.includes("ação civil pública") && texto.includes("improbidade")) {
    return "Discussão envolvendo ato de improbidade administrativa.";
  }

  return "Entendimento não categorizado.";
}
