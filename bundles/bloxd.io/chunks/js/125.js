export const id = 125;
export const ids = [125];
export const modules = {
  44124: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      c: () => gt
    });
    var kt = Bt(19);
    let St = !1;

    function Nt() {
      return St
    }

    function gt(tt) {
      St !== tt && (St = tt, kt.g.Fx("replayViewer|videoExportChanged"))
    }
  },
  44164: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    let kt = null;

    function St() {
      return kt ??= Bt.e(77).then((() => Bt(55468))).then((tt => {
        let {
          TEXTURE_NAMES: rt
        } = tt;
        return rt
      }), (tt => {
        throw kt = null, tt
      })), kt
    }
  },
  10473: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      e: () => Nt,
      g: () => St
    });
    let kt = "/";

    function St(tt) {
      kt = tt
    }

    function Nt() {
      return kt
    }
    let gt = !1;
    async function Lt(tt, rt) {
      if (!gt) {
        gt = !0;
        try {
          const [{
            reloadBloxd: kt
          }, {
            NotificationProvider: St
          }] = await Promise.all([Promise.resolve().then((() => Bt(2320))), Promise.resolve().then((() => Bt(1781)))]);
          if (!tt || !0 === await St.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kt(rt)
        } catch (kt) {
          console.error("Leaving the replay failed", kt)
        }
        gt = !1
      }
    }
  },
  42292: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt,
      f: () => dt,
      g: () => Ut,
      k: () => xt
    });
    var kt = Bt(155),
      St = Bt(1108),
      Nt = Bt(1196),
      gt = Bt(31);
    const Lt = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Yt = "playSessionGameNameWithVariation",
      Dt = "wasMatchmakePlayer";

    function dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m;
      (0, Nt.g)(tt, Lt)
    }

    function xt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).setItem(Dt, !0)
    }

    function nt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m;
      return (0, Nt.d)(tt, Lt)
    }

    function Ut(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt.m;
      const Bt = (0, Nt.d)(rt, Lt),
        dt = function(tt) {
          const rt = tt.getItem(Yt);
          return "string" !== typeof rt ? null : rt
        }(rt),
        xt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).getItem(Dt)
        }(rt);
      let nt;
      return nt = null !== Bt && null !== dt && (0, Nt.f)(rt, Lt) && function(tt, rt, Bt) {
          const St = (0, kt.Ab)(tt),
            Nt = (0, kt.Ab)(rt),
            gt = (0, kt.ub)(tt),
            Lt = (0, kt.ub)(rt);
          return !(St !== Nt || !Bt) || St === Nt && gt === Lt
        }(dt, tt, xt) ? Bt : (0, St.e)(), (0, Nt.j)(rt, Lt, nt), rt.setItem(Yt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.m).removeItem(Dt)
        }(rt), nt
    }
  },
  44209: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt,
      h: () => Lt,
      k: () => dt,
      o: () => gt,
      r: () => Yt,
      u: () => xt
    });
    var kt = Bt(6079);
    let St = null,
      Nt = null;

    function gt(tt, rt) {
      return St = tt, Nt = null, Yt(rt), () => {
        St === tt && (St = null, Nt = null)
      }
    }

    function Lt() {
      return null === Nt ? null : {
        ...Nt
      }
    }

    function Yt(tt) {
      var rt;
      null !== (rt = St) && void 0 !== rt && rt(tt) && (Nt = {
        ...tt
      })
    }
    const Dt = 1;

    function dt() {
      return function(tt, rt) {
        return null === tt ? rt : null === rt ? tt : Math.min(tt, rt)
      }("undefined" === typeof location ? null : function(tt) {
        const rt = new URLSearchParams(tt).get("renderDistanceMax");
        if (null === rt || !/^\d{1,2}$/.test(rt)) return null;
        const Bt = Number(rt);
        return Bt >= 1 && Bt <= 64 ? Bt : null
      }(location.search), (0, kt.i)() ? Dt : null)
    }

    function xt(tt, rt) {
      return null === rt ? tt : {
        horizontal: Math.min(tt.horizontal, rt),
        vertical: tt.vertical
      }
    }

    function nt(tt, rt) {
      return null === rt ? tt : xt(null !== tt && void 0 !== tt ? tt : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, rt)
    }
  },
  8100: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      f: () => Nt,
      g: () => Lt
    });
    var kt = Bt(4381),
      St = Bt(8108);

    function Nt(tt) {
      let {
        action: rt,
        flags: Bt
      } = tt;
      return "mid-fire" === rt && 0 !== (Bt & kt.e.AltLeftClick)
    }
    const gt = new Set;

    function Lt(tt) {
      return gt.add(tt), () => {
        gt.delete(tt)
      }
    }

    function Yt(tt) {
      const rt = St.c[255 & tt];
      if (void 0 === rt) return;
      const Bt = tt >>> 8 & 255,
        Nt = {
          action: rt,
          down: 0 !== (Bt & kt.e.Down),
          flags: Bt,
          press: tt >>> 16
        };
      for (const kt of gt) kt(Nt)
    }
  },
  44232: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => Nt
    });
    let kt = null;

    function St(tt, rt) {
      kt = {
        conn: tt,
        reason: rt
      }
    }

    function Nt(tt) {
      var rt;
      const Bt = (null === (rt = kt) || void 0 === rt ? void 0 : rt.conn) === tt ? kt.reason : null;
      return kt = null, Bt
    }
  },
  41774: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      f: () => Yt,
      j: () => Lt,
      m: () => Dt
    });
    var kt = Bt(2582);
    let St = null,
      Nt = 0;
    const gt = new Set;

    function Lt() {
      return St
    }

    function Yt() {
      return Nt
    }

    function Dt(tt) {
      St = tt, Nt++, (0, kt.c)();
      for (const rt of gt) rt()
    }

    function dt(tt) {
      gt.add(tt)
    }
  },
  44326: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      f: () => St
    });
    let kt = {
      fire: () => {},
      close: () => {}
    };

    function St(tt) {
      kt = tt
    }

    function Nt() {
      return kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);