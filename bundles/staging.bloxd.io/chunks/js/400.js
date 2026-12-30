export const id = 400;
export const ids = [400];
export const modules = {
  66990: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      lod3DPixelShader: () => Dm
    });
    var dm = Um(44116);
    const xm = "lod3DPixelShader",
      Am = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    dm.e.ShadersStore[xm] || (dm.e.ShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);