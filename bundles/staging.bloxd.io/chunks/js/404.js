export const id = 404;
export const ids = [404];
export const modules = {
  67227: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      lodPixelShader: () => TD
    });
    var cD = aD(44113);
    const mD = "lodPixelShader",
      kD = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    cD.d.ShadersStore[mD] || (cD.d.ShadersStore[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);