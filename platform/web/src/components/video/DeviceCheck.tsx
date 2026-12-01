import { useCallback, useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Video, VideoOff, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Alert } from '@/components/ui/Alert'

type CheckState = 'checking' | 'done' | 'unsupported'

interface DeviceStatus {
  camera: boolean
  mic: boolean
  denied: boolean
  /** Resolución y nombre de la cámara que negoció el navegador (diagnóstico). */
  cameraInfo?: string
}

interface DeviceCheckProps {
  /** Se llama cuando el usuario decide entrar (con o sin cámara). */
  onContinue: (opts: { startWithVideoMuted: boolean }) => void
}

/**
 * Verificación previa a la videollamada: pide permisos de cámara y micrófono,
 * libera los dispositivos de inmediato (para que Jitsi los tome después) y
 * muestra instrucciones claras si el navegador los bloqueó.
 */
export function DeviceCheck({ onContinue }: DeviceCheckProps) {
  const [state, setState] = useState<CheckState>('checking')
  const [status, setStatus] = useState<DeviceStatus>({ camera: false, mic: false, denied: false })
  const [micLevel, setMicLevel] = useState(0)
  const meterStreamRef = useRef<MediaStream | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const rafRef = useRef<number>(0)

  // Medidor de nivel del micrófono: el usuario dice «hola, hola» y ve la barra
  // moverse ANTES de entrar — previene el reporte "entré y no me escuchan"
  // (mic ocupado por otra app o dispositivo equivocado).
  const stopMeter = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    meterStreamRef.current?.getTracks().forEach((t) => t.stop())
    meterStreamRef.current = null
    void audioCtxRef.current?.close().catch(() => {})
    audioCtxRef.current = null
    setMicLevel(0)
  }, [])

  const startMeter = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      meterStreamRef.current = stream
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new Ctx()
      audioCtxRef.current = ctx
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      ctx.createMediaStreamSource(stream).connect(analyser)
      const data = new Uint8Array(analyser.frequencyBinCount)
      const loop = () => {
        analyser.getByteFrequencyData(data)
        const avg = data.reduce((a, b) => a + b, 0) / data.length
        setMicLevel(Math.min(100, Math.round((avg / 110) * 100)))
        rafRef.current = requestAnimationFrame(loop)
      }
      loop()
    } catch {
      // Sin medidor no pasa nada: el chequeo de disponibilidad ya pasó.
    }
  }, [])

  const runCheck = useCallback(async () => {
    setState('checking')
    if (!navigator.mediaDevices?.getUserMedia) {
      setState('unsupported')
      return
    }

    let camera = false
    let mic = false
    let denied = false
    let cameraInfo: string | undefined

    try {
      // Pedimos el máximo (1080p) para diagnosticar qué negocia realmente el
      // navegador: si aquí aparece 640×480 o una cámara distinta a la esperada
      // (p. ej. cámara IR/virtual), ahí está la causa de la imagen pixelada.
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { width: { ideal: 1920 }, height: { ideal: 1080 } },
      })
      camera = stream.getVideoTracks().length > 0
      mic = stream.getAudioTracks().length > 0
      const track = stream.getVideoTracks()[0]
      if (track) {
        const s = track.getSettings()
        const dims = s.width && s.height ? `${s.width}×${s.height}` : 'resolución desconocida'
        cameraInfo = `${dims}${track.label ? ` · ${track.label}` : ''}`
      }
      stream.getTracks().forEach((t) => t.stop())
    } catch (err) {
      const name = err instanceof DOMException ? err.name : ''
      denied = name === 'NotAllowedError' || name === 'SecurityError'

      // Reintento solo con micrófono: la cámara puede estar ocupada o ausente.
      try {
        const audioOnly = await navigator.mediaDevices.getUserMedia({ audio: true })
        mic = audioOnly.getAudioTracks().length > 0
        audioOnly.getTracks().forEach((t) => t.stop())
      } catch (audioErr) {
        const audioName = audioErr instanceof DOMException ? audioErr.name : ''
        denied = denied || audioName === 'NotAllowedError' || audioName === 'SecurityError'
      }
    }

    setStatus({ camera, mic, denied, cameraInfo })
    setState('done')
  }, [])

  useEffect(() => {
    runCheck()
  }, [runCheck])

  // Encender el medidor cuando el chequeo terminó con micrófono disponible;
  // apagarlo al salir de la pantalla o reintentar (Jitsi tomará el mic después).
  useEffect(() => {
    if (state === 'done' && status.mic) {
      void startMeter()
    } else {
      stopMeter()
    }
    return () => stopMeter()
  }, [state, status.mic, startMeter, stopMeter])

  if (state === 'checking') {
    return <p className="text-text-light text-sm">Revisando tu cámara y micrófono…</p>
  }

  if (state === 'unsupported') {
    return (
      <Alert variant="warning">
        Tu navegador no permite acceder a cámara y micrófono. Usa la versión más reciente de
        Chrome, Edge, Firefox o Safari, e ingresa desde una conexión segura (https).
      </Alert>
    )
  }

  const nothingWorks = !status.camera && !status.mic

  return (
    <div className="space-y-4">
      <ul className="space-y-2 text-sm">
        <li className="flex items-center gap-2">
          {status.camera ? (
            <Video size={16} className="text-success-dark shrink-0" />
          ) : (
            <VideoOff size={16} className="text-warning-dark shrink-0" />
          )}
          <span className="text-text">
            Cámara: {status.camera ? 'lista' : 'no disponible'}
            {status.camera && status.cameraInfo && (
              <span className="block text-text-light text-xs mt-0.5">{status.cameraInfo}</span>
            )}
          </span>
        </li>
        <li className="flex items-center gap-2">
          {status.mic ? (
            <Mic size={16} className="text-success-dark shrink-0" />
          ) : (
            <MicOff size={16} className="text-warning-dark shrink-0" />
          )}
          <span className="text-text flex-1">
            Micrófono: {status.mic ? 'listo' : 'no disponible'}
            {status.mic && (
              <span className="block mt-1.5">
                <span className="block text-xs text-text-light mb-1">
                  Di «hola, hola» — la barra debe moverse:
                </span>
                <span className="block h-2.5 rounded-full bg-bg-alt overflow-hidden">
                  <span
                    className={`block h-full rounded-full transition-[width] duration-100 ${micLevel > 5 ? 'bg-success-dark' : 'bg-border'}`}
                    style={{ width: `${Math.max(micLevel, 2)}%` }}
                  />
                </span>
              </span>
            )}
          </span>
        </li>
      </ul>

      {status.denied && (
        <Alert variant="warning">
          El navegador bloqueó el acceso. Haz clic en el ícono de candado o cámara junto a la
          barra de direcciones, permite cámara y micrófono para este sitio y presiona «Reintentar».
        </Alert>
      )}
      {!status.denied && nothingWorks && (
        <Alert variant="warning">
          No se encontró cámara ni micrófono. Revisa que no estén siendo usados por otra
          aplicación (Zoom, Meet, Teams) y presiona «Reintentar».
        </Alert>
      )}
      {!status.camera && status.mic && (
        <Alert variant="info">
          No detectamos tu cámara, pero tu micrófono funciona. Puedes entrar solo con audio.
        </Alert>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        {!nothingWorks && (
          <Button
            className="gap-2"
            onClick={() => {
              stopMeter()
              onContinue({ startWithVideoMuted: !status.camera })
            }}
          >
            <Video size={18} />
            Entrar a la videollamada
          </Button>
        )}
        <Button variant="outline" className="gap-2" onClick={runCheck}>
          <RefreshCw size={16} />
          Reintentar
        </Button>
      </div>
    </div>
  )
}
