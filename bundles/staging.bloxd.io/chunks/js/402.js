export const id = 402;
export const ids = [402];
export const modules = {
  67220: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      lod3DPixelShader: () => TD
    });
    var cD = aD(44113);
    const mD = "lod3DPixelShader",
      kD = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    cD.d.ShadersStore[mD] || (cD.d.ShadersStore[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);