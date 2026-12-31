export const id = 204;
export const ids = [204, 212];
export const modules = {
  11259: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      SHADER_PACK_PRESETS: () => sU,
      isShaderPackPreset: () => hU,
      loadShaderPackPreset: () => vU,
      shippedPresetOf: () => DU,
      toStoredPreset: () => AU,
      turnOffFailedPreset: () => MU,
      withCurrentPreset: () => nU
    });
    var EU = aU(11212),
      cU = aU(11263),
      XU = aU(11270),
      dU = aU(1297),
      HU = aU(6620);
    const sU = ["low", "high", "ultra"];

    function hU(UU) {
      return sU.includes(UU)
    }

    function DU(UU) {
      return hU(UU.preset) ? UU.preset : void 0
    }
    async function vU(UU) {
      const {
        PRESET_SOURCES: pU
      } = await aU.e(345).then((() => aU(44853)));
      return (0, EU.g)(pU[UU])
    }

    function AU(UU, pU, aU) {
      return {
        ...(0, cU.toStoredShaderPack)(UU, pU),
        preset: aU
      }
    }
    async function nU(UU, pU) {
      if (!hU(UU.preset)) return UU;
      const aU = await KU(UU.preset);
      return null === aU || VU(UU, aU) && !(0, HU.r)(UU.validation) ? UU : await (0, cU.replaceShaderPack)(UU, aU, pU) ? aU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
    }
    async function MU(UU) {
      var pU, aU;
      if (!hU(UU.preset)) return;
      const EU = null !== (0, HU.o)(UU),
        sU = EU ? await KU(UU.preset) : null,
        DU = await (0, XU.e)(!0);
      if ((null === DU || void 0 === DU ? void 0 : DU.preset) !== UU.preset) return;
      if (!EU && (!0 !== (null === (pU = DU.validation) || void 0 === pU ? void 0 : pU.ok) || !VU(DU, UU))) return;
      const vU = null !== sU && void 0 !== sU ? sU : DU,
        AU = {
          clientBuild: (0, dU.d)()
        };
      await (0, cU.replaceShaderPack)(DU, {
        ...vU,
        validation: {
          ...null !== (aU = DU.validation) && void 0 !== aU ? aU : HU.b,
          ok: !1,
          failedInGame: AU
        }
      }, null)
    }
    async function KU(UU) {
      try {
        return AU(await vU(UU), null, UU)
      } catch (pU) {
        return console.error(`Failed to load shader pack preset ${UU}`, pU), null
      }
    }

    function VU(UU, pU) {
      const aU = Object.keys(UU.files);
      return JSON.stringify(UU.manifest) === JSON.stringify(pU.manifest) && aU.length === Object.keys(pU.files).length && aU.every((aU => Object.hasOwn(pU.files, aU) && UU.files[aU] === pU.files[aU]))
    }
  },
  11212: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      g: () => vU
    });
    var EU = aU(8907),
      cU = aU(8898),
      XU = aU(6957);
    const dU = 33554432,
      HU = 1024,
      sU = 65536;
    async function hU(UU) {
      const pU = (0, XU.p)(UU);
      if (pU) {
        if (pU.size > dU) throw new XU.e("shaderPack:loadZipTooBig", {
          megabytes: String(dU / 1048576)
        });
        return DU(new Uint8Array(await pU.arrayBuffer()))
      }
      return AU(UU.map((UU => ({
        path: (0, XU.l)(UU),
        read: pU => MU(UU, pU)
      }))))
    }
    async function DU(UU) {
      return AU((0, XU.h)(UU, HU).map((pU => ({
        path: pU.path,
        read: aU => (0, XU.n)(UU, pU, aU)
      }))))
    }
    async function vU(UU) {
      return AU(Object.keys(UU).map((pU => {
        const aU = (new TextEncoder).encode(UU[pU]);
        return {
          path: pU,
          read: async UU => aU.byteLength > UU ? null : aU
        }
      })))
    }
    async function AU(UU) {
      const pU = nU(UU.filter((UU => !(0, XU.g)(UU.path)))),
        aU = pU.filter((UU => "pack.json" === UU.path.toLowerCase()));
      if (0 === aU.length) throw new XU.e("shaderPack:loadNoManifest");
      if (aU.length > 1) throw new XU.e("shaderPack:loadDuplicateManifest");
      const cU = aU[0],
        dU = await cU.read(sU);
      if (null === dU) throw new XU.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(sU / 1024)
      });
      const HU = VU(KU(dU, cU.path)),
        hU = pU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, pU) => (0, EU.l)(UU.path, pU.path)));
      if (0 === hU.length) throw new XU.e("shaderPack:loadNoWgsl");
      if (hU.length > EU.d) throw new XU.e("shaderPack:loadTooManyWgsl", {
        count: String(EU.d)
      });
      const DU = hU.find(((UU, pU) => pU > 0 && UU.path === hU[pU - 1].path));
      if (DU) throw new XU.e("shaderPack:loadDuplicatePath", {
        path: DU.path
      });
      const vU = [];
      let AU = EU.e;
      for (const sU of hU) {
        const UU = await sU.read(AU);
        if (null === UU) throw new XU.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(EU.e / 1024)
        });
        AU -= UU.byteLength, vU.push({
          path: sU.path,
          source: KU(UU, sU.path)
        })
      }
      return {
        manifest: HU,
        files: vU
      }
    }

    function nU(UU) {
      const pU = UU.length > 0 ? UU[0].path.indexOf("/") : -1;
      if (-1 === pU) return UU;
      const aU = UU[0].path.slice(0, pU + 1);
      return UU.every((UU => UU.path.startsWith(aU))) ? UU.map((UU => ({
        ...UU,
        path: UU.path.slice(aU.length)
      }))) : UU
    }
    async function MU(UU, pU) {
      return UU.size > pU ? null : new Uint8Array(await UU.arrayBuffer())
    }

    function KU(UU, pU) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(UU)
      } catch (aU) {
        throw new XU.e("shaderPack:loadNotUtf8", {
          path: pU
        }, {
          cause: aU
        })
      }
    }

    function VU(UU) {
      let pU;
      try {
        pU = JSON.parse(UU)
      } catch (hU) {
        throw new XU.e("shaderPack:loadManifestNotJson", {
          error: hU.message
        }, {
          cause: hU
        })
      }
      if ("object" !== typeof pU || null === pU || Array.isArray(pU)) throw new XU.e("shaderPack:loadManifestNotObject");
      const {
        apiVersion: aU,
        name: EU,
        author: dU,
        description: HU,
        keepCircleShadows: sU
      } = pU;
      if (void 0 === aU) throw new XU.e("shaderPack:loadNoApiVersion", {
        version: String(cU.c)
      });
      if (!(0, cU.j)(aU)) throw new XU.e("shaderPack:loadWrongApiVersion", {
        packVersion: JSON.stringify(aU),
        version: String(cU.c)
      });
      if ("string" !== typeof EU || "" === EU.trim()) throw new XU.e("shaderPack:loadNoName");
      if (void 0 !== dU && null !== dU && "string" !== typeof dU) throw new XU.e("shaderPack:loadAuthorNotString");
      if (void 0 !== HU && null !== HU && "string" !== typeof HU) throw new XU.e("shaderPack:loadDescriptionNotString");
      if (void 0 !== sU && "boolean" !== typeof sU) throw new XU.e("shaderPack:loadKeepCircleShadowsNotBoolean");
      return {
        apiVersion: aU,
        name: EU,
        author: "string" === typeof dU ? dU : null,
        description: "string" === typeof HU && "" !== HU.trim() ? HU : null,
        keepCircleShadows: !0 === sU
      }
    }
  },
  11263: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      forgetOwnShaderPack: () => fU,
      forgetShaderPackActiveHint: () => uU,
      isOtherApiVersion: () => ZU,
      isShaderPackActive: () => PU,
      loadOwnShaderPack: () => TU,
      pageShaderPackValidationVersion: () => xU,
      reconcileStoredShaderPackHint: () => BU,
      removeShaderPack: () => RU,
      removeShaderPackIf: () => FU,
      replaceShaderPack: () => WU,
      restoreOwnShaderPack: () => rU,
      saveShaderPack: () => bU,
      shaderPackNeedsCheck: () => zU,
      storedPackOutcome: () => IU,
      storedShaderPackFiles: () => MU,
      switchShaderPack: () => CU,
      toStoredShaderPack: () => nU
    });
    var EU = aU(8907),
      cU = aU(8898),
      XU = aU(43),
      dU = aU(6620),
      HU = aU(1135),
      sU = aU(6586),
      hU = aU(11270),
      DU = aU(11237);
    const vU = "shaderPackOwn";
    let AU = null;

    function nU(UU, pU, aU) {
      return {
        manifest: UU.manifest,
        files: (0, EU.x)(UU.files),
        validation: pU,
        ...aU && {
          listing: aU
        }
      }
    }

    function MU(UU) {
      return Object.keys(UU.files).map((pU => ({
        path: pU,
        source: UU.files[pU]
      })))
    }
    let KU = Promise.resolve();

    function VU(UU) {
      const pU = KU.then(UU);
      return KU = pU.catch((() => {})), pU
    }

    function bU(UU, pU) {
      return VU((async () => {
        const aU = await qU(UU, pU);
        return aU && void 0 === UU.preset && await XU.f.removeItem(vU), aU
      }))
    }

    function CU(UU, pU) {
      return VU((async () => {
        const aU = await (0, hU.e)(!0);
        return !(null !== aU && void 0 === aU.preset && !await XU.f.setItem(vU, aU)) && (null === UU ? (await lU(), !0) : qU(UU, pU))
      }))
    }

    function rU(UU) {
      return VU((async () => {
        var pU;
        const aU = null !== (pU = await XU.f.getItem(vU)) && void 0 !== pU ? pU : null;
        return null !== aU && await qU(aU, UU) ? (await XU.f.removeItem(vU), aU) : null
      }))
    }
    async function TU() {
      var UU;
      return null !== (UU = await XU.f.getItem(vU)) && void 0 !== UU ? UU : null
    }

    function fU() {
      return VU((async () => {
        await XU.f.removeItem(vU)
      }))
    }

    function WU(UU, pU, aU) {
      return VU((async () => JSON.stringify(await (0, hU.e)()) === JSON.stringify(UU) && (null === pU ? (await lU(), !0) : qU(pU, aU))))
    }
    async function qU(UU, pU) {
      const aU = await XU.f.setItem(hU.c, UU);
      return aU && YU(UU, pU), aU
    }
    async function lU() {
      await XU.f.removeItem(hU.c), (0, HU.f)(null)
    }

    function RU() {
      return VU(lU)
    }

    function FU(UU) {
      return VU((async () => {
        const pU = await (0, hU.e)(!0);
        return !(null === pU || !UU(pU)) && (await lU(), !0)
      }))
    }

    function PU(UU, pU) {
      return "active" === IU(UU, pU).kind
    }

    function IU(UU, pU) {
      var aU;
      if (null === UU) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, dU.k)(UU)) return {
        kind: "active"
      };
      if (ZU(UU)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === pU) return {
        kind: "none",
        reason: "noCompiler"
      };
      const EU = zU(UU, pU);
      return !EU && UU.validation.ok ? {
        kind: "active"
      } : void 0 !== UU.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: EU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function ZU(UU) {
      return !(0, cU.j)(UU.manifest.apiVersion)
    }

    function xU(UU) {
      return AU ??= UU.vx((0, DU.shaderPackTextures)()), AU
    }

    function zU(UU, pU) {
      var aU;
      return (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.headerVersion) !== xU(pU)
    }

    function BU(UU) {
      return VU((async () => {
        const pU = await (0, hU.e)(!0);
        (null !== UU || null !== pU && null !== (0, dU.o)(pU)) && YU(pU, UU)
      }))
    }

    function uU() {
      return VU((async () => {
        (0, HU.f)(null)
      }))
    }

    function YU(UU, pU) {
      null !== UU && PU(UU, pU) && !(0, sU.shaderPackPresetTestStopsForcing)(UU) ? (0, HU.f)(null !== (0, dU.o)(UU) ? "builtIn" : "active") : (0, HU.f)(null)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);