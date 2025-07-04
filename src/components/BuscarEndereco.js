import React, { useState } from 'react';
import axios from 'axios';

const BuscarEndereco = () => {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  const formatarCEP = (value) => {
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length <= 5) return numericValue;
    return `${numericValue.slice(0, 5)}-${numericValue.slice(5, 8)}`;
  };

  const handleCepChange = (e) => {
    const value = e.target.value;
    setCep(formatarCEP(value));
    setErro('');
  };

  const buscar = async () => {
    if (!cep || cep.length < 9) {
      setErro('Digite um CEP válido (8 dígitos)');
      return;
    }

    setCarregando(true);
    setErro('');
    
    try {
      const response = await axios.get(`http://localhost:8080/api/casos/viacep/${cep.replace('-', '')}`);
      if (response.data.erro) {
        setErro('CEP não encontrado');
        setEndereco(null);
      } else {
        setEndereco(response.data);
      }
    } catch (error) {
      setErro('Erro ao buscar endereço. Tente novamente.');
      console.error(error);
      setEndereco(null);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Buscar Endereço por CEP</h2>
      
      <div style={styles.inputGroup}>
        <input
          type="text"
          placeholder="Digite o CEP (ex: 12345678)"
          value={cep}
          onChange={handleCepChange}
          maxLength="9"
          style={erro ? {...styles.input, ...styles.inputError} : styles.input}
        />
        <button 
          onClick={buscar} 
          style={styles.button}
          disabled={carregando}
        >
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
      
      {erro && <p style={styles.errorText}>{erro}</p>}

      {endereco && (
        <div style={styles.resultContainer}>
          <h3 style={styles.resultTitle}>Endereço Encontrado</h3>
          
          <div style={styles.resultGrid}>
            <div style={styles.resultItem}>
              <span style={styles.resultLabel}>Logradouro:</span>
              <span style={styles.resultValue}>{endereco.logradouro || 'Não informado'}</span>
            </div>
            
            <div style={styles.resultItem}>
              <span style={styles.resultLabel}>Bairro:</span>
              <span style={styles.resultValue}>{endereco.bairro || 'Não informado'}</span>
            </div>
            
            <div style={styles.resultItem}>
              <span style={styles.resultLabel}>Cidade:</span>
              <span style={styles.resultValue}>{endereco.localidade}</span>
            </div>
            
            <div style={styles.resultItem}>
              <span style={styles.resultLabel}>Estado:</span>
              <span style={styles.resultValue}>{endereco.uf}</span>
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
    marginBottom: '20px'
  },
  title: {
    color: '#388e3c',
    marginTop: '0',
    marginBottom: '20px',
    fontSize: '24px',
    fontWeight: '600'
  },
  inputGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '10px'
  },
  input: {
    flex: '1',
    padding: '12px 15px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.3s',
    ':focus': {
      borderColor: '#388e3c'
    }
  },
  inputError: {
    borderColor: '#d32f2f'
  },
  button: {
    padding: '12px 20px',
    backgroundColor: '#388e3c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    transition: 'background-color 0.3s',
    ':hover': {
      backgroundColor: '#2e7d32'
    },
    ':disabled': {
      backgroundColor: '#81c784',
      cursor: 'not-allowed'
    }
  },
  errorText: {
    color: '#d32f2f',
    fontSize: '14px',
    margin: '5px 0 15px 0'
  },
  resultContainer: {
    marginTop: '20px',
    padding: '20px',
    backgroundColor: '#f1f8e9',
    borderRadius: '8px',
    border: '1px solid #c8e6c9'
  },
  resultTitle: {
    marginTop: '0',
    marginBottom: '15px',
    color: '#2e7d32',
    fontSize: '18px'
  },
  resultGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '12px'
  },
  resultItem: {
    display: 'flex',
    flexWrap: 'wrap'
  },
  resultLabel: {
    flex: '0 0 100px',
    color: '#555',
    fontWeight: '500',
    fontSize: '14px'
  },
  resultValue: {
    flex: '1',
    color: '#333',
    fontSize: '14px'
  }
};

export default BuscarEndereco;