export const id = 405;
export const ids = [405];
export const modules = {
  67069: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      lodPixelShaderWGSL: () => XK
    });
    var pK = iK(43774);
    const aK = "lodPixelShader",
      AK = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    pK.b.ShadersStoreWGSL[aK] || (pK.b.ShadersStoreWGSL[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);