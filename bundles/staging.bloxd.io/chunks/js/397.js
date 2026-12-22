export const id = 397;
export const ids = [397];
export const modules = {
  66391: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      lodPixelShader: () => KI
    });
    var AI = eI(43307);
    const XI = "lodPixelShader",
      aI = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    AI.c.ShadersStore[XI] || (AI.c.ShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);