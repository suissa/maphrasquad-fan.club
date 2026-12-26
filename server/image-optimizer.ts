/**
 * Otimizador de imagens para a galeria do usuário (`profile_arts`).
 *
 * Regras:
 *  - Redimensiona para no máximo 800 px de largura (sem ampliar menores).
 *  - Converte para WebP e JPEG e escolhe o formato com menor tamanho em bytes.
 *  - Quando recebe um arquivo temporário em disco, apaga o original ao final.
 */
import { unlink } from 'node:fs/promises';
import sharp, { type Metadata } from 'sharp';

declare const rawImageBufferBrand: unique symbol;
declare const optimizedImageBufferBrand: unique symbol;
declare const imageWidthPxBrand: unique symbol;
declare const imageHeightPxBrand: unique symbol;
declare const imageByteSizeBrand: unique symbol;
declare const optimizedFilenameBrand: unique symbol;
declare const originalTempPathBrand: unique symbol;

export type RawImageBuffer = Buffer & { readonly [rawImageBufferBrand]: 'RawImageBuffer' };
export type OptimizedImageBuffer = Buffer & { readonly [optimizedImageBufferBrand]: 'OptimizedImageBuffer' };
export type ImageWidthPx = number & { readonly [imageWidthPxBrand]: 'ImageWidthPx' };
export type ImageHeightPx = number & { readonly [imageHeightPxBrand]: 'ImageHeightPx' };
export type ImageByteSize = number & { readonly [imageByteSizeBrand]: 'ImageByteSize' };
export type OptimizedFilename = string & { readonly [optimizedFilenameBrand]: 'OptimizedFilename' };
export type OriginalTempPath = string & { readonly [originalTempPathBrand]: 'OriginalTempPath' };

export type OptimizedImageFormat = 'webp' | 'jpeg';
export type OptimizedImageMime = 'image/webp' | 'image/jpeg';

export const GALLERY_IMAGE_MAX_WIDTH = 800 as ImageWidthPx;
export const GALLERY_IMAGE_MAX_RAW_BYTES = 12 * 1024 * 1024;
export const GALLERY_IMAGE_QUALITY = 82;
const MAX_INPUT_PIXELS = 40_000_000;
const JPEG_BG_COLOR = { r: 10, g: 10, b: 12 } as const;

export interface OptimizedGalleryImage {
  readonly data: OptimizedImageBuffer;
  readonly mime: OptimizedImageMime;
  readonly format: OptimizedImageFormat;
  readonly width: ImageWidthPx;
  readonly height: ImageHeightPx;
  readonly size: ImageByteSize;
  readonly originalSize: ImageByteSize;
  readonly savedBytes: number;
  readonly filename: OptimizedFilename;
  readonly originalDeleted: boolean;
}

export class ImageOptimizationError extends Error {
  readonly status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = 'ImageOptimizationError';
    this.status = status;
  }
}

export function asRawImageBuffer(buffer: Buffer): RawImageBuffer {
  return buffer as RawImageBuffer;
}

export function asOriginalTempPath(filePath: string): OriginalTempPath {
  return filePath as OriginalTempPath;
}

function replaceExtension(originalName: string, format: OptimizedImageFormat): OptimizedFilename {
  const cleaned = originalName
    .trim()
    .replace(/[\\/\0\r\n]+/g, '_')
    .replace(/\.[^.]+$/, '')
    .slice(0, 110);
  const base = cleaned.length > 0 ? cleaned : 'arte';
  const ext = format === 'webp' ? '.webp' : '.jpg';
  return `${base}${ext}` as OptimizedFilename;
}

async function deleteOriginalIfPresent(originalTempPath: OriginalTempPath | undefined): Promise<boolean> {
  if (!originalTempPath) return false;
  try {
    await unlink(originalTempPath);
    return true;
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === 'ENOENT') return true;
    return false;
  }
}

/**
 * Redimensiona a imagem para até 800px de largura, gera WebP e JPEG,
 * mantém apenas a variante menor e remove o arquivo original se fornecido.
 */
export async function optimizeGalleryImage(
  input: RawImageBuffer,
  originalFilename: string,
  options?: {
    readonly maxWidth?: ImageWidthPx;
    readonly quality?: number;
    readonly originalTempPath?: OriginalTempPath;
  }
): Promise<OptimizedGalleryImage> {
  const maxWidth = options?.maxWidth ?? GALLERY_IMAGE_MAX_WIDTH;
  const quality = options?.quality ?? GALLERY_IMAGE_QUALITY;
  const originalTempPath = options?.originalTempPath;
  let originalDeleted = false;

  try {
    if (!input.length) {
      throw new ImageOptimizationError('imagem invalida', 400);
    }
    if (input.length > GALLERY_IMAGE_MAX_RAW_BYTES) {
      throw new ImageOptimizationError('imagem grande demais (max 12 MB)', 413);
    }

    let sourceMeta: Metadata;
    try {
      sourceMeta = await sharp(input, { limitInputPixels: MAX_INPUT_PIXELS }).metadata();
    } catch {
      throw new ImageOptimizationError('arquivo de imagem invalido ou corrompido', 400);
    }

    if (!sourceMeta.format || !sourceMeta.width || !sourceMeta.height) {
      throw new ImageOptimizationError('formato de imagem nao suportado', 400);
    }

    const pipeline = sharp(input, { limitInputPixels: MAX_INPUT_PIXELS })
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true });

    const webpPromise = pipeline
      .clone()
      .webp({ quality, effort: 4 })
      .toBuffer({ resolveWithObject: true });

    const jpegBase = sourceMeta.hasAlpha
      ? pipeline.clone().flatten({ background: JPEG_BG_COLOR })
      : pipeline.clone();
    const jpegPromise = jpegBase
      .jpeg({ quality, mozjpeg: true })
      .toBuffer({ resolveWithObject: true });

    const [webpOut, jpegOut] = await Promise.all([webpPromise, jpegPromise]);

    const useWebp = webpOut.data.length <= jpegOut.data.length;
    const chosen = useWebp ? webpOut : jpegOut;
    const format: OptimizedImageFormat = useWebp ? 'webp' : 'jpeg';
    const mime: OptimizedImageMime = useWebp ? 'image/webp' : 'image/jpeg';

    originalDeleted = await deleteOriginalIfPresent(originalTempPath);

    return {
      data: chosen.data as OptimizedImageBuffer,
      mime,
      format,
      width: chosen.info.width as ImageWidthPx,
      height: chosen.info.height as ImageHeightPx,
      size: chosen.data.length as ImageByteSize,
      originalSize: input.length as ImageByteSize,
      savedBytes: Math.max(0, input.length - chosen.data.length),
      filename: replaceExtension(originalFilename, format),
      originalDeleted,
    };
  } catch (error) {
    if (!originalDeleted) {
      await deleteOriginalIfPresent(originalTempPath);
    }
    if (error instanceof ImageOptimizationError) throw error;
    throw new ImageOptimizationError('nao foi possivel otimizar a imagem', 400);
  }
}
