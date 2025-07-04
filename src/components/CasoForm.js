import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CasoForm = ({ onNovoCaso }) => {
  const initialFormState = {
    nome: '',
    dataNascimento: '',
    idade: '',
    sexo: '',
    estadoCivilId: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    municipio: '',
    estado: '',
    localInternacaoId: '',
    dataInicioSintomas: '',
    evolucaoId: '',
    sintomasIds: []
  };

  const [form, setForm] = useState(initialFormState);
  const [erros, setErros] = useState({});
  const [sintomas, setSintomas] = useState([]);
  const [evolucoes, setEvolucoes] = useState([]);
  const [estadosCivis, setEstadosCivis] = useState([]);
  const [hospitais, setHospitais] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [sintomasRes, evolucoesRes, estadosCivilRes, hospitaisRes] = await Promise.all([
          axios.get('http://localhost:8080/api/sintomas'),
          axios.get('http://localhost:8080/api/evolucoes'),
          axios.get('http://localhost:8080/api/estadocivil'),
          axios.get('http://localhost:8080/api/localinternacao')
        ]);
        setSintomas(sintomasRes.data);
        setEvolucoes(evolucoesRes.data);
        setEstadosCivis(estadosCivilRes.data);
        setHospitais(hospitaisRes.data);
      } catch (error) {
        alert('Erro ao carregar dados iniciais.');
      }
    };
    fetchInitialData();
  }, []);

  const buscarCep = async (cep) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/casos/viacep/${cep}`);
      if (!res.data.erro) {
        setForm(prev => ({
          ...prev,
          logradouro: res.data.logradouro || '',
          bairro: res.data.bairro || '',
          municipio: res.data.localidade || '',
          estado: res.data.uf || ''
        }));
      }
    } catch (error) {
      console.error('Erro ao buscar CEP:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (erros[name]) setErros(prev => ({ ...prev, [name]: '' }));

    if (name === 'cep' && value.length === 8) {
      buscarCep(value);
    }
  };

  const handleCheckboxChange = (id) => {
    setForm(prev => {
      const selecionados = prev.sintomasIds.includes(id)
        ? prev.sintomasIds.filter(sid => sid !== id)
        : [...prev.sintomasIds, id];
      return { ...prev, sintomasIds: selecionados };
    });
    if (erros.sintomasIds) setErros(prev => ({ ...prev, sintomasIds: '' }));
  };

  const validarForm = () => {
    const camposObrigatorios = [
      'nome', 'dataNascimento', 'idade', 'sexo', 'estadoCivilId', 'cep', 'logradouro',
      'numero', 'bairro', 'municipio', 'estado', 'dataInicioSintomas', 'evolucaoId'
    ];
    const novosErros = {};
    camposObrigatorios.forEach(campo => {
      if (!form[campo]) novosErros[campo] = 'Campo obrigatório';
    });

    const internadoId = evolucoes.find(e => e.descricao === 'Internado')?.id;
    if (String(form.evolucaoId) === String(internadoId) && !form.localInternacaoId) {
      novosErros.localInternacaoId = 'Local de internação obrigatório';
    }
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const cadastrar = async () => {
    if (!validarForm()) return;
    setIsSubmitting(true);
    try {
      const internadoId = evolucoes.find(e => e.descricao === 'Internado')?.id;
      const payload = {
        ...form,
        idade: parseInt(form.idade, 10),
        localInternacaoId: String(form.evolucaoId) === String(internadoId)
          ? parseInt(form.localInternacaoId, 10)
          : null,
        evolucao: { id: parseInt(form.evolucaoId, 10) },
        estadoCivil: { id: parseInt(form.estadoCivilId, 10) },
        sintomas: form.sintomasIds.map(id => ({ id }))
      };
      await axios.post('http://localhost:8080/api/casos', payload);
      alert('Caso cadastrado!');
      onNovoCaso();
      setForm(initialFormState);
    } catch (error) {
      alert('Erro ao cadastrar caso.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const internadoId = evolucoes.find(e => e.descricao === 'Internado')?.id;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Cadastrar Novo Caso</h2>
      <div style={styles.formGrid}>
        {/* Campos básicos */}
        <div style={styles.formGroup}>
          <label style={styles.label}>Nome *</label>
          <input name="nome" value={form.nome} onChange={handleChange} style={styles.input} />
          {erros.nome && <span style={styles.errorText}>{erros.nome}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Data de Nascimento *</label>
          <input type="date" name="dataNascimento" value={form.dataNascimento} onChange={handleChange} style={styles.input} />
          {erros.dataNascimento && <span style={styles.errorText}>{erros.dataNascimento}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Idade *</label>
          <input type="number" name="idade" value={form.idade} onChange={handleChange} style={styles.input} />
          {erros.idade && <span style={styles.errorText}>{erros.idade}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Sexo *</label>
          <select name="sexo" value={form.sexo} onChange={handleChange} style={styles.input}>
            <option value="">Selecione</option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
          </select>
          {erros.sexo && <span style={styles.errorText}>{erros.sexo}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Estado Civil *</label>
          <select name="estadoCivilId" value={form.estadoCivilId} onChange={handleChange} style={styles.input}>
            <option value="">Selecione</option>
            {estadosCivis.map(ec => (
              <option key={ec.id} value={ec.id}>{ec.descricao}</option>
            ))}
          </select>
          {erros.estadoCivilId && <span style={styles.errorText}>{erros.estadoCivilId}</span>}
        </div>

        {/* Endereço */}
        <div style={styles.formGroup}>
          <label style={styles.label}>CEP *</label>
          <input name="cep" value={form.cep} onChange={handleChange} style={styles.input} />
          {erros.cep && <span style={styles.errorText}>{erros.cep}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Logradouro *</label>
          <input name="logradouro" value={form.logradouro} onChange={handleChange} style={styles.input} />
          {erros.logradouro && <span style={styles.errorText}>{erros.logradouro}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Número *</label>
          <input name="numero" value={form.numero} onChange={handleChange} style={styles.input} />
          {erros.numero && <span style={styles.errorText}>{erros.numero}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Complemento</label>
          <input name="complemento" value={form.complemento} onChange={handleChange} style={styles.input} />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Bairro *</label>
          <input name="bairro" value={form.bairro} onChange={handleChange} style={styles.input} />
          {erros.bairro && <span style={styles.errorText}>{erros.bairro}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Município *</label>
          <input name="municipio" value={form.municipio} onChange={handleChange} style={styles.input} />
          {erros.municipio && <span style={styles.errorText}>{erros.municipio}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Estado *</label>
          <input name="estado" value={form.estado} onChange={handleChange} style={styles.input} />
          {erros.estado && <span style={styles.errorText}>{erros.estado}</span>}
        </div>

        {/* Sintomas e evolução */}
        <div style={styles.formGroup}>
          <label style={styles.label}>Data Início dos Sintomas *</label>
          <input type="date" name="dataInicioSintomas" value={form.dataInicioSintomas} onChange={handleChange} style={styles.input} />
          {erros.dataInicioSintomas && <span style={styles.errorText}>{erros.dataInicioSintomas}</span>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Evolução *</label>
          <select name="evolucaoId" value={form.evolucaoId} onChange={handleChange} style={styles.input}>
            <option value="">Selecione</option>
            {evolucoes.map(e => (
              <option key={e.id} value={e.id}>{e.descricao}</option>
            ))}
          </select>
          {erros.evolucaoId && <span style={styles.errorText}>{erros.evolucaoId}</span>}
        </div>

        {String(form.evolucaoId) === String(internadoId) && (
          <div style={styles.formGroup}>
            <label style={styles.label}>Local de Internação *</label>
            <select
              name='localInternacaoId'
              value={form.localInternacaoId}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="">Selecione</option>
              {hospitais.map(h => (
                <option key={h.id} value={h.id}>{h.nome}</option>
              ))}
            </select>
            {erros.localInternacaoId && <span style={styles.errorText}>{erros.localInternacaoId}</span>}
          </div>
        )}

        <div style={styles.formGroup}>
          <label style={styles.label}>Sintomas *</label>
          <div style={styles.checkboxGroup}>
            {sintomas.map(s => (
              <label key={s.id} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={form.sintomasIds.includes(s.id)}
                  onChange={() => handleCheckboxChange(s.id)}
                />
                {s.descricao}
              </label>
            ))}
          </div>
          {erros.sintomasIds && <span style={styles.errorText}>{erros.sintomasIds}</span>}
        </div>
      </div>

      <button onClick={cadastrar} style={styles.button} disabled={isSubmitting}>
        {isSubmitting ? 'Cadastrando...' : 'Cadastrar Caso'}
      </button>
    </div>
  );
};

const styles = {
  container: {
    background: '#fff',
    padding: '25px',
    borderRadius: '10px',
    maxWidth: '500px',
    margin: '0 auto',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  title: {
    color: '#1976d2',
    marginBottom: '20px',
    fontSize: '22px',
    fontWeight: 'bold'
  },
  formGrid: {
    display: 'grid',
    gap: '15px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '5px',
    fontSize: '14px',
    color: '#333'
  },
  input: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '14px',
    outline: 'none'
  },
  checkboxGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    paddingLeft: '5px',
    marginBottom: '20px'
  },
  checkboxLabel: {
    fontSize: '14px',
    color: '#333'
  },
  errorText: {
    color: '#d32f2f',
    fontSize: '12px',
    marginTop: '3px'
  },
  button: {
    padding: '12px',
    background: '#1976d2',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
};

export default CasoForm;
