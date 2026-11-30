import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Brand />

        <nav className="main-nav" aria-label="Navegação principal">
          <NavLink to="/" end>Início</NavLink>
          <a href="/#cardapio">Cardápio</a>
          <a href="/#sobre">Nossa história</a>
        </nav>

        <div className="header-actions">
          <Link className="header-login" to="/login">Entrar</Link>
          <Link className="button button-small" to="/cadastro">Peça agora <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </header>
  )
}
