export const id = 400;
export const ids = [400];
export const modules = {
  67009: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      lod3DPixelShader: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "lod3DPixelShader",
      kh = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);