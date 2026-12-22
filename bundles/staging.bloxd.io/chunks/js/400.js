export const id = 400;
export const ids = [400];
export const modules = {
  66406: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      lodPixelShaderWGSL: () => KI
    });
    var AI = eI(43307);
    const XI = "lodPixelShader",
      aI = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    AI.c.ShadersStoreWGSL[XI] || (AI.c.ShadersStoreWGSL[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);