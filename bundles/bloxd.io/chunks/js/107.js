export const id = 107;
export const ids = [107];
export const modules = {
  8458: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => Rz,
      g: () => kz,
      h: () => cz,
      l: () => BF,
      o: () => az,
      r: () => Vz,
      u: () => jF
    });
    var IC = zC(4226);
    const wC = Function.prototype.toString,
      cC = RegExp.prototype.exec,
      gC = Reflect.apply,
      yC = Function.prototype.call,
      kC = Function.prototype.apply,
      GC = Function.prototype.bind,
      vC = Object.defineProperty,
      pC = Uint8Array;
    let nC, MC;
    try {
      nC = globalThis.crypto, MC = void 0 === nC || null === nC ? void 0 : nC.getRandomValues
    } catch {}
    const NC = "bloxdBindApply";
    let iC;
    try {
      const CC = yC;
      vC(CC, NC, {
        __proto__: null,
        value: GC,
        configurable: !0
      });
      try {
        iC = CC[NC](kC)
      } finally {
        delete CC[NC]
      }
    } catch {}
    const tC = 16,
      JC = 256,
      fC = 0,
      UC = 1,
      SC = 2,
      PC = 3;
    let WC, VC = fC,
      aC = gC,
      HC = 0;

    function RC(CC, FC) {
      return CC === `function ${FC}() { [native code] }` || CC === `function ${FC}() {\n    [native code]\n}`
    }

    function OC() {
      const CC = gC(wC, gC, []);
      if (RC(CC, "apply")) return SC;
      if (null === gC(cC, /\(\.\.\.arguments\)/, [CC]) && null === gC(cC, /^function\s*\(\.\.\.[\w$]+\)/, [CC])) return SC;
      if ("function" !== typeof iC || "function" !== typeof yC || "function" !== typeof kC || "function" !== typeof GC || "function" !== typeof vC || "function" !== typeof MC || "function" !== typeof pC || !RC(gC(wC, yC, []), "call") || !RC(gC(wC, kC, []), "apply") || !RC(gC(wC, GC, []), "bind") || !RC(gC(wC, vC, []), "defineProperty") || !RC(gC(wC, MC, []), "getRandomValues") || !RC(gC(wC, pC, []), "Uint8Array")) return SC;
      const FC = iC,
        zC = {},
        IC = function(CC) {
          return this === zC && CC === zC
        };
      try {
        if (!0 !== FC(IC, zC, [zC])) return SC;
        const CC = new pC(JC);
        FC(MC, nC, [CC]), WC = CC
      } catch {
        return SC
      }
      return aC = FC, UC
    }

    function bC() {
      const CC = WC;
      return HC >= JC && (aC(MC, nC, [CC]), HC = 0), CC[HC++] < 256 / tC
    }
    const xC = 0,
      ZC = 1,
      EC = 2;
    let QC = xC;

    function DC(CC, FC, zC) {
      if (QC === EC && VC === UC && !bC()) return uC(...arguments);
      if (QC === xC || VC === SC) return gC(CC, FC, zC);
      let IC;
      QC = xC;
      try {
        VC === fC && (VC = PC, VC = OC()), IC = gC(CC, FC, zC)
      } catch (wC) {
        throw VC = SC, wC
      }
      return QC = EC, IC
    }

    function uC(CC, FC, zC) {
      return aC(CC, FC, zC ?? 0)
    }
    let qC = gC;

    function dC() {
      return (qC === gC ? 0 : 3) + QC
    }

    function hC() {
      const CC = dC();
      return VC === fC || VC === UC ? (qC = DC, QC = ZC) : qC = gC, CC
    }

    function TC() {
      const CC = dC();
      return qC = gC, CC
    }

    function BC(CC) {
      qC = CC >= 3 ? DC : gC, QC = CC % 3
    }
    const XC = Function.prototype.toString,
      mC = Object.getOwnPropertyDescriptor,
      LC = Object.prototype.hasOwnProperty,
      lC = RegExp.prototype.exec,
      eC = TextEncoder.prototype.encodeInto,
      sC = String.prototype.startsWith,
      jC = Number.prototype.toString,
      KC = WeakMap.prototype.get,
      YC = WeakMap.prototype.set,
      rC = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      AC = new TextEncoder,
      oC = new Uint8Array(1024),
      CF = 9999999,
      FF = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      zF = new WeakMap;

    function IF(CC) {
      if ("function" !== typeof CC) return "#a0.0";
      const FC = qC(KC, zF, [CC]);
      if (void 0 !== FC) return FC;
      const zC = qC(XC, CC, []),
        IC = zC.length > CF ? CF : zC.length,
        wC = `#${cF(CC,zC)}${IC}.${gF(zC)}`;
      return qC(YC, zF, [CC, wC]), wC
    }

    function wF(CC) {
      const FC = qC(lC, FF, [CC]);
      return null === FC ? CC : FC[1]
    }

    function cF(CC, FC) {
      const zC = qC(lC, rC, [FC]);
      if (null === zC) return "s";
      const IC = zC[1];
      if ("ProxyObject" === IC) return "p";
      if ("" !== IC) return qC(sC, IC, ["bound "]) ? "b" : "n";
      try {
        const FC = mC(CC, "name"),
          zC = void 0 !== FC && qC(LC, FC, ["value"]) ? FC.value : void 0;
        return "string" === typeof zC && qC(sC, zC, ["bound "]) ? "b" : "p"
      } catch {
        return "p"
      }
    }

    function gF(CC) {
      const {
        written: FC
      } = qC(eC, AC, [CC, oC]);
      let zC = 2166136261;
      for (let IC = 0; IC < FC; IC++) zC = (zC ^ oC[IC]) >>> 0, zC = zC + (zC << 1) + (zC << 4) + (zC << 7) + (zC << 8) + (zC << 24) >>> 0;
      return qC(jC, zC, [36])
    }
    var yF = zC(4243);

    function kF(CC, FC) {
      return "load" === FC ? `wb:${CC}` : `wb:${CC}:${FC}`
    }

    function GF(CC) {
      if (CC.length < 2 || "w" !== CC[0] || "b" !== CC[1]) return null;
      if (2 === CC.length) return "load";
      if (3 === CC.length || ":" !== CC[2]) return null;
      let FC = 3;
      for (; FC < CC.length && ":" !== CC[FC];) FC++;
      return FC === CC.length ? "load" : vF(CC, FC + 1, "ahead") ? "ahead" : vF(CC, FC + 1, "reload") ? "reload" : "optional"
    }

    function vF(CC, FC, zC) {
      if (CC.length - FC !== zC.length) return !1;
      for (let IC = 0; IC < zC.length; IC++)
        if (CC[FC + IC] !== zC[IC]) return !1;
      return !0
    }

    function pF(CC) {
      return "load" === GF(CC)
    }
    const nF = Function.prototype.toString,
      MF = Object.getOwnPropertyDescriptor,
      NF = RegExp.prototype.exec,
      iF = Object.prototype.hasOwnProperty,
      tF = Set.prototype.has,
      JF = WeakMap.prototype.get,
      fF = WeakMap.prototype.set,
      UF = Reflect.get,
      SF = Object.getPrototypeOf,
      PF = Date.now,
      WF = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function VF(CC, FC, zC) {
      return {
        code: CC,
        holder: FC,
        key: zC,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${zC}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function aF() {
      return WF
    }
    const HF = WF?.Instance.prototype,
      RF = WF?.Memory.prototype;

    function OF() {
      return RF
    }
    let bF, xF;
    try {
      const CC = globalThis.crypto,
        FC = CC?.subtle;
      bF = CC ? SF(CC) : void 0, xF = FC ? SF(FC) : void 0
    } catch {}

    function ZF(CC, FC) {
      for (let zC = CC; void 0 !== zC && null !== zC; zC = SF(zC)) {
        const CC = MF(zC, FC);
        if (CC) return CC
      }
    }
    const EF = [VF("in", aF, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), VF("is", aF, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), VF("co", aF, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), VF("cs", aF, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), VF("mo", aF, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), VF("it", aF, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), VF("me", aF, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), VF("ex", (function() {
      return HF
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), VF("bu", OF, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), VF("gr", OF, "grow", {
      tier: "punished"
    }), VF("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), VF("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), VF("su", (function() {
      return bF
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), VF("dg", (function() {
      return xF
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function QF(CC) {
      let FC;
      try {
        const zC = UF(globalThis, CC);
        FC = "function" === typeof zC ? zC.prototype : void 0
      } catch {}
      return () => FC
    }

    function DF(CC, FC, zC) {
      return zC.map((zC => VF(CC, FC, zC)))
    }
    const uF = VF("rx", QF("HTMLCanvasElement"), "getContext"),
      qF = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      dF = {
        webgpu: [...DF("gd", QF("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...DF("gq", QF("GPUQueue"), ["submit", "writeBuffer"]), ...DF("ge", QF("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...DF("gp", QF("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), uF],
        webgl: [...DF("g2", QF("WebGL2RenderingContext"), [...qF, "drawArraysInstanced", "drawElementsInstanced"]), uF],
        webgl1: [...DF("g1", QF("WebGLRenderingContext"), qF), uF]
      };
    let hF = [];
    const TF = new WeakMap;

    function BF(CC, FC) {
      const zC = TC();
      try {
        qC(fF, TF, [CC, FC])
      } finally {
        BC(zC)
      }
    }

    function XF(CC) {
      try {
        const FC = Sz(CC),
          zC = qC(JF, TF, [FC]);
        return yz(zC, CC) ? mF(CC, !0) : `${mF(CC,!1)}${IF(zC??FC)}`
      } catch {
        return `${mF(CC,!1)}${IF(void 0)}`
      }
    }

    function mF(CC, FC) {
      let {
        code: zC,
        key: IC
      } = CC;
      return `wh:${zC}${FC?"-dbg":""}:${IC}`
    }

    function LF(CC) {
      return Object.values(dF).flatMap((FC => FC.map((FC => mF(FC, CC)))))
    }
    const lF = new Set(LF(!0)),
      eF = new Set([...LF(!1), ...lF]),
      sF = mF(uF, !1);

    function jF(CC) {
      hF = dF[CC]
    }

    function KF(CC) {
      return qC(tF, eF, [CC])
    }

    function YF(CC) {
      return qC(tF, lF, [CC])
    }

    function rF(CC) {
      return new Set(EF.filter((FC => FC.tier === CC)).map((CC => `wh:${CC.code}`)))
    }
    const AF = rF("punished"),
      oF = !1,
      Cz = new Set(yF.d),
      Fz = rF("weighted");

    function zz(CC) {
      return qC(tF, Fz, [CC])
    }

    function Iz(CC) {
      return qC(tF, Cz, [CC])
    }

    function wz(CC) {
      return pF(CC) || qC(tF, AF, [CC])
    }

    function cz(CC) {
      const FC = TC();
      try {
        return pF(CC) || oF && wz(CC)
      } finally {
        BC(FC)
      }
    }

    function gz(CC, FC) {
      let {
        isGetter: zC
      } = FC;
      const IC = MF(CC, zC ? "get" : "value");
      return void 0 === IC ? void 0 : IC.value
    }

    function yz(CC, FC) {
      let {
        isConstructor: zC,
        native: IC
      } = FC;
      return "function" === typeof CC && (!(!zC && qC(iF, CC, ["prototype"])) && null !== qC(NF, IC, [qC(nF, CC, [])]))
    }

    function kz(CC, FC) {
      return yz(CC, VF("", (() => {}), FC, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }

    function Gz(CC) {
      const {
        holder: FC,
        key: zC,
        onNamespace: IC,
        inSecureContext: wC
      } = CC, cC = FC(), gC = ZF(cC, zC);
      if (!gC) return !(wC && !0 === globalThis.isSecureContext);
      const yC = gz(gC, CC);
      if (!yz(yC, CC)) return !1;
      if (IC) {
        const FC = globalThis.WebAssembly;
        if (FC !== cC && null !== FC && ("object" === typeof FC || "function" === typeof FC)) {
          const IC = UF(FC, zC);
          return IC === yC || void 0 === IC || yz(IC, CC)
        }
      }
      return !0
    }
    let vz = null,
      pz = null;
    const nz = {
      __proto__: null
    };
    let Mz = 0,
      Nz = null;
    const iz = 24,
      tz = 2e4;

    function Jz() {
      try {
        return globalThis.WebAssembly === WF
      } catch {
        return !1
      }
    }

    function fz(CC) {
      try {
        return Gz(CC)
      } catch {
        return !1
      }
    }

    function Uz(CC) {
      const FC = `wh:${CC.code}`;
      if ("punished" === CC.tier) return FC;
      try {
        return `${FC}${IF(Sz(CC))}`
      } catch {
        return `${FC}${IF(void 0)}`
      }
    }

    function Sz(CC) {
      const FC = ZF(CC.holder(), CC.key),
        zC = void 0 === FC ? void 0 : gz(FC, CC);
      return CC.onNamespace && !Jz() && yz(zC, CC) ? UF(globalThis.WebAssembly, CC.key) : zC
    }

    function Pz() {
      if (void 0 === WF) return null;
      let CC = Jz() ? null : "wh:wa";
      const FC = FC => {
        null !== FC && (null === CC || Wz(FC) > Wz(CC)) && (CC = FC)
      };
      for (let zC = 0; zC < EF.length; zC++) {
        const CC = EF[zC];
        void 0 === CC || fz(CC) || FC(Uz(CC))
      }
      FC((0, yF.o)());
      for (let zC = 0; zC < hF.length; zC++) {
        const CC = hF[zC];
        void 0 === CC || fz(CC) || FC(XF(CC))
      }
      return CC
    }

    function Wz(CC) {
      if (wz(CC)) return 5;
      const FC = wF(CC);
      return zz(FC) ? 4 : Iz(CC) ? 3 : KF(FC) ? YF(FC) ? -1 : FC === sF ? 0 : 1 : 2
    }

    function Vz() {
      const CC = hC();
      try {
        if (null === vz || !wz(vz)) {
          const CC = Pz();
          (null === vz || null !== CC && Wz(CC) > Wz(vz)) && (vz = CC)
        }
      } finally {
        BC(CC)
      }
    }

    function az(CC, FC) {
      if ("load" === FC) return void(pz ??= kF(CC, FC));
      const zC = kF(CC, FC);
      for (let IC = 0; IC < Mz; IC++)
        if (nz[IC] === zC) return;
      Mz < iz && (nz[Mz++] = zC)
    }

    function Hz(CC) {
      if (0 === Mz) return null;
      if (CC || null === Nz) {
        let CC = 0;
        try {
          CC = (PF() / tz | 0) % Mz
        } catch {}
        Nz = nz[CC] ?? nz[0]
      }
      return Nz
    }

    function Rz() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== pz) return pz;
      if (CC && Vz(), null !== vz) return vz;
      if (void 0 === WF) return "wn:unsupported";
      const FC = (0, IC.h)();
      return null === FC ? Hz(CC) : `wn:${FC}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);