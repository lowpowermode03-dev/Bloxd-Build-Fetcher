export const id = 354;
export const ids = [354];
export const modules = {
  54398: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      harnessPackFiles: () => fV,
      harnessPresetPack: () => KV
    });
    const kV = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function iV(VV) {
      return [{
        path: "pack.wgsl",
        source: (await VV).default
      }]
    }
    const lV = {
      water: () => iV(Promise.resolve().then((function() {
        var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw VV.code = "MODULE_NOT_FOUND", VV
      }))),
      sway: () => iV(Promise.resolve().then((function() {
        var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw VV.code = "MODULE_NOT_FOUND", VV
      }))),
      crack: () => iV(Promise.resolve().then((function() {
        var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw VV.code = "MODULE_NOT_FOUND", VV
      }))),
      vivid: () => iV(Promise.resolve().then((function() {
        var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw VV.code = "MODULE_NOT_FOUND", VV
      }))),
      clouds: async () => {
        const [VV, GV] = await Promise.all([Promise.resolve().then((function() {
          var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw VV.code = "MODULE_NOT_FOUND", VV
        })), Promise.resolve().then((function() {
          var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw VV.code = "MODULE_NOT_FOUND", VV
        }))]);
        return [{
          path: "clouds.wgsl",
          source: GV.default
        }, {
          path: "pack.wgsl",
          source: VV.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function fV(VV) {
      return "swizzle" === VV ? Promise.resolve([{
        path: "surface.wgsl",
        source: kV
      }]) : lV[VV]()
    }
    async function KV() {
      const [{
        checkShaderPackPreset: VV
      }, {
        loadShaderPackPreset: GV,
        toStoredPreset: kV
      }] = await Promise.all([FV.e(355).then((() => FV(54406))), FV.e(198).then((() => FV(10409)))]);
      return VV(new URLSearchParams(location.search)), kV(await GV("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);