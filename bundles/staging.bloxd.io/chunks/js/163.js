export const id = 163;
export const ids = [163, 168, 207];
export const modules = {
  8767: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1934),
      Om = Qm(1469),
      nm = Qm(89),
      gm = Qm(6744),
      Ym = Qm(1375);

    function cm() {
      return !(0, nm.isMobile)()
    }

    function Km(mm) {
      let {
        disabled: xm,
        openFolderPicker: Qm,
        onFiles: nm
      } = mm;
      const {
        t: Km
      } = (0, Om.A)(), ym = (0, am.useRef)(null);
      return (0, Ym.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ym.jsx)("input", {
          ref: ym,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const xm = Array.from(mm.target.files);
            mm.target.value = "", nm(xm)
          }
        }), cm() && (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: Qm,
          children: Km("general:chooseFolder")
        }), (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: () => {
            (0, gm.i)(ym.current)
          },
          children: Km("general:chooseZip")
        })]
      })
    }
  },
  11039: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      f: () => Ym
    });
    var am = Qm(1835),
      Xm = Qm(8750),
      Om = Qm(1375);
    const nm = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function gm(mm) {
      let {
        diagnostics: xm,
        more: Qm = 0,
        t: am
      } = mm;
      return (0, Om.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [xm.map(((mm, xm) => {
          const Qm = (0, Xm.f)(mm),
            gm = function(mm, xm) {
              const Qm = (0, Xm.d)(null !== mm && void 0 !== mm ? mm : []);
              if (0 === Qm.length) return null;
              return Qm.map((mm => mm.map((mm => xm(nm[mm]))).join(", "))).join("; ")
            }(mm.variants, am);
          return (0, Om.jsxs)("li", {
            children: [Qm && (0, Om.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Qm
            }), mm.message, gm && (0, Om.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: am("shaderPack:onlyIn", {
                variants: gm
              })
            })]
          }, xm)
        })), Qm > 0 && (0, Om.jsx)("li", {
          children: am("shaderPack:moreErrors", {
            count: String(Qm)
          })
        })]
      })
    }

    function Ym(mm) {
      let {
        className: xm,
        label: Qm,
        diagnostics: Xm,
        t: nm
      } = mm;
      return 0 === Xm.length ? null : (0, Om.jsxs)(Om.Fragment, {
        children: [(0, Om.jsxs)("div", {
          className: xm,
          children: [(0, Om.jsx)(am.d, {
            name: "triangle-exclamation"
          }), " ", nm(Qm)]
        }), (0, Om.jsx)(gm, {
          diagnostics: Xm,
          t: nm
        })]
      })
    }
  },
  11048: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Vm,
      f: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(8710),
      gm = Qm(1949),
      Ym = Qm(1835),
      cm = Qm(1469),
      Km = Qm(11055),
      ym = Qm(6811),
      em = Qm(8750),
      Fm = Qm(8767),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        busy: xm,
        disabled: Qm,
        onFiles: am,
        footer: Xm
      } = mm;
      const {
        t: Km
      } = (0, cm.A)(), {
        getRootProps: ym,
        getInputProps: em,
        isDragActive: Vm,
        open: Dm
      } = (0, nm.c)({
        onDrop: am,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Qm
      });
      return (0, bm.jsxs)("div", {
        ...ym({
          className: Om()("ShaderPackDropZone", {
            ActiveDrag: Vm,
            Disabled: Qm
          })
        }),
        children: [(0, bm.jsx)("input", {
          ...em({
            webkitdirectory: "true"
          })
        }), (0, bm.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [xm && (0, bm.jsx)(gm.c, {}), !xm && (0, bm.jsxs)(bm.Fragment, {
            children: [(0, bm.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, bm.jsx)(Ym.d, {
                name: "up-from-bracket"
              })
            }), (0, bm.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Km((0, Fm.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, bm.jsx)(Fm.c, {
              disabled: Qm,
              openFolderPicker: Dm,
              onFiles: am
            })]
          })]
        }), Xm && (0, bm.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: mm => {
            mm.preventDefault()
          },
          children: Xm
        })]
      })
    }

    function Dm(mm) {
      const {
        t: xm
      } = (0, cm.A)(), [Qm, Xm] = (0, am.useState)(!1), [Om, nm] = (0, am.useState)(null), gm = (0, am.useRef)(!1);
      return {
        loading: Qm,
        error: Om,
        setError: nm,
        onFiles: async function(Qm) {
          if (!gm.current) {
            gm.current = !0, Xm(!0), nm(null);
            try {
              await mm(await (0, Km.d)(Qm))
            } catch (am) {
              am instanceof ym.c ? nm((0, em.i)(xm, am.translationKey, am.params)) : (console.error("Failed to load the shader pack", am), nm(xm("shaderPack:unexpectedError")))
            } finally {
              gm.current = !1, Xm(!1)
            }
          }
        }
      }
    }
  },
  8750: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => nm,
      i: () => Om
    });
    var am = Qm(8753);
    const Xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Om(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const am = {};
      for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
      return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
    }

    function nm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function gm(mm) {
      const xm = new Map(mm.map((mm => [Ym(mm).join("."), mm])));
      if (0 === xm.size) return [];
      const Qm = Km([...xm.values()]);
      return 0 === Qm[0].length ? [] : Qm
    }

    function Ym(mm) {
      return Xm.map((xm => xm(mm)))
    }
    const cm = Xm.map((mm => new Set(am.f.map(mm)).size));

    function Km(mm) {
      const xm = Xm.map((xm => new Set(mm.map(xm)))),
        Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
        am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
      if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
      let Om = null;
      for (let nm = 0; nm < Xm.length; nm++) {
        if (1 === xm[nm].size) continue;
        const Qm = ym(mm, Xm[nm]).flatMap(Km);
        (null === Om || Qm.length < Om.length) && (Om = Qm)
      }
      return Om
    }

    function ym(mm, xm) {
      const Qm = new Map;
      for (const Xm of mm) {
        var am;
        const mm = xm(Xm);
        Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
      }
      return [...Qm.values()]
    }
  },
  11101: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em
    });
    var am = Qm(54),
      Xm = Qm(11011),
      Om = Qm(1469),
      nm = Qm(11007),
      gm = Qm(1375);
    const Ym = "\ue000",
      cm = "\ue001",
      Km = new RegExp(`([${Ym}${cm}])`);

    function ym(mm) {
      let {
        href: xm,
        text: Qm
      } = mm;
      return (0, gm.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: xm,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Qm
      })
    }

    function em(mm) {
      let {
        className: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)(), em = Qm("shaderPackListing:bloxdhubHelp", {
        site: Ym,
        docs: cm
      }).split(Km);
      return (0, gm.jsx)("p", {
        className: xm,
        children: em.map(((mm, xm) => mm === Ym ? (0, gm.jsx)(ym, {
          href: Xm.g,
          text: Xm.b
        }, xm) : mm === cm ? (0, gm.jsx)(ym, {
          href: nm.d,
          text: Qm("shaderPackListing:docsLinkText")
        }, xm) : (0, gm.jsx)(am.Fragment, {
          children: mm
        }, xm)))
      })
    }
  },
  11032: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      ShaderPackPublishForm: () => Jm
    });
    var am = Qm(54),
      Xm = Qm(11011),
      Om = Qm(701),
      nm = Qm(8762),
      gm = Qm(1835),
      Ym = Qm(1934),
      cm = Qm(2307),
      Km = Qm(1394),
      ym = Qm(11039),
      em = Qm(11048),
      Fm = Qm(1994),
      bm = Qm(1469),
      Vm = Qm(11064),
      Dm = Qm(11082),
      um = Qm(11007),
      Pm = Qm(11101),
      tm = Qm(1375);

    function Jm(mm) {
      var xm, Qm, ym;
      let {
        existing: Jm,
        onPublished: Zm
      } = mm;
      const {
        t: km
      } = (0, bm.A)(), {
        userContext: om,
        isUserContextUpdating: Sm
      } = (0, Km.d)(), [Tm, rm] = (0, am.useState)(null), [dm, sm] = (0, am.useState)(0), [Gm, fm] = (0, am.useState)(null !== (xm = null === Jm || void 0 === Jm ? void 0 : Jm.name) && void 0 !== xm ? xm : ""), hm = (0, am.useRef)(Gm), Um = (0, am.useRef)(""), Nm = mm => {
        hm.current = mm, fm(mm)
      }, [wm, Im] = (0, am.useState)(null !== (Qm = null === Jm || void 0 === Jm ? void 0 : Jm.description) && void 0 !== Qm ? Qm : ""), Em = (0, am.useRef)(wm), Bm = (0, am.useRef)(""), pm = mm => {
        Em.current = mm, Im(mm)
      }, [lm, Mm] = (0, am.useState)(!1), {
        loading: im,
        error: Wm,
        setError: jm,
        onFiles: qm
      } = (0, em.f)((async mm => {
        const xm = await (0, Vm.loadPageShaderPackCompiler)();
        if (!xm) return void jm(km("shaderPack:compilerUnavailable"));
        const Qm = await (0, Dm.g)(xm, mm.files);
        if (rm({
            pack: mm,
            validation: Qm,
            sourceBytes: (0, nm.x)(mm.files)
          }), !Jm) {
          var am;
          if ("" !== hm.current.trim() && hm.current !== Um.current || (Um.current = (0, Xm.Z)(mm.manifest.name.trim(), Xm.H), Nm(Um.current)), "" === Em.current.trim() || Em.current === Bm.current) Bm.current = (0, Xm.Z)((null !== (am = mm.manifest.description) && void 0 !== am ? am : "").trim(), Xm.t), pm(Bm.current);
          sm((mm => mm + 1))
        }
      })), zm = !Sm && !om.isLoggedIn() && !Om.d.offlineMode, Lm = Gm.trim(), Cm = Lm.length < Xm.J, Rm = null !== Tm && !1 !== (null === (ym = Tm.validation) || void 0 === ym ? void 0 : ym.ok) && !im && !Cm && !zm && !Sm;
      return (0, tm.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, tm.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Jm ? km("shaderPackListing:uploadIntro", {
            minutes: String(Xm.N / 6e4)
          }) : km("shaderPackListing:publishIntro")
        }), (0, tm.jsx)(Pm.e, {
          className: "ShaderPackPublishIntro"
        }), zm && (0, tm.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: km("shaderPackListing:publishNeedsLogin")
        }), (0, tm.jsx)(em.c, {
          busy: im,
          disabled: im || lm,
          onFiles: mm => {
            rm(null), qm(mm)
          }
        }), Tm && (0, tm.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, tm.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Tm.pack.manifest.name
          }), (0, tm.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [km("shaderPackListing:sizeValue", {
              kilobytes: String((0, um.G)(Tm.sourceBytes))
            }), " \xb7", " ", km("shaderPackListing:filesValue", {
              files: String(Tm.pack.files.length)
            })]
          }), (0, tm.jsx)(Am, {
            picked: Tm
          })]
        }), !Jm && (0, tm.jsxs)(tm.Fragment, {
          children: [(0, tm.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, tm.jsx)("span", {
              children: km("general:name")
            }), (0, tm.jsx)(cm.b, {
              className: "ShaderPackPublishInput",
              defaultValue: Gm,
              maxLength: Xm.H,
              onValueChange: Nm
            }, dm), Tm && Cm && (0, tm.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: km("shaderPackListing:nameTooShort", {
                min: String(Xm.J)
              })
            })]
          }), (0, tm.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, tm.jsx)("span", {
              children: km("general:description")
            }), (0, tm.jsx)(cm.b, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: wm,
              maxLength: Xm.t,
              onValueChange: pm,
              useTextarea: !0
            }, dm)]
          })]
        }), Wm && (0, tm.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Wm
        }), (0, tm.jsxs)(Ym.l, {
          className: "ShaderPackPublishButton",
          disabled: !Rm,
          loading: lm,
          onClick: () => {
            !async function() {
              var mm;
              if (!Tm) return;
              const {
                name: xm,
                description: Qm
              } = null !== Jm && void 0 !== Jm ? Jm : {
                name: Lm,
                description: wm.trim()
              }, am = {
                packId: null !== (mm = null === Jm || void 0 === Jm ? void 0 : Jm.packId) && void 0 !== mm ? mm : null,
                name: xm,
                description: Qm,
                apiVersion: Tm.pack.manifest.apiVersion,
                files: (0, nm.v)(Tm.pack.files),
                keepCircleShadows: !0 === Tm.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(am)).byteLength > 1024 * Xm.W) jm(km("shaderPackListing:publishTooBig", {
                kilobytes: String(Xm.W)
              }));
              else {
                Mm(!0), jm(null);
                try {
                  Zm(await Fm.b.publishShaderPack(om, am))
                } catch (Om) {
                  console.error("Failed to publish the shader pack", Om), jm((0, um.t)(Om, km, "shaderPackListing:publishFailed"))
                } finally {
                  Mm(!1)
                }
              }
            }()
          },
          children: [(0, tm.jsx)(gm.d, {
            name: "upload"
          }), " ", km(Jm ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Am(mm) {
      var xm;
      let {
        picked: Qm
      } = mm;
      const {
        t: am
      } = (0, bm.A)(), {
        validation: Xm
      } = Qm;
      if (null === Xm) return (0, tm.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: am("shaderPackListing:publishUnchecked")
      });
      if (!Xm.ok) {
        const {
          forWarnings: mm,
          errors: xm,
          warnings: Qm
        } = (0, Dm.c)(Xm);
        return (0, tm.jsxs)(tm.Fragment, {
          children: [(0, tm.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, tm.jsx)(gm.d, {
              name: "triangle-exclamation"
            }), " ", am(mm ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, tm.jsx)(ym.b, {
            diagnostics: xm,
            more: Xm.moreErrors,
            t: am
          }), (0, tm.jsx)(ym.f, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Qm,
            t: am
          })]
        })
      }
      return (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, tm.jsx)(gm.d, {
            name: "circle-check"
          }), " ", am("shaderPackListing:publishReady")]
        }), (0, tm.jsx)(ym.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: Xm.offInStrict,
          t: am
        }), (0, tm.jsx)(ym.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (xm = Xm.warnings) && void 0 !== xm ? xm : [],
          t: am
        })]
      })
    }
  },
  8753: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am.j,
      f: () => Xm,
      j: () => am.o
    });
    var am = Qm(8762);
    const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
      strict: mm,
      program: xm
    })))))
  },
  11074: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      shaderPackTextures: () => gm
    });
    var am = Qm(8762);
    let Xm = null,
      Om = null;

    function nm() {
      return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: xm,
          textureNameToIndex: Qm,
          textureAnimationData: Om
        } = mm;
        return Xm ??= (0, am.l)(Qm, Om, xm), Xm
      })), Om
    }

    function gm() {
      if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Xm
    }
  },
  11082: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      e: () => Fm,
      g: () => ym
    });
    var am = Qm(6520),
      Xm = Qm(11086),
      Om = Qm(11093),
      nm = Qm(11074),
      gm = Qm(774);
    const Ym = 100,
      cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
        am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
      return am ? {
        forWarnings: am,
        errors: Qm,
        warnings: []
      } : {
        forWarnings: am,
        errors: mm.errors,
        warnings: Qm
      }
    }

    function ym(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
      return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
    }
    async function em(mm, xm, Qm, Xm) {
      if (xm.errors.length > 0) return bm(mm, xm.errors, xm);
      const Om = await
      function(mm) {
        return (0, gm.c)(mm, "validate the shader pack")
      }(Xm);
      if (!Om) return null;
      if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
      const nm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (xm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
        }
      }(Om);
      if (!nm) return null;
      let Ym = !1;
      nm.lost.then((() => {
        Ym = !0
      }));
      try {
        const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
          xm.pushErrorScope("validation");
          const am = xm.createShaderModule({
              code: Qm.code
            }),
            Xm = xm.popErrorScope(),
            {
              messages: Om
            } = await am.getCompilationInfo(),
            nm = Om.filter((mm => "error" === mm.type)).map((xm => mm.mapValidationMessage(Qm, xm))),
            gm = await Xm;
          gm && 0 === nm.length && nm.push({
            file: null,
            line: 0,
            message: gm.message,
            variants: [Qm.key]
          });
          return nm
        }(mm, nm, xm))));
        return Ym ? null : bm(mm, mm.qB(Qm.flat()), xm)
      } catch (cm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cm), null
      } finally {
        nm.destroy()
      }
    }
    async function Fm(mm, xm) {
      var Qm, am;
      let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
      if (!(0, Om.shaderPackNeedsCheck)(mm, xm) || (0, Om.isOtherApiVersion)(mm) || null !== (Qm = mm.validation) && void 0 !== Qm && Qm.failedInGame) return mm;
      const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
      if (!cm) return mm;
      const Km = !1 === (null === (am = mm.validation) || void 0 === am ? void 0 : am.ok) && !mm.validation.fromRecheck,
        ym = {
          ...mm,
          validation: Km ? cm : {
            ...cm,
            fromRecheck: !0
          }
        };
      return await (0, Om.replaceShaderPack)(mm, ym, xm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ym
    }

    function bm(mm, xm, Qm) {
      return {
        headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
        ok: 0 === xm.length,
        errors: xm.slice(0, Ym),
        moreErrors: Math.max(0, xm.length - Ym),
        offInStrict: Qm.offInStrict,
        warnings: Qm.warnings
      }
    }
  },
  8762: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => nm,
      j: () => am,
      l: () => Vm,
      n: () => ym,
      o: () => Xm,
      q: () => Om,
      r: () => cm,
      v: () => Km,
      x: () => em
    });
    const am = 5;

    function Xm(mm) {
      return mm === am
    }

    function Om(mm) {
      return [...mm.features]
    }
    const nm = 262144,
      gm = 256,
      Ym = 256;

    function cm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const xm = [];
      for (const [Qm, am] of Object.entries(mm)) {
        if ("string" !== typeof am) return `${Qm} isn't text.`;
        xm.push({
          path: Qm,
          source: am
        })
      }
      return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
          const xm = new Set;
          for (const {
              path: Qm
            }
            of mm) {
            const mm = Fm(Qm);
            if (null !== mm) return mm;
            if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
            xm.add(Qm)
          }
          return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
        }(xm) ?? xm
    }

    function Km(mm) {
      const xm = {};
      for (const Qm of mm) xm[Qm.path] = Qm.source;
      return xm
    }

    function ym(mm, xm) {
      return mm < xm ? -1 : mm > xm ? 1 : 0
    }

    function em(mm) {
      const xm = new TextEncoder;
      let Qm = 0;
      for (const {
          source: am
        }
        of mm) Qm += xm.encode(am).byteLength;
      return Qm
    }

    function Fm(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const bm = /^(.*)\[rot\[([1-4])$/;

    function Vm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const am = new Map;
      xm.forEach(((mm, xm) => {
        let {
          numAnimStates: Qm,
          animStartIdx: Xm
        } = mm;
        for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
      }));
      const Xm = Object.entries(mm),
        Om = new Map;
      for (const [Vm, Dm] of Xm) {
        const mm = bm.exec(Vm);
        "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
      }
      const nm = mm => {
          const xm = bm.exec(mm);
          return xm && Om.has(xm[1]) ? {
            root: xm[1],
            rotation: Number(xm[2]) - 1
          } : null
        },
        gm = new Set(Xm.map((mm => {
          let [xm] = mm;
          return nm(xm)?.root ?? xm
        }))),
        Ym = (mm, Qm) => {
          const am = mm.replace(/_?0$/, "");
          return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
        },
        cm = new Map;
      for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
      const Km = Xm.reduce(((mm, xm) => {
          let [, Qm] = xm;
          return Math.max(mm, Qm + 1)
        }), 0),
        ym = Array.from({
          length: Km
        }, ((mm, xm) => ({
          id: xm + 1,
          rotation: 0
        }))),
        em = new Map,
        Fm = new Map;
      for (const [bm, Vm] of Xm) {
        const mm = nm(bm),
          xm = am.get(Vm);
        if (void 0 !== xm) {
          const Qm = cm.get(xm);
          Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "frame"
          }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
            name: mm.root,
            texture: Qm,
            kind: "frame"
          });
          continue
        }
        const Qm = cm.get(Vm),
          Xm = mm?.root ?? bm;
        if (Qm !== Xm && Fm.set(Xm, {
            name: Xm,
            texture: Qm,
            kind: "frame"
          }), mm) {
          const xm = Om.get(mm.root);
          ym[Vm] = {
            id: xm,
            rotation: mm.rotation
          }, em.set(Qm, xm), Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "rotation"
          })
        } else em.set(Qm, Vm + 1)
      }
      for (const bm of em.keys()) Fm.delete(bm);
      for (const [bm, Vm] of Qm) {
        const mm = em.get(Vm);
        void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
      }
      return {
        named: [...em].sort(((mm, xm) => {
          let [Qm] = mm, [am] = xm;
          return Qm < am ? -1 : Qm > am ? 1 : 0
        })).map((mm => {
          let [xm, Qm] = mm;
          return {
            name: xm,
            id: Qm
          }
        })),
        aliases: [...Fm.values()],
        layers: ym
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);