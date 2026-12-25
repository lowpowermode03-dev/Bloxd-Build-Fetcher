export const id = 165;
export const ids = [165, 167, 204, 205, 209];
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
  10652: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      forgetOwnShaderPack: () => Qt,
      forgetShaderPackActiveHint: () => st,
      isOtherApiVersion: () => mt,
      isShaderPackActive: () => ct,
      loadOwnShaderPack: () => Xt,
      pageShaderPackValidationVersion: () => yt,
      reconcileStoredShaderPackHint: () => pt,
      removeShaderPack: () => jt,
      removeShaderPackIf: () => Pt,
      replaceShaderPack: () => wt,
      restoreOwnShaderPack: () => Zt,
      saveShaderPack: () => ft,
      shaderPackNeedsCheck: () => Ft,
      storedPackOutcome: () => bt,
      storedShaderPackFiles: () => Mt,
      switchShaderPack: () => Kt,
      toStoredShaderPack: () => Ut
    });
    var kt = Bt(8334),
      St = Bt(8330),
      Nt = Bt(31),
      gt = Bt(6035),
      Lt = Bt(1073),
      Yt = Bt(5990),
      Dt = Bt(10657),
      dt = Bt(10638);
    const xt = "shaderPackOwn";
    let nt = null;

    function Ut(tt, rt, Bt) {
      return {
        manifest: tt.manifest,
        files: (0, kt.p)(tt.files),
        validation: rt,
        ...Bt && {
          listing: Bt
        }
      }
    }

    function Mt(tt) {
      return Object.keys(tt.files).map((rt => ({
        path: rt,
        source: tt.files[rt]
      })))
    }
    let it = Promise.resolve();

    function Wt(tt) {
      const rt = it.then(tt);
      return it = rt.catch((() => {})), rt
    }

    function ft(tt, rt) {
      return Wt((async () => {
        const Bt = await ht(tt, rt);
        return Bt && void 0 === tt.preset && await Nt.e.removeItem(xt), Bt
      }))
    }

    function Kt(tt, rt) {
      return Wt((async () => {
        const Bt = await (0, Dt.g)(!0);
        return !(null !== Bt && void 0 === Bt.preset && !await Nt.e.setItem(xt, Bt)) && (null === tt ? (await Ot(), !0) : ht(tt, rt))
      }))
    }

    function Zt(tt) {
      return Wt((async () => {
        var rt;
        const Bt = null !== (rt = await Nt.e.getItem(xt)) && void 0 !== rt ? rt : null;
        return null !== Bt && await ht(Bt, tt) ? (await Nt.e.removeItem(xt), Bt) : null
      }))
    }
    async function Xt() {
      var tt;
      return null !== (tt = await Nt.e.getItem(xt)) && void 0 !== tt ? tt : null
    }

    function Qt() {
      return Wt((async () => {
        await Nt.e.removeItem(xt)
      }))
    }

    function wt(tt, rt, Bt) {
      return Wt((async () => JSON.stringify(await (0, Dt.g)()) === JSON.stringify(tt) && (null === rt ? (await Ot(), !0) : ht(rt, Bt))))
    }
    async function ht(tt, rt) {
      const Bt = await Nt.e.setItem(Dt.c, tt);
      return Bt && Ct(tt, rt), Bt
    }
    async function Ot() {
      await Nt.e.removeItem(Dt.c), (0, Lt.f)(null)
    }

    function jt() {
      return Wt(Ot)
    }

    function Pt(tt) {
      return Wt((async () => {
        const rt = await (0, Dt.g)(!0);
        return !(null === rt || !tt(rt)) && (await Ot(), !0)
      }))
    }

    function ct(tt, rt) {
      return "active" === bt(tt, rt).kind
    }

    function bt(tt, rt) {
      var Bt;
      if (null === tt) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, gt.m)(tt)) return {
        kind: "active"
      };
      if (mt(tt)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Bt = tt.validation) || void 0 === Bt ? void 0 : Bt.ok) && (tt.validation.failedInGame || !tt.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === rt) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kt = Ft(tt, rt);
      return !kt && tt.validation.ok ? {
        kind: "active"
      } : void 0 !== tt.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kt ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function mt(tt) {
      return !(0, St.i)(tt.manifest.apiVersion)
    }

    function yt(tt) {
      return nt ??= tt.YV((0, dt.shaderPackTextures)()), nt
    }

    function Ft(tt, rt) {
      var Bt;
      return (null === (Bt = tt.validation) || void 0 === Bt ? void 0 : Bt.headerVersion) !== yt(rt)
    }

    function pt(tt) {
      return Wt((async () => {
        const rt = await (0, Dt.g)(!0);
        (null !== tt || null !== rt && null !== (0, gt.q)(rt)) && Ct(rt, tt)
      }))
    }

    function st() {
      return Wt((async () => {
        (0, Lt.f)(null)
      }))
    }

    function Ct(tt, rt) {
      null !== tt && ct(tt, rt) && !(0, Yt.shaderPackPresetTestStopsForcing)(tt) ? (0, Lt.f)(null !== (0, gt.q)(tt) ? "builtIn" : "active") : (0, Lt.f)(null)
    }
  },
  10657: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt
    });
    var kt = Bt(31);
    const St = "shaderPack";
    async function Nt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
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