export const id = 402;
export const ids = [402];
export const modules = {
  67017: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      lodPixelShader: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "lodPixelShader",
      kh = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);