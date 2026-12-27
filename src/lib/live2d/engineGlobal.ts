const engine = (globalThis as any).PIXI?.live2d ?? {};

export const { Live2DModel, Live2DPlugin, configureCubismSDK, HitAreaFrames } = engine;
