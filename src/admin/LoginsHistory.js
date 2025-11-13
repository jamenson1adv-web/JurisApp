import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, getDocs, query, orderBy } from "firebase/firestore";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import logo from "../assets/jurisapp-logo.svg";

const LoginsHistory = () => {
  const [logins, setLogins] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [loading, setLoading] = useState(true);
  const auth = getAuth();
  const db = getFirestore();

  // 🔹 Busca registros do Firestore
  useEffect(() => {
    const fetchLogins = async () => {
      try {
        const q = query(collection(db, "loginsHistory"), orderBy("timestamp", "desc"));
        const snapshot = await getDocs(q);
        const logs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setLogins(logs);
        setFiltered(logs);
      } catch (error) {
        console.error("Erro ao buscar histórico de logins:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLogins();
  }, [db]);

  // 🔹 Filtros
  useEffect(() => {
    let results = logins;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(
        (log) =>
          log.name?.toLowerCase().includes(term) ||
          log.email?.toLowerCase().includes(term)
      );
    }
    if (filterDate) {
      results = results.filter((log) => {
        if (!log.timestamp) return false;
        const logDate = new Date(log.timestamp.toDate()).toLocaleDateString("pt-BR");
        return logDate === filterDate.split("-").reverse().join("/");
      });
    }
    setFiltered(results);
  }, [searchTerm, filterDate, logins]);

  // 🔹 Exportar para PDF
  const exportPDF = () => {
    const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("JurisApp — Histórico de Logins", 40, 50);
    doc.setFontSize(10);
    doc.text(`Gerado em: ${new Date().toLocaleString("pt-BR")}`, 40, 70);

    const img = new Image();
    img.src = logo;
    doc.addImage(img, "PNG", 450, 20, 80, 40);

    const rows = filtered.map((log) => [
      log.name || "—",
      log.email,
      log.timestamp ? new Date(log.timestamp.toDate()).toLocaleString("pt-BR") : "—",
      log.ip || "—",
    ]);

    doc.autoTable({
      startY: 90,
      head: [["Usuário", "E-mail", "Data / Hora", "IP"]],
      body: rows,
      styles: { fontSize: 9 },
      headStyles: { fillColor: [76, 29, 149] },
    });

    doc.save("JurisApp_Historico_Logins.pdf");
  };

  // 🔹 Exportar para Excel
  const exportExcel = () => {
    const data = filtered.map((log) => ({
      Usuário: log.name || "—",
      Email: log.email,
      "Data / Hora": log.timestamp
        ? new Date(log.timestamp.toDate()).toLocaleString("pt-BR")
        : "—",
      IP: log.ip || "—",
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Logins");
    XLSX.writeFile(wb, "JurisApp_Historico_Logins.xlsx");
  };

  // 🔹 Exportar para CSV
  const exportCSV = () => {
    const data = filtered.map((log) => ({
      Usuario: log.name || "—",
      Email: log.email,
      DataHora: log.timestamp
        ? new Date(log.timestamp.toDate()).toLocaleString("pt-BR")
        : "—",
      IP: log.ip || "—",
    }));

    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Usuário;E-mail;Data / Hora;IP"]
        .concat(
          data.map(
            (log) =>
              `${log.Usuario};${log.Email};${log.DataHora};${log.IP}`
          )
        )
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "JurisApp_Historico_Logins.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const user = auth.currentUser;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-cyan-100 to-white p-8">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <div className="flex items-center gap-3">
          <img src={logo} alt="JurisApp" className="w-14" />
          <h1 className="text-3xl font-bold text-indigo-700">Histórico de Logins</h1>
        </div>
        {user && (
          <div className="text-right text-sm text-gray-600">
            <p><strong>Usuário:</strong> {user.displayName || user.email}</p>
            <p><strong>Último acesso:</strong> {new Date().toLocaleString("pt-BR")}</p>
          </div>
        )}
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Filtrar por nome ou e-mail..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 flex-1 focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={() => {
            setSearchTerm("");
            setFilterDate("");
            setFiltered(logins);
          }}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-4 py-2 rounded-lg transition"
        >
          Limpar Filtros
        </button>
        <button
          onClick={exportPDF}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          Exportar PDF
        </button>
        <button
          onClick={exportExcel}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          Exportar Excel
        </button>
        <button
          onClick={exportCSV}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          Exportar CSV
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-indigo-600 mb-4">Registros de Acesso</h2>

        {loading ? (
          <p className="text-gray-600 text-center py-6">Carregando registros...</p>
        ) : filtered.length === 0 ? (
          <p className="text-gray-500 text-center py-6">Nenhum registro encontrado.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-indigo-600 text-white text-left">
                <th className="py-3 px-4 rounded-tl-lg">Usuário</th>
                <th className="py-3 px-4">E-mail</th>
                <th className="py-3 px-4">Data / Hora</th>
                <th className="py-3 px-4 rounded-tr-lg">IP</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log, index) => (
                <tr
                  key={log.id}
                  className={`border-b hover:bg-indigo-50 transition ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  }`}
                >
                  <td className="py-3 px-4 font-medium text-indigo-700">{log.name || "—"}</td>
                  <td className="py-3 px-4 text-gray-700">{log.email}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {log.timestamp
                      ? new Date(log.timestamp.toDate()).toLocaleString("pt-BR")
                      : "—"}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{log.ip || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Rodapé */}
      <footer className="text-center text-gray-400 text-xs mt-10">
        JurisApp © 2025 — Desenvolvido por <span className="text-indigo-500 font-medium">Jamenson da Silva</span>
      </footer>
    </div>
  );
};

export default LoginsHistory;
