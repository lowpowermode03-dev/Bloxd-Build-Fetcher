export const id = 406;
export const ids = [406];
export const modules = {
  67027: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      passPixelShaderWGSL: () => Dm
    });
    var dm = Um(44116);
    const xm = "passPixelShader",
      Am = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);