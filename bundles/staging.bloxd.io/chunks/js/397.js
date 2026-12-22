export const id = 397;
export const ids = [397];
export const modules = {
  66270: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      lodPixelShader: () => ZF
    });
    var EF = yF(43430);
    const VF = "lodPixelShader",
      UF = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    EF.c.ShadersStore[VF] || (EF.c.ShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);