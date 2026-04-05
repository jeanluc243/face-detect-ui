import { useEffect, useRef, useState } from 'react'
import Cropper from 'react-easy-crop'
import {
  Check,
  Atom,
  BookOpenText,
  Crop,
  Camera,
  GitBranch,
  ImageUp,
  RotateCcw,
  ScanFace,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const docsLinks = [
  {
    href: 'https://vite.dev/',
    label: 'Explorer Vite',
    icon: <span className="text-[15px]">⚡</span>,
  },
  {
    href: 'https://react.dev/',
    label: 'En savoir plus',
    icon: <Atom className="size-3.5 text-sky-500" />,
  },
]

const socialLinks = [
  {
    href: 'https://github.com/vitejs/vite',
    label: 'GitHub',
    icon: <GitBranch className="size-3.5" />,
  },
]

const memberList = [
  'BUJIRIRI LINDA LAURENE',
  'KABULU MBOLELA JEAN LUC',
  'UMBA KISIMBA Matthieu',
]

const faceBox = { x: 16, y: 9, width: 68, height: 79 }

function formatBytes(bytes) {
  if (!bytes) return '--'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function createImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener('load', () => resolve(image))
    image.addEventListener('error', (error) => reject(error))
    image.setAttribute('crossOrigin', 'anonymous')
    image.src = url
  })
}

async function getCroppedFile(imageSrc, cropPixels, sourceFile) {
  const image = await createImage(imageSrc)
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')

  canvas.width = cropPixels.width
  canvas.height = cropPixels.height

  context.drawImage(
    image,
    cropPixels.x,
    cropPixels.y,
    cropPixels.width,
    cropPixels.height,
    0,
    0,
    cropPixels.width,
    cropPixels.height,
  )

  const blob = await new Promise((resolve) => {
    canvas.toBlob(resolve, sourceFile.type || 'image/jpeg', 0.92)
  })

  if (!blob) {
    throw new Error("Impossible de creer l'image rognée")
  }

  return new File([blob], sourceFile.name, {
    type: blob.type,
    lastModified: Date.now(),
  })
}

function LogoStack() {
  return (
    <div className="relative mx-auto mb-8 h-32 w-32 sm:mb-10 sm:h-40 sm:w-40">
      <div className="absolute left-1/2 top-0 h-16 w-16 -translate-x-1/2 rounded-[20px] border border-zinc-300 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.05)] sm:h-20 sm:w-20 sm:rounded-[24px]" />
      <div className="absolute left-1/2 top-4 h-16 w-16 -translate-x-1/2 rounded-[20px] border border-zinc-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.04)] sm:top-5 sm:h-20 sm:w-20 sm:rounded-[24px]" />
      <div className="absolute left-1/2 top-[18px] -translate-x-1/2 text-sky-500 sm:top-[22px]">
        <Atom className="size-5 sm:size-6" strokeWidth={1.7} />
      </div>

      <div className="absolute left-1/2 top-[38px] h-20 w-20 -translate-x-1/2 rounded-[20px] border border-violet-300 bg-white shadow-[0_20px_30px_rgba(124,58,237,0.28)] sm:top-[48px] sm:h-24 sm:w-24 sm:rounded-[24px]" />
      <div className="absolute left-1/2 top-[71px] h-5 w-20 -translate-x-1/2 rounded-b-[20px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-600 opacity-90 sm:top-[84px] sm:h-6 sm:w-24 sm:rounded-b-[24px]" />
      <div className="absolute left-1/2 top-[63px] -translate-x-1/2 text-violet-700 sm:top-[78px]">
        <span className="flex size-6 items-center justify-center rounded-full bg-white shadow-sm sm:size-7">
          <ScanFace className="size-3.5 sm:size-4" />
        </span>
      </div>

      <div className="absolute left-1/2 top-[16px] h-[48px] w-px -translate-x-1/2 border-l border-dashed border-zinc-200 sm:top-[20px] sm:h-[58px]" />
      <div className="absolute left-1/2 top-[76px] h-[14px] w-px -translate-x-1/2 border-l border-dashed border-zinc-200 sm:top-[92px] sm:h-[18px]" />
    </div>
  )
}

function LinkButtons({ links }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <Button asChild key={link.href} size="sm" variant="secondary">
          <a href={link.href} target="_blank" rel="noreferrer" className="gap-2">
            {link.icon}
            {link.label}
          </a>
        </Button>
      ))}
    </div>
  )
}

function LandmarkOverlay({ showNameTag = false, showLegend = true }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect
          x={faceBox.x}
          y={faceBox.y}
          width={faceBox.width}
          height={faceBox.height}
          fill="none"
          stroke="#ef4444"
          strokeWidth="0.6"
        />
      </svg>

      {showNameTag ? (
        <div className="absolute left-4 top-4 rounded-full bg-black/90 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm">
          Jean Luc • 98.4%
        </div>
      ) : null}

      {showLegend ? (
        <div className="absolute bottom-4 left-4 rounded-2xl bg-black/88 px-3 py-2 text-[10px] text-white shadow-lg">
          <span>ZONE DU VISAGE</span>
        </div>
      ) : null}
    </div>
  )
}

