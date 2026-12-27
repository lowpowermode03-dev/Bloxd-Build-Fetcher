export const id = 396;
export const ids = [396];
export const modules = {
  67032: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      lod3DPixelShader: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "lod3DPixelShader",
      GZ = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);