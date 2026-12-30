export const id = 5;
export const ids = [5];
export const modules = {
  46119: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_webgl_bg.4f540e4c31712f57c7fe.wasm"
  },
  46110: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      bloxdWasmWebgl: () => OE
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      KC: () => mD,
      TY: () => kD,
      Renderer: () => TD,
      Oy: () => ZE,
      FD: () => vD,
      default: () => gE,
      uL: () => nD,
      YDD: () => sD,
      initSync: () => pE,
      HD: () => ID,
      EY: () => uD,
      UDD: () => yD,
      DW: () => SD,
      pL: () => CD,
      DS: () => FD,
      aS: () => jD,
      cS: () => VD,
      mS: () => eD,
      kS: () => bD,
      TS: () => WD,
      vS: () => wD,
      FY: () => MD,
      zC: () => AD,
      nS: () => PD,
      VY: () => ND,
      pDD: () => GD,
      bY: () => tD,
      gDD: () => KD,
      rY: () => HD,
      JY: () => QD,
      RY: () => rD,
      fY: () => qD,
      pY: () => BD,
      YL: () => JD,
      dL: () => RD,
      ZY: () => XD,
      IU: () => oD,
      PU: () => LD,
      Nx: () => xD,
      sS: () => iD,
      uS: () => zD,
      KU: () => fD
    });
    class mD {
      __destroy_into_raw() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, dD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== gD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        hE.x03X(DD, 0)
      }
      static Cx() {
        return hE.lnfB() >>> 0
      }
      rU() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.XjZb(this.__wbg_ptr)
      }
      hU() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.UnB1(this.__wbg_ptr) >>> 0
      }
      pU(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.puWb(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      Dp(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.dbu9(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      kp() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.v4S1(this.__wbg_ptr) >>> 0
      }
      Cp(DD, ED, aD, cD, mD, kD, TD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.ZRZt(this.__wbg_ptr, DD, ED, aD, cD, mD, kD, TD)
      }
      Qp(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.e1oP(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      Bp() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.IDSc(this.__wbg_ptr) >>> 0
      }
      sZ() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.Cbhz(this.__wbg_ptr) >>> 0
      }
      bZ() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.oCyZ(this.__wbg_ptr) >>> 0
      }
      craft(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.pOIC(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      wZ(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.tg61(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      HZ() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.xK3v(this.__wbg_ptr) >>> 0
      }
      W8(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.nVDh(this.__wbg_ptr, DD) >>> 0
      }
      K8(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.d257(this.__wbg_ptr, DD, ED, aD, cD, mD, kD) >>> 0
      }
      I9() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.jwdo(this.__wbg_ptr) >>> 0
      }
      G9() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.ggAj(this.__wbg_ptr) >>> 0
      }
      K9(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.gxOx(this.__wbg_ptr, DD) >>> 0
      }
      W4(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.kjBB(this.__wbg_ptr, DD) >>> 0
      }
      K4(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.OORP(this.__wbg_ptr, DD) >>> 0
      }
      O4(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.wFZS(this.__wbg_ptr, DD) >>> 0
      }
      I6(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.JWKc(this.__wbg_ptr, DD) >>> 0
      }
      w6() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.OysI(this.__wbg_ptr);
        var ED = sE(DD[0], DD[1]).slice();
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      frame(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.SfHq(this.__wbg_ptr, DD, ED, aD, cD, mD, kD) >>> 0
      }
      f6(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return 0 !== hE.dUAj(this.__wbg_ptr, DD)
      }
      xC() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.B5QO(this.__wbg_ptr) >>> 0
      }
      I5(DD, ED) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.zbo3(this.__wbg_ptr, DD, ED) >>> 0
      }
      o5(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.c74y(this.__wbg_ptr, DD) >>> 0
      }
      R0() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.Whsk(this.__wbg_ptr) >>> 0
      }
      E_() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.kaK1(this.__wbg_ptr) >>> 0
      }
      AC() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.eAyG(this.__wbg_ptr) >>> 0
      }
      m_(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.nNwy(this.__wbg_ptr, DD, ED, aD, cD, mD) >>> 0
      }
      k_(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.btNb(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      T_(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.dZdH(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      v_(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.YHp0(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      n_(DD, ED) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.F4M2(this.__wbg_ptr, DD, ED) >>> 0
      }
      y_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.m4do(this.__wbg_ptr, DD) >>> 0
      }
      DH() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.xIzI(this.__wbg_ptr) >>> 0
      }
      S_() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.a9Fm(this.__wbg_ptr) >>> 0
      }
      rC() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.BDoU(this.__wbg_ptr) >>> 0
      }
      F_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.ygs3(this.__wbg_ptr, DD) >>> 0
      }
      j_() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.Jja8(this.__wbg_ptr) >>> 0
      }
      e_() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.TziV(this.__wbg_ptr) >>> 0
      }
      constructor(DD, ED) {
        const aD = hE.vPso(DD, ED);
        return this.__wbg_ptr = aD, this.__wbg_generation = gD, dD.register(this, this.__wbg_ptr, this), this
      }
      b_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.dZZr(this.__wbg_ptr, DD) >>> 0
      }
      dC() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.kFic(this.__wbg_ptr) >>> 0
      }
      M_(DD, ED) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.lYfe(this.__wbg_ptr, DD, ED) >>> 0
      }
      N_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.fuwe(this.__wbg_ptr, DD) >>> 0
      }
      Q_(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.hmc3(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      P_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.a42k(this.__wbg_ptr, DD) >>> 0
      }
      r_() {
        this.__wbg_generation !== gD && OD("KC"), hE.Sz2n(this.__wbg_ptr)
      }
      q_() {
        this.__wbg_generation !== gD && OD("KC"), hE.lnt9(this.__wbg_ptr)
      }
      QC(DD, ED) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.eofH(this.__wbg_ptr, DD, ED) >>> 0
      }
      B_(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.YwcD(this.__wbg_ptr, DD)
      }
      J_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.NlEx(this.__wbg_ptr, DD)
      }
      R_() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.gTrS(this.__wbg_ptr) >>> 0
      }
      RC() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.KcDl(this.__wbg_ptr) >>> 0
      }
      L_() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.ajm0(this.__wbg_ptr) >>> 0
      }
      VZ(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.MVEL(this.__wbg_ptr, DD) >>> 0
      }
      x_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.crYP(this.__wbg_ptr, DD) >>> 0
      }
      i_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.u5Qd(this.__wbg_ptr, DD) >>> 0
      }
      f_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.bxuA(this.__wbg_ptr, DD) >>> 0
      }
      salvage(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.ydL2(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      l_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.xdJ7(this.__wbg_ptr, DD) >>> 0
      }
      h_() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.B2IU(this.__wbg_ptr) >>> 0
      }
      Y_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.H8z0(this.__wbg_ptr, DD) >>> 0
      }
      JC(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.oGcm(this.__wbg_ptr, DD)
      }
      U_(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.ldZA(this.__wbg_ptr, DD)
      }
      p_(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return 0 !== hE.Tk0O(this.__wbg_ptr, aE(DD))
      }
      Y1(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.XclT(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      iL(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        const cD = XE(DD, hE.HZ7I, hE.puTy),
          mD = YE,
          kD = qE(ED, hE.HZ7I),
          TD = YE,
          vD = JE(aD, hE.HZ7I),
          nD = YE;
        return 0 !== hE.ThrN(this.__wbg_ptr, cD, mD, kD, TD, vD, nD)
      }
      Z2(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.GVVc(this.__wbg_ptr, DD)
      }
      N7(DD, ED) {
        this.__wbg_generation !== gD && OD("KC");
        return 0 !== hE.QvJ3(this.__wbg_ptr, DD, ED)
      }
      I3(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.iHQy(this.__wbg_ptr, DD) >>> 0
      }
      qC(DD, ED) {
        this.__wbg_generation !== gD && OD("KC"), hE.PlfK(this.__wbg_ptr, DD, ED)
      }
      H6(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.fBcz(this.__wbg_ptr, aE(DD))
      }
      K3(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.P6qc(this.__wbg_ptr, DD)
      }
      DDD(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.QN8Q(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      EDD(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.YRSO(this.__wbg_ptr, DD) >>> 0
      }
      aDD(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.iRth(this.__wbg_ptr, DD)
      }
      Ix(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.md9X(this.__wbg_ptr, DD)
      }
      cDD(DD) {
        this.__wbg_generation !== gD && OD("KC"), cE(DD, TD), DD.__wbg_generation !== gD && OD("Renderer");
        var ED = DD.__destroy_into_raw();
        hE.tdj9(this.__wbg_ptr, ED)
      }
      kDD(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== gD && OD("KC");
        var TD = HE(DD) ? 0 : rE(DD, hE.HZ7I),
          vD = YE;
        const nD = BE(ED, hE.HZ7I),
          sD = YE,
          ID = RE(aD, hE.HZ7I),
          uD = YE,
          yD = qE(cD, hE.HZ7I),
          SD = YE;
        return 0 !== hE.l9g8(this.__wbg_ptr, TD, vD, nD, sD, ID, uD, yD, SD, mD, kD)
      }
      hK(DD, ED) {
        this.__wbg_generation !== gD && OD("KC");
        return 0 !== hE.frE2(this.__wbg_ptr, DD, ED)
      }
      TDD(DD) {
        this.__wbg_generation !== gD && OD("KC"), hE.u35W(this.__wbg_ptr, !HE(DD), HE(DD) ? 0 : DD)
      }
      vDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== gD && OD("KC");
        var kD = HE(mD) ? 0 : BE(mD, hE.HZ7I),
          TD = YE;
        hE.Tzop(this.__wbg_ptr, DD, ED, aD, cD, kD, TD)
      }
      nDD(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("KC");
        const mD = RE(DD, hE.HZ7I),
          kD = YE,
          TD = qE(ED, hE.HZ7I),
          vD = YE,
          nD = RE(aD, hE.HZ7I),
          sD = YE;
        return 0 !== hE.gAgK(this.__wbg_ptr, mD, kD, TD, vD, nD, sD, HE(cD) ? 0 : aE(cD))
      }
      IDD(DD) {
        this.__wbg_generation !== gD && OD("KC");
        const ED = XE(DD, hE.HZ7I, hE.puTy),
          aD = YE;
        return 0 !== hE.fPwH(this.__wbg_ptr, ED, aD)
      }
      uDD() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.jODz(this.__wbg_ptr);
        return DD === Number.MAX_SAFE_INTEGER ? void 0 : DD
      }
      yDD(DD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.Dr6L(this.__wbg_ptr, DD) >>> 0
      }
      Kx() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.kuCO(this.__wbg_ptr) >>> 0
      }
      SDD() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.jmkA(this.__wbg_ptr);
        var ED = sE(DD[0], DD[1]).slice();
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      CDD() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.V49R(this.__wbg_ptr);
        return 16777215 === DD ? void 0 : 0 !== DD
      }
      BC(DD) {
        this.__wbg_generation !== gD && OD("KC");
        const ED = hE.F6by(this.__wbg_ptr, DD);
        var aD = TE(ED[0], ED[1]).slice();
        return hE.icln(ED[0], 8 * ED[1], 8), aD
      }
      FDD() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.BRS8(this.__wbg_ptr);
        var ED = nE(DD[0], DD[1]);
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      YV() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.o187(this.__wbg_ptr);
        var ED = sE(DD[0], DD[1]).slice();
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      jDD() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.ISue(this.__wbg_ptr);
        var ED = nE(DD[0], DD[1]);
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      VDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== gD && OD("KC");
        return hE.fs8x(this.__wbg_ptr, DD, ED, aD, cD, mD) >>> 0
      }
      eDD() {
        this.__wbg_generation !== gD && OD("KC");
        const DD = hE.RT1N(this.__wbg_ptr);
        var ED = nE(DD[0], DD[1]);
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      u6(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("KC");
        const cD = qE(DD, hE.HZ7I),
          mD = YE;
        hE.c1fr(this.__wbg_ptr, cD, mD, ED, HE(aD) ? 16777215 : aD ? 1 : 0)
      }
      bDD() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.PnA3(this.__wbg_ptr) >>> 0
      }
      WDD() {
        this.__wbg_generation !== gD && OD("KC");
        return hE.BBJW(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (mD.prototype[Symbol.dispose] = mD.prototype.free);
    class kD {
      __destroy_into_raw() {
        this.__wbg_generation !== gD && OD("TY");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, DE.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== gD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        hE.cph7(DD, 0)
      }
      attach(DD) {
        this.__wbg_generation !== gD && OD("TY"), cE(DD, mD), DD.__wbg_generation !== gD && OD("KC");
        return 0 !== hE.wSYN(this.__wbg_ptr, DD.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== gD && OD("TY");
        return 0 !== hE.nIqY(this.__wbg_ptr)
      }
      close(DD) {
        this.__wbg_generation !== gD && OD("TY");
        const ED = hE.vhua(this.__wbg_ptr, DD);
        var aD = IE(ED[0], ED[1]).slice();
        return hE.icln(ED[0], 1 * ED[1], 1), aD
      }
      wDD() {
        this.__wbg_generation !== gD && OD("TY");
        return hE.s3ss(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== gD && OD("TY"), hE.C5SM(this.__wbg_ptr)
      }
      MDD(DD) {
        this.__wbg_generation !== gD && OD("TY");
        return hE.Amje(this.__wbg_ptr, DD)
      }
      PDD() {
        this.__wbg_generation !== gD && OD("TY");
        return hE.cse6(this.__wbg_ptr) >>> 0
      }
      NDD() {
        this.__wbg_generation !== gD && OD("TY");
        return hE.GT1c(this.__wbg_ptr) >>> 0
      }
      frame(DD) {
        this.__wbg_generation !== gD && OD("TY");
        return hE.NtxL(this.__wbg_ptr, DD) >>> 0
      }
      tDD(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("TY");
        const mD = BE(cD, hE.HZ7I),
          kD = YE;
        return hE.orux(this.__wbg_ptr, DD, ED, aD, mD, kD)
      }
      KDD() {
        this.__wbg_generation !== gD && OD("TY");
        return 0 !== hE.IIKC(this.__wbg_ptr)
      }
      QDD(DD, ED) {
        this.__wbg_generation !== gD && OD("TY");
        const aD = BE(ED, hE.HZ7I),
          cD = YE;
        hE.CeTv(this.__wbg_ptr, DD, aD, cD)
      }
      constructor() {
        const DD = hE.hBJ3();
        return this.__wbg_ptr = DD, this.__wbg_generation = gD, DE.register(this, this.__wbg_ptr, this), this
      }
      open(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("TY");
        return 0 !== hE.V9Uu(this.__wbg_ptr, DD, ED, aD, cD)
      }
      orbit(DD) {
        this.__wbg_generation !== gD && OD("TY");
        const ED = hE.aifn(this.__wbg_ptr, DD);
        var aD = TE(ED[0], ED[1]).slice();
        return hE.icln(ED[0], 8 * ED[1], 8), aD
      }
      GDD() {
        this.__wbg_generation !== gD && OD("TY");
        const DD = hE.FoNn(this.__wbg_ptr);
        var ED = sE(DD[0], DD[1]).slice();
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      replay(DD) {
        this.__wbg_generation !== gD && OD("TY");
        return hE.c1oM(this.__wbg_ptr, DD) >>> 0
      }
      resize(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("TY"), hE.JHVa(this.__wbg_ptr, DD, ED, aD)
      }
      rDD(DD) {
        this.__wbg_generation !== gD && OD("TY");
        const ED = BE(DD, hE.HZ7I),
          aD = YE;
        return 0 !== hE.uQmU(this.__wbg_ptr, ED, aD)
      }
      qDD(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== gD && OD("TY");
        const TD = JE(aD, hE.HZ7I),
          vD = YE,
          nD = XE(cD, hE.HZ7I, hE.puTy),
          sD = YE,
          ID = XE(mD, hE.HZ7I, hE.puTy),
          uD = YE,
          yD = JE(kD, hE.HZ7I),
          SD = YE;
        hE.unre(this.__wbg_ptr, DD, ED, TD, vD, nD, sD, ID, uD, yD, SD)
      }
      JDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== gD && OD("TY");
        const kD = XE(ED, hE.HZ7I, hE.puTy),
          TD = YE;
        return hE.h7oU(this.__wbg_ptr, DD, kD, TD, aD, cD, mD) >>> 0
      }
      RDD(DD) {
        this.__wbg_generation !== gD && OD("TY"), hE.Gx4j(this.__wbg_ptr, DD)
      }
      XDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== gD && OD("TY");
        const kD = XE(aD, hE.HZ7I, hE.puTy),
          TD = YE;
        return hE.OFbt(this.__wbg_ptr, DD, ED, kD, TD, cD, mD) >>> 0
      }
      oDD(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("TY");
        const mD = XE(ED, hE.HZ7I, hE.puTy),
          kD = YE,
          TD = XE(aD, hE.HZ7I, hE.puTy),
          vD = YE,
          nD = XE(cD, hE.HZ7I, hE.puTy),
          sD = YE;
        hE.PwAu(this.__wbg_ptr, DD, mD, kD, TD, vD, nD, sD)
      }
      LDD(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("TY"), hE.j0s2(this.__wbg_ptr, DD, ED, aD, cD)
      }
      iDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== gD && OD("TY");
        const kD = XE(aD, hE.HZ7I, hE.puTy),
          TD = YE,
          vD = XE(cD, hE.HZ7I, hE.puTy),
          nD = YE;
        return hE.nXgM(this.__wbg_ptr, DD, ED, kD, TD, vD, nD, mD) >>> 0
      }
      BDD(DD, ED, aD, cD) {
        this.__wbg_generation !== gD && OD("TY");
        const mD = XE(ED, hE.HZ7I, hE.puTy),
          kD = YE,
          TD = qE(aD, hE.HZ7I),
          vD = YE;
        return hE.xtj9(this.__wbg_ptr, DD, mD, kD, TD, vD, cD) >>> 0
      }
      cDD(DD) {
        this.__wbg_generation !== gD && OD("TY"), cE(DD, TD), DD.__wbg_generation !== gD && OD("Renderer");
        var ED = DD.__destroy_into_raw();
        return 0 !== hE.PRCL(this.__wbg_ptr, ED)
      }
      zDD(DD, ED, aD) {
        this.__wbg_generation !== gD && OD("TY");
        const cD = JE(aD, hE.HZ7I),
          mD = YE;
        hE.v4IW(this.__wbg_ptr, DD, ED, cD, mD)
      }
      kDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== gD && OD("TY");
        var kD = HE(DD) ? 0 : rE(DD, hE.HZ7I),
          TD = YE;
        const vD = BE(ED, hE.HZ7I),
          nD = YE,
          sD = RE(aD, hE.HZ7I),
          ID = YE,
          uD = qE(cD, hE.HZ7I),
          yD = YE;
        return 0 !== hE.MGYt(this.__wbg_ptr, kD, TD, vD, nD, sD, ID, uD, yD, mD)
      }
      hK(DD, ED) {
        this.__wbg_generation !== gD && OD("TY");
        return 0 !== hE.bAbS(this.__wbg_ptr, DD, ED)
      }
      fDD() {
        this.__wbg_generation !== gD && OD("TY");
        const DD = hE.bZ8K(this.__wbg_ptr);
        var ED = sE(DD[0], DD[1]).slice();
        return hE.icln(DD[0], 4 * DD[1], 4), ED
      }
      lDD(DD) {
        this.__wbg_generation !== gD && OD("TY");
        const ED = hE.gjo1(this.__wbg_ptr, DD);
        var aD = IE(ED[0], ED[1]).slice();
        return hE.icln(ED[0], 1 * ED[1], 1), aD
      }
      hDD(DD) {
        this.__wbg_generation !== gD && OD("TY");
        const ED = hE.N2yb(this.__wbg_ptr, DD);
        var aD = sE(ED[0], ED[1]).slice();
        return hE.icln(ED[0], 4 * ED[1], 4), aD
      }
      turn(DD, ED) {
        this.__wbg_generation !== gD && OD("TY"), hE.uTuv(this.__wbg_ptr, DD, ED)
      }
    }
    Symbol.dispose && (kD.prototype[Symbol.dispose] = kD.prototype.free);
    class TD {
      static __wrap(DD) {
        const ED = Object.create(TD.prototype);
        return ED.__wbg_ptr = DD, ED.__wbg_generation = gD, EE.register(ED, ED.__wbg_ptr, ED), ED
      }
      __destroy_into_raw() {
        this.__wbg_generation !== gD && OD("Renderer");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, EE.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== gD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        hE.eycg(DD, 0)
      }
    }

    function vD(DD, ED) {
      const aD = XE(DD, hE.HZ7I, hE.puTy),
        cD = YE,
        mD = hE.jTwU(aD, cD, ED);
      if (mD[1]) throw oE(mD[0])
    }

    function nD() {
      return 0 !== hE.lNUZ()
    }

    function sD(DD) {
      return 0 !== hE.rdmz(DD)
    }

    function ID() {
      hE.D5Yi()
    }

    function uD(DD) {
      return hE.uYWh(DD)
    }

    function yD(DD, ED) {
      const aD = XE(ED, hE.HZ7I, hE.puTy),
        cD = YE,
        mD = hE.ctIZ(DD, aD, cD);
      if (mD[2]) throw oE(mD[1]);
      return mD[0]
    }

    function SD() {
      const DD = hE.Rk95();
      var ED = sE(DD[0], DD[1]).slice();
      return hE.icln(DD[0], 4 * DD[1], 4), ED
    }

    function CD() {
      return hE.TLDy()
    }

    function FD() {
      return hE.CArc() >>> 0
    }

    function jD(DD) {
      return 0 !== hE.SNQE(DD)
    }

    function VD(DD) {
      return 0 !== hE.sX9p(DD)
    }

    function eD(DD) {
      hE.HQMp(DD)
    }

    function bD() {
      return hE.VY6y() >>> 0
    }

    function WD() {
      return hE.YUuz() >>> 0
    }

    function wD() {
      return 0 !== hE.nflm()
    }

    function MD(DD) {
      hE.ZW9w(HE(DD) ? 0 : aE(DD))
    }

    function AD(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD) {
      return oE(hE.IcO0(aE(DD), ED, aE(aD), cD, mD, kD, TD, HE(vD) ? 16777215 : vD ? 1 : 0, nD, HE(sD) ? Number.MAX_SAFE_INTEGER : sD >>> 0, ID, uD, HE(yD) ? Number.MAX_SAFE_INTEGER : yD >>> 0, HE(SD) ? Number.MAX_SAFE_INTEGER : SD >>> 0, HE(CD) ? 16777215 : CD ? 1 : 0, HE(FD) ? 16777215 : FD ? 1 : 0, HE(jD) ? 16777215 : jD ? 1 : 0, HE(VD) ? 16777215 : VD ? 1 : 0, HE(eD) ? 16777215 : eD ? 1 : 0))
    }

    function PD() {
      return hE.m1tJ() >>> 0
    }

    function ND(DD, ED) {
      hE.pIA2(DD, aE(ED))
    }

    function GD(DD, ED, aD, cD) {
      hE.BydD(DD, ED, aD, aE(cD))
    }

    function tD(DD, ED) {
      hE.qWRN(DD, aE(ED))
    }

    function KD(DD, ED, aD, cD) {
      hE.pwb5(DD, ED, aD, aE(cD))
    }

    function HD(DD, ED) {
      hE.nepc(DD, aE(ED))
    }

    function QD(DD) {
      hE.fooZ(DD)
    }

    function rD(DD) {
      hE.Pfpa(DD)
    }

    function qD(DD) {
      const ED = BE(DD, hE.HZ7I),
        aD = YE;
      return 0 !== hE.gp2r(ED, aD)
    }

    function BD(DD) {
      hE.SqLT(DD)
    }

    function JD(DD) {
      var ED = HE(DD) ? 0 : BE(DD, hE.HZ7I),
        aD = YE;
      const cD = hE.rKx3(ED, aD);
      let mD;
      return 0 !== cD[0] && (mD = nE(cD[0], cD[1]), hE.icln(cD[0], 4 * cD[1], 4)), mD
    }

    function RD(DD, ED, aD) {
      hE.Y2HT(DD, ED, aD)
    }

    function XD(DD) {
      hE.fqEG(DD)
    }

    function oD() {
      const DD = hE.ChFg();
      let ED;
      return 0 !== DD[0] && (ED = eE(DD[0], DD[1]), hE.icln(DD[0], 1 * DD[1], 1)), ED
    }

    function LD() {
      const DD = hE.M04K();
      let ED;
      return 0 !== DD[0] && (ED = eE(DD[0], DD[1]), hE.icln(DD[0], 1 * DD[1], 1)), ED
    }

    function xD(DD, ED) {
      const aD = hE.D34q(DD, ED);
      let cD;
      return 0 !== aD[0] && (cD = eE(aD[0], aD[1]), hE.icln(aD[0], 1 * aD[1], 1)), cD
    }

    function iD() {
      let DD, ED;
      try {
        const aD = hE.hVeD();
        return DD = aD[0], ED = aD[1], eE(aD[0], aD[1])
      } finally {
        hE.icln(DD, ED, 1)
      }
    }

    function zD(DD) {
      hE.HeZE(aE(DD))
    }

    function fD() {
      return 0 !== hE.XbDh()
    }

    function lD(DD) {
      const ED = {
        __proto__: null,
        bMCk: function(DD, ED) {
          return aE(Error(eE(DD, ED)))
        },
        gVBl: function(DD) {
          const ED = NE(DD),
            aD = "boolean" === typeof ED ? ED : void 0;
          return HE(aD) ? 16777215 : aD ? 1 : 0
        },
        Cdbp: function(DD, ED) {
          const aD = XE(kE(NE(ED)), hE.HZ7I, hE.puTy),
            cD = YE;
          yE().setInt32(DD + 4, cD, !0), yE().setInt32(DD + 0, aD, !0)
        },
        RoRL: function(DD) {
          return "function" === typeof NE(DD)
        },
        lCyH: function(DD) {
          const ED = NE(DD);
          return "object" === typeof ED && null !== ED
        },
        pzek: function(DD) {
          return void 0 === NE(DD)
        },
        b4Df: function(DD, ED) {
          const aD = NE(ED),
            cD = "number" === typeof aD ? aD : void 0;
          yE().setFloat64(DD + 8, HE(cD) ? 0 : cD, !0), yE().setInt32(DD + 0, !HE(cD), !0)
        },
        g6gT: function(DD) {
          throw oE(DD)
        },
        uXXc: function(DD, ED) {
          const aD = NE(ED),
            cD = "string" === typeof aD ? aD : void 0;
          var mD = HE(cD) ? 0 : XE(cD, hE.HZ7I, hE.puTy),
            kD = YE;
          yE().setInt32(DD + 4, kD, !0), yE().setInt32(DD + 0, mD, !0)
        },
        mqwZ: function(DD, ED) {
          throw new Error(eE(DD, ED))
        },
        QZC9: function(DD) {
          NE(DD)._wbg_cb_unref()
        },
        JXCd: function(DD, ED) {
          NE(DD).activeTexture(ED >>> 0)
        },
        x093: function(DD, ED) {
          NE(DD).activeTexture(ED >>> 0)
        },
        DQrW: function() {
          return GE((function(DD, ED, aD, cD) {
            NE(DD).addEventListener(eE(ED, aD), NE(cD))
          }), arguments)
        },
        XdF9: function(DD, ED, aD) {
          NE(DD).attachShader(NE(ED), NE(aD))
        },
        ZwUI: function(DD, ED, aD) {
          NE(DD).attachShader(NE(ED), NE(aD))
        },
        fOCF: function() {
          return GE((function(DD, ED, aD) {
            const cD = NE(DD).barRows(NE(ED), aD >>> 0);
            return HE(cD) ? 0 : aE(cD)
          }), arguments)
        },
        vGQO: function(DD, ED, aD) {
          NE(DD).beginQuery(ED >>> 0, NE(aD))
        },
        YZfy: function(DD, ED) {
          NE(DD).beginTransformFeedback(ED >>> 0)
        },
        w3Ln: function(DD, ED, aD, cD) {
          NE(DD).bindBufferBase(ED >>> 0, aD >>> 0, NE(cD))
        },
        plgo: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).bindBufferRange(ED >>> 0, aD >>> 0, NE(cD), mD, kD)
        },
        ZPm0: function(DD, ED, aD) {
          NE(DD).bindBuffer(ED >>> 0, NE(aD))
        },
        LdrE: function(DD, ED, aD) {
          NE(DD).bindBuffer(ED >>> 0, NE(aD))
        },
        rQcT: function(DD, ED, aD) {
          NE(DD).bindFramebuffer(ED >>> 0, NE(aD))
        },
        tn5n: function(DD, ED, aD) {
          NE(DD).bindFramebuffer(ED >>> 0, NE(aD))
        },
        CAT1: function(DD, ED, aD) {
          NE(DD).bindRenderbuffer(ED >>> 0, NE(aD))
        },
        PfG3: function(DD, ED, aD) {
          NE(DD).bindRenderbuffer(ED >>> 0, NE(aD))
        },
        jtkN: function(DD, ED, aD) {
          NE(DD).bindSampler(ED >>> 0, NE(aD))
        },
        BntO: function(DD, ED, aD) {
          NE(DD).bindTexture(ED >>> 0, NE(aD))
        },
        zr0J: function(DD, ED, aD) {
          NE(DD).bindTexture(ED >>> 0, NE(aD))
        },
        Y3AN: function(DD, ED, aD) {
          NE(DD).bindTransformFeedback(ED >>> 0, NE(aD))
        },
        gntQ: function(DD, ED) {
          NE(DD).bindVertexArrayOES(NE(ED))
        },
        d7FW: function(DD, ED) {
          NE(DD).bindVertexArray(NE(ED))
        },
        gWTr: function(DD, ED, aD) {
          NE(DD).blendEquationSeparate(ED >>> 0, aD >>> 0)
        },
        ZZb0: function(DD, ED, aD) {
          NE(DD).blendEquationSeparate(ED >>> 0, aD >>> 0)
        },
        Mrjp: function(DD, ED, aD, cD, mD) {
          NE(DD).blendFuncSeparate(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0)
        },
        nCGN: function(DD, ED, aD, cD, mD) {
          NE(DD).blendFuncSeparate(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0)
        },
        NjVm: function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
          NE(DD).blitFramebuffer(ED, aD, cD, mD, kD, TD, vD, nD, sD >>> 0, ID >>> 0)
        },
        t0b5: function(DD, ED, aD, cD) {
          NE(DD).bufferData(ED >>> 0, aD, cD >>> 0)
        },
        dHeY: function(DD, ED, aD, cD) {
          NE(DD).bufferData(ED >>> 0, aD, cD >>> 0)
        },
        uxnr: function(DD, ED, aD, cD, mD) {
          NE(DD).bufferSubData(ED >>> 0, aD, IE(cD, mD))
        },
        NN5M: function() {
          return GE((function(DD, ED, aD, cD, mD, kD) {
            return aE(NE(DD).call(NE(ED), NE(aD), NE(cD), NE(mD), NE(kD)))
          }), arguments)
        },
        KFhF: function() {
          return GE((function(DD, ED, aD) {
            return aE(NE(DD).call(NE(ED), NE(aD)))
          }), arguments)
        },
        vkeb: function(DD) {
          NE(DD).call()
        },
        aWY6: function() {
          return GE((function(DD, ED) {
            return aE(NE(DD).call(NE(ED)))
          }), arguments)
        },
        ozAJ: function(DD, ED, aD, cD, mD) {
          NE(DD).clearColor(ED, aD, cD, mD)
        },
        mPjt: function(DD, ED, aD, cD, mD) {
          NE(DD).clearColor(ED, aD, cD, mD)
        },
        Z32O: function(DD, ED) {
          NE(DD).clearDepth(ED)
        },
        VAZq: function(DD, ED) {
          NE(DD).clearDepth(ED)
        },
        lf8R: function(DD, ED, aD, cD, mD) {
          NE(DD).clearRect(ED, aD, cD, mD)
        },
        NosR: function(DD, ED) {
          NE(DD).clear(ED >>> 0)
        },
        THsA: function(DD, ED) {
          NE(DD).clear(ED >>> 0)
        },
        Z46d: function(DD) {
          NE(DD).close()
        },
        KNTi: function(DD, ED, aD, cD, mD) {
          NE(DD).colorMask(0 !== ED, 0 !== aD, 0 !== cD, 0 !== mD)
        },
        elCX: function(DD, ED, aD, cD, mD) {
          NE(DD).colorMask(0 !== ED, 0 !== aD, 0 !== cD, 0 !== mD)
        },
        lwC2: function(DD, ED) {
          NE(DD).compileShader(NE(ED))
        },
        PNqU: function(DD, ED) {
          NE(DD).compileShader(NE(ED))
        },
        iia5: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).copyBufferSubData(ED >>> 0, aD >>> 0, cD, mD, kD)
        },
        fzpL: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
          NE(DD).copyTexSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD)
        },
        rIUB: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
          NE(DD).copyTexSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD)
        },
        cdMB: function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
          NE(DD).copyTexSubImage3D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD)
        },
        Pgdc: function(DD) {
          const ED = NE(DD).createBuffer();
          return HE(ED) ? 0 : aE(ED)
        },
        Ax8S: function(DD) {
          const ED = NE(DD).createBuffer();
          return HE(ED) ? 0 : aE(ED)
        },
        AADe: function() {
          return GE((function(DD, ED, aD) {
            return aE(NE(DD).createElement(eE(ED, aD)))
          }), arguments)
        },
        VE4O: function(DD) {
          const ED = NE(DD).createFramebuffer();
          return HE(ED) ? 0 : aE(ED)
        },
        Ydl7: function(DD) {
          const ED = NE(DD).createFramebuffer();
          return HE(ED) ? 0 : aE(ED)
        },
        u2gz: function(DD) {
          const ED = NE(DD).createProgram();
          return HE(ED) ? 0 : aE(ED)
        },
        ojmE: function(DD) {
          const ED = NE(DD).createProgram();
          return HE(ED) ? 0 : aE(ED)
        },
        N0qb: function(DD) {
          const ED = NE(DD).createQuery();
          return HE(ED) ? 0 : aE(ED)
        },
        ZWHP: function(DD) {
          const ED = NE(DD).createRenderbuffer();
          return HE(ED) ? 0 : aE(ED)
        },
        eVGY: function(DD) {
          const ED = NE(DD).createRenderbuffer();
          return HE(ED) ? 0 : aE(ED)
        },
        aLOC: function(DD) {
          const ED = NE(DD).createSampler();
          return HE(ED) ? 0 : aE(ED)
        },
        UXnt: function(DD, ED) {
          const aD = NE(DD).createShader(ED >>> 0);
          return HE(aD) ? 0 : aE(aD)
        },
        IZi0: function(DD, ED) {
          const aD = NE(DD).createShader(ED >>> 0);
          return HE(aD) ? 0 : aE(aD)
        },
        LwGG: function(DD) {
          const ED = NE(DD).createTexture();
          return HE(ED) ? 0 : aE(ED)
        },
        oA0w: function(DD) {
          const ED = NE(DD).createTexture();
          return HE(ED) ? 0 : aE(ED)
        },
        bVZn: function(DD) {
          const ED = NE(DD).createTransformFeedback();
          return HE(ED) ? 0 : aE(ED)
        },
        ggf3: function(DD) {
          const ED = NE(DD).createVertexArrayOES();
          return HE(ED) ? 0 : aE(ED)
        },
        jYSu: function(DD) {
          const ED = NE(DD).createVertexArray();
          return HE(ED) ? 0 : aE(ED)
        },
        l32P: function(DD, ED) {
          NE(DD).cullFace(ED >>> 0)
        },
        KqAX: function(DD, ED) {
          NE(DD).cullFace(ED >>> 0)
        },
        cgLl: function(DD, ED) {
          NE(DD).deleteBuffer(NE(ED))
        },
        RTt7: function(DD, ED) {
          NE(DD).deleteBuffer(NE(ED))
        },
        qGAq: function(DD, ED) {
          NE(DD).deleteFramebuffer(NE(ED))
        },
        S7RM: function(DD, ED) {
          NE(DD).deleteFramebuffer(NE(ED))
        },
        VbAW: function(DD, ED) {
          NE(DD).deleteProgram(NE(ED))
        },
        V3ES: function(DD, ED) {
          NE(DD).deleteProgram(NE(ED))
        },
        YdRQ: function(DD, ED) {
          NE(DD).deleteQuery(NE(ED))
        },
        daZR: function(DD, ED) {
          NE(DD).deleteRenderbuffer(NE(ED))
        },
        CE2l: function(DD, ED) {
          NE(DD).deleteRenderbuffer(NE(ED))
        },
        jW77: function(DD, ED) {
          NE(DD).deleteSampler(NE(ED))
        },
        cgJX: function(DD, ED) {
          NE(DD).deleteShader(NE(ED))
        },
        ggQC: function(DD, ED) {
          NE(DD).deleteShader(NE(ED))
        },
        gMMf: function(DD, ED) {
          NE(DD).deleteSync(NE(ED))
        },
        jYZQ: function(DD, ED) {
          NE(DD).deleteTexture(NE(ED))
        },
        YdiK: function(DD, ED) {
          NE(DD).deleteTexture(NE(ED))
        },
        XNBD: function(DD, ED) {
          NE(DD).deleteTransformFeedback(NE(ED))
        },
        k3WG: function(DD, ED) {
          NE(DD).deleteVertexArrayOES(NE(ED))
        },
        nshy: function(DD, ED) {
          NE(DD).deleteVertexArray(NE(ED))
        },
        VUfb: function(DD, ED) {
          NE(DD).depthFunc(ED >>> 0)
        },
        U1zn: function(DD, ED) {
          NE(DD).depthFunc(ED >>> 0)
        },
        eLIc: function(DD, ED) {
          NE(DD).depthMask(0 !== ED)
        },
        BvNE: function(DD, ED) {
          NE(DD).depthMask(0 !== ED)
        },
        Ccc5: function(DD, ED, aD) {
          NE(DD).depthRange(ED, aD)
        },
        eOVd: function(DD, ED, aD) {
          NE(DD).depthRange(ED, aD)
        },
        pScC: function(DD, ED, aD) {
          NE(DD).detachShader(NE(ED), NE(aD))
        },
        ny28: function(DD, ED, aD) {
          NE(DD).detachShader(NE(ED), NE(aD))
        },
        tvRN: function(DD, ED) {
          NE(DD).disable(ED >>> 0)
        },
        ocyD: function(DD, ED) {
          NE(DD).disable(ED >>> 0)
        },
        B0uB: function(DD) {
          const ED = NE(DD).document;
          return HE(ED) ? 0 : aE(ED)
        },
        fM16: function(DD, ED, aD, cD, mD) {
          NE(DD).drawArraysInstancedANGLE(ED >>> 0, aD, cD, mD)
        },
        J0ZO: function(DD, ED, aD, cD, mD) {
          NE(DD).drawArraysInstanced(ED >>> 0, aD, cD, mD)
        },
        y1a1: function(DD, ED, aD, cD) {
          NE(DD).drawArrays(ED >>> 0, aD, cD)
        },
        vieh: function(DD, ED, aD, cD) {
          NE(DD).drawArrays(ED >>> 0, aD, cD)
        },
        kuwv: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).drawElementsInstancedANGLE(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        Vq1h: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).drawElementsInstanced(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        yuB3: function(DD, ED, aD, cD, mD) {
          NE(DD).drawElements(ED >>> 0, aD, cD >>> 0, mD)
        },
        D3Qi: function(DD, ED, aD, cD, mD) {
          NE(DD).drawElements(ED >>> 0, aD, cD >>> 0, mD)
        },
        Cz1W: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            NE(DD).drawImage(NE(ED), aD, cD, mD, kD, TD, vD, nD, sD)
          }), arguments)
        },
        SbFU: function(DD) {
          return NE(DD).drawingBufferHeight
        },
        cAev: function(DD) {
          return NE(DD).drawingBufferWidth
        },
        fbKh: function(DD, ED) {
          NE(DD).enableVertexAttribArray(ED >>> 0)
        },
        mrlu: function(DD, ED) {
          NE(DD).enableVertexAttribArray(ED >>> 0)
        },
        koS0: function(DD, ED) {
          NE(DD).enable(ED >>> 0)
        },
        SUqh: function(DD, ED) {
          NE(DD).enable(ED >>> 0)
        },
        Nzua: function(DD, ED) {
          NE(DD).endQuery(ED >>> 0)
        },
        yUhC: function(DD) {
          NE(DD).endTransformFeedback()
        },
        c8ow: function(DD) {
          console.error(NE(DD))
        },
        SDjP: function(DD, ED) {
          console.error(eE(DD, ED))
        },
        Atbk: function(DD, ED, aD) {
          const cD = NE(DD).fenceSync(ED >>> 0, aD >>> 0);
          return HE(cD) ? 0 : aE(cD)
        },
        TePN: function(DD) {
          NE(DD).flush()
        },
        UrNY: function(DD) {
          NE(DD).flush()
        },
        yEHm: function(DD, ED, aD, cD, mD) {
          NE(DD).framebufferRenderbuffer(ED >>> 0, aD >>> 0, cD >>> 0, NE(mD))
        },
        kCe0: function(DD, ED, aD, cD, mD) {
          NE(DD).framebufferRenderbuffer(ED >>> 0, aD >>> 0, cD >>> 0, NE(mD))
        },
        MiPa: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).framebufferTexture2D(ED >>> 0, aD >>> 0, cD >>> 0, NE(mD), kD)
        },
        Q6Js: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).framebufferTexture2D(ED >>> 0, aD >>> 0, cD >>> 0, NE(mD), kD)
        },
        ZiGr: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).framebufferTextureLayer(ED >>> 0, aD >>> 0, NE(cD), mD, kD)
        },
        BCwl: function(DD, ED) {
          NE(DD).frontFace(ED >>> 0)
        },
        NTNo: function(DD, ED) {
          NE(DD).frontFace(ED >>> 0)
        },
        ZOfI: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            return NE(DD).gameCall(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD)
          }), arguments)
        },
        hPqG: function(DD, ED) {
          NE(DD).generateMipmap(ED >>> 0)
        },
        if0N: function(DD, ED) {
          NE(DD).generateMipmap(ED >>> 0)
        },
        LXsA: function() {
          return GE((function(DD, ED, aD, cD) {
            return aE(NE(DD).getActiveUniformBlockParameter(NE(ED), aD >>> 0, cD >>> 0))
          }), arguments)
        },
        RyUH: function(DD, ED, aD, cD) {
          NE(DD).getBufferSubData(ED >>> 0, aD, NE(cD))
        },
        DXHb: function() {
          return GE((function(DD, ED, aD, cD) {
            const mD = NE(DD).getContext(eE(ED, aD), NE(cD));
            return HE(mD) ? 0 : aE(mD)
          }), arguments)
        },
        pIKE: function() {
          return GE((function(DD, ED, aD, cD) {
            const mD = NE(DD).getContext(eE(ED, aD), NE(cD));
            return HE(mD) ? 0 : aE(mD)
          }), arguments)
        },
        tJXz: function() {
          return GE((function(DD, ED, aD) {
            const cD = NE(DD).getContext(eE(ED, aD));
            return HE(cD) ? 0 : aE(cD)
          }), arguments)
        },
        ZEUU: function(DD) {
          return NE(DD).getError()
        },
        rwis: function(DD) {
          return NE(DD).getError()
        },
        Va0S: function() {
          return GE((function(DD, ED, aD) {
            const cD = NE(DD).getExtension(eE(ED, aD));
            return HE(cD) ? 0 : aE(cD)
          }), arguments)
        },
        IyqU: function() {
          return GE((function(DD, ED, aD, cD) {
            const mD = NE(ED).getItem(eE(aD, cD));
            var kD = HE(mD) ? 0 : XE(mD, hE.HZ7I, hE.puTy),
              TD = YE;
            yE().setInt32(DD + 4, TD, !0), yE().setInt32(DD + 0, kD, !0)
          }), arguments)
        },
        MV15: function() {
          return GE((function(DD, ED) {
            return aE(NE(DD).getParameter(ED >>> 0))
          }), arguments)
        },
        QuiL: function() {
          return GE((function(DD, ED) {
            return aE(NE(DD).getParameter(ED >>> 0))
          }), arguments)
        },
        Twoc: function(DD, ED, aD) {
          const cD = NE(ED).getProgramInfoLog(NE(aD));
          var mD = HE(cD) ? 0 : XE(cD, hE.HZ7I, hE.puTy),
            kD = YE;
          yE().setInt32(DD + 4, kD, !0), yE().setInt32(DD + 0, mD, !0)
        },
        kD1F: function(DD, ED, aD) {
          const cD = NE(ED).getProgramInfoLog(NE(aD));
          var mD = HE(cD) ? 0 : XE(cD, hE.HZ7I, hE.puTy),
            kD = YE;
          yE().setInt32(DD + 4, kD, !0), yE().setInt32(DD + 0, mD, !0)
        },
        dijb: function(DD, ED, aD) {
          return aE(NE(DD).getProgramParameter(NE(ED), aD >>> 0))
        },
        kHXs: function(DD, ED, aD) {
          return aE(NE(DD).getProgramParameter(NE(ED), aD >>> 0))
        },
        rbow: function() {
          return GE((function(DD, ED, aD, cD) {
            const mD = XE(NE(ED).getPropertyValue(eE(aD, cD)), hE.HZ7I, hE.puTy),
              kD = YE;
            yE().setInt32(DD + 4, kD, !0), yE().setInt32(DD + 0, mD, !0)
          }), arguments)
        },
        YWwi: function(DD, ED, aD) {
          return aE(NE(DD).getQueryParameter(NE(ED), aD >>> 0))
        },
        ERTq: function(DD, ED, aD) {
          const cD = NE(ED).getShaderInfoLog(NE(aD));
          var mD = HE(cD) ? 0 : XE(cD, hE.HZ7I, hE.puTy),
            kD = YE;
          yE().setInt32(DD + 4, kD, !0), yE().setInt32(DD + 0, mD, !0)
        },
        FPFn: function(DD, ED, aD) {
          const cD = NE(ED).getShaderInfoLog(NE(aD));
          var mD = HE(cD) ? 0 : XE(cD, hE.HZ7I, hE.puTy),
            kD = YE;
          yE().setInt32(DD + 4, kD, !0), yE().setInt32(DD + 0, mD, !0)
        },
        ndnU: function(DD, ED, aD) {
          return aE(NE(DD).getShaderParameter(NE(ED), aD >>> 0))
        },
        WKJq: function(DD, ED, aD) {
          return aE(NE(DD).getShaderParameter(NE(ED), aD >>> 0))
        },
        bQwR: function(DD) {
          const ED = NE(DD).getSupportedExtensions();
          return HE(ED) ? 0 : aE(ED)
        },
        GNOa: function(DD, ED, aD) {
          return aE(NE(DD).getSyncParameter(NE(ED), aD >>> 0))
        },
        p2pp: function(DD, ED, aD, cD) {
          return NE(DD).getUniformBlockIndex(NE(ED), eE(aD, cD))
        },
        XJfX: function(DD, ED, aD, cD) {
          const mD = NE(DD).getUniformLocation(NE(ED), eE(aD, cD));
          return HE(mD) ? 0 : aE(mD)
        },
        SWQc: function(DD, ED, aD, cD) {
          const mD = NE(DD).getUniformLocation(NE(ED), eE(aD, cD));
          return HE(mD) ? 0 : aE(mD)
        },
        CYkw: function() {
          return GE((function(DD, ED) {
            return aE(Reflect.get(NE(DD), NE(ED)))
          }), arguments)
        },
        wquj: function(DD, ED) {
          return aE(NE(DD)[ED >>> 0])
        },
        dVLg: function(DD, ED, aD, cD) {
          const mD = NE(ED).get(eE(aD, cD));
          var kD = HE(mD) ? 0 : XE(mD, hE.HZ7I, hE.puTy),
            TD = YE;
          yE().setInt32(DD + 4, TD, !0), yE().setInt32(DD + 0, kD, !0)
        },
        zIlp: function(DD, ED) {
          return aE(NE(DD)[ED >>> 0])
        },
        qU4V: function() {
          return GE((function(DD, ED) {
            return Reflect.has(NE(DD), NE(ED))
          }), arguments)
        },
        PsCI: function(DD) {
          return NE(DD).height
        },
        Z9jm: function(DD) {
          return NE(DD).height
        },
        itCu: function(DD) {
          return NE(DD).height
        },
        ncr7: function(DD) {
          console.info(NE(DD))
        },
        uTVZ: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof CanvasRenderingContext2D
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        Rmke: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof Error
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        uQaG: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof HTMLCanvasElement
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        c5WC: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof ImageBitmap
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        CLvW: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof OffscreenCanvas
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        buDp: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof Performance
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        gZpa: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof WebGL2RenderingContext
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        uZAR: function(DD) {
          let ED;
          try {
            ED = NE(DD) instanceof Window
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        mP5v: function() {
          return GE((function(DD, ED, aD) {
            NE(DD).invalidateFramebuffer(ED >>> 0, NE(aD))
          }), arguments)
        },
        QmaI: function(DD) {
          return Array.isArray(NE(DD))
        },
        bO7s: function(DD) {
          return NE(DD).isContextLost()
        },
        FdJV: function(DD) {
          return NE(DD).length
        },
        LcEs: function(DD) {
          return NE(DD).length
        },
        RrLY: function(DD) {
          return NE(DD).length
        },
        oY7h: function(DD, ED) {
          NE(DD).linkProgram(NE(ED))
        },
        dc6t: function(DD, ED) {
          NE(DD).linkProgram(NE(ED))
        },
        yv71: function() {
          return GE((function(DD) {
            const ED = NE(DD).localStorage;
            return HE(ED) ? 0 : aE(ED)
          }), arguments)
        },
        Cpiv: function(DD) {
          return aE(NE(DD).location)
        },
        XxGm: function(DD) {
          NE(DD).loseContext()
        },
        koRd: function(DD) {
          return aE(NE(DD).message)
        },
        ckZD: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
          NE(DD).multiDrawArraysWEBGL(ED >>> 0, vE(aD, cD), mD >>> 0, vE(kD, TD), vD >>> 0, nD)
        },
        IEgM: function(DD) {
          return aE(NE(DD).name)
        },
        w2OR: function(DD, ED) {
          return aE(new Error(eE(DD, ED)))
        },
        wLBB: function() {
          return aE(new Object)
        },
        xUgW: function() {
          return GE((function(DD, ED) {
            return aE(new OffscreenCanvas(DD >>> 0, ED >>> 0))
          }), arguments)
        },
        y7N2: function() {
          return aE(new Array)
        },
        A751: function(DD, ED) {
          return aE(new Uint8Array(IE(DD, ED)))
        },
        bYum: function(DD, ED) {
          try {
            var aD = {
              a: DD,
              b: ED
            };
            const cD = new Promise(((DD, ED) => {
              const cD = aD.a;
              aD.a = 0;
              try {
                return function(DD, ED, aD, cD) {
                  hE.CtUG(DD, ED, aE(aD), aE(cD))
                }(cD, aD.b, DD, ED)
              } finally {
                aD.a = cD
              }
            }));
            return aE(cD)
          } finally {
            aD.a = 0
          }
        },
        RrHi: function() {
          return GE((function(DD, ED) {
            return aE(new URLSearchParams(eE(DD, ED)))
          }), arguments)
        },
        MwkU: function() {
          return performance.now()
        },
        wpLk: function(DD) {
          return Performance.prototype.now.call(NE(DD))
        },
        by8i: function() {
          return Date.now()
        },
        eKHj: function() {
          return Date.now()
        },
        ySyy: function(DD, ED, aD) {
          NE(DD).pixelStorei(ED >>> 0, aD)
        },
        Myx0: function(DD, ED, aD) {
          NE(DD).pixelStorei(ED >>> 0, aD)
        },
        d3CJ: function(DD, ED, aD) {
          NE(DD).polygonOffset(ED, aD)
        },
        brmH: function(DD, ED, aD) {
          NE(DD).polygonOffset(ED, aD)
        },
        RT7S: function(DD) {
          NE(DD).preventDefault()
        },
        ayYf: function(DD, ED, aD, cD) {
          return NE(DD).probe(ED >>> 0, aD >>> 0, cD >>> 0)
        },
        PvCG: function(DD, ED, aD) {
          Uint32Array.prototype.set.call(sE(DD, ED), NE(aD))
        },
        QrCq: function(DD, ED, aD) {
          Uint8Array.prototype.set.call(IE(DD, ED), NE(aD))
        },
        sl3Y: function(DD, ED) {
          return NE(DD).push(NE(ED))
        },
        Jxdp: function(DD) {
          return aE(NE(DD).queueMicrotask)
        },
        sDT1: function(DD) {
          queueMicrotask(NE(DD))
        },
        qQ9t: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            NE(DD).readPixels(ED, aD, cD, mD, kD >>> 0, TD >>> 0, NE(vD))
          }), arguments)
        },
        yPCN: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            NE(DD).readPixels(ED, aD, cD, mD, kD >>> 0, TD >>> 0, NE(vD))
          }), arguments)
        },
        RAHD: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            NE(DD).readPixels(ED, aD, cD, mD, kD >>> 0, TD >>> 0, vD)
          }), arguments)
        },
        u22a: function() {
          return GE((function(DD, ED, aD, cD) {
            NE(DD).removeEventListener(eE(ED, aD), NE(cD))
          }), arguments)
        },
        IWuc: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).renderbufferStorageMultisample(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        waIS: function(DD, ED, aD, cD, mD) {
          NE(DD).renderbufferStorage(ED >>> 0, aD >>> 0, cD, mD)
        },
        SofY: function(DD, ED, aD, cD, mD) {
          NE(DD).renderbufferStorage(ED >>> 0, aD >>> 0, cD, mD)
        },
        FwW4: function(DD) {
          return aE(TD.__wrap(DD))
        },
        VTw0: function(DD) {
          return aE(Promise.resolve(NE(DD)))
        },
        WgEZ: function(DD) {
          NE(DD).restoreContext()
        },
        FWcP: function(DD, ED, aD, cD) {
          NE(DD).samplerParameterf(NE(ED), aD >>> 0, cD)
        },
        blnf: function(DD, ED, aD, cD) {
          NE(DD).samplerParameteri(NE(ED), aD >>> 0, cD)
        },
        azTK: function() {
          return GE((function(DD, ED) {
            const aD = XE(NE(ED).search, hE.HZ7I, hE.puTy),
              cD = YE;
            yE().setInt32(DD + 4, cD, !0), yE().setInt32(DD + 0, aD, !0)
          }), arguments)
        },
        r0BK: function() {
          return GE((function(DD, ED, aD) {
            return NE(DD).setTimeout(NE(ED), aD)
          }), arguments)
        },
        FPvE: function() {
          return GE((function(DD, ED, aD) {
            return Reflect.set(NE(DD), NE(ED), NE(aD))
          }), arguments)
        },
        BQLE: function(DD, ED) {
          NE(DD).alpha = 0 !== ED
        },
        qupp: function(DD, ED) {
          NE(DD).antialias = 0 !== ED
        },
        BNrq: function(DD, ED) {
          NE(DD).depth = 0 !== ED
        },
        ACag: function(DD, ED) {
          NE(DD).height = ED >>> 0
        },
        LgLR: function(DD, ED) {
          NE(DD).height = ED >>> 0
        },
        aWR9: function(DD, ED) {
          NE(DD).powerPreference = pD[ED]
        },
        Ahho: function(DD, ED) {
          NE(DD).premultipliedAlpha = 0 !== ED
        },
        XpXT: function(DD, ED) {
          NE(DD).preserveDrawingBuffer = 0 !== ED
        },
        i42U: function(DD, ED) {
          NE(DD).stencil = 0 !== ED
        },
        nNVU: function(DD, ED) {
          NE(DD).width = ED >>> 0
        },
        nhTX: function(DD, ED) {
          NE(DD).width = ED >>> 0
        },
        ZLRD: function(DD, ED, aD, cD) {
          NE(DD).shaderSource(NE(ED), eE(aD, cD))
        },
        AP3R: function(DD, ED, aD, cD) {
          NE(DD).shaderSource(NE(ED), eE(aD, cD))
        },
        dIZE: function() {
          const DD = "undefined" === typeof global ? null : global;
          return HE(DD) ? 0 : aE(DD)
        },
        QWY0: function() {
          const DD = "undefined" === typeof globalThis ? null : globalThis;
          return HE(DD) ? 0 : aE(DD)
        },
        JHN6: function() {
          const DD = "undefined" === typeof self ? null : self;
          return HE(DD) ? 0 : aE(DD)
        },
        AHdj: function() {
          const DD = "undefined" === typeof window ? null : window;
          return HE(DD) ? 0 : aE(DD)
        },
        HQK5: function(DD) {
          return aE(NE(DD).style)
        },
        WDiw: function(DD, ED, aD) {
          return aE(NE(DD).subarray(ED >>> 0, aD >>> 0))
        },
        yJUR: function(DD, ED, aD, cD) {
          NE(DD).texParameterf(ED >>> 0, aD >>> 0, cD)
        },
        p335: function(DD, ED, aD, cD) {
          NE(DD).texParameterf(ED >>> 0, aD >>> 0, cD)
        },
        hWeb: function(DD, ED, aD, cD) {
          NE(DD).texParameteri(ED >>> 0, aD >>> 0, cD)
        },
        ptDZ: function(DD, ED, aD, cD) {
          NE(DD).texParameteri(ED >>> 0, aD >>> 0, cD)
        },
        ZfTb: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).texStorage2D(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        uqAL: function(DD, ED, aD, cD, mD, kD, TD) {
          NE(DD).texStorage3D(ED >>> 0, aD, cD >>> 0, mD, kD, TD)
        },
        nFCV: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            NE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD >>> 0, nD >>> 0, NE(sD))
          }), arguments)
        },
        QfUw: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            NE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD >>> 0, nD >>> 0, NE(sD))
          }), arguments)
        },
        vp9j: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            NE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD >>> 0, nD >>> 0, NE(sD))
          }), arguments)
        },
        riPm: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            NE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD >>> 0, nD >>> 0, NE(sD))
          }), arguments)
        },
        A7X2: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD) {
            NE(DD).texSubImage3D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD >>> 0, ID >>> 0, NE(uD))
          }), arguments)
        },
        ZN41: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD) {
            NE(DD).texSubImage3D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD >>> 0, ID >>> 0, NE(uD))
          }), arguments)
        },
        AV8f: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD) {
            NE(DD).texSubImage3D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD >>> 0, ID >>> 0, NE(uD))
          }), arguments)
        },
        eqpd: function() {
          return GE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD) {
            NE(DD).texSubImage3D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD >>> 0, ID >>> 0, NE(uD))
          }), arguments)
        },
        cDXa: function() {
          return GE((function(DD) {
            return NE(DD).textStamp()
          }), arguments)
        },
        CwMu: function(DD, ED) {
          return aE(NE(DD).then(NE(ED)))
        },
        uKV2: function(DD, ED, aD, cD) {
          NE(DD).transformFeedbackVaryings(NE(ED), NE(aD), cD >>> 0)
        },
        VZbx: function(DD, ED, aD) {
          NE(DD).uniform1f(NE(ED), aD)
        },
        jC34: function(DD, ED, aD) {
          NE(DD).uniform1f(NE(ED), aD)
        },
        VHFJ: function(DD, ED, aD) {
          NE(DD).uniform1i(NE(ED), aD)
        },
        f9lq: function(DD, ED, aD) {
          NE(DD).uniform1i(NE(ED), aD)
        },
        eV6w: function(DD, ED, aD) {
          NE(DD).uniform1ui(NE(ED), aD >>> 0)
        },
        Yn7w: function(DD, ED, aD, cD) {
          NE(DD).uniform2f(NE(ED), aD, cD)
        },
        eWnM: function(DD, ED, aD, cD) {
          NE(DD).uniform2f(NE(ED), aD, cD)
        },
        BQQl: function(DD, ED, aD, cD) {
          NE(DD).uniformBlockBinding(NE(ED), aD >>> 0, cD >>> 0)
        },
        Snvj: function(DD, ED) {
          NE(DD).useProgram(NE(ED))
        },
        PhPI: function(DD, ED) {
          NE(DD).useProgram(NE(ED))
        },
        yEI9: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).vertexAttrib4f(ED >>> 0, aD, cD, mD, kD)
        },
        rSg9: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).vertexAttrib4f(ED >>> 0, aD, cD, mD, kD)
        },
        HBfF: function(DD, ED, aD) {
          NE(DD).vertexAttribDivisorANGLE(ED >>> 0, aD >>> 0)
        },
        mXTt: function(DD, ED, aD) {
          NE(DD).vertexAttribDivisor(ED >>> 0, aD >>> 0)
        },
        UQNP: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).vertexAttribI4i(ED >>> 0, aD, cD, mD, kD)
        },
        S8uY: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).vertexAttribI4ui(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0, kD >>> 0)
        },
        jfkw: function(DD, ED, aD, cD, mD, kD) {
          NE(DD).vertexAttribIPointer(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        gJ7Y: function(DD, ED, aD, cD, mD, kD, TD) {
          NE(DD).vertexAttribPointer(ED >>> 0, aD, cD >>> 0, 0 !== mD, kD, TD)
        },
        ovfe: function(DD, ED, aD, cD, mD, kD, TD) {
          NE(DD).vertexAttribPointer(ED >>> 0, aD, cD >>> 0, 0 !== mD, kD, TD)
        },
        XNlC: function(DD, ED, aD, cD, mD) {
          NE(DD).viewport(ED, aD, cD, mD)
        },
        ZrS2: function(DD, ED, aD, cD, mD) {
          NE(DD).viewport(ED, aD, cD, mD)
        },
        Sh0C: function(DD, ED) {
          console.warn(eE(DD, ED))
        },
        CodN: function(DD) {
          return NE(DD).width
        },
        t9eB: function(DD) {
          return NE(DD).width
        },
        BX5W: function(DD) {
          return NE(DD).width
        },
        UMXF: function(DD, ED) {
          return aE(QE(DD, ED, UD))
        },
        cfrp: function(DD, ED) {
          return aE(QE(DD, ED, YD))
        },
        n8EK: function(DD, ED) {
          return aE(QE(DD, ED, hD))
        },
        qs1g: function(DD) {
          return aE(DD)
        },
        e6Qa: function(DD, ED) {
          var aD, cD;
          return aE((aD = DD, cD = ED, aD >>>= 0, (null !== SE && 0 !== SE.byteLength || (SE = new Float32Array(hE.memory.buffer)), SE).subarray(aD / 4, aD / 4 + cD)))
        },
        Yt0r: function(DD, ED) {
          var aD, cD;
          return aE((aD = DD, cD = ED, aD >>>= 0, (null !== jE && 0 !== jE.byteLength || (jE = new Int16Array(hE.memory.buffer)), jE).subarray(aD / 2, aD / 2 + cD)))
        },
        LFo5: function(DD, ED) {
          return aE(vE(DD, ED))
        },
        NzFk: function(DD, ED) {
          var aD, cD;
          return aE((aD = DD, cD = ED, aD >>>= 0, WE().subarray(aD / 2, aD / 2 + cD)))
        },
        dxxS: function(DD, ED) {
          return aE(sE(DD, ED))
        },
        Wdj1: function(DD, ED) {
          return aE(IE(DD, ED))
        },
        r8Fp: function(DD, ED) {
          return aE(eE(DD, ED))
        },
        JWLu: function(DD) {
          return aE(NE(DD))
        },
        PMaB: function(DD) {
          oE(DD)
        },
        YOLs: DD || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        AMKV: ED
      }
    }

    function hD(DD, ED) {
      hE.SLD8(DD, ED)
    }

    function YD(DD, ED, aD) {
      hE.O0zE(DD, ED, aE(aD))
    }

    function UD(DD, ED, aD) {
      const cD = hE.G89f(DD, ED, aE(aD));
      if (cD[1]) throw oE(cD[0])
    }
    Symbol.dispose && (TD.prototype[Symbol.dispose] = TD.prototype.free);
    const pD = ["default", "low-power", "high-performance"];
    let gD = 0;

    function ZD(DD) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const ED = gD;
      return new FinalizationRegistry((aD => {
        ED === gD && void 0 !== hE && DD(aD)
      }))
    }

    function OD(DD) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgl's ${DD} was used after its instance was recycled (__wbg_reset)`)
    }
    let dD = ZD((DD => hE.x03X(DD, 1))),
      DE = ZD((DD => hE.cph7(DD, 1))),
      EE = ZD((DD => hE.eycg(DD, 1)));

    function aE(DD) {
      KE === tE.length && tE.push(tE.length + 1);
      const ED = KE;
      return KE = tE[ED], tE[ED] = DD, ED
    }

    function cE(DD, ED) {
      if (!(DD instanceof ED)) throw new Error(`expected instance of ${ED.name}`)
    }
    let mE = ZD((DD => hE.WE5f(DD.a, DD.b)));

    function kE(DD) {
      const ED = typeof DD;
      if ("number" == ED || "boolean" == ED || null == DD) return `${DD}`;
      if ("string" == ED) return `"${DD}"`;
      if ("symbol" == ED) {
        const ED = DD.description;
        return null == ED ? "Symbol" : `Symbol(${ED})`
      }
      if ("function" == ED) {
        const ED = DD.name;
        return "string" == typeof ED && ED.length > 0 ? `Function(${ED})` : "Function"
      }
      if (Array.isArray(DD)) {
        const ED = DD.length;
        let aD = "[";
        ED > 0 && (aD += kE(DD[0]));
        for (let cD = 1; cD < ED; cD++) aD += ", " + kE(DD[cD]);
        return aD += "]", aD
      }
      const aD = /\[object ([^\]]+)\]/.exec(toString.call(DD));
      let cD;
      if (!(aD && aD.length > 1)) return toString.call(DD);
      if (cD = aD[1], "Object" == cD) try {
        return "Object(" + JSON.stringify(DD) + ")"
      } catch (mD) {
        return "Object"
      }
      return DD instanceof Error ? `${DD.name}: ${DD.message}\n${DD.stack}` : cD
    }

    function TE(DD, ED) {
      return DD >>>= 0, FE().subarray(DD / 8, DD / 8 + ED)
    }

    function vE(DD, ED) {
      return DD >>>= 0,
        function() {
          null !== VE && 0 !== VE.byteLength || (VE = new Int32Array(hE.memory.buffer));
          return VE
        }().subarray(DD / 4, DD / 4 + ED)
    }

    function nE(DD, ED) {
      DD >>>= 0;
      const aD = yE(),
        cD = [];
      for (let mD = DD; mD < DD + 4 * ED; mD += 4) cD.push(oE(aD.getUint32(mD, !0)));
      return cD
    }

    function sE(DD, ED) {
      return DD >>>= 0, ME().subarray(DD / 4, DD / 4 + ED)
    }

    function IE(DD, ED) {
      return DD >>>= 0, PE().subarray(DD / 1, DD / 1 + ED)
    }
    let uE = null;

    function yE() {
      return null !== uE && uE.buffer === hE.memory.buffer || (uE = new DataView(hE.memory.buffer)), uE
    }
    let SE = null;
    let CE = null;

    function FE() {
      return null !== CE && 0 !== CE.byteLength || (CE = new Float64Array(hE.memory.buffer)), CE
    }
    let jE = null;
    let VE = null;

    function eE(DD, ED) {
      return function(DD, ED) {
        iE += ED, iE >= xE && (LE = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), LE.decode(), iE = ED);
        return LE.decode(PE().subarray(DD, DD + ED))
      }(DD >>> 0, ED)
    }
    let bE = null;

    function WE() {
      return null !== bE && 0 !== bE.byteLength || (bE = new Uint16Array(hE.memory.buffer)), bE
    }
    let wE = null;

    function ME() {
      return null !== wE && 0 !== wE.byteLength || (wE = new Uint32Array(hE.memory.buffer)), wE
    }
    let AE = null;

    function PE() {
      return null !== AE && 0 !== AE.byteLength || (AE = new Uint8Array(hE.memory.buffer)), AE
    }

    function NE(DD) {
      return tE[DD]
    }

    function GE(DD, ED) {
      try {
        return DD.apply(this, ED)
      } catch (aD) {
        hE.Dp9d(aE(aD))
      }
    }
    let tE = new Array(1024).fill(void 0);
    tE.push(void 0, null, !0, !1);
    let KE = tE.length;

    function HE(DD) {
      return void 0 === DD || null === DD
    }

    function QE(DD, ED, aD) {
      const cD = {
          a: DD,
          b: ED,
          cnt: 1
        },
        mD = gD,
        kD = function() {
          if (mD !== gD) return;
          cD.cnt++;
          const DD = cD.a;
          cD.a = 0;
          try {
            for (var ED = arguments.length, TD = new Array(ED), vD = 0; vD < ED; vD++) TD[vD] = arguments[vD];
            return aD(DD, cD.b, ...TD)
          } finally {
            cD.a = DD, kD._wbg_cb_unref()
          }
        };
      return kD._wbg_cb_unref = () => {
        mD === gD && 0 === --cD.cnt && (hE.WE5f(cD.a, cD.b), cD.a = 0, mE.unregister(cD))
      }, mE.register(kD, cD, cD), kD
    }

    function rE(DD, ED) {
      const aD = ED(2 * DD.length, 2) >>> 0;
      return WE().set(DD, aD / 2), YE = DD.length, aD
    }

    function qE(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0;
      return ME().set(DD, aD / 4), YE = DD.length, aD
    }

    function BE(DD, ED) {
      const aD = ED(1 * DD.length, 1) >>> 0;
      return PE().set(DD, aD / 1), YE = DD.length, aD
    }

    function JE(DD, ED) {
      const aD = ED(8 * DD.length, 8) >>> 0;
      return FE().set(DD, aD / 8), YE = DD.length, aD
    }

    function RE(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0,
        cD = yE();
      for (let mD = 0; mD < DD.length; mD++) cD.setUint32(aD + 4 * mD, aE(DD[mD]), !0);
      return YE = DD.length, aD
    }

    function XE(DD, ED, aD) {
      if (void 0 === aD) {
        const aD = zE.encode(DD),
          cD = ED(aD.length, 1) >>> 0;
        return PE().subarray(cD, cD + aD.length).set(aD), YE = aD.length, cD
      }
      let cD = DD.length,
        mD = ED(cD, 1) >>> 0;
      const kD = PE();
      let TD = 0;
      for (; TD < cD; TD++) {
        const ED = DD.charCodeAt(TD);
        if (ED > 127) break;
        kD[mD + TD] = ED
      }
      if (TD !== cD) {
        0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
        const ED = PE().subarray(mD + TD, mD + cD);
        TD += zE.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
      }
      return YE = TD, mD
    }

    function oE(DD) {
      const ED = NE(DD);
      return function(DD) {
        DD < 1028 || (tE[DD] = KE, KE = DD)
      }(DD), ED
    }
    let LE = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    LE.decode();
    const xE = 2146435072;
    let iE = 0;
    const zE = new TextEncoder;
    "encodeInto" in zE || (zE.encodeInto = function(DD, ED) {
      const aD = zE.encode(DD);
      return ED.set(aD), {
        read: DD.length,
        written: aD.length
      }
    });
    let fE, lE, hE, YE = 0;

    function UE(DD, ED) {
      return lE = DD, hE = DD.exports, fE = ED, uE = null, SE = null, CE = null, jE = null, VE = null, bE = null, wE = null, AE = null, hE.mFse(), hE
    }

    function pE(DD, ED) {
      if (void 0 !== hE) return hE;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD,
        memory: ED
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const aD = lD(ED);
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return UE(new WebAssembly.Instance(DD, aD), DD)
    }
    async function gE(DD, ED) {
      if (void 0 !== hE) return hE;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD,
        memory: ED
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const aD = lD(ED);
      ("string" === typeof DD || "function" === typeof Request && DD instanceof Request || "function" === typeof URL && DD instanceof URL) && (DD = fetch(DD));
      const {
        instance: cD,
        module: mD
      } = await async function(DD, ED) {
        if ("function" === typeof Response && DD instanceof Response) {
          if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(DD, ED)
          } catch (aD) {
            if (! function(DD) {
                switch (DD) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(DD.type) || "application/wasm" === DD.headers.get("Content-Type")) throw aD;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", aD)
          }
          const cD = await DD.arrayBuffer();
          return await WebAssembly.instantiate(cD, ED)
        } {
          const aD = await WebAssembly.instantiate(DD, ED);
          return aD instanceof WebAssembly.Instance ? {
            instance: aD,
            module: DD
          } : aD
        }
      }(await DD, aD);
      return UE(cD, mD)
    }

    function ZE() {
      hE = void 0, lE = void 0, uE = null, SE = null, CE = null, jE = null, VE = null, bE = null, wE = null, AE = null, tE = new Array(1024).fill(void 0), tE.push(void 0, null, !0, !1), KE = tE.length, gD++, dD = ZD((DD => hE.x03X(DD, 1))), DE = ZD((DD => hE.cph7(DD, 1))), EE = ZD((DD => hE.eycg(DD, 1))), mE = ZD((DD => hE.WE5f(DD.a, DD.b)))
    }
    const OE = {
      name: "bloxd_wasm_webgl",
      url: () => new aD.U(aD(46119)),
      init: gE,
      bindings: cD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);