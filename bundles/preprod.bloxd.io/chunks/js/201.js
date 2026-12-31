export const id = 201;
export const ids = [201, 208];
export const modules = {
  45584: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ShaderPackCategory: () => Vp
    });
    var EU = aU(76),
      cU = aU(2018),
      XU = aU(28),
      dU = aU(1609),
      HU = aU(106),
      sU = aU(11217),
      hU = aU(1041),
      DU = aU(6604),
      vU = aU(11263),
      AU = aU(11252),
      nU = aU(11270),
      MU = aU(11259),
      KU = aU(6586),
      VU = aU(6617),
      bU = aU(8115),
      CU = aU(11273),
      rU = aU(11293),
      TU = aU(5980),
      fU = aU(8895),
      WU = aU(6598),
      qU = aU(6620);
    const lU = ["none", ...MU.SHADER_PACK_PRESETS, "custom"];

    function RU(UU) {
      return null === UU ? "none" : (0, MU.isShaderPackPreset)(UU.preset) ? UU.preset : "custom"
    }

    function FU(UU, pU) {
      return null === UU && pU ? "low" : RU(UU)
    }

    function PU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return !1 !== UU || qU.f ? pU ? "readyAfterReload" : "ready" : "offNoWebGpu"
    }

    function IU(UU, pU, aU) {
      return "low" === UU && qU.f && (aU || null !== pU && (0, qU.k)(pU))
    }

    function ZU(UU, pU, aU, EU, cU) {
      const XU = (0, vU.storedPackOutcome)(UU, cU);
      return "none" === XU.kind ? "noCompiler" === XU.reason ? pU ? "checking" : "noCompiler" : "presetOff" === XU.reason ? (0, vU.shaderPackNeedsCheck)(UU, cU) ? xU(pU, aU) : "failedRecheck" : "otherApiVersion" === XU.reason ? "wrongApiVersion" : "failed" : (0, WU.u)() ? "harnessBuild" : "blocked" === XU.kind ? (0, vU.shaderPackNeedsCheck)(UU, cU) ? xU(pU, aU) : "failedRecheck" : !1 !== aU || qU.f && (0, qU.k)(UU) ? EU ? "readyAfterReload" : "ready" : "offNoWebGpu"
    }

    function xU(UU, pU) {
      return UU ? "checking" : !1 === pU ? "noWebGpu" : "unchecked"
    }

    function zU(UU, pU, aU, EU) {
      return aU || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || BU(UU, EU) || BU(pU, EU)
    }

    function BU(UU, pU) {
      const aU = (0, vU.storedPackOutcome)(UU, pU);
      return "none" !== aU.kind || "noCompiler" === aU.reason || "presetOff" === aU.reason && null !== UU && null !== pU && (0, vU.shaderPackNeedsCheck)(UU, pU)
    }
    var uU = aU(1455);
    const YU = {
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

    function NU(UU) {
      let {
        value: pU,
        onChange: aU,
        busy: EU,
        presetsDisabled: cU,
        lowOffered: XU = !1,
        onlyNone: dU,
        ownPackName: HU,
        t: sU
      } = UU;
      const hU = lU.map((UU => {
        const pU = YU[UU];
        return {
          value: UU,
          label: (0, uU.jsxs)(uU.Fragment, {
            children: [(0, uU.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: sU(pU.title)
            }), (0, uU.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === UU && null !== HU ? (0, fU.l)(sU, "shaderPack:customSubtitlePack", {
                name: HU
              }) : sU(pU.subtitle)
            })]
          }),
          disabled: EU || dU && "none" !== UU || (0, MU.isShaderPackPreset)(UU) && cU && !("low" === UU && XU)
        }
      }));
      return (0, uU.jsx)(TU.e, {
        className: "ShaderPackChoices",
        options: hU,
        value: pU,
        onChange: aU,
        ariaLabel: sU("settingsMenu:shaderPack")
      })
    }
    var LU = aU(11204),
      GU = aU(2082),
      SU = aU(2071),
      iU = aU(2760),
      jU = aU(2231),
      eU = aU(1428),
      QU = aU(1436),
      tU = aU(116),
      JU = aU(11064);

    function yU() {
      const {
        gameState: UU
      } = (0, XU.o)(["gameState"]);
      return "landingPage" === UU || "studio" === UU ? "inPlace" : HU.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function kU() {
      const {
        pathname: UU,
        search: pU
      } = (0, GU.u)();
      return function() {
        let {
          returnPath: aU = `${UU}${pU}`,
          leavesGame: EU = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, bU.d)(aU, !EU && (0, QU.q)(eU.d.stack())), (0, jU.l)()
      }
    }
    async function oU() {
      const UU = "shaderPackListing:leaveGameToBrowse";
      return iU.gameBridge.latest("connectedGame").replay ? (0, JU.b)(UU) : (0, JU.d)(UU)
    }

    function gU(UU) {
      const pU = kU(),
        aU = (0, SU.useNavigatePreserveSearch)(),
        cU = (0, EU.useRef)(!1);
      return EU => {
        if ("newTab" !== UU) return "inPlace" === UU ? (pU(), void aU(EU)) : void(cU.current || (cU.current = !0, oU().then((UU => {
          UU && (pU({
            returnPath: "/",
            leavesGame: !0
          }), aU(EU))
        })).finally((() => {
          cU.current = !1
        }))));
        window.open(tU.currentUrl.mergeSearchParamsInto(EU), "_blank", "noopener")
      }
    }

    function mU(UU) {
      let {
        to: pU,
        className: aU,
        children: EU
      } = UU;
      const cU = yU(),
        XU = kU(),
        dU = gU(cU);
      return "leaveGame" === cU ? (0, uU.jsx)("a", {
        className: aU,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          dU(pU)
        },
        onKeyDown: UU => {
          "Enter" === UU.key && UU.target === UU.currentTarget && (UU.preventDefault(), dU(pU))
        },
        children: EU
      }) : (0, uU.jsx)(SU.LinkPreserveSearch, {
        to: pU,
        className: aU,
        target: "newTab" === cU ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === cU && XU()
        },
        children: EU
      })
    }
    var wU = aU(1423),
      OU = aU.n(wU),
      Up = aU(8898),
      pp = aU(1932),
      ap = aU(11195);
    const Ep = {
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
      cp = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Xp(UU, pU, aU) {
      const EU = void 0 !== pU.preset ? cp[UU] : void 0;
      return void 0 !== EU ? EU : "failed" === UU && aU ? "shaderPack:notThisBrowser" : "failedRecheck" === UU && pU.listing ? "shaderPack:statusFailedRecheckListed" : Ep[UU]
    }

    function dp(UU) {
      var pU, aU;
      let {
        stored: EU,
        checking: cU,
        webGpuUsable: XU,
        changePending: dU,
        compiler: HU,
        t: sU
      } = UU;
      const hU = ZU(EU, cU, XU, dU, HU),
        DU = "failed" === hU || "failedRecheck" === hU,
        vU = DU || "wrongApiVersion" === hU || "noCompiler" === hU,
        nU = "ready" === hU || "readyAfterReload" === hU,
        MU = nU ? EU.validation.offInStrict : [],
        KU = DU ? (0, AU.b)(EU.validation) : null,
        VU = null !== (pU = null === KU || void 0 === KU ? void 0 : KU.warnings) && void 0 !== pU ? pU : nU && null !== (aU = EU.validation.warnings) && void 0 !== aU ? aU : [];
      return (0, uU.jsxs)(uU.Fragment, {
        children: [(0, uU.jsxs)("div", {
          className: OU()("ShaderPackStatus", {
            Ready: "ready" === hU,
            Failed: vU
          }),
          children: ["ready" === hU && (0, uU.jsx)(pp.d, {
            name: "circle-check"
          }), vU && (0, uU.jsx)(pp.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === hU ? (0, WU.e)() : sU(Xp(hU, EU, !0 === (null === KU || void 0 === KU ? void 0 : KU.forWarnings)), {
            packVersion: String(EU.manifest.apiVersion),
            version: String(Up.c)
          })]
        }), KU && (0, uU.jsx)(ap.c, {
          diagnostics: KU.errors,
          more: EU.validation.moreErrors,
          t: sU
        }), (0, uU.jsx)(ap.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: MU,
          t: sU
        }), (0, uU.jsx)(ap.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: VU,
          t: sU
        })]
      })
    }

    function Hp(UU) {
      let {
        webGpuUsable: pU,
        changePending: aU,
        t: EU
      } = UU;
      const cU = PU(pU, aU);
      return (0, uU.jsxs)("div", {
        className: OU()("ShaderPackStatus", {
          Ready: "ready" === cU
        }),
        children: ["ready" === cU && (0, uU.jsx)(pp.d, {
          name: "circle-check"
        }), EU(Ep[cU])]
      })
    }
    var sp = aU(2038),
      hp = aU(1128),
      Dp = aU(11149);

    function vp(UU) {
      let {
        pack: pU,
        keptAside: aU,
        removeDisabled: EU,
        zI: XU,
        paused: dU,
        t: HU,
        ...sU
      } = UU;
      const {
        name: hU,
        author: DU,
        description: vU
      } = pU.manifest;
      return (0, uU.jsxs)("div", {
        className: OU()("SettingBox ShaderPackSummary", {
          KeptAside: aU
        }),
        children: [(0, uU.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, uU.jsxs)("div", {
            children: [(0, uU.jsx)("div", {
              className: "ShaderPackName",
              children: hU
            }), DU && (0, uU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, fU.l)(HU, "shaderPack:byAuthor", {
                author: DU
              })
            }), vU && (0, uU.jsx)("div", {
              className: "ShaderPackDescription",
              children: vU
            }), pU.listing && (0, uU.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, uU.jsx)(mU, {
                to: (0, Dp.T)(pU.listing.packId),
                className: "ShaderPackListingLink",
                children: HU("shaderPackListing:openPackPage")
              })
            })]
          }), (0, uU.jsx)(cU.O, {
            disabled: EU,
            onClick: XU,
            children: HU("shaderPack:removePack")
          })]
        }), !aU && !dU && (0, uU.jsx)(dp, {
          stored: pU,
          t: HU,
          ...sU
        })]
      })
    }
    var Ap = aU(40254);
    const np = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Mp(UU, pU) {
      const [aU, cU] = (0, EU.useState)((() => UU(pU)));
      return (0, EU.useEffect)((() => {
        function aU() {
          cU(UU(pU))
        }
        return aU(), (0, VU.subscribeShaderPackPresetV2)(aU)
      }), [UU, pU]), aU
    }

    function Kp(UU) {
      return null !== UU && void 0 === UU.preset ? UU : null
    }

    function Vp(UU) {
      var pU;
      let {
        setApplySettingsCallback: aU
      } = UU;
      const {
        t: TU
      } = (0, dU.J)(), fU = gU(yU()), [WU, qU] = (0, EU.useState)(null), {
        useWebGpu: lU
      } = (0, XU.o)(["clientEscMenuOptions"]).clientEscMenuOptions, RU = Mp(VU.shaderPackPresetV2ShowsLow, lU) && null === WU, PU = Mp(VU.shaderPackPresetV2OffersLow, lU), ZU = (0, EU.useRef)(!1);
      (0, EU.useEffect)((() => {
        RU && (ZU.current = !0)
      }), [RU]);
      const [xU, BU] = (0, EU.useState)(null), [YU, GU] = (0, EU.useState)(null), [SU, iU] = (0, EU.useState)(null), [jU] = (0, EU.useState)(hU.i), [eU, QU] = (0, EU.useState)(!1), [tU, JU] = (0, EU.useState)(!0), [kU, oU] = (0, EU.useState)(!1), wU = (0, hp.f)(), [OU, Up] = (0, EU.useState)(null), {
        loading: pp,
        error: ap,
        setError: Ep,
        onFiles: cp
      } = (0, LU.g)((async UU => {
        const pU = await (0, sU.loadPageShaderPackCompiler)();
        if (!pU) return void Ep(TU("shaderPack:compilerUnavailable"));
        GU(pU);
        const aU = (0, vU.toStoredShaderPack)(UU, await (0, AU.g)(pU, UU.files));
        await (0, vU.saveShaderPack)(aU, pU) ? (BU(null), qU(aU), Xp(WU, aU, pU)) : Ep(TU("shaderPack:saveFailed"))
      }));

      function Xp(UU, pU, EU) {
        (0, VU.noteShaderPackPresetV2Changed)(), zU(UU, pU, (0, DU.c)(), EU, ZU.current) && ((0, DU.d)(), aU(rU.h))
      }
      async function Dp(UU, pU) {
        JU(!0), Up(UU), Ep(null);
        try {
          await pU()
        } catch (aU) {
          console.error("Failed to change the shader pack", aU), Ep(TU("shaderPack:unexpectedError"))
        } finally {
          JU(!1), Up(null)
        }
      }

      function Vp(UU) {
        return "low" === UU && PU ? Dp("low", (async () => {
          if (!await (0, vU.switchShaderPack)(null, YU)) return void Ep(TU("shaderPack:saveFailed"));
          (0, VU.noteShaderPackPresetV2BackToArm)();
          const UU = Kp(WU);
          null !== UU && BU(UU), qU(null), (0, DU.d)(), aU(rU.h)
        })) : Dp(UU, (async () => {
          let pU = YU,
            aU = null;
          if ("none" !== UU) {
            if (pU = await (0, sU.loadPageShaderPackCompiler)(), !pU) return void Ep(TU("shaderPack:compilerUnavailable"));
            GU(pU);
            const EU = await (0, MU.loadShaderPackPreset)(UU);
            aU = (0, MU.toStoredPreset)(EU, await (0, AU.g)(pU, EU.files, UU), UU)
          }
          if (!await (0, vU.switchShaderPack)(aU, pU)) return void Ep(TU("shaderPack:saveFailed"));
          "low" === UU && (0, KU.noteLowPresetChosen)();
          const EU = Kp(WU);
          null !== EU && BU(EU), qU(aU), Xp(wU ? null : WU, aU, pU)
        }))
      }(0, EU.useEffect)((() => {
        let UU = !1;
        return async function() {
          const pU = (0, HU.hasUsableWebGpuAdapter)(),
            [aU, EU] = await Promise.all([(0, nU.e)(), (0, vU.loadOwnShaderPack)()]);
          if (UU) return;
          qU(aU), BU(EU), oU(!0), JU(!1);
          const cU = null !== aU ? (0, sU.loadPageShaderPackCompiler)() : null,
            XU = await pU;
          if (UU) return;
          iU(XU), XU || (0, Ap.g)().then((pU => {
            UU || QU(pU)
          }));
          const dU = await cU;
          if (UU) return;
          if (GU(dU), null === aU || null === dU) return;
          const hU = await (0, MU.withCurrentPreset)(aU, dU),
            DU = XU && !(0, hp.f)() && (0, vU.shaderPackNeedsCheck)(hU, dU) ? await (0, AU.e)(hU, dU) : hU;
          UU || DU === aU || qU((UU => UU === aU ? DU : UU))
        }().catch((pU => {
          console.error("Failed to load the stored shader pack", pU), UU || Ep(TU("shaderPack:unexpectedError"))
        })).finally((() => {
          UU || (JU(!1), oU(!1))
        })), () => {
          UU = !0
        }
      }), []);
      const bp = null !== OU && void 0 !== OU ? OU : tU ? null : FU(WU, RU),
        Cp = Kp(WU),
        rp = null !== Cp && void 0 !== Cp ? Cp : xU,
        Tp = {
          checking: kU,
          webGpuUsable: SU,
          changePending: (0, DU.c)(),
          compiler: YU,
          t: TU
        };
      return (0, uU.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, uU.jsx)("div", {
          className: "ShaderPackIntro",
          children: TU("shaderPack:intro")
        }), (0, uU.jsx)(NU, {
          value: bp,
          onChange: function(UU) {
            const pU = FU(WU, RU);
            UU !== pU && ("custom" === UU && null === xU || (0, sp.reportAnalyticsClick)({
              id: np[UU],
              value: pU
            }), "custom" !== UU ? Vp(UU) : null !== xU ? Dp("custom", (async () => {
              const UU = null !== YU && void 0 !== YU ? YU : await (0, sU.loadPageShaderPackCompiler)();
              GU(UU);
              const pU = await (0, vU.restoreOwnShaderPack)(UU);
              if (null !== pU) {
                if (BU(null), qU(pU), Xp(WU, pU, UU), SU && null !== UU && (0, vU.shaderPackNeedsCheck)(pU, UU)) {
                  oU(!0);
                  try {
                    const aU = await (0, AU.e)(pU, UU);
                    qU((UU => UU === pU ? aU : UU))
                  } finally {
                    oU(!1)
                  }
                }
              } else Ep(TU("shaderPack:saveFailed"))
            })) : fU(bU.e))
          },
          busy: tU || pp,
          presetsDisabled: kU || !0 !== SU,
          lowOffered: PU,
          onlyNone: wU,
          ownPackName: null !== (pU = null === rp || void 0 === rp ? void 0 : rp.manifest.name) && void 0 !== pU ? pU : null,
          t: TU
        }), wU ? (0, uU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: TU(null !== WU ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === SU && !IU(bp, WU, PU) && (0, uU.jsx)("div", {
          className: "SettingsBoxWarning",
          children: TU(jU ? "shaderPack:needsWebGpuDisabledUntilRestart" : eU ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== ap && (0, uU.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [TU("general:error"), ": ", ap]
        }), (0, MU.isShaderPackPreset)(bp) && !wU && (0, uU.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === WU || void 0 === WU ? void 0 : WU.preset) === bp && null === OU ? (0, uU.jsx)(dp, {
            stored: WU,
            ...Tp
          }) : RU && null === OU ? (0, uU.jsx)(Hp, {
            webGpuUsable: SU,
            changePending: (0, DU.c)(),
            t: TU
          }) : (0, uU.jsx)("div", {
            className: "ShaderPackStatus",
            children: TU("shaderPack:statusChecking")
          })
        }), (0, uU.jsx)(mU, {
          to: bU.e,
          className: "ShaderPackBrowseLink",
          children: (0, uU.jsx)(cU.j, {
            className: "ShaderPackBrowseButton",
            children: TU("shaderPackListing:browse")
          })
        }), rp && (0, uU.jsx)(vp, {
          pack: rp,
          keptAside: null === Cp,
          removeDisabled: tU || pp,
          zI: function() {
            return Dp(null, (async () => {
              if (null === Kp(WU)) return await (0, vU.forgetOwnShaderPack)(), void BU(null);
              await (0, vU.removeShaderPack)(), qU(null), Xp(wU ? null : WU, null, YU)
            }))
          },
          paused: wU,
          ...Tp
        }), (0, uU.jsx)(LU.d, {
          busy: tU || pp || kU,
          disabled: tU || pp || kU || !0 !== SU || wU,
          onFiles: cp,
          footer: HU.featureFlags.isOwnTopLevelSite && (0, uU.jsx)(CU.c, {
            className: "ShaderPackCategoryHelp"
          })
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
  11149: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => VU,
      A: () => MU,
      B: () => lU,
      E: () => FU,
      F: () => AU,
      I: () => YU,
      L: () => BU,
      P: () => uU,
      T: () => hU,
      V: () => HU,
      W: () => xU,
      Z: () => zU,
      cb: () => RU,
      e: () => sU,
      i: () => KU,
      l: () => WU,
      o: () => nU,
      r: () => PU,
      t: () => DU,
      x: () => IU,
      y: () => NU,
      z: () => vU
    });
    var EU = aU(11153),
      cU = aU(434),
      XU = aU(7848),
      dU = aU(8115);
    const HU = `${dU.e}/publish`,
      sU = "/docs/shaders";

    function hU(UU) {
      return `${dU.e}/${encodeURIComponent(UU)}`
    }

    function DU(UU) {
      return UU.playerHasRank("developer") || UU.playerHasRank("admin")
    }
    const vU = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      AU = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function nU(UU, pU) {
      return UU.withFeatures.includes(pU) ? "with" : UU.withoutFeatures.includes(pU) ? "without" : null
    }

    function MU(UU) {
      return null === UU ? "with" : "with" === UU ? "without" : null
    }

    function KU(UU) {
      return "with" === UU ? "only" : null === UU ? "include" : void 0
    }

    function VU(UU, pU) {
      const aU = nU(UU, pU),
        EU = UU => UU.filter((UU => UU !== pU));
      return {
        withFeatures: null === aU ? [...UU.withFeatures, pU] : EU(UU.withFeatures),
        withoutFeatures: "with" === aU ? [...UU.withoutFeatures, pU] : EU(UU.withoutFeatures)
      }
    }
    const bU = "section",
      CU = "sort",
      rU = "filters",
      TU = "q",
      fU = "banned",
      WU = "popular",
      qU = "strict";

    function lU(UU) {
      var pU, aU, cU;
      const dU = UU.get(bU),
        HU = (null !== (pU = UU.get(rU)) && void 0 !== pU ? pU : qU).split(","),
        sU = UU.get(fU);
      return {
        section: "favourites" === dU || "mine" === dU ? dU : "explore",
        sort: null !== (aU = EU.E.find((pU => pU === UU.get(CU)))) && void 0 !== aU ? aU : WU,
        withFeatures: vU.filter((UU => HU.includes(UU) && !HU.includes(`-${UU}`))),
        withoutFeatures: vU.filter((UU => HU.includes(`-${UU}`))),
        searchQuery: (null === (cU = UU.get(TU)) || void 0 === cU ? void 0 : cU.slice(0, EU.P)) || null,
        pageNumber: (0, XU.f)(UU.get(XU.e)),
        banned: "only" === sU ? "with" : "include" === sU ? null : "without"
      }
    }

    function RU(UU, pU) {
      var aU;
      const EU = ZU(pU);
      (0, XU.h)(UU, bU, "explore" === pU.section ? null : pU.section), (0, XU.h)(UU, CU, pU.sort === WU ? null : pU.sort), (0, XU.h)(UU, rU, EU === qU ? null : EU), (0, XU.h)(UU, TU, pU.searchQuery), (0, XU.h)(UU, fU, null !== (aU = KU(pU.banned)) && void 0 !== aU ? aU : null), (0, XU.i)(UU, pU.pageNumber)
    }

    function FU(UU) {
      const pU = new URLSearchParams;
      return RU(pU, {
        section: "explore",
        sort: WU,
        withFeatures: "strict" === UU ? [UU] : [UU, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${dU.e}?${pU.toString()}`
    }

    function PU(UU) {
      return ZU(UU) === qU
    }

    function IU(UU) {
      return null !== UU.searchQuery || "with" === UU.banned || ZU(UU) !== qU
    }

    function ZU(UU) {
      return vU.flatMap((pU => {
        const aU = nU(UU, pU);
        return "with" === aU ? [pU] : "without" === aU ? [`-${pU}`] : []
      })).join(",")
    }
    const xU = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      zU = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function BU(UU) {
      return Math.round(100 * Math.max(0, 1 - 1 / UU))
    }

    function uU(UU, pU, aU, cU) {
      const XU = [];
      UU.isBanned && XU.push({
        tone: "warning",
        text: cU("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: dU
      } = UU;
      if (null === UU.brokenError || dU && !dU.error || XU.push({
          tone: "warning",
          text: cU("shaderPackListing:ownerBroken"),
          detail: UU.brokenError
        }), null !== dU && void 0 !== dU && dU.error) XU.push({
        tone: "warning",
        text: cU(pU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, EU.p)(dU.error) ? null : dU.error
      });
      else if (dU) {
        const UU = null === dU.renderNotBefore ? 0 : dU.renderNotBefore - aU,
          EU = String(Math.ceil(UU / 6e4)),
          HU = cU(pU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: EU
          });
        XU.push({
          tone: "info",
          text: HU,
          detail: null
        })
      }
      return UU.listed || XU.push({
        tone: "info",
        text: cU("shaderPackListing:ownerUnlisted"),
        detail: null
      }), XU
    }

    function YU(UU) {
      return Math.max(1, Math.round(UU / 1024))
    }

    function NU(UU, pU, aU) {
      return UU instanceof cU.c && UU.errorMessageForUser ? UU.errorMessageForUser : pU(aU)
    }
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
  11153: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => cU,
      C: () => lU,
      E: () => XU,
      H: () => HU,
      J: () => dU,
      K: () => EU,
      O: () => AU,
      P: () => DU,
      Q: () => fU,
      U: () => vU,
      W: () => hU,
      e: () => KU,
      h: () => bU,
      l: () => VU,
      n: () => nU,
      p: () => TU,
      t: () => MU,
      u: () => RU,
      y: () => sU
    });
    const EU = ["forest", "desert", "water", "night", "cave"];
    const cU = {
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
      XU = ["popular", "updated", "newest"],
      dU = 3,
      HU = 32,
      sU = 300;

    function hU(UU, pU) {
      return UU.slice(0, pU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const DU = 64,
      vU = 512,
      AU = 18e5;

    function nU(UU) {
      const pU = UU,
        aU = null === pU || void 0 === pU ? void 0 : pU.files;
      return "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.apiVersion) && "string" === typeof pU.name && (null === pU.author || "string" === typeof pU.author) && (void 0 === pU.keepCircleShadows || "boolean" === typeof pU.keepCircleShadows) && "object" === typeof aU && null !== aU && Object.values(aU).every((UU => "string" === typeof UU))
    }

    function MU(UU, pU) {
      return {
        apiVersion: pU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === pU.keepCircleShadows
      }
    }
    const KU = "Bloxdhub",
      VU = "https://bloxdhub.com/shaders";

    function bU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const CU = "Screenshot generation failed.",
      rU = "Its screenshots couldn't be generated:";

    function TU(UU) {
      var pU;
      return UU === CU || null !== (pU = null === UU || void 0 === UU ? void 0 : UU.startsWith(rU)) && void 0 !== pU && pU
    }

    function fU(UU, pU) {
      return `shaderPacks/${UU}/${pU}.json`
    }

    function WU(UU, pU, aU, EU) {
      return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
    }

    function qU(UU, pU, aU) {
      return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
    }

    function lU(UU, pU, aU, EU) {
      return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
    }

    function RU(UU, pU, aU, EU) {
      return `${UU}/${qU(pU,aU,EU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);