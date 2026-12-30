export const id = 405;
export const ids = [405];
export const modules = {
  67023: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      lodPixelShaderWGSL: () => Dm
    });
    var dm = Um(44116);
    const xm = "lodPixelShader",
      Am = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);