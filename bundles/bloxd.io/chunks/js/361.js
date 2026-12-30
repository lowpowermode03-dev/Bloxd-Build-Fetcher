export const id = 361;
export const ids = [361];
export const modules = {
  55453: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      harnessPackFiles: () => TD,
      harnessPresetPack: () => vD
    });
    const cD = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function mD(DD) {
      return [{
        path: "pack.wgsl",
        source: (await DD).default
      }]
    }
    const kD = {
      water: () => mD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      sway: () => mD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      crack: () => mD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      vivid: () => mD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      clouds: async () => {
        const [DD, ED] = await Promise.all([Promise.resolve().then((function() {
          var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw DD.code = "MODULE_NOT_FOUND", DD
        })), Promise.resolve().then((function() {
          var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw DD.code = "MODULE_NOT_FOUND", DD
        }))]);
        return [{
          path: "clouds.wgsl",
          source: ED.default
        }, {
          path: "pack.wgsl",
          source: DD.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function TD(DD) {
      return "swizzle" === DD ? Promise.resolve([{
        path: "surface.wgsl",
        source: cD
      }]) : kD[DD]()
    }
    async function vD() {
      const [{
        checkShaderPackPreset: DD
      }, {
        loadShaderPackPreset: ED,
        toStoredPreset: cD
      }] = await Promise.all([aD.e(362).then((() => aD(55456))), aD.e(203).then((() => aD(11115)))]);
      return DD(new URLSearchParams(location.search)), cD(await ED("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);