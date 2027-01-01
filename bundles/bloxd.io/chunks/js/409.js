export const id = 409;
export const ids = [409];
export const modules = {
  66945: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      lodPixelShaderWGSL: () => gC
    });
    var IC = zC(44092);
    const wC = "lodPixelShader",
      cC = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    IC.b.ShadersStoreWGSL[wC] || (IC.b.ShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);