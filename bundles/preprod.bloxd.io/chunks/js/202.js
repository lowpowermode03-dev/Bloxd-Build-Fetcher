export const id = 202;
export const ids = [202, 210];
export const modules = {
  10911: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      SHADER_PACK_PRESETS: () => Zh,
      isShaderPackPreset: () => Rh,
      loadShaderPackPreset: () => oh,
      shippedPresetOf: () => nh,
      toStoredPreset: () => Wh,
      turnOffFailedPreset: () => Hh,
      withCurrentPreset: () => Th
    });
    var xh = Bh(10877),
      Vh = Bh(10913),
      kh = Bh(10922),
      Oh = Bh(1204),
      vh = Bh(6306);
    const Zh = ["low", "high", "ultra"];

    function Rh(hh) {
      return Zh.includes(hh)
    }

    function nh(hh) {
      return Rh(hh.preset) ? hh.preset : void 0
    }
    async function oh(hh) {
      const {
        PRESET_SOURCES: bh
      } = await Bh.e(341).then((() => Bh(44324)));
      return (0, xh.d)(bh[hh])
    }

    function Wh(hh, bh, Bh) {
      return {
        ...(0, Vh.toStoredShaderPack)(hh, bh),
        preset: Bh
      }
    }
    async function Th(hh, bh) {
      if (!Rh(hh.preset)) return hh;
      const Bh = await th(hh.preset);
      return null === Bh || fh(hh, Bh) && !(0, vh.s)(hh.validation) ? hh : await (0, Vh.replaceShaderPack)(hh, Bh, bh) ? Bh : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), hh)
    }
    async function Hh(hh) {
      var bh, Bh;
      if (!Rh(hh.preset)) return;
      const xh = null !== (0, vh.o)(hh),
        Zh = xh ? await th(hh.preset) : null,
        nh = await (0, kh.e)(!0);
      if ((null === nh || void 0 === nh ? void 0 : nh.preset) !== hh.preset) return;
      if (!xh && (!0 !== (null === (bh = nh.validation) || void 0 === bh ? void 0 : bh.ok) || !fh(nh, hh))) return;
      const oh = null !== Zh && void 0 !== Zh ? Zh : nh,
        Wh = {
          clientBuild: (0, Oh.e)()
        };
      await (0, Vh.replaceShaderPack)(nh, {
        ...oh,
        validation: {
          ...null !== (Bh = nh.validation) && void 0 !== Bh ? Bh : vh.c,
          ok: !1,
          failedInGame: Wh
        }
      }, null)
    }
    async function th(hh) {
      try {
        return Wh(await oh(hh), null, hh)
      } catch (bh) {
        return console.error(`Failed to load shader pack preset ${hh}`, bh), null
      }
    }

    function fh(hh, bh) {
      const Bh = Object.keys(hh.files);
      return JSON.stringify(hh.manifest) === JSON.stringify(bh.manifest) && Bh.length === Object.keys(bh.files).length && Bh.every((Bh => Object.hasOwn(bh.files, Bh) && hh.files[Bh] === bh.files[Bh]))
    }
  },
  10877: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      d: () => nh
    });
    var xh = Bh(8616),
      Vh = Bh(8612),
      kh = Bh(6666);
    const Oh = 33554432,
      vh = 1024,
      Zh = 65536;
    async function Rh(hh) {
      const bh = (0, kh.r)(hh);
      if (bh) {
        if (bh.size > Oh) throw new kh.e("shaderPack:loadZipTooBig", {
          megabytes: String(Oh / 1048576)
        });
        return async function(hh) {
          return oh((0, kh.j)(hh, vh).map((bh => ({
            path: bh.path,
            read: Bh => (0, kh.p)(hh, bh, Bh)
          }))))
        }(new Uint8Array(await bh.arrayBuffer()))
      }
      return oh(hh.map((hh => ({
        path: (0, kh.n)(hh),
        read: bh => async function(hh, bh) {
          return hh.size > bh ? null : new Uint8Array(await hh.arrayBuffer())
        }(hh, bh)
      }))))
    }
    async function nh(hh) {
      return oh(Object.keys(hh).map((bh => {
        const Bh = (new TextEncoder).encode(hh[bh]);
        return {
          path: bh,
          read: async hh => Bh.byteLength > hh ? null : Bh
        }
      })))
    }
    async function oh(hh) {
      const bh = function(hh) {
          const bh = hh.length > 0 ? hh[0].path.indexOf("/") : -1;
          if (-1 === bh) return hh;
          const Bh = hh[0].path.slice(0, bh + 1);
          if (!hh.every((hh => hh.path.startsWith(Bh)))) return hh;
          return hh.map((hh => ({
            ...hh,
            path: hh.path.slice(Bh.length)
          })))
        }(hh.filter((hh => !(0, kh.f)(hh.path)))),
        Bh = bh.filter((hh => "pack.json" === hh.path.toLowerCase()));
      if (0 === Bh.length) throw new kh.e("shaderPack:loadNoManifest");
      if (Bh.length > 1) throw new kh.e("shaderPack:loadDuplicateManifest");
      const Oh = Bh[0],
        vh = await Oh.read(Zh);
      if (null === vh) throw new kh.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(Zh / 1024)
      });
      const Rh = function(hh) {
          let bh;
          try {
            bh = JSON.parse(hh)
          } catch (Rh) {
            throw new kh.e("shaderPack:loadManifestNotJson", {
              error: Rh.message
            }, {
              cause: Rh
            })
          }
          if ("object" !== typeof bh || null === bh || Array.isArray(bh)) throw new kh.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Bh,
            name: xh,
            author: Oh,
            description: vh,
            keepCircleShadows: Zh
          } = bh;
          if (void 0 === Bh) throw new kh.e("shaderPack:loadNoApiVersion", {
            version: String(Vh.e)
          });
          if (!(0, Vh.k)(Bh)) throw new kh.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Bh),
            version: String(Vh.e)
          });
          if ("string" !== typeof xh || "" === xh.trim()) throw new kh.e("shaderPack:loadNoName");
          if (void 0 !== Oh && null !== Oh && "string" !== typeof Oh) throw new kh.e("shaderPack:loadAuthorNotString");
          if (void 0 !== vh && null !== vh && "string" !== typeof vh) throw new kh.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== Zh && "boolean" !== typeof Zh) throw new kh.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Bh,
            name: xh,
            author: "string" === typeof Oh ? Oh : null,
            description: "string" === typeof vh && "" !== vh.trim() ? vh : null,
            keepCircleShadows: !0 === Zh
          }
        }(Wh(vh, Oh.path)),
        nh = bh.filter((hh => hh.path.toLowerCase().endsWith(".wgsl"))).sort(((hh, bh) => (0, xh.k)(hh.path, bh.path)));
      if (0 === nh.length) throw new kh.e("shaderPack:loadNoWgsl");
      if (nh.length > xh.b) throw new kh.e("shaderPack:loadTooManyWgsl", {
        count: String(xh.b)
      });
      const oh = nh.find(((hh, bh) => bh > 0 && hh.path === nh[bh - 1].path));
      if (oh) throw new kh.e("shaderPack:loadDuplicatePath", {
        path: oh.path
      });
      const Th = [];
      let Hh = xh.d;
      for (const Vh of nh) {
        const hh = await Vh.read(Hh);
        if (null === hh) throw new kh.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(xh.d / 1024)
        });
        Hh -= hh.byteLength, Th.push({
          path: Vh.path,
          source: Wh(hh, Vh.path)
        })
      }
      return {
        manifest: Rh,
        files: Th
      }
    }

    function Wh(hh, bh) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(hh)
      } catch (Bh) {
        throw new kh.e("shaderPack:loadNotUtf8", {
          path: bh
        }, {
          cause: Bh
        })
      }
    }
  },
  10913: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      forgetOwnShaderPack: () => lh,
      forgetShaderPackActiveHint: () => Nh,
      isOtherApiVersion: () => Ih,
      isShaderPackActive: () => ph,
      loadOwnShaderPack: () => wh,
      pageShaderPackValidationVersion: () => Jh,
      reconcileStoredShaderPackHint: () => ah,
      removeShaderPack: () => Qh,
      removeShaderPackIf: () => Lh,
      replaceShaderPack: () => Ch,
      restoreOwnShaderPack: () => mh,
      saveShaderPack: () => Xh,
      shaderPackNeedsCheck: () => Sh,
      storedPackOutcome: () => dh,
      storedShaderPackFiles: () => Hh,
      switchShaderPack: () => Kh,
      toStoredShaderPack: () => Th
    });
    var xh = Bh(8616),
      Vh = Bh(8612),
      kh = Bh(34),
      Oh = Bh(6306),
      vh = Bh(1052),
      Zh = Bh(6275),
      Rh = Bh(10922),
      nh = Bh(10894);
    const oh = "shaderPackOwn";
    let Wh = null;

    function Th(hh, bh, Bh) {
      return {
        manifest: hh.manifest,
        files: (0, xh.t)(hh.files),
        validation: bh,
        ...Bh && {
          listing: Bh
        }
      }
    }

    function Hh(hh) {
      return Object.keys(hh.files).map((bh => ({
        path: bh,
        source: hh.files[bh]
      })))
    }
    let th = Promise.resolve();

    function fh(hh) {
      const bh = th.then(hh);
      return th = bh.catch((() => {})), bh
    }

    function Xh(hh, bh) {
      return fh((async () => {
        const Bh = await ih(hh, bh);
        return Bh && void 0 === hh.preset && await kh.c.removeItem(oh), Bh
      }))
    }

    function Kh(hh, bh) {
      return fh((async () => {
        const Bh = await (0, Rh.e)(!0);
        return !(null !== Bh && void 0 === Bh.preset && !await kh.c.setItem(oh, Bh)) && (null === hh ? (await Yh(), !0) : ih(hh, bh))
      }))
    }

    function mh(hh) {
      return fh((async () => {
        var bh;
        const Bh = null !== (bh = await kh.c.getItem(oh)) && void 0 !== bh ? bh : null;
        return null !== Bh && await ih(Bh, hh) ? (await kh.c.removeItem(oh), Bh) : null
      }))
    }
    async function wh() {
      var hh;
      return null !== (hh = await kh.c.getItem(oh)) && void 0 !== hh ? hh : null
    }

    function lh() {
      return fh((async () => {
        await kh.c.removeItem(oh)
      }))
    }

    function Ch(hh, bh, Bh) {
      return fh((async () => JSON.stringify(await (0, Rh.e)()) === JSON.stringify(hh) && (null === bh ? (await Yh(), !0) : ih(bh, Bh))))
    }
    async function ih(hh, bh) {
      const Bh = await kh.c.setItem(Rh.d, hh);
      return Bh && gh(hh, bh), Bh
    }
    async function Yh() {
      await kh.c.removeItem(Rh.d), (0, vh.j)(null)
    }

    function Qh() {
      return fh(Yh)
    }

    function Lh(hh) {
      return fh((async () => {
        const bh = await (0, Rh.e)(!0);
        return !(null === bh || !hh(bh)) && (await Yh(), !0)
      }))
    }

    function ph(hh, bh) {
      return "active" === dh(hh, bh).kind
    }

    function dh(hh, bh) {
      var Bh;
      if (null === hh) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Oh.k)(hh)) return {
        kind: "active"
      };
      if (Ih(hh)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Bh = hh.validation) || void 0 === Bh ? void 0 : Bh.ok) && (hh.validation.failedInGame || !hh.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === bh) return {
        kind: "none",
        reason: "noCompiler"
      };
      const xh = Sh(hh, bh);
      return !xh && hh.validation.ok ? {
        kind: "active"
      } : void 0 !== hh.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: xh ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Ih(hh) {
      return !(0, Vh.k)(hh.manifest.apiVersion)
    }

    function Jh(hh) {
      return Wh ??= hh.Qq((0, nh.shaderPackTextures)()), Wh
    }

    function Sh(hh, bh) {
      var Bh;
      return (null === (Bh = hh.validation) || void 0 === Bh ? void 0 : Bh.headerVersion) !== Jh(bh)
    }

    function ah(hh) {
      return fh((async () => {
        const bh = await (0, Rh.e)(!0);
        (null !== hh || null !== bh && null !== (0, Oh.o)(bh)) && gh(bh, hh)
      }))
    }

    function Nh() {
      return fh((async () => {
        (0, vh.j)(null)
      }))
    }

    function gh(hh, bh) {
      null !== hh && ph(hh, bh) && !(0, Zh.shaderPackPresetTestStopsForcing)(hh) ? (0, vh.j)(null !== (0, Oh.o)(hh) ? "builtIn" : "active") : (0, vh.j)(null)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);