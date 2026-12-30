export const id = 405;
export const ids = [405];
export const modules = {
  66639: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      lodPixelShaderWGSL: () => vw
    });
    var sw = xw(43801);
    const Kw = "lodPixelShader",
      ow = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    sw.e.ShadersStoreWGSL[Kw] || (sw.e.ShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);