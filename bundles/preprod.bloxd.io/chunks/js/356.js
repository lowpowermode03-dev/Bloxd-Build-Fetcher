export const id = 356;
export const ids = [356];
export const modules = {
  54675: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      harnessPackFiles: () => mi,
      harnessPresetPack: () => li
    });
    const ei = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Ri(ii) {
      return [{
        path: "pack.wgsl",
        source: (await ii).default
      }]
    }
    const Wi = {
      water: () => Ri(Promise.resolve().then((function() {
        var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw ii.code = "MODULE_NOT_FOUND", ii
      }))),
      sway: () => Ri(Promise.resolve().then((function() {
        var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw ii.code = "MODULE_NOT_FOUND", ii
      }))),
      crack: () => Ri(Promise.resolve().then((function() {
        var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw ii.code = "MODULE_NOT_FOUND", ii
      }))),
      vivid: () => Ri(Promise.resolve().then((function() {
        var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw ii.code = "MODULE_NOT_FOUND", ii
      }))),
      clouds: async () => {
        const [ii, ui] = await Promise.all([Promise.resolve().then((function() {
          var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw ii.code = "MODULE_NOT_FOUND", ii
        })), Promise.resolve().then((function() {
          var ii = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw ii.code = "MODULE_NOT_FOUND", ii
        }))]);
        return [{
          path: "clouds.wgsl",
          source: ui.default
        }, {
          path: "pack.wgsl",
          source: ii.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function mi(ii) {
      return "swizzle" === ii ? Promise.resolve([{
        path: "surface.wgsl",
        source: ei
      }]) : Wi[ii]()
    }
    async function li() {
      const [{
        checkShaderPackPreset: ii
      }, {
        loadShaderPackPreset: ui,
        toStoredPreset: ei
      }] = await Promise.all([Ui.e(357).then((() => Ui(54679))), Ui.e(200).then((() => Ui(10646)))]);
      return ii(new URLSearchParams(location.search)), ei(await ui("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);