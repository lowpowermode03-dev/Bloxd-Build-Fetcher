export const id = 363;
export const ids = [363];
export const modules = {
  55633: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      harnessPackFiles: () => dU,
      harnessPresetPack: () => HU
    });
    const EU = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function cU(UU) {
      return [{
        path: "pack.wgsl",
        source: (await UU).default
      }]
    }
    const XU = {
      water: () => cU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      sway: () => cU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      crack: () => cU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      vivid: () => cU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      clouds: async () => {
        const [UU, pU] = await Promise.all([Promise.resolve().then((function() {
          var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw UU.code = "MODULE_NOT_FOUND", UU
        })), Promise.resolve().then((function() {
          var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw UU.code = "MODULE_NOT_FOUND", UU
        }))]);
        return [{
          path: "clouds.wgsl",
          source: pU.default
        }, {
          path: "pack.wgsl",
          source: UU.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function dU(UU) {
      return "swizzle" === UU ? Promise.resolve([{
        path: "surface.wgsl",
        source: EU
      }]) : XU[UU]()
    }
    async function HU() {
      const [{
        checkShaderPackPreset: UU
      }, {
        loadShaderPackPreset: pU,
        toStoredPreset: EU
      }] = await Promise.all([aU.e(364).then((() => aU(55635))), aU.e(204).then((() => aU(11259)))]);
      return UU(new URLSearchParams(location.search)), EU(await pU("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);