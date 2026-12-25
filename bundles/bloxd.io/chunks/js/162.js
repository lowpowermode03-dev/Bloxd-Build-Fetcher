export const id = 162;
export const ids = [162, 167, 204];
export const modules = {
  8336: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      g: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1902),
      Nt = Bt(1452),
      gt = Bt(112),
      Lt = Bt(6236),
      Yt = Bt(1338);

    function Dt() {
      return !(0, gt.isMobile)()
    }

    function dt(tt) {
      let {
        disabled: rt,
        openFolderPicker: Bt,
        onFiles: gt
      } = tt;
      const {
        t: dt
      } = (0, Nt.B)(), xt = (0, kt.useRef)(null);
      return (0, Yt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Yt.jsx)("input", {
          ref: xt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const rt = Array.from(tt.target.files);
            tt.target.value = "", gt(rt)
          }
        }), Dt() && (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: Bt,
          children: dt("general:chooseFolder")
        }), (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: () => {
            (0, Lt.e)(xt.current)
          },
          children: dt("general:chooseZip")
        })]
      })
    }
  },
  10597: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      e: () => Yt
    });
    var kt = Bt(1815),
      St = Bt(8321),
      Nt = Bt(1338);
    const gt = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Lt(tt) {
      let {
        diagnostics: rt,
        more: Bt = 0,
        t: kt
      } = tt;
      return (0, Nt.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [rt.map(((tt, rt) => {
          const Bt = (0, St.i)(tt),
            Lt = function(tt, rt) {
              const Bt = (0, St.e)(null !== tt && void 0 !== tt ? tt : []);
              if (0 === Bt.length) return null;
              return Bt.map((tt => tt.map((tt => rt(gt[tt]))).join(", "))).join("; ")
            }(tt.variants, kt);
          return (0, Nt.jsxs)("li", {
            children: [Bt && (0, Nt.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Bt
            }), tt.message, Lt && (0, Nt.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kt("shaderPack:onlyIn", {
                variants: Lt
              })
            })]
          }, rt)
        })), Bt > 0 && (0, Nt.jsx)("li", {
          children: kt("shaderPack:moreErrors", {
            count: String(Bt)
          })
        })]
      })
    }

    function Yt(tt) {
      let {
        className: rt,
        label: Bt,
        diagnostics: St,
        t: gt
      } = tt;
      return 0 === St.length ? null : (0, Nt.jsxs)(Nt.Fragment, {
        children: [(0, Nt.jsxs)("div", {
          className: rt,
          children: [(0, Nt.jsx)(kt.b, {
            name: "triangle-exclamation"
          }), " ", gt(Bt)]
        }), (0, Nt.jsx)(Lt, {
          diagnostics: St,
          t: gt
        })]
      })
    }
  },
  10604: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      i: () => Wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(8263),
      Lt = Bt(1912),
      Yt = Bt(1815),
      Dt = Bt(1452),
      dt = Bt(10610),
      xt = Bt(6309),
      nt = Bt(8321),
      Ut = Bt(8336),
      Mt = Bt(1338);

    function it(tt) {
      let {
        busy: rt,
        disabled: Bt,
        onFiles: kt,
        footer: St
      } = tt;
      const {
        t: dt
      } = (0, Dt.B)(), {
        getRootProps: xt,
        getInputProps: nt,
        isDragActive: it,
        open: Wt
      } = (0, gt.b)({
        onDrop: kt,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Bt
      });
      return (0, Mt.jsxs)("div", {
        ...xt({
          className: Nt()("ShaderPackDropZone", {
            ActiveDrag: it,
            Disabled: Bt
          })
        }),
        children: [(0, Mt.jsx)("input", {
          ...nt({
            webkitdirectory: "true"
          })
        }), (0, Mt.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [rt && (0, Mt.jsx)(Lt.c, {}), !rt && (0, Mt.jsxs)(Mt.Fragment, {
            children: [(0, Mt.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Mt.jsx)(Yt.b, {
                name: "up-from-bracket"
              })
            }), (0, Mt.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: dt((0, Ut.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Mt.jsx)(Ut.c, {
              disabled: Bt,
              openFolderPicker: Wt,
              onFiles: kt
            })]
          })]
        }), St && (0, Mt.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: tt => {
            tt.preventDefault()
          },
          children: St
        })]
      })
    }

    function Wt(tt) {
      const {
        t: rt
      } = (0, Dt.B)(), [Bt, St] = (0, kt.useState)(!1), [Nt, gt] = (0, kt.useState)(null), Lt = (0, kt.useRef)(!1);
      return {
        loading: Bt,
        error: Nt,
        setError: gt,
        onFiles: async function(Bt) {
          if (!Lt.current) {
            Lt.current = !0, St(!0), gt(null);
            try {
              await tt(await (0, dt.e)(Bt))
            } catch (kt) {
              kt instanceof xt.e ? gt((0, nt.l)(rt, kt.translationKey, kt.params)) : (console.error("Failed to load the shader pack", kt), gt(rt("shaderPack:unexpectedError")))
            } finally {
              Lt.current = !1, St(!1)
            }
          }
        }
      }
    }
  },
  8321: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      i: () => gt,
      l: () => Nt
    });
    var kt = Bt(8330);
    const St = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function Nt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kt = {};
      for (const St in Bt) kt[St] = `\0${St}\0`;
      return tt(rt, kt).replace(/\0(\w+)\0/g, ((tt, rt) => Bt[rt]))
    }

    function gt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Lt(tt) {
      const rt = new Map(tt.map((tt => [Yt(tt).join("."), tt])));
      if (0 === rt.size) return [];
      const Bt = dt([...rt.values()]);
      return 0 === Bt[0].length ? [] : Bt
    }

    function Yt(tt) {
      return St.map((rt => rt(tt)))
    }
    const Dt = St.map((tt => new Set(kt.f.map(tt)).size));

    function dt(tt) {
      const rt = St.map((rt => new Set(tt.map(rt)))),
        Bt = rt.reduce(((tt, rt) => tt * rt.size), 1),
        kt = rt.every(((tt, rt) => 1 === tt.size || tt.size === Dt[rt]));
      if (Bt === tt.length && kt) return [St.filter(((tt, Bt) => 1 === rt[Bt].size)).map((rt => rt(tt[0])))];
      let Nt = null;
      for (let gt = 0; gt < St.length; gt++) {
        if (1 === rt[gt].size) continue;
        const Bt = xt(tt, St[gt]).flatMap(dt);
        (null === Nt || Bt.length < Nt.length) && (Nt = Bt)
      }
      return Nt
    }

    function xt(tt, rt) {
      const Bt = new Map;
      for (const St of tt) {
        var kt;
        const tt = rt(St);
        Bt.set(tt, [...null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : [], St])
      }
      return [...Bt.values()]
    }
  },
  10661: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt
    });
    var kt = Bt(69),
      St = Bt(8179),
      Nt = Bt(1452),
      gt = Bt(8176),
      Lt = Bt(1338);
    const Yt = "\ue000",
      Dt = "\ue001",
      dt = new RegExp(`([${Yt}${Dt}])`);

    function xt(tt) {
      let {
        href: rt,
        text: Bt
      } = tt;
      return (0, Lt.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: rt,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Bt
      })
    }

    function nt(tt) {
      let {
        className: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)(), nt = Bt("shaderPackListing:bloxdhubHelp", {
        site: Yt,
        docs: Dt
      }).split(dt);
      return (0, Lt.jsx)("p", {
        className: rt,
        children: nt.map(((tt, rt) => tt === Yt ? (0, Lt.jsx)(xt, {
          href: St.h,
          text: St.b
        }, rt) : tt === Dt ? (0, Lt.jsx)(xt, {
          href: gt.d,
          text: Bt("shaderPackListing:docsLinkText")
        }, rt) : (0, Lt.jsx)(kt.Fragment, {
          children: tt
        }, rt)))
      })
    }
  },
  10592: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      ShaderPackPublishForm: () => Xt
    });
    var kt = Bt(69),
      St = Bt(8179),
      Nt = Bt(758),
      gt = Bt(8334),
      Lt = Bt(1815),
      Yt = Bt(1902),
      Dt = Bt(2241),
      dt = Bt(1366),
      xt = Bt(10597),
      nt = Bt(10604),
      Ut = Bt(1960),
      Mt = Bt(1452),
      it = Bt(10617),
      Wt = Bt(10647),
      ft = Bt(8176),
      Kt = Bt(10661),
      Zt = Bt(1338);

    function Xt(tt) {
      var rt, Bt, xt;
      let {
        existing: Xt,
        onPublished: wt
      } = tt;
      const {
        t: ht
      } = (0, Mt.B)(), {
        userContext: Ot,
        isUserContextUpdating: jt
      } = (0, dt.e)(), [Pt, ct] = (0, kt.useState)(null), [bt, mt] = (0, kt.useState)(0), [yt, Ft] = (0, kt.useState)(null !== (rt = null === Xt || void 0 === Xt ? void 0 : Xt.name) && void 0 !== rt ? rt : ""), pt = (0, kt.useRef)(yt), st = (0, kt.useRef)(""), Ct = tt => {
        pt.current = tt, Ft(tt)
      }, [Vt, Tt] = (0, kt.useState)(null !== (Bt = null === Xt || void 0 === Xt ? void 0 : Xt.description) && void 0 !== Bt ? Bt : ""), ut = (0, kt.useRef)(Vt), Jt = (0, kt.useRef)(""), At = tt => {
        ut.current = tt, Tt(tt)
      }, [qt, zt] = (0, kt.useState)(!1), {
        loading: lt,
        error: ot,
        setError: et,
        onFiles: Ht
      } = (0, nt.i)((async tt => {
        const rt = await (0, it.loadPageShaderPackCompiler)();
        if (!rt) return void et(ht("shaderPack:compilerUnavailable"));
        const Bt = await (0, Wt.i)(rt, tt.files);
        if (ct({
            pack: tt,
            validation: Bt,
            sourceBytes: (0, gt.q)(tt.files)
          }), !Xt) {
          var kt;
          if ("" !== pt.current.trim() && pt.current !== st.current || (st.current = (0, St.V)(tt.manifest.name.trim(), St.F), Ct(st.current)), "" === ut.current.trim() || ut.current === Jt.current) Jt.current = (0, St.V)((null !== (kt = tt.manifest.description) && void 0 !== kt ? kt : "").trim(), St.s), At(Jt.current);
          mt((tt => tt + 1))
        }
      })), vt = !jt && !Ot.isLoggedIn() && !Nt.c.offlineMode, It = yt.trim(), Gt = It.length < St.J, Rt = null !== Pt && !1 !== (null === (xt = Pt.validation) || void 0 === xt ? void 0 : xt.ok) && !lt && !Gt && !vt && !jt;
      return (0, Zt.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, Zt.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Xt ? ht("shaderPackListing:uploadIntro", {
            minutes: String(St.P / 6e4)
          }) : ht("shaderPackListing:publishIntro")
        }), (0, Zt.jsx)(Kt.e, {
          className: "ShaderPackPublishIntro"
        }), vt && (0, Zt.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: ht("shaderPackListing:publishNeedsLogin")
        }), (0, Zt.jsx)(nt.e, {
          busy: lt,
          disabled: lt || qt,
          onFiles: tt => {
            ct(null), Ht(tt)
          }
        }), Pt && (0, Zt.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, Zt.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Pt.pack.manifest.name
          }), (0, Zt.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [ht("shaderPackListing:sizeValue", {
              kilobytes: String((0, ft.P)(Pt.sourceBytes))
            }), " \xb7", " ", ht("shaderPackListing:filesValue", {
              files: String(Pt.pack.files.length)
            })]
          }), (0, Zt.jsx)(Qt, {
            picked: Pt
          })]
        }), !Xt && (0, Zt.jsxs)(Zt.Fragment, {
          children: [(0, Zt.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Zt.jsx)("span", {
              children: ht("general:name")
            }), (0, Zt.jsx)(Dt.e, {
              className: "ShaderPackPublishInput",
              defaultValue: yt,
              maxLength: St.F,
              onValueChange: Ct
            }, bt), Pt && Gt && (0, Zt.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: ht("shaderPackListing:nameTooShort", {
                min: String(St.J)
              })
            })]
          }), (0, Zt.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, Zt.jsx)("span", {
              children: ht("general:description")
            }), (0, Zt.jsx)(Dt.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Vt,
              maxLength: St.s,
              onValueChange: At,
              useTextarea: !0
            }, bt)]
          })]
        }), ot && (0, Zt.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: ot
        }), (0, Zt.jsxs)(Yt.l, {
          className: "ShaderPackPublishButton",
          disabled: !Rt,
          loading: qt,
          onClick: () => {
            !async function() {
              var tt;
              if (!Pt) return;
              const {
                name: rt,
                description: Bt
              } = null !== Xt && void 0 !== Xt ? Xt : {
                name: It,
                description: Vt.trim()
              }, kt = {
                packId: null !== (tt = null === Xt || void 0 === Xt ? void 0 : Xt.packId) && void 0 !== tt ? tt : null,
                name: rt,
                description: Bt,
                apiVersion: Pt.pack.manifest.apiVersion,
                files: (0, gt.p)(Pt.pack.files),
                keepCircleShadows: !0 === Pt.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(kt)).byteLength > 1024 * St.T) et(ht("shaderPackListing:publishTooBig", {
                kilobytes: String(St.T)
              }));
              else {
                zt(!0), et(null);
                try {
                  wt(await Ut.e.publishShaderPack(Ot, kt))
                } catch (Nt) {
                  console.error("Failed to publish the shader pack", Nt), et((0, ft.u)(Nt, ht, "shaderPackListing:publishFailed"))
                } finally {
                  zt(!1)
                }
              }
            }()
          },
          children: [(0, Zt.jsx)(Lt.b, {
            name: "upload"
          }), " ", ht(Xt ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Qt(tt) {
      var rt;
      let {
        picked: Bt
      } = tt;
      const {
        t: kt
      } = (0, Mt.B)(), {
        validation: St
      } = Bt;
      if (null === St) return (0, Zt.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: kt("shaderPackListing:publishUnchecked")
      });
      if (!St.ok) {
        const {
          forWarnings: tt,
          errors: rt,
          warnings: Bt
        } = (0, Wt.b)(St);
        return (0, Zt.jsxs)(Zt.Fragment, {
          children: [(0, Zt.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, Zt.jsx)(Lt.b, {
              name: "triangle-exclamation"
            }), " ", kt(tt ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, Zt.jsx)(xt.d, {
            diagnostics: rt,
            more: St.moreErrors,
            t: kt
          }), (0, Zt.jsx)(xt.e, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Bt,
            t: kt
          })]
        })
      }
      return (0, Zt.jsxs)(Zt.Fragment, {
        children: [(0, Zt.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, Zt.jsx)(Lt.b, {
            name: "circle-check"
          }), " ", kt("shaderPackListing:publishReady")]
        }), (0, Zt.jsx)(xt.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: St.offInStrict,
          t: kt
        }), (0, Zt.jsx)(xt.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (rt = St.warnings) && void 0 !== rt ? rt : [],
          t: kt
        })]
      })
    }
  },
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