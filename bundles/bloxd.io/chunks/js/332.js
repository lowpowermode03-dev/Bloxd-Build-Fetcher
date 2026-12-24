export const id = 332;
export const ids = [332];
export const modules = {
  44098: (ii, ui, Ui) => {
    Ui.d(ui, {
      $: () => uu,
      D: () => Vi,
      H: () => Bi,
      I: () => yi,
      L: () => oi,
      M: () => ci,
      O: () => vu,
      R: () => Ni,
      T: () => xi,
      W: () => Fi,
      Z: () => fi,
      b: () => mu,
      bb: () => Wu,
      db: () => Ru,
      e: () => Ci,
      fb: () => Ki,
      i: () => Hi,
      j: () => lu,
      n: () => Ai,
      q: () => Mi,
      r: () => Ji,
      s: () => bi,
      w: () => Ei,
      z: () => ai
    });
    var ei = Ui(1859),
      Ri = Ui(1153),
      Wi = Ui(31),
      mi = Ui(1598),
      li = Ui(4500),
      Gi = Ui(7912),
      Ii = Ui(8104),
      vi = Ui(1e3),
      Si = Ui(6747);
    let Pi, Di = !1,
      Zi = !1,
      Xi = !1,
      Qi = !1;
    const zi = 1300,
      Yi = 3e3;
    let di = 0,
      si = !1;
    const Oi = new Si.c(Ru);
    let ti = !1,
      Ti = 0;
    const qi = 2;
    let gi = !1,
      ri = !1,
      ki = !1;
    const ji = new Set,
      ni = new Set;

    function Vi() {
      return Di
    }

    function Hi() {
      return ti
    }

    function Ei() {
      return ki
    }

    function fi() {
      return (0, mi.E)() && !ki
    }

    function Ni(ii) {
      let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ii !== ki) {
        ki = ii;
        for (const ii of [...ni]) ii(ki);
        ui && Ru()
      }
    }

    function yi(ii) {
      return ni.add(ii), () => {
        ni.delete(ii)
      }
    }

    function Ki() {
      (0, Gi.g)(li.x.Menu, (0, mi.E)() ? 0 : li.x.Menu)
    }

    function ci() {
      ti = !1, Ti = 0, Ki(), Ru()
    }

    function oi(ii) {
      return ji.add(ii), () => {
        ji.delete(ii)
      }
    }

    function Fi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Zi = !1, ii !== Di && (Di = ii, Li(), Xi = !Di && gi, Di ? (Ji(), ti = !1, Ti = 0) : fi() && !gi && (ti = !0), gi = !1, Di && !fi() && Iu(), Su(ui), Xi && Ru())
    }

    function xi(ii) {
      ri = ii
    }

    function ai() {
      return ri
    }

    function Ai() {
      si = !0
    }

    function Mi() {
      si = !1, Oi.start()
    }

    function bi() {
      document.fullscreenElement ? (ti = !1, Ru()) : si = !1
    }

    function Ji() {
      si = !1, Oi.cancel()
    }

    function wi() {
      return si || Oi.isPending()
    }

    function Bi() {
      Zi = !1, Qi || !0 !== (0, Si.m)() || (Qi = !0, Pi = setTimeout(iu, zi))
    }

    function Li() {
      Qi = !1, clearTimeout(Pi), Pi = void 0
    }

    function Ci() {
      return (!Zi || performance.now() - di > Yi) && (Zi = (0, Ii.N)().lockPointer(), di = performance.now()), Zi
    }

    function iu() {
      Pi = void 0, Uu() && eu() && Ci()
    }
    async function uu() {
      if ((0, Si.i)()) return;
      const ii = performance.now() + Yi;
      for (;
        (Zi || wi() || void 0 !== Pi) && performance.now() < ii;) await (0, Ri.e)()
    }

    function Uu() {
      return fi() && !Di && !wi() && !ri && !(0, ei.l)()
    }

    function eu() {
      return ((0, vi.d)(navigator.userAgent) ? Boolean(document.fullscreenElement) : Xi) || (0, Si.f)()
    }

    function Ru() {
      fi() ? Uu() && !ti && eu() && Ci() : Di && !gi && Iu()
    }

    function Wu() {
      ti ? (0, Si.i)() ? Gu() : Ti = qi : Ru()
    }

    function mu() {
      Ti > 0 && 0 === --Ti && Gu()
    }

    function lu() {
      Ti = 0
    }

    function Gu() {
      Uu() && !0 === (0, Si.m)() && Ci()
    }

    function Iu() {
      gi = !0, (0, Ii.N)().unlockPointer()
    }

    function vu() {
      Zi = !1, Xi = !1, Li(), Ji(), ri = !1, ti = !1, Ti = 0, gi = !1;
      const ii = Di;
      Di = !1, ii && Su(performance.now())
    }

    function Su(ii) {
      for (const ui of [...ji]) ui(Di, ii);
      Wi.h.dS("pointerLockUpdate", Di)
    }
  },
  42813: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Xi,
      c: () => Qi,
      f: () => zi,
      j: () => vi,
      l: () => Zi,
      p: () => Pi,
      r: () => Ii,
      s: () => Di,
      w: () => Si
    });
    var ei = Ui(41550);
    const Ri = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Wi = null,
      mi = null,
      li = null,
      Gi = Ri;

    function Ii(ii) {
      Wi = ii
    }

    function vi() {
      return Wi
    }

    function Si(ii) {
      mi = ii, Gi = null === ii ? Ri : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri
    }

    function Pi() {
      return mi
    }

    function Di(ii) {
      li = ii
    }

    function Zi() {
      return li
    }

    function Xi() {
      var ii, ui;
      return !0 === (null === (ii = mi) || void 0 === ii || null === (ui = ii.currentViewer) || void 0 === ui ? void 0 : ui.inPlayback)
    }

    function Qi(ii, ui, Ui) {
      let Ri = "off";
      return !0 === (null === ii || void 0 === ii ? void 0 : ii.recording) ? Ri = "rec" : ui ? Ri = "busy" : !0 === (null === ii || void 0 === ii ? void 0 : ii.clipping) && (Ri = "clip"), "off" === Ri && 0 === Ui ? null : {
        recState: Ri,
        recorderMiB: Math.round(Ui / ei.h)
      }
    }

    function zi() {
      var ii, ui;
      return Qi(null !== (ii = null === (ui = mi) || void 0 === ui ? void 0 : ui.recorder.current) && void 0 !== ii ? ii : null, Gi.busy(), Gi.memoryBytes())
    }
  },
  43931: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => Ni,
      C: () => ki,
      G: () => gi,
      K: () => Ti,
      O: () => ni,
      R: () => si,
      S: () => Oi,
      V: () => Qi,
      Y: () => ri,
      ab: () => Hi,
      e: () => Ri,
      eb: () => Zi,
      g: () => fi,
      hb: () => Ki,
      j: () => Ei,
      lb: () => Yi,
      mb: () => zi,
      n: () => Vi,
      nb: () => di,
      p: () => Di,
      pb: () => ti,
      r: () => Xi,
      t: () => ji,
      v: () => yi,
      z: () => qi
    });
    var ei = Ui(3948);
    const Ri = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      CreatorPurchaseAnswer: 99,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Wi(ii, ui) {
      return !ArrayBuffer.isView(ii) || ii instanceof DataView ? Array.isArray(ii) ? ii.map((ii => ui(ii))) : ii : Array.from(ii, (ii => ui(ii)))
    }

    function mi(ii) {
      if ("string" !== typeof ii) return ii;
      for (let ui = 0; ui < ii.length; ui++) {
        const Ui = ii.charCodeAt(ui);
        if (Ui >= 55296 && Ui <= 57343) return Gi.decode(li.encode(ii))
      }
      return ii
    }
    const li = new TextEncoder,
      Gi = new TextDecoder;

    function Ii(ii) {
      return ii
    }
    let vi;

    function Si(ii) {
      return null === ii || "object" !== typeof ii ? ii : [mi(ii.policy), mi(ii.GI)]
    }

    function Pi(ii) {
      return null === ii || "object" !== typeof ii ? ii : [Wi(ii.Ue, Ii), Wi(ii.iI, Ii)]
    }

    function Di(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Bv), mi(ui.pv)];
      var ui
    }

    function Zi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [ui.id, ui.accepted];
      var ui
    }

    function Xi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [ui.kU, mi(ui.jU), ui.nU, mi(ui.EU), ui.KU, ui.cU, ui.RS, mi(ui.WS), mi(ui.mS)];
      var ui
    }

    function Qi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [Wi(ui.cv, Ii), ui.ov];
      var ui
    }

    function zi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [Wi(ui.UI, (ii => mi(ii))), mi(ui.eI), ui.RI];
      var ui
    }

    function Yi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [Wi(ui.Uv, Ii), mi(ui.ev), mi(ui.Rv), ui.Wv];
      var ui
    }

    function di(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.lU), mi(ui.GU)];
      var ui
    }

    function si(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Fv)];
      var ui
    }

    function Oi(ii) {
      return mi(ii)
    }

    function ti(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.xv), mi(ui.av), mi(ui.policy), mi(ui.GI), Wi(ui.Av, (ii => mi(ii)))];
      var ui
    }

    function Ti(ii) {
      return Si(ii)
    }

    function qi(ii) {
      return Si(ii)
    }

    function gi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.uI)];
      var ui
    }

    function ri(ii) {
      return ii
    }

    function ki(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.wG), mi(ui.pG)];
      var ui
    }

    function ji(ii) {
      return mi(ii)
    }

    function ni(ii) {
      return Pi(ii)
    }

    function Vi(ii) {
      return Pi(ii)
    }

    function Hi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Mv)];
      var ui
    }

    function Ei(ii) {
      return (vi ??= (0, ei.d)().map((ii => ii.name)), vi).map((ui => {
        return "string" === typeof(Ui = ii[ui]) ? mi(Ui) : Wi(Ui, Ii);
        var Ui
      }))
    }

    function fi(ii) {
      return mi(ii)
    }

    function Ni(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.mI), mi(ui.lI)];
      var ui
    }

    function yi(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Lv), ui.accepted, ui.Cv];
      var ui
    }

    function Ki(ii) {
      return null === (ui = ii) || "object" !== typeof ui ? ui : [ui.zv, ui.Yv, ui.dv];
      var ui
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);