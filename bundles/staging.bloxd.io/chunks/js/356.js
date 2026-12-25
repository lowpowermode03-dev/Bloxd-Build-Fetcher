export const id = 356;
export const ids = [356];
export const modules = {
  54534: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      harnessPackFiles: () => gt,
      harnessPresetPack: () => Lt
    });
    const kt = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function St(tt) {
      return [{
        path: "pack.wgsl",
        source: (await tt).default
      }]
    }
    const Nt = {
      water: () => St(Promise.resolve().then((function() {
        var tt = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw tt.code = "MODULE_NOT_FOUND", tt
      }))),
      sway: () => St(Promise.resolve().then((function() {
        var tt = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw tt.code = "MODULE_NOT_FOUND", tt
      }))),
      crack: () => St(Promise.resolve().then((function() {
        var tt = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw tt.code = "MODULE_NOT_FOUND", tt
      }))),
      vivid: () => St(Promise.resolve().then((function() {
        var tt = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw tt.code = "MODULE_NOT_FOUND", tt
      }))),
      clouds: async () => {
        const [tt, rt] = await Promise.all([Promise.resolve().then((function() {
          var tt = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw tt.code = "MODULE_NOT_FOUND", tt
        })), Promise.resolve().then((function() {
          var tt = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw tt.code = "MODULE_NOT_FOUND", tt
        }))]);
        return [{
          path: "clouds.wgsl",
          source: rt.default
        }, {
          path: "pack.wgsl",
          source: tt.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function gt(tt) {
      return "swizzle" === tt ? Promise.resolve([{
        path: "surface.wgsl",
        source: kt
      }]) : Nt[tt]()
    }
    async function Lt() {
      const [{
        checkShaderPackPreset: tt
      }, {
        loadShaderPackPreset: rt,
        toStoredPreset: kt
      }] = await Promise.all([Bt.e(357).then((() => Bt(54539))), Bt.e(200).then((() => Bt(10649)))]);
      return tt(new URLSearchParams(location.search)), kt(await rt("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);