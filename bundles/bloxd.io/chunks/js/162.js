export const id = 162;
export const ids = [162, 167, 206];
export const modules = {
  8624: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      f: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1924),
      kh = Bh(1467),
      Oh = Bh(87),
      vh = Bh(6586),
      Zh = Bh(1364);

    function Rh() {
      return !(0, Oh.isMobile)()
    }

    function nh(hh) {
      let {
        disabled: bh,
        openFolderPicker: Bh,
        onFiles: Oh
      } = hh;
      const {
        t: nh
      } = (0, kh.D)(), oh = (0, xh.useRef)(null);
      return (0, Zh.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Zh.jsx)("input", {
          ref: oh,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(hh) {
            const bh = Array.from(hh.target.files);
            hh.target.value = "", Oh(bh)
          }
        }), Rh() && (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: Bh,
          children: nh("general:chooseFolder")
        }), (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: () => {
            (0, vh.g)(oh.current)
          },
          children: nh("general:chooseZip")
        })]
      })
    }
  },
  10869: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      g: () => Zh
    });
    var xh = Bh(1835),
      Vh = Bh(8606),
      kh = Bh(1364);
    const Oh = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function vh(hh) {
      let {
        diagnostics: bh,
        more: Bh = 0,
        t: xh
      } = hh;
      return (0, kh.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [bh.map(((hh, bh) => {
          const Bh = (0, Vh.c)(hh),
            vh = function(hh, bh) {
              const Bh = (0, Vh.b)(null !== hh && void 0 !== hh ? hh : []);
              if (0 === Bh.length) return null;
              return Bh.map((hh => hh.map((hh => bh(Oh[hh]))).join(", "))).join("; ")
            }(hh.variants, xh);
          return (0, kh.jsxs)("li", {
            children: [Bh && (0, kh.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Bh
            }), hh.message, vh && (0, kh.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: xh("shaderPack:onlyIn", {
                variants: vh
              })
            })]
          }, bh)
        })), Bh > 0 && (0, kh.jsx)("li", {
          children: xh("shaderPack:moreErrors", {
            count: String(Bh)
          })
        })]
      })
    }

    function Zh(hh) {
      let {
        className: bh,
        label: Bh,
        diagnostics: Vh,
        t: Oh
      } = hh;
      return 0 === Vh.length ? null : (0, kh.jsxs)(kh.Fragment, {
        children: [(0, kh.jsxs)("div", {
          className: bh,
          children: [(0, kh.jsx)(xh.b, {
            name: "triangle-exclamation"
          }), " ", Oh(Bh)]
        }), (0, kh.jsx)(vh, {
          diagnostics: Vh,
          t: Oh
        })]
      })
    }
  },
  10871: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      d: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(8563),
      vh = Bh(1937),
      Zh = Bh(1835),
      Rh = Bh(1467),
      nh = Bh(10877),
      oh = Bh(6666),
      Wh = Bh(8606),
      Th = Bh(8624),
      Hh = Bh(1364);

    function th(hh) {
      let {
        busy: bh,
        disabled: Bh,
        onFiles: xh,
        footer: Vh
      } = hh;
      const {
        t: nh
      } = (0, Rh.D)(), {
        getRootProps: oh,
        getInputProps: Wh,
        isDragActive: th,
        open: fh
      } = (0, Oh.b)({
        onDrop: xh,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Bh
      });
      return (0, Hh.jsxs)("div", {
        ...oh({
          className: kh()("ShaderPackDropZone", {
            ActiveDrag: th,
            Disabled: Bh
          })
        }),
        children: [(0, Hh.jsx)("input", {
          ...Wh({
            webkitdirectory: "true"
          })
        }), (0, Hh.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [bh && (0, Hh.jsx)(vh.c, {}), !bh && (0, Hh.jsxs)(Hh.Fragment, {
            children: [(0, Hh.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Hh.jsx)(Zh.b, {
                name: "up-from-bracket"
              })
            }), (0, Hh.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: nh((0, Th.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Hh.jsx)(Th.d, {
              disabled: Bh,
              openFolderPicker: fh,
              onFiles: xh
            })]
          })]
        }), Vh && (0, Hh.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: hh => {
            hh.preventDefault()
          },
          children: Vh
        })]
      })
    }

    function fh(hh) {
      const {
        t: bh
      } = (0, Rh.D)(), [Bh, Vh] = (0, xh.useState)(!1), [kh, Oh] = (0, xh.useState)(null), vh = (0, xh.useRef)(!1);
      return {
        loading: Bh,
        error: kh,
        setError: Oh,
        onFiles: async function(Bh) {
          if (!vh.current) {
            vh.current = !0, Vh(!0), Oh(null);
            try {
              await hh(await (0, nh.b)(Bh))
            } catch (xh) {
              xh instanceof oh.e ? Oh((0, Wh.e)(bh, xh.translationKey, xh.params)) : (console.error("Failed to load the shader pack", xh), Oh(bh("shaderPack:unexpectedError")))
            } finally {
              vh.current = !1, Vh(!1)
            }
          }
        }
      }
    }
  },
  8606: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(8612);
    const Vh = [hh => hh.strict ? "strict" : "nonStrict", hh => hh.program];

    function kh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const xh = {};
      for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
      return hh(bh, xh).replace(/\0(\w+)\0/g, ((hh, bh) => Bh[bh]))
    }

    function Oh(hh) {
      return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
    }

    function vh(hh) {
      const bh = new Map(hh.map((hh => [Zh(hh).join("."), hh])));
      if (0 === bh.size) return [];
      const Bh = nh([...bh.values()]);
      return 0 === Bh[0].length ? [] : Bh
    }

    function Zh(hh) {
      return Vh.map((bh => bh(hh)))
    }
    const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));

    function nh(hh) {
      const bh = Vh.map((bh => new Set(hh.map(bh)))),
        Bh = bh.reduce(((hh, bh) => hh * bh.size), 1),
        xh = bh.every(((hh, bh) => 1 === hh.size || hh.size === Rh[bh]));
      if (Bh === hh.length && xh) return [Vh.filter(((hh, Bh) => 1 === bh[Bh].size)).map((bh => bh(hh[0])))];
      let kh = null;
      for (let Oh = 0; Oh < Vh.length; Oh++) {
        if (1 === bh[Oh].size) continue;
        const Bh = oh(hh, Vh[Oh]).flatMap(nh);
        (null === kh || Bh.length < kh.length) && (kh = Bh)
      }
      return kh
    }

    function oh(hh, bh) {
      const Bh = new Map;
      for (const Vh of hh) {
        var xh;
        const hh = bh(Vh);
        Bh.set(hh, [...null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : [], Vh])
      }
      return [...Bh.values()]
    }
  },
  10928: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(10820),
      kh = Bh(1467),
      Oh = Bh(10815),
      vh = Bh(1364);
    const Zh = "\ue000",
      Rh = "\ue001",
      nh = new RegExp(`([${Zh}${Rh}])`);

    function oh(hh) {
      let {
        href: bh,
        text: Bh
      } = hh;
      return (0, vh.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: bh,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Bh
      })
    }

    function Wh(hh) {
      let {
        className: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)(), Wh = Bh("shaderPackListing:bloxdhubHelp", {
        site: Zh,
        docs: Rh
      }).split(nh);
      return (0, vh.jsx)("p", {
        className: bh,
        children: Wh.map(((hh, bh) => hh === Zh ? (0, vh.jsx)(oh, {
          href: Vh.f,
          text: Vh.d
        }, bh) : hh === Rh ? (0, vh.jsx)(oh, {
          href: Oh.c,
          text: Bh("shaderPackListing:docsLinkText")
        }, bh) : (0, vh.jsx)(xh.Fragment, {
          children: hh
        }, bh)))
      })
    }
  },
  10860: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      ShaderPackPublishForm: () => wh
    });
    var xh = Bh(52),
      Vh = Bh(10820),
      kh = Bh(712),
      Oh = Bh(8616),
      vh = Bh(1835),
      Zh = Bh(1924),
      Rh = Bh(2240),
      nh = Bh(1388),
      oh = Bh(10869),
      Wh = Bh(10871),
      Th = Bh(1965),
      Hh = Bh(1467),
      th = Bh(10883),
      fh = Bh(10905),
      Xh = Bh(10815),
      Kh = Bh(10928),
      mh = Bh(1364);

    function wh(hh) {
      var bh, Bh, oh;
      let {
        existing: wh,
        onPublished: Ch
      } = hh;
      const {
        t: ih
      } = (0, Hh.D)(), {
        userContext: Yh,
        isUserContextUpdating: Qh
      } = (0, nh.e)(), [Lh, ph] = (0, xh.useState)(null), [dh, Ih] = (0, xh.useState)(0), [Jh, Sh] = (0, xh.useState)(null !== (bh = null === wh || void 0 === wh ? void 0 : wh.name) && void 0 !== bh ? bh : ""), ah = (0, xh.useRef)(Jh), Nh = (0, xh.useRef)(""), gh = hh => {
        ah.current = hh, Sh(hh)
      }, [Fh, sh] = (0, xh.useState)(null !== (Bh = null === wh || void 0 === wh ? void 0 : wh.description) && void 0 !== Bh ? Bh : ""), qh = (0, xh.useRef)(Fh), zh = (0, xh.useRef)(""), ch = hh => {
        qh.current = hh, sh(hh)
      }, [Dh, jh] = (0, xh.useState)(!1), {
        loading: eh,
        error: Gh,
        setError: yh,
        onFiles: Ph
      } = (0, Wh.d)((async hh => {
        const bh = await (0, th.loadPageShaderPackCompiler)();
        if (!bh) return void yh(ih("shaderPack:compilerUnavailable"));
        const Bh = await (0, fh.i)(bh, hh.files);
        if (ph({
            pack: hh,
            validation: Bh,
            sourceBytes: (0, Oh.x)(hh.files)
          }), !wh) {
          var xh;
          if ("" !== ah.current.trim() && ah.current !== Nh.current || (Nh.current = (0, Vh.L)(hh.manifest.name.trim(), Vh.v), gh(Nh.current)), "" === qh.current.trim() || qh.current === zh.current) zh.current = (0, Vh.L)((null !== (xh = hh.manifest.description) && void 0 !== xh ? xh : "").trim(), Vh.n), ch(zh.current);
          Ih((hh => hh + 1))
        }
      })), rh = !Qh && !Yh.isLoggedIn() && !kh.b.offlineMode, Uh = Jh.trim(), Ah = Uh.length < Vh.x, Mh = null !== Lh && !1 !== (null === (oh = Lh.validation) || void 0 === oh ? void 0 : oh.ok) && !eh && !Ah && !rh && !Qh;
      return (0, mh.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, mh.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: wh ? ih("shaderPackListing:uploadIntro", {
            minutes: String(Vh.C / 6e4)
          }) : ih("shaderPackListing:publishIntro")
        }), (0, mh.jsx)(Kh.e, {
          className: "ShaderPackPublishIntro"
        }), rh && (0, mh.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: ih("shaderPackListing:publishNeedsLogin")
        }), (0, mh.jsx)(Wh.b, {
          busy: eh,
          disabled: eh || Dh,
          onFiles: hh => {
            ph(null), Ph(hh)
          }
        }), Lh && (0, mh.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, mh.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Lh.pack.manifest.name
          }), (0, mh.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [ih("shaderPackListing:sizeValue", {
              kilobytes: String((0, Xh.O)(Lh.sourceBytes))
            }), " \xb7", " ", ih("shaderPackListing:filesValue", {
              files: String(Lh.pack.files.length)
            })]
          }), (0, mh.jsx)(lh, {
            picked: Lh
          })]
        }), !wh && (0, mh.jsxs)(mh.Fragment, {
          children: [(0, mh.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, mh.jsx)("span", {
              children: ih("general:name")
            }), (0, mh.jsx)(Rh.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Jh,
              maxLength: Vh.v,
              onValueChange: gh
            }, dh), Lh && Ah && (0, mh.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: ih("shaderPackListing:nameTooShort", {
                min: String(Vh.x)
              })
            })]
          }), (0, mh.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, mh.jsx)("span", {
              children: ih("general:description")
            }), (0, mh.jsx)(Rh.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Fh,
              maxLength: Vh.n,
              onValueChange: ch,
              useTextarea: !0
            }, dh)]
          })]
        }), Gh && (0, mh.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Gh
        }), (0, mh.jsxs)(Zh.l, {
          className: "ShaderPackPublishButton",
          disabled: !Mh,
          loading: Dh,
          onClick: () => {
            !async function() {
              var hh;
              if (!Lh) return;
              const {
                name: bh,
                description: Bh
              } = null !== wh && void 0 !== wh ? wh : {
                name: Uh,
                description: Fh.trim()
              }, xh = {
                packId: null !== (hh = null === wh || void 0 === wh ? void 0 : wh.packId) && void 0 !== hh ? hh : null,
                name: bh,
                description: Bh,
                apiVersion: Lh.pack.manifest.apiVersion,
                files: (0, Oh.t)(Lh.pack.files),
                keepCircleShadows: !0 === Lh.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(xh)).byteLength > 1024 * Vh.I) yh(ih("shaderPackListing:publishTooBig", {
                kilobytes: String(Vh.I)
              }));
              else {
                jh(!0), yh(null);
                try {
                  Ch(await Th.c.publishShaderPack(Yh, xh))
                } catch (kh) {
                  console.error("Failed to publish the shader pack", kh), yh((0, Xh.w)(kh, ih, "shaderPackListing:publishFailed"))
                } finally {
                  jh(!1)
                }
              }
            }()
          },
          children: [(0, mh.jsx)(vh.b, {
            name: "upload"
          }), " ", ih(wh ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function lh(hh) {
      var bh;
      let {
        picked: Bh
      } = hh;
      const {
        t: xh
      } = (0, Hh.D)(), {
        validation: Vh
      } = Bh;
      if (null === Vh) return (0, mh.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: xh("shaderPackListing:publishUnchecked")
      });
      if (!Vh.ok) {
        const {
          forWarnings: hh,
          errors: bh,
          warnings: Bh
        } = (0, fh.d)(Vh);
        return (0, mh.jsxs)(mh.Fragment, {
          children: [(0, mh.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, mh.jsx)(vh.b, {
              name: "triangle-exclamation"
            }), " ", xh(hh ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, mh.jsx)(oh.c, {
            diagnostics: bh,
            more: Vh.moreErrors,
            t: xh
          }), (0, mh.jsx)(oh.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Bh,
            t: xh
          })]
        })
      }
      return (0, mh.jsxs)(mh.Fragment, {
        children: [(0, mh.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, mh.jsx)(vh.b, {
            name: "circle-check"
          }), " ", xh("shaderPackListing:publishReady")]
        }), (0, mh.jsx)(oh.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Vh.offInStrict,
          t: xh
        }), (0, mh.jsx)(oh.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (bh = Vh.warnings) && void 0 !== bh ? bh : [],
          t: xh
        })]
      })
    }
  },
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