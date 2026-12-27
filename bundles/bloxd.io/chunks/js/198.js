export const id = 198;
export const ids = [198, 205];
export const modules = {
  45135: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      ShaderPackCategory: () => If
    });
    var aZ = QZ(74),
      sZ = QZ(1909),
      GZ = QZ(1509),
      pZ = QZ(116),
      yZ = QZ(10843),
      rZ = QZ(1018),
      NZ = QZ(6251),
      gZ = QZ(10893),
      IZ = QZ(10875),
      CZ = QZ(10897),
      KZ = QZ(10884),
      vZ = QZ(6233),
      uZ = QZ(6261),
      qZ = QZ(7761),
      zZ = QZ(10899),
      hZ = QZ(10927),
      oZ = QZ(5467),
      nZ = QZ(8596),
      JZ = QZ(6246),
      cZ = QZ(6268);
    const bZ = ["none", ...KZ.SHADER_PACK_PRESETS, "custom"];

    function AZ(ZZ, fZ) {
      return null === ZZ && fZ ? "low" : function(ZZ) {
        return null === ZZ ? "none" : (0, KZ.isShaderPackPreset)(ZZ.preset) ? ZZ.preset : "custom"
      }(ZZ)
    }

    function WZ(ZZ, fZ, QZ) {
      return "low" === ZZ && cZ.d && (QZ || null !== fZ && (0, cZ.j)(fZ))
    }

    function SZ(ZZ, fZ) {
      return ZZ ? "checking" : !1 === fZ ? "noWebGpu" : "unchecked"
    }

    function LZ(ZZ, fZ) {
      const QZ = (0, gZ.storedPackOutcome)(ZZ, fZ);
      return "none" !== QZ.kind || "noCompiler" === QZ.reason || "presetOff" === QZ.reason && null !== ZZ && null !== fZ && (0, gZ.shaderPackNeedsCheck)(ZZ, fZ)
    }
    var eZ = QZ(1395);
    const MZ = {
      none: {
        title: "shaderPack:choiceNone",
        subtitle: "shaderPack:noneSubtitle"
      },
      low: {
        title: "shaderPack:choiceLow",
        subtitle: "shaderPack:lowSubtitle"
      },
      high: {
        title: "shaderPack:choiceHigh",
        subtitle: "shaderPack:highSubtitle"
      },
      ultra: {
        title: "shaderPack:choiceUltra",
        subtitle: "shaderPack:ultraSubtitle"
      },
      custom: {
        title: "shaderPack:choiceCustom",
        subtitle: "shaderPack:customSubtitle"
      }
    };

    function XZ(ZZ) {
      let {
        value: fZ,
        onChange: QZ,
        busy: aZ,
        presetsDisabled: sZ,
        lowOffered: GZ = !1,
        onlyNone: pZ,
        ownPackName: yZ,
        t: rZ
      } = ZZ;
      const NZ = bZ.map((ZZ => {
        const fZ = MZ[ZZ];
        return {
          value: ZZ,
          label: (0, eZ.jsxs)(eZ.Fragment, {
            children: [(0, eZ.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: rZ(fZ.title)
            }), (0, eZ.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ZZ && null !== yZ ? (0, nZ.h)(rZ, "shaderPack:customSubtitlePack", {
                name: yZ
              }) : rZ(fZ.subtitle)
            })]
          }),
          disabled: aZ || pZ && "none" !== ZZ || (0, KZ.isShaderPackPreset)(ZZ) && sZ && !("low" === ZZ && GZ)
        }
      }));
      return (0, eZ.jsx)(oZ.d, {
        className: "ShaderPackChoices",
        options: NZ,
        value: fZ,
        onChange: QZ,
        ariaLabel: rZ("settingsMenu:shaderPack")
      })
    }
    var dZ = QZ(10831),
      EZ = QZ(1979),
      tZ = QZ(1970),
      iZ = QZ(20),
      HZ = QZ(2637),
      PZ = QZ(2126),
      UZ = QZ(1364),
      kZ = QZ(1381),
      VZ = QZ(128),
      DZ = QZ(10690);

    function YZ() {
      const {
        gameState: ZZ
      } = (0, iZ.p)(["gameState"]);
      return "landingPage" === ZZ || "studio" === ZZ ? "inPlace" : pZ.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function OZ() {
      const {
        pathname: ZZ,
        search: fZ
      } = (0, EZ.y)();
      return function() {
        let {
          returnPath: QZ = `${ZZ}${fZ}`,
          leavesGame: aZ = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, qZ.b)(QZ, !aZ && (0, kZ.o)(UZ.f.stack())), (0, PZ.g)()
      }
    }

    function FZ(ZZ) {
      const fZ = OZ(),
        QZ = (0, tZ.useNavigatePreserveSearch)(),
        sZ = (0, aZ.useRef)(!1);
      return aZ => {
        if ("newTab" !== ZZ) return "inPlace" === ZZ ? (fZ(), void QZ(aZ)) : void(sZ.current || (sZ.current = !0, async function() {
          const ZZ = "shaderPackListing:leaveGameToBrowse";
          return HZ.gameBridge.latest("connectedGame").replay ? (0, DZ.d)(ZZ) : (0, DZ.h)(ZZ)
        }().then((ZZ => {
          ZZ && (fZ({
            returnPath: "/",
            leavesGame: !0
          }), QZ(aZ))
        })).finally((() => {
          sZ.current = !1
        }))));
        window.open(VZ.currentUrl.mergeSearchParamsInto(aZ), "_blank", "noopener")
      }
    }

    function TZ(ZZ) {
      let {
        to: fZ,
        className: QZ,
        children: aZ
      } = ZZ;
      const sZ = YZ(),
        GZ = OZ(),
        pZ = FZ(sZ);
      return "leaveGame" === sZ ? (0, eZ.jsx)("a", {
        className: QZ,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          pZ(fZ)
        },
        onKeyDown: ZZ => {
          "Enter" === ZZ.key && ZZ.target === ZZ.currentTarget && (ZZ.preventDefault(), pZ(fZ))
        },
        children: aZ
      }) : (0, eZ.jsx)(tZ.LinkPreserveSearch, {
        to: fZ,
        className: QZ,
        target: "newTab" === sZ ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === sZ && GZ()
        },
        children: aZ
      })
    }
    var RZ = QZ(1360),
      mZ = QZ.n(RZ),
      lZ = QZ(8598),
      xZ = QZ(1829),
      wZ = QZ(10828);
    const jZ = {
        ready: "shaderPack:statusReady",
        readyAfterReload: "shaderPack:statusReadyAfterReload",
        noWebGpu: "shaderPack:statusNoWebGpu",
        offNoWebGpu: "shaderPack:statusOffNoWebGpu",
        failed: "shaderPack:statusFailed",
        failedRecheck: "shaderPack:statusFailedRecheck",
        wrongApiVersion: "shaderPack:statusWrongApiVersion",
        checking: "shaderPack:statusChecking",
        unchecked: "shaderPack:statusUnchecked",
        noCompiler: "shaderPack:statusNoCompiler"
      },
      BZ = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Zf(ZZ, fZ, QZ) {
      const aZ = void 0 !== fZ.preset ? BZ[ZZ] : void 0;
      return void 0 !== aZ ? aZ : "failed" === ZZ && QZ ? "shaderPack:notThisBrowser" : "failedRecheck" === ZZ && fZ.listing ? "shaderPack:statusFailedRecheckListed" : jZ[ZZ]
    }

    function ff(ZZ) {
      var fZ, QZ;
      let {
        stored: aZ,
        checking: sZ,
        webGpuUsable: GZ,
        changePending: pZ,
        compiler: yZ,
        t: rZ
      } = ZZ;
      const NZ = function(ZZ, fZ, QZ, aZ, sZ) {
          const GZ = (0, gZ.storedPackOutcome)(ZZ, sZ);
          return "none" === GZ.kind ? "noCompiler" === GZ.reason ? fZ ? "checking" : "noCompiler" : "presetOff" === GZ.reason ? (0, gZ.shaderPackNeedsCheck)(ZZ, sZ) ? SZ(fZ, QZ) : "failedRecheck" : "otherApiVersion" === GZ.reason ? "wrongApiVersion" : "failed" : (0, JZ.q)() ? "harnessBuild" : "blocked" === GZ.kind ? (0, gZ.shaderPackNeedsCheck)(ZZ, sZ) ? SZ(fZ, QZ) : "failedRecheck" : !1 !== QZ || cZ.d && (0, cZ.j)(ZZ) ? aZ ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(aZ, sZ, GZ, pZ, yZ),
        CZ = "failed" === NZ || "failedRecheck" === NZ,
        KZ = CZ || "wrongApiVersion" === NZ || "noCompiler" === NZ,
        vZ = "ready" === NZ || "readyAfterReload" === NZ,
        uZ = vZ ? aZ.validation.offInStrict : [],
        qZ = CZ ? (0, IZ.d)(aZ.validation) : null,
        zZ = null !== (fZ = null === qZ || void 0 === qZ ? void 0 : qZ.warnings) && void 0 !== fZ ? fZ : vZ && null !== (QZ = aZ.validation.warnings) && void 0 !== QZ ? QZ : [];
      return (0, eZ.jsxs)(eZ.Fragment, {
        children: [(0, eZ.jsxs)("div", {
          className: mZ()("ShaderPackStatus", {
            Ready: "ready" === NZ,
            Failed: KZ
          }),
          children: ["ready" === NZ && (0, eZ.jsx)(xZ.d, {
            name: "circle-check"
          }), KZ && (0, eZ.jsx)(xZ.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === NZ ? (0, JZ.e)() : rZ(Zf(NZ, aZ, !0 === (null === qZ || void 0 === qZ ? void 0 : qZ.forWarnings)), {
            packVersion: String(aZ.manifest.apiVersion),
            version: String(lZ.e)
          })]
        }), qZ && (0, eZ.jsx)(wZ.d, {
          diagnostics: qZ.errors,
          more: aZ.validation.moreErrors,
          t: rZ
        }), (0, eZ.jsx)(wZ.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: uZ,
          t: rZ
        }), (0, eZ.jsx)(wZ.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: zZ,
          t: rZ
        })]
      })
    }

    function Qf(ZZ) {
      let {
        webGpuUsable: fZ,
        changePending: QZ,
        t: aZ
      } = ZZ;
      const sZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== ZZ || cZ.d ? fZ ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(fZ, QZ);
      return (0, eZ.jsxs)("div", {
        className: mZ()("ShaderPackStatus", {
          Ready: "ready" === sZ
        }),
        children: ["ready" === sZ && (0, eZ.jsx)(xZ.d, {
          name: "circle-check"
        }), aZ(jZ[sZ])]
      })
    }
    var af = QZ(1937),
      sf = QZ(1084),
      Gf = QZ(10787);

    function pf(ZZ) {
      let {
        pack: fZ,
        keptAside: QZ,
        removeDisabled: aZ,
        Zk: GZ,
        paused: pZ,
        t: yZ,
        ...rZ
      } = ZZ;
      const {
        name: NZ,
        author: gZ,
        description: IZ
      } = fZ.manifest;
      return (0, eZ.jsxs)("div", {
        className: mZ()("SettingBox ShaderPackSummary", {
          KeptAside: QZ
        }),
        children: [(0, eZ.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, eZ.jsxs)("div", {
            children: [(0, eZ.jsx)("div", {
              className: "ShaderPackName",
              children: NZ
            }), gZ && (0, eZ.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, nZ.h)(yZ, "shaderPack:byAuthor", {
                author: gZ
              })
            }), IZ && (0, eZ.jsx)("div", {
              className: "ShaderPackDescription",
              children: IZ
            }), fZ.listing && (0, eZ.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, eZ.jsx)(TZ, {
                to: (0, Gf.T)(fZ.listing.packId),
                className: "ShaderPackListingLink",
                children: yZ("shaderPackListing:openPackPage")
              })
            })]
          }), (0, eZ.jsx)(sZ.P, {
            disabled: aZ,
            onClick: GZ,
            children: yZ("shaderPack:removePack")
          })]
        }), !QZ && !pZ && (0, eZ.jsx)(ff, {
          stored: fZ,
          t: yZ,
          ...rZ
        })]
      })
    }
    var yf = QZ(39740);
    const rf = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Nf(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(ZZ);
      return (0, aZ.useEffect)((() => {
        function fZ() {
          QZ(ZZ())
        }
        return fZ(), (0, uZ.subscribeShaderPackPresetV2)(fZ)
      }), [ZZ]), fZ
    }

    function gf(ZZ) {
      return null !== ZZ && void 0 === ZZ.preset ? ZZ : null
    }

    function If(ZZ) {
      var fZ;
      let {
        setApplySettingsCallback: QZ
      } = ZZ;
      const {
        t: oZ
      } = (0, GZ.J)(), nZ = FZ(YZ()), [JZ, cZ] = (0, aZ.useState)(null), bZ = Nf(uZ.shaderPackPresetV2ShowsLow) && null === JZ, SZ = Nf(uZ.shaderPackPresetV2OffersLow), MZ = (0, aZ.useRef)(!1);
      (0, aZ.useEffect)((() => {
        bZ && (MZ.current = !0)
      }), [bZ]);
      const [EZ, tZ] = (0, aZ.useState)(null), [iZ, HZ] = (0, aZ.useState)(null), [PZ, UZ] = (0, aZ.useState)(null), [kZ] = (0, aZ.useState)(rZ.k), [VZ, DZ] = (0, aZ.useState)(!1), [OZ, RZ] = (0, aZ.useState)(!0), [mZ, lZ] = (0, aZ.useState)(!1), xZ = (0, sf.b)(), [wZ, jZ] = (0, aZ.useState)(null), {
        loading: BZ,
        error: Zf,
        setError: Gf,
        onFiles: If
      } = (0, dZ.e)((async ZZ => {
        const fZ = await (0, yZ.loadPageShaderPackCompiler)();
        if (!fZ) return void Gf(oZ("shaderPack:compilerUnavailable"));
        HZ(fZ);
        const QZ = (0, gZ.toStoredShaderPack)(ZZ, await (0, IZ.i)(fZ, ZZ.files));
        await (0, gZ.saveShaderPack)(QZ, fZ) ? (tZ(null), cZ(QZ), Cf(JZ, QZ, fZ)) : Gf(oZ("shaderPack:saveFailed"))
      }));

      function Cf(ZZ, fZ, aZ) {
        (0, uZ.noteShaderPackPresetV2Changed)(),
        function(ZZ, fZ, QZ, aZ) {
          return QZ || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || LZ(ZZ, aZ) || LZ(fZ, aZ)
        }(ZZ, fZ, (0, NZ.e)(), aZ, MZ.current) && ((0, NZ.g)(), QZ(hZ.i))
      }
      async function Kf(ZZ, fZ) {
        RZ(!0), jZ(ZZ), Gf(null);
        try {
          await fZ()
        } catch (QZ) {
          console.error("Failed to change the shader pack", QZ), Gf(oZ("shaderPack:unexpectedError"))
        } finally {
          RZ(!1), jZ(null)
        }
      }(0, aZ.useEffect)((() => {
        let ZZ = !1;
        return async function() {
          const fZ = (0, pZ.hasUsableWebGpuAdapter)(),
            [QZ, aZ] = await Promise.all([(0, CZ.c)(), (0, gZ.loadOwnShaderPack)()]);
          if (ZZ) return;
          cZ(QZ), tZ(aZ), lZ(!0), RZ(!1);
          const sZ = null !== QZ ? (0, yZ.loadPageShaderPackCompiler)() : null,
            GZ = await fZ;
          if (ZZ) return;
          UZ(GZ), GZ || (0, yf.g)().then((fZ => {
            ZZ || DZ(fZ)
          }));
          const rZ = await sZ;
          if (ZZ) return;
          if (HZ(rZ), null === QZ || null === rZ) return;
          const NZ = await (0, KZ.withCurrentPreset)(QZ, rZ),
            vZ = GZ && !(0, sf.b)() && (0, gZ.shaderPackNeedsCheck)(NZ, rZ) ? await (0, IZ.e)(NZ, rZ) : NZ;
          ZZ || vZ === QZ || cZ((ZZ => ZZ === QZ ? vZ : ZZ))
        }().catch((fZ => {
          console.error("Failed to load the stored shader pack", fZ), ZZ || Gf(oZ("shaderPack:unexpectedError"))
        })).finally((() => {
          ZZ || (RZ(!1), lZ(!1))
        })), () => {
          ZZ = !0
        }
      }), []);
      const vf = null !== wZ && void 0 !== wZ ? wZ : OZ ? null : AZ(JZ, bZ),
        uf = gf(JZ),
        qf = null !== uf && void 0 !== uf ? uf : EZ,
        zf = {
          checking: mZ,
          webGpuUsable: PZ,
          changePending: (0, NZ.e)(),
          compiler: iZ,
          t: oZ
        };
      return (0, eZ.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, eZ.jsx)("div", {
          className: "ShaderPackIntro",
          children: oZ("shaderPack:intro")
        }), (0, eZ.jsx)(XZ, {
          value: vf,
          onChange: function(ZZ) {
            const fZ = AZ(JZ, bZ);
            ZZ !== fZ && ("custom" === ZZ && null === EZ || (0, af.reportAnalyticsClick)({
              id: rf[ZZ],
              value: fZ
            }), "custom" !== ZZ ? function(ZZ) {
              if ("low" === ZZ && SZ) return Kf("low", (async () => {
                if (!await (0, gZ.switchShaderPack)(null, iZ)) return void Gf(oZ("shaderPack:saveFailed"));
                (0, uZ.noteShaderPackPresetV2BackToArm)();
                const ZZ = gf(JZ);
                null !== ZZ && tZ(ZZ), cZ(null), (0, NZ.g)(), QZ(hZ.i)
              }));
              Kf(ZZ, (async () => {
                let fZ = iZ,
                  QZ = null;
                if ("none" !== ZZ) {
                  if (fZ = await (0, yZ.loadPageShaderPackCompiler)(), !fZ) return void Gf(oZ("shaderPack:compilerUnavailable"));
                  HZ(fZ);
                  const aZ = await (0, KZ.loadShaderPackPreset)(ZZ);
                  QZ = (0, KZ.toStoredPreset)(aZ, await (0, IZ.i)(fZ, aZ.files, ZZ), ZZ)
                }
                if (!await (0, gZ.switchShaderPack)(QZ, fZ)) return void Gf(oZ("shaderPack:saveFailed"));
                "low" === ZZ && (0, vZ.noteLowPresetChosen)();
                const aZ = gf(JZ);
                null !== aZ && tZ(aZ), cZ(QZ), Cf(xZ ? null : JZ, QZ, fZ)
              }))
            }(ZZ) : null !== EZ ? Kf("custom", (async () => {
              const ZZ = null !== iZ && void 0 !== iZ ? iZ : await (0, yZ.loadPageShaderPackCompiler)();
              HZ(ZZ);
              const fZ = await (0, gZ.restoreOwnShaderPack)(ZZ);
              if (null !== fZ) {
                if (tZ(null), cZ(fZ), Cf(JZ, fZ, ZZ), PZ && null !== ZZ && (0, gZ.shaderPackNeedsCheck)(fZ, ZZ)) {
                  lZ(!0);
                  try {
                    const QZ = await (0, IZ.e)(fZ, ZZ);
                    cZ((ZZ => ZZ === fZ ? QZ : ZZ))
                  } finally {
                    lZ(!1)
                  }
                }
              } else Gf(oZ("shaderPack:saveFailed"))
            })) : nZ(qZ.f))
          },
          busy: OZ || BZ,
          presetsDisabled: mZ || !0 !== PZ,
          lowOffered: SZ,
          onlyNone: xZ,
          ownPackName: null !== (fZ = null === qf || void 0 === qf ? void 0 : qf.manifest.name) && void 0 !== fZ ? fZ : null,
          t: oZ
        }), xZ ? (0, eZ.jsx)("div", {
          className: "SettingsBoxWarning",
          children: oZ(null !== JZ ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === PZ && !WZ(vf, JZ, SZ) && (0, eZ.jsx)("div", {
          className: "SettingsBoxWarning",
          children: oZ(kZ ? "shaderPack:needsWebGpuDisabledUntilRestart" : VZ ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Zf && (0, eZ.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [oZ("general:error"), ": ", Zf]
        }), (0, KZ.isShaderPackPreset)(vf) && !xZ && (0, eZ.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === JZ || void 0 === JZ ? void 0 : JZ.preset) === vf && null === wZ ? (0, eZ.jsx)(ff, {
            stored: JZ,
            ...zf
          }) : bZ && null === wZ ? (0, eZ.jsx)(Qf, {
            webGpuUsable: PZ,
            changePending: (0, NZ.e)(),
            t: oZ
          }) : (0, eZ.jsx)("div", {
            className: "ShaderPackStatus",
            children: oZ("shaderPack:statusChecking")
          })
        }), (0, eZ.jsx)(TZ, {
          to: qZ.f,
          className: "ShaderPackBrowseLink",
          children: (0, eZ.jsx)(sZ.k, {
            className: "ShaderPackBrowseButton",
            children: oZ("shaderPackListing:browse")
          })
        }), qf && (0, eZ.jsx)(pf, {
          pack: qf,
          keptAside: null === uf,
          removeDisabled: OZ || BZ,
          Zk: function() {
            return Kf(null, (async () => {
              if (null === gf(JZ)) return await (0, gZ.forgetOwnShaderPack)(), void tZ(null);
              await (0, gZ.removeShaderPack)(), cZ(null), Cf(xZ ? null : JZ, null, iZ)
            }))
          },
          paused: xZ,
          ...zf
        }), (0, eZ.jsx)(dZ.d, {
          busy: OZ || BZ || mZ,
          disabled: OZ || BZ || mZ || !0 !== PZ || xZ,
          onFiles: If,
          footer: pZ.featureFlags.isOwnTopLevelSite && (0, eZ.jsx)(zZ.b, {
            className: "ShaderPackCategoryHelp"
          })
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
  10787: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => vZ,
      F: () => AZ,
      G: () => SZ,
      I: () => CZ,
      L: () => iZ,
      O: () => EZ,
      S: () => tZ,
      T: () => NZ,
      W: () => yZ,
      Y: () => XZ,
      _: () => dZ,
      ab: () => qZ,
      cb: () => WZ,
      e: () => rZ,
      g: () => uZ,
      j: () => cZ,
      m: () => KZ,
      p: () => LZ,
      t: () => gZ,
      u: () => eZ,
      x: () => HZ,
      z: () => IZ
    });
    var aZ = QZ(10789),
      sZ = QZ(459),
      GZ = QZ(7489),
      pZ = QZ(7761);
    const yZ = `${pZ.f}/publish`,
      rZ = "/docs/shaders";

    function NZ(ZZ) {
      return `${pZ.f}/${encodeURIComponent(ZZ)}`
    }

    function gZ(ZZ) {
      return ZZ.playerHasRank("developer") || ZZ.playerHasRank("admin")
    }
    const IZ = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      CZ = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function KZ(ZZ, fZ) {
      return ZZ.withFeatures.includes(fZ) ? "with" : ZZ.withoutFeatures.includes(fZ) ? "without" : null
    }

    function vZ(ZZ) {
      return null === ZZ ? "with" : "with" === ZZ ? "without" : null
    }

    function uZ(ZZ) {
      return "with" === ZZ ? "only" : null === ZZ ? "include" : void 0
    }

    function qZ(ZZ, fZ) {
      const QZ = KZ(ZZ, fZ),
        aZ = ZZ => ZZ.filter((ZZ => ZZ !== fZ));
      return {
        withFeatures: null === QZ ? [...ZZ.withFeatures, fZ] : aZ(ZZ.withFeatures),
        withoutFeatures: "with" === QZ ? [...ZZ.withoutFeatures, fZ] : aZ(ZZ.withoutFeatures)
      }
    }
    const zZ = "section",
      hZ = "sort",
      oZ = "filters",
      nZ = "q",
      JZ = "banned",
      cZ = "popular",
      bZ = "strict";

    function AZ(ZZ) {
      var fZ, QZ, sZ;
      const pZ = ZZ.get(zZ),
        yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
        rZ = ZZ.get(JZ);
      return {
        section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
        sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
        withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
        withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
        searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
        pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
        banned: "only" === rZ ? "with" : "include" === rZ ? null : "without"
      }
    }

    function WZ(ZZ, fZ) {
      var QZ;
      const aZ = MZ(fZ);
      (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), (0, GZ.l)(ZZ, fZ.pageNumber)
    }

    function SZ(ZZ) {
      const fZ = new URLSearchParams;
      return WZ(fZ, {
        section: "explore",
        sort: cZ,
        withFeatures: "strict" === ZZ ? [ZZ] : [ZZ, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${pZ.f}?${fZ.toString()}`
    }

    function LZ(ZZ) {
      return MZ(ZZ) === bZ
    }

    function eZ(ZZ) {
      return null !== ZZ.searchQuery || "with" === ZZ.banned || MZ(ZZ) !== bZ
    }

    function MZ(ZZ) {
      return IZ.flatMap((fZ => {
        const QZ = KZ(ZZ, fZ);
        return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
      })).join(",")
    }
    const XZ = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      dZ = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function EZ(ZZ) {
      return Math.round(100 * Math.max(0, 1 - 1 / ZZ))
    }

    function tZ(ZZ, fZ, QZ, sZ) {
      const GZ = [];
      ZZ.isBanned && GZ.push({
        tone: "warning",
        text: sZ("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: pZ
      } = ZZ;
      if (null === ZZ.brokenError || pZ && !pZ.error || GZ.push({
          tone: "warning",
          text: sZ("shaderPackListing:ownerBroken"),
          detail: ZZ.brokenError
        }), null !== pZ && void 0 !== pZ && pZ.error) GZ.push({
        tone: "warning",
        text: sZ(fZ ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, aZ.l)(pZ.error) ? null : pZ.error
      });
      else if (pZ) {
        const ZZ = null === pZ.renderNotBefore ? 0 : pZ.renderNotBefore - QZ,
          aZ = String(Math.ceil(ZZ / 6e4)),
          yZ = sZ(fZ ? ZZ > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ZZ > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: aZ
          });
        GZ.push({
          tone: "info",
          text: yZ,
          detail: null
        })
      }
      return ZZ.listed || GZ.push({
        tone: "info",
        text: sZ("shaderPackListing:ownerUnlisted"),
        detail: null
      }), GZ
    }

    function iZ(ZZ) {
      return Math.max(1, Math.round(ZZ / 1024))
    }

    function HZ(ZZ, fZ, QZ) {
      return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
    }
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
  10789: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => yZ,
      F: () => pZ,
      I: () => aZ,
      J: () => CZ,
      L: () => gZ,
      P: () => JZ,
      T: () => IZ,
      X: () => NZ,
      b: () => uZ,
      f: () => zZ,
      h: () => qZ,
      j: () => KZ,
      l: () => nZ,
      m: () => vZ,
      q: () => bZ,
      t: () => rZ,
      u: () => sZ,
      x: () => cZ,
      z: () => GZ
    });
    const aZ = ["forest", "desert", "water", "night", "cave"];
    const sZ = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      GZ = ["popular", "updated", "newest"],
      pZ = 3,
      yZ = 32,
      rZ = 300;

    function NZ(ZZ, fZ) {
      return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
    }
    const gZ = 64,
      IZ = 512,
      CZ = 18e5;

    function KZ(ZZ) {
      const fZ = ZZ,
        QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
      return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof QZ && null !== QZ && Object.values(QZ).every((ZZ => "string" === typeof ZZ))
    }

    function vZ(ZZ, fZ) {
      return {
        apiVersion: fZ.apiVersion,
        name: ZZ.name,
        author: ZZ.ownerName,
        description: ZZ.description || null,
        keepCircleShadows: !0 === fZ.keepCircleShadows
      }
    }
    const uZ = "Bloxdhub",
      qZ = "https://bloxdhub.com/shaders";

    function zZ(ZZ) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
    }
    const hZ = "Screenshot generation failed.",
      oZ = "Its screenshots couldn't be generated:";

    function nZ(ZZ) {
      var fZ;
      return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
    }

    function JZ(ZZ, fZ) {
      return `shaderPacks/${ZZ}/${fZ}.json`
    }

    function cZ(ZZ, fZ, QZ, aZ) {
      return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
    }

    function bZ(ZZ, fZ, QZ, aZ) {
      return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);