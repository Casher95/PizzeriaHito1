const Header = () => {
  // Título + descripción. La imagen de fondo se resuelve con CSS.
  // Coloca un hero.jpg en /public si quieres foto; si no, usamos clase no-image.
  const hasHeroImage = true // cambia a false si no pondrás /public/hero.jpg

  return (
    <header className={`header-hero ${hasHeroImage ? '' : 'no-image'}`}>
      <div className="container">
        <h1>¡Bienvenido a Pizzería Mamma Mía!</h1>
        <p>
          Las mejores pizzas, con ingredientes frescos y sabores inolvidables.
          Elige tu favorita y disfruta una experiencia a la piedra.
        </p>
      </div>
    </header>
  )
}

export default Header
