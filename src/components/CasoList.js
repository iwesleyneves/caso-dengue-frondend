import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CasoList = ({ refreshFlag }) => {
  const [casos, setCasos] = useState([]);
  const [detalhes, setDetalhes] = useState(null);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8080/api/casos')
      .then(response => {
        setCasos(response.data);
      })
      .catch(error => {
        console.error('Erro ao buscar casos:', error);
      });
  }, [refreshFlag]);

  const verDetalhes = (id) => {
    axios.get(`http://localhost:8080/api/casos/${id}`)
      .then(response => {
        setDetalhes(response.data);
      })
      .catch(error => {
        alert('Erro ao buscar detalhes');
        console.error(error);
      });
  };

  const excluirCaso = (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este caso?')) return;
    axios.delete(`http://localhost:8080/api/casos/${id}`)
      .then(() => {
        alert('Caso excluído com sucesso!');
        setDetalhes(null);
        setCasos(prev => prev.filter(c => c.id !== id));
      })
      .catch(error => {
        alert('Erro ao excluir caso');
        console.error(error);
      });
  };

  const casosFiltrados = casos.filter(caso =>
    caso.nome.toLowerCase().includes(busca.toLowerCase()) ||
    caso.municipio.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Casos Cadastrados</h2>

      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Buscar por nome ou município..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      <div style={styles.listContainer}>
        {casosFiltrados.length > 0 ? (
          casosFiltrados.map(caso => (
            <div key={caso.id} style={styles.casoItem}>
              <div style={styles.casoInfo}>
                <h3 style={styles.casoNome}>{caso.nome}</h3>
                <p style={styles.casoLocal}>{caso.municipio} - {caso.estado}</p>
              </div>
              <div style={styles.casoActions}>
                <button
                  onClick={() => verDetalhes(caso.id)}
                  style={styles.actionButton}
                >
                  Detalhes
                </button>
                <button
                  onClick={() => excluirCaso(caso.id)}
                  style={{ ...styles.actionButton, ...styles.deleteButton }}
                >
                  Excluir
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={styles.noResults}>Nenhum caso encontrado</p>
        )}
      </div>

      {detalhes && (
        <div style={styles.detalhesContainer}>
          <div style={styles.detalhesHeader}>
            <h3 style={styles.detalhesTitle}>Detalhes do Caso</h3>
            <button
              onClick={() => setDetalhes(null)}
              style={styles.closeButton}
            >
              ×
            </button>
          </div>

          <div style={styles.detalhesContent}>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Nome:</span>
              <span style={styles.detalhesValue}>{detalhes.nome}</span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Data Nascimento:</span>
              <span style={styles.detalhesValue}>
                {detalhes.dataNascimento
                  ? new Date(detalhes.dataNascimento).toLocaleDateString('pt-BR')
                  : 'Não informado'}
              </span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Idade:</span>
              <span style={styles.detalhesValue}>{detalhes.idade}</span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Sexo:</span>
              <span style={styles.detalhesValue}>{detalhes.sexo}</span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Estado Civil:</span>
              <span style={styles.detalhesValue}>
                {detalhes.estadoCivil ? detalhes.estadoCivil.descricao : 'Não informado'}
              </span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Endereço:</span>
              <span style={styles.detalhesValue}>
                {detalhes.logradouro}, {detalhes.numero}, {detalhes.bairro}, {detalhes.municipio}-{detalhes.estado}
              </span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Início Sintomas:</span>
              <span style={styles.detalhesValue}>
                {detalhes.dataInicioSintomas
                  ? new Date(detalhes.dataInicioSintomas).toLocaleDateString('pt-BR')
                  : 'Não informado'}
              </span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Local Internação:</span>
              <span style={styles.detalhesValue}>
                {detalhes.localInternacao ? detalhes.localInternacao.nome : 'Não informado'}
              </span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Sintomas:</span>
              <span style={styles.detalhesValue}>
                {detalhes.sintomas && detalhes.sintomas.length > 0
                  ? detalhes.sintomas.map(s => s.descricao).join(', ')
                  : 'Nenhum sintoma cadastrado'}
              </span>
            </div>
            <div style={styles.detalhesRow}>
              <span style={styles.detalhesLabel}>Evolução:</span>
              <span style={styles.detalhesValue}>
                {detalhes.evolucao ? detalhes.evolucao.descricao : 'Não informada'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)',
    flex: '2'
  },
  title: {
    color: '#1976d2',
    marginTop: '0',
    marginBottom: '20px',
    fontSize: '24px',
    fontWeight: '600'
  },
  searchContainer: {
    marginBottom: '20px'
  },
  searchInput: {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    boxSizing: 'border-box',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  listContainer: {
    maxHeight: '600px',
    overflowY: 'auto',
    borderRadius: '6px',
    border: '1px solid #eee'
  },
  noResults: {
    textAlign: 'center',
    padding: '20px',
    color: '#666',
    fontSize: '16px'
  },
  casoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 20px',
    borderBottom: '1px solid #f0f0f0',
    transition: 'background-color 0.2s'
  },
  casoInfo: {
    flex: '1'
  },
  casoNome: {
    margin: '0 0 5px 0',
    color: '#333',
    fontSize: '16px',
    fontWeight: '500'
  },
  casoLocal: {
    margin: '0',
    color: '#666',
    fontSize: '14px'
  },
  casoActions: {
    display: 'flex',
    gap: '10px'
  },
  actionButton: {
    padding: '8px 15px',
    backgroundColor: '#1976d2',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.2s'
  },
  deleteButton: {
    backgroundColor: '#d32f2f'
  },
  detalhesContainer: {
    marginTop: '30px',
    backgroundColor: 'white',
    borderRadius: '8px',
    border: '1px solid #eee',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
  },
  detalhesHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 20px',
    borderBottom: '1px solid #eee',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px 8px 0 0'
  },
  detalhesTitle: {
    margin: '0',
    color: '#1976d2',
    fontSize: '18px'
  },
  closeButton: {
    backgroundColor: 'transparent',
    color: '#666',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  detalhesContent: {
    padding: '20px'
  },
  detalhesRow: {
    display: 'flex',
    marginBottom: '12px',
    paddingBottom: '12px',
    borderBottom: '1px solid #f5f5f5'
  },
  detalhesLabel: {
    flex: '0 0 150px',
    color: '#555',
    fontWeight: '500'
  },
  detalhesValue: {
    flex: '1',
    color: '#333'
  }
};

export default CasoList;
