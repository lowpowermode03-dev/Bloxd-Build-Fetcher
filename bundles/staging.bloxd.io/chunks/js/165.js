export const id = 165;
export const ids = [165, 167, 206, 207, 210];
export const modules = {
  8612: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh.g,
      i: () => Vh,
      k: () => xh.n
    });
    var xh = Bh(8616);
    const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
      strict: hh,
      program: bh
    })))))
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
  },
  10922: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      e: () => kh
    });
    var xh = Bh(34);
    const Vh = "shaderPack";
    async function kh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
    }
  },
  10894: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      shaderPackTextures: () => vh
    });
    var xh = Bh(8616);
    let Vh = null,
      kh = null;

    function Oh() {
      return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: bh,
          textureNameToIndex: Bh,
          textureAnimationData: kh
        } = hh;
        return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
      })), kh
    }

    function vh() {
      if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Vh
    }
  },
  8616: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      g: () => xh,
      h: () => th,
      k: () => oh,
      n: () => Vh,
      o: () => kh,
      s: () => Rh,
      t: () => nh,
      x: () => Wh
    });
    const xh = 5;

    function Vh(hh) {
      return hh === xh
    }

    function kh(hh) {
      return [...hh.features]
    }
    const Oh = 262144,
      vh = 256,
      Zh = 256;

    function Rh(hh) {
      if ("object" !== typeof hh || null === hh || Array.isArray(hh)) return "The pack has no files.";
      const bh = [];
      for (const [Bh, xh] of Object.entries(hh)) {
        if ("string" !== typeof xh) return `${Bh} isn't text.`;
        bh.push({
          path: Bh,
          source: xh
        })
      }
      return bh.sort(((hh, bh) => oh(hh.path, bh.path))),
        function(hh) {
          if (0 === hh.length) return "The pack has no .wgsl files.";
          if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
          const bh = new Set;
          for (const {
              path: Bh
            }
            of hh) {
            const hh = Th(Bh);
            if (null !== hh) return hh;
            if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
            bh.add(Bh)
          }
          return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
        }(bh) ?? bh
    }

    function nh(hh) {
      const bh = {};
      for (const Bh of hh) bh[Bh.path] = Bh.source;
      return bh
    }

    function oh(hh, bh) {
      return hh < bh ? -1 : hh > bh ? 1 : 0
    }

    function Wh(hh) {
      const bh = new TextEncoder;
      let Bh = 0;
      for (const {
          source: xh
        }
        of hh) Bh += bh.encode(xh).byteLength;
      return Bh
    }

    function Th(hh) {
      if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
      if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
      if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
      return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
    }
    const Hh = /^(.*)\[rot\[([1-4])$/;

    function th(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const xh = new Map;
      bh.forEach(((hh, bh) => {
        let {
          numAnimStates: Bh,
          animStartIdx: Vh
        } = hh;
        for (let kh = 1; kh < Bh; kh++) xh.set(Vh + kh - 1, bh)
      }));
      const Vh = Object.entries(hh),
        kh = new Map;
      for (const [th, fh] of Vh) {
        const hh = Hh.exec(th);
        "1" === hh?.[2] && kh.set(hh[1], fh + 1)
      }
      const Oh = hh => {
          const bh = Hh.exec(hh);
          return bh && kh.has(bh[1]) ? {
            root: bh[1],
            rotation: Number(bh[2]) - 1
          } : null
        },
        vh = new Set(Vh.map((hh => {
          let [bh] = hh;
          return Oh(bh)?.root ?? bh
        }))),
        Zh = (hh, Bh) => {
          const xh = hh.replace(/_?0$/, "");
          return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
        },
        Rh = new Map;
      for (const [Hh, th] of Vh) Rh.set(th, Zh(Oh(Hh)?.root ?? Hh, th));
      const nh = Vh.reduce(((hh, bh) => {
          let [, Bh] = bh;
          return Math.max(hh, Bh + 1)
        }), 0),
        oh = Array.from({
          length: nh
        }, ((hh, bh) => ({
          id: bh + 1,
          rotation: 0
        }))),
        Wh = new Map,
        Th = new Map;
      for (const [Hh, th] of Vh) {
        const hh = Oh(Hh),
          bh = xh.get(th);
        if (void 0 !== bh) {
          const Bh = Rh.get(bh);
          Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "frame"
          }), hh && !Th.has(hh.root) && Th.set(hh.root, {
            name: hh.root,
            texture: Bh,
            kind: "frame"
          });
          continue
        }
        const Bh = Rh.get(th),
          Vh = hh?.root ?? Hh;
        if (Bh !== Vh && Th.set(Vh, {
            name: Vh,
            texture: Bh,
            kind: "frame"
          }), hh) {
          const bh = kh.get(hh.root);
          oh[th] = {
            id: bh,
            rotation: hh.rotation
          }, Wh.set(Bh, bh), Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "rotation"
          })
        } else Wh.set(Bh, th + 1)
      }
      for (const Hh of Wh.keys()) Th.delete(Hh);
      for (const [Hh, th] of Bh) {
        const hh = Wh.get(th);
        void 0 === hh || Wh.has(Hh) || (Wh.set(Hh, hh), Th.delete(Hh))
      }
      return {
        named: [...Wh].sort(((hh, bh) => {
          let [Bh] = hh, [xh] = bh;
          return Bh < xh ? -1 : Bh > xh ? 1 : 0
        })).map((hh => {
          let [bh, Bh] = hh;
          return {
            name: bh,
            id: Bh
          }
        })),
        aliases: [...Th.values()],
        layers: oh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);