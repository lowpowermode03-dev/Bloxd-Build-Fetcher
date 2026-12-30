export const id = 402;
export const ids = [402];
export const modules = {
  67049: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      lodPixelShader: () => XK
    });
    var pK = iK(43774);
    const aK = "lodPixelShader",
      AK = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    pK.b.ShadersStore[aK] || (pK.b.ShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);