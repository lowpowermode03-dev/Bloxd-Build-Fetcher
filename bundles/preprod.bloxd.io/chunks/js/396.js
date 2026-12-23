export const id = 396;
export const ids = [396];
export const modules = {
  66192: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      lodPixelShader: () => fV
    });
    var kV = FV(43342);
    const iV = "lodPixelShader",
      lV = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);