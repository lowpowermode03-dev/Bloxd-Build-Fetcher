export const id = 7;
export const ids = [7];
export const modules = {
  46105: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_webgpu_bg.8d701572bfcf0a2e953d.wasm"
  },
  46099: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      bloxdWasmWebgpu: () => Aa
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      KC: () => mD,
      TY: () => kD,
      Renderer: () => TD,
      Oy: () => Ma,
      FD: () => vD,
      default: () => wa,
      uL: () => nD,
      initSync: () => Wa,
      HD: () => sD,
      EY: () => ID,
      pL: () => uD,
      DS: () => yD,
      aS: () => SD,
      cS: () => CD,
      mS: () => FD,
      kS: () => jD,
      TS: () => VD,
      vS: () => eD,
      FY: () => bD,
      zC: () => WD,
      nS: () => wD,
      VY: () => MD,
      bY: () => AD,
      rY: () => PD,
      JY: () => ND,
      RY: () => GD,
      fY: () => tD,
      pY: () => KD,
      YL: () => HD,
      dL: () => QD,
      ZY: () => rD,
      kU: () => qD,
      IU: () => BD,
      PU: () => JD,
      Nx: () => RD,
      sS: () => XD,
      uS: () => oD,
      KU: () => LD
    });
    class mD {
      __destroy_into_raw() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, KE.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== NE) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        Va.sFIw(DD, 0)
      }
      static Cx() {
        return Va.BohW() >>> 0
      }
      rU() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.grrG(this.__wbg_ptr)
      }
      hU() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.UB2j(this.__wbg_ptr) >>> 0
      }
      pU(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.hQyh(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      Dp(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.di1l(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      kp() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.omOx(this.__wbg_ptr) >>> 0
      }
      Cp(DD, ED, aD, cD, mD, kD, TD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.E1rD(this.__wbg_ptr, DD, ED, aD, cD, mD, kD, TD)
      }
      Qp(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.HOt3(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      Bp() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.RUI1(this.__wbg_ptr) >>> 0
      }
      sZ() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.c7Js(this.__wbg_ptr) >>> 0
      }
      bZ() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.OYZf(this.__wbg_ptr) >>> 0
      }
      craft(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.NjRi(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      wZ(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.S3ZC(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      HZ() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.GEPJ(this.__wbg_ptr) >>> 0
      }
      W8(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.Ycx6(this.__wbg_ptr, DD) >>> 0
      }
      K8(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.B1HB(this.__wbg_ptr, DD, ED, aD, cD, mD, kD) >>> 0
      }
      I9() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.UsPL(this.__wbg_ptr) >>> 0
      }
      G9() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.eZTp(this.__wbg_ptr) >>> 0
      }
      K9(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.u9iP(this.__wbg_ptr, DD) >>> 0
      }
      W4(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.yxZv(this.__wbg_ptr, DD) >>> 0
      }
      K4(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.Gf1I(this.__wbg_ptr, DD) >>> 0
      }
      O4(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.x23w(this.__wbg_ptr, DD) >>> 0
      }
      I6(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.GU6l(this.__wbg_ptr, DD) >>> 0
      }
      w6() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.NQTw(this.__wbg_ptr);
        var ED = LE(DD[0], DD[1]).slice();
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      frame(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.lek1(this.__wbg_ptr, DD, ED, aD, cD, mD, kD) >>> 0
      }
      f6(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return 0 !== Va.NTzg(this.__wbg_ptr, DD)
      }
      xC() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.LxYg(this.__wbg_ptr) >>> 0
      }
      I5(DD, ED) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.Upxi(this.__wbg_ptr, DD, ED) >>> 0
      }
      o5(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.ekdd(this.__wbg_ptr, DD) >>> 0
      }
      R0() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.mTEJ(this.__wbg_ptr) >>> 0
      }
      E_() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.tJPS(this.__wbg_ptr) >>> 0
      }
      AC() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.I1ZU(this.__wbg_ptr) >>> 0
      }
      m_(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.okZz(this.__wbg_ptr, DD, ED, aD, cD, mD) >>> 0
      }
      k_(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.h652(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      T_(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.QcAK(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      v_(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.rC9I(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      n_(DD, ED) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.GcsQ(this.__wbg_ptr, DD, ED) >>> 0
      }
      y_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.cXdI(this.__wbg_ptr, DD) >>> 0
      }
      DH() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.NxOm(this.__wbg_ptr) >>> 0
      }
      S_() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.m89p(this.__wbg_ptr) >>> 0
      }
      rC() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.BC8E(this.__wbg_ptr) >>> 0
      }
      F_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.VVUH(this.__wbg_ptr, DD) >>> 0
      }
      j_() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.UpPM(this.__wbg_ptr) >>> 0
      }
      e_() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.uhbc(this.__wbg_ptr) >>> 0
      }
      constructor(DD, ED) {
        const aD = Va.skU6(DD, ED);
        return this.__wbg_ptr = aD, this.__wbg_generation = NE, KE.register(this, this.__wbg_ptr, this), this
      }
      b_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.u2Yq(this.__wbg_ptr, DD) >>> 0
      }
      dC() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.I619(this.__wbg_ptr) >>> 0
      }
      M_(DD, ED) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.RMmy(this.__wbg_ptr, DD, ED) >>> 0
      }
      N_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.ek3J(this.__wbg_ptr, DD) >>> 0
      }
      Q_(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.yeRV(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      P_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.x11r(this.__wbg_ptr, DD) >>> 0
      }
      r_() {
        this.__wbg_generation !== NE && tE("KC"), Va.V9ZZ(this.__wbg_ptr)
      }
      q_() {
        this.__wbg_generation !== NE && tE("KC"), Va.LN1A(this.__wbg_ptr)
      }
      QC(DD, ED) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.mPn1(this.__wbg_ptr, DD, ED) >>> 0
      }
      B_(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.Dfjz(this.__wbg_ptr, DD)
      }
      J_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.Bz0L(this.__wbg_ptr, DD)
      }
      R_() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.oaeD(this.__wbg_ptr) >>> 0
      }
      RC() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.YM1M(this.__wbg_ptr) >>> 0
      }
      L_() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.H0Q0(this.__wbg_ptr) >>> 0
      }
      VZ(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.FMWJ(this.__wbg_ptr, DD) >>> 0
      }
      x_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.Z804(this.__wbg_ptr, DD) >>> 0
      }
      i_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.Kl5P(this.__wbg_ptr, DD) >>> 0
      }
      f_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.khgB(this.__wbg_ptr, DD) >>> 0
      }
      salvage(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.WzUL(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      l_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.f0g9(this.__wbg_ptr, DD) >>> 0
      }
      h_() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.EHAR(this.__wbg_ptr) >>> 0
      }
      Y_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.dGQq(this.__wbg_ptr, DD) >>> 0
      }
      JC(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.idkb(this.__wbg_ptr, DD)
      }
      U_(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.vjzI(this.__wbg_ptr, DD)
      }
      p_(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return 0 !== Va.thyU(this.__wbg_ptr, rE(DD))
      }
      Y1(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.Qzaq(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      iL(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        const cD = sa(DD, Va.FBdb, Va.I5im),
          mD = ea,
          kD = ka(ED, Va.FBdb),
          TD = ea,
          vD = va(aD, Va.FBdb),
          nD = ea;
        return 0 !== Va.mOzi(this.__wbg_ptr, cD, mD, kD, TD, vD, nD)
      }
      Z2(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.RUZq(this.__wbg_ptr, DD)
      }
      N7(DD, ED) {
        this.__wbg_generation !== NE && tE("KC");
        return 0 !== Va.IT7d(this.__wbg_ptr, DD, ED)
      }
      I3(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.H1Sd(this.__wbg_ptr, DD) >>> 0
      }
      qC(DD, ED) {
        this.__wbg_generation !== NE && tE("KC"), Va.VmyZ(this.__wbg_ptr, DD, ED)
      }
      H6(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.Ab3u(this.__wbg_ptr, rE(DD))
      }
      K3(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.F5yU(this.__wbg_ptr, DD)
      }
      DDD(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.oe70(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      EDD(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.ttZ3(this.__wbg_ptr, DD) >>> 0
      }
      aDD(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.ycwd(this.__wbg_ptr, DD)
      }
      Ix(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.OOMj(this.__wbg_ptr, DD)
      }
      cDD(DD) {
        this.__wbg_generation !== NE && tE("KC"), qE(DD, TD), DD.__wbg_generation !== NE && tE("Renderer");
        var ED = DD.__destroy_into_raw();
        Va.GUVU(this.__wbg_ptr, ED)
      }
      kDD(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== NE && tE("KC");
        var TD = aa(DD) ? 0 : ma(DD, Va.FBdb),
          vD = ea;
        const nD = Ta(ED, Va.FBdb),
          sD = ea,
          ID = na(aD, Va.FBdb),
          uD = ea,
          yD = ka(cD, Va.FBdb),
          SD = ea;
        return 0 !== Va.N6NY(this.__wbg_ptr, TD, vD, nD, sD, ID, uD, yD, SD, mD, kD)
      }
      hK(DD, ED) {
        this.__wbg_generation !== NE && tE("KC");
        return 0 !== Va.Cgax(this.__wbg_ptr, DD, ED)
      }
      TDD(DD) {
        this.__wbg_generation !== NE && tE("KC"), Va.LDbZ(this.__wbg_ptr, !aa(DD), aa(DD) ? 0 : DD)
      }
      vDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== NE && tE("KC");
        var kD = aa(mD) ? 0 : Ta(mD, Va.FBdb),
          TD = ea;
        Va.HYJK(this.__wbg_ptr, DD, ED, aD, cD, kD, TD)
      }
      nDD(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("KC");
        const mD = na(DD, Va.FBdb),
          kD = ea,
          TD = ka(ED, Va.FBdb),
          vD = ea,
          nD = na(aD, Va.FBdb),
          sD = ea;
        return 0 !== Va.sOZn(this.__wbg_ptr, mD, kD, TD, vD, nD, sD, aa(cD) ? 0 : rE(cD))
      }
      IDD(DD) {
        this.__wbg_generation !== NE && tE("KC");
        const ED = sa(DD, Va.FBdb, Va.I5im),
          aD = ea;
        return 0 !== Va.NNmJ(this.__wbg_ptr, ED, aD)
      }
      uDD() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.JNTS(this.__wbg_ptr);
        return DD === Number.MAX_SAFE_INTEGER ? void 0 : DD
      }
      yDD(DD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.EoiF(this.__wbg_ptr, DD) >>> 0
      }
      Kx() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.GZKY(this.__wbg_ptr) >>> 0
      }
      SDD() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.amjD(this.__wbg_ptr);
        var ED = LE(DD[0], DD[1]).slice();
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      CDD() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.K6KQ(this.__wbg_ptr);
        return 16777215 === DD ? void 0 : 0 !== DD
      }
      BC(DD) {
        this.__wbg_generation !== NE && tE("KC");
        const ED = Va.sMda(this.__wbg_ptr, DD);
        var aD = RE(ED[0], ED[1]).slice();
        return Va.U7pf(ED[0], 8 * ED[1], 8), aD
      }
      FDD() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.n7B6(this.__wbg_ptr);
        var ED = XE(DD[0], DD[1]);
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      YV() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.lwpn(this.__wbg_ptr);
        var ED = LE(DD[0], DD[1]).slice();
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      jDD() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.o9xr(this.__wbg_ptr);
        var ED = XE(DD[0], DD[1]);
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      VDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== NE && tE("KC");
        return Va.H3XL(this.__wbg_ptr, DD, ED, aD, cD, mD) >>> 0
      }
      eDD() {
        this.__wbg_generation !== NE && tE("KC");
        const DD = Va.elac(this.__wbg_ptr);
        var ED = XE(DD[0], DD[1]);
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      u6(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("KC");
        const cD = ka(DD, Va.FBdb),
          mD = ea;
        Va.mYfa(this.__wbg_ptr, cD, mD, ED, aa(aD) ? 16777215 : aD ? 1 : 0)
      }
      bDD() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.juKE(this.__wbg_ptr) >>> 0
      }
      WDD() {
        this.__wbg_generation !== NE && tE("KC");
        return Va.c5dR(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (mD.prototype[Symbol.dispose] = mD.prototype.free);
    class kD {
      __destroy_into_raw() {
        this.__wbg_generation !== NE && tE("TY");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, HE.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== NE) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        Va.mtdi(DD, 0)
      }
      attach(DD) {
        this.__wbg_generation !== NE && tE("TY"), qE(DD, mD), DD.__wbg_generation !== NE && tE("KC");
        return 0 !== Va.kOiS(this.__wbg_ptr, DD.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== NE && tE("TY");
        return 0 !== Va.owNS(this.__wbg_ptr)
      }
      close(DD) {
        this.__wbg_generation !== NE && tE("TY");
        const ED = Va.N5Ar(this.__wbg_ptr, DD);
        var aD = xE(ED[0], ED[1]).slice();
        return Va.U7pf(ED[0], 1 * ED[1], 1), aD
      }
      wDD() {
        this.__wbg_generation !== NE && tE("TY");
        return Va.zBjA(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== NE && tE("TY"), Va.aTjc(this.__wbg_ptr)
      }
      MDD(DD) {
        this.__wbg_generation !== NE && tE("TY");
        return Va.LTyh(this.__wbg_ptr, DD)
      }
      PDD() {
        this.__wbg_generation !== NE && tE("TY");
        return Va.Ki0o(this.__wbg_ptr) >>> 0
      }
      NDD() {
        this.__wbg_generation !== NE && tE("TY");
        return Va.gnC2(this.__wbg_ptr) >>> 0
      }
      frame(DD) {
        this.__wbg_generation !== NE && tE("TY");
        return Va.wqgh(this.__wbg_ptr, DD) >>> 0
      }
      tDD(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("TY");
        const mD = Ta(cD, Va.FBdb),
          kD = ea;
        return Va.As1f(this.__wbg_ptr, DD, ED, aD, mD, kD)
      }
      KDD() {
        this.__wbg_generation !== NE && tE("TY");
        return 0 !== Va.Pl4b(this.__wbg_ptr)
      }
      QDD(DD, ED) {
        this.__wbg_generation !== NE && tE("TY");
        const aD = Ta(ED, Va.FBdb),
          cD = ea;
        Va.zjQZ(this.__wbg_ptr, DD, aD, cD)
      }
      constructor() {
        const DD = Va.OVVJ();
        return this.__wbg_ptr = DD, this.__wbg_generation = NE, HE.register(this, this.__wbg_ptr, this), this
      }
      open(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("TY");
        return 0 !== Va.YYeQ(this.__wbg_ptr, DD, ED, aD, cD)
      }
      orbit(DD) {
        this.__wbg_generation !== NE && tE("TY");
        const ED = Va.c2E9(this.__wbg_ptr, DD);
        var aD = RE(ED[0], ED[1]).slice();
        return Va.U7pf(ED[0], 8 * ED[1], 8), aD
      }
      GDD() {
        this.__wbg_generation !== NE && tE("TY");
        const DD = Va.ETmI(this.__wbg_ptr);
        var ED = LE(DD[0], DD[1]).slice();
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      replay(DD) {
        this.__wbg_generation !== NE && tE("TY");
        return Va.w5go(this.__wbg_ptr, DD) >>> 0
      }
      resize(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("TY"), Va.qPGg(this.__wbg_ptr, DD, ED, aD)
      }
      rDD(DD) {
        this.__wbg_generation !== NE && tE("TY");
        const ED = Ta(DD, Va.FBdb),
          aD = ea;
        return 0 !== Va.u4Xk(this.__wbg_ptr, ED, aD)
      }
      qDD(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== NE && tE("TY");
        const TD = va(aD, Va.FBdb),
          vD = ea,
          nD = sa(cD, Va.FBdb, Va.I5im),
          sD = ea,
          ID = sa(mD, Va.FBdb, Va.I5im),
          uD = ea,
          yD = va(kD, Va.FBdb),
          SD = ea;
        Va.oGJF(this.__wbg_ptr, DD, ED, TD, vD, nD, sD, ID, uD, yD, SD)
      }
      JDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== NE && tE("TY");
        const kD = sa(ED, Va.FBdb, Va.I5im),
          TD = ea;
        return Va.jsdi(this.__wbg_ptr, DD, kD, TD, aD, cD, mD) >>> 0
      }
      RDD(DD) {
        this.__wbg_generation !== NE && tE("TY"), Va.R9Dc(this.__wbg_ptr, DD)
      }
      XDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== NE && tE("TY");
        const kD = sa(aD, Va.FBdb, Va.I5im),
          TD = ea;
        return Va.fcf1(this.__wbg_ptr, DD, ED, kD, TD, cD, mD) >>> 0
      }
      oDD(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("TY");
        const mD = sa(ED, Va.FBdb, Va.I5im),
          kD = ea,
          TD = sa(aD, Va.FBdb, Va.I5im),
          vD = ea,
          nD = sa(cD, Va.FBdb, Va.I5im),
          sD = ea;
        Va.cYRG(this.__wbg_ptr, DD, mD, kD, TD, vD, nD, sD)
      }
      LDD(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("TY"), Va.BLXn(this.__wbg_ptr, DD, ED, aD, cD)
      }
      iDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== NE && tE("TY");
        const kD = sa(aD, Va.FBdb, Va.I5im),
          TD = ea,
          vD = sa(cD, Va.FBdb, Va.I5im),
          nD = ea;
        return Va.IIVI(this.__wbg_ptr, DD, ED, kD, TD, vD, nD, mD) >>> 0
      }
      BDD(DD, ED, aD, cD) {
        this.__wbg_generation !== NE && tE("TY");
        const mD = sa(ED, Va.FBdb, Va.I5im),
          kD = ea,
          TD = ka(aD, Va.FBdb),
          vD = ea;
        return Va.V91Q(this.__wbg_ptr, DD, mD, kD, TD, vD, cD) >>> 0
      }
      cDD(DD) {
        this.__wbg_generation !== NE && tE("TY"), qE(DD, TD), DD.__wbg_generation !== NE && tE("Renderer");
        var ED = DD.__destroy_into_raw();
        return 0 !== Va.R8QZ(this.__wbg_ptr, ED)
      }
      zDD(DD, ED, aD) {
        this.__wbg_generation !== NE && tE("TY");
        const cD = va(aD, Va.FBdb),
          mD = ea;
        Va.w7HD(this.__wbg_ptr, DD, ED, cD, mD)
      }
      kDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== NE && tE("TY");
        var kD = aa(DD) ? 0 : ma(DD, Va.FBdb),
          TD = ea;
        const vD = Ta(ED, Va.FBdb),
          nD = ea,
          sD = na(aD, Va.FBdb),
          ID = ea,
          uD = ka(cD, Va.FBdb),
          yD = ea;
        return 0 !== Va.gUop(this.__wbg_ptr, kD, TD, vD, nD, sD, ID, uD, yD, mD)
      }
      hK(DD, ED) {
        this.__wbg_generation !== NE && tE("TY");
        return 0 !== Va.g9yU(this.__wbg_ptr, DD, ED)
      }
      fDD() {
        this.__wbg_generation !== NE && tE("TY");
        const DD = Va.gNKc(this.__wbg_ptr);
        var ED = LE(DD[0], DD[1]).slice();
        return Va.U7pf(DD[0], 4 * DD[1], 4), ED
      }
      lDD(DD) {
        this.__wbg_generation !== NE && tE("TY");
        const ED = Va.Ug4Z(this.__wbg_ptr, DD);
        var aD = xE(ED[0], ED[1]).slice();
        return Va.U7pf(ED[0], 1 * ED[1], 1), aD
      }
      hDD(DD) {
        this.__wbg_generation !== NE && tE("TY");
        const ED = Va.XW5x(this.__wbg_ptr, DD);
        var aD = LE(ED[0], ED[1]).slice();
        return Va.U7pf(ED[0], 4 * ED[1], 4), aD
      }
      turn(DD, ED) {
        this.__wbg_generation !== NE && tE("TY"), Va.ZhHg(this.__wbg_ptr, DD, ED)
      }
    }
    Symbol.dispose && (kD.prototype[Symbol.dispose] = kD.prototype.free);
    class TD {
      static __wrap(DD) {
        const ED = Object.create(TD.prototype);
        return ED.__wbg_ptr = DD, ED.__wbg_generation = NE, QE.register(ED, ED.__wbg_ptr, ED), ED
      }
      __destroy_into_raw() {
        this.__wbg_generation !== NE && tE("Renderer");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, QE.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== NE) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        Va.SOl9(DD, 0)
      }
    }

    function vD(DD, ED) {
      const aD = sa(DD, Va.FBdb, Va.I5im),
        cD = ea,
        mD = Va.baT3(aD, cD, ED);
      if (mD[1]) throw Ia(mD[0])
    }

    function nD() {
      return 0 !== Va.wFcE()
    }

    function sD() {
      Va.mfui()
    }

    function ID(DD) {
      return Va.eDHh(DD)
    }

    function uD() {
      return Va.fJyE()
    }

    function yD() {
      return Va.D8Ot() >>> 0
    }

    function SD(DD) {
      return 0 !== Va.hgwX(DD)
    }

    function CD(DD) {
      return 0 !== Va.Ejs8(DD)
    }

    function FD(DD) {
      Va.mWU0(DD)
    }

    function jD() {
      return Va.TlQk() >>> 0
    }

    function VD() {
      return Va.aF5m() >>> 0
    }

    function eD() {
      return 0 !== Va.jJTe()
    }

    function bD(DD) {
      Va.i8E3(aa(DD) ? 0 : rE(DD))
    }

    function WD(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD) {
      return Ia(Va.jRcx(rE(DD), ED, rE(aD), cD, mD, kD, TD, aa(vD) ? 16777215 : vD ? 1 : 0, nD, aa(sD) ? Number.MAX_SAFE_INTEGER : sD >>> 0, ID, uD, aa(yD) ? Number.MAX_SAFE_INTEGER : yD >>> 0, aa(SD) ? Number.MAX_SAFE_INTEGER : SD >>> 0, aa(CD) ? 16777215 : CD ? 1 : 0, aa(FD) ? 16777215 : FD ? 1 : 0, aa(jD) ? 16777215 : jD ? 1 : 0, aa(VD) ? 16777215 : VD ? 1 : 0))
    }

    function wD() {
      return Va.y3tu() >>> 0
    }

    function MD(DD, ED) {
      Va.rM6B(DD, rE(ED))
    }

    function AD(DD, ED) {
      Va.BztA(DD, rE(ED))
    }

    function PD(DD, ED) {
      Va.PkXf(DD, rE(ED))
    }

    function ND(DD) {
      Va.jBj1(DD)
    }

    function GD(DD) {
      Va.j7on(DD)
    }

    function tD(DD) {
      const ED = Ta(DD, Va.FBdb),
        aD = ea;
      return 0 !== Va.VKlG(ED, aD)
    }

    function KD(DD) {
      Va.JD7T(DD)
    }

    function HD(DD) {
      var ED = aa(DD) ? 0 : Ta(DD, Va.FBdb),
        aD = ea;
      const cD = Va.zdGX(ED, aD);
      let mD;
      return 0 !== cD[0] && (mD = XE(cD[0], cD[1]), Va.U7pf(cD[0], 4 * cD[1], 4)), mD
    }

    function QD(DD, ED, aD) {
      Va.uDs5(DD, ED, aD)
    }

    function rD(DD) {
      Va.ahsm(DD)
    }

    function qD() {
      const DD = Va.M04W();
      let ED;
      return 0 !== DD[0] && (ED = hE(DD[0], DD[1]), Va.U7pf(DD[0], 1 * DD[1], 1)), ED
    }

    function BD() {
      const DD = Va.h2Bo();
      let ED;
      return 0 !== DD[0] && (ED = hE(DD[0], DD[1]), Va.U7pf(DD[0], 1 * DD[1], 1)), ED
    }

    function JD() {
      const DD = Va.Vo1r();
      let ED;
      return 0 !== DD[0] && (ED = hE(DD[0], DD[1]), Va.U7pf(DD[0], 1 * DD[1], 1)), ED
    }

    function RD(DD, ED) {
      const aD = Va.JHRq(DD, ED);
      let cD;
      return 0 !== aD[0] && (cD = hE(aD[0], aD[1]), Va.U7pf(aD[0], 1 * aD[1], 1)), cD
    }

    function XD() {
      let DD, ED;
      try {
        const aD = Va.CLFL();
        return DD = aD[0], ED = aD[1], hE(aD[0], aD[1])
      } finally {
        Va.U7pf(DD, ED, 1)
      }
    }

    function oD(DD) {
      Va.tPG6(rE(DD))
    }

    function LD() {
      return 0 !== Va.aq6E()
    }

    function xD(DD) {
      const ED = {
        __proto__: null,
        K43n: function(DD, ED) {
          return rE(Error(hE(DD, ED)))
        },
        ghvi: function(DD) {
          return rE(OE(DD).Window)
        },
        cdfk: function(DD) {
          return rE(OE(DD).WorkerGlobalScope)
        },
        y7j1: function(DD, ED) {
          const aD = sa(JE(OE(ED)), Va.FBdb, Va.I5im),
            cD = ea;
          zE().setInt32(DD + 4, cD, !0), zE().setInt32(DD + 0, aD, !0)
        },
        KfJr: function(DD) {
          return "function" === typeof OE(DD)
        },
        WGYd: function(DD) {
          return null === OE(DD)
        },
        X7wZ: function(DD) {
          const ED = OE(DD);
          return "object" === typeof ED && null !== ED
        },
        uNV3: function(DD) {
          return "string" === typeof OE(DD)
        },
        NvEN: function(DD) {
          return void 0 === OE(DD)
        },
        F4mc: function(DD, ED) {
          const aD = OE(ED),
            cD = "number" === typeof aD ? aD : void 0;
          zE().setFloat64(DD + 8, aa(cD) ? 0 : cD, !0), zE().setInt32(DD + 0, !aa(cD), !0)
        },
        q1sJ: function(DD) {
          throw Ia(DD)
        },
        JDRh: function(DD, ED) {
          const aD = OE(ED),
            cD = "string" === typeof aD ? aD : void 0;
          var mD = aa(cD) ? 0 : sa(cD, Va.FBdb, Va.I5im),
            kD = ea;
          zE().setInt32(DD + 4, kD, !0), zE().setInt32(DD + 0, mD, !0)
        },
        sXWG: function(DD, ED) {
          throw new Error(hE(DD, ED))
        },
        YOjo: function(DD) {
          OE(DD)._wbg_cb_unref()
        },
        xZwm: function() {
          return dE((function(DD, ED, aD) {
            const cD = OE(DD).barRows(OE(ED), aD >>> 0);
            return aa(cD) ? 0 : rE(cD)
          }), arguments)
        },
        s8aC: function(DD, ED) {
          return rE(OE(DD).beginComputePass(OE(ED)))
        },
        nalh: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).beginRenderPass(OE(ED)))
          }), arguments)
        },
        NNSR: function() {
          return dE((function(DD, ED, aD, cD, mD, kD) {
            return rE(OE(DD).call(OE(ED), OE(aD), OE(cD), OE(mD), OE(kD)))
          }), arguments)
        },
        oAsC: function() {
          return dE((function(DD, ED, aD) {
            return rE(OE(DD).call(OE(ED), OE(aD)))
          }), arguments)
        },
        MpDl: function(DD) {
          OE(DD).call()
        },
        zgid: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).call(OE(ED)))
          }), arguments)
        },
        ZcQO: function(DD) {
          OE(DD).close()
        },
        ctfw: function() {
          return dE((function(DD, ED) {
            OE(DD).configure(OE(ED))
          }), arguments)
        },
        LLMN: function() {
          return dE((function(DD, ED, aD, cD, mD, kD) {
            OE(DD).copyBufferToBuffer(OE(ED), aD, OE(cD), mD, kD)
          }), arguments)
        },
        leKS: function() {
          return dE((function(DD, ED, aD, cD) {
            OE(DD).copyExternalImageToTexture(OE(ED), OE(aD), OE(cD))
          }), arguments)
        },
        VwNT: function() {
          return dE((function(DD, ED, aD, cD) {
            OE(DD).copyTextureToTexture(OE(ED), OE(aD), OE(cD))
          }), arguments)
        },
        FebK: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).createBindGroupLayout(OE(ED)))
          }), arguments)
        },
        OExn: function(DD, ED) {
          return rE(OE(DD).createBindGroup(OE(ED)))
        },
        HLiZ: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).createBuffer(OE(ED)))
          }), arguments)
        },
        whcK: function(DD, ED) {
          return rE(OE(DD).createCommandEncoder(OE(ED)))
        },
        qCEB: function(DD, ED) {
          return rE(OE(DD).createComputePipeline(OE(ED)))
        },
        hIMb: function() {
          return dE((function(DD, ED, aD) {
            return rE(OE(DD).createElement(hE(ED, aD)))
          }), arguments)
        },
        NnSY: function(DD, ED) {
          return rE(OE(DD).createPipelineLayout(OE(ED)))
        },
        IBsS: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).createQuerySet(OE(ED)))
          }), arguments)
        },
        j7wH: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).createRenderBundleEncoder(OE(ED)))
          }), arguments)
        },
        IMGz: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).createRenderPipeline(OE(ED)))
          }), arguments)
        },
        Djpn: function(DD, ED) {
          return rE(OE(DD).createSampler(OE(ED)))
        },
        iStM: function(DD, ED) {
          return rE(OE(DD).createShaderModule(OE(ED)))
        },
        Vx2Z: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).createTexture(OE(ED)))
          }), arguments)
        },
        Yoa3: function() {
          return dE((function(DD, ED) {
            return rE(OE(DD).createView(OE(ED)))
          }), arguments)
        },
        pnXr: function() {
          return dE((function(DD, ED) {
            return Reflect.deleteProperty(OE(DD), OE(ED))
          }), arguments)
        },
        zgcy: function(DD, ED) {
          const aD = sa(OE(ED).description, Va.FBdb, Va.I5im),
            cD = ea;
          zE().setInt32(DD + 4, cD, !0), zE().setInt32(DD + 0, aD, !0)
        },
        zspv: function(DD) {
          OE(DD).destroy()
        },
        jkli: function(DD) {
          OE(DD).destroy()
        },
        qC3r: function(DD, ED, aD, cD) {
          OE(DD).dispatchWorkgroups(ED >>> 0, aD >>> 0, cD >>> 0)
        },
        W3tX: function(DD) {
          const ED = OE(DD).document;
          return aa(ED) ? 0 : rE(ED)
        },
        BNZK: function(DD, ED, aD) {
          OE(DD).drawIndexedIndirect(OE(ED), aD)
        },
        Cglf: function(DD, ED, aD, cD, mD, kD) {
          OE(DD).drawIndexed(ED >>> 0, aD >>> 0, cD >>> 0, mD, kD >>> 0)
        },
        TAFo: function(DD, ED, aD, cD, mD) {
          OE(DD).draw(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0)
        },
        j0NG: function(DD) {
          OE(DD).end()
        },
        rQo1: function(DD) {
          OE(DD).end()
        },
        IrmS: function(DD, ED) {
          console.error(hE(DD, ED))
        },
        sNaI: function(DD, ED, aD) {
          OE(DD).executeBundles(oE(ED, aD))
        },
        hoyl: function(DD) {
          return rE(OE(DD).features)
        },
        O6j4: function(DD) {
          return rE(OE(DD).features)
        },
        qa8q: function(DD) {
          return rE(OE(DD).finish())
        },
        I6oi: function(DD) {
          return rE(OE(DD).finish())
        },
        x1Kw: function(DD, ED) {
          return rE(OE(DD).finish(OE(ED)))
        },
        DE3G: function() {
          return dE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            return OE(DD).gameCall(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD)
          }), arguments)
        },
        G1Pc: function() {
          return dE((function(DD, ED, aD, cD) {
            const mD = OE(DD).getContext(hE(ED, aD), OE(cD));
            return aa(mD) ? 0 : rE(mD)
          }), arguments)
        },
        t3er: function() {
          return dE((function(DD, ED, aD, cD) {
            const mD = OE(DD).getContext(hE(ED, aD), OE(cD));
            return aa(mD) ? 0 : rE(mD)
          }), arguments)
        },
        tw3Z: function() {
          return dE((function(DD, ED, aD) {
            const cD = OE(DD).getContext(hE(ED, aD));
            return aa(cD) ? 0 : rE(cD)
          }), arguments)
        },
        Yppg: function() {
          return dE((function(DD, ED, aD) {
            const cD = OE(DD).getContext(hE(ED, aD));
            return aa(cD) ? 0 : rE(cD)
          }), arguments)
        },
        SGjH: function() {
          return dE((function(DD) {
            const ED = OE(DD).getCurrentTexture();
            return aa(ED) ? 0 : rE(ED)
          }), arguments)
        },
        vIpE: function() {
          return dE((function(DD, ED, aD, cD) {
            const mD = OE(ED).getItem(hE(aD, cD));
            var kD = aa(mD) ? 0 : sa(mD, Va.FBdb, Va.I5im),
              TD = ea;
            zE().setInt32(DD + 4, TD, !0), zE().setInt32(DD + 0, kD, !0)
          }), arguments)
        },
        IIAI: function() {
          return dE((function(DD, ED, aD) {
            return rE(OE(DD).getMappedRange(ED, aD))
          }), arguments)
        },
        YQ4V: function(DD) {
          const ED = OE(DD).getPreferredCanvasFormat();
          return (WE.indexOf(ED) + 1 || 102) - 1
        },
        cxey: function() {
          return dE((function(DD, ED) {
            return rE(Reflect.get(OE(DD), OE(ED)))
          }), arguments)
        },
        iSqG: function(DD, ED) {
          return rE(OE(DD)[ED >>> 0])
        },
        Zia7: function(DD, ED, aD, cD) {
          const mD = OE(ED).get(hE(aD, cD));
          var kD = aa(mD) ? 0 : sa(mD, Va.FBdb, Va.I5im),
            TD = ea;
          zE().setInt32(DD + 4, TD, !0), zE().setInt32(DD + 0, kD, !0)
        },
        tje5: function(DD) {
          return rE(OE(DD).gpu)
        },
        li7W: function() {
          return dE((function(DD, ED) {
            return Reflect.has(OE(DD), OE(ED))
          }), arguments)
        },
        K5tX: function(DD, ED, aD) {
          return OE(DD).has(hE(ED, aD))
        },
        sIvO: function(DD) {
          return OE(DD).height
        },
        VjwN: function(DD) {
          console.info(OE(DD))
        },
        IBSv: function(DD) {
          return rE(OE(DD).info)
        },
        Clg1: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof Error
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        Wg4s: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof GPUOutOfMemoryError
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        AUuk: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof GPUValidationError
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        GYnZ: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof HTMLCanvasElement
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        JE5A: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof ImageBitmap
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        GOzQ: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof OffscreenCanvas
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        lgXs: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof Performance
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        UVs8: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof Promise
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        eq1m: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof TypeError
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        cBD1: function(DD) {
          let ED;
          try {
            ED = OE(DD) instanceof Window
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        uxsf: function(DD) {
          return Array.isArray(OE(DD))
        },
        o3KU: function(DD) {
          return OE(DD).isFallbackAdapter
        },
        H3hJ: function(DD, ED) {
          return Object.is(OE(DD), OE(ED))
        },
        T56W: function(DD, ED) {
          const aD = sa(OE(ED).label, Va.FBdb, Va.I5im),
            cD = ea;
          zE().setInt32(DD + 4, cD, !0), zE().setInt32(DD + 0, aD, !0)
        },
        GI5f: function(DD) {
          return OE(DD).length
        },
        v7rj: function(DD) {
          return OE(DD).length
        },
        kBFg: function(DD) {
          return rE(OE(DD).limits)
        },
        x5R7: function(DD) {
          return rE(OE(DD).limits)
        },
        zRiL: function() {
          return dE((function(DD) {
            const ED = OE(DD).localStorage;
            return aa(ED) ? 0 : rE(ED)
          }), arguments)
        },
        DGW6: function(DD) {
          return rE(OE(DD).location)
        },
        yJZT: function(DD) {
          return rE(OE(DD).lost)
        },
        tRHs: function(DD, ED, aD, cD) {
          return rE(OE(DD).mapAsync(ED >>> 0, aD, cD))
        },
        cNM0: function(DD) {
          return OE(DD).maxBindGroupsPlusVertexBuffers
        },
        vTEJ: function(DD) {
          return OE(DD).maxBindGroups
        },
        xtjs: function(DD) {
          return OE(DD).maxBindingsPerBindGroup
        },
        cqHi: function(DD) {
          return OE(DD).maxBufferSize
        },
        LAaH: function(DD) {
          return OE(DD).maxColorAttachmentBytesPerSample
        },
        cloz: function(DD) {
          return OE(DD).maxColorAttachments
        },
        tQrZ: function(DD) {
          return OE(DD).maxComputeInvocationsPerWorkgroup
        },
        sKQW: function(DD) {
          return OE(DD).maxComputeWorkgroupSizeX
        },
        cNcb: function(DD) {
          return OE(DD).maxComputeWorkgroupSizeY
        },
        YO4s: function(DD) {
          return OE(DD).maxComputeWorkgroupSizeZ
        },
        uysM: function(DD) {
          return OE(DD).maxComputeWorkgroupStorageSize
        },
        psXl: function(DD) {
          return OE(DD).maxComputeWorkgroupsPerDimension
        },
        zGqg: function(DD) {
          return OE(DD).maxDynamicStorageBuffersPerPipelineLayout
        },
        p0G8: function(DD) {
          return OE(DD).maxDynamicUniformBuffersPerPipelineLayout
        },
        Smkl: function(DD) {
          return OE(DD).maxInterStageShaderVariables
        },
        PxJM: function(DD) {
          return OE(DD).maxSampledTexturesPerShaderStage
        },
        Pu9I: function(DD) {
          return OE(DD).maxSamplersPerShaderStage
        },
        LZii: function(DD) {
          return OE(DD).maxStorageBufferBindingSize
        },
        jTb7: function(DD) {
          return OE(DD).maxStorageBuffersPerShaderStage
        },
        moUt: function(DD) {
          return OE(DD).maxStorageTexturesPerShaderStage
        },
        fj14: function(DD) {
          return OE(DD).maxTextureArrayLayers
        },
        vpvk: function(DD) {
          return OE(DD).maxTextureDimension1D
        },
        qbA6: function(DD) {
          return OE(DD).maxTextureDimension2D
        },
        Wn7W: function(DD) {
          return OE(DD).maxTextureDimension3D
        },
        u0lJ: function(DD) {
          return OE(DD).maxUniformBufferBindingSize
        },
        Ruo9: function(DD) {
          return OE(DD).maxUniformBuffersPerShaderStage
        },
        wq0C: function(DD) {
          return OE(DD).maxVertexAttributes
        },
        kh4Y: function(DD) {
          return OE(DD).maxVertexBufferArrayStride
        },
        RBbD: function(DD) {
          return OE(DD).maxVertexBuffers
        },
        eTVL: function(DD, ED) {
          const aD = sa(OE(ED).message, Va.FBdb, Va.I5im),
            cD = ea;
          zE().setInt32(DD + 4, cD, !0), zE().setInt32(DD + 0, aD, !0)
        },
        aNcO: function(DD) {
          return rE(OE(DD).message)
        },
        q5lq: function(DD, ED) {
          const aD = sa(OE(ED).message, Va.FBdb, Va.I5im),
            cD = ea;
          zE().setInt32(DD + 4, cD, !0), zE().setInt32(DD + 0, aD, !0)
        },
        CMoW: function(DD) {
          return OE(DD).minStorageBufferOffsetAlignment
        },
        x7YR: function(DD) {
          return OE(DD).minUniformBufferOffsetAlignment
        },
        i2Cg: function(DD) {
          return rE(OE(DD).name)
        },
        G3c5: function(DD) {
          return rE(OE(DD).navigator)
        },
        D8YG: function(DD) {
          return rE(OE(DD).navigator)
        },
        ETss: function(DD, ED) {
          return rE(new Error(hE(DD, ED)))
        },
        rUTM: function(DD, ED) {
          try {
            var aD = {
              a: DD,
              b: ED
            };
            const cD = new Promise(((DD, ED) => {
              const cD = aD.a;
              aD.a = 0;
              try {
                return UD(cD, aD.b, DD, ED)
              } finally {
                aD.a = cD
              }
            }));
            return rE(cD)
          } finally {
            aD.a = 0
          }
        },
        khD0: function() {
          return rE(new Object)
        },
        eYvd: function() {
          return dE((function(DD, ED) {
            return rE(new OffscreenCanvas(DD >>> 0, ED >>> 0))
          }), arguments)
        },
        yVRH: function() {
          return rE(new Array)
        },
        gd8B: function(DD, ED) {
          return rE(new Uint8Array(xE(DD, ED)))
        },
        Srie: function() {
          return rE(new Object)
        },
        pCJE: function(DD, ED) {
          try {
            var aD = {
              a: DD,
              b: ED
            };
            const cD = new Promise(((DD, ED) => {
              const cD = aD.a;
              aD.a = 0;
              try {
                return UD(cD, aD.b, DD, ED)
              } finally {
                aD.a = cD
              }
            }));
            return rE(cD)
          } finally {
            aD.a = 0
          }
        },
        GqHw: function(DD, ED, aD) {
          return rE(new Uint8Array(OE(DD), ED >>> 0, aD >>> 0))
        },
        YIYr: function() {
          return dE((function(DD, ED) {
            return rE(new URLSearchParams(hE(DD, ED)))
          }), arguments)
        },
        Iqyv: function() {
          return performance.now()
        },
        BJgE: function(DD) {
          return Performance.prototype.now.call(OE(DD))
        },
        xGFl: function() {
          return Date.now()
        },
        oYum: function() {
          return Date.now()
        },
        HgSY: function(DD) {
          return rE(OE(DD).onSubmittedWorkDone())
        },
        oKo3: function(DD) {
          return rE(OE(DD).popErrorScope())
        },
        evcS: function(DD) {
          return rE(OE(DD).popErrorScope())
        },
        HjPN: function(DD, ED, aD, cD) {
          return OE(DD).probe(ED >>> 0, aD >>> 0, cD >>> 0)
        },
        OzHu: function(DD, ED, aD) {
          Uint32Array.prototype.set.call(LE(DD, ED), OE(aD))
        },
        unzg: function(DD, ED, aD) {
          Uint8Array.prototype.set.call(xE(DD, ED), OE(aD))
        },
        XmVb: function(DD, ED, aD) {
          OE(DD).pushErrorScope(hE(ED, aD))
        },
        OaZb: function(DD, ED) {
          OE(DD).pushErrorScope(kE[ED])
        },
        PLni: function(DD, ED) {
          return OE(DD).push(OE(ED))
        },
        fG86: function(DD) {
          return rE(OE(DD).queueMicrotask)
        },
        NuyT: function(DD) {
          queueMicrotask(OE(DD))
        },
        QfSv: function(DD) {
          return rE(OE(DD).queue)
        },
        mwXN: function(DD) {
          const ED = OE(DD).reason;
          return (mE.indexOf(ED) + 1 || 3) - 1
        },
        WNfC: function(DD) {
          return rE(Promise.reject(OE(DD)))
        },
        bm4W: function(DD) {
          return rE(TD.__wrap(DD))
        },
        ViCv: function(DD, ED) {
          return rE(OE(DD).requestAdapter(OE(ED)))
        },
        VbSm: function(DD) {
          return rE(OE(DD).requestAdapter())
        },
        pbT3: function(DD, ED) {
          return rE(OE(DD).requestDevice(OE(ED)))
        },
        M1c8: function(DD, ED, aD, cD, mD, kD) {
          OE(DD).resolveQuerySet(OE(ED), aD >>> 0, cD >>> 0, OE(mD), kD >>> 0)
        },
        p8SG: function(DD) {
          return rE(Promise.resolve(OE(DD)))
        },
        Jgg7: function() {
          return dE((function(DD, ED) {
            const aD = sa(OE(ED).search, Va.FBdb, Va.I5im),
              cD = ea;
            zE().setInt32(DD + 4, cD, !0), zE().setInt32(DD + 0, aD, !0)
          }), arguments)
        },
        tAsu: function() {
          return dE((function(DD, ED, aD, cD, mD, kD, TD) {
            OE(DD).setBindGroup(ED >>> 0, OE(aD), LE(cD, mD), kD, TD >>> 0)
          }), arguments)
        },
        cWC2: function(DD, ED, aD) {
          OE(DD).setBindGroup(ED >>> 0, OE(aD))
        },
        rPTe: function(DD, ED, aD) {
          OE(DD).setBindGroup(ED >>> 0, OE(aD))
        },
        BXzv: function() {
          return dE((function(DD, ED, aD, cD, mD, kD, TD) {
            OE(DD).setBindGroup(ED >>> 0, OE(aD), LE(cD, mD), kD, TD >>> 0)
          }), arguments)
        },
        TpZm: function(DD, ED, aD) {
          OE(DD).setBindGroup(ED >>> 0, OE(aD))
        },
        QzDs: function(DD, ED, aD, cD, mD) {
          OE(DD).setIndexBuffer(OE(ED), nE[aD], cD, mD)
        },
        L6Vz: function(DD, ED, aD, cD, mD) {
          OE(DD).setIndexBuffer(OE(ED), nE[aD], cD, mD)
        },
        V91w: function(DD, ED) {
          OE(DD).setPipeline(OE(ED))
        },
        ThkR: function(DD, ED) {
          OE(DD).setPipeline(OE(ED))
        },
        wfRC: function(DD, ED) {
          OE(DD).setPipeline(OE(ED))
        },
        xVOs: function(DD, ED, aD, cD, mD) {
          OE(DD).setScissorRect(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0)
        },
        yFe4: function(DD, ED, aD, cD, mD) {
          OE(DD).setVertexBuffer(ED >>> 0, OE(aD), cD, mD)
        },
        bqyg: function(DD, ED, aD, cD, mD) {
          OE(DD).setVertexBuffer(ED >>> 0, OE(aD), cD, mD)
        },
        smbB: function(DD, ED, aD, cD, mD, kD, TD) {
          OE(DD).setViewport(ED, aD, cD, mD, kD, TD)
        },
        kMZL: function() {
          return dE((function(DD, ED, aD) {
            return Reflect.set(OE(DD), OE(ED), OE(aD))
          }), arguments)
        },
        oppk: function(DD, ED, aD) {
          OE(DD).set(OE(ED), aD >>> 0)
        },
        jlUX: function(DD, ED) {
          OE(DD).a = ED
        },
        jCAc: function(DD, ED) {
          OE(DD).access = jE[ED]
        },
        klnb: function(DD, ED) {
          OE(DD).addressModeU = pD[ED]
        },
        jhVr: function(DD, ED) {
          OE(DD).addressModeV = pD[ED]
        },
        REVm: function(DD, ED) {
          OE(DD).addressModeW = pD[ED]
        },
        HcAB: function(DD, ED) {
          OE(DD).alpha = OE(ED)
        },
        gpqE: function(DD, ED) {
          OE(DD).alphaMode = DE[ED]
        },
        Mixg: function(DD, ED) {
          OE(DD).alphaToCoverageEnabled = 0 !== ED
        },
        zxhR: function(DD, ED) {
          OE(DD).arrayLayerCount = ED >>> 0
        },
        Xgva: function(DD, ED) {
          OE(DD).arrayStride = ED
        },
        ykCZ: function(DD, ED) {
          OE(DD).aspect = eE[ED]
        },
        o46Q: function(DD, ED) {
          OE(DD).aspect = eE[ED]
        },
        vomY: function(DD, ED, aD) {
          OE(DD).attributes = oE(ED, aD)
        },
        Gau8: function(DD, ED) {
          OE(DD).b = ED
        },
        R6fk: function(DD, ED) {
          OE(DD).baseArrayLayer = ED >>> 0
        },
        NeOW: function(DD, ED) {
          OE(DD).baseMipLevel = ED >>> 0
        },
        dAZ2: function(DD, ED) {
          OE(DD).beginningOfPassWriteIndex = ED >>> 0
        },
        Eb6X: function(DD, ED) {
          OE(DD).beginningOfPassWriteIndex = ED >>> 0
        },
        tmDO: function(DD, ED, aD) {
          OE(DD).bindGroupLayouts = oE(ED, aD)
        },
        xT5x: function(DD, ED) {
          OE(DD).binding = ED >>> 0
        },
        rt1r: function(DD, ED) {
          OE(DD).binding = ED >>> 0
        },
        uDnK: function(DD, ED) {
          OE(DD).blend = OE(ED)
        },
        dRgv: function(DD, ED) {
          OE(DD).buffer = OE(ED)
        },
        xcpT: function(DD, ED) {
          OE(DD).buffer = OE(ED)
        },
        BUZH: function(DD, ED, aD) {
          OE(DD).buffers = oE(ED, aD)
        },
        zWzr: function(DD, ED) {
          OE(DD).bytesPerRow = ED >>> 0
        },
        KjKS: function(DD, ED) {
          OE(DD).clearValue = OE(ED)
        },
        i1BZ: function(DD, ED, aD) {
          OE(DD).code = hE(ED, aD)
        },
        s6YH: function(DD, ED) {
          OE(DD).color = OE(ED)
        },
        z2tw: function(DD, ED, aD) {
          OE(DD).colorAttachments = oE(ED, aD)
        },
        u1Sn: function(DD, ED, aD) {
          OE(DD).colorFormats = oE(ED, aD)
        },
        jCkL: function(DD, ED) {
          OE(DD).compare = aE[ED]
        },
        OuBH: function(DD, ED) {
          OE(DD).compute = OE(ED)
        },
        zPp1: function(DD, ED) {
          OE(DD).count = ED >>> 0
        },
        nhPF: function(DD, ED) {
          OE(DD).count = ED >>> 0
        },
        HvCY: function(DD, ED) {
          OE(DD).cullMode = cE[ED]
        },
        eAsJ: function(DD, ED) {
          OE(DD).depthBias = ED
        },
        aRrG: function(DD, ED) {
          OE(DD).depthBiasClamp = ED
        },
        dMJC: function(DD, ED) {
          OE(DD).depthBiasSlopeScale = ED
        },
        vfE2: function(DD, ED) {
          OE(DD).depthClearValue = ED
        },
        TRxc: function(DD, ED) {
          OE(DD).depthCompare = aE[ED]
        },
        m7CW: function(DD, ED) {
          OE(DD).depthFailOp = FE[ED]
        },
        bbGW: function(DD, ED) {
          OE(DD).depthLoadOp = sE[ED]
        },
        ze1S: function(DD, ED) {
          OE(DD).depthOrArrayLayers = ED >>> 0
        },
        a3aM: function(DD, ED) {
          OE(DD).depthReadOnly = 0 !== ED
        },
        p7T1: function(DD, ED) {
          OE(DD).depthReadOnly = 0 !== ED
        },
        ZUs8: function(DD, ED) {
          OE(DD).depthStencilAttachment = OE(ED)
        },
        fhoi: function(DD, ED) {
          OE(DD).depthStencil = OE(ED)
        },
        q0Ya: function(DD, ED) {
          OE(DD).depthStencilFormat = WE[ED]
        },
        IBWX: function(DD, ED) {
          OE(DD).depthStoreOp = VE[ED]
        },
        o4by: function(DD, ED) {
          OE(DD).depthWriteEnabled = 0 !== ED
        },
        b7UO: function(DD, ED) {
          OE(DD).device = OE(ED)
        },
        r1it: function(DD, ED) {
          OE(DD).dimension = bE[ED]
        },
        I2kD: function(DD, ED) {
          OE(DD).dimension = ME[ED]
        },
        xjho: function(DD, ED) {
          OE(DD).dstFactor = ZD[ED]
        },
        vFDA: function(DD, ED) {
          OE(DD).endOfPassWriteIndex = ED >>> 0
        },
        bpkM: function(DD, ED) {
          OE(DD).endOfPassWriteIndex = ED >>> 0
        },
        cv77: function(DD, ED, aD) {
          OE(DD).entries = oE(ED, aD)
        },
        vgpv: function(DD, ED, aD) {
          OE(DD).entries = oE(ED, aD)
        },
        spwg: function(DD, ED, aD) {
          OE(DD).entryPoint = hE(ED, aD)
        },
        Pf6E: function(DD, ED, aD) {
          OE(DD).entryPoint = hE(ED, aD)
        },
        Hc1t: function(DD, ED, aD) {
          OE(DD).entryPoint = hE(ED, aD)
        },
        Rjyz: function(DD, ED) {
          OE(DD).externalTexture = OE(ED)
        },
        JgJ1: function(DD, ED) {
          OE(DD).failOp = FE[ED]
        },
        HZuK: function(DD, ED, aD) {
          OE(DD).featureLevel = hE(ED, aD)
        },
        s8wZ: function(DD, ED) {
          OE(DD).format = WE[ED]
        },
        MCFA: function(DD, ED) {
          OE(DD).format = WE[ED]
        },
        X07b: function(DD, ED) {
          OE(DD).format = AE[ED]
        },
        ZLJr: function(DD, ED) {
          OE(DD).format = WE[ED]
        },
        pcQS: function(DD, ED) {
          OE(DD).format = WE[ED]
        },
        O7dl: function(DD, ED) {
          OE(DD).format = WE[ED]
        },
        WpHG: function(DD, ED) {
          OE(DD).format = WE[ED]
        },
        rG9l: function(DD, ED) {
          OE(DD).fragment = OE(ED)
        },
        sKeh: function(DD, ED) {
          OE(DD).frontFace = vE[ED]
        },
        E8yF: function(DD, ED) {
          OE(DD).g = ED
        },
        cF9d: function(DD, ED) {
          OE(DD).hasDynamicOffset = 0 !== ED
        },
        x9eW: function(DD, ED) {
          OE(DD).height = ED >>> 0
        },
        blh4: function(DD, ED) {
          OE(DD).height = ED >>> 0
        },
        DVDb: function(DD, ED) {
          OE(DD).height = ED >>> 0
        },
        TnPk: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        UJOh: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        AH0T: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        jzwr: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        NHCr: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        ilsD: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        so2u: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        upY5: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        O2OG: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        y6ut: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        BoIh: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        yc0P: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        PuVE: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        hX5m: function(DD, ED, aD) {
          OE(DD).label = hE(ED, aD)
        },
        pyEv: function(DD, ED) {
          OE(DD).layout = OE(ED)
        },
        gGz2: function(DD, ED) {
          OE(DD).layout = OE(ED)
        },
        Y3M0: function(DD, ED) {
          OE(DD).layout = OE(ED)
        },
        C6zq: function(DD, ED) {
          OE(DD).layout = gD[ED]
        },
        E0aO: function(DD, ED) {
          OE(DD).layout = gD[ED]
        },
        lMJp: function(DD, ED) {
          OE(DD).loadOp = sE[ED]
        },
        Ucbk: function(DD, ED) {
          OE(DD).lodMaxClamp = ED
        },
        vbv5: function(DD, ED) {
          OE(DD).lodMinClamp = ED
        },
        KuEM: function(DD, ED) {
          OE(DD).magFilter = TE[ED]
        },
        V3Ti: function(DD, ED) {
          OE(DD).mappedAtCreation = 0 !== ED
        },
        s5WN: function(DD, ED) {
          OE(DD).mask = ED >>> 0
        },
        jAEg: function(DD, ED) {
          OE(DD).maxAnisotropy = ED
        },
        u3gi: function(DD, ED) {
          OE(DD).minBindingSize = ED
        },
        ViTM: function(DD, ED) {
          OE(DD).minFilter = TE[ED]
        },
        XTsD: function(DD, ED) {
          OE(DD).mipLevelCount = ED >>> 0
        },
        OpoE: function(DD, ED) {
          OE(DD).mipLevelCount = ED >>> 0
        },
        hhe7: function(DD, ED) {
          OE(DD).mipLevel = ED >>> 0
        },
        XtmO: function(DD, ED) {
          OE(DD).mipmapFilter = IE[ED]
        },
        Yib3: function(DD, ED) {
          OE(DD).mode = EE[ED]
        },
        ZzRz: function(DD, ED) {
          OE(DD).module = OE(ED)
        },
        GqUr: function(DD, ED) {
          OE(DD).module = OE(ED)
        },
        KTV2: function(DD, ED) {
          OE(DD).module = OE(ED)
        },
        BWnB: function(DD, ED) {
          OE(DD).multisample = OE(ED)
        },
        DFLB: function(DD, ED) {
          OE(DD).multisampled = 0 !== ED
        },
        bSN4: function(DD, ED) {
          OE(DD).offset = ED
        },
        V6CK: function(DD, ED) {
          OE(DD).offset = ED
        },
        QR87: function(DD, ED) {
          OE(DD).offset = ED
        },
        iVHC: function(DD, ED) {
          OE(DD).operation = OD[ED]
        },
        iEc4: function(DD, ED) {
          OE(DD).origin = OE(ED)
        },
        rKGg: function(DD, ED) {
          OE(DD).passOp = FE[ED]
        },
        GA87: function(DD, ED) {
          OE(DD).powerPreference = uE[ED]
        },
        srQu: function(DD, ED) {
          OE(DD).primitive = OE(ED)
        },
        FVLN: function(DD, ED) {
          OE(DD).querySet = OE(ED)
        },
        OovK: function(DD, ED) {
          OE(DD).querySet = OE(ED)
        },
        X381: function(DD, ED) {
          OE(DD).r = ED
        },
        hNLF: function(DD, ED, aD) {
          OE(DD).requiredFeatures = oE(ED, aD)
        },
        l4ZS: function(DD, ED) {
          OE(DD).requiredLimits = OE(ED)
        },
        fGkH: function(DD, ED) {
          OE(DD).resolveTarget = OE(ED)
        },
        aWo3: function(DD, ED) {
          OE(DD).resource = OE(ED)
        },
        PMRT: function(DD, ED) {
          OE(DD).resource = OE(ED)
        },
        iK4b: function(DD, ED) {
          OE(DD).resource = OE(ED)
        },
        OH8B: function(DD, ED) {
          OE(DD).rowsPerImage = ED >>> 0
        },
        nVzi: function(DD, ED) {
          OE(DD).sampleCount = ED >>> 0
        },
        bchb: function(DD, ED) {
          OE(DD).sampleCount = ED >>> 0
        },
        QnU5: function(DD, ED) {
          OE(DD).sampleType = wE[ED]
        },
        DrLI: function(DD, ED) {
          OE(DD).sampler = OE(ED)
        },
        w8qW: function(DD, ED) {
          OE(DD).shaderLocation = ED >>> 0
        },
        MDMC: function(DD, ED) {
          OE(DD).size = ED
        },
        U1hX: function(DD, ED) {
          OE(DD).size = ED
        },
        Ep6K: function(DD, ED) {
          OE(DD).size = OE(ED)
        },
        u8SA: function(DD, ED) {
          OE(DD).srcFactor = ZD[ED]
        },
        SbXy: function(DD, ED) {
          OE(DD).stencilBack = OE(ED)
        },
        N7YU: function(DD, ED) {
          OE(DD).stencilClearValue = ED >>> 0
        },
        YuSl: function(DD, ED) {
          OE(DD).stencilFront = OE(ED)
        },
        h8Iy: function(DD, ED) {
          OE(DD).stencilLoadOp = sE[ED]
        },
        Fh2j: function(DD, ED) {
          OE(DD).stencilReadMask = ED >>> 0
        },
        Ah2P: function(DD, ED) {
          OE(DD).stencilReadOnly = 0 !== ED
        },
        vzaS: function(DD, ED) {
          OE(DD).stencilReadOnly = 0 !== ED
        },
        ldGi: function(DD, ED) {
          OE(DD).stencilStoreOp = VE[ED]
        },
        qSrB: function(DD, ED) {
          OE(DD).stencilWriteMask = ED >>> 0
        },
        NrLD: function(DD, ED) {
          OE(DD).stepMode = PE[ED]
        },
        pWTJ: function(DD, ED) {
          OE(DD).storageTexture = OE(ED)
        },
        HNUV: function(DD, ED) {
          OE(DD).storeOp = VE[ED]
        },
        QBR1: function(DD, ED) {
          OE(DD).stripIndexFormat = nE[ED]
        },
        WXan: function(DD, ED, aD) {
          OE(DD).targets = oE(ED, aD)
        },
        IiaF: function(DD, ED) {
          OE(DD).texture = OE(ED)
        },
        MnzW: function(DD, ED) {
          OE(DD).texture = OE(ED)
        },
        X4Dq: function(DD, ED) {
          OE(DD).timestampWrites = OE(ED)
        },
        JqjW: function(DD, ED) {
          OE(DD).timestampWrites = OE(ED)
        },
        iWe3: function(DD, ED) {
          OE(DD).toneMapping = OE(ED)
        },
        pJ76: function(DD, ED) {
          OE(DD).topology = yE[ED]
        },
        xQAH: function(DD, ED) {
          OE(DD).type = CE[ED]
        },
        dBvn: function(DD, ED) {
          OE(DD).type = dD[ED]
        },
        CCsk: function(DD, ED) {
          OE(DD).type = SE[ED]
        },
        nZSk: function(DD, ED) {
          OE(DD).unclippedDepth = 0 !== ED
        },
        mPoT: function(DD, ED) {
          OE(DD).usage = ED >>> 0
        },
        EtPb: function(DD, ED) {
          OE(DD).usage = ED >>> 0
        },
        n3MS: function(DD, ED) {
          OE(DD).usage = ED >>> 0
        },
        CKZ3: function(DD, ED) {
          OE(DD).usage = ED >>> 0
        },
        SDIB: function(DD, ED) {
          OE(DD).vertex = OE(ED)
        },
        s0Ri: function(DD, ED) {
          OE(DD).viewDimension = ME[ED]
        },
        iI3z: function(DD, ED) {
          OE(DD).viewDimension = ME[ED]
        },
        meGi: function(DD, ED, aD) {
          OE(DD).viewFormats = oE(ED, aD)
        },
        JALV: function(DD, ED, aD) {
          OE(DD).viewFormats = oE(ED, aD)
        },
        LXJQ: function(DD, ED) {
          OE(DD).view = OE(ED)
        },
        Tgnb: function(DD, ED) {
          OE(DD).view = OE(ED)
        },
        ppXS: function(DD, ED) {
          OE(DD).visibility = ED >>> 0
        },
        hs2G: function(DD, ED) {
          OE(DD).width = ED >>> 0
        },
        qbUC: function(DD, ED) {
          OE(DD).width = ED >>> 0
        },
        ePOv: function(DD, ED) {
          OE(DD).width = ED >>> 0
        },
        E79p: function(DD, ED) {
          OE(DD).writeMask = ED >>> 0
        },
        yTtW: function(DD, ED) {
          OE(DD).x = ED >>> 0
        },
        q6td: function(DD, ED) {
          OE(DD).y = ED >>> 0
        },
        Y8LG: function(DD, ED) {
          OE(DD).z = ED >>> 0
        },
        jsko: function() {
          const DD = "undefined" === typeof global ? null : global;
          return aa(DD) ? 0 : rE(DD)
        },
        Ui3G: function() {
          const DD = "undefined" === typeof globalThis ? null : globalThis;
          return aa(DD) ? 0 : rE(DD)
        },
        TAo6: function() {
          const DD = "undefined" === typeof self ? null : self;
          return aa(DD) ? 0 : rE(DD)
        },
        i0XK: function() {
          const DD = "undefined" === typeof window ? null : window;
          return aa(DD) ? 0 : rE(DD)
        },
        k8qM: function(DD, ED, aD) {
          return rE(OE(DD).subarray(ED >>> 0, aD >>> 0))
        },
        rVaP: function(DD) {
          return OE(DD).subgroupMaxSize
        },
        BQhR: function(DD) {
          return OE(DD).subgroupMinSize
        },
        ViYP: function(DD, ED, aD) {
          OE(DD).submit(oE(ED, aD))
        },
        Soy1: function() {
          return dE((function(DD) {
            return OE(DD).textStamp()
          }), arguments)
        },
        szol: function(DD, ED) {
          return rE(OE(DD).then(OE(ED)))
        },
        XwJO: function(DD, ED, aD) {
          return rE(OE(DD).then(OE(ED), OE(aD)))
        },
        Kxqc: function(DD, ED) {
          return rE(OE(DD).then(OE(ED)))
        },
        dh1g: function(DD) {
          OE(DD).unconfigure()
        },
        kn1z: function(DD) {
          OE(DD).unmap()
        },
        EXkU: function(DD) {
          console.warn(OE(DD))
        },
        zQRZ: function(DD, ED) {
          console.warn(hE(DD, ED))
        },
        qx2d: function(DD) {
          return OE(DD).width
        },
        kShx: function() {
          return dE((function(DD, ED, aD, cD, mD, kD, TD) {
            OE(DD).writeBuffer(OE(ED), aD, xE(cD, mD), kD, TD)
          }), arguments)
        },
        CSDx: function() {
          return dE((function(DD, ED, aD, cD, mD, kD) {
            OE(DD).writeTexture(OE(ED), xE(aD, cD), OE(mD), OE(kD))
          }), arguments)
        },
        FYYf: function(DD, ED) {
          return rE(ca(DD, ED, zD))
        },
        HpWC: function(DD, ED) {
          return rE(ca(DD, ED, fD))
        },
        ksME: function(DD, ED) {
          return rE(ca(DD, ED, lD))
        },
        H3a7: function(DD, ED) {
          return rE(ca(DD, ED, iD))
        },
        ln5e: function(DD, ED) {
          return rE(ca(DD, ED, hD))
        },
        iBzP: function(DD, ED) {
          return rE(ca(DD, ED, YD))
        },
        icOl: function(DD) {
          return rE(DD)
        },
        C2NR: function(DD, ED) {
          return rE(xE(DD, ED))
        },
        W1R9: function(DD, ED) {
          return rE(hE(DD, ED))
        },
        gQkb: function(DD) {
          return rE(OE(DD))
        },
        Fooj: function(DD) {
          Ia(DD)
        },
        yFbX: DD || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        yRJT: ED
      }
    }

    function iD(DD, ED, aD) {
      Va.Dei2(DD, ED, rE(aD))
    }

    function zD(DD, ED, aD) {
      return Ia(Va.hpVd(DD, ED, rE(aD)))
    }

    function fD(DD, ED, aD) {
      const cD = Va.FBmU(DD, ED, rE(aD));
      if (cD[1]) throw Ia(cD[0])
    }

    function lD(DD, ED, aD) {
      const cD = Va.Cw1K(DD, ED, rE(aD));
      if (cD[1]) throw Ia(cD[0])
    }

    function hD(DD, ED, aD) {
      const cD = Va.ltTq(DD, ED, rE(aD));
      if (cD[1]) throw Ia(cD[0])
    }

    function YD(DD, ED, aD) {
      const cD = Va.lYn2(DD, ED, rE(aD));
      if (cD[1]) throw Ia(cD[0])
    }

    function UD(DD, ED, aD, cD) {
      Va.h8Qz(DD, ED, rE(aD), rE(cD))
    }
    Symbol.dispose && (TD.prototype[Symbol.dispose] = TD.prototype.free);
    const pD = ["clamp-to-edge", "repeat", "mirror-repeat"],
      gD = ["auto"],
      ZD = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"],
      OD = ["add", "subtract", "reverse-subtract", "min", "max"],
      dD = ["uniform", "storage", "read-only-storage"],
      DE = ["opaque", "premultiplied"],
      EE = ["standard", "extended"],
      aE = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"],
      cE = ["none", "front", "back"],
      mE = ["unknown", "destroyed"],
      kE = ["validation", "out-of-memory", "internal"],
      TE = ["nearest", "linear"],
      vE = ["ccw", "cw"],
      nE = ["uint16", "uint32"],
      sE = ["load", "clear"],
      IE = ["nearest", "linear"],
      uE = ["low-power", "high-performance"],
      yE = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"],
      SE = ["occlusion", "timestamp"],
      CE = ["filtering", "non-filtering", "comparison"],
      FE = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"],
      jE = ["write-only", "read-only", "read-write"],
      VE = ["store", "discard"],
      eE = ["all", "stencil-only", "depth-only"],
      bE = ["1d", "2d", "3d"],
      WE = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"],
      wE = ["float", "unfilterable-float", "depth", "sint", "uint"],
      ME = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"],
      AE = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"],
      PE = ["vertex", "instance"];
    let NE = 0;

    function GE(DD) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const ED = NE;
      return new FinalizationRegistry((aD => {
        ED === NE && void 0 !== Va && DD(aD)
      }))
    }

    function tE(DD) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgpu's ${DD} was used after its instance was recycled (__wbg_reset)`)
    }
    let KE = GE((DD => Va.sFIw(DD, 1))),
      HE = GE((DD => Va.mtdi(DD, 1))),
      QE = GE((DD => Va.SOl9(DD, 1)));

    function rE(DD) {
      Ea === Da.length && Da.push(Da.length + 1);
      const ED = Ea;
      return Ea = Da[ED], Da[ED] = DD, ED
    }

    function qE(DD, ED) {
      if (!(DD instanceof ED)) throw new Error(`expected instance of ${ED.name}`)
    }
    let BE = GE((DD => Va.oaEk(DD.a, DD.b)));

    function JE(DD) {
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
        ED > 0 && (aD += JE(DD[0]));
        for (let cD = 1; cD < ED; cD++) aD += ", " + JE(DD[cD]);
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

    function RE(DD, ED) {
      return DD >>>= 0, lE().subarray(DD / 8, DD / 8 + ED)
    }

    function XE(DD, ED) {
      DD >>>= 0;
      const aD = zE(),
        cD = [];
      for (let mD = DD; mD < DD + 4 * ED; mD += 4) cD.push(Ia(aD.getUint32(mD, !0)));
      return cD
    }

    function oE(DD, ED) {
      DD >>>= 0;
      const aD = zE(),
        cD = [];
      for (let mD = DD; mD < DD + 4 * ED; mD += 4) cD.push(OE(aD.getUint32(mD, !0)));
      return cD
    }

    function LE(DD, ED) {
      return DD >>>= 0, pE().subarray(DD / 4, DD / 4 + ED)
    }

    function xE(DD, ED) {
      return DD >>>= 0, ZE().subarray(DD / 1, DD / 1 + ED)
    }
    let iE = null;

    function zE() {
      return null !== iE && iE.buffer === Va.memory.buffer || (iE = new DataView(Va.memory.buffer)), iE
    }
    let fE = null;

    function lE() {
      return null !== fE && 0 !== fE.byteLength || (fE = new Float64Array(Va.memory.buffer)), fE
    }

    function hE(DD, ED) {
      return function(DD, ED) {
        Sa += ED, Sa >= ya && (ua = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ua.decode(), Sa = ED);
        return ua.decode(ZE().subarray(DD, DD + ED))
      }(DD >>> 0, ED)
    }
    let YE = null;
    let UE = null;

    function pE() {
      return null !== UE && 0 !== UE.byteLength || (UE = new Uint32Array(Va.memory.buffer)), UE
    }
    let gE = null;

    function ZE() {
      return null !== gE && 0 !== gE.byteLength || (gE = new Uint8Array(Va.memory.buffer)), gE
    }

    function OE(DD) {
      return Da[DD]
    }

    function dE(DD, ED) {
      try {
        return DD.apply(this, ED)
      } catch (aD) {
        Va.DiaB(rE(aD))
      }
    }
    let Da = new Array(1024).fill(void 0);
    Da.push(void 0, null, !0, !1);
    let Ea = Da.length;

    function aa(DD) {
      return void 0 === DD || null === DD
    }

    function ca(DD, ED, aD) {
      const cD = {
          a: DD,
          b: ED,
          cnt: 1
        },
        mD = NE,
        kD = function() {
          if (mD !== NE) return;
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
        mD === NE && 0 === --cD.cnt && (Va.oaEk(cD.a, cD.b), cD.a = 0, BE.unregister(cD))
      }, BE.register(kD, cD, cD), kD
    }

    function ma(DD, ED) {
      const aD = ED(2 * DD.length, 2) >>> 0;
      return (null !== YE && 0 !== YE.byteLength || (YE = new Uint16Array(Va.memory.buffer)), YE).set(DD, aD / 2), ea = DD.length, aD
    }

    function ka(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0;
      return pE().set(DD, aD / 4), ea = DD.length, aD
    }

    function Ta(DD, ED) {
      const aD = ED(1 * DD.length, 1) >>> 0;
      return ZE().set(DD, aD / 1), ea = DD.length, aD
    }

    function va(DD, ED) {
      const aD = ED(8 * DD.length, 8) >>> 0;
      return lE().set(DD, aD / 8), ea = DD.length, aD
    }

    function na(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0,
        cD = zE();
      for (let mD = 0; mD < DD.length; mD++) cD.setUint32(aD + 4 * mD, rE(DD[mD]), !0);
      return ea = DD.length, aD
    }

    function sa(DD, ED, aD) {
      if (void 0 === aD) {
        const aD = Ca.encode(DD),
          cD = ED(aD.length, 1) >>> 0;
        return ZE().subarray(cD, cD + aD.length).set(aD), ea = aD.length, cD
      }
      let cD = DD.length,
        mD = ED(cD, 1) >>> 0;
      const kD = ZE();
      let TD = 0;
      for (; TD < cD; TD++) {
        const ED = DD.charCodeAt(TD);
        if (ED > 127) break;
        kD[mD + TD] = ED
      }
      if (TD !== cD) {
        0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
        const ED = ZE().subarray(mD + TD, mD + cD);
        TD += Ca.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
      }
      return ea = TD, mD
    }

    function Ia(DD) {
      const ED = OE(DD);
      return function(DD) {
        DD < 1028 || (Da[DD] = Ea, Ea = DD)
      }(DD), ED
    }
    let ua = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ua.decode();
    const ya = 2146435072;
    let Sa = 0;
    const Ca = new TextEncoder;
    "encodeInto" in Ca || (Ca.encodeInto = function(DD, ED) {
      const aD = Ca.encode(DD);
      return ED.set(aD), {
        read: DD.length,
        written: aD.length
      }
    });
    let Fa, ja, Va, ea = 0;

    function ba(DD, ED) {
      return ja = DD, Va = DD.exports, Fa = ED, iE = null, fE = null, YE = null, UE = null, gE = null, Va.lysy(), Va
    }

    function Wa(DD, ED) {
      if (void 0 !== Va) return Va;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD,
        memory: ED
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const aD = xD(ED);
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return ba(new WebAssembly.Instance(DD, aD), DD)
    }
    async function wa(DD, ED) {
      if (void 0 !== Va) return Va;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD,
        memory: ED
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const aD = xD(ED);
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
      return ba(cD, mD)
    }

    function Ma() {
      Va = void 0, ja = void 0, iE = null, fE = null, YE = null, UE = null, gE = null, Da = new Array(1024).fill(void 0), Da.push(void 0, null, !0, !1), Ea = Da.length, NE++, KE = GE((DD => Va.sFIw(DD, 1))), HE = GE((DD => Va.mtdi(DD, 1))), QE = GE((DD => Va.SOl9(DD, 1))), BE = GE((DD => Va.oaEk(DD.a, DD.b)))
    }
    const Aa = {
      name: "bloxd_wasm_webgpu",
      url: () => new aD.U(aD(46105)),
      init: wa,
      bindings: cD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);