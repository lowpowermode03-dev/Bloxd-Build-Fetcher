export const id = 406;
export const ids = [406];
export const modules = {
  67658: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      lodPixelShader: () => dU
    });
    var EU = aU(44324);
    const cU = "lodPixelShader",
      XU = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    EU.e.ShadersStore[cU] || (EU.e.ShadersStore[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);