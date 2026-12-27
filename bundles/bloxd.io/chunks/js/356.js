export const id = 356;
export const ids = [356];
export const modules = {
  55035: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      harnessPackFiles: () => pZ,
      harnessPresetPack: () => yZ
    });
    const aZ = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function sZ(ZZ) {
      return [{
        path: "pack.wgsl",
        source: (await ZZ).default
      }]
    }
    const GZ = {
      water: () => sZ(Promise.resolve().then((function() {
        var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw ZZ.code = "MODULE_NOT_FOUND", ZZ
      }))),
      sway: () => sZ(Promise.resolve().then((function() {
        var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw ZZ.code = "MODULE_NOT_FOUND", ZZ
      }))),
      crack: () => sZ(Promise.resolve().then((function() {
        var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw ZZ.code = "MODULE_NOT_FOUND", ZZ
      }))),
      vivid: () => sZ(Promise.resolve().then((function() {
        var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw ZZ.code = "MODULE_NOT_FOUND", ZZ
      }))),
      clouds: async () => {
        const [ZZ, fZ] = await Promise.all([Promise.resolve().then((function() {
          var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw ZZ.code = "MODULE_NOT_FOUND", ZZ
        })), Promise.resolve().then((function() {
          var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw ZZ.code = "MODULE_NOT_FOUND", ZZ
        }))]);
        return [{
          path: "clouds.wgsl",
          source: fZ.default
        }, {
          path: "pack.wgsl",
          source: ZZ.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function pZ(ZZ) {
      return "swizzle" === ZZ ? Promise.resolve([{
        path: "surface.wgsl",
        source: aZ
      }]) : GZ[ZZ]()
    }
    async function yZ() {
      const [{
        checkShaderPackPreset: ZZ
      }, {
        loadShaderPackPreset: fZ,
        toStoredPreset: aZ
      }] = await Promise.all([QZ.e(357).then((() => QZ(55040))), QZ.e(201).then((() => QZ(10884)))]);
      return ZZ(new URLSearchParams(location.search)), aZ(await fZ("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);