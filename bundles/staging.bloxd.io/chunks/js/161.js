export const id = 161;
export const ids = [161, 163, 201, 202, 206];
export const modules = {
  8050: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk.h,
      f: () => hk,
      i: () => Qk.o
    });
    var Qk = Gk(8058);
    const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
      strict: kk,
      program: mk
    })))))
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
  },
  10389: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      g: () => ck
    });
    var Qk = Gk(39);
    const hk = "shaderPack";
    async function ck() {
      var kk;
      let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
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
  },
  8058: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      h: () => Qk,
      i: () => Xk,
      m: () => jk,
      o: () => hk,
      s: () => ck,
      v: () => dk,
      x: () => Zk,
      z: () => Mk
    });
    const Qk = 5;

    function hk(kk) {
      return kk === Qk
    }

    function ck(kk) {
      return [...kk.features]
    }
    const xk = 262144,
      Hk = 256,
      Jk = 256;

    function dk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const mk = [];
      for (const [Gk, Qk] of Object.entries(kk)) {
        if ("string" !== typeof Qk) return `${Gk} isn't text.`;
        mk.push({
          path: Gk,
          source: Qk
        })
      }
      return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
          const mk = new Set;
          for (const {
              path: Gk
            }
            of kk) {
            const kk = nk(Gk);
            if (null !== kk) return kk;
            if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
            mk.add(Gk)
          }
          return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
        }(mk) ?? mk
    }

    function Zk(kk) {
      const mk = {};
      for (const Gk of kk) mk[Gk.path] = Gk.source;
      return mk
    }

    function jk(kk, mk) {
      return kk < mk ? -1 : kk > mk ? 1 : 0
    }

    function Mk(kk) {
      const mk = new TextEncoder;
      let Gk = 0;
      for (const {
          source: Qk
        }
        of kk) Gk += mk.encode(Qk).byteLength;
      return Gk
    }

    function nk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const ek = /^(.*)\[rot\[([1-4])$/;

    function Xk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Qk = new Map;
      mk.forEach(((kk, mk) => {
        let {
          numAnimStates: Gk,
          animStartIdx: hk
        } = kk;
        for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
      }));
      const hk = Object.entries(kk),
        ck = new Map;
      for (const [Xk, Uk] of hk) {
        const kk = ek.exec(Xk);
        "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
      }
      const xk = kk => {
          const mk = ek.exec(kk);
          return mk && ck.has(mk[1]) ? {
            root: mk[1],
            rotation: Number(mk[2]) - 1
          } : null
        },
        Hk = new Set(hk.map((kk => {
          let [mk] = kk;
          return xk(mk)?.root ?? mk
        }))),
        Jk = (kk, Gk) => {
          const Qk = kk.replace(/_?0$/, "");
          return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
        },
        dk = new Map;
      for (const [ek, Xk] of hk) dk.set(Xk, Jk(xk(ek)?.root ?? ek, Xk));
      const Zk = hk.reduce(((kk, mk) => {
          let [, Gk] = mk;
          return Math.max(kk, Gk + 1)
        }), 0),
        jk = Array.from({
          length: Zk
        }, ((kk, mk) => ({
          id: mk + 1,
          rotation: 0
        }))),
        Mk = new Map,
        nk = new Map;
      for (const [ek, Xk] of hk) {
        const kk = xk(ek),
          mk = Qk.get(Xk);
        if (void 0 !== mk) {
          const Gk = dk.get(mk);
          nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "frame"
          }), kk && !nk.has(kk.root) && nk.set(kk.root, {
            name: kk.root,
            texture: Gk,
            kind: "frame"
          });
          continue
        }
        const Gk = dk.get(Xk),
          hk = kk?.root ?? ek;
        if (Gk !== hk && nk.set(hk, {
            name: hk,
            texture: Gk,
            kind: "frame"
          }), kk) {
          const mk = ck.get(kk.root);
          jk[Xk] = {
            id: mk,
            rotation: kk.rotation
          }, Mk.set(Gk, mk), nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "rotation"
          })
        } else Mk.set(Gk, Xk + 1)
      }
      for (const ek of Mk.keys()) nk.delete(ek);
      for (const [ek, Xk] of Gk) {
        const kk = Mk.get(Xk);
        void 0 === kk || Mk.has(ek) || (Mk.set(ek, kk), nk.delete(ek))
      }
      return {
        named: [...Mk].sort(((kk, mk) => {
          let [Gk] = kk, [Qk] = mk;
          return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
        })).map((kk => {
          let [mk, Gk] = kk;
          return {
            name: mk,
            id: Gk
          }
        })),
        aliases: [...nk.values()],
        layers: jk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);