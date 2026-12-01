import { useEffect, useRef, useState } from 'react'
import { JitsiMeeting, JaaSMeeting } from '@jitsi/react-sdk'
import { ExternalLink, RefreshCw, VolumeX, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getJitsiDomain, getJitsiRoomUrl } from '@/lib/video'

/** Tiempo máximo de espera (ms) antes de mostrar el error de conexión. */
const LOAD_TIMEOUT_MS = 40_000

/**
 * Subconjunto de la API externa de Jitsi que usamos.
 * El SDK no exporta sus tipos públicamente, así que declaramos la forma mínima.
 */
type JitsiExternalApi = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addListener: (event: string, listener: (...args: any[]) => void) => unknown
}

interface JitsiMeetingRoomProps {
  roomName: string
  displayName: string
  email?: string
  /** Entrar con la cámara apagada (p. ej. si el chequeo previo no la encontró). */
  startWithVideoMuted?: boolean
  /**
   * Token JaaS (8x8.vc) para la sala. Cuando se omite, se usa meet.jit.si
   * gratuito (limitado a 5 min embebido). Se obtiene con fetchJaasToken().
   */
  jaas?: { jwt: string; appId: string; domain: string }
  onReadyToClose?: () => void
  /**
   * Diagnósticos del propio cliente (ingreso/salida y estado de micrófono/cámara).
   * Se persisten en video_call_events vía RPC para rastrear problemas de audio.
   */
  onDiagnostic?: (eventType: string, detail?: Record<string, unknown>) => void
}

type LoadState = 'loading' | 'ready' | 'failed'

/**
 * Envoltorio de la sala Jitsi con la configuración de SOMOS-CALMA:
 * - Español, sin pantalla de bienvenida ni de pre-ingreso (usamos nuestro
 *   propio chequeo de dispositivos en DeviceCheck).
 * - disableDeepLinking evita que el móvil intente abrir la app de Jitsi,
 *   una de las principales trabas reportadas en celulares.
 * - Pantalla de error con respaldo para abrir la sala en otra pestaña si
 *   el iframe no carga (bloqueadores de anuncios, redes restrictivas).
 */
