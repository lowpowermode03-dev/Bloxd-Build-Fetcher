export const id = 163;
export const ids = [163, 167, 208];
export const modules = {
  8916: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      f: () => hU
    });
    var EU = aU(76),
      cU = aU(2018),
      XU = aU(1609),
      dU = aU(106),
      HU = aU(6898),
      sU = aU(1455);

    function hU() {
      return !(0, dU.isMobile)()
    }

    function DU(UU) {
      let {
        disabled: pU,
        openFolderPicker: aU,
        onFiles: dU
      } = UU;
      const {
        t: DU
      } = (0, XU.J)(), vU = (0, EU.useRef)(null);
      return (0, sU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, sU.jsx)("input", {
          ref: vU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const pU = Array.from(UU.target.files);
            UU.target.value = "", dU(pU)
          }
        }), hU() && (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: aU,
          children: DU("general:chooseFolder")
        }), (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: () => {
            (0, HU.g)(vU.current)
          },
          children: DU("general:chooseZip")
        })]
      })
    }
  },
  11195: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      g: () => sU
    });
    var EU = aU(1932),
      cU = aU(8895),
      XU = aU(1455);
    const dU = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function HU(UU) {
      let {
        diagnostics: pU,
        more: aU = 0,
        t: EU
      } = UU;
      return (0, XU.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [pU.map(((UU, pU) => {
          const aU = (0, cU.h)(UU),
            dU = hU(UU.variants, EU);
          return (0, XU.jsxs)("li", {
            children: [aU && (0, XU.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: aU
            }), UU.message, dU && (0, XU.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: EU("shaderPack:onlyIn", {
                variants: dU
              })
            })]
          }, pU)
        })), aU > 0 && (0, XU.jsx)("li", {
          children: EU("shaderPack:moreErrors", {
            count: String(aU)
          })
        })]
      })
    }

    function sU(UU) {
      let {
        className: pU,
        label: aU,
        diagnostics: cU,
        t: dU
      } = UU;
      return 0 === cU.length ? null : (0, XU.jsxs)(XU.Fragment, {
        children: [(0, XU.jsxs)("div", {
          className: pU,
          children: [(0, XU.jsx)(EU.d, {
            name: "triangle-exclamation"
          }), " ", dU(aU)]
        }), (0, XU.jsx)(HU, {
          diagnostics: cU,
          t: dU
        })]
      })
    }

    function hU(UU, pU) {
      const aU = (0, cU.e)(null !== UU && void 0 !== UU ? UU : []);
      return 0 === aU.length ? null : aU.map((UU => UU.map((UU => pU(dU[UU]))).join(", "))).join("; ")
    }
  },
  11204: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      g: () => VU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(8840),
      HU = aU(2027),
      sU = aU(1932),
      hU = aU(1609),
      DU = aU(11212),
      vU = aU(6957),
      AU = aU(8895),
      nU = aU(8916),
      MU = aU(1455);

    function KU(UU) {
      let {
        busy: pU,
        disabled: aU,
        onFiles: EU,
        footer: cU
      } = UU;
      const {
        t: DU
      } = (0, hU.J)(), {
        getRootProps: vU,
        getInputProps: AU,
        isDragActive: KU,
        open: VU
      } = (0, dU.e)({
        onDrop: EU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: aU
      });
      return (0, MU.jsxs)("div", {
        ...vU({
          className: XU()("ShaderPackDropZone", {
            ActiveDrag: KU,
            Disabled: aU
          })
        }),
        children: [(0, MU.jsx)("input", {
          ...AU({
            webkitdirectory: "true"
          })
        }), (0, MU.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [pU && (0, MU.jsx)(HU.c, {}), !pU && (0, MU.jsxs)(MU.Fragment, {
            children: [(0, MU.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, MU.jsx)(sU.d, {
                name: "up-from-bracket"
              })
            }), (0, MU.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: DU((0, nU.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, MU.jsx)(nU.e, {
              disabled: aU,
              openFolderPicker: VU,
              onFiles: EU
            })]
          })]
        }), cU && (0, MU.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: UU => {
            UU.preventDefault()
          },
          children: cU
        })]
      })
    }

    function VU(UU) {
      const {
        t: pU
      } = (0, hU.J)(), [aU, cU] = (0, EU.useState)(!1), [XU, dU] = (0, EU.useState)(null), HU = (0, EU.useRef)(!1);
      return {
        loading: aU,
        error: XU,
        setError: dU,
        onFiles: async function(aU) {
          if (!HU.current) {
            HU.current = !0, cU(!0), dU(null);
            try {
              await UU(await (0, DU.d)(aU))
            } catch (EU) {
              EU instanceof vU.e ? dU((0, AU.l)(pU, EU.translationKey, EU.params)) : (console.error("Failed to load the shader pack", EU), dU(pU("shaderPack:unexpectedError")))
            } finally {
              HU.current = !1, cU(!1)
            }
          }
        }
      }
    }
  },
  8895: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      h: () => dU,
      l: () => XU
    });
    var EU = aU(8898);
    const cU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function XU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EU = {};
      for (const cU in aU) EU[cU] = `\0${cU}\0`;
      return UU(pU, EU).replace(/\0(\w+)\0/g, ((UU, pU) => aU[pU]))
    }

    function dU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function HU(UU) {
      const pU = new Map(UU.map((UU => [sU(UU).join("."), UU])));
      if (0 === pU.size) return [];
      const aU = DU([...pU.values()]);
      return 0 === aU[0].length ? [] : aU
    }

    function sU(UU) {
      return cU.map((pU => pU(UU)))
    }
    const hU = cU.map((UU => new Set(EU.f.map(UU)).size));

    function DU(UU) {
      const pU = cU.map((pU => new Set(UU.map(pU)))),
        aU = pU.reduce(((UU, pU) => UU * pU.size), 1),
        EU = pU.every(((UU, pU) => 1 === UU.size || UU.size === hU[pU]));
      if (aU === UU.length && EU) return [cU.filter(((UU, aU) => 1 === pU[aU].size)).map((pU => pU(UU[0])))];
      let XU = null;
      for (let dU = 0; dU < cU.length; dU++) {
        if (1 === pU[dU].size) continue;
        const aU = vU(UU, cU[dU]).flatMap(DU);
        (null === XU || aU.length < XU.length) && (XU = aU)
      }
      return XU
    }

    function vU(UU, pU) {
      const aU = new Map;
      for (const cU of UU) {
        var EU;
        const UU = pU(cU);
        aU.set(UU, [...null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : [], cU])
      }
      return [...aU.values()]
    }
  },
  11273: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(76),
      cU = aU(11153),
      XU = aU(1609),
      dU = aU(11149),
      HU = aU(1455);
    const sU = "\ue000",
      hU = "\ue001",
      DU = new RegExp(`([${sU}${hU}])`);

    function vU(UU) {
      let {
        href: pU,
        text: aU
      } = UU;
      return (0, HU.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: pU,
        target: "_blank",
        rel: "noopener noreferrer",
        children: aU
      })
    }

    function AU(UU) {
      let {
        className: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)(), AU = aU("shaderPackListing:bloxdhubHelp", {
        site: sU,
        docs: hU
      }).split(DU);
      return (0, HU.jsx)("p", {
        className: pU,
        children: AU.map(((UU, pU) => UU === sU ? (0, HU.jsx)(vU, {
          href: cU.l,
          text: cU.e
        }, pU) : UU === hU ? (0, HU.jsx)(vU, {
          href: dU.e,
          text: aU("shaderPackListing:docsLinkText")
        }, pU) : (0, HU.jsx)(EU.Fragment, {
          children: UU
        }, pU)))
      })
    }
  },
  11191: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ShaderPackPublishForm: () => TU
    });
    var EU = aU(76),
      cU = aU(11153),
      XU = aU(754),
      dU = aU(8907),
      HU = aU(1932),
      sU = aU(2018),
      hU = aU(2370),
      DU = aU(1482),
      vU = aU(11195),
      AU = aU(11204),
      nU = aU(2056),
      MU = aU(1609),
      KU = aU(11217),
      VU = aU(11252),
      bU = aU(11149),
      CU = aU(11273),
      rU = aU(1455);

    function TU(UU) {
      var pU, aU, vU;
      let {
        existing: TU,
        onPublished: WU
      } = UU;
      const {
        t: qU
      } = (0, MU.J)(), {
        userContext: lU,
        isUserContextUpdating: RU
      } = (0, DU.d)(), [FU, PU] = (0, EU.useState)(null), [IU, ZU] = (0, EU.useState)(0), [xU, zU] = (0, EU.useState)(null !== (pU = null === TU || void 0 === TU ? void 0 : TU.name) && void 0 !== pU ? pU : ""), BU = (0, EU.useRef)(xU), uU = (0, EU.useRef)(""), YU = UU => {
        BU.current = UU, zU(UU)
      }, [NU, LU] = (0, EU.useState)(null !== (aU = null === TU || void 0 === TU ? void 0 : TU.description) && void 0 !== aU ? aU : ""), GU = (0, EU.useRef)(NU), SU = (0, EU.useRef)(""), iU = UU => {
        GU.current = UU, LU(UU)
      }, [jU, eU] = (0, EU.useState)(!1), {
        loading: QU,
        error: tU,
        setError: JU,
        onFiles: yU
      } = (0, AU.g)((async UU => {
        const pU = await (0, KU.loadPageShaderPackCompiler)();
        if (!pU) return void JU(qU("shaderPack:compilerUnavailable"));
        const aU = await (0, VU.g)(pU, UU.files);
        if (PU({
            pack: UU,
            validation: aU,
            sourceBytes: (0, dU.B)(UU.files)
          }), !TU) {
          var EU;
          if ("" !== BU.current.trim() && BU.current !== uU.current || (uU.current = (0, cU.W)(UU.manifest.name.trim(), cU.H), YU(uU.current)), "" === GU.current.trim() || GU.current === SU.current) SU.current = (0, cU.W)((null !== (EU = UU.manifest.description) && void 0 !== EU ? EU : "").trim(), cU.y), iU(SU.current);
          ZU((UU => UU + 1))
        }
      })), kU = !RU && !lU.isLoggedIn() && !XU.c.offlineMode, oU = xU.trim(), gU = oU.length < cU.J, mU = null !== FU && !1 !== (null === (vU = FU.validation) || void 0 === vU ? void 0 : vU.ok) && !QU && !gU && !kU && !RU;
      async function wU() {
        var UU;
        if (!FU) return;
        const {
          name: pU,
          description: aU
        } = null !== TU && void 0 !== TU ? TU : {
          name: oU,
          description: NU.trim()
        }, EU = {
          packId: null !== (UU = null === TU || void 0 === TU ? void 0 : TU.packId) && void 0 !== UU ? UU : null,
          name: pU,
          description: aU,
          apiVersion: FU.pack.manifest.apiVersion,
          files: (0, dU.x)(FU.pack.files),
          keepCircleShadows: !0 === FU.pack.manifest.keepCircleShadows
        };
        if ((new TextEncoder).encode(JSON.stringify(EU)).byteLength > 1024 * cU.U) JU(qU("shaderPackListing:publishTooBig", {
          kilobytes: String(cU.U)
        }));
        else {
          eU(!0), JU(null);
          try {
            WU(await nU.e.publishShaderPack(lU, EU))
          } catch (XU) {
            console.error("Failed to publish the shader pack", XU), JU((0, bU.y)(XU, qU, "shaderPackListing:publishFailed"))
          } finally {
            eU(!1)
          }
        }
      }
      return (0, rU.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, rU.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: TU ? qU("shaderPackListing:uploadIntro", {
            minutes: String(cU.O / 6e4)
          }) : qU("shaderPackListing:publishIntro")
        }), (0, rU.jsx)(CU.c, {
          className: "ShaderPackPublishIntro"
        }), kU && (0, rU.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: qU("shaderPackListing:publishNeedsLogin")
        }), (0, rU.jsx)(AU.d, {
          busy: QU,
          disabled: QU || jU,
          onFiles: UU => {
            PU(null), yU(UU)
          }
        }), FU && (0, rU.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, rU.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: FU.pack.manifest.name
          }), (0, rU.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [qU("shaderPackListing:sizeValue", {
              kilobytes: String((0, bU.I)(FU.sourceBytes))
            }), " \xb7", " ", qU("shaderPackListing:filesValue", {
              files: String(FU.pack.files.length)
            })]
          }), (0, rU.jsx)(fU, {
            picked: FU
          })]
        }), !TU && (0, rU.jsxs)(rU.Fragment, {
          children: [(0, rU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, rU.jsx)("span", {
              children: qU("general:name")
            }), (0, rU.jsx)(hU.e, {
              className: "ShaderPackPublishInput",
              defaultValue: xU,
              maxLength: cU.H,
              onValueChange: YU
            }, IU), FU && gU && (0, rU.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: qU("shaderPackListing:nameTooShort", {
                min: String(cU.J)
              })
            })]
          }), (0, rU.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, rU.jsx)("span", {
              children: qU("general:description")
            }), (0, rU.jsx)(hU.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: NU,
              maxLength: cU.y,
              onValueChange: iU,
              useTextarea: !0
            }, IU)]
          })]
        }), tU && (0, rU.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: tU
        }), (0, rU.jsxs)(sU.j, {
          className: "ShaderPackPublishButton",
          disabled: !mU,
          loading: jU,
          onClick: () => {
            wU()
          },
          children: [(0, rU.jsx)(HU.d, {
            name: "upload"
          }), " ", qU(TU ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function fU(UU) {
      var pU;
      let {
        picked: aU
      } = UU;
      const {
        t: EU
      } = (0, MU.J)(), {
        validation: cU
      } = aU;
      if (null === cU) return (0, rU.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: EU("shaderPackListing:publishUnchecked")
      });
      if (!cU.ok) {
        const {
          forWarnings: UU,
          errors: pU,
          warnings: aU
        } = (0, VU.b)(cU);
        return (0, rU.jsxs)(rU.Fragment, {
          children: [(0, rU.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, rU.jsx)(HU.d, {
              name: "triangle-exclamation"
            }), " ", EU(UU ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, rU.jsx)(vU.c, {
            diagnostics: pU,
            more: cU.moreErrors,
            t: EU
          }), (0, rU.jsx)(vU.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: aU,
            t: EU
          })]
        })
      }
      return (0, rU.jsxs)(rU.Fragment, {
        children: [(0, rU.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, rU.jsx)(HU.d, {
            name: "circle-check"
          }), " ", EU("shaderPackListing:publishReady")]
        }), (0, rU.jsx)(vU.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: cU.offInStrict,
          t: EU
        }), (0, rU.jsx)(vU.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (pU = cU.warnings) && void 0 !== pU ? pU : [],
          t: EU
        })]
      })
    }
  },
  8898: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU.i,
      f: () => cU,
      j: () => EU.m
    });
    var EU = aU(8907);
    const cU = [!1, !0].flatMap((UU => ["terrain", "liquid", "model", "sky"].map((pU => ({
      strict: UU,
      program: pU
    })))))
  },
  11237: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      shaderPackTextures: () => HU
    });
    var EU = aU(8907);
    let cU = null,
      XU = null;

    function dU() {
      return XU ??= Promise.all([aU.e(103), aU.e(102), aU.e(179)]).then((() => aU(44849))).then((UU => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: pU,
          textureNameToIndex: aU,
          textureAnimationData: XU
        } = UU;
        return cU ??= (0, EU.k)(aU, XU, pU), cU
      })), XU
    }

    function HU() {
      if (null === cU) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return cU
    }
  },
  11252: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      e: () => nU,
      g: () => vU
    });
    var EU = aU(6620),
      cU = aU(11259),
      XU = aU(11263),
      dU = aU(11237),
      HU = aU(829);
    const sU = 100,
      hU = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
        EU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && hU.some((pU => UU.message.includes(pU))) && aU.some((pU => pU.file === UU.file && pU.line === UU.line))));
      return EU ? {
        forWarnings: EU,
        errors: aU,
        warnings: []
      } : {
        forWarnings: EU,
        errors: UU.errors,
        warnings: aU
      }
    }

    function vU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
      return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
    }
    async function AU(UU, pU, aU, cU) {
      if (pU.errors.length > 0) return MU(UU, pU.errors, pU);
      const XU = await KU(cU);
      if (!XU) return null;
      if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
      const dU = await VU(XU);
      if (!dU) return null;
      let HU = !1;
      dU.lost.then((() => {
        HU = !0
      }));
      try {
        const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
        return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
      } catch (sU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sU), null
      } finally {
        dU.destroy()
      }
    }
    async function nU(UU, pU) {
      var aU, EU;
      let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
      if (!(0, XU.shaderPackNeedsCheck)(UU, pU) || (0, XU.isOtherApiVersion)(UU) || null !== (aU = UU.validation) && void 0 !== aU && aU.failedInGame) return UU;
      const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
      if (!hU) return UU;
      const DU = !1 === (null === (EU = UU.validation) || void 0 === EU ? void 0 : EU.ok) && !UU.validation.fromRecheck,
        vU = {
          ...UU,
          validation: DU ? hU : {
            ...hU,
            fromRecheck: !0
          }
        };
      return await (0, XU.replaceShaderPack)(UU, vU, pU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), vU
    }

    function MU(UU, pU, aU) {
      return {
        headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
        ok: 0 === pU.length,
        errors: pU.slice(0, sU),
        moreErrors: Math.max(0, pU.length - sU),
        offInStrict: aU.offInStrict,
        warnings: aU.warnings
      }
    }

    function KU(UU) {
      return (0, HU.d)(UU, "validate the shader pack")
    }
    async function VU(UU) {
      try {
        return await UU.requestDevice()
      } catch (pU) {
        return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
      }
    }
    async function bU(UU, pU, aU) {
      pU.pushErrorScope("validation");
      const EU = pU.createShaderModule({
          code: aU.code
        }),
        cU = pU.popErrorScope(),
        {
          messages: XU
        } = await EU.getCompilationInfo(),
        dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
        HU = await cU;
      return HU && 0 === dU.length && dU.push({
        file: null,
        line: 0,
        message: HU.message,
        variants: [aU.key]
      }), dU
    }
  },
  8907: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => nU,
      d: () => HU,
      e: () => dU,
      i: () => EU,
      k: () => VU,
      l: () => AU,
      m: () => cU,
      q: () => XU,
      u: () => DU,
      x: () => vU
    });
    const EU = 5;

    function cU(UU) {
      return UU === EU
    }

    function XU(UU) {
      return [...UU.features]
    }
    const dU = 262144,
      HU = 256,
      sU = 256;

    function hU(UU) {
      if (0 === UU.length) return "The pack has no .wgsl files.";
      if (UU.length > HU) return `The pack has more than ${HU} .wgsl files.`;
      const pU = new Set;
      for (const {
          path: aU
        }
        of UU) {
        const UU = MU(aU);
        if (null !== UU) return UU;
        if (pU.has(aU)) return `The pack has two files at ${aU}.`;
        pU.add(aU)
      }
      return nU(UU) > dU ? `The pack's .wgsl files are over ${dU/1024} KB in total.` : null
    }

    function DU(UU) {
      if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return "The pack has no files.";
      const pU = [];
      for (const [aU, EU] of Object.entries(UU)) {
        if ("string" !== typeof EU) return `${aU} isn't text.`;
        pU.push({
          path: aU,
          source: EU
        })
      }
      return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
    }

    function vU(UU) {
      const pU = {};
      for (const aU of UU) pU[aU.path] = aU.source;
      return pU
    }

    function AU(UU, pU) {
      return UU < pU ? -1 : UU > pU ? 1 : 0
    }

    function nU(UU) {
      const pU = new TextEncoder;
      let aU = 0;
      for (const {
          source: EU
        }
        of UU) aU += pU.encode(EU).byteLength;
      return aU
    }

    function MU(UU) {
      if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
      if (UU.length > sU) return `A file path is over ${sU} characters.`;
      if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
      return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
    }
    const KU = /^(.*)\[rot\[([1-4])$/;

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EU = new Map;
      pU.forEach(((UU, pU) => {
        let {
          numAnimStates: aU,
          animStartIdx: cU
        } = UU;
        for (let XU = 1; XU < aU; XU++) EU.set(cU + XU - 1, pU)
      }));
      const cU = Object.entries(UU),
        XU = new Map;
      for (const [MU, VU] of cU) {
        const UU = KU.exec(MU);
        "1" === UU?.[2] && XU.set(UU[1], VU + 1)
      }
      const dU = UU => {
          const pU = KU.exec(UU);
          return pU && XU.has(pU[1]) ? {
            root: pU[1],
            rotation: Number(pU[2]) - 1
          } : null
        },
        HU = new Set(cU.map((UU => {
          let [pU] = UU;
          return dU(pU)?.root ?? pU
        }))),
        sU = (UU, aU) => {
          const EU = UU.replace(/_?0$/, "");
          return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
        },
        hU = new Map;
      for (const [MU, KU] of cU) hU.set(KU, sU(dU(MU)?.root ?? MU, KU));
      const DU = cU.reduce(((UU, pU) => {
          let [, aU] = pU;
          return Math.max(UU, aU + 1)
        }), 0),
        vU = Array.from({
          length: DU
        }, ((UU, pU) => ({
          id: pU + 1,
          rotation: 0
        }))),
        AU = new Map,
        nU = new Map;
      for (const [MU, KU] of cU) {
        const UU = dU(MU),
          pU = EU.get(KU);
        if (void 0 !== pU) {
          const aU = hU.get(pU);
          nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "frame"
          }), UU && !nU.has(UU.root) && nU.set(UU.root, {
            name: UU.root,
            texture: aU,
            kind: "frame"
          });
          continue
        }
        const aU = hU.get(KU),
          cU = UU?.root ?? MU;
        if (aU !== cU && nU.set(cU, {
            name: cU,
            texture: aU,
            kind: "frame"
          }), UU) {
          const pU = XU.get(UU.root);
          vU[KU] = {
            id: pU,
            rotation: UU.rotation
          }, AU.set(aU, pU), nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "rotation"
          })
        } else AU.set(aU, KU + 1)
      }
      for (const MU of AU.keys()) nU.delete(MU);
      for (const [MU, KU] of aU) {
        const UU = AU.get(KU);
        void 0 === UU || AU.has(MU) || (AU.set(MU, UU), nU.delete(MU))
      }
      return {
        named: [...AU].sort(((UU, pU) => {
          let [aU] = UU, [EU] = pU;
          return aU < EU ? -1 : aU > EU ? 1 : 0
        })).map((UU => {
          let [pU, aU] = UU;
          return {
            name: pU,
            id: aU
          }
        })),
        aliases: [...nU.values()],
        layers: vU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);