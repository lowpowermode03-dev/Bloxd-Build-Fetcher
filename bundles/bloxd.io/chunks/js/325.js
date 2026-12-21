export const id = 325;
export const ids = [325];
export const modules = {
  43704: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => KE,
      C: () => tE,
      F: () => FE,
      I: () => RE,
      K: () => xE,
      N: () => WE,
      O: () => sE,
      R: () => kE,
      S: () => YE,
      W: () => fE,
      d: () => rE,
      g: () => GE,
      k: () => SE,
      l: () => ZE,
      o: () => iE,
      q: () => NE,
      t: () => QE,
      x: () => wE,
      y: () => BE,
      z: () => gE
    });
    var uE = XE(1912),
      OE = XE(33),
      pE = XE(1649),
      lE = XE(4218),
      UE = XE(7710),
      DE = XE(7832),
      qE = XE(6485);
    let CE, IE = !1,
      cE = !1,
      LE = !1,
      ME = !1;
    const eE = 1300,
      AE = 3e3;
    let PE = 0,
      oE = !1,
      JE = !1,
      TE = 0;
    const yE = 2;
    let bE = !1,
      HE = !1,
      hE = !1;
    const jE = new Set,
      zE = new Set;

    function QE() {
      return IE
    }

    function SE() {
      return JE
    }

    function iE() {
      return hE
    }

    function sE() {
      return (0, pE.u)() && !hE
    }

    function RE(EE) {
      let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (EE !== hE) {
        hE = EE;
        for (const EE of [...zE]) EE(hE);
        mE && YE()
      }
    }

    function BE(EE) {
      return zE.add(EE), () => {
        zE.delete(EE)
      }
    }

    function fE() {
      (0, UE.j)(lE.A.Menu, (0, pE.u)() ? 0 : lE.A.Menu)
    }

    function KE() {
      JE = !1, TE = 0, fE(), YE()
    }

    function gE(EE) {
      return jE.add(EE), () => {
        jE.delete(EE)
      }
    }

    function WE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      cE = !1, EE !== IE && (IE = EE, ME = !1, clearTimeout(CE), LE = !IE && bE, IE ? (oE = !1, JE = !1, TE = 0) : sE() && !bE && (JE = !0), bE = !1, IE && !sE() && aE(), Em(mE), LE && YE())
    }

    function xE(EE) {
      HE = EE
    }

    function NE() {
      return HE
    }

    function FE(EE) {
      EE !== oE && (oE = EE, EE || YE())
    }

    function wE() {
      cE = !1, ME || !0 !== (0, qE.h)() || (ME = !0, clearTimeout(CE), CE = setTimeout(vE, eE))
    }

    function GE() {
      return (!cE || performance.now() - PE > AE) && (cE = (0, DE.H)().lockPointer(), PE = performance.now()), cE
    }

    function vE() {
      nE() && VE() && GE()
    }

    function nE() {
      return sE() && !IE && !oE && !HE && !(0, uE.k)()
    }

    function VE() {
      return LE && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, qE.c)()
    }

    function YE() {
      sE() ? nE() && !JE && VE() && GE() : IE && !bE && aE()
    }

    function kE() {
      JE ? (0, qE.g)() ? dE() : TE = yE : YE()
    }

    function rE() {
      TE > 0 && 0 === --TE && dE()
    }

    function ZE() {
      TE = 0
    }

    function dE() {
      nE() && !0 === (0, qE.h)() && GE()
    }

    function aE() {
      bE = !0, (0, DE.H)().unlockPointer()
    }

    function tE() {
      cE = !1, LE = !1, ME = !1, clearTimeout(CE), oE = !1, HE = !1, JE = !1, TE = 0, bE = !1;
      const EE = IE;
      IE = !1, EE && Em(performance.now())
    }

    function Em(EE) {
      for (const mE of [...jE]) mE(IE, EE);
      OE.n.DI("pointerLockUpdate", IE)
    }
  },
  42423: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      c: () => AE,
      e: () => PE,
      f: () => CE,
      i: () => ME,
      m: () => cE,
      n: () => qE,
      p: () => LE,
      r: () => IE
    });
    var uE = XE(41090);
    const OE = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let pE = null,
      lE = null,
      UE = null,
      DE = OE;

    function qE(EE) {
      pE = EE
    }

    function CE() {
      return pE
    }

    function IE(EE) {
      lE = EE, DE = null === EE ? OE : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE
    }

    function cE() {
      return lE
    }

    function LE(EE) {
      UE = EE
    }

    function ME() {
      return UE
    }

    function eE() {
      var EE, mE;
      return !0 === (null === (EE = lE) || void 0 === EE || null === (mE = EE.currentViewer) || void 0 === mE ? void 0 : mE.inPlayback)
    }

    function AE(EE, mE, XE) {
      let OE = "off";
      return !0 === (null === EE || void 0 === EE ? void 0 : EE.recording) ? OE = "rec" : mE ? OE = "busy" : !0 === (null === EE || void 0 === EE ? void 0 : EE.clipping) && (OE = "clip"), "off" === OE && 0 === XE ? null : {
        recState: OE,
        recorderMiB: Math.round(XE / uE.f)
      }
    }

    function PE() {
      var EE, mE;
      return AE(null !== (EE = null === (mE = lE) || void 0 === mE ? void 0 : mE.recorder.current) && void 0 !== EE ? EE : null, DE.busy(), DE.memoryBytes())
    }
  },
  43536: (EE, mE, XE) => {
    XE.d(mE, {
      $: () => RE,
      B: () => KE,
      E: () => QE,
      I: () => jE,
      M: () => HE,
      N: () => iE,
      R: () => TE,
      U: () => yE,
      X: () => AE,
      _: () => zE,
      d: () => OE,
      db: () => ME,
      g: () => fE,
      h: () => BE,
      hb: () => WE,
      k: () => sE,
      lb: () => oE,
      nb: () => PE,
      o: () => LE,
      p: () => eE,
      rb: () => JE,
      t: () => SE,
      tb: () => bE,
      w: () => gE,
      x: () => hE
    });
    var uE = XE(3893);
    const OE = {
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

    function pE(EE, mE) {
      return !ArrayBuffer.isView(EE) || EE instanceof DataView ? Array.isArray(EE) ? EE.map((EE => mE(EE))) : EE : Array.from(EE, (EE => mE(EE)))
    }

    function lE(EE) {
      if ("string" !== typeof EE) return EE;
      for (let mE = 0; mE < EE.length; mE++) {
        const XE = EE.charCodeAt(mE);
        if (XE >= 55296 && XE <= 57343) return DE.decode(UE.encode(EE))
      }
      return EE
    }
    const UE = new TextEncoder,
      DE = new TextDecoder;

    function qE(EE) {
      return EE
    }
    let CE;

    function IE(EE) {
      return null === EE || "object" !== typeof EE ? EE : [lE(EE.policy), lE(EE.dD)]
    }

    function cE(EE) {
      return null === EE || "object" !== typeof EE ? EE : [pE(EE.Km, qE), pE(EE.yD, qE)]
    }

    function LE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.iD), lE(mE.sD)];
      var mE
    }

    function ME(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.id, mE.accepted];
      var mE
    }

    function eE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.qE, lE(mE.CE), mE.IE, lE(mE.ME), mE.oE, mE.JE, mE.jC, lE(mE.zC), lE(mE.QC)];
      var mE
    }

    function AE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.JD, qE), mE.TD];
      var mE
    }

    function PE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.AD, (EE => lE(EE))), lE(mE.PD), mE.oD];
      var mE
    }

    function oE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [pE(mE.aC, qE), lE(mE.tC), lE(mE.EI), mE.mI];
      var mE
    }

    function JE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.Vm), lE(mE.Ym)];
      var mE
    }

    function TE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.WC)];
      var mE
    }

    function yE(EE) {
      return lE(EE)
    }

    function bE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.rD), lE(mE.ZD), lE(mE.policy), lE(mE.dD), pE(mE.aD, (EE => lE(EE)))];
      var mE
    }

    function HE(EE) {
      return IE(EE)
    }

    function hE(EE) {
      return IE(EE)
    }

    function jE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.bC)];
      var mE
    }

    function zE(EE) {
      return EE
    }

    function QE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.Cl), lE(mE.Il)];
      var mE
    }

    function SE(EE) {
      return lE(EE)
    }

    function iE(EE) {
      return cE(EE)
    }

    function sE(EE) {
      return cE(EE)
    }

    function RE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.YC)];
      var mE
    }

    function BE(EE) {
      return (CE ??= (0, uE.f)().map((EE => EE.name)), CE).map((mE => {
        return "string" === typeof(XE = EE[mE]) ? lE(XE) : pE(XE, qE);
        var XE
      }))
    }

    function fE(EE) {
      return lE(EE)
    }

    function KE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.mq), lE(mE.Xq)];
      var mE
    }

    function gE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [lE(mE.mC), mE.accepted, mE.XC];
      var mE
    }

    function WE(EE) {
      return null === (mE = EE) || "object" !== typeof mE ? mE : [mE.fC, mE.KC, mE.gC];
      var mE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);