export const id = 395;
export const ids = [395];
export const modules = {
  66261: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      lod3DPixelShader: () => ZF
    });
    var EF = yF(43430);
    const VF = "lod3DPixelShader",
      UF = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    EF.c.ShadersStore[VF] || (EF.c.ShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);