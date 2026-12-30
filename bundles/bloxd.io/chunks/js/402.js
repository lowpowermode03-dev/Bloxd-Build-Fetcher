export const id = 402;
export const ids = [402];
export const modules = {
  67005: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      lodPixelShader: () => Dm
    });
    var dm = Um(44116);
    const xm = "lodPixelShader",
      Am = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);