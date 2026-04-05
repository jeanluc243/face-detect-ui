import { cn } from '@/lib/utils'

function PreviewCard({ className }) {
  return (
    <article className={cn('panel preview-card', className)}>
      <div className="panel-heading">
        <p className="panel-kicker">Etape 2</p>
        <h2>Apercu</h2>
      </div>

      <div className="preview-frame" aria-label="Zone d'apercu de l'image">
        <div className="preview-placeholder">
          <span className="preview-icon">+</span>
          <p>L&apos;image selectionnee apparaitra ici.</p>
        </div>
      </div>
    </article>
  )
}

export default PreviewCard
