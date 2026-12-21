export const id = 192;
export const ids = [192];
export const modules = {
  43482: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => LE,
      installListedShaderPack: () => cE
    });
    var uE = XE(7934),
      OE = XE(5769),
      pE = XE(1547),
      lE = XE(10098),
      UE = XE(5766),
      DE = XE(5758),
      qE = XE(5801),
      CE = XE(10127),
      IE = XE(10115);
    async function cE(EE) {
      const mE = await (0, lE.loadPageShaderPackCompiler)();
      if (null === mE) return {
        kind: "failed",
        reason: "compiler"
      };
      const XE = await LE(EE, mE);
      return "failed" === XE.kind ? XE : await (0, CE.saveShaderPack)(XE.stored, mE) ? ((0, DE.i)(), (0, qE.noteShaderPackPresetV2Changed)(), XE) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function LE(EE, mE) {
      const XE = await async function(EE) {
        let {
          packId: mE,
          sourceHash: XE
        } = EE;
        try {
          const EE = await fetch(`${pE.clientSideServerUrls.s3Url}/${(0,uE.N)(mE,XE)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!EE.ok) return console.error(`Failed to download shader pack ${mE} (${EE.status})`), null;
          const OE = await EE.json();
          return "object" !== typeof OE || null === OE ? (console.error(`Shader pack ${mE}'s source isn't an object`), null) : OE
        } catch (OE) {
          return console.error(`Failed to download shader pack ${mE}`, OE), null
        }
      }(EE);
      if (null === XE) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: lE,
        keepCircleShadows: DE
      } = XE;
      if (!(0, UE.f)(lE)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const qE = (0, OE.t)(XE.files);
      if ("string" === typeof qE) return console.error(`A listed shader pack breaks the pack rules: ${qE}`), {
        kind: "failed",
        reason: "invalid"
      };
      const cE = await (0, IE.m)(mE, qE);
      if (!1 === (null === cE || void 0 === cE ? void 0 : cE.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const LE = {
        manifest: (0, uE.j)(EE, {
          apiVersion: lE,
          keepCircleShadows: DE
        }),
        files: qE
      };
      return {
        kind: "loaded",
        stored: (0, CE.toStoredShaderPack)(LE, cE, {
          packId: EE.packId,
          sourceHash: EE.sourceHash
        })
      }
    }
  },
  10115: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => LE,
      m: () => IE
    });
    var uE = XE(5741),
      OE = XE(10120),
      pE = XE(10127),
      lE = XE(5810),
      UE = XE(803);
    const DE = 100,
      qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function CE(EE) {
      var mE;
      const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
        uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
      return uE ? {
        forWarnings: uE,
        errors: XE,
        warnings: []
      } : {
        forWarnings: uE,
        errors: EE.errors,
        warnings: XE
      }
    }

    function IE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
      return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
    }
    async function cE(EE, mE, XE, OE) {
      if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
      const pE = await
      function(EE) {
        return (0, UE.e)(EE, "validate the shader pack")
      }(OE);
      if (!pE) return null;
      if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
      const lE = await async function(EE) {
        try {
          return await EE.requestDevice()
        } catch (mE) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mE), null
        }
      }(pE);
      if (!lE) return null;
      let DE = !1;
      lE.lost.then((() => {
        DE = !0
      }));
      try {
        const XE = await Promise.all(mE.validationModules.map((mE => async function(EE, mE, XE) {
          mE.pushErrorScope("validation");
          const uE = mE.createShaderModule({
              code: XE.code
            }),
            OE = mE.popErrorScope(),
            {
              messages: pE
            } = await uE.getCompilationInfo(),
            lE = pE.filter((EE => "error" === EE.type)).map((mE => EE.mapValidationMessage(XE, mE))),
            UE = await OE;
          UE && 0 === lE.length && lE.push({
            file: null,
            line: 0,
            message: UE.message,
            variants: [XE.key]
          });
          return lE
        }(EE, lE, mE))));
        return DE ? null : ME(EE, EE.xG(XE.flat()), mE)
      } catch (qE) {
        return console.error("Couldn't validate the shader pack on WebGPU.", qE), null
      } finally {
        lE.destroy()
      }
    }
    async function LE(EE, mE) {
      var XE, uE;
      let DE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mE.WG((0, pE.storedShaderPackFiles)(EE), (0, lE.shaderPackTextures)());
      if (!(0, pE.shaderPackNeedsCheck)(EE, mE) || (0, pE.isOtherApiVersion)(EE) || null !== (XE = EE.validation) && void 0 !== XE && XE.failedInGame) return EE;
      const qE = await cE(mE, DE(), (0, OE.shippedPresetOf)(EE), (0, UE.w)());
      if (!qE) return EE;
      const CE = !1 === (null === (uE = EE.validation) || void 0 === uE ? void 0 : uE.ok) && !EE.validation.fromRecheck,
        IE = {
          ...EE,
          validation: CE ? qE : {
            ...qE,
            fromRecheck: !0
          }
        };
      return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
    }

    function ME(EE, mE, XE) {
      return {
        headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
        ok: 0 === mE.length,
        errors: mE.slice(0, DE),
        moreErrors: Math.max(0, mE.length - DE),
        offInStrict: XE.offInStrict,
        warnings: XE.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);