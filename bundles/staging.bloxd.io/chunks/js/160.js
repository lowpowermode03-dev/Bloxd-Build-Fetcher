export const id = 160;
export const ids = [160, 165, 202];
export const modules = {
  8133: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      c: () => IV
    });
    var kV = FV(76),
      iV = FV(1979),
      lV = FV(1565),
      fV = FV(116),
      KV = FV(6088),
      yV = FV(1444);

    function IV() {
      return !(0, fV.isMobile)()
    }

    function dV(VV) {
      let {
        disabled: GV,
        openFolderPicker: FV,
        onFiles: fV
      } = VV;
      const {
        t: dV
      } = (0, lV.D)(), XV = (0, kV.useRef)(null);
      return (0, yV.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, yV.jsx)("input", {
          ref: XV,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(VV) {
            const GV = Array.from(VV.target.files);
            VV.target.value = "", fV(GV)
          }
        }), IV() && (0, yV.jsx)(iV.d, {
          disabled: GV,
          onClick: FV,
          children: dV("general:chooseFolder")
        }), (0, yV.jsx)(iV.d, {
          disabled: GV,
          onClick: () => {
            (0, KV.d)(XV.current)
          },
          children: dV("general:chooseZip")
        })]
      })
    }
  },
  10360: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      f: () => yV
    });
    var kV = FV(1897),
      iV = FV(8115),
      lV = FV(1444);
    const fV = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function KV(VV) {
      let {
        diagnostics: GV,
        more: FV = 0,
        t: kV
      } = VV;
      return (0, lV.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [GV.map(((VV, GV) => {
          const FV = (0, iV.d)(VV),
            KV = function(VV, GV) {
              const FV = (0, iV.c)(null !== VV && void 0 !== VV ? VV : []);
              if (0 === FV.length) return null;
              return FV.map((VV => VV.map((VV => GV(fV[VV]))).join(", "))).join("; ")
            }(VV.variants, kV);
          return (0, lV.jsxs)("li", {
            children: [FV && (0, lV.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: FV
            }), VV.message, KV && (0, lV.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kV("shaderPack:onlyIn", {
                variants: KV
              })
            })]
          }, GV)
        })), FV > 0 && (0, lV.jsx)("li", {
          children: kV("shaderPack:moreErrors", {
            count: String(FV)
          })
        })]
      })
    }

    function yV(VV) {
      let {
        className: GV,
        label: FV,
        diagnostics: iV,
        t: fV
      } = VV;
      return 0 === iV.length ? null : (0, lV.jsxs)(lV.Fragment, {
        children: [(0, lV.jsxs)("div", {
          className: GV,
          children: [(0, lV.jsx)(kV.e, {
            name: "triangle-exclamation"
          }), " ", fV(FV)]
        }), (0, lV.jsx)(KV, {
          diagnostics: iV,
          t: fV
        })]
      })
    }
  },
  10369: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => RV,
      e: () => eV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(8070),
      KV = FV(1988),
      yV = FV(1897),
      IV = FV(1565),
      dV = FV(10372),
      XV = FV(6159),
      MV = FV(8115),
      LV = FV(8133),
      jV = FV(1444);

    function RV(VV) {
      let {
        busy: GV,
        disabled: FV,
        onFiles: kV,
        footer: iV
      } = VV;
      const {
        t: dV
      } = (0, IV.D)(), {
        getRootProps: XV,
        getInputProps: MV,
        isDragActive: RV,
        open: eV
      } = (0, fV.c)({
        onDrop: kV,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: FV
      });
      return (0, jV.jsxs)("div", {
        ...XV({
          className: lV()("ShaderPackDropZone", {
            ActiveDrag: RV,
            Disabled: FV
          })
        }),
        children: [(0, jV.jsx)("input", {
          ...MV({
            webkitdirectory: "true"
          })
        }), (0, jV.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [GV && (0, jV.jsx)(KV.c, {}), !GV && (0, jV.jsxs)(jV.Fragment, {
            children: [(0, jV.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, jV.jsx)(yV.e, {
                name: "up-from-bracket"
              })
            }), (0, jV.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: dV((0, LV.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, jV.jsx)(LV.b, {
              disabled: FV,
              openFolderPicker: eV,
              onFiles: kV
            })]
          })]
        }), iV && (0, jV.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: VV => {
            VV.preventDefault()
          },
          children: iV
        })]
      })
    }

    function eV(VV) {
      const {
        t: GV
      } = (0, IV.D)(), [FV, iV] = (0, kV.useState)(!1), [lV, fV] = (0, kV.useState)(null), KV = (0, kV.useRef)(!1);
      return {
        loading: FV,
        error: lV,
        setError: fV,
        onFiles: async function(FV) {
          if (!KV.current) {
            KV.current = !0, iV(!0), fV(null);
            try {
              await VV(await (0, dV.b)(FV))
            } catch (kV) {
              kV instanceof XV.b ? fV((0, MV.f)(GV, kV.translationKey, kV.params)) : (console.error("Failed to load the shader pack", kV), fV(GV("shaderPack:unexpectedError")))
            } finally {
              KV.current = !1, iV(!1)
            }
          }
        }
      }
    }
  },
  8115: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => fV,
      f: () => lV
    });
    var kV = FV(8120);
    const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];

    function lV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kV = {};
      for (const iV in FV) kV[iV] = `\0${iV}\0`;
      return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
    }

    function fV(VV) {
      return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
    }

    function KV(VV) {
      const GV = new Map(VV.map((VV => [yV(VV).join("."), VV])));
      if (0 === GV.size) return [];
      const FV = dV([...GV.values()]);
      return 0 === FV[0].length ? [] : FV
    }

    function yV(VV) {
      return iV.map((GV => GV(VV)))
    }
    const IV = iV.map((VV => new Set(kV.f.map(VV)).size));

    function dV(VV) {
      const GV = iV.map((GV => new Set(VV.map(GV)))),
        FV = GV.reduce(((VV, GV) => VV * GV.size), 1),
        kV = GV.every(((VV, GV) => 1 === VV.size || VV.size === IV[GV]));
      if (FV === VV.length && kV) return [iV.filter(((VV, FV) => 1 === GV[FV].size)).map((GV => GV(VV[0])))];
      let lV = null;
      for (let fV = 0; fV < iV.length; fV++) {
        if (1 === GV[fV].size) continue;
        const FV = XV(VV, iV[fV]).flatMap(dV);
        (null === lV || FV.length < lV.length) && (lV = FV)
      }
      return lV
    }

    function XV(VV, GV) {
      const FV = new Map;
      for (const iV of VV) {
        var kV;
        const VV = GV(iV);
        FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
      }
      return [...FV.values()]
    }
  },
  10423: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(76),
      iV = FV(7961),
      lV = FV(1565),
      fV = FV(7957),
      KV = FV(1444);
    const yV = "\ue000",
      IV = "\ue001",
      dV = new RegExp(`([${yV}${IV}])`);

    function XV(VV) {
      let {
        href: GV,
        text: FV
      } = VV;
      return (0, KV.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: GV,
        target: "_blank",
        rel: "noopener noreferrer",
        children: FV
      })
    }

    function MV(VV) {
      let {
        className: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)(), MV = FV("shaderPackListing:bloxdhubHelp", {
        site: yV,
        docs: IV
      }).split(dV);
      return (0, KV.jsx)("p", {
        className: GV,
        children: MV.map(((VV, GV) => VV === yV ? (0, KV.jsx)(XV, {
          href: iV.l,
          text: iV.e
        }, GV) : VV === IV ? (0, KV.jsx)(XV, {
          href: fV.d,
          text: FV("shaderPackListing:docsLinkText")
        }, GV) : (0, KV.jsx)(kV.Fragment, {
          children: VV
        }, GV)))
      })
    }
  },
  10354: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      ShaderPackPublishForm: () => oV
    });
    var kV = FV(76),
      iV = FV(7961),
      lV = FV(770),
      fV = FV(8124),
      KV = FV(1897),
      yV = FV(1979),
      IV = FV(2351),
      dV = FV(1472),
      XV = FV(10360),
      MV = FV(10369),
      LV = FV(2019),
      jV = FV(1565),
      RV = FV(10375),
      eV = FV(10405),
      gV = FV(7957),
      YV = FV(10423),
      wV = FV(1444);

    function oV(VV) {
      var GV, FV, XV;
      let {
        existing: oV,
        onPublished: tV
      } = VV;
      const {
        t: qV
      } = (0, jV.D)(), {
        userContext: AV,
        isUserContextUpdating: TV
      } = (0, dV.e)(), [cV, pV] = (0, kV.useState)(null), [aV, BV] = (0, kV.useState)(0), [mV, DV] = (0, kV.useState)(null !== (GV = null === oV || void 0 === oV ? void 0 : oV.name) && void 0 !== GV ? GV : ""), CV = (0, kV.useRef)(mV), UV = (0, kV.useRef)(""), JV = VV => {
        CV.current = VV, DV(VV)
      }, [EV, uV] = (0, kV.useState)(null !== (FV = null === oV || void 0 === oV ? void 0 : oV.description) && void 0 !== FV ? FV : ""), rV = (0, kV.useRef)(EV), ZV = (0, kV.useRef)(""), WV = VV => {
        rV.current = VV, uV(VV)
      }, [vV, SV] = (0, kV.useState)(!1), {
        loading: PV,
        error: HV,
        setError: nV,
        onFiles: xV
      } = (0, MV.e)((async VV => {
        const GV = await (0, RV.loadPageShaderPackCompiler)();
        if (!GV) return void nV(qV("shaderPack:compilerUnavailable"));
        const FV = await (0, eV.h)(GV, VV.files);
        if (pV({
            pack: VV,
            validation: FV,
            sourceBytes: (0, fV.y)(VV.files)
          }), !oV) {
          var kV;
          if ("" !== CV.current.trim() && CV.current !== UV.current || (UV.current = (0, iV.Y)(VV.manifest.name.trim(), iV.J), JV(UV.current)), "" === rV.current.trim() || rV.current === ZV.current) ZV.current = (0, iV.Y)((null !== (kV = VV.manifest.description) && void 0 !== kV ? kV : "").trim(), iV.y), WV(ZV.current);
          BV((VV => VV + 1))
        }
      })), sV = !TV && !AV.isLoggedIn() && !lV.c.offlineMode, NV = mV.trim(), zV = NV.length < iV.K, bV = null !== cV && !1 !== (null === (XV = cV.validation) || void 0 === XV ? void 0 : XV.ok) && !PV && !zV && !sV && !TV;
      return (0, wV.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, wV.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: oV ? qV("shaderPackListing:uploadIntro", {
            minutes: String(iV.S / 6e4)
          }) : qV("shaderPackListing:publishIntro")
        }), (0, wV.jsx)(YV.d, {
          className: "ShaderPackPublishIntro"
        }), sV && (0, wV.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: qV("shaderPackListing:publishNeedsLogin")
        }), (0, wV.jsx)(MV.b, {
          busy: PV,
          disabled: PV || vV,
          onFiles: VV => {
            pV(null), xV(VV)
          }
        }), cV && (0, wV.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, wV.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: cV.pack.manifest.name
          }), (0, wV.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [qV("shaderPackListing:sizeValue", {
              kilobytes: String((0, gV.I)(cV.sourceBytes))
            }), " \xb7", " ", qV("shaderPackListing:filesValue", {
              files: String(cV.pack.files.length)
            })]
          }), (0, wV.jsx)(OV, {
            picked: cV
          })]
        }), !oV && (0, wV.jsxs)(wV.Fragment, {
          children: [(0, wV.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, wV.jsx)("span", {
              children: qV("general:name")
            }), (0, wV.jsx)(IV.c, {
              className: "ShaderPackPublishInput",
              defaultValue: mV,
              maxLength: iV.J,
              onValueChange: JV
            }, aV), cV && zV && (0, wV.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: qV("shaderPackListing:nameTooShort", {
                min: String(iV.K)
              })
            })]
          }), (0, wV.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, wV.jsx)("span", {
              children: qV("general:description")
            }), (0, wV.jsx)(IV.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: EV,
              maxLength: iV.y,
              onValueChange: WV,
              useTextarea: !0
            }, aV)]
          })]
        }), HV && (0, wV.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: HV
        }), (0, wV.jsxs)(yV.h, {
          className: "ShaderPackPublishButton",
          disabled: !bV,
          loading: vV,
          onClick: () => {
            !async function() {
              var VV;
              if (!cV) return;
              const {
                name: GV,
                description: FV
              } = null !== oV && void 0 !== oV ? oV : {
                name: NV,
                description: EV.trim()
              }, kV = {
                packId: null !== (VV = null === oV || void 0 === oV ? void 0 : oV.packId) && void 0 !== VV ? VV : null,
                name: GV,
                description: FV,
                apiVersion: cV.pack.manifest.apiVersion,
                files: (0, fV.v)(cV.pack.files),
                keepCircleShadows: !0 === cV.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(kV)).byteLength > 1024 * iV.V) nV(qV("shaderPackListing:publishTooBig", {
                kilobytes: String(iV.V)
              }));
              else {
                SV(!0), nV(null);
                try {
                  tV(await LV.e.publishShaderPack(AV, kV))
                } catch (lV) {
                  console.error("Failed to publish the shader pack", lV), nV((0, gV.t)(lV, qV, "shaderPackListing:publishFailed"))
                } finally {
                  SV(!1)
                }
              }
            }()
          },
          children: [(0, wV.jsx)(KV.e, {
            name: "upload"
          }), " ", qV(oV ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function OV(VV) {
      var GV;
      let {
        picked: FV
      } = VV;
      const {
        t: kV
      } = (0, jV.D)(), {
        validation: iV
      } = FV;
      if (null === iV) return (0, wV.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: kV("shaderPackListing:publishUnchecked")
      });
      if (!iV.ok) {
        const {
          forWarnings: VV,
          errors: GV,
          warnings: FV
        } = (0, eV.b)(iV);
        return (0, wV.jsxs)(wV.Fragment, {
          children: [(0, wV.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, wV.jsx)(KV.e, {
              name: "triangle-exclamation"
            }), " ", kV(VV ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, wV.jsx)(XV.d, {
            diagnostics: GV,
            more: iV.moreErrors,
            t: kV
          }), (0, wV.jsx)(XV.f, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: FV,
            t: kV
          })]
        })
      }
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, wV.jsx)(KV.e, {
            name: "circle-check"
          }), " ", kV("shaderPackListing:publishReady")]
        }), (0, wV.jsx)(XV.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: iV.offInStrict,
          t: kV
        }), (0, wV.jsx)(XV.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (GV = iV.warnings) && void 0 !== GV ? GV : [],
          t: kV
        })]
      })
    }
  },
  8120: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV.l,
      f: () => iV,
      h: () => kV.q
    });
    var kV = FV(8124);
    const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
      strict: VV,
      program: GV
    })))))
  },
  10393: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      shaderPackTextures: () => KV
    });
    var kV = FV(8124);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: GV,
          textureNameToIndex: FV,
          textureAnimationData: lV
        } = VV;
        return iV ??= (0, kV.o)(FV, lV, GV), iV
      })), lV
    }

    function KV() {
      if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return iV
    }
  },
  10405: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      e: () => LV,
      h: () => XV
    });
    var kV = FV(5868),
      iV = FV(10409),
      lV = FV(10411),
      fV = FV(10393),
      KV = FV(817);
    const yV = 100,
      IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
        kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
      return kV ? {
        forWarnings: kV,
        errors: FV,
        warnings: []
      } : {
        forWarnings: kV,
        errors: VV.errors,
        warnings: FV
      }
    }

    function XV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
      return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
    }
    async function MV(VV, GV, FV, iV) {
      if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
      const lV = await
      function(VV) {
        return (0, KV.b)(VV, "validate the shader pack")
      }(iV);
      if (!lV) return null;
      if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
      const fV = await async function(VV) {
        try {
          return await VV.requestDevice()
        } catch (GV) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", GV), null
        }
      }(lV);
      if (!fV) return null;
      let yV = !1;
      fV.lost.then((() => {
        yV = !0
      }));
      try {
        const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
          GV.pushErrorScope("validation");
          const kV = GV.createShaderModule({
              code: FV.code
            }),
            iV = GV.popErrorScope(),
            {
              messages: lV
            } = await kV.getCompilationInfo(),
            fV = lV.filter((VV => "error" === VV.type)).map((GV => VV.mapValidationMessage(FV, GV))),
            KV = await iV;
          KV && 0 === fV.length && fV.push({
            file: null,
            line: 0,
            message: KV.message,
            variants: [FV.key]
          });
          return fV
        }(VV, fV, GV))));
        return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
      } catch (IV) {
        return console.error("Couldn't validate the shader pack on WebGPU.", IV), null
      } finally {
        fV.destroy()
      }
    }
    async function LV(VV, GV) {
      var FV, kV;
      let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
      if (!(0, lV.shaderPackNeedsCheck)(VV, GV) || (0, lV.isOtherApiVersion)(VV) || null !== (FV = VV.validation) && void 0 !== FV && FV.failedInGame) return VV;
      const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
      if (!IV) return VV;
      const dV = !1 === (null === (kV = VV.validation) || void 0 === kV ? void 0 : kV.ok) && !VV.validation.fromRecheck,
        XV = {
          ...VV,
          validation: dV ? IV : {
            ...IV,
            fromRecheck: !0
          }
        };
      return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
    }

    function jV(VV, GV, FV) {
      return {
        headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
        ok: 0 === GV.length,
        errors: GV.slice(0, yV),
        moreErrors: Math.max(0, GV.length - yV),
        offInStrict: FV.offInStrict,
        warnings: FV.warnings
      }
    }
  },
  8124: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      l: () => kV,
      o: () => RV,
      p: () => XV,
      q: () => iV,
      t: () => lV,
      u: () => IV,
      v: () => dV,
      y: () => MV
    });
    const kV = 5;

    function iV(VV) {
      return VV === kV
    }

    function lV(VV) {
      return [...VV.features]
    }
    const fV = 262144,
      KV = 256,
      yV = 256;

    function IV(VV) {
      if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
      const GV = [];
      for (const [FV, kV] of Object.entries(VV)) {
        if ("string" !== typeof kV) return `${FV} isn't text.`;
        GV.push({
          path: FV,
          source: kV
        })
      }
      return GV.sort(((VV, GV) => XV(VV.path, GV.path))),
        function(VV) {
          if (0 === VV.length) return "The pack has no .wgsl files.";
          if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
          const GV = new Set;
          for (const {
              path: FV
            }
            of VV) {
            const VV = LV(FV);
            if (null !== VV) return VV;
            if (GV.has(FV)) return `The pack has two files at ${FV}.`;
            GV.add(FV)
          }
          return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
        }(GV) ?? GV
    }

    function dV(VV) {
      const GV = {};
      for (const FV of VV) GV[FV.path] = FV.source;
      return GV
    }

    function XV(VV, GV) {
      return VV < GV ? -1 : VV > GV ? 1 : 0
    }

    function MV(VV) {
      const GV = new TextEncoder;
      let FV = 0;
      for (const {
          source: kV
        }
        of VV) FV += GV.encode(kV).byteLength;
      return FV
    }

    function LV(VV) {
      if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
      if (VV.length > yV) return `A file path is over ${yV} characters.`;
      if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
      return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
    }
    const jV = /^(.*)\[rot\[([1-4])$/;

    function RV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kV = new Map;
      GV.forEach(((VV, GV) => {
        let {
          numAnimStates: FV,
          animStartIdx: iV
        } = VV;
        for (let lV = 1; lV < FV; lV++) kV.set(iV + lV - 1, GV)
      }));
      const iV = Object.entries(VV),
        lV = new Map;
      for (const [RV, eV] of iV) {
        const VV = jV.exec(RV);
        "1" === VV?.[2] && lV.set(VV[1], eV + 1)
      }
      const fV = VV => {
          const GV = jV.exec(VV);
          return GV && lV.has(GV[1]) ? {
            root: GV[1],
            rotation: Number(GV[2]) - 1
          } : null
        },
        KV = new Set(iV.map((VV => {
          let [GV] = VV;
          return fV(GV)?.root ?? GV
        }))),
        yV = (VV, FV) => {
          const kV = VV.replace(/_?0$/, "");
          return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
        },
        IV = new Map;
      for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
      const dV = iV.reduce(((VV, GV) => {
          let [, FV] = GV;
          return Math.max(VV, FV + 1)
        }), 0),
        XV = Array.from({
          length: dV
        }, ((VV, GV) => ({
          id: GV + 1,
          rotation: 0
        }))),
        MV = new Map,
        LV = new Map;
      for (const [jV, RV] of iV) {
        const VV = fV(jV),
          GV = kV.get(RV);
        if (void 0 !== GV) {
          const FV = IV.get(GV);
          LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "frame"
          }), VV && !LV.has(VV.root) && LV.set(VV.root, {
            name: VV.root,
            texture: FV,
            kind: "frame"
          });
          continue
        }
        const FV = IV.get(RV),
          iV = VV?.root ?? jV;
        if (FV !== iV && LV.set(iV, {
            name: iV,
            texture: FV,
            kind: "frame"
          }), VV) {
          const GV = lV.get(VV.root);
          XV[RV] = {
            id: GV,
            rotation: VV.rotation
          }, MV.set(FV, GV), LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "rotation"
          })
        } else MV.set(FV, RV + 1)
      }
      for (const jV of MV.keys()) LV.delete(jV);
      for (const [jV, RV] of FV) {
        const VV = MV.get(RV);
        void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
      }
      return {
        named: [...MV].sort(((VV, GV) => {
          let [FV] = VV, [kV] = GV;
          return FV < kV ? -1 : FV > kV ? 1 : 0
        })).map((VV => {
          let [GV, FV] = VV;
          return {
            name: GV,
            id: FV
          }
        })),
        aliases: [...LV.values()],
        layers: XV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);