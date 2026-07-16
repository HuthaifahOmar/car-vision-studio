import { Globe } from 'lucide-react'

const API_ROWS = [
  {
    api: 'NHTSA vPIC API',
    resource: 'Vehicle Makes',
    rootUrl: 'vpic.nhtsa.dot.gov/api',
    path: '/vehicles/GetAllMakes',
    method: 'GET',
    query: 'format=json',
    response: 'JSON',
  },
  {
    api: 'NHTSA vPIC API',
    resource: 'Vehicle Models & Types',
    rootUrl: 'vpic.nhtsa.dot.gov/api',
    path: '/vehicles/GetModelsForMake/{make}',
    method: 'GET',
    query: 'format=json',
    response: 'JSON',
  },
  {
    api: 'Wikipedia REST API',
    resource: 'Brand Summary',
    rootUrl: 'en.wikipedia.org',
    path: '/api/rest_v1/page/summary/{make}',
    method: 'GET',
    query: '—',
    response: 'JSON',
  },
  {
    api: 'Google Gemini API',
    resource: 'AI Car Scorecard',
    rootUrl: 'generativelanguage.googleapis.com',
    path: '/v1beta/models/gemini-2.5-flash:generateContent',
    method: 'POST',
    query: 'key={API_KEY}',
    response: 'JSON',
  },
]

export default function ApiExplorer() {
  return (
    <section className="api-explorer" aria-labelledby="api-explorer-heading">
      <header className="api-explorer__header">
        <div className="card__icon card__icon--indigo">
          <Globe size={20} aria-hidden="true" />
        </div>
        <div>
          <p className="card__eyebrow">REST Principles</p>
          <h2 className="card__title" id="api-explorer-heading">
            4 RESTful Web Service APIs
          </h2>
          <p className="card__subtitle">
            3 APIs use HTTP GET · Gemini uses POST · all return JSON
          </p>
        </div>
      </header>

      <div className="api-explorer__table-wrap" role="region" aria-label="API details table" tabIndex={0}>
        <table className="api-explorer__table">
          <thead>
            <tr>
              <th>API</th>
              <th>Resource</th>
              <th>Root URL</th>
              <th>Path</th>
              <th>Method</th>
              <th>Query Params</th>
              <th>Response</th>
            </tr>
          </thead>
          <tbody>
            {API_ROWS.map((row, i) => (
              <tr key={i}>
                <td className="api-explorer__api-name">{row.api}</td>
                <td>{row.resource}</td>
                <td><code>{row.rootUrl}</code></td>
                <td><code>{row.path}</code></td>
                <td><span className={`method-tag${row.method === 'POST' ? ' method-tag--post' : ''}`}>{row.method}</span></td>
                <td><code>{row.query}</code></td>
                <td><span className="format-tag">{row.response}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
