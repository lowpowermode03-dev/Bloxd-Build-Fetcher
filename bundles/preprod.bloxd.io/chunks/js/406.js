export const id = 406;
export const ids = [406];
export const modules = {
  67040: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      passPixelShaderWGSL: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "passPixelShader",
      kh = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);