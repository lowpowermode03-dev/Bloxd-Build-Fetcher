export const id = 161;
export const ids = [161, 166, 205];
export const modules = {
  8610: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      e: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1909),
      GZ = QZ(1509),
      pZ = QZ(116),
      yZ = QZ(6489),
      rZ = QZ(1395);

    function NZ() {
      return !(0, pZ.isMobile)()
    }

    function gZ(ZZ) {
      let {
        disabled: fZ,
        openFolderPicker: QZ,
        onFiles: pZ
      } = ZZ;
      const {
        t: gZ
      } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
      return (0, rZ.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rZ.jsx)("input", {
          ref: IZ,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ZZ) {
            const fZ = Array.from(ZZ.target.files);
            ZZ.target.value = "", pZ(fZ)
          }
        }), NZ() && (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: QZ,
          children: gZ("general:chooseFolder")
        }), (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: () => {
            (0, yZ.d)(IZ.current)
          },
          children: gZ("general:chooseZip")
        })]
      })
    }
  },
  10828: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => rZ
    });
    var aZ = QZ(1829),
      sZ = QZ(8596),
      GZ = QZ(1395);
    const pZ = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function yZ(ZZ) {
      let {
        diagnostics: fZ,
        more: QZ = 0,
        t: aZ
      } = ZZ;
      return (0, GZ.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [fZ.map(((ZZ, fZ) => {
          const QZ = (0, sZ.e)(ZZ),
            yZ = function(ZZ, fZ) {
              const QZ = (0, sZ.c)(null !== ZZ && void 0 !== ZZ ? ZZ : []);
              if (0 === QZ.length) return null;
              return QZ.map((ZZ => ZZ.map((ZZ => fZ(pZ[ZZ]))).join(", "))).join("; ")
            }(ZZ.variants, aZ);
          return (0, GZ.jsxs)("li", {
            children: [QZ && (0, GZ.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: QZ
            }), ZZ.message, yZ && (0, GZ.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: aZ("shaderPack:onlyIn", {
                variants: yZ
              })
            })]
          }, fZ)
        })), QZ > 0 && (0, GZ.jsx)("li", {
          children: aZ("shaderPack:moreErrors", {
            count: String(QZ)
          })
        })]
      })
    }

    function rZ(ZZ) {
      let {
        className: fZ,
        label: QZ,
        diagnostics: sZ,
        t: pZ
      } = ZZ;
      return 0 === sZ.length ? null : (0, GZ.jsxs)(GZ.Fragment, {
        children: [(0, GZ.jsxs)("div", {
          className: fZ,
          children: [(0, GZ.jsx)(aZ.d, {
            name: "triangle-exclamation"
          }), " ", pZ(QZ)]
        }), (0, GZ.jsx)(yZ, {
          diagnostics: sZ,
          t: pZ
        })]
      })
    }
  },
  10831: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => uZ,
      e: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(8552),
      yZ = QZ(1923),
      rZ = QZ(1829),
      NZ = QZ(1509),
      gZ = QZ(10837),
      IZ = QZ(6574),
      CZ = QZ(8596),
      KZ = QZ(8610),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        busy: fZ,
        disabled: QZ,
        onFiles: aZ,
        footer: sZ
      } = ZZ;
      const {
        t: gZ
      } = (0, NZ.J)(), {
        getRootProps: IZ,
        getInputProps: CZ,
        isDragActive: uZ,
        open: qZ
      } = (0, pZ.c)({
        onDrop: aZ,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: QZ
      });
      return (0, vZ.jsxs)("div", {
        ...IZ({
          className: GZ()("ShaderPackDropZone", {
            ActiveDrag: uZ,
            Disabled: QZ
          })
        }),
        children: [(0, vZ.jsx)("input", {
          ...CZ({
            webkitdirectory: "true"
          })
        }), (0, vZ.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [fZ && (0, vZ.jsx)(yZ.d, {}), !fZ && (0, vZ.jsxs)(vZ.Fragment, {
            children: [(0, vZ.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, vZ.jsx)(rZ.d, {
                name: "up-from-bracket"
              })
            }), (0, vZ.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: gZ((0, KZ.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, vZ.jsx)(KZ.c, {
              disabled: QZ,
              openFolderPicker: qZ,
              onFiles: aZ
            })]
          })]
        }), sZ && (0, vZ.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ZZ => {
            ZZ.preventDefault()
          },
          children: sZ
        })]
      })
    }

    function qZ(ZZ) {
      const {
        t: fZ
      } = (0, NZ.J)(), [QZ, sZ] = (0, aZ.useState)(!1), [GZ, pZ] = (0, aZ.useState)(null), yZ = (0, aZ.useRef)(!1);
      return {
        loading: QZ,
        error: GZ,
        setError: pZ,
        onFiles: async function(QZ) {
          if (!yZ.current) {
            yZ.current = !0, sZ(!0), pZ(null);
            try {
              await ZZ(await (0, gZ.e)(QZ))
            } catch (aZ) {
              aZ instanceof IZ.e ? pZ((0, CZ.h)(fZ, aZ.translationKey, aZ.params)) : (console.error("Failed to load the shader pack", aZ), pZ(fZ("shaderPack:unexpectedError")))
            } finally {
              yZ.current = !1, sZ(!1)
            }
          }
        }
      }
    }
  },
  8596: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => GZ
    });
    var aZ = QZ(8598);
    const sZ = [ZZ => ZZ.strict ? "strict" : "nonStrict", ZZ => ZZ.program];

    function GZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const aZ = {};
      for (const sZ in QZ) aZ[sZ] = `\0${sZ}\0`;
      return ZZ(fZ, aZ).replace(/\0(\w+)\0/g, ((ZZ, fZ) => QZ[fZ]))
    }

    function pZ(ZZ) {
      return null === ZZ.file ? null : ZZ.line > 0 ? `${ZZ.file}:${ZZ.line}` : ZZ.file
    }

    function yZ(ZZ) {
      const fZ = new Map(ZZ.map((ZZ => [rZ(ZZ).join("."), ZZ])));
      if (0 === fZ.size) return [];
      const QZ = gZ([...fZ.values()]);
      return 0 === QZ[0].length ? [] : QZ
    }

    function rZ(ZZ) {
      return sZ.map((fZ => fZ(ZZ)))
    }
    const NZ = sZ.map((ZZ => new Set(aZ.h.map(ZZ)).size));

    function gZ(ZZ) {
      const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
        QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
        aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
      if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
      let GZ = null;
      for (let pZ = 0; pZ < sZ.length; pZ++) {
        if (1 === fZ[pZ].size) continue;
        const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
        (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
      }
      return GZ
    }

    function IZ(ZZ, fZ) {
      const QZ = new Map;
      for (const sZ of ZZ) {
        var aZ;
        const ZZ = fZ(sZ);
        QZ.set(ZZ, [...null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [], sZ])
      }
      return [...QZ.values()]
    }
  },
  10899: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ
    });
    var aZ = QZ(74),
      sZ = QZ(10789),
      GZ = QZ(1509),
      pZ = QZ(10787),
      yZ = QZ(1395);
    const rZ = "\ue000",
      NZ = "\ue001",
      gZ = new RegExp(`([${rZ}${NZ}])`);

    function IZ(ZZ) {
      let {
        href: fZ,
        text: QZ
      } = ZZ;
      return (0, yZ.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: fZ,
        target: "_blank",
        rel: "noopener noreferrer",
        children: QZ
      })
    }

    function CZ(ZZ) {
      let {
        className: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)(), CZ = QZ("shaderPackListing:bloxdhubHelp", {
        site: rZ,
        docs: NZ
      }).split(gZ);
      return (0, yZ.jsx)("p", {
        className: fZ,
        children: CZ.map(((ZZ, fZ) => ZZ === rZ ? (0, yZ.jsx)(IZ, {
          href: sZ.h,
          text: sZ.b
        }, fZ) : ZZ === NZ ? (0, yZ.jsx)(IZ, {
          href: pZ.e,
          text: QZ("shaderPackListing:docsLinkText")
        }, fZ) : (0, yZ.jsx)(aZ.Fragment, {
          children: ZZ
        }, fZ)))
      })
    }
  },
  10819: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      ShaderPackPublishForm: () => nZ
    });
    var aZ = QZ(74),
      sZ = QZ(10789),
      GZ = QZ(736),
      pZ = QZ(8604),
      yZ = QZ(1829),
      rZ = QZ(1909),
      NZ = QZ(2253),
      gZ = QZ(1422),
      IZ = QZ(10828),
      CZ = QZ(10831),
      KZ = QZ(1957),
      vZ = QZ(1509),
      uZ = QZ(10843),
      qZ = QZ(10875),
      zZ = QZ(10787),
      hZ = QZ(10899),
      oZ = QZ(1395);

    function nZ(ZZ) {
      var fZ, QZ, IZ;
      let {
        existing: nZ,
        onPublished: cZ
      } = ZZ;
      const {
        t: bZ
      } = (0, vZ.J)(), {
        userContext: AZ,
        isUserContextUpdating: WZ
      } = (0, gZ.d)(), [SZ, LZ] = (0, aZ.useState)(null), [eZ, MZ] = (0, aZ.useState)(0), [XZ, dZ] = (0, aZ.useState)(null !== (fZ = null === nZ || void 0 === nZ ? void 0 : nZ.name) && void 0 !== fZ ? fZ : ""), EZ = (0, aZ.useRef)(XZ), tZ = (0, aZ.useRef)(""), iZ = ZZ => {
        EZ.current = ZZ, dZ(ZZ)
      }, [HZ, PZ] = (0, aZ.useState)(null !== (QZ = null === nZ || void 0 === nZ ? void 0 : nZ.description) && void 0 !== QZ ? QZ : ""), UZ = (0, aZ.useRef)(HZ), kZ = (0, aZ.useRef)(""), VZ = ZZ => {
        UZ.current = ZZ, PZ(ZZ)
      }, [DZ, YZ] = (0, aZ.useState)(!1), {
        loading: OZ,
        error: FZ,
        setError: TZ,
        onFiles: RZ
      } = (0, CZ.e)((async ZZ => {
        const fZ = await (0, uZ.loadPageShaderPackCompiler)();
        if (!fZ) return void TZ(bZ("shaderPack:compilerUnavailable"));
        const QZ = await (0, qZ.i)(fZ, ZZ.files);
        if (LZ({
            pack: ZZ,
            validation: QZ,
            sourceBytes: (0, pZ.z)(ZZ.files)
          }), !nZ) {
          var aZ;
          if ("" !== EZ.current.trim() && EZ.current !== tZ.current || (tZ.current = (0, sZ.X)(ZZ.manifest.name.trim(), sZ.D), iZ(tZ.current)), "" === UZ.current.trim() || UZ.current === kZ.current) kZ.current = (0, sZ.X)((null !== (aZ = ZZ.manifest.description) && void 0 !== aZ ? aZ : "").trim(), sZ.t), VZ(kZ.current);
          MZ((ZZ => ZZ + 1))
        }
      })), mZ = !WZ && !AZ.isLoggedIn() && !GZ.c.offlineMode, lZ = XZ.trim(), xZ = lZ.length < sZ.F, wZ = null !== SZ && !1 !== (null === (IZ = SZ.validation) || void 0 === IZ ? void 0 : IZ.ok) && !OZ && !xZ && !mZ && !WZ;
      return (0, oZ.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, oZ.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: nZ ? bZ("shaderPackListing:uploadIntro", {
            minutes: String(sZ.J / 6e4)
          }) : bZ("shaderPackListing:publishIntro")
        }), (0, oZ.jsx)(hZ.b, {
          className: "ShaderPackPublishIntro"
        }), mZ && (0, oZ.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: bZ("shaderPackListing:publishNeedsLogin")
        }), (0, oZ.jsx)(CZ.d, {
          busy: OZ,
          disabled: OZ || DZ,
          onFiles: ZZ => {
            LZ(null), RZ(ZZ)
          }
        }), SZ && (0, oZ.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, oZ.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: SZ.pack.manifest.name
          }), (0, oZ.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [bZ("shaderPackListing:sizeValue", {
              kilobytes: String((0, zZ.L)(SZ.sourceBytes))
            }), " \xb7", " ", bZ("shaderPackListing:filesValue", {
              files: String(SZ.pack.files.length)
            })]
          }), (0, oZ.jsx)(JZ, {
            picked: SZ
          })]
        }), !nZ && (0, oZ.jsxs)(oZ.Fragment, {
          children: [(0, oZ.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, oZ.jsx)("span", {
              children: bZ("general:name")
            }), (0, oZ.jsx)(NZ.e, {
              className: "ShaderPackPublishInput",
              defaultValue: XZ,
              maxLength: sZ.D,
              onValueChange: iZ
            }, eZ), SZ && xZ && (0, oZ.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: bZ("shaderPackListing:nameTooShort", {
                min: String(sZ.F)
              })
            })]
          }), (0, oZ.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, oZ.jsx)("span", {
              children: bZ("general:description")
            }), (0, oZ.jsx)(NZ.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: HZ,
              maxLength: sZ.t,
              onValueChange: VZ,
              useTextarea: !0
            }, eZ)]
          })]
        }), FZ && (0, oZ.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: FZ
        }), (0, oZ.jsxs)(rZ.k, {
          className: "ShaderPackPublishButton",
          disabled: !wZ,
          loading: DZ,
          onClick: () => {
            !async function() {
              var ZZ;
              if (!SZ) return;
              const {
                name: fZ,
                description: QZ
              } = null !== nZ && void 0 !== nZ ? nZ : {
                name: lZ,
                description: HZ.trim()
              }, aZ = {
                packId: null !== (ZZ = null === nZ || void 0 === nZ ? void 0 : nZ.packId) && void 0 !== ZZ ? ZZ : null,
                name: fZ,
                description: QZ,
                apiVersion: SZ.pack.manifest.apiVersion,
                files: (0, pZ.y)(SZ.pack.files),
                keepCircleShadows: !0 === SZ.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(aZ)).byteLength > 1024 * sZ.T) TZ(bZ("shaderPackListing:publishTooBig", {
                kilobytes: String(sZ.T)
              }));
              else {
                YZ(!0), TZ(null);
                try {
                  cZ(await KZ.c.publishShaderPack(AZ, aZ))
                } catch (GZ) {
                  console.error("Failed to publish the shader pack", GZ), TZ((0, zZ.x)(GZ, bZ, "shaderPackListing:publishFailed"))
                } finally {
                  YZ(!1)
                }
              }
            }()
          },
          children: [(0, oZ.jsx)(yZ.d, {
            name: "upload"
          }), " ", bZ(nZ ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function JZ(ZZ) {
      var fZ;
      let {
        picked: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, vZ.J)(), {
        validation: sZ
      } = QZ;
      if (null === sZ) return (0, oZ.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: aZ("shaderPackListing:publishUnchecked")
      });
      if (!sZ.ok) {
        const {
          forWarnings: ZZ,
          errors: fZ,
          warnings: QZ
        } = (0, qZ.d)(sZ);
        return (0, oZ.jsxs)(oZ.Fragment, {
          children: [(0, oZ.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, oZ.jsx)(yZ.d, {
              name: "triangle-exclamation"
            }), " ", aZ(ZZ ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, oZ.jsx)(IZ.d, {
            diagnostics: fZ,
            more: sZ.moreErrors,
            t: aZ
          }), (0, oZ.jsx)(IZ.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: QZ,
            t: aZ
          })]
        })
      }
      return (0, oZ.jsxs)(oZ.Fragment, {
        children: [(0, oZ.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, oZ.jsx)(yZ.d, {
            name: "circle-check"
          }), " ", aZ("shaderPackListing:publishReady")]
        }), (0, oZ.jsx)(IZ.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: sZ.offInStrict,
          t: aZ
        }), (0, oZ.jsx)(IZ.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (fZ = sZ.warnings) && void 0 !== fZ ? fZ : [],
          t: aZ
        })]
      })
    }
  },
  8598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.h,
      h: () => sZ,
      k: () => aZ.q
    });
    var aZ = QZ(8604);
    const sZ = [!1, !0].flatMap((ZZ => ["terrain", "liquid", "model", "sky"].map((fZ => ({
      strict: ZZ,
      program: fZ
    })))))
  },
  10859: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      shaderPackTextures: () => yZ
    });
    var aZ = QZ(8604);
    let sZ = null,
      GZ = null;

    function pZ() {
      return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: fZ,
          textureNameToIndex: QZ,
          textureAnimationData: GZ
        } = ZZ;
        return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
      })), GZ
    }

    function yZ() {
      if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sZ
    }
  },
  10875: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      e: () => KZ,
      i: () => IZ
    });
    var aZ = QZ(6268),
      sZ = QZ(10884),
      GZ = QZ(10893),
      pZ = QZ(10859),
      yZ = QZ(781);
    const rZ = 100,
      NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function gZ(ZZ) {
      var fZ;
      const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
        aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
      return aZ ? {
        forWarnings: aZ,
        errors: QZ,
        warnings: []
      } : {
        forWarnings: aZ,
        errors: ZZ.errors,
        warnings: QZ
      }
    }

    function IZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
      return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
    }
    async function CZ(ZZ, fZ, QZ, sZ) {
      if (fZ.errors.length > 0) return vZ(ZZ, fZ.errors, fZ);
      const GZ = await
      function(ZZ) {
        return (0, yZ.b)(ZZ, "validate the shader pack")
      }(sZ);
      if (!GZ) return null;
      if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
      const pZ = await async function(ZZ) {
        try {
          return await ZZ.requestDevice()
        } catch (fZ) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", fZ), null
        }
      }(GZ);
      if (!pZ) return null;
      let rZ = !1;
      pZ.lost.then((() => {
        rZ = !0
      }));
      try {
        const QZ = await Promise.all(fZ.validationModules.map((fZ => async function(ZZ, fZ, QZ) {
          fZ.pushErrorScope("validation");
          const aZ = fZ.createShaderModule({
              code: QZ.code
            }),
            sZ = fZ.popErrorScope(),
            {
              messages: GZ
            } = await aZ.getCompilationInfo(),
            pZ = GZ.filter((ZZ => "error" === ZZ.type)).map((fZ => ZZ.mapValidationMessage(QZ, fZ))),
            yZ = await sZ;
          yZ && 0 === pZ.length && pZ.push({
            file: null,
            line: 0,
            message: yZ.message,
            variants: [QZ.key]
          });
          return pZ
        }(ZZ, pZ, fZ))));
        return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
      } catch (NZ) {
        return console.error("Couldn't validate the shader pack on WebGPU.", NZ), null
      } finally {
        pZ.destroy()
      }
    }
    async function KZ(ZZ, fZ) {
      var QZ, aZ;
      let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
      if (!(0, GZ.shaderPackNeedsCheck)(ZZ, fZ) || (0, GZ.isOtherApiVersion)(ZZ) || null !== (QZ = ZZ.validation) && void 0 !== QZ && QZ.failedInGame) return ZZ;
      const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
      if (!NZ) return ZZ;
      const gZ = !1 === (null === (aZ = ZZ.validation) || void 0 === aZ ? void 0 : aZ.ok) && !ZZ.validation.fromRecheck,
        IZ = {
          ...ZZ,
          validation: gZ ? NZ : {
            ...NZ,
            fromRecheck: !0
          }
        };
      return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
    }

    function vZ(ZZ, fZ, QZ) {
      return {
        headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
        ok: 0 === fZ.length,
        errors: fZ.slice(0, rZ),
        moreErrors: Math.max(0, fZ.length - rZ),
        offInStrict: QZ.offInStrict,
        warnings: QZ.warnings
      }
    }
  },
  8604: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => aZ,
      l: () => uZ,
      m: () => IZ,
      q: () => sZ,
      s: () => GZ,
      v: () => NZ,
      y: () => gZ,
      z: () => CZ
    });
    const aZ = 5;

    function sZ(ZZ) {
      return ZZ === aZ
    }

    function GZ(ZZ) {
      return [...ZZ.features]
    }
    const pZ = 262144,
      yZ = 256,
      rZ = 256;

    function NZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return "The pack has no files.";
      const fZ = [];
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        if ("string" !== typeof aZ) return `${QZ} isn't text.`;
        fZ.push({
          path: QZ,
          source: aZ
        })
      }
      return fZ.sort(((ZZ, fZ) => IZ(ZZ.path, fZ.path))),
        function(ZZ) {
          if (0 === ZZ.length) return "The pack has no .wgsl files.";
          if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
          const fZ = new Set;
          for (const {
              path: QZ
            }
            of ZZ) {
            const ZZ = KZ(QZ);
            if (null !== ZZ) return ZZ;
            if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
            fZ.add(QZ)
          }
          return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
        }(fZ) ?? fZ
    }

    function gZ(ZZ) {
      const fZ = {};
      for (const QZ of ZZ) fZ[QZ.path] = QZ.source;
      return fZ
    }

    function IZ(ZZ, fZ) {
      return ZZ < fZ ? -1 : ZZ > fZ ? 1 : 0
    }

    function CZ(ZZ) {
      const fZ = new TextEncoder;
      let QZ = 0;
      for (const {
          source: aZ
        }
        of ZZ) QZ += fZ.encode(aZ).byteLength;
      return QZ
    }

    function KZ(ZZ) {
      if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
      if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
      if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
      return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
    }
    const vZ = /^(.*)\[rot\[([1-4])$/;

    function uZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const aZ = new Map;
      fZ.forEach(((ZZ, fZ) => {
        let {
          numAnimStates: QZ,
          animStartIdx: sZ
        } = ZZ;
        for (let GZ = 1; GZ < QZ; GZ++) aZ.set(sZ + GZ - 1, fZ)
      }));
      const sZ = Object.entries(ZZ),
        GZ = new Map;
      for (const [uZ, qZ] of sZ) {
        const ZZ = vZ.exec(uZ);
        "1" === ZZ?.[2] && GZ.set(ZZ[1], qZ + 1)
      }
      const pZ = ZZ => {
          const fZ = vZ.exec(ZZ);
          return fZ && GZ.has(fZ[1]) ? {
            root: fZ[1],
            rotation: Number(fZ[2]) - 1
          } : null
        },
        yZ = new Set(sZ.map((ZZ => {
          let [fZ] = ZZ;
          return pZ(fZ)?.root ?? fZ
        }))),
        rZ = (ZZ, QZ) => {
          const aZ = ZZ.replace(/_?0$/, "");
          return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
        },
        NZ = new Map;
      for (const [vZ, uZ] of sZ) NZ.set(uZ, rZ(pZ(vZ)?.root ?? vZ, uZ));
      const gZ = sZ.reduce(((ZZ, fZ) => {
          let [, QZ] = fZ;
          return Math.max(ZZ, QZ + 1)
        }), 0),
        IZ = Array.from({
          length: gZ
        }, ((ZZ, fZ) => ({
          id: fZ + 1,
          rotation: 0
        }))),
        CZ = new Map,
        KZ = new Map;
      for (const [vZ, uZ] of sZ) {
        const ZZ = pZ(vZ),
          fZ = aZ.get(uZ);
        if (void 0 !== fZ) {
          const QZ = NZ.get(fZ);
          KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "frame"
          }), ZZ && !KZ.has(ZZ.root) && KZ.set(ZZ.root, {
            name: ZZ.root,
            texture: QZ,
            kind: "frame"
          });
          continue
        }
        const QZ = NZ.get(uZ),
          sZ = ZZ?.root ?? vZ;
        if (QZ !== sZ && KZ.set(sZ, {
            name: sZ,
            texture: QZ,
            kind: "frame"
          }), ZZ) {
          const fZ = GZ.get(ZZ.root);
          IZ[uZ] = {
            id: fZ,
            rotation: ZZ.rotation
          }, CZ.set(QZ, fZ), KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "rotation"
          })
        } else CZ.set(QZ, uZ + 1)
      }
      for (const vZ of CZ.keys()) KZ.delete(vZ);
      for (const [vZ, uZ] of QZ) {
        const ZZ = CZ.get(uZ);
        void 0 === ZZ || CZ.has(vZ) || (CZ.set(vZ, ZZ), KZ.delete(vZ))
      }
      return {
        named: [...CZ].sort(((ZZ, fZ) => {
          let [QZ] = ZZ, [aZ] = fZ;
          return QZ < aZ ? -1 : QZ > aZ ? 1 : 0
        })).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            name: fZ,
            id: QZ
          }
        })),
        aliases: [...KZ.values()],
        layers: IZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);