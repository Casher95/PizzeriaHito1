import { formatCurrency } from '../utils/formatCurrency'

const CardPizza = ({ name, price, ingredients = [], img }) => {
  return (
    <div className="col">
      <div className="card pizza-card h-100 shadow-sm">
        <img src={img} className="card-img-top" alt={`Pizza ${name}`} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{name}</h5>

          <div className="mb-2">
            <small className="text-muted">Ingredientes:</small>
            <div className="mt-1 d-flex flex-wrap">
              {ingredients.map((ing, i) => (
                <span key={i} className="badge badge-ingredient">
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto d-flex justify-content-between align-items-center">
            <span className="fs-5 fw-bold">${formatCurrency(price)}</span>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary">Ver más</button>
              <button className="btn btn-danger">Añadir</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardPizza
