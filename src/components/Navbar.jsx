import { formatCurrency } from '../utils/formatCurrency'

const Navbar = () => {
  // Requerimiento: variables internas token y total
  const total = 25000
  const token = false

  // Botón Total siempre visible + Home siempre visible.
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
      <div className="container">
        <span className="navbar-brand d-flex align-items-center gap-2">
          <span className="brand-pill">🍕</span>
          <strong>Pizzería Mamma Mía</strong>
        </span>

        <div className="ms-auto d-flex gap-2">
          {/* Siempre visibles */}
          <button className="btn btn-outline-secondary">🍕 Home</button>
          <button className="btn btn-outline-primary">
            🛒 Total: ${formatCurrency(total)}
          </button>

          {/* Dependientes de token */}
          {token ? (
            <>
              <button className="btn btn-outline-success">🔓 Profile</button>
              <button className="btn btn-outline-danger">🔒 Logout</button>
            </>
          ) : (
            <>
              <button className="btn btn-outline-dark">🔐 Login</button>
              <button className="btn btn-dark">🔐 Register</button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
