export const id = 407;
export const ids = [407];
export const modules = {
  66934: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      lod3DPixelShaderWGSL: () => gC
    });
    var IC = zC(44092);
    const wC = "lod3DPixelShader",
      cC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    IC.b.ShadersStoreWGSL[wC] || (IC.b.ShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);