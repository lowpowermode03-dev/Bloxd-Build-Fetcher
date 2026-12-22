export const id = 401;
export const ids = [401];
export const modules = {
  66296: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      passPixelShaderWGSL: () => ZF
    });
    var EF = yF(43430);
    const VF = "passPixelShader",
      UF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    EF.c.ShadersStoreWGSL[VF] || (EF.c.ShadersStoreWGSL[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);