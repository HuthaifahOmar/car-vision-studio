import { Car, Calendar, Tag, Layers } from 'lucide-react'

export default function CarIdentityCard({ vehicleData }) {
  const { make, model, year, vehicleType } = vehicleData

  const fields = [
    { icon: Car, label: 'Make', value: make },
    { icon: Tag, label: 'Model', value: model },
    { icon: Calendar, label: 'Year', value: year },
    { icon: Layers, label: 'Vehicle Type', value: vehicleType },
  ]

  return (
    <article className="card identity-card">
      <header className="card__header">
        <div className="card__icon card__icon--indigo">
          <Car size={20} aria-hidden="true" />
        </div>
        <div>
          <p className="card__eyebrow">Vehicle Details</p>
          <h2 className="card__title">{year} {make} {model}</h2>
          <p className="card__subtitle">Fetched from NHTSA vPIC API</p>
        </div>
      </header>

      <ul className="info-list" aria-label="Vehicle details">
        {fields.map(({ icon: Icon, label, value }) => (
          <li key={label} className="info-list__item">
            <span className="info-list__icon" aria-hidden="true">
              <Icon size={15} />
            </span>
            <span className="info-list__label">{label}</span>
            <span className="info-list__value">{value}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
