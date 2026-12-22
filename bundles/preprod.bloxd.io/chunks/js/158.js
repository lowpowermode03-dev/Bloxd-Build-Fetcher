export const id = 158;
export const ids = [158, 163, 201];
export const modules = {
  8064: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      d: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1913),
      ck = Gk(1424),
      xk = Gk(110),
      Hk = Gk(6081),
      Jk = Gk(1322);

    function dk() {
      return !(0, xk.isMobile)()
    }

    function Zk(kk) {
      let {
        disabled: mk,
        openFolderPicker: Gk,
        onFiles: xk
      } = kk;
      const {
        t: Zk
      } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
      return (0, Jk.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Jk.jsx)("input", {
          ref: jk,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const mk = Array.from(kk.target.files);
            kk.target.value = "", xk(mk)
          }
        }), dk() && (0, Jk.jsx)(hk.d, {
          disabled: mk,
          onClick: Gk,
          children: Zk("general:chooseFolder")
        }), (0, Jk.jsx)(hk.d, {
          disabled: mk,
          onClick: () => {
            (0, Hk.f)(jk.current)
          },
          children: Zk("general:chooseZip")
        })]
      })
    }
  },
  10334: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      c: () => Jk
    });
    var Qk = Gk(1807),
      hk = Gk(8048),
      ck = Gk(1322);
    const xk = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Hk(kk) {
      let {
        diagnostics: mk,
        more: Gk = 0,
        t: Qk
      } = kk;
      return (0, ck.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [mk.map(((kk, mk) => {
          const Gk = (0, hk.e)(kk),
            Hk = function(kk, mk) {
              const Gk = (0, hk.c)(null !== kk && void 0 !== kk ? kk : []);
              if (0 === Gk.length) return null;
              return Gk.map((kk => kk.map((kk => mk(xk[kk]))).join(", "))).join("; ")
            }(kk.variants, Qk);
          return (0, ck.jsxs)("li", {
            children: [Gk && (0, ck.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Gk
            }), kk.message, Hk && (0, ck.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Qk("shaderPack:onlyIn", {
                variants: Hk
              })
            })]
          }, mk)
        })), Gk > 0 && (0, ck.jsx)("li", {
          children: Qk("shaderPack:moreErrors", {
            count: String(Gk)
          })
        })]
      })
    }

    function Jk(kk) {
      let {
        className: mk,
        label: Gk,
        diagnostics: hk,
        t: xk
      } = kk;
      return 0 === hk.length ? null : (0, ck.jsxs)(ck.Fragment, {
        children: [(0, ck.jsxs)("div", {
          className: mk,
          children: [(0, ck.jsx)(Qk.c, {
            name: "triangle-exclamation"
          }), " ", xk(Gk)]
        }), (0, ck.jsx)(Hk, {
          diagnostics: hk,
          t: xk
        })]
      })
    }
  },
  10337: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      c: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(7991),
      Hk = Gk(1922),
      Jk = Gk(1807),
      dk = Gk(1424),
      Zk = Gk(10343),
      jk = Gk(6154),
      Mk = Gk(8048),
      nk = Gk(8064),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        busy: mk,
        disabled: Gk,
        onFiles: Qk,
        footer: hk
      } = kk;
      const {
        t: Zk
      } = (0, dk.F)(), {
        getRootProps: jk,
        getInputProps: Mk,
        isDragActive: Xk,
        open: Uk
      } = (0, xk.d)({
        onDrop: Qk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Gk
      });
      return (0, ek.jsxs)("div", {
        ...jk({
          className: ck()("ShaderPackDropZone", {
            ActiveDrag: Xk,
            Disabled: Gk
          })
        }),
        children: [(0, ek.jsx)("input", {
          ...Mk({
            webkitdirectory: "true"
          })
        }), (0, ek.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [mk && (0, ek.jsx)(Hk.b, {}), !mk && (0, ek.jsxs)(ek.Fragment, {
            children: [(0, ek.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, ek.jsx)(Jk.c, {
                name: "up-from-bracket"
              })
            }), (0, ek.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Zk((0, nk.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, ek.jsx)(nk.b, {
              disabled: Gk,
              openFolderPicker: Uk,
              onFiles: Qk
            })]
          })]
        }), hk && (0, ek.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: kk => {
            kk.preventDefault()
          },
          children: hk
        })]
      })
    }

    function Uk(kk) {
      const {
        t: mk
      } = (0, dk.F)(), [Gk, hk] = (0, Qk.useState)(!1), [ck, xk] = (0, Qk.useState)(null), Hk = (0, Qk.useRef)(!1);
      return {
        loading: Gk,
        error: ck,
        setError: xk,
        onFiles: async function(Gk) {
          if (!Hk.current) {
            Hk.current = !0, hk(!0), xk(null);
            try {
              await kk(await (0, Zk.e)(Gk))
            } catch (Qk) {
              Qk instanceof jk.d ? xk((0, Mk.i)(mk, Qk.translationKey, Qk.params)) : (console.error("Failed to load the shader pack", Qk), xk(mk("shaderPack:unexpectedError")))
            } finally {
              Hk.current = !1, hk(!1)
            }
          }
        }
      }
    }
  },
  8048: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      e: () => xk,
      i: () => ck
    });
    var Qk = Gk(8050);
    const hk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function ck(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Qk = {};
      for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
      return kk(mk, Qk).replace(/\0(\w+)\0/g, ((kk, mk) => Gk[mk]))
    }

    function xk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function Hk(kk) {
      const mk = new Map(kk.map((kk => [Jk(kk).join("."), kk])));
      if (0 === mk.size) return [];
      const Gk = Zk([...mk.values()]);
      return 0 === Gk[0].length ? [] : Gk
    }

    function Jk(kk) {
      return hk.map((mk => mk(kk)))
    }
    const dk = hk.map((kk => new Set(Qk.f.map(kk)).size));

    function Zk(kk) {
      const mk = hk.map((mk => new Set(kk.map(mk)))),
        Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
        Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
      if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
      let ck = null;
      for (let xk = 0; xk < hk.length; xk++) {
        if (1 === mk[xk].size) continue;
        const Gk = jk(kk, hk[xk]).flatMap(Zk);
        (null === ck || Gk.length < ck.length) && (ck = Gk)
      }
      return ck
    }

    function jk(kk, mk) {
      const Gk = new Map;
      for (const hk of kk) {
        var Qk;
        const kk = mk(hk);
        Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
      }
      return [...Gk.values()]
    }
  },
  10393: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(7872),
      ck = Gk(1424),
      xk = Gk(7863),
      Hk = Gk(1322);
    const Jk = "\ue000",
      dk = "\ue001",
      Zk = new RegExp(`([${Jk}${dk}])`);

    function jk(kk) {
      let {
        href: mk,
        text: Gk
      } = kk;
      return (0, Hk.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: mk,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Gk
      })
    }

    function Mk(kk) {
      let {
        className: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)(), Mk = Gk("shaderPackListing:bloxdhubHelp", {
        site: Jk,
        docs: dk
      }).split(Zk);
      return (0, Hk.jsx)("p", {
        className: mk,
        children: Mk.map(((kk, mk) => kk === Jk ? (0, Hk.jsx)(jk, {
          href: hk.h,
          text: hk.e
        }, mk) : kk === dk ? (0, Hk.jsx)(jk, {
          href: xk.d,
          text: Gk("shaderPackListing:docsLinkText")
        }, mk) : (0, Hk.jsx)(Qk.Fragment, {
          children: kk
        }, mk)))
      })
    }
  },
  10326: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      ShaderPackPublishForm: () => qk
    });
    var Qk = Gk(68),
      hk = Gk(7872),
      ck = Gk(420),
      xk = Gk(8058),
      Hk = Gk(1807),
      Jk = Gk(1913),
      dk = Gk(2214),
      Zk = Gk(1355),
      jk = Gk(10334),
      Mk = Gk(10337),
      nk = Gk(1958),
      ek = Gk(1424),
      Xk = Gk(10349),
      Uk = Gk(10378),
      gk = Gk(7863),
      lk = Gk(10393),
      pk = Gk(1322);

    function qk(kk) {
      var mk, Gk, jk;
      let {
        existing: qk,
        onPublished: Rk
      } = kk;
      const {
        t: Pk
      } = (0, ek.F)(), {
        userContext: Lk,
        isUserContextUpdating: ik
      } = (0, Zk.b)(), [Ik, Tk] = (0, Qk.useState)(null), [vk, Sk] = (0, Qk.useState)(0), [uk, Dk] = (0, Qk.useState)(null !== (mk = null === qk || void 0 === qk ? void 0 : qk.name) && void 0 !== mk ? mk : ""), ak = (0, Qk.useRef)(uk), wk = (0, Qk.useRef)(""), Ek = kk => {
        ak.current = kk, Dk(kk)
      }, [Yk, Ok] = (0, Qk.useState)(null !== (Gk = null === qk || void 0 === qk ? void 0 : qk.description) && void 0 !== Gk ? Gk : ""), Kk = (0, Qk.useRef)(Yk), bk = (0, Qk.useRef)(""), tk = kk => {
        Kk.current = kk, Ok(kk)
      }, [Bk, Nk] = (0, Qk.useState)(!1), {
        loading: Wk,
        error: Vk,
        setError: zk,
        onFiles: Ak
      } = (0, Mk.c)((async kk => {
        const mk = await (0, Xk.loadPageShaderPackCompiler)();
        if (!mk) return void zk(Pk("shaderPack:compilerUnavailable"));
        const Gk = await (0, Uk.i)(mk, kk.files);
        if (Tk({
            pack: kk,
            validation: Gk,
            sourceBytes: (0, xk.z)(kk.files)
          }), !qk) {
          var Qk;
          if ("" !== ak.current.trim() && ak.current !== wk.current || (wk.current = (0, hk._)(kk.manifest.name.trim(), hk.K), Ek(wk.current)), "" === Kk.current.trim() || Kk.current === bk.current) bk.current = (0, hk._)((null !== (Qk = kk.manifest.description) && void 0 !== Qk ? Qk : "").trim(), hk.w), tk(bk.current);
          Sk((kk => kk + 1))
        }
      })), yk = !ik && !Lk.isLoggedIn() && !ck.e.offlineMode, Fk = uk.trim(), fk = Fk.length < hk.O, rk = null !== Ik && !1 !== (null === (jk = Ik.validation) || void 0 === jk ? void 0 : jk.ok) && !Wk && !fk && !yk && !ik;
      return (0, pk.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, pk.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: qk ? Pk("shaderPackListing:uploadIntro", {
            minutes: String(hk.S / 6e4)
          }) : Pk("shaderPackListing:publishIntro")
        }), (0, pk.jsx)(lk.c, {
          className: "ShaderPackPublishIntro"
        }), yk && (0, pk.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Pk("shaderPackListing:publishNeedsLogin")
        }), (0, pk.jsx)(Mk.b, {
          busy: Wk,
          disabled: Wk || Bk,
          onFiles: kk => {
            Tk(null), Ak(kk)
          }
        }), Ik && (0, pk.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, pk.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Ik.pack.manifest.name
          }), (0, pk.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Pk("shaderPackListing:sizeValue", {
              kilobytes: String((0, gk.S)(Ik.sourceBytes))
            }), " \xb7", " ", Pk("shaderPackListing:filesValue", {
              files: String(Ik.pack.files.length)
            })]
          }), (0, pk.jsx)(Ck, {
            picked: Ik
          })]
        }), !qk && (0, pk.jsxs)(pk.Fragment, {
          children: [(0, pk.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, pk.jsx)("span", {
              children: Pk("general:name")
            }), (0, pk.jsx)(dk.d, {
              className: "ShaderPackPublishInput",
              defaultValue: uk,
              maxLength: hk.K,
              onValueChange: Ek
            }, vk), Ik && fk && (0, pk.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Pk("shaderPackListing:nameTooShort", {
                min: String(hk.O)
              })
            })]
          }), (0, pk.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, pk.jsx)("span", {
              children: Pk("general:description")
            }), (0, pk.jsx)(dk.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Yk,
              maxLength: hk.w,
              onValueChange: tk,
              useTextarea: !0
            }, vk)]
          })]
        }), Vk && (0, pk.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Vk
        }), (0, pk.jsxs)(Jk.k, {
          className: "ShaderPackPublishButton",
          disabled: !rk,
          loading: Bk,
          onClick: () => {
            !async function() {
              var kk;
              if (!Ik) return;
              const {
                name: mk,
                description: Gk
              } = null !== qk && void 0 !== qk ? qk : {
                name: Fk,
                description: Yk.trim()
              }, Qk = {
                packId: null !== (kk = null === qk || void 0 === qk ? void 0 : qk.packId) && void 0 !== kk ? kk : null,
                name: mk,
                description: Gk,
                apiVersion: Ik.pack.manifest.apiVersion,
                files: (0, xk.x)(Ik.pack.files),
                keepCircleShadows: !0 === Ik.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Qk)).byteLength > 1024 * hk.Y) zk(Pk("shaderPackListing:publishTooBig", {
                kilobytes: String(hk.Y)
              }));
              else {
                Nk(!0), zk(null);
                try {
                  Rk(await nk.b.publishShaderPack(Lk, Qk))
                } catch (ck) {
                  console.error("Failed to publish the shader pack", ck), zk((0, gk.x)(ck, Pk, "shaderPackListing:publishFailed"))
                } finally {
                  Nk(!1)
                }
              }
            }()
          },
          children: [(0, pk.jsx)(Hk.c, {
            name: "upload"
          }), " ", Pk(qk ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Ck(kk) {
      var mk;
      let {
        picked: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ek.F)(), {
        validation: hk
      } = Gk;
      if (null === hk) return (0, pk.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: Qk("shaderPackListing:publishUnchecked")
      });
      if (!hk.ok) {
        const {
          forWarnings: kk,
          errors: mk,
          warnings: Gk
        } = (0, Uk.c)(hk);
        return (0, pk.jsxs)(pk.Fragment, {
          children: [(0, pk.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, pk.jsx)(Hk.c, {
              name: "triangle-exclamation"
            }), " ", Qk(kk ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, pk.jsx)(jk.b, {
            diagnostics: mk,
            more: hk.moreErrors,
            t: Qk
          }), (0, pk.jsx)(jk.c, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: Gk,
            t: Qk
          })]
        })
      }
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, pk.jsx)(Hk.c, {
            name: "circle-check"
          }), " ", Qk("shaderPackListing:publishReady")]
        }), (0, pk.jsx)(jk.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: hk.offInStrict,
          t: Qk
        }), (0, pk.jsx)(jk.c, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (mk = hk.warnings) && void 0 !== mk ? mk : [],
          t: Qk
        })]
      })
    }
  },
  8050: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk.h,
      f: () => hk,
      i: () => Qk.o
    });
    var Qk = Gk(8058);
    const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
      strict: kk,
      program: mk
    })))))
  },
  10371: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      shaderPackTextures: () => Hk
    });
    var Qk = Gk(8058);
    let hk = null,
      ck = null;

    function xk() {
      return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: mk,
          textureNameToIndex: Gk,
          textureAnimationData: ck
        } = kk;
        return hk ??= (0, Qk.i)(Gk, ck, mk), hk
      })), ck
    }

    function Hk() {
      if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return hk
    }
  },
  10378: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => nk,
      i: () => jk
    });
    var Qk = Gk(5878),
      hk = Gk(10381),
      ck = Gk(10383),
      xk = Gk(10371),
      Hk = Gk(787);
    const Jk = 100,
      dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
        Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
      return Qk ? {
        forWarnings: Qk,
        errors: Gk,
        warnings: []
      } : {
        forWarnings: Qk,
        errors: kk.errors,
        warnings: Gk
      }
    }

    function jk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
      return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
    }
    async function Mk(kk, mk, Gk, hk) {
      if (mk.errors.length > 0) return ek(kk, mk.errors, mk);
      const ck = await
      function(kk) {
        return (0, Hk.c)(kk, "validate the shader pack")
      }(hk);
      if (!ck) return null;
      if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
      const xk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (mk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mk), null
        }
      }(ck);
      if (!xk) return null;
      let Jk = !1;
      xk.lost.then((() => {
        Jk = !0
      }));
      try {
        const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
          mk.pushErrorScope("validation");
          const Qk = mk.createShaderModule({
              code: Gk.code
            }),
            hk = mk.popErrorScope(),
            {
              messages: ck
            } = await Qk.getCompilationInfo(),
            xk = ck.filter((kk => "error" === kk.type)).map((mk => kk.mapValidationMessage(Gk, mk))),
            Hk = await hk;
          Hk && 0 === xk.length && xk.push({
            file: null,
            line: 0,
            message: Hk.message,
            variants: [Gk.key]
          });
          return xk
        }(kk, xk, mk))));
        return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
      } catch (dk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", dk), null
      } finally {
        xk.destroy()
      }
    }
    async function nk(kk, mk) {
      var Gk, Qk;
      let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
      if (!(0, ck.shaderPackNeedsCheck)(kk, mk) || (0, ck.isOtherApiVersion)(kk) || null !== (Gk = kk.validation) && void 0 !== Gk && Gk.failedInGame) return kk;
      const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
      if (!dk) return kk;
      const Zk = !1 === (null === (Qk = kk.validation) || void 0 === Qk ? void 0 : Qk.ok) && !kk.validation.fromRecheck,
        jk = {
          ...kk,
          validation: Zk ? dk : {
            ...dk,
            fromRecheck: !0
          }
        };
      return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
    }

    function ek(kk, mk, Gk) {
      return {
        headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
        ok: 0 === mk.length,
        errors: mk.slice(0, Jk),
        moreErrors: Math.max(0, mk.length - Jk),
        offInStrict: Gk.offInStrict,
        warnings: Gk.warnings
      }
    }
  },
  8058: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      h: () => Qk,
      i: () => Xk,
      m: () => jk,
      o: () => hk,
      s: () => ck,
      v: () => dk,
      x: () => Zk,
      z: () => Mk
    });
    const Qk = 5;

    function hk(kk) {
      return kk === Qk
    }

    function ck(kk) {
      return [...kk.features]
    }
    const xk = 262144,
      Hk = 256,
      Jk = 256;

    function dk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const mk = [];
      for (const [Gk, Qk] of Object.entries(kk)) {
        if ("string" !== typeof Qk) return `${Gk} isn't text.`;
        mk.push({
          path: Gk,
          source: Qk
        })
      }
      return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
          const mk = new Set;
          for (const {
              path: Gk
            }
            of kk) {
            const kk = nk(Gk);
            if (null !== kk) return kk;
            if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
            mk.add(Gk)
          }
          return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
        }(mk) ?? mk
    }

    function Zk(kk) {
      const mk = {};
      for (const Gk of kk) mk[Gk.path] = Gk.source;
      return mk
    }

    function jk(kk, mk) {
      return kk < mk ? -1 : kk > mk ? 1 : 0
    }

    function Mk(kk) {
      const mk = new TextEncoder;
      let Gk = 0;
      for (const {
          source: Qk
        }
        of kk) Gk += mk.encode(Qk).byteLength;
      return Gk
    }

    function nk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const ek = /^(.*)\[rot\[([1-4])$/;

    function Xk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Qk = new Map;
      mk.forEach(((kk, mk) => {
        let {
          numAnimStates: Gk,
          animStartIdx: hk
        } = kk;
        for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
      }));
      const hk = Object.entries(kk),
        ck = new Map;
      for (const [Xk, Uk] of hk) {
        const kk = ek.exec(Xk);
        "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
      }
      const xk = kk => {
          const mk = ek.exec(kk);
          return mk && ck.has(mk[1]) ? {
            root: mk[1],
            rotation: Number(mk[2]) - 1
          } : null
        },
        Hk = new Set(hk.map((kk => {
          let [mk] = kk;
          return xk(mk)?.root ?? mk
        }))),
        Jk = (kk, Gk) => {
          const Qk = kk.replace(/_?0$/, "");
          return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
        },
        dk = new Map;
      for (const [ek, Xk] of hk) dk.set(Xk, Jk(xk(ek)?.root ?? ek, Xk));
      const Zk = hk.reduce(((kk, mk) => {
          let [, Gk] = mk;
          return Math.max(kk, Gk + 1)
        }), 0),
        jk = Array.from({
          length: Zk
        }, ((kk, mk) => ({
          id: mk + 1,
          rotation: 0
        }))),
        Mk = new Map,
        nk = new Map;
      for (const [ek, Xk] of hk) {
        const kk = xk(ek),
          mk = Qk.get(Xk);
        if (void 0 !== mk) {
          const Gk = dk.get(mk);
          nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "frame"
          }), kk && !nk.has(kk.root) && nk.set(kk.root, {
            name: kk.root,
            texture: Gk,
            kind: "frame"
          });
          continue
        }
        const Gk = dk.get(Xk),
          hk = kk?.root ?? ek;
        if (Gk !== hk && nk.set(hk, {
            name: hk,
            texture: Gk,
            kind: "frame"
          }), kk) {
          const mk = ck.get(kk.root);
          jk[Xk] = {
            id: mk,
            rotation: kk.rotation
          }, Mk.set(Gk, mk), nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "rotation"
          })
        } else Mk.set(Gk, Xk + 1)
      }
      for (const ek of Mk.keys()) nk.delete(ek);
      for (const [ek, Xk] of Gk) {
        const kk = Mk.get(Xk);
        void 0 === kk || Mk.has(ek) || (Mk.set(ek, kk), nk.delete(ek))
      }
      return {
        named: [...Mk].sort(((kk, mk) => {
          let [Gk] = kk, [Qk] = mk;
          return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
        })).map((kk => {
          let [mk, Gk] = kk;
          return {
            name: mk,
            id: Gk
          }
        })),
        aliases: [...nk.values()],
        layers: jk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);