export const id = 403;
export const ids = [403];
export const modules = {
  67074: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      passPixelShader: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "passPixelShader",
      GZ = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);