export const id = 388;
export const ids = [388];
export const modules = {
  65395: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      lod3DPixelShader: () => lE
    });
    var uE = XE(42905);
    const OE = "lod3DPixelShader",
      pE = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);