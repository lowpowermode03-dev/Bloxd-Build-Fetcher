export const id = 359;
export const ids = [359];
export const modules = {
  55170: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      harnessPackFiles: () => Oh,
      harnessPresetPack: () => vh
    });
    const xh = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Vh(hh) {
      return [{
        path: "pack.wgsl",
        source: (await hh).default
      }]
    }
    const kh = {
      water: () => Vh(Promise.resolve().then((function() {
        var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw hh.code = "MODULE_NOT_FOUND", hh
      }))),
      sway: () => Vh(Promise.resolve().then((function() {
        var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw hh.code = "MODULE_NOT_FOUND", hh
      }))),
      crack: () => Vh(Promise.resolve().then((function() {
        var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw hh.code = "MODULE_NOT_FOUND", hh
      }))),
      vivid: () => Vh(Promise.resolve().then((function() {
        var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw hh.code = "MODULE_NOT_FOUND", hh
      }))),
      clouds: async () => {
        const [hh, bh] = await Promise.all([Promise.resolve().then((function() {
          var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw hh.code = "MODULE_NOT_FOUND", hh
        })), Promise.resolve().then((function() {
          var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw hh.code = "MODULE_NOT_FOUND", hh
        }))]);
        return [{
          path: "clouds.wgsl",
          source: bh.default
        }, {
          path: "pack.wgsl",
          source: hh.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function Oh(hh) {
      return "swizzle" === hh ? Promise.resolve([{
        path: "surface.wgsl",
        source: xh
      }]) : kh[hh]()
    }
    async function vh() {
      const [{
        checkShaderPackPreset: hh
      }, {
        loadShaderPackPreset: bh,
        toStoredPreset: xh
      }] = await Promise.all([Bh.e(360).then((() => Bh(55173))), Bh.e(202).then((() => Bh(10911)))]);
      return hh(new URLSearchParams(location.search)), xh(await bh("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);