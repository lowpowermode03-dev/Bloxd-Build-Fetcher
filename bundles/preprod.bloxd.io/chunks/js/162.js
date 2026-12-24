export const id = 162;
export const ids = [162, 167, 204];
export const modules = {
  8386: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      h: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1939),
      Wi = Ui(1470),
      mi = Ui(121),
      li = Ui(6413),
      Gi = Ui(1366);

    function Ii() {
      return !(0, mi.isMobile)()
    }

    function vi(ii) {
      let {
        disabled: ui,
        openFolderPicker: Ui,
        onFiles: mi
      } = ii;
      const {
        t: vi
      } = (0, Wi.H)(), Si = (0, ei.useRef)(null);
      return (0, Gi.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gi.jsx)("input", {
          ref: Si,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ii) {
            const ui = Array.from(ii.target.files);
            ii.target.value = "", mi(ui)
          }
        }), Ii() && (0, Gi.jsx)(Ri.e, {
          disabled: ui,
          onClick: Ui,
          children: vi("general:chooseFolder")
        }), (0, Gi.jsx)(Ri.e, {
          disabled: ui,
          onClick: () => {
            (0, li.e)(Si.current)
          },
          children: vi("general:chooseZip")
        })]
      })
    }
  },
  10590: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      i: () => Gi
    });
    var ei = Ui(1845),
      Ri = Ui(8369),
      Wi = Ui(1366);
    const mi = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function li(ii) {
      let {
        diagnostics: ui,
        more: Ui = 0,
        t: ei
      } = ii;
      return (0, Wi.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ui.map(((ii, ui) => {
          const Ui = (0, Ri.g)(ii),
            li = function(ii, ui) {
              const Ui = (0, Ri.e)(null !== ii && void 0 !== ii ? ii : []);
              if (0 === Ui.length) return null;
              return Ui.map((ii => ii.map((ii => ui(mi[ii]))).join(", "))).join("; ")
            }(ii.variants, ei);
          return (0, Wi.jsxs)("li", {
            children: [Ui && (0, Wi.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Ui
            }), ii.message, li && (0, Wi.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: ei("shaderPack:onlyIn", {
                variants: li
              })
            })]
          }, ui)
        })), Ui > 0 && (0, Wi.jsx)("li", {
          children: ei("shaderPack:moreErrors", {
            count: String(Ui)
          })
        })]
      })
    }

    function Gi(ii) {
      let {
        className: ui,
        label: Ui,
        diagnostics: Ri,
        t: mi
      } = ii;
      return 0 === Ri.length ? null : (0, Wi.jsxs)(Wi.Fragment, {
        children: [(0, Wi.jsxs)("div", {
          className: ui,
          children: [(0, Wi.jsx)(ei.e, {
            name: "triangle-exclamation"
          }), " ", mi(Ui)]
        }), (0, Wi.jsx)(li, {
          diagnostics: Ri,
          t: mi
        })]
      })
    }
  },
  10598: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      i: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(8324),
      li = Ui(1956),
      Gi = Ui(1845),
      Ii = Ui(1470),
      vi = Ui(10603),
      Si = Ui(6469),
      Pi = Ui(8369),
      Di = Ui(8386),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        busy: ui,
        disabled: Ui,
        onFiles: ei,
        footer: Ri
      } = ii;
      const {
        t: vi
      } = (0, Ii.H)(), {
        getRootProps: Si,
        getInputProps: Pi,
        isDragActive: Xi,
        open: Qi
      } = (0, mi.b)({
        onDrop: ei,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ui
      });
      return (0, Zi.jsxs)("div", {
        ...Si({
          className: Wi()("ShaderPackDropZone", {
            ActiveDrag: Xi,
            Disabled: Ui
          })
        }),
        children: [(0, Zi.jsx)("input", {
          ...Pi({
            webkitdirectory: "true"
          })
        }), (0, Zi.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [ui && (0, Zi.jsx)(li.e, {}), !ui && (0, Zi.jsxs)(Zi.Fragment, {
            children: [(0, Zi.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Zi.jsx)(Gi.e, {
                name: "up-from-bracket"
              })
            }), (0, Zi.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: vi((0, Di.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Zi.jsx)(Di.e, {
              disabled: Ui,
              openFolderPicker: Qi,
              onFiles: ei
            })]
          })]
        }), Ri && (0, Zi.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ii => {
            ii.preventDefault()
          },
          children: Ri
        })]
      })
    }

    function Qi(ii) {
      const {
        t: ui
      } = (0, Ii.H)(), [Ui, Ri] = (0, ei.useState)(!1), [Wi, mi] = (0, ei.useState)(null), li = (0, ei.useRef)(!1);
      return {
        loading: Ui,
        error: Wi,
        setError: mi,
        onFiles: async function(Ui) {
          if (!li.current) {
            li.current = !0, Ri(!0), mi(null);
            try {
              await ii(await (0, vi.c)(Ui))
            } catch (ei) {
              ei instanceof Si.e ? mi((0, Pi.i)(ui, ei.translationKey, ei.params)) : (console.error("Failed to load the shader pack", ei), mi(ui("shaderPack:unexpectedError")))
            } finally {
              li.current = !1, Ri(!1)
            }
          }
        }
      }
    }
  },
  8369: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => mi,
      i: () => Wi
    });
    var ei = Ui(8378);
    const Ri = [ii => ii.strict ? "strict" : "nonStrict", ii => ii.program];

    function Wi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ei = {};
      for (const Ri in Ui) ei[Ri] = `\0${Ri}\0`;
      return ii(ui, ei).replace(/\0(\w+)\0/g, ((ii, ui) => Ui[ui]))
    }

    function mi(ii) {
      return null === ii.file ? null : ii.line > 0 ? `${ii.file}:${ii.line}` : ii.file
    }

    function li(ii) {
      const ui = new Map(ii.map((ii => [Gi(ii).join("."), ii])));
      if (0 === ui.size) return [];
      const Ui = vi([...ui.values()]);
      return 0 === Ui[0].length ? [] : Ui
    }

    function Gi(ii) {
      return Ri.map((ui => ui(ii)))
    }
    const Ii = Ri.map((ii => new Set(ei.e.map(ii)).size));

    function vi(ii) {
      const ui = Ri.map((ui => new Set(ii.map(ui)))),
        Ui = ui.reduce(((ii, ui) => ii * ui.size), 1),
        ei = ui.every(((ii, ui) => 1 === ii.size || ii.size === Ii[ui]));
      if (Ui === ii.length && ei) return [Ri.filter(((ii, Ui) => 1 === ui[Ui].size)).map((ui => ui(ii[0])))];
      let Wi = null;
      for (let mi = 0; mi < Ri.length; mi++) {
        if (1 === ui[mi].size) continue;
        const Ui = Si(ii, Ri[mi]).flatMap(vi);
        (null === Wi || Ui.length < Wi.length) && (Wi = Ui)
      }
      return Wi
    }

    function Si(ii, ui) {
      const Ui = new Map;
      for (const Ri of ii) {
        var ei;
        const ii = ui(Ri);
        Ui.set(ii, [...null !== (ei = Ui.get(ii)) && void 0 !== ei ? ei : [], Ri])
      }
      return [...Ui.values()]
    }
  },
  10669: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi
    });
    var ei = Ui(80),
      Ri = Ui(8217),
      Wi = Ui(1470),
      mi = Ui(8208),
      li = Ui(1366);
    const Gi = "\ue000",
      Ii = "\ue001",
      vi = new RegExp(`([${Gi}${Ii}])`);

    function Si(ii) {
      let {
        href: ui,
        text: Ui
      } = ii;
      return (0, li.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: ui,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Ui
      })
    }

    function Pi(ii) {
      let {
        className: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)(), Pi = Ui("shaderPackListing:bloxdhubHelp", {
        site: Gi,
        docs: Ii
      }).split(vi);
      return (0, li.jsx)("p", {
        className: ui,
        children: Pi.map(((ii, ui) => ii === Gi ? (0, li.jsx)(Si, {
          href: Ri.k,
          text: Ri.c
        }, ui) : ii === Ii ? (0, li.jsx)(Si, {
          href: mi.b,
          text: Ui("shaderPackListing:docsLinkText")
        }, ui) : (0, li.jsx)(ei.Fragment, {
          children: ii
        }, ui)))
      })
    }
  },
  10586: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      ShaderPackPublishForm: () => si
    });
    var ei = Ui(80),
      Ri = Ui(8217),
      Wi = Ui(752),
      mi = Ui(8383),
      li = Ui(1845),
      Gi = Ui(1939),
      Ii = Ui(2304),
      vi = Ui(1397),
      Si = Ui(10590),
      Pi = Ui(10598),
      Di = Ui(1996),
      Zi = Ui(1470),
      Xi = Ui(10607),
      Qi = Ui(10641),
      zi = Ui(8208),
      Yi = Ui(10669),
      di = Ui(1366);

    function si(ii) {
      var ui, Ui, Si;
      let {
        existing: si,
        onPublished: ti
      } = ii;
      const {
        t: Ti
      } = (0, Zi.H)(), {
        userContext: qi,
        isUserContextUpdating: gi
      } = (0, vi.d)(), [ri, ki] = (0, ei.useState)(null), [ji, ni] = (0, ei.useState)(0), [Vi, Hi] = (0, ei.useState)(null !== (ui = null === si || void 0 === si ? void 0 : si.name) && void 0 !== ui ? ui : ""), Ei = (0, ei.useRef)(Vi), fi = (0, ei.useRef)(""), Ni = ii => {
        Ei.current = ii, Hi(ii)
      }, [yi, Ki] = (0, ei.useState)(null !== (Ui = null === si || void 0 === si ? void 0 : si.description) && void 0 !== Ui ? Ui : ""), ci = (0, ei.useRef)(yi), oi = (0, ei.useRef)(""), Fi = ii => {
        ci.current = ii, Ki(ii)
      }, [xi, ai] = (0, ei.useState)(!1), {
        loading: Ai,
        error: Mi,
        setError: bi,
        onFiles: Ji
      } = (0, Pi.i)((async ii => {
        const ui = await (0, Xi.loadPageShaderPackCompiler)();
        if (!ui) return void bi(Ti("shaderPack:compilerUnavailable"));
        const Ui = await (0, Qi.i)(ui, ii.files);
        if (ki({
            pack: ii,
            validation: Ui,
            sourceBytes: (0, mi.A)(ii.files)
          }), !si) {
          var ei;
          if ("" !== Ei.current.trim() && Ei.current !== fi.current || (fi.current = (0, Ri._)(ii.manifest.name.trim(), Ri.L), Ni(fi.current)), "" === ci.current.trim() || ci.current === oi.current) oi.current = (0, Ri._)((null !== (ei = ii.manifest.description) && void 0 !== ei ? ei : "").trim(), Ri.z), Fi(oi.current);
          ni((ii => ii + 1))
        }
      })), wi = !gi && !qi.isLoggedIn() && !Wi.d.offlineMode, Bi = Vi.trim(), Li = Bi.length < Ri.N, Ci = null !== ri && !1 !== (null === (Si = ri.validation) || void 0 === Si ? void 0 : Si.ok) && !Ai && !Li && !wi && !gi;
      return (0, di.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, di.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: si ? Ti("shaderPackListing:uploadIntro", {
            minutes: String(Ri.S / 6e4)
          }) : Ti("shaderPackListing:publishIntro")
        }), (0, di.jsx)(Yi.d, {
          className: "ShaderPackPublishIntro"
        }), wi && (0, di.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Ti("shaderPackListing:publishNeedsLogin")
        }), (0, di.jsx)(Pi.e, {
          busy: Ai,
          disabled: Ai || xi,
          onFiles: ii => {
            ki(null), Ji(ii)
          }
        }), ri && (0, di.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, di.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: ri.pack.manifest.name
          }), (0, di.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Ti("shaderPackListing:sizeValue", {
              kilobytes: String((0, zi.R)(ri.sourceBytes))
            }), " \xb7", " ", Ti("shaderPackListing:filesValue", {
              files: String(ri.pack.files.length)
            })]
          }), (0, di.jsx)(Oi, {
            picked: ri
          })]
        }), !si && (0, di.jsxs)(di.Fragment, {
          children: [(0, di.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, di.jsx)("span", {
              children: Ti("general:name")
            }), (0, di.jsx)(Ii.c, {
              className: "ShaderPackPublishInput",
              defaultValue: Vi,
              maxLength: Ri.L,
              onValueChange: Ni
            }, ji), ri && Li && (0, di.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Ti("shaderPackListing:nameTooShort", {
                min: String(Ri.N)
              })
            })]
          }), (0, di.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, di.jsx)("span", {
              children: Ti("general:description")
            }), (0, di.jsx)(Ii.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: yi,
              maxLength: Ri.z,
              onValueChange: Fi,
              useTextarea: !0
            }, ji)]
          })]
        }), Mi && (0, di.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Mi
        }), (0, di.jsxs)(Gi.j, {
          className: "ShaderPackPublishButton",
          disabled: !Ci,
          loading: xi,
          onClick: () => {
            !async function() {
              var ii;
              if (!ri) return;
              const {
                name: ui,
                description: Ui
              } = null !== si && void 0 !== si ? si : {
                name: Bi,
                description: yi.trim()
              }, ei = {
                packId: null !== (ii = null === si || void 0 === si ? void 0 : si.packId) && void 0 !== ii ? ii : null,
                name: ui,
                description: Ui,
                apiVersion: ri.pack.manifest.apiVersion,
                files: (0, mi.z)(ri.pack.files),
                keepCircleShadows: !0 === ri.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(ei)).byteLength > 1024 * Ri.Z) bi(Ti("shaderPackListing:publishTooBig", {
                kilobytes: String(Ri.Z)
              }));
              else {
                ai(!0), bi(null);
                try {
                  ti(await Di.d.publishShaderPack(qi, ei))
                } catch (Wi) {
                  console.error("Failed to publish the shader pack", Wi), bi((0, zi.y)(Wi, Ti, "shaderPackListing:publishFailed"))
                } finally {
                  ai(!1)
                }
              }
            }()
          },
          children: [(0, di.jsx)(li.e, {
            name: "upload"
          }), " ", Ti(si ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Oi(ii) {
      var ui;
      let {
        picked: Ui
      } = ii;
      const {
        t: ei
      } = (0, Zi.H)(), {
        validation: Ri
      } = Ui;
      if (null === Ri) return (0, di.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: ei("shaderPackListing:publishUnchecked")
      });
      if (!Ri.ok) {
        const {
          forWarnings: ii,
          errors: ui,
          warnings: Ui
        } = (0, Qi.c)(Ri);
        return (0, di.jsxs)(di.Fragment, {
          children: [(0, di.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, di.jsx)(li.e, {
              name: "triangle-exclamation"
            }), " ", ei(ii ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, di.jsx)(Si.e, {
            diagnostics: ui,
            more: Ri.moreErrors,
            t: ei
          }), (0, di.jsx)(Si.i, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Ui,
            t: ei
          })]
        })
      }
      return (0, di.jsxs)(di.Fragment, {
        children: [(0, di.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, di.jsx)(li.e, {
            name: "circle-check"
          }), " ", ei("shaderPackListing:publishReady")]
        }), (0, di.jsx)(Si.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Ri.offInStrict,
          t: ei
        }), (0, di.jsx)(Si.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (ui = Ri.warnings) && void 0 !== ui ? ui : [],
          t: ei
        })]
      })
    }
  },
  8378: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei.h,
      e: () => Ri,
      i: () => ei.p
    });
    var ei = Ui(8383);
    const Ri = [!1, !0].flatMap((ii => ["terrain", "liquid", "model", "sky"].map((ui => ({
      strict: ii,
      program: ui
    })))))
  },
  10630: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      shaderPackTextures: () => li
    });
    var ei = Ui(8383);
    let Ri = null,
      Wi = null;

    function mi() {
      return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ui,
          textureNameToIndex: Ui,
          textureAnimationData: Wi
        } = ii;
        return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
      })), Wi
    }

    function li() {
      if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Ri
    }
  },
  10641: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi,
      g: () => Di,
      i: () => Si
    });
    var ei = Ui(6174),
      Ri = Ui(10646),
      Wi = Ui(10652),
      mi = Ui(10630),
      li = Ui(792);
    const Gi = 100,
      Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
        ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
      return ei ? {
        forWarnings: ei,
        errors: Ui,
        warnings: []
      } : {
        forWarnings: ei,
        errors: ii.errors,
        warnings: Ui
      }
    }

    function Si(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
      return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
    }
    async function Pi(ii, ui, Ui, Ri) {
      if (ui.errors.length > 0) return Zi(ii, ui.errors, ui);
      const Wi = await
      function(ii) {
        return (0, li.d)(ii, "validate the shader pack")
      }(Ri);
      if (!Wi) return null;
      if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
      const mi = await async function(ii) {
        try {
          return await ii.requestDevice()
        } catch (ui) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ui), null
        }
      }(Wi);
      if (!mi) return null;
      let Gi = !1;
      mi.lost.then((() => {
        Gi = !0
      }));
      try {
        const Ui = await Promise.all(ui.validationModules.map((ui => async function(ii, ui, Ui) {
          ui.pushErrorScope("validation");
          const ei = ui.createShaderModule({
              code: Ui.code
            }),
            Ri = ui.popErrorScope(),
            {
              messages: Wi
            } = await ei.getCompilationInfo(),
            mi = Wi.filter((ii => "error" === ii.type)).map((ui => ii.mapValidationMessage(Ui, ui))),
            li = await Ri;
          li && 0 === mi.length && mi.push({
            file: null,
            line: 0,
            message: li.message,
            variants: [Ui.key]
          });
          return mi
        }(ii, mi, ui))));
        return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
      } catch (Ii) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Ii), null
      } finally {
        mi.destroy()
      }
    }
    async function Di(ii, ui) {
      var Ui, ei;
      let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
      if (!(0, Wi.shaderPackNeedsCheck)(ii, ui) || (0, Wi.isOtherApiVersion)(ii) || null !== (Ui = ii.validation) && void 0 !== Ui && Ui.failedInGame) return ii;
      const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
      if (!Ii) return ii;
      const vi = !1 === (null === (ei = ii.validation) || void 0 === ei ? void 0 : ei.ok) && !ii.validation.fromRecheck,
        Si = {
          ...ii,
          validation: vi ? Ii : {
            ...Ii,
            fromRecheck: !0
          }
        };
      return await (0, Wi.replaceShaderPack)(ii, Si, ui) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Si
    }

    function Zi(ii, ui, Ui) {
      return {
        headerVersion: (0, Wi.pageShaderPackValidationVersion)(ii),
        ok: 0 === ui.length,
        errors: ui.slice(0, Gi),
        moreErrors: Math.max(0, ui.length - Gi),
        offInStrict: Ui.offInStrict,
        warnings: Ui.warnings
      }
    }
  },
  8383: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Pi,
      c: () => li,
      e: () => mi,
      h: () => ei,
      j: () => Xi,
      n: () => Si,
      p: () => Ri,
      s: () => Wi,
      w: () => Ii,
      z: () => vi
    });
    const ei = 5;

    function Ri(ii) {
      return ii === ei
    }

    function Wi(ii) {
      return [...ii.features]
    }
    const mi = 262144,
      li = 256,
      Gi = 256;

    function Ii(ii) {
      if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return "The pack has no files.";
      const ui = [];
      for (const [Ui, ei] of Object.entries(ii)) {
        if ("string" !== typeof ei) return `${Ui} isn't text.`;
        ui.push({
          path: Ui,
          source: ei
        })
      }
      return ui.sort(((ii, ui) => Si(ii.path, ui.path))),
        function(ii) {
          if (0 === ii.length) return "The pack has no .wgsl files.";
          if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
          const ui = new Set;
          for (const {
              path: Ui
            }
            of ii) {
            const ii = Di(Ui);
            if (null !== ii) return ii;
            if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
            ui.add(Ui)
          }
          return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
        }(ui) ?? ui
    }

    function vi(ii) {
      const ui = {};
      for (const Ui of ii) ui[Ui.path] = Ui.source;
      return ui
    }

    function Si(ii, ui) {
      return ii < ui ? -1 : ii > ui ? 1 : 0
    }

    function Pi(ii) {
      const ui = new TextEncoder;
      let Ui = 0;
      for (const {
          source: ei
        }
        of ii) Ui += ui.encode(ei).byteLength;
      return Ui
    }

    function Di(ii) {
      if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
      if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
      if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
      return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
    }
    const Zi = /^(.*)\[rot\[([1-4])$/;

    function Xi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const ei = new Map;
      ui.forEach(((ii, ui) => {
        let {
          numAnimStates: Ui,
          animStartIdx: Ri
        } = ii;
        for (let Wi = 1; Wi < Ui; Wi++) ei.set(Ri + Wi - 1, ui)
      }));
      const Ri = Object.entries(ii),
        Wi = new Map;
      for (const [Xi, Qi] of Ri) {
        const ii = Zi.exec(Xi);
        "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
      }
      const mi = ii => {
          const ui = Zi.exec(ii);
          return ui && Wi.has(ui[1]) ? {
            root: ui[1],
            rotation: Number(ui[2]) - 1
          } : null
        },
        li = new Set(Ri.map((ii => {
          let [ui] = ii;
          return mi(ui)?.root ?? ui
        }))),
        Gi = (ii, Ui) => {
          const ei = ii.replace(/_?0$/, "");
          return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
        },
        Ii = new Map;
      for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
      const vi = Ri.reduce(((ii, ui) => {
          let [, Ui] = ui;
          return Math.max(ii, Ui + 1)
        }), 0),
        Si = Array.from({
          length: vi
        }, ((ii, ui) => ({
          id: ui + 1,
          rotation: 0
        }))),
        Pi = new Map,
        Di = new Map;
      for (const [Zi, Xi] of Ri) {
        const ii = mi(Zi),
          ui = ei.get(Xi);
        if (void 0 !== ui) {
          const Ui = Ii.get(ui);
          Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "frame"
          }), ii && !Di.has(ii.root) && Di.set(ii.root, {
            name: ii.root,
            texture: Ui,
            kind: "frame"
          });
          continue
        }
        const Ui = Ii.get(Xi),
          Ri = ii?.root ?? Zi;
        if (Ui !== Ri && Di.set(Ri, {
            name: Ri,
            texture: Ui,
            kind: "frame"
          }), ii) {
          const ui = Wi.get(ii.root);
          Si[Xi] = {
            id: ui,
            rotation: ii.rotation
          }, Pi.set(Ui, ui), Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "rotation"
          })
        } else Pi.set(Ui, Xi + 1)
      }
      for (const Zi of Pi.keys()) Di.delete(Zi);
      for (const [Zi, Xi] of Ui) {
        const ii = Pi.get(Xi);
        void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
      }
      return {
        named: [...Pi].sort(((ii, ui) => {
          let [Ui] = ii, [ei] = ui;
          return Ui < ei ? -1 : Ui > ei ? 1 : 0
        })).map((ii => {
          let [ui, Ui] = ii;
          return {
            name: ui,
            id: Ui
          }
        })),
        aliases: [...Di.values()],
        layers: Si
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);