import { useState, useEffect } from 'react'
import { ItemTarefa } from './components/ItemTarefa'
import './App.css'

function App() {
  // Inicializa o estado buscando dados do navegador ou um array vazio
  const [tarefas, setTarefas] = useState(() => {
    const salvas = localStorage.getItem('@minhas-tarefas');
    return salvas ? JSON.parse(salvas) : [];
  });
  
  const [textoTarefa, setTextoTarefa] = useState("");

  // EFEITO: Sempre que a lista de tarefas mudar, salva no LocalStorage
  useEffect(() => {
    localStorage.setItem('@minhas-tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  const adicionarTarefa = (e) => {
    e.preventDefault();
    if (!textoTarefa.trim()) return;

    const nova = { id: crypto.randomUUID(), texto: textoTarefa, concluida: false };
    setTarefas([nova, ...tarefas]);
    setTextoTarefa("");
  };

  const alternarStatus = (id) => {
    setTarefas(tarefas.map(t => t.id === id ? { ...t, concluida: !t.concluida } : t));
  };

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter(t => t.id !== id));
  };

  // Cálculo dinâmico para a interface
  const concluidas = tarefas.filter(t => t.concluida).length;

  return (
    <div className="app-wrapper">
      <div className="card">
        <header>
          <h1>✅ Task Manager</h1>
          <p>Organize suas ideias e seja produtivo.</p>
        </header>

        <form onSubmit={adicionarTarefa} className="input-group">
          <input 
            value={textoTarefa}
            onChange={(e) => setTextoTarefa(e.target.value)}
            placeholder="Nova tarefa..." 
          />
          <button type="submit">Add</button>
        </form>

        <section className="lista-container">
          {tarefas.map(tarefa => (
            <ItemTarefa 
              key={tarefa.id}
              tarefa={tarefa}
              aoAlternar={alternarStatus}
              aoRemover={removerTarefa}
            />
          ))}
          
          {tarefas.length === 0 && <span className="vazio">Sua lista está limpa! ✨</span>}
        </section>

        <footer>
          <span>{concluidas} de {tarefas.length} concluídas</span>
          {concluidas > 0 && (
            <button className="limpar" onClick={() => setTarefas([])}>Limpar Tudo</button>
          )}
        </footer>
      </div>
    </div>
  )
}

export default App