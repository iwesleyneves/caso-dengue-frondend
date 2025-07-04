import React, { useState } from 'react';
import CasoForm from './components/CasoForm';
import CasoList from './components/CasoList';
import BuscarEndereco from './components/BuscarEndereco';
import './App.css';

export default function App() {
  const [pagina, setPagina] = useState('cadastro');

  const handleNovoCaso = () => {
  };

  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <h1 style={styles.title}>Sistema de Casos de Dengue</h1>
        <div>
          <button 
            onClick={() => setPagina('cadastro')} 
            style={pagina==='cadastro' ? styles.activeButton : styles.button}
          >
            Cadastrar Novo
          </button>
          <button 
            onClick={() => setPagina('lista')} 
            style={pagina==='lista' ? styles.activeButton : styles.button}
          >
            Casos Cadastrados
          </button>
        </div>
      </header>

      <main style={styles.main}>
        {pagina === 'cadastro' ? (
          <div className="app-content" style={styles.appContent}>
            <div className="form-section" style={styles.formSection}>
              <div style={styles.flexItem}>
                <CasoForm onNovoCaso={handleNovoCaso} />
              </div>
              <div style={styles.flexItem}>
                <BuscarEndereco />
              </div>
            </div>
          </div>
        ) : (
          <CasoList />
        )}
      </main>
    </div>
  );
}

const styles = {
  appContainer: {
    fontFamily: 'Segoe UI, sans-serif',
    background: '#f4f6f8',
    minHeight: '100vh',
  },
  header: {
    background: '#1976d2',
    padding: '15px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  title: {
    color: 'white',
    margin: 0,
    fontSize: '20px'
  },
  button: {
    background: 'white',
    color: '#1976d2',
    border: 'none',
    padding: '8px 15px',
    margin: '0 5px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  activeButton: {
    background: '#1565c0',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    margin: '0 5px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  main: {
    maxWidth: '1200px',      // limite para não ficar gigante em telas grandes
    margin: '20px auto',
    padding: '10px'
  },
  appContent: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
  },
  formSection: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
    width: '100%',
  },
  flexItem: {
    flex: '1 1 350px',  // cada bloco tenta ter pelo menos 350px e cresce
    maxWidth: '1200px',  // limita para não ficar muito largo
    width: '100%'
  }
};
