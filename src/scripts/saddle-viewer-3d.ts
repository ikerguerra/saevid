// @spec docs/15-guia-de-estilos/Estilo Componentes.md
// Cargador diferido bajo demanda del visor WebGL 3D (@google/model-viewer).
// Solo se importa cuando el usuario pulsa explícitamente «Ver en 3D».

export interface Viewer3DConfig {
  mountEl: HTMLElement;
  src: string;
  poster: string;
  alt: string;
  mode: "full-3d" | "restricted-3d";
  cameraOrbit?: string;
  minCameraOrbit?: string;
  maxCameraOrbit?: string;
  fieldOfView?: string;
  onLoaded?: () => void;
  onInteracted?: () => void;
  onError?: (reason: string) => void;
}

export function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

let decoderConfigured = false;

function configureSelfHostedDecoders(): void {
  if (decoderConfigured) return;
  const mvGlobal = window as unknown as {
    ModelViewerElement?: {
      dracoDecoderLocation?: string;
      meshoptDecoderLocation?: string;
    };
  };
  mvGlobal.ModelViewerElement = mvGlobal.ModelViewerElement || {};
  mvGlobal.ModelViewerElement.dracoDecoderLocation = "/vendor/draco/";
  mvGlobal.ModelViewerElement.meshoptDecoderLocation =
    "/vendor/meshopt/meshopt_decoder.js";
  decoderConfigured = true;
}

export async function mountSaddleViewer3D(
  config: Viewer3DConfig,
): Promise<HTMLElement | null> {
  if (!hasWebGLSupport()) {
    config.onError?.("webgl-unsupported");
    return null;
  }

  configureSelfHostedDecoders();
  await import("@google/model-viewer");

  const existing = config.mountEl.querySelector("model-viewer");
  if (existing) {
    return existing as HTMLElement;
  }

  const viewer = document.createElement("model-viewer") as HTMLElement & {
    autoRotate?: boolean;
  };
  viewer.className = "h-full w-full block";
  viewer.style.width = "100%";
  viewer.style.height = "100%";
  viewer.style.backgroundColor = "var(--surface-bg)";

  viewer.setAttribute("src", config.src);
  viewer.setAttribute("poster", config.poster);
  viewer.setAttribute("alt", config.alt);
  viewer.setAttribute("camera-controls", "");
  viewer.setAttribute("touch-action", "pan-y");
  viewer.setAttribute("interaction-prompt", "none");
  viewer.setAttribute("environment-image", "neutral");
  viewer.setAttribute("tone-mapping", "neutral");
  viewer.setAttribute("exposure", "1.2");
  viewer.setAttribute("shadow-intensity", "0.65");
  viewer.setAttribute("shadow-softness", "0.9");
  viewer.setAttribute("camera-orbit", config.cameraOrbit || "35deg 65deg auto");
  viewer.setAttribute("field-of-view", config.fieldOfView || "30deg");

  if (config.minCameraOrbit) {
    viewer.setAttribute("min-camera-orbit", config.minCameraOrbit);
  }
  if (config.maxCameraOrbit) {
    viewer.setAttribute("max-camera-orbit", config.maxCameraOrbit);
  }

  // Respeto estricto a prefers-reduced-motion: sin autorrotación automática
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) {
    viewer.removeAttribute("auto-rotate");
    viewer.autoRotate = false;
  } else {
    viewer.autoRotate = false;
  }

  let interacted = false;
  const markInteracted = () => {
    if (interacted) return;
    interacted = true;
    config.onInteracted?.();
  };

  viewer.addEventListener("pointerdown", markInteracted, { once: true });
  viewer.addEventListener("wheel", markInteracted, {
    once: true,
    passive: true,
  });
  viewer.addEventListener("camera-change", (ev: Event) => {
    const detail = (ev as CustomEvent<{ source?: string }>).detail;
    if (detail?.source === "user-interaction") {
      markInteracted();
    }
  });

  viewer.addEventListener("load", () => {
    config.onLoaded?.();
  });

  viewer.addEventListener("error", () => {
    config.onError?.("model-load-failed");
  });

  config.mountEl.appendChild(viewer);
  return viewer;
}
