export const id = 162;
export const ids = [162, 167, 206];
export const modules = {
  8755: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Sw
    });
    var sw = xw(66),
      Kw = xw(2053),
      ow = xw(1567),
      vw = xw(106),
      Ow = xw(6629),
      Ww = xw(1446);

    function Sw() {
      return !(0, vw.isMobile)()
    }

    function Cw(ww) {
      let {
        disabled: dw,
        openFolderPicker: xw,
        onFiles: vw
      } = ww;
      const {
        t: Cw
      } = (0, ow.I)(), Hw = (0, sw.useRef)(null);
      return (0, Ww.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ww.jsx)("input", {
          ref: Hw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const dw = Array.from(ww.target.files);
            ww.target.value = "", vw(dw)
          }
        }), Sw() && (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: xw,
          children: Cw("general:chooseFolder")
        }), (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: () => {
            (0, Ow.g)(Hw.current)
          },
          children: Cw("general:chooseZip")
        })]
      })
    }
  },
  10964: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      g: () => Ww
    });
    var sw = xw(1943),
      Kw = xw(8739),
      ow = xw(1446);
    const vw = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ow(ww) {
      let {
        diagnostics: dw,
        more: xw = 0,
        t: sw
      } = ww;
      return (0, ow.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [dw.map(((ww, dw) => {
          const xw = (0, Kw.e)(ww),
            Ow = function(ww, dw) {
              const xw = (0, Kw.b)(null !== ww && void 0 !== ww ? ww : []);
              if (0 === xw.length) return null;
              return xw.map((ww => ww.map((ww => dw(vw[ww]))).join(", "))).join("; ")
            }(ww.variants, sw);
          return (0, ow.jsxs)("li", {
            children: [xw && (0, ow.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: xw
            }), ww.message, Ow && (0, ow.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: sw("shaderPack:onlyIn", {
                variants: Ow
              })
            })]
          }, dw)
        })), xw > 0 && (0, ow.jsx)("li", {
          children: sw("shaderPack:moreErrors", {
            count: String(xw)
          })
        })]
      })
    }

    function Ww(ww) {
      let {
        className: dw,
        label: xw,
        diagnostics: Kw,
        t: vw
      } = ww;
      return 0 === Kw.length ? null : (0, ow.jsxs)(ow.Fragment, {
        children: [(0, ow.jsxs)("div", {
          className: dw,
          children: [(0, ow.jsx)(sw.b, {
            name: "triangle-exclamation"
          }), " ", vw(xw)]
        }), (0, ow.jsx)(Ow, {
          diagnostics: Kw,
          t: vw
        })]
      })
    }
  },
  10972: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      f: () => tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(8704),
      Ow = xw(2059),
      Ww = xw(1943),
      Sw = xw(1567),
      Cw = xw(10977),
      Hw = xw(6713),
      bw = xw(8739),
      mw = xw(8755),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        busy: dw,
        disabled: xw,
        onFiles: sw,
        footer: Kw
      } = ww;
      const {
        t: Cw
      } = (0, Sw.I)(), {
        getRootProps: Hw,
        getInputProps: bw,
        isDragActive: Yw,
        open: tw
      } = (0, vw.c)({
        onDrop: sw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xw
      });
      return (0, Dw.jsxs)("div", {
        ...Hw({
          className: ow()("ShaderPackDropZone", {
            ActiveDrag: Yw,
            Disabled: xw
          })
        }),
        children: [(0, Dw.jsx)("input", {
          ...bw({
            webkitdirectory: "true"
          })
        }), (0, Dw.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [dw && (0, Dw.jsx)(Ow.b, {}), !dw && (0, Dw.jsxs)(Dw.Fragment, {
            children: [(0, Dw.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Dw.jsx)(Ww.b, {
                name: "up-from-bracket"
              })
            }), (0, Dw.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Cw((0, mw.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Dw.jsx)(mw.d, {
              disabled: xw,
              openFolderPicker: tw,
              onFiles: sw
            })]
          })]
        }), Kw && (0, Dw.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ww => {
            ww.preventDefault()
          },
          children: Kw
        })]
      })
    }

    function tw(ww) {
      const {
        t: dw
      } = (0, Sw.I)(), [xw, Kw] = (0, sw.useState)(!1), [ow, vw] = (0, sw.useState)(null), Ow = (0, sw.useRef)(!1);
      return {
        loading: xw,
        error: ow,
        setError: vw,
        onFiles: async function(xw) {
          if (!Ow.current) {
            Ow.current = !0, Kw(!0), vw(null);
            try {
              await ww(await (0, Cw.d)(xw))
            } catch (sw) {
              sw instanceof Hw.d ? vw((0, bw.i)(dw, sw.translationKey, sw.params)) : (console.error("Failed to load the shader pack", sw), vw(dw("shaderPack:unexpectedError")))
            } finally {
              Ow.current = !1, Kw(!1)
            }
          }
        }
      }
    }
  },
  8739: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      e: () => vw,
      i: () => ow
    });
    var sw = xw(8742);
    const Kw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function ow(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const sw = {};
      for (const Kw in xw) sw[Kw] = `\0${Kw}\0`;
      return ww(dw, sw).replace(/\0(\w+)\0/g, ((ww, dw) => xw[dw]))
    }

    function vw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function Ow(ww) {
      const dw = new Map(ww.map((ww => [Ww(ww).join("."), ww])));
      if (0 === dw.size) return [];
      const xw = Cw([...dw.values()]);
      return 0 === xw[0].length ? [] : xw
    }

    function Ww(ww) {
      return Kw.map((dw => dw(ww)))
    }
    const Sw = Kw.map((ww => new Set(sw.i.map(ww)).size));

    function Cw(ww) {
      const dw = Kw.map((dw => new Set(ww.map(dw)))),
        xw = dw.reduce(((ww, dw) => ww * dw.size), 1),
        sw = dw.every(((ww, dw) => 1 === ww.size || ww.size === Sw[dw]));
      if (xw === ww.length && sw) return [Kw.filter(((ww, xw) => 1 === dw[xw].size)).map((dw => dw(ww[0])))];
      let ow = null;
      for (let vw = 0; vw < Kw.length; vw++) {
        if (1 === dw[vw].size) continue;
        const xw = Hw(ww, Kw[vw]).flatMap(Cw);
        (null === ow || xw.length < ow.length) && (ow = xw)
      }
      return ow
    }

    function Hw(ww, dw) {
      const xw = new Map;
      for (const Kw of ww) {
        var sw;
        const ww = dw(Kw);
        xw.set(ww, [...null !== (sw = xw.get(ww)) && void 0 !== sw ? sw : [], Kw])
      }
      return [...xw.values()]
    }
  },
  11026: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw
    });
    var sw = xw(66),
      Kw = xw(10936),
      ow = xw(1567),
      vw = xw(10930),
      Ow = xw(1446);
    const Ww = "\ue000",
      Sw = "\ue001",
      Cw = new RegExp(`([${Ww}${Sw}])`);

    function Hw(ww) {
      let {
        href: dw,
        text: xw
      } = ww;
      return (0, Ow.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: dw,
        target: "_blank",
        rel: "noopener noreferrer",
        children: xw
      })
    }

    function bw(ww) {
      let {
        className: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)(), bw = xw("shaderPackListing:bloxdhubHelp", {
        site: Ww,
        docs: Sw
      }).split(Cw);
      return (0, Ow.jsx)("p", {
        className: dw,
        children: bw.map(((ww, dw) => ww === Ww ? (0, Ow.jsx)(Hw, {
          href: Kw.h,
          text: Kw.d
        }, dw) : ww === Sw ? (0, Ow.jsx)(Hw, {
          href: vw.c,
          text: xw("shaderPackListing:docsLinkText")
        }, dw) : (0, Ow.jsx)(sw.Fragment, {
          children: ww
        }, dw)))
      })
    }
  },
  10958: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      ShaderPackPublishForm: () => Iw
    });
    var sw = xw(66),
      Kw = xw(10936),
      ow = xw(776),
      vw = xw(8748),
      Ow = xw(1943),
      Ww = xw(2053),
      Sw = xw(2456),
      Cw = xw(1473),
      Hw = xw(10964),
      bw = xw(10972),
      mw = xw(2100),
      Dw = xw(1567),
      Yw = xw(10986),
      tw = xw(11009),
      Mw = xw(10930),
      nw = xw(11026),
      Vw = xw(1446);

    function Iw(ww) {
      var dw, xw, Hw;
      let {
        existing: Iw,
        onPublished: Pw
      } = ww;
      const {
        t: yw
      } = (0, Dw.I)(), {
        userContext: Ew,
        isUserContextUpdating: fw
      } = (0, Cw.b)(), [Jw, pw] = (0, sw.useState)(null), [Tw, Uw] = (0, sw.useState)(0), [iw, aw] = (0, sw.useState)(null !== (dw = null === Iw || void 0 === Iw ? void 0 : Iw.name) && void 0 !== dw ? dw : ""), Aw = (0, sw.useRef)(iw), jw = (0, sw.useRef)(""), hw = ww => {
        Aw.current = ww, aw(ww)
      }, [qw, uw] = (0, sw.useState)(null !== (xw = null === Iw || void 0 === Iw ? void 0 : Iw.description) && void 0 !== xw ? xw : ""), rw = (0, sw.useRef)(qw), lw = (0, sw.useRef)(""), kw = ww => {
        rw.current = ww, uw(ww)
      }, [Qw, Rw] = (0, sw.useState)(!1), {
        loading: zw,
        error: ew,
        setError: Gw,
        onFiles: Fw
      } = (0, bw.f)((async ww => {
        const dw = await (0, Yw.loadPageShaderPackCompiler)();
        if (!dw) return void Gw(yw("shaderPack:compilerUnavailable"));
        const xw = await (0, tw.j)(dw, ww.files);
        if (pw({
            pack: ww,
            validation: xw,
            sourceBytes: (0, vw.A)(ww.files)
          }), !Iw) {
          var sw;
          if ("" !== Aw.current.trim() && Aw.current !== jw.current || (jw.current = (0, Kw.W)(ww.manifest.name.trim(), Kw.D), hw(jw.current)), "" === rw.current.trim() || rw.current === lw.current) lw.current = (0, Kw.W)((null !== (sw = ww.manifest.description) && void 0 !== sw ? sw : "").trim(), Kw.s), kw(lw.current);
          Uw((ww => ww + 1))
        }
      })), Zw = !fw && !Ew.isLoggedIn() && !ow.c.offlineMode, Xw = iw.trim(), Bw = Xw.length < Kw.F, Lw = null !== Jw && !1 !== (null === (Hw = Jw.validation) || void 0 === Hw ? void 0 : Hw.ok) && !zw && !Bw && !Zw && !fw;
      return (0, Vw.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, Vw.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Iw ? yw("shaderPackListing:uploadIntro", {
            minutes: String(Kw.I / 6e4)
          }) : yw("shaderPackListing:publishIntro")
        }), (0, Vw.jsx)(nw.e, {
          className: "ShaderPackPublishIntro"
        }), Zw && (0, Vw.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: yw("shaderPackListing:publishNeedsLogin")
        }), (0, Vw.jsx)(bw.b, {
          busy: zw,
          disabled: zw || Qw,
          onFiles: ww => {
            pw(null), Fw(ww)
          }
        }), Jw && (0, Vw.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, Vw.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Jw.pack.manifest.name
          }), (0, Vw.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [yw("shaderPackListing:sizeValue", {
              kilobytes: String((0, Mw.L)(Jw.sourceBytes))
            }), " \xb7", " ", yw("shaderPackListing:filesValue", {
              files: String(Jw.pack.files.length)
            })]
          }), (0, Vw.jsx)(Nw, {
            picked: Jw
          })]
        }), !Iw && (0, Vw.jsxs)(Vw.Fragment, {
          children: [(0, Vw.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Vw.jsx)("span", {
              children: yw("general:name")
            }), (0, Vw.jsx)(Sw.b, {
              className: "ShaderPackPublishInput",
              defaultValue: iw,
              maxLength: Kw.D,
              onValueChange: hw
            }, Tw), Jw && Bw && (0, Vw.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: yw("shaderPackListing:nameTooShort", {
                min: String(Kw.F)
              })
            })]
          }), (0, Vw.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Vw.jsx)("span", {
              children: yw("general:description")
            }), (0, Vw.jsx)(Sw.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: qw,
              maxLength: Kw.s,
              onValueChange: kw,
              useTextarea: !0
            }, Tw)]
          })]
        }), ew && (0, Vw.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: ew
        }), (0, Vw.jsxs)(Ww.m, {
          className: "ShaderPackPublishButton",
          disabled: !Lw,
          loading: Qw,
          onClick: () => {
            !async function() {
              var ww;
              if (!Jw) return;
              const {
                name: dw,
                description: xw
              } = null !== Iw && void 0 !== Iw ? Iw : {
                name: Xw,
                description: qw.trim()
              }, sw = {
                packId: null !== (ww = null === Iw || void 0 === Iw ? void 0 : Iw.packId) && void 0 !== ww ? ww : null,
                name: dw,
                description: xw,
                apiVersion: Jw.pack.manifest.apiVersion,
                files: (0, vw.w)(Jw.pack.files),
                keepCircleShadows: !0 === Jw.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(sw)).byteLength > 1024 * Kw.T) Gw(yw("shaderPackListing:publishTooBig", {
                kilobytes: String(Kw.T)
              }));
              else {
                Rw(!0), Gw(null);
                try {
                  Pw(await mw.d.publishShaderPack(Ew, sw))
                } catch (ow) {
                  console.error("Failed to publish the shader pack", ow), Gw((0, Mw.x)(ow, yw, "shaderPackListing:publishFailed"))
                } finally {
                  Rw(!1)
                }
              }
            }()
          },
          children: [(0, Vw.jsx)(Ow.b, {
            name: "upload"
          }), " ", yw(Iw ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Nw(ww) {
      var dw;
      let {
        picked: xw
      } = ww;
      const {
        t: sw
      } = (0, Dw.I)(), {
        validation: Kw
      } = xw;
      if (null === Kw) return (0, Vw.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: sw("shaderPackListing:publishUnchecked")
      });
      if (!Kw.ok) {
        const {
          forWarnings: ww,
          errors: dw,
          warnings: xw
        } = (0, tw.c)(Kw);
        return (0, Vw.jsxs)(Vw.Fragment, {
          children: [(0, Vw.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, Vw.jsx)(Ow.b, {
              name: "triangle-exclamation"
            }), " ", sw(ww ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, Vw.jsx)(Hw.c, {
            diagnostics: dw,
            more: Kw.moreErrors,
            t: sw
          }), (0, Vw.jsx)(Hw.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: xw,
            t: sw
          })]
        })
      }
      return (0, Vw.jsxs)(Vw.Fragment, {
        children: [(0, Vw.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, Vw.jsx)(Ow.b, {
            name: "circle-check"
          }), " ", sw("shaderPackListing:publishReady")]
        }), (0, Vw.jsx)(Hw.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Kw.offInStrict,
          t: sw
        }), (0, Vw.jsx)(Hw.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (dw = Kw.warnings) && void 0 !== dw ? dw : [],
          t: sw
        })]
      })
    }
  },
  8742: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw.h,
      i: () => Kw,
      l: () => sw.o
    });
    var sw = xw(8748);
    const Kw = [!1, !0].flatMap((ww => ["terrain", "liquid", "model", "sky"].map((dw => ({
      strict: ww,
      program: dw
    })))))
  },
  11e3: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      shaderPackTextures: () => Ow
    });
    var sw = xw(8748);
    let Kw = null,
      ow = null;

    function vw() {
      return ow ??= Promise.all([xw.e(102), xw.e(178)]).then((() => xw(44371))).then((ww => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: dw,
          textureNameToIndex: xw,
          textureAnimationData: ow
        } = ww;
        return Kw ??= (0, sw.l)(xw, ow, dw), Kw
      })), ow
    }

    function Ow() {
      if (null === Kw) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kw
    }
  },
  11009: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      f: () => mw,
      j: () => Hw
    });
    var sw = xw(6421),
      Kw = xw(11018),
      ow = xw(11021),
      vw = xw(11e3),
      Ow = xw(842);
    const Ww = 100,
      Sw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.warnings) && void 0 !== dw ? dw : [],
        sw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Sw.some((dw => ww.message.includes(dw))) && xw.some((dw => dw.file === ww.file && dw.line === ww.line))));
      return sw ? {
        forWarnings: sw,
        errors: xw,
        warnings: []
      } : {
        forWarnings: sw,
        errors: ww.errors,
        warnings: xw
      }
    }

    function Hw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ow.t)();
      return bw(ww, ww.mG(dw, (0, vw.shaderPackTextures)()), xw, sw)
    }
    async function bw(ww, dw, xw, Kw) {
      if (dw.errors.length > 0) return Dw(ww, dw.errors, dw);
      const ow = await
      function(ww) {
        return (0, Ow.b)(ww, "validate the shader pack")
      }(Kw);
      if (!ow) return null;
      if (void 0 !== xw && (0, sw.v)(xw)) return Dw(ww, [], dw);
      const vw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (dw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", dw), null
        }
      }(ow);
      if (!vw) return null;
      let Ww = !1;
      vw.lost.then((() => {
        Ww = !0
      }));
      try {
        const xw = await Promise.all(dw.validationModules.map((dw => async function(ww, dw, xw) {
          dw.pushErrorScope("validation");
          const sw = dw.createShaderModule({
              code: xw.code
            }),
            Kw = dw.popErrorScope(),
            {
              messages: ow
            } = await sw.getCompilationInfo(),
            vw = ow.filter((ww => "error" === ww.type)).map((dw => ww.mapValidationMessage(xw, dw))),
            Ow = await Kw;
          Ow && 0 === vw.length && vw.push({
            file: null,
            line: 0,
            message: Ow.message,
            variants: [xw.key]
          });
          return vw
        }(ww, vw, dw))));
        return Ww ? null : Dw(ww, ww.YG(xw.flat()), dw)
      } catch (Sw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Sw), null
      } finally {
        vw.destroy()
      }
    }
    async function mw(ww, dw) {
      var xw, sw;
      let Ww = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => dw.mG((0, ow.storedShaderPackFiles)(ww), (0, vw.shaderPackTextures)());
      if (!(0, ow.shaderPackNeedsCheck)(ww, dw) || (0, ow.isOtherApiVersion)(ww) || null !== (xw = ww.validation) && void 0 !== xw && xw.failedInGame) return ww;
      const Sw = await bw(dw, Ww(), (0, Kw.shippedPresetOf)(ww), (0, Ow.t)());
      if (!Sw) return ww;
      const Cw = !1 === (null === (sw = ww.validation) || void 0 === sw ? void 0 : sw.ok) && !ww.validation.fromRecheck,
        Hw = {
          ...ww,
          validation: Cw ? Sw : {
            ...Sw,
            fromRecheck: !0
          }
        };
      return await (0, ow.replaceShaderPack)(ww, Hw, dw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Hw
    }

    function Dw(ww, dw, xw) {
      return {
        headerVersion: (0, ow.pageShaderPackValidationVersion)(ww),
        ok: 0 === dw.length,
        errors: dw.slice(0, Ww),
        moreErrors: Math.max(0, dw.length - Ww),
        offInStrict: xw.offInStrict,
        warnings: xw.warnings
      }
    }
  },
  8748: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => bw,
      b: () => Ow,
      f: () => vw,
      h: () => sw,
      l: () => Yw,
      m: () => Hw,
      o: () => Kw,
      s: () => ow,
      u: () => Sw,
      w: () => Cw
    });
    const sw = 5;

    function Kw(ww) {
      return ww === sw
    }

    function ow(ww) {
      return [...ww.features]
    }
    const vw = 262144,
      Ow = 256,
      Ww = 256;

    function Sw(ww) {
      if ("object" !== typeof ww || null === ww || Array.isArray(ww)) return "The pack has no files.";
      const dw = [];
      for (const [xw, sw] of Object.entries(ww)) {
        if ("string" !== typeof sw) return `${xw} isn't text.`;
        dw.push({
          path: xw,
          source: sw
        })
      }
      return dw.sort(((ww, dw) => Hw(ww.path, dw.path))),
        function(ww) {
          if (0 === ww.length) return "The pack has no .wgsl files.";
          if (ww.length > Ow) return `The pack has more than ${Ow} .wgsl files.`;
          const dw = new Set;
          for (const {
              path: xw
            }
            of ww) {
            const ww = mw(xw);
            if (null !== ww) return ww;
            if (dw.has(xw)) return `The pack has two files at ${xw}.`;
            dw.add(xw)
          }
          return bw(ww) > vw ? `The pack's .wgsl files are over ${vw/1024} KB in total.` : null
        }(dw) ?? dw
    }

    function Cw(ww) {
      const dw = {};
      for (const xw of ww) dw[xw.path] = xw.source;
      return dw
    }

    function Hw(ww, dw) {
      return ww < dw ? -1 : ww > dw ? 1 : 0
    }

    function bw(ww) {
      const dw = new TextEncoder;
      let xw = 0;
      for (const {
          source: sw
        }
        of ww) xw += dw.encode(sw).byteLength;
      return xw
    }

    function mw(ww) {
      if (!ww.toLowerCase().endsWith(".wgsl")) return `${ww} isn't a .wgsl file.`;
      if (ww.length > Ww) return `A file path is over ${Ww} characters.`;
      if (ww.includes("\\") || /[\u0000-\u001f]/.test(ww)) return `${ww} isn't a valid file path.`;
      return ww.split("/").some((ww => "" === ww || "." === ww || ".." === ww)) ? `${ww} isn't a valid file path.` : null
    }
    const Dw = /^(.*)\[rot\[([1-4])$/;

    function Yw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const sw = new Map;
      dw.forEach(((ww, dw) => {
        let {
          numAnimStates: xw,
          animStartIdx: Kw
        } = ww;
        for (let ow = 1; ow < xw; ow++) sw.set(Kw + ow - 1, dw)
      }));
      const Kw = Object.entries(ww),
        ow = new Map;
      for (const [Yw, tw] of Kw) {
        const ww = Dw.exec(Yw);
        "1" === ww?.[2] && ow.set(ww[1], tw + 1)
      }
      const vw = ww => {
          const dw = Dw.exec(ww);
          return dw && ow.has(dw[1]) ? {
            root: dw[1],
            rotation: Number(dw[2]) - 1
          } : null
        },
        Ow = new Set(Kw.map((ww => {
          let [dw] = ww;
          return vw(dw)?.root ?? dw
        }))),
        Ww = (ww, xw) => {
          const sw = ww.replace(/_?0$/, "");
          return (dw[xw]?.numAnimStates ?? 0) > 1 && !Ow.has(sw) ? sw : ww
        },
        Sw = new Map;
      for (const [Dw, Yw] of Kw) Sw.set(Yw, Ww(vw(Dw)?.root ?? Dw, Yw));
      const Cw = Kw.reduce(((ww, dw) => {
          let [, xw] = dw;
          return Math.max(ww, xw + 1)
        }), 0),
        Hw = Array.from({
          length: Cw
        }, ((ww, dw) => ({
          id: dw + 1,
          rotation: 0
        }))),
        bw = new Map,
        mw = new Map;
      for (const [Dw, Yw] of Kw) {
        const ww = vw(Dw),
          dw = sw.get(Yw);
        if (void 0 !== dw) {
          const xw = Sw.get(dw);
          mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "frame"
          }), ww && !mw.has(ww.root) && mw.set(ww.root, {
            name: ww.root,
            texture: xw,
            kind: "frame"
          });
          continue
        }
        const xw = Sw.get(Yw),
          Kw = ww?.root ?? Dw;
        if (xw !== Kw && mw.set(Kw, {
            name: Kw,
            texture: xw,
            kind: "frame"
          }), ww) {
          const dw = ow.get(ww.root);
          Hw[Yw] = {
            id: dw,
            rotation: ww.rotation
          }, bw.set(xw, dw), mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "rotation"
          })
        } else bw.set(xw, Yw + 1)
      }
      for (const Dw of bw.keys()) mw.delete(Dw);
      for (const [Dw, Yw] of xw) {
        const ww = bw.get(Yw);
        void 0 === ww || bw.has(Dw) || (bw.set(Dw, ww), mw.delete(Dw))
      }
      return {
        named: [...bw].sort(((ww, dw) => {
          let [xw] = ww, [sw] = dw;
          return xw < sw ? -1 : xw > sw ? 1 : 0
        })).map((ww => {
          let [dw, xw] = ww;
          return {
            name: dw,
            id: xw
          }
        })),
        aliases: [...mw.values()],
        layers: Hw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);