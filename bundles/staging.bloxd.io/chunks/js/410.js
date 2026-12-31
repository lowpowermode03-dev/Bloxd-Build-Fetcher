export const id = 410;
export const ids = [410];
export const modules = {
  67674: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      passPixelShaderWGSL: () => dU
    });
    var EU = aU(44324);
    const cU = "passPixelShader",
      XU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    EU.e.ShadersStoreWGSL[cU] || (EU.e.ShadersStoreWGSL[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);