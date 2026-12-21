export const id = 390;
export const ids = [390];
export const modules = {
  65408: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      lodPixelShader: () => lE
    });
    var uE = XE(42905);
    const OE = "lodPixelShader",
      pE = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    uE.d.ShadersStore[OE] || (uE.d.ShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);