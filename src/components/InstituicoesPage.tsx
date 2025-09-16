import { useEffect, useState } from "react";
import { listarInstituicoes } from "@/services/instituicoes";

export default function InstituicoesPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [dados, setDados] = useState<any[]>([]);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    listarInstituicoes().then(setDados).catch((e) => setErro(e.message));
  }, []);

  if (erro) return <p className="text-red-600">Erro: {erro}</p>;
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Instituições</h1>
      <ul className="space-y-2">
        {dados.map((i) => (
          <li key={i.id} className="rounded-xl border p-4">
            <p className="font-medium">{i.nome}</p>
            <p className="text-sm text-gray-600">{i.cidade}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
