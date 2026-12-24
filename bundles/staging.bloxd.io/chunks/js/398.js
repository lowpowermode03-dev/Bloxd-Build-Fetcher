export const id = 398;
export const ids = [398];
export const modules = {
  66296: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      lodPixelShader: () => mi
    });
    var ei = Ui(43295);
    const Ri = "lodPixelShader",
      Wi = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);