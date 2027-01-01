export const id = 6;
export const ids = [6];
export const modules = {
  45988: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_webgl1_bg.378000f2dcbfa8096586.wasm"
  },
  45981: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      bloxdWasmWebgl1: () => AF
    });
    var IC = {};
    zC.r(IC), zC.d(IC, {
      EN: () => wC,
      NK: () => cC,
      Renderer: () => gC,
      Yn: () => rF,
      EC: () => yC,
      default: () => YF,
      BX: () => kC,
      initSync: () => KF,
      LC: () => GC,
      dL: () => vC,
      Wm: () => pC,
      rn: () => nC,
      zM: () => MC,
      wM: () => NC,
      cM: () => iC,
      gM: () => tC,
      yM: () => JC,
      kM: () => fC,
      WK: () => UC,
      sN: () => SC,
      vM: () => PC,
      aK: () => WC,
      bK: () => VC,
      hK: () => aC,
      lK: () => HC,
      sK: () => RC,
      jK: () => OC,
      YK: () => bC,
      Jm: () => xC,
      Rm: () => ZC,
      FY: () => EC,
      pY: () => QC,
      JY: () => DC,
      pL: () => uC,
      pM: () => qC,
      nM: () => dC,
      fY: () => hC
    });
    class wC {
      __destroy_into_raw() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, KC.unregister(this), CC
      }
      free() {
        if (this.__wbg_generation !== eC) return void(this.__wbg_ptr = 0);
        const CC = this.__destroy_into_raw();
        lF.tigG(CC, 0)
      }
      static cL() {
        return lF.m0NZ() >>> 0
      }
      aY() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.L8RI(this.__wbg_ptr)
      }
      RY() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.OUNq(this.__wbg_ptr) >>> 0
      }
      bY(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.tRv9(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      ZY(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.eTx6(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      EY() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.OMVo(this.__wbg_ptr) >>> 0
      }
      mY(CC, FC, zC, IC, wC, cC, gC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.jbx7(this.__wbg_ptr, CC, FC, zC, IC, wC, cC, gC)
      }
      H0(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.NeYI(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      I5() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.pjHV(this.__wbg_ptr) >>> 0
      }
      B5() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.dECW(this.__wbg_ptr) >>> 0
      }
      W4() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.plQA(this.__wbg_ptr) >>> 0
      }
      craft(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.ufm4(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      u4(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.ZHh9(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      q4() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.XbW8(this.__wbg_ptr) >>> 0
      }
      K4(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.PVUA(this.__wbg_ptr, CC) >>> 0
      }
      o4(CC, FC, zC, IC, wC, cC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.qUeA(this.__wbg_ptr, CC, FC, zC, IC, wC, cC) >>> 0
      }
      Z2() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.OxOV(this.__wbg_ptr) >>> 0
      }
      I6() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.KryD(this.__wbg_ptr) >>> 0
      }
      w6(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.W0tY(this.__wbg_ptr, CC) >>> 0
      }
      f6(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.y21V(this.__wbg_ptr, CC) >>> 0
      }
      H6(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.FCGN(this.__wbg_ptr, CC) >>> 0
      }
      u6(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.F2X1(this.__wbg_ptr, CC) >>> 0
      }
      E1(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.NEk0(this.__wbg_ptr, CC) >>> 0
      }
      K8() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.vKt6(this.__wbg_ptr);
        var FC = yF(CC[0], CC[1]).slice();
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      frame(CC, FC, zC, IC, wC, cC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.jdph(this.__wbg_ptr, CC, FC, zC, IC, wC, cC) >>> 0
      }
      K3(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return 0 !== lF.QIwg(this.__wbg_ptr, CC)
      }
      lN() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.KLOb(this.__wbg_ptr) >>> 0
      }
      F_(CC, FC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.JYNK(this.__wbg_ptr, CC, FC) >>> 0
      }
      y_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.M7zX(this.__wbg_ptr, CC) >>> 0
      }
      k_() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.bdA3(this.__wbg_ptr) >>> 0
      }
      p_() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.NPpa(this.__wbg_ptr) >>> 0
      }
      bN() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.vbOs(this.__wbg_ptr) >>> 0
      }
      n_(CC, FC, zC, IC, wC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.W8sy(this.__wbg_ptr, CC, FC, zC, IC, wC) >>> 0
      }
      M_(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.qQcY(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      N_(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.VFde(this.__wbg_ptr, CC, FC, zC, IC) >>> 0
      }
      i_(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.gOTf(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      J_(CC, FC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.v0WL(this.__wbg_ptr, CC, FC) >>> 0
      }
      f_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.G5go(this.__wbg_ptr, CC) >>> 0
      }
      HZ() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.bMCL(this.__wbg_ptr) >>> 0
      }
      U_() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.d89F(this.__wbg_ptr) >>> 0
      }
      uN() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.aiXy(this.__wbg_ptr) >>> 0
      }
      S_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.ip0x(this.__wbg_ptr, CC) >>> 0
      }
      P_() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.N9W2(this.__wbg_ptr) >>> 0
      }
      R_() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.FHc3(this.__wbg_ptr) >>> 0
      }
      constructor(CC, FC) {
        const zC = lF.LnhW(CC, FC);
        return this.__wbg_ptr = zC, this.__wbg_generation = eC, KC.register(this, this.__wbg_ptr, this), this
      }
      b_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.fmy2(this.__wbg_ptr, CC) >>> 0
      }
      wi() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.AUox(this.__wbg_ptr) >>> 0
      }
      x_(CC, FC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.UvVg(this.__wbg_ptr, CC, FC) >>> 0
      }
      q_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.ECbX(this.__wbg_ptr, CC) >>> 0
      }
      h_(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.UeOh(this.__wbg_ptr, CC, FC, zC, IC) >>> 0
      }
      Q_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.w13v(this.__wbg_ptr, CC) >>> 0
      }
      T_() {
        this.__wbg_generation !== eC && jC("EN"), lF.ez5M(this.__wbg_ptr)
      }
      B_() {
        this.__wbg_generation !== eC && jC("EN"), lF.AIpn(this.__wbg_ptr)
      }
      DN(CC, FC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.E4Bs(this.__wbg_ptr, CC, FC) >>> 0
      }
      m_(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.zHDw(this.__wbg_ptr, CC)
      }
      L_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.L6Yy(this.__wbg_ptr, CC)
      }
      l_() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.IvaS(this.__wbg_ptr) >>> 0
      }
      XN() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.DmRj(this.__wbg_ptr) >>> 0
      }
      Y_() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.wbOg(this.__wbg_ptr) >>> 0
      }
      Y5(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.kcyE(this.__wbg_ptr, CC) >>> 0
      }
      r_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.OUCJ(this.__wbg_ptr, CC) >>> 0
      }
      o_(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.s3hz(this.__wbg_ptr, CC) >>> 0
      }
      I9(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.vf78(this.__wbg_ptr, CC) >>> 0
      }
      salvage(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.Y1yv(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      CCC(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.bRAV(this.__wbg_ptr, CC) >>> 0
      }
      FCC() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.y6cX(this.__wbg_ptr) >>> 0
      }
      zCC() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.x5Ck(this.__wbg_ptr) >>> 0
      }
      ICC(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.UW2X(this.__wbg_ptr, CC) >>> 0
      }
      hN(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.sli4(this.__wbg_ptr, CC)
      }
      wCC(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.fk0W(this.__wbg_ptr, CC)
      }
      cCC(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return 0 !== lF.xQaj(this.__wbg_ptr, AC(CC))
      }
      gCC(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.gmLR(this.__wbg_ptr, CC, FC, zC, IC) >>> 0
      }
      lX(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        const IC = uF(CC, lF.fWAq, lF.Mnr3),
          wC = eF,
          cC = ZF(FC, lF.fWAq),
          gC = eF,
          yC = QF(zC, lF.fWAq),
          kC = eF;
        return 0 !== lF.gJbL(this.__wbg_ptr, IC, wC, cC, gC, yC, kC)
      }
      yCC(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.n8Hq(this.__wbg_ptr, CC)
      }
      kCC(CC, FC) {
        this.__wbg_generation !== eC && jC("EN");
        return 0 !== lF.uQv5(this.__wbg_ptr, CC, FC)
      }
      GCC(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.RYNa(this.__wbg_ptr, CC) >>> 0
      }
      qN(CC, FC) {
        this.__wbg_generation !== eC && jC("EN"), lF.Z5Jy(this.__wbg_ptr, CC, FC)
      }
      I3(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.fWgz(this.__wbg_ptr, AC(CC))
      }
      vCC(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.KSV6(this.__wbg_ptr, CC)
      }
      pCC(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.W35F(this.__wbg_ptr, CC, FC, zC) >>> 0
      }
      nCC(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.Ydut(this.__wbg_ptr, CC) >>> 0
      }
      MCC(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.YdLE(this.__wbg_ptr, CC)
      }
      Tm(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.T99R(this.__wbg_ptr, CC)
      }
      NCC(CC) {
        this.__wbg_generation !== eC && jC("EN"), oC(CC, gC), CC.__wbg_generation !== eC && jC("Renderer");
        var FC = CC.__destroy_into_raw();
        lF.ovzR(this.__wbg_ptr, FC)
      }
      tCC(CC, FC, zC, IC, wC, cC) {
        this.__wbg_generation !== eC && jC("EN");
        var gC = OF(CC) ? 0 : xF(CC, lF.fWAq),
          yC = eF;
        const kC = EF(FC, lF.fWAq),
          GC = eF,
          vC = DF(zC, lF.fWAq),
          pC = eF,
          nC = ZF(IC, lF.fWAq),
          MC = eF;
        return 0 !== lF.lKZ3(this.__wbg_ptr, gC, yC, kC, GC, vC, pC, nC, MC, wC, cC)
      }
      nZ(CC, FC) {
        this.__wbg_generation !== eC && jC("EN");
        return 0 !== lF.YuAn(this.__wbg_ptr, CC, FC)
      }
      JCC(CC) {
        this.__wbg_generation !== eC && jC("EN"), lF.iHFF(this.__wbg_ptr, !OF(CC), OF(CC) ? 0 : CC)
      }
      fCC(CC, FC, zC, IC, wC) {
        this.__wbg_generation !== eC && jC("EN");
        var cC = OF(wC) ? 0 : EF(wC, lF.fWAq),
          gC = eF;
        lF.PCXQ(this.__wbg_ptr, CC, FC, zC, IC, cC, gC)
      }
      UCC(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("EN");
        const wC = DF(CC, lF.fWAq),
          cC = eF,
          gC = ZF(FC, lF.fWAq),
          yC = eF,
          kC = DF(zC, lF.fWAq),
          GC = eF;
        return 0 !== lF.ETSq(this.__wbg_ptr, wC, cC, gC, yC, kC, GC, OF(IC) ? 0 : AC(IC))
      }
      SCC(CC) {
        this.__wbg_generation !== eC && jC("EN");
        const FC = uF(CC, lF.fWAq, lF.Mnr3),
          zC = eF;
        return 0 !== lF.k3T3(this.__wbg_ptr, FC, zC)
      }
      PCC() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.AGGX(this.__wbg_ptr);
        return CC === Number.MAX_SAFE_INTEGER ? void 0 : CC
      }
      WCC(CC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.sLFf(this.__wbg_ptr, CC) >>> 0
      }
      iL() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.o6Bm(this.__wbg_ptr) >>> 0
      }
      VCC() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.dgGd(this.__wbg_ptr);
        var FC = yF(CC[0], CC[1]).slice();
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      aCC() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.kvrJ(this.__wbg_ptr);
        return 16777215 === CC ? void 0 : 0 !== CC
      }
      dN(CC) {
        this.__wbg_generation !== eC && jC("EN");
        const FC = lF.Eq7k(this.__wbg_ptr, CC);
        var zC = wF(FC[0], FC[1]).slice();
        return lF.WATL(FC[0], 8 * FC[1], 8), zC
      }
      HCC() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.fjMd(this.__wbg_ptr);
        var FC = gF(CC[0], CC[1]);
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      hU() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.CT1m(this.__wbg_ptr);
        var FC = yF(CC[0], CC[1]).slice();
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      RCC() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.Ja6R(this.__wbg_ptr);
        var FC = gF(CC[0], CC[1]);
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      bCC(CC, FC, zC, IC, wC) {
        this.__wbg_generation !== eC && jC("EN");
        return lF.OFFp(this.__wbg_ptr, CC, FC, zC, IC, wC) >>> 0
      }
      ZCC() {
        this.__wbg_generation !== eC && jC("EN");
        const CC = lF.Oqmq(this.__wbg_ptr);
        var FC = gF(CC[0], CC[1]);
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      Y1(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("EN");
        const IC = ZF(CC, lF.fWAq),
          wC = eF;
        lF.cFQY(this.__wbg_ptr, IC, wC, FC, OF(zC) ? 16777215 : zC ? 1 : 0)
      }
      ECC() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.u8Zr(this.__wbg_ptr) >>> 0
      }
      QCC() {
        this.__wbg_generation !== eC && jC("EN");
        return lF.HkiM(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (wC.prototype[Symbol.dispose] = wC.prototype.free);
    class cC {
      __destroy_into_raw() {
        this.__wbg_generation !== eC && jC("NK");
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, YC.unregister(this), CC
      }
      free() {
        if (this.__wbg_generation !== eC) return void(this.__wbg_ptr = 0);
        const CC = this.__destroy_into_raw();
        lF.UESi(CC, 0)
      }
      attach(CC) {
        this.__wbg_generation !== eC && jC("NK"), oC(CC, wC), CC.__wbg_generation !== eC && jC("EN");
        return 0 !== lF.Ijbj(this.__wbg_ptr, CC.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== eC && jC("NK");
        return 0 !== lF.q8w7(this.__wbg_ptr)
      }
      close(CC) {
        this.__wbg_generation !== eC && jC("NK");
        const FC = lF.Mb9p(this.__wbg_ptr, CC);
        var zC = kF(FC[0], FC[1]).slice();
        return lF.WATL(FC[0], 1 * FC[1], 1), zC
      }
      DCC() {
        this.__wbg_generation !== eC && jC("NK");
        return lF.fpgD(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== eC && jC("NK"), lF.ib2q(this.__wbg_ptr)
      }
      uCC(CC) {
        this.__wbg_generation !== eC && jC("NK");
        return lF.gPgB(this.__wbg_ptr, CC)
      }
      qCC() {
        this.__wbg_generation !== eC && jC("NK");
        return lF.YooU(this.__wbg_ptr) >>> 0
      }
      dCC() {
        this.__wbg_generation !== eC && jC("NK");
        return lF.KtpH(this.__wbg_ptr) >>> 0
      }
      frame(CC) {
        this.__wbg_generation !== eC && jC("NK");
        return lF.B282(this.__wbg_ptr, CC) >>> 0
      }
      TCC(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("NK");
        const wC = EF(IC, lF.fWAq),
          cC = eF;
        return lF.fQBY(this.__wbg_ptr, CC, FC, zC, wC, cC)
      }
      BCC() {
        this.__wbg_generation !== eC && jC("NK");
        return 0 !== lF.zelm(this.__wbg_ptr)
      }
      XCC(CC, FC) {
        this.__wbg_generation !== eC && jC("NK");
        const zC = EF(FC, lF.fWAq),
          IC = eF;
        lF.EDyW(this.__wbg_ptr, CC, zC, IC)
      }
      constructor() {
        const CC = lF.VV7Z();
        return this.__wbg_ptr = CC, this.__wbg_generation = eC, YC.register(this, this.__wbg_ptr, this), this
      }
      open(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("NK");
        return 0 !== lF.j6bt(this.__wbg_ptr, CC, FC, zC, IC)
      }
      orbit(CC) {
        this.__wbg_generation !== eC && jC("NK");
        const FC = lF.w8jy(this.__wbg_ptr, CC);
        var zC = wF(FC[0], FC[1]).slice();
        return lF.WATL(FC[0], 8 * FC[1], 8), zC
      }
      hCC() {
        this.__wbg_generation !== eC && jC("NK");
        const CC = lF.Uwjw(this.__wbg_ptr);
        var FC = yF(CC[0], CC[1]).slice();
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      replay(CC) {
        this.__wbg_generation !== eC && jC("NK");
        return lF.dVOR(this.__wbg_ptr, CC) >>> 0
      }
      resize(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("NK"), lF.O3hY(this.__wbg_ptr, CC, FC, zC)
      }
      mCC(CC) {
        this.__wbg_generation !== eC && jC("NK");
        const FC = EF(CC, lF.fWAq),
          zC = eF;
        return 0 !== lF.WOYY(this.__wbg_ptr, FC, zC)
      }
      LCC(CC, FC, zC, IC, wC, cC) {
        this.__wbg_generation !== eC && jC("NK");
        const gC = QF(zC, lF.fWAq),
          yC = eF,
          kC = uF(IC, lF.fWAq, lF.Mnr3),
          GC = eF,
          vC = uF(wC, lF.fWAq, lF.Mnr3),
          pC = eF,
          nC = QF(cC, lF.fWAq),
          MC = eF;
        lF.GrV3(this.__wbg_ptr, CC, FC, gC, yC, kC, GC, vC, pC, nC, MC)
      }
      eCC(CC, FC, zC, IC, wC) {
        this.__wbg_generation !== eC && jC("NK");
        const cC = uF(FC, lF.fWAq, lF.Mnr3),
          gC = eF;
        return lF.BHpP(this.__wbg_ptr, CC, cC, gC, zC, IC, wC) >>> 0
      }
      sCC(CC) {
        this.__wbg_generation !== eC && jC("NK"), lF.SZPN(this.__wbg_ptr, CC)
      }
      jCC(CC, FC, zC, IC, wC) {
        this.__wbg_generation !== eC && jC("NK");
        const cC = uF(zC, lF.fWAq, lF.Mnr3),
          gC = eF;
        return lF.t4I2(this.__wbg_ptr, CC, FC, cC, gC, IC, wC) >>> 0
      }
      KCC(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("NK");
        const wC = uF(FC, lF.fWAq, lF.Mnr3),
          cC = eF,
          gC = uF(zC, lF.fWAq, lF.Mnr3),
          yC = eF,
          kC = uF(IC, lF.fWAq, lF.Mnr3),
          GC = eF;
        lF.cKzD(this.__wbg_ptr, CC, wC, cC, gC, yC, kC, GC)
      }
      YCC(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("NK"), lF.wT8F(this.__wbg_ptr, CC, FC, zC, IC)
      }
      rCC(CC, FC, zC, IC, wC) {
        this.__wbg_generation !== eC && jC("NK");
        const cC = uF(zC, lF.fWAq, lF.Mnr3),
          gC = eF,
          yC = uF(IC, lF.fWAq, lF.Mnr3),
          kC = eF;
        return lF.qBu1(this.__wbg_ptr, CC, FC, cC, gC, yC, kC, wC) >>> 0
      }
      lCC(CC, FC, zC, IC) {
        this.__wbg_generation !== eC && jC("NK");
        const wC = uF(FC, lF.fWAq, lF.Mnr3),
          cC = eF,
          gC = ZF(zC, lF.fWAq),
          yC = eF;
        return lF.civV(this.__wbg_ptr, CC, wC, cC, gC, yC, IC) >>> 0
      }
      NCC(CC) {
        this.__wbg_generation !== eC && jC("NK"), oC(CC, gC), CC.__wbg_generation !== eC && jC("Renderer");
        var FC = CC.__destroy_into_raw();
        return 0 !== lF.FdrP(this.__wbg_ptr, FC)
      }
      ACC(CC, FC, zC) {
        this.__wbg_generation !== eC && jC("NK");
        const IC = QF(zC, lF.fWAq),
          wC = eF;
        lF.GjpT(this.__wbg_ptr, CC, FC, IC, wC)
      }
      tCC(CC, FC, zC, IC, wC) {
        this.__wbg_generation !== eC && jC("NK");
        var cC = OF(CC) ? 0 : xF(CC, lF.fWAq),
          gC = eF;
        const yC = EF(FC, lF.fWAq),
          kC = eF,
          GC = DF(zC, lF.fWAq),
          vC = eF,
          pC = ZF(IC, lF.fWAq),
          nC = eF;
        return 0 !== lF.P2j0(this.__wbg_ptr, cC, gC, yC, kC, GC, vC, pC, nC, wC)
      }
      nZ(CC, FC) {
        this.__wbg_generation !== eC && jC("NK");
        return 0 !== lF.cPD7(this.__wbg_ptr, CC, FC)
      }
      oCC() {
        this.__wbg_generation !== eC && jC("NK");
        const CC = lF.SKEH(this.__wbg_ptr);
        var FC = yF(CC[0], CC[1]).slice();
        return lF.WATL(CC[0], 4 * CC[1], 4), FC
      }
      CFC(CC) {
        this.__wbg_generation !== eC && jC("NK");
        const FC = lF.yKM1(this.__wbg_ptr, CC);
        var zC = kF(FC[0], FC[1]).slice();
        return lF.WATL(FC[0], 1 * FC[1], 1), zC
      }
      FFC(CC) {
        this.__wbg_generation !== eC && jC("NK");
        const FC = lF.cKyb(this.__wbg_ptr, CC);
        var zC = yF(FC[0], FC[1]).slice();
        return lF.WATL(FC[0], 4 * FC[1], 4), zC
      }
      turn(CC, FC) {
        this.__wbg_generation !== eC && jC("NK"), lF.bBku(this.__wbg_ptr, CC, FC)
      }
    }
    Symbol.dispose && (cC.prototype[Symbol.dispose] = cC.prototype.free);
    class gC {
      static __wrap(CC) {
        const FC = Object.create(gC.prototype);
        return FC.__wbg_ptr = CC, FC.__wbg_generation = eC, rC.register(FC, FC.__wbg_ptr, FC), FC
      }
      __destroy_into_raw() {
        this.__wbg_generation !== eC && jC("Renderer");
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, rC.unregister(this), CC
      }
      free() {
        if (this.__wbg_generation !== eC) return void(this.__wbg_ptr = 0);
        const CC = this.__destroy_into_raw();
        lF.MV4Y(CC, 0)
      }
    }

    function yC(CC, FC) {
      const zC = uF(CC, lF.fWAq, lF.Mnr3),
        IC = eF,
        wC = lF.hP1b(zC, IC, FC);
      if (wC[1]) throw qF(wC[0])
    }

    function kC() {
      return 0 !== lF.R7ZL()
    }

    function GC() {
      lF.OECG()
    }

    function vC(CC) {
      return lF.hoc8(CC)
    }

    function pC() {
      return lF.iqoZ()
    }

    function nC() {
      return lF.nkK4() >>> 0
    }

    function MC(CC) {
      return 0 !== lF.AhAd(CC)
    }

    function NC(CC) {
      return 0 !== lF.pvbj(CC)
    }

    function iC(CC) {
      lF.zpMB(CC)
    }

    function tC() {
      return lF.VPMN() >>> 0
    }

    function JC() {
      return lF.nOlO() >>> 0
    }

    function fC() {
      return 0 !== lF.Gvjp()
    }

    function UC(CC) {
      lF.p60m(OF(CC) ? 0 : AC(CC))
    }

    function SC(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC) {
      return qF(lF.kUz2(AC(CC), FC, AC(zC), IC, wC, cC, gC, OF(yC) ? 16777215 : yC ? 1 : 0, kC, OF(GC) ? Number.MAX_SAFE_INTEGER : GC >>> 0, OF(vC) ? 16777215 : vC ? 1 : 0, OF(pC) ? 16777215 : pC ? 1 : 0, OF(nC) ? Number.MAX_SAFE_INTEGER : nC >>> 0, OF(MC) ? Number.MAX_SAFE_INTEGER : MC >>> 0, OF(NC) ? 16777215 : NC ? 1 : 0, OF(iC) ? 16777215 : iC ? 1 : 0, OF(tC) ? 16777215 : tC ? 1 : 0))
    }

    function PC() {
      return lF.teJd() >>> 0
    }

    function WC(CC, FC) {
      lF.VIiG(CC, AC(FC))
    }

    function VC(CC, FC) {
      lF.ya0C(CC, AC(FC))
    }

    function aC(CC, FC) {
      lF.spjv(CC, AC(FC))
    }

    function HC(CC) {
      lF.oNGA(CC)
    }

    function RC(CC) {
      lF.iuMq(CC)
    }

    function OC(CC) {
      const FC = EF(CC, lF.fWAq),
        zC = eF;
      return 0 !== lF.Uo1R(FC, zC)
    }

    function bC(CC) {
      lF.VQC4(CC)
    }

    function xC(CC) {
      var FC = OF(CC) ? 0 : EF(CC, lF.fWAq),
        zC = eF;
      const IC = lF.bHb5(FC, zC);
      let wC;
      return 0 !== IC[0] && (wC = gF(IC[0], IC[1]), lF.WATL(IC[0], 4 * IC[1], 4)), wC
    }

    function ZC(CC, FC, zC) {
      lF.dvyk(CC, FC, zC)
    }

    function EC(CC) {
      lF.dRpo(CC)
    }

    function QC() {
      const CC = lF.sTYJ();
      let FC;
      return 0 !== CC[0] && (FC = JF(CC[0], CC[1]), lF.WATL(CC[0], 1 * CC[1], 1)), FC
    }

    function DC() {
      const CC = lF.MnUR();
      let FC;
      return 0 !== CC[0] && (FC = JF(CC[0], CC[1]), lF.WATL(CC[0], 1 * CC[1], 1)), FC
    }

    function uC(CC, FC) {
      const zC = lF.BXSv(CC, FC);
      let IC;
      return 0 !== zC[0] && (IC = JF(zC[0], zC[1]), lF.WATL(zC[0], 1 * zC[1], 1)), IC
    }

    function qC() {
      let CC, FC;
      try {
        const zC = lF.sZ29();
        return CC = zC[0], FC = zC[1], JF(zC[0], zC[1])
      } finally {
        lF.WATL(CC, FC, 1)
      }
    }

    function dC(CC) {
      lF.sya5(AC(CC))
    }

    function hC() {
      return 0 !== lF.v5UM()
    }

    function TC(CC) {
      const FC = {
        __proto__: null,
        ffBN: function(CC, FC) {
          return AC(Error(JF(CC, FC)))
        },
        CzOe: function(CC) {
          const FC = VF(CC),
            zC = "boolean" === typeof FC ? FC : void 0;
          return OF(zC) ? 16777215 : zC ? 1 : 0
        },
        B8F4: function(CC, FC) {
          const zC = uF(FF(VF(FC)), lF.fWAq, lF.Mnr3),
            IC = eF;
          vF().setInt32(CC + 4, IC, !0), vF().setInt32(CC + 0, zC, !0)
        },
        eXlA: function(CC) {
          return "function" === typeof VF(CC)
        },
        xq0R: function(CC) {
          const FC = VF(CC);
          return "object" === typeof FC && null !== FC
        },
        xGOX: function(CC) {
          return void 0 === VF(CC)
        },
        Tkrl: function(CC, FC) {
          const zC = VF(FC),
            IC = "number" === typeof zC ? zC : void 0;
          vF().setFloat64(CC + 8, OF(IC) ? 0 : IC, !0), vF().setInt32(CC + 0, !OF(IC), !0)
        },
        UmVT: function(CC) {
          throw qF(CC)
        },
        LldM: function(CC, FC) {
          const zC = VF(FC),
            IC = "string" === typeof zC ? zC : void 0;
          var wC = OF(IC) ? 0 : uF(IC, lF.fWAq, lF.Mnr3),
            cC = eF;
          vF().setInt32(CC + 4, cC, !0), vF().setInt32(CC + 0, wC, !0)
        },
        aew2: function(CC, FC) {
          throw new Error(JF(CC, FC))
        },
        sxxm: function(CC) {
          VF(CC)._wbg_cb_unref()
        },
        TWRo: function(CC, FC) {
          VF(CC).activeTexture(FC >>> 0)
        },
        qkCd: function(CC, FC) {
          VF(CC).activeTexture(FC >>> 0)
        },
        QIbK: function() {
          return aF((function(CC, FC, zC, IC) {
            VF(CC).addEventListener(JF(FC, zC), VF(IC))
          }), arguments)
        },
        qWMT: function(CC, FC, zC) {
          VF(CC).attachShader(VF(FC), VF(zC))
        },
        D7sN: function(CC, FC, zC) {
          VF(CC).attachShader(VF(FC), VF(zC))
        },
        oiyV: function() {
          return aF((function(CC, FC, zC) {
            const IC = VF(CC).barRows(VF(FC), zC >>> 0);
            return OF(IC) ? 0 : AC(IC)
          }), arguments)
        },
        yL79: function(CC, FC, zC) {
          VF(CC).beginQuery(FC >>> 0, VF(zC))
        },
        dVvb: function(CC, FC, zC, IC, wC) {
          VF(CC).bindAttribLocation(VF(FC), zC >>> 0, JF(IC, wC))
        },
        WJ7Q: function(CC, FC, zC, IC, wC) {
          VF(CC).bindAttribLocation(VF(FC), zC >>> 0, JF(IC, wC))
        },
        ZUNg: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).bindBufferRange(FC >>> 0, zC >>> 0, VF(IC), wC, cC)
        },
        p8W3: function(CC, FC, zC) {
          VF(CC).bindBuffer(FC >>> 0, VF(zC))
        },
        HUFE: function(CC, FC, zC) {
          VF(CC).bindBuffer(FC >>> 0, VF(zC))
        },
        pI6j: function(CC, FC, zC) {
          VF(CC).bindFramebuffer(FC >>> 0, VF(zC))
        },
        DWfZ: function(CC, FC, zC) {
          VF(CC).bindFramebuffer(FC >>> 0, VF(zC))
        },
        IwUM: function(CC, FC, zC) {
          VF(CC).bindRenderbuffer(FC >>> 0, VF(zC))
        },
        J4hi: function(CC, FC, zC) {
          VF(CC).bindRenderbuffer(FC >>> 0, VF(zC))
        },
        Eef8: function(CC, FC, zC) {
          VF(CC).bindTexture(FC >>> 0, VF(zC))
        },
        iXeJ: function(CC, FC, zC) {
          VF(CC).bindTexture(FC >>> 0, VF(zC))
        },
        O7aQ: function(CC, FC) {
          VF(CC).bindVertexArrayOES(VF(FC))
        },
        v48n: function(CC, FC) {
          VF(CC).bindVertexArray(VF(FC))
        },
        NIhl: function(CC, FC, zC) {
          VF(CC).blendEquationSeparate(FC >>> 0, zC >>> 0)
        },
        ZZSZ: function(CC, FC, zC) {
          VF(CC).blendEquationSeparate(FC >>> 0, zC >>> 0)
        },
        WYk9: function(CC, FC, zC, IC, wC) {
          VF(CC).blendFuncSeparate(FC >>> 0, zC >>> 0, IC >>> 0, wC >>> 0)
        },
        BL4E: function(CC, FC, zC, IC, wC) {
          VF(CC).blendFuncSeparate(FC >>> 0, zC >>> 0, IC >>> 0, wC >>> 0)
        },
        WjiN: function(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC) {
          VF(CC).blitFramebuffer(FC, zC, IC, wC, cC, gC, yC, kC, GC >>> 0, vC >>> 0)
        },
        Dlz3: function(CC, FC, zC, IC) {
          VF(CC).bufferData(FC >>> 0, zC, IC >>> 0)
        },
        KxhS: function(CC, FC, zC, IC) {
          VF(CC).bufferData(FC >>> 0, VF(zC), IC >>> 0)
        },
        Y0Nh: function(CC, FC, zC, IC) {
          VF(CC).bufferData(FC >>> 0, VF(zC), IC >>> 0)
        },
        arYV: function(CC, FC, zC, IC) {
          VF(CC).bufferData(FC >>> 0, zC, IC >>> 0)
        },
        xfvI: function(CC, FC, zC, IC, wC) {
          VF(CC).bufferSubData(FC >>> 0, zC, kF(IC, wC))
        },
        LMqW: function() {
          return aF((function(CC, FC, zC, IC, wC, cC) {
            return AC(VF(CC).call(VF(FC), VF(zC), VF(IC), VF(wC), VF(cC)))
          }), arguments)
        },
        HgQE: function() {
          return aF((function(CC, FC, zC) {
            return AC(VF(CC).call(VF(FC), VF(zC)))
          }), arguments)
        },
        SU9s: function(CC) {
          VF(CC).call()
        },
        AMjd: function() {
          return aF((function(CC, FC) {
            return AC(VF(CC).call(VF(FC)))
          }), arguments)
        },
        m6Bc: function(CC, FC, zC, IC, wC) {
          VF(CC).clearColor(FC, zC, IC, wC)
        },
        I11l: function(CC, FC, zC, IC, wC) {
          VF(CC).clearColor(FC, zC, IC, wC)
        },
        RMex: function(CC, FC) {
          VF(CC).clearDepth(FC)
        },
        M9qV: function(CC, FC) {
          VF(CC).clearDepth(FC)
        },
        tx8X: function(CC, FC, zC, IC, wC) {
          VF(CC).clearRect(FC, zC, IC, wC)
        },
        nMyU: function(CC, FC) {
          VF(CC).clear(FC >>> 0)
        },
        z0JI: function(CC, FC) {
          VF(CC).clear(FC >>> 0)
        },
        Q7Th: function(CC) {
          VF(CC).close()
        },
        cnUP: function(CC, FC, zC, IC, wC) {
          VF(CC).colorMask(0 !== FC, 0 !== zC, 0 !== IC, 0 !== wC)
        },
        KXxA: function(CC, FC, zC, IC, wC) {
          VF(CC).colorMask(0 !== FC, 0 !== zC, 0 !== IC, 0 !== wC)
        },
        b63C: function(CC, FC) {
          VF(CC).compileShader(VF(FC))
        },
        kc4u: function(CC, FC) {
          VF(CC).compileShader(VF(FC))
        },
        hHQ8: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
          VF(CC).copyTexSubImage2D(FC >>> 0, zC, IC, wC, cC, gC, yC, kC)
        },
        Hzyn: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
          VF(CC).copyTexSubImage2D(FC >>> 0, zC, IC, wC, cC, gC, yC, kC)
        },
        MvOa: function(CC) {
          const FC = VF(CC).createBuffer();
          return OF(FC) ? 0 : AC(FC)
        },
        PlWU: function(CC) {
          const FC = VF(CC).createBuffer();
          return OF(FC) ? 0 : AC(FC)
        },
        s9XY: function() {
          return aF((function(CC, FC, zC) {
            return AC(VF(CC).createElement(JF(FC, zC)))
          }), arguments)
        },
        Vt6H: function(CC) {
          const FC = VF(CC).createFramebuffer();
          return OF(FC) ? 0 : AC(FC)
        },
        x5VR: function(CC) {
          const FC = VF(CC).createFramebuffer();
          return OF(FC) ? 0 : AC(FC)
        },
        Cl4L: function(CC) {
          const FC = VF(CC).createProgram();
          return OF(FC) ? 0 : AC(FC)
        },
        ORKW: function(CC) {
          const FC = VF(CC).createProgram();
          return OF(FC) ? 0 : AC(FC)
        },
        b3DG: function(CC) {
          const FC = VF(CC).createQuery();
          return OF(FC) ? 0 : AC(FC)
        },
        kkSl: function(CC) {
          const FC = VF(CC).createRenderbuffer();
          return OF(FC) ? 0 : AC(FC)
        },
        vVsX: function(CC) {
          const FC = VF(CC).createRenderbuffer();
          return OF(FC) ? 0 : AC(FC)
        },
        BGe7: function(CC, FC) {
          const zC = VF(CC).createShader(FC >>> 0);
          return OF(zC) ? 0 : AC(zC)
        },
        ckoG: function(CC, FC) {
          const zC = VF(CC).createShader(FC >>> 0);
          return OF(zC) ? 0 : AC(zC)
        },
        VjAw: function(CC) {
          const FC = VF(CC).createTexture();
          return OF(FC) ? 0 : AC(FC)
        },
        TaEv: function(CC) {
          const FC = VF(CC).createTexture();
          return OF(FC) ? 0 : AC(FC)
        },
        YlsG: function(CC) {
          const FC = VF(CC).createVertexArrayOES();
          return OF(FC) ? 0 : AC(FC)
        },
        VeJr: function(CC) {
          const FC = VF(CC).createVertexArray();
          return OF(FC) ? 0 : AC(FC)
        },
        u4eb: function(CC, FC) {
          VF(CC).cullFace(FC >>> 0)
        },
        EUDw: function(CC, FC) {
          VF(CC).cullFace(FC >>> 0)
        },
        nUEY: function(CC, FC) {
          VF(CC).deleteBuffer(VF(FC))
        },
        zo5a: function(CC, FC) {
          VF(CC).deleteBuffer(VF(FC))
        },
        libW: function(CC, FC) {
          VF(CC).deleteFramebuffer(VF(FC))
        },
        VREw: function(CC, FC) {
          VF(CC).deleteFramebuffer(VF(FC))
        },
        bnxe: function(CC, FC) {
          VF(CC).deleteProgram(VF(FC))
        },
        yCmA: function(CC, FC) {
          VF(CC).deleteProgram(VF(FC))
        },
        J489: function(CC, FC) {
          VF(CC).deleteQuery(VF(FC))
        },
        JtgK: function(CC, FC) {
          VF(CC).deleteRenderbuffer(VF(FC))
        },
        S7R1: function(CC, FC) {
          VF(CC).deleteRenderbuffer(VF(FC))
        },
        x9YJ: function(CC, FC) {
          VF(CC).deleteSampler(VF(FC))
        },
        f3CI: function(CC, FC) {
          VF(CC).deleteShader(VF(FC))
        },
        nwch: function(CC, FC) {
          VF(CC).deleteShader(VF(FC))
        },
        hQWU: function(CC, FC) {
          VF(CC).deleteTexture(VF(FC))
        },
        PzAz: function(CC, FC) {
          VF(CC).deleteTexture(VF(FC))
        },
        In2k: function(CC, FC) {
          VF(CC).deleteVertexArrayOES(VF(FC))
        },
        g1k5: function(CC, FC) {
          VF(CC).deleteVertexArray(VF(FC))
        },
        ddj6: function(CC, FC) {
          VF(CC).depthFunc(FC >>> 0)
        },
        CpjG: function(CC, FC) {
          VF(CC).depthFunc(FC >>> 0)
        },
        WPgF: function(CC, FC) {
          VF(CC).depthMask(0 !== FC)
        },
        sTyf: function(CC, FC) {
          VF(CC).depthMask(0 !== FC)
        },
        wZEO: function(CC, FC, zC) {
          VF(CC).depthRange(FC, zC)
        },
        KbyK: function(CC, FC, zC) {
          VF(CC).depthRange(FC, zC)
        },
        pg4w: function(CC, FC, zC) {
          VF(CC).detachShader(VF(FC), VF(zC))
        },
        Gl6n: function(CC, FC, zC) {
          VF(CC).detachShader(VF(FC), VF(zC))
        },
        oEfW: function(CC, FC) {
          VF(CC).disable(FC >>> 0)
        },
        eUzh: function(CC, FC) {
          VF(CC).disable(FC >>> 0)
        },
        d8C9: function(CC) {
          const FC = VF(CC).document;
          return OF(FC) ? 0 : AC(FC)
        },
        c6iM: function(CC, FC, zC, IC, wC) {
          VF(CC).drawArraysInstancedANGLE(FC >>> 0, zC, IC, wC)
        },
        RGZj: function(CC, FC, zC, IC, wC) {
          VF(CC).drawArraysInstanced(FC >>> 0, zC, IC, wC)
        },
        Yfhm: function(CC, FC, zC, IC) {
          VF(CC).drawArrays(FC >>> 0, zC, IC)
        },
        MpLB: function(CC, FC, zC, IC) {
          VF(CC).drawArrays(FC >>> 0, zC, IC)
        },
        qz7T: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).drawElementsInstancedANGLE(FC >>> 0, zC, IC >>> 0, wC, cC)
        },
        TVMQ: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).drawElementsInstanced(FC >>> 0, zC, IC >>> 0, wC, cC)
        },
        WQAw: function(CC, FC, zC, IC, wC) {
          VF(CC).drawElements(FC >>> 0, zC, IC >>> 0, wC)
        },
        qikl: function(CC, FC, zC, IC, wC) {
          VF(CC).drawElements(FC >>> 0, zC, IC >>> 0, wC)
        },
        siht: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC) {
            VF(CC).drawImage(VF(FC), zC, IC, wC, cC, gC, yC, kC, GC)
          }), arguments)
        },
        C6QT: function(CC) {
          return VF(CC).drawingBufferHeight
        },
        e57m: function(CC) {
          return VF(CC).drawingBufferWidth
        },
        Fgu6: function(CC, FC) {
          VF(CC).enableVertexAttribArray(FC >>> 0)
        },
        QNJB: function(CC, FC) {
          VF(CC).enableVertexAttribArray(FC >>> 0)
        },
        d0BM: function(CC, FC) {
          VF(CC).enable(FC >>> 0)
        },
        pcdO: function(CC, FC) {
          VF(CC).enable(FC >>> 0)
        },
        Llbi: function(CC, FC) {
          VF(CC).endQuery(FC >>> 0)
        },
        AlLZ: function(CC) {
          console.error(VF(CC))
        },
        rxlr: function(CC, FC) {
          console.error(JF(CC, FC))
        },
        bS8V: function(CC, FC, zC, IC, wC) {
          VF(CC).framebufferRenderbuffer(FC >>> 0, zC >>> 0, IC >>> 0, VF(wC))
        },
        oeDU: function(CC, FC, zC, IC, wC) {
          VF(CC).framebufferRenderbuffer(FC >>> 0, zC >>> 0, IC >>> 0, VF(wC))
        },
        U7fn: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).framebufferTexture2D(FC >>> 0, zC >>> 0, IC >>> 0, VF(wC), cC)
        },
        ESJy: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).framebufferTexture2D(FC >>> 0, zC >>> 0, IC >>> 0, VF(wC), cC)
        },
        JckR: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).framebufferTextureLayer(FC >>> 0, zC >>> 0, VF(IC), wC, cC)
        },
        VFiA: function(CC, FC) {
          VF(CC).frontFace(FC >>> 0)
        },
        sWVE: function(CC, FC) {
          VF(CC).frontFace(FC >>> 0)
        },
        ictI: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC) {
            return VF(CC).gameCall(FC >>> 0, zC, IC, wC, cC, gC, yC, kC, GC)
          }), arguments)
        },
        RcyQ: function(CC, FC) {
          VF(CC).generateMipmap(FC >>> 0)
        },
        qf5a: function(CC, FC) {
          VF(CC).generateMipmap(FC >>> 0)
        },
        NLb3: function(CC, FC, zC) {
          const IC = VF(CC).getActiveUniform(VF(FC), zC >>> 0);
          return OF(IC) ? 0 : AC(IC)
        },
        Eant: function(CC, FC, zC) {
          const IC = VF(CC).getActiveUniform(VF(FC), zC >>> 0);
          return OF(IC) ? 0 : AC(IC)
        },
        VuvJ: function() {
          return aF((function(CC, FC, zC, IC) {
            const wC = VF(CC).getContext(JF(FC, zC), VF(IC));
            return OF(wC) ? 0 : AC(wC)
          }), arguments)
        },
        n3Gg: function() {
          return aF((function(CC, FC, zC, IC) {
            const wC = VF(CC).getContext(JF(FC, zC), VF(IC));
            return OF(wC) ? 0 : AC(wC)
          }), arguments)
        },
        ZQ8f: function() {
          return aF((function(CC, FC, zC) {
            const IC = VF(CC).getContext(JF(FC, zC));
            return OF(IC) ? 0 : AC(IC)
          }), arguments)
        },
        b7Xt: function(CC) {
          return VF(CC).getError()
        },
        dHaA: function(CC) {
          return VF(CC).getError()
        },
        n5g7: function() {
          return aF((function(CC, FC, zC) {
            const IC = VF(CC).getExtension(JF(FC, zC));
            return OF(IC) ? 0 : AC(IC)
          }), arguments)
        },
        faE8: function() {
          return aF((function(CC, FC, zC, IC) {
            const wC = VF(FC).getItem(JF(zC, IC));
            var cC = OF(wC) ? 0 : uF(wC, lF.fWAq, lF.Mnr3),
              gC = eF;
            vF().setInt32(CC + 4, gC, !0), vF().setInt32(CC + 0, cC, !0)
          }), arguments)
        },
        uG1s: function() {
          return aF((function(CC, FC) {
            return AC(VF(CC).getParameter(FC >>> 0))
          }), arguments)
        },
        Iqy5: function() {
          return aF((function(CC, FC) {
            return AC(VF(CC).getParameter(FC >>> 0))
          }), arguments)
        },
        hGSc: function(CC, FC, zC) {
          const IC = VF(FC).getProgramInfoLog(VF(zC));
          var wC = OF(IC) ? 0 : uF(IC, lF.fWAq, lF.Mnr3),
            cC = eF;
          vF().setInt32(CC + 4, cC, !0), vF().setInt32(CC + 0, wC, !0)
        },
        RGNy: function(CC, FC, zC) {
          const IC = VF(FC).getProgramInfoLog(VF(zC));
          var wC = OF(IC) ? 0 : uF(IC, lF.fWAq, lF.Mnr3),
            cC = eF;
          vF().setInt32(CC + 4, cC, !0), vF().setInt32(CC + 0, wC, !0)
        },
        kuHS: function(CC, FC, zC) {
          return AC(VF(CC).getProgramParameter(VF(FC), zC >>> 0))
        },
        I3D1: function(CC, FC, zC) {
          return AC(VF(CC).getProgramParameter(VF(FC), zC >>> 0))
        },
        lI4F: function() {
          return aF((function(CC, FC, zC, IC) {
            const wC = uF(VF(FC).getPropertyValue(JF(zC, IC)), lF.fWAq, lF.Mnr3),
              cC = eF;
            vF().setInt32(CC + 4, cC, !0), vF().setInt32(CC + 0, wC, !0)
          }), arguments)
        },
        A9Qc: function(CC, FC, zC) {
          return AC(VF(CC).getQueryParameter(VF(FC), zC >>> 0))
        },
        frYo: function(CC, FC, zC) {
          const IC = VF(FC).getShaderInfoLog(VF(zC));
          var wC = OF(IC) ? 0 : uF(IC, lF.fWAq, lF.Mnr3),
            cC = eF;
          vF().setInt32(CC + 4, cC, !0), vF().setInt32(CC + 0, wC, !0)
        },
        Lwt7: function(CC, FC, zC) {
          const IC = VF(FC).getShaderInfoLog(VF(zC));
          var wC = OF(IC) ? 0 : uF(IC, lF.fWAq, lF.Mnr3),
            cC = eF;
          vF().setInt32(CC + 4, cC, !0), vF().setInt32(CC + 0, wC, !0)
        },
        GOhx: function(CC, FC, zC) {
          return AC(VF(CC).getShaderParameter(VF(FC), zC >>> 0))
        },
        yFTN: function(CC, FC, zC) {
          return AC(VF(CC).getShaderParameter(VF(FC), zC >>> 0))
        },
        nvMK: function(CC, FC, zC) {
          const IC = VF(CC).getShaderPrecisionFormat(FC >>> 0, zC >>> 0);
          return OF(IC) ? 0 : AC(IC)
        },
        l1EC: function(CC, FC, zC) {
          const IC = VF(CC).getShaderPrecisionFormat(FC >>> 0, zC >>> 0);
          return OF(IC) ? 0 : AC(IC)
        },
        ltFO: function(CC) {
          const FC = VF(CC).getSupportedExtensions();
          return OF(FC) ? 0 : AC(FC)
        },
        r4Qn: function(CC, FC, zC, IC) {
          const wC = VF(CC).getUniformLocation(VF(FC), JF(zC, IC));
          return OF(wC) ? 0 : AC(wC)
        },
        FBMV: function(CC, FC, zC, IC) {
          const wC = VF(CC).getUniformLocation(VF(FC), JF(zC, IC));
          return OF(wC) ? 0 : AC(wC)
        },
        Z4Tf: function() {
          return aF((function(CC, FC) {
            return AC(Reflect.get(VF(CC), VF(FC)))
          }), arguments)
        },
        IrTQ: function(CC, FC) {
          return AC(VF(CC)[FC >>> 0])
        },
        cAZv: function(CC, FC, zC, IC) {
          const wC = VF(FC).get(JF(zC, IC));
          var cC = OF(wC) ? 0 : uF(wC, lF.fWAq, lF.Mnr3),
            gC = eF;
          vF().setInt32(CC + 4, gC, !0), vF().setInt32(CC + 0, cC, !0)
        },
        n228: function(CC, FC) {
          return AC(VF(CC)[FC >>> 0])
        },
        ldR8: function() {
          return aF((function(CC, FC) {
            return Reflect.has(VF(CC), VF(FC))
          }), arguments)
        },
        xOWo: function(CC) {
          return VF(CC).height
        },
        C1ad: function(CC) {
          return VF(CC).height
        },
        dqXL: function(CC) {
          return VF(CC).height
        },
        XpRl: function(CC) {
          console.info(VF(CC))
        },
        lizq: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof CanvasRenderingContext2D
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        QL89: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof Error
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        HyDc: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof HTMLCanvasElement
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        xjcj: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof ImageBitmap
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        UeoE: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof OffscreenCanvas
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        vFyy: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof Performance
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        g3wK: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof WebGLRenderingContext
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        fShP: function(CC) {
          let FC;
          try {
            FC = VF(CC) instanceof Window
          } catch (zC) {
            FC = !1
          }
          return FC
        },
        nUOX: function(CC) {
          return Array.isArray(VF(CC))
        },
        gTbY: function(CC) {
          return VF(CC).isContextLost()
        },
        hSTD: function(CC) {
          return VF(CC).length
        },
        G4ri: function(CC) {
          return VF(CC).length
        },
        Yc7K: function(CC) {
          return VF(CC).length
        },
        drQs: function(CC, FC) {
          VF(CC).linkProgram(VF(FC))
        },
        MBH0: function(CC, FC) {
          VF(CC).linkProgram(VF(FC))
        },
        KBvc: function() {
          return aF((function(CC) {
            const FC = VF(CC).localStorage;
            return OF(FC) ? 0 : AC(FC)
          }), arguments)
        },
        OKRI: function(CC) {
          return AC(VF(CC).location)
        },
        HIJJ: function(CC) {
          VF(CC).loseContext()
        },
        rUwy: function(CC) {
          return AC(VF(CC).message)
        },
        y1r3: function(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
          VF(CC).multiDrawArraysWEBGL(FC >>> 0, cF(zC, IC), wC >>> 0, cF(cC, gC), yC >>> 0, kC)
        },
        IAzg: function(CC, FC) {
          const zC = uF(VF(FC).name, lF.fWAq, lF.Mnr3),
            IC = eF;
          vF().setInt32(CC + 4, IC, !0), vF().setInt32(CC + 0, zC, !0)
        },
        adSM: function(CC) {
          return AC(VF(CC).name)
        },
        pMWl: function(CC, FC) {
          return AC(new Error(JF(CC, FC)))
        },
        E4Iu: function() {
          return AC(new Object)
        },
        KfEH: function() {
          return aF((function(CC, FC) {
            return AC(new OffscreenCanvas(CC >>> 0, FC >>> 0))
          }), arguments)
        },
        OCKc: function(CC, FC) {
          return AC(new Uint8Array(kF(CC, FC)))
        },
        gNX3: function(CC, FC) {
          try {
            var zC = {
              a: CC,
              b: FC
            };
            const IC = new Promise(((CC, FC) => {
              const IC = zC.a;
              zC.a = 0;
              try {
                return LC(IC, zC.b, CC, FC)
              } finally {
                zC.a = IC
              }
            }));
            return AC(IC)
          } finally {
            zC.a = 0
          }
        },
        o9vn: function() {
          return aF((function(CC, FC) {
            return AC(new URLSearchParams(JF(CC, FC)))
          }), arguments)
        },
        RcPs: function() {
          return performance.now()
        },
        zBKi: function(CC) {
          return Performance.prototype.now.call(VF(CC))
        },
        h2xc: function() {
          return Date.now()
        },
        RFOV: function() {
          return Date.now()
        },
        zTmx: function(CC, FC, zC) {
          VF(CC).pixelStorei(FC >>> 0, zC)
        },
        uv57: function(CC, FC, zC) {
          VF(CC).pixelStorei(FC >>> 0, zC)
        },
        KSiH: function(CC, FC, zC) {
          VF(CC).polygonOffset(FC, zC)
        },
        Dw5O: function(CC, FC, zC) {
          VF(CC).polygonOffset(FC, zC)
        },
        HozT: function(CC) {
          return VF(CC).precision
        },
        RAM1: function(CC) {
          VF(CC).preventDefault()
        },
        gagH: function(CC, FC, zC, IC) {
          return VF(CC).probe(FC >>> 0, zC >>> 0, IC >>> 0)
        },
        EOFx: function(CC, FC, zC) {
          Uint32Array.prototype.set.call(yF(CC, FC), VF(zC))
        },
        GhB7: function(CC, FC, zC) {
          Uint8Array.prototype.set.call(kF(CC, FC), VF(zC))
        },
        d5Oz: function(CC) {
          return AC(VF(CC).queueMicrotask)
        },
        iaKV: function(CC) {
          queueMicrotask(VF(CC))
        },
        eBt9: function(CC) {
          return VF(CC).rangeMax
        },
        GBZR: function(CC) {
          return VF(CC).rangeMin
        },
        vrbe: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC) {
            VF(CC).readPixels(FC, zC, IC, wC, cC >>> 0, gC >>> 0, VF(yC))
          }), arguments)
        },
        UIZ7: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC) {
            VF(CC).readPixels(FC, zC, IC, wC, cC >>> 0, gC >>> 0, VF(yC))
          }), arguments)
        },
        yQpy: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC) {
            VF(CC).readPixels(FC, zC, IC, wC, cC >>> 0, gC >>> 0, yC)
          }), arguments)
        },
        bfab: function() {
          return aF((function(CC, FC, zC, IC) {
            VF(CC).removeEventListener(JF(FC, zC), VF(IC))
          }), arguments)
        },
        GGvG: function(CC, FC, zC, IC, wC) {
          VF(CC).renderbufferStorage(FC >>> 0, zC >>> 0, IC, wC)
        },
        Qflg: function(CC, FC, zC, IC, wC) {
          VF(CC).renderbufferStorage(FC >>> 0, zC >>> 0, IC, wC)
        },
        YDrL: function(CC) {
          return AC(gC.__wrap(CC))
        },
        iWdJ: function(CC) {
          return AC(Promise.resolve(VF(CC)))
        },
        Znnb: function(CC) {
          VF(CC).restoreContext()
        },
        OkHw: function() {
          return aF((function(CC, FC) {
            const zC = uF(VF(FC).search, lF.fWAq, lF.Mnr3),
              IC = eF;
            vF().setInt32(CC + 4, IC, !0), vF().setInt32(CC + 0, zC, !0)
          }), arguments)
        },
        UnFZ: function() {
          return aF((function(CC, FC, zC) {
            return VF(CC).setTimeout(VF(FC), zC)
          }), arguments)
        },
        CNKb: function() {
          return aF((function(CC, FC, zC) {
            return Reflect.set(VF(CC), VF(FC), VF(zC))
          }), arguments)
        },
        krXx: function(CC, FC) {
          VF(CC).alpha = 0 !== FC
        },
        Anuu: function(CC, FC) {
          VF(CC).antialias = 0 !== FC
        },
        KRk9: function(CC, FC) {
          VF(CC).depth = 0 !== FC
        },
        HBKW: function(CC, FC) {
          VF(CC).height = FC >>> 0
        },
        CAjP: function(CC, FC) {
          VF(CC).height = FC >>> 0
        },
        VOZ2: function(CC, FC) {
          VF(CC).powerPreference = lC[FC]
        },
        jvGU: function(CC, FC) {
          VF(CC).premultipliedAlpha = 0 !== FC
        },
        AwGM: function(CC, FC) {
          VF(CC).preserveDrawingBuffer = 0 !== FC
        },
        lxi0: function(CC, FC) {
          VF(CC).stencil = 0 !== FC
        },
        l1Pp: function(CC, FC) {
          VF(CC).width = FC >>> 0
        },
        a2eI: function(CC, FC) {
          VF(CC).width = FC >>> 0
        },
        AZo2: function(CC, FC, zC, IC) {
          VF(CC).shaderSource(VF(FC), JF(zC, IC))
        },
        KNjr: function(CC, FC, zC, IC) {
          VF(CC).shaderSource(VF(FC), JF(zC, IC))
        },
        mw6s: function(CC) {
          return VF(CC).size
        },
        EO32: function() {
          const CC = "undefined" === typeof global ? null : global;
          return OF(CC) ? 0 : AC(CC)
        },
        VlXt: function() {
          const CC = "undefined" === typeof globalThis ? null : globalThis;
          return OF(CC) ? 0 : AC(CC)
        },
        e5L6: function() {
          const CC = "undefined" === typeof self ? null : self;
          return OF(CC) ? 0 : AC(CC)
        },
        YeXq: function() {
          const CC = "undefined" === typeof window ? null : window;
          return OF(CC) ? 0 : AC(CC)
        },
        hqmi: function(CC) {
          return AC(VF(CC).style)
        },
        ohFM: function(CC, FC, zC) {
          return AC(VF(CC).subarray(FC >>> 0, zC >>> 0))
        },
        meyq: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC) {
            VF(CC).texImage2D(FC >>> 0, zC, IC, wC, cC, gC, yC >>> 0, kC >>> 0, VF(GC))
          }), arguments)
        },
        n8CP: function(CC, FC, zC, IC) {
          VF(CC).texParameterf(FC >>> 0, zC >>> 0, IC)
        },
        Dkia: function(CC, FC, zC, IC) {
          VF(CC).texParameterf(FC >>> 0, zC >>> 0, IC)
        },
        mRdT: function(CC, FC, zC, IC) {
          VF(CC).texParameteri(FC >>> 0, zC >>> 0, IC)
        },
        SIuD: function(CC, FC, zC, IC) {
          VF(CC).texParameteri(FC >>> 0, zC >>> 0, IC)
        },
        lhs9: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC) {
            VF(CC).texSubImage2D(FC >>> 0, zC, IC, wC, cC >>> 0, gC >>> 0, VF(yC))
          }), arguments)
        },
        Bcum: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC) {
            VF(CC).texSubImage2D(FC >>> 0, zC, IC, wC, cC >>> 0, gC >>> 0, VF(yC))
          }), arguments)
        },
        XDzn: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC) {
            VF(CC).texSubImage2D(FC >>> 0, zC, IC, wC, cC >>> 0, gC >>> 0, VF(yC))
          }), arguments)
        },
        tUmP: function() {
          return aF((function(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC) {
            VF(CC).texSubImage2D(FC >>> 0, zC, IC, wC, cC, gC, yC >>> 0, kC >>> 0, VF(GC))
          }), arguments)
        },
        hC9F: function(CC, FC) {
          return AC(VF(CC).then(VF(FC)))
        },
        A3n4: function(CC) {
          return VF(CC).type
        },
        vSGD: function(CC, FC, zC) {
          VF(CC).uniform1f(VF(FC), zC)
        },
        ptfT: function(CC, FC, zC) {
          VF(CC).uniform1f(VF(FC), zC)
        },
        G6mm: function(CC, FC, zC) {
          VF(CC).uniform1i(VF(FC), zC)
        },
        fAt0: function(CC, FC, zC) {
          VF(CC).uniform1i(VF(FC), zC)
        },
        ARe8: function(CC, FC, zC) {
          VF(CC).uniform1ui(VF(FC), zC >>> 0)
        },
        n7oJ: function(CC, FC, zC, IC) {
          VF(CC).uniform2f(VF(FC), zC, IC)
        },
        u25o: function(CC, FC, zC, IC) {
          VF(CC).uniform2f(VF(FC), zC, IC)
        },
        gawJ: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).uniform4f(VF(FC), zC, IC, wC, cC)
        },
        yOFa: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).uniform4f(VF(FC), zC, IC, wC, cC)
        },
        VuFP: function(CC, FC, zC, IC) {
          VF(CC).uniform4fv(VF(FC), IF(zC, IC))
        },
        cMdT: function(CC, FC, zC, IC) {
          VF(CC).uniform4fv(VF(FC), IF(zC, IC))
        },
        mzp7: function(CC, FC) {
          VF(CC).useProgram(VF(FC))
        },
        PwnA: function(CC, FC) {
          VF(CC).useProgram(VF(FC))
        },
        iENx: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).vertexAttrib4f(FC >>> 0, zC, IC, wC, cC)
        },
        IdLe: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).vertexAttrib4f(FC >>> 0, zC, IC, wC, cC)
        },
        VRst: function(CC, FC, zC) {
          VF(CC).vertexAttribDivisorANGLE(FC >>> 0, zC >>> 0)
        },
        m6Y3: function(CC, FC, zC) {
          VF(CC).vertexAttribDivisor(FC >>> 0, zC >>> 0)
        },
        rL1r: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).vertexAttribI4i(FC >>> 0, zC, IC, wC, cC)
        },
        T0AH: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).vertexAttribI4ui(FC >>> 0, zC >>> 0, IC >>> 0, wC >>> 0, cC >>> 0)
        },
        tIJ8: function(CC, FC, zC, IC, wC, cC) {
          VF(CC).vertexAttribIPointer(FC >>> 0, zC, IC >>> 0, wC, cC)
        },
        nQJk: function(CC, FC, zC, IC, wC, cC, gC) {
          VF(CC).vertexAttribPointer(FC >>> 0, zC, IC >>> 0, 0 !== wC, cC, gC)
        },
        EoBD: function(CC, FC, zC, IC, wC, cC, gC) {
          VF(CC).vertexAttribPointer(FC >>> 0, zC, IC >>> 0, 0 !== wC, cC, gC)
        },
        N2V3: function(CC, FC, zC, IC, wC) {
          VF(CC).viewport(FC, zC, IC, wC)
        },
        Gobu: function(CC, FC, zC, IC, wC) {
          VF(CC).viewport(FC, zC, IC, wC)
        },
        wgiz: function(CC, FC) {
          console.warn(JF(CC, FC))
        },
        PkIm: function(CC) {
          return VF(CC).width
        },
        OIxY: function(CC) {
          return VF(CC).width
        },
        jiFf: function(CC) {
          return VF(CC).width
        },
        bWLH: function(CC, FC) {
          return AC(bF(CC, FC, mC))
        },
        uFlQ: function(CC, FC) {
          return AC(bF(CC, FC, XC))
        },
        sizV: function(CC, FC) {
          return AC(bF(CC, FC, BC))
        },
        ycDI: function(CC) {
          return AC(CC)
        },
        BGvM: function(CC, FC) {
          return AC(kF(CC, FC))
        },
        X89N: function(CC, FC) {
          return AC(JF(CC, FC))
        },
        vJn3: function(CC) {
          return AC(VF(CC))
        },
        NsHC: function(CC) {
          qF(CC)
        },
        pwZR: CC || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        oI1x: FC
      }
    }

    function BC(CC, FC) {
      lF.MoDH(CC, FC)
    }

    function XC(CC, FC, zC) {
      lF.EeWx(CC, FC, AC(zC))
    }

    function mC(CC, FC, zC) {
      const IC = lF.By1H(CC, FC, AC(zC));
      if (IC[1]) throw qF(IC[0])
    }

    function LC(CC, FC, zC, IC) {
      lF.oBOh(CC, FC, AC(zC), AC(IC))
    }
    Symbol.dispose && (gC.prototype[Symbol.dispose] = gC.prototype.free);
    const lC = ["default", "low-power", "high-performance"];
    let eC = 0;

    function sC(CC) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const FC = eC;
      return new FinalizationRegistry((zC => {
        FC === eC && void 0 !== lF && CC(zC)
      }))
    }

    function jC(CC) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgl1's ${CC} was used after its instance was recycled (__wbg_reset)`)
    }
    let KC = sC((CC => lF.tigG(CC, 1))),
      YC = sC((CC => lF.UESi(CC, 1))),
      rC = sC((CC => lF.MV4Y(CC, 1)));

    function AC(CC) {
      RF === HF.length && HF.push(HF.length + 1);
      const FC = RF;
      return RF = HF[FC], HF[FC] = CC, FC
    }

    function oC(CC, FC) {
      if (!(CC instanceof FC)) throw new Error(`expected instance of ${FC.name}`)
    }
    let CF = sC((CC => lF.Y3ZE(CC.a, CC.b)));

    function FF(CC) {
      const FC = typeof CC;
      if ("number" == FC || "boolean" == FC || null == CC) return `${CC}`;
      if ("string" == FC) return `"${CC}"`;
      if ("symbol" == FC) {
        const FC = CC.description;
        return null == FC ? "Symbol" : `Symbol(${FC})`
      }
      if ("function" == FC) {
        const FC = CC.name;
        return "string" == typeof FC && FC.length > 0 ? `Function(${FC})` : "Function"
      }
      if (Array.isArray(CC)) {
        const FC = CC.length;
        let zC = "[";
        FC > 0 && (zC += FF(CC[0]));
        for (let IC = 1; IC < FC; IC++) zC += ", " + FF(CC[IC]);
        return zC += "]", zC
      }
      const zC = /\[object ([^\]]+)\]/.exec(toString.call(CC));
      let IC;
      if (!(zC && zC.length > 1)) return toString.call(CC);
      if (IC = zC[1], "Object" == IC) try {
        return "Object(" + JSON.stringify(CC) + ")"
      } catch (wC) {
        return "Object"
      }
      return CC instanceof Error ? `${CC.name}: ${CC.message}\n${CC.stack}` : IC
    }

    function zF(CC) {
      CC < 1028 || (HF[CC] = RF, RF = CC)
    }

    function IF(CC, FC) {
      return CC >>>= 0, nF().subarray(CC / 4, CC / 4 + FC)
    }

    function wF(CC, FC) {
      return CC >>>= 0, NF().subarray(CC / 8, CC / 8 + FC)
    }

    function cF(CC, FC) {
      return CC >>>= 0, tF().subarray(CC / 4, CC / 4 + FC)
    }

    function gF(CC, FC) {
      CC >>>= 0;
      const zC = vF(),
        IC = [];
      for (let wC = CC; wC < CC + 4 * FC; wC += 4) IC.push(qF(zC.getUint32(wC, !0)));
      return IC
    }

    function yF(CC, FC) {
      return CC >>>= 0, SF().subarray(CC / 4, CC / 4 + FC)
    }

    function kF(CC, FC) {
      return CC >>>= 0, WF().subarray(CC / 1, CC / 1 + FC)
    }
    let GF = null;

    function vF() {
      return null !== GF && GF.buffer === lF.memory.buffer || (GF = new DataView(lF.memory.buffer)), GF
    }
    let pF = null;

    function nF() {
      return null !== pF && 0 !== pF.byteLength || (pF = new Float32Array(lF.memory.buffer)), pF
    }
    let MF = null;

    function NF() {
      return null !== MF && 0 !== MF.byteLength || (MF = new Float64Array(lF.memory.buffer)), MF
    }
    let iF = null;

    function tF() {
      return null !== iF && 0 !== iF.byteLength || (iF = new Int32Array(lF.memory.buffer)), iF
    }

    function JF(CC, FC) {
      return BF(CC >>> 0, FC)
    }
    let fF = null;
    let UF = null;

    function SF() {
      return null !== UF && 0 !== UF.byteLength || (UF = new Uint32Array(lF.memory.buffer)), UF
    }
    let PF = null;

    function WF() {
      return null !== PF && 0 !== PF.byteLength || (PF = new Uint8Array(lF.memory.buffer)), PF
    }

    function VF(CC) {
      return HF[CC]
    }

    function aF(CC, FC) {
      try {
        return CC.apply(this, FC)
      } catch (zC) {
        lF.BAhr(AC(zC))
      }
    }
    let HF = new Array(1024).fill(void 0);
    HF.push(void 0, null, !0, !1);
    let RF = HF.length;

    function OF(CC) {
      return void 0 === CC || null === CC
    }

    function bF(CC, FC, zC) {
      const IC = {
          a: CC,
          b: FC,
          cnt: 1
        },
        wC = eC,
        cC = function() {
          if (wC !== eC) return;
          IC.cnt++;
          const CC = IC.a;
          IC.a = 0;
          try {
            for (var FC = arguments.length, gC = new Array(FC), yC = 0; yC < FC; yC++) gC[yC] = arguments[yC];
            return zC(CC, IC.b, ...gC)
          } finally {
            IC.a = CC, cC._wbg_cb_unref()
          }
        };
      return cC._wbg_cb_unref = () => {
        wC === eC && 0 === --IC.cnt && (lF.Y3ZE(IC.a, IC.b), IC.a = 0, CF.unregister(IC))
      }, CF.register(cC, IC, IC), cC
    }

    function xF(CC, FC) {
      const zC = FC(2 * CC.length, 2) >>> 0;
      return (null !== fF && 0 !== fF.byteLength || (fF = new Uint16Array(lF.memory.buffer)), fF).set(CC, zC / 2), eF = CC.length, zC
    }

    function ZF(CC, FC) {
      const zC = FC(4 * CC.length, 4) >>> 0;
      return SF().set(CC, zC / 4), eF = CC.length, zC
    }

    function EF(CC, FC) {
      const zC = FC(1 * CC.length, 1) >>> 0;
      return WF().set(CC, zC / 1), eF = CC.length, zC
    }

    function QF(CC, FC) {
      const zC = FC(8 * CC.length, 8) >>> 0;
      return NF().set(CC, zC / 8), eF = CC.length, zC
    }

    function DF(CC, FC) {
      const zC = FC(4 * CC.length, 4) >>> 0,
        IC = vF();
      for (let wC = 0; wC < CC.length; wC++) IC.setUint32(zC + 4 * wC, AC(CC[wC]), !0);
      return eF = CC.length, zC
    }

    function uF(CC, FC, zC) {
      if (void 0 === zC) {
        const zC = XF.encode(CC),
          IC = FC(zC.length, 1) >>> 0;
        return WF().subarray(IC, IC + zC.length).set(zC), eF = zC.length, IC
      }
      let IC = CC.length,
        wC = FC(IC, 1) >>> 0;
      const cC = WF();
      let gC = 0;
      for (; gC < IC; gC++) {
        const FC = CC.charCodeAt(gC);
        if (FC > 127) break;
        cC[wC + gC] = FC
      }
      if (gC !== IC) {
        0 !== gC && (CC = CC.slice(gC)), wC = zC(wC, IC, IC = gC + 3 * CC.length, 1) >>> 0;
        const FC = WF().subarray(wC + gC, wC + IC);
        gC += XF.encodeInto(CC, FC).written, wC = zC(wC, IC, gC, 1) >>> 0
      }
      return eF = gC, wC
    }

    function qF(CC) {
      const FC = VF(CC);
      return zF(CC), FC
    }
    let dF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    dF.decode();
    const hF = 2146435072;
    let TF = 0;

    function BF(CC, FC) {
      return TF += FC, TF >= hF && (dF = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), dF.decode(), TF = FC), dF.decode(WF().subarray(CC, CC + FC))
    }
    const XF = new TextEncoder;
    "encodeInto" in XF || (XF.encodeInto = function(CC, FC) {
      const zC = XF.encode(CC);
      return FC.set(zC), {
        read: CC.length,
        written: zC.length
      }
    });
    let mF, LF, lF, eF = 0;

    function sF(CC, FC) {
      return LF = CC, lF = CC.exports, mF = FC, GF = null, pF = null, MF = null, iF = null, fF = null, UF = null, PF = null, lF.CKKP(), lF
    }
    async function jF(CC, FC) {
      if ("function" === typeof Response && CC instanceof Response) {
        if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(CC, FC)
        } catch (zC) {
          if (! function(CC) {
              switch (CC) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(CC.type) || "application/wasm" === CC.headers.get("Content-Type")) throw zC;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", zC)
        }
        const IC = await CC.arrayBuffer();
        return await WebAssembly.instantiate(IC, FC)
      } {
        const zC = await WebAssembly.instantiate(CC, FC);
        return zC instanceof WebAssembly.Instance ? {
          instance: zC,
          module: CC
        } : zC
      }
    }

    function KF(CC, FC) {
      if (void 0 !== lF) return lF;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC,
        memory: FC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const zC = TC(FC);
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return sF(new WebAssembly.Instance(CC, zC), CC)
    }
    async function YF(CC, FC) {
      if (void 0 !== lF) return lF;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC,
        memory: FC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const zC = TC(FC);
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: IC,
        module: wC
      } = await jF(await CC, zC);
      return sF(IC, wC)
    }

    function rF() {
      lF = void 0, LF = void 0, GF = null, pF = null, MF = null, iF = null, fF = null, UF = null, PF = null, HF = new Array(1024).fill(void 0), HF.push(void 0, null, !0, !1), RF = HF.length, eC++, KC = sC((CC => lF.tigG(CC, 1))), YC = sC((CC => lF.UESi(CC, 1))), rC = sC((CC => lF.MV4Y(CC, 1))), CF = sC((CC => lF.Y3ZE(CC.a, CC.b)))
    }
    const AF = {
      name: "bloxd_wasm_webgl1",
      url: () => new zC.U(zC(45988)),
      init: YF,
      bindings: IC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);