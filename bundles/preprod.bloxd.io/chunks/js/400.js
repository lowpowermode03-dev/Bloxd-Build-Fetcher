export const id = 400;
export const ids = [400];
export const modules = {
  66212: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      passPixelShaderWGSL: () => fV
    });
    var kV = FV(43342);
    const iV = "passPixelShader",
      lV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);