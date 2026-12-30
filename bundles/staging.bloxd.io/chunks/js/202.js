export const id = 202;
export const ids = [202, 210];
export const modules = {
  11228: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      SHADER_PACK_PRESETS: () => rK,
      isShaderPackPreset: () => QK,
      loadShaderPackPreset: () => UK,
      shippedPresetOf: () => WK,
      toStoredPreset: () => vK,
      turnOffFailedPreset: () => jK,
      withCurrentPreset: () => sK
    });
    var pK = iK(11199),
      aK = iK(11236),
      AK = iK(11239),
      XK = iK(1208),
      VK = iK(6479);
    const rK = ["low", "high", "ultra"];

    function QK(KK) {
      return rK.includes(KK)
    }

    function WK(KK) {
      return QK(KK.preset) ? KK.preset : void 0
    }
    async function UK(KK) {
      const {
        PRESET_SOURCES: wK
      } = await iK.e(341).then((() => iK(44345)));
      return (0, pK.e)(wK[KK])
    }

    function vK(KK, wK, iK) {
      return {
        ...(0, aK.toStoredShaderPack)(KK, wK),
        preset: iK
      }
    }
    async function sK(KK, wK) {
      if (!QK(KK.preset)) return KK;
      const iK = await tK(KK.preset);
      return null === iK || RK(KK, iK) && !(0, VK.q)(KK.validation) ? KK : await (0, aK.replaceShaderPack)(KK, iK, wK) ? iK : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), KK)
    }
    async function jK(KK) {
      var wK, iK;
      if (!QK(KK.preset)) return;
      const pK = null !== (0, VK.k)(KK),
        rK = pK ? await tK(KK.preset) : null,
        WK = await (0, AK.g)(!0);
      if ((null === WK || void 0 === WK ? void 0 : WK.preset) !== KK.preset) return;
      if (!pK && (!0 !== (null === (wK = WK.validation) || void 0 === wK ? void 0 : wK.ok) || !RK(WK, KK))) return;
      const UK = null !== rK && void 0 !== rK ? rK : WK,
        vK = {
          clientBuild: (0, XK.f)()
        };
      await (0, aK.replaceShaderPack)(WK, {
        ...UK,
        validation: {
          ...null !== (iK = WK.validation) && void 0 !== iK ? iK : VK.b,
          ok: !1,
          failedInGame: vK
        }
      }, null)
    }
    async function tK(KK) {
      try {
        return vK(await UK(KK), null, KK)
      } catch (wK) {
        return console.error(`Failed to load shader pack preset ${KK}`, wK), null
      }
    }

    function RK(KK, wK) {
      const iK = Object.keys(KK.files);
      return JSON.stringify(KK.manifest) === JSON.stringify(wK.manifest) && iK.length === Object.keys(wK.files).length && iK.every((iK => Object.hasOwn(wK.files, iK) && KK.files[iK] === wK.files[iK]))
    }
  },
  11199: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      e: () => WK
    });
    var pK = iK(8877),
      aK = iK(8871),
      AK = iK(6786);
    const XK = 33554432,
      VK = 1024,
      rK = 65536;
    async function QK(KK) {
      const wK = (0, AK.r)(KK);
      if (wK) {
        if (wK.size > XK) throw new AK.c("shaderPack:loadZipTooBig", {
          megabytes: String(XK / 1048576)
        });
        return async function(KK) {
          return UK((0, AK.i)(KK, VK).map((wK => ({
            path: wK.path,
            read: iK => (0, AK.n)(KK, wK, iK)
          }))))
        }(new Uint8Array(await wK.arrayBuffer()))
      }
      return UK(KK.map((KK => ({
        path: (0, AK.j)(KK),
        read: wK => async function(KK, wK) {
          return KK.size > wK ? null : new Uint8Array(await KK.arrayBuffer())
        }(KK, wK)
      }))))
    }
    async function WK(KK) {
      return UK(Object.keys(KK).map((wK => {
        const iK = (new TextEncoder).encode(KK[wK]);
        return {
          path: wK,
          read: async KK => iK.byteLength > KK ? null : iK
        }
      })))
    }
    async function UK(KK) {
      const wK = function(KK) {
          const wK = KK.length > 0 ? KK[0].path.indexOf("/") : -1;
          if (-1 === wK) return KK;
          const iK = KK[0].path.slice(0, wK + 1);
          if (!KK.every((KK => KK.path.startsWith(iK)))) return KK;
          return KK.map((KK => ({
            ...KK,
            path: KK.path.slice(iK.length)
          })))
        }(KK.filter((KK => !(0, AK.e)(KK.path)))),
        iK = wK.filter((KK => "pack.json" === KK.path.toLowerCase()));
      if (0 === iK.length) throw new AK.c("shaderPack:loadNoManifest");
      if (iK.length > 1) throw new AK.c("shaderPack:loadDuplicateManifest");
      const XK = iK[0],
        VK = await XK.read(rK);
      if (null === VK) throw new AK.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(rK / 1024)
      });
      const QK = function(KK) {
          let wK;
          try {
            wK = JSON.parse(KK)
          } catch (QK) {
            throw new AK.c("shaderPack:loadManifestNotJson", {
              error: QK.message
            }, {
              cause: QK
            })
          }
          if ("object" !== typeof wK || null === wK || Array.isArray(wK)) throw new AK.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: iK,
            name: pK,
            author: XK,
            description: VK,
            keepCircleShadows: rK
          } = wK;
          if (void 0 === iK) throw new AK.c("shaderPack:loadNoApiVersion", {
            version: String(aK.d)
          });
          if (!(0, aK.h)(iK)) throw new AK.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(iK),
            version: String(aK.d)
          });
          if ("string" !== typeof pK || "" === pK.trim()) throw new AK.c("shaderPack:loadNoName");
          if (void 0 !== XK && null !== XK && "string" !== typeof XK) throw new AK.c("shaderPack:loadAuthorNotString");
          if (void 0 !== VK && null !== VK && "string" !== typeof VK) throw new AK.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== rK && "boolean" !== typeof rK) throw new AK.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: iK,
            name: pK,
            author: "string" === typeof XK ? XK : null,
            description: "string" === typeof VK && "" !== VK.trim() ? VK : null,
            keepCircleShadows: !0 === rK
          }
        }(vK(VK, XK.path)),
        WK = wK.filter((KK => KK.path.toLowerCase().endsWith(".wgsl"))).sort(((KK, wK) => (0, pK.i)(KK.path, wK.path)));
      if (0 === WK.length) throw new AK.c("shaderPack:loadNoWgsl");
      if (WK.length > pK.c) throw new AK.c("shaderPack:loadTooManyWgsl", {
        count: String(pK.c)
      });
      const UK = WK.find(((KK, wK) => wK > 0 && KK.path === WK[wK - 1].path));
      if (UK) throw new AK.c("shaderPack:loadDuplicatePath", {
        path: UK.path
      });
      const sK = [];
      let jK = pK.d;
      for (const aK of WK) {
        const KK = await aK.read(jK);
        if (null === KK) throw new AK.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(pK.d / 1024)
        });
        jK -= KK.byteLength, sK.push({
          path: aK.path,
          source: vK(KK, aK.path)
        })
      }
      return {
        manifest: QK,
        files: sK
      }
    }

    function vK(KK, wK) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(KK)
      } catch (iK) {
        throw new AK.c("shaderPack:loadNotUtf8", {
          path: wK
        }, {
          cause: iK
        })
      }
    }
  },
  11236: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      forgetOwnShaderPack: () => qK,
      forgetShaderPackActiveHint: () => OK,
      isOtherApiVersion: () => CK,
      isShaderPackActive: () => NK,
      loadOwnShaderPack: () => YK,
      pageShaderPackValidationVersion: () => DK,
      reconcileStoredShaderPackHint: () => MK,
      removeShaderPack: () => HK,
      removeShaderPackIf: () => hK,
      replaceShaderPack: () => gK,
      restoreOwnShaderPack: () => uK,
      saveShaderPack: () => cK,
      shaderPackNeedsCheck: () => JK,
      storedPackOutcome: () => bK,
      storedShaderPackFiles: () => jK,
      switchShaderPack: () => PK,
      toStoredShaderPack: () => sK
    });
    var pK = iK(8877),
      aK = iK(8871),
      AK = iK(36),
      XK = iK(6479),
      VK = iK(1055),
      rK = iK(6438),
      QK = iK(11239),
      WK = iK(11216);
    const UK = "shaderPackOwn";
    let vK = null;

    function sK(KK, wK, iK) {
      return {
        manifest: KK.manifest,
        files: (0, pK.x)(KK.files),
        validation: wK,
        ...iK && {
          listing: iK
        }
      }
    }

    function jK(KK) {
      return Object.keys(KK.files).map((wK => ({
        path: wK,
        source: KK.files[wK]
      })))
    }
    let tK = Promise.resolve();

    function RK(KK) {
      const wK = tK.then(KK);
      return tK = wK.catch((() => {})), wK
    }

    function cK(KK, wK) {
      return RK((async () => {
        const iK = await IK(KK, wK);
        return iK && void 0 === KK.preset && await AK.c.removeItem(UK), iK
      }))
    }

    function PK(KK, wK) {
      return RK((async () => {
        const iK = await (0, QK.g)(!0);
        return !(null !== iK && void 0 === iK.preset && !await AK.c.setItem(UK, iK)) && (null === KK ? (await LK(), !0) : IK(KK, wK))
      }))
    }

    function uK(KK) {
      return RK((async () => {
        var wK;
        const iK = null !== (wK = await AK.c.getItem(UK)) && void 0 !== wK ? wK : null;
        return null !== iK && await IK(iK, KK) ? (await AK.c.removeItem(UK), iK) : null
      }))
    }
    async function YK() {
      var KK;
      return null !== (KK = await AK.c.getItem(UK)) && void 0 !== KK ? KK : null
    }

    function qK() {
      return RK((async () => {
        await AK.c.removeItem(UK)
      }))
    }

    function gK(KK, wK, iK) {
      return RK((async () => JSON.stringify(await (0, QK.g)()) === JSON.stringify(KK) && (null === wK ? (await LK(), !0) : IK(wK, iK))))
    }
    async function IK(KK, wK) {
      const iK = await AK.c.setItem(QK.e, KK);
      return iK && dK(KK, wK), iK
    }
    async function LK() {
      await AK.c.removeItem(QK.e), (0, VK.i)(null)
    }

    function HK() {
      return RK(LK)
    }

    function hK(KK) {
      return RK((async () => {
        const wK = await (0, QK.g)(!0);
        return !(null === wK || !KK(wK)) && (await LK(), !0)
      }))
    }

    function NK(KK, wK) {
      return "active" === bK(KK, wK).kind
    }

    function bK(KK, wK) {
      var iK;
      if (null === KK) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, XK.i)(KK)) return {
        kind: "active"
      };
      if (CK(KK)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (iK = KK.validation) || void 0 === iK ? void 0 : iK.ok) && (KK.validation.failedInGame || !KK.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === wK) return {
        kind: "none",
        reason: "noCompiler"
      };
      const pK = JK(KK, wK);
      return !pK && KK.validation.ok ? {
        kind: "active"
      } : void 0 !== KK.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: pK ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function CK(KK) {
      return !(0, aK.h)(KK.manifest.apiVersion)
    }

    function DK(KK) {
      return vK ??= KK.rM((0, WK.shaderPackTextures)()), vK
    }

    function JK(KK, wK) {
      var iK;
      return (null === (iK = KK.validation) || void 0 === iK ? void 0 : iK.headerVersion) !== DK(wK)
    }

    function MK(KK) {
      return RK((async () => {
        const wK = await (0, QK.g)(!0);
        (null !== KK || null !== wK && null !== (0, XK.k)(wK)) && dK(wK, KK)
      }))
    }

    function OK() {
      return RK((async () => {
        (0, VK.i)(null)
      }))
    }

    function dK(KK, wK) {
      null !== KK && NK(KK, wK) && !(0, rK.shaderPackPresetTestStopsForcing)(KK) ? (0, VK.i)(null !== (0, XK.k)(KK) ? "builtIn" : "active") : (0, VK.i)(null)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);