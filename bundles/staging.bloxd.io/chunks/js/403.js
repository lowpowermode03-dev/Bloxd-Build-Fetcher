export const id = 403;
export const ids = [403];
export const modules = {
  67007: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      lod3DPixelShaderWGSL: () => Dm
    });
    var dm = Um(44116);
    const xm = "lod3DPixelShader",
      Am = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);