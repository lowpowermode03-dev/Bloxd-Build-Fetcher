export const id = 398;
export const ids = [398];
export const modules = {
  66272: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      lod3DPixelShaderWGSL: () => ZF
    });
    var EF = yF(43430);
    const VF = "lod3DPixelShader",
      UF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    EF.c.ShadersStoreWGSL[VF] || (EF.c.ShadersStoreWGSL[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);