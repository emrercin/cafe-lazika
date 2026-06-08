export type LiquidGLLensInstance = object;

export type LiquidGLOptions = {
  target?: string;
  snapshot?: string;
  resolution?: number;
  refraction?: number;
  bevelDepth?: number;
  bevelWidth?: number;
  frost?: number;
  shadow?: boolean;
  specular?: boolean;
  reveal?: string;
  tilt?: boolean;
  tiltFactor?: number;
  magnify?: number;
  on?: {
    init?: (instance: LiquidGLLensInstance) => void;
  };
};

type LiquidGLFn = ((options?: LiquidGLOptions) => LiquidGLLensInstance | LiquidGLLensInstance[] | undefined) & {
  registerDynamic: (elements: string | Element | Element[]) => void;
  syncWith: (config?: object) => object;
  dispose: () => void;
};

declare global {
  interface Window {
    liquidGL: LiquidGLFn;
    html2canvas?: (element: HTMLElement, options?: object) => Promise<HTMLCanvasElement>;
    __liquidGLRenderer__?: unknown;
    __liquidGLNoWebGL__?: boolean;
  }
}

export {};
