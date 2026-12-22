export const id = 331;
export const ids = [331];
export const modules = {
  44150: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => Ek,
      D: () => mm,
      G: () => tk,
      K: () => Dk,
      O: () => Kk,
      S: () => Ok,
      T: () => uk,
      V: () => Fk,
      W: () => yk,
      X: () => wk,
      d: () => fk,
      g: () => Wk,
      h: () => vk,
      j: () => rk,
      m: () => Bk,
      o: () => Sk,
      p: () => bk,
      q: () => Tk,
      s: () => Nk,
      u: () => ak,
      y: () => Yk
    });
    var Qk = Gk(1830),
      hk = Gk(27),
      ck = Gk(1542),
      xk = Gk(4210),
      Hk = Gk(7637),
      Jk = Gk(7773),
      dk = Gk(6431);
    let Zk, jk = !1,
      Mk = !1,
      nk = !1,
      ek = !1;
    const Xk = 1300,
      Uk = 3e3;
    let gk = 0,
      lk = !1,
      pk = !1,
      qk = 0;
    const Ck = 2;
    let Rk = !1,
      Pk = !1,
      Lk = !1;
    const ik = new Set,
      Ik = new Set;

    function Tk() {
      return jk
    }

    function vk() {
      return pk
    }

    function Sk() {
      return Lk
    }

    function uk() {
      return (0, ck.F)() && !Lk
    }

    function Dk(kk) {
      let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (kk !== Lk) {
        Lk = kk;
        for (const kk of [...Ik]) kk(Lk);
        mk && yk()
      }
    }

    function ak(kk) {
      return Ik.add(kk), () => {
        Ik.delete(kk)
      }
    }

    function wk() {
      (0, Hk.j)(xk.z.Menu, (0, ck.F)() ? 0 : xk.z.Menu)
    }

    function Ek() {
      pk = !1, qk = 0, wk(), yk()
    }

    function Yk(kk) {
      return ik.add(kk), () => {
        ik.delete(kk)
      }
    }

    function Ok(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Mk = !1, kk !== jk && (jk = kk, ek = !1, clearTimeout(Zk), nk = !jk && Rk, jk ? (lk = !1, pk = !1, qk = 0) : uk() && !Rk && (pk = !0), Rk = !1, jk && !uk() && km(), Gm(mk), nk && yk())
    }

    function Kk(kk) {
      Pk = kk
    }

    function bk() {
      return Pk
    }

    function tk(kk) {
      kk !== lk && (lk = kk, kk || yk())
    }

    function Bk() {
      lk = !1
    }

    function Nk() {
      Mk = !1, ek || !0 !== (0, dk.h)() || (ek = !0, clearTimeout(Zk), Zk = setTimeout(Vk, Xk))
    }

    function Wk() {
      return (!Mk || performance.now() - gk > Uk) && (Mk = (0, Jk.O)().lockPointer(), gk = performance.now()), Mk
    }

    function Vk() {
      zk() && Ak() && Wk()
    }

    function zk() {
      return uk() && !jk && !lk && !Pk && !(0, Qk.j)()
    }

    function Ak() {
      return nk && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, dk.e)()
    }

    function yk() {
      uk() ? zk() && !pk && Ak() && Wk() : jk && !Rk && km()
    }

    function Fk() {
      pk ? (0, dk.f)() ? sk() : qk = Ck : yk()
    }

    function fk() {
      qk > 0 && 0 === --qk && sk()
    }

    function rk() {
      qk = 0
    }

    function sk() {
      zk() && !0 === (0, dk.h)() && Wk()
    }

    function km() {
      Rk = !0, (0, Jk.O)().unlockPointer()
    }

    function mm() {
      Mk = !1, nk = !1, ek = !1, clearTimeout(Zk), lk = !1, Pk = !1, pk = !1, qk = 0, Rk = !1;
      const kk = jk;
      jk = !1, kk && Gm(performance.now())
    }

    function Gm(kk) {
      for (const mk of [...ik]) mk(jk, kk);
      hk.l.Ij("pointerLockUpdate", jk)
    }
  },
  42860: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      c: () => Uk,
      f: () => gk,
      g: () => Zk,
      h: () => ek,
      k: () => Mk,
      m: () => dk,
      o: () => nk,
      s: () => jk
    });
    var Qk = Gk(41412);
    const hk = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let ck = null,
      xk = null,
      Hk = null,
      Jk = hk;

    function dk(kk) {
      ck = kk
    }

    function Zk() {
      return ck
    }

    function jk(kk) {
      xk = kk, Jk = null === kk ? hk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk
    }

    function Mk() {
      return xk
    }

    function nk(kk) {
      Hk = kk
    }

    function ek() {
      return Hk
    }

    function Xk() {
      var kk, mk;
      return !0 === (null === (kk = xk) || void 0 === kk || null === (mk = kk.currentViewer) || void 0 === mk ? void 0 : mk.inPlayback)
    }

    function Uk(kk, mk, Gk) {
      let hk = "off";
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? hk = "rec" : mk ? hk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (hk = "clip"), "off" === hk && 0 === Gk ? null : {
        recState: hk,
        recorderMiB: Math.round(Gk / Qk.f)
      }
    }

    function gk() {
      var kk, mk;
      return Uk(null !== (kk = null === (mk = xk) || void 0 === mk ? void 0 : mk.recorder.current) && void 0 !== kk ? kk : null, Jk.busy(), Jk.memoryBytes())
    }
  },
  43975: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Sk,
      C: () => qk,
      F: () => Ck,
      J: () => Uk,
      L: () => Ik,
      O: () => Dk,
      P: () => ek,
      R: () => Ok,
      V: () => lk,
      Z: () => gk,
      b: () => hk,
      bb: () => pk,
      d: () => wk,
      db: () => Rk,
      g: () => ak,
      i: () => uk,
      j: () => nk,
      k: () => Xk,
      o: () => vk,
      q: () => Yk,
      r: () => Lk,
      u: () => Ek,
      v: () => Tk,
      x: () => ik,
      z: () => Pk
    });
    var Qk = Gk(3876);
    const hk = {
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

    function ck(kk, mk) {
      return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => mk(kk))) : kk : Array.from(kk, (kk => mk(kk)))
    }

    function xk(kk) {
      if ("string" !== typeof kk) return kk;
      for (let mk = 0; mk < kk.length; mk++) {
        const Gk = kk.charCodeAt(mk);
        if (Gk >= 55296 && Gk <= 57343) return Jk.decode(Hk.encode(kk))
      }
      return kk
    }
    const Hk = new TextEncoder,
      Jk = new TextDecoder;

    function dk(kk) {
      return kk
    }
    let Zk;

    function jk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [xk(kk.policy), xk(kk.fH)]
    }

    function Mk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [ck(kk.am, dk), ck(kk.IH, dk)]
    }

    function nk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.ej), xk(mk.Xj)];
      var mk
    }

    function ek(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [mk.id, mk.accepted];
      var mk
    }

    function Xk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [mk.Am, xk(mk.ym), mk.Fm, xk(mk.sm), mk.QG, mk.hG, mk.lj, xk(mk.pj), xk(mk.qj)];
      var mk
    }

    function Uk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [ck(mk.TH, dk), mk.vH];
      var mk
    }

    function gk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [ck(mk.Zj, (kk => xk(kk))), xk(mk.jj), mk.Mj];
      var mk
    }

    function lk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [ck(mk.DJ, dk), xk(mk.aJ), xk(mk.wJ), mk.EJ];
      var mk
    }

    function pk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.Vk), xk(mk.zk)];
      var mk
    }

    function qk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.ij)];
      var mk
    }

    function Ck(kk) {
      return xk(kk)
    }

    function Rk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.rH), xk(mk.sH), xk(mk.policy), xk(mk.fH), ck(mk.kJ, (kk => xk(kk)))];
      var mk
    }

    function Pk(kk) {
      return jk(kk)
    }

    function Lk(kk) {
      return jk(kk)
    }

    function ik(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.Yx)];
      var mk
    }

    function Ik(kk) {
      return kk
    }

    function Tk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.ZH), xk(mk.jH)];
      var mk
    }

    function vk(kk) {
      return xk(kk)
    }

    function Sk(kk) {
      return Mk(kk)
    }

    function uk(kk) {
      return Mk(kk)
    }

    function Dk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.nJ)];
      var mk
    }

    function ak(kk) {
      return (Zk ??= (0, Qk.g)().map((kk => kk.name)), Zk).map((mk => {
        return "string" === typeof(Gk = kk[mk]) ? xk(Gk) : ck(Gk, dk);
        var Gk
      }))
    }

    function wk(kk) {
      return xk(kk)
    }

    function Ek(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.YJ), xk(mk.OJ)];
      var mk
    }

    function Yk(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [xk(mk.VH), mk.accepted, mk.zH];
      var mk
    }

    function Ok(kk) {
      return null === (mk = kk) || "object" !== typeof mk ? mk : [mk.RH, mk.PH, mk.iH];
      var mk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);