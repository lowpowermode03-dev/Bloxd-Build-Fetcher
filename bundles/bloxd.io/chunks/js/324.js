export const id = 324;
export const ids = [324];
export const modules = {
  44072: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      reportLowDroppedToClassic: () => Di,
      reportShaderPackCouldntRun: () => Si,
      reportShaderPackFailedInGame: () => Pi,
      reportShaderPackSession: () => Zi
    });
    var ei = Ui(433),
      Ri = Ui(910),
      Wi = Ui(1982),
      mi = Ui(2396),
      li = Ui(1996),
      Gi = Ui(42208),
      Ii = Ui(1198),
      vi = Ui(42198);

    function Si(ii) {
      (0, mi.reportClientError)("matchmake_failed", ii, ei.i[ei.i.SHADER_PACK])
    }

    function Pi() {
      Si("shaderPack:failedToCompile"), vi.shaderPackPage.loadActivePreset().then((async ii => {
        if (null !== ii && void 0 !== ii && ii.presetCopy) {
          const {
            turnOffFailedPreset: ui
          } = await Ui.e(200).then((() => Ui(10646)));
          await ui(ii.presetCopy)
        } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ii
          } = await Promise.resolve().then((() => Ui(6167)));
          ii()
        }
      })).catch((ii => {
        console.error("Failed to turn off the shader pack preset", ii)
      }))
    }

    function Di() {
      Si("shaderPack:lowDroppedToClassic"), vi.shaderPackPage.loadActivePreset().then((async ii => {
        if (null !== ii && void 0 !== ii && ii.presetCopy) {
          const {
            turnOffFailedPreset: ui
          } = await Ui.e(200).then((() => Ui(10646)));
          await ui(ii.presetCopy)
        } else if (null !== ii && void 0 !== ii && ii.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ii
          } = await Promise.resolve().then((() => Ui(6167)));
          ii()
        }
      })).catch((ii => {
        console.error("Failed to turn off the Low WebGL2 dropped", ii)
      }))
    }
    async function Zi(ii, ui) {
      var Ui;
      const ei = null === (Ui = await vi.shaderPackPage.preload()) || void 0 === Ui ? void 0 : Ui.listing,
        mi = (0, Gi.b)();
      ei && null !== mi && await li.d.reportShaderPackSession(ii, {
        packId: ei.packId,
        sourceHash: ei.sourceHash,
        game: (0, Wi.c)(ui, Ri.L, "other"),
        playSessionId: mi,
        visitSessionId: (0, Ii.getVisitSessionId)()
      })
    }
  },
  42208: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      e: () => vi,
      i: () => Di,
      l: () => Si
    });
    var ei = Ui(171),
      Ri = Ui(1125),
      Wi = Ui(1200),
      mi = Ui(45);
    const li = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gi = "playSessionGameNameWithVariation",
      Ii = "wasMatchmakePlayer";

    function vi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
      (0, Wi.i)(ii, li)
    }

    function Si() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).setItem(Ii, !0)
    }

    function Pi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
      return (0, Wi.e)(ii, li)
    }

    function Di(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.l;
      const Ui = (0, Wi.e)(ui, li),
        vi = function(ii) {
          const ui = ii.getItem(Gi);
          return "string" !== typeof ui ? null : ui
        }(ui),
        Si = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).getItem(Ii)
        }(ui);
      let Pi;
      return Pi = null !== Ui && null !== vi && (0, Wi.h)(ui, li) && function(ii, ui, Ui) {
          const Ri = (0, ei.Lb)(ii),
            Wi = (0, ei.Lb)(ui),
            mi = (0, ei.Fb)(ii),
            li = (0, ei.Fb)(ui);
          return !(Ri !== Wi || !Ui) || Ri === Wi && mi === li
        }(vi, ii, Si) ? Ui : (0, Ri.d)(), (0, Wi.j)(ui, li, Pi), ui.setItem(Gi, ii),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).removeItem(Ii)
        }(ui), Pi
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);