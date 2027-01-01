export const id = 205;
export const ids = [205];
export const modules = {
  11343: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      loadPageShaderPackCompiler: () => HF
    });
    var IC = {};
    zC.r(IC), zC.d(IC, {
      iCC: () => wC,
      qB: () => cC,
      default: () => oC,
      eFC: () => gC,
      sFC: () => yC,
      initSync: () => AC,
      LC: () => kC,
      jB: () => GC,
      jFC: () => vC,
      KFC: () => pC,
      WE: () => nC,
      rFC: () => MC,
      JQ: () => NC,
      AFC: () => iC
    });
    class wC {
      static __wrap(CC) {
        const FC = Object.create(wC.prototype);
        return FC.__wbg_ptr = CC, JC.register(FC, FC.__wbg_ptr, FC), FC
      }
      __destroy_into_raw() {
        const CC = this.__wbg_ptr;
        return this.__wbg_ptr = 0, JC.unregister(this), CC
      }
      free() {
        const CC = this.__destroy_into_raw();
        jC.n11R(CC, 0)
      }
      get oFC() {
        let CC, FC;
        try {
          const zC = jC.QSVT(this.__wbg_ptr);
          return CC = zC[0], FC = zC[1], HC(zC[0], zC[1])
        } finally {
          jC.KdkE(CC, FC, 1)
        }
      }
      get features() {
        const CC = jC.ra1D(this.__wbg_ptr);
        var FC = SC(CC[0], CC[1]);
        return jC.KdkE(CC[0], 4 * CC[1], 4), FC
      }
      get hooks() {
        const CC = jC.FtV8(this.__wbg_ptr);
        var FC = WC(CC[0], CC[1]).slice();
        return jC.KdkE(CC[0], 1 * CC[1], 1), FC
      }
      mapValidationMessage(CC, FC, zC, IC, wC) {
        let cC, gC;
        try {
          const GC = jC.XyPX(this.__wbg_ptr, CC, FC, zC, fC(IC), fC(wC));
          var yC = GC[0],
            kC = GC[1];
          if (GC[3]) throw yC = 0, kC = 0, TC(GC[2]);
          return cC = yC, gC = kC, HC(yC, kC)
        } finally {
          jC.KdkE(cC, gC, 1)
        }
      }
      get moduleCodes() {
        const CC = jC.KDlg(this.__wbg_ptr);
        var FC = SC(CC[0], CC[1]);
        return jC.KdkE(CC[0], 4 * CC[1], 4), FC
      }
      get CzC() {
        let CC, FC;
        try {
          const zC = jC.m2Jn(this.__wbg_ptr);
          return CC = zC[0], FC = zC[1], HC(zC[0], zC[1])
        } finally {
          jC.KdkE(CC, FC, 1)
        }
      }
      get reads() {
        const CC = jC.TyKx(this.__wbg_ptr);
        var FC = SC(CC[0], CC[1]);
        return jC.KdkE(CC[0], 4 * CC[1], 4), FC
      }
      get validationModuleCodes() {
        const CC = jC.VCcN(this.__wbg_ptr);
        var FC = SC(CC[0], CC[1]);
        return jC.KdkE(CC[0], 4 * CC[1], 4), FC
      }
      get validationModuleKeys() {
        const CC = jC.Vbyo(this.__wbg_ptr);
        var FC = WC(CC[0], CC[1]).slice();
        return jC.KdkE(CC[0], 1 * CC[1], 1), FC
      }
      get variantFlags() {
        const CC = jC.kiCp(this.__wbg_ptr);
        var FC = PC(CC[0], CC[1]).slice();
        return jC.KdkE(CC[0], 2 * CC[1], 2), FC
      }
      get FzC() {
        let CC, FC;
        try {
          const zC = jC.lnfw(this.__wbg_ptr);
          return CC = zC[0], FC = zC[1], HC(zC[0], zC[1])
        } finally {
          jC.KdkE(CC, FC, 1)
        }
      }
    }

    function cC(CC, FC, zC, IC, cC, gC, yC) {
      const kC = dC(CC, jC.ErhG),
        GC = KC,
        vC = dC(FC, jC.ErhG),
        pC = KC,
        nC = dC(zC, jC.ErhG),
        MC = KC,
        NC = uC(IC, jC.ErhG),
        iC = KC,
        tC = dC(cC, jC.ErhG),
        JC = KC,
        fC = dC(gC, jC.ErhG),
        UC = KC,
        SC = dC(yC, jC.ErhG),
        PC = KC,
        WC = jC.bs0s(kC, GC, vC, pC, nC, MC, NC, iC, tC, JC, fC, UC, SC, PC);
      if (WC[2]) throw TC(WC[1]);
      return wC.__wrap(WC[0])
    }

    function gC() {
      const CC = jC.W5eM();
      var FC = SC(CC[0], CC[1]);
      return jC.KdkE(CC[0], 4 * CC[1], 4), FC
    }

    function yC() {
      const CC = jC.FEh3();
      var FC = SC(CC[0], CC[1]);
      return jC.KdkE(CC[0], 4 * CC[1], 4), FC
    }

    function kC() {
      jC.Gqfk()
    }

    function GC(CC, FC, zC, IC, wC) {
      let cC, gC;
      try {
        const GC = dC(CC, jC.ErhG),
          vC = KC,
          pC = uC(FC, jC.ErhG),
          nC = KC,
          MC = dC(zC, jC.ErhG),
          NC = KC,
          iC = uC(IC, jC.ErhG),
          tC = KC,
          JC = qC(wC, jC.ErhG),
          fC = KC,
          UC = jC.DBIT(GC, vC, pC, nC, MC, NC, iC, tC, JC, fC);
        var yC = UC[0],
          kC = UC[1];
        if (UC[3]) throw yC = 0, kC = 0, TC(UC[2]);
        return cC = yC, gC = kC, HC(yC, kC)
      } finally {
        jC.KdkE(cC, gC, 1)
      }
    }

    function vC() {
      let CC, FC;
      try {
        const zC = jC.QYzb();
        return CC = zC[0], FC = zC[1], HC(zC[0], zC[1])
      } finally {
        jC.KdkE(CC, FC, 1)
      }
    }

    function pC(CC) {
      let FC, zC;
      try {
        const cC = jC.MTDG(CC);
        var IC = cC[0],
          wC = cC[1];
        if (cC[3]) throw IC = 0, wC = 0, TC(cC[2]);
        return FC = IC, zC = wC, HC(IC, wC)
      } finally {
        jC.KdkE(FC, zC, 1)
      }
    }

    function nC() {
      return jC.Rx3a() >>> 0
    }

    function MC() {
      let CC, FC;
      try {
        const zC = jC.lysb();
        return CC = zC[0], FC = zC[1], HC(zC[0], zC[1])
      } finally {
        jC.KdkE(CC, FC, 1)
      }
    }

    function NC(CC, FC) {
      let zC, IC;
      try {
        const gC = dC(CC, jC.ErhG),
          yC = KC,
          kC = uC(FC, jC.ErhG),
          GC = KC,
          vC = jC.wnmI(gC, yC, kC, GC);
        var wC = vC[0],
          cC = vC[1];
        if (vC[3]) throw wC = 0, cC = 0, TC(vC[2]);
        return zC = wC, IC = cC, HC(wC, cC)
      } finally {
        jC.KdkE(zC, IC, 1)
      }
    }

    function iC(CC) {
      let FC, zC;
      try {
        const cC = jC.eEWc(fC(CC));
        var IC = cC[0],
          wC = cC[1];
        if (cC[3]) throw IC = 0, wC = 0, TC(cC[2]);
        return FC = IC, zC = wC, HC(IC, wC)
      } finally {
        jC.KdkE(FC, zC, 1)
      }
    }

    function tC() {
      return {
        __proto__: null,
        IZT8: {
          __proto__: null,
          xLeM: function(CC, FC) {
            return fC(Error(HC(CC, FC)))
          },
          MkIj: function(CC) {
            return null === EC(CC)
          },
          epYv: function(CC) {
            return "string" === typeof EC(CC)
          },
          sU9G: function(CC, FC) {
            const zC = EC(FC),
              IC = "string" === typeof zC ? zC : void 0;
            var wC, cC = void 0 === (wC = IC) || null === wC ? 0 : hC(IC, jC.ErhG, jC.KyrU),
              gC = KC;
            aC().setInt32(CC + 4, gC, !0), aC().setInt32(CC + 0, cC, !0)
          },
          K8TG: function(CC, FC) {
            throw new Error(HC(CC, FC))
          },
          iLKo: function(CC, FC) {
            return EC(CC).charCodeAt(FC >>> 0)
          },
          AQoo: function(CC, FC) {
            console.error(HC(CC, FC))
          },
          YKZu: function(CC) {
            return EC(CC).length
          },
          Dy3U: function(CC, FC) {
            return fC(HC(CC, FC))
          },
          nZNx: function(CC) {
            TC(CC)
          }
        }
      }
    }
    Symbol.dispose && (wC.prototype[Symbol.dispose] = wC.prototype.free);
    const JC = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((CC => jC.n11R(CC, 1)));

    function fC(CC) {
      DC === QC.length && QC.push(QC.length + 1);
      const FC = DC;
      return DC = QC[FC], QC[FC] = CC, FC
    }

    function UC(CC) {
      CC < 1028 || (QC[CC] = DC, DC = CC)
    }

    function SC(CC, FC) {
      CC >>>= 0;
      const zC = aC(),
        IC = [];
      for (let wC = CC; wC < CC + 4 * FC; wC += 4) IC.push(TC(zC.getUint32(wC, !0)));
      return IC
    }

    function PC(CC, FC) {
      return CC >>>= 0, OC().subarray(CC / 2, CC / 2 + FC)
    }

    function WC(CC, FC) {
      return CC >>>= 0, ZC().subarray(CC / 1, CC / 1 + FC)
    }
    let VC = null;

    function aC() {
      return null !== VC && VC.buffer === jC.memory.buffer || (VC = new DataView(jC.memory.buffer)), VC
    }

    function HC(CC, FC) {
      return LC(CC >>> 0, FC)
    }
    let RC = null;

    function OC() {
      return null !== RC && 0 !== RC.byteLength || (RC = new Uint16Array(jC.memory.buffer)), RC
    }
    let bC = null;
    let xC = null;

    function ZC() {
      return null !== xC && 0 !== xC.byteLength || (xC = new Uint8Array(jC.memory.buffer)), xC
    }

    function EC(CC) {
      return QC[CC]
    }
    let QC = new Array(1024).fill(void 0);
    QC.push(void 0, null, !0, !1);
    let DC = QC.length;

    function uC(CC, FC) {
      const zC = FC(4 * CC.length, 4) >>> 0;
      return (null !== bC && 0 !== bC.byteLength || (bC = new Uint32Array(jC.memory.buffer)), bC).set(CC, zC / 4), KC = CC.length, zC
    }

    function qC(CC, FC) {
      const zC = FC(1 * CC.length, 1) >>> 0;
      return ZC().set(CC, zC / 1), KC = CC.length, zC
    }

    function dC(CC, FC) {
      const zC = FC(4 * CC.length, 4) >>> 0,
        IC = aC();
      for (let wC = 0; wC < CC.length; wC++) IC.setUint32(zC + 4 * wC, fC(CC[wC]), !0);
      return KC = CC.length, zC
    }

    function hC(CC, FC, zC) {
      if (void 0 === zC) {
        const zC = lC.encode(CC),
          IC = FC(zC.length, 1) >>> 0;
        return ZC().subarray(IC, IC + zC.length).set(zC), KC = zC.length, IC
      }
      let IC = CC.length,
        wC = FC(IC, 1) >>> 0;
      const cC = ZC();
      let gC = 0;
      for (; gC < IC; gC++) {
        const FC = CC.charCodeAt(gC);
        if (FC > 127) break;
        cC[wC + gC] = FC
      }
      if (gC !== IC) {
        0 !== gC && (CC = CC.slice(gC)), wC = zC(wC, IC, IC = gC + 3 * CC.length, 1) >>> 0;
        const FC = ZC().subarray(wC + gC, wC + IC);
        gC += lC.encodeInto(CC, FC).written, wC = zC(wC, IC, gC, 1) >>> 0
      }
      return KC = gC, wC
    }

    function TC(CC) {
      const FC = EC(CC);
      return UC(CC), FC
    }
    let BC = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    BC.decode();
    const XC = 2146435072;
    let mC = 0;

    function LC(CC, FC) {
      return mC += FC, mC >= XC && (BC = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), BC.decode(), mC = FC), BC.decode(ZC().subarray(CC, CC + FC))
    }
    const lC = new TextEncoder;
    "encodeInto" in lC || (lC.encodeInto = function(CC, FC) {
      const zC = lC.encode(CC);
      return FC.set(zC), {
        read: CC.length,
        written: zC.length
      }
    });
    let eC, sC, jC, KC = 0;

    function YC(CC, FC) {
      return sC = CC, jC = CC.exports, eC = FC, VC = null, RC = null, bC = null, xC = null, jC.ERiO(), jC
    }
    async function rC(CC, FC) {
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

    function AC(CC) {
      if (void 0 !== jC) return jC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module: CC
      } = CC) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const FC = tC();
      CC instanceof WebAssembly.Module || (CC = new WebAssembly.Module(CC));
      return YC(new WebAssembly.Instance(CC, FC), CC)
    }
    async function oC(CC) {
      if (void 0 !== jC) return jC;
      void 0 !== CC && (Object.getPrototypeOf(CC) === Object.prototype ? ({
        module_or_path: CC
      } = CC) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const FC = tC();
      ("string" === typeof CC || "function" === typeof Request && CC instanceof Request || "function" === typeof URL && CC instanceof URL) && (CC = fetch(CC));
      const {
        instance: zC,
        module: IC
      } = await rC(await CC, FC);
      return YC(zC, IC)
    }
    var CF = zC(4229),
      FF = zC(11352);
    class zF extends Error {
      stage;
      constructor(CC, FC) {
        super((0, CF.t)(CC, FC), {
          cause: FC
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = CC
      }
    }
    let IF = null,
      wF = null;

    function cF() {
      return IF ? Promise.resolve(IF) : (wF || (wF = gF(), wF.then(void 0, (() => {
        wF = null
      }))), wF)
    }
    async function gF() {
      let CC;
      try {
        CC = await (0, CF.u)(new zC.U(zC(11355)), (0, FF.e)("bloxd_wasm_shader_pack", "optional"))
      } catch (FC) {
        throw new zF((0, CF.C)(FC), FC)
      }
      try {
        await oC({
          module_or_path: CC
        })
      } catch (FC) {
        throw new zF("instantiate", FC)
      }
      return IF = IC, IF
    }
    var yF = zC(11369);

    function kF(CC) {
      let [FC, zC, IC, wC] = CC;
      const cC = {
        file: FC,
        line: zC,
        message: IC
      };
      return wC && (cC.variants = wC.map(yF.m)), cC
    }

    function GF(CC) {
      return JSON.parse(CC).map(kF)
    }

    function vF(CC, FC) {
      if (!Number.isInteger(CC) || CC < 0 || CC > 4294967295) throw new Error(`${FC} ${CC} is not a whole number from 0 to 4294967295`);
      return CC
    }

    function pF(CC) {
      return [CC.named.map((CC => CC.name)), Uint32Array.from(CC.named, (CC => vF(CC.id, "Texture ID")))]
    }
    const nF = new WeakMap;

    function MF(CC, FC, zC) {
      const IC = CC.qB(FC.map((CC => CC.path)), FC.map((CC => CC.source)), ...pF(zC), zC.aliases.map((CC => CC.name)), zC.aliases.map((CC => CC.texture)), zC.aliases.map((CC => CC.kind)));
      let wC = !1;
      try {
        const CC = IC.validationModuleCodes,
          FC = Array.from(IC.validationModuleKeys, ((FC, zC) => ({
            key: (0, yF.m)(FC),
            code: CC[zC]
          }))),
          zC = {
            errors: GF(IC.oFC),
            offInStrict: GF(IC.CzC),
            warnings: GF(IC.FzC),
            variants: (0, yF.g)(IC),
            validationModules: FC,
            features: IC.features
          };
        return FC.forEach(((CC, FC) => {
          nF.set(CC, {
            pack: IC,
            index: FC
          })
        })), wC = FC.length > 0, zC
      } finally {
        wC || IC.free()
      }
    }

    function NF(CC, FC) {
      const zC = new Int32Array(FC.length),
        IC = [];
      FC.forEach(((CC, FC) => {
        zC[FC] = CC.variants ? CC.variants.length : -1;
        for (const zC of CC.variants ?? []) IC.push((0, yF.j)(zC))
      }));
      return GF(CC.jB(FC.map((CC => CC.file)), Uint32Array.from(FC, (CC => vF(CC.line, "Diagnostic line"))), FC.map((CC => CC.message)), zC, Uint8Array.from(IC)))
    }
    const iF = new WeakMap,
      tF = new WeakSet;

    function JF(CC, FC) {
      if (tF.has(CC)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return FC()
      } catch (zC) {
        throw zC instanceof WebAssembly.RuntimeError && tF.add(CC), zC
      }
    }

    function fF(CC) {
      let FC = iF.get(CC);
      if (!FC) {
        let zC, IC;
        FC = {
          qB: (FC, zC) => JF(CC, (() => MF(CC, FC, zC))),
          mapValidationMessage: (FC, zC) => {
            const IC = nF.get(FC);
            if (!IC) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return kF(JSON.parse(JF(CC, (() => IC.pack.mapValidationMessage(IC.index, zC.lineNum, zC.linePos, zC.message, zC.type)))))
          },
          jB: FC => JF(CC, (() => NF(CC, FC))),
          JQ: FC => JF(CC, (() => CC.JQ(...pF(FC)))),
          get SHADER_PACK_HEADER_VERSION() {
            return zC ??= JF(CC, (() => CC.rFC())), zC
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return IC ??= JF(CC, (() => {
              const FC = CC.sFC();
              return CC.eFC().map(((CC, zC) => ({
                path: CC,
                source: FC[zC]
              })))
            })), IC
          },
          AFC: FC => JF(CC, (() => CC.AFC(FC))),
          resolveHeader: FC => JF(CC, (() => CC.KFC((0, yF.j)(FC)))),
          jFC: () => JF(CC, (() => CC.jFC()))
        }, iF.set(CC, FC)
      }
      return FC
    }
    async function UF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cF;
      return fF(await CC())
    }
    var SF = zC(7039),
      PF = zC(1066),
      WF = zC(11363);
    const VF = "bloxdShaderPackWasmFailureReported";
    let aF = null;

    function HF() {
      return aF ??= RF(), aF
    }
    async function RF() {
      if ("undefined" === typeof WebAssembly) return OF("unsupported", "This browser has no WebAssembly"), null;
      const CC = (0, WF.d)().then((() => !0), (CC => (console.error("Could not load the shader pack textures, so shader packs can't run", CC), !1)));
      try {
        await (0, PF.l)();
        const FC = await UF();
        return await CC ? FC : null
      } catch (FC) {
        const CC = FC instanceof Error ? FC.message : String(FC);
        return OF(SF.d[FC instanceof zF ? FC.stage : "instantiate"], CC), null
      }
    }

    function OF(CC, FC) {
      (0, SF.i)(VF, `Shader pack wasm ${CC}, so shader packs can't run: ${FC}`, FC, `shader_pack_${CC}`)
    }
  },
  11355: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_shader_pack_bg.54806e93e7289625115a.wasm"
  },
  11352: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC
    });
    var IC = zC(4229);
    const wC = {
      bloxd_wasm: () => "aeeaeaa597b200ee14b600391feefdfa9da87a7e3535dd5c581fa3febfe43892",
      bloxd_wasm_client: () => "d0c1e52cb534ac51de760c990dde6cf5a74244de2e228cc5a3a05c29ef7dc430",
      bloxd_wasm_workers: () => "735ae4efbba45215ea74f42cdb17e3708882aebbca40ff3482932acce2c214d4",
      bloxd_wasm_models: () => "13418edd6d8e412fea48baf002bf5b9b5f1c75cde18a1d14a3cc6edd42113c83",
      bloxd_wasm_webgpu: () => "6204341f4722b299297a9c59c13c483cd650379f51a99545da4beb595f1250ca",
      bloxd_wasm_webgl: () => "98707d5493f3445dec59f4e7027bc66e0ce50fbf4559f3e50680169255dab261",
      bloxd_wasm_webgl1: () => "3e314163de91428b6236f0ce05d724bc446277b69c37113f8c5ef85c6740f4fb",
      bloxd_wasm_replay: () => "16b9a0b5fa0f19299fb41e5dc8f94f75946b903b9f187d0a3aaf507fb916817b",
      bloxd_wasm_recorder: () => "b296d003195b9603696cca9cfa7792818833d76adff504076e1a92a0cfde6d74",
      bloxd_wasm_anim: () => "07b8e182a189145d76dcf96b16afcc52898db48deac969917376a188e0db4ef4",
      bloxd_wasm_textures: () => "6c5ff4a856f656f6ebe588cba1c900a1c2b004962dc0488747674013958f0528",
      bloxd_wasm_shader_pack: () => "634cb6fc7731215775dc40383dc153328ca9487336512a3f152da895bac9207a"
    };
    var cC = zC(8458);

    function gC(CC, FC) {
      const zC = Object.prototype.hasOwnProperty.call(wC, CC) ? wC[CC]() : void 0;
      if (void 0 !== zC) return {
        sha256: zC,
        onMismatch: () => {
          (0, cC.o)(CC, FC)
        },
        onReloaded: () => {
          (0, cC.o)(CC, "reload")
        }
      };
      throw new IC.f(`${CC} has no release digest, so this build refuses it`)
    }
  },
  11369: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => bC,
      g: () => xC,
      j: () => HC,
      m: () => aC
    });
    var IC = zC(6638);
    const wC = 8,
      cC = 3,
      gC = 1,
      yC = 2,
      kC = 4,
      GC = 8,
      vC = 16,
      pC = 32,
      nC = 64,
      MC = 128,
      NC = 256,
      iC = 512,
      tC = 1024,
      JC = 2048,
      fC = 4096,
      UC = 16384,
      SC = 32768,
      PC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", IC.l, IC.j];

    function WC(CC) {
      if (!CC) return 0;
      const FC = PC.indexOf(CC);
      if (FC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
      return FC
    }

    function VC(CC) {
      if (0 === CC) return null;
      const FC = PC[CC];
      if (void 0 === FC) throw new Error(`${CC} is not a shader pack hook function id`);
      return FC
    }

    function aC(CC) {
      const FC = IC.b.length;
      return {
        strict: CC >= FC,
        program: IC.b[CC % FC]
      }
    }

    function HC(CC) {
      return Number(CC.strict) * IC.b.length + IC.b.indexOf(CC.program)
    }

    function RC(CC) {
      return "" === CC ? [] : CC.split(" ")
    }

    function OC(CC) {
      if (null === CC) return 0;
      if (CC === IC.l) return NC;
      if (CC === IC.j) return iC;
      throw new Error(`"${CC}" is not what bloxdSky calls`)
    }

    function bC(CC) {
      const FC = {
        variantFlags: new Uint16Array(wC),
        hooks: new Uint8Array(wC * cC),
        moduleCodes: Array(wC).fill(""),
        reads: Array(2 * wC).fill("")
      };
      for (const zC of CC) {
        const CC = HC(zC.key),
          IC = (CC, FC) => null === zC.hooks.surface || zC.reads.fragment.includes(CC) ? 0 : FC;
        FC.variantFlags[CC] = (zC.sceneDepth ? gC : 0) | (zC.movesVertices ? yC : 0) | (zC.sunShadow ? kC : 0) | (zC.airShadow ? GC : 0) | (zC.discards ? vC : 0) | IC("localPosition", pC) | IC("enchantSpeed", nC) | IC("enchantTier", MC) | OC(zC.sky) | (zC.noise ? tC : 0) | (zC.stars ? JC : 0) | (zC.fogsLast ? fC : 0) | (zC.texel ? UC : 0) | (zC.skyCells ? SC : 0), FC.hooks[CC * cC] = WC(zC.hooks.vertex), FC.hooks[CC * cC + 1] = WC(zC.hooks.surface), FC.hooks[CC * cC + 2] = WC(zC.hooks.light), FC.moduleCodes[CC] = zC.moduleCode, FC.reads[2 * CC] = zC.reads.vertex.join(" "), FC.reads[2 * CC + 1] = zC.reads.fragment.join(" ")
      }
      if (CC.some((CC => void 0 !== CC.retryModuleCode))) {
        const zC = Array(wC).fill("");
        for (const FC of CC) zC[HC(FC.key)] = FC.retryModuleCode ?? "";
        FC.moduleCodes.push(...zC)
      }
      return FC
    }

    function xC(CC) {
      const {
        hooks: FC,
        moduleCodes: zC,
        reads: pC
      } = CC;
      return Array.from(CC.variantFlags, ((CC, nC) => {
        const MC = nC * cC,
          PC = zC[wC + nC];
        return {
          key: aC(nC),
          hooks: {
            vertex: VC(FC[MC]),
            surface: VC(FC[MC + 1]),
            light: VC(FC[MC + 2])
          },
          moduleCode: zC[nC],
          sceneDepth: 0 !== (CC & gC),
          sunShadow: 0 !== (CC & kC),
          airShadow: 0 !== (CC & GC),
          movesVertices: 0 !== (CC & yC),
          discards: 0 !== (CC & vC),
          sky: 0 !== (CC & NC) ? IC.l : 0 !== (CC & iC) ? IC.j : null,
          noise: 0 !== (CC & tC),
          stars: 0 !== (CC & JC),
          fogsLast: 0 !== (CC & fC),
          texel: 0 !== (CC & UC),
          skyCells: 0 !== (CC & SC),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(zC[nC]),
          reads: {
            vertex: RC(pC[2 * nC]),
            fragment: RC(pC[2 * nC + 1])
          },
          ...PC ? {
            retryModuleCode: PC
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);