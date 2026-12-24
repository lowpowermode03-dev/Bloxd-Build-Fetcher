export const id = 401;
export const ids = [401];
export const modules = {
  66312: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      lodPixelShaderWGSL: () => mi
    });
    var ei = Ui(43295);
    const Ri = "lodPixelShader",
      Wi = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);