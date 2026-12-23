export const id = 330;
export const ids = [330];
export const modules = {
  44135: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => CV,
      B: () => SV,
      C: () => mV,
      G: () => NV,
      H: () => EV,
      K: () => ZV,
      O: () => rV,
      R: () => yG,
      T: () => JV,
      X: () => vV,
      _: () => WV,
      ab: () => UV,
      bb: () => QV,
      d: () => iG,
      e: () => bV,
      fb: () => kG,
      g: () => DV,
      hb: () => FG,
      j: () => lG,
      lb: () => uV,
      n: () => PV,
      r: () => HV,
      v: () => xV,
      w: () => nV
    });
    var kV = FV(1909),
      iV = FV(1194),
      lV = FV(27),
      fV = FV(1690),
      KV = FV(4268),
      yV = FV(7735),
      IV = FV(7847),
      dV = FV(1016),
      XV = FV(6453);
    let MV, LV = !1,
      jV = !1,
      RV = !1,
      eV = !1;
    const gV = 1300,
      YV = 3e3;
    let wV = 0,
      oV = !1;
    const OV = new XV.b(FG);
    let tV = !1,
      qV = 0;
    const AV = 2;
    let TV = !1,
      cV = !1,
      pV = !1;
    const aV = new Set,
      BV = new Set;

    function mV() {
      return LV
    }

    function DV() {
      return tV
    }

    function CV() {
      return pV
    }

    function UV() {
      return (0, fV.z)() && !pV
    }

    function JV(VV) {
      let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (VV !== pV) {
        pV = VV;
        for (const VV of [...BV]) VV(pV);
        GV && FG()
      }
    }

    function EV(VV) {
      return BV.add(VV), () => {
        BV.delete(VV)
      }
    }

    function uV() {
      (0, yV.l)(KV.w.Menu, (0, fV.z)() ? 0 : KV.w.Menu)
    }

    function rV() {
      tV = !1, qV = 0, uV(), FG()
    }

    function ZV(VV) {
      return aV.add(VV), () => {
        aV.delete(VV)
      }
    }

    function WV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      jV = !1, VV !== LV && (LV = VV, zV(), RV = !LV && TV, LV ? (xV(), tV = !1, qV = 0) : UV() && !TV && (tV = !0), TV = !1, LV && !UV() && KG(), IG(GV), RV && FG())
    }

    function vV(VV) {
      cV = VV
    }

    function SV() {
      return cV
    }

    function PV() {
      oV = !0
    }

    function HV() {
      oV = !1, OV.start()
    }

    function nV() {
      document.fullscreenElement ? (tV = !1, FG()) : oV = !1
    }

    function xV() {
      oV = !1, OV.cancel()
    }

    function sV() {
      return oV || OV.isPending()
    }

    function NV() {
      jV = !1, eV || !0 !== (0, XV.j)() || (eV = !0, MV = setTimeout(hV, gV))
    }

    function zV() {
      eV = !1, clearTimeout(MV), MV = void 0
    }

    function bV() {
      return (!jV || performance.now() - wV > YV) && (jV = (0, IV.B)().lockPointer(), wV = performance.now()), jV
    }

    function hV() {
      MV = void 0, VG() && GG() && bV()
    }
    async function QV() {
      if ((0, XV.i)()) return;
      const VV = performance.now() + YV;
      for (;
        (jV || sV() || void 0 !== MV) && performance.now() < VV;) await (0, iV.h)()
    }

    function VG() {
      return UV() && !LV && !sV() && !cV && !(0, kV.k)()
    }

    function GG() {
      return ((0, dV.c)(navigator.userAgent) ? Boolean(document.fullscreenElement) : RV) || (0, XV.e)()
    }

    function FG() {
      UV() ? VG() && !tV && GG() && bV() : LV && !TV && KG()
    }

    function kG() {
      tV ? (0, XV.i)() ? fG() : qV = AV : FG()
    }

    function iG() {
      qV > 0 && 0 === --qV && fG()
    }

    function lG() {
      qV = 0
    }

    function fG() {
      VG() && !0 === (0, XV.j)() && bV()
    }

    function KG() {
      TV = !0, (0, IV.B)().unlockPointer()
    }

    function yG() {
      jV = !1, RV = !1, zV(), xV(), cV = !1, tV = !1, qV = 0, TV = !1;
      const VV = LV;
      LV = !1, VV && IG(performance.now())
    }

    function IG(VV) {
      for (const GV of [...aV]) GV(LV, VV);
      lV.i.wX("pointerLockUpdate", LV)
    }
  },
  42815: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV,
      g: () => eV,
      h: () => gV,
      k: () => dV,
      o: () => jV,
      p: () => MV,
      r: () => IV,
      t: () => LV,
      w: () => XV
    });
    var kV = FV(41457);
    const iV = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let lV = null,
      fV = null,
      KV = null,
      yV = iV;

    function IV(VV) {
      lV = VV
    }

    function dV() {
      return lV
    }

    function XV(VV) {
      fV = VV, yV = null === VV ? iV : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV
    }

    function MV() {
      return fV
    }

    function LV(VV) {
      KV = VV
    }

    function jV() {
      return KV
    }

    function RV() {
      var VV, GV;
      return !0 === (null === (VV = fV) || void 0 === VV || null === (GV = VV.currentViewer) || void 0 === GV ? void 0 : GV.inPlayback)
    }

    function eV(VV, GV, FV) {
      let iV = "off";
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.recording) ? iV = "rec" : GV ? iV = "busy" : !0 === (null === VV || void 0 === VV ? void 0 : VV.clipping) && (iV = "clip"), "off" === iV && 0 === FV ? null : {
        recState: iV,
        recorderMiB: Math.round(FV / kV.c)
      }
    }

    function gV() {
      var VV, GV;
      return eV(null !== (VV = null === (GV = fV) || void 0 === GV ? void 0 : GV.recorder.current) && void 0 !== VV ? VV : null, yV.busy(), yV.memoryBytes())
    }
  },
  43954: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => TV,
      D: () => qV,
      H: () => BV,
      L: () => oV,
      M: () => OV,
      P: () => eV,
      R: () => cV,
      V: () => DV,
      W: () => jV,
      _: () => uV,
      ab: () => YV,
      bb: () => gV,
      db: () => wV,
      e: () => iV,
      g: () => UV,
      hb: () => tV,
      i: () => CV,
      l: () => mV,
      m: () => LV,
      n: () => RV,
      p: () => aV,
      s: () => EV,
      v: () => AV,
      y: () => JV,
      z: () => pV
    });
    var kV = FV(3940);
    const iV = {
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

    function lV(VV, GV) {
      return !ArrayBuffer.isView(VV) || VV instanceof DataView ? Array.isArray(VV) ? VV.map((VV => GV(VV))) : VV : Array.from(VV, (VV => GV(VV)))
    }

    function fV(VV) {
      if ("string" !== typeof VV) return VV;
      for (let GV = 0; GV < VV.length; GV++) {
        const FV = VV.charCodeAt(GV);
        if (FV >= 55296 && FV <= 57343) return yV.decode(KV.encode(VV))
      }
      return VV
    }
    const KV = new TextEncoder,
      yV = new TextDecoder;

    function IV(VV) {
      return VV
    }
    let dV;

    function XV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [fV(VV.policy), fV(VV.Bf)]
    }

    function MV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [lV(VV.PG, IV), lV(VV.WK, IV)]
    }

    function LV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Nd), fV(GV.zd)];
      var GV
    }

    function jV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.id, GV.accepted];
      var GV
    }

    function RV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.Cl, fV(GV.Ul), GV.Jl, fV(GV.rl), GV.Sl, GV.Pl, GV.kX, fV(GV.iX), fV(GV.lX)];
      var GV
    }

    function eV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.qf, IV), GV.Af];
      var GV
    }

    function gV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Pf, (VV => fV(VV))), fV(GV.Hf), GV.nf];
      var GV
    }

    function YV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Lf, IV), fV(GV.jf), fV(GV.Rf), GV.ef];
      var GV
    }

    function wV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ii), fV(GV.di)];
      var GV
    }

    function oV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Qd)];
      var GV
    }

    function OV(VV) {
      return fV(VV)
    }

    function tV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.GK), fV(GV.FK), fV(GV.policy), fV(GV.Bf), lV(GV.kK, (VV => fV(VV)))];
      var GV
    }

    function qV(VV) {
      return XV(VV)
    }

    function AV(VV) {
      return XV(VV)
    }

    function TV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ff)];
      var GV
    }

    function cV(VV) {
      return VV
    }

    function pV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.wy), fV(GV.oy)];
      var GV
    }

    function aV(VV) {
      return fV(VV)
    }

    function BV(VV) {
      return MV(VV)
    }

    function mV(VV) {
      return MV(VV)
    }

    function DV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Mf)];
      var GV
    }

    function CV(VV) {
      return (dV ??= (0, kV.d)().map((VV => VV.name)), dV).map((GV => {
        return "string" === typeof(FV = VV[GV]) ? fV(FV) : lV(FV, IV);
        var FV
      }))
    }

    function UV(VV) {
      return fV(VV)
    }

    function JV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.RX), fV(GV.eX)];
      var GV
    }

    function EV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.xK), GV.accepted, GV.sK];
      var GV
    }

    function uV(VV) {
      return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.sf, GV.Nf, GV.zf];
      var GV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);