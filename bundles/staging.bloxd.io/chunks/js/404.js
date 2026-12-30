export const id = 404;
export const ids = [404];
export const modules = {
  66769: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      lodPixelShader: () => nm
    });
    var am = Qm(43758);
    const Xm = "lodPixelShader",
      Om = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    am.d.ShadersStore[Xm] || (am.d.ShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);