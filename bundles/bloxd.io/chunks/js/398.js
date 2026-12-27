export const id = 398;
export const ids = [398];
export const modules = {
  67042: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      lodPixelShader: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "lodPixelShader",
      GZ = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);