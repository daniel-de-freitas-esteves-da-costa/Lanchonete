import { Link } from 'react-router-dom'
import Footer from '../components/footer'
import Header from '../components/header'

const favorites = [
  {
    name: 'Brasa Clássico',
    description: 'Smash 160g, queijo prato, cebola caramelizada e molho da casa.',
    price: '32,90',
    tag: 'O queridinho',
    image: 'photo-1568901346375-23c9450c58cd',
  },
  {
    name: 'Cheddar & Bacon',
    description: 'Bacon crocante, cheddar cremoso e maionese defumada.',
    price: '36,90',
    tag: 'Mais pedido',
    image: 'photo-1553979459-d2229ba7433a',
  },
  {
    name: 'Duplo da Casa',
    description: 'Dois smash burgers, queijo derretido e molho especial Brasa.',
    price: '39,90',
    tag: 'Pra matar a fome',
    image: 'photo-1571091718767-18b5b1457add',
  },
]

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> HAMBÚRGUER ARTESANAL, SEM PRESSA</span>
              <h1>O sabor da<br />brasa <span>de verdade.</span></h1>
              <p>Pão macio, carne suculenta e aquele queijo derretendo. A gente cuida de cada detalhe — você só precisa dar a primeira mordida.</p>
              <div className="hero-actions">
                <a className="button" href="#cardapio">Descobrir o cardápio <span aria-hidden="true">↗</span></a>
                <span className="hero-note"><span className="star">★</span> 4,9 <span>• feito com carinho</span></span>
              </div>
              <div className="hero-bottom-note">
                <span className="mini-avatars" aria-hidden="true"><i>J</i><i>M</i><i>A</i></span>
                <span>Juntando a galera<br /><strong>desde 2019</strong></span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <img
                  src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=88"
                  alt="Hambúrguer artesanal com queijo derretido e pão tostado"
                />
              </div>
              <div className="hero-sticker"><span>FEITO NA</span><strong>BRASA</strong><span>COM AMOR ♥</span></div>
              <div className="floating-label"><span>🥓</span><span>Ingredientes<br /><strong>de verdade</strong></span></div>
            </div>
          </div>
          <div className="hero-marquee" aria-hidden="true">
            <span>CARNE DE VERDADE</span><i>✳</i><span>PÃO FRESQUINHO</span><i>✳</i><span>FEITO NA HORA</span><i>✳</i><span>CARNE DE VERDADE</span><i>✳</i><span>PÃO FRESQUINHO</span>
          </div>
        </section>

        <section className="favorites section-pad" id="cardapio">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ESCOLHIDOS A DEDO</span>
                <h2>Favoritos da <span>casa.</span></h2>
              </div>
              <p>Receitas artesanais, ingredientes frescos<br />e muito sabor em cada mordida.</p>
            </div>
            <div className="menu-grid">
              {favorites.map((item) => (
                <article className="menu-card" key={item.name}>
                  <div className="menu-image">
                    <img
                      src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=85`}
                      alt={item.name}
                      loading="lazy"
                    />
                    <span className="menu-tag">{item.tag}</span>
                    <button className="add-button" type="button" aria-label={`Adicionar ${item.name}`}>+</button>
                  </div>
                  <div className="menu-card-copy">
                    <div className="menu-title-row"><h3>{item.name}</h3><span>★ 4,9</span></div>
                    <p>{item.description}</p>
                    <strong className="menu-price">R$ {item.price}</strong>
                  </div>
                </article>
              ))}
            </div>
            <div className="menu-more"><span>Tem muito mais coisa boa te esperando.</span><Link to="/cadastro">Ver cardápio completo <span aria-hidden="true">↗</span></Link></div>
          </div>
        </section>

        <section className="about-strip" id="sobre">
          <div className="container about-content">
            <span className="about-symbol" aria-hidden="true">✳</span>
            <div><span className="eyebrow">NOSSO SEGREDO?</span><h2>Capricho em cada <span>camada.</span></h2></div>
            <p>Do pão saindo quentinho à carne selada na brasa: aqui, cada ingrediente tem história — e cada pedido é feito na hora.</p>
            <Link className="button button-outline" to="/cadastro">Vem provar <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
