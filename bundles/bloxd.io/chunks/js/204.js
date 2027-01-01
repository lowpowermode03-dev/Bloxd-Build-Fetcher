export const id = 204;
export const ids = [204, 212];
export const modules = {
  11384: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      SHADER_PACK_PRESETS: () => kC,
      isShaderPackPreset: () => GC,
      loadShaderPackPreset: () => pC,
      shippedPresetOf: () => vC,
      toStoredPreset: () => nC,
      turnOffFailedPreset: () => NC,
      withCurrentPreset: () => MC
    });
    var IC = zC(11338),
      wC = zC(11392),
      cC = zC(11401),
      gC = zC(1324),
      yC = zC(6623);
    const kC = ["low", "high", "ultra"];

    function GC(CC) {
      return kC.includes(CC)
    }

    function vC(CC) {
      return GC(CC.preset) ? CC.preset : void 0
    }
    async function pC(CC) {
      const {
        PRESET_SOURCES: FC
      } = await zC.e(345).then((() => zC(44633)));
      return (0, IC.e)(FC[CC])
    }

    function nC(CC, FC, zC) {
      return {
        ...(0, wC.toStoredShaderPack)(CC, FC),
        preset: zC
      }
    }
    async function MC(CC, FC) {
      if (!GC(CC.preset)) return CC;
      const zC = await iC(CC.preset);
      return null === zC || tC(CC, zC) && !(0, yC.t)(CC.validation) ? CC : await (0, wC.replaceShaderPack)(CC, zC, FC) ? zC : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), CC)
    }
    async function NC(CC) {
      var FC, zC;
      if (!GC(CC.preset)) return;
      const IC = null !== (0, yC.o)(CC),
        kC = IC ? await iC(CC.preset) : null,
        vC = await (0, cC.e)(!0);
      if ((null === vC || void 0 === vC ? void 0 : vC.preset) !== CC.preset) return;
      if (!IC && (!0 !== (null === (FC = vC.validation) || void 0 === FC ? void 0 : FC.ok) || !tC(vC, CC))) return;
      const pC = null !== kC && void 0 !== kC ? kC : vC,
        nC = {
          clientBuild: (0, gC.e)()
        };
      await (0, wC.replaceShaderPack)(vC, {
        ...pC,
        validation: {
          ...null !== (zC = vC.validation) && void 0 !== zC ? zC : yC.d,
          ok: !1,
          failedInGame: nC
        }
      }, null)
    }
    async function iC(CC) {
      try {
        return nC(await pC(CC), null, CC)
      } catch (FC) {
        return console.error(`Failed to load shader pack preset ${CC}`, FC), null
      }
    }

    function tC(CC, FC) {
      const zC = Object.keys(CC.files);
      return JSON.stringify(CC.manifest) === JSON.stringify(FC.manifest) && zC.length === Object.keys(FC.files).length && zC.every((zC => Object.hasOwn(FC.files, zC) && CC.files[zC] === FC.files[zC]))
    }
  },
  11338: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC,
      e: () => pC
    });
    var IC = zC(8952),
      wC = zC(8946),
      cC = zC(6969);
    const gC = 33554432,
      yC = 1024,
      kC = 65536;
    async function GC(CC) {
      const FC = (0, cC.u)(CC);
      if (FC) {
        if (FC.size > gC) throw new cC.b("shaderPack:loadZipTooBig", {
          megabytes: String(gC / 1048576)
        });
        return vC(new Uint8Array(await FC.arrayBuffer()))
      }
      return nC(CC.map((CC => ({
        path: (0, cC.n)(CC),
        read: FC => NC(CC, FC)
      }))))
    }
    async function vC(CC) {
      return nC((0, cC.j)(CC, yC).map((FC => ({
        path: FC.path,
        read: zC => (0, cC.r)(CC, FC, zC)
      }))))
    }
    async function pC(CC) {
      return nC(Object.keys(CC).map((FC => {
        const zC = (new TextEncoder).encode(CC[FC]);
        return {
          path: FC,
          read: async CC => zC.byteLength > CC ? null : zC
        }
      })))
    }
    async function nC(CC) {
      const FC = MC(CC.filter((CC => !(0, cC.f)(CC.path)))),
        zC = FC.filter((CC => "pack.json" === CC.path.toLowerCase()));
      if (0 === zC.length) throw new cC.b("shaderPack:loadNoManifest");
      if (zC.length > 1) throw new cC.b("shaderPack:loadDuplicateManifest");
      const wC = zC[0],
        gC = await wC.read(kC);
      if (null === gC) throw new cC.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(kC / 1024)
      });
      const yC = tC(iC(gC, wC.path)),
        GC = FC.filter((CC => CC.path.toLowerCase().endsWith(".wgsl"))).sort(((CC, FC) => (0, IC.n)(CC.path, FC.path)));
      if (0 === GC.length) throw new cC.b("shaderPack:loadNoWgsl");
      if (GC.length > IC.d) throw new cC.b("shaderPack:loadTooManyWgsl", {
        count: String(IC.d)
      });
      const vC = GC.find(((CC, FC) => FC > 0 && CC.path === GC[FC - 1].path));
      if (vC) throw new cC.b("shaderPack:loadDuplicatePath", {
        path: vC.path
      });
      const pC = [];
      let nC = IC.g;
      for (const kC of GC) {
        const CC = await kC.read(nC);
        if (null === CC) throw new cC.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(IC.g / 1024)
        });
        nC -= CC.byteLength, pC.push({
          path: kC.path,
          source: iC(CC, kC.path)
        })
      }
      return {
        manifest: yC,
        files: pC
      }
    }

    function MC(CC) {
      const FC = CC.length > 0 ? CC[0].path.indexOf("/") : -1;
      if (-1 === FC) return CC;
      const zC = CC[0].path.slice(0, FC + 1);
      return CC.every((CC => CC.path.startsWith(zC))) ? CC.map((CC => ({
        ...CC,
        path: CC.path.slice(zC.length)
      }))) : CC
    }
    async function NC(CC, FC) {
      return CC.size > FC ? null : new Uint8Array(await CC.arrayBuffer())
    }

    function iC(CC, FC) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(CC)
      } catch (zC) {
        throw new cC.b("shaderPack:loadNotUtf8", {
          path: FC
        }, {
          cause: zC
        })
      }
    }

    function tC(CC) {
      let FC;
      try {
        FC = JSON.parse(CC)
      } catch (GC) {
        throw new cC.b("shaderPack:loadManifestNotJson", {
          error: GC.message
        }, {
          cause: GC
        })
      }
      if ("object" !== typeof FC || null === FC || Array.isArray(FC)) throw new cC.b("shaderPack:loadManifestNotObject");
      const {
        apiVersion: zC,
        name: IC,
        author: gC,
        description: yC,
        keepCircleShadows: kC
      } = FC;
      if (void 0 === zC) throw new cC.b("shaderPack:loadNoApiVersion", {
        version: String(wC.d)
      });
      if (!(0, wC.k)(zC)) throw new cC.b("shaderPack:loadWrongApiVersion", {
        packVersion: JSON.stringify(zC),
        version: String(wC.d)
      });
      if ("string" !== typeof IC || "" === IC.trim()) throw new cC.b("shaderPack:loadNoName");
      if (void 0 !== gC && null !== gC && "string" !== typeof gC) throw new cC.b("shaderPack:loadAuthorNotString");
      if (void 0 !== yC && null !== yC && "string" !== typeof yC) throw new cC.b("shaderPack:loadDescriptionNotString");
      if (void 0 !== kC && "boolean" !== typeof kC) throw new cC.b("shaderPack:loadKeepCircleShadowsNotBoolean");
      return {
        apiVersion: zC,
        name: IC,
        author: "string" === typeof gC ? gC : null,
        description: "string" === typeof yC && "" !== yC.trim() ? yC : null,
        keepCircleShadows: !0 === kC
      }
    }
  },
  11392: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      forgetOwnShaderPack: () => PC,
      forgetShaderPackActiveHint: () => DC,
      isOtherApiVersion: () => xC,
      isShaderPackActive: () => OC,
      loadOwnShaderPack: () => SC,
      pageShaderPackValidationVersion: () => ZC,
      reconcileStoredShaderPackHint: () => QC,
      removeShaderPack: () => HC,
      removeShaderPackIf: () => RC,
      replaceShaderPack: () => WC,
      restoreOwnShaderPack: () => UC,
      saveShaderPack: () => JC,
      shaderPackNeedsCheck: () => EC,
      storedPackOutcome: () => bC,
      storedShaderPackFiles: () => NC,
      switchShaderPack: () => fC,
      toStoredShaderPack: () => MC
    });
    var IC = zC(8952),
      wC = zC(8946),
      cC = zC(53),
      gC = zC(6623),
      yC = zC(1173),
      kC = zC(6584),
      GC = zC(11401),
      vC = zC(11363);
    const pC = "shaderPackOwn";
    let nC = null;

    function MC(CC, FC, zC) {
      return {
        manifest: CC.manifest,
        files: (0, IC.w)(CC.files),
        validation: FC,
        ...zC && {
          listing: zC
        }
      }
    }

    function NC(CC) {
      return Object.keys(CC.files).map((FC => ({
        path: FC,
        source: CC.files[FC]
      })))
    }
    let iC = Promise.resolve();

    function tC(CC) {
      const FC = iC.then(CC);
      return iC = FC.catch((() => {})), FC
    }

    function JC(CC, FC) {
      return tC((async () => {
        const zC = await VC(CC, FC);
        return zC && void 0 === CC.preset && await cC.h.removeItem(pC), zC
      }))
    }

    function fC(CC, FC) {
      return tC((async () => {
        const zC = await (0, GC.e)(!0);
        return !(null !== zC && void 0 === zC.preset && !await cC.h.setItem(pC, zC)) && (null === CC ? (await aC(), !0) : VC(CC, FC))
      }))
    }

    function UC(CC) {
      return tC((async () => {
        var FC;
        const zC = null !== (FC = await cC.h.getItem(pC)) && void 0 !== FC ? FC : null;
        return null !== zC && await VC(zC, CC) ? (await cC.h.removeItem(pC), zC) : null
      }))
    }
    async function SC() {
      var CC;
      return null !== (CC = await cC.h.getItem(pC)) && void 0 !== CC ? CC : null
    }

    function PC() {
      return tC((async () => {
        await cC.h.removeItem(pC)
      }))
    }

    function WC(CC, FC, zC) {
      return tC((async () => JSON.stringify(await (0, GC.e)()) === JSON.stringify(CC) && (null === FC ? (await aC(), !0) : VC(FC, zC))))
    }
    async function VC(CC, FC) {
      const zC = await cC.h.setItem(GC.c, CC);
      return zC && uC(CC, FC), zC
    }
    async function aC() {
      await cC.h.removeItem(GC.c), (0, yC.i)(null)
    }

    function HC() {
      return tC(aC)
    }

    function RC(CC) {
      return tC((async () => {
        const FC = await (0, GC.e)(!0);
        return !(null === FC || !CC(FC)) && (await aC(), !0)
      }))
    }

    function OC(CC, FC) {
      return "active" === bC(CC, FC).kind
    }

    function bC(CC, FC) {
      var zC;
      if (null === CC) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, gC.k)(CC)) return {
        kind: "active"
      };
      if (xC(CC)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (zC = CC.validation) || void 0 === zC ? void 0 : zC.ok) && (CC.validation.failedInGame || !CC.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === FC) return {
        kind: "none",
        reason: "noCompiler"
      };
      const IC = EC(CC, FC);
      return !IC && CC.validation.ok ? {
        kind: "active"
      } : void 0 !== CC.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: IC ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function xC(CC) {
      return !(0, wC.k)(CC.manifest.apiVersion)
    }

    function ZC(CC) {
      return nC ??= CC.JQ((0, vC.shaderPackTextures)()), nC
    }

    function EC(CC, FC) {
      var zC;
      return (null === (zC = CC.validation) || void 0 === zC ? void 0 : zC.headerVersion) !== ZC(FC)
    }

    function QC(CC) {
      return tC((async () => {
        const FC = await (0, GC.e)(!0);
        (null !== CC || null !== FC && null !== (0, gC.o)(FC)) && uC(FC, CC)
      }))
    }

    function DC() {
      return tC((async () => {
        (0, yC.i)(null)
      }))
    }

    function uC(CC, FC) {
      null !== CC && OC(CC, FC) && !(0, kC.shaderPackPresetTestStopsForcing)(CC) ? (0, yC.i)(null !== (0, gC.o)(CC) ? "builtIn" : "active") : (0, yC.i)(null)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);