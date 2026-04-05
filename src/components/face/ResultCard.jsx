import { cn } from '@/lib/utils'

const defaultMetrics = [
  { label: 'Visages detectes', value: '0' },
  { label: 'Confiance max', value: '--' },
  { label: 'Temps de traitement', value: '-- ms' },
]

function ResultCard({ className, metrics = defaultMetrics }) {
  return (
    <article className={cn('panel result-card', className)}>
      <div className="panel-heading">
        <p className="panel-kicker">Etape 3</p>
        <h2>Resultats</h2>
      </div>

      <div className="result-list">
        {metrics.map((metric) => (
          <div className="result-item" key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>

      <p className="result-note">
        Branchez ici la reponse de votre modele ou de votre API de detection.
      </p>
    </article>
  )
}

export default ResultCard
