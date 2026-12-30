export const id = 402;
export const ids = [402];
export const modules = {
  66628: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      lodPixelShader: () => vw
    });
    var sw = xw(43801);
    const Kw = "lodPixelShader",
      ow = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    sw.e.ShadersStore[Kw] || (sw.e.ShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);