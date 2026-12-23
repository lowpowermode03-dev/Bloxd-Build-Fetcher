export const id = 198;
export const ids = [198, 207];
export const modules = {
  10409: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      SHADER_PACK_PRESETS: () => yV,
      isShaderPackPreset: () => IV,
      loadShaderPackPreset: () => XV,
      shippedPresetOf: () => dV,
      toStoredPreset: () => MV,
      turnOffFailedPreset: () => jV,
      withCurrentPreset: () => LV
    });
    var kV = FV(10372),
      iV = FV(10411),
      lV = FV(10419),
      fV = FV(1274),
      KV = FV(5868);
    const yV = ["low", "high", "ultra"];

    function IV(VV) {
      return yV.includes(VV)
    }

    function dV(VV) {
      return IV(VV.preset) ? VV.preset : void 0
    }
    async function XV(VV) {
      const {
        PRESET_SOURCES: GV
      } = await FV.e(336).then((() => FV(43870)));
      return (0, kV.c)(GV[VV])
    }

    function MV(VV, GV, FV) {
      return {
        ...(0, iV.toStoredShaderPack)(VV, GV),
        preset: FV
      }
    }
    async function LV(VV, GV) {
      if (!IV(VV.preset)) return VV;
      const FV = await RV(VV.preset);
      return null === FV || eV(VV, FV) && !(0, KV.v)(VV.validation) ? VV : await (0, iV.replaceShaderPack)(VV, FV, GV) ? FV : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), VV)
    }
    async function jV(VV) {
      var GV, FV;
      if (!IV(VV.preset)) return;
      const kV = null !== (0, KV.s)(VV),
        yV = kV ? await RV(VV.preset) : null,
        dV = await (0, lV.i)(!0);
      if ((null === dV || void 0 === dV ? void 0 : dV.preset) !== VV.preset) return;
      if (!kV && (!0 !== (null === (GV = dV.validation) || void 0 === GV ? void 0 : GV.ok) || !eV(dV, VV))) return;
      const XV = null !== yV && void 0 !== yV ? yV : dV,
        MV = {
          clientBuild: (0, fV.g)()
        };
      await (0, iV.replaceShaderPack)(dV, {
        ...XV,
        validation: {
          ...null !== (FV = dV.validation) && void 0 !== FV ? FV : KV.e,
          ok: !1,
          failedInGame: MV
        }
      }, null)
    }
    async function RV(VV) {
      try {
        return MV(await XV(VV), null, VV)
      } catch (GV) {
        return console.error(`Failed to load shader pack preset ${VV}`, GV), null
      }
    }

    function eV(VV, GV) {
      const FV = Object.keys(VV.files);
      return JSON.stringify(VV.manifest) === JSON.stringify(GV.manifest) && FV.length === Object.keys(GV.files).length && FV.every((FV => Object.hasOwn(GV.files, FV) && VV.files[FV] === GV.files[FV]))
    }
  },
  10372: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      c: () => dV
    });
    var kV = FV(8124),
      iV = FV(8120),
      lV = FV(6159);
    const fV = 33554432,
      KV = 1024,
      yV = 65536;
    async function IV(VV) {
      const GV = (0, lV.k)(VV);
      if (GV) {
        if (GV.size > fV) throw new lV.b("shaderPack:loadZipTooBig", {
          megabytes: String(fV / 1048576)
        });
        return async function(VV) {
          return XV((0, lV.e)(VV, KV).map((GV => ({
            path: GV.path,
            read: FV => (0, lV.i)(VV, GV, FV)
          }))))
        }(new Uint8Array(await GV.arrayBuffer()))
      }
      return XV(VV.map((VV => ({
        path: (0, lV.h)(VV),
        read: GV => async function(VV, GV) {
          return VV.size > GV ? null : new Uint8Array(await VV.arrayBuffer())
        }(VV, GV)
      }))))
    }
    async function dV(VV) {
      return XV(Object.keys(VV).map((GV => {
        const FV = (new TextEncoder).encode(VV[GV]);
        return {
          path: GV,
          read: async VV => FV.byteLength > VV ? null : FV
        }
      })))
    }
    async function XV(VV) {
      const GV = function(VV) {
          const GV = VV.length > 0 ? VV[0].path.indexOf("/") : -1;
          if (-1 === GV) return VV;
          const FV = VV[0].path.slice(0, GV + 1);
          if (!VV.every((VV => VV.path.startsWith(FV)))) return VV;
          return VV.map((VV => ({
            ...VV,
            path: VV.path.slice(FV.length)
          })))
        }(VV.filter((VV => !(0, lV.c)(VV.path)))),
        FV = GV.filter((VV => "pack.json" === VV.path.toLowerCase()));
      if (0 === FV.length) throw new lV.b("shaderPack:loadNoManifest");
      if (FV.length > 1) throw new lV.b("shaderPack:loadDuplicateManifest");
      const fV = FV[0],
        KV = await fV.read(yV);
      if (null === KV) throw new lV.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(yV / 1024)
      });
      const IV = function(VV) {
          let GV;
          try {
            GV = JSON.parse(VV)
          } catch (IV) {
            throw new lV.b("shaderPack:loadManifestNotJson", {
              error: IV.message
            }, {
              cause: IV
            })
          }
          if ("object" !== typeof GV || null === GV || Array.isArray(GV)) throw new lV.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: FV,
            name: kV,
            author: fV,
            description: KV,
            keepCircleShadows: yV
          } = GV;
          if (void 0 === FV) throw new lV.b("shaderPack:loadNoApiVersion", {
            version: String(iV.b)
          });
          if (!(0, iV.h)(FV)) throw new lV.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(FV),
            version: String(iV.b)
          });
          if ("string" !== typeof kV || "" === kV.trim()) throw new lV.b("shaderPack:loadNoName");
          if (void 0 !== fV && null !== fV && "string" !== typeof fV) throw new lV.b("shaderPack:loadAuthorNotString");
          if (void 0 !== KV && null !== KV && "string" !== typeof KV) throw new lV.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== yV && "boolean" !== typeof yV) throw new lV.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: FV,
            name: kV,
            author: "string" === typeof fV ? fV : null,
            description: "string" === typeof KV && "" !== KV.trim() ? KV : null,
            keepCircleShadows: !0 === yV
          }
        }(MV(KV, fV.path)),
        dV = GV.filter((VV => VV.path.toLowerCase().endsWith(".wgsl"))).sort(((VV, GV) => (0, kV.p)(VV.path, GV.path)));
      if (0 === dV.length) throw new lV.b("shaderPack:loadNoWgsl");
      if (dV.length > kV.e) throw new lV.b("shaderPack:loadTooManyWgsl", {
        count: String(kV.e)
      });
      const XV = dV.find(((VV, GV) => GV > 0 && VV.path === dV[GV - 1].path));
      if (XV) throw new lV.b("shaderPack:loadDuplicatePath", {
        path: XV.path
      });
      const LV = [];
      let jV = kV.h;
      for (const iV of dV) {
        const VV = await iV.read(jV);
        if (null === VV) throw new lV.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(kV.h / 1024)
        });
        jV -= VV.byteLength, LV.push({
          path: iV.path,
          source: MV(VV, iV.path)
        })
      }
      return {
        manifest: IV,
        files: LV
      }
    }

    function MV(VV, GV) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(VV)
      } catch (FV) {
        throw new lV.b("shaderPack:loadNotUtf8", {
          path: GV
        }, {
          cause: FV
        })
      }
    }
  },
  10411: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      forgetOwnShaderPack: () => OV,
      forgetShaderPackActiveHint: () => UV,
      isOtherApiVersion: () => BV,
      isShaderPackActive: () => pV,
      loadOwnShaderPack: () => oV,
      pageShaderPackValidationVersion: () => mV,
      reconcileStoredShaderPackHint: () => CV,
      removeShaderPack: () => TV,
      removeShaderPackIf: () => cV,
      replaceShaderPack: () => tV,
      restoreOwnShaderPack: () => wV,
      saveShaderPack: () => gV,
      shaderPackNeedsCheck: () => DV,
      storedPackOutcome: () => aV,
      storedShaderPackFiles: () => jV,
      switchShaderPack: () => YV,
      toStoredShaderPack: () => LV
    });
    var kV = FV(8124),
      iV = FV(8120),
      lV = FV(36),
      fV = FV(5868),
      KV = FV(1114),
      yV = FV(5822),
      IV = FV(10419),
      dV = FV(10393);
    const XV = "shaderPackOwn";
    let MV = null;

    function LV(VV, GV, FV) {
      return {
        manifest: VV.manifest,
        files: (0, kV.v)(VV.files),
        validation: GV,
        ...FV && {
          listing: FV
        }
      }
    }

    function jV(VV) {
      return Object.keys(VV.files).map((GV => ({
        path: GV,
        source: VV.files[GV]
      })))
    }
    let RV = Promise.resolve();

    function eV(VV) {
      const GV = RV.then(VV);
      return RV = GV.catch((() => {})), GV
    }

    function gV(VV, GV) {
      return eV((async () => {
        const FV = await qV(VV, GV);
        return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
      }))
    }

    function YV(VV, GV) {
      return eV((async () => {
        const FV = await (0, IV.i)(!0);
        return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
      }))
    }

    function wV(VV) {
      return eV((async () => {
        var GV;
        const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
        return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
      }))
    }
    async function oV() {
      var VV;
      return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
    }

    function OV() {
      return eV((async () => {
        await lV.g.removeItem(XV)
      }))
    }

    function tV(VV, GV, FV) {
      return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
    }
    async function qV(VV, GV) {
      const FV = await lV.g.setItem(IV.e, VV);
      return FV && JV(VV, GV), FV
    }
    async function AV() {
      await lV.g.removeItem(IV.e), (0, KV.i)(null)
    }

    function TV() {
      return eV(AV)
    }

    function cV(VV) {
      return eV((async () => {
        const GV = await (0, IV.i)(!0);
        return !(null === GV || !VV(GV)) && (await AV(), !0)
      }))
    }

    function pV(VV, GV) {
      return "active" === aV(VV, GV).kind
    }

    function aV(VV, GV) {
      var FV;
      if (null === VV) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, fV.p)(VV)) return {
        kind: "active"
      };
      if (BV(VV)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === GV) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kV = DV(VV, GV);
      return !kV && VV.validation.ok ? {
        kind: "active"
      } : void 0 !== VV.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kV ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function BV(VV) {
      return !(0, iV.h)(VV.manifest.apiVersion)
    }

    function mV(VV) {
      return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
    }

    function DV(VV, GV) {
      var FV;
      return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
    }

    function CV(VV) {
      return eV((async () => {
        const GV = await (0, IV.i)(!0);
        (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
      }))
    }

    function UV() {
      return eV((async () => {
        (0, KV.i)(null)
      }))
    }

    function JV(VV, GV) {
      null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);