export const id = 404;
export const ids = [404];
export const modules = {
  66919: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      lod3DPixelShader: () => gC
    });
    var IC = zC(44092);
    const wC = "lod3DPixelShader",
      cC = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    IC.b.ShadersStore[wC] || (IC.b.ShadersStore[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);