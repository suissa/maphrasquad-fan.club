import * as crypto from 'node:crypto';

export function toDestroyableBuffer(material: any, label = 'secret material'): Buffer {
  if (Buffer.isBuffer(material)) {
    return material;
  }

  if (typeof material === 'string') {
    return Buffer.from(material, 'utf8');
  }

  if (material instanceof ArrayBuffer) {
    return Buffer.from(material);
  }

  if (ArrayBuffer.isView(material)) {
    return Buffer.from(material.buffer, material.byteOffset, material.byteLength);
  }

  throw new TypeError(`${label} must be a Buffer, Uint8Array, ArrayBuffer or string`);
}

export interface LinearAutoDestroyOptions {
  label?: string;
  ttlMs?: number;
}

export class LinearAutoDestroy {
  public readonly label: string;
  private _buffer?: Buffer;
  private _consumed = false;
  private _destroyed = false;
  private _timer?: NodeJS.Timeout;

  constructor(material: any, options: LinearAutoDestroyOptions = {}) {
    this.label = options.label || 'secret material';
    this._buffer = toDestroyableBuffer(material, this.label);

    if (options.ttlMs !== undefined) {
      if (!Number.isInteger(options.ttlMs) || options.ttlMs <= 0) {
        throw new TypeError('ttlMs must be a positive integer');
      }

      this._timer = setTimeout(() => this.destroy(), options.ttlMs);
      this._timer.unref?.();
    }
  }

  get destroyed() {
    return this._destroyed;
  }

  destroy() {
    if (this._destroyed) {
      return;
    }

    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = undefined;
    }

    if (this._buffer) {
      this._buffer.fill(0);
      this._buffer = undefined;
    }

    this._consumed = true;
    this._destroyed = true;
  }

  private claim() {
    if (this._destroyed || this._consumed || !this._buffer) {
      throw new Error(`${this.label} has already been destroyed`);
    }

    const material = this._buffer;
    this._consumed = true;
    return material;
  }

  useSync<T>(consumer: (material: Buffer) => T): T {
    const material = this.claim();

    try {
      return consumer(material);
    } finally {
      this.destroy();
    }
  }

  async use<T>(consumer: (material: Buffer) => Promise<T>): Promise<T> {
    const material = this.claim();

    try {
      return await consumer(material);
    } finally {
      this.destroy();
    }
  }
}

export function isLinearAutoDestroy(value: any): value is LinearAutoDestroy {
  return value instanceof LinearAutoDestroy;
}

export function useLinearMaterial<T>(
  material: any,
  options: LinearAutoDestroyOptions | ((m: Buffer) => T),
  consumer?: (m: Buffer) => T
): T {
  const normalizedOptions = typeof options === 'function' ? {} : options || {};
  const normalizedConsumer = typeof options === 'function' ? options : consumer!;

  if (typeof normalizedConsumer !== 'function') {
    throw new TypeError('consumer must be a function');
  }

  if (isLinearAutoDestroy(material)) {
    return material.useSync(normalizedConsumer);
  }

  return new LinearAutoDestroy(material, normalizedOptions).useSync(normalizedConsumer);
}

export async function useLinearMaterialAsync<T>(
  material: any,
  options: LinearAutoDestroyOptions | ((m: Buffer) => Promise<T>),
  consumer?: (m: Buffer) => Promise<T>
): Promise<T> {
  const normalizedOptions = typeof options === 'function' ? {} : options || {};
  const normalizedConsumer = typeof options === 'function' ? options : consumer!;

  if (typeof normalizedConsumer !== 'function') {
    throw new TypeError('consumer must be a function');
  }

  if (isLinearAutoDestroy(material)) {
    return material.use(normalizedConsumer);
  }

  return new LinearAutoDestroy(material, normalizedOptions).use(normalizedConsumer);
}
