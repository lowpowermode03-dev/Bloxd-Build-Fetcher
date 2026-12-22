export const id = 355;
export const ids = [355];
export const modules = {
  54614: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      harnessPackFiles: () => KI,
      harnessPresetPack: () => SI
    });
    const AI = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function XI(II) {
      return [{
        path: "pack.wgsl",
        source: (await II).default
      }]
    }
    const aI = {
      water: () => XI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      sway: () => XI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      crack: () => XI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      vivid: () => XI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      clouds: async () => {
        const [II, LI] = await Promise.all([Promise.resolve().then((function() {
          var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw II.code = "MODULE_NOT_FOUND", II
        })), Promise.resolve().then((function() {
          var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw II.code = "MODULE_NOT_FOUND", II
        }))]);
        return [{
          path: "clouds.wgsl",
          source: LI.default
        }, {
          path: "pack.wgsl",
          source: II.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function KI(II) {
      return "swizzle" === II ? Promise.resolve([{
        path: "surface.wgsl",
        source: AI
      }]) : aI[II]()
    }
    async function SI() {
      const [{
        checkShaderPackPreset: II
      }, {
        loadShaderPackPreset: LI,
        toStoredPreset: AI
      }] = await Promise.all([eI.e(356).then((() => eI(54616))), eI.e(197).then((() => eI(10140)))]);
      return II(new URLSearchParams(location.search)), AI(await LI("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);