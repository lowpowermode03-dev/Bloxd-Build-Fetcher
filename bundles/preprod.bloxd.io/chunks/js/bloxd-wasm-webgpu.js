export const id = 7;
export const ids = [7];
export const modules = {
  45220: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_webgpu_bg.5a7ebbe03500d5e31450.wasm"
  },
  45214: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      bloxdWasmWebgpu: () => oF
    });
    var kV = {};
    FV.r(kV), FV.d(kV, {
      xL: () => iV,
      nH: () => lV,
      Renderer: () => fV,
      UL: () => wF,
      BG: () => KV,
      default: () => YF,
      UW: () => yV,
      initSync: () => gF,
      EG: () => IV,
      DH: () => dV,
      jH: () => XV,
      aM: () => MV,
      mM: () => LV,
      EM: () => jV,
      uM: () => RV,
      rM: () => eV,
      WM: () => gV,
      vM: () => YV,
      fn: () => wV,
      fj: () => oV,
      nM: () => OV,
      Rx: () => tV,
      Cx: () => qV,
      vx: () => AV,
      Nx: () => TV,
      lN: () => cV,
      fN: () => pV,
      yN: () => aV,
      Qv: () => BV,
      pN: () => mV,
      mN: () => DV,
      JN: () => CV,
      lH: () => UV,
      xM: () => JV,
      sM: () => EV,
      zN: () => uV
    });
    class iV {
      __destroy_into_raw() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, TG.unregister(this), VV
      }
      free() {
        if (this.__wbg_generation !== tG) return void(this.__wbg_ptr = 0);
        const VV = this.__destroy_into_raw();
        jF.rDDf(VV, 0)
      }
      static iH() {
        return jF.hVru() >>> 0
      }
      Cz() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.RmqR(this.__wbg_ptr)
      }
      FQ() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.X7SN(this.__wbg_ptr) >>> 0
      }
      JQ(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.qmgk(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      Y1(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.jADn(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      E1() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.x65t(this.__wbg_ptr) >>> 0
      }
      R7(VV, GV, FV, kV, iV, lV, fV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.tpEC(this.__wbg_ptr, VV, GV, FV, kV, iV, lV, fV)
      }
      N7(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.yz08(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      I5() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.g5yC(this.__wbg_ptr) >>> 0
      }
      Y5() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.g8Hx(this.__wbg_ptr) >>> 0
      }
      B5() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.G3sE(this.__wbg_ptr) >>> 0
      }
      craft(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.AYFQ(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      H0(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.G1Sv(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      J9() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.k3jL(this.__wbg_ptr) >>> 0
      }
      F_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.TEzi(this.__wbg_ptr, VV) >>> 0
      }
      k_(VV, GV, FV, kV, iV, lV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.HgMP(this.__wbg_ptr, VV, GV, FV, kV, iV, lV) >>> 0
      }
      i_() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.rZ2o(this.__wbg_ptr) >>> 0
      }
      f_() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.jAIy(this.__wbg_ptr) >>> 0
      }
      y_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.TLmB(this.__wbg_ptr, VV) >>> 0
      }
      L_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.elce(this.__wbg_ptr, VV) >>> 0
      }
      j_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.LCXN(this.__wbg_ptr, VV) >>> 0
      }
      R_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.dBwa(this.__wbg_ptr, VV) >>> 0
      }
      e_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Rppw(this.__wbg_ptr, VV) >>> 0
      }
      q_() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = jF.w9cL(this.__wbg_ptr);
        var GV = EG(VV[0], VV[1]).slice();
        return jF.byqD(VV[0], 4 * VV[1], 4), GV
      }
      frame(VV, GV, FV, kV, iV, lV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.PlZ4(this.__wbg_ptr, VV, GV, FV, kV, iV, lV) >>> 0
      }
      B_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return 0 !== jF.KkNZ(this.__wbg_ptr, VV)
      }
      ij() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.kcC2(this.__wbg_ptr) >>> 0
      }
      m_(VV, GV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.CNI8(this.__wbg_ptr, VV, GV) >>> 0
      }
      U_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.VDbK(this.__wbg_ptr, VV) >>> 0
      }
      J_() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.BYN5(this.__wbg_ptr) >>> 0
      }
      E_() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.aQDe(this.__wbg_ptr) >>> 0
      }
      vL() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.rN0s(this.__wbg_ptr) >>> 0
      }
      r_(VV, GV, FV, kV, iV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.R4jA(this.__wbg_ptr, VV, GV, FV, kV, iV) >>> 0
      }
      v_(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.exp1(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      S_(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Cxhm(this.__wbg_ptr, VV, GV, FV, kV) >>> 0
      }
      P_(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.nHsP(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      n_(VV, GV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.PVBP(this.__wbg_ptr, VV, GV) >>> 0
      }
      x_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.DBuX(this.__wbg_ptr, VV) >>> 0
      }
      zC() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Y9yG(this.__wbg_ptr) >>> 0
      }
      N_() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.mAET(this.__wbg_ptr) >>> 0
      }
      bL() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.K11y(this.__wbg_ptr) >>> 0
      }
      b_(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.ETB6(this.__wbg_ptr, VV) >>> 0
      }
      h_() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Ma2Z(this.__wbg_ptr) >>> 0
      }
      Q_() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.t2pY(this.__wbg_ptr) >>> 0
      }
      constructor(VV, GV) {
        const FV = jF.s9Ua(VV, GV);
        return this.__wbg_ptr = FV, this.__wbg_generation = tG, TG.register(this, this.__wbg_ptr, this), this
      }
      K8(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.i9oj(this.__wbg_ptr, VV) >>> 0
      }
      ej() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Ksa6(this.__wbg_ptr) >>> 0
      }
      W8(VV, GV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.SB3A(this.__wbg_ptr, VV, GV) >>> 0
      }
      J3(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Srbq(this.__wbg_ptr, VV) >>> 0
      }
      K4(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Zk4b(this.__wbg_ptr, VV, GV, FV, kV) >>> 0
      }
      K3(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.hL1u(this.__wbg_ptr, VV) >>> 0
      }
      o4() {
        this.__wbg_generation !== tG && AG("xL"), jF.kP5Q(this.__wbg_ptr)
      }
      O4() {
        this.__wbg_generation !== tG && AG("xL"), jF.Nql6(this.__wbg_ptr)
      }
      zL(VV, GV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.V1i8(this.__wbg_ptr, VV, GV) >>> 0
      }
      W4(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.GFoO(this.__wbg_ptr, VV)
      }
      Z2(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Lhuh(this.__wbg_ptr, VV)
      }
      I6() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.EyMp(this.__wbg_ptr) >>> 0
      }
      Gj() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.o3D0(this.__wbg_ptr) >>> 0
      }
      H6() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.CUH8(this.__wbg_ptr) >>> 0
      }
      o5(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.qUqB(this.__wbg_ptr, VV) >>> 0
      }
      VVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Dfsk(this.__wbg_ptr, VV) >>> 0
      }
      GVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.yPr0(this.__wbg_ptr, VV) >>> 0
      }
      FVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.WWeR(this.__wbg_ptr, VV) >>> 0
      }
      salvage(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.lGXn(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      kVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.biXY(this.__wbg_ptr, VV) >>> 0
      }
      iVV() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.VOlC(this.__wbg_ptr) >>> 0
      }
      lVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.bgGF(this.__wbg_ptr, VV) >>> 0
      }
      Vj(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.cDYC(this.__wbg_ptr, VV)
      }
      fVV(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.aW7X(this.__wbg_ptr, VV)
      }
      KVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return 0 !== jF.WMpu(this.__wbg_ptr, aG(VV))
      }
      yVV(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.ATsr(this.__wbg_ptr, VV, GV, FV, kV) >>> 0
      }
      zW(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        const kV = fF(VV, jF.dTSg, jF.wHVz),
          iV = RF,
          lV = FF(GV, jF.dTSg),
          fV = RF,
          KV = iF(FV, jF.dTSg),
          yV = RF;
        return 0 !== jF.LwOn(this.__wbg_ptr, kV, iV, lV, fV, KV, yV)
      }
      IVV(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.QKYO(this.__wbg_ptr, VV)
      }
      dVV(VV, GV) {
        this.__wbg_generation !== tG && AG("xL");
        return 0 !== jF.pTWS(this.__wbg_ptr, VV, GV)
      }
      XVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.Rl2w(this.__wbg_ptr, VV) >>> 0
      }
      hL(VV, GV) {
        this.__wbg_generation !== tG && AG("xL"), jF.IUE8(this.__wbg_ptr, VV, GV)
      }
      p_(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.DQSA(this.__wbg_ptr, aG(VV))
      }
      MVV(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.pqnQ(this.__wbg_ptr, VV)
      }
      jVV(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.w6Pf(this.__wbg_ptr, VV, GV, FV) >>> 0
      }
      RVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.LNTu(this.__wbg_ptr, VV) >>> 0
      }
      eVV(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.Z7hi(this.__wbg_ptr, VV)
      }
      qP(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.ELHc(this.__wbg_ptr, VV)
      }
      gVV(VV) {
        this.__wbg_generation !== tG && AG("xL"), BG(VV, fV), VV.__wbg_generation !== tG && AG("Renderer");
        var GV = VV.__destroy_into_raw();
        jF.VqbV(this.__wbg_ptr, GV)
      }
      oVV(VV, GV, FV, kV, iV, lV) {
        this.__wbg_generation !== tG && AG("xL");
        var fV = QG(VV) ? 0 : GF(VV, jF.dTSg),
          KV = RF;
        const yV = kF(GV, jF.dTSg),
          IV = RF,
          dV = lF(FV, jF.dTSg),
          XV = RF,
          MV = FF(kV, jF.dTSg),
          LV = RF;
        return 0 !== jF.LDTK(this.__wbg_ptr, fV, KV, yV, IV, dV, XV, MV, LV, iV, lV)
      }
      ZC(VV, GV) {
        this.__wbg_generation !== tG && AG("xL");
        return 0 !== jF.DTPv(this.__wbg_ptr, VV, GV)
      }
      OVV(VV) {
        this.__wbg_generation !== tG && AG("xL"), jF.Gn18(this.__wbg_ptr, !QG(VV), QG(VV) ? 0 : VV)
      }
      tVV(VV, GV, FV, kV, iV) {
        this.__wbg_generation !== tG && AG("xL");
        var lV = QG(iV) ? 0 : kF(iV, jF.dTSg),
          fV = RF;
        jF.TMug(this.__wbg_ptr, VV, GV, FV, kV, lV, fV)
      }
      qVV(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("xL");
        const iV = lF(VV, jF.dTSg),
          lV = RF,
          fV = FF(GV, jF.dTSg),
          KV = RF,
          yV = lF(FV, jF.dTSg),
          IV = RF;
        return 0 !== jF.EaYK(this.__wbg_ptr, iV, lV, fV, KV, yV, IV, QG(kV) ? 0 : aG(kV))
      }
      AVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        const GV = fF(VV, jF.dTSg, jF.wHVz),
          FV = RF;
        return 0 !== jF.za7p(this.__wbg_ptr, GV, FV)
      }
      TVV() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = jF.OiIz(this.__wbg_ptr);
        return VV === Number.MAX_SAFE_INTEGER ? void 0 : VV
      }
      cVV(VV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.mpaa(this.__wbg_ptr, VV) >>> 0
      }
      IH() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.zUWK(this.__wbg_ptr) >>> 0
      }
      pVV() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = jF.gopq(this.__wbg_ptr);
        var GV = EG(VV[0], VV[1]).slice();
        return jF.byqD(VV[0], 4 * VV[1], 4), GV
      }
      aVV() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = jF.Q75G(this.__wbg_ptr);
        return 16777215 === VV ? void 0 : 0 !== VV
      }
      QL(VV) {
        this.__wbg_generation !== tG && AG("xL");
        const GV = jF.rTtJ(this.__wbg_ptr, VV);
        var FV = CG(GV[0], GV[1]).slice();
        return jF.byqD(GV[0], 8 * GV[1], 8), FV
      }
      BVV() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = jF.bvBs(this.__wbg_ptr);
        var GV = UG(VV[0], VV[1]);
        return jF.byqD(VV[0], 4 * VV[1], 4), GV
      }
      mVV() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = jF.VRKb(this.__wbg_ptr);
        var GV = UG(VV[0], VV[1]);
        return jF.byqD(VV[0], 4 * VV[1], 4), GV
      }
      DVV(VV, GV, FV, kV, iV) {
        this.__wbg_generation !== tG && AG("xL");
        return jF.GXRl(this.__wbg_ptr, VV, GV, FV, kV, iV) >>> 0
      }
      CVV() {
        this.__wbg_generation !== tG && AG("xL");
        const VV = jF.uz8d(this.__wbg_ptr);
        var GV = UG(VV[0], VV[1]);
        return jF.byqD(VV[0], 4 * VV[1], 4), GV
      }
      Y_(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("xL");
        const kV = FF(VV, jF.dTSg),
          iV = RF;
        jF.icH0(this.__wbg_ptr, kV, iV, GV, QG(FV) ? 16777215 : FV ? 1 : 0)
      }
      UVV() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.hScc(this.__wbg_ptr) >>> 0
      }
      JVV() {
        this.__wbg_generation !== tG && AG("xL");
        return jF.A7F2(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (iV.prototype[Symbol.dispose] = iV.prototype.free);
    class lV {
      __destroy_into_raw() {
        this.__wbg_generation !== tG && AG("nH");
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, cG.unregister(this), VV
      }
      free() {
        if (this.__wbg_generation !== tG) return void(this.__wbg_ptr = 0);
        const VV = this.__destroy_into_raw();
        jF.mhP2(VV, 0)
      }
      attach(VV) {
        this.__wbg_generation !== tG && AG("nH"), BG(VV, iV), VV.__wbg_generation !== tG && AG("xL");
        return 0 !== jF.MDst(this.__wbg_ptr, VV.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== tG && AG("nH");
        return 0 !== jF.tAM3(this.__wbg_ptr)
      }
      close(VV) {
        this.__wbg_generation !== tG && AG("nH");
        const GV = jF.OWmv(this.__wbg_ptr, VV);
        var FV = uG(GV[0], GV[1]).slice();
        return jF.byqD(GV[0], 1 * GV[1], 1), FV
      }
      EVV() {
        this.__wbg_generation !== tG && AG("nH");
        return jF.l3q7(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== tG && AG("nH"), jF.sqWG(this.__wbg_ptr)
      }
      uVV(VV) {
        this.__wbg_generation !== tG && AG("nH");
        return jF.akv8(this.__wbg_ptr, VV)
      }
      rVV() {
        this.__wbg_generation !== tG && AG("nH");
        return jF.ZZRr(this.__wbg_ptr) >>> 0
      }
      ZVV() {
        this.__wbg_generation !== tG && AG("nH");
        return jF.kK2l(this.__wbg_ptr) >>> 0
      }
      frame(VV) {
        this.__wbg_generation !== tG && AG("nH");
        return jF.PyBH(this.__wbg_ptr, VV) >>> 0
      }
      vVV(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("nH");
        const iV = kF(kV, jF.dTSg),
          lV = RF;
        return jF.STiq(this.__wbg_ptr, VV, GV, FV, iV, lV)
      }
      SVV() {
        this.__wbg_generation !== tG && AG("nH");
        return 0 !== jF.b4D9(this.__wbg_ptr)
      }
      PVV(VV, GV) {
        this.__wbg_generation !== tG && AG("nH");
        const FV = kF(GV, jF.dTSg),
          kV = RF;
        jF.IIsu(this.__wbg_ptr, VV, FV, kV)
      }
      constructor() {
        const VV = jF.RgNv();
        return this.__wbg_ptr = VV, this.__wbg_generation = tG, cG.register(this, this.__wbg_ptr, this), this
      }
      open(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("nH");
        return 0 !== jF.UdG9(this.__wbg_ptr, VV, GV, FV, kV)
      }
      orbit(VV) {
        this.__wbg_generation !== tG && AG("nH");
        const GV = jF.jRo1(this.__wbg_ptr, VV);
        var FV = CG(GV[0], GV[1]).slice();
        return jF.byqD(GV[0], 8 * GV[1], 8), FV
      }
      WVV() {
        this.__wbg_generation !== tG && AG("nH");
        const VV = jF.FrSz(this.__wbg_ptr);
        var GV = EG(VV[0], VV[1]).slice();
        return jF.byqD(VV[0], 4 * VV[1], 4), GV
      }
      replay(VV) {
        this.__wbg_generation !== tG && AG("nH");
        return jF.OeW8(this.__wbg_ptr, VV) >>> 0
      }
      resize(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("nH"), jF.eTsY(this.__wbg_ptr, VV, GV, FV)
      }
      HVV(VV) {
        this.__wbg_generation !== tG && AG("nH");
        const GV = kF(VV, jF.dTSg),
          FV = RF;
        return 0 !== jF.S4Gm(this.__wbg_ptr, GV, FV)
      }
      nVV(VV, GV, FV, kV, iV, lV) {
        this.__wbg_generation !== tG && AG("nH");
        const fV = iF(FV, jF.dTSg),
          KV = RF,
          yV = fF(kV, jF.dTSg, jF.wHVz),
          IV = RF,
          dV = fF(iV, jF.dTSg, jF.wHVz),
          XV = RF,
          MV = iF(lV, jF.dTSg),
          LV = RF;
        jF.yVTX(this.__wbg_ptr, VV, GV, fV, KV, yV, IV, dV, XV, MV, LV)
      }
      sVV(VV, GV, FV, kV, iV) {
        this.__wbg_generation !== tG && AG("nH");
        const lV = fF(GV, jF.dTSg, jF.wHVz),
          fV = RF;
        return jF.Bwm8(this.__wbg_ptr, VV, lV, fV, FV, kV, iV) >>> 0
      }
      NVV(VV) {
        this.__wbg_generation !== tG && AG("nH"), jF.RAX7(this.__wbg_ptr, VV)
      }
      zVV(VV, GV, FV, kV, iV) {
        this.__wbg_generation !== tG && AG("nH");
        const lV = fF(FV, jF.dTSg, jF.wHVz),
          fV = RF;
        return jF.EKhF(this.__wbg_ptr, VV, GV, lV, fV, kV, iV) >>> 0
      }
      bVV(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("nH");
        const iV = fF(GV, jF.dTSg, jF.wHVz),
          lV = RF,
          fV = fF(FV, jF.dTSg, jF.wHVz),
          KV = RF,
          yV = fF(kV, jF.dTSg, jF.wHVz),
          IV = RF;
        jF.Np9Q(this.__wbg_ptr, VV, iV, lV, fV, KV, yV, IV)
      }
      hVV(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("nH"), jF.fEEd(this.__wbg_ptr, VV, GV, FV, kV)
      }
      QVV(VV, GV, FV, kV, iV) {
        this.__wbg_generation !== tG && AG("nH");
        const lV = fF(FV, jF.dTSg, jF.wHVz),
          fV = RF,
          KV = fF(kV, jF.dTSg, jF.wHVz),
          yV = RF;
        return jF.w1d6(this.__wbg_ptr, VV, GV, lV, fV, KV, yV, iV) >>> 0
      }
      xVV(VV, GV, FV, kV) {
        this.__wbg_generation !== tG && AG("nH");
        const iV = fF(GV, jF.dTSg, jF.wHVz),
          lV = RF,
          fV = FF(FV, jF.dTSg),
          KV = RF;
        return jF.kGKk(this.__wbg_ptr, VV, iV, lV, fV, KV, kV) >>> 0
      }
      gVV(VV) {
        this.__wbg_generation !== tG && AG("nH"), BG(VV, fV), VV.__wbg_generation !== tG && AG("Renderer");
        var GV = VV.__destroy_into_raw();
        return 0 !== jF.cobN(this.__wbg_ptr, GV)
      }
      VGV(VV, GV, FV) {
        this.__wbg_generation !== tG && AG("nH");
        const kV = iF(FV, jF.dTSg),
          iV = RF;
        jF.luJ7(this.__wbg_ptr, VV, GV, kV, iV)
      }
      oVV(VV, GV, FV, kV, iV) {
        this.__wbg_generation !== tG && AG("nH");
        var lV = QG(VV) ? 0 : GF(VV, jF.dTSg),
          fV = RF;
        const KV = kF(GV, jF.dTSg),
          yV = RF,
          IV = lF(FV, jF.dTSg),
          dV = RF,
          XV = FF(kV, jF.dTSg),
          MV = RF;
        return 0 !== jF.Pq3b(this.__wbg_ptr, lV, fV, KV, yV, IV, dV, XV, MV, iV)
      }
      ZC(VV, GV) {
        this.__wbg_generation !== tG && AG("nH");
        return 0 !== jF.VTBq(this.__wbg_ptr, VV, GV)
      }
      GGV() {
        this.__wbg_generation !== tG && AG("nH");
        const VV = jF.WC3G(this.__wbg_ptr);
        var GV = EG(VV[0], VV[1]).slice();
        return jF.byqD(VV[0], 4 * VV[1], 4), GV
      }
      FGV(VV) {
        this.__wbg_generation !== tG && AG("nH");
        const GV = jF.K0Uv(this.__wbg_ptr, VV);
        var FV = uG(GV[0], GV[1]).slice();
        return jF.byqD(GV[0], 1 * GV[1], 1), FV
      }
      kGV(VV) {
        this.__wbg_generation !== tG && AG("nH");
        const GV = jF.Mx8L(this.__wbg_ptr, VV);
        var FV = EG(GV[0], GV[1]).slice();
        return jF.byqD(GV[0], 4 * GV[1], 4), FV
      }
      turn(VV, GV) {
        this.__wbg_generation !== tG && AG("nH"), jF.kga5(this.__wbg_ptr, VV, GV)
      }
    }
    Symbol.dispose && (lV.prototype[Symbol.dispose] = lV.prototype.free);
    class fV {
      static __wrap(VV) {
        const GV = Object.create(fV.prototype);
        return GV.__wbg_ptr = VV, GV.__wbg_generation = tG, pG.register(GV, GV.__wbg_ptr, GV), GV
      }
      __destroy_into_raw() {
        this.__wbg_generation !== tG && AG("Renderer");
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, pG.unregister(this), VV
      }
      free() {
        if (this.__wbg_generation !== tG) return void(this.__wbg_ptr = 0);
        const VV = this.__destroy_into_raw();
        jF.gJVf(VV, 0)
      }
    }

    function KV(VV, GV) {
      const FV = fF(VV, jF.dTSg, jF.wHVz),
        kV = RF,
        iV = jF.rspY(FV, kV, GV);
      if (iV[1]) throw KF(iV[0])
    }

    function yV() {
      return 0 !== jF.wJJe()
    }

    function IV() {
      jF.KTWD()
    }

    function dV(VV) {
      return jF.qmcW(VV)
    }

    function XV() {
      return jF.Z7VG()
    }

    function MV() {
      return jF.LoXN() >>> 0
    }

    function LV(VV) {
      return 0 !== jF.XUdA(VV)
    }

    function jV(VV) {
      return 0 !== jF.FGp2(VV)
    }

    function RV(VV) {
      jF.W664(VV)
    }

    function eV() {
      return jF.BczJ() >>> 0
    }

    function gV() {
      return jF.kCE7() >>> 0
    }

    function YV() {
      return 0 !== jF.dNYS()
    }

    function wV(VV) {
      jF.qbsm(QG(VV) ? 0 : aG(VV))
    }

    function oV(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV, YV) {
      return KF(jF.ICvG(aG(VV), GV, aG(FV), kV, iV, lV, fV, QG(KV) ? 16777215 : KV ? 1 : 0, yV, QG(IV) ? Number.MAX_SAFE_INTEGER : IV >>> 0, dV, XV, QG(MV) ? Number.MAX_SAFE_INTEGER : MV >>> 0, QG(LV) ? Number.MAX_SAFE_INTEGER : LV >>> 0, QG(jV) ? 16777215 : jV ? 1 : 0, QG(RV) ? 16777215 : RV ? 1 : 0, QG(eV) ? 16777215 : eV ? 1 : 0, QG(gV) ? 16777215 : gV ? 1 : 0, QG(YV) ? 16777215 : YV ? 1 : 0))
    }

    function OV() {
      return jF.jmMa() >>> 0
    }

    function tV(VV, GV) {
      jF.LTPy(VV, aG(GV))
    }

    function qV(VV, GV) {
      jF.SHiv(VV, aG(GV))
    }

    function AV(VV, GV) {
      jF.Y8AP(VV, aG(GV))
    }

    function TV(VV) {
      jF.nfD9(VV)
    }

    function cV(VV) {
      jF.H6Gt(VV)
    }

    function pV(VV) {
      const GV = kF(VV, jF.dTSg),
        FV = RF;
      return 0 !== jF.Ea1C(GV, FV)
    }

    function aV(VV) {
      jF.AcsU(VV)
    }

    function BV(VV) {
      var GV = QG(VV) ? 0 : kF(VV, jF.dTSg),
        FV = RF;
      const kV = jF.ZCmQ(GV, FV);
      let iV;
      return 0 !== kV[0] && (iV = UG(kV[0], kV[1]), jF.byqD(kV[0], 4 * kV[1], 4)), iV
    }

    function mV(VV) {
      jF.L0cF(VV)
    }

    function DV() {
      const VV = jF.s488();
      let GV;
      return 0 !== VV[0] && (GV = SG(VV[0], VV[1]), jF.byqD(VV[0], 1 * VV[1], 1)), GV
    }

    function CV() {
      const VV = jF.UTZ2();
      let GV;
      return 0 !== VV[0] && (GV = SG(VV[0], VV[1]), jF.byqD(VV[0], 1 * VV[1], 1)), GV
    }

    function UV(VV, GV) {
      const FV = jF.ZKVb(VV, GV);
      let kV;
      return 0 !== FV[0] && (kV = SG(FV[0], FV[1]), jF.byqD(FV[0], 1 * FV[1], 1)), kV
    }

    function JV() {
      let VV, GV;
      try {
        const FV = jF.nH9n();
        return VV = FV[0], GV = FV[1], SG(FV[0], FV[1])
      } finally {
        jF.byqD(VV, GV, 1)
      }
    }

    function EV(VV) {
      jF.H495(aG(VV))
    }

    function uV() {
      return 0 !== jF.l5i8()
    }

    function rV(VV) {
      const GV = {
        __proto__: null,
        zPdc: function(VV, GV) {
          return aG(Error(SG(VV, GV)))
        },
        hJ7u: function(VV) {
          return aG(NG(VV).Window)
        },
        wlqN: function(VV) {
          return aG(NG(VV).WorkerGlobalScope)
        },
        DDwd: function(VV, GV) {
          const FV = fF(DG(NG(GV)), jF.dTSg, jF.wHVz),
            kV = RF;
          ZG().setInt32(VV + 4, kV, !0), ZG().setInt32(VV + 0, FV, !0)
        },
        alui: function(VV) {
          return "function" === typeof NG(VV)
        },
        t8q4: function(VV) {
          return null === NG(VV)
        },
        u7Yd: function(VV) {
          const GV = NG(VV);
          return "object" === typeof GV && null !== GV
        },
        FWnk: function(VV) {
          return "string" === typeof NG(VV)
        },
        XVGM: function(VV) {
          return void 0 === NG(VV)
        },
        HJ21: function(VV, GV) {
          const FV = NG(GV),
            kV = "number" === typeof FV ? FV : void 0;
          ZG().setFloat64(VV + 8, QG(kV) ? 0 : kV, !0), ZG().setInt32(VV + 0, !QG(kV), !0)
        },
        hNFn: function(VV) {
          throw KF(VV)
        },
        xU5m: function(VV, GV) {
          const FV = NG(GV),
            kV = "string" === typeof FV ? FV : void 0;
          var iV = QG(kV) ? 0 : fF(kV, jF.dTSg, jF.wHVz),
            lV = RF;
          ZG().setInt32(VV + 4, lV, !0), ZG().setInt32(VV + 0, iV, !0)
        },
        fYKJ: function(VV, GV) {
          throw new Error(SG(VV, GV))
        },
        A77S: function(VV) {
          NG(VV)._wbg_cb_unref()
        },
        vorF: function(VV, GV) {
          return aG(NG(VV).beginComputePass(NG(GV)))
        },
        V8b3: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).beginRenderPass(NG(GV)))
          }), arguments)
        },
        ENFZ: function() {
          return zG((function(VV, GV, FV, kV, iV, lV) {
            return aG(NG(VV).call(NG(GV), NG(FV), NG(kV), NG(iV), NG(lV)))
          }), arguments)
        },
        Ybfs: function() {
          return zG((function(VV, GV, FV) {
            return aG(NG(VV).call(NG(GV), NG(FV)))
          }), arguments)
        },
        HGeK: function(VV) {
          NG(VV).call()
        },
        yucQ: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).call(NG(GV)))
          }), arguments)
        },
        H9Gd: function(VV) {
          NG(VV).close()
        },
        S5FR: function() {
          return zG((function(VV, GV) {
            NG(VV).configure(NG(GV))
          }), arguments)
        },
        ESWa: function() {
          return zG((function(VV, GV, FV, kV, iV, lV) {
            NG(VV).copyBufferToBuffer(NG(GV), FV, NG(kV), iV, lV)
          }), arguments)
        },
        oQIt: function() {
          return zG((function(VV, GV, FV, kV) {
            NG(VV).copyExternalImageToTexture(NG(GV), NG(FV), NG(kV))
          }), arguments)
        },
        qW1f: function() {
          return zG((function(VV, GV, FV, kV) {
            NG(VV).copyTextureToTexture(NG(GV), NG(FV), NG(kV))
          }), arguments)
        },
        U4LL: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).createBindGroupLayout(NG(GV)))
          }), arguments)
        },
        q7dr: function(VV, GV) {
          return aG(NG(VV).createBindGroup(NG(GV)))
        },
        gm22: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).createBuffer(NG(GV)))
          }), arguments)
        },
        vsTi: function(VV, GV) {
          return aG(NG(VV).createCommandEncoder(NG(GV)))
        },
        evbQ: function(VV, GV) {
          return aG(NG(VV).createComputePipeline(NG(GV)))
        },
        Irhi: function() {
          return zG((function(VV, GV, FV) {
            return aG(NG(VV).createElement(SG(GV, FV)))
          }), arguments)
        },
        oN0G: function(VV, GV) {
          return aG(NG(VV).createPipelineLayout(NG(GV)))
        },
        mKIK: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).createQuerySet(NG(GV)))
          }), arguments)
        },
        KOMU: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).createRenderBundleEncoder(NG(GV)))
          }), arguments)
        },
        NOid: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).createRenderPipeline(NG(GV)))
          }), arguments)
        },
        EzeK: function(VV, GV) {
          return aG(NG(VV).createSampler(NG(GV)))
        },
        A8VE: function(VV, GV) {
          return aG(NG(VV).createShaderModule(NG(GV)))
        },
        sSIf: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).createTexture(NG(GV)))
          }), arguments)
        },
        a7fR: function() {
          return zG((function(VV, GV) {
            return aG(NG(VV).createView(NG(GV)))
          }), arguments)
        },
        MDzl: function() {
          return zG((function(VV, GV) {
            return Reflect.deleteProperty(NG(VV), NG(GV))
          }), arguments)
        },
        RV68: function(VV, GV) {
          const FV = fF(NG(GV).description, jF.dTSg, jF.wHVz),
            kV = RF;
          ZG().setInt32(VV + 4, kV, !0), ZG().setInt32(VV + 0, FV, !0)
        },
        BH9C: function(VV) {
          NG(VV).destroy()
        },
        UCaC: function(VV) {
          NG(VV).destroy()
        },
        jzvD: function(VV, GV, FV, kV) {
          NG(VV).dispatchWorkgroups(GV >>> 0, FV >>> 0, kV >>> 0)
        },
        BRiS: function(VV) {
          const GV = NG(VV).document;
          return QG(GV) ? 0 : aG(GV)
        },
        t9yd: function(VV, GV, FV) {
          NG(VV).drawIndexedIndirect(NG(GV), FV)
        },
        lliI: function(VV, GV, FV, kV, iV, lV) {
          NG(VV).drawIndexed(GV >>> 0, FV >>> 0, kV >>> 0, iV, lV >>> 0)
        },
        WOR1: function(VV, GV, FV, kV, iV) {
          NG(VV).draw(GV >>> 0, FV >>> 0, kV >>> 0, iV >>> 0)
        },
        CWcT: function(VV) {
          NG(VV).end()
        },
        PYBs: function(VV) {
          NG(VV).end()
        },
        IYD3: function(VV, GV) {
          console.error(SG(VV, GV))
        },
        iUSW: function(VV, GV, FV) {
          NG(VV).executeBundles(JG(GV, FV))
        },
        e1Kr: function(VV) {
          return aG(NG(VV).features)
        },
        iodr: function(VV) {
          return aG(NG(VV).features)
        },
        NzI1: function(VV) {
          return aG(NG(VV).finish())
        },
        xB6Q: function(VV) {
          return aG(NG(VV).finish())
        },
        Xo24: function(VV, GV) {
          return aG(NG(VV).finish(NG(GV)))
        },
        zftZ: function() {
          return zG((function(VV, GV, FV, kV, iV, lV, fV, KV, yV, IV) {
            return NG(VV).gameCall(GV >>> 0, FV, kV, iV, lV, fV, KV, yV, IV)
          }), arguments)
        },
        syPo: function() {
          return zG((function(VV, GV, FV, kV) {
            const iV = NG(VV).getContext(SG(GV, FV), NG(kV));
            return QG(iV) ? 0 : aG(iV)
          }), arguments)
        },
        JQC0: function() {
          return zG((function(VV, GV, FV, kV) {
            const iV = NG(VV).getContext(SG(GV, FV), NG(kV));
            return QG(iV) ? 0 : aG(iV)
          }), arguments)
        },
        dwNe: function() {
          return zG((function(VV, GV, FV) {
            const kV = NG(VV).getContext(SG(GV, FV));
            return QG(kV) ? 0 : aG(kV)
          }), arguments)
        },
        szOv: function() {
          return zG((function(VV, GV, FV) {
            const kV = NG(VV).getContext(SG(GV, FV));
            return QG(kV) ? 0 : aG(kV)
          }), arguments)
        },
        wJVJ: function() {
          return zG((function(VV) {
            return aG(NG(VV).getCurrentTexture())
          }), arguments)
        },
        X3Oj: function() {
          return zG((function(VV, GV, FV, kV) {
            const iV = NG(GV).getItem(SG(FV, kV));
            var lV = QG(iV) ? 0 : fF(iV, jF.dTSg, jF.wHVz),
              fV = RF;
            ZG().setInt32(VV + 4, fV, !0), ZG().setInt32(VV + 0, lV, !0)
          }), arguments)
        },
        H8Gb: function() {
          return zG((function(VV, GV, FV) {
            return aG(NG(VV).getMappedRange(GV, FV))
          }), arguments)
        },
        zt7B: function(VV) {
          const GV = NG(VV).getPreferredCanvasFormat();
          return (gG.indexOf(GV) + 1 || 102) - 1
        },
        ei1D: function() {
          return zG((function(VV, GV) {
            return aG(Reflect.get(NG(VV), NG(GV)))
          }), arguments)
        },
        Rb1N: function(VV, GV) {
          return aG(NG(VV)[GV >>> 0])
        },
        Azlb: function(VV, GV, FV, kV) {
          const iV = NG(GV).get(SG(FV, kV));
          var lV = QG(iV) ? 0 : fF(iV, jF.dTSg, jF.wHVz),
            fV = RF;
          ZG().setInt32(VV + 4, fV, !0), ZG().setInt32(VV + 0, lV, !0)
        },
        JKc6: function(VV) {
          return aG(NG(VV).gpu)
        },
        Wdyo: function() {
          return zG((function(VV, GV) {
            return Reflect.has(NG(VV), NG(GV))
          }), arguments)
        },
        AoIX: function(VV, GV, FV) {
          return NG(VV).has(SG(GV, FV))
        },
        x6q1: function(VV) {
          return NG(VV).height
        },
        qWni: function(VV) {
          console.info(NG(VV))
        },
        GvCN: function(VV) {
          return aG(NG(VV).info)
        },
        nFoS: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof Error
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        BIDb: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof GPUOutOfMemoryError
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        isPw: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof GPUValidationError
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        TnK0: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof HTMLCanvasElement
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        H1RL: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof ImageBitmap
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        FObx: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof OffscreenCanvas
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        X1Kh: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof Performance
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        mhuc: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof Promise
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        eDw3: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof TypeError
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        aUGs: function(VV) {
          let GV;
          try {
            GV = NG(VV) instanceof Window
          } catch (FV) {
            GV = !1
          }
          return GV
        },
        Lvmj: function(VV) {
          return Array.isArray(NG(VV))
        },
        g1PH: function(VV) {
          return NG(VV).isFallbackAdapter
        },
        Z5ZD: function(VV, GV) {
          const FV = fF(NG(GV).label, jF.dTSg, jF.wHVz),
            kV = RF;
          ZG().setInt32(VV + 4, kV, !0), ZG().setInt32(VV + 0, FV, !0)
        },
        TgZL: function(VV) {
          return NG(VV).length
        },
        jrpm: function(VV) {
          return aG(NG(VV).limits)
        },
        Dg0S: function(VV) {
          return aG(NG(VV).limits)
        },
        s2Y0: function() {
          return zG((function(VV) {
            const GV = NG(VV).localStorage;
            return QG(GV) ? 0 : aG(GV)
          }), arguments)
        },
        xmvf: function(VV) {
          return aG(NG(VV).location)
        },
        seXY: function(VV) {
          return aG(NG(VV).lost)
        },
        yhv4: function(VV, GV, FV, kV) {
          return aG(NG(VV).mapAsync(GV >>> 0, FV, kV))
        },
        cClc: function(VV) {
          return NG(VV).maxBindGroupsPlusVertexBuffers
        },
        hZJT: function(VV) {
          return NG(VV).maxBindGroups
        },
        ZKsN: function(VV) {
          return NG(VV).maxBindingsPerBindGroup
        },
        Rq0t: function(VV) {
          return NG(VV).maxBufferSize
        },
        Dldl: function(VV) {
          return NG(VV).maxColorAttachmentBytesPerSample
        },
        myvx: function(VV) {
          return NG(VV).maxColorAttachments
        },
        AsGc: function(VV) {
          return NG(VV).maxComputeInvocationsPerWorkgroup
        },
        Gigs: function(VV) {
          return NG(VV).maxComputeWorkgroupSizeX
        },
        Rc9i: function(VV) {
          return NG(VV).maxComputeWorkgroupSizeY
        },
        CHTo: function(VV) {
          return NG(VV).maxComputeWorkgroupSizeZ
        },
        OEY2: function(VV) {
          return NG(VV).maxComputeWorkgroupStorageSize
        },
        J4Zk: function(VV) {
          return NG(VV).maxComputeWorkgroupsPerDimension
        },
        p4pA: function(VV) {
          return NG(VV).maxDynamicStorageBuffersPerPipelineLayout
        },
        ukC0: function(VV) {
          return NG(VV).maxDynamicUniformBuffersPerPipelineLayout
        },
        VV5h: function(VV) {
          return NG(VV).maxInterStageShaderVariables
        },
        P7bl: function(VV) {
          return NG(VV).maxSampledTexturesPerShaderStage
        },
        JNtv: function(VV) {
          return NG(VV).maxSamplersPerShaderStage
        },
        wka2: function(VV) {
          return NG(VV).maxStorageBufferBindingSize
        },
        pDye: function(VV) {
          return NG(VV).maxStorageBuffersPerShaderStage
        },
        jQLh: function(VV) {
          return NG(VV).maxStorageTexturesPerShaderStage
        },
        r296: function(VV) {
          return NG(VV).maxTextureArrayLayers
        },
        Uwyt: function(VV) {
          return NG(VV).maxTextureDimension1D
        },
        GjFA: function(VV) {
          return NG(VV).maxTextureDimension2D
        },
        K7S7: function(VV) {
          return NG(VV).maxTextureDimension3D
        },
        Q9FA: function(VV) {
          return NG(VV).maxUniformBufferBindingSize
        },
        PQpu: function(VV) {
          return NG(VV).maxUniformBuffersPerShaderStage
        },
        NdOD: function(VV) {
          return NG(VV).maxVertexAttributes
        },
        K0uL: function(VV) {
          return NG(VV).maxVertexBufferArrayStride
        },
        yE66: function(VV) {
          return NG(VV).maxVertexBuffers
        },
        mR62: function(VV, GV) {
          const FV = fF(NG(GV).message, jF.dTSg, jF.wHVz),
            kV = RF;
          ZG().setInt32(VV + 4, kV, !0), ZG().setInt32(VV + 0, FV, !0)
        },
        bI49: function(VV) {
          return aG(NG(VV).message)
        },
        we98: function(VV, GV) {
          const FV = fF(NG(GV).message, jF.dTSg, jF.wHVz),
            kV = RF;
          ZG().setInt32(VV + 4, kV, !0), ZG().setInt32(VV + 0, FV, !0)
        },
        WQv0: function(VV) {
          return NG(VV).minStorageBufferOffsetAlignment
        },
        LVrw: function(VV) {
          return NG(VV).minUniformBufferOffsetAlignment
        },
        qV6E: function(VV) {
          return aG(NG(VV).name)
        },
        XTGh: function(VV) {
          return aG(NG(VV).navigator)
        },
        sghB: function(VV) {
          return aG(NG(VV).navigator)
        },
        ifUl: function(VV, GV) {
          return aG(new Error(SG(VV, GV)))
        },
        uKxj: function() {
          return aG(new Object)
        },
        Oqfe: function() {
          return zG((function(VV, GV) {
            return aG(new OffscreenCanvas(VV >>> 0, GV >>> 0))
          }), arguments)
        },
        DowP: function() {
          return aG(new Array)
        },
        Zql4: function(VV, GV) {
          return aG(new Uint8Array(uG(VV, GV)))
        },
        AM16: function() {
          return aG(new Object)
        },
        PnfL: function(VV, GV) {
          try {
            var FV = {
              a: VV,
              b: GV
            };
            const kV = new Promise(((VV, GV) => {
              const kV = FV.a;
              FV.a = 0;
              try {
                return function(VV, GV, FV, kV) {
                  jF.omLf(VV, GV, aG(FV), aG(kV))
                }(kV, FV.b, VV, GV)
              } finally {
                FV.a = kV
              }
            }));
            return aG(kV)
          } finally {
            FV.a = 0
          }
        },
        PMCk: function(VV, GV, FV) {
          return aG(new Uint8Array(NG(VV), GV >>> 0, FV >>> 0))
        },
        Wr4d: function() {
          return zG((function(VV, GV) {
            return aG(new URLSearchParams(SG(VV, GV)))
          }), arguments)
        },
        Cktp: function() {
          return performance.now()
        },
        Xyv6: function(VV) {
          return Performance.prototype.now.call(NG(VV))
        },
        MBNp: function() {
          return Date.now()
        },
        Q9Ag: function() {
          return Date.now()
        },
        cM0s: function(VV) {
          return aG(NG(VV).onSubmittedWorkDone())
        },
        OlSV: function(VV) {
          return aG(NG(VV).popErrorScope())
        },
        hTQy: function(VV) {
          return aG(NG(VV).popErrorScope())
        },
        P7mg: function(VV, GV, FV, kV) {
          return NG(VV).probe(GV >>> 0, FV >>> 0, kV >>> 0)
        },
        uVfX: function(VV, GV, FV) {
          Uint8Array.prototype.set.call(uG(VV, GV), NG(FV))
        },
        ibi3: function(VV, GV, FV) {
          NG(VV).pushErrorScope(SG(GV, FV))
        },
        oUbC: function(VV, GV) {
          NG(VV).pushErrorScope(FG[GV])
        },
        O8WD: function(VV, GV) {
          return NG(VV).push(NG(GV))
        },
        shHA: function(VV) {
          return aG(NG(VV).queueMicrotask)
        },
        DOjS: function(VV) {
          queueMicrotask(NG(VV))
        },
        HFIa: function(VV) {
          return aG(NG(VV).queue)
        },
        a6N9: function(VV) {
          const GV = NG(VV).reason;
          return (GG.indexOf(GV) + 1 || 3) - 1
        },
        ueWH: function(VV) {
          return aG(Promise.reject(NG(VV)))
        },
        JKJA: function(VV) {
          return aG(fV.__wrap(VV))
        },
        xwjP: function(VV, GV) {
          return aG(NG(VV).requestAdapter(NG(GV)))
        },
        sYvI: function(VV) {
          return aG(NG(VV).requestAdapter())
        },
        TOXd: function(VV, GV) {
          return aG(NG(VV).requestDevice(NG(GV)))
        },
        IC7f: function(VV, GV, FV, kV, iV, lV) {
          NG(VV).resolveQuerySet(NG(GV), FV >>> 0, kV >>> 0, NG(iV), lV >>> 0)
        },
        YsJN: function(VV) {
          return aG(Promise.resolve(NG(VV)))
        },
        TI6g: function() {
          return zG((function(VV, GV) {
            const FV = fF(NG(GV).search, jF.dTSg, jF.wHVz),
              kV = RF;
            ZG().setInt32(VV + 4, kV, !0), ZG().setInt32(VV + 0, FV, !0)
          }), arguments)
        },
        jQ2h: function() {
          return zG((function(VV, GV, FV, kV, iV, lV, fV) {
            NG(VV).setBindGroup(GV >>> 0, NG(FV), EG(kV, iV), lV, fV >>> 0)
          }), arguments)
        },
        oLXs: function(VV, GV, FV) {
          NG(VV).setBindGroup(GV >>> 0, NG(FV))
        },
        PJDA: function(VV, GV, FV) {
          NG(VV).setBindGroup(GV >>> 0, NG(FV))
        },
        KZJl: function() {
          return zG((function(VV, GV, FV, kV, iV, lV, fV) {
            NG(VV).setBindGroup(GV >>> 0, NG(FV), EG(kV, iV), lV, fV >>> 0)
          }), arguments)
        },
        g4F1: function(VV, GV, FV) {
          NG(VV).setBindGroup(GV >>> 0, NG(FV))
        },
        KKZd: function(VV, GV, FV, kV, iV) {
          NG(VV).setIndexBuffer(NG(GV), lG[FV], kV, iV)
        },
        pTG3: function(VV, GV, FV, kV, iV) {
          NG(VV).setIndexBuffer(NG(GV), lG[FV], kV, iV)
        },
        GIPc: function(VV, GV) {
          NG(VV).setPipeline(NG(GV))
        },
        ISGz: function(VV, GV) {
          NG(VV).setPipeline(NG(GV))
        },
        AbRn: function(VV, GV) {
          NG(VV).setPipeline(NG(GV))
        },
        Szqo: function(VV, GV, FV, kV, iV) {
          NG(VV).setScissorRect(GV >>> 0, FV >>> 0, kV >>> 0, iV >>> 0)
        },
        dZL1: function(VV, GV, FV, kV, iV) {
          NG(VV).setVertexBuffer(GV >>> 0, NG(FV), kV, iV)
        },
        lNi3: function(VV, GV, FV, kV, iV) {
          NG(VV).setVertexBuffer(GV >>> 0, NG(FV), kV, iV)
        },
        y1xB: function(VV, GV, FV, kV, iV, lV, fV) {
          NG(VV).setViewport(GV, FV, kV, iV, lV, fV)
        },
        RDbK: function() {
          return zG((function(VV, GV, FV) {
            return Reflect.set(NG(VV), NG(GV), NG(FV))
          }), arguments)
        },
        QigK: function(VV, GV, FV) {
          NG(VV).set(NG(GV), FV >>> 0)
        },
        SGU0: function(VV, GV) {
          NG(VV).a = GV
        },
        mf50: function(VV, GV) {
          NG(VV).access = LG[GV]
        },
        NAHX: function(VV, GV) {
          NG(VV).addressModeU = nV[GV]
        },
        oR3t: function(VV, GV) {
          NG(VV).addressModeV = nV[GV]
        },
        yF0l: function(VV, GV) {
          NG(VV).addressModeW = nV[GV]
        },
        VvXy: function(VV, GV) {
          NG(VV).alpha = NG(GV)
        },
        QeHU: function(VV, GV) {
          NG(VV).alphaMode = bV[GV]
        },
        wPSi: function(VV, GV) {
          NG(VV).alphaToCoverageEnabled = 0 !== GV
        },
        wrJR: function(VV, GV) {
          NG(VV).arrayLayerCount = GV >>> 0
        },
        dRAy: function(VV, GV) {
          NG(VV).arrayStride = GV
        },
        wa5L: function(VV, GV) {
          NG(VV).aspect = RG[GV]
        },
        yuFu: function(VV, GV) {
          NG(VV).aspect = RG[GV]
        },
        yGmj: function(VV, GV, FV) {
          NG(VV).attributes = JG(GV, FV)
        },
        zy5B: function(VV, GV) {
          NG(VV).b = GV
        },
        HyIT: function(VV, GV) {
          NG(VV).baseArrayLayer = GV >>> 0
        },
        i2re: function(VV, GV) {
          NG(VV).baseMipLevel = GV >>> 0
        },
        zHh5: function(VV, GV) {
          NG(VV).beginningOfPassWriteIndex = GV >>> 0
        },
        zblQ: function(VV, GV) {
          NG(VV).beginningOfPassWriteIndex = GV >>> 0
        },
        G9o5: function(VV, GV, FV) {
          NG(VV).bindGroupLayouts = JG(GV, FV)
        },
        Tox7: function(VV, GV) {
          NG(VV).binding = GV >>> 0
        },
        ywc9: function(VV, GV) {
          NG(VV).binding = GV >>> 0
        },
        i2Gw: function(VV, GV) {
          NG(VV).blend = NG(GV)
        },
        THy5: function(VV, GV) {
          NG(VV).buffer = NG(GV)
        },
        NACa: function(VV, GV) {
          NG(VV).buffer = NG(GV)
        },
        VD3G: function(VV, GV, FV) {
          NG(VV).buffers = JG(GV, FV)
        },
        AOvQ: function(VV, GV) {
          NG(VV).bytesPerRow = GV >>> 0
        },
        yqrC: function(VV, GV) {
          NG(VV).clearValue = NG(GV)
        },
        ZB9s: function(VV, GV, FV) {
          NG(VV).code = SG(GV, FV)
        },
        H5tw: function(VV, GV) {
          NG(VV).color = NG(GV)
        },
        CrPI: function(VV, GV, FV) {
          NG(VV).colorAttachments = JG(GV, FV)
        },
        e9zq: function(VV, GV, FV) {
          NG(VV).colorFormats = JG(GV, FV)
        },
        KspF: function(VV, GV) {
          NG(VV).compare = QV[GV]
        },
        Joq0: function(VV, GV) {
          NG(VV).compute = NG(GV)
        },
        rRZB: function(VV, GV) {
          NG(VV).count = GV >>> 0
        },
        dpt4: function(VV, GV) {
          NG(VV).count = GV >>> 0
        },
        vPi2: function(VV, GV) {
          NG(VV).cullMode = VG[GV]
        },
        o9lc: function(VV, GV) {
          NG(VV).depthBias = GV
        },
        nBB7: function(VV, GV) {
          NG(VV).depthBiasClamp = GV
        },
        RwpK: function(VV, GV) {
          NG(VV).depthBiasSlopeScale = GV
        },
        xakg: function(VV, GV) {
          NG(VV).depthClearValue = GV
        },
        y49P: function(VV, GV) {
          NG(VV).depthCompare = QV[GV]
        },
        YX5g: function(VV, GV) {
          NG(VV).depthFailOp = MG[GV]
        },
        cxWR: function(VV, GV) {
          NG(VV).depthLoadOp = fG[GV]
        },
        tiAn: function(VV, GV) {
          NG(VV).depthOrArrayLayers = GV >>> 0
        },
        fH0H: function(VV, GV) {
          NG(VV).depthReadOnly = 0 !== GV
        },
        njAS: function(VV, GV) {
          NG(VV).depthReadOnly = 0 !== GV
        },
        CzYE: function(VV, GV) {
          NG(VV).depthStencilAttachment = NG(GV)
        },
        NZBj: function(VV, GV) {
          NG(VV).depthStencil = NG(GV)
        },
        xk55: function(VV, GV) {
          NG(VV).depthStencilFormat = gG[GV]
        },
        chaz: function(VV, GV) {
          NG(VV).depthStoreOp = jG[GV]
        },
        IAHe: function(VV, GV) {
          NG(VV).depthWriteEnabled = 0 !== GV
        },
        Jnfa: function(VV, GV) {
          NG(VV).device = NG(GV)
        },
        vvuT: function(VV, GV) {
          NG(VV).dimension = eG[GV]
        },
        YgL8: function(VV, GV) {
          NG(VV).dimension = wG[GV]
        },
        XzEw: function(VV, GV) {
          NG(VV).dstFactor = sV[GV]
        },
        RHBF: function(VV, GV) {
          NG(VV).endOfPassWriteIndex = GV >>> 0
        },
        oJoq: function(VV, GV) {
          NG(VV).endOfPassWriteIndex = GV >>> 0
        },
        wZYt: function(VV, GV, FV) {
          NG(VV).entries = JG(GV, FV)
        },
        Fnpw: function(VV, GV, FV) {
          NG(VV).entries = JG(GV, FV)
        },
        D7JI: function(VV, GV, FV) {
          NG(VV).entryPoint = SG(GV, FV)
        },
        FDjN: function(VV, GV, FV) {
          NG(VV).entryPoint = SG(GV, FV)
        },
        jWS7: function(VV, GV, FV) {
          NG(VV).entryPoint = SG(GV, FV)
        },
        YP0o: function(VV, GV) {
          NG(VV).externalTexture = NG(GV)
        },
        YssR: function(VV, GV) {
          NG(VV).failOp = MG[GV]
        },
        Zk4m: function(VV, GV, FV) {
          NG(VV).featureLevel = SG(GV, FV)
        },
        lNx9: function(VV, GV) {
          NG(VV).format = gG[GV]
        },
        OWZz: function(VV, GV) {
          NG(VV).format = gG[GV]
        },
        UiUs: function(VV, GV) {
          NG(VV).format = oG[GV]
        },
        MxRn: function(VV, GV) {
          NG(VV).format = gG[GV]
        },
        lBIl: function(VV, GV) {
          NG(VV).format = gG[GV]
        },
        vHfS: function(VV, GV) {
          NG(VV).format = gG[GV]
        },
        vtfK: function(VV, GV) {
          NG(VV).format = gG[GV]
        },
        peT9: function(VV, GV) {
          NG(VV).fragment = NG(GV)
        },
        ArJR: function(VV, GV) {
          NG(VV).frontFace = iG[GV]
        },
        EjHC: function(VV, GV) {
          NG(VV).g = GV
        },
        MO9x: function(VV, GV) {
          NG(VV).hasDynamicOffset = 0 !== GV
        },
        Jbtk: function(VV, GV) {
          NG(VV).height = GV >>> 0
        },
        NfbI: function(VV, GV) {
          NG(VV).height = GV >>> 0
        },
        iZw7: function(VV, GV) {
          NG(VV).height = GV >>> 0
        },
        jk4B: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        tYPN: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        wot5: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        pYBw: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        RWEG: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        XBEa: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        SfuI: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        L7kn: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        tGZB: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        T4GU: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        Xz3A: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        uFt3: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        ydaT: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        uLJO: function(VV, GV, FV) {
          NG(VV).label = SG(GV, FV)
        },
        KKxb: function(VV, GV) {
          NG(VV).layout = NG(GV)
        },
        osjG: function(VV, GV) {
          NG(VV).layout = NG(GV)
        },
        sH3K: function(VV, GV) {
          NG(VV).layout = NG(GV)
        },
        AGkp: function(VV, GV) {
          NG(VV).layout = xV[GV]
        },
        Nkr9: function(VV, GV) {
          NG(VV).layout = xV[GV]
        },
        FrHV: function(VV, GV) {
          NG(VV).loadOp = fG[GV]
        },
        Lybk: function(VV, GV) {
          NG(VV).lodMaxClamp = GV
        },
        KAyV: function(VV, GV) {
          NG(VV).lodMinClamp = GV
        },
        L9U2: function(VV, GV) {
          NG(VV).magFilter = kG[GV]
        },
        IKz9: function(VV, GV) {
          NG(VV).mappedAtCreation = 0 !== GV
        },
        sxwz: function(VV, GV) {
          NG(VV).mask = GV >>> 0
        },
        DboF: function(VV, GV) {
          NG(VV).maxAnisotropy = GV
        },
        SSJK: function(VV, GV) {
          NG(VV).minBindingSize = GV
        },
        NBBD: function(VV, GV) {
          NG(VV).minFilter = kG[GV]
        },
        AcbN: function(VV, GV) {
          NG(VV).mipLevelCount = GV >>> 0
        },
        A7FD: function(VV, GV) {
          NG(VV).mipLevelCount = GV >>> 0
        },
        X5uJ: function(VV, GV) {
          NG(VV).mipLevel = GV >>> 0
        },
        tb0o: function(VV, GV) {
          NG(VV).mipmapFilter = KG[GV]
        },
        X3v7: function(VV, GV) {
          NG(VV).mode = hV[GV]
        },
        DjsM: function(VV, GV) {
          NG(VV).module = NG(GV)
        },
        IS1x: function(VV, GV) {
          NG(VV).module = NG(GV)
        },
        f1Y0: function(VV, GV) {
          NG(VV).module = NG(GV)
        },
        Ixyn: function(VV, GV) {
          NG(VV).multisample = NG(GV)
        },
        WWgR: function(VV, GV) {
          NG(VV).multisampled = 0 !== GV
        },
        uFj9: function(VV, GV) {
          NG(VV).offset = GV
        },
        PrIr: function(VV, GV) {
          NG(VV).offset = GV
        },
        c8cr: function(VV, GV) {
          NG(VV).offset = GV
        },
        RVll: function(VV, GV) {
          NG(VV).operation = NV[GV]
        },
        Ew4b: function(VV, GV) {
          NG(VV).origin = NG(GV)
        },
        FZvU: function(VV, GV) {
          NG(VV).passOp = MG[GV]
        },
        FG5u: function(VV, GV) {
          NG(VV).powerPreference = yG[GV]
        },
        XEPm: function(VV, GV) {
          NG(VV).primitive = NG(GV)
        },
        KtWm: function(VV, GV) {
          NG(VV).querySet = NG(GV)
        },
        Bk9U: function(VV, GV) {
          NG(VV).querySet = NG(GV)
        },
        a21k: function(VV, GV) {
          NG(VV).r = GV
        },
        MQhl: function(VV, GV, FV) {
          NG(VV).requiredFeatures = JG(GV, FV)
        },
        d1rs: function(VV, GV) {
          NG(VV).requiredLimits = NG(GV)
        },
        kksF: function(VV, GV) {
          NG(VV).resolveTarget = NG(GV)
        },
        AFBE: function(VV, GV) {
          NG(VV).resource = NG(GV)
        },
        Wff8: function(VV, GV) {
          NG(VV).resource = NG(GV)
        },
        BLvI: function(VV, GV) {
          NG(VV).resource = NG(GV)
        },
        yDk7: function(VV, GV) {
          NG(VV).rowsPerImage = GV >>> 0
        },
        d9rZ: function(VV, GV) {
          NG(VV).sampleCount = GV >>> 0
        },
        Frsi: function(VV, GV) {
          NG(VV).sampleCount = GV >>> 0
        },
        ApHl: function(VV, GV) {
          NG(VV).sampleType = YG[GV]
        },
        ZKuD: function(VV, GV) {
          NG(VV).sampler = NG(GV)
        },
        HljN: function(VV, GV) {
          NG(VV).shaderLocation = GV >>> 0
        },
        eoyK: function(VV, GV) {
          NG(VV).size = GV
        },
        sWVN: function(VV, GV) {
          NG(VV).size = GV
        },
        ZoS7: function(VV, GV) {
          NG(VV).size = NG(GV)
        },
        BBVF: function(VV, GV) {
          NG(VV).srcFactor = sV[GV]
        },
        x7Te: function(VV, GV) {
          NG(VV).stencilBack = NG(GV)
        },
        GGcu: function(VV, GV) {
          NG(VV).stencilClearValue = GV >>> 0
        },
        p0QN: function(VV, GV) {
          NG(VV).stencilFront = NG(GV)
        },
        E3BC: function(VV, GV) {
          NG(VV).stencilLoadOp = fG[GV]
        },
        fYET: function(VV, GV) {
          NG(VV).stencilReadMask = GV >>> 0
        },
        Wh2a: function(VV, GV) {
          NG(VV).stencilReadOnly = 0 !== GV
        },
        fRwt: function(VV, GV) {
          NG(VV).stencilReadOnly = 0 !== GV
        },
        Noli: function(VV, GV) {
          NG(VV).stencilStoreOp = jG[GV]
        },
        xj2D: function(VV, GV) {
          NG(VV).stencilWriteMask = GV >>> 0
        },
        Dxhf: function(VV, GV) {
          NG(VV).stepMode = OG[GV]
        },
        daEj: function(VV, GV) {
          NG(VV).storageTexture = NG(GV)
        },
        zy10: function(VV, GV) {
          NG(VV).storeOp = jG[GV]
        },
        OXlZ: function(VV, GV) {
          NG(VV).stripIndexFormat = lG[GV]
        },
        qBp5: function(VV, GV, FV) {
          NG(VV).targets = JG(GV, FV)
        },
        PUeD: function(VV, GV) {
          NG(VV).texture = NG(GV)
        },
        gWJn: function(VV, GV) {
          NG(VV).texture = NG(GV)
        },
        uXNP: function(VV, GV) {
          NG(VV).timestampWrites = NG(GV)
        },
        j4qo: function(VV, GV) {
          NG(VV).timestampWrites = NG(GV)
        },
        Dj2k: function(VV, GV) {
          NG(VV).toneMapping = NG(GV)
        },
        kbKC: function(VV, GV) {
          NG(VV).topology = IG[GV]
        },
        RDBt: function(VV, GV) {
          NG(VV).type = XG[GV]
        },
        daSK: function(VV, GV) {
          NG(VV).type = zV[GV]
        },
        UMVn: function(VV, GV) {
          NG(VV).type = dG[GV]
        },
        ns22: function(VV, GV) {
          NG(VV).unclippedDepth = 0 !== GV
        },
        IIgF: function(VV, GV) {
          NG(VV).usage = GV >>> 0
        },
        LxYJ: function(VV, GV) {
          NG(VV).usage = GV >>> 0
        },
        auhI: function(VV, GV) {
          NG(VV).usage = GV >>> 0
        },
        rjDD: function(VV, GV) {
          NG(VV).usage = GV >>> 0
        },
        ybA4: function(VV, GV) {
          NG(VV).vertex = NG(GV)
        },
        t4pY: function(VV, GV) {
          NG(VV).viewDimension = wG[GV]
        },
        XjD1: function(VV, GV) {
          NG(VV).viewDimension = wG[GV]
        },
        fqMj: function(VV, GV, FV) {
          NG(VV).viewFormats = JG(GV, FV)
        },
        iXkD: function(VV, GV, FV) {
          NG(VV).viewFormats = JG(GV, FV)
        },
        B7ZA: function(VV, GV) {
          NG(VV).view = NG(GV)
        },
        B3gr: function(VV, GV) {
          NG(VV).view = NG(GV)
        },
        Oadn: function(VV, GV) {
          NG(VV).visibility = GV >>> 0
        },
        ZQfJ: function(VV, GV) {
          NG(VV).width = GV >>> 0
        },
        MFvE: function(VV, GV) {
          NG(VV).width = GV >>> 0
        },
        afyx: function(VV, GV) {
          NG(VV).width = GV >>> 0
        },
        qqKb: function(VV, GV) {
          NG(VV).writeMask = GV >>> 0
        },
        T3sb: function(VV, GV) {
          NG(VV).x = GV >>> 0
        },
        HTmU: function(VV, GV) {
          NG(VV).y = GV >>> 0
        },
        GsPo: function(VV, GV) {
          NG(VV).z = GV >>> 0
        },
        HYNO: function() {
          const VV = "undefined" === typeof global ? null : global;
          return QG(VV) ? 0 : aG(VV)
        },
        j4qM: function() {
          const VV = "undefined" === typeof globalThis ? null : globalThis;
          return QG(VV) ? 0 : aG(VV)
        },
        aAcd: function() {
          const VV = "undefined" === typeof self ? null : self;
          return QG(VV) ? 0 : aG(VV)
        },
        IG9q: function() {
          const VV = "undefined" === typeof window ? null : window;
          return QG(VV) ? 0 : aG(VV)
        },
        TMN5: function(VV, GV, FV) {
          return aG(NG(VV).subarray(GV >>> 0, FV >>> 0))
        },
        IQ8S: function(VV) {
          return NG(VV).subgroupMaxSize
        },
        lZyN: function(VV) {
          return NG(VV).subgroupMinSize
        },
        sqfo: function(VV, GV, FV) {
          NG(VV).submit(JG(GV, FV))
        },
        I4VC: function(VV, GV) {
          return aG(NG(VV).then(NG(GV)))
        },
        Ca9M: function(VV, GV, FV) {
          return aG(NG(VV).then(NG(GV), NG(FV)))
        },
        xiZm: function(VV, GV) {
          return aG(NG(VV).then(NG(GV)))
        },
        aG5l: function(VV) {
          NG(VV).unconfigure()
        },
        d7BC: function(VV) {
          NG(VV).unmap()
        },
        xVkv: function(VV) {
          console.warn(NG(VV))
        },
        RmuE: function(VV, GV) {
          console.warn(SG(VV, GV))
        },
        Mz6t: function(VV) {
          return NG(VV).width
        },
        TfX3: function() {
          return zG((function(VV, GV, FV, kV, iV, lV, fV) {
            NG(VV).writeBuffer(NG(GV), FV, uG(kV, iV), lV, fV)
          }), arguments)
        },
        LYNU: function() {
          return zG((function(VV, GV, FV, kV, iV, lV) {
            NG(VV).writeTexture(NG(GV), uG(FV, kV), NG(iV), NG(lV))
          }), arguments)
        },
        Y7Mf: function(VV, GV) {
          return aG(VF(VV, GV, WV))
        },
        xkfh: function(VV, GV) {
          return aG(VF(VV, GV, vV))
        },
        YOI3: function(VV, GV) {
          return aG(VF(VV, GV, SV))
        },
        xaCk: function(VV, GV) {
          return aG(VF(VV, GV, ZV))
        },
        hWYk: function(VV, GV) {
          return aG(VF(VV, GV, PV))
        },
        yl3J: function(VV, GV) {
          return aG(VF(VV, GV, HV))
        },
        YaJD: function(VV) {
          return aG(VV)
        },
        WbDP: function(VV, GV) {
          return aG(uG(VV, GV))
        },
        gaXJ: function(VV, GV) {
          return aG(SG(VV, GV))
        },
        vZtC: function(VV) {
          return aG(NG(VV))
        },
        w6PH: function(VV) {
          KF(VV)
        },
        mcFq: VV || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        abGW: GV
      }
    }

    function ZV(VV, GV, FV) {
      jF.aNdd(VV, GV, aG(FV))
    }

    function WV(VV, GV, FV) {
      return KF(jF.wnaD(VV, GV, aG(FV)))
    }

    function vV(VV, GV, FV) {
      const kV = jF.D6f5(VV, GV, aG(FV));
      if (kV[1]) throw KF(kV[0])
    }

    function SV(VV, GV, FV) {
      const kV = jF.lIQU(VV, GV, aG(FV));
      if (kV[1]) throw KF(kV[0])
    }

    function PV(VV, GV, FV) {
      const kV = jF.eYBN(VV, GV, aG(FV));
      if (kV[1]) throw KF(kV[0])
    }

    function HV(VV, GV, FV) {
      const kV = jF.HuoR(VV, GV, aG(FV));
      if (kV[1]) throw KF(kV[0])
    }
    Symbol.dispose && (fV.prototype[Symbol.dispose] = fV.prototype.free);
    const nV = ["clamp-to-edge", "repeat", "mirror-repeat"],
      xV = ["auto"],
      sV = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"],
      NV = ["add", "subtract", "reverse-subtract", "min", "max"],
      zV = ["uniform", "storage", "read-only-storage"],
      bV = ["opaque", "premultiplied"],
      hV = ["standard", "extended"],
      QV = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"],
      VG = ["none", "front", "back"],
      GG = ["unknown", "destroyed"],
      FG = ["validation", "out-of-memory", "internal"],
      kG = ["nearest", "linear"],
      iG = ["ccw", "cw"],
      lG = ["uint16", "uint32"],
      fG = ["load", "clear"],
      KG = ["nearest", "linear"],
      yG = ["low-power", "high-performance"],
      IG = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"],
      dG = ["occlusion", "timestamp"],
      XG = ["filtering", "non-filtering", "comparison"],
      MG = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"],
      LG = ["write-only", "read-only", "read-write"],
      jG = ["store", "discard"],
      RG = ["all", "stencil-only", "depth-only"],
      eG = ["1d", "2d", "3d"],
      gG = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"],
      YG = ["float", "unfilterable-float", "depth", "sint", "uint"],
      wG = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"],
      oG = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"],
      OG = ["vertex", "instance"];
    let tG = 0;

    function qG(VV) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const GV = tG;
      return new FinalizationRegistry((FV => {
        GV === tG && void 0 !== jF && VV(FV)
      }))
    }

    function AG(VV) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgpu's ${VV} was used after its instance was recycled (__wbg_reset)`)
    }
    let TG = qG((VV => jF.rDDf(VV, 1))),
      cG = qG((VV => jF.mhP2(VV, 1))),
      pG = qG((VV => jF.gJVf(VV, 1)));

    function aG(VV) {
      hG === bG.length && bG.push(bG.length + 1);
      const GV = hG;
      return hG = bG[GV], bG[GV] = VV, GV
    }

    function BG(VV, GV) {
      if (!(VV instanceof GV)) throw new Error(`expected instance of ${GV.name}`)
    }
    let mG = qG((VV => jF.hsjN(VV.a, VV.b)));

    function DG(VV) {
      const GV = typeof VV;
      if ("number" == GV || "boolean" == GV || null == VV) return `${VV}`;
      if ("string" == GV) return `"${VV}"`;
      if ("symbol" == GV) {
        const GV = VV.description;
        return null == GV ? "Symbol" : `Symbol(${GV})`
      }
      if ("function" == GV) {
        const GV = VV.name;
        return "string" == typeof GV && GV.length > 0 ? `Function(${GV})` : "Function"
      }
      if (Array.isArray(VV)) {
        const GV = VV.length;
        let FV = "[";
        GV > 0 && (FV += DG(VV[0]));
        for (let kV = 1; kV < GV; kV++) FV += ", " + DG(VV[kV]);
        return FV += "]", FV
      }
      const FV = /\[object ([^\]]+)\]/.exec(toString.call(VV));
      let kV;
      if (!(FV && FV.length > 1)) return toString.call(VV);
      if (kV = FV[1], "Object" == kV) try {
        return "Object(" + JSON.stringify(VV) + ")"
      } catch (iV) {
        return "Object"
      }
      return VV instanceof Error ? `${VV.name}: ${VV.message}\n${VV.stack}` : kV
    }

    function CG(VV, GV) {
      return VV >>>= 0, vG().subarray(VV / 8, VV / 8 + GV)
    }

    function UG(VV, GV) {
      VV >>>= 0;
      const FV = ZG(),
        kV = [];
      for (let iV = VV; iV < VV + 4 * GV; iV += 4) kV.push(KF(FV.getUint32(iV, !0)));
      return kV
    }

    function JG(VV, GV) {
      VV >>>= 0;
      const FV = ZG(),
        kV = [];
      for (let iV = VV; iV < VV + 4 * GV; iV += 4) kV.push(NG(FV.getUint32(iV, !0)));
      return kV
    }

    function EG(VV, GV) {
      return VV >>>= 0, nG().subarray(VV / 4, VV / 4 + GV)
    }

    function uG(VV, GV) {
      return VV >>>= 0, sG().subarray(VV / 1, VV / 1 + GV)
    }
    let rG = null;

    function ZG() {
      return null !== rG && rG.buffer === jF.memory.buffer || (rG = new DataView(jF.memory.buffer)), rG
    }
    let WG = null;

    function vG() {
      return null !== WG && 0 !== WG.byteLength || (WG = new Float64Array(jF.memory.buffer)), WG
    }

    function SG(VV, GV) {
      return function(VV, GV) {
        dF += GV, dF >= IF && (yF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), yF.decode(), dF = GV);
        return yF.decode(sG().subarray(VV, VV + GV))
      }(VV >>> 0, GV)
    }
    let PG = null;
    let HG = null;

    function nG() {
      return null !== HG && 0 !== HG.byteLength || (HG = new Uint32Array(jF.memory.buffer)), HG
    }
    let xG = null;

    function sG() {
      return null !== xG && 0 !== xG.byteLength || (xG = new Uint8Array(jF.memory.buffer)), xG
    }

    function NG(VV) {
      return bG[VV]
    }

    function zG(VV, GV) {
      try {
        return VV.apply(this, GV)
      } catch (FV) {
        jF.oR1T(aG(FV))
      }
    }
    let bG = new Array(1024).fill(void 0);
    bG.push(void 0, null, !0, !1);
    let hG = bG.length;

    function QG(VV) {
      return void 0 === VV || null === VV
    }

    function VF(VV, GV, FV) {
      const kV = {
          a: VV,
          b: GV,
          cnt: 1
        },
        iV = tG,
        lV = function() {
          if (iV !== tG) return;
          kV.cnt++;
          const VV = kV.a;
          kV.a = 0;
          try {
            for (var GV = arguments.length, fV = new Array(GV), KV = 0; KV < GV; KV++) fV[KV] = arguments[KV];
            return FV(VV, kV.b, ...fV)
          } finally {
            kV.a = VV, lV._wbg_cb_unref()
          }
        };
      return lV._wbg_cb_unref = () => {
        iV === tG && 0 === --kV.cnt && (jF.hsjN(kV.a, kV.b), kV.a = 0, mG.unregister(kV))
      }, mG.register(lV, kV, kV), lV
    }

    function GF(VV, GV) {
      const FV = GV(2 * VV.length, 2) >>> 0;
      return (null !== PG && 0 !== PG.byteLength || (PG = new Uint16Array(jF.memory.buffer)), PG).set(VV, FV / 2), RF = VV.length, FV
    }

    function FF(VV, GV) {
      const FV = GV(4 * VV.length, 4) >>> 0;
      return nG().set(VV, FV / 4), RF = VV.length, FV
    }

    function kF(VV, GV) {
      const FV = GV(1 * VV.length, 1) >>> 0;
      return sG().set(VV, FV / 1), RF = VV.length, FV
    }

    function iF(VV, GV) {
      const FV = GV(8 * VV.length, 8) >>> 0;
      return vG().set(VV, FV / 8), RF = VV.length, FV
    }

    function lF(VV, GV) {
      const FV = GV(4 * VV.length, 4) >>> 0,
        kV = ZG();
      for (let iV = 0; iV < VV.length; iV++) kV.setUint32(FV + 4 * iV, aG(VV[iV]), !0);
      return RF = VV.length, FV
    }

    function fF(VV, GV, FV) {
      if (void 0 === FV) {
        const FV = XF.encode(VV),
          kV = GV(FV.length, 1) >>> 0;
        return sG().subarray(kV, kV + FV.length).set(FV), RF = FV.length, kV
      }
      let kV = VV.length,
        iV = GV(kV, 1) >>> 0;
      const lV = sG();
      let fV = 0;
      for (; fV < kV; fV++) {
        const GV = VV.charCodeAt(fV);
        if (GV > 127) break;
        lV[iV + fV] = GV
      }
      if (fV !== kV) {
        0 !== fV && (VV = VV.slice(fV)), iV = FV(iV, kV, kV = fV + 3 * VV.length, 1) >>> 0;
        const GV = sG().subarray(iV + fV, iV + kV);
        fV += XF.encodeInto(VV, GV).written, iV = FV(iV, kV, fV, 1) >>> 0
      }
      return RF = fV, iV
    }

    function KF(VV) {
      const GV = NG(VV);
      return function(VV) {
        VV < 1028 || (bG[VV] = hG, hG = VV)
      }(VV), GV
    }
    let yF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    yF.decode();
    const IF = 2146435072;
    let dF = 0;
    const XF = new TextEncoder;
    "encodeInto" in XF || (XF.encodeInto = function(VV, GV) {
      const FV = XF.encode(VV);
      return GV.set(FV), {
        read: VV.length,
        written: FV.length
      }
    });
    let MF, LF, jF, RF = 0;

    function eF(VV, GV) {
      return LF = VV, jF = VV.exports, MF = GV, rG = null, WG = null, PG = null, HG = null, xG = null, jF.y3iN(), jF
    }

    function gF(VV, GV) {
      if (void 0 !== jF) return jF;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV,
        memory: GV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const FV = rV(GV);
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return eF(new WebAssembly.Instance(VV, FV), VV)
    }
    async function YF(VV, GV) {
      if (void 0 !== jF) return jF;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV,
        memory: GV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const FV = rV(GV);
      ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
      const {
        instance: kV,
        module: iV
      } = await async function(VV, GV) {
        if ("function" === typeof Response && VV instanceof Response) {
          if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(VV, GV)
          } catch (FV) {
            if (! function(VV) {
                switch (VV) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(VV.type) || "application/wasm" === VV.headers.get("Content-Type")) throw FV;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FV)
          }
          const kV = await VV.arrayBuffer();
          return await WebAssembly.instantiate(kV, GV)
        } {
          const FV = await WebAssembly.instantiate(VV, GV);
          return FV instanceof WebAssembly.Instance ? {
            instance: FV,
            module: VV
          } : FV
        }
      }(await VV, FV);
      return eF(kV, iV)
    }

    function wF() {
      jF = void 0, LF = void 0, rG = null, WG = null, PG = null, HG = null, xG = null, bG = new Array(1024).fill(void 0), bG.push(void 0, null, !0, !1), hG = bG.length, tG++, TG = qG((VV => jF.rDDf(VV, 1))), cG = qG((VV => jF.mhP2(VV, 1))), pG = qG((VV => jF.gJVf(VV, 1))), mG = qG((VV => jF.hsjN(VV.a, VV.b)))
    }
    const oF = {
      name: "bloxd_wasm_webgpu",
      url: () => new FV.U(FV(45220)),
      init: YF,
      bindings: kV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);