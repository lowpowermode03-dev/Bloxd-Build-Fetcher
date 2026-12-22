export const id = 397;
export const ids = [397];
export const modules = {
  66310: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      lodPixelShader: () => xk
    });
    var Qk = Gk(43380);
    const hk = "lodPixelShader",
      ck = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Qk.e.ShadersStore[hk] || (Qk.e.ShadersStore[hk] = ck);
    const xk = {
      name: hk,
      shader: ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);