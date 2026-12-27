export const id = 395;
export const ids = [395];
export const modules = {
  67007: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      postprocessVertexShader: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "postprocessVertexShader",
      GZ = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);