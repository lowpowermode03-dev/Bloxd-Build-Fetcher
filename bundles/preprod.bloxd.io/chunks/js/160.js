export const id = 160;
export const ids = [160, 163, 201];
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
  43920: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => nk,
      installListedShaderPack: () => Mk
    });
    var Qk = Gk(7872),
      hk = Gk(8058),
      ck = Gk(1439),
      xk = Gk(10349),
      Hk = Gk(8050),
      Jk = Gk(5865),
      dk = Gk(5869),
      Zk = Gk(10383),
      jk = Gk(10378);
    async function Mk(kk) {
      const mk = await (0, xk.loadPageShaderPackCompiler)();
      if (null === mk) return {
        kind: "failed",
        reason: "compiler"
      };
      const Gk = await nk(kk, mk);
      return "failed" === Gk.kind ? Gk : await (0, Zk.saveShaderPack)(Gk.stored, mk) ? ((0, Jk.d)(), (0, dk.noteShaderPackPresetV2Changed)(), Gk) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function nk(kk, mk) {
      const Gk = await async function(kk) {
        let {
          packId: mk,
          sourceHash: Gk
        } = kk;
        try {
          const kk = await fetch(`${ck.clientSideServerUrls.s3Url}/${(0,Qk.X)(mk,Gk)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!kk.ok) return console.error(`Failed to download shader pack ${mk} (${kk.status})`), null;
          const hk = await kk.json();
          return "object" !== typeof hk || null === hk ? (console.error(`Shader pack ${mk}'s source isn't an object`), null) : hk
        } catch (hk) {
          return console.error(`Failed to download shader pack ${mk}`, hk), null
        }
      }(kk);
      if (null === Gk) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: xk,
        keepCircleShadows: Jk
      } = Gk;
      if (!(0, Hk.i)(xk)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const dk = (0, hk.v)(Gk.files);
      if ("string" === typeof dk) return console.error(`A listed shader pack breaks the pack rules: ${dk}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Mk = await (0, jk.i)(mk, dk);
      if (!1 === (null === Mk || void 0 === Mk ? void 0 : Mk.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const nk = {
        manifest: (0, Qk.r)(kk, {
          apiVersion: xk,
          keepCircleShadows: Jk
        }),
        files: dk
      };
      return {
        kind: "loaded",
        stored: (0, Zk.toStoredShaderPack)(nk, Mk, {
          packId: kk.packId,
          sourceHash: kk.sourceHash
        })
      }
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
  10378: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => nk,
      i: () => jk
    });
    var Qk = Gk(5878),
      hk = Gk(10381),
      ck = Gk(10383),
      xk = Gk(10371),
      Hk = Gk(787);
    const Jk = 100,
      dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
        Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
      return Qk ? {
        forWarnings: Qk,
        errors: Gk,
        warnings: []
      } : {
        forWarnings: Qk,
        errors: kk.errors,
        warnings: Gk
      }
    }

    function jk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
      return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
    }
    async function Mk(kk, mk, Gk, hk) {
      if (mk.errors.length > 0) return ek(kk, mk.errors, mk);
      const ck = await
      function(kk) {
        return (0, Hk.c)(kk, "validate the shader pack")
      }(hk);
      if (!ck) return null;
      if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
      const xk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (mk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mk), null
        }
      }(ck);
      if (!xk) return null;
      let Jk = !1;
      xk.lost.then((() => {
        Jk = !0
      }));
      try {
        const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
          mk.pushErrorScope("validation");
          const Qk = mk.createShaderModule({
              code: Gk.code
            }),
            hk = mk.popErrorScope(),
            {
              messages: ck
            } = await Qk.getCompilationInfo(),
            xk = ck.filter((kk => "error" === kk.type)).map((mk => kk.mapValidationMessage(Gk, mk))),
            Hk = await hk;
          Hk && 0 === xk.length && xk.push({
            file: null,
            line: 0,
            message: Hk.message,
            variants: [Gk.key]
          });
          return xk
        }(kk, xk, mk))));
        return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
      } catch (dk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", dk), null
      } finally {
        xk.destroy()
      }
    }
    async function nk(kk, mk) {
      var Gk, Qk;
      let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
      if (!(0, ck.shaderPackNeedsCheck)(kk, mk) || (0, ck.isOtherApiVersion)(kk) || null !== (Gk = kk.validation) && void 0 !== Gk && Gk.failedInGame) return kk;
      const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
      if (!dk) return kk;
      const Zk = !1 === (null === (Qk = kk.validation) || void 0 === Qk ? void 0 : Qk.ok) && !kk.validation.fromRecheck,
        jk = {
          ...kk,
          validation: Zk ? dk : {
            ...dk,
            fromRecheck: !0
          }
        };
      return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
    }

    function ek(kk, mk, Gk) {
      return {
        headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
        ok: 0 === mk.length,
        errors: mk.slice(0, Jk),
        moreErrors: Math.max(0, mk.length - Jk),
        offInStrict: Gk.offInStrict,
        warnings: Gk.warnings
      }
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