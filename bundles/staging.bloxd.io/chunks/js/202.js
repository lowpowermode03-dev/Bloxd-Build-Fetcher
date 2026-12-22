export const id = 202;
export const ids = [201, 202, 206];
export const modules = {
  10383: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      forgetOwnShaderPack: () => Ck,
      forgetShaderPackActiveHint: () => wk,
      isOtherApiVersion: () => Sk,
      isShaderPackActive: () => Tk,
      loadOwnShaderPack: () => qk,
      pageShaderPackValidationVersion: () => uk,
      reconcileStoredShaderPackHint: () => ak,
      removeShaderPack: () => ik,
      removeShaderPackIf: () => Ik,
      replaceShaderPack: () => Rk,
      restoreOwnShaderPack: () => pk,
      saveShaderPack: () => gk,
      shaderPackNeedsCheck: () => Dk,
      storedPackOutcome: () => vk,
      storedShaderPackFiles: () => ek,
      switchShaderPack: () => lk,
      toStoredShaderPack: () => nk
    });
    var Qk = Gk(8058),
      hk = Gk(8050),
      ck = Gk(39),
      xk = Gk(5878),
      Hk = Gk(1062),
      Jk = Gk(5844),
      dk = Gk(10389),
      Zk = Gk(10371);
    const jk = "shaderPackOwn";
    let Mk = null;

    function nk(kk, mk, Gk) {
      return {
        manifest: kk.manifest,
        files: (0, Qk.x)(kk.files),
        validation: mk,
        ...Gk && {
          listing: Gk
        }
      }
    }

    function ek(kk) {
      return Object.keys(kk.files).map((mk => ({
        path: mk,
        source: kk.files[mk]
      })))
    }
    let Xk = Promise.resolve();

    function Uk(kk) {
      const mk = Xk.then(kk);
      return Xk = mk.catch((() => {})), mk
    }

    function gk(kk, mk) {
      return Uk((async () => {
        const Gk = await Pk(kk, mk);
        return Gk && void 0 === kk.preset && await ck.f.removeItem(jk), Gk
      }))
    }

    function lk(kk, mk) {
      return Uk((async () => {
        const Gk = await (0, dk.g)(!0);
        return !(null !== Gk && void 0 === Gk.preset && !await ck.f.setItem(jk, Gk)) && (null === kk ? (await Lk(), !0) : Pk(kk, mk))
      }))
    }

    function pk(kk) {
      return Uk((async () => {
        var mk;
        const Gk = null !== (mk = await ck.f.getItem(jk)) && void 0 !== mk ? mk : null;
        return null !== Gk && await Pk(Gk, kk) ? (await ck.f.removeItem(jk), Gk) : null
      }))
    }
    async function qk() {
      var kk;
      return null !== (kk = await ck.f.getItem(jk)) && void 0 !== kk ? kk : null
    }

    function Ck() {
      return Uk((async () => {
        await ck.f.removeItem(jk)
      }))
    }

    function Rk(kk, mk, Gk) {
      return Uk((async () => JSON.stringify(await (0, dk.g)()) === JSON.stringify(kk) && (null === mk ? (await Lk(), !0) : Pk(mk, Gk))))
    }
    async function Pk(kk, mk) {
      const Gk = await ck.f.setItem(dk.d, kk);
      return Gk && Ek(kk, mk), Gk
    }
    async function Lk() {
      await ck.f.removeItem(dk.d), (0, Hk.g)(null)
    }

    function ik() {
      return Uk(Lk)
    }

    function Ik(kk) {
      return Uk((async () => {
        const mk = await (0, dk.g)(!0);
        return !(null === mk || !kk(mk)) && (await Lk(), !0)
      }))
    }

    function Tk(kk, mk) {
      return "active" === vk(kk, mk).kind
    }

    function vk(kk, mk) {
      var Gk;
      if (null === kk) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, xk.i)(kk)) return {
        kind: "active"
      };
      if (Sk(kk)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === mk) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Qk = Dk(kk, mk);
      return !Qk && kk.validation.ok ? {
        kind: "active"
      } : void 0 !== kk.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Qk ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Sk(kk) {
      return !(0, hk.i)(kk.manifest.apiVersion)
    }

    function uk(kk) {
      return Mk ??= kk.bY((0, Zk.shaderPackTextures)()), Mk
    }

    function Dk(kk, mk) {
      var Gk;
      return (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.headerVersion) !== uk(mk)
    }

    function ak(kk) {
      return Uk((async () => {
        const mk = await (0, dk.g)(!0);
        (null !== kk || null !== mk && null !== (0, xk.k)(mk)) && Ek(mk, kk)
      }))
    }

    function wk() {
      return Uk((async () => {
        (0, Hk.g)(null)
      }))
    }

    function Ek(kk, mk) {
      null !== kk && Tk(kk, mk) && !(0, Jk.shaderPackPresetTestStopsForcing)(kk) ? (0, Hk.g)(null !== (0, xk.k)(kk) ? "builtIn" : "active") : (0, Hk.g)(null)
    }
  },
  10371: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      shaderPackTextures: () => Hk
    });
    var Qk = Gk(8058);
    let hk = null,
      ck = null;

    function xk() {
      return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: mk,
          textureNameToIndex: Gk,
          textureAnimationData: ck
        } = kk;
        return hk ??= (0, Qk.i)(Gk, ck, mk), hk
      })), ck
    }

    function Hk() {
      if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return hk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);