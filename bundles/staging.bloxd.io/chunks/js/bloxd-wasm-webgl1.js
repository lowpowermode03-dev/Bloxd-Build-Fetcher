export const id = 6;
export const ids = [6];
export const modules = {
  46133: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_webgl1_bg.5140084fa1317df37092.wasm"
  },
  46125: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      bloxdWasmWebgl1: () => hE
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      KC: () => mD,
      TY: () => kD,
      Renderer: () => TD,
      Oy: () => lE,
      FD: () => vD,
      default: () => fE,
      uL: () => nD,
      initSync: () => zE,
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
      IU: () => qD,
      PU: () => BD,
      Nx: () => JD,
      sS: () => RD,
      uS: () => XD,
      KU: () => oD
    });
    class mD {
      __destroy_into_raw() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, UD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== lD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        LE.fmZr(DD, 0)
      }
      static Cx() {
        return LE.GNny() >>> 0
      }
      rU() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Ax2r(this.__wbg_ptr)
      }
      hU() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.to9K(this.__wbg_ptr) >>> 0
      }
      pU(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.yJK3(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      Dp(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.mlcE(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      kp() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Ep6o(this.__wbg_ptr) >>> 0
      }
      Cp(DD, ED, aD, cD, mD, kD, TD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.lwVe(this.__wbg_ptr, DD, ED, aD, cD, mD, kD, TD)
      }
      Qp(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.pek5(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      Bp() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.sYdq(this.__wbg_ptr) >>> 0
      }
      sZ() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.tqs9(this.__wbg_ptr) >>> 0
      }
      bZ() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.fwF1(this.__wbg_ptr) >>> 0
      }
      craft(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.tnhy(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      wZ(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.KlIy(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      HZ() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.ESC1(this.__wbg_ptr) >>> 0
      }
      W8(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.p2Hc(this.__wbg_ptr, DD) >>> 0
      }
      K8(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.PDab(this.__wbg_ptr, DD, ED, aD, cD, mD, kD) >>> 0
      }
      I9() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.GdVZ(this.__wbg_ptr) >>> 0
      }
      G9() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.T7dQ(this.__wbg_ptr) >>> 0
      }
      K9(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.V5Pu(this.__wbg_ptr, DD) >>> 0
      }
      W4(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.oRkE(this.__wbg_ptr, DD) >>> 0
      }
      K4(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.CtIZ(this.__wbg_ptr, DD) >>> 0
      }
      O4(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Irbk(this.__wbg_ptr, DD) >>> 0
      }
      I6(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.wYLs(this.__wbg_ptr, DD) >>> 0
      }
      w6() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.D8LN(this.__wbg_ptr);
        var ED = kE(DD[0], DD[1]).slice();
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      frame(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.lqCW(this.__wbg_ptr, DD, ED, aD, cD, mD, kD) >>> 0
      }
      f6(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return 0 !== LE.IvrF(this.__wbg_ptr, DD)
      }
      xC() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.REi9(this.__wbg_ptr) >>> 0
      }
      I5(DD, ED) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.vaVy(this.__wbg_ptr, DD, ED) >>> 0
      }
      o5(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.wOFa(this.__wbg_ptr, DD) >>> 0
      }
      R0() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.K2SM(this.__wbg_ptr) >>> 0
      }
      E_() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.cNEp(this.__wbg_ptr) >>> 0
      }
      AC() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.GkF0(this.__wbg_ptr) >>> 0
      }
      m_(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.LGJu(this.__wbg_ptr, DD, ED, aD, cD, mD) >>> 0
      }
      k_(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Ae2K(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      T_(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.CzIf(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      v_(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.mjJ5(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      n_(DD, ED) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.wCH4(this.__wbg_ptr, DD, ED) >>> 0
      }
      y_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.JOle(this.__wbg_ptr, DD) >>> 0
      }
      DH() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Y7j8(this.__wbg_ptr) >>> 0
      }
      S_() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.oG9O(this.__wbg_ptr) >>> 0
      }
      rC() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.DgHt(this.__wbg_ptr) >>> 0
      }
      F_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.jfzh(this.__wbg_ptr, DD) >>> 0
      }
      j_() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.qEhs(this.__wbg_ptr) >>> 0
      }
      e_() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.i4Jq(this.__wbg_ptr) >>> 0
      }
      constructor(DD, ED) {
        const aD = LE.Lh60(DD, ED);
        return this.__wbg_ptr = aD, this.__wbg_generation = lD, UD.register(this, this.__wbg_ptr, this), this
      }
      b_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.mhZT(this.__wbg_ptr, DD) >>> 0
      }
      dC() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.PdI8(this.__wbg_ptr) >>> 0
      }
      M_(DD, ED) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.WlEJ(this.__wbg_ptr, DD, ED) >>> 0
      }
      N_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Ztkk(this.__wbg_ptr, DD) >>> 0
      }
      Q_(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.RRnY(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      P_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.OVr8(this.__wbg_ptr, DD) >>> 0
      }
      r_() {
        this.__wbg_generation !== lD && YD("KC"), LE.o6tu(this.__wbg_ptr)
      }
      q_() {
        this.__wbg_generation !== lD && YD("KC"), LE.NEB9(this.__wbg_ptr)
      }
      QC(DD, ED) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.wdH2(this.__wbg_ptr, DD, ED) >>> 0
      }
      B_(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.H7fL(this.__wbg_ptr, DD)
      }
      J_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.lbGw(this.__wbg_ptr, DD)
      }
      R_() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.tNEB(this.__wbg_ptr) >>> 0
      }
      RC() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.rF5x(this.__wbg_ptr) >>> 0
      }
      L_() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.WHrQ(this.__wbg_ptr) >>> 0
      }
      VZ(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.i4UQ(this.__wbg_ptr, DD) >>> 0
      }
      x_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.ZOEC(this.__wbg_ptr, DD) >>> 0
      }
      i_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.sdq5(this.__wbg_ptr, DD) >>> 0
      }
      f_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.CaWF(this.__wbg_ptr, DD) >>> 0
      }
      salvage(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.JmvK(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      l_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.WBfj(this.__wbg_ptr, DD) >>> 0
      }
      h_() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.WT8V(this.__wbg_ptr) >>> 0
      }
      Y_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Amje(this.__wbg_ptr, DD) >>> 0
      }
      JC(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.iBJF(this.__wbg_ptr, DD)
      }
      U_(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.HgQx(this.__wbg_ptr, DD)
      }
      p_(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return 0 !== LE.VazW(this.__wbg_ptr, ZD(DD))
      }
      Y1(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.S3qI(this.__wbg_ptr, DD, ED, aD, cD) >>> 0
      }
      iL(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        const cD = QE(DD, LE.nnJp, LE.i0Ui),
          mD = xE,
          kD = GE(ED, LE.nnJp),
          TD = xE,
          vD = KE(aD, LE.nnJp),
          nD = xE;
        return 0 !== LE.LWh6(this.__wbg_ptr, cD, mD, kD, TD, vD, nD)
      }
      Z2(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.zttI(this.__wbg_ptr, DD)
      }
      N7(DD, ED) {
        this.__wbg_generation !== lD && YD("KC");
        return 0 !== LE.zZDt(this.__wbg_ptr, DD, ED)
      }
      I3(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.um4I(this.__wbg_ptr, DD) >>> 0
      }
      qC(DD, ED) {
        this.__wbg_generation !== lD && YD("KC"), LE.W0zs(this.__wbg_ptr, DD, ED)
      }
      H6(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.d8rd(this.__wbg_ptr, ZD(DD))
      }
      K3(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.Vtlu(this.__wbg_ptr, DD)
      }
      DDD(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.DbLl(this.__wbg_ptr, DD, ED, aD) >>> 0
      }
      EDD(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.rcT4(this.__wbg_ptr, DD) >>> 0
      }
      aDD(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.LANu(this.__wbg_ptr, DD)
      }
      Ix(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.p6kx(this.__wbg_ptr, DD)
      }
      cDD(DD) {
        this.__wbg_generation !== lD && YD("KC"), OD(DD, TD), DD.__wbg_generation !== lD && YD("Renderer");
        var ED = DD.__destroy_into_raw();
        LE.GHwj(this.__wbg_ptr, ED)
      }
      kDD(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== lD && YD("KC");
        var TD = AE(DD) ? 0 : NE(DD, LE.nnJp),
          vD = xE;
        const nD = tE(ED, LE.nnJp),
          sD = xE,
          ID = HE(aD, LE.nnJp),
          uD = xE,
          yD = GE(cD, LE.nnJp),
          SD = xE;
        return 0 !== LE.lugH(this.__wbg_ptr, TD, vD, nD, sD, ID, uD, yD, SD, mD, kD)
      }
      hK(DD, ED) {
        this.__wbg_generation !== lD && YD("KC");
        return 0 !== LE.ktZF(this.__wbg_ptr, DD, ED)
      }
      TDD(DD) {
        this.__wbg_generation !== lD && YD("KC"), LE.vxxJ(this.__wbg_ptr, !AE(DD), AE(DD) ? 0 : DD)
      }
      vDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== lD && YD("KC");
        var kD = AE(mD) ? 0 : tE(mD, LE.nnJp),
          TD = xE;
        LE.O4ZB(this.__wbg_ptr, DD, ED, aD, cD, kD, TD)
      }
      nDD(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("KC");
        const mD = HE(DD, LE.nnJp),
          kD = xE,
          TD = GE(ED, LE.nnJp),
          vD = xE,
          nD = HE(aD, LE.nnJp),
          sD = xE;
        return 0 !== LE.Zll9(this.__wbg_ptr, mD, kD, TD, vD, nD, sD, AE(cD) ? 0 : ZD(cD))
      }
      IDD(DD) {
        this.__wbg_generation !== lD && YD("KC");
        const ED = QE(DD, LE.nnJp, LE.i0Ui),
          aD = xE;
        return 0 !== LE.sZhf(this.__wbg_ptr, ED, aD)
      }
      uDD() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.A7bv(this.__wbg_ptr);
        return DD === Number.MAX_SAFE_INTEGER ? void 0 : DD
      }
      yDD(DD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.Sin4(this.__wbg_ptr, DD) >>> 0
      }
      Kx() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.NhWP(this.__wbg_ptr) >>> 0
      }
      SDD() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.PWqB(this.__wbg_ptr);
        var ED = kE(DD[0], DD[1]).slice();
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      CDD() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.ZqpV(this.__wbg_ptr);
        return 16777215 === DD ? void 0 : 0 !== DD
      }
      BC(DD) {
        this.__wbg_generation !== lD && YD("KC");
        const ED = LE.jfim(this.__wbg_ptr, DD);
        var aD = aE(ED[0], ED[1]).slice();
        return LE.dSsp(ED[0], 8 * ED[1], 8), aD
      }
      FDD() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.YDvk(this.__wbg_ptr);
        var ED = mE(DD[0], DD[1]);
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      YV() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.iqDT(this.__wbg_ptr);
        var ED = kE(DD[0], DD[1]).slice();
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      jDD() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.auzO(this.__wbg_ptr);
        var ED = mE(DD[0], DD[1]);
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      VDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== lD && YD("KC");
        return LE.cmxg(this.__wbg_ptr, DD, ED, aD, cD, mD) >>> 0
      }
      eDD() {
        this.__wbg_generation !== lD && YD("KC");
        const DD = LE.bXY4(this.__wbg_ptr);
        var ED = mE(DD[0], DD[1]);
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      u6(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("KC");
        const cD = GE(DD, LE.nnJp),
          mD = xE;
        LE.Ycyq(this.__wbg_ptr, cD, mD, ED, AE(aD) ? 16777215 : aD ? 1 : 0)
      }
      bDD() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.WcpU(this.__wbg_ptr) >>> 0
      }
      WDD() {
        this.__wbg_generation !== lD && YD("KC");
        return LE.XNp8(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (mD.prototype[Symbol.dispose] = mD.prototype.free);
    class kD {
      __destroy_into_raw() {
        this.__wbg_generation !== lD && YD("TY");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, pD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== lD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        LE.Db5j(DD, 0)
      }
      attach(DD) {
        this.__wbg_generation !== lD && YD("TY"), OD(DD, mD), DD.__wbg_generation !== lD && YD("KC");
        return 0 !== LE.l78K(this.__wbg_ptr, DD.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== lD && YD("TY");
        return 0 !== LE.Ljt7(this.__wbg_ptr)
      }
      close(DD) {
        this.__wbg_generation !== lD && YD("TY");
        const ED = LE.GWmy(this.__wbg_ptr, DD);
        var aD = TE(ED[0], ED[1]).slice();
        return LE.dSsp(ED[0], 1 * ED[1], 1), aD
      }
      wDD() {
        this.__wbg_generation !== lD && YD("TY");
        return LE.opUY(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== lD && YD("TY"), LE.sSoH(this.__wbg_ptr)
      }
      MDD(DD) {
        this.__wbg_generation !== lD && YD("TY");
        return LE.XG8G(this.__wbg_ptr, DD)
      }
      PDD() {
        this.__wbg_generation !== lD && YD("TY");
        return LE.x2d2(this.__wbg_ptr) >>> 0
      }
      NDD() {
        this.__wbg_generation !== lD && YD("TY");
        return LE.XJj7(this.__wbg_ptr) >>> 0
      }
      frame(DD) {
        this.__wbg_generation !== lD && YD("TY");
        return LE.P3Pr(this.__wbg_ptr, DD) >>> 0
      }
      tDD(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("TY");
        const mD = tE(cD, LE.nnJp),
          kD = xE;
        return LE.XZX2(this.__wbg_ptr, DD, ED, aD, mD, kD)
      }
      KDD() {
        this.__wbg_generation !== lD && YD("TY");
        return 0 !== LE.utFY(this.__wbg_ptr)
      }
      QDD(DD, ED) {
        this.__wbg_generation !== lD && YD("TY");
        const aD = tE(ED, LE.nnJp),
          cD = xE;
        LE.cTxY(this.__wbg_ptr, DD, aD, cD)
      }
      constructor() {
        const DD = LE.Z6b1();
        return this.__wbg_ptr = DD, this.__wbg_generation = lD, pD.register(this, this.__wbg_ptr, this), this
      }
      open(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("TY");
        return 0 !== LE.Vlmh(this.__wbg_ptr, DD, ED, aD, cD)
      }
      orbit(DD) {
        this.__wbg_generation !== lD && YD("TY");
        const ED = LE.t0HC(this.__wbg_ptr, DD);
        var aD = aE(ED[0], ED[1]).slice();
        return LE.dSsp(ED[0], 8 * ED[1], 8), aD
      }
      GDD() {
        this.__wbg_generation !== lD && YD("TY");
        const DD = LE.v3Mo(this.__wbg_ptr);
        var ED = kE(DD[0], DD[1]).slice();
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      replay(DD) {
        this.__wbg_generation !== lD && YD("TY");
        return LE.tgoK(this.__wbg_ptr, DD) >>> 0
      }
      resize(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("TY"), LE.pvGx(this.__wbg_ptr, DD, ED, aD)
      }
      rDD(DD) {
        this.__wbg_generation !== lD && YD("TY");
        const ED = tE(DD, LE.nnJp),
          aD = xE;
        return 0 !== LE.jLb5(this.__wbg_ptr, ED, aD)
      }
      qDD(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== lD && YD("TY");
        const TD = KE(aD, LE.nnJp),
          vD = xE,
          nD = QE(cD, LE.nnJp, LE.i0Ui),
          sD = xE,
          ID = QE(mD, LE.nnJp, LE.i0Ui),
          uD = xE,
          yD = KE(kD, LE.nnJp),
          SD = xE;
        LE.qgLU(this.__wbg_ptr, DD, ED, TD, vD, nD, sD, ID, uD, yD, SD)
      }
      JDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== lD && YD("TY");
        const kD = QE(ED, LE.nnJp, LE.i0Ui),
          TD = xE;
        return LE.AaiU(this.__wbg_ptr, DD, kD, TD, aD, cD, mD) >>> 0
      }
      RDD(DD) {
        this.__wbg_generation !== lD && YD("TY"), LE.UjtF(this.__wbg_ptr, DD)
      }
      XDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== lD && YD("TY");
        const kD = QE(aD, LE.nnJp, LE.i0Ui),
          TD = xE;
        return LE.zTfE(this.__wbg_ptr, DD, ED, kD, TD, cD, mD) >>> 0
      }
      oDD(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("TY");
        const mD = QE(ED, LE.nnJp, LE.i0Ui),
          kD = xE,
          TD = QE(aD, LE.nnJp, LE.i0Ui),
          vD = xE,
          nD = QE(cD, LE.nnJp, LE.i0Ui),
          sD = xE;
        LE.remX(this.__wbg_ptr, DD, mD, kD, TD, vD, nD, sD)
      }
      LDD(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("TY"), LE.rnQp(this.__wbg_ptr, DD, ED, aD, cD)
      }
      iDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== lD && YD("TY");
        const kD = QE(aD, LE.nnJp, LE.i0Ui),
          TD = xE,
          vD = QE(cD, LE.nnJp, LE.i0Ui),
          nD = xE;
        return LE.kXZY(this.__wbg_ptr, DD, ED, kD, TD, vD, nD, mD) >>> 0
      }
      BDD(DD, ED, aD, cD) {
        this.__wbg_generation !== lD && YD("TY");
        const mD = QE(ED, LE.nnJp, LE.i0Ui),
          kD = xE,
          TD = GE(aD, LE.nnJp),
          vD = xE;
        return LE.jjw7(this.__wbg_ptr, DD, mD, kD, TD, vD, cD) >>> 0
      }
      cDD(DD) {
        this.__wbg_generation !== lD && YD("TY"), OD(DD, TD), DD.__wbg_generation !== lD && YD("Renderer");
        var ED = DD.__destroy_into_raw();
        return 0 !== LE.fbHZ(this.__wbg_ptr, ED)
      }
      zDD(DD, ED, aD) {
        this.__wbg_generation !== lD && YD("TY");
        const cD = KE(aD, LE.nnJp),
          mD = xE;
        LE.zdmz(this.__wbg_ptr, DD, ED, cD, mD)
      }
      kDD(DD, ED, aD, cD, mD) {
        this.__wbg_generation !== lD && YD("TY");
        var kD = AE(DD) ? 0 : NE(DD, LE.nnJp),
          TD = xE;
        const vD = tE(ED, LE.nnJp),
          nD = xE,
          sD = HE(aD, LE.nnJp),
          ID = xE,
          uD = GE(cD, LE.nnJp),
          yD = xE;
        return 0 !== LE.OKTp(this.__wbg_ptr, kD, TD, vD, nD, sD, ID, uD, yD, mD)
      }
      hK(DD, ED) {
        this.__wbg_generation !== lD && YD("TY");
        return 0 !== LE.Nh1O(this.__wbg_ptr, DD, ED)
      }
      fDD() {
        this.__wbg_generation !== lD && YD("TY");
        const DD = LE.PfCR(this.__wbg_ptr);
        var ED = kE(DD[0], DD[1]).slice();
        return LE.dSsp(DD[0], 4 * DD[1], 4), ED
      }
      lDD(DD) {
        this.__wbg_generation !== lD && YD("TY");
        const ED = LE.D38u(this.__wbg_ptr, DD);
        var aD = TE(ED[0], ED[1]).slice();
        return LE.dSsp(ED[0], 1 * ED[1], 1), aD
      }
      hDD(DD) {
        this.__wbg_generation !== lD && YD("TY");
        const ED = LE.EAsI(this.__wbg_ptr, DD);
        var aD = kE(ED[0], ED[1]).slice();
        return LE.dSsp(ED[0], 4 * ED[1], 4), aD
      }
      turn(DD, ED) {
        this.__wbg_generation !== lD && YD("TY"), LE.nBWZ(this.__wbg_ptr, DD, ED)
      }
    }
    Symbol.dispose && (kD.prototype[Symbol.dispose] = kD.prototype.free);
    class TD {
      static __wrap(DD) {
        const ED = Object.create(TD.prototype);
        return ED.__wbg_ptr = DD, ED.__wbg_generation = lD, gD.register(ED, ED.__wbg_ptr, ED), ED
      }
      __destroy_into_raw() {
        this.__wbg_generation !== lD && YD("Renderer");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, gD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== lD) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        LE.KOvN(DD, 0)
      }
    }

    function vD(DD, ED) {
      const aD = QE(DD, LE.nnJp, LE.i0Ui),
        cD = xE,
        mD = LE.Croj(aD, cD, ED);
      if (mD[1]) throw rE(mD[0])
    }

    function nD() {
      return 0 !== LE.DvmK()
    }

    function sD() {
      LE.bNEQ()
    }

    function ID(DD) {
      return LE.Xu5y(DD)
    }

    function uD() {
      return LE.WgI4()
    }

    function yD() {
      return LE.NlCW() >>> 0
    }

    function SD(DD) {
      return 0 !== LE.x4yJ(DD)
    }

    function CD(DD) {
      return 0 !== LE.i0sw(DD)
    }

    function FD(DD) {
      LE.Yxwn(DD)
    }

    function jD() {
      return LE.Ig16() >>> 0
    }

    function VD() {
      return LE.Qm3Q() >>> 0
    }

    function eD() {
      return 0 !== LE.g0TU()
    }

    function bD(DD) {
      LE.faNZ(AE(DD) ? 0 : ZD(DD))
    }

    function WD(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD) {
      return rE(LE.ZSP4(ZD(DD), ED, ZD(aD), cD, mD, kD, TD, AE(vD) ? 16777215 : vD ? 1 : 0, nD, AE(sD) ? Number.MAX_SAFE_INTEGER : sD >>> 0, AE(ID) ? 16777215 : ID ? 1 : 0, AE(uD) ? 16777215 : uD ? 1 : 0, AE(yD) ? Number.MAX_SAFE_INTEGER : yD >>> 0, AE(SD) ? Number.MAX_SAFE_INTEGER : SD >>> 0, AE(CD) ? 16777215 : CD ? 1 : 0, AE(FD) ? 16777215 : FD ? 1 : 0, AE(jD) ? 16777215 : jD ? 1 : 0))
    }

    function wD() {
      return LE.lC9C() >>> 0
    }

    function MD(DD, ED) {
      LE.jvKf(DD, ZD(ED))
    }

    function AD(DD, ED) {
      LE.UWV2(DD, ZD(ED))
    }

    function PD(DD, ED) {
      LE.a7EF(DD, ZD(ED))
    }

    function ND(DD) {
      LE.Ro94(DD)
    }

    function GD(DD) {
      LE.WxSG(DD)
    }

    function tD(DD) {
      const ED = tE(DD, LE.nnJp),
        aD = xE;
      return 0 !== LE.QJcI(ED, aD)
    }

    function KD(DD) {
      LE.WYSe(DD)
    }

    function HD(DD) {
      var ED = AE(DD) ? 0 : tE(DD, LE.nnJp),
        aD = xE;
      const cD = LE.YTP0(ED, aD);
      let mD;
      return 0 !== cD[0] && (mD = mE(cD[0], cD[1]), LE.dSsp(cD[0], 4 * cD[1], 4)), mD
    }

    function QD(DD, ED, aD) {
      LE.KqnS(DD, ED, aD)
    }

    function rD(DD) {
      LE.UJ0v(DD)
    }

    function qD() {
      const DD = LE.DQrs();
      let ED;
      return 0 !== DD[0] && (ED = SE(DD[0], DD[1]), LE.dSsp(DD[0], 1 * DD[1], 1)), ED
    }

    function BD() {
      const DD = LE.vIxI();
      let ED;
      return 0 !== DD[0] && (ED = SE(DD[0], DD[1]), LE.dSsp(DD[0], 1 * DD[1], 1)), ED
    }

    function JD(DD, ED) {
      const aD = LE.ZdS7(DD, ED);
      let cD;
      return 0 !== aD[0] && (cD = SE(aD[0], aD[1]), LE.dSsp(aD[0], 1 * aD[1], 1)), cD
    }

    function RD() {
      let DD, ED;
      try {
        const aD = LE.QezP();
        return DD = aD[0], ED = aD[1], SE(aD[0], aD[1])
      } finally {
        LE.dSsp(DD, ED, 1)
      }
    }

    function XD(DD) {
      LE.O85u(ZD(DD))
    }

    function oD() {
      return 0 !== LE.HITU()
    }

    function LD(DD) {
      const ED = {
        __proto__: null,
        HRmi: function(DD, ED) {
          return ZD(Error(SE(DD, ED)))
        },
        un5m: function(DD) {
          const ED = bE(DD),
            aD = "boolean" === typeof ED ? ED : void 0;
          return AE(aD) ? 16777215 : aD ? 1 : 0
        },
        HjCN: function(DD, ED) {
          const aD = QE(DE(bE(ED)), LE.nnJp, LE.i0Ui),
            cD = xE;
          nE().setInt32(DD + 4, cD, !0), nE().setInt32(DD + 0, aD, !0)
        },
        dN2J: function(DD) {
          return "function" === typeof bE(DD)
        },
        LV3d: function(DD) {
          const ED = bE(DD);
          return "object" === typeof ED && null !== ED
        },
        iKeC: function(DD) {
          return void 0 === bE(DD)
        },
        y3nF: function(DD, ED) {
          const aD = bE(ED),
            cD = "number" === typeof aD ? aD : void 0;
          nE().setFloat64(DD + 8, AE(cD) ? 0 : cD, !0), nE().setInt32(DD + 0, !AE(cD), !0)
        },
        KNse: function(DD) {
          throw rE(DD)
        },
        kbNE: function(DD, ED) {
          const aD = bE(ED),
            cD = "string" === typeof aD ? aD : void 0;
          var mD = AE(cD) ? 0 : QE(cD, LE.nnJp, LE.i0Ui),
            kD = xE;
          nE().setInt32(DD + 4, kD, !0), nE().setInt32(DD + 0, mD, !0)
        },
        jcTc: function(DD, ED) {
          throw new Error(SE(DD, ED))
        },
        iPE7: function(DD) {
          bE(DD)._wbg_cb_unref()
        },
        kYeq: function(DD, ED) {
          bE(DD).activeTexture(ED >>> 0)
        },
        fQkI: function(DD, ED) {
          bE(DD).activeTexture(ED >>> 0)
        },
        Z1PT: function() {
          return WE((function(DD, ED, aD, cD) {
            bE(DD).addEventListener(SE(ED, aD), bE(cD))
          }), arguments)
        },
        Sb09: function(DD, ED, aD) {
          bE(DD).attachShader(bE(ED), bE(aD))
        },
        LGsp: function(DD, ED, aD) {
          bE(DD).attachShader(bE(ED), bE(aD))
        },
        OE8j: function() {
          return WE((function(DD, ED, aD) {
            const cD = bE(DD).barRows(bE(ED), aD >>> 0);
            return AE(cD) ? 0 : ZD(cD)
          }), arguments)
        },
        HIFS: function(DD, ED, aD) {
          bE(DD).beginQuery(ED >>> 0, bE(aD))
        },
        Zt2H: function(DD, ED, aD, cD, mD) {
          bE(DD).bindAttribLocation(bE(ED), aD >>> 0, SE(cD, mD))
        },
        EEz1: function(DD, ED, aD, cD, mD) {
          bE(DD).bindAttribLocation(bE(ED), aD >>> 0, SE(cD, mD))
        },
        Wbjn: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).bindBufferRange(ED >>> 0, aD >>> 0, bE(cD), mD, kD)
        },
        iUty: function(DD, ED, aD) {
          bE(DD).bindBuffer(ED >>> 0, bE(aD))
        },
        Gcyu: function(DD, ED, aD) {
          bE(DD).bindBuffer(ED >>> 0, bE(aD))
        },
        wUCB: function(DD, ED, aD) {
          bE(DD).bindFramebuffer(ED >>> 0, bE(aD))
        },
        AWNQ: function(DD, ED, aD) {
          bE(DD).bindFramebuffer(ED >>> 0, bE(aD))
        },
        Lzp9: function(DD, ED, aD) {
          bE(DD).bindRenderbuffer(ED >>> 0, bE(aD))
        },
        D3xJ: function(DD, ED, aD) {
          bE(DD).bindRenderbuffer(ED >>> 0, bE(aD))
        },
        UDCF: function(DD, ED, aD) {
          bE(DD).bindTexture(ED >>> 0, bE(aD))
        },
        NSM5: function(DD, ED, aD) {
          bE(DD).bindTexture(ED >>> 0, bE(aD))
        },
        vHAS: function(DD, ED) {
          bE(DD).bindVertexArrayOES(bE(ED))
        },
        KWoh: function(DD, ED) {
          bE(DD).bindVertexArray(bE(ED))
        },
        O7Rf: function(DD, ED, aD) {
          bE(DD).blendEquationSeparate(ED >>> 0, aD >>> 0)
        },
        pYu0: function(DD, ED, aD) {
          bE(DD).blendEquationSeparate(ED >>> 0, aD >>> 0)
        },
        ZtKG: function(DD, ED, aD, cD, mD) {
          bE(DD).blendFuncSeparate(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0)
        },
        FTxS: function(DD, ED, aD, cD, mD) {
          bE(DD).blendFuncSeparate(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0)
        },
        wFcy: function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
          bE(DD).blitFramebuffer(ED, aD, cD, mD, kD, TD, vD, nD, sD >>> 0, ID >>> 0)
        },
        kDnd: function(DD, ED, aD, cD) {
          bE(DD).bufferData(ED >>> 0, aD, cD >>> 0)
        },
        dUHK: function(DD, ED, aD, cD) {
          bE(DD).bufferData(ED >>> 0, bE(aD), cD >>> 0)
        },
        Gq74: function(DD, ED, aD, cD) {
          bE(DD).bufferData(ED >>> 0, bE(aD), cD >>> 0)
        },
        rPr5: function(DD, ED, aD, cD) {
          bE(DD).bufferData(ED >>> 0, aD, cD >>> 0)
        },
        r9VN: function(DD, ED, aD, cD, mD) {
          bE(DD).bufferSubData(ED >>> 0, aD, TE(cD, mD))
        },
        IKiz: function() {
          return WE((function(DD, ED, aD, cD, mD, kD) {
            return ZD(bE(DD).call(bE(ED), bE(aD), bE(cD), bE(mD), bE(kD)))
          }), arguments)
        },
        x9un: function() {
          return WE((function(DD, ED, aD) {
            return ZD(bE(DD).call(bE(ED), bE(aD)))
          }), arguments)
        },
        wGr7: function(DD) {
          bE(DD).call()
        },
        k74P: function() {
          return WE((function(DD, ED) {
            return ZD(bE(DD).call(bE(ED)))
          }), arguments)
        },
        zoFj: function(DD, ED, aD, cD, mD) {
          bE(DD).clearColor(ED, aD, cD, mD)
        },
        wFLr: function(DD, ED, aD, cD, mD) {
          bE(DD).clearColor(ED, aD, cD, mD)
        },
        fi8J: function(DD, ED) {
          bE(DD).clearDepth(ED)
        },
        ix0a: function(DD, ED) {
          bE(DD).clearDepth(ED)
        },
        fqHR: function(DD, ED, aD, cD, mD) {
          bE(DD).clearRect(ED, aD, cD, mD)
        },
        yCZB: function(DD, ED) {
          bE(DD).clear(ED >>> 0)
        },
        ezA1: function(DD, ED) {
          bE(DD).clear(ED >>> 0)
        },
        oWMX: function(DD) {
          bE(DD).close()
        },
        Gmle: function(DD, ED, aD, cD, mD) {
          bE(DD).colorMask(0 !== ED, 0 !== aD, 0 !== cD, 0 !== mD)
        },
        gWOw: function(DD, ED, aD, cD, mD) {
          bE(DD).colorMask(0 !== ED, 0 !== aD, 0 !== cD, 0 !== mD)
        },
        R51d: function(DD, ED) {
          bE(DD).compileShader(bE(ED))
        },
        YmKO: function(DD, ED) {
          bE(DD).compileShader(bE(ED))
        },
        Idiw: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
          bE(DD).copyTexSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD)
        },
        fRxw: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
          bE(DD).copyTexSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD, nD)
        },
        VfmB: function(DD) {
          const ED = bE(DD).createBuffer();
          return AE(ED) ? 0 : ZD(ED)
        },
        Hh5f: function(DD) {
          const ED = bE(DD).createBuffer();
          return AE(ED) ? 0 : ZD(ED)
        },
        NQlo: function() {
          return WE((function(DD, ED, aD) {
            return ZD(bE(DD).createElement(SE(ED, aD)))
          }), arguments)
        },
        VAdJ: function(DD) {
          const ED = bE(DD).createFramebuffer();
          return AE(ED) ? 0 : ZD(ED)
        },
        CQVg: function(DD) {
          const ED = bE(DD).createFramebuffer();
          return AE(ED) ? 0 : ZD(ED)
        },
        kGpv: function(DD) {
          const ED = bE(DD).createProgram();
          return AE(ED) ? 0 : ZD(ED)
        },
        o1i7: function(DD) {
          const ED = bE(DD).createProgram();
          return AE(ED) ? 0 : ZD(ED)
        },
        nM8F: function(DD) {
          const ED = bE(DD).createQuery();
          return AE(ED) ? 0 : ZD(ED)
        },
        Hrvp: function(DD) {
          const ED = bE(DD).createRenderbuffer();
          return AE(ED) ? 0 : ZD(ED)
        },
        h6B7: function(DD) {
          const ED = bE(DD).createRenderbuffer();
          return AE(ED) ? 0 : ZD(ED)
        },
        vdo3: function(DD, ED) {
          const aD = bE(DD).createShader(ED >>> 0);
          return AE(aD) ? 0 : ZD(aD)
        },
        ZhB2: function(DD, ED) {
          const aD = bE(DD).createShader(ED >>> 0);
          return AE(aD) ? 0 : ZD(aD)
        },
        MdwJ: function(DD) {
          const ED = bE(DD).createTexture();
          return AE(ED) ? 0 : ZD(ED)
        },
        Ynpb: function(DD) {
          const ED = bE(DD).createTexture();
          return AE(ED) ? 0 : ZD(ED)
        },
        SzDP: function(DD) {
          const ED = bE(DD).createVertexArrayOES();
          return AE(ED) ? 0 : ZD(ED)
        },
        haXB: function(DD) {
          const ED = bE(DD).createVertexArray();
          return AE(ED) ? 0 : ZD(ED)
        },
        MLwD: function(DD, ED) {
          bE(DD).cullFace(ED >>> 0)
        },
        CCQV: function(DD, ED) {
          bE(DD).cullFace(ED >>> 0)
        },
        ADUg: function(DD, ED) {
          bE(DD).deleteBuffer(bE(ED))
        },
        fRcs: function(DD, ED) {
          bE(DD).deleteBuffer(bE(ED))
        },
        UYpD: function(DD, ED) {
          bE(DD).deleteFramebuffer(bE(ED))
        },
        p7Ur: function(DD, ED) {
          bE(DD).deleteFramebuffer(bE(ED))
        },
        jji7: function(DD, ED) {
          bE(DD).deleteProgram(bE(ED))
        },
        zsgq: function(DD, ED) {
          bE(DD).deleteProgram(bE(ED))
        },
        tMTH: function(DD, ED) {
          bE(DD).deleteQuery(bE(ED))
        },
        Lq3J: function(DD, ED) {
          bE(DD).deleteRenderbuffer(bE(ED))
        },
        zijj: function(DD, ED) {
          bE(DD).deleteRenderbuffer(bE(ED))
        },
        PcLV: function(DD, ED) {
          bE(DD).deleteSampler(bE(ED))
        },
        W8Sk: function(DD, ED) {
          bE(DD).deleteShader(bE(ED))
        },
        YVoL: function(DD, ED) {
          bE(DD).deleteShader(bE(ED))
        },
        zurr: function(DD, ED) {
          bE(DD).deleteTexture(bE(ED))
        },
        iehB: function(DD, ED) {
          bE(DD).deleteTexture(bE(ED))
        },
        tEEP: function(DD, ED) {
          bE(DD).deleteVertexArrayOES(bE(ED))
        },
        g2OR: function(DD, ED) {
          bE(DD).deleteVertexArray(bE(ED))
        },
        CTOd: function(DD, ED) {
          bE(DD).depthFunc(ED >>> 0)
        },
        z99T: function(DD, ED) {
          bE(DD).depthFunc(ED >>> 0)
        },
        spxo: function(DD, ED) {
          bE(DD).depthMask(0 !== ED)
        },
        RoC4: function(DD, ED) {
          bE(DD).depthMask(0 !== ED)
        },
        gwaO: function(DD, ED, aD) {
          bE(DD).depthRange(ED, aD)
        },
        cBLn: function(DD, ED, aD) {
          bE(DD).depthRange(ED, aD)
        },
        ZpfQ: function(DD, ED, aD) {
          bE(DD).detachShader(bE(ED), bE(aD))
        },
        v7eS: function(DD, ED, aD) {
          bE(DD).detachShader(bE(ED), bE(aD))
        },
        X70L: function(DD, ED) {
          bE(DD).disable(ED >>> 0)
        },
        TDK5: function(DD, ED) {
          bE(DD).disable(ED >>> 0)
        },
        UHzq: function(DD) {
          const ED = bE(DD).document;
          return AE(ED) ? 0 : ZD(ED)
        },
        kRJv: function(DD, ED, aD, cD, mD) {
          bE(DD).drawArraysInstancedANGLE(ED >>> 0, aD, cD, mD)
        },
        jLtL: function(DD, ED, aD, cD, mD) {
          bE(DD).drawArraysInstanced(ED >>> 0, aD, cD, mD)
        },
        NFrA: function(DD, ED, aD, cD) {
          bE(DD).drawArrays(ED >>> 0, aD, cD)
        },
        W9q4: function(DD, ED, aD, cD) {
          bE(DD).drawArrays(ED >>> 0, aD, cD)
        },
        CZFL: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).drawElementsInstancedANGLE(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        K1xp: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).drawElementsInstanced(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        sQBN: function(DD, ED, aD, cD, mD) {
          bE(DD).drawElements(ED >>> 0, aD, cD >>> 0, mD)
        },
        nSsC: function(DD, ED, aD, cD, mD) {
          bE(DD).drawElements(ED >>> 0, aD, cD >>> 0, mD)
        },
        B8X5: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            bE(DD).drawImage(bE(ED), aD, cD, mD, kD, TD, vD, nD, sD)
          }), arguments)
        },
        V9dv: function(DD) {
          return bE(DD).drawingBufferHeight
        },
        prnz: function(DD) {
          return bE(DD).drawingBufferWidth
        },
        FGrn: function(DD, ED) {
          bE(DD).enableVertexAttribArray(ED >>> 0)
        },
        Nwk3: function(DD, ED) {
          bE(DD).enableVertexAttribArray(ED >>> 0)
        },
        n0g4: function(DD, ED) {
          bE(DD).enable(ED >>> 0)
        },
        qPL7: function(DD, ED) {
          bE(DD).enable(ED >>> 0)
        },
        Oc5R: function(DD, ED) {
          bE(DD).endQuery(ED >>> 0)
        },
        AMim: function(DD) {
          console.error(bE(DD))
        },
        AWkI: function(DD, ED) {
          console.error(SE(DD, ED))
        },
        bVS1: function(DD, ED, aD, cD, mD) {
          bE(DD).framebufferRenderbuffer(ED >>> 0, aD >>> 0, cD >>> 0, bE(mD))
        },
        F3kL: function(DD, ED, aD, cD, mD) {
          bE(DD).framebufferRenderbuffer(ED >>> 0, aD >>> 0, cD >>> 0, bE(mD))
        },
        DEXt: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).framebufferTexture2D(ED >>> 0, aD >>> 0, cD >>> 0, bE(mD), kD)
        },
        V4kD: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).framebufferTexture2D(ED >>> 0, aD >>> 0, cD >>> 0, bE(mD), kD)
        },
        nFf5: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).framebufferTextureLayer(ED >>> 0, aD >>> 0, bE(cD), mD, kD)
        },
        m03a: function(DD, ED) {
          bE(DD).frontFace(ED >>> 0)
        },
        qzvT: function(DD, ED) {
          bE(DD).frontFace(ED >>> 0)
        },
        NewQ: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            return bE(DD).gameCall(ED >>> 0, aD, cD, mD, kD, TD, vD, nD, sD)
          }), arguments)
        },
        X2fC: function(DD, ED) {
          bE(DD).generateMipmap(ED >>> 0)
        },
        y9Fh: function(DD, ED) {
          bE(DD).generateMipmap(ED >>> 0)
        },
        vo3e: function(DD, ED, aD) {
          const cD = bE(DD).getActiveUniform(bE(ED), aD >>> 0);
          return AE(cD) ? 0 : ZD(cD)
        },
        vAgk: function(DD, ED, aD) {
          const cD = bE(DD).getActiveUniform(bE(ED), aD >>> 0);
          return AE(cD) ? 0 : ZD(cD)
        },
        gy2z: function() {
          return WE((function(DD, ED, aD, cD) {
            const mD = bE(DD).getContext(SE(ED, aD), bE(cD));
            return AE(mD) ? 0 : ZD(mD)
          }), arguments)
        },
        HEHQ: function() {
          return WE((function(DD, ED, aD, cD) {
            const mD = bE(DD).getContext(SE(ED, aD), bE(cD));
            return AE(mD) ? 0 : ZD(mD)
          }), arguments)
        },
        ZFZc: function() {
          return WE((function(DD, ED, aD) {
            const cD = bE(DD).getContext(SE(ED, aD));
            return AE(cD) ? 0 : ZD(cD)
          }), arguments)
        },
        UQjQ: function(DD) {
          return bE(DD).getError()
        },
        ZVyg: function(DD) {
          return bE(DD).getError()
        },
        PD9j: function() {
          return WE((function(DD, ED, aD) {
            const cD = bE(DD).getExtension(SE(ED, aD));
            return AE(cD) ? 0 : ZD(cD)
          }), arguments)
        },
        L8IC: function() {
          return WE((function(DD, ED, aD, cD) {
            const mD = bE(ED).getItem(SE(aD, cD));
            var kD = AE(mD) ? 0 : QE(mD, LE.nnJp, LE.i0Ui),
              TD = xE;
            nE().setInt32(DD + 4, TD, !0), nE().setInt32(DD + 0, kD, !0)
          }), arguments)
        },
        vqSz: function() {
          return WE((function(DD, ED) {
            return ZD(bE(DD).getParameter(ED >>> 0))
          }), arguments)
        },
        wkrk: function() {
          return WE((function(DD, ED) {
            return ZD(bE(DD).getParameter(ED >>> 0))
          }), arguments)
        },
        LLNL: function(DD, ED, aD) {
          const cD = bE(ED).getProgramInfoLog(bE(aD));
          var mD = AE(cD) ? 0 : QE(cD, LE.nnJp, LE.i0Ui),
            kD = xE;
          nE().setInt32(DD + 4, kD, !0), nE().setInt32(DD + 0, mD, !0)
        },
        WZMm: function(DD, ED, aD) {
          const cD = bE(ED).getProgramInfoLog(bE(aD));
          var mD = AE(cD) ? 0 : QE(cD, LE.nnJp, LE.i0Ui),
            kD = xE;
          nE().setInt32(DD + 4, kD, !0), nE().setInt32(DD + 0, mD, !0)
        },
        R7WI: function(DD, ED, aD) {
          return ZD(bE(DD).getProgramParameter(bE(ED), aD >>> 0))
        },
        mPWI: function(DD, ED, aD) {
          return ZD(bE(DD).getProgramParameter(bE(ED), aD >>> 0))
        },
        zrtn: function() {
          return WE((function(DD, ED, aD, cD) {
            const mD = QE(bE(ED).getPropertyValue(SE(aD, cD)), LE.nnJp, LE.i0Ui),
              kD = xE;
            nE().setInt32(DD + 4, kD, !0), nE().setInt32(DD + 0, mD, !0)
          }), arguments)
        },
        BYXW: function(DD, ED, aD) {
          return ZD(bE(DD).getQueryParameter(bE(ED), aD >>> 0))
        },
        U2w1: function(DD, ED, aD) {
          const cD = bE(ED).getShaderInfoLog(bE(aD));
          var mD = AE(cD) ? 0 : QE(cD, LE.nnJp, LE.i0Ui),
            kD = xE;
          nE().setInt32(DD + 4, kD, !0), nE().setInt32(DD + 0, mD, !0)
        },
        jbcm: function(DD, ED, aD) {
          const cD = bE(ED).getShaderInfoLog(bE(aD));
          var mD = AE(cD) ? 0 : QE(cD, LE.nnJp, LE.i0Ui),
            kD = xE;
          nE().setInt32(DD + 4, kD, !0), nE().setInt32(DD + 0, mD, !0)
        },
        QvZg: function(DD, ED, aD) {
          return ZD(bE(DD).getShaderParameter(bE(ED), aD >>> 0))
        },
        DDFp: function(DD, ED, aD) {
          return ZD(bE(DD).getShaderParameter(bE(ED), aD >>> 0))
        },
        AmdK: function(DD, ED, aD) {
          const cD = bE(DD).getShaderPrecisionFormat(ED >>> 0, aD >>> 0);
          return AE(cD) ? 0 : ZD(cD)
        },
        w5AU: function(DD, ED, aD) {
          const cD = bE(DD).getShaderPrecisionFormat(ED >>> 0, aD >>> 0);
          return AE(cD) ? 0 : ZD(cD)
        },
        AFDl: function(DD) {
          const ED = bE(DD).getSupportedExtensions();
          return AE(ED) ? 0 : ZD(ED)
        },
        zkdQ: function(DD, ED, aD, cD) {
          const mD = bE(DD).getUniformLocation(bE(ED), SE(aD, cD));
          return AE(mD) ? 0 : ZD(mD)
        },
        YXXX: function(DD, ED, aD, cD) {
          const mD = bE(DD).getUniformLocation(bE(ED), SE(aD, cD));
          return AE(mD) ? 0 : ZD(mD)
        },
        twgm: function() {
          return WE((function(DD, ED) {
            return ZD(Reflect.get(bE(DD), bE(ED)))
          }), arguments)
        },
        oHjX: function(DD, ED) {
          return ZD(bE(DD)[ED >>> 0])
        },
        aLAn: function(DD, ED, aD, cD) {
          const mD = bE(ED).get(SE(aD, cD));
          var kD = AE(mD) ? 0 : QE(mD, LE.nnJp, LE.i0Ui),
            TD = xE;
          nE().setInt32(DD + 4, TD, !0), nE().setInt32(DD + 0, kD, !0)
        },
        Iiyq: function(DD, ED) {
          return ZD(bE(DD)[ED >>> 0])
        },
        nm7B: function() {
          return WE((function(DD, ED) {
            return Reflect.has(bE(DD), bE(ED))
          }), arguments)
        },
        qUCq: function(DD) {
          return bE(DD).height
        },
        mZ6R: function(DD) {
          return bE(DD).height
        },
        nCK3: function(DD) {
          return bE(DD).height
        },
        ryRP: function(DD) {
          console.info(bE(DD))
        },
        ao5s: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof CanvasRenderingContext2D
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        LRU9: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof Error
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        i8vN: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof HTMLCanvasElement
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        KnRz: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof ImageBitmap
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        Fsss: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof OffscreenCanvas
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        bLPa: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof Performance
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        yyRL: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof WebGLRenderingContext
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        H3xa: function(DD) {
          let ED;
          try {
            ED = bE(DD) instanceof Window
          } catch (aD) {
            ED = !1
          }
          return ED
        },
        mHi9: function(DD) {
          return Array.isArray(bE(DD))
        },
        WdFM: function(DD) {
          return bE(DD).isContextLost()
        },
        P6sN: function(DD) {
          return bE(DD).length
        },
        ziRT: function(DD) {
          return bE(DD).length
        },
        kfTL: function(DD) {
          return bE(DD).length
        },
        br4v: function(DD, ED) {
          bE(DD).linkProgram(bE(ED))
        },
        OmQG: function(DD, ED) {
          bE(DD).linkProgram(bE(ED))
        },
        EuEG: function() {
          return WE((function(DD) {
            const ED = bE(DD).localStorage;
            return AE(ED) ? 0 : ZD(ED)
          }), arguments)
        },
        niNc: function(DD) {
          return ZD(bE(DD).location)
        },
        fbaH: function(DD) {
          bE(DD).loseContext()
        },
        K5Xf: function(DD) {
          return ZD(bE(DD).message)
        },
        aUGI: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
          bE(DD).multiDrawArraysWEBGL(ED >>> 0, cE(aD, cD), mD >>> 0, cE(kD, TD), vD >>> 0, nD)
        },
        f8tA: function(DD, ED) {
          const aD = QE(bE(ED).name, LE.nnJp, LE.i0Ui),
            cD = xE;
          nE().setInt32(DD + 4, cD, !0), nE().setInt32(DD + 0, aD, !0)
        },
        AHPU: function(DD) {
          return ZD(bE(DD).name)
        },
        W2oD: function(DD, ED) {
          return ZD(new Error(SE(DD, ED)))
        },
        lXvI: function() {
          return ZD(new Object)
        },
        qI7R: function() {
          return WE((function(DD, ED) {
            return ZD(new OffscreenCanvas(DD >>> 0, ED >>> 0))
          }), arguments)
        },
        OsbC: function(DD, ED) {
          return ZD(new Uint8Array(TE(DD, ED)))
        },
        XACr: function(DD, ED) {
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
                  LE.Jm6m(DD, ED, ZD(aD), ZD(cD))
                }(cD, aD.b, DD, ED)
              } finally {
                aD.a = cD
              }
            }));
            return ZD(cD)
          } finally {
            aD.a = 0
          }
        },
        xeYd: function() {
          return WE((function(DD, ED) {
            return ZD(new URLSearchParams(SE(DD, ED)))
          }), arguments)
        },
        KV7N: function() {
          return performance.now()
        },
        de7T: function(DD) {
          return Performance.prototype.now.call(bE(DD))
        },
        PZFM: function() {
          return Date.now()
        },
        SnIh: function() {
          return Date.now()
        },
        nvas: function(DD, ED, aD) {
          bE(DD).pixelStorei(ED >>> 0, aD)
        },
        EXw0: function(DD, ED, aD) {
          bE(DD).pixelStorei(ED >>> 0, aD)
        },
        EpIY: function(DD, ED, aD) {
          bE(DD).polygonOffset(ED, aD)
        },
        JSdk: function(DD, ED, aD) {
          bE(DD).polygonOffset(ED, aD)
        },
        tPXM: function(DD) {
          return bE(DD).precision
        },
        GdXu: function(DD) {
          bE(DD).preventDefault()
        },
        MIhi: function(DD, ED, aD, cD) {
          return bE(DD).probe(ED >>> 0, aD >>> 0, cD >>> 0)
        },
        GNga: function(DD, ED, aD) {
          Uint32Array.prototype.set.call(kE(DD, ED), bE(aD))
        },
        WRJ9: function(DD, ED, aD) {
          Uint8Array.prototype.set.call(TE(DD, ED), bE(aD))
        },
        JJVw: function(DD) {
          return ZD(bE(DD).queueMicrotask)
        },
        gTsL: function(DD) {
          queueMicrotask(bE(DD))
        },
        BObE: function(DD) {
          return bE(DD).rangeMax
        },
        EDNp: function(DD) {
          return bE(DD).rangeMin
        },
        KCNH: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            bE(DD).readPixels(ED, aD, cD, mD, kD >>> 0, TD >>> 0, bE(vD))
          }), arguments)
        },
        ySRo: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            bE(DD).readPixels(ED, aD, cD, mD, kD >>> 0, TD >>> 0, bE(vD))
          }), arguments)
        },
        Wwix: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            bE(DD).readPixels(ED, aD, cD, mD, kD >>> 0, TD >>> 0, vD)
          }), arguments)
        },
        lusk: function() {
          return WE((function(DD, ED, aD, cD) {
            bE(DD).removeEventListener(SE(ED, aD), bE(cD))
          }), arguments)
        },
        XmAL: function(DD, ED, aD, cD, mD) {
          bE(DD).renderbufferStorage(ED >>> 0, aD >>> 0, cD, mD)
        },
        RI79: function(DD, ED, aD, cD, mD) {
          bE(DD).renderbufferStorage(ED >>> 0, aD >>> 0, cD, mD)
        },
        mx8s: function(DD) {
          return ZD(TD.__wrap(DD))
        },
        CZe1: function(DD) {
          return ZD(Promise.resolve(bE(DD)))
        },
        YfTB: function(DD) {
          bE(DD).restoreContext()
        },
        b2ft: function() {
          return WE((function(DD, ED) {
            const aD = QE(bE(ED).search, LE.nnJp, LE.i0Ui),
              cD = xE;
            nE().setInt32(DD + 4, cD, !0), nE().setInt32(DD + 0, aD, !0)
          }), arguments)
        },
        MXzu: function() {
          return WE((function(DD, ED, aD) {
            return bE(DD).setTimeout(bE(ED), aD)
          }), arguments)
        },
        WURj: function() {
          return WE((function(DD, ED, aD) {
            return Reflect.set(bE(DD), bE(ED), bE(aD))
          }), arguments)
        },
        W6wJ: function(DD, ED) {
          bE(DD).alpha = 0 !== ED
        },
        B8q2: function(DD, ED) {
          bE(DD).antialias = 0 !== ED
        },
        YQp1: function(DD, ED) {
          bE(DD).depth = 0 !== ED
        },
        lBCB: function(DD, ED) {
          bE(DD).height = ED >>> 0
        },
        bo9j: function(DD, ED) {
          bE(DD).height = ED >>> 0
        },
        ACuD: function(DD, ED) {
          bE(DD).powerPreference = fD[ED]
        },
        g9dl: function(DD, ED) {
          bE(DD).premultipliedAlpha = 0 !== ED
        },
        h0NU: function(DD, ED) {
          bE(DD).preserveDrawingBuffer = 0 !== ED
        },
        omhK: function(DD, ED) {
          bE(DD).stencil = 0 !== ED
        },
        BoRN: function(DD, ED) {
          bE(DD).width = ED >>> 0
        },
        Ayal: function(DD, ED) {
          bE(DD).width = ED >>> 0
        },
        kKKc: function(DD, ED, aD, cD) {
          bE(DD).shaderSource(bE(ED), SE(aD, cD))
        },
        WyVZ: function(DD, ED, aD, cD) {
          bE(DD).shaderSource(bE(ED), SE(aD, cD))
        },
        S96R: function(DD) {
          return bE(DD).size
        },
        Waqk: function() {
          const DD = "undefined" === typeof global ? null : global;
          return AE(DD) ? 0 : ZD(DD)
        },
        gFJk: function() {
          const DD = "undefined" === typeof globalThis ? null : globalThis;
          return AE(DD) ? 0 : ZD(DD)
        },
        r9Y6: function() {
          const DD = "undefined" === typeof self ? null : self;
          return AE(DD) ? 0 : ZD(DD)
        },
        CHL2: function() {
          const DD = "undefined" === typeof window ? null : window;
          return AE(DD) ? 0 : ZD(DD)
        },
        PC3B: function(DD) {
          return ZD(bE(DD).style)
        },
        cZI3: function(DD, ED, aD) {
          return ZD(bE(DD).subarray(ED >>> 0, aD >>> 0))
        },
        OjvW: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            bE(DD).texImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD >>> 0, nD >>> 0, bE(sD))
          }), arguments)
        },
        jlRj: function(DD, ED, aD, cD) {
          bE(DD).texParameterf(ED >>> 0, aD >>> 0, cD)
        },
        ZooU: function(DD, ED, aD, cD) {
          bE(DD).texParameterf(ED >>> 0, aD >>> 0, cD)
        },
        XY37: function(DD, ED, aD, cD) {
          bE(DD).texParameteri(ED >>> 0, aD >>> 0, cD)
        },
        DhpN: function(DD, ED, aD, cD) {
          bE(DD).texParameteri(ED >>> 0, aD >>> 0, cD)
        },
        TQdA: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            bE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD >>> 0, TD >>> 0, bE(vD))
          }), arguments)
        },
        Z6Un: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            bE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD >>> 0, TD >>> 0, bE(vD))
          }), arguments)
        },
        rCnj: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD) {
            bE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD >>> 0, TD >>> 0, bE(vD))
          }), arguments)
        },
        dvoB: function() {
          return WE((function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD) {
            bE(DD).texSubImage2D(ED >>> 0, aD, cD, mD, kD, TD, vD >>> 0, nD >>> 0, bE(sD))
          }), arguments)
        },
        KmEL: function(DD, ED) {
          return ZD(bE(DD).then(bE(ED)))
        },
        gSLF: function(DD) {
          return bE(DD).type
        },
        Rcwd: function(DD, ED, aD) {
          bE(DD).uniform1f(bE(ED), aD)
        },
        fRJK: function(DD, ED, aD) {
          bE(DD).uniform1f(bE(ED), aD)
        },
        xmRa: function(DD, ED, aD) {
          bE(DD).uniform1i(bE(ED), aD)
        },
        TyZ9: function(DD, ED, aD) {
          bE(DD).uniform1i(bE(ED), aD)
        },
        wyJA: function(DD, ED, aD) {
          bE(DD).uniform1ui(bE(ED), aD >>> 0)
        },
        cLDG: function(DD, ED, aD, cD) {
          bE(DD).uniform2f(bE(ED), aD, cD)
        },
        HTKs: function(DD, ED, aD, cD) {
          bE(DD).uniform2f(bE(ED), aD, cD)
        },
        Vaut: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).uniform4f(bE(ED), aD, cD, mD, kD)
        },
        VMbq: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).uniform4f(bE(ED), aD, cD, mD, kD)
        },
        Uh2q: function(DD, ED, aD, cD) {
          bE(DD).uniform4fv(bE(ED), EE(aD, cD))
        },
        eNZW: function(DD, ED, aD, cD) {
          bE(DD).uniform4fv(bE(ED), EE(aD, cD))
        },
        JY7d: function(DD, ED) {
          bE(DD).useProgram(bE(ED))
        },
        MxBE: function(DD, ED) {
          bE(DD).useProgram(bE(ED))
        },
        uB8o: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).vertexAttrib4f(ED >>> 0, aD, cD, mD, kD)
        },
        NQhM: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).vertexAttrib4f(ED >>> 0, aD, cD, mD, kD)
        },
        UiYd: function(DD, ED, aD) {
          bE(DD).vertexAttribDivisorANGLE(ED >>> 0, aD >>> 0)
        },
        seRX: function(DD, ED, aD) {
          bE(DD).vertexAttribDivisor(ED >>> 0, aD >>> 0)
        },
        urSi: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).vertexAttribI4i(ED >>> 0, aD, cD, mD, kD)
        },
        NO4d: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).vertexAttribI4ui(ED >>> 0, aD >>> 0, cD >>> 0, mD >>> 0, kD >>> 0)
        },
        k052: function(DD, ED, aD, cD, mD, kD) {
          bE(DD).vertexAttribIPointer(ED >>> 0, aD, cD >>> 0, mD, kD)
        },
        XPQ0: function(DD, ED, aD, cD, mD, kD, TD) {
          bE(DD).vertexAttribPointer(ED >>> 0, aD, cD >>> 0, 0 !== mD, kD, TD)
        },
        VSP4: function(DD, ED, aD, cD, mD, kD, TD) {
          bE(DD).vertexAttribPointer(ED >>> 0, aD, cD >>> 0, 0 !== mD, kD, TD)
        },
        mauQ: function(DD, ED, aD, cD, mD) {
          bE(DD).viewport(ED, aD, cD, mD)
        },
        UM5C: function(DD, ED, aD, cD, mD) {
          bE(DD).viewport(ED, aD, cD, mD)
        },
        WfyS: function(DD, ED) {
          console.warn(SE(DD, ED))
        },
        ZhOy: function(DD) {
          return bE(DD).width
        },
        k11h: function(DD) {
          return bE(DD).width
        },
        i9Qj: function(DD) {
          return bE(DD).width
        },
        kfKX: function(DD, ED) {
          return ZD(PE(DD, ED, zD))
        },
        kkcy: function(DD, ED) {
          return ZD(PE(DD, ED, iD))
        },
        k7K9: function(DD, ED) {
          return ZD(PE(DD, ED, xD))
        },
        DHqF: function(DD) {
          return ZD(DD)
        },
        OqDv: function(DD, ED) {
          return ZD(TE(DD, ED))
        },
        i0g7: function(DD, ED) {
          return ZD(SE(DD, ED))
        },
        gq8E: function(DD) {
          return ZD(bE(DD))
        },
        gQjS: function(DD) {
          rE(DD)
        },
        eyqf: DD || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        xH4K: ED
      }
    }

    function xD(DD, ED) {
      LE.X816(DD, ED)
    }

    function iD(DD, ED, aD) {
      LE.HsDo(DD, ED, ZD(aD))
    }

    function zD(DD, ED, aD) {
      const cD = LE.Ch83(DD, ED, ZD(aD));
      if (cD[1]) throw rE(cD[0])
    }
    Symbol.dispose && (TD.prototype[Symbol.dispose] = TD.prototype.free);
    const fD = ["default", "low-power", "high-performance"];
    let lD = 0;

    function hD(DD) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const ED = lD;
      return new FinalizationRegistry((aD => {
        ED === lD && void 0 !== LE && DD(aD)
      }))
    }

    function YD(DD) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgl1's ${DD} was used after its instance was recycled (__wbg_reset)`)
    }
    let UD = hD((DD => LE.fmZr(DD, 1))),
      pD = hD((DD => LE.Db5j(DD, 1))),
      gD = hD((DD => LE.KOvN(DD, 1)));

    function ZD(DD) {
      ME === wE.length && wE.push(wE.length + 1);
      const ED = ME;
      return ME = wE[ED], wE[ED] = DD, ED
    }

    function OD(DD, ED) {
      if (!(DD instanceof ED)) throw new Error(`expected instance of ${ED.name}`)
    }
    let dD = hD((DD => LE.mTBV(DD.a, DD.b)));

    function DE(DD) {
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
        ED > 0 && (aD += DE(DD[0]));
        for (let cD = 1; cD < ED; cD++) aD += ", " + DE(DD[cD]);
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

    function EE(DD, ED) {
      return DD >>>= 0,
        function() {
          null !== sE && 0 !== sE.byteLength || (sE = new Float32Array(LE.memory.buffer));
          return sE
        }().subarray(DD / 4, DD / 4 + ED)
    }

    function aE(DD, ED) {
      return DD >>>= 0, uE().subarray(DD / 8, DD / 8 + ED)
    }

    function cE(DD, ED) {
      return DD >>>= 0,
        function() {
          null !== yE && 0 !== yE.byteLength || (yE = new Int32Array(LE.memory.buffer));
          return yE
        }().subarray(DD / 4, DD / 4 + ED)
    }

    function mE(DD, ED) {
      DD >>>= 0;
      const aD = nE(),
        cD = [];
      for (let mD = DD; mD < DD + 4 * ED; mD += 4) cD.push(rE(aD.getUint32(mD, !0)));
      return cD
    }

    function kE(DD, ED) {
      return DD >>>= 0, jE().subarray(DD / 4, DD / 4 + ED)
    }

    function TE(DD, ED) {
      return DD >>>= 0, eE().subarray(DD / 1, DD / 1 + ED)
    }
    let vE = null;

    function nE() {
      return null !== vE && vE.buffer === LE.memory.buffer || (vE = new DataView(LE.memory.buffer)), vE
    }
    let sE = null;
    let IE = null;

    function uE() {
      return null !== IE && 0 !== IE.byteLength || (IE = new Float64Array(LE.memory.buffer)), IE
    }
    let yE = null;

    function SE(DD, ED) {
      return function(DD, ED) {
        JE += ED, JE >= BE && (qE = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qE.decode(), JE = ED);
        return qE.decode(eE().subarray(DD, DD + ED))
      }(DD >>> 0, ED)
    }
    let CE = null;
    let FE = null;

    function jE() {
      return null !== FE && 0 !== FE.byteLength || (FE = new Uint32Array(LE.memory.buffer)), FE
    }
    let VE = null;

    function eE() {
      return null !== VE && 0 !== VE.byteLength || (VE = new Uint8Array(LE.memory.buffer)), VE
    }

    function bE(DD) {
      return wE[DD]
    }

    function WE(DD, ED) {
      try {
        return DD.apply(this, ED)
      } catch (aD) {
        LE.V4yh(ZD(aD))
      }
    }
    let wE = new Array(1024).fill(void 0);
    wE.push(void 0, null, !0, !1);
    let ME = wE.length;

    function AE(DD) {
      return void 0 === DD || null === DD
    }

    function PE(DD, ED, aD) {
      const cD = {
          a: DD,
          b: ED,
          cnt: 1
        },
        mD = lD,
        kD = function() {
          if (mD !== lD) return;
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
        mD === lD && 0 === --cD.cnt && (LE.mTBV(cD.a, cD.b), cD.a = 0, dD.unregister(cD))
      }, dD.register(kD, cD, cD), kD
    }

    function NE(DD, ED) {
      const aD = ED(2 * DD.length, 2) >>> 0;
      return (null !== CE && 0 !== CE.byteLength || (CE = new Uint16Array(LE.memory.buffer)), CE).set(DD, aD / 2), xE = DD.length, aD
    }

    function GE(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0;
      return jE().set(DD, aD / 4), xE = DD.length, aD
    }

    function tE(DD, ED) {
      const aD = ED(1 * DD.length, 1) >>> 0;
      return eE().set(DD, aD / 1), xE = DD.length, aD
    }

    function KE(DD, ED) {
      const aD = ED(8 * DD.length, 8) >>> 0;
      return uE().set(DD, aD / 8), xE = DD.length, aD
    }

    function HE(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0,
        cD = nE();
      for (let mD = 0; mD < DD.length; mD++) cD.setUint32(aD + 4 * mD, ZD(DD[mD]), !0);
      return xE = DD.length, aD
    }

    function QE(DD, ED, aD) {
      if (void 0 === aD) {
        const aD = RE.encode(DD),
          cD = ED(aD.length, 1) >>> 0;
        return eE().subarray(cD, cD + aD.length).set(aD), xE = aD.length, cD
      }
      let cD = DD.length,
        mD = ED(cD, 1) >>> 0;
      const kD = eE();
      let TD = 0;
      for (; TD < cD; TD++) {
        const ED = DD.charCodeAt(TD);
        if (ED > 127) break;
        kD[mD + TD] = ED
      }
      if (TD !== cD) {
        0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
        const ED = eE().subarray(mD + TD, mD + cD);
        TD += RE.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
      }
      return xE = TD, mD
    }

    function rE(DD) {
      const ED = bE(DD);
      return function(DD) {
        DD < 1028 || (wE[DD] = ME, ME = DD)
      }(DD), ED
    }
    let qE = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qE.decode();
    const BE = 2146435072;
    let JE = 0;
    const RE = new TextEncoder;
    "encodeInto" in RE || (RE.encodeInto = function(DD, ED) {
      const aD = RE.encode(DD);
      return ED.set(aD), {
        read: DD.length,
        written: aD.length
      }
    });
    let XE, oE, LE, xE = 0;

    function iE(DD, ED) {
      return oE = DD, LE = DD.exports, XE = ED, vE = null, sE = null, IE = null, yE = null, CE = null, FE = null, VE = null, LE.Jcy9(), LE
    }

    function zE(DD, ED) {
      if (void 0 !== LE) return LE;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD,
        memory: ED
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const aD = LD(ED);
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return iE(new WebAssembly.Instance(DD, aD), DD)
    }
    async function fE(DD, ED) {
      if (void 0 !== LE) return LE;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD,
        memory: ED
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const aD = LD(ED);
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
      return iE(cD, mD)
    }

    function lE() {
      LE = void 0, oE = void 0, vE = null, sE = null, IE = null, yE = null, CE = null, FE = null, VE = null, wE = new Array(1024).fill(void 0), wE.push(void 0, null, !0, !1), ME = wE.length, lD++, UD = hD((DD => LE.fmZr(DD, 1))), pD = hD((DD => LE.Db5j(DD, 1))), gD = hD((DD => LE.KOvN(DD, 1))), dD = hD((DD => LE.mTBV(DD.a, DD.b)))
    }
    const hE = {
      name: "bloxd_wasm_webgl1",
      url: () => new aD.U(aD(46133)),
      init: fE,
      bindings: cD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);