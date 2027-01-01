export const id = 410;
export const ids = [410];
export const modules = {
  66949: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      passPixelShaderWGSL: () => gC
    });
    var IC = zC(44092);
    const wC = "passPixelShader",
      cC = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    IC.b.ShadersStoreWGSL[wC] || (IC.b.ShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);