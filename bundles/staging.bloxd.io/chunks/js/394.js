export const id = 394;
export const ids = [394];
export const modules = {
  65431: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      passPixelShaderWGSL: () => lE
    });
    var uE = XE(42905);
    const OE = "passPixelShader",
      pE = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);