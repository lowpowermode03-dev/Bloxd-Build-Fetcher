export const id = 331;
export const ids = [331];
export const modules = {
  44082: (II, LI, eI) => {
    eI.d(LI, {
      C: () => ZI,
      E: () => NI,
      F: () => IL,
      G: () => VI,
      H: () => DI,
      J: () => QI,
      N: () => jI,
      P: () => nI,
      T: () => gI,
      W: () => tI,
      Y: () => MI,
      c: () => PI,
      d: () => YI,
      g: () => FI,
      i: () => bI,
      m: () => EI,
      o: () => lI,
      r: () => iI,
      s: () => WI,
      w: () => xI,
      y: () => OI
    });
    var AI = eI(1784),
      XI = eI(29),
      aI = eI(1565),
      KI = eI(4100),
      SI = eI(7548),
      fI = eI(7662),
      GI = eI(6290);
    let uI, yI = !1,
      TI = !1,
      HI = !1,
      vI = !1;
    const cI = 1300,
      JI = 3e3;
    let BI = 0,
      hI = !1,
      pI = !1,
      zI = 0;
    const dI = 2;
    let CI = !1,
      wI = !1,
      mI = !1;
    const UI = new Set,
      sI = new Set;

    function WI() {
      return yI
    }

    function FI() {
      return pI
    }

    function lI() {
      return mI
    }

    function nI() {
      return (0, aI.A)() && !mI
    }

    function DI(II) {
      let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (II !== mI) {
        mI = II;
        for (const II of [...sI]) II(mI);
        LI && tI()
      }
    }

    function OI(II) {
      return sI.add(II), () => {
        sI.delete(II)
      }
    }

    function MI() {
      (0, SI.j)(KI.x.Menu, (0, aI.A)() ? 0 : KI.x.Menu)
    }

    function NI() {
      pI = !1, zI = 0, MI(), tI()
    }

    function ZI(II) {
      return UI.add(II), () => {
        UI.delete(II)
      }
    }

    function jI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      TI = !1, II !== yI && (yI = II, vI = !1, clearTimeout(uI), HI = !yI && CI, yI ? (hI = !1, pI = !1, zI = 0) : nI() && !CI && (pI = !0), CI = !1, yI && !nI() && oI(), LL(LI), HI && tI())
    }

    function QI(II) {
      wI = II
    }

    function iI() {
      return wI
    }

    function VI(II) {
      II !== hI && (hI = II, II || tI())
    }

    function EI() {
      hI = !1
    }

    function xI() {
      TI = !1, vI || !0 !== (0, GI.f)() || (vI = !0, clearTimeout(uI), uI = setTimeout(rI, cI))
    }

    function YI() {
      return (!TI || performance.now() - BI > JI) && (TI = (0, fI.L)().lockPointer(), BI = performance.now()), TI
    }

    function rI() {
      RI() && qI() && YI()
    }

    function RI() {
      return nI() && !yI && !hI && !wI && !(0, AI.j)()
    }

    function qI() {
      return HI && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, GI.c)()
    }

    function tI() {
      nI() ? RI() && !pI && qI() && YI() : yI && !CI && oI()
    }

    function gI() {
      pI ? (0, GI.d)() ? kI() : zI = dI : tI()
    }

    function PI() {
      zI > 0 && 0 === --zI && kI()
    }

    function bI() {
      zI = 0
    }

    function kI() {
      RI() && !0 === (0, GI.f)() && YI()
    }

    function oI() {
      CI = !0, (0, fI.L)().unlockPointer()
    }

    function IL() {
      TI = !1, HI = !1, vI = !1, clearTimeout(uI), hI = !1, wI = !1, pI = !1, zI = 0, CI = !1;
      const II = yI;
      yI = !1, II && LL(performance.now())
    }

    function LL(II) {
      for (const LI of [...UI]) LI(yI, II);
      XI.i.zy("pointerLockUpdate", yI)
    }
  },
  42845: (II, LI, eI) => {
    eI.d(LI, {
      c: () => cI,
      d: () => JI,
      f: () => BI,
      j: () => uI,
      m: () => vI,
      o: () => TI,
      q: () => GI,
      s: () => HI,
      u: () => yI
    });
    var AI = eI(41442);
    const XI = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let aI = null,
      KI = null,
      SI = null,
      fI = XI;

    function GI(II) {
      aI = II
    }

    function uI() {
      return aI
    }

    function yI(II) {
      KI = II, fI = null === II ? XI : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI
    }

    function TI() {
      return KI
    }

    function HI(II) {
      SI = II
    }

    function vI() {
      return SI
    }

    function cI() {
      var II, LI;
      return !0 === (null === (II = KI) || void 0 === II || null === (LI = II.currentViewer) || void 0 === LI ? void 0 : LI.inPlayback)
    }

    function JI(II, LI, eI) {
      let XI = "off";
      return !0 === (null === II || void 0 === II ? void 0 : II.recording) ? XI = "rec" : LI ? XI = "busy" : !0 === (null === II || void 0 === II ? void 0 : II.clipping) && (XI = "clip"), "off" === XI && 0 === eI ? null : {
        recState: XI,
        recorderMiB: Math.round(eI / AI.g)
      }
    }

    function BI() {
      var II, LI;
      return JI(null !== (II = null === (LI = KI) || void 0 === LI ? void 0 : LI.recorder.current) && void 0 !== II ? II : null, fI.busy(), fI.memoryBytes())
    }
  },
  43901: (II, LI, eI) => {
    eI.d(LI, {
      $: () => vI,
      A: () => mI,
      E: () => NI,
      F: () => WI,
      I: () => UI,
      L: () => wI,
      N: () => lI,
      Q: () => zI,
      S: () => dI,
      T: () => JI,
      W: () => sI,
      Z: () => DI,
      bb: () => jI,
      e: () => XI,
      eb: () => hI,
      fb: () => BI,
      i: () => MI,
      ib: () => pI,
      j: () => OI,
      l: () => nI,
      mb: () => CI,
      p: () => HI,
      t: () => cI,
      v: () => FI,
      y: () => ZI
    });
    var AI = eI(3805);
    const XI = {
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

    function aI(II, LI) {
      return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => LI(II))) : II : Array.from(II, (II => LI(II)))
    }

    function KI(II) {
      if ("string" !== typeof II) return II;
      for (let LI = 0; LI < II.length; LI++) {
        const eI = II.charCodeAt(LI);
        if (eI >= 55296 && eI <= 57343) return fI.decode(SI.encode(II))
      }
      return II
    }
    const SI = new TextEncoder,
      fI = new TextDecoder;

    function GI(II) {
      return II
    }
    let uI;

    function yI(II) {
      return null === II || "object" !== typeof II ? II : [KI(II.policy), KI(II.MS)]
    }

    function TI(II) {
      return null === II || "object" !== typeof II ? II : [aI(II.nL, GI), aI(II.fS, GI)]
    }

    function HI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.Xy), KI(LI.Ky)];
      var LI
    }

    function vI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [LI.id, LI.accepted];
      var LI
    }

    function cI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [LI.rL, KI(LI.RL), LI.qL, KI(LI.PL), LI.Ie, LI.Le, LI.uy, KI(LI.yy), KI(LI.Ty)];
      var LI
    }

    function JI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.GS, GI), LI.uS];
      var LI
    }

    function BI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.Iy, (II => KI(II))), KI(LI.Ly), LI.ey];
      var LI
    }

    function hI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.zf, GI), KI(LI.df), KI(LI.Cf), LI.wf];
      var LI
    }

    function pI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.rI), KI(LI.RI)];
      var LI
    }

    function zI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.py)];
      var LI
    }

    function dI(II) {
      return KI(II)
    }

    function CI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.NS), KI(LI.ZS), KI(LI.policy), KI(LI.MS), aI(LI.jS, (II => KI(II)))];
      var LI
    }

    function wI(II) {
      return yI(II)
    }

    function mI(II) {
      return yI(II)
    }

    function UI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.zK)];
      var LI
    }

    function sI(II) {
      return II
    }

    function WI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.rK), KI(LI.RK)];
      var LI
    }

    function FI(II) {
      return KI(II)
    }

    function lI(II) {
      return TI(II)
    }

    function nI(II) {
      return TI(II)
    }

    function DI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.oS)];
      var LI
    }

    function OI(II) {
      return (uI ??= (0, AI.e)().map((II => II.name)), uI).map((LI => {
        return "string" === typeof(eI = II[LI]) ? KI(eI) : aI(eI, GI);
        var eI
      }))
    }

    function MI(II) {
      return KI(II)
    }

    function NI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.mf), KI(LI.Uf)];
      var LI
    }

    function ZI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.FS), LI.accepted, LI.lS];
      var LI
    }

    function jI(II) {
      return null === (LI = II) || "object" !== typeof LI ? LI : [LI.aS, LI.KS, LI.SS];
      var LI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);