export const id = 407;
export const ids = [407];
export const modules = {
  66790: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      lodPixelShaderWGSL: () => nm
    });
    var am = Qm(43758);
    const Xm = "lodPixelShader",
      Om = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    am.d.ShadersStoreWGSL[Xm] || (am.d.ShadersStoreWGSL[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);