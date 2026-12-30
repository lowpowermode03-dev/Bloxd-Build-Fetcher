export const id = 203;
export const ids = [203, 211];
export const modules = {
  11086: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      SHADER_PACK_PRESETS: () => Ym,
      isShaderPackPreset: () => cm,
      loadShaderPackPreset: () => ym,
      shippedPresetOf: () => Km,
      toStoredPreset: () => em,
      turnOffFailedPreset: () => bm,
      withCurrentPreset: () => Fm
    });
    var am = Qm(11055),
      Xm = Qm(11093),
      Om = Qm(11097),
      nm = Qm(1210),
      gm = Qm(6520);
    const Ym = ["low", "high", "ultra"];

    function cm(mm) {
      return Ym.includes(mm)
    }

    function Km(mm) {
      return cm(mm.preset) ? mm.preset : void 0
    }
    async function ym(mm) {
      const {
        PRESET_SOURCES: xm
      } = await Qm.e(343).then((() => Qm(44308)));
      return (0, am.h)(xm[mm])
    }

    function em(mm, xm, Qm) {
      return {
        ...(0, Xm.toStoredShaderPack)(mm, xm),
        preset: Qm
      }
    }
    async function Fm(mm, xm) {
      if (!cm(mm.preset)) return mm;
      const Qm = await Vm(mm.preset);
      return null === Qm || Dm(mm, Qm) && !(0, gm.v)(mm.validation) ? mm : await (0, Xm.replaceShaderPack)(mm, Qm, xm) ? Qm : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), mm)
    }
    async function bm(mm) {
      var xm, Qm;
      if (!cm(mm.preset)) return;
      const am = null !== (0, gm.n)(mm),
        Ym = am ? await Vm(mm.preset) : null,
        Km = await (0, Om.d)(!0);
      if ((null === Km || void 0 === Km ? void 0 : Km.preset) !== mm.preset) return;
      if (!am && (!0 !== (null === (xm = Km.validation) || void 0 === xm ? void 0 : xm.ok) || !Dm(Km, mm))) return;
      const ym = null !== Ym && void 0 !== Ym ? Ym : Km,
        em = {
          clientBuild: (0, nm.e)()
        };
      await (0, Xm.replaceShaderPack)(Km, {
        ...ym,
        validation: {
          ...null !== (Qm = Km.validation) && void 0 !== Qm ? Qm : gm.b,
          ok: !1,
          failedInGame: em
        }
      }, null)
    }
    async function Vm(mm) {
      try {
        return em(await ym(mm), null, mm)
      } catch (xm) {
        return console.error(`Failed to load shader pack preset ${mm}`, xm), null
      }
    }

    function Dm(mm, xm) {
      const Qm = Object.keys(mm.files);
      return JSON.stringify(mm.manifest) === JSON.stringify(xm.manifest) && Qm.length === Object.keys(xm.files).length && Qm.every((Qm => Object.hasOwn(xm.files, Qm) && mm.files[Qm] === xm.files[Qm]))
    }
  },
  11055: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      h: () => Km
    });
    var am = Qm(8762),
      Xm = Qm(8753),
      Om = Qm(6811);
    const nm = 33554432,
      gm = 1024,
      Ym = 65536;
    async function cm(mm) {
      const xm = (0, Om.s)(mm);
      if (xm) {
        if (xm.size > nm) throw new Om.c("shaderPack:loadZipTooBig", {
          megabytes: String(nm / 1048576)
        });
        return async function(mm) {
          return ym((0, Om.k)(mm, gm).map((xm => ({
            path: xm.path,
            read: Qm => (0, Om.o)(mm, xm, Qm)
          }))))
        }(new Uint8Array(await xm.arrayBuffer()))
      }
      return ym(mm.map((mm => ({
        path: (0, Om.l)(mm),
        read: xm => async function(mm, xm) {
          return mm.size > xm ? null : new Uint8Array(await mm.arrayBuffer())
        }(mm, xm)
      }))))
    }
    async function Km(mm) {
      return ym(Object.keys(mm).map((xm => {
        const Qm = (new TextEncoder).encode(mm[xm]);
        return {
          path: xm,
          read: async mm => Qm.byteLength > mm ? null : Qm
        }
      })))
    }
    async function ym(mm) {
      const xm = function(mm) {
          const xm = mm.length > 0 ? mm[0].path.indexOf("/") : -1;
          if (-1 === xm) return mm;
          const Qm = mm[0].path.slice(0, xm + 1);
          if (!mm.every((mm => mm.path.startsWith(Qm)))) return mm;
          return mm.map((mm => ({
            ...mm,
            path: mm.path.slice(Qm.length)
          })))
        }(mm.filter((mm => !(0, Om.g)(mm.path)))),
        Qm = xm.filter((mm => "pack.json" === mm.path.toLowerCase()));
      if (0 === Qm.length) throw new Om.c("shaderPack:loadNoManifest");
      if (Qm.length > 1) throw new Om.c("shaderPack:loadDuplicateManifest");
      const nm = Qm[0],
        gm = await nm.read(Ym);
      if (null === gm) throw new Om.c("shaderPack:loadManifestTooBig", {
        kilobytes: String(Ym / 1024)
      });
      const cm = function(mm) {
          let xm;
          try {
            xm = JSON.parse(mm)
          } catch (cm) {
            throw new Om.c("shaderPack:loadManifestNotJson", {
              error: cm.message
            }, {
              cause: cm
            })
          }
          if ("object" !== typeof xm || null === xm || Array.isArray(xm)) throw new Om.c("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Qm,
            name: am,
            author: nm,
            description: gm,
            keepCircleShadows: Ym
          } = xm;
          if (void 0 === Qm) throw new Om.c("shaderPack:loadNoApiVersion", {
            version: String(Xm.d)
          });
          if (!(0, Xm.j)(Qm)) throw new Om.c("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Qm),
            version: String(Xm.d)
          });
          if ("string" !== typeof am || "" === am.trim()) throw new Om.c("shaderPack:loadNoName");
          if (void 0 !== nm && null !== nm && "string" !== typeof nm) throw new Om.c("shaderPack:loadAuthorNotString");
          if (void 0 !== gm && null !== gm && "string" !== typeof gm) throw new Om.c("shaderPack:loadDescriptionNotString");
          if (void 0 !== Ym && "boolean" !== typeof Ym) throw new Om.c("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Qm,
            name: am,
            author: "string" === typeof nm ? nm : null,
            description: "string" === typeof gm && "" !== gm.trim() ? gm : null,
            keepCircleShadows: !0 === Ym
          }
        }(em(gm, nm.path)),
        Km = xm.filter((mm => mm.path.toLowerCase().endsWith(".wgsl"))).sort(((mm, xm) => (0, am.n)(mm.path, xm.path)));
      if (0 === Km.length) throw new Om.c("shaderPack:loadNoWgsl");
      if (Km.length > am.e) throw new Om.c("shaderPack:loadTooManyWgsl", {
        count: String(am.e)
      });
      const ym = Km.find(((mm, xm) => xm > 0 && mm.path === Km[xm - 1].path));
      if (ym) throw new Om.c("shaderPack:loadDuplicatePath", {
        path: ym.path
      });
      const Fm = [];
      let bm = am.h;
      for (const Xm of Km) {
        const mm = await Xm.read(bm);
        if (null === mm) throw new Om.c("shaderPack:loadSourceTooBig", {
          kilobytes: String(am.h / 1024)
        });
        bm -= mm.byteLength, Fm.push({
          path: Xm.path,
          source: em(mm, Xm.path)
        })
      }
      return {
        manifest: cm,
        files: Fm
      }
    }

    function em(mm, xm) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(mm)
      } catch (Qm) {
        throw new Om.c("shaderPack:loadNotUtf8", {
          path: xm
        }, {
          cause: Qm
        })
      }
    }
  },
  11093: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      forgetOwnShaderPack: () => Am,
      forgetShaderPackActiveHint: () => Um,
      isOtherApiVersion: () => sm,
      isShaderPackActive: () => rm,
      loadOwnShaderPack: () => Jm,
      pageShaderPackValidationVersion: () => Gm,
      reconcileStoredShaderPackHint: () => hm,
      removeShaderPack: () => Sm,
      removeShaderPackIf: () => Tm,
      replaceShaderPack: () => Zm,
      restoreOwnShaderPack: () => tm,
      saveShaderPack: () => um,
      shaderPackNeedsCheck: () => fm,
      storedPackOutcome: () => dm,
      storedShaderPackFiles: () => bm,
      switchShaderPack: () => Pm,
      toStoredShaderPack: () => Fm
    });
    var am = Qm(8762),
      Xm = Qm(8753),
      Om = Qm(32),
      nm = Qm(6520),
      gm = Qm(1067),
      Ym = Qm(6464),
      cm = Qm(11097),
      Km = Qm(11074);
    const ym = "shaderPackOwn";
    let em = null;

    function Fm(mm, xm, Qm) {
      return {
        manifest: mm.manifest,
        files: (0, am.v)(mm.files),
        validation: xm,
        ...Qm && {
          listing: Qm
        }
      }
    }

    function bm(mm) {
      return Object.keys(mm.files).map((xm => ({
        path: xm,
        source: mm.files[xm]
      })))
    }
    let Vm = Promise.resolve();

    function Dm(mm) {
      const xm = Vm.then(mm);
      return Vm = xm.catch((() => {})), xm
    }

    function um(mm, xm) {
      return Dm((async () => {
        const Qm = await km(mm, xm);
        return Qm && void 0 === mm.preset && await Om.e.removeItem(ym), Qm
      }))
    }

    function Pm(mm, xm) {
      return Dm((async () => {
        const Qm = await (0, cm.d)(!0);
        return !(null !== Qm && void 0 === Qm.preset && !await Om.e.setItem(ym, Qm)) && (null === mm ? (await om(), !0) : km(mm, xm))
      }))
    }

    function tm(mm) {
      return Dm((async () => {
        var xm;
        const Qm = null !== (xm = await Om.e.getItem(ym)) && void 0 !== xm ? xm : null;
        return null !== Qm && await km(Qm, mm) ? (await Om.e.removeItem(ym), Qm) : null
      }))
    }
    async function Jm() {
      var mm;
      return null !== (mm = await Om.e.getItem(ym)) && void 0 !== mm ? mm : null
    }

    function Am() {
      return Dm((async () => {
        await Om.e.removeItem(ym)
      }))
    }

    function Zm(mm, xm, Qm) {
      return Dm((async () => JSON.stringify(await (0, cm.d)()) === JSON.stringify(mm) && (null === xm ? (await om(), !0) : km(xm, Qm))))
    }
    async function km(mm, xm) {
      const Qm = await Om.e.setItem(cm.b, mm);
      return Qm && Nm(mm, xm), Qm
    }
    async function om() {
      await Om.e.removeItem(cm.b), (0, gm.k)(null)
    }

    function Sm() {
      return Dm(om)
    }

    function Tm(mm) {
      return Dm((async () => {
        const xm = await (0, cm.d)(!0);
        return !(null === xm || !mm(xm)) && (await om(), !0)
      }))
    }

    function rm(mm, xm) {
      return "active" === dm(mm, xm).kind
    }

    function dm(mm, xm) {
      var Qm;
      if (null === mm) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, nm.j)(mm)) return {
        kind: "active"
      };
      if (sm(mm)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === xm) return {
        kind: "none",
        reason: "noCompiler"
      };
      const am = fm(mm, xm);
      return !am && mm.validation.ok ? {
        kind: "active"
      } : void 0 !== mm.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: am ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function sm(mm) {
      return !(0, Xm.j)(mm.manifest.apiVersion)
    }

    function Gm(mm) {
      return em ??= mm.oN((0, Km.shaderPackTextures)()), em
    }

    function fm(mm, xm) {
      var Qm;
      return (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.headerVersion) !== Gm(xm)
    }

    function hm(mm) {
      return Dm((async () => {
        const xm = await (0, cm.d)(!0);
        (null !== mm || null !== xm && null !== (0, nm.n)(xm)) && Nm(xm, mm)
      }))
    }

    function Um() {
      return Dm((async () => {
        (0, gm.k)(null)
      }))
    }

    function Nm(mm, xm) {
      null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);