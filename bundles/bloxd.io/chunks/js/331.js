export const id = 331;
export const ids = [331];
export const modules = {
  44224: (FF, LF, yF) => {
    yF.d(LF, {
      $: () => YF,
      B: () => IF,
      E: () => KF,
      I: () => WF,
      M: () => FL,
      O: () => zF,
      Q: () => nF,
      T: () => mF,
      X: () => cF,
      Y: () => PF,
      ab: () => jF,
      bb: () => DF,
      e: () => xF,
      i: () => sF,
      k: () => XF,
      l: () => TF,
      m: () => BF,
      q: () => kF,
      u: () => hF,
      x: () => tF,
      z: () => oF
    });
    var EF = yF(1842),
      VF = yF(22),
      UF = yF(1591),
      ZF = yF(4195),
      pF = yF(7639),
      uF = yF(7739),
      HF = yF(6423);
    let NF, rF = !1,
      AF = !1,
      CF = !1,
      JF = !1;
    const GF = 1300,
      eF = 3e3;
    let bF = 0,
      vF = !1,
      QF = !1,
      MF = 0;
    const wF = 2;
    let aF = !1,
      RF = !1,
      qF = !1;
    const gF = new Set,
      fF = new Set;

    function tF() {
      return rF
    }

    function XF() {
      return QF
    }

    function kF() {
      return qF
    }

    function PF() {
      return (0, UF.B)() && !qF
    }

    function nF(FF) {
      let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (FF !== qF) {
        qF = FF;
        for (const FF of [...fF]) FF(qF);
        LF && jF()
      }
    }

    function IF(FF) {
      return fF.add(FF), () => {
        fF.delete(FF)
      }
    }

    function DF() {
      (0, pF.e)(ZF.s.Menu, (0, UF.B)() ? 0 : ZF.s.Menu)
    }

    function WF() {
      QF = !1, MF = 0, DF(), jF()
    }

    function KF(FF) {
      return gF.add(FF), () => {
        gF.delete(FF)
      }
    }

    function cF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      AF = !1, FF !== rF && (rF = FF, JF = !1, clearTimeout(NF), CF = !rF && aF, rF ? (vF = !1, QF = !1, MF = 0) : PF() && !aF && (QF = !0), aF = !1, rF && !PF() && dF(), LL(LF), CF && jF())
    }

    function mF(FF) {
      RF = FF
    }

    function hF() {
      return RF
    }

    function zF(FF) {
      FF !== vF && (vF = FF, FF || jF())
    }

    function BF() {
      vF = !1
    }

    function oF() {
      AF = !1, JF || !0 !== (0, HF.f)() || (JF = !0, clearTimeout(NF), NF = setTimeout(SF, GF))
    }

    function sF() {
      return (!AF || performance.now() - bF > eF) && (AF = (0, uF.N)().lockPointer(), bF = performance.now()), AF
    }

    function SF() {
      lF() && OF() && sF()
    }

    function lF() {
      return PF() && !rF && !vF && !RF && !(0, EF.m)()
    }

    function OF() {
      return CF && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, HF.d)()
    }

    function jF() {
      PF() ? lF() && !QF && OF() && sF() : rF && !aF && dF()
    }

    function YF() {
      QF ? (0, HF.e)() ? iF() : MF = wF : jF()
    }

    function xF() {
      MF > 0 && 0 === --MF && iF()
    }

    function TF() {
      MF = 0
    }

    function iF() {
      lF() && !0 === (0, HF.f)() && sF()
    }

    function dF() {
      aF = !0, (0, uF.N)().unlockPointer()
    }

    function FL() {
      AF = !1, CF = !1, JF = !1, clearTimeout(NF), vF = !1, RF = !1, QF = !1, MF = 0, aF = !1;
      const FF = rF;
      rF = !1, FF && LL(performance.now())
    }

    function LL(FF) {
      for (const LF of [...gF]) LF(rF, FF);
      VF.j.Hr("pointerLockUpdate", rF)
    }
  },
  42962: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF,
      f: () => eF,
      j: () => bF,
      k: () => NF,
      n: () => JF,
      p: () => AF,
      t: () => HF,
      u: () => CF,
      x: () => rF
    });
    var EF = yF(41556);
    const VF = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let UF = null,
      ZF = null,
      pF = null,
      uF = VF;

    function HF(FF) {
      UF = FF
    }

    function NF() {
      return UF
    }

    function rF(FF) {
      ZF = FF, uF = null === FF ? VF : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF
    }

    function AF() {
      return ZF
    }

    function CF(FF) {
      pF = FF
    }

    function JF() {
      return pF
    }

    function GF() {
      var FF, LF;
      return !0 === (null === (FF = ZF) || void 0 === FF || null === (LF = FF.currentViewer) || void 0 === LF ? void 0 : LF.inPlayback)
    }

    function eF(FF, LF, yF) {
      let VF = "off";
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.recording) ? VF = "rec" : LF ? VF = "busy" : !0 === (null === FF || void 0 === FF ? void 0 : FF.clipping) && (VF = "clip"), "off" === VF && 0 === yF ? null : {
        recState: VF,
        recorderMiB: Math.round(yF / EF.c)
      }
    }

    function bF() {
      var FF, LF;
      return eF(null !== (FF = null === (LF = ZF) || void 0 === LF ? void 0 : LF.recorder.current) && void 0 !== FF ? FF : null, uF.busy(), uF.memoryBytes())
    }
  },
  44061: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => WF,
      E: () => tF,
      G: () => gF,
      I: () => RF,
      L: () => kF,
      N: () => MF,
      O: () => wF,
      S: () => eF,
      V: () => fF,
      X: () => nF,
      Y: () => JF,
      Z: () => cF,
      _: () => vF,
      ab: () => bF,
      cb: () => QF,
      d: () => VF,
      db: () => aF,
      f: () => DF,
      i: () => IF,
      m: () => PF,
      q: () => CF,
      r: () => GF,
      u: () => XF,
      x: () => KF,
      z: () => qF
    });
    var EF = yF(3860);
    const VF = {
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

    function UF(FF, LF) {
      return !ArrayBuffer.isView(FF) || FF instanceof DataView ? Array.isArray(FF) ? FF.map((FF => LF(FF))) : FF : Array.from(FF, (FF => LF(FF)))
    }

    function ZF(FF) {
      if ("string" !== typeof FF) return FF;
      for (let LF = 0; LF < FF.length; LF++) {
        const yF = FF.charCodeAt(LF);
        if (yF >= 55296 && yF <= 57343) return uF.decode(pF.encode(FF))
      }
      return FF
    }
    const pF = new TextEncoder,
      uF = new TextDecoder;

    function HF(FF) {
      return FF
    }
    let NF;

    function rF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [ZF(FF.policy), ZF(FF.kp)]
    }

    function AF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [UF(FF.kL, HF), UF(FF.Zp, HF)]
    }

    function CF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.xN), ZF(LF.TN)];
      var LF
    }

    function JF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [LF.id, LF.accepted];
      var LF
    }

    function GF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [LF.sL, ZF(LF.lL), LF.OL, ZF(LF.xL), LF.Fy, LF.Ly, LF.Fr, ZF(LF.Lr), ZF(LF.yr)];
      var LF
    }

    function eF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [UF(LF.pp, HF), LF.Hp];
      var LF
    }

    function bF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [UF(LF.lN, (FF => ZF(FF))), ZF(LF.ON), LF.jN];
      var LF
    }

    function vF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [UF(LF.Gu, HF), ZF(LF.eu), ZF(LF.bu), LF.vu];
      var LF
    }

    function QF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.SF), ZF(LF.lF)];
      var LF
    }

    function MF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.ur)];
      var LF
    }

    function wF(FF) {
      return ZF(FF)
    }

    function aF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.Pp), ZF(LF.np), ZF(LF.policy), ZF(LF.kp), UF(LF.Ip, (FF => ZF(FF)))];
      var LF
    }

    function RF(FF) {
      return rF(FF)
    }

    function qF(FF) {
      return rF(FF)
    }

    function gF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.wZ)];
      var LF
    }

    function fF(FF) {
      return FF
    }

    function tF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.SZ), ZF(LF.lZ)];
      var LF
    }

    function XF(FF) {
      return ZF(FF)
    }

    function kF(FF) {
      return AF(FF)
    }

    function PF(FF) {
      return AF(FF)
    }

    function nF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.jp)];
      var LF
    }

    function IF(FF) {
      return (NF ??= (0, EF.f)().map((FF => FF.name)), NF).map((LF => {
        return "string" === typeof(yF = FF[LF]) ? ZF(yF) : UF(yF, HF);
        var yF
      }))
    }

    function DF(FF) {
      return ZF(FF)
    }

    function WF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.Qu), ZF(LF.Mu)];
      var LF
    }

    function KF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [ZF(LF.qp), LF.accepted, LF.gp];
      var LF
    }

    function cF(FF) {
      return null === (LF = FF) || "object" !== typeof LF ? LF : [LF.Ep, LF.Vp, LF.Up];
      var LF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);