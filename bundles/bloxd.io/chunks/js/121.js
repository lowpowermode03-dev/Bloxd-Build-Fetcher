export const id = 121;
export const ids = [121];
export const modules = {
  44107: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => xk
    });
    var Qk = Gk(27);
    let hk = !1;

    function ck() {
      return hk
    }

    function xk(kk) {
      hk !== kk && (hk = kk, Qk.l.Ij("replayViewer|videoExportChanged"))
    }
  },
  10204: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      e: () => ck,
      g: () => hk
    });
    let Qk = "/";

    function hk(kk) {
      Qk = kk
    }

    function ck() {
      return Qk
    }
    let xk = !1;
    async function Hk(kk, mk) {
      if (!xk) {
        xk = !0;
        try {
          const [{
            reloadBloxd: Qk
          }, {
            NotificationProvider: hk
          }] = await Promise.all([Promise.resolve().then((() => Gk(2300))), Promise.resolve().then((() => Gk(1757)))]);
          if (!kk || !0 === await hk.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Qk(mk)
        } catch (Qk) {
          console.error("Leaving the replay failed", Qk)
        }
        xk = !1
      }
    }
  },
  42077: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      h: () => Zk,
      k: () => nk,
      n: () => jk
    });
    var Qk = Gk(450),
      hk = Gk(1098),
      ck = Gk(1173),
      xk = Gk(39);
    const Hk = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Jk = "playSessionGameNameWithVariation",
      dk = "wasMatchmakePlayer";

    function Zk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
      (0, ck.h)(kk, Hk)
    }

    function jk() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).setItem(dk, !0)
    }

    function Mk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
      return (0, ck.c)(kk, Hk)
    }

    function nk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk.l;
      const Gk = (0, ck.c)(mk, Hk),
        Zk = function(kk) {
          const mk = kk.getItem(Jk);
          return "string" !== typeof mk ? null : mk
        }(mk),
        jk = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).getItem(dk)
        }(mk);
      let Mk;
      return Mk = null !== Gk && null !== Zk && (0, ck.d)(mk, Hk) && function(kk, mk, Gk) {
          const hk = (0, Qk.Cb)(kk),
            ck = (0, Qk.Cb)(mk),
            xk = (0, Qk.wb)(kk),
            Hk = (0, Qk.wb)(mk);
          return !(hk !== ck || !Gk) || hk === ck && xk === Hk
        }(Zk, kk, jk) ? Gk : (0, hk.h)(), (0, ck.j)(mk, Hk, Mk), mk.setItem(Jk, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).removeItem(dk)
        }(mk), Mk
    }
  },
  44183: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Mk,
      f: () => Hk,
      i: () => Zk,
      m: () => xk,
      o: () => Jk,
      p: () => jk
    });
    var Qk = Gk(5919);
    let hk = null,
      ck = null;

    function xk(kk, mk) {
      return hk = kk, ck = null, Jk(mk), () => {
        hk === kk && (hk = null, ck = null)
      }
    }

    function Hk() {
      return null === ck ? null : {
        ...ck
      }
    }

    function Jk(kk) {
      var mk;
      null !== (mk = hk) && void 0 !== mk && mk(kk) && (ck = {
        ...kk
      })
    }
    const dk = 1;

    function Zk() {
      return function(kk, mk) {
        return null === kk ? mk : null === mk ? kk : Math.min(kk, mk)
      }("undefined" === typeof location ? null : function(kk) {
        const mk = new URLSearchParams(kk).get("renderDistanceMax");
        if (null === mk || !/^\d{1,2}$/.test(mk)) return null;
        const Gk = Number(mk);
        return Gk >= 1 && Gk <= 64 ? Gk : null
      }(location.search), (0, Qk.l)() ? dk : null)
    }

    function jk(kk, mk) {
      return null === mk ? kk : {
        horizontal: Math.min(kk.horizontal, mk),
        vertical: kk.vertical
      }
    }

    function Mk(kk, mk) {
      return null === mk ? kk : jk(null !== kk && void 0 !== kk ? kk : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, mk)
    }
  },
  7799: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      e: () => ck,
      h: () => Hk
    });
    var Qk = Gk(4210),
      hk = Gk(7801);

    function ck(kk) {
      let {
        action: mk,
        flags: Gk
      } = kk;
      return "mid-fire" === mk && 0 !== (Gk & Qk.d.AltLeftClick)
    }
    const xk = new Set;

    function Hk(kk) {
      return xk.add(kk), () => {
        xk.delete(kk)
      }
    }

    function Jk(kk) {
      const mk = hk.d[255 & kk];
      if (void 0 === mk) return;
      const Gk = kk >>> 8 & 255,
        ck = {
          action: mk,
          down: 0 !== (Gk & Qk.d.Down),
          flags: Gk,
          press: kk >>> 16
        };
      for (const Qk of xk) Qk(ck)
    }
  },
  44207: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      g: () => ck
    });
    let Qk = null;

    function hk(kk, mk) {
      Qk = {
        conn: kk,
        reason: mk
      }
    }

    function ck(kk) {
      var mk;
      const Gk = (null === (mk = Qk) || void 0 === mk ? void 0 : mk.conn) === kk ? Qk.reason : null;
      return Qk = null, Gk
    }
  },
  41587: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      e: () => Jk,
      i: () => Hk,
      l: () => dk
    });
    var Qk = Gk(2586);
    let hk = null,
      ck = 0;
    const xk = new Set;

    function Hk() {
      return hk
    }

    function Jk() {
      return ck
    }

    function dk(kk) {
      hk = kk, ck++, (0, Qk.b)();
      for (const mk of xk) mk()
    }

    function Zk(kk) {
      xk.add(kk)
    }
  },
  44289: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      f: () => hk
    });
    let Qk = {
      fire: () => {},
      close: () => {}
    };

    function hk(kk) {
      Qk = kk
    }

    function ck() {
      return Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);