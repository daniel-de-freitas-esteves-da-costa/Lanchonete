import { Link } from 'react-router-dom'
import Brand from '../components/Brand'

export default function Login() {
  return (
    <main className="auth-page">
      <section className="auth-visual auth-visual-login">
        <Brand light className="auth-brand" />
        <div className="auth-visual-copy">
          <span className="eyebrow">BOM TER VOCÊ DE VOLTA</span>
          <h1>Seu próximo<br />favorito está<br /><span>te esperando.</span></h1>
          <p>Feito na brasa, servido com carinho.</p>
        </div>
        <span className="auth-visual-foot">ARTESANAL DE VERDADE. SEMPRE.</span>
      </section>
      <section className="auth-panel">
        <Link className="auth-back" to="/">← <span>Voltar para o início</span></Link>
        <div className="auth-form-wrap">
          <span className="eyebrow">ACESSO À SUA CONTA</span>
          <h2>Que bom te ver<br />por aqui<span>.</span></h2>
          <p className="auth-intro">Entre para acompanhar seus pedidos e matar a fome.</p>
          <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="login-email">Seu e-mail</label>
            <input id="login-email" type="email" placeholder="voce@email.com" autoComplete="email" required />
            <div className="password-label"><label htmlFor="login-password">Senha</label><a href="#recuperar">Esqueceu?</a></div>
            <input id="login-password" type="password" placeholder="Sua senha" autoComplete="current-password" required />
            <button className="button auth-submit" type="submit">Entrar na minha conta <span aria-hidden="true">↗</span></button>
          </form>
          <div className="auth-divider"><span>ou</span></div>
          <p className="auth-switch">Ainda não tem uma conta? <Link to="/cadastro">Criar minha conta</Link></p>
          <p className="auth-legal">Ao continuar, você concorda com nossos <a href="#termos">Termos de uso</a> e <a href="#privacidade">Política de privacidade</a>.</p>
        </div>
      </section>
    </main>
  )
}
