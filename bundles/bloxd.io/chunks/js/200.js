export const id = 200;
export const ids = [200];
export const modules = {
  55044: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      startHarnessShaderPack: () => IZ
    });
    var aZ = QZ(10789),
      sZ = QZ(8604),
      GZ = QZ(6282),
      pZ = QZ(10843),
      yZ = QZ(8598),
      rZ = QZ(42725),
      NZ = QZ(10859),
      gZ = QZ(10875);
    async function IZ(ZZ, fZ) {
      const {
        stored: QZ,
        info: IZ
      } = await async function(ZZ, fZ) {
        const QZ = await async function(ZZ) {
          const fZ = await fetch(ZZ);
          if (!fZ.ok) throw new Error(`Couldn't fetch the shader pack at ${ZZ}: HTTP ${fZ.status}`);
          const QZ = await fZ.json();
          if (!(0, aZ.j)(QZ)) throw new Error(`The shader pack at ${ZZ} isn't a shader pack listing source`);
          return QZ
        }(ZZ);
        if (!(0, yZ.k)(QZ.apiVersion)) throw new Error(`The pack is for shader pack API version ${QZ.apiVersion}; this build runs version ${yZ.e}`);
        const rZ = {
            manifest: {
              apiVersion: QZ.apiVersion,
              name: QZ.name,
              author: QZ.author,
              description: null,
              keepCircleShadows: !0 === QZ.keepCircleShadows
            },
            files: QZ.files,
            validation: null
          },
          IZ = {
            url: ZZ,
            name: QZ.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          CZ = (0, sZ.v)(QZ.files);
        if ("string" === typeof CZ) return IZ.errors = [{
          file: null,
          line: 0,
          message: CZ
        }], {
          stored: rZ,
          info: IZ
        };
        const KZ = await (0, pZ.loadPageShaderPackCompiler)();
        if (!KZ) throw new Error("The shader pack compiler couldn't load");
        const vZ = await (0, gZ.i)(KZ, CZ);
        if (!vZ) throw new Error("No WebGPU device could validate the shader pack");
        if (IZ.errors = [...vZ.errors], vZ.ok) {
          const ZZ = KZ.bY(CZ, (0, NZ.shaderPackTextures)());
          IZ.features = (0, sZ.s)(ZZ), IZ.runsInMode = (0, GZ.m)(ZZ.variants, fZ), IZ.programsInMode = GZ.c.filter((QZ => (0, GZ.m)(ZZ.variants.filter((ZZ => ZZ.key.program === QZ)), fZ)))
        }
        return {
          stored: {
            ...rZ,
            validation: vZ
          },
          info: IZ
        }
      }(ZZ, fZ), [CZ] = IZ.errors;
      if (CZ) {
        const ZZ = null === CZ.file ? "" : `${CZ.file}:${CZ.line}: `,
          fZ = IZ.errors.length > 1 ? ` (${IZ.errors.length-1} more)` : "";
        return {
          info: IZ,
          problem: `The shader pack doesn't compile: ${ZZ}${CZ.message}${fZ}`
        }
      }
      return IZ.runsInMode ? ((0, rZ.setHarnessUrlShaderPack)(QZ, fZ), {
        info: IZ,
        problem: null
      }) : {
        info: IZ,
        problem: `The shader pack runs nothing in ${fZ} mode`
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
  },
  10789: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => yZ,
      F: () => pZ,
      I: () => aZ,
      J: () => CZ,
      L: () => gZ,
      P: () => JZ,
      T: () => IZ,
      X: () => NZ,
      b: () => uZ,
      f: () => zZ,
      h: () => qZ,
      j: () => KZ,
      l: () => nZ,
      m: () => vZ,
      q: () => bZ,
      t: () => rZ,
      u: () => sZ,
      x: () => cZ,
      z: () => GZ
    });
    const aZ = ["forest", "desert", "water", "night", "cave"];
    const sZ = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      GZ = ["popular", "updated", "newest"],
      pZ = 3,
      yZ = 32,
      rZ = 300;

    function NZ(ZZ, fZ) {
      return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
    }
    const gZ = 64,
      IZ = 512,
      CZ = 18e5;

    function KZ(ZZ) {
      const fZ = ZZ,
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
      return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof QZ && null !== QZ && Object.values(QZ).every((ZZ => "string" === typeof ZZ))
    }

    function vZ(ZZ, fZ) {
      return {
        apiVersion: fZ.apiVersion,
        name: ZZ.name,
        author: ZZ.ownerName,
        description: ZZ.description || null,
        keepCircleShadows: !0 === fZ.keepCircleShadows
      }
    }
    const uZ = "Bloxdhub",
      qZ = "https://bloxdhub.com/shaders";

    function zZ(ZZ) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
    }
    const hZ = "Screenshot generation failed.",
      oZ = "Its screenshots couldn't be generated:";

    function nZ(ZZ) {
      var fZ;
      return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
    }

    function JZ(ZZ, fZ) {
      return `shaderPacks/${ZZ}/${fZ}.json`
    }

    function cZ(ZZ, fZ, QZ, aZ) {
      return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
    }

    function bZ(ZZ, fZ, QZ, aZ) {
      return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);