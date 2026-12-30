export const id = 359;
export const ids = [359];
export const modules = {
  55301: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      harnessPackFiles: () => Dm,
      harnessPresetPack: () => Bm
    });
    const dm = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function xm(mm) {
      return [{
        path: "pack.wgsl",
        source: (await mm).default
      }]
    }
    const Am = {
      water: () => xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      sway: () => xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      crack: () => xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      vivid: () => xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      clouds: async () => {
        const [mm, Hm] = await Promise.all([Promise.resolve().then((function() {
          var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw mm.code = "MODULE_NOT_FOUND", mm
        })), Promise.resolve().then((function() {
          var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw mm.code = "MODULE_NOT_FOUND", mm
        }))]);
        return [{
          path: "clouds.wgsl",
          source: Hm.default
        }, {
          path: "pack.wgsl",
          source: mm.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function Dm(mm) {
      return "swizzle" === mm ? Promise.resolve([{
        path: "surface.wgsl",
        source: dm
      }]) : Am[mm]()
    }
    async function Bm() {
      const [{
        checkShaderPackPreset: mm
      }, {
        loadShaderPackPreset: Hm,
        toStoredPreset: dm
      }] = await Promise.all([Um.e(360).then((() => Um(55305))), Um.e(202).then((() => Um(11102)))]);
      return mm(new URLSearchParams(location.search)), dm(await Hm("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);