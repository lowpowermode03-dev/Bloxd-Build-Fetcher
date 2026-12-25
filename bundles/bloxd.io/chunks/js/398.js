export const id = 398;
export const ids = [398];
export const modules = {
  66160: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      lodPixelShader: () => gt
    });
    var kt = Bt(43399);
    const St = "lodPixelShader",
      Nt = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    kt.c.ShadersStore[St] || (kt.c.ShadersStore[St] = Nt);
    const gt = {
      name: St,
      shader: Nt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);