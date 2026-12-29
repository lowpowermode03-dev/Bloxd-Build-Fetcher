export const id = 207;
export const ids = [206, 207, 210];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);