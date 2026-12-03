/**
 * Preset Decorator Factory - Permite combinar múltiplos decorators em um único
 */
function PresetDecoratorFactory(decorators = []) {
  return function presetDecorator(target, propertyKey, descriptor) {
    // 1. Uso funcional: presetDecorator(handlerFunction)
    if (typeof target === 'function' && !propertyKey && !descriptor) {
      let currentHandler = target;
      for (let i = decorators.length - 1; i >= 0; i--) {
        const decorator = decorators[i];
        if (typeof decorator === 'function') {
          currentHandler = decorator(currentHandler) || currentHandler;
        }
      }
      return currentHandler;
    }

    // 2. Uso como Decorator (Legacy ou Stage 3)
    let result = descriptor;
    for (let i = decorators.length - 1; i >= 0; i--) {
      const decorator = decorators[i];
      if (typeof decorator === 'function') {
        result = decorator(target, propertyKey, result) || result;
      }
    }
    return result;
  };
}

function createPreset(name, decorators) {
  const preset = PresetDecoratorFactory(decorators);
  Object.defineProperty(preset, 'name', {
    value: name,
    writable: false,
  });
  return preset;
}

function combinePresets(...presets) {
  return PresetDecoratorFactory(presets);
}

module.exports = {
  PresetDecoratorFactory,
  createPreset,
  combinePresets,
};
