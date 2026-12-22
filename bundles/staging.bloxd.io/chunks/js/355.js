export const id = 355;
export const ids = [355];
export const modules = {
  54542: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      harnessPackFiles: () => ZF,
      harnessPresetPack: () => pF
    });
    const EF = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function VF(FF) {
      return [{
        path: "pack.wgsl",
        source: (await FF).default
      }]
    }
    const UF = {
      water: () => VF(Promise.resolve().then((function() {
        var FF = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw FF.code = "MODULE_NOT_FOUND", FF
      }))),
      sway: () => VF(Promise.resolve().then((function() {
        var FF = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw FF.code = "MODULE_NOT_FOUND", FF
      }))),
      crack: () => VF(Promise.resolve().then((function() {
        var FF = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw FF.code = "MODULE_NOT_FOUND", FF
      }))),
      vivid: () => VF(Promise.resolve().then((function() {
        var FF = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw FF.code = "MODULE_NOT_FOUND", FF
      }))),
      clouds: async () => {
        const [FF, LF] = await Promise.all([Promise.resolve().then((function() {
          var FF = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw FF.code = "MODULE_NOT_FOUND", FF
        })), Promise.resolve().then((function() {
          var FF = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw FF.code = "MODULE_NOT_FOUND", FF
        }))]);
        return [{
          path: "clouds.wgsl",
          source: LF.default
        }, {
          path: "pack.wgsl",
          source: FF.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function ZF(FF) {
      return "swizzle" === FF ? Promise.resolve([{
        path: "surface.wgsl",
        source: EF
      }]) : UF[FF]()
    }
    async function pF() {
      const [{
        checkShaderPackPreset: FF
      }, {
        loadShaderPackPreset: LF,
        toStoredPreset: EF
      }] = await Promise.all([yF.e(356).then((() => yF(54546))), yF.e(197).then((() => yF(10326)))]);
      return FF(new URLSearchParams(location.search)), EF(await LF("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);