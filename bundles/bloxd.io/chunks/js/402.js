export const id = 402;
export const ids = [402];
export const modules = {
  66321: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      passPixelShaderWGSL: () => mi
    });
    var ei = Ui(43295);
    const Ri = "passPixelShader",
      Wi = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);