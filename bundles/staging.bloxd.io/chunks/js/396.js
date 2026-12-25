export const id = 396;
export const ids = [396];
export const modules = {
  66147: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      lod3DPixelShader: () => gt
    });
    var kt = Bt(43399);
    const St = "lod3DPixelShader",
      Nt = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    kt.c.ShadersStore[St] || (kt.c.ShadersStore[St] = Nt);
    const gt = {
      name: St,
      shader: Nt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);