export const id = 7;
export const ids = [7];
export const modules = {
  45638: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_webgpu_bg.3d87694c7976f091e891.wasm"
  },
  45634: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      bloxdWasmWebgpu: () => kQ
    });
    var am = {};
    Qm.r(am), Qm.d(am, {
      cF: () => Xm,
      DW: () => Om,
      Renderer: () => nm,
      Hy: () => ZQ,
      sx: () => gm,
      default: () => AQ,
      Qp: () => Ym,
      initSync: () => JQ,
      XQ: () => cm,
      xW: () => Km,
      Ip: () => ym,
      me: () => em,
      xe: () => Fm,
      Qe: () => bm,
      ae: () => Vm,
      Xe: () => Dm,
      Oe: () => um,
      ne: () => Pm,
      dW: () => tm,
      kF: () => Jm,
      ge: () => Am,
      UW: () => Zm,
      wW: () => km,
      iW: () => om,
      jW: () => Sm,
      qW: () => Tm,
      zW: () => rm,
      mq: () => dm,
      kp: () => sm,
      Bp: () => Gm,
      Qq: () => fm,
      Yq: () => hm,
      Fq: () => Um,
      Aq: () => Nm,
      YM: () => wm,
      Ye: () => Im,
      ve: () => Em,
      Zq: () => Bm
    });
    class Xm {
      __destroy_into_raw() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, dx.unregister(this), mm
      }
      free() {
        if (this.__wbg_generation !== Sx) return void(this.__wbg_ptr = 0);
        const mm = this.__destroy_into_raw();
        uQ.XT9n(mm, 0)
      }
      static gM() {
        return uQ.Mv3o() >>> 0
      }
      Iq() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.nE6D(this.__wbg_ptr)
      }
      Mq() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.TgXl(this.__wbg_ptr) >>> 0
      }
      Cz(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.ohZS(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      YL(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.H3Ed(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      cL() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.eBeo(this.__wbg_ptr) >>> 0
      }
      uL(mm, xm, Qm, am, Xm, Om, nm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.sVhs(this.__wbg_ptr, mm, xm, Qm, am, Xm, Om, nm)
      }
      dL(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.ewKx(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      pL() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.whKl(this.__wbg_ptr) >>> 0
      }
      iL() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.O1Vy(this.__wbg_ptr) >>> 0
      }
      mC() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.g8uM(this.__wbg_ptr) >>> 0
      }
      craft(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.hoo5(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      gC(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.YgVV(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      YC() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.ZtQ7(this.__wbg_ptr) >>> 0
      }
      eC(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.MVVG(this.__wbg_ptr, mm) >>> 0
      }
      bC(mm, xm, Qm, am, Xm, Om) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.oPpv(this.__wbg_ptr, mm, xm, Qm, am, Xm, Om) >>> 0
      }
      uC() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.gfSk(this.__wbg_ptr) >>> 0
      }
      JC() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.GBeg(this.__wbg_ptr) >>> 0
      }
      ZC(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.ckGD(this.__wbg_ptr, mm) >>> 0
      }
      rC(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.mLJI(this.__wbg_ptr, mm) >>> 0
      }
      fC(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.yFRz(this.__wbg_ptr, mm) >>> 0
      }
      hC(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.r35G(this.__wbg_ptr, mm) >>> 0
      }
      pC(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.Mete(this.__wbg_ptr, mm) >>> 0
      }
      gR() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.SLPh(this.__wbg_ptr);
        var xm = Bx(mm[0], mm[1]).slice();
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      frame(mm, xm, Qm, am, Xm, Om) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.vRan(this.__wbg_ptr, mm, xm, Qm, am, Xm, Om) >>> 0
      }
      bR(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return 0 !== uQ.kA0e(this.__wbg_ptr, mm)
      }
      JF() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.t7ZS(this.__wbg_ptr) >>> 0
      }
      JR(mm, xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.WamE(this.__wbg_ptr, mm, xm) >>> 0
      }
      kR(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.ntxL(this.__wbg_ptr, mm) >>> 0
      }
      oR() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.Vi4h(this.__wbg_ptr) >>> 0
      }
      rR() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.VEGQ(this.__wbg_ptr) >>> 0
      }
      gF() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.BHET(this.__wbg_ptr) >>> 0
      }
      fR(mm, xm, Qm, am, Xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.jQCW(this.__wbg_ptr, mm, xm, Qm, am, Xm) >>> 0
      }
      wR(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.BsEK(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      lR(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.LpuT(this.__wbg_ptr, mm, xm, Qm, am) >>> 0
      }
      iR(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.S2EW(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      jR(mm, xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.vjGr(this.__wbg_ptr, mm, xm) >>> 0
      }
      nH(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.ozvl(this.__wbg_ptr, mm) >>> 0
      }
      lG() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.adJa(this.__wbg_ptr) >>> 0
      }
      DH() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.fL0Q(this.__wbg_ptr) >>> 0
      }
      eF() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.yl2p(this.__wbg_ptr) >>> 0
      }
      UH(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.mtog(this.__wbg_ptr, mm) >>> 0
      }
      IH() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.HYTW(this.__wbg_ptr) >>> 0
      }
      pH() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.Rqxa(this.__wbg_ptr) >>> 0
      }
      constructor(mm, xm) {
        const Qm = uQ.FX89(mm, xm);
        return this.__wbg_ptr = Qm, this.__wbg_generation = Sx, dx.register(this, this.__wbg_ptr, this), this
      }
      iH(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.u1W9(this.__wbg_ptr, mm) >>> 0
      }
      IF() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.F2zM(this.__wbg_ptr) >>> 0
      }
      WH(mm, xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.IBN1(this.__wbg_ptr, mm, xm) >>> 0
      }
      RH(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.c9BF(this.__wbg_ptr, mm) >>> 0
      }
      Z2(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.J5rG(this.__wbg_ptr, mm, xm, Qm, am) >>> 0
      }
      jH(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.U4nA(this.__wbg_ptr, mm) >>> 0
      }
      O4() {
        this.__wbg_generation !== Sx && rx("cF"), uQ.s0Mj(this.__wbg_ptr)
      }
      K4() {
        this.__wbg_generation !== Sx && rx("cF"), uQ.pAdU(this.__wbg_ptr)
      }
      yF(mm, xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.GOl6(this.__wbg_ptr, mm, xm) >>> 0
      }
      u4(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.rn8D(this.__wbg_ptr, mm)
      }
      o4(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.KLF8(this.__wbg_ptr, mm)
      }
      W4() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.bjJQ(this.__wbg_ptr) >>> 0
      }
      DF() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.vWIS(this.__wbg_ptr) >>> 0
      }
      G9() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.c40E(this.__wbg_ptr) >>> 0
      }
      qL(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.EBNv(this.__wbg_ptr, mm) >>> 0
      }
      I9(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.V348(this.__wbg_ptr, mm) >>> 0
      }
      H0(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.qLTo(this.__wbg_ptr, mm) >>> 0
      }
      N7(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.ZrY5(this.__wbg_ptr, mm) >>> 0
      }
      salvage(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.hjLw(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      K3(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.T0iu(this.__wbg_ptr, mm) >>> 0
      }
      I3() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.aMde(this.__wbg_ptr) >>> 0
      }
      u6(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.rWZO(this.__wbg_ptr, mm) >>> 0
      }
      VF(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.UCxL(this.__wbg_ptr, mm)
      }
      f6(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.sMmZ(this.__wbg_ptr, mm)
      }
      w6(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return 0 !== uQ.ozVL(this.__wbg_ptr, fx(mm))
      }
      I6(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.pqmz(this.__wbg_ptr, mm, xm, Qm, am) >>> 0
      }
      Dp(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        const am = cQ(mm, uQ.a117, uQ.aIbu),
          Xm = PQ,
          Om = nQ(xm, uQ.a117),
          nm = PQ,
          gm = YQ(Qm, uQ.a117),
          Ym = PQ;
        return 0 !== uQ.k1BP(this.__wbg_ptr, am, Xm, Om, nm, gm, Ym)
      }
      H6(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.Ikrd(this.__wbg_ptr, mm)
      }
      Y5(mm, xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return 0 !== uQ.vb35(this.__wbg_ptr, mm, xm)
      }
      o5(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.MMD3(this.__wbg_ptr, mm) >>> 0
      }
      FF(mm, xm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.q7nf(this.__wbg_ptr, mm, xm)
      }
      yR(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.mYDU(this.__wbg_ptr, fx(mm))
      }
      I5(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.x14v(this.__wbg_ptr, mm)
      }
      x_(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.MOsT(this.__wbg_ptr, mm, xm, Qm) >>> 0
      }
      Q_(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.wQoM(this.__wbg_ptr, mm) >>> 0
      }
      n_(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.Pgp4(this.__wbg_ptr, mm)
      }
      XM(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.TiNo(this.__wbg_ptr, mm)
      }
      Y_(mm) {
        this.__wbg_generation !== Sx && rx("cF"), hx(mm, nm), mm.__wbg_generation !== Sx && rx("Renderer");
        var xm = mm.__destroy_into_raw();
        uQ.Lb9e(this.__wbg_ptr, xm)
      }
      e_(mm, xm, Qm, am, Xm, Om) {
        this.__wbg_generation !== Sx && rx("cF");
        var nm = aQ(mm) ? 0 : OQ(mm, uQ.a117),
          gm = PQ;
        const Ym = gQ(xm, uQ.a117),
          cm = PQ,
          Km = vQ(Qm, uQ.a117),
          ym = PQ,
          em = nQ(am, uQ.a117),
          Fm = PQ;
        return 0 !== uQ.qjKm(this.__wbg_ptr, nm, gm, Ym, cm, Km, ym, em, Fm, Xm, Om)
      }
      IG(mm, xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return 0 !== uQ.uAxP(this.__wbg_ptr, mm, xm)
      }
      F_(mm) {
        this.__wbg_generation !== Sx && rx("cF"), uQ.h3Uq(this.__wbg_ptr, !aQ(mm), aQ(mm) ? 0 : mm)
      }
      P_(mm, xm, Qm, am, Xm) {
        this.__wbg_generation !== Sx && rx("cF");
        var Om = aQ(Xm) ? 0 : gQ(Xm, uQ.a117),
          nm = PQ;
        uQ.iF8k(this.__wbg_ptr, mm, xm, Qm, am, Om, nm)
      }
      J_(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("cF");
        const Xm = vQ(mm, uQ.a117),
          Om = PQ,
          nm = nQ(xm, uQ.a117),
          gm = PQ,
          Ym = vQ(Qm, uQ.a117),
          cm = PQ;
        return 0 !== uQ.thJi(this.__wbg_ptr, Xm, Om, nm, gm, Ym, cm, aQ(am) ? 0 : fx(am))
      }
      k_(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        const xm = cQ(mm, uQ.a117, uQ.aIbu),
          Qm = PQ;
        return 0 !== uQ.Kiyy(this.__wbg_ptr, xm, Qm)
      }
      o_() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.l3QV(this.__wbg_ptr);
        return mm === Number.MAX_SAFE_INTEGER ? void 0 : mm
      }
      S_(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.YlGX(this.__wbg_ptr, mm) >>> 0
      }
      rM() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.C59S(this.__wbg_ptr) >>> 0
      }
      T_() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.PFdI(this.__wbg_ptr);
        var xm = Bx(mm[0], mm[1]).slice();
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      r_() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.cmCN(this.__wbg_ptr);
        return 16777215 === mm ? void 0 : 0 !== mm
      }
      bF(mm) {
        this.__wbg_generation !== Sx && rx("cF");
        const xm = uQ.cOpk(this.__wbg_ptr, mm);
        var Qm = wx(xm[0], xm[1]).slice();
        return uQ.mXRi(xm[0], 8 * xm[1], 8), Qm
      }
      f_() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.sX1m(this.__wbg_ptr);
        var xm = Ix(mm[0], mm[1]);
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      dD() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.HILj(this.__wbg_ptr);
        var xm = Bx(mm[0], mm[1]).slice();
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      h_() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.PVg3(this.__wbg_ptr);
        var xm = Ix(mm[0], mm[1]);
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      U_(mm, xm, Qm, am, Xm) {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.gSlU(this.__wbg_ptr, mm, xm, Qm, am, Xm) >>> 0
      }
      N_() {
        this.__wbg_generation !== Sx && rx("cF");
        const mm = uQ.wEn8(this.__wbg_ptr);
        var xm = Ix(mm[0], mm[1]);
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      mR(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("cF");
        const am = nQ(mm, uQ.a117),
          Xm = PQ;
        uQ.zIjk(this.__wbg_ptr, am, Xm, xm, aQ(Qm) ? 16777215 : Qm ? 1 : 0)
      }
      E_() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.OeTc(this.__wbg_ptr) >>> 0
      }
      B_() {
        this.__wbg_generation !== Sx && rx("cF");
        return uQ.D9fa(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Xm.prototype[Symbol.dispose] = Xm.prototype.free);
    class Om {
      __destroy_into_raw() {
        this.__wbg_generation !== Sx && rx("DW");
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, sx.unregister(this), mm
      }
      free() {
        if (this.__wbg_generation !== Sx) return void(this.__wbg_ptr = 0);
        const mm = this.__destroy_into_raw();
        uQ.o1dO(mm, 0)
      }
      attach(mm) {
        this.__wbg_generation !== Sx && rx("DW"), hx(mm, Xm), mm.__wbg_generation !== Sx && rx("cF");
        return 0 !== uQ.mu8F(this.__wbg_ptr, mm.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== Sx && rx("DW");
        return 0 !== uQ.u2um(this.__wbg_ptr)
      }
      close(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        const xm = uQ.jdL9(this.__wbg_ptr, mm);
        var Qm = px(xm[0], xm[1]).slice();
        return uQ.mXRi(xm[0], 1 * xm[1], 1), Qm
      }
      l_() {
        this.__wbg_generation !== Sx && rx("DW");
        return uQ.u0Fy(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== Sx && rx("DW"), uQ.DWmf(this.__wbg_ptr)
      }
      M_(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        return uQ.FvaV(this.__wbg_ptr, mm)
      }
      j_() {
        this.__wbg_generation !== Sx && rx("DW");
        return uQ.ZsaJ(this.__wbg_ptr) >>> 0
      }
      L_() {
        this.__wbg_generation !== Sx && rx("DW");
        return uQ.Qz3k(this.__wbg_ptr) >>> 0
      }
      frame(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        return uQ.KyzD(this.__wbg_ptr, mm) >>> 0
      }
      Y1(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("DW");
        const Xm = gQ(am, uQ.a117),
          Om = PQ;
        return uQ.CtB1(this.__wbg_ptr, mm, xm, Qm, Xm, Om)
      }
      E1() {
        this.__wbg_generation !== Sx && rx("DW");
        return 0 !== uQ.Zfly(this.__wbg_ptr)
      }
      K8(mm, xm) {
        this.__wbg_generation !== Sx && rx("DW");
        const Qm = gQ(xm, uQ.a117),
          am = PQ;
        uQ.V1wE(this.__wbg_ptr, mm, Qm, am)
      }
      constructor() {
        const mm = uQ.vMoV();
        return this.__wbg_ptr = mm, this.__wbg_generation = Sx, sx.register(this, this.__wbg_ptr, this), this
      }
      open(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("DW");
        return 0 !== uQ.zAoM(this.__wbg_ptr, mm, xm, Qm, am)
      }
      orbit(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        const xm = uQ.MJhN(this.__wbg_ptr, mm);
        var Qm = wx(xm[0], xm[1]).slice();
        return uQ.mXRi(xm[0], 8 * xm[1], 8), Qm
      }
      R_() {
        this.__wbg_generation !== Sx && rx("DW");
        const mm = uQ.fP3i(this.__wbg_ptr);
        var xm = Bx(mm[0], mm[1]).slice();
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      replay(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        return uQ.VD3U(this.__wbg_ptr, mm) >>> 0
      }
      resize(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("DW"), uQ.DhDa(this.__wbg_ptr, mm, xm, Qm)
      }
      W8(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        const xm = gQ(mm, uQ.a117),
          Qm = PQ;
        return 0 !== uQ.bDey(this.__wbg_ptr, xm, Qm)
      }
      mmm(mm, xm, Qm, am, Xm, Om) {
        this.__wbg_generation !== Sx && rx("DW");
        const nm = YQ(Qm, uQ.a117),
          gm = PQ,
          Ym = cQ(am, uQ.a117, uQ.aIbu),
          cm = PQ,
          Km = cQ(Xm, uQ.a117, uQ.aIbu),
          ym = PQ,
          em = YQ(Om, uQ.a117),
          Fm = PQ;
        uQ.wbcV(this.__wbg_ptr, mm, xm, nm, gm, Ym, cm, Km, ym, em, Fm)
      }
      Qmm(mm, xm, Qm, am, Xm) {
        this.__wbg_generation !== Sx && rx("DW");
        const Om = cQ(xm, uQ.a117, uQ.aIbu),
          nm = PQ;
        return uQ.iWSm(this.__wbg_ptr, mm, Om, nm, Qm, am, Xm) >>> 0
      }
      amm(mm) {
        this.__wbg_generation !== Sx && rx("DW"), uQ.Nks2(this.__wbg_ptr, mm)
      }
      Xmm(mm, xm, Qm, am, Xm) {
        this.__wbg_generation !== Sx && rx("DW");
        const Om = cQ(Qm, uQ.a117, uQ.aIbu),
          nm = PQ;
        return uQ.WdTV(this.__wbg_ptr, mm, xm, Om, nm, am, Xm) >>> 0
      }
      Omm(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("DW");
        const Xm = cQ(xm, uQ.a117, uQ.aIbu),
          Om = PQ,
          nm = cQ(Qm, uQ.a117, uQ.aIbu),
          gm = PQ,
          Ym = cQ(am, uQ.a117, uQ.aIbu),
          cm = PQ;
        uQ.ELOu(this.__wbg_ptr, mm, Xm, Om, nm, gm, Ym, cm)
      }
      nmm(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("DW"), uQ.kawi(this.__wbg_ptr, mm, xm, Qm, am)
      }
      gmm(mm, xm, Qm, am, Xm) {
        this.__wbg_generation !== Sx && rx("DW");
        const Om = cQ(Qm, uQ.a117, uQ.aIbu),
          nm = PQ,
          gm = cQ(am, uQ.a117, uQ.aIbu),
          Ym = PQ;
        return uQ.Nd6M(this.__wbg_ptr, mm, xm, Om, nm, gm, Ym, Xm) >>> 0
      }
      xmm(mm, xm, Qm, am) {
        this.__wbg_generation !== Sx && rx("DW");
        const Xm = cQ(xm, uQ.a117, uQ.aIbu),
          Om = PQ,
          nm = nQ(Qm, uQ.a117),
          gm = PQ;
        return uQ.DTXN(this.__wbg_ptr, mm, Xm, Om, nm, gm, am) >>> 0
      }
      Y_(mm) {
        this.__wbg_generation !== Sx && rx("DW"), hx(mm, nm), mm.__wbg_generation !== Sx && rx("Renderer");
        var xm = mm.__destroy_into_raw();
        return 0 !== uQ.DSJh(this.__wbg_ptr, xm)
      }
      Ymm(mm, xm, Qm) {
        this.__wbg_generation !== Sx && rx("DW");
        const am = YQ(Qm, uQ.a117),
          Xm = PQ;
        uQ.k8ba(this.__wbg_ptr, mm, xm, am, Xm)
      }
      e_(mm, xm, Qm, am, Xm) {
        this.__wbg_generation !== Sx && rx("DW");
        var Om = aQ(mm) ? 0 : OQ(mm, uQ.a117),
          nm = PQ;
        const gm = gQ(xm, uQ.a117),
          Ym = PQ,
          cm = vQ(Qm, uQ.a117),
          Km = PQ,
          ym = nQ(am, uQ.a117),
          em = PQ;
        return 0 !== uQ.gwNt(this.__wbg_ptr, Om, nm, gm, Ym, cm, Km, ym, em, Xm)
      }
      IG(mm, xm) {
        this.__wbg_generation !== Sx && rx("DW");
        return 0 !== uQ.PaDr(this.__wbg_ptr, mm, xm)
      }
      vmm() {
        this.__wbg_generation !== Sx && rx("DW");
        const mm = uQ.TdME(this.__wbg_ptr);
        var xm = Bx(mm[0], mm[1]).slice();
        return uQ.mXRi(mm[0], 4 * mm[1], 4), xm
      }
      cmm(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        const xm = uQ.ejUJ(this.__wbg_ptr, mm);
        var Qm = px(xm[0], xm[1]).slice();
        return uQ.mXRi(xm[0], 1 * xm[1], 1), Qm
      }
      Kmm(mm) {
        this.__wbg_generation !== Sx && rx("DW");
        const xm = uQ.kqTl(this.__wbg_ptr, mm);
        var Qm = Bx(xm[0], xm[1]).slice();
        return uQ.mXRi(xm[0], 4 * xm[1], 4), Qm
      }
      turn(mm, xm) {
        this.__wbg_generation !== Sx && rx("DW"), uQ.JdtC(this.__wbg_ptr, mm, xm)
      }
    }
    Symbol.dispose && (Om.prototype[Symbol.dispose] = Om.prototype.free);
    class nm {
      static __wrap(mm) {
        const xm = Object.create(nm.prototype);
        return xm.__wbg_ptr = mm, xm.__wbg_generation = Sx, Gx.register(xm, xm.__wbg_ptr, xm), xm
      }
      __destroy_into_raw() {
        this.__wbg_generation !== Sx && rx("Renderer");
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Gx.unregister(this), mm
      }
      free() {
        if (this.__wbg_generation !== Sx) return void(this.__wbg_ptr = 0);
        const mm = this.__destroy_into_raw();
        uQ.YLHq(mm, 0)
      }
    }

    function gm(mm, xm) {
      const Qm = cQ(mm, uQ.a117, uQ.aIbu),
        am = PQ,
        Xm = uQ.yFwR(Qm, am, xm);
      if (Xm[1]) throw KQ(Xm[0])
    }

    function Ym() {
      return 0 !== uQ.kf2q()
    }

    function cm() {
      uQ.QmBc()
    }

    function Km(mm) {
      return uQ.zWz5(mm)
    }

    function ym() {
      return uQ.Hjtz()
    }

    function em() {
      return uQ.CJfM() >>> 0
    }

    function Fm(mm) {
      return 0 !== uQ.TC3j(mm)
    }

    function bm(mm) {
      return 0 !== uQ.R71y(mm)
    }

    function Vm(mm) {
      uQ.oXt3(mm)
    }

    function Dm() {
      return uQ.uiRu() >>> 0
    }

    function um() {
      return uQ.hNmD() >>> 0
    }

    function Pm() {
      return 0 !== uQ.v9O3()
    }

    function tm(mm) {
      uQ.j5yh(aQ(mm) ? 0 : fx(mm))
    }

    function Jm(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um) {
      return KQ(uQ.mVa0(fx(mm), xm, fx(Qm), am, Xm, Om, nm, aQ(gm) ? 16777215 : gm ? 1 : 0, Ym, aQ(cm) ? Number.MAX_SAFE_INTEGER : cm >>> 0, Km, ym, aQ(em) ? Number.MAX_SAFE_INTEGER : em >>> 0, aQ(Fm) ? Number.MAX_SAFE_INTEGER : Fm >>> 0, aQ(bm) ? 16777215 : bm ? 1 : 0, aQ(Vm) ? 16777215 : Vm ? 1 : 0, aQ(Dm) ? 16777215 : Dm ? 1 : 0, aQ(um) ? 16777215 : um ? 1 : 0))
    }

    function Am() {
      return uQ.W9wL() >>> 0
    }

    function Zm(mm, xm) {
      uQ.KFOT(mm, fx(xm))
    }

    function km(mm, xm) {
      uQ.dzTv(mm, fx(xm))
    }

    function om(mm, xm) {
      uQ.IPCG(mm, fx(xm))
    }

    function Sm(mm) {
      uQ.tI4R(mm)
    }

    function Tm(mm) {
      uQ.fFwT(mm)
    }

    function rm(mm) {
      const xm = gQ(mm, uQ.a117),
        Qm = PQ;
      return 0 !== uQ.fymk(xm, Qm)
    }

    function dm(mm) {
      uQ.oecg(mm)
    }

    function sm(mm) {
      var xm = aQ(mm) ? 0 : gQ(mm, uQ.a117),
        Qm = PQ;
      const am = uQ.utkS(xm, Qm);
      let Xm;
      return 0 !== am[0] && (Xm = Ix(am[0], am[1]), uQ.mXRi(am[0], 4 * am[1], 4)), Xm
    }

    function Gm(mm, xm, Qm) {
      uQ.PvCi(mm, xm, Qm)
    }

    function fm(mm) {
      uQ.fnZl(mm)
    }

    function hm() {
      const mm = uQ.APdQ();
      let xm;
      return 0 !== mm[0] && (xm = jx(mm[0], mm[1]), uQ.mXRi(mm[0], 1 * mm[1], 1)), xm
    }

    function Um() {
      const mm = uQ.lzdJ();
      let xm;
      return 0 !== mm[0] && (xm = jx(mm[0], mm[1]), uQ.mXRi(mm[0], 1 * mm[1], 1)), xm
    }

    function Nm() {
      const mm = uQ.Fbe5();
      let xm;
      return 0 !== mm[0] && (xm = jx(mm[0], mm[1]), uQ.mXRi(mm[0], 1 * mm[1], 1)), xm
    }

    function wm(mm, xm) {
      const Qm = uQ.Wlwo(mm, xm);
      let am;
      return 0 !== Qm[0] && (am = jx(Qm[0], Qm[1]), uQ.mXRi(Qm[0], 1 * Qm[1], 1)), am
    }

    function Im() {
      let mm, xm;
      try {
        const Qm = uQ.kS8T();
        return mm = Qm[0], xm = Qm[1], jx(Qm[0], Qm[1])
      } finally {
        uQ.mXRi(mm, xm, 1)
      }
    }

    function Em(mm) {
      uQ.HYpu(fx(mm))
    }

    function Bm() {
      return 0 !== uQ.P1ls()
    }

    function pm(mm) {
      const xm = {
        __proto__: null,
        dqTL: function(mm, xm) {
          return fx(Error(jx(mm, xm)))
        },
        OJx4: function(mm) {
          return fx(Hx(mm).Window)
        },
        TLdv: function(mm) {
          return fx(Hx(mm).WorkerGlobalScope)
        },
        Jw6Y: function(mm, xm) {
          const Qm = cQ(Nx(Hx(xm)), uQ.a117, uQ.aIbu),
            am = PQ;
          Mx().setInt32(mm + 4, am, !0), Mx().setInt32(mm + 0, Qm, !0)
        },
        zl5v: function(mm) {
          return "function" === typeof Hx(mm)
        },
        cm1E: function(mm) {
          return null === Hx(mm)
        },
        sp2N: function(mm) {
          const xm = Hx(mm);
          return "object" === typeof xm && null !== xm
        },
        KGI2: function(mm) {
          return "string" === typeof Hx(mm)
        },
        w7yt: function(mm) {
          return void 0 === Hx(mm)
        },
        UCGo: function(mm, xm) {
          const Qm = Hx(xm),
            am = "number" === typeof Qm ? Qm : void 0;
          Mx().setFloat64(mm + 8, aQ(am) ? 0 : am, !0), Mx().setInt32(mm + 0, !aQ(am), !0)
        },
        bZR5: function(mm) {
          throw KQ(mm)
        },
        VjEZ: function(mm, xm) {
          const Qm = Hx(xm),
            am = "string" === typeof Qm ? Qm : void 0;
          var Xm = aQ(am) ? 0 : cQ(am, uQ.a117, uQ.aIbu),
            Om = PQ;
          Mx().setInt32(mm + 4, Om, !0), Mx().setInt32(mm + 0, Xm, !0)
        },
        WKvo: function(mm, xm) {
          throw new Error(jx(mm, xm))
        },
        lyL3: function(mm) {
          Hx(mm)._wbg_cb_unref()
        },
        ok32: function() {
          return mQ((function(mm, xm, Qm) {
            const am = Hx(mm).barRows(Hx(xm), Qm >>> 0);
            return aQ(am) ? 0 : fx(am)
          }), arguments)
        },
        LQFj: function(mm, xm) {
          return fx(Hx(mm).beginComputePass(Hx(xm)))
        },
        whMf: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).beginRenderPass(Hx(xm)))
          }), arguments)
        },
        BU4o: function() {
          return mQ((function(mm, xm, Qm, am, Xm, Om) {
            return fx(Hx(mm).call(Hx(xm), Hx(Qm), Hx(am), Hx(Xm), Hx(Om)))
          }), arguments)
        },
        kL2N: function() {
          return mQ((function(mm, xm, Qm) {
            return fx(Hx(mm).call(Hx(xm), Hx(Qm)))
          }), arguments)
        },
        N3Vf: function(mm) {
          Hx(mm).call()
        },
        jQg4: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).call(Hx(xm)))
          }), arguments)
        },
        KcRJ: function(mm) {
          Hx(mm).close()
        },
        w8Bc: function() {
          return mQ((function(mm, xm) {
            Hx(mm).configure(Hx(xm))
          }), arguments)
        },
        Odz4: function() {
          return mQ((function(mm, xm, Qm, am, Xm, Om) {
            Hx(mm).copyBufferToBuffer(Hx(xm), Qm, Hx(am), Xm, Om)
          }), arguments)
        },
        SQ5k: function() {
          return mQ((function(mm, xm, Qm, am) {
            Hx(mm).copyExternalImageToTexture(Hx(xm), Hx(Qm), Hx(am))
          }), arguments)
        },
        tQ6p: function() {
          return mQ((function(mm, xm, Qm, am) {
            Hx(mm).copyTextureToTexture(Hx(xm), Hx(Qm), Hx(am))
          }), arguments)
        },
        IfK0: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).createBindGroupLayout(Hx(xm)))
          }), arguments)
        },
        du6X: function(mm, xm) {
          return fx(Hx(mm).createBindGroup(Hx(xm)))
        },
        nMzh: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).createBuffer(Hx(xm)))
          }), arguments)
        },
        Xa7Y: function(mm, xm) {
          return fx(Hx(mm).createCommandEncoder(Hx(xm)))
        },
        r1Ay: function(mm, xm) {
          return fx(Hx(mm).createComputePipeline(Hx(xm)))
        },
        Ww8U: function() {
          return mQ((function(mm, xm, Qm) {
            return fx(Hx(mm).createElement(jx(xm, Qm)))
          }), arguments)
        },
        ZnvH: function(mm, xm) {
          return fx(Hx(mm).createPipelineLayout(Hx(xm)))
        },
        MwKX: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).createQuerySet(Hx(xm)))
          }), arguments)
        },
        UXQy: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).createRenderBundleEncoder(Hx(xm)))
          }), arguments)
        },
        Hc9X: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).createRenderPipeline(Hx(xm)))
          }), arguments)
        },
        Xxgb: function(mm, xm) {
          return fx(Hx(mm).createSampler(Hx(xm)))
        },
        UC5A: function(mm, xm) {
          return fx(Hx(mm).createShaderModule(Hx(xm)))
        },
        qTTx: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).createTexture(Hx(xm)))
          }), arguments)
        },
        Hbsf: function() {
          return mQ((function(mm, xm) {
            return fx(Hx(mm).createView(Hx(xm)))
          }), arguments)
        },
        g3xM: function() {
          return mQ((function(mm, xm) {
            return Reflect.deleteProperty(Hx(mm), Hx(xm))
          }), arguments)
        },
        fWxA: function(mm, xm) {
          const Qm = cQ(Hx(xm).description, uQ.a117, uQ.aIbu),
            am = PQ;
          Mx().setInt32(mm + 4, am, !0), Mx().setInt32(mm + 0, Qm, !0)
        },
        M0bI: function(mm) {
          Hx(mm).destroy()
        },
        twno: function(mm) {
          Hx(mm).destroy()
        },
        yOpC: function(mm, xm, Qm, am) {
          Hx(mm).dispatchWorkgroups(xm >>> 0, Qm >>> 0, am >>> 0)
        },
        qNoM: function(mm) {
          const xm = Hx(mm).document;
          return aQ(xm) ? 0 : fx(xm)
        },
        r8se: function(mm, xm, Qm) {
          Hx(mm).drawIndexedIndirect(Hx(xm), Qm)
        },
        qEru: function(mm, xm, Qm, am, Xm, Om) {
          Hx(mm).drawIndexed(xm >>> 0, Qm >>> 0, am >>> 0, Xm, Om >>> 0)
        },
        IEAd: function(mm, xm, Qm, am, Xm) {
          Hx(mm).draw(xm >>> 0, Qm >>> 0, am >>> 0, Xm >>> 0)
        },
        Azac: function(mm) {
          Hx(mm).end()
        },
        s1eD: function(mm) {
          Hx(mm).end()
        },
        tt8g: function(mm, xm) {
          console.error(jx(mm, xm))
        },
        jqIP: function(mm, xm, Qm) {
          Hx(mm).executeBundles(Ex(xm, Qm))
        },
        aTwo: function(mm) {
          return fx(Hx(mm).features)
        },
        H2IV: function(mm) {
          return fx(Hx(mm).features)
        },
        R3Gr: function(mm) {
          return fx(Hx(mm).finish())
        },
        BoGI: function(mm) {
          return fx(Hx(mm).finish())
        },
        I48p: function(mm, xm) {
          return fx(Hx(mm).finish(Hx(xm)))
        },
        cvEN: function() {
          return mQ((function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm) {
            return Hx(mm).gameCall(xm >>> 0, Qm, am, Xm, Om, nm, gm, Ym, cm)
          }), arguments)
        },
        tgF7: function() {
          return mQ((function(mm, xm, Qm, am) {
            const Xm = Hx(mm).getContext(jx(xm, Qm), Hx(am));
            return aQ(Xm) ? 0 : fx(Xm)
          }), arguments)
        },
        p7b6: function() {
          return mQ((function(mm, xm, Qm, am) {
            const Xm = Hx(mm).getContext(jx(xm, Qm), Hx(am));
            return aQ(Xm) ? 0 : fx(Xm)
          }), arguments)
        },
        EGYJ: function() {
          return mQ((function(mm, xm, Qm) {
            const am = Hx(mm).getContext(jx(xm, Qm));
            return aQ(am) ? 0 : fx(am)
          }), arguments)
        },
        syes: function() {
          return mQ((function(mm, xm, Qm) {
            const am = Hx(mm).getContext(jx(xm, Qm));
            return aQ(am) ? 0 : fx(am)
          }), arguments)
        },
        ZmhB: function() {
          return mQ((function(mm) {
            const xm = Hx(mm).getCurrentTexture();
            return aQ(xm) ? 0 : fx(xm)
          }), arguments)
        },
        uVtY: function() {
          return mQ((function(mm, xm, Qm, am) {
            const Xm = Hx(xm).getItem(jx(Qm, am));
            var Om = aQ(Xm) ? 0 : cQ(Xm, uQ.a117, uQ.aIbu),
              nm = PQ;
            Mx().setInt32(mm + 4, nm, !0), Mx().setInt32(mm + 0, Om, !0)
          }), arguments)
        },
        JUkd: function() {
          return mQ((function(mm, xm, Qm) {
            return fx(Hx(mm).getMappedRange(xm, Qm))
          }), arguments)
        },
        voSk: function(mm) {
          const xm = Hx(mm).getPreferredCanvasFormat();
          return (Jx.indexOf(xm) + 1 || 102) - 1
        },
        abAs: function() {
          return mQ((function(mm, xm) {
            return fx(Reflect.get(Hx(mm), Hx(xm)))
          }), arguments)
        },
        XkfR: function(mm, xm) {
          return fx(Hx(mm)[xm >>> 0])
        },
        EcPd: function(mm, xm, Qm, am) {
          const Xm = Hx(xm).get(jx(Qm, am));
          var Om = aQ(Xm) ? 0 : cQ(Xm, uQ.a117, uQ.aIbu),
            nm = PQ;
          Mx().setInt32(mm + 4, nm, !0), Mx().setInt32(mm + 0, Om, !0)
        },
        kZoK: function(mm) {
          return fx(Hx(mm).gpu)
        },
        RRRR: function() {
          return mQ((function(mm, xm) {
            return Reflect.has(Hx(mm), Hx(xm))
          }), arguments)
        },
        tkZR: function(mm, xm, Qm) {
          return Hx(mm).has(jx(xm, Qm))
        },
        EMl7: function(mm) {
          return Hx(mm).height
        },
        hy1W: function(mm) {
          console.info(Hx(mm))
        },
        N4RR: function(mm) {
          return fx(Hx(mm).info)
        },
        odtR: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof Error
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        yLic: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof GPUOutOfMemoryError
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        EgtF: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof GPUValidationError
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        yFbC: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof HTMLCanvasElement
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        hMa8: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof ImageBitmap
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        J9nh: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof OffscreenCanvas
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        vb5w: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof Performance
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        eu22: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof Promise
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        OxEE: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof TypeError
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        MZUc: function(mm) {
          let xm;
          try {
            xm = Hx(mm) instanceof Window
          } catch (Qm) {
            xm = !1
          }
          return xm
        },
        oXnD: function(mm) {
          return Array.isArray(Hx(mm))
        },
        lUwi: function(mm) {
          return Hx(mm).isFallbackAdapter
        },
        nvBQ: function(mm, xm) {
          return Object.is(Hx(mm), Hx(xm))
        },
        hhPl: function(mm, xm) {
          const Qm = cQ(Hx(xm).label, uQ.a117, uQ.aIbu),
            am = PQ;
          Mx().setInt32(mm + 4, am, !0), Mx().setInt32(mm + 0, Qm, !0)
        },
        R2WJ: function(mm) {
          return Hx(mm).length
        },
        Rw0Z: function(mm) {
          return Hx(mm).length
        },
        YAI8: function(mm) {
          return fx(Hx(mm).limits)
        },
        X2PR: function(mm) {
          return fx(Hx(mm).limits)
        },
        ie0A: function() {
          return mQ((function(mm) {
            const xm = Hx(mm).localStorage;
            return aQ(xm) ? 0 : fx(xm)
          }), arguments)
        },
        YN8V: function(mm) {
          return fx(Hx(mm).location)
        },
        msVB: function(mm) {
          return fx(Hx(mm).lost)
        },
        hSGg: function(mm, xm, Qm, am) {
          return fx(Hx(mm).mapAsync(xm >>> 0, Qm, am))
        },
        YCF8: function(mm) {
          return Hx(mm).maxBindGroupsPlusVertexBuffers
        },
        RNu4: function(mm) {
          return Hx(mm).maxBindGroups
        },
        HjbU: function(mm) {
          return Hx(mm).maxBindingsPerBindGroup
        },
        bK75: function(mm) {
          return Hx(mm).maxBufferSize
        },
        ee2C: function(mm) {
          return Hx(mm).maxColorAttachmentBytesPerSample
        },
        Ur66: function(mm) {
          return Hx(mm).maxColorAttachments
        },
        AwMJ: function(mm) {
          return Hx(mm).maxComputeInvocationsPerWorkgroup
        },
        fUN6: function(mm) {
          return Hx(mm).maxComputeWorkgroupSizeX
        },
        RSDd: function(mm) {
          return Hx(mm).maxComputeWorkgroupSizeY
        },
        CI99: function(mm) {
          return Hx(mm).maxComputeWorkgroupSizeZ
        },
        Ihed: function(mm) {
          return Hx(mm).maxComputeWorkgroupStorageSize
        },
        EQqo: function(mm) {
          return Hx(mm).maxComputeWorkgroupsPerDimension
        },
        xnIU: function(mm) {
          return Hx(mm).maxDynamicStorageBuffersPerPipelineLayout
        },
        xYQh: function(mm) {
          return Hx(mm).maxDynamicUniformBuffersPerPipelineLayout
        },
        uZcA: function(mm) {
          return Hx(mm).maxInterStageShaderVariables
        },
        z1s5: function(mm) {
          return Hx(mm).maxSampledTexturesPerShaderStage
        },
        c63z: function(mm) {
          return Hx(mm).maxSamplersPerShaderStage
        },
        eJ8i: function(mm) {
          return Hx(mm).maxStorageBufferBindingSize
        },
        Z9lA: function(mm) {
          return Hx(mm).maxStorageBuffersPerShaderStage
        },
        hWps: function(mm) {
          return Hx(mm).maxStorageTexturesPerShaderStage
        },
        iGsX: function(mm) {
          return Hx(mm).maxTextureArrayLayers
        },
        asYj: function(mm) {
          return Hx(mm).maxTextureDimension1D
        },
        Uf3z: function(mm) {
          return Hx(mm).maxTextureDimension2D
        },
        xV0x: function(mm) {
          return Hx(mm).maxTextureDimension3D
        },
        NA8m: function(mm) {
          return Hx(mm).maxUniformBufferBindingSize
        },
        Pb8g: function(mm) {
          return Hx(mm).maxUniformBuffersPerShaderStage
        },
        aMgN: function(mm) {
          return Hx(mm).maxVertexAttributes
        },
        yxSn: function(mm) {
          return Hx(mm).maxVertexBufferArrayStride
        },
        qeXk: function(mm) {
          return Hx(mm).maxVertexBuffers
        },
        p4Vj: function(mm, xm) {
          const Qm = cQ(Hx(xm).message, uQ.a117, uQ.aIbu),
            am = PQ;
          Mx().setInt32(mm + 4, am, !0), Mx().setInt32(mm + 0, Qm, !0)
        },
        ze10: function(mm) {
          return fx(Hx(mm).message)
        },
        CxHw: function(mm, xm) {
          const Qm = cQ(Hx(xm).message, uQ.a117, uQ.aIbu),
            am = PQ;
          Mx().setInt32(mm + 4, am, !0), Mx().setInt32(mm + 0, Qm, !0)
        },
        rwq9: function(mm) {
          return Hx(mm).minStorageBufferOffsetAlignment
        },
        Ov5N: function(mm) {
          return Hx(mm).minUniformBufferOffsetAlignment
        },
        OXR0: function(mm) {
          return fx(Hx(mm).name)
        },
        wdpO: function(mm) {
          return fx(Hx(mm).navigator)
        },
        SOp9: function(mm) {
          return fx(Hx(mm).navigator)
        },
        a9yh: function(mm, xm) {
          return fx(new Error(jx(mm, xm)))
        },
        OBiW: function(mm, xm) {
          try {
            var Qm = {
              a: mm,
              b: xm
            };
            const am = new Promise(((mm, xm) => {
              const am = Qm.a;
              Qm.a = 0;
              try {
                return zm(am, Qm.b, mm, xm)
              } finally {
                Qm.a = am
              }
            }));
            return fx(am)
          } finally {
            Qm.a = 0
          }
        },
        Hkqz: function() {
          return fx(new Object)
        },
        Ptn0: function() {
          return mQ((function(mm, xm) {
            return fx(new OffscreenCanvas(mm >>> 0, xm >>> 0))
          }), arguments)
        },
        swNM: function() {
          return fx(new Array)
        },
        M3mV: function(mm, xm) {
          return fx(new Uint8Array(px(mm, xm)))
        },
        NSbu: function() {
          return fx(new Object)
        },
        Eo2h: function(mm, xm) {
          try {
            var Qm = {
              a: mm,
              b: xm
            };
            const am = new Promise(((mm, xm) => {
              const am = Qm.a;
              Qm.a = 0;
              try {
                return zm(am, Qm.b, mm, xm)
              } finally {
                Qm.a = am
              }
            }));
            return fx(am)
          } finally {
            Qm.a = 0
          }
        },
        vleq: function(mm, xm, Qm) {
          return fx(new Uint8Array(Hx(mm), xm >>> 0, Qm >>> 0))
        },
        PeLi: function() {
          return mQ((function(mm, xm) {
            return fx(new URLSearchParams(jx(mm, xm)))
          }), arguments)
        },
        edke: function() {
          return performance.now()
        },
        YMI3: function(mm) {
          return Performance.prototype.now.call(Hx(mm))
        },
        PfBD: function() {
          return Date.now()
        },
        JMn6: function() {
          return Date.now()
        },
        mTrB: function(mm) {
          return fx(Hx(mm).onSubmittedWorkDone())
        },
        sB9D: function(mm) {
          return fx(Hx(mm).popErrorScope())
        },
        YKPg: function(mm) {
          return fx(Hx(mm).popErrorScope())
        },
        uKhm: function(mm, xm, Qm, am) {
          return Hx(mm).probe(xm >>> 0, Qm >>> 0, am >>> 0)
        },
        TNCT: function(mm, xm, Qm) {
          Uint32Array.prototype.set.call(Bx(mm, xm), Hx(Qm))
        },
        vxwB: function(mm, xm, Qm) {
          Uint8Array.prototype.set.call(px(mm, xm), Hx(Qm))
        },
        o2JN: function(mm, xm, Qm) {
          Hx(mm).pushErrorScope(jx(xm, Qm))
        },
        VW3o: function(mm, xm) {
          Hx(mm).pushErrorScope(nx[xm])
        },
        ZWr9: function(mm, xm) {
          return Hx(mm).push(Hx(xm))
        },
        gMcx: function(mm) {
          return fx(Hx(mm).queueMicrotask)
        },
        UeoR: function(mm) {
          queueMicrotask(Hx(mm))
        },
        rK51: function(mm) {
          return fx(Hx(mm).queue)
        },
        Kdef: function(mm) {
          const xm = Hx(mm).reason;
          return (Ox.indexOf(xm) + 1 || 3) - 1
        },
        KgJL: function(mm) {
          return fx(Promise.reject(Hx(mm)))
        },
        pVVb: function(mm) {
          return fx(nm.__wrap(mm))
        },
        bwru: function(mm, xm) {
          return fx(Hx(mm).requestAdapter(Hx(xm)))
        },
        jlcK: function(mm) {
          return fx(Hx(mm).requestAdapter())
        },
        fIbo: function(mm, xm) {
          return fx(Hx(mm).requestDevice(Hx(xm)))
        },
        F2yX: function(mm, xm, Qm, am, Xm, Om) {
          Hx(mm).resolveQuerySet(Hx(xm), Qm >>> 0, am >>> 0, Hx(Xm), Om >>> 0)
        },
        t4FC: function(mm) {
          return fx(Promise.resolve(Hx(mm)))
        },
        U7HZ: function() {
          return mQ((function(mm, xm) {
            const Qm = cQ(Hx(xm).search, uQ.a117, uQ.aIbu),
              am = PQ;
            Mx().setInt32(mm + 4, am, !0), Mx().setInt32(mm + 0, Qm, !0)
          }), arguments)
        },
        W3yo: function() {
          return mQ((function(mm, xm, Qm, am, Xm, Om, nm) {
            Hx(mm).setBindGroup(xm >>> 0, Hx(Qm), Bx(am, Xm), Om, nm >>> 0)
          }), arguments)
        },
        OoCf: function(mm, xm, Qm) {
          Hx(mm).setBindGroup(xm >>> 0, Hx(Qm))
        },
        LRna: function(mm, xm, Qm) {
          Hx(mm).setBindGroup(xm >>> 0, Hx(Qm))
        },
        Ampd: function() {
          return mQ((function(mm, xm, Qm, am, Xm, Om, nm) {
            Hx(mm).setBindGroup(xm >>> 0, Hx(Qm), Bx(am, Xm), Om, nm >>> 0)
          }), arguments)
        },
        wDX7: function(mm, xm, Qm) {
          Hx(mm).setBindGroup(xm >>> 0, Hx(Qm))
        },
        KV5E: function(mm, xm, Qm, am, Xm) {
          Hx(mm).setIndexBuffer(Hx(xm), vx[Qm], am, Xm)
        },
        dSGl: function(mm, xm, Qm, am, Xm) {
          Hx(mm).setIndexBuffer(Hx(xm), vx[Qm], am, Xm)
        },
        COn6: function(mm, xm) {
          Hx(mm).setPipeline(Hx(xm))
        },
        hvjL: function(mm, xm) {
          Hx(mm).setPipeline(Hx(xm))
        },
        opmL: function(mm, xm) {
          Hx(mm).setPipeline(Hx(xm))
        },
        I5pd: function(mm, xm, Qm, am, Xm) {
          Hx(mm).setScissorRect(xm >>> 0, Qm >>> 0, am >>> 0, Xm >>> 0)
        },
        Un7v: function(mm, xm, Qm, am, Xm) {
          Hx(mm).setVertexBuffer(xm >>> 0, Hx(Qm), am, Xm)
        },
        zv7A: function(mm, xm, Qm, am, Xm) {
          Hx(mm).setVertexBuffer(xm >>> 0, Hx(Qm), am, Xm)
        },
        ZnjC: function(mm, xm, Qm, am, Xm, Om, nm) {
          Hx(mm).setViewport(xm, Qm, am, Xm, Om, nm)
        },
        GQhk: function() {
          return mQ((function(mm, xm, Qm) {
            return Reflect.set(Hx(mm), Hx(xm), Hx(Qm))
          }), arguments)
        },
        qvyL: function(mm, xm, Qm) {
          Hx(mm).set(Hx(xm), Qm >>> 0)
        },
        ol1D: function(mm, xm) {
          Hx(mm).a = xm
        },
        cVff: function(mm, xm) {
          Hx(mm).access = Dx[xm]
        },
        LeJL: function(mm, xm) {
          Hx(mm).addressModeU = Lm[xm]
        },
        QDfP: function(mm, xm) {
          Hx(mm).addressModeV = Lm[xm]
        },
        uYu7: function(mm, xm) {
          Hx(mm).addressModeW = Lm[xm]
        },
        CgQ8: function(mm, xm) {
          Hx(mm).alpha = Hx(xm)
        },
        iiwn: function(mm, xm) {
          Hx(mm).alphaMode = xx[xm]
        },
        rMmN: function(mm, xm) {
          Hx(mm).alphaToCoverageEnabled = 0 !== xm
        },
        PECn: function(mm, xm) {
          Hx(mm).arrayLayerCount = xm >>> 0
        },
        QVNN: function(mm, xm) {
          Hx(mm).arrayStride = xm
        },
        meJn: function(mm, xm) {
          Hx(mm).aspect = Px[xm]
        },
        lmeK: function(mm, xm) {
          Hx(mm).aspect = Px[xm]
        },
        JsfH: function(mm, xm, Qm) {
          Hx(mm).attributes = Ex(xm, Qm)
        },
        rwo4: function(mm, xm) {
          Hx(mm).b = xm
        },
        DOAK: function(mm, xm) {
          Hx(mm).baseArrayLayer = xm >>> 0
        },
        kPAE: function(mm, xm) {
          Hx(mm).baseMipLevel = xm >>> 0
        },
        u6eS: function(mm, xm) {
          Hx(mm).beginningOfPassWriteIndex = xm >>> 0
        },
        Wpou: function(mm, xm) {
          Hx(mm).beginningOfPassWriteIndex = xm >>> 0
        },
        mvhT: function(mm, xm, Qm) {
          Hx(mm).bindGroupLayouts = Ex(xm, Qm)
        },
        eUWw: function(mm, xm) {
          Hx(mm).binding = xm >>> 0
        },
        A14T: function(mm, xm) {
          Hx(mm).binding = xm >>> 0
        },
        qm66: function(mm, xm) {
          Hx(mm).blend = Hx(xm)
        },
        uXpO: function(mm, xm) {
          Hx(mm).buffer = Hx(xm)
        },
        kXcM: function(mm, xm) {
          Hx(mm).buffer = Hx(xm)
        },
        dH1C: function(mm, xm, Qm) {
          Hx(mm).buffers = Ex(xm, Qm)
        },
        eJ5W: function(mm, xm) {
          Hx(mm).bytesPerRow = xm >>> 0
        },
        pRx9: function(mm, xm) {
          Hx(mm).clearValue = Hx(xm)
        },
        L4on: function(mm, xm, Qm) {
          Hx(mm).code = jx(xm, Qm)
        },
        aE6J: function(mm, xm) {
          Hx(mm).color = Hx(xm)
        },
        YUES: function(mm, xm, Qm) {
          Hx(mm).colorAttachments = Ex(xm, Qm)
        },
        bl8M: function(mm, xm, Qm) {
          Hx(mm).colorFormats = Ex(xm, Qm)
        },
        ylzM: function(mm, xm) {
          Hx(mm).compare = ax[xm]
        },
        FD6E: function(mm, xm) {
          Hx(mm).compute = Hx(xm)
        },
        BBZf: function(mm, xm) {
          Hx(mm).count = xm >>> 0
        },
        rSXQ: function(mm, xm) {
          Hx(mm).count = xm >>> 0
        },
        f6IR: function(mm, xm) {
          Hx(mm).cullMode = Xx[xm]
        },
        DYmG: function(mm, xm) {
          Hx(mm).depthBias = xm
        },
        cSTE: function(mm, xm) {
          Hx(mm).depthBiasClamp = xm
        },
        zWGp: function(mm, xm) {
          Hx(mm).depthBiasSlopeScale = xm
        },
        xwE5: function(mm, xm) {
          Hx(mm).depthClearValue = xm
        },
        MqPM: function(mm, xm) {
          Hx(mm).depthCompare = ax[xm]
        },
        LoQ5: function(mm, xm) {
          Hx(mm).depthFailOp = Vx[xm]
        },
        ikOf: function(mm, xm) {
          Hx(mm).depthLoadOp = cx[xm]
        },
        tjGb: function(mm, xm) {
          Hx(mm).depthOrArrayLayers = xm >>> 0
        },
        t1SG: function(mm, xm) {
          Hx(mm).depthReadOnly = 0 !== xm
        },
        hMP7: function(mm, xm) {
          Hx(mm).depthReadOnly = 0 !== xm
        },
        i4m2: function(mm, xm) {
          Hx(mm).depthStencilAttachment = Hx(xm)
        },
        wfLZ: function(mm, xm) {
          Hx(mm).depthStencil = Hx(xm)
        },
        uxMQ: function(mm, xm) {
          Hx(mm).depthStencilFormat = Jx[xm]
        },
        WdDY: function(mm, xm) {
          Hx(mm).depthStoreOp = ux[xm]
        },
        Vtir: function(mm, xm) {
          Hx(mm).depthWriteEnabled = 0 !== xm
        },
        csu3: function(mm, xm) {
          Hx(mm).device = Hx(xm)
        },
        BGeH: function(mm, xm) {
          Hx(mm).dimension = tx[xm]
        },
        ycEo: function(mm, xm) {
          Hx(mm).dimension = Zx[xm]
        },
        FK3a: function(mm, xm) {
          Hx(mm).dstFactor = Rm[xm]
        },
        GWpU: function(mm, xm) {
          Hx(mm).endOfPassWriteIndex = xm >>> 0
        },
        RTbM: function(mm, xm) {
          Hx(mm).endOfPassWriteIndex = xm >>> 0
        },
        O6Ob: function(mm, xm, Qm) {
          Hx(mm).entries = Ex(xm, Qm)
        },
        Gy12: function(mm, xm, Qm) {
          Hx(mm).entries = Ex(xm, Qm)
        },
        dl6Q: function(mm, xm, Qm) {
          Hx(mm).entryPoint = jx(xm, Qm)
        },
        GTwt: function(mm, xm, Qm) {
          Hx(mm).entryPoint = jx(xm, Qm)
        },
        aMhn: function(mm, xm, Qm) {
          Hx(mm).entryPoint = jx(xm, Qm)
        },
        m4JL: function(mm, xm) {
          Hx(mm).externalTexture = Hx(xm)
        },
        HTEo: function(mm, xm) {
          Hx(mm).failOp = Vx[xm]
        },
        bmLe: function(mm, xm, Qm) {
          Hx(mm).featureLevel = jx(xm, Qm)
        },
        Jte3: function(mm, xm) {
          Hx(mm).format = Jx[xm]
        },
        S7HY: function(mm, xm) {
          Hx(mm).format = Jx[xm]
        },
        IXo8: function(mm, xm) {
          Hx(mm).format = kx[xm]
        },
        V5bh: function(mm, xm) {
          Hx(mm).format = Jx[xm]
        },
        qgi2: function(mm, xm) {
          Hx(mm).format = Jx[xm]
        },
        MD6K: function(mm, xm) {
          Hx(mm).format = Jx[xm]
        },
        E5pq: function(mm, xm) {
          Hx(mm).format = Jx[xm]
        },
        Qlhs: function(mm, xm) {
          Hx(mm).fragment = Hx(xm)
        },
        V53p: function(mm, xm) {
          Hx(mm).frontFace = Yx[xm]
        },
        iVzP: function(mm, xm) {
          Hx(mm).g = xm
        },
        Rz0e: function(mm, xm) {
          Hx(mm).hasDynamicOffset = 0 !== xm
        },
        KyEA: function(mm, xm) {
          Hx(mm).height = xm >>> 0
        },
        GKHB: function(mm, xm) {
          Hx(mm).height = xm >>> 0
        },
        OGsF: function(mm, xm) {
          Hx(mm).height = xm >>> 0
        },
        sN5m: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        wAD4: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        XEVE: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        h4Qu: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        Ia44: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        Koqx: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        Y05C: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        fUQb: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        UScS: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        D2eK: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        UECv: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        w7gb: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        dLG6: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        vzO9: function(mm, xm, Qm) {
          Hx(mm).label = jx(xm, Qm)
        },
        a5aF: function(mm, xm) {
          Hx(mm).layout = Hx(xm)
        },
        tVIw: function(mm, xm) {
          Hx(mm).layout = Hx(xm)
        },
        hJBu: function(mm, xm) {
          Hx(mm).layout = Hx(xm)
        },
        zkc2: function(mm, xm) {
          Hx(mm).layout = Cm[xm]
        },
        Tgwy: function(mm, xm) {
          Hx(mm).layout = Cm[xm]
        },
        iQrw: function(mm, xm) {
          Hx(mm).loadOp = cx[xm]
        },
        siRL: function(mm, xm) {
          Hx(mm).lodMaxClamp = xm
        },
        S2fd: function(mm, xm) {
          Hx(mm).lodMinClamp = xm
        },
        HXfp: function(mm, xm) {
          Hx(mm).magFilter = gx[xm]
        },
        qNEd: function(mm, xm) {
          Hx(mm).mappedAtCreation = 0 !== xm
        },
        Re1H: function(mm, xm) {
          Hx(mm).mask = xm >>> 0
        },
        UF7O: function(mm, xm) {
          Hx(mm).maxAnisotropy = xm
        },
        YIEB: function(mm, xm) {
          Hx(mm).minBindingSize = xm
        },
        g5G9: function(mm, xm) {
          Hx(mm).minFilter = gx[xm]
        },
        ImKq: function(mm, xm) {
          Hx(mm).mipLevelCount = xm >>> 0
        },
        zTIN: function(mm, xm) {
          Hx(mm).mipLevelCount = xm >>> 0
        },
        UKZB: function(mm, xm) {
          Hx(mm).mipLevel = xm >>> 0
        },
        bZzv: function(mm, xm) {
          Hx(mm).mipmapFilter = Kx[xm]
        },
        hxLJ: function(mm, xm) {
          Hx(mm).mode = Qx[xm]
        },
        BdXr: function(mm, xm) {
          Hx(mm).module = Hx(xm)
        },
        gMOv: function(mm, xm) {
          Hx(mm).module = Hx(xm)
        },
        S0UV: function(mm, xm) {
          Hx(mm).module = Hx(xm)
        },
        GTnE: function(mm, xm) {
          Hx(mm).multisample = Hx(xm)
        },
        jSCx: function(mm, xm) {
          Hx(mm).multisampled = 0 !== xm
        },
        et43: function(mm, xm) {
          Hx(mm).offset = xm
        },
        YRtk: function(mm, xm) {
          Hx(mm).offset = xm
        },
        VNXe: function(mm, xm) {
          Hx(mm).offset = xm
        },
        ynjz: function(mm, xm) {
          Hx(mm).operation = Hm[xm]
        },
        dEsg: function(mm, xm) {
          Hx(mm).origin = Hx(xm)
        },
        jKsm: function(mm, xm) {
          Hx(mm).passOp = Vx[xm]
        },
        jPRm: function(mm, xm) {
          Hx(mm).powerPreference = yx[xm]
        },
        rmdv: function(mm, xm) {
          Hx(mm).primitive = Hx(xm)
        },
        J32I: function(mm, xm) {
          Hx(mm).querySet = Hx(xm)
        },
        xS2s: function(mm, xm) {
          Hx(mm).querySet = Hx(xm)
        },
        EXYT: function(mm, xm) {
          Hx(mm).r = xm
        },
        EGka: function(mm, xm, Qm) {
          Hx(mm).requiredFeatures = Ex(xm, Qm)
        },
        JPQf: function(mm, xm) {
          Hx(mm).requiredLimits = Hx(xm)
        },
        ucj4: function(mm, xm) {
          Hx(mm).resolveTarget = Hx(xm)
        },
        sVsq: function(mm, xm) {
          Hx(mm).resource = Hx(xm)
        },
        iZ1F: function(mm, xm) {
          Hx(mm).resource = Hx(xm)
        },
        TQp2: function(mm, xm) {
          Hx(mm).resource = Hx(xm)
        },
        dqjJ: function(mm, xm) {
          Hx(mm).rowsPerImage = xm >>> 0
        },
        mMzI: function(mm, xm) {
          Hx(mm).sampleCount = xm >>> 0
        },
        ogZ5: function(mm, xm) {
          Hx(mm).sampleCount = xm >>> 0
        },
        gcnD: function(mm, xm) {
          Hx(mm).sampleType = Ax[xm]
        },
        UMgi: function(mm, xm) {
          Hx(mm).sampler = Hx(xm)
        },
        h2yy: function(mm, xm) {
          Hx(mm).shaderLocation = xm >>> 0
        },
        OYXy: function(mm, xm) {
          Hx(mm).size = xm
        },
        PAkg: function(mm, xm) {
          Hx(mm).size = xm
        },
        YTM7: function(mm, xm) {
          Hx(mm).size = Hx(xm)
        },
        lT8P: function(mm, xm) {
          Hx(mm).srcFactor = Rm[xm]
        },
        iWpA: function(mm, xm) {
          Hx(mm).stencilBack = Hx(xm)
        },
        PMyB: function(mm, xm) {
          Hx(mm).stencilClearValue = xm >>> 0
        },
        GPYI: function(mm, xm) {
          Hx(mm).stencilFront = Hx(xm)
        },
        PnVM: function(mm, xm) {
          Hx(mm).stencilLoadOp = cx[xm]
        },
        HuSF: function(mm, xm) {
          Hx(mm).stencilReadMask = xm >>> 0
        },
        PEXh: function(mm, xm) {
          Hx(mm).stencilReadOnly = 0 !== xm
        },
        GuJ1: function(mm, xm) {
          Hx(mm).stencilReadOnly = 0 !== xm
        },
        WjUa: function(mm, xm) {
          Hx(mm).stencilStoreOp = ux[xm]
        },
        x7Rl: function(mm, xm) {
          Hx(mm).stencilWriteMask = xm >>> 0
        },
        X5dW: function(mm, xm) {
          Hx(mm).stepMode = ox[xm]
        },
        TTJG: function(mm, xm) {
          Hx(mm).storageTexture = Hx(xm)
        },
        GLaM: function(mm, xm) {
          Hx(mm).storeOp = ux[xm]
        },
        htJD: function(mm, xm) {
          Hx(mm).stripIndexFormat = vx[xm]
        },
        V6dJ: function(mm, xm, Qm) {
          Hx(mm).targets = Ex(xm, Qm)
        },
        oseL: function(mm, xm) {
          Hx(mm).texture = Hx(xm)
        },
        A0A5: function(mm, xm) {
          Hx(mm).texture = Hx(xm)
        },
        KTmj: function(mm, xm) {
          Hx(mm).timestampWrites = Hx(xm)
        },
        qEGE: function(mm, xm) {
          Hx(mm).timestampWrites = Hx(xm)
        },
        WQyP: function(mm, xm) {
          Hx(mm).toneMapping = Hx(xm)
        },
        IfED: function(mm, xm) {
          Hx(mm).topology = ex[xm]
        },
        TrXC: function(mm, xm) {
          Hx(mm).type = bx[xm]
        },
        plQm: function(mm, xm) {
          Hx(mm).type = mx[xm]
        },
        tfuW: function(mm, xm) {
          Hx(mm).type = Fx[xm]
        },
        VsRo: function(mm, xm) {
          Hx(mm).unclippedDepth = 0 !== xm
        },
        TmBH: function(mm, xm) {
          Hx(mm).usage = xm >>> 0
        },
        jvFt: function(mm, xm) {
          Hx(mm).usage = xm >>> 0
        },
        uZdE: function(mm, xm) {
          Hx(mm).usage = xm >>> 0
        },
        nT17: function(mm, xm) {
          Hx(mm).usage = xm >>> 0
        },
        WeVH: function(mm, xm) {
          Hx(mm).vertex = Hx(xm)
        },
        Bvld: function(mm, xm) {
          Hx(mm).viewDimension = Zx[xm]
        },
        WU4a: function(mm, xm) {
          Hx(mm).viewDimension = Zx[xm]
        },
        uDh3: function(mm, xm, Qm) {
          Hx(mm).viewFormats = Ex(xm, Qm)
        },
        qmxg: function(mm, xm, Qm) {
          Hx(mm).viewFormats = Ex(xm, Qm)
        },
        FeUO: function(mm, xm) {
          Hx(mm).view = Hx(xm)
        },
        YSn2: function(mm, xm) {
          Hx(mm).view = Hx(xm)
        },
        uxIw: function(mm, xm) {
          Hx(mm).visibility = xm >>> 0
        },
        lwNO: function(mm, xm) {
          Hx(mm).width = xm >>> 0
        },
        tqlm: function(mm, xm) {
          Hx(mm).width = xm >>> 0
        },
        IYSI: function(mm, xm) {
          Hx(mm).width = xm >>> 0
        },
        JDUB: function(mm, xm) {
          Hx(mm).writeMask = xm >>> 0
        },
        TIYL: function(mm, xm) {
          Hx(mm).x = xm >>> 0
        },
        jUiH: function(mm, xm) {
          Hx(mm).y = xm >>> 0
        },
        jnOj: function(mm, xm) {
          Hx(mm).z = xm >>> 0
        },
        dEOR: function() {
          const mm = "undefined" === typeof global ? null : global;
          return aQ(mm) ? 0 : fx(mm)
        },
        vAB9: function() {
          const mm = "undefined" === typeof globalThis ? null : globalThis;
          return aQ(mm) ? 0 : fx(mm)
        },
        H9ty: function() {
          const mm = "undefined" === typeof self ? null : self;
          return aQ(mm) ? 0 : fx(mm)
        },
        Aacy: function() {
          const mm = "undefined" === typeof window ? null : window;
          return aQ(mm) ? 0 : fx(mm)
        },
        xAO3: function(mm, xm, Qm) {
          return fx(Hx(mm).subarray(xm >>> 0, Qm >>> 0))
        },
        PNAS: function(mm) {
          return Hx(mm).subgroupMaxSize
        },
        VCI0: function(mm) {
          return Hx(mm).subgroupMinSize
        },
        qlVD: function(mm, xm, Qm) {
          Hx(mm).submit(Ex(xm, Qm))
        },
        HVDj: function() {
          return mQ((function(mm) {
            return Hx(mm).textStamp()
          }), arguments)
        },
        FWOj: function(mm, xm) {
          return fx(Hx(mm).then(Hx(xm)))
        },
        HFH2: function(mm, xm, Qm) {
          return fx(Hx(mm).then(Hx(xm), Hx(Qm)))
        },
        Y3km: function(mm, xm) {
          return fx(Hx(mm).then(Hx(xm)))
        },
        Z2DT: function(mm) {
          Hx(mm).unconfigure()
        },
        YkEr: function(mm) {
          Hx(mm).unmap()
        },
        W7do: function(mm) {
          console.warn(Hx(mm))
        },
        cFMs: function(mm, xm) {
          console.warn(jx(mm, xm))
        },
        AsNe: function(mm) {
          return Hx(mm).width
        },
        mLu1: function() {
          return mQ((function(mm, xm, Qm, am, Xm, Om, nm) {
            Hx(mm).writeBuffer(Hx(xm), Qm, px(am, Xm), Om, nm)
          }), arguments)
        },
        KizT: function() {
          return mQ((function(mm, xm, Qm, am, Xm, Om) {
            Hx(mm).writeTexture(Hx(xm), px(Qm, am), Hx(Xm), Hx(Om))
          }), arguments)
        },
        tNDG: function(mm, xm) {
          return fx(XQ(mm, xm, Mm))
        },
        yn6s: function(mm, xm) {
          return fx(XQ(mm, xm, im))
        },
        d3mh: function(mm, xm) {
          return fx(XQ(mm, xm, Wm))
        },
        DQh2: function(mm, xm) {
          return fx(XQ(mm, xm, lm))
        },
        h8XU: function(mm, xm) {
          return fx(XQ(mm, xm, jm))
        },
        PN4L: function(mm, xm) {
          return fx(XQ(mm, xm, qm))
        },
        naQD: function(mm) {
          return fx(mm)
        },
        TWB5: function(mm, xm) {
          return fx(px(mm, xm))
        },
        S1no: function(mm, xm) {
          return fx(jx(mm, xm))
        },
        eY1P: function(mm) {
          return fx(Hx(mm))
        },
        lY1d: function(mm) {
          KQ(mm)
        },
        r3p0: mm || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        Ybfy: xm
      }
    }

    function lm(mm, xm, Qm) {
      uQ.XHz9(mm, xm, fx(Qm))
    }

    function Mm(mm, xm, Qm) {
      return KQ(uQ.Dkk0(mm, xm, fx(Qm)))
    }

    function im(mm, xm, Qm) {
      const am = uQ.Ep0s(mm, xm, fx(Qm));
      if (am[1]) throw KQ(am[0])
    }

    function Wm(mm, xm, Qm) {
      const am = uQ.caQT(mm, xm, fx(Qm));
      if (am[1]) throw KQ(am[0])
    }

    function jm(mm, xm, Qm) {
      const am = uQ.Gsu8(mm, xm, fx(Qm));
      if (am[1]) throw KQ(am[0])
    }

    function qm(mm, xm, Qm) {
      const am = uQ.rF26(mm, xm, fx(Qm));
      if (am[1]) throw KQ(am[0])
    }

    function zm(mm, xm, Qm, am) {
      uQ.r6U5(mm, xm, fx(Qm), fx(am))
    }
    Symbol.dispose && (nm.prototype[Symbol.dispose] = nm.prototype.free);
    const Lm = ["clamp-to-edge", "repeat", "mirror-repeat"],
      Cm = ["auto"],
      Rm = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"],
      Hm = ["add", "subtract", "reverse-subtract", "min", "max"],
      mx = ["uniform", "storage", "read-only-storage"],
      xx = ["opaque", "premultiplied"],
      Qx = ["standard", "extended"],
      ax = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"],
      Xx = ["none", "front", "back"],
      Ox = ["unknown", "destroyed"],
      nx = ["validation", "out-of-memory", "internal"],
      gx = ["nearest", "linear"],
      Yx = ["ccw", "cw"],
      vx = ["uint16", "uint32"],
      cx = ["load", "clear"],
      Kx = ["nearest", "linear"],
      yx = ["low-power", "high-performance"],
      ex = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"],
      Fx = ["occlusion", "timestamp"],
      bx = ["filtering", "non-filtering", "comparison"],
      Vx = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"],
      Dx = ["write-only", "read-only", "read-write"],
      ux = ["store", "discard"],
      Px = ["all", "stencil-only", "depth-only"],
      tx = ["1d", "2d", "3d"],
      Jx = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"],
      Ax = ["float", "unfilterable-float", "depth", "sint", "uint"],
      Zx = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"],
      kx = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"],
      ox = ["vertex", "instance"];
    let Sx = 0;

    function Tx(mm) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const xm = Sx;
      return new FinalizationRegistry((Qm => {
        xm === Sx && void 0 !== uQ && mm(Qm)
      }))
    }

    function rx(mm) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgpu's ${mm} was used after its instance was recycled (__wbg_reset)`)
    }
    let dx = Tx((mm => uQ.XT9n(mm, 1))),
      sx = Tx((mm => uQ.o1dO(mm, 1))),
      Gx = Tx((mm => uQ.YLHq(mm, 1)));

    function fx(mm) {
      QQ === xQ.length && xQ.push(xQ.length + 1);
      const xm = QQ;
      return QQ = xQ[xm], xQ[xm] = mm, xm
    }

    function hx(mm, xm) {
      if (!(mm instanceof xm)) throw new Error(`expected instance of ${xm.name}`)
    }
    let Ux = Tx((mm => uQ.JpQm(mm.a, mm.b)));

    function Nx(mm) {
      const xm = typeof mm;
      if ("number" == xm || "boolean" == xm || null == mm) return `${mm}`;
      if ("string" == xm) return `"${mm}"`;
      if ("symbol" == xm) {
        const xm = mm.description;
        return null == xm ? "Symbol" : `Symbol(${xm})`
      }
      if ("function" == xm) {
        const xm = mm.name;
        return "string" == typeof xm && xm.length > 0 ? `Function(${xm})` : "Function"
      }
      if (Array.isArray(mm)) {
        const xm = mm.length;
        let Qm = "[";
        xm > 0 && (Qm += Nx(mm[0]));
        for (let am = 1; am < xm; am++) Qm += ", " + Nx(mm[am]);
        return Qm += "]", Qm
      }
      const Qm = /\[object ([^\]]+)\]/.exec(toString.call(mm));
      let am;
      if (!(Qm && Qm.length > 1)) return toString.call(mm);
      if (am = Qm[1], "Object" == am) try {
        return "Object(" + JSON.stringify(mm) + ")"
      } catch (Xm) {
        return "Object"
      }
      return mm instanceof Error ? `${mm.name}: ${mm.message}\n${mm.stack}` : am
    }

    function wx(mm, xm) {
      return mm >>>= 0, Wx().subarray(mm / 8, mm / 8 + xm)
    }

    function Ix(mm, xm) {
      mm >>>= 0;
      const Qm = Mx(),
        am = [];
      for (let Xm = mm; Xm < mm + 4 * xm; Xm += 4) am.push(KQ(Qm.getUint32(Xm, !0)));
      return am
    }

    function Ex(mm, xm) {
      mm >>>= 0;
      const Qm = Mx(),
        am = [];
      for (let Xm = mm; Xm < mm + 4 * xm; Xm += 4) am.push(Hx(Qm.getUint32(Xm, !0)));
      return am
    }

    function Bx(mm, xm) {
      return mm >>>= 0, Lx().subarray(mm / 4, mm / 4 + xm)
    }

    function px(mm, xm) {
      return mm >>>= 0, Rx().subarray(mm / 1, mm / 1 + xm)
    }
    let lx = null;

    function Mx() {
      return null !== lx && lx.buffer === uQ.memory.buffer || (lx = new DataView(uQ.memory.buffer)), lx
    }
    let ix = null;

    function Wx() {
      return null !== ix && 0 !== ix.byteLength || (ix = new Float64Array(uQ.memory.buffer)), ix
    }

    function jx(mm, xm) {
      return function(mm, xm) {
        FQ += xm, FQ >= eQ && (yQ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), yQ.decode(), FQ = xm);
        return yQ.decode(Rx().subarray(mm, mm + xm))
      }(mm >>> 0, xm)
    }
    let qx = null;
    let zx = null;

    function Lx() {
      return null !== zx && 0 !== zx.byteLength || (zx = new Uint32Array(uQ.memory.buffer)), zx
    }
    let Cx = null;

    function Rx() {
      return null !== Cx && 0 !== Cx.byteLength || (Cx = new Uint8Array(uQ.memory.buffer)), Cx
    }

    function Hx(mm) {
      return xQ[mm]
    }

    function mQ(mm, xm) {
      try {
        return mm.apply(this, xm)
      } catch (Qm) {
        uQ.t3pW(fx(Qm))
      }
    }
    let xQ = new Array(1024).fill(void 0);
    xQ.push(void 0, null, !0, !1);
    let QQ = xQ.length;

    function aQ(mm) {
      return void 0 === mm || null === mm
    }

    function XQ(mm, xm, Qm) {
      const am = {
          a: mm,
          b: xm,
          cnt: 1
        },
        Xm = Sx,
        Om = function() {
          if (Xm !== Sx) return;
          am.cnt++;
          const mm = am.a;
          am.a = 0;
          try {
            for (var xm = arguments.length, nm = new Array(xm), gm = 0; gm < xm; gm++) nm[gm] = arguments[gm];
            return Qm(mm, am.b, ...nm)
          } finally {
            am.a = mm, Om._wbg_cb_unref()
          }
        };
      return Om._wbg_cb_unref = () => {
        Xm === Sx && 0 === --am.cnt && (uQ.JpQm(am.a, am.b), am.a = 0, Ux.unregister(am))
      }, Ux.register(Om, am, am), Om
    }

    function OQ(mm, xm) {
      const Qm = xm(2 * mm.length, 2) >>> 0;
      return (null !== qx && 0 !== qx.byteLength || (qx = new Uint16Array(uQ.memory.buffer)), qx).set(mm, Qm / 2), PQ = mm.length, Qm
    }

    function nQ(mm, xm) {
      const Qm = xm(4 * mm.length, 4) >>> 0;
      return Lx().set(mm, Qm / 4), PQ = mm.length, Qm
    }

    function gQ(mm, xm) {
      const Qm = xm(1 * mm.length, 1) >>> 0;
      return Rx().set(mm, Qm / 1), PQ = mm.length, Qm
    }

    function YQ(mm, xm) {
      const Qm = xm(8 * mm.length, 8) >>> 0;
      return Wx().set(mm, Qm / 8), PQ = mm.length, Qm
    }

    function vQ(mm, xm) {
      const Qm = xm(4 * mm.length, 4) >>> 0,
        am = Mx();
      for (let Xm = 0; Xm < mm.length; Xm++) am.setUint32(Qm + 4 * Xm, fx(mm[Xm]), !0);
      return PQ = mm.length, Qm
    }

    function cQ(mm, xm, Qm) {
      if (void 0 === Qm) {
        const Qm = bQ.encode(mm),
          am = xm(Qm.length, 1) >>> 0;
        return Rx().subarray(am, am + Qm.length).set(Qm), PQ = Qm.length, am
      }
      let am = mm.length,
        Xm = xm(am, 1) >>> 0;
      const Om = Rx();
      let nm = 0;
      for (; nm < am; nm++) {
        const xm = mm.charCodeAt(nm);
        if (xm > 127) break;
        Om[Xm + nm] = xm
      }
      if (nm !== am) {
        0 !== nm && (mm = mm.slice(nm)), Xm = Qm(Xm, am, am = nm + 3 * mm.length, 1) >>> 0;
        const xm = Rx().subarray(Xm + nm, Xm + am);
        nm += bQ.encodeInto(mm, xm).written, Xm = Qm(Xm, am, nm, 1) >>> 0
      }
      return PQ = nm, Xm
    }

    function KQ(mm) {
      const xm = Hx(mm);
      return function(mm) {
        mm < 1028 || (xQ[mm] = QQ, QQ = mm)
      }(mm), xm
    }
    let yQ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    yQ.decode();
    const eQ = 2146435072;
    let FQ = 0;
    const bQ = new TextEncoder;
    "encodeInto" in bQ || (bQ.encodeInto = function(mm, xm) {
      const Qm = bQ.encode(mm);
      return xm.set(Qm), {
        read: mm.length,
        written: Qm.length
      }
    });
    let VQ, DQ, uQ, PQ = 0;

    function tQ(mm, xm) {
      return DQ = mm, uQ = mm.exports, VQ = xm, lx = null, ix = null, qx = null, zx = null, Cx = null, uQ.OcMA(), uQ
    }

    function JQ(mm, xm) {
      if (void 0 !== uQ) return uQ;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm,
        memory: xm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Qm = pm(xm);
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return tQ(new WebAssembly.Instance(mm, Qm), mm)
    }
    async function AQ(mm, xm) {
      if (void 0 !== uQ) return uQ;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module_or_path: mm,
        memory: xm
      } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Qm = pm(xm);
      ("string" === typeof mm || "function" === typeof Request && mm instanceof Request || "function" === typeof URL && mm instanceof URL) && (mm = fetch(mm));
      const {
        instance: am,
        module: Xm
      } = await async function(mm, xm) {
        if ("function" === typeof Response && mm instanceof Response) {
          if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(mm, xm)
          } catch (Qm) {
            if (! function(mm) {
                switch (mm) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(mm.type) || "application/wasm" === mm.headers.get("Content-Type")) throw Qm;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qm)
          }
          const am = await mm.arrayBuffer();
          return await WebAssembly.instantiate(am, xm)
        } {
          const Qm = await WebAssembly.instantiate(mm, xm);
          return Qm instanceof WebAssembly.Instance ? {
            instance: Qm,
            module: mm
          } : Qm
        }
      }(await mm, Qm);
      return tQ(am, Xm)
    }

    function ZQ() {
      uQ = void 0, DQ = void 0, lx = null, ix = null, qx = null, zx = null, Cx = null, xQ = new Array(1024).fill(void 0), xQ.push(void 0, null, !0, !1), QQ = xQ.length, Sx++, dx = Tx((mm => uQ.XT9n(mm, 1))), sx = Tx((mm => uQ.o1dO(mm, 1))), Gx = Tx((mm => uQ.YLHq(mm, 1))), Ux = Tx((mm => uQ.JpQm(mm.a, mm.b)))
    }
    const kQ = {
      name: "bloxd_wasm_webgpu",
      url: () => new Qm.U(Qm(45638)),
      init: AQ,
      bindings: am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);