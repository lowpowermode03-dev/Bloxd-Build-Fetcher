export const id = 401;
export const ids = [401];
export const modules = {
  66333: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      passPixelShaderWGSL: () => xk
    });
    var Qk = Gk(43380);
    const hk = "passPixelShader",
      ck = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
    const xk = {
      name: hk,
      shader: ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);