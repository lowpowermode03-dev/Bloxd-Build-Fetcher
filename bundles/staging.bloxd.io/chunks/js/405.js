export const id = 405;
export const ids = [405];
export const modules = {
  67034: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      lodPixelShaderWGSL: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "lodPixelShader",
      kh = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);