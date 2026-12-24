export const id = 200;
export const ids = [200, 209];
export const modules = {
  10646: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      SHADER_PACK_PRESETS: () => Gi,
      isShaderPackPreset: () => Ii,
      loadShaderPackPreset: () => Si,
      shippedPresetOf: () => vi,
      toStoredPreset: () => Pi,
      turnOffFailedPreset: () => Zi,
      withCurrentPreset: () => Di
    });
    var ei = Ui(10603),
      Ri = Ui(10652),
      Wi = Ui(10660),
      mi = Ui(1208),
      li = Ui(6174);
    const Gi = ["low", "high", "ultra"];

    function Ii(ii) {
      return Gi.includes(ii)
    }

    function vi(ii) {
      return Ii(ii.preset) ? ii.preset : void 0
    }
    async function Si(ii) {
      const {
        PRESET_SOURCES: ui
      } = await Ui.e(338).then((() => Ui(43861)));
      return (0, ei.d)(ui[ii])
    }

    function Pi(ii, ui, Ui) {
      return {
        ...(0, Ri.toStoredShaderPack)(ii, ui),
        preset: Ui
      }
    }
    async function Di(ii, ui) {
      if (!Ii(ii.preset)) return ii;
      const Ui = await Xi(ii.preset);
      return null === Ui || Qi(ii, Ui) && !(0, li.u)(ii.validation) ? ii : await (0, Ri.replaceShaderPack)(ii, Ui, ui) ? Ui : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ii)
    }
    async function Zi(ii) {
      var ui, Ui;
      if (!Ii(ii.preset)) return;
      const ei = null !== (0, li.n)(ii),
        Gi = ei ? await Xi(ii.preset) : null,
        vi = await (0, Wi.g)(!0);
      if ((null === vi || void 0 === vi ? void 0 : vi.preset) !== ii.preset) return;
      if (!ei && (!0 !== (null === (ui = vi.validation) || void 0 === ui ? void 0 : ui.ok) || !Qi(vi, ii))) return;
      const Si = null !== Gi && void 0 !== Gi ? Gi : vi,
        Pi = {
          clientBuild: (0, mi.g)()
        };
      await (0, Ri.replaceShaderPack)(vi, {
        ...Si,
        validation: {
          ...null !== (Ui = vi.validation) && void 0 !== Ui ? Ui : li.c,
          ok: !1,
          failedInGame: Pi
        }
      }, null)
    }
    async function Xi(ii) {
      try {
        return Pi(await Si(ii), null, ii)
      } catch (ui) {
        return console.error(`Failed to load shader pack preset ${ii}`, ui), null
      }
    }

    function Qi(ii, ui) {
      const Ui = Object.keys(ii.files);
      return JSON.stringify(ii.manifest) === JSON.stringify(ui.manifest) && Ui.length === Object.keys(ui.files).length && Ui.every((Ui => Object.hasOwn(ui.files, Ui) && ii.files[Ui] === ui.files[Ui]))
    }
  },
  10603: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      d: () => vi
    });
    var ei = Ui(8383),
      Ri = Ui(8378),
      Wi = Ui(6469);
    const mi = 33554432,
      li = 1024,
      Gi = 65536;
    async function Ii(ii) {
      const ui = (0, Wi.r)(ii);
      if (ui) {
        if (ui.size > mi) throw new Wi.e("shaderPack:loadZipTooBig", {
          megabytes: String(mi / 1048576)
        });
        return async function(ii) {
          return Si((0, Wi.j)(ii, li).map((ui => ({
            path: ui.path,
            read: Ui => (0, Wi.o)(ii, ui, Ui)
          }))))
        }(new Uint8Array(await ui.arrayBuffer()))
      }
      return Si(ii.map((ii => ({
        path: (0, Wi.n)(ii),
        read: ui => async function(ii, ui) {
          return ii.size > ui ? null : new Uint8Array(await ii.arrayBuffer())
        }(ii, ui)
      }))))
    }
    async function vi(ii) {
      return Si(Object.keys(ii).map((ui => {
        const Ui = (new TextEncoder).encode(ii[ui]);
        return {
          path: ui,
          read: async ii => Ui.byteLength > ii ? null : Ui
        }
      })))
    }
    async function Si(ii) {
      const ui = function(ii) {
          const ui = ii.length > 0 ? ii[0].path.indexOf("/") : -1;
          if (-1 === ui) return ii;
          const Ui = ii[0].path.slice(0, ui + 1);
          if (!ii.every((ii => ii.path.startsWith(Ui)))) return ii;
          return ii.map((ii => ({
            ...ii,
            path: ii.path.slice(Ui.length)
          })))
        }(ii.filter((ii => !(0, Wi.h)(ii.path)))),
        Ui = ui.filter((ii => "pack.json" === ii.path.toLowerCase()));
      if (0 === Ui.length) throw new Wi.e("shaderPack:loadNoManifest");
      if (Ui.length > 1) throw new Wi.e("shaderPack:loadDuplicateManifest");
      const mi = Ui[0],
        li = await mi.read(Gi);
      if (null === li) throw new Wi.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(Gi / 1024)
      });
      const Ii = function(ii) {
          let ui;
          try {
            ui = JSON.parse(ii)
          } catch (Ii) {
            throw new Wi.e("shaderPack:loadManifestNotJson", {
              error: Ii.message
            }, {
              cause: Ii
            })
          }
          if ("object" !== typeof ui || null === ui || Array.isArray(ui)) throw new Wi.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Ui,
            name: ei,
            author: mi,
            description: li,
            keepCircleShadows: Gi
          } = ui;
          if (void 0 === Ui) throw new Wi.e("shaderPack:loadNoApiVersion", {
            version: String(Ri.c)
          });
          if (!(0, Ri.i)(Ui)) throw new Wi.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Ui),
            version: String(Ri.c)
          });
          if ("string" !== typeof ei || "" === ei.trim()) throw new Wi.e("shaderPack:loadNoName");
          if (void 0 !== mi && null !== mi && "string" !== typeof mi) throw new Wi.e("shaderPack:loadAuthorNotString");
          if (void 0 !== li && null !== li && "string" !== typeof li) throw new Wi.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== Gi && "boolean" !== typeof Gi) throw new Wi.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Ui,
            name: ei,
            author: "string" === typeof mi ? mi : null,
            description: "string" === typeof li && "" !== li.trim() ? li : null,
            keepCircleShadows: !0 === Gi
          }
        }(Pi(li, mi.path)),
        vi = ui.filter((ii => ii.path.toLowerCase().endsWith(".wgsl"))).sort(((ii, ui) => (0, ei.n)(ii.path, ui.path)));
      if (0 === vi.length) throw new Wi.e("shaderPack:loadNoWgsl");
      if (vi.length > ei.c) throw new Wi.e("shaderPack:loadTooManyWgsl", {
        count: String(ei.c)
      });
      const Si = vi.find(((ii, ui) => ui > 0 && ii.path === vi[ui - 1].path));
      if (Si) throw new Wi.e("shaderPack:loadDuplicatePath", {
        path: Si.path
      });
      const Di = [];
      let Zi = ei.e;
      for (const Ri of vi) {
        const ii = await Ri.read(Zi);
        if (null === ii) throw new Wi.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(ei.e / 1024)
        });
        Zi -= ii.byteLength, Di.push({
          path: Ri.path,
          source: Pi(ii, Ri.path)
        })
      }
      return {
        manifest: Ii,
        files: Di
      }
    }

    function Pi(ii, ui) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ii)
      } catch (Ui) {
        throw new Wi.e("shaderPack:loadNotUtf8", {
          path: ui
        }, {
          cause: Ui
        })
      }
    }
  },
  10652: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      forgetOwnShaderPack: () => Oi,
      forgetShaderPackActiveHint: () => fi,
      isOtherApiVersion: () => ni,
      isShaderPackActive: () => ki,
      loadOwnShaderPack: () => si,
      pageShaderPackValidationVersion: () => Vi,
      reconcileStoredShaderPackHint: () => Ei,
      removeShaderPack: () => gi,
      removeShaderPackIf: () => ri,
      replaceShaderPack: () => ti,
      restoreOwnShaderPack: () => di,
      saveShaderPack: () => zi,
      shaderPackNeedsCheck: () => Hi,
      storedPackOutcome: () => ji,
      storedShaderPackFiles: () => Zi,
      switchShaderPack: () => Yi,
      toStoredShaderPack: () => Di
    });
    var ei = Ui(8383),
      Ri = Ui(8378),
      Wi = Ui(45),
      mi = Ui(6174),
      li = Ui(1085),
      Gi = Ui(6131),
      Ii = Ui(10660),
      vi = Ui(10630);
    const Si = "shaderPackOwn";
    let Pi = null;

    function Di(ii, ui, Ui) {
      return {
        manifest: ii.manifest,
        files: (0, ei.z)(ii.files),
        validation: ui,
        ...Ui && {
          listing: Ui
        }
      }
    }

    function Zi(ii) {
      return Object.keys(ii.files).map((ui => ({
        path: ui,
        source: ii.files[ui]
      })))
    }
    let Xi = Promise.resolve();

    function Qi(ii) {
      const ui = Xi.then(ii);
      return Xi = ui.catch((() => {})), ui
    }

    function zi(ii, ui) {
      return Qi((async () => {
        const Ui = await Ti(ii, ui);
        return Ui && void 0 === ii.preset && await Wi.g.removeItem(Si), Ui
      }))
    }

    function Yi(ii, ui) {
      return Qi((async () => {
        const Ui = await (0, Ii.g)(!0);
        return !(null !== Ui && void 0 === Ui.preset && !await Wi.g.setItem(Si, Ui)) && (null === ii ? (await qi(), !0) : Ti(ii, ui))
      }))
    }

    function di(ii) {
      return Qi((async () => {
        var ui;
        const Ui = null !== (ui = await Wi.g.getItem(Si)) && void 0 !== ui ? ui : null;
        return null !== Ui && await Ti(Ui, ii) ? (await Wi.g.removeItem(Si), Ui) : null
      }))
    }
    async function si() {
      var ii;
      return null !== (ii = await Wi.g.getItem(Si)) && void 0 !== ii ? ii : null
    }

    function Oi() {
      return Qi((async () => {
        await Wi.g.removeItem(Si)
      }))
    }

    function ti(ii, ui, Ui) {
      return Qi((async () => JSON.stringify(await (0, Ii.g)()) === JSON.stringify(ii) && (null === ui ? (await qi(), !0) : Ti(ui, Ui))))
    }
    async function Ti(ii, ui) {
      const Ui = await Wi.g.setItem(Ii.d, ii);
      return Ui && Ni(ii, ui), Ui
    }
    async function qi() {
      await Wi.g.removeItem(Ii.d), (0, li.j)(null)
    }

    function gi() {
      return Qi(qi)
    }

    function ri(ii) {
      return Qi((async () => {
        const ui = await (0, Ii.g)(!0);
        return !(null === ui || !ii(ui)) && (await qi(), !0)
      }))
    }

    function ki(ii, ui) {
      return "active" === ji(ii, ui).kind
    }

    function ji(ii, ui) {
      var Ui;
      if (null === ii) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, mi.k)(ii)) return {
        kind: "active"
      };
      if (ni(ii)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.ok) && (ii.validation.failedInGame || !ii.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ui) return {
        kind: "none",
        reason: "noCompiler"
      };
      const ei = Hi(ii, ui);
      return !ei && ii.validation.ok ? {
        kind: "active"
      } : void 0 !== ii.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: ei ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function ni(ii) {
      return !(0, Ri.i)(ii.manifest.apiVersion)
    }

    function Vi(ii) {
      return Pi ??= ii.Py((0, vi.shaderPackTextures)()), Pi
    }

    function Hi(ii, ui) {
      var Ui;
      return (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.headerVersion) !== Vi(ui)
    }

    function Ei(ii) {
      return Qi((async () => {
        const ui = await (0, Ii.g)(!0);
        (null !== ii || null !== ui && null !== (0, mi.n)(ui)) && Ni(ui, ii)
      }))
    }

    function fi() {
      return Qi((async () => {
        (0, li.j)(null)
      }))
    }

    function Ni(ii, ui) {
      null !== ii && ki(ii, ui) && !(0, Gi.shaderPackPresetTestStopsForcing)(ii) ? (0, li.j)(null !== (0, mi.n)(ii) ? "builtIn" : "active") : (0, li.j)(null)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);