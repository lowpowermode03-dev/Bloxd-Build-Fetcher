export const id = 197;
export const ids = [197, 206];
export const modules = {
  10381: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      SHADER_PACK_PRESETS: () => Jk,
      isShaderPackPreset: () => dk,
      loadShaderPackPreset: () => jk,
      shippedPresetOf: () => Zk,
      toStoredPreset: () => Mk,
      turnOffFailedPreset: () => ek,
      withCurrentPreset: () => nk
    });
    var Qk = Gk(10343),
      hk = Gk(10383),
      ck = Gk(10389),
      xk = Gk(1183),
      Hk = Gk(5878);
    const Jk = ["low", "high", "ultra"];

    function dk(kk) {
      return Jk.includes(kk)
    }

    function Zk(kk) {
      return dk(kk.preset) ? kk.preset : void 0
    }
    async function jk(kk) {
      const {
        PRESET_SOURCES: mk
      } = await Gk.e(337).then((() => Gk(43911)));
      return (0, Qk.f)(mk[kk])
    }

    function Mk(kk, mk, Gk) {
      return {
        ...(0, hk.toStoredShaderPack)(kk, mk),
        preset: Gk
      }
    }
    async function nk(kk, mk) {
      if (!dk(kk.preset)) return kk;
      const Gk = await Xk(kk.preset);
      return null === Gk || Uk(kk, Gk) && !(0, Hk.n)(kk.validation) ? kk : await (0, hk.replaceShaderPack)(kk, Gk, mk) ? Gk : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), kk)
    }
    async function ek(kk) {
      var mk, Gk;
      if (!dk(kk.preset)) return;
      const Qk = null !== (0, Hk.k)(kk),
        Jk = Qk ? await Xk(kk.preset) : null,
        Zk = await (0, ck.g)(!0);
      if ((null === Zk || void 0 === Zk ? void 0 : Zk.preset) !== kk.preset) return;
      if (!Qk && (!0 !== (null === (mk = Zk.validation) || void 0 === mk ? void 0 : mk.ok) || !Uk(Zk, kk))) return;
      const jk = null !== Jk && void 0 !== Jk ? Jk : Zk,
        Mk = {
          clientBuild: (0, xk.e)()
        };
      await (0, hk.replaceShaderPack)(Zk, {
        ...jk,
        validation: {
          ...null !== (Gk = Zk.validation) && void 0 !== Gk ? Gk : Hk.d,
          ok: !1,
          failedInGame: Mk
        }
      }, null)
    }
    async function Xk(kk) {
      try {
        return Mk(await jk(kk), null, kk)
      } catch (mk) {
        return console.error(`Failed to load shader pack preset ${kk}`, mk), null
      }
    }

    function Uk(kk, mk) {
      const Gk = Object.keys(kk.files);
      return JSON.stringify(kk.manifest) === JSON.stringify(mk.manifest) && Gk.length === Object.keys(mk.files).length && Gk.every((Gk => Object.hasOwn(mk.files, Gk) && kk.files[Gk] === mk.files[Gk]))
    }
  },
  10343: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk,
      f: () => Zk
    });
    var Qk = Gk(8058),
      hk = Gk(8050),
      ck = Gk(6154);
    const xk = 33554432,
      Hk = 1024,
      Jk = 65536;
    async function dk(kk) {
      const mk = (0, ck.p)(kk);
      if (mk) {
        if (mk.size > xk) throw new ck.d("shaderPack:loadZipTooBig", {
          megabytes: String(xk / 1048576)
        });
        return async function(kk) {
          return jk((0, ck.i)(kk, Hk).map((mk => ({
            path: mk.path,
            read: Gk => (0, ck.m)(kk, mk, Gk)
          }))))
        }(new Uint8Array(await mk.arrayBuffer()))
      }
      return jk(kk.map((kk => ({
        path: (0, ck.j)(kk),
        read: mk => async function(kk, mk) {
          return kk.size > mk ? null : new Uint8Array(await kk.arrayBuffer())
        }(kk, mk)
      }))))
    }
    async function Zk(kk) {
      return jk(Object.keys(kk).map((mk => {
        const Gk = (new TextEncoder).encode(kk[mk]);
        return {
          path: mk,
          read: async kk => Gk.byteLength > kk ? null : Gk
        }
      })))
    }
    async function jk(kk) {
      const mk = function(kk) {
          const mk = kk.length > 0 ? kk[0].path.indexOf("/") : -1;
          if (-1 === mk) return kk;
          const Gk = kk[0].path.slice(0, mk + 1);
          if (!kk.every((kk => kk.path.startsWith(Gk)))) return kk;
          return kk.map((kk => ({
            ...kk,
            path: kk.path.slice(Gk.length)
          })))
        }(kk.filter((kk => !(0, ck.e)(kk.path)))),
        Gk = mk.filter((kk => "pack.json" === kk.path.toLowerCase()));
      if (0 === Gk.length) throw new ck.d("shaderPack:loadNoManifest");
      if (Gk.length > 1) throw new ck.d("shaderPack:loadDuplicateManifest");
      const xk = Gk[0],
        Hk = await xk.read(Jk);
      if (null === Hk) throw new ck.d("shaderPack:loadManifestTooBig", {
        kilobytes: String(Jk / 1024)
      });
      const dk = function(kk) {
          let mk;
          try {
            mk = JSON.parse(kk)
          } catch (dk) {
            throw new ck.d("shaderPack:loadManifestNotJson", {
              error: dk.message
            }, {
              cause: dk
            })
          }
          if ("object" !== typeof mk || null === mk || Array.isArray(mk)) throw new ck.d("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Gk,
            name: Qk,
            author: xk,
            description: Hk,
            keepCircleShadows: Jk
          } = mk;
          if (void 0 === Gk) throw new ck.d("shaderPack:loadNoApiVersion", {
            version: String(hk.c)
          });
          if (!(0, hk.i)(Gk)) throw new ck.d("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Gk),
            version: String(hk.c)
          });
          if ("string" !== typeof Qk || "" === Qk.trim()) throw new ck.d("shaderPack:loadNoName");
          if (void 0 !== xk && null !== xk && "string" !== typeof xk) throw new ck.d("shaderPack:loadAuthorNotString");
          if (void 0 !== Hk && null !== Hk && "string" !== typeof Hk) throw new ck.d("shaderPack:loadDescriptionNotString");
          if (void 0 !== Jk && "boolean" !== typeof Jk) throw new ck.d("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Gk,
            name: Qk,
            author: "string" === typeof xk ? xk : null,
            description: "string" === typeof Hk && "" !== Hk.trim() ? Hk : null,
            keepCircleShadows: !0 === Jk
          }
        }(Mk(Hk, xk.path)),
        Zk = mk.filter((kk => kk.path.toLowerCase().endsWith(".wgsl"))).sort(((kk, mk) => (0, Qk.m)(kk.path, mk.path)));
      if (0 === Zk.length) throw new ck.d("shaderPack:loadNoWgsl");
      if (Zk.length > Qk.b) throw new ck.d("shaderPack:loadTooManyWgsl", {
        count: String(Qk.b)
      });
      const jk = Zk.find(((kk, mk) => mk > 0 && kk.path === Zk[mk - 1].path));
      if (jk) throw new ck.d("shaderPack:loadDuplicatePath", {
        path: jk.path
      });
      const nk = [];
      let ek = Qk.f;
      for (const hk of Zk) {
        const kk = await hk.read(ek);
        if (null === kk) throw new ck.d("shaderPack:loadSourceTooBig", {
          kilobytes: String(Qk.f / 1024)
        });
        ek -= kk.byteLength, nk.push({
          path: hk.path,
          source: Mk(kk, hk.path)
        })
      }
      return {
        manifest: dk,
        files: nk
      }
    }

    function Mk(kk, mk) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(kk)
      } catch (Gk) {
        throw new ck.d("shaderPack:loadNotUtf8", {
          path: mk
        }, {
          cause: Gk
        })
      }
    }
  },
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);