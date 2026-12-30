export const id = 406;
export const ids = [406];
export const modules = {
  66645: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      passPixelShaderWGSL: () => vw
    });
    var sw = xw(43801);
    const Kw = "passPixelShader",
      ow = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    sw.e.ShadersStoreWGSL[Kw] || (sw.e.ShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);