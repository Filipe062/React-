import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState(() => {
    const tarefasSalvas = localStorage.getItem("tarefas");
    return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
  });

  const [novaTarefa, setNovaTarefa] = useState("");
  const [filtro, setFiltro] = useState("Todas");

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  const adicionarTarefa = (e) => {
    e.preventDefault();
    if (novaTarefa.trim() === "") return;

    const nova = {
      id: Date.now(),
      texto: novaTarefa,
      concluida: false,
    };

    setTarefas([...tarefas, nova]);
    setNovaTarefa("");
  };

  const toggleTarefa = (id) => {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  };

  return (
    <div className="container">
      <h1>✅ To-Do List</h1>

      {/* Formulário */}
      <form onSubmit={adicionarTarefa}>
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Filtros */}
      <div className="filtros">
        <button onClick={() => setFiltro("Todas")}>Todas</button>
        <button onClick={() => setFiltro("Pendentes")}>Pendentes</button>
        <button onClick={() => setFiltro("Concluídas")}>Concluídas</button>
      </div>

      {/* Lista de tarefas */}
      <ul>
        {tarefas
          .filter((tarefa) => {
            if (filtro === "Todas") return true;
            if (filtro === "Pendentes") return !tarefa.concluida;
            if (filtro === "Concluídas") return tarefa.concluida;
          })
          .map((tarefa) => (
            <li key={tarefa.id}>
              <span
                onClick={() => toggleTarefa(tarefa.id)}
                className={tarefa.concluida ? "concluida" : ""}
              >
                {tarefa.texto}
              </span>
              <button onClick={() => removerTarefa(tarefa.id)}>❌</button>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;
