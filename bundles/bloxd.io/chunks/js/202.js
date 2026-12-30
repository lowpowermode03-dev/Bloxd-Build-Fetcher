export const id = 202;
export const ids = [202, 210];
export const modules = {
  11102: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      SHADER_PACK_PRESETS: () => Pm,
      isShaderPackPreset: () => Lm,
      loadShaderPackPreset: () => hm,
      shippedPresetOf: () => Fm,
      toStoredPreset: () => bm,
      turnOffFailedPreset: () => km,
      withCurrentPreset: () => am
    });
    var dm = Um(11052),
      xm = Um(11107),
      Am = Um(11114),
      Dm = Um(1207),
      Bm = Um(6435);
    const Pm = ["low", "high", "ultra"];

    function Lm(mm) {
      return Pm.includes(mm)
    }

    function Fm(mm) {
      return Lm(mm.preset) ? mm.preset : void 0
    }
    async function hm(mm) {
      const {
        PRESET_SOURCES: Hm
      } = await Um.e(341).then((() => Um(44667)));
      return (0, dm.f)(Hm[mm])
    }

    function bm(mm, Hm, Um) {
      return {
        ...(0, xm.toStoredShaderPack)(mm, Hm),
        preset: Um
      }
    }
    async function am(mm, Hm) {
      if (!Lm(mm.preset)) return mm;
      const Um = await Rm(mm.preset);
      return null === Um || lm(mm, Um) && !(0, Bm.o)(mm.validation) ? mm : await (0, xm.replaceShaderPack)(mm, Um, Hm) ? Um : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), mm)
    }
    async function km(mm) {
      var Hm, Um;
      if (!Lm(mm.preset)) return;
      const dm = null !== (0, Bm.i)(mm),
        Pm = dm ? await Rm(mm.preset) : null,
        Fm = await (0, Am.f)(!0);
      if ((null === Fm || void 0 === Fm ? void 0 : Fm.preset) !== mm.preset) return;
      if (!dm && (!0 !== (null === (Hm = Fm.validation) || void 0 === Hm ? void 0 : Hm.ok) || !lm(Fm, mm))) return;
      const hm = null !== Pm && void 0 !== Pm ? Pm : Fm,
        bm = {
          clientBuild: (0, Dm.f)()
        };
      await (0, xm.replaceShaderPack)(Fm, {
        ...hm,
        validation: {
          ...null !== (Um = Fm.validation) && void 0 !== Um ? Um : Bm.b,
          ok: !1,
          failedInGame: bm
        }
      }, null)
    }
    async function Rm(mm) {
      try {
        return bm(await hm(mm), null, mm)
      } catch (Hm) {
        return console.error(`Failed to load shader pack preset ${mm}`, Hm), null
      }
    }

    function lm(mm, Hm) {
      const Um = Object.keys(mm.files);
      return JSON.stringify(mm.manifest) === JSON.stringify(Hm.manifest) && Um.length === Object.keys(Hm.files).length && Um.every((Um => Object.hasOwn(Hm.files, Um) && mm.files[Um] === Hm.files[Um]))
    }
  },
  11052: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      f: () => Fm
    });
    var dm = Um(8818),
      xm = Um(8811),
      Am = Um(6756);
    const Dm = 33554432,
      Bm = 1024,
      Pm = 65536;
    async function Lm(mm) {
      const Hm = (0, Am.n)(mm);
      if (Hm) {
        if (Hm.size > Dm) throw new Am.b("shaderPack:loadZipTooBig", {
          megabytes: String(Dm / 1048576)
        });
        return async function(mm) {
          return hm((0, Am.g)(mm, Bm).map((Hm => ({
            path: Hm.path,
            read: Um => (0, Am.k)(mm, Hm, Um)
          }))))
        }(new Uint8Array(await Hm.arrayBuffer()))
      }
      return hm(mm.map((mm => ({
        path: (0, Am.i)(mm),
        read: Hm => async function(mm, Hm) {
          return mm.size > Hm ? null : new Uint8Array(await mm.arrayBuffer())
        }(mm, Hm)
      }))))
    }
    async function Fm(mm) {
      return hm(Object.keys(mm).map((Hm => {
        const Um = (new TextEncoder).encode(mm[Hm]);
        return {
          path: Hm,
          read: async mm => Um.byteLength > mm ? null : Um
        }
      })))
    }
    async function hm(mm) {
      const Hm = function(mm) {
          const Hm = mm.length > 0 ? mm[0].path.indexOf("/") : -1;
          if (-1 === Hm) return mm;
          const Um = mm[0].path.slice(0, Hm + 1);
          if (!mm.every((mm => mm.path.startsWith(Um)))) return mm;
          return mm.map((mm => ({
            ...mm,
            path: mm.path.slice(Um.length)
          })))
        }(mm.filter((mm => !(0, Am.f)(mm.path)))),
        Um = Hm.filter((mm => "pack.json" === mm.path.toLowerCase()));
      if (0 === Um.length) throw new Am.b("shaderPack:loadNoManifest");
      if (Um.length > 1) throw new Am.b("shaderPack:loadDuplicateManifest");
      const Dm = Um[0],
        Bm = await Dm.read(Pm);
      if (null === Bm) throw new Am.b("shaderPack:loadManifestTooBig", {
        kilobytes: String(Pm / 1024)
      });
      const Lm = function(mm) {
          let Hm;
          try {
            Hm = JSON.parse(mm)
          } catch (Lm) {
            throw new Am.b("shaderPack:loadManifestNotJson", {
              error: Lm.message
            }, {
              cause: Lm
            })
          }
          if ("object" !== typeof Hm || null === Hm || Array.isArray(Hm)) throw new Am.b("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Um,
            name: dm,
            author: Dm,
            description: Bm,
            keepCircleShadows: Pm
          } = Hm;
          if (void 0 === Um) throw new Am.b("shaderPack:loadNoApiVersion", {
            version: String(xm.d)
          });
          if (!(0, xm.i)(Um)) throw new Am.b("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Um),
            version: String(xm.d)
          });
          if ("string" !== typeof dm || "" === dm.trim()) throw new Am.b("shaderPack:loadNoName");
          if (void 0 !== Dm && null !== Dm && "string" !== typeof Dm) throw new Am.b("shaderPack:loadAuthorNotString");
          if (void 0 !== Bm && null !== Bm && "string" !== typeof Bm) throw new Am.b("shaderPack:loadDescriptionNotString");
          if (void 0 !== Pm && "boolean" !== typeof Pm) throw new Am.b("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Um,
            name: dm,
            author: "string" === typeof Dm ? Dm : null,
            description: "string" === typeof Bm && "" !== Bm.trim() ? Bm : null,
            keepCircleShadows: !0 === Pm
          }
        }(bm(Bm, Dm.path)),
        Fm = Hm.filter((mm => mm.path.toLowerCase().endsWith(".wgsl"))).sort(((mm, Hm) => (0, dm.r)(mm.path, Hm.path)));
      if (0 === Fm.length) throw new Am.b("shaderPack:loadNoWgsl");
      if (Fm.length > dm.c) throw new Am.b("shaderPack:loadTooManyWgsl", {
        count: String(dm.c)
      });
      const hm = Fm.find(((mm, Hm) => Hm > 0 && mm.path === Fm[Hm - 1].path));
      if (hm) throw new Am.b("shaderPack:loadDuplicatePath", {
        path: hm.path
      });
      const am = [];
      let km = dm.g;
      for (const xm of Fm) {
        const mm = await xm.read(km);
        if (null === mm) throw new Am.b("shaderPack:loadSourceTooBig", {
          kilobytes: String(dm.g / 1024)
        });
        km -= mm.byteLength, am.push({
          path: xm.path,
          source: bm(mm, xm.path)
        })
      }
      return {
        manifest: Lm,
        files: am
      }
    }

    function bm(mm, Hm) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(mm)
      } catch (Um) {
        throw new Am.b("shaderPack:loadNotUtf8", {
          path: Hm
        }, {
          cause: Um
        })
      }
    }
  },
  11107: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      forgetOwnShaderPack: () => Mm,
      forgetShaderPackActiveHint: () => zm,
      isOtherApiVersion: () => Zm,
      isShaderPackActive: () => tm,
      loadOwnShaderPack: () => pm,
      pageShaderPackValidationVersion: () => Cm,
      reconcileStoredShaderPackHint: () => om,
      removeShaderPack: () => cm,
      removeShaderPackIf: () => Xm,
      replaceShaderPack: () => Km,
      restoreOwnShaderPack: () => sm,
      saveShaderPack: () => Im,
      shaderPackNeedsCheck: () => nm,
      storedPackOutcome: () => jm,
      storedShaderPackFiles: () => km,
      switchShaderPack: () => Nm,
      toStoredShaderPack: () => am
    });
    var dm = Um(8818),
      xm = Um(8811),
      Am = Um(25),
      Dm = Um(6435),
      Bm = Um(1072),
      Pm = Um(6392),
      Lm = Um(11114),
      Fm = Um(11078);
    const hm = "shaderPackOwn";
    let bm = null;

    function am(mm, Hm, Um) {
      return {
        manifest: mm.manifest,
        files: (0, dm.A)(mm.files),
        validation: Hm,
        ...Um && {
          listing: Um
        }
      }
    }

    function km(mm) {
      return Object.keys(mm.files).map((Hm => ({
        path: Hm,
        source: mm.files[Hm]
      })))
    }
    let Rm = Promise.resolve();

    function lm(mm) {
      const Hm = Rm.then(mm);
      return Rm = Hm.catch((() => {})), Hm
    }

    function Im(mm, Hm) {
      return lm((async () => {
        const Um = await Qm(mm, Hm);
        return Um && void 0 === mm.preset && await Am.e.removeItem(hm), Um
      }))
    }

    function Nm(mm, Hm) {
      return lm((async () => {
        const Um = await (0, Lm.f)(!0);
        return !(null !== Um && void 0 === Um.preset && !await Am.e.setItem(hm, Um)) && (null === mm ? (await qm(), !0) : Qm(mm, Hm))
      }))
    }

    function sm(mm) {
      return lm((async () => {
        var Hm;
        const Um = null !== (Hm = await Am.e.getItem(hm)) && void 0 !== Hm ? Hm : null;
        return null !== Um && await Qm(Um, mm) ? (await Am.e.removeItem(hm), Um) : null
      }))
    }
    async function pm() {
      var mm;
      return null !== (mm = await Am.e.getItem(hm)) && void 0 !== mm ? mm : null
    }

    function Mm() {
      return lm((async () => {
        await Am.e.removeItem(hm)
      }))
    }

    function Km(mm, Hm, Um) {
      return lm((async () => JSON.stringify(await (0, Lm.f)()) === JSON.stringify(mm) && (null === Hm ? (await qm(), !0) : Qm(Hm, Um))))
    }
    async function Qm(mm, Hm) {
      const Um = await Am.e.setItem(Lm.e, mm);
      return Um && Jm(mm, Hm), Um
    }
    async function qm() {
      await Am.e.removeItem(Lm.e), (0, Bm.h)(null)
    }

    function cm() {
      return lm(qm)
    }

    function Xm(mm) {
      return lm((async () => {
        const Hm = await (0, Lm.f)(!0);
        return !(null === Hm || !mm(Hm)) && (await qm(), !0)
      }))
    }

    function tm(mm, Hm) {
      return "active" === jm(mm, Hm).kind
    }

    function jm(mm, Hm) {
      var Um;
      if (null === mm) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Dm.e)(mm)) return {
        kind: "active"
      };
      if (Zm(mm)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Um = mm.validation) || void 0 === Um ? void 0 : Um.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Hm) return {
        kind: "none",
        reason: "noCompiler"
      };
      const dm = nm(mm, Hm);
      return !dm && mm.validation.ok ? {
        kind: "active"
      } : void 0 !== mm.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: dm ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Zm(mm) {
      return !(0, xm.i)(mm.manifest.apiVersion)
    }

    function Cm(mm) {
      return bm ??= mm.jT((0, Fm.shaderPackTextures)()), bm
    }

    function nm(mm, Hm) {
      var Um;
      return (null === (Um = mm.validation) || void 0 === Um ? void 0 : Um.headerVersion) !== Cm(Hm)
    }

    function om(mm) {
      return lm((async () => {
        const Hm = await (0, Lm.f)(!0);
        (null !== mm || null !== Hm && null !== (0, Dm.i)(Hm)) && Jm(Hm, mm)
      }))
    }

    function zm() {
      return lm((async () => {
        (0, Bm.h)(null)
      }))
    }

    function Jm(mm, Hm) {
      null !== mm && tm(mm, Hm) && !(0, Pm.shaderPackPresetTestStopsForcing)(mm) ? (0, Bm.h)(null !== (0, Dm.i)(mm) ? "builtIn" : "active") : (0, Bm.h)(null)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);