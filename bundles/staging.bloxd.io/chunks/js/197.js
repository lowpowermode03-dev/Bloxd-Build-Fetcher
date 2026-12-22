export const id = 197;
export const ids = [197, 206];
export const modules = {
  10140: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      SHADER_PACK_PRESETS: () => fI,
      isShaderPackPreset: () => GI,
      loadShaderPackPreset: () => yI,
      shippedPresetOf: () => uI,
      toStoredPreset: () => TI,
      turnOffFailedPreset: () => vI,
      withCurrentPreset: () => HI
    });
    var AI = eI(10098),
      XI = eI(10144),
      aI = eI(10150),
      KI = eI(1204),
      SI = eI(5717);
    const fI = ["low", "high", "ultra"];

    function GI(II) {
      return fI.includes(II)
    }

    function uI(II) {
      return GI(II.preset) ? II.preset : void 0
    }
    async function yI(II) {
      const {
        PRESET_SOURCES: LI
      } = await eI.e(337).then((() => eI(43830)));
      return (0, AI.e)(LI[II])
    }

    function TI(II, LI, eI) {
      return {
        ...(0, XI.toStoredShaderPack)(II, LI),
        preset: eI
      }
    }
    async function HI(II, LI) {
      if (!GI(II.preset)) return II;
      const eI = await cI(II.preset);
      return null === eI || JI(II, eI) && !(0, SI.v)(II.validation) ? II : await (0, XI.replaceShaderPack)(II, eI, LI) ? eI : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), II)
    }
    async function vI(II) {
      var LI, eI;
      if (!GI(II.preset)) return;
      const AI = null !== (0, SI.q)(II),
        fI = AI ? await cI(II.preset) : null,
        uI = await (0, aI.g)(!0);
      if ((null === uI || void 0 === uI ? void 0 : uI.preset) !== II.preset) return;
      if (!AI && (!0 !== (null === (LI = uI.validation) || void 0 === LI ? void 0 : LI.ok) || !JI(uI, II))) return;
      const yI = null !== fI && void 0 !== fI ? fI : uI,
        TI = {
          clientBuild: (0, KI.f)()
        };
      await (0, XI.replaceShaderPack)(uI, {
        ...yI,
        validation: {
          ...null !== (eI = uI.validation) && void 0 !== eI ? eI : SI.e,
          ok: !1,
          failedInGame: TI
        }
      }, null)
    }
    async function cI(II) {
      try {
        return TI(await yI(II), null, II)
      } catch (LI) {
        return console.error(`Failed to load shader pack preset ${II}`, LI), null
      }
    }

    function JI(II, LI) {
      const eI = Object.keys(II.files);
      return JSON.stringify(II.manifest) === JSON.stringify(LI.manifest) && eI.length === Object.keys(LI.files).length && eI.every((eI => Object.hasOwn(LI.files, eI) && II.files[eI] === LI.files[eI]))
    }
  },
  10098: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI,
      e: () => uI
    });
    var AI = eI(7931),
      XI = eI(7926),
      aI = eI(5993);
    const KI = 33554432,
      SI = 1024,
      fI = 65536;
    async function GI(II) {
      const LI = (0, aI.s)(II);
      if (LI) {
        if (LI.size > KI) throw new aI.d("shaderPack:loadZipTooBig", {
          megabytes: String(KI / 1048576)
        });
        return async function(II) {
          return yI((0, aI.l)(II, SI).map((LI => ({
            path: LI.path,
            read: eI => (0, aI.r)(II, LI, eI)
          }))))
        }(new Uint8Array(await LI.arrayBuffer()))
      }
      return yI(II.map((II => ({
        path: (0, aI.n)(II),
        read: LI => async function(II, LI) {
          return II.size > LI ? null : new Uint8Array(await II.arrayBuffer())
        }(II, LI)
      }))))
    }
    async function uI(II) {
      return yI(Object.keys(II).map((LI => {
        const eI = (new TextEncoder).encode(II[LI]);
        return {
          path: LI,
          read: async II => eI.byteLength > II ? null : eI
        }
      })))
    }
    async function yI(II) {
      const LI = function(II) {
          const LI = II.length > 0 ? II[0].path.indexOf("/") : -1;
          if (-1 === LI) return II;
          const eI = II[0].path.slice(0, LI + 1);
          if (!II.every((II => II.path.startsWith(eI)))) return II;
          return II.map((II => ({
            ...II,
            path: II.path.slice(eI.length)
          })))
        }(II.filter((II => !(0, aI.h)(II.path)))),
        eI = LI.filter((II => "pack.json" === II.path.toLowerCase()));
      if (0 === eI.length) throw new aI.d("shaderPack:loadNoManifest");
      if (eI.length > 1) throw new aI.d("shaderPack:loadDuplicateManifest");
      const KI = eI[0],
        SI = await KI.read(fI);
      if (null === SI) throw new aI.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(fI / 1024)
      });
      const GI = function(II) {
          let LI;
          try {
            LI = JSON.parse(II)
          } catch (GI) {
            throw new aI.d("shaderPack:loadManifestNotJson", {
              error: GI.message
            }, {
              cause: GI
            })
          }
          if ("object" !== typeof LI || null === LI || Array.isArray(LI)) throw new aI.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: eI,
            name: AI,
            author: KI,
            description: SI,
            keepCircleShadows: fI
          } = LI;
          if (void 0 === eI) throw new aI.d("shaderPack:loadNoApiVersion", {
            version: String(XI.b)
          });
          if (!(0, XI.i)(eI)) throw new aI.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(eI),
            version: String(XI.b)
          });
          if ("string" !== typeof AI || "" === AI.trim()) throw new aI.d("shaderPack:loadNoName");
          if (void 0 !== KI && null !== KI && "string" !== typeof KI) throw new aI.d("shaderPack:loadAuthorNotString");
          if (void 0 !== SI && null !== SI && "string" !== typeof SI) throw new aI.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== fI && "boolean" !== typeof fI) throw new aI.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: eI,
            name: AI,
            author: "string" === typeof KI ? KI : null,
            description: "string" === typeof SI && "" !== SI.trim() ? SI : null,
            keepCircleShadows: !0 === fI
          }
        }(TI(SI, KI.path)),
        uI = LI.filter((II => II.path.toLowerCase().endsWith(".wgsl"))).sort(((II, LI) => (0, AI.i)(II.path, LI.path)));
      if (0 === uI.length) throw new aI.d("shaderPack:loadNoWgsl");
      if (uI.length > AI.d) throw new aI.d("shaderPack:loadTooManyWgsl", {
        count: String(AI.d)
      });
      const yI = uI.find(((II, LI) => LI > 0 && II.path === uI[LI - 1].path));
      if (yI) throw new aI.d("shaderPack:loadDuplicatePath", {
        path: yI.path
      });
      const HI = [];
      let vI = AI.f;
      for (const XI of uI) {
        const II = await XI.read(vI);
        if (null === II) throw new aI.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(AI.f / 1024)
        });
        vI -= II.byteLength, HI.push({
          path: XI.path,
          source: TI(II, XI.path)
        })
      }
      return {
        manifest: GI,
        files: HI
      }
    }

    function TI(II, LI) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(II)
      } catch (eI) {
        throw new aI.d("shaderPack:loadNotUtf8", {
          path: LI
        }, {
          cause: eI
        })
      }
    }
  },
  10144: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      forgetOwnShaderPack: () => dI,
      forgetShaderPackActiveHint: () => MI,
      isOtherApiVersion: () => lI,
      isShaderPackActive: () => WI,
      loadOwnShaderPack: () => zI,
      pageShaderPackValidationVersion: () => nI,
      reconcileStoredShaderPackHint: () => OI,
      removeShaderPack: () => UI,
      removeShaderPackIf: () => sI,
      replaceShaderPack: () => CI,
      restoreOwnShaderPack: () => pI,
      saveShaderPack: () => BI,
      shaderPackNeedsCheck: () => DI,
      storedPackOutcome: () => FI,
      storedShaderPackFiles: () => vI,
      switchShaderPack: () => hI,
      toStoredShaderPack: () => HI
    });
    var AI = eI(7931),
      XI = eI(7926),
      aI = eI(42),
      KI = eI(5717),
      SI = eI(1059),
      fI = eI(5681),
      GI = eI(10150),
      uI = eI(10120);
    const yI = "shaderPackOwn";
    let TI = null;

    function HI(II, LI, eI) {
      return {
        manifest: II.manifest,
        files: (0, AI.p)(II.files),
        validation: LI,
        ...eI && {
          listing: eI
        }
      }
    }

    function vI(II) {
      return Object.keys(II.files).map((LI => ({
        path: LI,
        source: II.files[LI]
      })))
    }
    let cI = Promise.resolve();

    function JI(II) {
      const LI = cI.then(II);
      return cI = LI.catch((() => {})), LI
    }

    function BI(II, LI) {
      return JI((async () => {
        const eI = await wI(II, LI);
        return eI && void 0 === II.preset && await aI.d.removeItem(yI), eI
      }))
    }

    function hI(II, LI) {
      return JI((async () => {
        const eI = await (0, GI.g)(!0);
        return !(null !== eI && void 0 === eI.preset && !await aI.d.setItem(yI, eI)) && (null === II ? (await mI(), !0) : wI(II, LI))
      }))
    }

    function pI(II) {
      return JI((async () => {
        var LI;
        const eI = null !== (LI = await aI.d.getItem(yI)) && void 0 !== LI ? LI : null;
        return null !== eI && await wI(eI, II) ? (await aI.d.removeItem(yI), eI) : null
      }))
    }
    async function zI() {
      var II;
      return null !== (II = await aI.d.getItem(yI)) && void 0 !== II ? II : null
    }

    function dI() {
      return JI((async () => {
        await aI.d.removeItem(yI)
      }))
    }

    function CI(II, LI, eI) {
      return JI((async () => JSON.stringify(await (0, GI.g)()) === JSON.stringify(II) && (null === LI ? (await mI(), !0) : wI(LI, eI))))
    }
    async function wI(II, LI) {
      const eI = await aI.d.setItem(GI.d, II);
      return eI && NI(II, LI), eI
    }
    async function mI() {
      await aI.d.removeItem(GI.d), (0, SI.h)(null)
    }

    function UI() {
      return JI(mI)
    }

    function sI(II) {
      return JI((async () => {
        const LI = await (0, GI.g)(!0);
        return !(null === LI || !II(LI)) && (await mI(), !0)
      }))
    }

    function WI(II, LI) {
      return "active" === FI(II, LI).kind
    }

    function FI(II, LI) {
      var eI;
      if (null === II) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, KI.m)(II)) return {
        kind: "active"
      };
      if (lI(II)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === LI) return {
        kind: "none",
        reason: "noCompiler"
      };
      const AI = DI(II, LI);
      return !AI && II.validation.ok ? {
        kind: "active"
      } : void 0 !== II.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: AI ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function lI(II) {
      return !(0, XI.i)(II.manifest.apiVersion)
    }

    function nI(II) {
      return TI ??= II.kN((0, uI.shaderPackTextures)()), TI
    }

    function DI(II, LI) {
      var eI;
      return (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.headerVersion) !== nI(LI)
    }

    function OI(II) {
      return JI((async () => {
        const LI = await (0, GI.g)(!0);
        (null !== II || null !== LI && null !== (0, KI.q)(LI)) && NI(LI, II)
      }))
    }

    function MI() {
      return JI((async () => {
        (0, SI.h)(null)
      }))
    }

    function NI(II, LI) {
      null !== II && WI(II, LI) && !(0, fI.shaderPackPresetTestStopsForcing)(II) ? (0, SI.h)(null !== (0, KI.q)(II) ? "builtIn" : "active") : (0, SI.h)(null)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);