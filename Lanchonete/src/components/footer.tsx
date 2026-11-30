import { Link } from 'react-router-dom'
import Brand from './Brand'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Brand light />
          <p>Feito na brasa, servido com carinho.<br />Seu próximo favorito mora aqui.</p>
        </div>
        <div className="footer-links">
          <span className="footer-heading">Explore</span>
          <a href="/#cardapio">Nosso cardápio</a>
          <a href="/#sobre">Nossa história</a>
          <Link to="/cadastro">Criar uma conta</Link>
        </div>
        <div className="footer-contact">
          <span className="footer-heading">Vem sentir esse sabor</span>
          <p>Seg a sáb, das 18h às 23h</p>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Brasa & Pão. Feito com fome e afeto.</span>
        <span>Artesanal de verdade. Sempre.</span>
      </div>
    </footer>
  )
}
