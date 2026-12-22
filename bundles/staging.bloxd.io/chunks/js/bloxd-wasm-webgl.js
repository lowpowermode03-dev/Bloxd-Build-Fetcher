export const id = 5;
export const ids = [5];
export const modules = {
  45180: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_webgl_bg.8cf5c30dcec8ae9083db.wasm"
  },
  45175: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      bloxdWasmWebgl: () => PL
    });
    var AI = {};
    eI.r(AI), eI.d(AI, {
      OH: () => XI,
      iR: () => aI,
      Renderer: () => KI,
      dH: () => gL,
      ve: () => SI,
      default: () => tL,
      fY: () => fI,
      qII: () => GI,
      initSync: () => qL,
      we: () => uI,
      JR: () => yI,
      tII: () => TI,
      Ip: () => HI,
      fR: () => vI,
      wT: () => cI,
      mT: () => JI,
      UT: () => BI,
      sT: () => hI,
      WT: () => pI,
      FT: () => zI,
      lT: () => dI,
      rR: () => CI,
      tH: () => wI,
      nT: () => mI,
      gR: () => UI,
      bR: () => sI,
      gII: () => WI,
      kR: () => FI,
      oR: () => lI,
      Aq: () => nI,
      mq: () => DI,
      Zq: () => OI,
      vY: () => MI,
      Yq: () => NI,
      bq: () => ZI,
      oq: () => jI,
      rY: () => QI,
      DT: () => iI,
      OT: () => VI,
      RP: () => EI
    });
    class XI {
      __destroy_into_raw() {
        this.__wbg_generation !== tI && PI("OH");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bI.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== tI) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        YL.Tt0W(II, 0)
      }
      static EY() {
        return YL.wODa() >>> 0
      }
      Lk() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.hV3W(this.__wbg_ptr)
      }
      Xk() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.eXE7(this.__wbg_ptr) >>> 0
      }
      Gk(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.Bbd4(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Nk(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.APOQ(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Zk() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.sl4F(this.__wbg_ptr) >>> 0
      }
      Qk(II, LI, eI, AI, XI, aI, KI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.PeJf(this.__wbg_ptr, II, LI, eI, AI, XI, aI, KI)
      }
      Vk(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.die7(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Yk() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.eyLD(this.__wbg_ptr) >>> 0
      }
      Rk() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.ZJR6(this.__wbg_ptr) >>> 0
      }
      W8() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.rENe(this.__wbg_ptr) >>> 0
      }
      craft(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.mAwB(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      I5(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.rHR9(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      B5() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.d03h(this.__wbg_ptr) >>> 0
      }
      Y5(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.gwHX(this.__wbg_ptr, II) >>> 0
      }
      o5(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.HukZ(this.__wbg_ptr, II, LI, eI, AI, XI, aI) >>> 0
      }
      G9() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.XQ02(this.__wbg_ptr) >>> 0
      }
      J9() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.kEE8(this.__wbg_ptr) >>> 0
      }
      i9(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.zMLr(this.__wbg_ptr, II) >>> 0
      }
      I6(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.Qnrx(this.__wbg_ptr, II) >>> 0
      }
      H6(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.sHon(this.__wbg_ptr, II) >>> 0
      }
      w6(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.wVoU(this.__wbg_ptr, II) >>> 0
      }
      H0(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.Sw4c(this.__wbg_ptr, II) >>> 0
      }
      f4() {
        this.__wbg_generation !== tI && PI("OH");
        const II = YL.wUmT(this.__wbg_ptr);
        var LI = SL(II[0], II[1]).slice();
        return YL.ysSm(II[0], 4 * II[1], 4), LI
      }
      frame(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.q3FA(this.__wbg_ptr, II, LI, eI, AI, XI, aI) >>> 0
      }
      O4(II) {
        this.__wbg_generation !== tI && PI("OH");
        return 0 !== YL.riuM(this.__wbg_ptr, II)
      }
      RH() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.EXPG(this.__wbg_ptr) >>> 0
      }
      q4(II, LI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.PTiU(this.__wbg_ptr, II, LI) >>> 0
      }
      o4(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.HHFW(this.__wbg_ptr, II) >>> 0
      }
      Z2() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.jrL1(this.__wbg_ptr) >>> 0
      }
      N7() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.hdeE(this.__wbg_ptr) >>> 0
      }
      lH() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.KlGj(this.__wbg_ptr) >>> 0
      }
      R7(II, LI, eI, AI, XI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.RqUn(this.__wbg_ptr, II, LI, eI, AI, XI) >>> 0
      }
      K3(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.D7FQ(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      J3(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.C4Al(this.__wbg_ptr, II, LI, eI, AI) >>> 0
      }
      Y1(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.dBnP(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      L_(II, LI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.KGXQ(this.__wbg_ptr, II, LI) >>> 0
      }
      e_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.uXUq(this.__wbg_ptr, II) >>> 0
      }
      dD() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.PVrp(this.__wbg_ptr) >>> 0
      }
      S_() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.Faac(this.__wbg_ptr) >>> 0
      }
      jH() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.KOdB(this.__wbg_ptr) >>> 0
      }
      f_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.m4Fs(this.__wbg_ptr, II) >>> 0
      }
      y_() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.DOus(this.__wbg_ptr) >>> 0
      }
      T_() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.kqZr(this.__wbg_ptr) >>> 0
      }
      constructor(II, LI) {
        const eI = YL.ORGm(II, LI);
        return this.__wbg_ptr = eI, this.__wbg_generation = tI, bI.register(this, this.__wbg_ptr, this), this
      }
      J_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.UegL(this.__wbg_ptr, II) >>> 0
      }
      av() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.p77T(this.__wbg_ptr) >>> 0
      }
      B_(II, LI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.nNKt(this.__wbg_ptr, II, LI) >>> 0
      }
      p_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.sLyF(this.__wbg_ptr, II) >>> 0
      }
      m_(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.Ottx(this.__wbg_ptr, II, LI, eI, AI) >>> 0
      }
      h_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.l9OW(this.__wbg_ptr, II) >>> 0
      }
      U_() {
        this.__wbg_generation !== tI && PI("OH"), YL.liJr(this.__wbg_ptr)
      }
      F_() {
        this.__wbg_generation !== tI && PI("OH"), YL.eYlX(this.__wbg_ptr)
      }
      ZH(II, LI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.juqJ(this.__wbg_ptr, II, LI) >>> 0
      }
      l_(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.eViL(this.__wbg_ptr, II)
      }
      n_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.WxxR(this.__wbg_ptr, II)
      }
      M_() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.Xzlp(this.__wbg_ptr) >>> 0
      }
      xH() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.bjXT(this.__wbg_ptr) >>> 0
      }
      Q_() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.su5p(this.__wbg_ptr) >>> 0
      }
      K8(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.KTp2(this.__wbg_ptr, II) >>> 0
      }
      i_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.atMh(this.__wbg_ptr, II) >>> 0
      }
      E_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.tU2n(this.__wbg_ptr, II) >>> 0
      }
      x_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.qzGI(this.__wbg_ptr, II) >>> 0
      }
      salvage(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.PQFd(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      Y_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.v3qG(this.__wbg_ptr, II) >>> 0
      }
      r_() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.BV9Z(this.__wbg_ptr) >>> 0
      }
      R_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.uh4m(this.__wbg_ptr, II) >>> 0
      }
      VH(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.p4Gv(this.__wbg_ptr, II)
      }
      q_(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.NbRd(this.__wbg_ptr, II)
      }
      P_(II) {
        this.__wbg_generation !== tI && PI("OH");
        return 0 !== YL.miMU(this.__wbg_ptr, IL(II))
      }
      k_(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.QJHX(this.__wbg_ptr, II, LI, eI, AI) >>> 0
      }
      TY(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        const AI = NL(II, YL.cyXA, YL.d8kg),
          XI = rL,
          aI = nL(LI, YL.cyXA),
          KI = rL,
          SI = OL(eI, YL.cyXA),
          fI = rL;
        return 0 !== YL.ueAW(this.__wbg_ptr, AI, XI, aI, KI, SI, fI)
      }
      o_(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.XlSF(this.__wbg_ptr, II)
      }
      LII(II, LI) {
        this.__wbg_generation !== tI && PI("OH");
        return 0 !== YL.jR8Y(this.__wbg_ptr, II, LI)
      }
      eII(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.OFuD(this.__wbg_ptr, II) >>> 0
      }
      QH(II, LI) {
        this.__wbg_generation !== tI && PI("OH"), YL.rZrd(this.__wbg_ptr, II, LI)
      }
      W4(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.uNCg(this.__wbg_ptr, IL(II))
      }
      AII(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.Jfbf(this.__wbg_ptr, II)
      }
      XII(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.CaRq(this.__wbg_ptr, II, LI, eI) >>> 0
      }
      aII(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.eimq(this.__wbg_ptr, II) >>> 0
      }
      KII(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.Ifx8(this.__wbg_ptr, II)
      }
      VY(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.KRWA(this.__wbg_ptr, II)
      }
      SII(II) {
        this.__wbg_generation !== tI && PI("OH"), LL(II, KI), II.__wbg_generation !== tI && PI("Renderer");
        var LI = II.__destroy_into_raw();
        YL.lyKW(this.__wbg_ptr, LI)
      }
      GII(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== tI && PI("OH");
        var KI = WL(II) ? 0 : lL(II, YL.cyXA),
          SI = rL;
        const fI = DL(LI, YL.cyXA),
          GI = rL,
          uI = ML(eI, YL.cyXA),
          yI = rL,
          TI = nL(AI, YL.cyXA),
          HI = rL;
        return 0 !== YL.Vmvi(this.__wbg_ptr, KI, SI, fI, GI, uI, yI, TI, HI, XI, aI)
      }
      cD(II, LI) {
        this.__wbg_generation !== tI && PI("OH");
        return 0 !== YL.afKZ(this.__wbg_ptr, II, LI)
      }
      uII(II) {
        this.__wbg_generation !== tI && PI("OH"), YL.oEHd(this.__wbg_ptr, !WL(II), WL(II) ? 0 : II)
      }
      yII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== tI && PI("OH");
        var aI = WL(XI) ? 0 : DL(XI, YL.cyXA),
          KI = rL;
        YL.llug(this.__wbg_ptr, II, LI, eI, AI, aI, KI)
      }
      TII(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("OH");
        const XI = ML(II, YL.cyXA),
          aI = rL,
          KI = nL(LI, YL.cyXA),
          SI = rL,
          fI = ML(eI, YL.cyXA),
          GI = rL;
        return 0 !== YL.ln0u(this.__wbg_ptr, XI, aI, KI, SI, fI, GI, WL(AI) ? 0 : IL(AI))
      }
      HII(II) {
        this.__wbg_generation !== tI && PI("OH");
        const LI = NL(II, YL.cyXA, YL.d8kg),
          eI = rL;
        return 0 !== YL.vn96(this.__wbg_ptr, LI, eI)
      }
      vII() {
        this.__wbg_generation !== tI && PI("OH");
        const II = YL.ddEc(this.__wbg_ptr);
        return II === Number.MAX_SAFE_INTEGER ? void 0 : II
      }
      cII(II) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.PITr(this.__wbg_ptr, II) >>> 0
      }
      bY() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.IJ0y(this.__wbg_ptr) >>> 0
      }
      JII() {
        this.__wbg_generation !== tI && PI("OH");
        const II = YL.lIps(this.__wbg_ptr);
        var LI = SL(II[0], II[1]).slice();
        return YL.ysSm(II[0], 4 * II[1], 4), LI
      }
      BII() {
        this.__wbg_generation !== tI && PI("OH");
        const II = YL.jsR1(this.__wbg_ptr);
        return 16777215 === II ? void 0 : 0 !== II
      }
      iH(II) {
        this.__wbg_generation !== tI && PI("OH");
        const LI = YL.oori(this.__wbg_ptr, II);
        var eI = XL(LI[0], LI[1]).slice();
        return YL.ysSm(LI[0], 8 * LI[1], 8), eI
      }
      hII() {
        this.__wbg_generation !== tI && PI("OH");
        const II = YL.hBlj(this.__wbg_ptr);
        var LI = KL(II[0], II[1]);
        return YL.ysSm(II[0], 4 * II[1], 4), LI
      }
      pII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== tI && PI("OH");
        return YL.wlAg(this.__wbg_ptr, II, LI, eI, AI, XI) >>> 0
      }
      zII() {
        this.__wbg_generation !== tI && PI("OH");
        const II = YL.V8GG(this.__wbg_ptr);
        var LI = KL(II[0], II[1]);
        return YL.ysSm(II[0], 4 * II[1], 4), LI
      }
      K4(II, LI, eI) {
        this.__wbg_generation !== tI && PI("OH");
        const AI = nL(II, YL.cyXA),
          XI = rL;
        YL.viKu(this.__wbg_ptr, AI, XI, LI, WL(eI) ? 16777215 : eI ? 1 : 0)
      }
      dII() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.NpEx(this.__wbg_ptr) >>> 0
      }
      CII() {
        this.__wbg_generation !== tI && PI("OH");
        return YL.tRsT(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (XI.prototype[Symbol.dispose] = XI.prototype.free);
    class aI {
      __destroy_into_raw() {
        this.__wbg_generation !== tI && PI("iR");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kI.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== tI) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        YL.JDWC(II, 0)
      }
      attach(II) {
        this.__wbg_generation !== tI && PI("iR"), LL(II, XI), II.__wbg_generation !== tI && PI("OH");
        return 0 !== YL.geNf(this.__wbg_ptr, II.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== tI && PI("iR");
        return 0 !== YL.tLnR(this.__wbg_ptr)
      }
      close(II) {
        this.__wbg_generation !== tI && PI("iR");
        const LI = YL.U7Qx(this.__wbg_ptr, II);
        var eI = fL(LI[0], LI[1]).slice();
        return YL.ysSm(LI[0], 1 * LI[1], 1), eI
      }
      wII() {
        this.__wbg_generation !== tI && PI("iR");
        return YL.MC9N(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== tI && PI("iR"), YL.Rbhc(this.__wbg_ptr)
      }
      mII(II) {
        this.__wbg_generation !== tI && PI("iR");
        return YL.WhlR(this.__wbg_ptr, II)
      }
      UII() {
        this.__wbg_generation !== tI && PI("iR");
        return YL.aOyl(this.__wbg_ptr) >>> 0
      }
      sII() {
        this.__wbg_generation !== tI && PI("iR");
        return YL.olw3(this.__wbg_ptr) >>> 0
      }
      frame(II) {
        this.__wbg_generation !== tI && PI("iR");
        return YL.WvPy(this.__wbg_ptr, II) >>> 0
      }
      FII(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("iR");
        const XI = DL(AI, YL.cyXA),
          aI = rL;
        return YL.cs6l(this.__wbg_ptr, II, LI, eI, XI, aI)
      }
      lII() {
        this.__wbg_generation !== tI && PI("iR");
        return 0 !== YL.H6ZE(this.__wbg_ptr)
      }
      nII(II, LI) {
        this.__wbg_generation !== tI && PI("iR");
        const eI = DL(LI, YL.cyXA),
          AI = rL;
        YL.pNSr(this.__wbg_ptr, II, eI, AI)
      }
      constructor() {
        const II = YL.oziw();
        return this.__wbg_ptr = II, this.__wbg_generation = tI, kI.register(this, this.__wbg_ptr, this), this
      }
      open(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("iR");
        return 0 !== YL.gGlC(this.__wbg_ptr, II, LI, eI, AI)
      }
      orbit(II) {
        this.__wbg_generation !== tI && PI("iR");
        const LI = YL.nUSo(this.__wbg_ptr, II);
        var eI = XL(LI[0], LI[1]).slice();
        return YL.ysSm(LI[0], 8 * LI[1], 8), eI
      }
      WII() {
        this.__wbg_generation !== tI && PI("iR");
        const II = YL.P4x7(this.__wbg_ptr);
        var LI = SL(II[0], II[1]).slice();
        return YL.ysSm(II[0], 4 * II[1], 4), LI
      }
      replay(II) {
        this.__wbg_generation !== tI && PI("iR");
        return YL.qvVJ(this.__wbg_ptr, II) >>> 0
      }
      resize(II, LI, eI) {
        this.__wbg_generation !== tI && PI("iR"), YL.YWqd(this.__wbg_ptr, II, LI, eI)
      }
      DII(II) {
        this.__wbg_generation !== tI && PI("iR");
        const LI = DL(II, YL.cyXA),
          eI = rL;
        return 0 !== YL.j7nP(this.__wbg_ptr, LI, eI)
      }
      OII(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== tI && PI("iR");
        const KI = OL(eI, YL.cyXA),
          SI = rL,
          fI = NL(AI, YL.cyXA, YL.d8kg),
          GI = rL,
          uI = NL(XI, YL.cyXA, YL.d8kg),
          yI = rL,
          TI = OL(aI, YL.cyXA),
          HI = rL;
        YL.Rd85(this.__wbg_ptr, II, LI, KI, SI, fI, GI, uI, yI, TI, HI)
      }
      NII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== tI && PI("iR");
        const aI = NL(LI, YL.cyXA, YL.d8kg),
          KI = rL;
        return YL.yN0g(this.__wbg_ptr, II, aI, KI, eI, AI, XI) >>> 0
      }
      ZII(II) {
        this.__wbg_generation !== tI && PI("iR"), YL.khp4(this.__wbg_ptr, II)
      }
      jII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== tI && PI("iR");
        const aI = NL(eI, YL.cyXA, YL.d8kg),
          KI = rL;
        return YL.Bz71(this.__wbg_ptr, II, LI, aI, KI, AI, XI) >>> 0
      }
      QII(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("iR");
        const XI = NL(LI, YL.cyXA, YL.d8kg),
          aI = rL,
          KI = NL(eI, YL.cyXA, YL.d8kg),
          SI = rL,
          fI = NL(AI, YL.cyXA, YL.d8kg),
          GI = rL;
        YL.YEXQ(this.__wbg_ptr, II, XI, aI, KI, SI, fI, GI)
      }
      iII(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("iR"), YL.M0TV(this.__wbg_ptr, II, LI, eI, AI)
      }
      EII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== tI && PI("iR");
        const aI = NL(eI, YL.cyXA, YL.d8kg),
          KI = rL,
          SI = NL(AI, YL.cyXA, YL.d8kg),
          fI = rL;
        return YL.pnHm(this.__wbg_ptr, II, LI, aI, KI, SI, fI, XI) >>> 0
      }
      MII(II, LI, eI, AI) {
        this.__wbg_generation !== tI && PI("iR");
        const XI = NL(LI, YL.cyXA, YL.d8kg),
          aI = rL,
          KI = nL(eI, YL.cyXA),
          SI = rL;
        return YL.XWi7(this.__wbg_ptr, II, XI, aI, KI, SI, AI) >>> 0
      }
      SII(II) {
        this.__wbg_generation !== tI && PI("iR"), LL(II, KI), II.__wbg_generation !== tI && PI("Renderer");
        var LI = II.__destroy_into_raw();
        return 0 !== YL.skfu(this.__wbg_ptr, LI)
      }
      xII(II, LI, eI) {
        this.__wbg_generation !== tI && PI("iR");
        const AI = OL(eI, YL.cyXA),
          XI = rL;
        YL.CSCM(this.__wbg_ptr, II, LI, AI, XI)
      }
      GII(II, LI, eI, AI, XI) {
        this.__wbg_generation !== tI && PI("iR");
        var aI = WL(II) ? 0 : lL(II, YL.cyXA),
          KI = rL;
        const SI = DL(LI, YL.cyXA),
          fI = rL,
          GI = ML(eI, YL.cyXA),
          uI = rL,
          yI = nL(AI, YL.cyXA),
          TI = rL;
        return 0 !== YL.Zoi0(this.__wbg_ptr, aI, KI, SI, fI, GI, uI, yI, TI, XI)
      }
      cD(II, LI) {
        this.__wbg_generation !== tI && PI("iR");
        return 0 !== YL.jjKD(this.__wbg_ptr, II, LI)
      }
      YII() {
        this.__wbg_generation !== tI && PI("iR");
        const II = YL.nswg(this.__wbg_ptr);
        var LI = SL(II[0], II[1]).slice();
        return YL.ysSm(II[0], 4 * II[1], 4), LI
      }
      rII(II) {
        this.__wbg_generation !== tI && PI("iR");
        const LI = YL.K2YV(this.__wbg_ptr, II);
        var eI = fL(LI[0], LI[1]).slice();
        return YL.ysSm(LI[0], 1 * LI[1], 1), eI
      }
      RII(II) {
        this.__wbg_generation !== tI && PI("iR");
        const LI = YL.Gf8T(this.__wbg_ptr, II);
        var eI = SL(LI[0], LI[1]).slice();
        return YL.ysSm(LI[0], 4 * LI[1], 4), eI
      }
      turn(II, LI) {
        this.__wbg_generation !== tI && PI("iR"), YL.Cbnl(this.__wbg_ptr, II, LI)
      }
    }
    Symbol.dispose && (aI.prototype[Symbol.dispose] = aI.prototype.free);
    class KI {
      static __wrap(II) {
        const LI = Object.create(KI.prototype);
        return LI.__wbg_ptr = II, LI.__wbg_generation = tI, oI.register(LI, LI.__wbg_ptr, LI), LI
      }
      __destroy_into_raw() {
        this.__wbg_generation !== tI && PI("Renderer");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, oI.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== tI) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        YL.cufG(II, 0)
      }
    }

    function SI(II, LI) {
      const eI = NL(II, YL.cyXA, YL.d8kg),
        AI = rL,
        XI = YL.ZZ3F(eI, AI, LI);
      if (XI[1]) throw ZL(XI[0])
    }

    function fI() {
      return 0 !== YL.yATR()
    }

    function GI(II) {
      return 0 !== YL.hiDs(II)
    }

    function uI() {
      YL.jrXy()
    }

    function yI(II) {
      return YL.rWge(II)
    }

    function TI(II, LI) {
      const eI = NL(LI, YL.cyXA, YL.d8kg),
        AI = rL,
        XI = YL.UhlS(II, eI, AI);
      if (XI[2]) throw ZL(XI[1]);
      return XI[0]
    }

    function HI() {
      const II = YL.MPUn();
      var LI = SL(II[0], II[1]).slice();
      return YL.ysSm(II[0], 4 * II[1], 4), LI
    }

    function vI() {
      return YL.wyxn()
    }

    function cI() {
      return YL.yPxw() >>> 0
    }

    function JI(II) {
      return 0 !== YL.sMeD(II)
    }

    function BI(II) {
      return 0 !== YL.ittv(II)
    }

    function hI(II) {
      YL.JSoB(II)
    }

    function pI() {
      return YL.LVx1() >>> 0
    }

    function zI() {
      return YL.pHMZ() >>> 0
    }

    function dI() {
      return 0 !== YL.byN9()
    }

    function CI(II) {
      YL.ne6Y(WL(II) ? 0 : IL(II))
    }

    function wI(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI, hI, pI) {
      return ZL(YL.p8K7(IL(II), LI, IL(eI), AI, XI, aI, KI, WL(SI) ? 16777215 : SI ? 1 : 0, fI, WL(GI) ? Number.MAX_SAFE_INTEGER : GI >>> 0, uI, yI, WL(TI) ? Number.MAX_SAFE_INTEGER : TI >>> 0, WL(HI) ? Number.MAX_SAFE_INTEGER : HI >>> 0, WL(vI) ? 16777215 : vI ? 1 : 0, WL(cI) ? 16777215 : cI ? 1 : 0, WL(JI) ? 16777215 : JI ? 1 : 0, WL(BI) ? 16777215 : BI ? 1 : 0, WL(hI) ? 16777215 : hI ? 1 : 0, WL(pI) ? 16777215 : pI ? 1 : 0))
    }

    function mI() {
      return YL.tVJ0() >>> 0
    }

    function UI(II, LI) {
      YL.HJKQ(II, IL(LI))
    }

    function sI(II, LI) {
      YL.MvCg(II, IL(LI))
    }

    function WI(II, LI, eI, AI) {
      YL.t9U3(II, LI, eI, IL(AI))
    }

    function FI(II, LI) {
      YL.YR8X(II, IL(LI))
    }

    function lI(II) {
      YL.XVbQ(II)
    }

    function nI(II) {
      YL.VVMP(II)
    }

    function DI(II) {
      const LI = DL(II, YL.cyXA),
        eI = rL;
      return 0 !== YL.h0NI(LI, eI)
    }

    function OI(II) {
      YL.F1nJ(II)
    }

    function MI(II) {
      var LI = WL(II) ? 0 : DL(II, YL.cyXA),
        eI = rL;
      const AI = YL.ekSh(LI, eI);
      let XI;
      return 0 !== AI[0] && (XI = KL(AI[0], AI[1]), YL.ysSm(AI[0], 4 * AI[1], 4)), XI
    }

    function NI(II) {
      YL.OBRj(II)
    }

    function ZI() {
      const II = YL.wJCZ();
      let LI;
      return 0 !== II[0] && (LI = JL(II[0], II[1]), YL.ysSm(II[0], 1 * II[1], 1)), LI
    }

    function jI() {
      const II = YL.e5c0();
      let LI;
      return 0 !== II[0] && (LI = JL(II[0], II[1]), YL.ysSm(II[0], 1 * II[1], 1)), LI
    }

    function QI(II, LI) {
      const eI = YL.kLo2(II, LI);
      let AI;
      return 0 !== eI[0] && (AI = JL(eI[0], eI[1]), YL.ysSm(eI[0], 1 * eI[1], 1)), AI
    }

    function iI() {
      let II, LI;
      try {
        const eI = YL.LJmQ();
        return II = eI[0], LI = eI[1], JL(eI[0], eI[1])
      } finally {
        YL.ysSm(II, LI, 1)
      }
    }

    function VI(II) {
      YL.FqF0(IL(II))
    }

    function EI() {
      return 0 !== YL.ldql()
    }

    function xI(II) {
      const LI = {
        __proto__: null,
        LVWh: function(II, LI) {
          return IL(Error(JL(II, LI)))
        },
        oQbm: function(II) {
          const LI = wL(II),
            eI = "boolean" === typeof LI ? LI : void 0;
          return WL(eI) ? 16777215 : eI ? 1 : 0
        },
        HOg1: function(II, LI) {
          const eI = NL(AL(wL(LI)), YL.cyXA, YL.d8kg),
            AI = rL;
          uL().setInt32(II + 4, AI, !0), uL().setInt32(II + 0, eI, !0)
        },
        DA4W: function(II) {
          return "function" === typeof wL(II)
        },
        W85l: function(II) {
          const LI = wL(II);
          return "object" === typeof LI && null !== LI
        },
        mDui: function(II) {
          return void 0 === wL(II)
        },
        TrHi: function(II, LI) {
          const eI = wL(LI),
            AI = "number" === typeof eI ? eI : void 0;
          uL().setFloat64(II + 8, WL(AI) ? 0 : AI, !0), uL().setInt32(II + 0, !WL(AI), !0)
        },
        KdeA: function(II) {
          throw ZL(II)
        },
        VURL: function(II, LI) {
          const eI = wL(LI),
            AI = "string" === typeof eI ? eI : void 0;
          var XI = WL(AI) ? 0 : NL(AI, YL.cyXA, YL.d8kg),
            aI = rL;
          uL().setInt32(II + 4, aI, !0), uL().setInt32(II + 0, XI, !0)
        },
        Vzqg: function(II, LI) {
          throw new Error(JL(II, LI))
        },
        tACN: function(II) {
          wL(II)._wbg_cb_unref()
        },
        gscn: function(II, LI) {
          wL(II).activeTexture(LI >>> 0)
        },
        FK5q: function(II, LI) {
          wL(II).activeTexture(LI >>> 0)
        },
        gYVm: function() {
          return mL((function(II, LI, eI, AI) {
            wL(II).addEventListener(JL(LI, eI), wL(AI))
          }), arguments)
        },
        LtX4: function(II, LI, eI) {
          wL(II).attachShader(wL(LI), wL(eI))
        },
        qoga: function(II, LI, eI) {
          wL(II).attachShader(wL(LI), wL(eI))
        },
        jcD0: function(II, LI, eI) {
          wL(II).beginQuery(LI >>> 0, wL(eI))
        },
        MLRT: function(II, LI) {
          wL(II).beginTransformFeedback(LI >>> 0)
        },
        vS5Z: function(II, LI, eI, AI) {
          wL(II).bindBufferBase(LI >>> 0, eI >>> 0, wL(AI))
        },
        vdVd: function(II, LI, eI, AI, XI, aI) {
          wL(II).bindBufferRange(LI >>> 0, eI >>> 0, wL(AI), XI, aI)
        },
        rDWE: function(II, LI, eI) {
          wL(II).bindBuffer(LI >>> 0, wL(eI))
        },
        SyKD: function(II, LI, eI) {
          wL(II).bindBuffer(LI >>> 0, wL(eI))
        },
        QDQW: function(II, LI, eI) {
          wL(II).bindFramebuffer(LI >>> 0, wL(eI))
        },
        H79s: function(II, LI, eI) {
          wL(II).bindFramebuffer(LI >>> 0, wL(eI))
        },
        k5yb: function(II, LI, eI) {
          wL(II).bindRenderbuffer(LI >>> 0, wL(eI))
        },
        U2sP: function(II, LI, eI) {
          wL(II).bindRenderbuffer(LI >>> 0, wL(eI))
        },
        Z0ri: function(II, LI, eI) {
          wL(II).bindSampler(LI >>> 0, wL(eI))
        },
        GwA1: function(II, LI, eI) {
          wL(II).bindTexture(LI >>> 0, wL(eI))
        },
        lwqg: function(II, LI, eI) {
          wL(II).bindTexture(LI >>> 0, wL(eI))
        },
        E9Be: function(II, LI, eI) {
          wL(II).bindTransformFeedback(LI >>> 0, wL(eI))
        },
        vCGB: function(II, LI) {
          wL(II).bindVertexArrayOES(wL(LI))
        },
        qC6E: function(II, LI) {
          wL(II).bindVertexArray(wL(LI))
        },
        Hi6j: function(II, LI, eI) {
          wL(II).blendEquationSeparate(LI >>> 0, eI >>> 0)
        },
        asfj: function(II, LI, eI) {
          wL(II).blendEquationSeparate(LI >>> 0, eI >>> 0)
        },
        KdNZ: function(II, LI, eI, AI, XI) {
          wL(II).blendFuncSeparate(LI >>> 0, eI >>> 0, AI >>> 0, XI >>> 0)
        },
        Qe7U: function(II, LI, eI, AI, XI) {
          wL(II).blendFuncSeparate(LI >>> 0, eI >>> 0, AI >>> 0, XI >>> 0)
        },
        a874: function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI) {
          wL(II).blitFramebuffer(LI, eI, AI, XI, aI, KI, SI, fI, GI >>> 0, uI >>> 0)
        },
        r8rc: function(II, LI, eI, AI) {
          wL(II).bufferData(LI >>> 0, eI, AI >>> 0)
        },
        wjYG: function(II, LI, eI, AI) {
          wL(II).bufferData(LI >>> 0, eI, AI >>> 0)
        },
        aO2A: function(II, LI, eI, AI, XI) {
          wL(II).bufferSubData(LI >>> 0, eI, fL(AI, XI))
        },
        ruA9: function() {
          return mL((function(II, LI, eI, AI, XI, aI) {
            return IL(wL(II).call(wL(LI), wL(eI), wL(AI), wL(XI), wL(aI)))
          }), arguments)
        },
        hChu: function() {
          return mL((function(II, LI, eI) {
            return IL(wL(II).call(wL(LI), wL(eI)))
          }), arguments)
        },
        rBBL: function(II) {
          wL(II).call()
        },
        wW2o: function() {
          return mL((function(II, LI) {
            return IL(wL(II).call(wL(LI)))
          }), arguments)
        },
        Pg2K: function(II, LI, eI, AI, XI) {
          wL(II).clearColor(LI, eI, AI, XI)
        },
        aCnB: function(II, LI, eI, AI, XI) {
          wL(II).clearColor(LI, eI, AI, XI)
        },
        QQp2: function(II, LI) {
          wL(II).clearDepth(LI)
        },
        Yvez: function(II, LI) {
          wL(II).clearDepth(LI)
        },
        hHA6: function(II, LI, eI, AI, XI) {
          wL(II).clearRect(LI, eI, AI, XI)
        },
        AUU7: function(II, LI) {
          wL(II).clear(LI >>> 0)
        },
        iXZM: function(II, LI) {
          wL(II).clear(LI >>> 0)
        },
        VmTp: function(II) {
          wL(II).close()
        },
        OeJq: function(II, LI, eI, AI, XI) {
          wL(II).colorMask(0 !== LI, 0 !== eI, 0 !== AI, 0 !== XI)
        },
        STPf: function(II, LI, eI, AI, XI) {
          wL(II).colorMask(0 !== LI, 0 !== eI, 0 !== AI, 0 !== XI)
        },
        cO0G: function(II, LI) {
          wL(II).compileShader(wL(LI))
        },
        IjnY: function(II, LI) {
          wL(II).compileShader(wL(LI))
        },
        uaDh: function(II, LI, eI, AI, XI, aI) {
          wL(II).copyBufferSubData(LI >>> 0, eI >>> 0, AI, XI, aI)
        },
        s0Tv: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
          wL(II).copyTexSubImage2D(LI >>> 0, eI, AI, XI, aI, KI, SI, fI)
        },
        CkFB: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
          wL(II).copyTexSubImage2D(LI >>> 0, eI, AI, XI, aI, KI, SI, fI)
        },
        Mkm2: function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
          wL(II).copyTexSubImage3D(LI >>> 0, eI, AI, XI, aI, KI, SI, fI, GI)
        },
        LCUD: function(II) {
          const LI = wL(II).createBuffer();
          return WL(LI) ? 0 : IL(LI)
        },
        SWtj: function(II) {
          const LI = wL(II).createBuffer();
          return WL(LI) ? 0 : IL(LI)
        },
        GY09: function() {
          return mL((function(II, LI, eI) {
            return IL(wL(II).createElement(JL(LI, eI)))
          }), arguments)
        },
        RbHi: function(II) {
          const LI = wL(II).createFramebuffer();
          return WL(LI) ? 0 : IL(LI)
        },
        cjQK: function(II) {
          const LI = wL(II).createFramebuffer();
          return WL(LI) ? 0 : IL(LI)
        },
        H5YE: function(II) {
          const LI = wL(II).createProgram();
          return WL(LI) ? 0 : IL(LI)
        },
        kcwI: function(II) {
          const LI = wL(II).createProgram();
          return WL(LI) ? 0 : IL(LI)
        },
        S9dl: function(II) {
          const LI = wL(II).createQuery();
          return WL(LI) ? 0 : IL(LI)
        },
        omZc: function(II) {
          const LI = wL(II).createRenderbuffer();
          return WL(LI) ? 0 : IL(LI)
        },
        freY: function(II) {
          const LI = wL(II).createRenderbuffer();
          return WL(LI) ? 0 : IL(LI)
        },
        yZOw: function(II) {
          const LI = wL(II).createSampler();
          return WL(LI) ? 0 : IL(LI)
        },
        MGV1: function(II, LI) {
          const eI = wL(II).createShader(LI >>> 0);
          return WL(eI) ? 0 : IL(eI)
        },
        u8B2: function(II, LI) {
          const eI = wL(II).createShader(LI >>> 0);
          return WL(eI) ? 0 : IL(eI)
        },
        WjEH: function(II) {
          const LI = wL(II).createTexture();
          return WL(LI) ? 0 : IL(LI)
        },
        AMwk: function(II) {
          const LI = wL(II).createTexture();
          return WL(LI) ? 0 : IL(LI)
        },
        ubdF: function(II) {
          const LI = wL(II).createTransformFeedback();
          return WL(LI) ? 0 : IL(LI)
        },
        a4HC: function(II) {
          const LI = wL(II).createVertexArrayOES();
          return WL(LI) ? 0 : IL(LI)
        },
        NEpt: function(II) {
          const LI = wL(II).createVertexArray();
          return WL(LI) ? 0 : IL(LI)
        },
        aeQP: function(II, LI) {
          wL(II).cullFace(LI >>> 0)
        },
        Fiti: function(II, LI) {
          wL(II).cullFace(LI >>> 0)
        },
        tZ8S: function(II, LI) {
          wL(II).deleteBuffer(wL(LI))
        },
        Bxz1: function(II, LI) {
          wL(II).deleteBuffer(wL(LI))
        },
        Uuez: function(II, LI) {
          wL(II).deleteFramebuffer(wL(LI))
        },
        BxUc: function(II, LI) {
          wL(II).deleteFramebuffer(wL(LI))
        },
        YstV: function(II, LI) {
          wL(II).deleteProgram(wL(LI))
        },
        ZN2i: function(II, LI) {
          wL(II).deleteProgram(wL(LI))
        },
        DAKb: function(II, LI) {
          wL(II).deleteQuery(wL(LI))
        },
        YvWa: function(II, LI) {
          wL(II).deleteRenderbuffer(wL(LI))
        },
        olKD: function(II, LI) {
          wL(II).deleteRenderbuffer(wL(LI))
        },
        oaKT: function(II, LI) {
          wL(II).deleteSampler(wL(LI))
        },
        bzZ6: function(II, LI) {
          wL(II).deleteShader(wL(LI))
        },
        mZqD: function(II, LI) {
          wL(II).deleteShader(wL(LI))
        },
        lHVY: function(II, LI) {
          wL(II).deleteSync(wL(LI))
        },
        rBJ9: function(II, LI) {
          wL(II).deleteTexture(wL(LI))
        },
        Igig: function(II, LI) {
          wL(II).deleteTexture(wL(LI))
        },
        A4c0: function(II, LI) {
          wL(II).deleteTransformFeedback(wL(LI))
        },
        RdlG: function(II, LI) {
          wL(II).deleteVertexArrayOES(wL(LI))
        },
        RsqZ: function(II, LI) {
          wL(II).deleteVertexArray(wL(LI))
        },
        ItW6: function(II, LI) {
          wL(II).depthFunc(LI >>> 0)
        },
        Eu4j: function(II, LI) {
          wL(II).depthFunc(LI >>> 0)
        },
        mkif: function(II, LI) {
          wL(II).depthMask(0 !== LI)
        },
        G6W4: function(II, LI) {
          wL(II).depthMask(0 !== LI)
        },
        oS6x: function(II, LI, eI) {
          wL(II).depthRange(LI, eI)
        },
        cakH: function(II, LI, eI) {
          wL(II).depthRange(LI, eI)
        },
        sC7V: function(II, LI, eI) {
          wL(II).detachShader(wL(LI), wL(eI))
        },
        ANgQ: function(II, LI, eI) {
          wL(II).detachShader(wL(LI), wL(eI))
        },
        Vuze: function(II, LI) {
          wL(II).disable(LI >>> 0)
        },
        nQhD: function(II, LI) {
          wL(II).disable(LI >>> 0)
        },
        WXgo: function(II) {
          const LI = wL(II).document;
          return WL(LI) ? 0 : IL(LI)
        },
        BotO: function(II, LI, eI, AI, XI) {
          wL(II).drawArraysInstancedANGLE(LI >>> 0, eI, AI, XI)
        },
        L5fC: function(II, LI, eI, AI, XI) {
          wL(II).drawArraysInstanced(LI >>> 0, eI, AI, XI)
        },
        WSel: function(II, LI, eI, AI) {
          wL(II).drawArrays(LI >>> 0, eI, AI)
        },
        MKoZ: function(II, LI, eI, AI) {
          wL(II).drawArrays(LI >>> 0, eI, AI)
        },
        KydG: function(II, LI, eI, AI, XI, aI) {
          wL(II).drawElementsInstancedANGLE(LI >>> 0, eI, AI >>> 0, XI, aI)
        },
        DC5W: function(II, LI, eI, AI, XI, aI) {
          wL(II).drawElementsInstanced(LI >>> 0, eI, AI >>> 0, XI, aI)
        },
        kQZs: function(II, LI, eI, AI, XI) {
          wL(II).drawElements(LI >>> 0, eI, AI >>> 0, XI)
        },
        cwPh: function(II, LI, eI, AI, XI) {
          wL(II).drawElements(LI >>> 0, eI, AI >>> 0, XI)
        },
        C1SR: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
            wL(II).drawImage(wL(LI), eI, AI, XI, aI, KI, SI, fI, GI)
          }), arguments)
        },
        f6JY: function(II) {
          return wL(II).drawingBufferHeight
        },
        UrLm: function(II) {
          return wL(II).drawingBufferWidth
        },
        wdiN: function(II, LI) {
          wL(II).enableVertexAttribArray(LI >>> 0)
        },
        IUEG: function(II, LI) {
          wL(II).enableVertexAttribArray(LI >>> 0)
        },
        sEl7: function(II, LI) {
          wL(II).enable(LI >>> 0)
        },
        nusi: function(II, LI) {
          wL(II).enable(LI >>> 0)
        },
        mGL4: function(II, LI) {
          wL(II).endQuery(LI >>> 0)
        },
        uijd: function(II) {
          wL(II).endTransformFeedback()
        },
        wcVl: function(II) {
          console.error(wL(II))
        },
        SkN0: function(II, LI) {
          console.error(JL(II, LI))
        },
        Puo5: function(II, LI, eI) {
          const AI = wL(II).fenceSync(LI >>> 0, eI >>> 0);
          return WL(AI) ? 0 : IL(AI)
        },
        cLMN: function(II) {
          wL(II).flush()
        },
        HgbO: function(II) {
          wL(II).flush()
        },
        f488: function(II, LI, eI, AI, XI) {
          wL(II).framebufferRenderbuffer(LI >>> 0, eI >>> 0, AI >>> 0, wL(XI))
        },
        UxW0: function(II, LI, eI, AI, XI) {
          wL(II).framebufferRenderbuffer(LI >>> 0, eI >>> 0, AI >>> 0, wL(XI))
        },
        tTau: function(II, LI, eI, AI, XI, aI) {
          wL(II).framebufferTexture2D(LI >>> 0, eI >>> 0, AI >>> 0, wL(XI), aI)
        },
        XBZY: function(II, LI, eI, AI, XI, aI) {
          wL(II).framebufferTexture2D(LI >>> 0, eI >>> 0, AI >>> 0, wL(XI), aI)
        },
        TOP0: function(II, LI, eI, AI, XI, aI) {
          wL(II).framebufferTextureLayer(LI >>> 0, eI >>> 0, wL(AI), XI, aI)
        },
        fNgk: function(II, LI) {
          wL(II).frontFace(LI >>> 0)
        },
        F0cn: function(II, LI) {
          wL(II).frontFace(LI >>> 0)
        },
        ArWP: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
            return wL(II).gameCall(LI >>> 0, eI, AI, XI, aI, KI, SI, fI, GI)
          }), arguments)
        },
        TePD: function(II, LI) {
          wL(II).generateMipmap(LI >>> 0)
        },
        QNIk: function(II, LI) {
          wL(II).generateMipmap(LI >>> 0)
        },
        iRCR: function() {
          return mL((function(II, LI, eI, AI) {
            return IL(wL(II).getActiveUniformBlockParameter(wL(LI), eI >>> 0, AI >>> 0))
          }), arguments)
        },
        kyag: function(II, LI, eI, AI) {
          wL(II).getBufferSubData(LI >>> 0, eI, wL(AI))
        },
        xz6k: function() {
          return mL((function(II, LI, eI, AI) {
            const XI = wL(II).getContext(JL(LI, eI), wL(AI));
            return WL(XI) ? 0 : IL(XI)
          }), arguments)
        },
        FJDT: function() {
          return mL((function(II, LI, eI, AI) {
            const XI = wL(II).getContext(JL(LI, eI), wL(AI));
            return WL(XI) ? 0 : IL(XI)
          }), arguments)
        },
        qPNN: function() {
          return mL((function(II, LI, eI) {
            const AI = wL(II).getContext(JL(LI, eI));
            return WL(AI) ? 0 : IL(AI)
          }), arguments)
        },
        tzpI: function(II) {
          return wL(II).getError()
        },
        bPPF: function(II) {
          return wL(II).getError()
        },
        kjPh: function() {
          return mL((function(II, LI, eI) {
            const AI = wL(II).getExtension(JL(LI, eI));
            return WL(AI) ? 0 : IL(AI)
          }), arguments)
        },
        VNnL: function() {
          return mL((function(II, LI, eI, AI) {
            const XI = wL(LI).getItem(JL(eI, AI));
            var aI = WL(XI) ? 0 : NL(XI, YL.cyXA, YL.d8kg),
              KI = rL;
            uL().setInt32(II + 4, KI, !0), uL().setInt32(II + 0, aI, !0)
          }), arguments)
        },
        NJa6: function() {
          return mL((function(II, LI) {
            return IL(wL(II).getParameter(LI >>> 0))
          }), arguments)
        },
        TkpQ: function() {
          return mL((function(II, LI) {
            return IL(wL(II).getParameter(LI >>> 0))
          }), arguments)
        },
        bp8k: function(II, LI, eI) {
          const AI = wL(LI).getProgramInfoLog(wL(eI));
          var XI = WL(AI) ? 0 : NL(AI, YL.cyXA, YL.d8kg),
            aI = rL;
          uL().setInt32(II + 4, aI, !0), uL().setInt32(II + 0, XI, !0)
        },
        pYTJ: function(II, LI, eI) {
          const AI = wL(LI).getProgramInfoLog(wL(eI));
          var XI = WL(AI) ? 0 : NL(AI, YL.cyXA, YL.d8kg),
            aI = rL;
          uL().setInt32(II + 4, aI, !0), uL().setInt32(II + 0, XI, !0)
        },
        HTuo: function(II, LI, eI) {
          return IL(wL(II).getProgramParameter(wL(LI), eI >>> 0))
        },
        OAWy: function(II, LI, eI) {
          return IL(wL(II).getProgramParameter(wL(LI), eI >>> 0))
        },
        syxp: function() {
          return mL((function(II, LI, eI, AI) {
            const XI = NL(wL(LI).getPropertyValue(JL(eI, AI)), YL.cyXA, YL.d8kg),
              aI = rL;
            uL().setInt32(II + 4, aI, !0), uL().setInt32(II + 0, XI, !0)
          }), arguments)
        },
        YHAR: function(II, LI, eI) {
          return IL(wL(II).getQueryParameter(wL(LI), eI >>> 0))
        },
        AMLt: function(II, LI, eI) {
          const AI = wL(LI).getShaderInfoLog(wL(eI));
          var XI = WL(AI) ? 0 : NL(AI, YL.cyXA, YL.d8kg),
            aI = rL;
          uL().setInt32(II + 4, aI, !0), uL().setInt32(II + 0, XI, !0)
        },
        qHw8: function(II, LI, eI) {
          const AI = wL(LI).getShaderInfoLog(wL(eI));
          var XI = WL(AI) ? 0 : NL(AI, YL.cyXA, YL.d8kg),
            aI = rL;
          uL().setInt32(II + 4, aI, !0), uL().setInt32(II + 0, XI, !0)
        },
        Za3I: function(II, LI, eI) {
          return IL(wL(II).getShaderParameter(wL(LI), eI >>> 0))
        },
        mC4u: function(II, LI, eI) {
          return IL(wL(II).getShaderParameter(wL(LI), eI >>> 0))
        },
        CatK: function(II) {
          const LI = wL(II).getSupportedExtensions();
          return WL(LI) ? 0 : IL(LI)
        },
        ZDFL: function(II, LI, eI) {
          return IL(wL(II).getSyncParameter(wL(LI), eI >>> 0))
        },
        FwKm: function(II, LI, eI, AI) {
          return wL(II).getUniformBlockIndex(wL(LI), JL(eI, AI))
        },
        wbyD: function(II, LI, eI, AI) {
          const XI = wL(II).getUniformLocation(wL(LI), JL(eI, AI));
          return WL(XI) ? 0 : IL(XI)
        },
        oIkF: function(II, LI, eI, AI) {
          const XI = wL(II).getUniformLocation(wL(LI), JL(eI, AI));
          return WL(XI) ? 0 : IL(XI)
        },
        CLL0: function() {
          return mL((function(II, LI) {
            return IL(Reflect.get(wL(II), wL(LI)))
          }), arguments)
        },
        NEwC: function(II, LI) {
          return IL(wL(II)[LI >>> 0])
        },
        rqdL: function(II, LI, eI, AI) {
          const XI = wL(LI).get(JL(eI, AI));
          var aI = WL(XI) ? 0 : NL(XI, YL.cyXA, YL.d8kg),
            KI = rL;
          uL().setInt32(II + 4, KI, !0), uL().setInt32(II + 0, aI, !0)
        },
        VdMJ: function(II, LI) {
          return IL(wL(II)[LI >>> 0])
        },
        XYKj: function() {
          return mL((function(II, LI) {
            return Reflect.has(wL(II), wL(LI))
          }), arguments)
        },
        f64I: function(II) {
          return wL(II).height
        },
        gfWc: function(II) {
          return wL(II).height
        },
        JSzD: function(II) {
          return wL(II).height
        },
        bm8b: function(II) {
          console.info(wL(II))
        },
        En61: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof CanvasRenderingContext2D
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        MAex: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof Error
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        uDat: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof HTMLCanvasElement
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        bqgZ: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof ImageBitmap
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        rjtN: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof OffscreenCanvas
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        ZAiA: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof Performance
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        yCB3: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof WebGL2RenderingContext
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        Eczx: function(II) {
          let LI;
          try {
            LI = wL(II) instanceof Window
          } catch (eI) {
            LI = !1
          }
          return LI
        },
        qcRb: function() {
          return mL((function(II, LI, eI) {
            wL(II).invalidateFramebuffer(LI >>> 0, wL(eI))
          }), arguments)
        },
        kSTQ: function(II) {
          return Array.isArray(wL(II))
        },
        YCBY: function(II) {
          return wL(II).isContextLost()
        },
        V3ox: function(II) {
          return wL(II).length
        },
        the8: function(II) {
          return wL(II).length
        },
        q5Zf: function(II, LI) {
          wL(II).linkProgram(wL(LI))
        },
        HRAz: function(II, LI) {
          wL(II).linkProgram(wL(LI))
        },
        KDeG: function() {
          return mL((function(II) {
            const LI = wL(II).localStorage;
            return WL(LI) ? 0 : IL(LI)
          }), arguments)
        },
        H3Yj: function(II) {
          return IL(wL(II).location)
        },
        sPn3: function(II) {
          wL(II).loseContext()
        },
        Ajqg: function(II) {
          return IL(wL(II).message)
        },
        ggZw: function(II, LI, eI, AI, XI, aI, KI, SI, fI) {
          wL(II).multiDrawArraysWEBGL(LI >>> 0, aL(eI, AI), XI >>> 0, aL(aI, KI), SI >>> 0, fI)
        },
        aQP8: function(II) {
          return IL(wL(II).name)
        },
        SGl5: function(II, LI) {
          return IL(new Error(JL(II, LI)))
        },
        H6jb: function() {
          return IL(new Object)
        },
        BlCw: function() {
          return mL((function(II, LI) {
            return IL(new OffscreenCanvas(II >>> 0, LI >>> 0))
          }), arguments)
        },
        hZEi: function() {
          return IL(new Array)
        },
        rlt8: function(II, LI) {
          return IL(new Uint8Array(fL(II, LI)))
        },
        PrIb: function(II, LI) {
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
                  YL.p9bs(II, LI, IL(eI), IL(AI))
                }(AI, eI.b, II, LI)
              } finally {
                eI.a = AI
              }
            }));
            return IL(AI)
          } finally {
            eI.a = 0
          }
        },
        vKVQ: function() {
          return mL((function(II, LI) {
            return IL(new URLSearchParams(JL(II, LI)))
          }), arguments)
        },
        eLUn: function() {
          return performance.now()
        },
        C5Fa: function(II) {
          return Performance.prototype.now.call(wL(II))
        },
        su7T: function() {
          return Date.now()
        },
        bHKc: function() {
          return Date.now()
        },
        SNKJ: function(II, LI, eI) {
          wL(II).pixelStorei(LI >>> 0, eI)
        },
        D6bc: function(II, LI, eI) {
          wL(II).pixelStorei(LI >>> 0, eI)
        },
        syoq: function(II, LI, eI) {
          wL(II).polygonOffset(LI, eI)
        },
        opfc: function(II, LI, eI) {
          wL(II).polygonOffset(LI, eI)
        },
        v13K: function(II) {
          wL(II).preventDefault()
        },
        u2SG: function(II, LI, eI, AI) {
          return wL(II).probe(LI >>> 0, eI >>> 0, AI >>> 0)
        },
        izyI: function(II, LI, eI) {
          Uint8Array.prototype.set.call(fL(II, LI), wL(eI))
        },
        yJUM: function(II, LI) {
          return wL(II).push(wL(LI))
        },
        Gs06: function(II) {
          return IL(wL(II).queueMicrotask)
        },
        wbyh: function(II) {
          queueMicrotask(wL(II))
        },
        QrqZ: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI) {
            wL(II).readPixels(LI, eI, AI, XI, aI >>> 0, KI >>> 0, wL(SI))
          }), arguments)
        },
        SGry: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI) {
            wL(II).readPixels(LI, eI, AI, XI, aI >>> 0, KI >>> 0, wL(SI))
          }), arguments)
        },
        WIq4: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI) {
            wL(II).readPixels(LI, eI, AI, XI, aI >>> 0, KI >>> 0, SI)
          }), arguments)
        },
        SZKG: function() {
          return mL((function(II, LI, eI, AI) {
            wL(II).removeEventListener(JL(LI, eI), wL(AI))
          }), arguments)
        },
        GfTZ: function(II, LI, eI, AI, XI, aI) {
          wL(II).renderbufferStorageMultisample(LI >>> 0, eI, AI >>> 0, XI, aI)
        },
        xuHx: function(II, LI, eI, AI, XI) {
          wL(II).renderbufferStorage(LI >>> 0, eI >>> 0, AI, XI)
        },
        gNEq: function(II, LI, eI, AI, XI) {
          wL(II).renderbufferStorage(LI >>> 0, eI >>> 0, AI, XI)
        },
        pSkt: function(II) {
          return IL(KI.__wrap(II))
        },
        C2f2: function(II) {
          return IL(Promise.resolve(wL(II)))
        },
        wTPx: function(II) {
          wL(II).restoreContext()
        },
        Ep2q: function(II, LI, eI, AI) {
          wL(II).samplerParameterf(wL(LI), eI >>> 0, AI)
        },
        nHLb: function(II, LI, eI, AI) {
          wL(II).samplerParameteri(wL(LI), eI >>> 0, AI)
        },
        gCAv: function() {
          return mL((function(II, LI) {
            const eI = NL(wL(LI).search, YL.cyXA, YL.d8kg),
              AI = rL;
            uL().setInt32(II + 4, AI, !0), uL().setInt32(II + 0, eI, !0)
          }), arguments)
        },
        AAHj: function() {
          return mL((function(II, LI, eI) {
            return wL(II).setTimeout(wL(LI), eI)
          }), arguments)
        },
        QROL: function() {
          return mL((function(II, LI, eI) {
            return Reflect.set(wL(II), wL(LI), wL(eI))
          }), arguments)
        },
        KOMX: function(II, LI) {
          wL(II).alpha = 0 !== LI
        },
        ad5u: function(II, LI) {
          wL(II).antialias = 0 !== LI
        },
        ZToj: function(II, LI) {
          wL(II).depth = 0 !== LI
        },
        myDI: function(II, LI) {
          wL(II).height = LI >>> 0
        },
        OW7M: function(II, LI) {
          wL(II).height = LI >>> 0
        },
        Ozmv: function(II, LI) {
          wL(II).powerPreference = qI[LI]
        },
        QD4m: function(II, LI) {
          wL(II).premultipliedAlpha = 0 !== LI
        },
        Eb64: function(II, LI) {
          wL(II).preserveDrawingBuffer = 0 !== LI
        },
        gYGC: function(II, LI) {
          wL(II).stencil = 0 !== LI
        },
        DdQY: function(II, LI) {
          wL(II).width = LI >>> 0
        },
        M0zl: function(II, LI) {
          wL(II).width = LI >>> 0
        },
        yMEu: function(II, LI, eI, AI) {
          wL(II).shaderSource(wL(LI), JL(eI, AI))
        },
        oY4M: function(II, LI, eI, AI) {
          wL(II).shaderSource(wL(LI), JL(eI, AI))
        },
        d1tO: function() {
          const II = "undefined" === typeof global ? null : global;
          return WL(II) ? 0 : IL(II)
        },
        vbxF: function() {
          const II = "undefined" === typeof globalThis ? null : globalThis;
          return WL(II) ? 0 : IL(II)
        },
        xv8u: function() {
          const II = "undefined" === typeof self ? null : self;
          return WL(II) ? 0 : IL(II)
        },
        tIzg: function() {
          const II = "undefined" === typeof window ? null : window;
          return WL(II) ? 0 : IL(II)
        },
        jw7h: function(II) {
          return IL(wL(II).style)
        },
        Xb12: function(II, LI, eI) {
          return IL(wL(II).subarray(LI >>> 0, eI >>> 0))
        },
        bX63: function(II, LI, eI, AI) {
          wL(II).texParameterf(LI >>> 0, eI >>> 0, AI)
        },
        Ts75: function(II, LI, eI, AI) {
          wL(II).texParameterf(LI >>> 0, eI >>> 0, AI)
        },
        iab5: function(II, LI, eI, AI) {
          wL(II).texParameteri(LI >>> 0, eI >>> 0, AI)
        },
        Lyca: function(II, LI, eI, AI) {
          wL(II).texParameteri(LI >>> 0, eI >>> 0, AI)
        },
        C2Jh: function(II, LI, eI, AI, XI, aI) {
          wL(II).texStorage2D(LI >>> 0, eI, AI >>> 0, XI, aI)
        },
        JLMp: function(II, LI, eI, AI, XI, aI, KI) {
          wL(II).texStorage3D(LI >>> 0, eI, AI >>> 0, XI, aI, KI)
        },
        TYF6: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
            wL(II).texSubImage2D(LI >>> 0, eI, AI, XI, aI, KI, SI >>> 0, fI >>> 0, wL(GI))
          }), arguments)
        },
        sM5e: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
            wL(II).texSubImage2D(LI >>> 0, eI, AI, XI, aI, KI, SI >>> 0, fI >>> 0, wL(GI))
          }), arguments)
        },
        Acce: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
            wL(II).texSubImage2D(LI >>> 0, eI, AI, XI, aI, KI, SI >>> 0, fI >>> 0, wL(GI))
          }), arguments)
        },
        ABoE: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
            wL(II).texSubImage2D(LI >>> 0, eI, AI, XI, aI, KI, SI >>> 0, fI >>> 0, wL(GI))
          }), arguments)
        },
        E4JH: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI) {
            wL(II).texSubImage3D(LI >>> 0, eI, AI, XI, aI, KI, SI, fI, GI >>> 0, uI >>> 0, wL(yI))
          }), arguments)
        },
        TTnR: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI) {
            wL(II).texSubImage3D(LI >>> 0, eI, AI, XI, aI, KI, SI, fI, GI >>> 0, uI >>> 0, wL(yI))
          }), arguments)
        },
        HTBM: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI) {
            wL(II).texSubImage3D(LI >>> 0, eI, AI, XI, aI, KI, SI, fI, GI >>> 0, uI >>> 0, wL(yI))
          }), arguments)
        },
        NatN: function() {
          return mL((function(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI) {
            wL(II).texSubImage3D(LI >>> 0, eI, AI, XI, aI, KI, SI, fI, GI >>> 0, uI >>> 0, wL(yI))
          }), arguments)
        },
        IaRG: function(II, LI) {
          return IL(wL(II).then(wL(LI)))
        },
        nkMM: function(II, LI, eI, AI) {
          wL(II).transformFeedbackVaryings(wL(LI), wL(eI), AI >>> 0)
        },
        RQHl: function(II, LI, eI) {
          wL(II).uniform1f(wL(LI), eI)
        },
        Lsvq: function(II, LI, eI) {
          wL(II).uniform1f(wL(LI), eI)
        },
        RFXz: function(II, LI, eI) {
          wL(II).uniform1i(wL(LI), eI)
        },
        Wvu1: function(II, LI, eI) {
          wL(II).uniform1i(wL(LI), eI)
        },
        MrSG: function(II, LI, eI) {
          wL(II).uniform1ui(wL(LI), eI >>> 0)
        },
        DDyX: function(II, LI, eI, AI) {
          wL(II).uniform2f(wL(LI), eI, AI)
        },
        XPol: function(II, LI, eI, AI) {
          wL(II).uniform2f(wL(LI), eI, AI)
        },
        SCb6: function(II, LI, eI, AI) {
          wL(II).uniformBlockBinding(wL(LI), eI >>> 0, AI >>> 0)
        },
        sLgs: function(II, LI) {
          wL(II).useProgram(wL(LI))
        },
        yTZZ: function(II, LI) {
          wL(II).useProgram(wL(LI))
        },
        Dxoe: function(II, LI, eI, AI, XI, aI) {
          wL(II).vertexAttrib4f(LI >>> 0, eI, AI, XI, aI)
        },
        YoMl: function(II, LI, eI, AI, XI, aI) {
          wL(II).vertexAttrib4f(LI >>> 0, eI, AI, XI, aI)
        },
        IfEw: function(II, LI, eI) {
          wL(II).vertexAttribDivisorANGLE(LI >>> 0, eI >>> 0)
        },
        CNpi: function(II, LI, eI) {
          wL(II).vertexAttribDivisor(LI >>> 0, eI >>> 0)
        },
        RiJT: function(II, LI, eI, AI, XI, aI) {
          wL(II).vertexAttribI4i(LI >>> 0, eI, AI, XI, aI)
        },
        jDIJ: function(II, LI, eI, AI, XI, aI) {
          wL(II).vertexAttribI4ui(LI >>> 0, eI >>> 0, AI >>> 0, XI >>> 0, aI >>> 0)
        },
        sM5x: function(II, LI, eI, AI, XI, aI) {
          wL(II).vertexAttribIPointer(LI >>> 0, eI, AI >>> 0, XI, aI)
        },
        CGy4: function(II, LI, eI, AI, XI, aI, KI) {
          wL(II).vertexAttribPointer(LI >>> 0, eI, AI >>> 0, 0 !== XI, aI, KI)
        },
        MW6n: function(II, LI, eI, AI, XI, aI, KI) {
          wL(II).vertexAttribPointer(LI >>> 0, eI, AI >>> 0, 0 !== XI, aI, KI)
        },
        CIKA: function(II, LI, eI, AI, XI) {
          wL(II).viewport(LI, eI, AI, XI)
        },
        JiQT: function(II, LI, eI, AI, XI) {
          wL(II).viewport(LI, eI, AI, XI)
        },
        IXMJ: function(II, LI) {
          console.warn(JL(II, LI))
        },
        Bx0N: function(II) {
          return wL(II).width
        },
        GxCB: function(II) {
          return wL(II).width
        },
        tP4h: function(II) {
          return wL(II).width
        },
        Sgzk: function(II, LI) {
          return IL(FL(II, LI, RI))
        },
        GGZc: function(II, LI) {
          return IL(FL(II, LI, rI))
        },
        lpDH: function(II, LI) {
          return IL(FL(II, LI, YI))
        },
        GqSl: function(II) {
          return IL(II)
        },
        PBJj: function(II, LI) {
          var eI, AI;
          return IL((eI = II, AI = LI, eI >>>= 0, (null !== yL && 0 !== yL.byteLength || (yL = new Float32Array(YL.memory.buffer)), yL).subarray(eI / 4, eI / 4 + AI)))
        },
        Lmor: function(II, LI) {
          var eI, AI;
          return IL((eI = II, AI = LI, eI >>>= 0, (null !== vL && 0 !== vL.byteLength || (vL = new Int16Array(YL.memory.buffer)), vL).subarray(eI / 2, eI / 2 + AI)))
        },
        FaJl: function(II, LI) {
          return IL(aL(II, LI))
        },
        mz0J: function(II, LI) {
          var eI, AI;
          return IL((eI = II, AI = LI, eI >>>= 0, hL().subarray(eI / 2, eI / 2 + AI)))
        },
        bc6M: function(II, LI) {
          return IL(SL(II, LI))
        },
        PZwH: function(II, LI) {
          return IL(fL(II, LI))
        },
        yhok: function(II, LI) {
          return IL(JL(II, LI))
        },
        ZKxe: function(II) {
          return IL(wL(II))
        },
        GbSu: function(II) {
          ZL(II)
        },
        GEds: II || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        UabY: LI
      }
    }

    function YI(II, LI) {
      YL.IWpI(II, LI)
    }

    function rI(II, LI, eI) {
      YL.p2FG(II, LI, IL(eI))
    }

    function RI(II, LI, eI) {
      const AI = YL.Kf3u(II, LI, IL(eI));
      if (AI[1]) throw ZL(AI[0])
    }
    Symbol.dispose && (KI.prototype[Symbol.dispose] = KI.prototype.free);
    const qI = ["default", "low-power", "high-performance"];
    let tI = 0;

    function gI(II) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const LI = tI;
      return new FinalizationRegistry((eI => {
        LI === tI && void 0 !== YL && II(eI)
      }))
    }

    function PI(II) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgl's ${II} was used after its instance was recycled (__wbg_reset)`)
    }
    let bI = gI((II => YL.Tt0W(II, 1))),
      kI = gI((II => YL.JDWC(II, 1))),
      oI = gI((II => YL.cufG(II, 1)));

    function IL(II) {
      sL === UL.length && UL.push(UL.length + 1);
      const LI = sL;
      return sL = UL[LI], UL[LI] = II, LI
    }

    function LL(II, LI) {
      if (!(II instanceof LI)) throw new Error(`expected instance of ${LI.name}`)
    }
    let eL = gI((II => YL.U0A8(II.a, II.b)));

    function AL(II) {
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
        LI > 0 && (eI += AL(II[0]));
        for (let AI = 1; AI < LI; AI++) eI += ", " + AL(II[AI]);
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

    function XL(II, LI) {
      return II >>>= 0, HL().subarray(II / 8, II / 8 + LI)
    }

    function aL(II, LI) {
      return II >>>= 0,
        function() {
          null !== cL && 0 !== cL.byteLength || (cL = new Int32Array(YL.memory.buffer));
          return cL
        }().subarray(II / 4, II / 4 + LI)
    }

    function KL(II, LI) {
      II >>>= 0;
      const eI = uL(),
        AI = [];
      for (let XI = II; XI < II + 4 * LI; XI += 4) AI.push(ZL(eI.getUint32(XI, !0)));
      return AI
    }

    function SL(II, LI) {
      return II >>>= 0, zL().subarray(II / 4, II / 4 + LI)
    }

    function fL(II, LI) {
      return II >>>= 0, CL().subarray(II / 1, II / 1 + LI)
    }
    let GL = null;

    function uL() {
      return null !== GL && GL.buffer === YL.memory.buffer || (GL = new DataView(YL.memory.buffer)), GL
    }
    let yL = null;
    let TL = null;

    function HL() {
      return null !== TL && 0 !== TL.byteLength || (TL = new Float64Array(YL.memory.buffer)), TL
    }
    let vL = null;
    let cL = null;

    function JL(II, LI) {
      return function(II, LI) {
        iL += LI, iL >= QL && (jL = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), jL.decode(), iL = LI);
        return jL.decode(CL().subarray(II, II + LI))
      }(II >>> 0, LI)
    }
    let BL = null;

    function hL() {
      return null !== BL && 0 !== BL.byteLength || (BL = new Uint16Array(YL.memory.buffer)), BL
    }
    let pL = null;

    function zL() {
      return null !== pL && 0 !== pL.byteLength || (pL = new Uint32Array(YL.memory.buffer)), pL
    }
    let dL = null;

    function CL() {
      return null !== dL && 0 !== dL.byteLength || (dL = new Uint8Array(YL.memory.buffer)), dL
    }

    function wL(II) {
      return UL[II]
    }

    function mL(II, LI) {
      try {
        return II.apply(this, LI)
      } catch (eI) {
        YL.TiYJ(IL(eI))
      }
    }
    let UL = new Array(1024).fill(void 0);
    UL.push(void 0, null, !0, !1);
    let sL = UL.length;

    function WL(II) {
      return void 0 === II || null === II
    }

    function FL(II, LI, eI) {
      const AI = {
          a: II,
          b: LI,
          cnt: 1
        },
        XI = tI,
        aI = function() {
          if (XI !== tI) return;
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
        XI === tI && 0 === --AI.cnt && (YL.U0A8(AI.a, AI.b), AI.a = 0, eL.unregister(AI))
      }, eL.register(aI, AI, AI), aI
    }

    function lL(II, LI) {
      const eI = LI(2 * II.length, 2) >>> 0;
      return hL().set(II, eI / 2), rL = II.length, eI
    }

    function nL(II, LI) {
      const eI = LI(4 * II.length, 4) >>> 0;
      return zL().set(II, eI / 4), rL = II.length, eI
    }

    function DL(II, LI) {
      const eI = LI(1 * II.length, 1) >>> 0;
      return CL().set(II, eI / 1), rL = II.length, eI
    }

    function OL(II, LI) {
      const eI = LI(8 * II.length, 8) >>> 0;
      return HL().set(II, eI / 8), rL = II.length, eI
    }

    function ML(II, LI) {
      const eI = LI(4 * II.length, 4) >>> 0,
        AI = uL();
      for (let XI = 0; XI < II.length; XI++) AI.setUint32(eI + 4 * XI, IL(II[XI]), !0);
      return rL = II.length, eI
    }

    function NL(II, LI, eI) {
      if (void 0 === eI) {
        const eI = VL.encode(II),
          AI = LI(eI.length, 1) >>> 0;
        return CL().subarray(AI, AI + eI.length).set(eI), rL = eI.length, AI
      }
      let AI = II.length,
        XI = LI(AI, 1) >>> 0;
      const aI = CL();
      let KI = 0;
      for (; KI < AI; KI++) {
        const LI = II.charCodeAt(KI);
        if (LI > 127) break;
        aI[XI + KI] = LI
      }
      if (KI !== AI) {
        0 !== KI && (II = II.slice(KI)), XI = eI(XI, AI, AI = KI + 3 * II.length, 1) >>> 0;
        const LI = CL().subarray(XI + KI, XI + AI);
        KI += VL.encodeInto(II, LI).written, XI = eI(XI, AI, KI, 1) >>> 0
      }
      return rL = KI, XI
    }

    function ZL(II) {
      const LI = wL(II);
      return function(II) {
        II < 1028 || (UL[II] = sL, sL = II)
      }(II), LI
    }
    let jL = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    jL.decode();
    const QL = 2146435072;
    let iL = 0;
    const VL = new TextEncoder;
    "encodeInto" in VL || (VL.encodeInto = function(II, LI) {
      const eI = VL.encode(II);
      return LI.set(eI), {
        read: II.length,
        written: eI.length
      }
    });
    let EL, xL, YL, rL = 0;

    function RL(II, LI) {
      return xL = II, YL = II.exports, EL = LI, GL = null, yL = null, TL = null, vL = null, cL = null, BL = null, pL = null, dL = null, YL.ENZC(), YL
    }

    function qL(II, LI) {
      if (void 0 !== YL) return YL;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II,
        memory: LI
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const eI = xI(LI);
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return RL(new WebAssembly.Instance(II, eI), II)
    }
    async function tL(II, LI) {
      if (void 0 !== YL) return YL;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II,
        memory: LI
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const eI = xI(LI);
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
      return RL(AI, XI)
    }

    function gL() {
      YL = void 0, xL = void 0, GL = null, yL = null, TL = null, vL = null, cL = null, BL = null, pL = null, dL = null, UL = new Array(1024).fill(void 0), UL.push(void 0, null, !0, !1), sL = UL.length, tI++, bI = gI((II => YL.Tt0W(II, 1))), kI = gI((II => YL.JDWC(II, 1))), oI = gI((II => YL.cufG(II, 1))), eL = gI((II => YL.U0A8(II.a, II.b)))
    }
    const PL = {
      name: "bloxd_wasm_webgl",
      url: () => new eI.U(eI(45180)),
      init: tL,
      bindings: AI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);