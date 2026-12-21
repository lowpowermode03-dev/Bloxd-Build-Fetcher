export const id = 391;
export const ids = [391];
export const modules = {
  65410: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      lod3DPixelShaderWGSL: () => lE
    });
    var uE = XE(42905);
    const OE = "lod3DPixelShader",
      pE = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    uE.d.ShadersStoreWGSL[OE] || (uE.d.ShadersStoreWGSL[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);