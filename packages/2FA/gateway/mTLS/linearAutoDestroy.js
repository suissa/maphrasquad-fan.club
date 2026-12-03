function toDestroyableBuffer(material, label = 'secret material') {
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

class LinearAutoDestroy {
  #buffer;
  #consumed = false;
  #destroyed = false;
  #timer;

  constructor(material, options = {}) {
    this.label = options.label || 'secret material';
    this.#buffer = toDestroyableBuffer(material, this.label);

    if (options.ttlMs !== undefined) {
      if (!Number.isInteger(options.ttlMs) || options.ttlMs <= 0) {
        throw new TypeError('ttlMs must be a positive integer');
      }

      this.#timer = setTimeout(() => this.destroy(), options.ttlMs);
      this.#timer.unref?.();
    }
  }

  get destroyed() {
    return this.#destroyed;
  }

  destroy() {
    if (this.#destroyed) {
      return;
    }

    if (this.#timer) {
      clearTimeout(this.#timer);
      this.#timer = undefined;
    }

    if (this.#buffer) {
      this.#buffer.fill(0);
      this.#buffer = undefined;
    }

    this.#consumed = true;
    this.#destroyed = true;
  }

  #claim() {
    if (this.#destroyed || this.#consumed || !this.#buffer) {
      throw new Error(`${this.label} has already been destroyed`);
    }

    const material = this.#buffer;
    this.#consumed = true;
    return material;
  }

  useSync(consumer) {
    const material = this.#claim();

    try {
      return consumer(material);
    } finally {
      this.destroy();
    }
  }

  async use(consumer) {
    const material = this.#claim();

    try {
      return await consumer(material);
    } finally {
      this.destroy();
    }
  }
}

function isLinearAutoDestroy(value) {
  return value instanceof LinearAutoDestroy;
}

function useLinearMaterial(material, options, consumer) {
  const normalizedOptions = typeof options === 'function' ? {} : options || {};
  const normalizedConsumer = typeof options === 'function' ? options : consumer;

  if (typeof normalizedConsumer !== 'function') {
    throw new TypeError('consumer must be a function');
  }

  if (isLinearAutoDestroy(material)) {
    return material.useSync(normalizedConsumer);
  }

  return new LinearAutoDestroy(material, normalizedOptions).useSync(normalizedConsumer);
}

async function useLinearMaterialAsync(material, options, consumer) {
  const normalizedOptions = typeof options === 'function' ? {} : options || {};
  const normalizedConsumer = typeof options === 'function' ? options : consumer;

  if (typeof normalizedConsumer !== 'function') {
    throw new TypeError('consumer must be a function');
  }

  if (isLinearAutoDestroy(material)) {
    return material.use(normalizedConsumer);
  }

  return new LinearAutoDestroy(material, normalizedOptions).use(normalizedConsumer);
}

module.exports = {
  LinearAutoDestroy,
  isLinearAutoDestroy,
  toDestroyableBuffer,
  useLinearMaterial,
  useLinearMaterialAsync,
};
