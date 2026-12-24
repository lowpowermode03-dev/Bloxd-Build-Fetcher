export const id = 125;
export const ids = [125];
export const modules = {
  44070: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => mi
    });
    var ei = Ui(31);
    let Ri = !1;

    function Wi() {
      return Ri
    }

    function mi(ii) {
      Ri !== ii && (Ri = ii, ei.h.dS("replayViewer|videoExportChanged"))
    }
  },
  44094: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    let ei = null;

    function Ri() {
      return ei ??= Ui.e(77).then((() => Ui(55590))).then((ii => {
        let {
          TEXTURE_NAMES: ui
        } = ii;
        return ui
      }), (ii => {
        throw ei = null, ii
      })), ei
    }
  },
  10475: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Wi,
      i: () => Ri
    });
    let ei = "/";

    function Ri(ii) {
      ei = ii
    }

    function Wi() {
      return ei
    }
    let mi = !1;
    async function li(ii, ui) {
      if (!mi) {
        mi = !0;
        try {
          const [{
            reloadBloxd: ei
          }, {
            NotificationProvider: Ri
          }] = await Promise.all([Promise.resolve().then((() => Ui(2365))), Promise.resolve().then((() => Ui(1803)))]);
          if (!ii || !0 === await Ri.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void ei(ui)
        } catch (ei) {
          console.error("Leaving the replay failed", ei)
        }
        mi = !1
      }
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
  },
  44143: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      e: () => li,
      h: () => vi,
      k: () => mi,
      l: () => Gi,
      m: () => Si
    });
    var ei = Ui(6212);
    let Ri = null,
      Wi = null;

    function mi(ii, ui) {
      return Ri = ii, Wi = null, Gi(ui), () => {
        Ri === ii && (Ri = null, Wi = null)
      }
    }

    function li() {
      return null === Wi ? null : {
        ...Wi
      }
    }

    function Gi(ii) {
      var ui;
      null !== (ui = Ri) && void 0 !== ui && ui(ii) && (Wi = {
        ...ii
      })
    }
    const Ii = 1;

    function vi() {
      return function(ii, ui) {
        return null === ii ? ui : null === ui ? ii : Math.min(ii, ui)
      }("undefined" === typeof location ? null : function(ii) {
        const ui = new URLSearchParams(ii).get("renderDistanceMax");
        if (null === ui || !/^\d{1,2}$/.test(ui)) return null;
        const Ui = Number(ui);
        return Ui >= 1 && Ui <= 64 ? Ui : null
      }(location.search), (0, ei.l)() ? Ii : null)
    }

    function Si(ii, ui) {
      return null === ui ? ii : {
        horizontal: Math.min(ii.horizontal, ui),
        vertical: ii.vertical
      }
    }

    function Pi(ii, ui) {
      return null === ui ? ii : Si(null !== ii && void 0 !== ii ? ii : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ui)
    }
  },
  8131: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      c: () => Wi,
      f: () => li
    });
    var ei = Ui(4500),
      Ri = Ui(8140);

    function Wi(ii) {
      let {
        action: ui,
        flags: Ui
      } = ii;
      return "mid-fire" === ui && 0 !== (Ui & ei.b.AltLeftClick)
    }
    const mi = new Set;

    function li(ii) {
      return mi.add(ii), () => {
        mi.delete(ii)
      }
    }

    function Gi(ii) {
      const ui = Ri.d[255 & ii];
      if (void 0 === ui) return;
      const Ui = ii >>> 8 & 255,
        Wi = {
          action: ui,
          down: 0 !== (Ui & ei.b.Down),
          flags: Ui,
          press: ii >>> 16
        };
      for (const ei of mi) ei(Wi)
    }
  },
  44161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      f: () => Wi
    });
    let ei = null;

    function Ri(ii, ui) {
      ei = {
        conn: ii,
        reason: ui
      }
    }

    function Wi(ii) {
      var ui;
      const Ui = (null === (ui = ei) || void 0 === ui ? void 0 : ui.conn) === ii ? ei.reason : null;
      return ei = null, Ui
    }
  },
  41723: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      i: () => Gi,
      k: () => li,
      m: () => Ii
    });
    var ei = Ui(2622);
    let Ri = null,
      Wi = 0;
    const mi = new Set;

    function li() {
      return Ri
    }

    function Gi() {
      return Wi
    }

    function Ii(ii) {
      Ri = ii, Wi++, (0, ei.d)();
      for (const ui of mi) ui()
    }

    function vi(ii) {
      mi.add(ii)
    }
  },
  44255: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      i: () => Ri
    });
    let ei = {
      fire: () => {},
      close: () => {}
    };

    function Ri(ii) {
      ei = ii
    }

    function Wi() {
      return ei
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);