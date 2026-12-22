export const id = 401;
export const ids = [401];
export const modules = {
  66414: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      passPixelShaderWGSL: () => KI
    });
    var AI = eI(43307);
    const XI = "passPixelShader",
      aI = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    AI.c.ShadersStoreWGSL[XI] || (AI.c.ShadersStoreWGSL[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);