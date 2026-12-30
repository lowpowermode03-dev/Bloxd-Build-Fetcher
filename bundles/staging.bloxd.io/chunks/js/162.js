export const id = 162;
export const ids = [162, 167, 206];
export const modules = {
  8822: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      g: () => Lm
    });
    var dm = Um(50),
      xm = Um(1946),
      Am = Um(1471),
      Dm = Um(92),
      Bm = Um(6691),
      Pm = Um(1361);

    function Lm() {
      return !(0, Dm.isMobile)()
    }

    function Fm(mm) {
      let {
        disabled: Hm,
        openFolderPicker: Um,
        onFiles: Dm
      } = mm;
      const {
        t: Fm
      } = (0, Am.I)(), hm = (0, dm.useRef)(null);
      return (0, Pm.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Pm.jsx)("input", {
          ref: hm,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const Hm = Array.from(mm.target.files);
            mm.target.value = "", Dm(Hm)
          }
        }), Lm() && (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: Um,
          children: Fm("general:chooseFolder")
        }), (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: () => {
            (0, Bm.g)(hm.current)
          },
          children: Fm("general:chooseZip")
        })]
      })
    }
  },
  11047: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      c: () => Pm
    });
    var dm = Um(1844),
      xm = Um(8809),
      Am = Um(1361);
    const Dm = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Bm(mm) {
      let {
        diagnostics: Hm,
        more: Um = 0,
        t: dm
      } = mm;
      return (0, Am.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [Hm.map(((mm, Hm) => {
          const Um = (0, xm.h)(mm),
            Bm = function(mm, Hm) {
              const Um = (0, xm.e)(null !== mm && void 0 !== mm ? mm : []);
              if (0 === Um.length) return null;
              return Um.map((mm => mm.map((mm => Hm(Dm[mm]))).join(", "))).join("; ")
            }(mm.variants, dm);
          return (0, Am.jsxs)("li", {
            children: [Um && (0, Am.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Um
            }), mm.message, Bm && (0, Am.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: dm("shaderPack:onlyIn", {
                variants: Bm
              })
            })]
          }, Hm)
        })), Um > 0 && (0, Am.jsx)("li", {
          children: dm("shaderPack:moreErrors", {
            count: String(Um)
          })
        })]
      })
    }

    function Pm(mm) {
      let {
        className: Hm,
        label: Um,
        diagnostics: xm,
        t: Dm
      } = mm;
      return 0 === xm.length ? null : (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsxs)("div", {
          className: Hm,
          children: [(0, Am.jsx)(dm.d, {
            name: "triangle-exclamation"
          }), " ", Dm(Um)]
        }), (0, Am.jsx)(Bm, {
          diagnostics: xm,
          t: Dm
        })]
      })
    }
  },
  11050: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Rm,
      e: () => lm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(8769),
      Bm = Um(1957),
      Pm = Um(1844),
      Lm = Um(1471),
      Fm = Um(11052),
      hm = Um(6756),
      bm = Um(8809),
      am = Um(8822),
      km = Um(1361);

    function Rm(mm) {
      let {
        busy: Hm,
        disabled: Um,
        onFiles: dm,
        footer: xm
      } = mm;
      const {
        t: Fm
      } = (0, Lm.I)(), {
        getRootProps: hm,
        getInputProps: bm,
        isDragActive: Rm,
        open: lm
      } = (0, Dm.b)({
        onDrop: dm,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Um
      });
      return (0, km.jsxs)("div", {
        ...hm({
          className: Am()("ShaderPackDropZone", {
            ActiveDrag: Rm,
            Disabled: Um
          })
        }),
        children: [(0, km.jsx)("input", {
          ...bm({
            webkitdirectory: "true"
          })
        }), (0, km.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [Hm && (0, km.jsx)(Bm.e, {}), !Hm && (0, km.jsxs)(km.Fragment, {
            children: [(0, km.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, km.jsx)(Pm.d, {
                name: "up-from-bracket"
              })
            }), (0, km.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Fm((0, am.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, km.jsx)(am.d, {
              disabled: Um,
              openFolderPicker: lm,
              onFiles: dm
            })]
          })]
        }), xm && (0, km.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: mm => {
            mm.preventDefault()
          },
          children: xm
        })]
      })
    }

    function lm(mm) {
      const {
        t: Hm
      } = (0, Lm.I)(), [Um, xm] = (0, dm.useState)(!1), [Am, Dm] = (0, dm.useState)(null), Bm = (0, dm.useRef)(!1);
      return {
        loading: Um,
        error: Am,
        setError: Dm,
        onFiles: async function(Um) {
          if (!Bm.current) {
            Bm.current = !0, xm(!0), Dm(null);
            try {
              await mm(await (0, Fm.d)(Um))
            } catch (dm) {
              dm instanceof hm.b ? Dm((0, bm.i)(Hm, dm.translationKey, dm.params)) : (console.error("Failed to load the shader pack", dm), Dm(Hm("shaderPack:unexpectedError")))
            } finally {
              Bm.current = !1, xm(!1)
            }
          }
        }
      }
    }
  },
  8809: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      h: () => Dm,
      i: () => Am
    });
    var dm = Um(8811);
    const xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Am(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dm = {};
      for (const xm in Um) dm[xm] = `\0${xm}\0`;
      return mm(Hm, dm).replace(/\0(\w+)\0/g, ((mm, Hm) => Um[Hm]))
    }

    function Dm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function Bm(mm) {
      const Hm = new Map(mm.map((mm => [Pm(mm).join("."), mm])));
      if (0 === Hm.size) return [];
      const Um = Fm([...Hm.values()]);
      return 0 === Um[0].length ? [] : Um
    }

    function Pm(mm) {
      return xm.map((Hm => Hm(mm)))
    }
    const Lm = xm.map((mm => new Set(dm.g.map(mm)).size));

    function Fm(mm) {
      const Hm = xm.map((Hm => new Set(mm.map(Hm)))),
        Um = Hm.reduce(((mm, Hm) => mm * Hm.size), 1),
        dm = Hm.every(((mm, Hm) => 1 === mm.size || mm.size === Lm[Hm]));
      if (Um === mm.length && dm) return [xm.filter(((mm, Um) => 1 === Hm[Um].size)).map((Hm => Hm(mm[0])))];
      let Am = null;
      for (let Dm = 0; Dm < xm.length; Dm++) {
        if (1 === Hm[Dm].size) continue;
        const Um = hm(mm, xm[Dm]).flatMap(Fm);
        (null === Am || Um.length < Am.length) && (Am = Um)
      }
      return Am
    }

    function hm(mm, Hm) {
      const Um = new Map;
      for (const xm of mm) {
        var dm;
        const mm = Hm(xm);
        Um.set(mm, [...null !== (dm = Um.get(mm)) && void 0 !== dm ? dm : [], xm])
      }
      return [...Um.values()]
    }
  },
  11116: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm
    });
    var dm = Um(50),
      xm = Um(11013),
      Am = Um(1471),
      Dm = Um(11010),
      Bm = Um(1361);
    const Pm = "\ue000",
      Lm = "\ue001",
      Fm = new RegExp(`([${Pm}${Lm}])`);

    function hm(mm) {
      let {
        href: Hm,
        text: Um
      } = mm;
      return (0, Bm.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: Hm,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Um
      })
    }

    function bm(mm) {
      let {
        className: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)(), bm = Um("shaderPackListing:bloxdhubHelp", {
        site: Pm,
        docs: Lm
      }).split(Fm);
      return (0, Bm.jsx)("p", {
        className: Hm,
        children: bm.map(((mm, Hm) => mm === Pm ? (0, Bm.jsx)(hm, {
          href: xm.i,
          text: xm.e
        }, Hm) : mm === Lm ? (0, Bm.jsx)(hm, {
          href: Dm.b,
          text: Um("shaderPackListing:docsLinkText")
        }, Hm) : (0, Bm.jsx)(dm.Fragment, {
          children: mm
        }, Hm)))
      })
    }
  },
  11042: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      ShaderPackPublishForm: () => pm
    });
    var dm = Um(50),
      xm = Um(11013),
      Am = Um(768),
      Dm = Um(8818),
      Bm = Um(1844),
      Pm = Um(1946),
      Lm = Um(2317),
      Fm = Um(1376),
      hm = Um(11047),
      bm = Um(11050),
      am = Um(1988),
      km = Um(1471),
      Rm = Um(11061),
      lm = Um(11093),
      Im = Um(11010),
      Nm = Um(11116),
      sm = Um(1361);

    function pm(mm) {
      var Hm, Um, hm;
      let {
        existing: pm,
        onPublished: Km
      } = mm;
      const {
        t: Qm
      } = (0, km.I)(), {
        userContext: qm,
        isUserContextUpdating: cm
      } = (0, Fm.e)(), [Xm, tm] = (0, dm.useState)(null), [jm, Zm] = (0, dm.useState)(0), [Cm, nm] = (0, dm.useState)(null !== (Hm = null === pm || void 0 === pm ? void 0 : pm.name) && void 0 !== Hm ? Hm : ""), om = (0, dm.useRef)(Cm), zm = (0, dm.useRef)(""), Jm = mm => {
        om.current = mm, nm(mm)
      }, [um, Tm] = (0, dm.useState)(null !== (Um = null === pm || void 0 === pm ? void 0 : pm.description) && void 0 !== Um ? Um : ""), em = (0, dm.useRef)(um), Sm = (0, dm.useRef)(""), rm = mm => {
        em.current = mm, Tm(mm)
      }, [gm, ym] = (0, dm.useState)(!1), {
        loading: Em,
        error: Vm,
        setError: Wm,
        onFiles: Om
      } = (0, bm.e)((async mm => {
        const Hm = await (0, Rm.loadPageShaderPackCompiler)();
        if (!Hm) return void Wm(Qm("shaderPack:compilerUnavailable"));
        const Um = await (0, lm.i)(Hm, mm.files);
        if (tm({
            pack: mm,
            validation: Um,
            sourceBytes: (0, Dm.E)(mm.files)
          }), !pm) {
          var dm;
          if ("" !== om.current.trim() && om.current !== zm.current || (zm.current = (0, xm.U)(mm.manifest.name.trim(), xm.G), Jm(zm.current)), "" === em.current.trim() || em.current === Sm.current) Sm.current = (0, xm.U)((null !== (dm = mm.manifest.description) && void 0 !== dm ? dm : "").trim(), xm.x), rm(Sm.current);
          Zm((mm => mm + 1))
        }
      })), fm = !cm && !qm.isLoggedIn() && !Am.c.offlineMode, Gm = Cm.trim(), wm = Gm.length < xm.H, Ym = null !== Xm && !1 !== (null === (hm = Xm.validation) || void 0 === hm ? void 0 : hm.ok) && !Em && !wm && !fm && !cm;
      return (0, sm.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, sm.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: pm ? Qm("shaderPackListing:uploadIntro", {
            minutes: String(xm.L / 6e4)
          }) : Qm("shaderPackListing:publishIntro")
        }), (0, sm.jsx)(Nm.b, {
          className: "ShaderPackPublishIntro"
        }), fm && (0, sm.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Qm("shaderPackListing:publishNeedsLogin")
        }), (0, sm.jsx)(bm.b, {
          busy: Em,
          disabled: Em || gm,
          onFiles: mm => {
            tm(null), Om(mm)
          }
        }), Xm && (0, sm.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, sm.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Xm.pack.manifest.name
          }), (0, sm.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Qm("shaderPackListing:sizeValue", {
              kilobytes: String((0, Im.H)(Xm.sourceBytes))
            }), " \xb7", " ", Qm("shaderPackListing:filesValue", {
              files: String(Xm.pack.files.length)
            })]
          }), (0, sm.jsx)(Mm, {
            picked: Xm
          })]
        }), !pm && (0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, sm.jsx)("span", {
              children: Qm("general:name")
            }), (0, sm.jsx)(Lm.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Cm,
              maxLength: xm.G,
              onValueChange: Jm
            }, jm), Xm && wm && (0, sm.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Qm("shaderPackListing:nameTooShort", {
                min: String(xm.H)
              })
            })]
          }), (0, sm.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, sm.jsx)("span", {
              children: Qm("general:description")
            }), (0, sm.jsx)(Lm.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: um,
              maxLength: xm.x,
              onValueChange: rm,
              useTextarea: !0
            }, jm)]
          })]
        }), Vm && (0, sm.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Vm
        }), (0, sm.jsxs)(Pm.h, {
          className: "ShaderPackPublishButton",
          disabled: !Ym,
          loading: gm,
          onClick: () => {
            !async function() {
              var mm;
              if (!Xm) return;
              const {
                name: Hm,
                description: Um
              } = null !== pm && void 0 !== pm ? pm : {
                name: Gm,
                description: um.trim()
              }, dm = {
                packId: null !== (mm = null === pm || void 0 === pm ? void 0 : pm.packId) && void 0 !== mm ? mm : null,
                name: Hm,
                description: Um,
                apiVersion: Xm.pack.manifest.apiVersion,
                files: (0, Dm.A)(Xm.pack.files),
                keepCircleShadows: !0 === Xm.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(dm)).byteLength > 1024 * xm.R) Wm(Qm("shaderPackListing:publishTooBig", {
                kilobytes: String(xm.R)
              }));
              else {
                ym(!0), Wm(null);
                try {
                  Km(await am.d.publishShaderPack(qm, dm))
                } catch (Am) {
                  console.error("Failed to publish the shader pack", Am), Wm((0, Im.t)(Am, Qm, "shaderPackListing:publishFailed"))
                } finally {
                  ym(!1)
                }
              }
            }()
          },
          children: [(0, sm.jsx)(Bm.d, {
            name: "upload"
          }), " ", Qm(pm ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Mm(mm) {
      var Hm;
      let {
        picked: Um
      } = mm;
      const {
        t: dm
      } = (0, km.I)(), {
        validation: xm
      } = Um;
      if (null === xm) return (0, sm.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: dm("shaderPackListing:publishUnchecked")
      });
      if (!xm.ok) {
        const {
          forWarnings: mm,
          errors: Hm,
          warnings: Um
        } = (0, lm.b)(xm);
        return (0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, sm.jsx)(Bm.d, {
              name: "triangle-exclamation"
            }), " ", dm(mm ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, sm.jsx)(hm.b, {
            diagnostics: Hm,
            more: xm.moreErrors,
            t: dm
          }), (0, sm.jsx)(hm.c, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Um,
            t: dm
          })]
        })
      }
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, sm.jsx)(Bm.d, {
            name: "circle-check"
          }), " ", dm("shaderPackListing:publishReady")]
        }), (0, sm.jsx)(hm.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: xm.offInStrict,
          t: dm
        }), (0, sm.jsx)(hm.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (Hm = xm.warnings) && void 0 !== Hm ? Hm : [],
          t: dm
        })]
      })
    }
  },
  8811: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm.j,
      g: () => xm,
      i: () => dm.v
    });
    var dm = Um(8818);
    const xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((Hm => ({
      strict: mm,
      program: Hm
    })))))
  },
  11078: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      shaderPackTextures: () => Bm
    });
    var dm = Um(8818);
    let xm = null,
      Am = null;

    function Dm() {
      return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Hm,
          textureNameToIndex: Um,
          textureAnimationData: Am
        } = mm;
        return xm ??= (0, dm.n)(Um, Am, Hm), xm
      })), Am
    }

    function Bm() {
      if (null === xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return xm
    }
  },
  11093: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => am,
      i: () => hm
    });
    var dm = Um(6435),
      xm = Um(11102),
      Am = Um(11107),
      Dm = Um(11078),
      Bm = Um(807);
    const Pm = 100,
      Lm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.warnings) && void 0 !== Hm ? Hm : [],
        dm = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && Lm.some((Hm => mm.message.includes(Hm))) && Um.some((Hm => Hm.file === mm.file && Hm.line === mm.line))));
      return dm ? {
        forWarnings: dm,
        errors: Um,
        warnings: []
      } : {
        forWarnings: dm,
        errors: mm.errors,
        warnings: Um
      }
    }

    function hm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.y)();
      return bm(mm, mm.GV(Hm, (0, Dm.shaderPackTextures)()), Um, dm)
    }
    async function bm(mm, Hm, Um, xm) {
      if (Hm.errors.length > 0) return km(mm, Hm.errors, Hm);
      const Am = await
      function(mm) {
        return (0, Bm.b)(mm, "validate the shader pack")
      }(xm);
      if (!Am) return null;
      if (void 0 !== Um && (0, dm.s)(Um)) return km(mm, [], Hm);
      const Dm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (Hm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hm), null
        }
      }(Am);
      if (!Dm) return null;
      let Pm = !1;
      Dm.lost.then((() => {
        Pm = !0
      }));
      try {
        const Um = await Promise.all(Hm.validationModules.map((Hm => async function(mm, Hm, Um) {
          Hm.pushErrorScope("validation");
          const dm = Hm.createShaderModule({
              code: Um.code
            }),
            xm = Hm.popErrorScope(),
            {
              messages: Am
            } = await dm.getCompilationInfo(),
            Dm = Am.filter((mm => "error" === mm.type)).map((Hm => mm.mapValidationMessage(Um, Hm))),
            Bm = await xm;
          Bm && 0 === Dm.length && Dm.push({
            file: null,
            line: 0,
            message: Bm.message,
            variants: [Um.key]
          });
          return Dm
        }(mm, Dm, Hm))));
        return Pm ? null : km(mm, mm.YV(Um.flat()), Hm)
      } catch (Lm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lm), null
      } finally {
        Dm.destroy()
      }
    }
    async function am(mm, Hm) {
      var Um, dm;
      let Pm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Hm.GV((0, Am.storedShaderPackFiles)(mm), (0, Dm.shaderPackTextures)());
      if (!(0, Am.shaderPackNeedsCheck)(mm, Hm) || (0, Am.isOtherApiVersion)(mm) || null !== (Um = mm.validation) && void 0 !== Um && Um.failedInGame) return mm;
      const Lm = await bm(Hm, Pm(), (0, xm.shippedPresetOf)(mm), (0, Bm.y)());
      if (!Lm) return mm;
      const Fm = !1 === (null === (dm = mm.validation) || void 0 === dm ? void 0 : dm.ok) && !mm.validation.fromRecheck,
        hm = {
          ...mm,
          validation: Fm ? Lm : {
            ...Lm,
            fromRecheck: !0
          }
        };
      return await (0, Am.replaceShaderPack)(mm, hm, Hm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hm
    }

    function km(mm, Hm, Um) {
      return {
        headerVersion: (0, Am.pageShaderPackValidationVersion)(mm),
        ok: 0 === Hm.length,
        errors: Hm.slice(0, Pm),
        moreErrors: Math.max(0, Hm.length - Pm),
        offInStrict: Um.offInStrict,
        warnings: Um.warnings
      }
    }
  },
  8818: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Fm,
      E: () => bm,
      c: () => Bm,
      g: () => Dm,
      j: () => dm,
      n: () => Rm,
      r: () => hm,
      v: () => xm,
      w: () => Am,
      y: () => Lm
    });
    const dm = 5;

    function xm(mm) {
      return mm === dm
    }

    function Am(mm) {
      return [...mm.features]
    }
    const Dm = 262144,
      Bm = 256,
      Pm = 256;

    function Lm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const Hm = [];
      for (const [Um, dm] of Object.entries(mm)) {
        if ("string" !== typeof dm) return `${Um} isn't text.`;
        Hm.push({
          path: Um,
          source: dm
        })
      }
      return Hm.sort(((mm, Hm) => hm(mm.path, Hm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
          const Hm = new Set;
          for (const {
              path: Um
            }
            of mm) {
            const mm = am(Um);
            if (null !== mm) return mm;
            if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
            Hm.add(Um)
          }
          return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
        }(Hm) ?? Hm
    }

    function Fm(mm) {
      const Hm = {};
      for (const Um of mm) Hm[Um.path] = Um.source;
      return Hm
    }

    function hm(mm, Hm) {
      return mm < Hm ? -1 : mm > Hm ? 1 : 0
    }

    function bm(mm) {
      const Hm = new TextEncoder;
      let Um = 0;
      for (const {
          source: dm
        }
        of mm) Um += Hm.encode(dm).byteLength;
      return Um
    }

    function am(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const km = /^(.*)\[rot\[([1-4])$/;

    function Rm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const dm = new Map;
      Hm.forEach(((mm, Hm) => {
        let {
          numAnimStates: Um,
          animStartIdx: xm
        } = mm;
        for (let Am = 1; Am < Um; Am++) dm.set(xm + Am - 1, Hm)
      }));
      const xm = Object.entries(mm),
        Am = new Map;
      for (const [Rm, lm] of xm) {
        const mm = km.exec(Rm);
        "1" === mm?.[2] && Am.set(mm[1], lm + 1)
      }
      const Dm = mm => {
          const Hm = km.exec(mm);
          return Hm && Am.has(Hm[1]) ? {
            root: Hm[1],
            rotation: Number(Hm[2]) - 1
          } : null
        },
        Bm = new Set(xm.map((mm => {
          let [Hm] = mm;
          return Dm(Hm)?.root ?? Hm
        }))),
        Pm = (mm, Um) => {
          const dm = mm.replace(/_?0$/, "");
          return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
        },
        Lm = new Map;
      for (const [km, Rm] of xm) Lm.set(Rm, Pm(Dm(km)?.root ?? km, Rm));
      const Fm = xm.reduce(((mm, Hm) => {
          let [, Um] = Hm;
          return Math.max(mm, Um + 1)
        }), 0),
        hm = Array.from({
          length: Fm
        }, ((mm, Hm) => ({
          id: Hm + 1,
          rotation: 0
        }))),
        bm = new Map,
        am = new Map;
      for (const [km, Rm] of xm) {
        const mm = Dm(km),
          Hm = dm.get(Rm);
        if (void 0 !== Hm) {
          const Um = Lm.get(Hm);
          am.set(km, {
            name: km,
            texture: Um,
            kind: "frame"
          }), mm && !am.has(mm.root) && am.set(mm.root, {
            name: mm.root,
            texture: Um,
            kind: "frame"
          });
          continue
        }
        const Um = Lm.get(Rm),
          xm = mm?.root ?? km;
        if (Um !== xm && am.set(xm, {
            name: xm,
            texture: Um,
            kind: "frame"
          }), mm) {
          const Hm = Am.get(mm.root);
          hm[Rm] = {
            id: Hm,
            rotation: mm.rotation
          }, bm.set(Um, Hm), am.set(km, {
            name: km,
            texture: Um,
            kind: "rotation"
          })
        } else bm.set(Um, Rm + 1)
      }
      for (const km of bm.keys()) am.delete(km);
      for (const [km, Rm] of Um) {
        const mm = bm.get(Rm);
        void 0 === mm || bm.has(km) || (bm.set(km, mm), am.delete(km))
      }
      return {
        named: [...bm].sort(((mm, Hm) => {
          let [Um] = mm, [dm] = Hm;
          return Um < dm ? -1 : Um > dm ? 1 : 0
        })).map((mm => {
          let [Hm, Um] = mm;
          return {
            name: Hm,
            id: Um
          }
        })),
        aliases: [...am.values()],
        layers: hm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);