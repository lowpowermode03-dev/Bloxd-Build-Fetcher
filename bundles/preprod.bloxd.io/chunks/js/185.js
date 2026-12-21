export const id = 185;
export const ids = [185, 193];
export const modules = {
  10120: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      SHADER_PACK_PRESETS: () => DE,
      isShaderPackPreset: () => qE,
      loadShaderPackPreset: () => IE,
      shippedPresetOf: () => CE,
      toStoredPreset: () => cE,
      turnOffFailedPreset: () => ME,
      withCurrentPreset: () => LE
    });
    var uE = XE(10089),
      OE = XE(10127),
      pE = XE(5777),
      lE = XE(1263),
      UE = XE(5741);
    const DE = ["low", "high", "ultra"];

    function qE(EE) {
      return DE.includes(EE)
    }

    function CE(EE) {
      return qE(EE.preset) ? EE.preset : void 0
    }
    async function IE(EE) {
      const {
        PRESET_SOURCES: mE
      } = await XE.e(270).then((() => XE(38476)));
      return (0, uE.c)(mE[EE])
    }

    function cE(EE, mE, XE) {
      return {
        ...(0, OE.toStoredShaderPack)(EE, mE),
        preset: XE
      }
    }
    async function LE(EE, mE) {
      if (!qE(EE.preset)) return EE;
      const XE = await eE(EE.preset);
      return null === XE || AE(EE, XE) && !(0, UE.q)(EE.validation) ? EE : await (0, OE.replaceShaderPack)(EE, XE, mE) ? XE : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), EE)
    }
    async function ME(EE) {
      var mE, XE;
      if (!qE(EE.preset)) return;
      const uE = null !== (0, UE.i)(EE),
        DE = uE ? await eE(EE.preset) : null,
        CE = await (0, pE.e)(!0);
      if ((null === CE || void 0 === CE ? void 0 : CE.preset) !== EE.preset) return;
      if (!uE && (!0 !== (null === (mE = CE.validation) || void 0 === mE ? void 0 : mE.ok) || !AE(CE, EE))) return;
      const IE = null !== DE && void 0 !== DE ? DE : CE,
        cE = {
          clientBuild: (0, lE.d)()
        };
      await (0, OE.replaceShaderPack)(CE, {
        ...IE,
        validation: {
          ...null !== (XE = CE.validation) && void 0 !== XE ? XE : UE.d,
          ok: !1,
          failedInGame: cE
        }
      }, null)
    }
    async function eE(EE) {
      try {
        return cE(await IE(EE), null, EE)
      } catch (mE) {
        return console.error(`Failed to load shader pack preset ${EE}`, mE), null
      }
    }

    function AE(EE, mE) {
      const XE = Object.keys(EE.files);
      return JSON.stringify(EE.manifest) === JSON.stringify(mE.manifest) && XE.length === Object.keys(mE.files).length && XE.every((XE => Object.hasOwn(mE.files, XE) && EE.files[XE] === mE.files[XE]))
    }
  },
  10089: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      c: () => CE
    });
    var uE = XE(5769),
      OE = XE(5766),
      pE = XE(6197);
    const lE = 33554432,
      UE = 1024,
      DE = 65536;
    async function qE(EE) {
      const mE = (0, pE.u)(EE);
      if (mE) {
        if (mE.size > lE) throw new pE.e("shaderPack:loadZipTooBig", {
          megabytes: String(lE / 1048576)
        });
        return async function(EE) {
          return IE((0, pE.m)(EE, UE).map((mE => ({
            path: mE.path,
            read: XE => (0, pE.t)(EE, mE, XE)
          }))))
        }(new Uint8Array(await mE.arrayBuffer()))
      }
      return IE(EE.map((EE => ({
        path: (0, pE.p)(EE),
        read: mE => async function(EE, mE) {
          return EE.size > mE ? null : new Uint8Array(await EE.arrayBuffer())
        }(EE, mE)
      }))))
    }
    async function CE(EE) {
      return IE(Object.keys(EE).map((mE => {
        const XE = (new TextEncoder).encode(EE[mE]);
        return {
          path: mE,
          read: async EE => XE.byteLength > EE ? null : XE
        }
      })))
    }
    async function IE(EE) {
      const mE = function(EE) {
          const mE = EE.length > 0 ? EE[0].path.indexOf("/") : -1;
          if (-1 === mE) return EE;
          const XE = EE[0].path.slice(0, mE + 1);
          if (!EE.every((EE => EE.path.startsWith(XE)))) return EE;
          return EE.map((EE => ({
            ...EE,
            path: EE.path.slice(XE.length)
          })))
        }(EE.filter((EE => !(0, pE.i)(EE.path)))),
        XE = mE.filter((EE => "pack.json" === EE.path.toLowerCase()));
      if (0 === XE.length) throw new pE.e("shaderPack:loadNoManifest");
      if (XE.length > 1) throw new pE.e("shaderPack:loadDuplicateManifest");
      const lE = XE[0],
        UE = await lE.read(DE);
      if (null === UE) throw new pE.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(DE / 1024)
      });
      const qE = function(EE) {
          let mE;
          try {
            mE = JSON.parse(EE)
          } catch (qE) {
            throw new pE.e("shaderPack:loadManifestNotJson", {
              error: qE.message
            }, {
              cause: qE
            })
          }
          if ("object" !== typeof mE || null === mE || Array.isArray(mE)) throw new pE.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: XE,
            name: uE,
            author: lE,
            description: UE,
            keepCircleShadows: DE
          } = mE;
          if (void 0 === XE) throw new pE.e("shaderPack:loadNoApiVersion", {
            version: String(OE.d)
          });
          if (!(0, OE.f)(XE)) throw new pE.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(XE),
            version: String(OE.d)
          });
          if ("string" !== typeof uE || "" === uE.trim()) throw new pE.e("shaderPack:loadNoName");
          if (void 0 !== lE && null !== lE && "string" !== typeof lE) throw new pE.e("shaderPack:loadAuthorNotString");
          if (void 0 !== UE && null !== UE && "string" !== typeof UE) throw new pE.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== DE && "boolean" !== typeof DE) throw new pE.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: XE,
            name: uE,
            author: "string" === typeof lE ? lE : null,
            description: "string" === typeof UE && "" !== UE.trim() ? UE : null,
            keepCircleShadows: !0 === DE
          }
        }(cE(UE, lE.path)),
        CE = mE.filter((EE => EE.path.toLowerCase().endsWith(".wgsl"))).sort(((EE, mE) => (0, uE.n)(EE.path, mE.path)));
      if (0 === CE.length) throw new pE.e("shaderPack:loadNoWgsl");
      if (CE.length > uE.d) throw new pE.e("shaderPack:loadTooManyWgsl", {
        count: String(uE.d)
      });
      const IE = CE.find(((EE, mE) => mE > 0 && EE.path === CE[mE - 1].path));
      if (IE) throw new pE.e("shaderPack:loadDuplicatePath", {
        path: IE.path
      });
      const LE = [];
      let ME = uE.f;
      for (const OE of CE) {
        const EE = await OE.read(ME);
        if (null === EE) throw new pE.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(uE.f / 1024)
        });
        ME -= EE.byteLength, LE.push({
          path: OE.path,
          source: cE(EE, OE.path)
        })
      }
      return {
        manifest: qE,
        files: LE
      }
    }

    function cE(EE, mE) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(EE)
      } catch (XE) {
        throw new pE.e("shaderPack:loadNotUtf8", {
          path: mE
        }, {
          cause: XE
        })
      }
    }
  },
  10127: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      forgetOwnShaderPack: () => yE,
      forgetShaderPackActiveHint: () => fE,
      isOtherApiVersion: () => iE,
      isShaderPackActive: () => QE,
      loadOwnShaderPack: () => TE,
      pageShaderPackValidationVersion: () => sE,
      reconcileStoredShaderPackHint: () => BE,
      removeShaderPack: () => jE,
      removeShaderPackIf: () => zE,
      replaceShaderPack: () => bE,
      restoreOwnShaderPack: () => JE,
      saveShaderPack: () => PE,
      shaderPackNeedsCheck: () => RE,
      storedPackOutcome: () => SE,
      storedShaderPackFiles: () => ME,
      switchShaderPack: () => oE,
      toStoredShaderPack: () => LE
    });
    var uE = XE(5769),
      OE = XE(5766),
      pE = XE(51),
      lE = XE(5741),
      UE = XE(1120),
      DE = XE(5782),
      qE = XE(5777),
      CE = XE(5810);
    const IE = "shaderPackOwn";
    let cE = null;

    function LE(EE, mE, XE) {
      return {
        manifest: EE.manifest,
        files: (0, uE.w)(EE.files),
        validation: mE,
        ...XE && {
          listing: XE
        }
      }
    }

    function ME(EE) {
      return Object.keys(EE.files).map((mE => ({
        path: mE,
        source: EE.files[mE]
      })))
    }
    let eE = Promise.resolve();

    function AE(EE) {
      const mE = eE.then(EE);
      return eE = mE.catch((() => {})), mE
    }

    function PE(EE, mE) {
      return AE((async () => {
        const XE = await HE(EE, mE);
        return XE && void 0 === EE.preset && await pE.e.removeItem(IE), XE
      }))
    }

    function oE(EE, mE) {
      return AE((async () => {
        const XE = await (0, qE.e)(!0);
        return !(null !== XE && void 0 === XE.preset && !await pE.e.setItem(IE, XE)) && (null === EE ? (await hE(), !0) : HE(EE, mE))
      }))
    }

    function JE(EE) {
      return AE((async () => {
        var mE;
        const XE = null !== (mE = await pE.e.getItem(IE)) && void 0 !== mE ? mE : null;
        return null !== XE && await HE(XE, EE) ? (await pE.e.removeItem(IE), XE) : null
      }))
    }
    async function TE() {
      var EE;
      return null !== (EE = await pE.e.getItem(IE)) && void 0 !== EE ? EE : null
    }

    function yE() {
      return AE((async () => {
        await pE.e.removeItem(IE)
      }))
    }

    function bE(EE, mE, XE) {
      return AE((async () => JSON.stringify(await (0, qE.e)()) === JSON.stringify(EE) && (null === mE ? (await hE(), !0) : HE(mE, XE))))
    }
    async function HE(EE, mE) {
      const XE = await pE.e.setItem(qE.d, EE);
      return XE && KE(EE, mE), XE
    }
    async function hE() {
      await pE.e.removeItem(qE.d), (0, UE.j)(null)
    }

    function jE() {
      return AE(hE)
    }

    function zE(EE) {
      return AE((async () => {
        const mE = await (0, qE.e)(!0);
        return !(null === mE || !EE(mE)) && (await hE(), !0)
      }))
    }

    function QE(EE, mE) {
      return "active" === SE(EE, mE).kind
    }

    function SE(EE, mE) {
      var XE;
      if (null === EE) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, lE.h)(EE)) return {
        kind: "active"
      };
      if (iE(EE)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (XE = EE.validation) || void 0 === XE ? void 0 : XE.ok) && (EE.validation.failedInGame || !EE.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === mE) return {
        kind: "none",
        reason: "noCompiler"
      };
      const uE = RE(EE, mE);
      return !uE && EE.validation.ok ? {
        kind: "active"
      } : void 0 !== EE.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: uE ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function iE(EE) {
      return !(0, OE.f)(EE.manifest.apiVersion)
    }

    function sE(EE) {
      return cE ??= EE.wG((0, CE.shaderPackTextures)()), cE
    }

    function RE(EE, mE) {
      var XE;
      return (null === (XE = EE.validation) || void 0 === XE ? void 0 : XE.headerVersion) !== sE(mE)
    }

    function BE(EE) {
      return AE((async () => {
        const mE = await (0, qE.e)(!0);
        (null !== EE || null !== mE && null !== (0, lE.i)(mE)) && KE(mE, EE)
      }))
    }

    function fE() {
      return AE((async () => {
        (0, UE.j)(null)
      }))
    }

    function KE(EE, mE) {
      null !== EE && QE(EE, mE) && !(0, DE.shaderPackPresetTestStopsForcing)(EE) ? (0, UE.j)(null !== (0, lE.i)(EE) ? "builtIn" : "active") : (0, UE.j)(null)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);