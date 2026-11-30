import { Link } from 'react-router-dom'
import Brand from '../components/Brand'

export default function Cadastro() {
  return (
    <main className="auth-page">
      <section className="auth-visual auth-visual-register">
        <Brand light className="auth-brand" />
        <div className="auth-visual-copy">
          <span className="eyebrow">BEM-VINDO À FAMÍLIA</span>
          <h1>Gente boa<br />merece comida<br /><span>boa também.</span></h1>
          <p>Crie sua conta e deixe a próxima mordida por nossa conta.</p>
        </div>
        <span className="auth-visual-foot">UM BOM LANCHE MUDA O DIA.</span>
      </section>
      <section className="auth-panel">
        <Link className="auth-back" to="/">← <span>Voltar para o início</span></Link>
        <div className="auth-form-wrap">
          <span className="eyebrow">SUA MESA ESTÁ QUASE PRONTA</span>
          <h2>Vamos começar<span>?</span></h2>
          <p className="auth-intro">Crie sua conta para pedir seus favoritos sem complicação.</p>
          <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="register-name">Como podemos te chamar?</label>
            <input id="register-name" type="text" placeholder="Seu nome" autoComplete="name" required />
            <label htmlFor="register-email">Seu melhor e-mail</label>
            <input id="register-email" type="email" placeholder="voce@email.com" autoComplete="email" required />
            <label htmlFor="register-password">Crie uma senha</label>
            <input id="register-password" type="password" placeholder="Mínimo de 8 caracteres" autoComplete="new-password" minLength={8} required />
            <label className="check-label"><input type="checkbox" required /><span>Li e aceito os <a href="#termos">termos de uso</a> e a política de privacidade.</span></label>
            <button className="button auth-submit" type="submit">Criar minha conta <span aria-hidden="true">↗</span></button>
          </form>
          <div className="auth-divider"><span>ou</span></div>
          <p className="auth-switch">Já tem uma conta? <Link to="/login">Entrar</Link></p>
        </div>
      </section>
    </main>
  )
}
