export const id = 121;
export const ids = [121];
export const modules = {
  44193: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      d: () => ZF
    });
    var EF = yF(22);
    let VF = !1;

    function UF() {
      return VF
    }

    function ZF(FF) {
      VF !== FF && (VF = FF, EF.j.Hr("replayViewer|videoExportChanged"))
    }
  },
  10157: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      f: () => UF,
      g: () => VF
    });
    let EF = "/";

    function VF(FF) {
      EF = FF
    }

    function UF() {
      return EF
    }
    let ZF = !1;
    async function pF(FF, LF) {
      if (!ZF) {
        ZF = !0;
        try {
          const [{
            reloadBloxd: EF
          }, {
            NotificationProvider: VF
          }] = await Promise.all([Promise.resolve().then((() => yF(2378))), Promise.resolve().then((() => yF(1789)))]);
          if (!FF || !0 === await VF.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void EF(LF)
        } catch (EF) {
          console.error("Leaving the replay failed", EF)
        }
        ZF = !1
      }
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
  },
  44258: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      f: () => pF,
      g: () => NF,
      j: () => ZF,
      l: () => uF,
      n: () => rF
    });
    var EF = yF(5899);
    let VF = null,
      UF = null;

    function ZF(FF, LF) {
      return VF = FF, UF = null, uF(LF), () => {
        VF === FF && (VF = null, UF = null)
      }
    }

    function pF() {
      return null === UF ? null : {
        ...UF
      }
    }

    function uF(FF) {
      var LF;
      null !== (LF = VF) && void 0 !== LF && LF(FF) && (UF = {
        ...FF
      })
    }
    const HF = 1;

    function NF() {
      return function(FF, LF) {
        return null === FF ? LF : null === LF ? FF : Math.min(FF, LF)
      }("undefined" === typeof location ? null : function(FF) {
        const LF = new URLSearchParams(FF).get("renderDistanceMax");
        if (null === LF || !/^\d{1,2}$/.test(LF)) return null;
        const yF = Number(LF);
        return yF >= 1 && yF <= 64 ? yF : null
      }(location.search), (0, EF.j)() ? HF : null)
    }

    function rF(FF, LF) {
      return null === LF ? FF : {
        horizontal: Math.min(FF.horizontal, LF),
        vertical: FF.vertical
      }
    }

    function AF(FF, LF) {
      return null === LF ? FF : rF(null !== FF && void 0 !== FF ? FF : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, LF)
    }
  },
  7766: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      g: () => UF,
      k: () => pF
    });
    var EF = yF(4195),
      VF = yF(7774);

    function UF(FF) {
      let {
        action: LF,
        flags: yF
      } = FF;
      return "mid-fire" === LF && 0 !== (yF & EF.c.AltLeftClick)
    }
    const ZF = new Set;

    function pF(FF) {
      return ZF.add(FF), () => {
        ZF.delete(FF)
      }
    }

    function uF(FF) {
      const LF = VF.c[255 & FF];
      if (void 0 === LF) return;
      const yF = FF >>> 8 & 255,
        UF = {
          action: LF,
          down: 0 !== (yF & EF.c.Down),
          flags: yF,
          press: FF >>> 16
        };
      for (const EF of ZF) EF(UF)
    }
  },
  44285: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      g: () => UF
    });
    let EF = null;

    function VF(FF, LF) {
      EF = {
        conn: FF,
        reason: LF
      }
    }

    function UF(FF) {
      var LF;
      const yF = (null === (LF = EF) || void 0 === LF ? void 0 : LF.conn) === FF ? EF.reason : null;
      return EF = null, yF
    }
  },
  41706: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      c: () => uF,
      g: () => pF,
      j: () => HF
    });
    var EF = yF(2651);
    let VF = null,
      UF = 0;
    const ZF = new Set;

    function pF() {
      return VF
    }

    function uF() {
      return UF
    }

    function HF(FF) {
      VF = FF, UF++, (0, EF.c)();
      for (const LF of ZF) LF()
    }

    function NF(FF) {
      ZF.add(FF)
    }
  },
  44378: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      e: () => VF
    });
    let EF = {
      fire: () => {},
      close: () => {}
    };

    function VF(FF) {
      EF = FF
    }

    function UF() {
      return EF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);