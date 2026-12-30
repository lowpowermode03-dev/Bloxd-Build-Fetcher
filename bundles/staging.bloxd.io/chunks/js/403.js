export const id = 403;
export const ids = [403];
export const modules = {
  66631: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      lod3DPixelShaderWGSL: () => vw
    });
    var sw = xw(43801);
    const Kw = "lod3DPixelShader",
      ow = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    sw.e.ShadersStoreWGSL[Kw] || (sw.e.ShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);