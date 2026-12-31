export const id = 409;
export const ids = [409];
export const modules = {
  67672: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      lodPixelShaderWGSL: () => dU
    });
    var EU = aU(44324);
    const cU = "lodPixelShader",
      XU = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    EU.e.ShadersStoreWGSL[cU] || (EU.e.ShadersStoreWGSL[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);