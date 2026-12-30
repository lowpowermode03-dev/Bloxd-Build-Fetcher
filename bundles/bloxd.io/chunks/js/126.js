export const id = 126;
export const ids = [126];
export const modules = {
  44600: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      g: () => vw
    });
    var sw = xw(17);
    let Kw = !1;

    function ow() {
      return Kw
    }

    function vw(ww) {
      Kw !== ww && (Kw = ww, sw.m.Mb("replayViewer|videoExportChanged"))
    }
  },
  44635: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    let sw = null;

    function Kw() {
      return sw ??= xw.e(78).then((() => xw(55990))).then((ww => {
        let {
          TEXTURE_NAMES: dw
        } = ww;
        return dw
      }), (ww => {
        throw sw = null, ww
      })), sw
    }
  },
  10839: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      f: () => ow,
      g: () => Kw
    });
    let sw = "/";

    function Kw(ww) {
      sw = ww
    }

    function ow() {
      return sw
    }
    let vw = !1;
    async function Ow(ww, dw) {
      if (!vw) {
        vw = !0;
        try {
          const [{
            reloadBloxd: sw
          }, {
            NotificationProvider: Kw
          }] = await Promise.all([Promise.resolve().then((() => xw(2579))), Promise.resolve().then((() => xw(1897)))]);
          if (!ww || !0 === await Kw.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void sw(dw)
        } catch (sw) {
          console.error("Leaving the replay failed", sw)
        }
        vw = !1
      }
    }
  },
  42750: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      e: () => Cw,
      i: () => mw,
      m: () => Hw
    });
    var sw = xw(161),
      Kw = xw(1164),
      ow = xw(1267),
      vw = xw(30);
    const Ow = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ww = "playSessionGameNameWithVariation",
      Sw = "wasMatchmakePlayer";

    function Cw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n;
      (0, ow.h)(ww, Ow)
    }

    function Hw() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).setItem(Sw, !0)
    }

    function bw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n;
      return (0, ow.b)(ww, Ow)
    }

    function mw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw.n;
      const xw = (0, ow.b)(dw, Ow),
        Cw = function(ww) {
          const dw = ww.getItem(Ww);
          return "string" !== typeof dw ? null : dw
        }(dw),
        Hw = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).getItem(Sw)
        }(dw);
      let bw;
      return bw = null !== xw && null !== Cw && (0, ow.d)(dw, Ow) && function(ww, dw, xw) {
          const Kw = (0, sw.Ib)(ww),
            ow = (0, sw.Ib)(dw),
            vw = (0, sw.Bb)(ww),
            Ow = (0, sw.Bb)(dw);
          return !(Kw !== ow || !xw) || Kw === ow && vw === Ow
        }(Cw, ww, Hw) ? xw : (0, Kw.f)(), (0, ow.k)(dw, Ow, bw), dw.setItem(Ww, ww),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.n).removeItem(Sw)
        }(dw), bw
    }
  },
  44674: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      f: () => Ow,
      j: () => Cw,
      m: () => vw,
      q: () => Ww,
      t: () => Hw
    });
    var sw = xw(6464);
    let Kw = null,
      ow = null;

    function vw(ww, dw) {
      return Kw = ww, ow = null, Ww(dw), () => {
        Kw === ww && (Kw = null, ow = null)
      }
    }

    function Ow() {
      return null === ow ? null : {
        ...ow
      }
    }

    function Ww(ww) {
      var dw;
      null !== (dw = Kw) && void 0 !== dw && dw(ww) && (ow = {
        ...ww
      })
    }
    const Sw = 1;

    function Cw() {
      return function(ww, dw) {
        return null === ww ? dw : null === dw ? ww : Math.min(ww, dw)
      }("undefined" === typeof location ? null : function(ww) {
        const dw = new URLSearchParams(ww).get("renderDistanceMax");
        if (null === dw || !/^\d{1,2}$/.test(dw)) return null;
        const xw = Number(dw);
        return xw >= 1 && xw <= 64 ? xw : null
      }(location.search), (0, sw.k)() ? Sw : null)
    }

    function Hw(ww, dw) {
      return null === dw ? ww : {
        horizontal: Math.min(ww.horizontal, dw),
        vertical: ww.vertical
      }
    }

    function bw(ww, dw) {
      return null === dw ? ww : Hw(null !== ww && void 0 !== ww ? ww : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, dw)
    }
  },
  8531: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      e: () => ow,
      i: () => Ow
    });
    var sw = xw(4964),
      Kw = xw(8535);

    function ow(ww) {
      let {
        action: dw,
        flags: xw
      } = ww;
      return "mid-fire" === dw && 0 !== (xw & sw.d.AltLeftClick)
    }
    const vw = new Set;

    function Ow(ww) {
      return vw.add(ww), () => {
        vw.delete(ww)
      }
    }

    function Ww(ww) {
      const dw = Kw.d[255 & ww];
      if (void 0 === dw) return;
      const xw = ww >>> 8 & 255,
        ow = {
          action: dw,
          down: 0 !== (xw & sw.d.Down),
          flags: xw,
          press: ww >>> 16
        };
      for (const sw of vw) sw(ow)
    }
  },
  44704: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      g: () => ow
    });
    let sw = null;

    function Kw(ww, dw) {
      sw = {
        conn: ww,
        reason: dw
      }
    }

    function ow(ww) {
      var dw;
      const xw = (null === (dw = sw) || void 0 === dw ? void 0 : dw.conn) === ww ? sw.reason : null;
      return sw = null, xw
    }
  },
  42255: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Ww,
      h: () => Ow,
      j: () => Sw
    });
    var sw = xw(2838);
    let Kw = null,
      ow = 0;
    const vw = new Set;

    function Ow() {
      return Kw
    }

    function Ww() {
      return ow
    }

    function Sw(ww) {
      Kw = ww, ow++, (0, sw.d)();
      for (const dw of vw) dw()
    }

    function Cw(ww) {
      vw.add(ww)
    }
  },
  44821: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      e: () => Kw
    });
    let sw = {
      fire: () => {},
      close: () => {}
    };

    function Kw(ww) {
      sw = ww
    }

    function ow() {
      return sw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);