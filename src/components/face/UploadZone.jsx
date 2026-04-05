import { cn } from '@/lib/utils'

const uploadHints = [
  'PNG, JPG ou WEBP',
  'Image nette de visage de face',
  'Glisser-deposer ou cliquer pour importer',
]

function UploadZone({ className }) {
  return (
    <article className={cn('panel upload-zone', className)}>
      <div className="panel-heading">
        <p className="panel-kicker">Etape 1</p>
        <h2>Importer une image</h2>
      </div>

      <label className="drop-area" htmlFor="face-upload">
        <input id="face-upload" type="file" accept="image/*" hidden />
        <span className="drop-badge">Upload</span>
        <strong>Deposez votre fichier ici</strong>
        <span>ou cliquez pour parcourir votre appareil</span>
      </label>

      <ul className="hint-list">
        {uploadHints.map((hint) => (
          <li key={hint}>{hint}</li>
        ))}
      </ul>
    </article>
  )
}

export default UploadZone
