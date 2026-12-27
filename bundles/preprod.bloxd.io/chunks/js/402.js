export const id = 402;
export const ids = [402];
export const modules = {
  67065: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      passPixelShaderWGSL: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "passPixelShader",
      GZ = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input.vUV);}";
    aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);