export const id = 201;
export const ids = [201, 209];
export const modules = {
  10884: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      SHADER_PACK_PRESETS: () => rZ,
      isShaderPackPreset: () => NZ,
      loadShaderPackPreset: () => IZ,
      shippedPresetOf: () => gZ,
      toStoredPreset: () => CZ,
      turnOffFailedPreset: () => vZ,
      withCurrentPreset: () => KZ
    });
    var aZ = QZ(10837),
      sZ = QZ(10893),
      GZ = QZ(10897),
      pZ = QZ(1247),
      yZ = QZ(6268);
    const rZ = ["low", "high", "ultra"];

    function NZ(ZZ) {
      return rZ.includes(ZZ)
    }

    function gZ(ZZ) {
      return NZ(ZZ.preset) ? ZZ.preset : void 0
    }
    async function IZ(ZZ) {
      const {
        PRESET_SOURCES: fZ
      } = await QZ.e(338).then((() => QZ(44394)));
      return (0, aZ.h)(fZ[ZZ])
    }

    function CZ(ZZ, fZ, QZ) {
      return {
        ...(0, sZ.toStoredShaderPack)(ZZ, fZ),
        preset: QZ
      }
    }
    async function KZ(ZZ, fZ) {
      if (!NZ(ZZ.preset)) return ZZ;
      const QZ = await uZ(ZZ.preset);
      return null === QZ || qZ(ZZ, QZ) && !(0, yZ.o)(ZZ.validation) ? ZZ : await (0, sZ.replaceShaderPack)(ZZ, QZ, fZ) ? QZ : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ZZ)
    }
    async function vZ(ZZ) {
      var fZ, QZ;
      if (!NZ(ZZ.preset)) return;
      const aZ = null !== (0, yZ.k)(ZZ),
        rZ = aZ ? await uZ(ZZ.preset) : null,
        gZ = await (0, GZ.c)(!0);
      if ((null === gZ || void 0 === gZ ? void 0 : gZ.preset) !== ZZ.preset) return;
      if (!aZ && (!0 !== (null === (fZ = gZ.validation) || void 0 === fZ ? void 0 : fZ.ok) || !qZ(gZ, ZZ))) return;
      const IZ = null !== rZ && void 0 !== rZ ? rZ : gZ,
        CZ = {
          clientBuild: (0, pZ.h)()
        };
      await (0, sZ.replaceShaderPack)(gZ, {
        ...IZ,
        validation: {
          ...null !== (QZ = gZ.validation) && void 0 !== QZ ? QZ : yZ.b,
          ok: !1,
          failedInGame: CZ
        }
      }, null)
    }
    async function uZ(ZZ) {
      try {
        return CZ(await IZ(ZZ), null, ZZ)
      } catch (fZ) {
        return console.error(`Failed to load shader pack preset ${ZZ}`, fZ), null
      }
    }

    function qZ(ZZ, fZ) {
      const QZ = Object.keys(ZZ.files);
      return JSON.stringify(ZZ.manifest) === JSON.stringify(fZ.manifest) && QZ.length === Object.keys(fZ.files).length && QZ.every((QZ => Object.hasOwn(fZ.files, QZ) && ZZ.files[QZ] === fZ.files[QZ]))
    }
  },
  10837: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => NZ,
      h: () => gZ
    });
    var aZ = QZ(8604),
      sZ = QZ(8598),
      GZ = QZ(6574);
    const pZ = 33554432,
      yZ = 1024,
      rZ = 65536;
    async function NZ(ZZ) {
      const fZ = (0, GZ.u)(ZZ);
      if (fZ) {
        if (fZ.size > pZ) throw new GZ.e("shaderPack:loadZipTooBig", {
          megabytes: String(pZ / 1048576)
        });
        return async function(ZZ) {
          return IZ((0, GZ.j)(ZZ, yZ).map((fZ => ({
            path: fZ.path,
            read: QZ => (0, GZ.r)(ZZ, fZ, QZ)
          }))))
        }(new Uint8Array(await fZ.arrayBuffer()))
      }
      return IZ(ZZ.map((ZZ => ({
        path: (0, GZ.n)(ZZ),
        read: fZ => async function(ZZ, fZ) {
          return ZZ.size > fZ ? null : new Uint8Array(await ZZ.arrayBuffer())
        }(ZZ, fZ)
      }))))
    }
    async function gZ(ZZ) {
      return IZ(Object.keys(ZZ).map((fZ => {
        const QZ = (new TextEncoder).encode(ZZ[fZ]);
        return {
          path: fZ,
          read: async ZZ => QZ.byteLength > ZZ ? null : QZ
        }
      })))
    }
    async function IZ(ZZ) {
      const fZ = function(ZZ) {
          const fZ = ZZ.length > 0 ? ZZ[0].path.indexOf("/") : -1;
          if (-1 === fZ) return ZZ;
          const QZ = ZZ[0].path.slice(0, fZ + 1);
          if (!ZZ.every((ZZ => ZZ.path.startsWith(QZ)))) return ZZ;
          return ZZ.map((ZZ => ({
            ...ZZ,
            path: ZZ.path.slice(QZ.length)
          })))
        }(ZZ.filter((ZZ => !(0, GZ.g)(ZZ.path)))),
        QZ = fZ.filter((ZZ => "pack.json" === ZZ.path.toLowerCase()));
      if (0 === QZ.length) throw new GZ.e("shaderPack:loadNoManifest");
      if (QZ.length > 1) throw new GZ.e("shaderPack:loadDuplicateManifest");
      const pZ = QZ[0],
        yZ = await pZ.read(rZ);
      if (null === yZ) throw new GZ.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(rZ / 1024)
      });
      const NZ = function(ZZ) {
          let fZ;
          try {
            fZ = JSON.parse(ZZ)
          } catch (NZ) {
            throw new GZ.e("shaderPack:loadManifestNotJson", {
              error: NZ.message
            }, {
              cause: NZ
            })
          }
          if ("object" !== typeof fZ || null === fZ || Array.isArray(fZ)) throw new GZ.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: QZ,
            name: aZ,
            author: pZ,
            description: yZ,
            keepCircleShadows: rZ
          } = fZ;
          if (void 0 === QZ) throw new GZ.e("shaderPack:loadNoApiVersion", {
            version: String(sZ.e)
          });
          if (!(0, sZ.k)(QZ)) throw new GZ.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(QZ),
            version: String(sZ.e)
          });
          if ("string" !== typeof aZ || "" === aZ.trim()) throw new GZ.e("shaderPack:loadNoName");
          if (void 0 !== pZ && null !== pZ && "string" !== typeof pZ) throw new GZ.e("shaderPack:loadAuthorNotString");
          if (void 0 !== yZ && null !== yZ && "string" !== typeof yZ) throw new GZ.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== rZ && "boolean" !== typeof rZ) throw new GZ.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: QZ,
            name: aZ,
            author: "string" === typeof pZ ? pZ : null,
            description: "string" === typeof yZ && "" !== yZ.trim() ? yZ : null,
            keepCircleShadows: !0 === rZ
          }
        }(CZ(yZ, pZ.path)),
        gZ = fZ.filter((ZZ => ZZ.path.toLowerCase().endsWith(".wgsl"))).sort(((ZZ, fZ) => (0, aZ.m)(ZZ.path, fZ.path)));
      if (0 === gZ.length) throw new GZ.e("shaderPack:loadNoWgsl");
      if (gZ.length > aZ.c) throw new GZ.e("shaderPack:loadTooManyWgsl", {
        count: String(aZ.c)
      });
      const IZ = gZ.find(((ZZ, fZ) => fZ > 0 && ZZ.path === gZ[fZ - 1].path));
      if (IZ) throw new GZ.e("shaderPack:loadDuplicatePath", {
        path: IZ.path
      });
      const KZ = [];
      let vZ = aZ.e;
      for (const sZ of gZ) {
        const ZZ = await sZ.read(vZ);
        if (null === ZZ) throw new GZ.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(aZ.e / 1024)
        });
        vZ -= ZZ.byteLength, KZ.push({
          path: sZ.path,
          source: CZ(ZZ, sZ.path)
        })
      }
      return {
        manifest: NZ,
        files: KZ
      }
    }

    function CZ(ZZ, fZ) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ZZ)
      } catch (QZ) {
        throw new GZ.e("shaderPack:loadNotUtf8", {
          path: fZ
        }, {
          cause: QZ
        })
      }
    }
  },
  10893: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      forgetOwnShaderPack: () => JZ,
      forgetShaderPackActiveHint: () => tZ,
      isOtherApiVersion: () => MZ,
      isShaderPackActive: () => LZ,
      loadOwnShaderPack: () => nZ,
      pageShaderPackValidationVersion: () => XZ,
      reconcileStoredShaderPackHint: () => EZ,
      removeShaderPack: () => WZ,
      removeShaderPackIf: () => SZ,
      replaceShaderPack: () => cZ,
      restoreOwnShaderPack: () => oZ,
      saveShaderPack: () => zZ,
      shaderPackNeedsCheck: () => dZ,
      storedPackOutcome: () => eZ,
      storedShaderPackFiles: () => vZ,
      switchShaderPack: () => hZ,
      toStoredShaderPack: () => KZ
    });
    var aZ = QZ(8604),
      sZ = QZ(8598),
      GZ = QZ(34),
      pZ = QZ(6268),
      yZ = QZ(1093),
      rZ = QZ(6233),
      NZ = QZ(10897),
      gZ = QZ(10859);
    const IZ = "shaderPackOwn";
    let CZ = null;

    function KZ(ZZ, fZ, QZ) {
      return {
        manifest: ZZ.manifest,
        files: (0, aZ.y)(ZZ.files),
        validation: fZ,
        ...QZ && {
          listing: QZ
        }
      }
    }

    function vZ(ZZ) {
      return Object.keys(ZZ.files).map((fZ => ({
        path: fZ,
        source: ZZ.files[fZ]
      })))
    }
    let uZ = Promise.resolve();

    function qZ(ZZ) {
      const fZ = uZ.then(ZZ);
      return uZ = fZ.catch((() => {})), fZ
    }

    function zZ(ZZ, fZ) {
      return qZ((async () => {
        const QZ = await bZ(ZZ, fZ);
        return QZ && void 0 === ZZ.preset && await GZ.g.removeItem(IZ), QZ
      }))
    }

    function hZ(ZZ, fZ) {
      return qZ((async () => {
        const QZ = await (0, NZ.c)(!0);
        return !(null !== QZ && void 0 === QZ.preset && !await GZ.g.setItem(IZ, QZ)) && (null === ZZ ? (await AZ(), !0) : bZ(ZZ, fZ))
      }))
    }

    function oZ(ZZ) {
      return qZ((async () => {
        var fZ;
        const QZ = null !== (fZ = await GZ.g.getItem(IZ)) && void 0 !== fZ ? fZ : null;
        return null !== QZ && await bZ(QZ, ZZ) ? (await GZ.g.removeItem(IZ), QZ) : null
      }))
    }
    async function nZ() {
      var ZZ;
      return null !== (ZZ = await GZ.g.getItem(IZ)) && void 0 !== ZZ ? ZZ : null
    }

    function JZ() {
      return qZ((async () => {
        await GZ.g.removeItem(IZ)
      }))
    }

    function cZ(ZZ, fZ, QZ) {
      return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
    }
    async function bZ(ZZ, fZ) {
      const QZ = await GZ.g.setItem(NZ.b, ZZ);
      return QZ && iZ(ZZ, fZ), QZ
    }
    async function AZ() {
      await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
    }

    function WZ() {
      return qZ(AZ)
    }

    function SZ(ZZ) {
      return qZ((async () => {
        const fZ = await (0, NZ.c)(!0);
        return !(null === fZ || !ZZ(fZ)) && (await AZ(), !0)
      }))
    }

    function LZ(ZZ, fZ) {
      return "active" === eZ(ZZ, fZ).kind
    }

    function eZ(ZZ, fZ) {
      var QZ;
      if (null === ZZ) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, pZ.j)(ZZ)) return {
        kind: "active"
      };
      if (MZ(ZZ)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.ok) && (ZZ.validation.failedInGame || !ZZ.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === fZ) return {
        kind: "none",
        reason: "noCompiler"
      };
      const aZ = dZ(ZZ, fZ);
      return !aZ && ZZ.validation.ok ? {
        kind: "active"
      } : void 0 !== ZZ.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: aZ ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function MZ(ZZ) {
      return !(0, sZ.k)(ZZ.manifest.apiVersion)
    }

    function XZ(ZZ) {
      return CZ ??= ZZ.GV((0, gZ.shaderPackTextures)()), CZ
    }

    function dZ(ZZ, fZ) {
      var QZ;
      return (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.headerVersion) !== XZ(fZ)
    }

    function EZ(ZZ) {
      return qZ((async () => {
        const fZ = await (0, NZ.c)(!0);
        (null !== ZZ || null !== fZ && null !== (0, pZ.k)(fZ)) && iZ(fZ, ZZ)
      }))
    }

    function tZ() {
      return qZ((async () => {
        (0, yZ.h)(null)
      }))
    }

    function iZ(ZZ, fZ) {
      null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);