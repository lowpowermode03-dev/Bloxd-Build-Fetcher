export const id = 401;
export const ids = [401];
export const modules = {
  67057: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      lodPixelShaderWGSL: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "lodPixelShader",
      GZ = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureLoad(textureSampler,vec2u(fragmentInputs.vUV*vec2f(textureSize)),u32(uniforms.lod));if (uniforms.gamma==0) {fragmentOutputs.color=vec4f(pow(fragmentOutputs.color.rgb,vec3f(GammaEncodePowerApprox)),fragmentOutputs.color.a);}}\n";
    aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);