export const id = 403;
export const ids = [403];
export const modules = {
  67023: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      lod3DPixelShaderWGSL: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "lod3DPixelShader",
      kh = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textureCoordinates=vec3i(vec2i(fragmentInputs.vUV*vec2f(textureSize.xy)),i32(uniforms.slice));fragmentOutputs.color=textureLoad(textureSampler,textureCoordinates,i32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);