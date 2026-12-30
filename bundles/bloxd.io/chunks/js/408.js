export const id = 408;
export const ids = [408];
export const modules = {
  67258: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      passPixelShaderWGSL: () => TD
    });
    var cD = aD(44113);
    const mD = "passPixelShader",
      kD = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    cD.d.ShadersStoreWGSL[mD] || (cD.d.ShadersStoreWGSL[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);