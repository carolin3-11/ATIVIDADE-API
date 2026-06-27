import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [obras, setObras] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [tipo, setTipo] = useState('Livro');
  const [imagem, setImagem] = useState('');
  const API_URL = '"/api/salvar';

  const buscarObras = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((dados) => setObras(dados))
      .catch((err) => console.error("Erro ao buscar dados da API:", err));
  };

  useEffect(() => {
    buscarObras();
  }, []);

  const salvarObra = async (e) => {
    e.preventDefault();
    if (!titulo || !autor) return;

    
    const urlImagem = imagem || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=150';

    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, autor, tipo, imagem: urlImagem })
      });

      if (resposta.ok) {
        buscarObras();
        setTitulo('');
        setAutor('');
        setImagem('');
      }
    } catch (err) {
      console.error("Erro ao salvar na API:", err);
    }
  };

  return (
    
    <div className="container">
      <h1 className="title">📖 Minha Estante Literária </h1>
      <h2 className="subtitle">Adicione suas obras favoritas!</h2>
      <h3 className="subtitle">Anote suas leituras!</h3>
      <h3 className="subtitle">"Muitos leitores, infinitas histórias. O lugar perfeito para guardar e partilhar as leituras que dão vida à nossa imaginação."</h3>

<div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
  <img 
    src="https://usagif.com/wp-content/uploads/gifs/book-94.gif" 
    alt="Livro animado" 
    style={{ width: '80px', height: '80px', objectFit: 'contain' }}
  />
</div>

      {/* Formulário limpo e em bloco */}
      <form onSubmit={salvarObra} className="form-cadastro">
        <h3 className="form-title">Adicionar Nova Obra</h3>
        
        <input 
          type="text" 
          placeholder="Título da obra" 
          value={titulo} 
          onChange={(e) => setTitulo(e.target.value)}
          className="input-field"
        />
        
        <input 
          type="text" 
          placeholder="Autor / Mangaká" 
          value={autor} 
          onChange={(e) => setAutor(e.target.value)}
          className="input-field"
        />

        <input 
          type="text" 
          placeholder="URL da Imagem da Capa" 
          value={imagem} 
          onChange={(e) => setImagem(e.target.value)}
          className="input-field"
        />

        <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="select-field">
          <option value="Livro">Livro</option>
          <option value="Mangá">Mangá</option>
        </select>

        <button type="submit" className="btn-enviar">
          Salvar
        </button>
      </form>

      
      <h2 className="section-title">Minha Coleção:</h2>
      
      <div className="lista-obras">
        {obras.map((obra) => (
          <div key={obra.id} className="card-obra">
            <div className="card-conteudo">
              <img src={obra.imagem} alt={obra.titulo} className="capa-obra" />
              
              <div className="detalhes-obra">
                <span className="info-obra-nome">{obra.titulo}</span>
                <span className="info-obra-autor">por {obra.autor}</span>
              </div>
            </div>
            
            
            <span className={`badge ${obra.tipo === 'Mangá' ? 'manga' : 'livro'}`}>
              {obra.tipo}
            </span>
          </div>
        ))}
      </div>
    </div>
    
  );
  
}