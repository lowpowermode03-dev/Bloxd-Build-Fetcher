export const id = 393;
export const ids = [393];
export const modules = {
  65426: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      lodPixelShaderWGSL: () => lE
    });
    var uE = XE(42905);
    const OE = "lodPixelShader",
      pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);