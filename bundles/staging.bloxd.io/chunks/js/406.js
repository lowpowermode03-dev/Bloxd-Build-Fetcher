export const id = 406;
export const ids = [406];
export const modules = {
  66925: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      lodPixelShader: () => gC
    });
    var IC = zC(44092);
    const wC = "lodPixelShader",
      cC = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    IC.b.ShadersStore[wC] || (IC.b.ShadersStore[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);