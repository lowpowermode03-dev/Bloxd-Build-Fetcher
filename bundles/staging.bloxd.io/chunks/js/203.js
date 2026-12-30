export const id = 203;
export const ids = [203, 211];
export const modules = {
  11115: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      SHADER_PACK_PRESETS: () => nD,
      isShaderPackPreset: () => sD,
      loadShaderPackPreset: () => uD,
      shippedPresetOf: () => ID,
      toStoredPreset: () => yD,
      turnOffFailedPreset: () => CD,
      withCurrentPreset: () => SD
    });
    var cD = aD(11080),
      mD = aD(11122),
      kD = aD(11129),
      TD = aD(1276),
      vD = aD(6507);
    const nD = ["low", "high", "ultra"];

    function sD(DD) {
      return nD.includes(DD)
    }

    function ID(DD) {
      return sD(DD.preset) ? DD.preset : void 0
    }
    async function uD(DD) {
      const {
        PRESET_SOURCES: ED
      } = await aD.e(343).then((() => aD(44678)));
      return (0, cD.e)(ED[DD])
    }

    function yD(DD, ED, aD) {
      return {
        ...(0, mD.toStoredShaderPack)(DD, ED),
        preset: aD
      }
    }
    async function SD(DD, ED) {
      if (!sD(DD.preset)) return DD;
      const aD = await FD(DD.preset);
      return null === aD || jD(DD, aD) && !(0, vD.u)(DD.validation) ? DD : await (0, mD.replaceShaderPack)(DD, aD, ED) ? aD : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), DD)
    }
    async function CD(DD) {
      var ED, aD;
      if (!sD(DD.preset)) return;
      const cD = null !== (0, vD.o)(DD),
        nD = cD ? await FD(DD.preset) : null,
        ID = await (0, kD.g)(!0);
      if ((null === ID || void 0 === ID ? void 0 : ID.preset) !== DD.preset) return;
      if (!cD && (!0 !== (null === (ED = ID.validation) || void 0 === ED ? void 0 : ED.ok) || !jD(ID, DD))) return;
      const uD = null !== nD && void 0 !== nD ? nD : ID,
        yD = {
          clientBuild: (0, TD.g)()
        };
      await (0, mD.replaceShaderPack)(ID, {
        ...uD,
        validation: {
          ...null !== (aD = ID.validation) && void 0 !== aD ? aD : vD.c,
          ok: !1,
          failedInGame: yD
        }
      }, null)
    }
    async function FD(DD) {
      try {
        return yD(await uD(DD), null, DD)
      } catch (ED) {
        return console.error(`Failed to load shader pack preset ${DD}`, ED), null
      }
    }

    function jD(DD, ED) {
      const aD = Object.keys(DD.files);
      return JSON.stringify(DD.manifest) === JSON.stringify(ED.manifest) && aD.length === Object.keys(ED.files).length && aD.every((aD => Object.hasOwn(ED.files, aD) && DD.files[aD] === ED.files[aD]))
    }
  },
  11080: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      e: () => ID
    });
    var cD = aD(8818),
      mD = aD(8816),
      kD = aD(6827);
    const TD = 33554432,
      vD = 1024,
      nD = 65536;
    async function sD(DD) {
      const ED = (0, kD.p)(DD);
      if (ED) {
        if (ED.size > TD) throw new kD.d("shaderPack:loadZipTooBig", {
          megabytes: String(TD / 1048576)
        });
        return async function(DD) {
          return uD((0, kD.j)(DD, vD).map((ED => ({
            path: ED.path,
            read: aD => (0, kD.m)(DD, ED, aD)
          }))))
        }(new Uint8Array(await ED.arrayBuffer()))
      }
      return uD(DD.map((DD => ({
        path: (0, kD.l)(DD),
        read: ED => async function(DD, ED) {
          return DD.size > ED ? null : new Uint8Array(await DD.arrayBuffer())
        }(DD, ED)
      }))))
    }
    async function ID(DD) {
      return uD(Object.keys(DD).map((ED => {
        const aD = (new TextEncoder).encode(DD[ED]);
        return {
          path: ED,
          read: async DD => aD.byteLength > DD ? null : aD
        }
      })))
    }
    async function uD(DD) {
      const ED = function(DD) {
          const ED = DD.length > 0 ? DD[0].path.indexOf("/") : -1;
          if (-1 === ED) return DD;
          const aD = DD[0].path.slice(0, ED + 1);
          if (!DD.every((DD => DD.path.startsWith(aD)))) return DD;
          return DD.map((DD => ({
            ...DD,
            path: DD.path.slice(aD.length)
          })))
        }(DD.filter((DD => !(0, kD.f)(DD.path)))),
        aD = ED.filter((DD => "pack.json" === DD.path.toLowerCase()));
      if (0 === aD.length) throw new kD.d("shaderPack:loadNoManifest");
      if (aD.length > 1) throw new kD.d("shaderPack:loadDuplicateManifest");
      const TD = aD[0],
        vD = await TD.read(nD);
      if (null === vD) throw new kD.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(nD / 1024)
      });
      const sD = function(DD) {
          let ED;
          try {
            ED = JSON.parse(DD)
          } catch (sD) {
            throw new kD.d("shaderPack:loadManifestNotJson", {
              error: sD.message
            }, {
              cause: sD
            })
          }
          if ("object" !== typeof ED || null === ED || Array.isArray(ED)) throw new kD.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: aD,
            name: cD,
            author: TD,
            description: vD,
            keepCircleShadows: nD
          } = ED;
          if (void 0 === aD) throw new kD.d("shaderPack:loadNoApiVersion", {
            version: String(mD.c)
          });
          if (!(0, mD.i)(aD)) throw new kD.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(aD),
            version: String(mD.c)
          });
          if ("string" !== typeof cD || "" === cD.trim()) throw new kD.d("shaderPack:loadNoName");
          if (void 0 !== TD && null !== TD && "string" !== typeof TD) throw new kD.d("shaderPack:loadAuthorNotString");
          if (void 0 !== vD && null !== vD && "string" !== typeof vD) throw new kD.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== nD && "boolean" !== typeof nD) throw new kD.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: aD,
            name: cD,
            author: "string" === typeof TD ? TD : null,
            description: "string" === typeof vD && "" !== vD.trim() ? vD : null,
            keepCircleShadows: !0 === nD
          }
        }(yD(vD, TD.path)),
        ID = ED.filter((DD => DD.path.toLowerCase().endsWith(".wgsl"))).sort(((DD, ED) => (0, cD.p)(DD.path, ED.path)));
      if (0 === ID.length) throw new kD.d("shaderPack:loadNoWgsl");
      if (ID.length > cD.d) throw new kD.d("shaderPack:loadTooManyWgsl", {
        count: String(cD.d)
      });
      const uD = ID.find(((DD, ED) => ED > 0 && DD.path === ID[ED - 1].path));
      if (uD) throw new kD.d("shaderPack:loadDuplicatePath", {
        path: uD.path
      });
      const SD = [];
      let CD = cD.f;
      for (const mD of ID) {
        const DD = await mD.read(CD);
        if (null === DD) throw new kD.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(cD.f / 1024)
        });
        CD -= DD.byteLength, SD.push({
          path: mD.path,
          source: yD(DD, mD.path)
        })
      }
      return {
        manifest: sD,
        files: SD
      }
    }

    function yD(DD, ED) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(DD)
      } catch (aD) {
        throw new kD.d("shaderPack:loadNotUtf8", {
          path: ED
        }, {
          cause: aD
        })
      }
    }
  },
  11122: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      forgetOwnShaderPack: () => wD,
      forgetShaderPackActiveHint: () => BD,
      isOtherApiVersion: () => HD,
      isShaderPackActive: () => tD,
      loadOwnShaderPack: () => WD,
      pageShaderPackValidationVersion: () => QD,
      reconcileStoredShaderPackHint: () => qD,
      removeShaderPack: () => ND,
      removeShaderPackIf: () => GD,
      replaceShaderPack: () => MD,
      restoreOwnShaderPack: () => bD,
      saveShaderPack: () => VD,
      shaderPackNeedsCheck: () => rD,
      storedPackOutcome: () => KD,
      storedShaderPackFiles: () => CD,
      switchShaderPack: () => eD,
      toStoredShaderPack: () => SD
    });
    var cD = aD(8818),
      mD = aD(8816),
      kD = aD(44),
      TD = aD(6507),
      vD = aD(1080),
      nD = aD(6470),
      sD = aD(11129),
      ID = aD(11104);
    const uD = "shaderPackOwn";
    let yD = null;

    function SD(DD, ED, aD) {
      return {
        manifest: DD.manifest,
        files: (0, cD.B)(DD.files),
        validation: ED,
        ...aD && {
          listing: aD
        }
      }
    }

    function CD(DD) {
      return Object.keys(DD.files).map((ED => ({
        path: ED,
        source: DD.files[ED]
      })))
    }
    let FD = Promise.resolve();

    function jD(DD) {
      const ED = FD.then(DD);
      return FD = ED.catch((() => {})), ED
    }

    function VD(DD, ED) {
      return jD((async () => {
        const aD = await AD(DD, ED);
        return aD && void 0 === DD.preset && await kD.d.removeItem(uD), aD
      }))
    }

    function eD(DD, ED) {
      return jD((async () => {
        const aD = await (0, sD.g)(!0);
        return !(null !== aD && void 0 === aD.preset && !await kD.d.setItem(uD, aD)) && (null === DD ? (await PD(), !0) : AD(DD, ED))
      }))
    }

    function bD(DD) {
      return jD((async () => {
        var ED;
        const aD = null !== (ED = await kD.d.getItem(uD)) && void 0 !== ED ? ED : null;
        return null !== aD && await AD(aD, DD) ? (await kD.d.removeItem(uD), aD) : null
      }))
    }
    async function WD() {
      var DD;
      return null !== (DD = await kD.d.getItem(uD)) && void 0 !== DD ? DD : null
    }

    function wD() {
      return jD((async () => {
        await kD.d.removeItem(uD)
      }))
    }

    function MD(DD, ED, aD) {
      return jD((async () => JSON.stringify(await (0, sD.g)()) === JSON.stringify(DD) && (null === ED ? (await PD(), !0) : AD(ED, aD))))
    }
    async function AD(DD, ED) {
      const aD = await kD.d.setItem(sD.d, DD);
      return aD && JD(DD, ED), aD
    }
    async function PD() {
      await kD.d.removeItem(sD.d), (0, vD.i)(null)
    }

    function ND() {
      return jD(PD)
    }

    function GD(DD) {
      return jD((async () => {
        const ED = await (0, sD.g)(!0);
        return !(null === ED || !DD(ED)) && (await PD(), !0)
      }))
    }

    function tD(DD, ED) {
      return "active" === KD(DD, ED).kind
    }

    function KD(DD, ED) {
      var aD;
      if (null === DD) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, TD.n)(DD)) return {
        kind: "active"
      };
      if (HD(DD)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (aD = DD.validation) || void 0 === aD ? void 0 : aD.ok) && (DD.validation.failedInGame || !DD.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ED) return {
        kind: "none",
        reason: "noCompiler"
      };
      const cD = rD(DD, ED);
      return !cD && DD.validation.ok ? {
        kind: "active"
      } : void 0 !== DD.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: cD ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function HD(DD) {
      return !(0, mD.i)(DD.manifest.apiVersion)
    }

    function QD(DD) {
      return yD ??= DD.Aq((0, ID.shaderPackTextures)()), yD
    }

    function rD(DD, ED) {
      var aD;
      return (null === (aD = DD.validation) || void 0 === aD ? void 0 : aD.headerVersion) !== QD(ED)
    }

    function qD(DD) {
      return jD((async () => {
        const ED = await (0, sD.g)(!0);
        (null !== DD || null !== ED && null !== (0, TD.o)(ED)) && JD(ED, DD)
      }))
    }

    function BD() {
      return jD((async () => {
        (0, vD.i)(null)
      }))
    }

    function JD(DD, ED) {
      null !== DD && tD(DD, ED) && !(0, nD.shaderPackPresetTestStopsForcing)(DD) ? (0, vD.i)(null !== (0, TD.o)(DD) ? "builtIn" : "active") : (0, vD.i)(null)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);