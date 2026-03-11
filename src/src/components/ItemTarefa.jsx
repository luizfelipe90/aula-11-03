export function ItemTarefa({ tarefa, aoAlternar, aoRemover }) {
    return (
      <div className={`item-tarefa ${tarefa.concluida ? 'concluida' : ''}`}>
        <div className="conteudo-clicavel" onClick={() => aoAlternar(tarefa.id)}>
          <input 
            type="checkbox" 
            checked={tarefa.concluida} 
            readOnly 
          />
          <span>{tarefa.texto}</span>
        </div>
        <button className="btn-delete" onClick={() => aoRemover(tarefa.id)}>
          &times;
        </button>
      </div>
    );
  }