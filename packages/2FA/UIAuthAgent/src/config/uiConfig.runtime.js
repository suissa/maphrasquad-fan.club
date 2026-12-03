import rawUiConfig from '../../ui.config.yml?raw';
import { loadUiConfig } from './uiConfig.js';

export const uiConfig = loadUiConfig(rawUiConfig);
