export const id = 164;
export const ids = [164, 167, 204];
export const modules = {
  8330: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt.g,
      f: () => St,
      i: () => kt.l
    });
    var kt = Bt(8334);
    const St = [!1, !0].flatMap((tt => ["terrain", "liquid", "model", "sky"].map((rt => ({
      strict: tt,
      program: rt
    })))))
  },
  43911: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ut,
      installListedShaderPack: () => nt
    });
    var kt = Bt(8179),
      St = Bt(8334),
      Nt = Bt(1465),
      gt = Bt(10617),
      Lt = Bt(8330),
      Yt = Bt(6014),
      Dt = Bt(6027),
      dt = Bt(10652),
      xt = Bt(10647);
    async function nt(tt) {
      const rt = await (0, gt.loadPageShaderPackCompiler)();
      if (null === rt) return {
        kind: "failed",
        reason: "compiler"
      };
      const Bt = await Ut(tt, rt);
      return "failed" === Bt.kind ? Bt : await (0, dt.saveShaderPack)(Bt.stored, rt) ? ((0, Yt.d)(), (0, Dt.noteShaderPackPresetV2Changed)(), Bt) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ut(tt, rt) {
      const Bt = await async function(tt) {
        let {
          packId: rt,
          sourceHash: Bt
        } = tt;
        try {
          const tt = await fetch(`${Nt.clientSideServerUrls.s3Url}/${(0,kt.R)(rt,Bt)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!tt.ok) return console.error(`Failed to download shader pack ${rt} (${tt.status})`), null;
          const St = await tt.json();
          return "object" !== typeof St || null === St ? (console.error(`Shader pack ${rt}'s source isn't an object`), null) : St
        } catch (St) {
          return console.error(`Failed to download shader pack ${rt}`, St), null
        }
      }(tt);
      if (null === Bt) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: gt,
        keepCircleShadows: Yt
      } = Bt;
      if (!(0, Lt.i)(gt)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Dt = (0, St.o)(Bt.files);
      if ("string" === typeof Dt) return console.error(`A listed shader pack breaks the pack rules: ${Dt}`), {
        kind: "failed",
        reason: "invalid"
      };
      const nt = await (0, xt.i)(rt, Dt);
      if (!1 === (null === nt || void 0 === nt ? void 0 : nt.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ut = {
        manifest: (0, kt.l)(tt, {
          apiVersion: gt,
          keepCircleShadows: Yt
        }),
        files: Dt
      };
      return {
        kind: "loaded",
        stored: (0, dt.toStoredShaderPack)(Ut, nt, {
          packId: tt.packId,
          sourceHash: tt.sourceHash
        })
      }
    }
  },
  10638: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      shaderPackTextures: () => Lt
    });
    var kt = Bt(8334);
    let St = null,
      Nt = null;

    function gt() {
      return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: rt,
          textureNameToIndex: Bt,
          textureAnimationData: Nt
        } = tt;
        return St ??= (0, kt.h)(Bt, Nt, rt), St
      })), Nt
    }

    function Lt() {
      if (null === St) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return St
    }
  },
  10647: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Ut,
      i: () => xt
    });
    var kt = Bt(6035),
      St = Bt(10649),
      Nt = Bt(10652),
      gt = Bt(10638),
      Lt = Bt(814);
    const Yt = 100,
      Dt = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.warnings) && void 0 !== rt ? rt : [],
        kt = tt.errors.length > 0 && 0 === tt.moreErrors && tt.errors.every((tt => null !== tt.file && Dt.some((rt => tt.message.includes(rt))) && Bt.some((rt => rt.file === tt.file && rt.line === tt.line))));
      return kt ? {
        forWarnings: kt,
        errors: Bt,
        warnings: []
      } : {
        forWarnings: kt,
        errors: tt.errors,
        warnings: Bt
      }
    }

    function xt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Lt.y)();
      return nt(tt, tt.RJ(rt, (0, gt.shaderPackTextures)()), Bt, kt)
    }
    async function nt(tt, rt, Bt, St) {
      if (rt.errors.length > 0) return Mt(tt, rt.errors, rt);
      const Nt = await
      function(tt) {
        return (0, Lt.e)(tt, "validate the shader pack")
      }(St);
      if (!Nt) return null;
      if (void 0 !== Bt && (0, kt.z)(Bt)) return Mt(tt, [], rt);
      const gt = await async function(tt) {
        try {
          return await tt.requestDevice()
        } catch (rt) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", rt), null
        }
      }(Nt);
      if (!gt) return null;
      let Yt = !1;
      gt.lost.then((() => {
        Yt = !0
      }));
      try {
        const Bt = await Promise.all(rt.validationModules.map((rt => async function(tt, rt, Bt) {
          rt.pushErrorScope("validation");
          const kt = rt.createShaderModule({
              code: Bt.code
            }),
            St = rt.popErrorScope(),
            {
              messages: Nt
            } = await kt.getCompilationInfo(),
            gt = Nt.filter((tt => "error" === tt.type)).map((rt => tt.mapValidationMessage(Bt, rt))),
            Lt = await St;
          Lt && 0 === gt.length && gt.push({
            file: null,
            line: 0,
            message: Lt.message,
            variants: [Bt.key]
          });
          return gt
        }(tt, gt, rt))));
        return Yt ? null : Mt(tt, tt.Yq(Bt.flat()), rt)
      } catch (Dt) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Dt), null
      } finally {
        gt.destroy()
      }
    }
    async function Ut(tt, rt) {
      var Bt, kt;
      let Yt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => rt.RJ((0, Nt.storedShaderPackFiles)(tt), (0, gt.shaderPackTextures)());
      if (!(0, Nt.shaderPackNeedsCheck)(tt, rt) || (0, Nt.isOtherApiVersion)(tt) || null !== (Bt = tt.validation) && void 0 !== Bt && Bt.failedInGame) return tt;
      const Dt = await nt(rt, Yt(), (0, St.shippedPresetOf)(tt), (0, Lt.y)());
      if (!Dt) return tt;
      const dt = !1 === (null === (kt = tt.validation) || void 0 === kt ? void 0 : kt.ok) && !tt.validation.fromRecheck,
        xt = {
          ...tt,
          validation: dt ? Dt : {
            ...Dt,
            fromRecheck: !0
          }
        };
      return await (0, Nt.replaceShaderPack)(tt, xt, rt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xt
    }

    function Mt(tt, rt, Bt) {
      return {
        headerVersion: (0, Nt.pageShaderPackValidationVersion)(tt),
        ok: 0 === rt.length,
        errors: rt.slice(0, Yt),
        moreErrors: Math.max(0, rt.length - Yt),
        offInStrict: Bt.offInStrict,
        warnings: Bt.warnings
      }
    }
  },
  8334: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      e: () => gt,
      g: () => kt,
      h: () => it,
      k: () => xt,
      l: () => St,
      m: () => Nt,
      o: () => Dt,
      p: () => dt,
      q: () => nt
    });
    const kt = 5;

    function St(tt) {
      return tt === kt
    }

    function Nt(tt) {
      return [...tt.features]
    }
    const gt = 262144,
      Lt = 256,
      Yt = 256;

    function Dt(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
      const rt = [];
      for (const [Bt, kt] of Object.entries(tt)) {
        if ("string" !== typeof kt) return `${Bt} isn't text.`;
        rt.push({
          path: Bt,
          source: kt
        })
      }
      return rt.sort(((tt, rt) => xt(tt.path, rt.path))),
        function(tt) {
          if (0 === tt.length) return "The pack has no .wgsl files.";
          if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
          const rt = new Set;
          for (const {
              path: Bt
            }
            of tt) {
            const tt = Ut(Bt);
            if (null !== tt) return tt;
            if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
            rt.add(Bt)
          }
          return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
        }(rt) ?? rt
    }

    function dt(tt) {
      const rt = {};
      for (const Bt of tt) rt[Bt.path] = Bt.source;
      return rt
    }

    function xt(tt, rt) {
      return tt < rt ? -1 : tt > rt ? 1 : 0
    }

    function nt(tt) {
      const rt = new TextEncoder;
      let Bt = 0;
      for (const {
          source: kt
        }
        of tt) Bt += rt.encode(kt).byteLength;
      return Bt
    }

    function Ut(tt) {
      if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
      if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
      if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
      return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
    }
    const Mt = /^(.*)\[rot\[([1-4])$/;

    function it(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kt = new Map;
      rt.forEach(((tt, rt) => {
        let {
          numAnimStates: Bt,
          animStartIdx: St
        } = tt;
        for (let Nt = 1; Nt < Bt; Nt++) kt.set(St + Nt - 1, rt)
      }));
      const St = Object.entries(tt),
        Nt = new Map;
      for (const [it, Wt] of St) {
        const tt = Mt.exec(it);
        "1" === tt?.[2] && Nt.set(tt[1], Wt + 1)
      }
      const gt = tt => {
          const rt = Mt.exec(tt);
          return rt && Nt.has(rt[1]) ? {
            root: rt[1],
            rotation: Number(rt[2]) - 1
          } : null
        },
        Lt = new Set(St.map((tt => {
          let [rt] = tt;
          return gt(rt)?.root ?? rt
        }))),
        Yt = (tt, Bt) => {
          const kt = tt.replace(/_?0$/, "");
          return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
        },
        Dt = new Map;
      for (const [Mt, it] of St) Dt.set(it, Yt(gt(Mt)?.root ?? Mt, it));
      const dt = St.reduce(((tt, rt) => {
          let [, Bt] = rt;
          return Math.max(tt, Bt + 1)
        }), 0),
        xt = Array.from({
          length: dt
        }, ((tt, rt) => ({
          id: rt + 1,
          rotation: 0
        }))),
        nt = new Map,
        Ut = new Map;
      for (const [Mt, it] of St) {
        const tt = gt(Mt),
          rt = kt.get(it);
        if (void 0 !== rt) {
          const Bt = Dt.get(rt);
          Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "frame"
          }), tt && !Ut.has(tt.root) && Ut.set(tt.root, {
            name: tt.root,
            texture: Bt,
            kind: "frame"
          });
          continue
        }
        const Bt = Dt.get(it),
          St = tt?.root ?? Mt;
        if (Bt !== St && Ut.set(St, {
            name: St,
            texture: Bt,
            kind: "frame"
          }), tt) {
          const rt = Nt.get(tt.root);
          xt[it] = {
            id: rt,
            rotation: tt.rotation
          }, nt.set(Bt, rt), Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "rotation"
          })
        } else nt.set(Bt, it + 1)
      }
      for (const Mt of nt.keys()) Ut.delete(Mt);
      for (const [Mt, it] of Bt) {
        const tt = nt.get(it);
        void 0 === tt || nt.has(Mt) || (nt.set(Mt, tt), Ut.delete(Mt))
      }
      return {
        named: [...nt].sort(((tt, rt) => {
          let [Bt] = tt, [kt] = rt;
          return Bt < kt ? -1 : Bt > kt ? 1 : 0
        })).map((tt => {
          let [rt, Bt] = tt;
          return {
            name: rt,
            id: Bt
          }
        })),
        aliases: [...Ut.values()],
        layers: xt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);