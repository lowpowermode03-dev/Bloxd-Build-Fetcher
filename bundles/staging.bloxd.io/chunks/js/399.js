export const id = 399;
export const ids = [399];
export const modules = {
  66208: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      lodPixelShaderWGSL: () => fV
    });
    var kV = FV(43342);
    const iV = "lodPixelShader",
      lV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);