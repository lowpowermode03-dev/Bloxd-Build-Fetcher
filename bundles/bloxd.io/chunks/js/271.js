export const id = 271;
export const ids = [271];
export const modules = {
  38482: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      harnessPackFiles: () => lE,
      harnessPresetPack: () => UE
    });
    const uE = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function OE(EE) {
      return [{
        path: "pack.wgsl",
        source: (await EE).default
      }]
    }
    const pE = {
      water: () => OE(Promise.resolve().then((function() {
        var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw EE.code = "MODULE_NOT_FOUND", EE
      }))),
      sway: () => OE(Promise.resolve().then((function() {
        var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw EE.code = "MODULE_NOT_FOUND", EE
      }))),
      crack: () => OE(Promise.resolve().then((function() {
        var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw EE.code = "MODULE_NOT_FOUND", EE
      }))),
      vivid: () => OE(Promise.resolve().then((function() {
        var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw EE.code = "MODULE_NOT_FOUND", EE
      }))),
      clouds: async () => {
        const [EE, mE] = await Promise.all([Promise.resolve().then((function() {
          var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw EE.code = "MODULE_NOT_FOUND", EE
        })), Promise.resolve().then((function() {
          var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw EE.code = "MODULE_NOT_FOUND", EE
        }))]);
        return [{
          path: "clouds.wgsl",
          source: mE.default
        }, {
          path: "pack.wgsl",
          source: EE.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function lE(EE) {
      return "swizzle" === EE ? Promise.resolve([{
        path: "surface.wgsl",
        source: uE
      }]) : pE[EE]()
    }
    async function UE() {
      const [{
        checkShaderPackPreset: EE
      }, {
        loadShaderPackPreset: mE,
        toStoredPreset: uE
      }] = await Promise.all([XE.e(272).then((() => XE(38491))), XE.e(185).then((() => XE(10120)))]);
      return EE(new URLSearchParams(location.search)), uE(await mE("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);