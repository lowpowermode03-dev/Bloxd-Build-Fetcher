export const id = 126;
export const ids = [126];
export const modules = {
  44536: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      e: () => Oh
    });
    var xh = Bh(23);
    let Vh = !1;

    function kh() {
      return Vh
    }

    function Oh(hh) {
      Vh !== hh && (Vh = hh, xh.i.OW("replayViewer|videoExportChanged"))
    }
  },
  44582: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    let xh = null;

    function Vh() {
      return xh ??= Bh.e(78).then((() => Bh(56121))).then((hh => {
        let {
          TEXTURE_NAMES: bh
        } = hh;
        return bh
      }), (hh => {
        throw xh = null, hh
      })), xh
    }
  },
  10731: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => kh,
      k: () => Vh
    });
    let xh = "/";

    function Vh(hh) {
      xh = hh
    }

    function kh() {
      return xh
    }
    let Oh = !1;
    async function vh(hh, bh) {
      if (!Oh) {
        Oh = !0;
        try {
          const [{
            reloadBloxd: xh
          }, {
            NotificationProvider: Vh
          }] = await Promise.all([Promise.resolve().then((() => Bh(2374))), Promise.resolve().then((() => Bh(1804)))]);
          if (!hh || !0 === await Vh.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void xh(bh)
        } catch (xh) {
          console.error("Leaving the replay failed", xh)
        }
        Oh = !1
      }
    }
  },
  42704: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      d: () => nh,
      f: () => Th,
      i: () => oh
    });
    var xh = Bh(133),
      Vh = Bh(1088),
      kh = Bh(1194),
      Oh = Bh(34);
    const vh = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Zh = "playSessionGameNameWithVariation",
      Rh = "wasMatchmakePlayer";

    function nh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
      (0, kh.i)(hh, vh)
    }

    function oh() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).setItem(Rh, !0)
    }

    function Wh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g;
      return (0, kh.d)(hh, vh)
    }

    function Th(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.g;
      const Bh = (0, kh.d)(bh, vh),
        nh = function(hh) {
          const bh = hh.getItem(Zh);
          return "string" !== typeof bh ? null : bh
        }(bh),
        oh = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).getItem(Rh)
        }(bh);
      let Wh;
      return Wh = null !== Bh && null !== nh && (0, kh.e)(bh, vh) && function(hh, bh, Bh) {
          const Vh = (0, xh.wb)(hh),
            kh = (0, xh.wb)(bh),
            Oh = (0, xh.ob)(hh),
            vh = (0, xh.ob)(bh);
          return !(Vh !== kh || !Bh) || Vh === kh && Oh === vh
        }(nh, hh, oh) ? Bh : (0, Vh.g)(), (0, kh.k)(bh, vh, Wh), bh.setItem(Zh, hh),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Oh.g).removeItem(Rh)
        }(bh), Wh
    }
  },
  44639: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      g: () => vh,
      h: () => nh,
      i: () => Oh,
      j: () => Zh,
      m: () => oh
    });
    var xh = Bh(6360);
    let Vh = null,
      kh = null;

    function Oh(hh, bh) {
      return Vh = hh, kh = null, Zh(bh), () => {
        Vh === hh && (Vh = null, kh = null)
      }
    }

    function vh() {
      return null === kh ? null : {
        ...kh
      }
    }

    function Zh(hh) {
      var bh;
      null !== (bh = Vh) && void 0 !== bh && bh(hh) && (kh = {
        ...hh
      })
    }
    const Rh = 1;

    function nh() {
      return function(hh, bh) {
        return null === hh ? bh : null === bh ? hh : Math.min(hh, bh)
      }("undefined" === typeof location ? null : function(hh) {
        const bh = new URLSearchParams(hh).get("renderDistanceMax");
        if (null === bh || !/^\d{1,2}$/.test(bh)) return null;
        const Bh = Number(bh);
        return Bh >= 1 && Bh <= 64 ? Bh : null
      }(location.search), (0, xh.h)() ? Rh : null)
    }

    function oh(hh, bh) {
      return null === bh ? hh : {
        horizontal: Math.min(hh.horizontal, bh),
        vertical: hh.vertical
      }
    }

    function Wh(hh, bh) {
      return null === bh ? hh : oh(null !== hh && void 0 !== hh ? hh : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, bh)
    }
  },
  8399: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      f: () => kh,
      i: () => vh
    });
    var xh = Bh(4835),
      Vh = Bh(8408);

    function kh(hh) {
      let {
        action: bh,
        flags: Bh
      } = hh;
      return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
    }
    const Oh = new Set;

    function vh(hh) {
      return Oh.add(hh), () => {
        Oh.delete(hh)
      }
    }

    function Zh(hh) {
      const bh = Vh.b[255 & hh];
      if (void 0 === bh) return;
      const Bh = hh >>> 8 & 255,
        kh = {
          action: bh,
          down: 0 !== (Bh & xh.b.Down),
          flags: Bh,
          press: hh >>> 16
        };
      for (const xh of Oh) xh(kh)
    }
  },
  44665: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => kh
    });
    let xh = null;

    function Vh(hh, bh) {
      xh = {
        conn: hh,
        reason: bh
      }
    }

    function kh(hh) {
      var bh;
      const Bh = (null === (bh = xh) || void 0 === bh ? void 0 : bh.conn) === hh ? xh.reason : null;
      return xh = null, Bh
    }
  },
  42170: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      i: () => Zh,
      j: () => vh,
      n: () => Rh
    });
    var xh = Bh(2653);
    let Vh = null,
      kh = 0;
    const Oh = new Set;

    function vh() {
      return Vh
    }

    function Zh() {
      return kh
    }

    function Rh(hh) {
      Vh = hh, kh++, (0, xh.e)();
      for (const bh of Oh) bh()
    }

    function nh(hh) {
      Oh.add(hh)
    }
  },
  44768: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      d: () => Vh
    });
    let xh = {
      fire: () => {},
      close: () => {}
    };

    function Vh(hh) {
      xh = hh
    }

    function kh() {
      return xh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);