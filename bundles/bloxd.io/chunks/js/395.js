export const id = 395;
export const ids = [395];
export const modules = {
  66377: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      lod3DPixelShader: () => KI
    });
    var AI = eI(43307);
    const XI = "lod3DPixelShader",
      aI = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    AI.c.ShadersStore[XI] || (AI.c.ShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);