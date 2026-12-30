export const id = 359;
export const ids = [359];
export const modules = {
  55066: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      harnessPackFiles: () => vw,
      harnessPresetPack: () => Ow
    });
    const sw = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Kw(ww) {
      return [{
        path: "pack.wgsl",
        source: (await ww).default
      }]
    }
    const ow = {
      water: () => Kw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      sway: () => Kw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      crack: () => Kw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      vivid: () => Kw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      clouds: async () => {
        const [ww, dw] = await Promise.all([Promise.resolve().then((function() {
          var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw ww.code = "MODULE_NOT_FOUND", ww
        })), Promise.resolve().then((function() {
          var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw ww.code = "MODULE_NOT_FOUND", ww
        }))]);
        return [{
          path: "clouds.wgsl",
          source: dw.default
        }, {
          path: "pack.wgsl",
          source: ww.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function vw(ww) {
      return "swizzle" === ww ? Promise.resolve([{
        path: "surface.wgsl",
        source: sw
      }]) : ow[ww]()
    }
    async function Ow() {
      const [{
        checkShaderPackPreset: ww
      }, {
        loadShaderPackPreset: dw,
        toStoredPreset: sw
      }] = await Promise.all([xw.e(360).then((() => xw(55072))), xw.e(202).then((() => xw(11018)))]);
      return ww(new URLSearchParams(location.search)), sw(await dw("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);