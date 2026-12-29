export const id = 164;
export const ids = [164, 167, 206];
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
  44330: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Th,
      installListedShaderPack: () => Wh
    });
    var xh = Bh(10820),
      Vh = Bh(8616),
      kh = Bh(1473),
      Oh = Bh(10883),
      vh = Bh(8612),
      Zh = Bh(6292),
      Rh = Bh(6304),
      nh = Bh(10913),
      oh = Bh(10905);
    async function Wh(hh) {
      const bh = await (0, Oh.loadPageShaderPackCompiler)();
      if (null === bh) return {
        kind: "failed",
        reason: "compiler"
      };
      const Bh = await Th(hh, bh);
      return "failed" === Bh.kind ? Bh : await (0, nh.saveShaderPack)(Bh.stored, bh) ? ((0, Zh.g)(), (0, Rh.noteShaderPackPresetV2Changed)(), Bh) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Th(hh, bh) {
      const Bh = await async function(hh) {
        let {
          packId: bh,
          sourceHash: Bh
        } = hh;
        try {
          const hh = await fetch(`${kh.clientSideServerUrls.s3Url}/${(0,xh.G)(bh,Bh)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!hh.ok) return console.error(`Failed to download shader pack ${bh} (${hh.status})`), null;
          const Vh = await hh.json();
          return "object" !== typeof Vh || null === Vh ? (console.error(`Shader pack ${bh}'s source isn't an object`), null) : Vh
        } catch (Vh) {
          return console.error(`Failed to download shader pack ${bh}`, Vh), null
        }
      }(hh);
      if (null === Bh) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Oh,
        keepCircleShadows: Zh
      } = Bh;
      if (!(0, vh.k)(Oh)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Rh = (0, Vh.s)(Bh.files);
      if ("string" === typeof Rh) return console.error(`A listed shader pack breaks the pack rules: ${Rh}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Wh = await (0, oh.i)(bh, Rh);
      if (!1 === (null === Wh || void 0 === Wh ? void 0 : Wh.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Th = {
        manifest: (0, xh.l)(hh, {
          apiVersion: Oh,
          keepCircleShadows: Zh
        }),
        files: Rh
      };
      return {
        kind: "loaded",
        stored: (0, nh.toStoredShaderPack)(Th, Wh, {
          packId: hh.packId,
          sourceHash: hh.sourceHash
        })
      }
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
  10905: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      h: () => Th,
      i: () => oh
    });
    var xh = Bh(6306),
      Vh = Bh(10911),
      kh = Bh(10913),
      Oh = Bh(10894),
      vh = Bh(765);
    const Zh = 100,
      Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
        xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
      return xh ? {
        forWarnings: xh,
        errors: Bh,
        warnings: []
      } : {
        forWarnings: xh,
        errors: hh.errors,
        warnings: Bh
      }
    }

    function oh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
      return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
    }
    async function Wh(hh, bh, Bh, Vh) {
      if (bh.errors.length > 0) return Hh(hh, bh.errors, bh);
      const kh = await
      function(hh) {
        return (0, vh.e)(hh, "validate the shader pack")
      }(Vh);
      if (!kh) return null;
      if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
      const Oh = await async function(hh) {
        try {
          return await hh.requestDevice()
        } catch (bh) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", bh), null
        }
      }(kh);
      if (!Oh) return null;
      let Zh = !1;
      Oh.lost.then((() => {
        Zh = !0
      }));
      try {
        const Bh = await Promise.all(bh.validationModules.map((bh => async function(hh, bh, Bh) {
          bh.pushErrorScope("validation");
          const xh = bh.createShaderModule({
              code: Bh.code
            }),
            Vh = bh.popErrorScope(),
            {
              messages: kh
            } = await xh.getCompilationInfo(),
            Oh = kh.filter((hh => "error" === hh.type)).map((bh => hh.mapValidationMessage(Bh, bh))),
            vh = await Vh;
          vh && 0 === Oh.length && Oh.push({
            file: null,
            line: 0,
            message: vh.message,
            variants: [Bh.key]
          });
          return Oh
        }(hh, Oh, bh))));
        return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
      } catch (Rh) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Rh), null
      } finally {
        Oh.destroy()
      }
    }
    async function Th(hh, bh) {
      var Bh, xh;
      let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
      if (!(0, kh.shaderPackNeedsCheck)(hh, bh) || (0, kh.isOtherApiVersion)(hh) || null !== (Bh = hh.validation) && void 0 !== Bh && Bh.failedInGame) return hh;
      const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
      if (!Rh) return hh;
      const nh = !1 === (null === (xh = hh.validation) || void 0 === xh ? void 0 : xh.ok) && !hh.validation.fromRecheck,
        oh = {
          ...hh,
          validation: nh ? Rh : {
            ...Rh,
            fromRecheck: !0
          }
        };
      return await (0, kh.replaceShaderPack)(hh, oh, bh) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oh
    }

    function Hh(hh, bh, Bh) {
      return {
        headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
        ok: 0 === bh.length,
        errors: bh.slice(0, Zh),
        moreErrors: Math.max(0, bh.length - Zh),
        offInStrict: Bh.offInStrict,
        warnings: Bh.warnings
      }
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