import { useEffect, useState } from 'react'
import './App.css'

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
}
const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [titulo, setTitulo] = useState('')

  useEffect(() => {
    fetch(URL, { headers: HEADERS })
      .then(r => r.json())
      .then(dados => setTarefas(dados.results))
  }, [])
  function adicionar(e) {
    e.preventDefault()

    const texto = titulo.trim()
    if (texto === '') return

    fetch(URL, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ titulo: texto })
    })
      .then(r => r.json())
      .then(dados => {
        const nova = { objectId: dados.objectId, titulo: texto }
        setTarefas([...tarefas, nova])
        setTitulo('')
      })
  }
  function excluir(id) {
    fetch(`${URL}/${id}`, {
      method: 'DELETE',
      headers: HEADERS
    })
      .then(() => {
        setTarefas(tarefas.filter(t => t.objectId !== id))
      })
  }


  return (
    <>
      <div className="bolinhas-fundo" aria-hidden="true">
        <span className="bolinha bolinha--azul-1" />
        <span className="bolinha bolinha--azul-2" />
        <span className="bolinha bolinha--laranja" />
        <span className="bolinha bolinha--verde" />
        <span className="bolinha bolinha--rosa" />
        <span className="bolinha bolinha--amarelo" />
      </div>

      <main className="container-app">
        <header className="cabecalho">
          <span className="etiqueta">Reactzinho + Back4App </span>
          <h1>Lista de Tarefas</h1>
          <p className="subtitulo">Organize o dia com calma e foco.</p>
        </header>

        <form className="form-tarefa" onSubmit={adicionar}>
          <label htmlFor="input-tarefa" className="sr-only">Nova tarefa</label>
          <input
            id="input-tarefa"
            type="text"
            placeholder="Digite uma nova tarefa..."
            autoComplete="off"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
          <button type="submit" className="btn btn-adicionar">Adicionar</button>
        </form>

        <section className="painel-tarefas" aria-label="Tarefas cadastradas">
          <div className="barra-status">
            <span>{tarefas.length} {tarefas.length === 1 ? 'tarefa' : 'tarefas'}</span>
          </div>

          <ul className="lista-tarefas">
            {tarefas.map((tarefa) => (
              <li key={tarefa.objectId} className="item-tarefa">
                <span className="texto-tarefa">{tarefa.titulo}</span>
                <button
                  type="button"
                  className="btn btn-excluir"
                  aria-label="Excluir tarefa"
                  onClick={() => excluir(tarefa.objectId)}
                >
                  Excluir
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}

export default App