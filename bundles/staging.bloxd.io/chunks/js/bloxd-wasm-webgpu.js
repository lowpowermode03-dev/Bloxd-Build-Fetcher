export const id = 7;
export const ids = [7];
export const modules = {
  45171: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_webgpu_bg.c543be8a6e4ceb5ec3fb.wasm"
  },
  45162: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      bloxdWasmWebgpu: () => ze
    });
    var AI = {};
    eI.r(AI), eI.d(AI, {
      OH: () => XI,
      iR: () => aI,
      Renderer: () => KI,
      dH: () => pe,
      ve: () => SI,
      default: () => he,
      fY: () => fI,
      initSync: () => Be,
      we: () => GI,
      JR: () => uI,
      fR: () => yI,
      wT: () => TI,
      mT: () => HI,
      UT: () => vI,
      sT: () => cI,
      WT: () => JI,
      FT: () => BI,
      lT: () => hI,
      rR: () => pI,
      tH: () => zI,
      nT: () => dI,
      gR: () => CI,
      bR: () => wI,
      kR: () => mI,
      oR: () => UI,
      Aq: () => sI,
      mq: () => WI,
      Zq: () => FI,
      vY: () => lI,
      Yq: () => nI,
      bq: () => DI,
      oq: () => OI,
      rY: () => MI,
      DT: () => NI,
      OT: () => ZI,
      RP: () => jI
    });
    class XI {
      __destroy_into_raw() {
        this.__wbg_generation !== CL && mL("OH");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, UL.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== CL) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        ve.ZSea(II, 0)
      }
      static EY() {
        return ve.c5RN() >>> 0
      }
      Lk() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.g4Gd(this.__wbg_ptr)
      }
      Xk() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.ZhPg(this.__wbg_ptr) >>> 0
      }
      Gk(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.hqiS(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Nk(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.Ezod(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Zk() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.m3Mw(this.__wbg_ptr) >>> 0
      }
      Qk(II, LI, eI, AI, XI, aI, KI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.i5IH(this.__wbg_ptr, II, LI, eI, AI, XI, aI, KI)
      }
      Vk(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.hPMy(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Yk() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.EwBU(this.__wbg_ptr) >>> 0
      }
      Rk() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.BIV4(this.__wbg_ptr) >>> 0
      }
      W8() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.AcT5(this.__wbg_ptr) >>> 0
      }
      craft(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.OABe(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      I5(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.upyV(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      B5() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.FTZz(this.__wbg_ptr) >>> 0
      }
      Y5(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.BEat(this.__wbg_ptr, II) >>> 0
      }
      o5(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.hrJ0(this.__wbg_ptr, II, LI, eI, AI, XI, aI) >>> 0
      }
      G9() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.UA7u(this.__wbg_ptr) >>> 0
      }
      J9() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.LIff(this.__wbg_ptr) >>> 0
      }
      i9(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.ezQo(this.__wbg_ptr, II) >>> 0
      }
      I6(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.HX4m(this.__wbg_ptr, II) >>> 0
      }
      H6(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.QCFj(this.__wbg_ptr, II) >>> 0
      }
      w6(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.f4bf(this.__wbg_ptr, II) >>> 0
      }
      H0(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.L4Hl(this.__wbg_ptr, II) >>> 0
      }
      f4() {
        this.__wbg_generation !== CL && mL("OH");
        const II = ve.w7lm(this.__wbg_ptr);
        var LI = ZL(II[0], II[1]).slice();
        return ve.bwCF(II[0], 4 * II[1], 4), LI
      }
      frame(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.GQCb(this.__wbg_ptr, II, LI, eI, AI, XI, aI) >>> 0
      }
      O4(II) {
        this.__wbg_generation !== CL && mL("OH");
        return 0 !== ve.mwVo(this.__wbg_ptr, II)
      }
      RH() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.iFri(this.__wbg_ptr) >>> 0
      }
      q4(II, LI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.ZbB1(this.__wbg_ptr, II, LI) >>> 0
      }
      o4(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.Ox92(this.__wbg_ptr, II) >>> 0
      }
      Z2() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.Cc5b(this.__wbg_ptr) >>> 0
      }
      N7() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.tQPf(this.__wbg_ptr) >>> 0
      }
      lH() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.l7mQ(this.__wbg_ptr) >>> 0
      }
      R7(II, LI, eI, AI, XI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.zQ17(this.__wbg_ptr, II, LI, eI, AI, XI) >>> 0
      }
      K3(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.wSED(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      J3(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.XuH9(this.__wbg_ptr, II, LI, eI, AI) >>> 0
      }
      Y1(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.xIcp(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      L_(II, LI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.XlBV(this.__wbg_ptr, II, LI) >>> 0
      }
      e_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.DuUz(this.__wbg_ptr, II) >>> 0
      }
      dD() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.SS9S(this.__wbg_ptr) >>> 0
      }
      S_() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.nLdb(this.__wbg_ptr) >>> 0
      }
      jH() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.Jq3s(this.__wbg_ptr) >>> 0
      }
      f_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.FeUt(this.__wbg_ptr, II) >>> 0
      }
      y_() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.hLRV(this.__wbg_ptr) >>> 0
      }
      T_() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.Pdgl(this.__wbg_ptr) >>> 0
      }
      constructor(II, LI) {
        const eI = ve.SQmW(II, LI);
        return this.__wbg_ptr = eI, this.__wbg_generation = CL, UL.register(this, this.__wbg_ptr, this), this
      }
      J_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.W6yg(this.__wbg_ptr, II) >>> 0
      }
      av() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.dT7P(this.__wbg_ptr) >>> 0
      }
      B_(II, LI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.DRrJ(this.__wbg_ptr, II, LI) >>> 0
      }
      p_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.yCFz(this.__wbg_ptr, II) >>> 0
      }
      m_(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.KbN5(this.__wbg_ptr, II, LI, eI, AI) >>> 0
      }
      h_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.cv5C(this.__wbg_ptr, II) >>> 0
      }
      U_() {
        this.__wbg_generation !== CL && mL("OH"), ve.RxYt(this.__wbg_ptr)
      }
      F_() {
        this.__wbg_generation !== CL && mL("OH"), ve.qrfv(this.__wbg_ptr)
      }
      ZH(II, LI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.jU7s(this.__wbg_ptr, II, LI) >>> 0
      }
      l_(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.esgg(this.__wbg_ptr, II)
      }
      n_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.tcSJ(this.__wbg_ptr, II)
      }
      M_() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.EkgX(this.__wbg_ptr) >>> 0
      }
      xH() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.eukq(this.__wbg_ptr) >>> 0
      }
      Q_() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.DZAD(this.__wbg_ptr) >>> 0
      }
      K8(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.AcFv(this.__wbg_ptr, II) >>> 0
      }
      i_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.D80U(this.__wbg_ptr, II) >>> 0
      }
      E_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.EUBr(this.__wbg_ptr, II) >>> 0
      }
      x_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.veTY(this.__wbg_ptr, II) >>> 0
      }
      salvage(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.Belq(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Y_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.Nh9V(this.__wbg_ptr, II) >>> 0
      }
      r_() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.OfP3(this.__wbg_ptr) >>> 0
      }
      R_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.suR7(this.__wbg_ptr, II) >>> 0
      }
      VH(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.snG4(this.__wbg_ptr, II)
      }
      q_(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.I1Y9(this.__wbg_ptr, II)
      }
      P_(II) {
        this.__wbg_generation !== CL && mL("OH");
        return 0 !== ve.PsCC(this.__wbg_ptr, FL(II))
      }
      k_(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.gaXa(this.__wbg_ptr, II, LI, eI, AI) >>> 0
      }
      TY(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        const AI = Ke(II, ve.fsdH, ve.FdO4),
          XI = ce,
          aI = ee(LI, ve.fsdH),
          KI = ce,
          SI = Xe(eI, ve.fsdH),
          fI = ce;
        return 0 !== ve.qF1d(this.__wbg_ptr, AI, XI, aI, KI, SI, fI)
      }
      o_(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.PpsV(this.__wbg_ptr, II)
      }
      LII(II, LI) {
        this.__wbg_generation !== CL && mL("OH");
        return 0 !== ve.o2C3(this.__wbg_ptr, II, LI)
      }
      eII(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.QAc5(this.__wbg_ptr, II) >>> 0
      }
      QH(II, LI) {
        this.__wbg_generation !== CL && mL("OH"), ve.BnyX(this.__wbg_ptr, II, LI)
      }
      W4(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.ajl5(this.__wbg_ptr, FL(II))
      }
      AII(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.dWzL(this.__wbg_ptr, II)
      }
      XII(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.FIbw(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      aII(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.iB7a(this.__wbg_ptr, II) >>> 0
      }
      KII(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.LKuU(this.__wbg_ptr, II)
      }
      VY(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.UgUE(this.__wbg_ptr, II)
      }
      SII(II) {
        this.__wbg_generation !== CL && mL("OH"), lL(II, KI), II.__wbg_generation !== CL && mL("Renderer");
        var LI = II.__destroy_into_raw();
        ve.F6uW(this.__wbg_ptr, LI)
      }
      GII(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== CL && mL("OH");
        var KI = oL(II) ? 0 : Le(II, ve.fsdH),
          SI = ce;
        const fI = Ae(LI, ve.fsdH),
          GI = ce,
          uI = ae(eI, ve.fsdH),
          yI = ce,
          TI = ee(AI, ve.fsdH),
          HI = ce;
        return 0 !== ve.uYId(this.__wbg_ptr, KI, SI, fI, GI, uI, yI, TI, HI, XI, aI)
      }
      cD(II, LI) {
        this.__wbg_generation !== CL && mL("OH");
        return 0 !== ve.bokG(this.__wbg_ptr, II, LI)
      }
      uII(II) {
        this.__wbg_generation !== CL && mL("OH"), ve.l1GA(this.__wbg_ptr, !oL(II), oL(II) ? 0 : II)
      }
      yII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== CL && mL("OH");
        var aI = oL(XI) ? 0 : Ae(XI, ve.fsdH),
          KI = ce;
        ve.xv9H(this.__wbg_ptr, II, LI, eI, AI, aI, KI)
      }
      TII(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("OH");
        const XI = ae(II, ve.fsdH),
          aI = ce,
          KI = ee(LI, ve.fsdH),
          SI = ce,
          fI = ae(eI, ve.fsdH),
          GI = ce;
        return 0 !== ve.uSwO(this.__wbg_ptr, XI, aI, KI, SI, fI, GI, oL(AI) ? 0 : FL(AI))
      }
      HII(II) {
        this.__wbg_generation !== CL && mL("OH");
        const LI = Ke(II, ve.fsdH, ve.FdO4),
          eI = ce;
        return 0 !== ve.YS7h(this.__wbg_ptr, LI, eI)
      }
      vII() {
        this.__wbg_generation !== CL && mL("OH");
        const II = ve.r5XO(this.__wbg_ptr);
        return II === Number.MAX_SAFE_INTEGER ? void 0 : II
      }
      cII(II) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.js4W(this.__wbg_ptr, II) >>> 0
      }
      bY() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.UktL(this.__wbg_ptr) >>> 0
      }
      JII() {
        this.__wbg_generation !== CL && mL("OH");
        const II = ve.RdMj(this.__wbg_ptr);
        var LI = ZL(II[0], II[1]).slice();
        return ve.bwCF(II[0], 4 * II[1], 4), LI
      }
      BII() {
        this.__wbg_generation !== CL && mL("OH");
        const II = ve.v45o(this.__wbg_ptr);
        return 16777215 === II ? void 0 : 0 !== II
      }
      iH(II) {
        this.__wbg_generation !== CL && mL("OH");
        const LI = ve.oR0k(this.__wbg_ptr, II);
        var eI = OL(LI[0], LI[1]).slice();
        return ve.bwCF(LI[0], 8 * LI[1], 8), eI
      }
      hII() {
        this.__wbg_generation !== CL && mL("OH");
        const II = ve.kHZP(this.__wbg_ptr);
        var LI = ML(II[0], II[1]);
        return ve.bwCF(II[0], 4 * II[1], 4), LI
      }
      pII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== CL && mL("OH");
        return ve.VwTK(this.__wbg_ptr, II, LI, eI, AI, XI) >>> 0
      }
      zII() {
        this.__wbg_generation !== CL && mL("OH");
        const II = ve.ISGv(this.__wbg_ptr);
        var LI = ML(II[0], II[1]);
        return ve.bwCF(II[0], 4 * II[1], 4), LI
      }
      K4(II, LI, eI) {
        this.__wbg_generation !== CL && mL("OH");
        const AI = ee(II, ve.fsdH),
          XI = ce;
        ve.Rvlw(this.__wbg_ptr, AI, XI, LI, oL(eI) ? 16777215 : eI ? 1 : 0)
      }
      dII() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.rG2E(this.__wbg_ptr) >>> 0
      }
      CII() {
        this.__wbg_generation !== CL && mL("OH");
        return ve.AKZh(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (XI.prototype[Symbol.dispose] = XI.prototype.free);
    class aI {
      __destroy_into_raw() {
        this.__wbg_generation !== CL && mL("iR");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, sL.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== CL) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        ve.Uvmq(II, 0)
      }
      attach(II) {
        this.__wbg_generation !== CL && mL("iR"), lL(II, XI), II.__wbg_generation !== CL && mL("OH");
        return 0 !== ve.wULE(this.__wbg_ptr, II.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== CL && mL("iR");
        return 0 !== ve.QS1t(this.__wbg_ptr)
      }
      close(II) {
        this.__wbg_generation !== CL && mL("iR");
        const LI = ve.rwW5(this.__wbg_ptr, II);
        var eI = jL(LI[0], LI[1]).slice();
        return ve.bwCF(LI[0], 1 * LI[1], 1), eI
      }
      wII() {
        this.__wbg_generation !== CL && mL("iR");
        return ve.YUbP(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== CL && mL("iR"), ve.jgwt(this.__wbg_ptr)
      }
      mII(II) {
        this.__wbg_generation !== CL && mL("iR");
        return ve.Wh5J(this.__wbg_ptr, II)
      }
      UII() {
        this.__wbg_generation !== CL && mL("iR");
        return ve.HFbm(this.__wbg_ptr) >>> 0
      }
      sII() {
        this.__wbg_generation !== CL && mL("iR");
        return ve.Z9Er(this.__wbg_ptr) >>> 0
      }
      frame(II) {
        this.__wbg_generation !== CL && mL("iR");
        return ve.A89l(this.__wbg_ptr, II) >>> 0
      }
      FII(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("iR");
        const XI = Ae(AI, ve.fsdH),
          aI = ce;
        return ve.ADvB(this.__wbg_ptr, II, LI, eI, XI, aI)
      }
      lII() {
        this.__wbg_generation !== CL && mL("iR");
        return 0 !== ve.d2R8(this.__wbg_ptr)
      }
      nII(II, LI) {
        this.__wbg_generation !== CL && mL("iR");
        const eI = Ae(LI, ve.fsdH),
          AI = ce;
        ve.i3oh(this.__wbg_ptr, II, eI, AI)
      }
      constructor() {
        const II = ve.apfr();
        return this.__wbg_ptr = II, this.__wbg_generation = CL, sL.register(this, this.__wbg_ptr, this), this
      }
      open(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("iR");
        return 0 !== ve.EPFG(this.__wbg_ptr, II, LI, eI, AI)
      }
      orbit(II) {
        this.__wbg_generation !== CL && mL("iR");
        const LI = ve.TtcC(this.__wbg_ptr, II);
        var eI = OL(LI[0], LI[1]).slice();
        return ve.bwCF(LI[0], 8 * LI[1], 8), eI
      }
      WII() {
        this.__wbg_generation !== CL && mL("iR");
        const II = ve.mdaa(this.__wbg_ptr);
        var LI = ZL(II[0], II[1]).slice();
        return ve.bwCF(II[0], 4 * II[1], 4), LI
      }
      replay(II) {
        this.__wbg_generation !== CL && mL("iR");
        return ve.ZvZq(this.__wbg_ptr, II) >>> 0
      }
      resize(II, LI, eI) {
        this.__wbg_generation !== CL && mL("iR"), ve.Q2uj(this.__wbg_ptr, II, LI, eI)
      }
      DII(II) {
        this.__wbg_generation !== CL && mL("iR");
        const LI = Ae(II, ve.fsdH),
          eI = ce;
        return 0 !== ve.Jtnq(this.__wbg_ptr, LI, eI)
      }
      OII(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== CL && mL("iR");
        const KI = Xe(eI, ve.fsdH),
          SI = ce,
          fI = Ke(AI, ve.fsdH, ve.FdO4),
          GI = ce,
          uI = Ke(XI, ve.fsdH, ve.FdO4),
          yI = ce,
          TI = Xe(aI, ve.fsdH),
          HI = ce;
        ve.w2fx(this.__wbg_ptr, II, LI, KI, SI, fI, GI, uI, yI, TI, HI)
      }
      NII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== CL && mL("iR");
        const aI = Ke(LI, ve.fsdH, ve.FdO4),
          KI = ce;
        return ve.aUAK(this.__wbg_ptr, II, aI, KI, eI, AI, XI) >>> 0
      }
      ZII(II) {
        this.__wbg_generation !== CL && mL("iR"), ve.YlL4(this.__wbg_ptr, II)
      }
      jII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== CL && mL("iR");
        const aI = Ke(eI, ve.fsdH, ve.FdO4),
          KI = ce;
        return ve.S4AV(this.__wbg_ptr, II, LI, aI, KI, AI, XI) >>> 0
      }
      QII(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("iR");
        const XI = Ke(LI, ve.fsdH, ve.FdO4),
          aI = ce,
          KI = Ke(eI, ve.fsdH, ve.FdO4),
          SI = ce,
          fI = Ke(AI, ve.fsdH, ve.FdO4),
          GI = ce;
        ve.Cl27(this.__wbg_ptr, II, XI, aI, KI, SI, fI, GI)
      }
      iII(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("iR"), ve.YOAa(this.__wbg_ptr, II, LI, eI, AI)
      }
      EII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== CL && mL("iR");
        const aI = Ke(eI, ve.fsdH, ve.FdO4),
          KI = ce,
          SI = Ke(AI, ve.fsdH, ve.FdO4),
          fI = ce;
        return ve.hsIG(this.__wbg_ptr, II, LI, aI, KI, SI, fI, XI) >>> 0
      }
      MII(II, LI, eI, AI) {
        this.__wbg_generation !== CL && mL("iR");
        const XI = Ke(LI, ve.fsdH, ve.FdO4),
          aI = ce,
          KI = ee(eI, ve.fsdH),
          SI = ce;
        return ve.Uz4s(this.__wbg_ptr, II, XI, aI, KI, SI, AI) >>> 0
      }
      SII(II) {
        this.__wbg_generation !== CL && mL("iR"), lL(II, KI), II.__wbg_generation !== CL && mL("Renderer");
        var LI = II.__destroy_into_raw();
        return 0 !== ve.mxe6(this.__wbg_ptr, LI)
      }
      xII(II, LI, eI) {
        this.__wbg_generation !== CL && mL("iR");
        const AI = Xe(eI, ve.fsdH),
          XI = ce;
        ve.cHR7(this.__wbg_ptr, II, LI, AI, XI)
      }
      GII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== CL && mL("iR");
        var aI = oL(II) ? 0 : Le(II, ve.fsdH),
          KI = ce;
        const SI = Ae(LI, ve.fsdH),
          fI = ce,
          GI = ae(eI, ve.fsdH),
          uI = ce,
          yI = ee(AI, ve.fsdH),
          TI = ce;
        return 0 !== ve.HqQi(this.__wbg_ptr, aI, KI, SI, fI, GI, uI, yI, TI, XI)
      }
      cD(II, LI) {
        this.__wbg_generation !== CL && mL("iR");
        return 0 !== ve.UPXZ(this.__wbg_ptr, II, LI)
      }
      YII() {
        this.__wbg_generation !== CL && mL("iR");
        const II = ve.ArYx(this.__wbg_ptr);
        var LI = ZL(II[0], II[1]).slice();
        return ve.bwCF(II[0], 4 * II[1], 4), LI
      }
      rII(II) {
        this.__wbg_generation !== CL && mL("iR");
        const LI = ve.OQeo(this.__wbg_ptr, II);
        var eI = jL(LI[0], LI[1]).slice();
        return ve.bwCF(LI[0], 1 * LI[1], 1), eI
      }
      RII(II) {
        this.__wbg_generation !== CL && mL("iR");
        const LI = ve.KF1M(this.__wbg_ptr, II);
        var eI = ZL(LI[0], LI[1]).slice();
        return ve.bwCF(LI[0], 4 * LI[1], 4), eI
      }
      turn(II, LI) {
        this.__wbg_generation !== CL && mL("iR"), ve.QAVq(this.__wbg_ptr, II, LI)
      }
    }
    Symbol.dispose && (aI.prototype[Symbol.dispose] = aI.prototype.free);
    class KI {
      static __wrap(II) {
        const LI = Object.create(KI.prototype);
        return LI.__wbg_ptr = II, LI.__wbg_generation = CL, WL.register(LI, LI.__wbg_ptr, LI), LI
      }
      __destroy_into_raw() {
        this.__wbg_generation !== CL && mL("Renderer");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, WL.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== CL) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        ve.x1Ga(II, 0)
      }
    }

    function SI(II, LI) {
      const eI = Ke(II, ve.fsdH, ve.FdO4),
        AI = ce,
        XI = ve.v2Hm(eI, AI, LI);
      if (XI[1]) throw Se(XI[0])
    }

    function fI() {
      return 0 !== ve.KxKK()
    }

    function GI() {
      ve.TFH9()
    }

    function uI(II) {
      return ve.dqhl(II)
    }

    function yI() {
      return ve.aNCP()
    }

    function TI() {
      return ve.nEd1() >>> 0
    }

    function HI(II) {
      return 0 !== ve.plfl(II)
    }

    function vI(II) {
      return 0 !== ve.vuz7(II)
    }

    function cI(II) {
      ve.R2cN(II)
    }

    function JI() {
      return ve.WYoA() >>> 0
    }

    function BI() {
      return ve.mI08() >>> 0
    }

    function hI() {
      return 0 !== ve.QZ4B()
    }

    function pI(II) {
      ve.zkJc(oL(II) ? 0 : FL(II))
    }

    function zI(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI, hI) {
      return Se(ve.htRK(FL(II), LI, FL(eI), AI, XI, aI, KI, oL(SI) ? 16777215 : SI ? 1 : 0, fI, oL(GI) ? Number.MAX_SAFE_INTEGER : GI >>> 0, uI, yI, oL(TI) ? Number.MAX_SAFE_INTEGER : TI >>> 0, oL(HI) ? Number.MAX_SAFE_INTEGER : HI >>> 0, oL(vI) ? 16777215 : vI ? 1 : 0, oL(cI) ? 16777215 : cI ? 1 : 0, oL(JI) ? 16777215 : JI ? 1 : 0, oL(BI) ? 16777215 : BI ? 1 : 0, oL(hI) ? 16777215 : hI ? 1 : 0))
    }

    function dI() {
      return ve.aI9d() >>> 0
    }

    function CI(II, LI) {
      ve.wrWq(II, FL(LI))
    }

    function wI(II, LI) {
      ve.RUfZ(II, FL(LI))
    }

    function mI(II, LI) {
      ve.SUiT(II, FL(LI))
    }

    function UI(II) {
      ve.h2k0(II)
    }

    function sI(II) {
      ve.qaxS(II)
    }

    function WI(II) {
      const LI = Ae(II, ve.fsdH),
        eI = ce;
      return 0 !== ve.Oazw(LI, eI)
    }

    function FI(II) {
      ve.AEwS(II)
    }

    function lI(II) {
      var LI = oL(II) ? 0 : Ae(II, ve.fsdH),
        eI = ce;
      const AI = ve.v5P4(LI, eI);
      let XI;
      return 0 !== AI[0] && (XI = ML(AI[0], AI[1]), ve.bwCF(AI[0], 4 * AI[1], 4)), XI
    }

    function nI(II) {
      ve.of8J(II)
    }

    function DI() {
      const II = ve.pXTs();
      let LI;
      return 0 !== II[0] && (LI = xL(II[0], II[1]), ve.bwCF(II[0], 1 * II[1], 1)), LI
    }

    function OI() {
      const II = ve.aSqE();
      let LI;
      return 0 !== II[0] && (LI = xL(II[0], II[1]), ve.bwCF(II[0], 1 * II[1], 1)), LI
    }

    function MI(II, LI) {
      const eI = ve.QtPL(II, LI);
      let AI;
      return 0 !== eI[0] && (AI = xL(eI[0], eI[1]), ve.bwCF(eI[0], 1 * eI[1], 1)), AI
    }

    function NI() {
      let II, LI;
      try {
        const eI = ve.hzLK();
        return II = eI[0], LI = eI[1], xL(eI[0], eI[1])
      } finally {
        ve.bwCF(II, LI, 1)
      }
    }

    function ZI(II) {
      ve.V9m1(FL(II))
    }

    function jI() {
      return 0 !== ve.PCeY()
    }

    function QI(II) {
      const LI = {
        __proto__: null,
        LF3Z: function(II, LI) {
          return FL(Error(xL(II, LI)))
        },
        oQVh: function(II) {
          return FL(gL(II).Window)
        },
        My5R: function(II) {
          return FL(gL(II).WorkerGlobalScope)
        },
        t0Vh: function(II, LI) {
          const eI = Ke(DL(gL(LI)), ve.fsdH, ve.FdO4),
            AI = ce;
          iL().setInt32(II + 4, AI, !0), iL().setInt32(II + 0, eI, !0)
        },
        zlpX: function(II) {
          return "function" === typeof gL(II)
        },
        AQQG: function(II) {
          return null === gL(II)
        },
        YPFy: function(II) {
          const LI = gL(II);
          return "object" === typeof LI && null !== LI
        },
        QHOT: function(II) {
          return "string" === typeof gL(II)
        },
        S2AS: function(II) {
          return void 0 === gL(II)
        },
        hg06: function(II, LI) {
          const eI = gL(LI),
            AI = "number" === typeof eI ? eI : void 0;
          iL().setFloat64(II + 8, oL(AI) ? 0 : AI, !0), iL().setInt32(II + 0, !oL(AI), !0)
        },
        HQ7M: function(II) {
          throw Se(II)
        },
        reKw: function(II, LI) {
          const eI = gL(LI),
            AI = "string" === typeof eI ? eI : void 0;
          var XI = oL(AI) ? 0 : Ke(AI, ve.fsdH, ve.FdO4),
            aI = ce;
          iL().setInt32(II + 4, aI, !0), iL().setInt32(II + 0, XI, !0)
        },
        TcCk: function(II, LI) {
          throw new Error(xL(II, LI))
        },
        fjBO: function(II) {
          gL(II)._wbg_cb_unref()
        },
        FPEl: function(II, LI) {
          return FL(gL(II).beginComputePass(gL(LI)))
        },
        azrx: function() {
          return PL((function(II, LI) {
            return FL(gL(II).beginRenderPass(gL(LI)))
          }), arguments)
        },
        CINI: function() {
          return PL((function(II, LI, eI, AI, XI, aI) {
            return FL(gL(II).call(gL(LI), gL(eI), gL(AI), gL(XI), gL(aI)))
          }), arguments)
        },
        lSLH: function() {
          return PL((function(II, LI, eI) {
            return FL(gL(II).call(gL(LI), gL(eI)))
          }), arguments)
        },
        Jqdc: function(II) {
          gL(II).call()
        },
        OqoD: function() {
          return PL((function(II, LI) {
            return FL(gL(II).call(gL(LI)))
          }), arguments)
        },
        hlIF: function(II) {
          gL(II).close()
        },
        qw5o: function() {
          return PL((function(II, LI) {
            gL(II).configure(gL(LI))
          }), arguments)
        },
        XfWz: function() {
          return PL((function(II, LI, eI, AI, XI, aI) {
            gL(II).copyBufferToBuffer(gL(LI), eI, gL(AI), XI, aI)
          }), arguments)
        },
        U762: function() {
          return PL((function(II, LI, eI, AI) {
            gL(II).copyExternalImageToTexture(gL(LI), gL(eI), gL(AI))
          }), arguments)
        },
        GzVJ: function() {
          return PL((function(II, LI, eI, AI) {
            gL(II).copyTextureToTexture(gL(LI), gL(eI), gL(AI))
          }), arguments)
        },
        l8c7: function() {
          return PL((function(II, LI) {
            return FL(gL(II).createBindGroupLayout(gL(LI)))
          }), arguments)
        },
        dtNL: function(II, LI) {
          return FL(gL(II).createBindGroup(gL(LI)))
        },
        bMOL: function() {
          return PL((function(II, LI) {
            return FL(gL(II).createBuffer(gL(LI)))
          }), arguments)
        },
        UX7L: function(II, LI) {
          return FL(gL(II).createCommandEncoder(gL(LI)))
        },
        J2Rj: function(II, LI) {
          return FL(gL(II).createComputePipeline(gL(LI)))
        },
        RxjW: function() {
          return PL((function(II, LI, eI) {
            return FL(gL(II).createElement(xL(LI, eI)))
          }), arguments)
        },
        avDf: function(II, LI) {
          return FL(gL(II).createPipelineLayout(gL(LI)))
        },
        sgxx: function() {
          return PL((function(II, LI) {
            return FL(gL(II).createQuerySet(gL(LI)))
          }), arguments)
        },
        Faq0: function() {
          return PL((function(II, LI) {
            return FL(gL(II).createRenderBundleEncoder(gL(LI)))
          }), arguments)
        },
        QJcj: function() {
          return PL((function(II, LI) {
            return FL(gL(II).createRenderPipeline(gL(LI)))
          }), arguments)
        },
        H5FL: function(II, LI) {
          return FL(gL(II).createSampler(gL(LI)))
        },
        NW8C: function(II, LI) {
          return FL(gL(II).createShaderModule(gL(LI)))
        },
        cjlY: function() {
          return PL((function(II, LI) {
            return FL(gL(II).createTexture(gL(LI)))
          }), arguments)
        },
        NpnE: function() {
          return PL((function(II, LI) {
            return FL(gL(II).createView(gL(LI)))
          }), arguments)
        },
        PjSx: function() {
          return PL((function(II, LI) {
            return Reflect.deleteProperty(gL(II), gL(LI))
          }), arguments)
        },
        gEGQ: function(II, LI) {
          const eI = Ke(gL(LI).description, ve.fsdH, ve.FdO4),
            AI = ce;
          iL().setInt32(II + 4, AI, !0), iL().setInt32(II + 0, eI, !0)
        },
        ml4S: function(II) {
          gL(II).destroy()
        },
        XJkk: function(II) {
          gL(II).destroy()
        },
        lTJK: function(II, LI, eI, AI) {
          gL(II).dispatchWorkgroups(LI >>> 0, eI >>> 0, AI >>> 0)
        },
        BRON: function(II) {
          const LI = gL(II).document;
          return oL(LI) ? 0 : FL(LI)
        },
        kUca: function(II, LI, eI) {
          gL(II).drawIndexedIndirect(gL(LI), eI)
        },
        pVcO: function(II, LI, eI, AI, XI, aI) {
          gL(II).drawIndexed(LI >>> 0, eI >>> 0, AI >>> 0, XI, aI >>> 0)
        },
        MQOL: function(II, LI, eI, AI, XI) {
          gL(II).draw(LI >>> 0, eI >>> 0, AI >>> 0, XI >>> 0)
        },
        sUGE: function(II) {
          gL(II).end()
        },
        u9YZ: function(II) {
          gL(II).end()
        },
        wvjd: function(II, LI) {
          console.error(xL(II, LI))
        },
        dvEV: function(II, LI, eI) {
          gL(II).executeBundles(NL(LI, eI))
        },
        twu0: function(II) {
          return FL(gL(II).features)
        },
        esug: function(II) {
          return FL(gL(II).features)
        },
        E1mI: function(II) {
          return FL(gL(II).finish())
        },
        OMe9: function(II) {
          return FL(gL(II).finish())
        },
        SXd2: function(II, LI) {
          return FL(gL(II).finish(gL(LI)))
        },
        hXcQ: function() {
          return PL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
            return gL(II).gameCall(LI >>> 0, eI, AI, XI, aI, KI, SI, fI, GI)
          }), arguments)
        },
        QwcA: function() {
          return PL((function(II, LI, eI, AI) {
            const XI = gL(II).getContext(xL(LI, eI), gL(AI));
            return oL(XI) ? 0 : FL(XI)
          }), arguments)
        },
        Kohu: function() {
          return PL((function(II, LI, eI, AI) {
            const XI = gL(II).getContext(xL(LI, eI), gL(AI));
            return oL(XI) ? 0 : FL(XI)
          }), arguments)
        },
        Od2X: function() {
          return PL((function(II, LI, eI) {
            const AI = gL(II).getContext(xL(LI, eI));
            return oL(AI) ? 0 : FL(AI)
          }), arguments)
        },
        jdQL: function() {
          return PL((function(II, LI, eI) {
            const AI = gL(II).getContext(xL(LI, eI));
            return oL(AI) ? 0 : FL(AI)
          }), arguments)
        },
        jyAM: function() {
          return PL((function(II) {
            return FL(gL(II).getCurrentTexture())
          }), arguments)
        },
        dqhM: function() {
          return PL((function(II, LI, eI, AI) {
            const XI = gL(LI).getItem(xL(eI, AI));
            var aI = oL(XI) ? 0 : Ke(XI, ve.fsdH, ve.FdO4),
              KI = ce;
            iL().setInt32(II + 4, KI, !0), iL().setInt32(II + 0, aI, !0)
          }), arguments)
        },
        gQ6E: function() {
          return PL((function(II, LI, eI) {
            return FL(gL(II).getMappedRange(LI, eI))
          }), arguments)
        },
        b3dk: function(II) {
          const LI = gL(II).getPreferredCanvasFormat();
          return (BL.indexOf(LI) + 1 || 102) - 1
        },
        xpl1: function() {
          return PL((function(II, LI) {
            return FL(Reflect.get(gL(II), gL(LI)))
          }), arguments)
        },
        o19a: function(II, LI) {
          return FL(gL(II)[LI >>> 0])
        },
        qX7i: function(II, LI, eI, AI) {
          const XI = gL(LI).get(xL(eI, AI));
          var aI = oL(XI) ? 0 : Ke(XI, ve.fsdH, ve.FdO4),
            KI = ce;
          iL().setInt32(II + 4, KI, !0), iL().setInt32(II + 0, aI, !0)
        },
        ygMJ: function(II) {
          return FL(gL(II).gpu)
        },
        EOsz: function() {
          return PL((function(II, LI) {
            return Reflect.has(gL(II), gL(LI))
          }), arguments)
        },
        pTpw: function(II, LI, eI) {
          return gL(II).has(xL(LI, eI))
        },
        ODcA: function(II) {
          return gL(II).height
        },
        yzW2: function(II) {
          console.info(gL(II))
        },
        vbYA: function(II) {
          return FL(gL(II).info)
        },
        szRt: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof Error
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        gc85: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof GPUOutOfMemoryError
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        G2ZX: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof GPUValidationError
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        niLy: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof HTMLCanvasElement
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        UzFz: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof ImageBitmap
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        IHwf: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof OffscreenCanvas
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        DObo: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof Performance
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        jFxw: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof Promise
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        pEWr: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof TypeError
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        QNtc: function(II) {
          let LI;
          try {
            LI = gL(II) instanceof Window
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        mjdN: function(II) {
          return Array.isArray(gL(II))
        },
        Jwpj: function(II) {
          return gL(II).isFallbackAdapter
        },
        B5am: function(II, LI) {
          const eI = Ke(gL(LI).label, ve.fsdH, ve.FdO4),
            AI = ce;
          iL().setInt32(II + 4, AI, !0), iL().setInt32(II + 0, eI, !0)
        },
        wuMk: function(II) {
          return gL(II).length
        },
        XbLG: function(II) {
          return FL(gL(II).limits)
        },
        yYVw: function(II) {
          return FL(gL(II).limits)
        },
        YUof: function() {
          return PL((function(II) {
            const LI = gL(II).localStorage;
            return oL(LI) ? 0 : FL(LI)
          }), arguments)
        },
        lF2n: function(II) {
          return FL(gL(II).location)
        },
        ktGQ: function(II) {
          return FL(gL(II).lost)
        },
        lj4T: function(II, LI, eI, AI) {
          return FL(gL(II).mapAsync(LI >>> 0, eI, AI))
        },
        KaRV: function(II) {
          return gL(II).maxBindGroupsPlusVertexBuffers
        },
        tPwr: function(II) {
          return gL(II).maxBindGroups
        },
        G5ov: function(II) {
          return gL(II).maxBindingsPerBindGroup
        },
        F0f3: function(II) {
          return gL(II).maxBufferSize
        },
        affq: function(II) {
          return gL(II).maxColorAttachmentBytesPerSample
        },
        vOUp: function(II) {
          return gL(II).maxColorAttachments
        },
        Mu4j: function(II) {
          return gL(II).maxComputeInvocationsPerWorkgroup
        },
        DraK: function(II) {
          return gL(II).maxComputeWorkgroupSizeX
        },
        OWop: function(II) {
          return gL(II).maxComputeWorkgroupSizeY
        },
        mzKV: function(II) {
          return gL(II).maxComputeWorkgroupSizeZ
        },
        SmgH: function(II) {
          return gL(II).maxComputeWorkgroupStorageSize
        },
        P7XQ: function(II) {
          return gL(II).maxComputeWorkgroupsPerDimension
        },
        z7Oa: function(II) {
          return gL(II).maxDynamicStorageBuffersPerPipelineLayout
        },
        a7Je: function(II) {
          return gL(II).maxDynamicUniformBuffersPerPipelineLayout
        },
        Bnzr: function(II) {
          return gL(II).maxInterStageShaderVariables
        },
        XQgN: function(II) {
          return gL(II).maxSampledTexturesPerShaderStage
        },
        uyNE: function(II) {
          return gL(II).maxSamplersPerShaderStage
        },
        CwA7: function(II) {
          return gL(II).maxStorageBufferBindingSize
        },
        fm2T: function(II) {
          return gL(II).maxStorageBuffersPerShaderStage
        },
        msCE: function(II) {
          return gL(II).maxStorageTexturesPerShaderStage
        },
        OroA: function(II) {
          return gL(II).maxTextureArrayLayers
        },
        X9Zl: function(II) {
          return gL(II).maxTextureDimension1D
        },
        PeU4: function(II) {
          return gL(II).maxTextureDimension2D
        },
        FUrY: function(II) {
          return gL(II).maxTextureDimension3D
        },
        CEiR: function(II) {
          return gL(II).maxUniformBufferBindingSize
        },
        DfxV: function(II) {
          return gL(II).maxUniformBuffersPerShaderStage
        },
        eLGl: function(II) {
          return gL(II).maxVertexAttributes
        },
        DeRI: function(II) {
          return gL(II).maxVertexBufferArrayStride
        },
        HW6w: function(II) {
          return gL(II).maxVertexBuffers
        },
        oYpJ: function(II, LI) {
          const eI = Ke(gL(LI).message, ve.fsdH, ve.FdO4),
            AI = ce;
          iL().setInt32(II + 4, AI, !0), iL().setInt32(II + 0, eI, !0)
        },
        X4Cd: function(II) {
          return FL(gL(II).message)
        },
        hCiC: function(II, LI) {
          const eI = Ke(gL(LI).message, ve.fsdH, ve.FdO4),
            AI = ce;
          iL().setInt32(II + 4, AI, !0), iL().setInt32(II + 0, eI, !0)
        },
        ErnS: function(II) {
          return gL(II).minStorageBufferOffsetAlignment
        },
        JGwD: function(II) {
          return gL(II).minUniformBufferOffsetAlignment
        },
        riqo: function(II) {
          return FL(gL(II).name)
        },
        YjNY: function(II) {
          return FL(gL(II).navigator)
        },
        zW6o: function(II) {
          return FL(gL(II).navigator)
        },
        ePHw: function(II, LI) {
          return FL(new Error(xL(II, LI)))
        },
        Q7fj: function() {
          return FL(new Object)
        },
        H4dP: function() {
          return PL((function(II, LI) {
            return FL(new OffscreenCanvas(II >>> 0, LI >>> 0))
          }), arguments)
        },
        yZgs: function() {
          return FL(new Array)
        },
        JzZl: function(II, LI) {
          return FL(new Uint8Array(jL(II, LI)))
        },
        QWOD: function() {
          return FL(new Object)
        },
        skoC: function(II, LI) {
          try {
            var eI = {
              a: II,
              b: LI
            };
            const AI = new Promise(((II, LI) => {
              const AI = eI.a;
              eI.a = 0;
              try {
                return function(II, LI, eI, AI) {
                  ve.YTGe(II, LI, FL(eI), FL(AI))
                }(AI, eI.b, II, LI)
              } finally {
                eI.a = AI
              }
            }));
            return FL(AI)
          } finally {
            eI.a = 0
          }
        },
        getP: function(II, LI, eI) {
          return FL(new Uint8Array(gL(II), LI >>> 0, eI >>> 0))
        },
        lOTU: function() {
          return PL((function(II, LI) {
            return FL(new URLSearchParams(xL(II, LI)))
          }), arguments)
        },
        spEh: function() {
          return performance.now()
        },
        TvR8: function(II) {
          return Performance.prototype.now.call(gL(II))
        },
        I6Xx: function() {
          return Date.now()
        },
        EipQ: function() {
          return Date.now()
        },
        HlHO: function(II) {
          return FL(gL(II).onSubmittedWorkDone())
        },
        XvhD: function(II) {
          return FL(gL(II).popErrorScope())
        },
        gXv2: function(II) {
          return FL(gL(II).popErrorScope())
        },
        uLwo: function(II, LI, eI, AI) {
          return gL(II).probe(LI >>> 0, eI >>> 0, AI >>> 0)
        },
        S3Ht: function(II, LI, eI) {
          Uint8Array.prototype.set.call(jL(II, LI), gL(eI))
        },
        zb3L: function(II, LI, eI) {
          gL(II).pushErrorScope(xL(LI, eI))
        },
        prhp: function(II, LI) {
          gL(II).pushErrorScope(eL[LI])
        },
        Cs9j: function(II, LI) {
          return gL(II).push(gL(LI))
        },
        FQ1u: function(II) {
          return FL(gL(II).queueMicrotask)
        },
        Cj3i: function(II) {
          queueMicrotask(gL(II))
        },
        x6YM: function(II) {
          return FL(gL(II).queue)
        },
        QqlZ: function(II) {
          const LI = gL(II).reason;
          return (LL.indexOf(LI) + 1 || 3) - 1
        },
        n0vd: function(II) {
          return FL(Promise.reject(gL(II)))
        },
        LQQF: function(II) {
          return FL(KI.__wrap(II))
        },
        bONs: function(II, LI) {
          return FL(gL(II).requestAdapter(gL(LI)))
        },
        kUZW: function(II) {
          return FL(gL(II).requestAdapter())
        },
        nPyL: function(II, LI) {
          return FL(gL(II).requestDevice(gL(LI)))
        },
        yGC3: function(II, LI, eI, AI, XI, aI) {
          gL(II).resolveQuerySet(gL(LI), eI >>> 0, AI >>> 0, gL(XI), aI >>> 0)
        },
        fZgu: function(II) {
          return FL(Promise.resolve(gL(II)))
        },
        hpBP: function() {
          return PL((function(II, LI) {
            const eI = Ke(gL(LI).search, ve.fsdH, ve.FdO4),
              AI = ce;
            iL().setInt32(II + 4, AI, !0), iL().setInt32(II + 0, eI, !0)
          }), arguments)
        },
        sDPN: function() {
          return PL((function(II, LI, eI, AI, XI, aI, KI) {
            gL(II).setBindGroup(LI >>> 0, gL(eI), ZL(AI, XI), aI, KI >>> 0)
          }), arguments)
        },
        HTEI: function(II, LI, eI) {
          gL(II).setBindGroup(LI >>> 0, gL(eI))
        },
        C9cX: function(II, LI, eI) {
          gL(II).setBindGroup(LI >>> 0, gL(eI))
        },
        D61S: function() {
          return PL((function(II, LI, eI, AI, XI, aI, KI) {
            gL(II).setBindGroup(LI >>> 0, gL(eI), ZL(AI, XI), aI, KI >>> 0)
          }), arguments)
        },
        F9Ff: function(II, LI, eI) {
          gL(II).setBindGroup(LI >>> 0, gL(eI))
        },
        xXxf: function(II, LI, eI, AI, XI) {
          gL(II).setIndexBuffer(gL(LI), aL[eI], AI, XI)
        },
        ZF88: function(II, LI, eI, AI, XI) {
          gL(II).setIndexBuffer(gL(LI), aL[eI], AI, XI)
        },
        h8uL: function(II, LI) {
          gL(II).setPipeline(gL(LI))
        },
        NDSS: function(II, LI) {
          gL(II).setPipeline(gL(LI))
        },
        ZmSl: function(II, LI) {
          gL(II).setPipeline(gL(LI))
        },
        SIAU: function(II, LI, eI, AI, XI) {
          gL(II).setScissorRect(LI >>> 0, eI >>> 0, AI >>> 0, XI >>> 0)
        },
        NyvB: function(II, LI, eI, AI, XI) {
          gL(II).setVertexBuffer(LI >>> 0, gL(eI), AI, XI)
        },
        Ol1E: function(II, LI, eI, AI, XI) {
          gL(II).setVertexBuffer(LI >>> 0, gL(eI), AI, XI)
        },
        UkmR: function(II, LI, eI, AI, XI, aI, KI) {
          gL(II).setViewport(LI, eI, AI, XI, aI, KI)
        },
        nDil: function() {
          return PL((function(II, LI, eI) {
            return Reflect.set(gL(II), gL(LI), gL(eI))
          }), arguments)
        },
        tBSS: function(II, LI, eI) {
          gL(II).set(gL(LI), eI >>> 0)
        },
        coaP: function(II, LI) {
          gL(II).a = LI
        },
        RqP2: function(II, LI) {
          gL(II).access = HL[LI]
        },
        MF9J: function(II, LI) {
          gL(II).addressModeU = RI[LI]
        },
        peJ3: function(II, LI) {
          gL(II).addressModeV = RI[LI]
        },
        VEwb: function(II, LI) {
          gL(II).addressModeW = RI[LI]
        },
        VwIc: function(II, LI) {
          gL(II).alpha = gL(LI)
        },
        IQDm: function(II, LI) {
          gL(II).alphaMode = bI[LI]
        },
        F3c2: function(II, LI) {
          gL(II).alphaToCoverageEnabled = 0 !== LI
        },
        GgmX: function(II, LI) {
          gL(II).arrayLayerCount = LI >>> 0
        },
        DpVy: function(II, LI) {
          gL(II).arrayStride = LI
        },
        ikxw: function(II, LI) {
          gL(II).aspect = cL[LI]
        },
        zVhE: function(II, LI) {
          gL(II).aspect = cL[LI]
        },
        noep: function(II, LI, eI) {
          gL(II).attributes = NL(LI, eI)
        },
        jjyW: function(II, LI) {
          gL(II).b = LI
        },
        gsTj: function(II, LI) {
          gL(II).baseArrayLayer = LI >>> 0
        },
        zBXn: function(II, LI) {
          gL(II).baseMipLevel = LI >>> 0
        },
        cOwQ: function(II, LI) {
          gL(II).beginningOfPassWriteIndex = LI >>> 0
        },
        kbK1: function(II, LI) {
          gL(II).beginningOfPassWriteIndex = LI >>> 0
        },
        G9fu: function(II, LI, eI) {
          gL(II).bindGroupLayouts = NL(LI, eI)
        },
        KifI: function(II, LI) {
          gL(II).binding = LI >>> 0
        },
        hz36: function(II, LI) {
          gL(II).binding = LI >>> 0
        },
        x4eh: function(II, LI) {
          gL(II).blend = gL(LI)
        },
        l4Rq: function(II, LI) {
          gL(II).buffer = gL(LI)
        },
        RrHC: function(II, LI) {
          gL(II).buffer = gL(LI)
        },
        bXL9: function(II, LI, eI) {
          gL(II).buffers = NL(LI, eI)
        },
        ngex: function(II, LI) {
          gL(II).bytesPerRow = LI >>> 0
        },
        Fxr2: function(II, LI) {
          gL(II).clearValue = gL(LI)
        },
        RBZN: function(II, LI, eI) {
          gL(II).code = xL(LI, eI)
        },
        QeaE: function(II, LI) {
          gL(II).color = gL(LI)
        },
        SCQY: function(II, LI, eI) {
          gL(II).colorAttachments = NL(LI, eI)
        },
        Kwmj: function(II, LI, eI) {
          gL(II).colorFormats = NL(LI, eI)
        },
        cMg1: function(II, LI) {
          gL(II).compare = oI[LI]
        },
        rl4p: function(II, LI) {
          gL(II).compute = gL(LI)
        },
        l3F2: function(II, LI) {
          gL(II).count = LI >>> 0
        },
        Hr0h: function(II, LI) {
          gL(II).count = LI >>> 0
        },
        L0zo: function(II, LI) {
          gL(II).cullMode = IL[LI]
        },
        rhWj: function(II, LI) {
          gL(II).depthBias = LI
        },
        SGbm: function(II, LI) {
          gL(II).depthBiasClamp = LI
        },
        MGUS: function(II, LI) {
          gL(II).depthBiasSlopeScale = LI
        },
        XWUk: function(II, LI) {
          gL(II).depthClearValue = LI
        },
        DPZk: function(II, LI) {
          gL(II).depthCompare = oI[LI]
        },
        drOg: function(II, LI) {
          gL(II).depthFailOp = TL[LI]
        },
        LHgp: function(II, LI) {
          gL(II).depthLoadOp = KL[LI]
        },
        XGZ2: function(II, LI) {
          gL(II).depthOrArrayLayers = LI >>> 0
        },
        lKPH: function(II, LI) {
          gL(II).depthReadOnly = 0 !== LI
        },
        S8Jn: function(II, LI) {
          gL(II).depthReadOnly = 0 !== LI
        },
        sf5Y: function(II, LI) {
          gL(II).depthStencilAttachment = gL(LI)
        },
        X0Q0: function(II, LI) {
          gL(II).depthStencil = gL(LI)
        },
        s32T: function(II, LI) {
          gL(II).depthStencilFormat = BL[LI]
        },
        fiCi: function(II, LI) {
          gL(II).depthStoreOp = vL[LI]
        },
        bjiI: function(II, LI) {
          gL(II).depthWriteEnabled = 0 !== LI
        },
        PVDE: function(II, LI) {
          gL(II).device = gL(LI)
        },
        D01P: function(II, LI) {
          gL(II).dimension = JL[LI]
        },
        UowX: function(II, LI) {
          gL(II).dimension = pL[LI]
        },
        YGAi: function(II, LI) {
          gL(II).dstFactor = tI[LI]
        },
        QHqZ: function(II, LI) {
          gL(II).endOfPassWriteIndex = LI >>> 0
        },
        xTpx: function(II, LI) {
          gL(II).endOfPassWriteIndex = LI >>> 0
        },
        RGSx: function(II, LI, eI) {
          gL(II).entries = NL(LI, eI)
        },
        sKzH: function(II, LI, eI) {
          gL(II).entries = NL(LI, eI)
        },
        qRZn: function(II, LI, eI) {
          gL(II).entryPoint = xL(LI, eI)
        },
        i0Ef: function(II, LI, eI) {
          gL(II).entryPoint = xL(LI, eI)
        },
        E7XZ: function(II, LI, eI) {
          gL(II).entryPoint = xL(LI, eI)
        },
        awoZ: function(II, LI) {
          gL(II).externalTexture = gL(LI)
        },
        DoOi: function(II, LI) {
          gL(II).failOp = TL[LI]
        },
        ioHz: function(II, LI, eI) {
          gL(II).featureLevel = xL(LI, eI)
        },
        UE9R: function(II, LI) {
          gL(II).format = BL[LI]
        },
        Eahk: function(II, LI) {
          gL(II).format = BL[LI]
        },
        lVXX: function(II, LI) {
          gL(II).format = zL[LI]
        },
        Kipa: function(II, LI) {
          gL(II).format = BL[LI]
        },
        u4Lp: function(II, LI) {
          gL(II).format = BL[LI]
        },
        XhpS: function(II, LI) {
          gL(II).format = BL[LI]
        },
        PHbi: function(II, LI) {
          gL(II).format = BL[LI]
        },
        PR4Y: function(II, LI) {
          gL(II).fragment = gL(LI)
        },
        X3Tx: function(II, LI) {
          gL(II).frontFace = XL[LI]
        },
        tQHt: function(II, LI) {
          gL(II).g = LI
        },
        dDGN: function(II, LI) {
          gL(II).hasDynamicOffset = 0 !== LI
        },
        Mr3F: function(II, LI) {
          gL(II).height = LI >>> 0
        },
        jzrW: function(II, LI) {
          gL(II).height = LI >>> 0
        },
        pA0u: function(II, LI) {
          gL(II).height = LI >>> 0
        },
        qFbu: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        vXY9: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        UHfp: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        FW8r: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        G2HV: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        Sqgk: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        fD0b: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        uLLQ: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        ZUqe: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        S6Gl: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        D23h: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        wgIS: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        m6j5: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        Uci6: function(II, LI, eI) {
          gL(II).label = xL(LI, eI)
        },
        SMYN: function(II, LI) {
          gL(II).layout = gL(LI)
        },
        Gkrv: function(II, LI) {
          gL(II).layout = gL(LI)
        },
        rC4m: function(II, LI) {
          gL(II).layout = gL(LI)
        },
        qZ16: function(II, LI) {
          gL(II).layout = qI[LI]
        },
        BbqI: function(II, LI) {
          gL(II).layout = qI[LI]
        },
        A9SY: function(II, LI) {
          gL(II).loadOp = KL[LI]
        },
        qBi4: function(II, LI) {
          gL(II).lodMaxClamp = LI
        },
        AaNy: function(II, LI) {
          gL(II).lodMinClamp = LI
        },
        sYsh: function(II, LI) {
          gL(II).magFilter = AL[LI]
        },
        yCmG: function(II, LI) {
          gL(II).mappedAtCreation = 0 !== LI
        },
        KlCX: function(II, LI) {
          gL(II).mask = LI >>> 0
        },
        CYM2: function(II, LI) {
          gL(II).maxAnisotropy = LI
        },
        zi1G: function(II, LI) {
          gL(II).minBindingSize = LI
        },
        hbzf: function(II, LI) {
          gL(II).minFilter = AL[LI]
        },
        Tk5I: function(II, LI) {
          gL(II).mipLevelCount = LI >>> 0
        },
        uGvj: function(II, LI) {
          gL(II).mipLevelCount = LI >>> 0
        },
        W9zC: function(II, LI) {
          gL(II).mipLevel = LI >>> 0
        },
        KGkT: function(II, LI) {
          gL(II).mipmapFilter = SL[LI]
        },
        O5f5: function(II, LI) {
          gL(II).mode = kI[LI]
        },
        fY9D: function(II, LI) {
          gL(II).module = gL(LI)
        },
        djWf: function(II, LI) {
          gL(II).module = gL(LI)
        },
        huld: function(II, LI) {
          gL(II).module = gL(LI)
        },
        TCbZ: function(II, LI) {
          gL(II).multisample = gL(LI)
        },
        kjpg: function(II, LI) {
          gL(II).multisampled = 0 !== LI
        },
        GcJ0: function(II, LI) {
          gL(II).offset = LI
        },
        NkcH: function(II, LI) {
          gL(II).offset = LI
        },
        xLF4: function(II, LI) {
          gL(II).offset = LI
        },
        Z3Ro: function(II, LI) {
          gL(II).operation = gI[LI]
        },
        Go3x: function(II, LI) {
          gL(II).origin = gL(LI)
        },
        DRpW: function(II, LI) {
          gL(II).passOp = TL[LI]
        },
        tUsr: function(II, LI) {
          gL(II).powerPreference = fL[LI]
        },
        w9Xy: function(II, LI) {
          gL(II).primitive = gL(LI)
        },
        T7bo: function(II, LI) {
          gL(II).querySet = gL(LI)
        },
        moG4: function(II, LI) {
          gL(II).querySet = gL(LI)
        },
        lmfW: function(II, LI) {
          gL(II).r = LI
        },
        VmOk: function(II, LI, eI) {
          gL(II).requiredFeatures = NL(LI, eI)
        },
        Mu5F: function(II, LI) {
          gL(II).requiredLimits = gL(LI)
        },
        Ezp3: function(II, LI) {
          gL(II).resolveTarget = gL(LI)
        },
        xAP9: function(II, LI) {
          gL(II).resource = gL(LI)
        },
        sYMc: function(II, LI) {
          gL(II).resource = gL(LI)
        },
        KPPD: function(II, LI) {
          gL(II).resource = gL(LI)
        },
        ME5P: function(II, LI) {
          gL(II).rowsPerImage = LI >>> 0
        },
        gjy6: function(II, LI) {
          gL(II).sampleCount = LI >>> 0
        },
        Ato4: function(II, LI) {
          gL(II).sampleCount = LI >>> 0
        },
        Wzcg: function(II, LI) {
          gL(II).sampleType = hL[LI]
        },
        Q0BZ: function(II, LI) {
          gL(II).sampler = gL(LI)
        },
        SObz: function(II, LI) {
          gL(II).shaderLocation = LI >>> 0
        },
        of7j: function(II, LI) {
          gL(II).size = LI
        },
        ziTU: function(II, LI) {
          gL(II).size = LI
        },
        fj8i: function(II, LI) {
          gL(II).size = gL(LI)
        },
        Iloe: function(II, LI) {
          gL(II).srcFactor = tI[LI]
        },
        JHpu: function(II, LI) {
          gL(II).stencilBack = gL(LI)
        },
        dLqa: function(II, LI) {
          gL(II).stencilClearValue = LI >>> 0
        },
        IEJ9: function(II, LI) {
          gL(II).stencilFront = gL(LI)
        },
        QeYx: function(II, LI) {
          gL(II).stencilLoadOp = KL[LI]
        },
        jUPc: function(II, LI) {
          gL(II).stencilReadMask = LI >>> 0
        },
        gFNG: function(II, LI) {
          gL(II).stencilReadOnly = 0 !== LI
        },
        OvwG: function(II, LI) {
          gL(II).stencilReadOnly = 0 !== LI
        },
        OWlX: function(II, LI) {
          gL(II).stencilStoreOp = vL[LI]
        },
        x1Do: function(II, LI) {
          gL(II).stencilWriteMask = LI >>> 0
        },
        qrQ4: function(II, LI) {
          gL(II).stepMode = dL[LI]
        },
        ARyK: function(II, LI) {
          gL(II).storageTexture = gL(LI)
        },
        eTzN: function(II, LI) {
          gL(II).storeOp = vL[LI]
        },
        Ulcn: function(II, LI) {
          gL(II).stripIndexFormat = aL[LI]
        },
        KstE: function(II, LI, eI) {
          gL(II).targets = NL(LI, eI)
        },
        IMAD: function(II, LI) {
          gL(II).texture = gL(LI)
        },
        wkhz: function(II, LI) {
          gL(II).texture = gL(LI)
        },
        LGQV: function(II, LI) {
          gL(II).timestampWrites = gL(LI)
        },
        YOP6: function(II, LI) {
          gL(II).timestampWrites = gL(LI)
        },
        skAL: function(II, LI) {
          gL(II).toneMapping = gL(LI)
        },
        pIct: function(II, LI) {
          gL(II).topology = GL[LI]
        },
        XexX: function(II, LI) {
          gL(II).type = yL[LI]
        },
        puOA: function(II, LI) {
          gL(II).type = PI[LI]
        },
        epuz: function(II, LI) {
          gL(II).type = uL[LI]
        },
        J5Yr: function(II, LI) {
          gL(II).unclippedDepth = 0 !== LI
        },
        SOTB: function(II, LI) {
          gL(II).usage = LI >>> 0
        },
        tGmp: function(II, LI) {
          gL(II).usage = LI >>> 0
        },
        lx80: function(II, LI) {
          gL(II).usage = LI >>> 0
        },
        ESdw: function(II, LI) {
          gL(II).usage = LI >>> 0
        },
        SssZ: function(II, LI) {
          gL(II).vertex = gL(LI)
        },
        hGfW: function(II, LI) {
          gL(II).viewDimension = pL[LI]
        },
        Apqp: function(II, LI) {
          gL(II).viewDimension = pL[LI]
        },
        OOUY: function(II, LI, eI) {
          gL(II).viewFormats = NL(LI, eI)
        },
        uGV2: function(II, LI, eI) {
          gL(II).viewFormats = NL(LI, eI)
        },
        Ii7C: function(II, LI) {
          gL(II).view = gL(LI)
        },
        c4Qd: function(II, LI) {
          gL(II).view = gL(LI)
        },
        qdnw: function(II, LI) {
          gL(II).visibility = LI >>> 0
        },
        DVUj: function(II, LI) {
          gL(II).width = LI >>> 0
        },
        n4Us: function(II, LI) {
          gL(II).width = LI >>> 0
        },
        K2um: function(II, LI) {
          gL(II).width = LI >>> 0
        },
        Z8lz: function(II, LI) {
          gL(II).writeMask = LI >>> 0
        },
        ecJm: function(II, LI) {
          gL(II).x = LI >>> 0
        },
        GlMi: function(II, LI) {
          gL(II).y = LI >>> 0
        },
        Vt0a: function(II, LI) {
          gL(II).z = LI >>> 0
        },
        GIlY: function() {
          const II = "undefined" === typeof global ? null : global;
          return oL(II) ? 0 : FL(II)
        },
        mJcv: function() {
          const II = "undefined" === typeof globalThis ? null : globalThis;
          return oL(II) ? 0 : FL(II)
        },
        Tyr3: function() {
          const II = "undefined" === typeof self ? null : self;
          return oL(II) ? 0 : FL(II)
        },
        SOUM: function() {
          const II = "undefined" === typeof window ? null : window;
          return oL(II) ? 0 : FL(II)
        },
        IU3h: function(II, LI, eI) {
          return FL(gL(II).subarray(LI >>> 0, eI >>> 0))
        },
        ucul: function(II) {
          return gL(II).subgroupMaxSize
        },
        yKEJ: function(II) {
          return gL(II).subgroupMinSize
        },
        cruO: function(II, LI, eI) {
          gL(II).submit(NL(LI, eI))
        },
        R5FB: function(II, LI) {
          return FL(gL(II).then(gL(LI)))
        },
        lUVW: function(II, LI, eI) {
          return FL(gL(II).then(gL(LI), gL(eI)))
        },
        QuYS: function(II, LI) {
          return FL(gL(II).then(gL(LI)))
        },
        rQJe: function(II) {
          gL(II).unconfigure()
        },
        c5fv: function(II) {
          gL(II).unmap()
        },
        BAWB: function(II) {
          console.warn(gL(II))
        },
        shA6: function(II, LI) {
          console.warn(xL(II, LI))
        },
        PhMv: function(II) {
          return gL(II).width
        },
        XZFM: function() {
          return PL((function(II, LI, eI, AI, XI, aI, KI) {
            gL(II).writeBuffer(gL(LI), eI, jL(AI, XI), aI, KI)
          }), arguments)
        },
        inlB: function() {
          return PL((function(II, LI, eI, AI, XI, aI) {
            gL(II).writeTexture(gL(LI), jL(eI, AI), gL(XI), gL(aI))
          }), arguments)
        },
        TXjw: function(II, LI) {
          return FL(Ie(II, LI, VI))
        },
        vdxF: function(II, LI) {
          return FL(Ie(II, LI, EI))
        },
        zrSa: function(II, LI) {
          return FL(Ie(II, LI, xI))
        },
        ueB4: function(II, LI) {
          return FL(Ie(II, LI, iI))
        },
        sXvP: function(II, LI) {
          return FL(Ie(II, LI, YI))
        },
        tIyY: function(II, LI) {
          return FL(Ie(II, LI, rI))
        },
        r0pn: function(II) {
          return FL(II)
        },
        sYgi: function(II, LI) {
          return FL(jL(II, LI))
        },
        XaZE: function(II, LI) {
          return FL(xL(II, LI))
        },
        XXCd: function(II) {
          return FL(gL(II))
        },
        NS33: function(II) {
          Se(II)
        },
        vPpb: II || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        ndJO: LI
      }
    }

    function iI(II, LI, eI) {
      ve.yFuR(II, LI, FL(eI))
    }

    function VI(II, LI, eI) {
      return Se(ve.A5r4(II, LI, FL(eI)))
    }

    function EI(II, LI, eI) {
      const AI = ve.DGR5(II, LI, FL(eI));
      if (AI[1]) throw Se(AI[0])
    }

    function xI(II, LI, eI) {
      const AI = ve.vffU(II, LI, FL(eI));
      if (AI[1]) throw Se(AI[0])
    }

    function YI(II, LI, eI) {
      const AI = ve.AHxO(II, LI, FL(eI));
      if (AI[1]) throw Se(AI[0])
    }

    function rI(II, LI, eI) {
      const AI = ve.bHEV(II, LI, FL(eI));
      if (AI[1]) throw Se(AI[0])
    }
    Symbol.dispose && (KI.prototype[Symbol.dispose] = KI.prototype.free);
    const RI = ["clamp-to-edge", "repeat", "mirror-repeat"],
      qI = ["auto"],
      tI = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"],
      gI = ["add", "subtract", "reverse-subtract", "min", "max"],
      PI = ["uniform", "storage", "read-only-storage"],
      bI = ["opaque", "premultiplied"],
      kI = ["standard", "extended"],
      oI = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"],
      IL = ["none", "front", "back"],
      LL = ["unknown", "destroyed"],
      eL = ["validation", "out-of-memory", "internal"],
      AL = ["nearest", "linear"],
      XL = ["ccw", "cw"],
      aL = ["uint16", "uint32"],
      KL = ["load", "clear"],
      SL = ["nearest", "linear"],
      fL = ["low-power", "high-performance"],
      GL = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"],
      uL = ["occlusion", "timestamp"],
      yL = ["filtering", "non-filtering", "comparison"],
      TL = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"],
      HL = ["write-only", "read-only", "read-write"],
      vL = ["store", "discard"],
      cL = ["all", "stencil-only", "depth-only"],
      JL = ["1d", "2d", "3d"],
      BL = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"],
      hL = ["float", "unfilterable-float", "depth", "sint", "uint"],
      pL = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"],
      zL = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"],
      dL = ["vertex", "instance"];
    let CL = 0;

    function wL(II) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const LI = CL;
      return new FinalizationRegistry((eI => {
        LI === CL && void 0 !== ve && II(eI)
      }))
    }

    function mL(II) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgpu's ${II} was used after its instance was recycled (__wbg_reset)`)
    }
    let UL = wL((II => ve.ZSea(II, 1))),
      sL = wL((II => ve.Uvmq(II, 1))),
      WL = wL((II => ve.x1Ga(II, 1)));

    function FL(II) {
      kL === bL.length && bL.push(bL.length + 1);
      const LI = kL;
      return kL = bL[LI], bL[LI] = II, LI
    }

    function lL(II, LI) {
      if (!(II instanceof LI)) throw new Error(`expected instance of ${LI.name}`)
    }
    let nL = wL((II => ve.kaU0(II.a, II.b)));

    function DL(II) {
      const LI = typeof II;
      if ("number" == LI || "boolean" == LI || null == II) return `${II}`;
      if ("string" == LI) return `"${II}"`;
      if ("symbol" == LI) {
        const LI = II.description;
        return null == LI ? "Symbol" : `Symbol(${LI})`
      }
      if ("function" == LI) {
        const LI = II.name;
        return "string" == typeof LI && LI.length > 0 ? `Function(${LI})` : "Function"
      }
      if (Array.isArray(II)) {
        const LI = II.length;
        let eI = "[";
        LI > 0 && (eI += DL(II[0]));
        for (let AI = 1; AI < LI; AI++) eI += ", " + DL(II[AI]);
        return eI += "]", eI
      }
      const eI = /\[object ([^\]]+)\]/.exec(toString.call(II));
      let AI;
      if (!(eI && eI.length > 1)) return toString.call(II);
      if (AI = eI[1], "Object" == AI) try {
        return "Object(" + JSON.stringify(II) + ")"
      } catch (XI) {
        return "Object"
      }
      return II instanceof Error ? `${II.name}: ${II.message}\n${II.stack}` : AI
    }

    function OL(II, LI) {
      return II >>>= 0, EL().subarray(II / 8, II / 8 + LI)
    }

    function ML(II, LI) {
      II >>>= 0;
      const eI = iL(),
        AI = [];
      for (let XI = II; XI < II + 4 * LI; XI += 4) AI.push(Se(eI.getUint32(XI, !0)));
      return AI
    }

    function NL(II, LI) {
      II >>>= 0;
      const eI = iL(),
        AI = [];
      for (let XI = II; XI < II + 4 * LI; XI += 4) AI.push(gL(eI.getUint32(XI, !0)));
      return AI
    }

    function ZL(II, LI) {
      return II >>>= 0, RL().subarray(II / 4, II / 4 + LI)
    }

    function jL(II, LI) {
      return II >>>= 0, tL().subarray(II / 1, II / 1 + LI)
    }
    let QL = null;

    function iL() {
      return null !== QL && QL.buffer === ve.memory.buffer || (QL = new DataView(ve.memory.buffer)), QL
    }
    let VL = null;

    function EL() {
      return null !== VL && 0 !== VL.byteLength || (VL = new Float64Array(ve.memory.buffer)), VL
    }

    function xL(II, LI) {
      return function(II, LI) {
        ue += LI, ue >= Ge && (fe = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), fe.decode(), ue = LI);
        return fe.decode(tL().subarray(II, II + LI))
      }(II >>> 0, LI)
    }
    let YL = null;
    let rL = null;

    function RL() {
      return null !== rL && 0 !== rL.byteLength || (rL = new Uint32Array(ve.memory.buffer)), rL
    }
    let qL = null;

    function tL() {
      return null !== qL && 0 !== qL.byteLength || (qL = new Uint8Array(ve.memory.buffer)), qL
    }

    function gL(II) {
      return bL[II]
    }

    function PL(II, LI) {
      try {
        return II.apply(this, LI)
      } catch (eI) {
        ve.qqWA(FL(eI))
      }
    }
    let bL = new Array(1024).fill(void 0);
    bL.push(void 0, null, !0, !1);
    let kL = bL.length;

    function oL(II) {
      return void 0 === II || null === II
    }

    function Ie(II, LI, eI) {
      const AI = {
          a: II,
          b: LI,
          cnt: 1
        },
        XI = CL,
        aI = function() {
          if (XI !== CL) return;
          AI.cnt++;
          const II = AI.a;
          AI.a = 0;
          try {
            for (var LI = arguments.length, KI = new Array(LI), SI = 0; SI < LI; SI++) KI[SI] = arguments[SI];
            return eI(II, AI.b, ...KI)
          } finally {
            AI.a = II, aI._wbg_cb_unref()
          }
        };
      return aI._wbg_cb_unref = () => {
        XI === CL && 0 === --AI.cnt && (ve.kaU0(AI.a, AI.b), AI.a = 0, nL.unregister(AI))
      }, nL.register(aI, AI, AI), aI
    }

    function Le(II, LI) {
      const eI = LI(2 * II.length, 2) >>> 0;
      return (null !== YL && 0 !== YL.byteLength || (YL = new Uint16Array(ve.memory.buffer)), YL).set(II, eI / 2), ce = II.length, eI
    }

    function ee(II, LI) {
      const eI = LI(4 * II.length, 4) >>> 0;
      return RL().set(II, eI / 4), ce = II.length, eI
    }

    function Ae(II, LI) {
      const eI = LI(1 * II.length, 1) >>> 0;
      return tL().set(II, eI / 1), ce = II.length, eI
    }

    function Xe(II, LI) {
      const eI = LI(8 * II.length, 8) >>> 0;
      return EL().set(II, eI / 8), ce = II.length, eI
    }

    function ae(II, LI) {
      const eI = LI(4 * II.length, 4) >>> 0,
        AI = iL();
      for (let XI = 0; XI < II.length; XI++) AI.setUint32(eI + 4 * XI, FL(II[XI]), !0);
      return ce = II.length, eI
    }

    function Ke(II, LI, eI) {
      if (void 0 === eI) {
        const eI = ye.encode(II),
          AI = LI(eI.length, 1) >>> 0;
        return tL().subarray(AI, AI + eI.length).set(eI), ce = eI.length, AI
      }
      let AI = II.length,
        XI = LI(AI, 1) >>> 0;
      const aI = tL();
      let KI = 0;
      for (; KI < AI; KI++) {
        const LI = II.charCodeAt(KI);
        if (LI > 127) break;
        aI[XI + KI] = LI
      }
      if (KI !== AI) {
        0 !== KI && (II = II.slice(KI)), XI = eI(XI, AI, AI = KI + 3 * II.length, 1) >>> 0;
        const LI = tL().subarray(XI + KI, XI + AI);
        KI += ye.encodeInto(II, LI).written, XI = eI(XI, AI, KI, 1) >>> 0
      }
      return ce = KI, XI
    }

    function Se(II) {
      const LI = gL(II);
      return function(II) {
        II < 1028 || (bL[II] = kL, kL = II)
      }(II), LI
    }
    let fe = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    fe.decode();
    const Ge = 2146435072;
    let ue = 0;
    const ye = new TextEncoder;
    "encodeInto" in ye || (ye.encodeInto = function(II, LI) {
      const eI = ye.encode(II);
      return LI.set(eI), {
        read: II.length,
        written: eI.length
      }
    });
    let Te, He, ve, ce = 0;

    function Je(II, LI) {
      return He = II, ve = II.exports, Te = LI, QL = null, VL = null, YL = null, rL = null, qL = null, ve.IHcy(), ve
    }

    function Be(II, LI) {
      if (void 0 !== ve) return ve;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II,
        memory: LI
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const eI = QI(LI);
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return Je(new WebAssembly.Instance(II, eI), II)
    }
    async function he(II, LI) {
      if (void 0 !== ve) return ve;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II,
        memory: LI
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const eI = QI(LI);
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: AI,
        module: XI
      } = await async function(II, LI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, LI)
          } catch (eI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw eI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eI)
          }
          const AI = await II.arrayBuffer();
          return await WebAssembly.instantiate(AI, LI)
        } {
          const eI = await WebAssembly.instantiate(II, LI);
          return eI instanceof WebAssembly.Instance ? {
            instance: eI,
            module: II
          } : eI
        }
      }(await II, eI);
      return Je(AI, XI)
    }

    function pe() {
      ve = void 0, He = void 0, QL = null, VL = null, YL = null, rL = null, qL = null, bL = new Array(1024).fill(void 0), bL.push(void 0, null, !0, !1), kL = bL.length, CL++, UL = wL((II => ve.ZSea(II, 1))), sL = wL((II => ve.Uvmq(II, 1))), WL = wL((II => ve.x1Ga(II, 1))), nL = wL((II => ve.kaU0(II.a, II.b)))
    }
    const ze = {
      name: "bloxd_wasm_webgpu",
      url: () => new eI.U(eI(45171)),
      init: he,
      bindings: AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);