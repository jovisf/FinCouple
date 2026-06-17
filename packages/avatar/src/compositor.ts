export interface AvatarManifest {
  [stateKey: string]: {
    base?: string;
    outfit?: string;
    environment?: string;
    expression?: string;
    companion?: string;
  };
}

export type LayerName = 'environment' | 'base' | 'outfit' | 'expression' | 'companion';

// Draw order matters: back to front
const LAYER_ORDER: LayerName[] = ['expression'];

export class AvatarCompositor {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private manifest: AvatarManifest;
  private basePath: string;

  constructor(canvas: HTMLCanvasElement, manifest: AvatarManifest, basePath: string = '') {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get 2d context from canvas');
    }
    this.ctx = ctx;
    this.manifest = manifest;
    this.basePath = basePath;
  }

  /**
   * Helper to load an image using a Promise.
   */
  private loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous'; // Helpful if assets are on a CDN
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image at ${src}`));
      
      // Handle optional basePath, ensure no double slashes
      const cleanBasePath = this.basePath ? this.basePath.replace(/\\/g, '/') : '';
      const cleanSrc = src.startsWith('/') ? src.slice(1) : src;
      let fullSrc = src;
      if (cleanBasePath) {
        fullSrc = cleanBasePath.endsWith('/') ? `${cleanBasePath}${cleanSrc}` : `${cleanBasePath}/${cleanSrc}`;
      }
      img.src = fullSrc;
    });
  }

  /**
   * Clears the canvas.
   */
  public clear(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * Renders the avatar by composing the given state keys.
   * If multiple state keys are provided, they are layered, with later keys overriding earlier ones for specific layers.
   * Typically you might just pass one state key (e.g., ['thriving']).
   */
  public async render(stateKeys: string[]): Promise<void> {
    this.clear();

    // Determine the final path for each layer based on the state keys provided
    const layerPaths: Partial<Record<LayerName, string>> = {};
    
    for (const key of stateKeys) {
      const assets = this.manifest[key];
      if (assets) {
        for (const layer of LAYER_ORDER) {
          if (assets[layer]) {
            layerPaths[layer] = assets[layer];
          }
        }
      }
    }

    // Load and draw all layers in order
    for (const layer of LAYER_ORDER) {
      const path = layerPaths[layer];
      if (path) {
        try {
          const img = await this.loadImage(path);
          this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
        } catch (err) {
          console.error(`Failed to draw layer ${layer}:`, err);
        }
      }
    }
  }

  /**
   * Renders specific states for specific layers directly.
   * Allows mixing states (e.g., thriving base, stressed outfit).
   */
  public async renderMixed(layerStates: Partial<Record<LayerName, string>>): Promise<void> {
    this.clear();

    for (const layer of LAYER_ORDER) {
      const stateKeyForLayer = layerStates[layer];
      if (
        stateKeyForLayer && 
        this.manifest[stateKeyForLayer] && 
        this.manifest[stateKeyForLayer][layer]
      ) {
        const path = this.manifest[stateKeyForLayer][layer] as string;
        try {
          const img = await this.loadImage(path);
          this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
        } catch (err) {
          console.error(`Failed to draw layer ${layer} using state ${stateKeyForLayer}:`, err);
        }
      }
    }
  }
}
