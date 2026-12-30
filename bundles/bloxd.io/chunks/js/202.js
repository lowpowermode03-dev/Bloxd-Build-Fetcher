export const id = 202;
export const ids = [202, 210];
export const modules = {
  11018: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      SHADER_PACK_PRESETS: () => Ww,
      isShaderPackPreset: () => Sw,
      loadShaderPackPreset: () => Hw,
      shippedPresetOf: () => Cw,
      toStoredPreset: () => bw,
      turnOffFailedPreset: () => Dw,
      withCurrentPreset: () => mw
    });
    var sw = xw(10977),
      Kw = xw(11021),
      ow = xw(11024),
      vw = xw(1279),
      Ow = xw(6421);
    const Ww = ["low", "high", "ultra"];

    function Sw(ww) {
      return Ww.includes(ww)
    }

    function Cw(ww) {
      return Sw(ww.preset) ? ww.preset : void 0
    }
    async function Hw(ww) {
      const {
        PRESET_SOURCES: dw
      } = await xw.e(341).then((() => xw(44376)));
      return (0, sw.f)(dw[ww])
    }

    function bw(ww, dw, xw) {
      return {
        ...(0, Kw.toStoredShaderPack)(ww, dw),
        preset: xw
      }
    }
    async function mw(ww, dw) {
      if (!Sw(ww.preset)) return ww;
      const xw = await Yw(ww.preset);
      return null === xw || tw(ww, xw) && !(0, Ow.r)(ww.validation) ? ww : await (0, Kw.replaceShaderPack)(ww, xw, dw) ? xw : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ww)
    }
    async function Dw(ww) {
      var dw, xw;
      if (!Sw(ww.preset)) return;
      const sw = null !== (0, Ow.l)(ww),
        Ww = sw ? await Yw(ww.preset) : null,
        Cw = await (0, ow.e)(!0);
      if ((null === Cw || void 0 === Cw ? void 0 : Cw.preset) !== ww.preset) return;
      if (!sw && (!0 !== (null === (dw = Cw.validation) || void 0 === dw ? void 0 : dw.ok) || !tw(Cw, ww))) return;
      const Hw = null !== Ww && void 0 !== Ww ? Ww : Cw,
        bw = {
          clientBuild: (0, vw.g)()
        };
      await (0, Kw.replaceShaderPack)(Cw, {
        ...Hw,
        validation: {
          ...null !== (xw = Cw.validation) && void 0 !== xw ? xw : Ow.c,
          ok: !1,
          failedInGame: bw
        }
      }, null)
    }
    async function Yw(ww) {
      try {
        return bw(await Hw(ww), null, ww)
      } catch (dw) {
        return console.error(`Failed to load shader pack preset ${ww}`, dw), null
      }
    }

    function tw(ww, dw) {
      const xw = Object.keys(ww.files);
      return JSON.stringify(ww.manifest) === JSON.stringify(dw.manifest) && xw.length === Object.keys(dw.files).length && xw.every((xw => Object.hasOwn(dw.files, xw) && ww.files[xw] === dw.files[xw]))
    }
  },
  10977: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      f: () => Cw
    });
    var sw = xw(8748),
      Kw = xw(8742),
      ow = xw(6713);
    const vw = 33554432,
      Ow = 1024,
      Ww = 65536;
    async function Sw(ww) {
      const dw = (0, ow.o)(ww);
      if (dw) {
        if (dw.size > vw) throw new ow.d("shaderPack:loadZipTooBig", {
          megabytes: String(vw / 1048576)
        });
        return async function(ww) {
          return Hw((0, ow.j)(ww, Ow).map((dw => ({
            path: dw.path,
            read: xw => (0, ow.n)(ww, dw, xw)
          }))))
        }(new Uint8Array(await dw.arrayBuffer()))
      }
      return Hw(ww.map((ww => ({
        path: (0, ow.l)(ww),
        read: dw => async function(ww, dw) {
          return ww.size > dw ? null : new Uint8Array(await ww.arrayBuffer())
        }(ww, dw)
      }))))
    }
    async function Cw(ww) {
      return Hw(Object.keys(ww).map((dw => {
        const xw = (new TextEncoder).encode(ww[dw]);
        return {
          path: dw,
          read: async ww => xw.byteLength > ww ? null : xw
        }
      })))
    }
    async function Hw(ww) {
      const dw = function(ww) {
          const dw = ww.length > 0 ? ww[0].path.indexOf("/") : -1;
          if (-1 === dw) return ww;
          const xw = ww[0].path.slice(0, dw + 1);
          if (!ww.every((ww => ww.path.startsWith(xw)))) return ww;
          return ww.map((ww => ({
            ...ww,
            path: ww.path.slice(xw.length)
          })))
        }(ww.filter((ww => !(0, ow.h)(ww.path)))),
        xw = dw.filter((ww => "pack.json" === ww.path.toLowerCase()));
      if (0 === xw.length) throw new ow.d("shaderPack:loadNoManifest");
      if (xw.length > 1) throw new ow.d("shaderPack:loadDuplicateManifest");
      const vw = xw[0],
        Ow = await vw.read(Ww);
      if (null === Ow) throw new ow.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(Ww / 1024)
      });
      const Sw = function(ww) {
          let dw;
          try {
            dw = JSON.parse(ww)
          } catch (Sw) {
            throw new ow.d("shaderPack:loadManifestNotJson", {
              error: Sw.message
            }, {
              cause: Sw
            })
          }
          if ("object" !== typeof dw || null === dw || Array.isArray(dw)) throw new ow.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: xw,
            name: sw,
            author: vw,
            description: Ow,
            keepCircleShadows: Ww
          } = dw;
          if (void 0 === xw) throw new ow.d("shaderPack:loadNoApiVersion", {
            version: String(Kw.e)
          });
          if (!(0, Kw.l)(xw)) throw new ow.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(xw),
            version: String(Kw.e)
          });
          if ("string" !== typeof sw || "" === sw.trim()) throw new ow.d("shaderPack:loadNoName");
          if (void 0 !== vw && null !== vw && "string" !== typeof vw) throw new ow.d("shaderPack:loadAuthorNotString");
          if (void 0 !== Ow && null !== Ow && "string" !== typeof Ow) throw new ow.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== Ww && "boolean" !== typeof Ww) throw new ow.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: xw,
            name: sw,
            author: "string" === typeof vw ? vw : null,
            description: "string" === typeof Ow && "" !== Ow.trim() ? Ow : null,
            keepCircleShadows: !0 === Ww
          }
        }(bw(Ow, vw.path)),
        Cw = dw.filter((ww => ww.path.toLowerCase().endsWith(".wgsl"))).sort(((ww, dw) => (0, sw.m)(ww.path, dw.path)));
      if (0 === Cw.length) throw new ow.d("shaderPack:loadNoWgsl");
      if (Cw.length > sw.b) throw new ow.d("shaderPack:loadTooManyWgsl", {
        count: String(sw.b)
      });
      const Hw = Cw.find(((ww, dw) => dw > 0 && ww.path === Cw[dw - 1].path));
      if (Hw) throw new ow.d("shaderPack:loadDuplicatePath", {
        path: Hw.path
      });
      const mw = [];
      let Dw = sw.f;
      for (const Kw of Cw) {
        const ww = await Kw.read(Dw);
        if (null === ww) throw new ow.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(sw.f / 1024)
        });
        Dw -= ww.byteLength, mw.push({
          path: Kw.path,
          source: bw(ww, Kw.path)
        })
      }
      return {
        manifest: Sw,
        files: mw
      }
    }

    function bw(ww, dw) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(ww)
      } catch (xw) {
        throw new ow.d("shaderPack:loadNotUtf8", {
          path: dw
        }, {
          cause: xw
        })
      }
    }
  },
  11021: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      forgetOwnShaderPack: () => Nw,
      forgetShaderPackActiveHint: () => jw,
      isOtherApiVersion: () => Uw,
      isShaderPackActive: () => pw,
      loadOwnShaderPack: () => Iw,
      pageShaderPackValidationVersion: () => iw,
      reconcileStoredShaderPackHint: () => Aw,
      removeShaderPack: () => fw,
      removeShaderPackIf: () => Jw,
      replaceShaderPack: () => Pw,
      restoreOwnShaderPack: () => Vw,
      saveShaderPack: () => Mw,
      shaderPackNeedsCheck: () => aw,
      storedPackOutcome: () => Tw,
      storedShaderPackFiles: () => Dw,
      switchShaderPack: () => nw,
      toStoredShaderPack: () => mw
    });
    var sw = xw(8748),
      Kw = xw(8742),
      ow = xw(30),
      vw = xw(6421),
      Ow = xw(1133),
      Ww = xw(6384),
      Sw = xw(11024),
      Cw = xw(11e3);
    const Hw = "shaderPackOwn";
    let bw = null;

    function mw(ww, dw, xw) {
      return {
        manifest: ww.manifest,
        files: (0, sw.w)(ww.files),
        validation: dw,
        ...xw && {
          listing: xw
        }
      }
    }

    function Dw(ww) {
      return Object.keys(ww.files).map((dw => ({
        path: dw,
        source: ww.files[dw]
      })))
    }
    let Yw = Promise.resolve();

    function tw(ww) {
      const dw = Yw.then(ww);
      return Yw = dw.catch((() => {})), dw
    }

    function Mw(ww, dw) {
      return tw((async () => {
        const xw = await yw(ww, dw);
        return xw && void 0 === ww.preset && await ow.h.removeItem(Hw), xw
      }))
    }

    function nw(ww, dw) {
      return tw((async () => {
        const xw = await (0, Sw.e)(!0);
        return !(null !== xw && void 0 === xw.preset && !await ow.h.setItem(Hw, xw)) && (null === ww ? (await Ew(), !0) : yw(ww, dw))
      }))
    }

    function Vw(ww) {
      return tw((async () => {
        var dw;
        const xw = null !== (dw = await ow.h.getItem(Hw)) && void 0 !== dw ? dw : null;
        return null !== xw && await yw(xw, ww) ? (await ow.h.removeItem(Hw), xw) : null
      }))
    }
    async function Iw() {
      var ww;
      return null !== (ww = await ow.h.getItem(Hw)) && void 0 !== ww ? ww : null
    }

    function Nw() {
      return tw((async () => {
        await ow.h.removeItem(Hw)
      }))
    }

    function Pw(ww, dw, xw) {
      return tw((async () => JSON.stringify(await (0, Sw.e)()) === JSON.stringify(ww) && (null === dw ? (await Ew(), !0) : yw(dw, xw))))
    }
    async function yw(ww, dw) {
      const xw = await ow.h.setItem(Sw.c, ww);
      return xw && hw(ww, dw), xw
    }
    async function Ew() {
      await ow.h.removeItem(Sw.c), (0, Ow.i)(null)
    }

    function fw() {
      return tw(Ew)
    }

    function Jw(ww) {
      return tw((async () => {
        const dw = await (0, Sw.e)(!0);
        return !(null === dw || !ww(dw)) && (await Ew(), !0)
      }))
    }

    function pw(ww, dw) {
      return "active" === Tw(ww, dw).kind
    }

    function Tw(ww, dw) {
      var xw;
      if (null === ww) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, vw.k)(ww)) return {
        kind: "active"
      };
      if (Uw(ww)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (xw = ww.validation) || void 0 === xw ? void 0 : xw.ok) && (ww.validation.failedInGame || !ww.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === dw) return {
        kind: "none",
        reason: "noCompiler"
      };
      const sw = aw(ww, dw);
      return !sw && ww.validation.ok ? {
        kind: "active"
      } : void 0 !== ww.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: sw ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Uw(ww) {
      return !(0, Kw.l)(ww.manifest.apiVersion)
    }

    function iw(ww) {
      return bw ??= ww.Mq((0, Cw.shaderPackTextures)()), bw
    }

    function aw(ww, dw) {
      var xw;
      return (null === (xw = ww.validation) || void 0 === xw ? void 0 : xw.headerVersion) !== iw(dw)
    }

    function Aw(ww) {
      return tw((async () => {
        const dw = await (0, Sw.e)(!0);
        (null !== ww || null !== dw && null !== (0, vw.l)(dw)) && hw(dw, ww)
      }))
    }

    function jw() {
      return tw((async () => {
        (0, Ow.i)(null)
      }))
    }

    function hw(ww, dw) {
      null !== ww && pw(ww, dw) && !(0, Ww.shaderPackPresetTestStopsForcing)(ww) ? (0, Ow.i)(null !== (0, vw.l)(ww) ? "builtIn" : "active") : (0, Ow.i)(null)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);