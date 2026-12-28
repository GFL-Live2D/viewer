import { Live2DBackgroundFrame } from './types';
import * as PIXI from 'pixi.js';
export interface LoadedBackground {
    node: PIXI.Container;
    width: number;
    height: number;
}
export declare function isLive2DBackground(url: string): boolean;
/**
 * Load a Cubism model as a background centred on a frame of its canvas
 */
export declare function loadLive2DBackground(url: string, frame: Live2DBackgroundFrame): Promise<LoadedBackground>;
