export const id = 197;
export const ids = [197, 206];
export const modules = {
  10326: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      SHADER_PACK_PRESETS: () => uF,
      isShaderPackPreset: () => HF,
      loadShaderPackPreset: () => rF,
      shippedPresetOf: () => NF,
      toStoredPreset: () => AF,
      turnOffFailedPreset: () => JF,
      withCurrentPreset: () => CF
    });
    var EF = yF(10293),
      VF = yF(10329),
      UF = yF(10338),
      ZF = yF(1175),
      pF = yF(5856);
    const uF = ["low", "high", "ultra"];

    function HF(FF) {
      return uF.includes(FF)
    }

    function NF(FF) {
      return HF(FF.preset) ? FF.preset : void 0
    }
    async function rF(FF) {
      const {
        PRESET_SOURCES: LF
      } = await yF.e(337).then((() => yF(43992)));
      return (0, EF.i)(LF[FF])
    }

    function AF(FF, LF, yF) {
      return {
        ...(0, VF.toStoredShaderPack)(FF, LF),
        preset: yF
      }
    }
    async function CF(FF, LF) {
      if (!HF(FF.preset)) return FF;
      const yF = await GF(FF.preset);
      return null === yF || eF(FF, yF) && !(0, pF.q)(FF.validation) ? FF : await (0, VF.replaceShaderPack)(FF, yF, LF) ? yF : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), FF)
    }
    async function JF(FF) {
      var LF, yF;
      if (!HF(FF.preset)) return;
      const EF = null !== (0, pF.m)(FF),
        uF = EF ? await GF(FF.preset) : null,
        NF = await (0, UF.h)(!0);
      if ((null === NF || void 0 === NF ? void 0 : NF.preset) !== FF.preset) return;
      if (!EF && (!0 !== (null === (LF = NF.validation) || void 0 === LF ? void 0 : LF.ok) || !eF(NF, FF))) return;
      const rF = null !== uF && void 0 !== uF ? uF : NF,
        AF = {
          clientBuild: (0, ZF.c)()
        };
      await (0, VF.replaceShaderPack)(NF, {
        ...rF,
        validation: {
          ...null !== (yF = NF.validation) && void 0 !== yF ? yF : pF.d,
          ok: !1,
          failedInGame: AF
        }
      }, null)
    }
    async function GF(FF) {
      try {
        return AF(await rF(FF), null, FF)
      } catch (LF) {
        return console.error(`Failed to load shader pack preset ${FF}`, LF), null
      }
    }

    function eF(FF, LF) {
      const yF = Object.keys(FF.files);
      return JSON.stringify(FF.manifest) === JSON.stringify(LF.manifest) && yF.length === Object.keys(LF.files).length && yF.every((yF => Object.hasOwn(LF.files, yF) && FF.files[yF] === LF.files[yF]))
    }
  },
  10293: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      i: () => NF
    });
    var EF = yF(8022),
      VF = yF(8013),
      UF = yF(6156);
    const ZF = 33554432,
      pF = 1024,
      uF = 65536;
    async function HF(FF) {
      const LF = (0, UF.p)(FF);
      if (LF) {
        if (LF.size > ZF) throw new UF.c("shaderPack:loadZipTooBig", {
          megabytes: String(ZF / 1048576)
        });
        return async function(FF) {
          return rF((0, UF.i)(FF, pF).map((LF => ({
            path: LF.path,
            read: yF => (0, UF.n)(FF, LF, yF)
          }))))
        }(new Uint8Array(await LF.arrayBuffer()))
      }
      return rF(FF.map((FF => ({
        path: (0, UF.k)(FF),
        read: LF => async function(FF, LF) {
          return FF.size > LF ? null : new Uint8Array(await FF.arrayBuffer())
        }(FF, LF)
      }))))
    }
    async function NF(FF) {
      return rF(Object.keys(FF).map((LF => {
        const yF = (new TextEncoder).encode(FF[LF]);
        return {
          path: LF,
          read: async FF => yF.byteLength > FF ? null : yF
        }
      })))
    }
    async function rF(FF) {
      const LF = function(FF) {
          const LF = FF.length > 0 ? FF[0].path.indexOf("/") : -1;
          if (-1 === LF) return FF;
          const yF = FF[0].path.slice(0, LF + 1);
          if (!FF.every((FF => FF.path.startsWith(yF)))) return FF;
          return FF.map((FF => ({
            ...FF,
            path: FF.path.slice(yF.length)
          })))
        }(FF.filter((FF => !(0, UF.e)(FF.path)))),
        yF = LF.filter((FF => "pack.json" === FF.path.toLowerCase()));
      if (0 === yF.length) throw new UF.c("shaderPack:loadNoManifest");
      if (yF.length > 1) throw new UF.c("shaderPack:loadDuplicateManifest");
      const ZF = yF[0],
        pF = await ZF.read(uF);
      if (null === pF) throw new UF.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(uF / 1024)
      });
      const HF = function(FF) {
          let LF;
          try {
            LF = JSON.parse(FF)
          } catch (HF) {
            throw new UF.c("shaderPack:loadManifestNotJson", {
              error: HF.message
            }, {
              cause: HF
            })
          }
          if ("object" !== typeof LF || null === LF || Array.isArray(LF)) throw new UF.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: yF,
            name: EF,
            author: ZF,
            description: pF,
            keepCircleShadows: uF
          } = LF;
          if (void 0 === yF) throw new UF.c("shaderPack:loadNoApiVersion", {
            version: String(VF.e)
          });
          if (!(0, VF.m)(yF)) throw new UF.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(yF),
            version: String(VF.e)
          });
          if ("string" !== typeof EF || "" === EF.trim()) throw new UF.c("shaderPack:loadNoName");
          if (void 0 !== ZF && null !== ZF && "string" !== typeof ZF) throw new UF.c("shaderPack:loadAuthorNotString");
          if (void 0 !== pF && null !== pF && "string" !== typeof pF) throw new UF.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== uF && "boolean" !== typeof uF) throw new UF.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: yF,
            name: EF,
            author: "string" === typeof ZF ? ZF : null,
            description: "string" === typeof pF && "" !== pF.trim() ? pF : null,
            keepCircleShadows: !0 === uF
          }
        }(AF(pF, ZF.path)),
        NF = LF.filter((FF => FF.path.toLowerCase().endsWith(".wgsl"))).sort(((FF, LF) => (0, EF.o)(FF.path, LF.path)));
      if (0 === NF.length) throw new UF.c("shaderPack:loadNoWgsl");
      if (NF.length > EF.e) throw new UF.c("shaderPack:loadTooManyWgsl", {
        count: String(EF.e)
      });
      const rF = NF.find(((FF, LF) => LF > 0 && FF.path === NF[LF - 1].path));
      if (rF) throw new UF.c("shaderPack:loadDuplicatePath", {
        path: rF.path
      });
      const CF = [];
      let JF = EF.f;
      for (const VF of NF) {
        const FF = await VF.read(JF);
        if (null === FF) throw new UF.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(EF.f / 1024)
        });
        JF -= FF.byteLength, CF.push({
          path: VF.path,
          source: AF(FF, VF.path)
        })
      }
      return {
        manifest: HF,
        files: CF
      }
    }

    function AF(FF, LF) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(FF)
      } catch (yF) {
        throw new UF.c("shaderPack:loadNotUtf8", {
          path: LF
        }, {
          cause: yF
        })
      }
    }
  },
  10329: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      forgetOwnShaderPack: () => wF,
      forgetShaderPackActiveHint: () => DF,
      isOtherApiVersion: () => kF,
      isShaderPackActive: () => tF,
      loadOwnShaderPack: () => MF,
      pageShaderPackValidationVersion: () => PF,
      reconcileStoredShaderPackHint: () => IF,
      removeShaderPack: () => gF,
      removeShaderPackIf: () => fF,
      replaceShaderPack: () => aF,
      restoreOwnShaderPack: () => QF,
      saveShaderPack: () => bF,
      shaderPackNeedsCheck: () => nF,
      storedPackOutcome: () => XF,
      storedShaderPackFiles: () => JF,
      switchShaderPack: () => vF,
      toStoredShaderPack: () => CF
    });
    var EF = yF(8022),
      VF = yF(8013),
      UF = yF(36),
      ZF = yF(5856),
      pF = yF(1017),
      uF = yF(5813),
      HF = yF(10338),
      NF = yF(10313);
    const rF = "shaderPackOwn";
    let AF = null;

    function CF(FF, LF, yF) {
      return {
        manifest: FF.manifest,
        files: (0, EF.x)(FF.files),
        validation: LF,
        ...yF && {
          listing: yF
        }
      }
    }

    function JF(FF) {
      return Object.keys(FF.files).map((LF => ({
        path: LF,
        source: FF.files[LF]
      })))
    }
    let GF = Promise.resolve();

    function eF(FF) {
      const LF = GF.then(FF);
      return GF = LF.catch((() => {})), LF
    }

    function bF(FF, LF) {
      return eF((async () => {
        const yF = await RF(FF, LF);
        return yF && void 0 === FF.preset && await UF.f.removeItem(rF), yF
      }))
    }

    function vF(FF, LF) {
      return eF((async () => {
        const yF = await (0, HF.h)(!0);
        return !(null !== yF && void 0 === yF.preset && !await UF.f.setItem(rF, yF)) && (null === FF ? (await qF(), !0) : RF(FF, LF))
      }))
    }

    function QF(FF) {
      return eF((async () => {
        var LF;
        const yF = null !== (LF = await UF.f.getItem(rF)) && void 0 !== LF ? LF : null;
        return null !== yF && await RF(yF, FF) ? (await UF.f.removeItem(rF), yF) : null
      }))
    }
    async function MF() {
      var FF;
      return null !== (FF = await UF.f.getItem(rF)) && void 0 !== FF ? FF : null
    }

    function wF() {
      return eF((async () => {
        await UF.f.removeItem(rF)
      }))
    }

    function aF(FF, LF, yF) {
      return eF((async () => JSON.stringify(await (0, HF.h)()) === JSON.stringify(FF) && (null === LF ? (await qF(), !0) : RF(LF, yF))))
    }
    async function RF(FF, LF) {
      const yF = await UF.f.setItem(HF.e, FF);
      return yF && WF(FF, LF), yF
    }
    async function qF() {
      await UF.f.removeItem(HF.e), (0, pF.i)(null)
    }

    function gF() {
      return eF(qF)
    }

    function fF(FF) {
      return eF((async () => {
        const LF = await (0, HF.h)(!0);
        return !(null === LF || !FF(LF)) && (await qF(), !0)
      }))
    }

    function tF(FF, LF) {
      return "active" === XF(FF, LF).kind
    }

    function XF(FF, LF) {
      var yF;
      if (null === FF) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, ZF.l)(FF)) return {
        kind: "active"
      };
      if (kF(FF)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (yF = FF.validation) || void 0 === yF ? void 0 : yF.ok) && (FF.validation.failedInGame || !FF.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === LF) return {
        kind: "none",
        reason: "noCompiler"
      };
      const EF = nF(FF, LF);
      return !EF && FF.validation.ok ? {
        kind: "active"
      } : void 0 !== FF.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: EF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function kF(FF) {
      return !(0, VF.m)(FF.manifest.apiVersion)
    }

    function PF(FF) {
      return AF ??= FF.YK((0, NF.shaderPackTextures)()), AF
    }

    function nF(FF, LF) {
      var yF;
      return (null === (yF = FF.validation) || void 0 === yF ? void 0 : yF.headerVersion) !== PF(LF)
    }

    function IF(FF) {
      return eF((async () => {
        const LF = await (0, HF.h)(!0);
        (null !== FF || null !== LF && null !== (0, ZF.m)(LF)) && WF(LF, FF)
      }))
    }

    function DF() {
      return eF((async () => {
        (0, pF.i)(null)
      }))
    }

    function WF(FF, LF) {
      null !== FF && tF(FF, LF) && !(0, uF.shaderPackPresetTestStopsForcing)(FF) ? (0, pF.i)(null !== (0, ZF.m)(FF) ? "builtIn" : "active") : (0, pF.i)(null)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);