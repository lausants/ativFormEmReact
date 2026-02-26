import { useState } from "react";
import Button from "./Button";
import "./Form.css";

export default function Form() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");
  const [pais, setPais] = useState("Brasil");
  const [bio, setBio] = useState("");
  const [funcao, setFuncao] = useState("Usuário");
  const [senha, setSenha] = useState("");
  const [termos, setTermos] = useState(false);

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!nome) return setErro("Nome é obrigatório");
    if (!email) return setErro("Email é obrigatório");
    if (senha.length < 6)
      return setErro("Senha deve ter no mínimo 6 caracteres");
    if (!termos) return setErro("Você deve aceitar os termos");

    setErro("");
    setSucesso("Cadastro realizado com sucesso! 🚀");

    // Limpar formulário
    setNome("");
    setSobrenome("");
    setEmail("");
    setIdade("");
    setTelefone("");
    setPais("Brasil");
    setBio("");
    setFuncao("Usuário");
    setSenha("");
    setTermos(false);
  }

  function handleClear() {
    setNome("");
    setSobrenome("");
    setEmail("");
    setIdade("");
    setTelefone("");
    setPais("Brasil");
    setBio("");
    setFuncao("Usuário");
    setSenha("");
    setTermos(false);
    setErro("");
    setSucesso("");
  }

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Cadastro de Usuário</h2>

        <label>Nome</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} />

        <label>Sobrenome</label>
        <input
          value={sobrenome}
          onChange={(e) => setSobrenome(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Idade</label>
        <input
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
        />

        <label>Telefone</label>
        <input
          placeholder="(00) 00000-0000"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />

        <label>País</label>
        <select value={pais} onChange={(e) => setPais(e.target.value)}>
          <option>Brasil</option>
          <option>Portugal</option>
          <option>Argentina</option>
        </select>

        <label>Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <label>Função no sistema</label>
        <select value={funcao} onChange={(e) => setFuncao(e.target.value)}>
          <option>Usuário</option>
          <option>Administrador</option>
        </select>

        <label>Senha</label>
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <div className="checkbox">
          <input
            type="checkbox"
            checked={termos}
            onChange={(e) => setTermos(e.target.checked)}
          />
          <span>Aceito os termos</span>
        </div>

        {erro && <p className="erro">{erro}</p>}
        {sucesso && <p className="sucesso">{sucesso}</p>}

        <Button
          variant="primary"
          disabled={!termos}
          onClick={handleSubmit}
        >
          Enviar Cadastro
        </Button>

        <Button variant="secondary" onClick={handleClear}>
          Limpar Dados
        </Button>
      </form>
    </div>
  );
}