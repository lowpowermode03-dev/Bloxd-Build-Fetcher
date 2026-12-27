export const id = 357;
export const ids = [357];
export const modules = {
  55040: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      checkShaderPackPreset: () => sZ,
      parseShaderPack: () => GZ
    });
    var aZ = QZ(6246);

    function sZ(ZZ) {
      if (!ZZ.has("shaderPackPreset")) return;
      if (null === (0, aZ.o)(ZZ)) throw new Error(`Unknown shaderPackPreset "${ZZ.get("shaderPackPreset")}" - use ${aZ.c.join(", ")}`);
      const fZ = (0, aZ.j)(ZZ);
      if (void 0 !== fZ) throw new Error(`shaderPackPreset= runs its own pack: drop ${fZ}`)
    }

    function GZ(ZZ) {
      var fZ;
      const QZ = ZZ.get("shaderPackUrl"),
        sZ = null !== (fZ = ZZ.get("shaderPackMode")) && void 0 !== fZ ? fZ : "strict";
      if (null === QZ) {
        if (ZZ.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ZZ.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(ZZ) {
          return "strict" === ZZ || "allow" === ZZ
        }(sZ)) throw new Error(`Unknown shaderPackMode "${sZ}" - use strict or allow`);
      const GZ = (0, aZ.m)(ZZ);
      if (void 0 !== GZ) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${GZ.trim()}`);
      return {
        url: QZ,
        mode: sZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);