export function JitsiMeetingRoom({
  roomName,
  displayName,
  email = '',
  startWithVideoMuted = false,
  jaas,
  onReadyToClose,
  onDiagnostic,
}: JitsiMeetingRoomProps) {
  const [loadState, setLoadState] = useState<LoadState>('loading')
  const [reloadKey, setReloadKey] = useState(0)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const apiRef = useRef<JitsiExternalApi | null>(null)

  // El aviso de "toca para activar el sonido" se oculta solo a los 20 s
  // (el clic del usuario dentro del iframe reanuda el audio; no hay evento
  // de "desbloqueado" en la API de Jitsi).
  useEffect(() => {
    if (!autoplayBlocked) return
    const t = setTimeout(() => setAutoplayBlocked(false), 20_000)
    return () => clearTimeout(t)
  }, [autoplayBlocked])

  // Watchdog: si la API no responde en LOAD_TIMEOUT_MS, algo bloqueó el script.
  useEffect(() => {
    if (loadState !== 'loading') return
    const timeout = setTimeout(() => setLoadState('failed'), LOAD_TIMEOUT_MS)
    return () => clearTimeout(timeout)
  }, [loadState, reloadKey])

  if (loadState === 'failed') {
    return (
      <div className="w-full h-full min-h-0 bg-bg-alt flex items-center justify-center p-6">
        <div className="max-w-md text-center space-y-4">
          <h2 className="text-lg font-bold text-text">No pudimos cargar la videollamada</h2>
          <p className="text-text-light text-sm">
            Revisa tu conexión a internet. Si usas un bloqueador de anuncios o una red con
            firewall, desactívalo para este sitio o abre la sala en una pestaña nueva.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              className="gap-2"
              onClick={() => {
                setLoadState('loading')
                setReloadKey((k) => k + 1)
              }}
            >
              <RefreshCw size={16} /> Reintentar
            </Button>
            <a
              href={getJitsiRoomUrl(roomName, jaas ? { appId: jaas.appId, jwt: jaas.jwt } : undefined)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border-2 border-primary text-primary-dark hover:bg-primary-dark hover:text-white transition-all"
            >
              <ExternalLink size={16} /> Abrir en pestaña nueva
            </a>
          </div>
        </div>
      </div>
    )
  }

  // Props comunes de la reunión (compartidos por JitsiMeeting y JaaSMeeting).
  const meetingProps = {
    roomName,
    lang: 'es',
    spinner: () => <p className="text-text-light">Preparando videollamada…</p>,
    configOverwrite: {
      prejoinPageEnabled: false,
      startWithAudioMuted: false,
      startWithVideoMuted,
      disableDeepLinking: true,
      enableWelcomePage: false,
      enableClosePage: false,
      disableInviteFunctions: true,
      hideConferenceSubject: true,
      defaultLanguage: 'es',
      // Ocultar el botón rojo de colgar de la barra de Jitsi: la única salida
      // es el botón "Colgar" de la app, que pide confirmación y avisa de la
      // prórroga de reingreso (colgar accidental era irreversible).
      toolbarButtons: [
        'microphone',
        'camera',
        'desktop',
        'chat',
        'raisehand',
        'participants',
        'tileview',
        'videoquality',
        'fullscreen',
        'settings',
        'stats',
        'shortcuts',
      ],
      // Calidad: preferir 1080p (la cámara cae a 720p/480p si no puede).
      // OJO: minHeightForQualityLvl debe ir ANIDADO dentro de videoQuality;
      // suelto en configOverwrite es ignorado (error común de Jitsi).
      resolution: 1080,
      // Llamadas 1:1 siempre en alta resolución (-1 = nunca degradar a SD).
      maxFullResolutionParticipants: -1,
      constraints: {
        video: {
          height: { ideal: 1080, max: 1080, min: 480 },
        },
      },
      videoQuality: {
        // Pedir la capa HD con thumbnails pequeños: por defecto Jitsi solo
        // pide 720p cuando el video mide 720px de alto en pantalla y en
        // laptops la sala embebida queda debajo → capa de 360p (pixelada).
        minHeightForQualityLvl: {
          240: 'standard',
          360: 'high',
        },
        // H.264 primero: acelerado por hardware en la mayoría de laptops;
        // VP8 por software se ve "sucio"/pixelado bajo carga de CPU.
        codecPreferenceOrder: ['H264', 'VP8', 'VP9'],
      },
    },
    interfaceConfigOverwrite: {
      DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
    },
    userInfo: { displayName, email },
    getIFrameRef: (parentNode: HTMLDivElement) => {
      parentNode.style.height = '100%'
      parentNode.style.width = '100%'
    },
    onApiReady: (externalApi: JitsiExternalApi) => {
      apiRef.current = externalApi
      setLoadState('ready')
      // Cuando cualquier participante cuelga desde la barra de Jitsi.
      externalApi.addListener('videoConferenceLeft', () => onReadyToClose?.())
      // Diagnósticos de audio/ingreso del propio cliente (rastreo post-incidente).
      externalApi.addListener('videoConferenceJoined', () => onDiagnostic?.('joined'))
      externalApi.addListener('videoConferenceLeft', () => onDiagnostic?.('left'))
      externalApi.addListener('audioMuteStatusChanged', ({ muted }: { muted: boolean }) =>
        onDiagnostic?.(muted ? 'audio_muted' : 'audio_unmuted', { muted })
      )
      externalApi.addListener('videoMuteStatusChanged', ({ muted }: { muted: boolean }) =>
        onDiagnostic?.(muted ? 'video_muted' : 'video_unmuted', { muted })
      )
      // El navegador silenció el audio remoto al entrar (política de autoplay):
      // causa #1 del reporte "al iniciar la sesión no se escucha". Se muestra
      // un aviso con la instrucción exacta para reactivarlo.
      externalApi.addListener('audioAutoplayBlocked', () => {
        setAutoplayBlocked(true)
        onDiagnostic?.('autoplay_blocked')
      })
      // Telemetría ampliada de audio/dispositivo (reporte "sin sonido / se corta"):
      // los addListener con eventos que la versión del SDK no emita son inocuos.
      externalApi.addListener('audioAvailabilityChanged', ({ available }: { available: boolean }) =>
        onDiagnostic?.(available ? 'audio_available' : 'audio_unavailable', { available })
      )
      externalApi.addListener('micErrorDetected', () => onDiagnostic?.('mic_error'))
      externalApi.addListener('noAudioInputDetected', () => onDiagnostic?.('no_audio_input'))
      externalApi.addListener('cameraError', () => onDiagnostic?.('camera_error'))
      externalApi.addListener('connectionInterrupted', () => onDiagnostic?.('connection_interrupted'))
    },
    onReadyToClose,
  }

  return (
    <div className="relative w-full h-full min-h-0 overflow-hidden bg-bg-alt">
      {loadState === 'loading' && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-bg-alt">
          <p className="text-text-light">Conectando con la sala…</p>
        </div>
      )}
      {autoplayBlocked && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-2rem)] max-w-md">
          <div className="flex items-start gap-3 rounded-md bg-surface border-l-4 border-warning shadow-lg px-4 py-3">
            <VolumeX size={20} className="shrink-0 mt-0.5 text-warning-dark" />
            <p className="text-sm text-text flex-1">
              <strong>Toca la pantalla de la videollamada para activar el sonido.</strong>{' '}
              Tu navegador lo silenció al entrar (es una protección automática).
            </p>
            <button
              type="button"
              aria-label="Cerrar aviso de sonido"
              className="p-1 text-text-light hover:text-text"
              onClick={() => setAutoplayBlocked(false)}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
      {jaas ? (
        <JaaSMeeting key={reloadKey} appId={jaas.appId} jwt={jaas.jwt} {...meetingProps} />
      ) : (
        <JitsiMeeting key={reloadKey} domain={getJitsiDomain()} {...meetingProps} />
      )}
    </div>
  )
}
