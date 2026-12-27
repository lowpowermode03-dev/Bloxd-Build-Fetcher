export const id = 208;
export const ids = [208];
export const modules = {
  55026: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      compilePagePack: () => gZ,
      prefetchCompiler: () => rZ,
      reconcileHint: () => NZ
    });
    var aZ = QZ(10843),
      sZ = QZ(10893),
      GZ = QZ(10859),
      pZ = QZ(10875),
      yZ = QZ(10884);

    function rZ() {
      (0, aZ.loadPageShaderPackCompiler)()
    }
    async function NZ() {
      const ZZ = await (0, aZ.loadPageShaderPackCompiler)();
      await (ZZ ? (0, sZ.reconcileStoredShaderPackHint)(ZZ) : (0, sZ.forgetShaderPackActiveHint)())
    }
    async function gZ(ZZ) {
      var fZ;
      const QZ = await (0, aZ.loadPageShaderPackCompiler)();
      if (!QZ) return {
        status: "none"
      };
      const rZ = await (0, yZ.withCurrentPreset)(ZZ, QZ);
      let NZ = null;
      const gZ = () => NZ ??= QZ.bY((0, sZ.storedShaderPackFiles)(rZ), (0, GZ.shaderPackTextures)()),
        IZ = await (0, pZ.e)(rZ, QZ, gZ),
        CZ = (0, sZ.storedPackOutcome)(IZ, QZ);
      if ("none" === CZ.kind || void 0 !== (null === (fZ = ZZ.validation) || void 0 === fZ ? void 0 : fZ.failedInGame)) return {
        status: "none"
      };
      const KZ = gZ();
      if ("blocked" === CZ.kind) return {
        status: "blocked",
        messageKey: CZ.messageKey,
        variants: 0 === KZ.errors.length ? KZ.variants : null
      };
      if (KZ.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", KZ.errors), {
        status: "none"
      };
      const {
        name: vZ,
        keepCircleShadows: uZ
      } = IZ.manifest, qZ = (0, yZ.shippedPresetOf)(IZ);
      return {
        status: "active",
        pack: {
          name: vZ,
          variants: KZ.variants,
          keepCircleShadows: !0 === uZ,
          ...qZ && {
            preset: qZ,
            presetCopy: IZ
          }
        }
      }
    }
  },
  10875: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      e: () => KZ,
      i: () => IZ
    });
    var aZ = QZ(6268),
      sZ = QZ(10884),
      GZ = QZ(10893),
      pZ = QZ(10859),
      yZ = QZ(781);
    const rZ = 100,
      NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
        aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
      return aZ ? {
        forWarnings: aZ,
        errors: QZ,
        warnings: []
      } : {
        forWarnings: aZ,
        errors: ZZ.errors,
        warnings: QZ
      }
    }

    function IZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
      return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
    }
    async function CZ(ZZ, fZ, QZ, sZ) {
      if (fZ.errors.length > 0) return vZ(ZZ, fZ.errors, fZ);
      const GZ = await
      function(ZZ) {
        return (0, yZ.b)(ZZ, "validate the shader pack")
      }(sZ);
      if (!GZ) return null;
      if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
      const pZ = await async function(ZZ) {
        try {
          return await ZZ.requestDevice()
        } catch (fZ) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", fZ), null
        }
      }(GZ);
      if (!pZ) return null;
      let rZ = !1;
      pZ.lost.then((() => {
        rZ = !0
      }));
      try {
        const QZ = await Promise.all(fZ.validationModules.map((fZ => async function(ZZ, fZ, QZ) {
          fZ.pushErrorScope("validation");
          const aZ = fZ.createShaderModule({
              code: QZ.code
            }),
            sZ = fZ.popErrorScope(),
            {
              messages: GZ
            } = await aZ.getCompilationInfo(),
            pZ = GZ.filter((ZZ => "error" === ZZ.type)).map((fZ => ZZ.mapValidationMessage(QZ, fZ))),
            yZ = await sZ;
          yZ && 0 === pZ.length && pZ.push({
            file: null,
            line: 0,
            message: yZ.message,
            variants: [QZ.key]
          });
          return pZ
        }(ZZ, pZ, fZ))));
        return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
      } catch (NZ) {
        return console.error("Couldn't validate the shader pack on WebGPU.", NZ), null
      } finally {
        pZ.destroy()
      }
    }
    async function KZ(ZZ, fZ) {
      var QZ, aZ;
      let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
      if (!(0, GZ.shaderPackNeedsCheck)(ZZ, fZ) || (0, GZ.isOtherApiVersion)(ZZ) || null !== (QZ = ZZ.validation) && void 0 !== QZ && QZ.failedInGame) return ZZ;
      const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
      if (!NZ) return ZZ;
      const gZ = !1 === (null === (aZ = ZZ.validation) || void 0 === aZ ? void 0 : aZ.ok) && !ZZ.validation.fromRecheck,
        IZ = {
          ...ZZ,
          validation: gZ ? NZ : {
            ...NZ,
            fromRecheck: !0
          }
        };
      return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
    }

    function vZ(ZZ, fZ, QZ) {
      return {
        headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
        ok: 0 === fZ.length,
        errors: fZ.slice(0, rZ),
        moreErrors: Math.max(0, fZ.length - rZ),
        offInStrict: QZ.offInStrict,
        warnings: QZ.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);