export const id = 7;
export const ids = [7];
export const modules = {
  45270: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_webgpu_bg.4b2cca76d2b60a56ef35.wasm"
  },
  45261: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      bloxdWasmWebgpu: () => tU
    });
    var ei = {};
    Ui.r(ei), Ui.d(ei, {
      qD: () => Ri,
      qJ: () => Wi,
      Renderer: () => mi,
      ZD: () => OU,
      Nu: () => li,
      default: () => sU,
      vx: () => Gi,
      initSync: () => dU,
      We: () => Ii,
      RJ: () => vi,
      Bx: () => Si,
      YP: () => Pi,
      dP: () => Di,
      sP: () => Zi,
      OP: () => Xi,
      tP: () => Qi,
      TP: () => zi,
      qP: () => Yi,
      gJ: () => di,
      yD: () => si,
      hP: () => Oi,
      HJ: () => ti,
      KJ: () => Ti,
      xJ: () => qi,
      bJ: () => gi,
      LJ: () => ri,
      mw: () => ki,
      Gw: () => ji,
      Kx: () => ni,
      Iw: () => Vi,
      Xw: () => Hi,
      Mw: () => Ei,
      rM: () => fi,
      gP: () => Ni,
      rP: () => yi,
      Jw: () => Ki
    });
    class Ri {
      __destroy_into_raw() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ru.unregister(this), ii
      }
      free() {
        if (this.__wbg_generation !== qu) return void(this.__wbg_ptr = 0);
        const ii = this.__destroy_into_raw();
        QU.iO8P(ii, 0)
      }
      static gM() {
        return QU.KuWF() >>> 0
      }
      uB() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.urKU(this.__wbg_ptr)
      }
      jB() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.FKKi(this.__wbg_ptr) >>> 0
      }
      nB(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.Jlj5(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      pB(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.MNp4(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      CB() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.LuHj(this.__wbg_ptr) >>> 0
      }
      Ip(ii, ui, Ui, ei, Ri, Wi, mi) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.dXJE(this.__wbg_ptr, ii, ui, Ui, ei, Ri, Wi, mi)
      }
      Qp(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.HYnb(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      Bp() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.nrt2(this.__wbg_ptr) >>> 0
      }
      Cp() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.LF0Z(this.__wbg_ptr) >>> 0
      }
      lL() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.BQKH(this.__wbg_ptr) >>> 0
      }
      craft(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.PCLU(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      YL(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.L7LX(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      dL() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.KHhD(this.__wbg_ptr) >>> 0
      }
      qL(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.sjkq(this.__wbg_ptr, ii) >>> 0
      }
      pL(ii, ui, Ui, ei, Ri, Wi) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.W1Bu(this.__wbg_ptr, ii, ui, Ui, ei, Ri, Wi) >>> 0
      }
      eC() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.th96(this.__wbg_ptr) >>> 0
      }
      mC() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.jjjr(this.__wbg_ptr) >>> 0
      }
      zC(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.b3oE(this.__wbg_ptr, ii) >>> 0
      }
      hC(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.mcvM(this.__wbg_ptr, ii) >>> 0
      }
      gC(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.zaA7(this.__wbg_ptr, ii) >>> 0
      }
      rC(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.dJr5(this.__wbg_ptr, ii) >>> 0
      }
      nC(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.r5mS(this.__wbg_ptr, ii) >>> 0
      }
      bC() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = QU.Ege3(this.__wbg_ptr);
        var ui = Ku(ii[0], ii[1]).slice();
        return QU.vTg6(ii[0], 4 * ii[1], 4), ui
      }
      frame(ii, ui, Ui, ei, Ri, Wi) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.ab7O(this.__wbg_ptr, ii, ui, Ui, ei, Ri, Wi) >>> 0
      }
      W8(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return 0 !== QU.dcAU(this.__wbg_ptr, ii)
      }
      fD() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.Bglm(this.__wbg_ptr) >>> 0
      }
      K8(ii, ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.vXGs(this.__wbg_ptr, ii, ui) >>> 0
      }
      Z2(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.gULr(this.__wbg_ptr, ii) >>> 0
      }
      I6() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.fiqj(this.__wbg_ptr) >>> 0
      }
      H6() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.HXxr(this.__wbg_ptr) >>> 0
      }
      sD() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.LR4R(this.__wbg_ptr) >>> 0
      }
      w6(ii, ui, Ui, ei, Ri) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.bQn8(this.__wbg_ptr, ii, ui, Ui, ei, Ri) >>> 0
      }
      I5(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.yK00(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      Y5(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.XiER(this.__wbg_ptr, ii, ui, Ui, ei) >>> 0
      }
      o5(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.qlcI(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      B5(ii, ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.gJqM(this.__wbg_ptr, ii, ui) >>> 0
      }
      U_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.b26j(this.__wbg_ptr, ii) >>> 0
      }
      pE() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.cXZD(this.__wbg_ptr) >>> 0
      }
      e_() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.mnuZ(this.__wbg_ptr) >>> 0
      }
      rD() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.K50Z(this.__wbg_ptr) >>> 0
      }
      R_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.XZHg(this.__wbg_ptr, ii) >>> 0
      }
      m_() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.gOcz(this.__wbg_ptr) >>> 0
      }
      l_() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.jzMC(this.__wbg_ptr) >>> 0
      }
      constructor(ii, ui) {
        const Ui = QU.O84j(ii, ui);
        return this.__wbg_ptr = Ui, this.__wbg_generation = qu, ru.register(this, this.__wbg_ptr, this), this
      }
      v_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.PVWZ(this.__wbg_ptr, ii) >>> 0
      }
      pD() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.OiZX(this.__wbg_ptr) >>> 0
      }
      S_(ii, ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.FJy4(this.__wbg_ptr, ii, ui) >>> 0
      }
      Q_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.va7b(this.__wbg_ptr, ii) >>> 0
      }
      T_(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.J5fL(this.__wbg_ptr, ii, ui, Ui, ei) >>> 0
      }
      P_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.I5yd(this.__wbg_ptr, ii) >>> 0
      }
      q_() {
        this.__wbg_generation !== qu && gu("qD"), QU.Xhjp(this.__wbg_ptr)
      }
      h_() {
        this.__wbg_generation !== qu && gu("qD"), QU.z3nk(this.__wbg_ptr)
      }
      gD(ii, ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.XzEQ(this.__wbg_ptr, ii, ui) >>> 0
      }
      r_(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.ieYq(this.__wbg_ptr, ii)
      }
      j_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.EHtq(this.__wbg_ptr, ii)
      }
      E_() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.w24k(this.__wbg_ptr) >>> 0
      }
      VD() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.Yqj0(this.__wbg_ptr) >>> 0
      }
      N_() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.COUQ(this.__wbg_ptr) >>> 0
      }
      iL(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.Egp7(this.__wbg_ptr, ii) >>> 0
      }
      o_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.N1XA(this.__wbg_ptr, ii) >>> 0
      }
      F_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.riRi(this.__wbg_ptr, ii) >>> 0
      }
      x_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.ciil(this.__wbg_ptr, ii) >>> 0
      }
      salvage(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.frYO(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      M_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.oA3C(this.__wbg_ptr, ii) >>> 0
      }
      J_() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.L646(this.__wbg_ptr) >>> 0
      }
      p_(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.D722(this.__wbg_ptr, ii) >>> 0
      }
      nD(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.yn2T(this.__wbg_ptr, ii)
      }
      L_(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.tiir(this.__wbg_ptr, ii)
      }
      Y1(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return 0 !== QU.Dckn(this.__wbg_ptr, nu(ii))
      }
      E1(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.YMmX(this.__wbg_ptr, ii, ui, Ui, ei) >>> 0
      }
      Nx(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        const ei = GU(ii, QU.egqg, QU.IeXp),
          Ri = zU,
          Wi = RU(ui, QU.egqg),
          mi = zU,
          li = mU(Ui, QU.egqg),
          Gi = zU;
        return 0 !== QU.N2IH(this.__wbg_ptr, ei, Ri, Wi, mi, li, Gi)
      }
      W4(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.aA4F(this.__wbg_ptr, ii)
      }
      O4(ii, ui) {
        this.__wbg_generation !== qu && gu("qD");
        return 0 !== QU.yERh(this.__wbg_ptr, ii, ui)
      }
      f4(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.AIKL(this.__wbg_ptr, ii) >>> 0
      }
      kD(ii, ui) {
        this.__wbg_generation !== qu && gu("qD"), QU.zPlE(this.__wbg_ptr, ii, ui)
      }
      JC(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.B0GZ(this.__wbg_ptr, nu(ii))
      }
      o4(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.btY4(this.__wbg_ptr, ii)
      }
      K3(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.p2E1(this.__wbg_ptr, ii, ui, Ui) >>> 0
      }
      J3(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.CBTE(this.__wbg_ptr, ii) >>> 0
      }
      B3(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.D5Tr(this.__wbg_ptr, ii)
      }
      YM(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.mp8J(this.__wbg_ptr, ii)
      }
      N7(ii) {
        this.__wbg_generation !== qu && gu("qD"), Vu(ii, mi), ii.__wbg_generation !== qu && gu("Renderer");
        var ui = ii.__destroy_into_raw();
        QU.JxXS(this.__wbg_ptr, ui)
      }
      G9(ii, ui, Ui, ei, Ri, Wi) {
        this.__wbg_generation !== qu && gu("qD");
        var mi = uU(ii) ? 0 : eU(ii, QU.egqg),
          li = zU;
        const Gi = WU(ui, QU.egqg),
          Ii = zU,
          vi = lU(Ui, QU.egqg),
          Si = zU,
          Pi = RU(ei, QU.egqg),
          Di = zU;
        return 0 !== QU.gXDm(this.__wbg_ptr, mi, li, Gi, Ii, vi, Si, Pi, Di, Ri, Wi)
      }
      kE(ii, ui) {
        this.__wbg_generation !== qu && gu("qD");
        return 0 !== QU.lPrY(this.__wbg_ptr, ii, ui)
      }
      J9(ii) {
        this.__wbg_generation !== qu && gu("qD"), QU.yD7Z(this.__wbg_ptr, !uU(ii), uU(ii) ? 0 : ii)
      }
      iii(ii, ui, Ui, ei, Ri) {
        this.__wbg_generation !== qu && gu("qD");
        var Wi = uU(Ri) ? 0 : WU(Ri, QU.egqg),
          mi = zU;
        QU.pg3J(this.__wbg_ptr, ii, ui, Ui, ei, Wi, mi)
      }
      uii(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qD");
        const Ri = lU(ii, QU.egqg),
          Wi = zU,
          mi = RU(ui, QU.egqg),
          li = zU,
          Gi = lU(Ui, QU.egqg),
          Ii = zU;
        return 0 !== QU.aMm8(this.__wbg_ptr, Ri, Wi, mi, li, Gi, Ii, uU(ei) ? 0 : nu(ei))
      }
      Uii(ii) {
        this.__wbg_generation !== qu && gu("qD");
        const ui = GU(ii, QU.egqg, QU.IeXp),
          Ui = zU;
        return 0 !== QU.vw0W(this.__wbg_ptr, ui, Ui)
      }
      eii() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = QU.sdQT(this.__wbg_ptr);
        return ii === Number.MAX_SAFE_INTEGER ? void 0 : ii
      }
      Rii(ii) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.Gitt(this.__wbg_ptr, ii) >>> 0
      }
      pM() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.PUBr(this.__wbg_ptr) >>> 0
      }
      Wii() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = QU.X1oh(this.__wbg_ptr);
        var ui = Ku(ii[0], ii[1]).slice();
        return QU.vTg6(ii[0], 4 * ii[1], 4), ui
      }
      mii() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = QU.W9Mr(this.__wbg_ptr);
        return 16777215 === ii ? void 0 : 0 !== ii
      }
      jD(ii) {
        this.__wbg_generation !== qu && gu("qD");
        const ui = QU.r1IV(this.__wbg_ptr, ii);
        var Ui = fu(ui[0], ui[1]).slice();
        return QU.vTg6(ui[0], 8 * ui[1], 8), Ui
      }
      lii() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = QU.pBeS(this.__wbg_ptr);
        var ui = Nu(ii[0], ii[1]);
        return QU.vTg6(ii[0], 4 * ii[1], 4), ui
      }
      Gii() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = QU.hvE1(this.__wbg_ptr);
        var ui = Nu(ii[0], ii[1]);
        return QU.vTg6(ii[0], 4 * ii[1], 4), ui
      }
      Iii(ii, ui, Ui, ei, Ri) {
        this.__wbg_generation !== qu && gu("qD");
        return QU.PNGw(this.__wbg_ptr, ii, ui, Ui, ei, Ri) >>> 0
      }
      vii() {
        this.__wbg_generation !== qu && gu("qD");
        const ii = QU.rsFk(this.__wbg_ptr);
        var ui = Nu(ii[0], ii[1]);
        return QU.vTg6(ii[0], 4 * ii[1], 4), ui
      }
      fC(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qD");
        const ei = RU(ii, QU.egqg),
          Ri = zU;
        QU.Nl8k(this.__wbg_ptr, ei, Ri, ui, uU(Ui) ? 16777215 : Ui ? 1 : 0)
      }
      Sii() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.tuye(this.__wbg_ptr) >>> 0
      }
      Pii() {
        this.__wbg_generation !== qu && gu("qD");
        return QU.B9iz(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Ri.prototype[Symbol.dispose] = Ri.prototype.free);
    class Wi {
      __destroy_into_raw() {
        this.__wbg_generation !== qu && gu("qJ");
        const ii = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ku.unregister(this), ii
      }
      free() {
        if (this.__wbg_generation !== qu) return void(this.__wbg_ptr = 0);
        const ii = this.__destroy_into_raw();
        QU.nEJr(ii, 0)
      }
      attach(ii) {
        this.__wbg_generation !== qu && gu("qJ"), Vu(ii, Ri), ii.__wbg_generation !== qu && gu("qD");
        return 0 !== QU.YWe9(this.__wbg_ptr, ii.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== qu && gu("qJ");
        return 0 !== QU.ybfS(this.__wbg_ptr)
      }
      close(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        const ui = QU.FGSE(this.__wbg_ptr, ii);
        var Ui = cu(ui[0], ui[1]).slice();
        return QU.vTg6(ui[0], 1 * ui[1], 1), Ui
      }
      Dii() {
        this.__wbg_generation !== qu && gu("qJ");
        return QU.AjLn(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== qu && gu("qJ"), QU.Jmv0(this.__wbg_ptr)
      }
      Zii(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        return QU.G6rp(this.__wbg_ptr, ii)
      }
      Xii() {
        this.__wbg_generation !== qu && gu("qJ");
        return QU.kkj4(this.__wbg_ptr) >>> 0
      }
      Qii() {
        this.__wbg_generation !== qu && gu("qJ");
        return QU.csCp(this.__wbg_ptr) >>> 0
      }
      frame(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        return QU.i0NA(this.__wbg_ptr, ii) >>> 0
      }
      Yii(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qJ");
        const Ri = WU(ei, QU.egqg),
          Wi = zU;
        return QU.QIdh(this.__wbg_ptr, ii, ui, Ui, Ri, Wi)
      }
      dii() {
        this.__wbg_generation !== qu && gu("qJ");
        return 0 !== QU.TsB6(this.__wbg_ptr)
      }
      sii(ii, ui) {
        this.__wbg_generation !== qu && gu("qJ");
        const Ui = WU(ui, QU.egqg),
          ei = zU;
        QU.o5Gq(this.__wbg_ptr, ii, Ui, ei)
      }
      constructor() {
        const ii = QU.ks8j();
        return this.__wbg_ptr = ii, this.__wbg_generation = qu, ku.register(this, this.__wbg_ptr, this), this
      }
      open(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qJ");
        return 0 !== QU.rfCX(this.__wbg_ptr, ii, ui, Ui, ei)
      }
      orbit(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        const ui = QU.NdqQ(this.__wbg_ptr, ii);
        var Ui = fu(ui[0], ui[1]).slice();
        return QU.vTg6(ui[0], 8 * ui[1], 8), Ui
      }
      zii() {
        this.__wbg_generation !== qu && gu("qJ");
        const ii = QU.aCSf(this.__wbg_ptr);
        var ui = Ku(ii[0], ii[1]).slice();
        return QU.vTg6(ii[0], 4 * ii[1], 4), ui
      }
      replay(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        return QU.twpv(this.__wbg_ptr, ii) >>> 0
      }
      resize(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qJ"), QU.qQPd(this.__wbg_ptr, ii, ui, Ui)
      }
      Oii(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        const ui = WU(ii, QU.egqg),
          Ui = zU;
        return 0 !== QU.J7o4(this.__wbg_ptr, ui, Ui)
      }
      tii(ii, ui, Ui, ei, Ri, Wi) {
        this.__wbg_generation !== qu && gu("qJ");
        const mi = mU(Ui, QU.egqg),
          li = zU,
          Gi = GU(ei, QU.egqg, QU.IeXp),
          Ii = zU,
          vi = GU(Ri, QU.egqg, QU.IeXp),
          Si = zU,
          Pi = mU(Wi, QU.egqg),
          Di = zU;
        QU.yxFw(this.__wbg_ptr, ii, ui, mi, li, Gi, Ii, vi, Si, Pi, Di)
      }
      qii(ii, ui, Ui, ei, Ri) {
        this.__wbg_generation !== qu && gu("qJ");
        const Wi = GU(ui, QU.egqg, QU.IeXp),
          mi = zU;
        return QU.I2oK(this.__wbg_ptr, ii, Wi, mi, Ui, ei, Ri) >>> 0
      }
      hii(ii) {
        this.__wbg_generation !== qu && gu("qJ"), QU.eg6W(this.__wbg_ptr, ii)
      }
      gii(ii, ui, Ui, ei, Ri) {
        this.__wbg_generation !== qu && gu("qJ");
        const Wi = GU(Ui, QU.egqg, QU.IeXp),
          mi = zU;
        return QU.kt2N(this.__wbg_ptr, ii, ui, Wi, mi, ei, Ri) >>> 0
      }
      rii(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qJ");
        const Ri = GU(ui, QU.egqg, QU.IeXp),
          Wi = zU,
          mi = GU(Ui, QU.egqg, QU.IeXp),
          li = zU,
          Gi = GU(ei, QU.egqg, QU.IeXp),
          Ii = zU;
        QU.hKpV(this.__wbg_ptr, ii, Ri, Wi, mi, li, Gi, Ii)
      }
      kii(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qJ"), QU.uFGC(this.__wbg_ptr, ii, ui, Ui, ei)
      }
      jii(ii, ui, Ui, ei, Ri) {
        this.__wbg_generation !== qu && gu("qJ");
        const Wi = GU(Ui, QU.egqg, QU.IeXp),
          mi = zU,
          li = GU(ei, QU.egqg, QU.IeXp),
          Gi = zU;
        return QU.hni4(this.__wbg_ptr, ii, ui, Wi, mi, li, Gi, Ri) >>> 0
      }
      Tii(ii, ui, Ui, ei) {
        this.__wbg_generation !== qu && gu("qJ");
        const Ri = GU(ui, QU.egqg, QU.IeXp),
          Wi = zU,
          mi = RU(Ui, QU.egqg),
          li = zU;
        return QU.V6o6(this.__wbg_ptr, ii, Ri, Wi, mi, li, ei) >>> 0
      }
      N7(ii) {
        this.__wbg_generation !== qu && gu("qJ"), Vu(ii, mi), ii.__wbg_generation !== qu && gu("Renderer");
        var ui = ii.__destroy_into_raw();
        return 0 !== QU.mwmR(this.__wbg_ptr, ui)
      }
      nii(ii, ui, Ui) {
        this.__wbg_generation !== qu && gu("qJ");
        const ei = mU(Ui, QU.egqg),
          Ri = zU;
        QU.QjLk(this.__wbg_ptr, ii, ui, ei, Ri)
      }
      G9(ii, ui, Ui, ei, Ri) {
        this.__wbg_generation !== qu && gu("qJ");
        var Wi = uU(ii) ? 0 : eU(ii, QU.egqg),
          mi = zU;
        const li = WU(ui, QU.egqg),
          Gi = zU,
          Ii = lU(Ui, QU.egqg),
          vi = zU,
          Si = RU(ei, QU.egqg),
          Pi = zU;
        return 0 !== QU.eCun(this.__wbg_ptr, Wi, mi, li, Gi, Ii, vi, Si, Pi, Ri)
      }
      kE(ii, ui) {
        this.__wbg_generation !== qu && gu("qJ");
        return 0 !== QU.cMKH(this.__wbg_ptr, ii, ui)
      }
      Vii() {
        this.__wbg_generation !== qu && gu("qJ");
        const ii = QU.DFUO(this.__wbg_ptr);
        var ui = Ku(ii[0], ii[1]).slice();
        return QU.vTg6(ii[0], 4 * ii[1], 4), ui
      }
      Hii(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        const ui = QU.uUIQ(this.__wbg_ptr, ii);
        var Ui = cu(ui[0], ui[1]).slice();
        return QU.vTg6(ui[0], 1 * ui[1], 1), Ui
      }
      Eii(ii) {
        this.__wbg_generation !== qu && gu("qJ");
        const ui = QU.QsNa(this.__wbg_ptr, ii);
        var Ui = Ku(ui[0], ui[1]).slice();
        return QU.vTg6(ui[0], 4 * ui[1], 4), Ui
      }
      turn(ii, ui) {
        this.__wbg_generation !== qu && gu("qJ"), QU.jecu(this.__wbg_ptr, ii, ui)
      }
    }
    Symbol.dispose && (Wi.prototype[Symbol.dispose] = Wi.prototype.free);
    class mi {
      static __wrap(ii) {
        const ui = Object.create(mi.prototype);
        return ui.__wbg_ptr = ii, ui.__wbg_generation = qu, ju.register(ui, ui.__wbg_ptr, ui), ui
      }
      __destroy_into_raw() {
        this.__wbg_generation !== qu && gu("Renderer");
        const ii = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ju.unregister(this), ii
      }
      free() {
        if (this.__wbg_generation !== qu) return void(this.__wbg_ptr = 0);
        const ii = this.__destroy_into_raw();
        QU.TPj4(ii, 0)
      }
    }

    function li(ii, ui) {
      const Ui = GU(ii, QU.egqg, QU.IeXp),
        ei = zU,
        Ri = QU.V0ar(Ui, ei, ui);
      if (Ri[1]) throw IU(Ri[0])
    }

    function Gi() {
      return 0 !== QU.OdPj()
    }

    function Ii() {
      QU.JcPw()
    }

    function vi(ii) {
      return QU.ke6U(ii)
    }

    function Si() {
      return QU.sHgD()
    }

    function Pi() {
      return QU.Lh5k() >>> 0
    }

    function Di(ii) {
      return 0 !== QU.FhIv(ii)
    }

    function Zi(ii) {
      return 0 !== QU.m1No(ii)
    }

    function Xi(ii) {
      QU.BuDC(ii)
    }

    function Qi() {
      return QU.Mb8f() >>> 0
    }

    function zi() {
      return QU.syDU() >>> 0
    }

    function Yi() {
      return 0 !== QU.c3Zx()
    }

    function di(ii) {
      QU.Y68U(uU(ii) ? 0 : nu(ii))
    }

    function si(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi) {
      return IU(QU.osbt(nu(ii), ui, nu(Ui), ei, Ri, Wi, mi, uU(li) ? 16777215 : li ? 1 : 0, Gi, uU(Ii) ? Number.MAX_SAFE_INTEGER : Ii >>> 0, vi, Si, uU(Pi) ? Number.MAX_SAFE_INTEGER : Pi >>> 0, uU(Di) ? Number.MAX_SAFE_INTEGER : Di >>> 0, uU(Zi) ? 16777215 : Zi ? 1 : 0, uU(Xi) ? 16777215 : Xi ? 1 : 0, uU(Qi) ? 16777215 : Qi ? 1 : 0, uU(zi) ? 16777215 : zi ? 1 : 0, uU(Yi) ? 16777215 : Yi ? 1 : 0))
    }

    function Oi() {
      return QU.xVja() >>> 0
    }

    function ti(ii, ui) {
      QU.ZceN(ii, nu(ui))
    }

    function Ti(ii, ui) {
      QU.BUC6(ii, nu(ui))
    }

    function qi(ii, ui) {
      QU.FcqH(ii, nu(ui))
    }

    function gi(ii) {
      QU.pLf5(ii)
    }

    function ri(ii) {
      QU.AGXo(ii)
    }

    function ki(ii) {
      const ui = WU(ii, QU.egqg),
        Ui = zU;
      return 0 !== QU.uENV(ui, Ui)
    }

    function ji(ii) {
      QU.ctgK(ii)
    }

    function ni(ii) {
      var ui = uU(ii) ? 0 : WU(ii, QU.egqg),
        Ui = zU;
      const ei = QU.vxyg(ui, Ui);
      let Ri;
      return 0 !== ei[0] && (Ri = Nu(ei[0], ei[1]), QU.vTg6(ei[0], 4 * ei[1], 4)), Ri
    }

    function Vi(ii) {
      QU.ed5k(ii)
    }

    function Hi() {
      const ii = QU.fn4z();
      let ui;
      return 0 !== ii[0] && (ui = Au(ii[0], ii[1]), QU.vTg6(ii[0], 1 * ii[1], 1)), ui
    }

    function Ei() {
      const ii = QU.OleF();
      let ui;
      return 0 !== ii[0] && (ui = Au(ii[0], ii[1]), QU.vTg6(ii[0], 1 * ii[1], 1)), ui
    }

    function fi(ii, ui) {
      const Ui = QU.fvst(ii, ui);
      let ei;
      return 0 !== Ui[0] && (ei = Au(Ui[0], Ui[1]), QU.vTg6(Ui[0], 1 * Ui[1], 1)), ei
    }

    function Ni() {
      let ii, ui;
      try {
        const Ui = QU.Dehy();
        return ii = Ui[0], ui = Ui[1], Au(Ui[0], Ui[1])
      } finally {
        QU.vTg6(ii, ui, 1)
      }
    }

    function yi(ii) {
      QU.PESw(nu(ii))
    }

    function Ki() {
      return 0 !== QU.zmtx()
    }

    function ci(ii) {
      const ui = {
        __proto__: null,
        xDu3: function(ii, ui) {
          return nu(Error(Au(ii, ui)))
        },
        jfk9: function(ii) {
          return nu(pu(ii).Window)
        },
        fggA: function(ii) {
          return nu(pu(ii).WorkerGlobalScope)
        },
        shUU: function(ii, ui) {
          const Ui = GU(Eu(pu(ui)), QU.egqg, QU.IeXp),
            ei = zU;
          Fu().setInt32(ii + 4, ei, !0), Fu().setInt32(ii + 0, Ui, !0)
        },
        QHnb: function(ii) {
          return "function" === typeof pu(ii)
        },
        Y4Cc: function(ii) {
          return null === pu(ii)
        },
        RFCd: function(ii) {
          const ui = pu(ii);
          return "object" === typeof ui && null !== ui
        },
        BzSM: function(ii) {
          return "string" === typeof pu(ii)
        },
        rIqy: function(ii) {
          return void 0 === pu(ii)
        },
        EzqG: function(ii, ui) {
          const Ui = pu(ui),
            ei = "number" === typeof Ui ? Ui : void 0;
          Fu().setFloat64(ii + 8, uU(ei) ? 0 : ei, !0), Fu().setInt32(ii + 0, !uU(ei), !0)
        },
        LLnj: function(ii) {
          throw IU(ii)
        },
        jk7J: function(ii, ui) {
          const Ui = pu(ui),
            ei = "string" === typeof Ui ? Ui : void 0;
          var Ri = uU(ei) ? 0 : GU(ei, QU.egqg, QU.IeXp),
            Wi = zU;
          Fu().setInt32(ii + 4, Wi, !0), Fu().setInt32(ii + 0, Ri, !0)
        },
        Vrva: function(ii, ui) {
          throw new Error(Au(ii, ui))
        },
        Y5Sg: function(ii) {
          pu(ii)._wbg_cb_unref()
        },
        Nvzb: function(ii, ui) {
          return nu(pu(ii).beginComputePass(pu(ui)))
        },
        kl45: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).beginRenderPass(pu(ui)))
          }), arguments)
        },
        lLbR: function() {
          return Lu((function(ii, ui, Ui, ei, Ri, Wi) {
            return nu(pu(ii).call(pu(ui), pu(Ui), pu(ei), pu(Ri), pu(Wi)))
          }), arguments)
        },
        lxOw: function() {
          return Lu((function(ii, ui, Ui) {
            return nu(pu(ii).call(pu(ui), pu(Ui)))
          }), arguments)
        },
        kYki: function(ii) {
          pu(ii).call()
        },
        A3lk: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).call(pu(ui)))
          }), arguments)
        },
        V18q: function(ii) {
          pu(ii).close()
        },
        pB6k: function() {
          return Lu((function(ii, ui) {
            pu(ii).configure(pu(ui))
          }), arguments)
        },
        WNrN: function() {
          return Lu((function(ii, ui, Ui, ei, Ri, Wi) {
            pu(ii).copyBufferToBuffer(pu(ui), Ui, pu(ei), Ri, Wi)
          }), arguments)
        },
        LkaR: function() {
          return Lu((function(ii, ui, Ui, ei) {
            pu(ii).copyExternalImageToTexture(pu(ui), pu(Ui), pu(ei))
          }), arguments)
        },
        Mn3f: function() {
          return Lu((function(ii, ui, Ui, ei) {
            pu(ii).copyTextureToTexture(pu(ui), pu(Ui), pu(ei))
          }), arguments)
        },
        y5yu: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).createBindGroupLayout(pu(ui)))
          }), arguments)
        },
        XmUR: function(ii, ui) {
          return nu(pu(ii).createBindGroup(pu(ui)))
        },
        RmcJ: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).createBuffer(pu(ui)))
          }), arguments)
        },
        uEJ2: function(ii, ui) {
          return nu(pu(ii).createCommandEncoder(pu(ui)))
        },
        emZt: function(ii, ui) {
          return nu(pu(ii).createComputePipeline(pu(ui)))
        },
        BYcC: function() {
          return Lu((function(ii, ui, Ui) {
            return nu(pu(ii).createElement(Au(ui, Ui)))
          }), arguments)
        },
        ODrz: function(ii, ui) {
          return nu(pu(ii).createPipelineLayout(pu(ui)))
        },
        sYH4: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).createQuerySet(pu(ui)))
          }), arguments)
        },
        kzZ5: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).createRenderBundleEncoder(pu(ui)))
          }), arguments)
        },
        gD7K: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).createRenderPipeline(pu(ui)))
          }), arguments)
        },
        bArj: function(ii, ui) {
          return nu(pu(ii).createSampler(pu(ui)))
        },
        T5UJ: function(ii, ui) {
          return nu(pu(ii).createShaderModule(pu(ui)))
        },
        tCyv: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).createTexture(pu(ui)))
          }), arguments)
        },
        KpSN: function() {
          return Lu((function(ii, ui) {
            return nu(pu(ii).createView(pu(ui)))
          }), arguments)
        },
        Mtq2: function() {
          return Lu((function(ii, ui) {
            return Reflect.deleteProperty(pu(ii), pu(ui))
          }), arguments)
        },
        nbJU: function(ii, ui) {
          const Ui = GU(pu(ui).description, QU.egqg, QU.IeXp),
            ei = zU;
          Fu().setInt32(ii + 4, ei, !0), Fu().setInt32(ii + 0, Ui, !0)
        },
        gW05: function(ii) {
          pu(ii).destroy()
        },
        jqAo: function(ii) {
          pu(ii).destroy()
        },
        aV6j: function(ii, ui, Ui, ei) {
          pu(ii).dispatchWorkgroups(ui >>> 0, Ui >>> 0, ei >>> 0)
        },
        X8WJ: function(ii) {
          const ui = pu(ii).document;
          return uU(ui) ? 0 : nu(ui)
        },
        zUty: function(ii, ui, Ui) {
          pu(ii).drawIndexedIndirect(pu(ui), Ui)
        },
        zVmz: function(ii, ui, Ui, ei, Ri, Wi) {
          pu(ii).drawIndexed(ui >>> 0, Ui >>> 0, ei >>> 0, Ri, Wi >>> 0)
        },
        PYXI: function(ii, ui, Ui, ei, Ri) {
          pu(ii).draw(ui >>> 0, Ui >>> 0, ei >>> 0, Ri >>> 0)
        },
        i5US: function(ii) {
          pu(ii).end()
        },
        zrSy: function(ii) {
          pu(ii).end()
        },
        Ylfj: function(ii, ui) {
          console.error(Au(ii, ui))
        },
        FsnU: function(ii, ui, Ui) {
          pu(ii).executeBundles(yu(ui, Ui))
        },
        xHyl: function(ii) {
          return nu(pu(ii).features)
        },
        XzUK: function(ii) {
          return nu(pu(ii).features)
        },
        MNlk: function(ii) {
          return nu(pu(ii).finish())
        },
        Be01: function(ii) {
          return nu(pu(ii).finish())
        },
        aRbF: function(ii, ui) {
          return nu(pu(ii).finish(pu(ui)))
        },
        MCzs: function() {
          return Lu((function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii) {
            return pu(ii).gameCall(ui >>> 0, Ui, ei, Ri, Wi, mi, li, Gi, Ii)
          }), arguments)
        },
        znHY: function() {
          return Lu((function(ii, ui, Ui, ei) {
            const Ri = pu(ii).getContext(Au(ui, Ui), pu(ei));
            return uU(Ri) ? 0 : nu(Ri)
          }), arguments)
        },
        zaud: function() {
          return Lu((function(ii, ui, Ui, ei) {
            const Ri = pu(ii).getContext(Au(ui, Ui), pu(ei));
            return uU(Ri) ? 0 : nu(Ri)
          }), arguments)
        },
        jK0k: function() {
          return Lu((function(ii, ui, Ui) {
            const ei = pu(ii).getContext(Au(ui, Ui));
            return uU(ei) ? 0 : nu(ei)
          }), arguments)
        },
        DOch: function() {
          return Lu((function(ii, ui, Ui) {
            const ei = pu(ii).getContext(Au(ui, Ui));
            return uU(ei) ? 0 : nu(ei)
          }), arguments)
        },
        FBLP: function() {
          return Lu((function(ii) {
            return nu(pu(ii).getCurrentTexture())
          }), arguments)
        },
        UCBN: function() {
          return Lu((function(ii, ui, Ui, ei) {
            const Ri = pu(ui).getItem(Au(Ui, ei));
            var Wi = uU(Ri) ? 0 : GU(Ri, QU.egqg, QU.IeXp),
              mi = zU;
            Fu().setInt32(ii + 4, mi, !0), Fu().setInt32(ii + 0, Wi, !0)
          }), arguments)
        },
        WGWa: function() {
          return Lu((function(ii, ui, Ui) {
            return nu(pu(ii).getMappedRange(ui, Ui))
          }), arguments)
        },
        c4gT: function(ii) {
          const ui = pu(ii).getPreferredCanvasFormat();
          return (du.indexOf(ui) + 1 || 102) - 1
        },
        FyPT: function() {
          return Lu((function(ii, ui) {
            return nu(Reflect.get(pu(ii), pu(ui)))
          }), arguments)
        },
        u9VF: function(ii, ui) {
          return nu(pu(ii)[ui >>> 0])
        },
        CZZh: function(ii, ui, Ui, ei) {
          const Ri = pu(ui).get(Au(Ui, ei));
          var Wi = uU(Ri) ? 0 : GU(Ri, QU.egqg, QU.IeXp),
            mi = zU;
          Fu().setInt32(ii + 4, mi, !0), Fu().setInt32(ii + 0, Wi, !0)
        },
        a5Cd: function(ii) {
          return nu(pu(ii).gpu)
        },
        S9IY: function() {
          return Lu((function(ii, ui) {
            return Reflect.has(pu(ii), pu(ui))
          }), arguments)
        },
        TQrP: function(ii, ui, Ui) {
          return pu(ii).has(Au(ui, Ui))
        },
        HRCT: function(ii) {
          return pu(ii).height
        },
        b6sV: function(ii) {
          console.info(pu(ii))
        },
        d9AB: function(ii) {
          return nu(pu(ii).info)
        },
        vbHH: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof Error
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        aQ1K: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof GPUOutOfMemoryError
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        LbQu: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof GPUValidationError
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        Hutt: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof HTMLCanvasElement
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        WUbw: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof ImageBitmap
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        cIYf: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof OffscreenCanvas
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        FrIa: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof Performance
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        WPI5: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof Promise
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        nTlL: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof TypeError
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        YHnW: function(ii) {
          let ui;
          try {
            ui = pu(ii) instanceof Window
          } catch (Ui) {
            ui = !1
          }
          return ui
        },
        GuXg: function(ii) {
          return Array.isArray(pu(ii))
        },
        tpFu: function(ii) {
          return pu(ii).isFallbackAdapter
        },
        h8te: function(ii, ui) {
          const Ui = GU(pu(ui).label, QU.egqg, QU.IeXp),
            ei = zU;
          Fu().setInt32(ii + 4, ei, !0), Fu().setInt32(ii + 0, Ui, !0)
        },
        lwVx: function(ii) {
          return pu(ii).length
        },
        Sufm: function(ii) {
          return nu(pu(ii).limits)
        },
        XQJ0: function(ii) {
          return nu(pu(ii).limits)
        },
        uVPe: function() {
          return Lu((function(ii) {
            const ui = pu(ii).localStorage;
            return uU(ui) ? 0 : nu(ui)
          }), arguments)
        },
        Apel: function(ii) {
          return nu(pu(ii).location)
        },
        KTYS: function(ii) {
          return nu(pu(ii).lost)
        },
        wmRg: function(ii, ui, Ui, ei) {
          return nu(pu(ii).mapAsync(ui >>> 0, Ui, ei))
        },
        r0m8: function(ii) {
          return pu(ii).maxBindGroupsPlusVertexBuffers
        },
        JAIZ: function(ii) {
          return pu(ii).maxBindGroups
        },
        IDzf: function(ii) {
          return pu(ii).maxBindingsPerBindGroup
        },
        WJHD: function(ii) {
          return pu(ii).maxBufferSize
        },
        rYQI: function(ii) {
          return pu(ii).maxColorAttachmentBytesPerSample
        },
        bXFN: function(ii) {
          return pu(ii).maxColorAttachments
        },
        qxe1: function(ii) {
          return pu(ii).maxComputeInvocationsPerWorkgroup
        },
        nM65: function(ii) {
          return pu(ii).maxComputeWorkgroupSizeX
        },
        tHr6: function(ii) {
          return pu(ii).maxComputeWorkgroupSizeY
        },
        YMNP: function(ii) {
          return pu(ii).maxComputeWorkgroupSizeZ
        },
        QlxT: function(ii) {
          return pu(ii).maxComputeWorkgroupStorageSize
        },
        BEDb: function(ii) {
          return pu(ii).maxComputeWorkgroupsPerDimension
        },
        MkmT: function(ii) {
          return pu(ii).maxDynamicStorageBuffersPerPipelineLayout
        },
        Bp9u: function(ii) {
          return pu(ii).maxDynamicUniformBuffersPerPipelineLayout
        },
        e1X0: function(ii) {
          return pu(ii).maxInterStageShaderVariables
        },
        ZcMF: function(ii) {
          return pu(ii).maxSampledTexturesPerShaderStage
        },
        Vy33: function(ii) {
          return pu(ii).maxSamplersPerShaderStage
        },
        tGps: function(ii) {
          return pu(ii).maxStorageBufferBindingSize
        },
        zsHT: function(ii) {
          return pu(ii).maxStorageBuffersPerShaderStage
        },
        VC2X: function(ii) {
          return pu(ii).maxStorageTexturesPerShaderStage
        },
        eC06: function(ii) {
          return pu(ii).maxTextureArrayLayers
        },
        OtMy: function(ii) {
          return pu(ii).maxTextureDimension1D
        },
        phxs: function(ii) {
          return pu(ii).maxTextureDimension2D
        },
        nhsA: function(ii) {
          return pu(ii).maxTextureDimension3D
        },
        LCiR: function(ii) {
          return pu(ii).maxUniformBufferBindingSize
        },
        Fsso: function(ii) {
          return pu(ii).maxUniformBuffersPerShaderStage
        },
        unI4: function(ii) {
          return pu(ii).maxVertexAttributes
        },
        V22Y: function(ii) {
          return pu(ii).maxVertexBufferArrayStride
        },
        hxL4: function(ii) {
          return pu(ii).maxVertexBuffers
        },
        P9CI: function(ii, ui) {
          const Ui = GU(pu(ui).message, QU.egqg, QU.IeXp),
            ei = zU;
          Fu().setInt32(ii + 4, ei, !0), Fu().setInt32(ii + 0, Ui, !0)
        },
        zxZF: function(ii) {
          return nu(pu(ii).message)
        },
        zuKc: function(ii, ui) {
          const Ui = GU(pu(ui).message, QU.egqg, QU.IeXp),
            ei = zU;
          Fu().setInt32(ii + 4, ei, !0), Fu().setInt32(ii + 0, Ui, !0)
        },
        LgC9: function(ii) {
          return pu(ii).minStorageBufferOffsetAlignment
        },
        lr1c: function(ii) {
          return pu(ii).minUniformBufferOffsetAlignment
        },
        asYV: function(ii) {
          return nu(pu(ii).name)
        },
        bbJ8: function(ii) {
          return nu(pu(ii).navigator)
        },
        bKDu: function(ii) {
          return nu(pu(ii).navigator)
        },
        RlMa: function(ii, ui) {
          return nu(new Error(Au(ii, ui)))
        },
        Yict: function() {
          return nu(new Object)
        },
        xvlY: function() {
          return Lu((function(ii, ui) {
            return nu(new OffscreenCanvas(ii >>> 0, ui >>> 0))
          }), arguments)
        },
        mHYb: function() {
          return nu(new Array)
        },
        mwup: function(ii, ui) {
          return nu(new Uint8Array(cu(ii, ui)))
        },
        equS: function() {
          return nu(new Object)
        },
        AjzE: function(ii, ui) {
          try {
            var Ui = {
              a: ii,
              b: ui
            };
            const ei = new Promise(((ii, ui) => {
              const ei = Ui.a;
              Ui.a = 0;
              try {
                return function(ii, ui, Ui, ei) {
                  QU.Y5pj(ii, ui, nu(Ui), nu(ei))
                }(ei, Ui.b, ii, ui)
              } finally {
                Ui.a = ei
              }
            }));
            return nu(ei)
          } finally {
            Ui.a = 0
          }
        },
        q080: function(ii, ui, Ui) {
          return nu(new Uint8Array(pu(ii), ui >>> 0, Ui >>> 0))
        },
        hqfA: function() {
          return Lu((function(ii, ui) {
            return nu(new URLSearchParams(Au(ii, ui)))
          }), arguments)
        },
        xMmf: function() {
          return performance.now()
        },
        MYnn: function(ii) {
          return Performance.prototype.now.call(pu(ii))
        },
        WhDQ: function() {
          return Date.now()
        },
        xIYn: function() {
          return Date.now()
        },
        HD78: function(ii) {
          return nu(pu(ii).onSubmittedWorkDone())
        },
        FxYx: function(ii) {
          return nu(pu(ii).popErrorScope())
        },
        C8ez: function(ii) {
          return nu(pu(ii).popErrorScope())
        },
        HDPU: function(ii, ui, Ui, ei) {
          return pu(ii).probe(ui >>> 0, Ui >>> 0, ei >>> 0)
        },
        IOob: function(ii, ui, Ui) {
          Uint8Array.prototype.set.call(cu(ii, ui), pu(Ui))
        },
        ILob: function(ii, ui, Ui) {
          pu(ii).pushErrorScope(Au(ui, Ui))
        },
        HH4Q: function(ii, ui) {
          pu(ii).pushErrorScope(Ru[ui])
        },
        Z1lS: function(ii, ui) {
          return pu(ii).push(pu(ui))
        },
        sgFk: function(ii) {
          return nu(pu(ii).queueMicrotask)
        },
        pZlN: function(ii) {
          queueMicrotask(pu(ii))
        },
        nQpI: function(ii) {
          return nu(pu(ii).queue)
        },
        FnnT: function(ii) {
          const ui = pu(ii).reason;
          return (eu.indexOf(ui) + 1 || 3) - 1
        },
        rLjV: function(ii) {
          return nu(Promise.reject(pu(ii)))
        },
        eCoW: function(ii) {
          return nu(mi.__wrap(ii))
        },
        S5YN: function(ii, ui) {
          return nu(pu(ii).requestAdapter(pu(ui)))
        },
        eJxo: function(ii) {
          return nu(pu(ii).requestAdapter())
        },
        rQww: function(ii, ui) {
          return nu(pu(ii).requestDevice(pu(ui)))
        },
        ctW0: function(ii, ui, Ui, ei, Ri, Wi) {
          pu(ii).resolveQuerySet(pu(ui), Ui >>> 0, ei >>> 0, pu(Ri), Wi >>> 0)
        },
        QARG: function(ii) {
          return nu(Promise.resolve(pu(ii)))
        },
        uND9: function() {
          return Lu((function(ii, ui) {
            const Ui = GU(pu(ui).search, QU.egqg, QU.IeXp),
              ei = zU;
            Fu().setInt32(ii + 4, ei, !0), Fu().setInt32(ii + 0, Ui, !0)
          }), arguments)
        },
        bH3B: function() {
          return Lu((function(ii, ui, Ui, ei, Ri, Wi, mi) {
            pu(ii).setBindGroup(ui >>> 0, pu(Ui), Ku(ei, Ri), Wi, mi >>> 0)
          }), arguments)
        },
        ayLn: function(ii, ui, Ui) {
          pu(ii).setBindGroup(ui >>> 0, pu(Ui))
        },
        fGAb: function(ii, ui, Ui) {
          pu(ii).setBindGroup(ui >>> 0, pu(Ui))
        },
        QSSy: function() {
          return Lu((function(ii, ui, Ui, ei, Ri, Wi, mi) {
            pu(ii).setBindGroup(ui >>> 0, pu(Ui), Ku(ei, Ri), Wi, mi >>> 0)
          }), arguments)
        },
        m8Pd: function(ii, ui, Ui) {
          pu(ii).setBindGroup(ui >>> 0, pu(Ui))
        },
        y4jh: function(ii, ui, Ui, ei, Ri) {
          pu(ii).setIndexBuffer(pu(ui), lu[Ui], ei, Ri)
        },
        A9sq: function(ii, ui, Ui, ei, Ri) {
          pu(ii).setIndexBuffer(pu(ui), lu[Ui], ei, Ri)
        },
        c1s4: function(ii, ui) {
          pu(ii).setPipeline(pu(ui))
        },
        Sdnl: function(ii, ui) {
          pu(ii).setPipeline(pu(ui))
        },
        Ugxm: function(ii, ui) {
          pu(ii).setPipeline(pu(ui))
        },
        UyoE: function(ii, ui, Ui, ei, Ri) {
          pu(ii).setScissorRect(ui >>> 0, Ui >>> 0, ei >>> 0, Ri >>> 0)
        },
        f4qV: function(ii, ui, Ui, ei, Ri) {
          pu(ii).setVertexBuffer(ui >>> 0, pu(Ui), ei, Ri)
        },
        UljT: function(ii, ui, Ui, ei, Ri) {
          pu(ii).setVertexBuffer(ui >>> 0, pu(Ui), ei, Ri)
        },
        jyZN: function(ii, ui, Ui, ei, Ri, Wi, mi) {
          pu(ii).setViewport(ui, Ui, ei, Ri, Wi, mi)
        },
        ZUOH: function() {
          return Lu((function(ii, ui, Ui) {
            return Reflect.set(pu(ii), pu(ui), pu(Ui))
          }), arguments)
        },
        cWEc: function(ii, ui, Ui) {
          pu(ii).set(pu(ui), Ui >>> 0)
        },
        wi23: function(ii, ui) {
          pu(ii).a = ui
        },
        M5L3: function(ii, ui) {
          pu(ii).access = Xu[ui]
        },
        FfGa: function(ii, ui) {
          pu(ii).addressModeU = bi[ui]
        },
        DELK: function(ii, ui) {
          pu(ii).addressModeV = bi[ui]
        },
        gqPR: function(ii, ui) {
          pu(ii).addressModeW = bi[ui]
        },
        WrRE: function(ii, ui) {
          pu(ii).alpha = pu(ui)
        },
        egLL: function(ii, ui) {
          pu(ii).alphaMode = Ci[ui]
        },
        gjoO: function(ii, ui) {
          pu(ii).alphaToCoverageEnabled = 0 !== ui
        },
        Nne9: function(ii, ui) {
          pu(ii).arrayLayerCount = ui >>> 0
        },
        Ipnm: function(ii, ui) {
          pu(ii).arrayStride = ui
        },
        gYLT: function(ii, ui) {
          pu(ii).aspect = zu[ui]
        },
        D3fL: function(ii, ui) {
          pu(ii).aspect = zu[ui]
        },
        WopV: function(ii, ui, Ui) {
          pu(ii).attributes = yu(ui, Ui)
        },
        ZdT2: function(ii, ui) {
          pu(ii).b = ui
        },
        QRUz: function(ii, ui) {
          pu(ii).baseArrayLayer = ui >>> 0
        },
        zKTz: function(ii, ui) {
          pu(ii).baseMipLevel = ui >>> 0
        },
        KDXp: function(ii, ui) {
          pu(ii).beginningOfPassWriteIndex = ui >>> 0
        },
        R9rU: function(ii, ui) {
          pu(ii).beginningOfPassWriteIndex = ui >>> 0
        },
        mxeS: function(ii, ui, Ui) {
          pu(ii).bindGroupLayouts = yu(ui, Ui)
        },
        TmGl: function(ii, ui) {
          pu(ii).binding = ui >>> 0
        },
        l0R7: function(ii, ui) {
          pu(ii).binding = ui >>> 0
        },
        cE34: function(ii, ui) {
          pu(ii).blend = pu(ui)
        },
        pRLo: function(ii, ui) {
          pu(ii).buffer = pu(ui)
        },
        FkJ6: function(ii, ui) {
          pu(ii).buffer = pu(ui)
        },
        TfmH: function(ii, ui, Ui) {
          pu(ii).buffers = yu(ui, Ui)
        },
        lgMn: function(ii, ui) {
          pu(ii).bytesPerRow = ui >>> 0
        },
        NjKI: function(ii, ui) {
          pu(ii).clearValue = pu(ui)
        },
        NrbY: function(ii, ui, Ui) {
          pu(ii).code = Au(ui, Ui)
        },
        cpi2: function(ii, ui) {
          pu(ii).color = pu(ui)
        },
        WvUo: function(ii, ui, Ui) {
          pu(ii).colorAttachments = yu(ui, Ui)
        },
        Pa2i: function(ii, ui, Ui) {
          pu(ii).colorFormats = yu(ui, Ui)
        },
        jHRm: function(ii, ui) {
          pu(ii).compare = uu[ui]
        },
        R6vI: function(ii, ui) {
          pu(ii).compute = pu(ui)
        },
        aY4H: function(ii, ui) {
          pu(ii).count = ui >>> 0
        },
        Zml3: function(ii, ui) {
          pu(ii).count = ui >>> 0
        },
        ao8N: function(ii, ui) {
          pu(ii).cullMode = Uu[ui]
        },
        h8Br: function(ii, ui) {
          pu(ii).depthBias = ui
        },
        W9Nd: function(ii, ui) {
          pu(ii).depthBiasClamp = ui
        },
        EvkO: function(ii, ui) {
          pu(ii).depthBiasSlopeScale = ui
        },
        Cz6O: function(ii, ui) {
          pu(ii).depthClearValue = ui
        },
        BQ62: function(ii, ui) {
          pu(ii).depthCompare = uu[ui]
        },
        L787: function(ii, ui) {
          pu(ii).depthFailOp = Zu[ui]
        },
        zYeP: function(ii, ui) {
          pu(ii).depthLoadOp = Gu[ui]
        },
        uR3V: function(ii, ui) {
          pu(ii).depthOrArrayLayers = ui >>> 0
        },
        PLB9: function(ii, ui) {
          pu(ii).depthReadOnly = 0 !== ui
        },
        ukux: function(ii, ui) {
          pu(ii).depthReadOnly = 0 !== ui
        },
        lK8V: function(ii, ui) {
          pu(ii).depthStencilAttachment = pu(ui)
        },
        IWOV: function(ii, ui) {
          pu(ii).depthStencil = pu(ui)
        },
        f0Oh: function(ii, ui) {
          pu(ii).depthStencilFormat = du[ui]
        },
        WtpJ: function(ii, ui) {
          pu(ii).depthStoreOp = Qu[ui]
        },
        f4Dg: function(ii, ui) {
          pu(ii).depthWriteEnabled = 0 !== ui
        },
        DlBU: function(ii, ui) {
          pu(ii).device = pu(ui)
        },
        LFT0: function(ii, ui) {
          pu(ii).dimension = Yu[ui]
        },
        mkdq: function(ii, ui) {
          pu(ii).dimension = Ou[ui]
        },
        B5Jn: function(ii, ui) {
          pu(ii).dstFactor = wi[ui]
        },
        liiO: function(ii, ui) {
          pu(ii).endOfPassWriteIndex = ui >>> 0
        },
        grVu: function(ii, ui) {
          pu(ii).endOfPassWriteIndex = ui >>> 0
        },
        v5u2: function(ii, ui, Ui) {
          pu(ii).entries = yu(ui, Ui)
        },
        w6Lz: function(ii, ui, Ui) {
          pu(ii).entries = yu(ui, Ui)
        },
        OyWC: function(ii, ui, Ui) {
          pu(ii).entryPoint = Au(ui, Ui)
        },
        gS9g: function(ii, ui, Ui) {
          pu(ii).entryPoint = Au(ui, Ui)
        },
        mECB: function(ii, ui, Ui) {
          pu(ii).entryPoint = Au(ui, Ui)
        },
        ZNo3: function(ii, ui) {
          pu(ii).externalTexture = pu(ui)
        },
        hy6L: function(ii, ui) {
          pu(ii).failOp = Zu[ui]
        },
        wFeO: function(ii, ui, Ui) {
          pu(ii).featureLevel = Au(ui, Ui)
        },
        LzgC: function(ii, ui) {
          pu(ii).format = du[ui]
        },
        f0pM: function(ii, ui) {
          pu(ii).format = du[ui]
        },
        esVg: function(ii, ui) {
          pu(ii).format = tu[ui]
        },
        I6yc: function(ii, ui) {
          pu(ii).format = du[ui]
        },
        d9wj: function(ii, ui) {
          pu(ii).format = du[ui]
        },
        QwTW: function(ii, ui) {
          pu(ii).format = du[ui]
        },
        aSUV: function(ii, ui) {
          pu(ii).format = du[ui]
        },
        GJca: function(ii, ui) {
          pu(ii).fragment = pu(ui)
        },
        oXyF: function(ii, ui) {
          pu(ii).frontFace = mu[ui]
        },
        UjVc: function(ii, ui) {
          pu(ii).g = ui
        },
        QxQH: function(ii, ui) {
          pu(ii).hasDynamicOffset = 0 !== ui
        },
        htyd: function(ii, ui) {
          pu(ii).height = ui >>> 0
        },
        iqQF: function(ii, ui) {
          pu(ii).height = ui >>> 0
        },
        WxVi: function(ii, ui) {
          pu(ii).height = ui >>> 0
        },
        tnQE: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        crVG: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        TWbj: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        VPb8: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        k7Kb: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        X1gC: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        fAvm: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        bLVT: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        KCmB: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        tp2D: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        xIXO: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        HbC0: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        IxFj: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        umDA: function(ii, ui, Ui) {
          pu(ii).label = Au(ui, Ui)
        },
        NNrb: function(ii, ui) {
          pu(ii).layout = pu(ui)
        },
        D2pW: function(ii, ui) {
          pu(ii).layout = pu(ui)
        },
        Z7pf: function(ii, ui) {
          pu(ii).layout = pu(ui)
        },
        vKu3: function(ii, ui) {
          pu(ii).layout = Ji[ui]
        },
        YiRa: function(ii, ui) {
          pu(ii).layout = Ji[ui]
        },
        H5lG: function(ii, ui) {
          pu(ii).loadOp = Gu[ui]
        },
        Tnk9: function(ii, ui) {
          pu(ii).lodMaxClamp = ui
        },
        GDWo: function(ii, ui) {
          pu(ii).lodMinClamp = ui
        },
        EeEm: function(ii, ui) {
          pu(ii).magFilter = Wu[ui]
        },
        IBCa: function(ii, ui) {
          pu(ii).mappedAtCreation = 0 !== ui
        },
        xdLu: function(ii, ui) {
          pu(ii).mask = ui >>> 0
        },
        jZlc: function(ii, ui) {
          pu(ii).maxAnisotropy = ui
        },
        vZa0: function(ii, ui) {
          pu(ii).minBindingSize = ui
        },
        AeUj: function(ii, ui) {
          pu(ii).minFilter = Wu[ui]
        },
        W5Ew: function(ii, ui) {
          pu(ii).mipLevelCount = ui >>> 0
        },
        cPMb: function(ii, ui) {
          pu(ii).mipLevelCount = ui >>> 0
        },
        sJIJ: function(ii, ui) {
          pu(ii).mipLevel = ui >>> 0
        },
        klas: function(ii, ui) {
          pu(ii).mipmapFilter = Iu[ui]
        },
        tbUk: function(ii, ui) {
          pu(ii).mode = iu[ui]
        },
        Iggd: function(ii, ui) {
          pu(ii).module = pu(ui)
        },
        uzuX: function(ii, ui) {
          pu(ii).module = pu(ui)
        },
        PHJj: function(ii, ui) {
          pu(ii).module = pu(ui)
        },
        BNlU: function(ii, ui) {
          pu(ii).multisample = pu(ui)
        },
        GWAf: function(ii, ui) {
          pu(ii).multisampled = 0 !== ui
        },
        Ffyc: function(ii, ui) {
          pu(ii).offset = ui
        },
        GxYc: function(ii, ui) {
          pu(ii).offset = ui
        },
        FUAO: function(ii, ui) {
          pu(ii).offset = ui
        },
        yxkS: function(ii, ui) {
          pu(ii).operation = Bi[ui]
        },
        xKE9: function(ii, ui) {
          pu(ii).origin = pu(ui)
        },
        XLV4: function(ii, ui) {
          pu(ii).passOp = Zu[ui]
        },
        ASQQ: function(ii, ui) {
          pu(ii).powerPreference = vu[ui]
        },
        KnNu: function(ii, ui) {
          pu(ii).primitive = pu(ui)
        },
        nFm6: function(ii, ui) {
          pu(ii).querySet = pu(ui)
        },
        Noj6: function(ii, ui) {
          pu(ii).querySet = pu(ui)
        },
        JE8f: function(ii, ui) {
          pu(ii).r = ui
        },
        ECzg: function(ii, ui, Ui) {
          pu(ii).requiredFeatures = yu(ui, Ui)
        },
        iGUp: function(ii, ui) {
          pu(ii).requiredLimits = pu(ui)
        },
        Ob6D: function(ii, ui) {
          pu(ii).resolveTarget = pu(ui)
        },
        BFB7: function(ii, ui) {
          pu(ii).resource = pu(ui)
        },
        TFwJ: function(ii, ui) {
          pu(ii).resource = pu(ui)
        },
        C7w3: function(ii, ui) {
          pu(ii).resource = pu(ui)
        },
        JSCV: function(ii, ui) {
          pu(ii).rowsPerImage = ui >>> 0
        },
        G1FQ: function(ii, ui) {
          pu(ii).sampleCount = ui >>> 0
        },
        VlVD: function(ii, ui) {
          pu(ii).sampleCount = ui >>> 0
        },
        Ls1A: function(ii, ui) {
          pu(ii).sampleType = su[ui]
        },
        UJXD: function(ii, ui) {
          pu(ii).sampler = pu(ui)
        },
        AvRo: function(ii, ui) {
          pu(ii).shaderLocation = ui >>> 0
        },
        AOYs: function(ii, ui) {
          pu(ii).size = ui
        },
        YU5L: function(ii, ui) {
          pu(ii).size = ui
        },
        JkdK: function(ii, ui) {
          pu(ii).size = pu(ui)
        },
        UF1N: function(ii, ui) {
          pu(ii).srcFactor = wi[ui]
        },
        JC8y: function(ii, ui) {
          pu(ii).stencilBack = pu(ui)
        },
        b6DH: function(ii, ui) {
          pu(ii).stencilClearValue = ui >>> 0
        },
        Ag5V: function(ii, ui) {
          pu(ii).stencilFront = pu(ui)
        },
        JSis: function(ii, ui) {
          pu(ii).stencilLoadOp = Gu[ui]
        },
        L9qt: function(ii, ui) {
          pu(ii).stencilReadMask = ui >>> 0
        },
        B5d0: function(ii, ui) {
          pu(ii).stencilReadOnly = 0 !== ui
        },
        HucO: function(ii, ui) {
          pu(ii).stencilReadOnly = 0 !== ui
        },
        YWQb: function(ii, ui) {
          pu(ii).stencilStoreOp = Qu[ui]
        },
        ATVF: function(ii, ui) {
          pu(ii).stencilWriteMask = ui >>> 0
        },
        ebQm: function(ii, ui) {
          pu(ii).stepMode = Tu[ui]
        },
        CieY: function(ii, ui) {
          pu(ii).storageTexture = pu(ui)
        },
        j6by: function(ii, ui) {
          pu(ii).storeOp = Qu[ui]
        },
        Kz4t: function(ii, ui) {
          pu(ii).stripIndexFormat = lu[ui]
        },
        Uv5y: function(ii, ui, Ui) {
          pu(ii).targets = yu(ui, Ui)
        },
        zcrT: function(ii, ui) {
          pu(ii).texture = pu(ui)
        },
        erC2: function(ii, ui) {
          pu(ii).texture = pu(ui)
        },
        swDx: function(ii, ui) {
          pu(ii).timestampWrites = pu(ui)
        },
        kd42: function(ii, ui) {
          pu(ii).timestampWrites = pu(ui)
        },
        Dyo3: function(ii, ui) {
          pu(ii).toneMapping = pu(ui)
        },
        aM4U: function(ii, ui) {
          pu(ii).topology = Su[ui]
        },
        ASmO: function(ii, ui) {
          pu(ii).type = Du[ui]
        },
        oCgC: function(ii, ui) {
          pu(ii).type = Li[ui]
        },
        OT9G: function(ii, ui) {
          pu(ii).type = Pu[ui]
        },
        Nr91: function(ii, ui) {
          pu(ii).unclippedDepth = 0 !== ui
        },
        nJLw: function(ii, ui) {
          pu(ii).usage = ui >>> 0
        },
        yMFI: function(ii, ui) {
          pu(ii).usage = ui >>> 0
        },
        hgoi: function(ii, ui) {
          pu(ii).usage = ui >>> 0
        },
        bbuR: function(ii, ui) {
          pu(ii).usage = ui >>> 0
        },
        MDty: function(ii, ui) {
          pu(ii).vertex = pu(ui)
        },
        hwHi: function(ii, ui) {
          pu(ii).viewDimension = Ou[ui]
        },
        BRn8: function(ii, ui) {
          pu(ii).viewDimension = Ou[ui]
        },
        vkkh: function(ii, ui, Ui) {
          pu(ii).viewFormats = yu(ui, Ui)
        },
        S43I: function(ii, ui, Ui) {
          pu(ii).viewFormats = yu(ui, Ui)
        },
        mdy6: function(ii, ui) {
          pu(ii).view = pu(ui)
        },
        AOKr: function(ii, ui) {
          pu(ii).view = pu(ui)
        },
        NAWH: function(ii, ui) {
          pu(ii).visibility = ui >>> 0
        },
        UbDy: function(ii, ui) {
          pu(ii).width = ui >>> 0
        },
        Zb2j: function(ii, ui) {
          pu(ii).width = ui >>> 0
        },
        wBUy: function(ii, ui) {
          pu(ii).width = ui >>> 0
        },
        YTnh: function(ii, ui) {
          pu(ii).writeMask = ui >>> 0
        },
        NLD1: function(ii, ui) {
          pu(ii).x = ui >>> 0
        },
        ADJ3: function(ii, ui) {
          pu(ii).y = ui >>> 0
        },
        R7hn: function(ii, ui) {
          pu(ii).z = ui >>> 0
        },
        O0QR: function() {
          const ii = "undefined" === typeof global ? null : global;
          return uU(ii) ? 0 : nu(ii)
        },
        dwNX: function() {
          const ii = "undefined" === typeof globalThis ? null : globalThis;
          return uU(ii) ? 0 : nu(ii)
        },
        slwK: function() {
          const ii = "undefined" === typeof self ? null : self;
          return uU(ii) ? 0 : nu(ii)
        },
        tJK5: function() {
          const ii = "undefined" === typeof window ? null : window;
          return uU(ii) ? 0 : nu(ii)
        },
        cV4C: function(ii, ui, Ui) {
          return nu(pu(ii).subarray(ui >>> 0, Ui >>> 0))
        },
        guHQ: function(ii) {
          return pu(ii).subgroupMaxSize
        },
        lxW6: function(ii) {
          return pu(ii).subgroupMinSize
        },
        Js4E: function(ii, ui, Ui) {
          pu(ii).submit(yu(ui, Ui))
        },
        L1B5: function(ii, ui) {
          return nu(pu(ii).then(pu(ui)))
        },
        pBoq: function(ii, ui, Ui) {
          return nu(pu(ii).then(pu(ui), pu(Ui)))
        },
        PdR8: function(ii, ui) {
          return nu(pu(ii).then(pu(ui)))
        },
        UoaR: function(ii) {
          pu(ii).unconfigure()
        },
        tQoR: function(ii) {
          pu(ii).unmap()
        },
        ScBq: function(ii) {
          console.warn(pu(ii))
        },
        ojU4: function(ii, ui) {
          console.warn(Au(ii, ui))
        },
        E6gM: function(ii) {
          return pu(ii).width
        },
        d5k5: function() {
          return Lu((function(ii, ui, Ui, ei, Ri, Wi, mi) {
            pu(ii).writeBuffer(pu(ui), Ui, cu(ei, Ri), Wi, mi)
          }), arguments)
        },
        zCRB: function() {
          return Lu((function(ii, ui, Ui, ei, Ri, Wi) {
            pu(ii).writeTexture(pu(ui), cu(Ui, ei), pu(Ri), pu(Wi))
          }), arguments)
        },
        ljtG: function(ii, ui) {
          return nu(UU(ii, ui, Fi))
        },
        Tgn7: function(ii, ui) {
          return nu(UU(ii, ui, xi))
        },
        Ecgf: function(ii, ui) {
          return nu(UU(ii, ui, ai))
        },
        YQyS: function(ii, ui) {
          return nu(UU(ii, ui, oi))
        },
        yywm: function(ii, ui) {
          return nu(UU(ii, ui, Ai))
        },
        EPzt: function(ii, ui) {
          return nu(UU(ii, ui, Mi))
        },
        rMqG: function(ii) {
          return nu(ii)
        },
        oejt: function(ii, ui) {
          return nu(cu(ii, ui))
        },
        Zmxm: function(ii, ui) {
          return nu(Au(ii, ui))
        },
        B4RP: function(ii) {
          return nu(pu(ii))
        },
        XaIB: function(ii) {
          IU(ii)
        },
        d1w8: ii || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        O342: ui
      }
    }

    function oi(ii, ui, Ui) {
      QU.EhQD(ii, ui, nu(Ui))
    }

    function Fi(ii, ui, Ui) {
      return IU(QU.Tf34(ii, ui, nu(Ui)))
    }

    function xi(ii, ui, Ui) {
      const ei = QU.DyFR(ii, ui, nu(Ui));
      if (ei[1]) throw IU(ei[0])
    }

    function ai(ii, ui, Ui) {
      const ei = QU.ayON(ii, ui, nu(Ui));
      if (ei[1]) throw IU(ei[0])
    }

    function Ai(ii, ui, Ui) {
      const ei = QU.ENiz(ii, ui, nu(Ui));
      if (ei[1]) throw IU(ei[0])
    }

    function Mi(ii, ui, Ui) {
      const ei = QU.dTep(ii, ui, nu(Ui));
      if (ei[1]) throw IU(ei[0])
    }
    Symbol.dispose && (mi.prototype[Symbol.dispose] = mi.prototype.free);
    const bi = ["clamp-to-edge", "repeat", "mirror-repeat"],
      Ji = ["auto"],
      wi = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"],
      Bi = ["add", "subtract", "reverse-subtract", "min", "max"],
      Li = ["uniform", "storage", "read-only-storage"],
      Ci = ["opaque", "premultiplied"],
      iu = ["standard", "extended"],
      uu = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"],
      Uu = ["none", "front", "back"],
      eu = ["unknown", "destroyed"],
      Ru = ["validation", "out-of-memory", "internal"],
      Wu = ["nearest", "linear"],
      mu = ["ccw", "cw"],
      lu = ["uint16", "uint32"],
      Gu = ["load", "clear"],
      Iu = ["nearest", "linear"],
      vu = ["low-power", "high-performance"],
      Su = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"],
      Pu = ["occlusion", "timestamp"],
      Du = ["filtering", "non-filtering", "comparison"],
      Zu = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"],
      Xu = ["write-only", "read-only", "read-write"],
      Qu = ["store", "discard"],
      zu = ["all", "stencil-only", "depth-only"],
      Yu = ["1d", "2d", "3d"],
      du = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"],
      su = ["float", "unfilterable-float", "depth", "sint", "uint"],
      Ou = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"],
      tu = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"],
      Tu = ["vertex", "instance"];
    let qu = 0;

    function hu(ii) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const ui = qu;
      return new FinalizationRegistry((Ui => {
        ui === qu && void 0 !== QU && ii(Ui)
      }))
    }

    function gu(ii) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgpu's ${ii} was used after its instance was recycled (__wbg_reset)`)
    }
    let ru = hu((ii => QU.iO8P(ii, 1))),
      ku = hu((ii => QU.nEJr(ii, 1))),
      ju = hu((ii => QU.TPj4(ii, 1)));

    function nu(ii) {
      iU === Cu.length && Cu.push(Cu.length + 1);
      const ui = iU;
      return iU = Cu[ui], Cu[ui] = ii, ui
    }

    function Vu(ii, ui) {
      if (!(ii instanceof ui)) throw new Error(`expected instance of ${ui.name}`)
    }
    let Hu = hu((ii => QU.bqgo(ii.a, ii.b)));

    function Eu(ii) {
      const ui = typeof ii;
      if ("number" == ui || "boolean" == ui || null == ii) return `${ii}`;
      if ("string" == ui) return `"${ii}"`;
      if ("symbol" == ui) {
        const ui = ii.description;
        return null == ui ? "Symbol" : `Symbol(${ui})`
      }
      if ("function" == ui) {
        const ui = ii.name;
        return "string" == typeof ui && ui.length > 0 ? `Function(${ui})` : "Function"
      }
      if (Array.isArray(ii)) {
        const ui = ii.length;
        let Ui = "[";
        ui > 0 && (Ui += Eu(ii[0]));
        for (let ei = 1; ei < ui; ei++) Ui += ", " + Eu(ii[ei]);
        return Ui += "]", Ui
      }
      const Ui = /\[object ([^\]]+)\]/.exec(toString.call(ii));
      let ei;
      if (!(Ui && Ui.length > 1)) return toString.call(ii);
      if (ei = Ui[1], "Object" == ei) try {
        return "Object(" + JSON.stringify(ii) + ")"
      } catch (Ri) {
        return "Object"
      }
      return ii instanceof Error ? `${ii.name}: ${ii.message}\n${ii.stack}` : ei
    }

    function fu(ii, ui) {
      return ii >>>= 0, au().subarray(ii / 8, ii / 8 + ui)
    }

    function Nu(ii, ui) {
      ii >>>= 0;
      const Ui = Fu(),
        ei = [];
      for (let Ri = ii; Ri < ii + 4 * ui; Ri += 4) ei.push(IU(Ui.getUint32(Ri, !0)));
      return ei
    }

    function yu(ii, ui) {
      ii >>>= 0;
      const Ui = Fu(),
        ei = [];
      for (let Ri = ii; Ri < ii + 4 * ui; Ri += 4) ei.push(pu(Ui.getUint32(Ri, !0)));
      return ei
    }

    function Ku(ii, ui) {
      return ii >>>= 0, Ju().subarray(ii / 4, ii / 4 + ui)
    }

    function cu(ii, ui) {
      return ii >>>= 0, Bu().subarray(ii / 1, ii / 1 + ui)
    }
    let ou = null;

    function Fu() {
      return null !== ou && ou.buffer === QU.memory.buffer || (ou = new DataView(QU.memory.buffer)), ou
    }
    let xu = null;

    function au() {
      return null !== xu && 0 !== xu.byteLength || (xu = new Float64Array(QU.memory.buffer)), xu
    }

    function Au(ii, ui) {
      return function(ii, ui) {
        PU += ui, PU >= SU && (vU = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), vU.decode(), PU = ui);
        return vU.decode(Bu().subarray(ii, ii + ui))
      }(ii >>> 0, ui)
    }
    let Mu = null;
    let bu = null;

    function Ju() {
      return null !== bu && 0 !== bu.byteLength || (bu = new Uint32Array(QU.memory.buffer)), bu
    }
    let wu = null;

    function Bu() {
      return null !== wu && 0 !== wu.byteLength || (wu = new Uint8Array(QU.memory.buffer)), wu
    }

    function pu(ii) {
      return Cu[ii]
    }

    function Lu(ii, ui) {
      try {
        return ii.apply(this, ui)
      } catch (Ui) {
        QU.plC7(nu(Ui))
      }
    }
    let Cu = new Array(1024).fill(void 0);
    Cu.push(void 0, null, !0, !1);
    let iU = Cu.length;

    function uU(ii) {
      return void 0 === ii || null === ii
    }

    function UU(ii, ui, Ui) {
      const ei = {
          a: ii,
          b: ui,
          cnt: 1
        },
        Ri = qu,
        Wi = function() {
          if (Ri !== qu) return;
          ei.cnt++;
          const ii = ei.a;
          ei.a = 0;
          try {
            for (var ui = arguments.length, mi = new Array(ui), li = 0; li < ui; li++) mi[li] = arguments[li];
            return Ui(ii, ei.b, ...mi)
          } finally {
            ei.a = ii, Wi._wbg_cb_unref()
          }
        };
      return Wi._wbg_cb_unref = () => {
        Ri === qu && 0 === --ei.cnt && (QU.bqgo(ei.a, ei.b), ei.a = 0, Hu.unregister(ei))
      }, Hu.register(Wi, ei, ei), Wi
    }

    function eU(ii, ui) {
      const Ui = ui(2 * ii.length, 2) >>> 0;
      return (null !== Mu && 0 !== Mu.byteLength || (Mu = new Uint16Array(QU.memory.buffer)), Mu).set(ii, Ui / 2), zU = ii.length, Ui
    }

    function RU(ii, ui) {
      const Ui = ui(4 * ii.length, 4) >>> 0;
      return Ju().set(ii, Ui / 4), zU = ii.length, Ui
    }

    function WU(ii, ui) {
      const Ui = ui(1 * ii.length, 1) >>> 0;
      return Bu().set(ii, Ui / 1), zU = ii.length, Ui
    }

    function mU(ii, ui) {
      const Ui = ui(8 * ii.length, 8) >>> 0;
      return au().set(ii, Ui / 8), zU = ii.length, Ui
    }

    function lU(ii, ui) {
      const Ui = ui(4 * ii.length, 4) >>> 0,
        ei = Fu();
      for (let Ri = 0; Ri < ii.length; Ri++) ei.setUint32(Ui + 4 * Ri, nu(ii[Ri]), !0);
      return zU = ii.length, Ui
    }

    function GU(ii, ui, Ui) {
      if (void 0 === Ui) {
        const Ui = DU.encode(ii),
          ei = ui(Ui.length, 1) >>> 0;
        return Bu().subarray(ei, ei + Ui.length).set(Ui), zU = Ui.length, ei
      }
      let ei = ii.length,
        Ri = ui(ei, 1) >>> 0;
      const Wi = Bu();
      let mi = 0;
      for (; mi < ei; mi++) {
        const ui = ii.charCodeAt(mi);
        if (ui > 127) break;
        Wi[Ri + mi] = ui
      }
      if (mi !== ei) {
        0 !== mi && (ii = ii.slice(mi)), Ri = Ui(Ri, ei, ei = mi + 3 * ii.length, 1) >>> 0;
        const ui = Bu().subarray(Ri + mi, Ri + ei);
        mi += DU.encodeInto(ii, ui).written, Ri = Ui(Ri, ei, mi, 1) >>> 0
      }
      return zU = mi, Ri
    }

    function IU(ii) {
      const ui = pu(ii);
      return function(ii) {
        ii < 1028 || (Cu[ii] = iU, iU = ii)
      }(ii), ui
    }
    let vU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    vU.decode();
    const SU = 2146435072;
    let PU = 0;
    const DU = new TextEncoder;
    "encodeInto" in DU || (DU.encodeInto = function(ii, ui) {
      const Ui = DU.encode(ii);
      return ui.set(Ui), {
        read: ii.length,
        written: Ui.length
      }
    });
    let ZU, XU, QU, zU = 0;

    function YU(ii, ui) {
      return XU = ii, QU = ii.exports, ZU = ui, ou = null, xu = null, Mu = null, bu = null, wu = null, QU.TghC(), QU
    }

    function dU(ii, ui) {
      if (void 0 !== QU) return QU;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module: ii,
        memory: ui
      } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Ui = ci(ui);
      ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
      return YU(new WebAssembly.Instance(ii, Ui), ii)
    }
    async function sU(ii, ui) {
      if (void 0 !== QU) return QU;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module_or_path: ii,
        memory: ui
      } = ii) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Ui = ci(ui);
      ("string" === typeof ii || "function" === typeof Request && ii instanceof Request || "function" === typeof URL && ii instanceof URL) && (ii = fetch(ii));
      const {
        instance: ei,
        module: Ri
      } = await async function(ii, ui) {
        if ("function" === typeof Response && ii instanceof Response) {
          if (!ii.ok) throw new Error(`failed to fetch Wasm: ${ii.status} ${ii.statusText} fetching '${ii.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ii, ui)
          } catch (Ui) {
            if (! function(ii) {
                switch (ii) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ii.type) || "application/wasm" === ii.headers.get("Content-Type")) throw Ui;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ui)
          }
          const ei = await ii.arrayBuffer();
          return await WebAssembly.instantiate(ei, ui)
        } {
          const Ui = await WebAssembly.instantiate(ii, ui);
          return Ui instanceof WebAssembly.Instance ? {
            instance: Ui,
            module: ii
          } : Ui
        }
      }(await ii, Ui);
      return YU(ei, Ri)
    }

    function OU() {
      QU = void 0, XU = void 0, ou = null, xu = null, Mu = null, bu = null, wu = null, Cu = new Array(1024).fill(void 0), Cu.push(void 0, null, !0, !1), iU = Cu.length, qu++, ru = hu((ii => QU.iO8P(ii, 1))), ku = hu((ii => QU.nEJr(ii, 1))), ju = hu((ii => QU.TPj4(ii, 1))), Hu = hu((ii => QU.bqgo(ii.a, ii.b)))
    }
    const tU = {
      name: "bloxd_wasm_webgpu",
      url: () => new Ui.U(Ui(45270)),
      init: sU,
      bindings: ei
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);