export const id = 359;
export const ids = [359];
export const modules = {
  55205: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      harnessPackFiles: () => XK,
      harnessPresetPack: () => VK
    });
    const pK = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function aK(KK) {
      return [{
        path: "pack.wgsl",
        source: (await KK).default
      }]
    }
    const AK = {
      water: () => aK(Promise.resolve().then((function() {
        var KK = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw KK.code = "MODULE_NOT_FOUND", KK
      }))),
      sway: () => aK(Promise.resolve().then((function() {
        var KK = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw KK.code = "MODULE_NOT_FOUND", KK
      }))),
      crack: () => aK(Promise.resolve().then((function() {
        var KK = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw KK.code = "MODULE_NOT_FOUND", KK
      }))),
      vivid: () => aK(Promise.resolve().then((function() {
        var KK = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw KK.code = "MODULE_NOT_FOUND", KK
      }))),
      clouds: async () => {
        const [KK, wK] = await Promise.all([Promise.resolve().then((function() {
          var KK = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw KK.code = "MODULE_NOT_FOUND", KK
        })), Promise.resolve().then((function() {
          var KK = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw KK.code = "MODULE_NOT_FOUND", KK
        }))]);
        return [{
          path: "clouds.wgsl",
          source: wK.default
        }, {
          path: "pack.wgsl",
          source: KK.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function XK(KK) {
      return "swizzle" === KK ? Promise.resolve([{
        path: "surface.wgsl",
        source: pK
      }]) : AK[KK]()
    }
    async function VK() {
      const [{
        checkShaderPackPreset: KK
      }, {
        loadShaderPackPreset: wK,
        toStoredPreset: pK
      }] = await Promise.all([iK.e(360).then((() => iK(55211))), iK.e(202).then((() => iK(11228)))]);
      return KK(new URLSearchParams(location.search)), pK(await wK("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);