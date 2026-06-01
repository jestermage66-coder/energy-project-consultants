// Shader registry — import GLSL source files here as the cinematic system grows.
// Each shader module exports: vertexShader, fragmentShader, and a uniforms factory.

export const SHADER_PRECISION = "highp" as const;

export interface ShaderUniforms {
  uTime: { value: number };
  uResolution: { value: [number, number] };
  [key: string]: { value: unknown };
}

export function createBaseUniforms(): ShaderUniforms {
  return {
    uTime: { value: 0 },
    uResolution: { value: [1920, 1080] },
  };
}
