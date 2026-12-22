export const id = 323;
export const ids = [323];
export const modules = {
  44196: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      reportLowDroppedToClassic: () => CF,
      reportShaderPackCouldntRun: () => rF,
      reportShaderPackFailedInGame: () => AF,
      reportShaderPackSession: () => JF
    });
    var EF = yF(683),
      VF = yF(865),
      UF = yF(1973),
      ZF = yF(2426),
      pF = yF(1984),
      uF = yF(42209),
      HF = yF(1153),
      NF = yF(42202);

    function rF(FF) {
      (0, ZF.reportClientError)("matchmake_failed", FF, EF.q[EF.q.SHADER_PACK])
    }

    function AF() {
      rF("shaderPack:failedToCompile"), NF.shaderPackPage.loadActivePreset().then((async FF => {
        if (null !== FF && void 0 !== FF && FF.presetCopy) {
          const {
            turnOffFailedPreset: LF
          } = await yF.e(197).then((() => yF(10326)));
          await LF(FF.presetCopy)
        } else if (null !== FF && void 0 !== FF && FF.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: FF
          } = await Promise.resolve().then((() => yF(5848)));
          FF()
        }
      })).catch((FF => {
        console.error("Failed to turn off the shader pack preset", FF)
      }))
    }

    function CF() {
      rF("shaderPack:lowDroppedToClassic"), NF.shaderPackPage.loadActivePreset().then((async FF => {
        if (null !== FF && void 0 !== FF && FF.presetCopy) {
          const {
            turnOffFailedPreset: LF
          } = await yF.e(197).then((() => yF(10326)));
          await LF(FF.presetCopy)
        } else if (null !== FF && void 0 !== FF && FF.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: FF
          } = await Promise.resolve().then((() => yF(5848)));
          FF()
        }
      })).catch((FF => {
        console.error("Failed to turn off the Low WebGL2 dropped", FF)
      }))
    }
    async function JF(FF, LF) {
      var yF;
      const EF = null === (yF = await NF.shaderPackPage.preload()) || void 0 === yF ? void 0 : yF.listing,
        ZF = (0, uF.c)();
      EF && null !== ZF && await pF.b.reportShaderPackSession(FF, {
        packId: EF.packId,
        sourceHash: EF.sourceHash,
        game: (0, UF.h)(LF, VF.C, "other"),
        playSessionId: ZF,
        visitSessionId: (0, HF.getVisitSessionId)()
      })
    }
  },
  42209: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF,
      e: () => NF,
      g: () => CF,
      k: () => rF
    });
    var EF = yF(439),
      VF = yF(1056),
      UF = yF(1162),
      ZF = yF(36);
    const pF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      uF = "playSessionGameNameWithVariation",
      HF = "wasMatchmakePlayer";

    function NF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
      (0, UF.f)(FF, pF)
    }

    function rF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).setItem(HF, !0)
    }

    function AF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
      return (0, UF.d)(FF, pF)
    }

    function CF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZF.j;
      const yF = (0, UF.d)(LF, pF),
        NF = function(FF) {
          const LF = FF.getItem(uF);
          return "string" !== typeof LF ? null : LF
        }(LF),
        rF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).getItem(HF)
        }(LF);
      let AF;
      return AF = null !== yF && null !== NF && (0, UF.e)(LF, pF) && function(FF, LF, yF) {
          const VF = (0, EF.Cb)(FF),
            UF = (0, EF.Cb)(LF),
            ZF = (0, EF.wb)(FF),
            pF = (0, EF.wb)(LF);
          return !(VF !== UF || !yF) || VF === UF && ZF === pF
        }(NF, FF, rF) ? yF : (0, VF.f)(), (0, UF.g)(LF, pF, AF), LF.setItem(uF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).removeItem(HF)
        }(LF), AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);