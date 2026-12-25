export const id = 332;
export const ids = [332];
export const modules = {
  44170: (tt, rt, Bt) => {
    Bt.d(rt, {
      $: () => Sr,
      B: () => yt,
      C: () => It,
      D: () => Vt,
      F: () => Jt,
      I: () => ut,
      J: () => Dr,
      L: () => Ct,
      P: () => qt,
      T: () => At,
      W: () => st,
      Z: () => tr,
      db: () => kr,
      e: () => Nr,
      fb: () => Tt,
      g: () => Rt,
      k: () => Ft,
      m: () => gr,
      o: () => lt,
      p: () => ot,
      s: () => Ht,
      v: () => et,
      w: () => pt,
      z: () => zt
    });
    var kt = Bt(1825),
      St = Bt(1120),
      Nt = Bt(19),
      gt = Bt(1582),
      Lt = Bt(4381),
      Yt = Bt(7870),
      Dt = Bt(8079),
      dt = Bt(985),
      xt = Bt(6573);
    let nt, Ut = !1,
      Mt = !1,
      it = !1,
      Wt = !1;
    const ft = 1300,
      Kt = 3e3;
    let Zt = 0,
      Xt = !1;
    const Qt = new xt.b(kr);
    let wt = !1,
      ht = 0;
    const Ot = 2;
    let jt = !1,
      Pt = !1,
      ct = !1;
    const bt = new Set,
      mt = new Set;

    function yt() {
      return Ut
    }

    function Ft() {
      return wt
    }

    function pt() {
      return ct
    }

    function st() {
      return (0, gt.D)() && !ct
    }

    function Ct(tt) {
      let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tt !== ct) {
        ct = tt;
        for (const tt of [...mt]) tt(ct);
        rt && kr()
      }
    }

    function Vt(tt) {
      return mt.add(tt), () => {
        mt.delete(tt)
      }
    }

    function Tt() {
      (0, Yt.g)(Lt.r.Menu, (0, gt.D)() ? 0 : Lt.r.Menu)
    }

    function ut() {
      wt = !1, ht = 0, Tt(), kr()
    }

    function Jt(tt) {
      return bt.add(tt), () => {
        bt.delete(tt)
      }
    }

    function At(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Mt = !1, tt !== Ut && (Ut = tt, Gt(), it = !Ut && jt, Ut ? (Ht(), wt = !1, ht = 0) : st() && !jt && (wt = !0), jt = !1, Ut && !st() && Yr(), dr(rt), it && kr())
    }

    function qt(tt) {
      Pt = tt
    }

    function zt() {
      return Pt
    }

    function lt() {
      Xt = !0
    }

    function ot() {
      Xt = !1, Qt.start()
    }

    function et() {
      document.fullscreenElement ? (wt = !1, kr()) : Xt = !1
    }

    function Ht() {
      Xt = !1, Qt.cancel()
    }

    function vt() {
      return Xt || Qt.isPending()
    }

    function It() {
      Mt = !1, Wt || !0 !== (0, xt.j)() || (Wt = !0, nt = setTimeout(Et, ft))
    }

    function Gt() {
      Wt = !1, clearTimeout(nt), nt = void 0
    }

    function Rt() {
      return (!Mt || performance.now() - Zt > Kt) && (Mt = (0, Dt.G)().lockPointer(), Zt = performance.now()), Mt
    }

    function Et() {
      nt = void 0, rr() && Br() && Rt()
    }
    async function tr() {
      if ((0, xt.i)()) return;
      const tt = performance.now() + Kt;
      for (;
        (Mt || vt() || void 0 !== nt) && performance.now() < tt;) await (0, St.g)()
    }

    function rr() {
      return st() && !Ut && !vt() && !Pt && !(0, kt.j)()
    }

    function Br() {
      return ((0, dt.f)(navigator.userAgent) ? Boolean(document.fullscreenElement) : it) || (0, xt.e)()
    }

    function kr() {
      st() ? rr() && !wt && Br() && Rt() : Ut && !jt && Yr()
    }

    function Sr() {
      wt ? (0, xt.i)() ? Lr() : ht = Ot : kr()
    }

    function Nr() {
      ht > 0 && 0 === --ht && Lr()
    }

    function gr() {
      ht = 0
    }

    function Lr() {
      rr() && !0 === (0, xt.j)() && Rt()
    }

    function Yr() {
      jt = !0, (0, Dt.G)().unlockPointer()
    }

    function Dr() {
      Mt = !1, it = !1, Gt(), Ht(), Pt = !1, wt = !1, ht = 0, jt = !1;
      const tt = Ut;
      Ut = !1, tt && dr(performance.now())
    }

    function dr(tt) {
      for (const rt of [...bt]) rt(Ut, tt);
      Nt.g.Fx("pointerLockUpdate", Ut)
    }
  },
  42907: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it,
      f: () => Wt,
      g: () => ft,
      i: () => dt,
      l: () => Mt,
      o: () => nt,
      s: () => Dt,
      u: () => Ut,
      x: () => xt
    });
    var kt = Bt(41610);
    const St = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Nt = null,
      gt = null,
      Lt = null,
      Yt = St;

    function Dt(tt) {
      Nt = tt
    }

    function dt() {
      return Nt
    }

    function xt(tt) {
      gt = tt, Yt = null === tt ? St : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St
    }

    function nt() {
      return gt
    }

    function Ut(tt) {
      Lt = tt
    }

    function Mt() {
      return Lt
    }

    function it() {
      var tt, rt;
      return !0 === (null === (tt = gt) || void 0 === tt || null === (rt = tt.currentViewer) || void 0 === rt ? void 0 : rt.inPlayback)
    }

    function Wt(tt, rt, Bt) {
      let St = "off";
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.recording) ? St = "rec" : rt ? St = "busy" : !0 === (null === tt || void 0 === tt ? void 0 : tt.clipping) && (St = "clip"), "off" === St && 0 === Bt ? null : {
        recState: St,
        recorderMiB: Math.round(Bt / kt.f)
      }
    }

    function ft() {
      var tt, rt;
      return Wt(null !== (tt = null === (rt = gt) || void 0 === rt ? void 0 : rt.recorder.current) && void 0 !== tt ? tt : null, Yt.busy(), Yt.memoryBytes())
    }
  },
  43985: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => jt,
      E: () => ht,
      I: () => mt,
      M: () => Xt,
      Q: () => Qt,
      U: () => Wt,
      X: () => Pt,
      Y: () => Ft,
      ab: () => Mt,
      e: () => St,
      eb: () => Tt,
      g: () => st,
      gb: () => Kt,
      i: () => pt,
      k: () => yt,
      kb: () => ft,
      m: () => Ut,
      ob: () => Zt,
      q: () => it,
      r: () => bt,
      sb: () => wt,
      t: () => Vt,
      u: () => Ot,
      w: () => Ct,
      z: () => ct
    });
    var kt = Bt(3820);
    const St = {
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

    function Nt(tt, rt) {
      return !ArrayBuffer.isView(tt) || tt instanceof DataView ? Array.isArray(tt) ? tt.map((tt => rt(tt))) : tt : Array.from(tt, (tt => rt(tt)))
    }

    function gt(tt) {
      if ("string" !== typeof tt) return tt;
      for (let rt = 0; rt < tt.length; rt++) {
        const Bt = tt.charCodeAt(rt);
        if (Bt >= 55296 && Bt <= 57343) return Yt.decode(Lt.encode(tt))
      }
      return tt
    }
    const Lt = new TextEncoder,
      Yt = new TextDecoder;

    function Dt(tt) {
      return tt
    }
    let dt;

    function xt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [gt(tt.policy), gt(tt.dD)]
    }

    function nt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [Nt(tt.dk, Dt), Nt(tt.BD, Dt)]
    }

    function Ut(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Lx), gt(rt.Yx)];
      var rt
    }

    function Mt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [rt.id, rt.accepted];
      var rt
    }

    function it(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [rt.VB, gt(rt.TB), rt.uB, gt(rt.qB), rt.eB, rt.HB, rt.Wx, gt(rt.Kx), gt(rt.Zx)];
      var rt
    }

    function Wt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [Nt(rt.vd, Dt), rt.Id];
      var rt
    }

    function ft(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [Nt(rt.SD, (tt => gt(tt))), gt(rt.ND), rt.gD];
      var rt
    }

    function Kt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [Nt(rt.Ld, Dt), gt(rt.Yd), gt(rt.Dd), rt.dd];
      var rt
    }

    function Zt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.UB), gt(rt.iB)];
      var rt
    }

    function Xt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Gd)];
      var rt
    }

    function Qt(tt) {
      return gt(tt)
    }

    function wt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Rd), gt(rt.Ed), gt(rt.policy), gt(rt.dD), Nt(rt.Bx, (tt => gt(tt)))];
      var rt
    }

    function ht(tt) {
      return xt(tt)
    }

    function Ot(tt) {
      return xt(tt)
    }

    function jt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.kD)];
      var rt
    }

    function Pt(tt) {
      return tt
    }

    function ct(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.RY), gt(rt.EY)];
      var rt
    }

    function bt(tt) {
      return gt(tt)
    }

    function mt(tt) {
      return nt(tt)
    }

    function yt(tt) {
      return nt(tt)
    }

    function Ft(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.kx)];
      var rt
    }

    function pt(tt) {
      return (dt ??= (0, kt.e)().map((tt => tt.name)), dt).map((rt => {
        return "string" === typeof(Bt = tt[rt]) ? gt(Bt) : Nt(Bt, Dt);
        var Bt
      }))
    }

    function st(tt) {
      return gt(tt)
    }

    function Ct(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.YD), gt(rt.DD)];
      var rt
    }

    function Vt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [gt(rt.Dx), rt.accepted, rt.nx];
      var rt
    }

    function Tt(tt) {
      return null === (rt = tt) || "object" !== typeof rt ? rt : [rt.hd, rt.Od, rt.jd];
      var rt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);