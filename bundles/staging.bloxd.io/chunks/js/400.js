export const id = 400;
export const ids = [400];
export const modules = {
  66611: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      lod3DPixelShader: () => vw
    });
    var sw = xw(43801);
    const Kw = "lod3DPixelShader",
      ow = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    sw.e.ShadersStore[Kw] || (sw.e.ShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);