function App() {
  const uploadInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [pendingFile, setPendingFile] = useState(null)
  const [pendingPreviewUrl, setPendingPreviewUrl] = useState('')
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
  const [isCropping, setIsCropping] = useState(false)
  const [isApplyingCrop, setIsApplyingCrop] = useState(false)
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl('')
      return undefined
    }

    const objectUrl = URL.createObjectURL(selectedFile)
    setPreviewUrl(objectUrl)

    return () => {
      URL.revokeObjectURL(objectUrl)
    }
  }, [selectedFile])

  useEffect(() => {
    if (!pendingFile) {
      setPendingPreviewUrl('')
      return undefined
    }

    const objectUrl = URL.createObjectURL(pendingFile)
    setPendingPreviewUrl(objectUrl)

    return () => {
      URL.revokeObjectURL(objectUrl)
    }
  }, [pendingFile])

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setImageSize({ width: 0, height: 0 })
    setCrop({ x: 0, y: 0 })
    setZoom(1)
    setCroppedAreaPixels(null)
    setPendingFile(file)
    setIsCropping(true)
    event.target.value = ''
  }

  function resetCropState() {
    setPendingFile(null)
    setPendingPreviewUrl('')
    setCrop({ x: 0, y: 0 })
    setZoom(1)
    setCroppedAreaPixels(null)
    setIsCropping(false)
    setIsApplyingCrop(false)
  }

  async function applyCrop() {
    if (!pendingFile || !pendingPreviewUrl || !croppedAreaPixels) return

    try {
      setIsApplyingCrop(true)
      const croppedFile = await getCroppedFile(
        pendingPreviewUrl,
        croppedAreaPixels,
        pendingFile,
      )

      setImageSize({ width: 0, height: 0 })
      setSelectedFile(croppedFile)
      resetCropState()
    } catch (error) {
      console.error(error)
      setIsApplyingCrop(false)
    }
  }

  const detailItems = [
    {
      label: 'Nom du fichier',
      value: selectedFile?.name ?? 'Aucune image selectionnee',
    },
    {
      label: 'Format',
      value: selectedFile?.type?.replace('image/', '').toUpperCase() ?? '--',
    },
    {
      label: 'Taille',
      value: selectedFile ? formatBytes(selectedFile.size) : '--',
    },
    {
      label: 'Dimensions',
      value:
        imageSize.width && imageSize.height
          ? `${imageSize.width} x ${imageSize.height}`
          : '--',
    },
  ]

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <div className="mx-auto min-h-screen w-full max-w-[1152px] border-x border-zinc-200">
        <div className="border-t-4 border-zinc-700" />

        <nav className="grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4 sm:px-10">
          <div className="text-sm font-medium text-zinc-500">Detection faciale</div>
          <div className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-900">
            Zone d'analyse
          </div>
          <div className="justify-self-end text-sm text-zinc-400">Apercu en direct</div>
        </nav>

        <Separator className="bg-zinc-200" />

        <section className="px-6 py-10 text-center sm:px-10 sm:py-12">
          <LogoStack />
          <h1 className="mx-auto max-w-3xl text-balance text-3xl font-medium tracking-[-0.06em] text-zinc-950 sm:text-4xl lg:text-5xl">
            Importer et previsualiser une image de visage
          </h1>
          <div className="mt-6 inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700">
            Camera ou televersement
          </div>
        </section>

        <Separator className="bg-zinc-200" />

        <section className="mx-auto grid max-w-[980px] grid-cols-1 lg:grid-cols-[1.45fr_auto_0.85fr]">
          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Capture
                </p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-zinc-950">
                  Zone d'analyse
                </h2>
              </div>
              <ScanFace className="size-5 text-violet-500" />
            </div>

            <div className="mt-6 rounded-[28px] border border-zinc-200 bg-zinc-50/70 p-3">
              <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[22px] border border-dashed border-zinc-200 bg-white">
                {isCropping && pendingPreviewUrl ? (
                  <>
                    <div className="absolute inset-0 bg-zinc-950" />
                    <div className="absolute inset-0">
                      <Cropper
                        image={pendingPreviewUrl}
                        crop={crop}
                        zoom={zoom}
                        aspect={1}
                        cropShape="rect"
                        showGrid={false}
                        onCropChange={setCrop}
                        onZoomChange={setZoom}
                        onCropComplete={(_, pixels) => {
                          setCroppedAreaPixels(pixels)
                        }}
                      />
                    </div>
                    <LandmarkOverlay />
                    <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-700">
                      Rogner avant televersement
                    </div>
                  </>
                ) : previewUrl ? (
                  <div className="relative inline-block max-h-[520px]">
                    <img
                      src={previewUrl}
                      alt="Apercu de l'image selectionnee"
                      className="block max-h-[520px] max-w-full object-contain"
                      onLoad={(event) => {
                        setImageSize({
                          width: event.currentTarget.naturalWidth,
                          height: event.currentTarget.naturalHeight,
                        })
                      }}
                    />
                    <LandmarkOverlay showLegend={false} showNameTag />
                  </div>
                ) : (
                  <div className="flex max-w-md flex-col items-center px-6 text-center">
                    <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-violet-200 bg-violet-50 text-violet-600">
                      <ImageUp className="size-6" />
                    </div>
                    <h3 className="text-2xl font-medium tracking-[-0.04em] text-zinc-950">
                      Prenez une photo ou importez une image
                    </h3>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {isCropping ? (
                <>
                  <div className="flex min-w-[220px] items-center gap-3 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2">
                    <Crop className="size-4 text-zinc-500" />
                    <input
                      type="range"
                      min="1"
                      max="3"
                      step="0.1"
                      value={zoom}
                      onChange={(event) => {
                        setZoom(Number(event.target.value))
                      }}
                      className="w-full accent-zinc-900"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetCropState}
                    className="gap-2"
                  >
                    <RotateCcw className="size-4" />
                    Annuler
                  </Button>
                  <Button
                    type="button"
                    onClick={applyCrop}
                    disabled={isApplyingCrop}
                    className="gap-2 bg-zinc-950 text-white hover:bg-zinc-800"
                  >
                    <Check className="size-4" />
                    {isApplyingCrop ? 'Application...' : 'Utiliser ce rognage'}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    onClick={() => uploadInputRef.current?.click()}
                    className="gap-2 bg-zinc-950 text-white hover:bg-zinc-800"
                  >
                    <ImageUp className="size-4" />
                    Televerser une image
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => cameraInputRef.current?.click()}
                    className="gap-2"
                  >
                    <Camera className="size-4" />
                    Prendre une photo
                  </Button>
                </>
              )}

              <input
                ref={uploadInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className="hidden lg:block">
            <Separator orientation="vertical" className="mx-auto h-full bg-zinc-200" />
          </div>

          <Card className="rounded-none border-0 shadow-none">
            <CardContent className="px-6 py-6 sm:px-8 sm:py-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                    Details
                  </p>
                  <h2 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-zinc-950">
                    Resume du fichier
                  </h2>
                </div>
                <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-500">
                  {selectedFile ? 'Image chargee' : 'En attente'}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {detailItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4"
                  >
                    <p className="text-sm text-zinc-500">{item.label}</p>
                    <p className="mt-1 break-all text-base font-medium text-zinc-950">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <Separator className="my-6 bg-zinc-200" />

              <div className="space-y-3">
                <h3 className="text-lg font-medium tracking-[-0.03em] text-zinc-950">
                  Etat de detection
                </h3>
                <div className="rounded-2xl border border-dashed border-violet-200 bg-violet-50 px-4 py-4 text-sm text-violet-700">
                  {selectedFile
                    ? 'En attente du endpoint, avec possibilite de cercler le visage, afficher le nom et la probabilite.'
                    : 'Televersez une image pour remplir ce panneau automatiquement.'}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="bg-zinc-200" />

        <section className="grid grid-cols-1 md:grid-cols-2">
          <Card className="rounded-none border-0 shadow-none">
            <CardContent className="px-7 py-8 sm:px-8">
              <BookOpenText className="mb-5 size-4 text-violet-500" strokeWidth={1.8} />
              <div className="mb-6">
                <h2 className="text-[1.6rem] font-medium tracking-[-0.04em] text-zinc-950">
                  TP dans le cadre du cours de machine learning fait par :
                </h2>
              </div>
              <div className="space-y-4">
                {memberList.map((member) => (
                  <div
                    key={member}
                    className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
                      {member
                        .split(' ')
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join('')}
                    </div>
                    <p className="text-sm font-medium tracking-[0.01em] text-zinc-900 sm:text-base">
                      {member}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="hidden md:block">
            <Separator orientation="vertical" className="mx-auto h-full bg-zinc-200" />
          </div>

          <Card className="rounded-none border-0 shadow-none md:col-start-2 md:row-start-1">
            <CardContent className="px-7 py-8 sm:px-8">
              <Users className="mb-5 size-4 text-violet-500" strokeWidth={1.8} />
              <h2 className="text-[2rem] font-medium tracking-[-0.04em] text-zinc-950">
                Notre projet
              </h2>
              <p className="mt-2 text-lg text-zinc-500">Voir notre projet sur GitHub</p>
              <div className="mt-8">
                <LinkButtons links={socialLinks} />
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="bg-zinc-200" />
        <div className="min-h-20" />
      </div>
    </main>
  )
}

export default App
