export const id = 395;
export const ids = [395];
export const modules = {
  66306: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      lod3DPixelShader: () => xk
    });
    var Qk = Gk(43380);
    const hk = "lod3DPixelShader",
      ck = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
    const xk = {
      name: hk,
      shader: ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);