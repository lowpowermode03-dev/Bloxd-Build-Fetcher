export const id = 401;
export const ids = [401];
export const modules = {
  66181: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      lodPixelShaderWGSL: () => gt
    });
    var kt = Bt(43399);
    const St = "lodPixelShader",
      Nt = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    kt.c.ShadersStoreWGSL[St] || (kt.c.ShadersStoreWGSL[St] = Nt);
    const gt = {
      name: St,
      shader: Nt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);