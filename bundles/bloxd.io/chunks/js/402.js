export const id = 402;
export const ids = [402];
export const modules = {
  66184: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      passPixelShaderWGSL: () => gt
    });
    var kt = Bt(43399);
    const St = "passPixelShader",
      Nt = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    kt.c.ShadersStoreWGSL[St] || (kt.c.ShadersStoreWGSL[St] = Nt);
    const gt = {
      name: St,
      shader: Nt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);