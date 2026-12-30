export const id = 408;
export const ids = [408];
export const modules = {
  66798: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      passPixelShaderWGSL: () => nm
    });
    var am = Qm(43758);
    const Xm = "passPixelShader",
      Om = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);