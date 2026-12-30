export const id = 406;
export const ids = [406];
export const modules = {
  67075: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      passPixelShaderWGSL: () => XK
    });
    var pK = iK(43774);
    const aK = "passPixelShader",
      AK = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    pK.b.ShadersStoreWGSL[aK] || (pK.b.ShadersStoreWGSL[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);