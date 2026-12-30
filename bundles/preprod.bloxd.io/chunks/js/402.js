export const id = 402;
export const ids = [402];
export const modules = {
  66755: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      lod3DPixelShader: () => nm
    });
    var am = Qm(43758);
    const Xm = "lod3DPixelShader",
      Om = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);