export const id = 363;
export const ids = [363];
export const modules = {
  55271: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      harnessPackFiles: () => gC,
      harnessPresetPack: () => yC
    });
    const IC = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function wC(CC) {
      return [{
        path: "pack.wgsl",
        source: (await CC).default
      }]
    }
    const cC = {
      water: () => wC(Promise.resolve().then((function() {
        var CC = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw CC.code = "MODULE_NOT_FOUND", CC
      }))),
      sway: () => wC(Promise.resolve().then((function() {
        var CC = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw CC.code = "MODULE_NOT_FOUND", CC
      }))),
      crack: () => wC(Promise.resolve().then((function() {
        var CC = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw CC.code = "MODULE_NOT_FOUND", CC
      }))),
      vivid: () => wC(Promise.resolve().then((function() {
        var CC = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw CC.code = "MODULE_NOT_FOUND", CC
      }))),
      clouds: async () => {
        const [CC, FC] = await Promise.all([Promise.resolve().then((function() {
          var CC = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw CC.code = "MODULE_NOT_FOUND", CC
        })), Promise.resolve().then((function() {
          var CC = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw CC.code = "MODULE_NOT_FOUND", CC
        }))]);
        return [{
          path: "clouds.wgsl",
          source: FC.default
        }, {
          path: "pack.wgsl",
          source: CC.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function gC(CC) {
      return "swizzle" === CC ? Promise.resolve([{
        path: "surface.wgsl",
        source: IC
      }]) : cC[CC]()
    }
    async function yC() {
      const [{
        checkShaderPackPreset: CC
      }, {
        loadShaderPackPreset: FC,
        toStoredPreset: IC
      }] = await Promise.all([zC.e(364).then((() => zC(55276))), zC.e(204).then((() => zC(11384)))]);
      return CC(new URLSearchParams(location.search)), IC(await FC("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);