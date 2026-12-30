export const id = 200;
export const ids = [200, 207];
export const modules = {
  45407: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      ShaderPackCategory: () => uE
    });
    var cD = aD(70),
      mD = aD(2012),
      kD = aD(25),
      TD = aD(1522),
      vD = aD(104),
      nD = aD(11084),
      sD = aD(979),
      ID = aD(6490),
      uD = aD(11122),
      yD = aD(11109),
      SD = aD(11129),
      CD = aD(11115),
      FD = aD(6470),
      jD = aD(6503),
      VD = aD(7976),
      eD = aD(11135),
      bD = aD(11157),
      WD = aD(5867),
      wD = aD(8808),
      MD = aD(6484),
      AD = aD(6507);
    const PD = ["none", ...CD.SHADER_PACK_PRESETS, "custom"];

    function ND(DD, ED) {
      return null === DD && ED ? "low" : function(DD) {
        return null === DD ? "none" : (0, CD.isShaderPackPreset)(DD.preset) ? DD.preset : "custom"
      }(DD)
    }

    function GD(DD, ED, aD) {
      return "low" === DD && AD.f && (aD || null !== ED && (0, AD.n)(ED))
    }

    function tD(DD, ED) {
      return DD ? "checking" : !1 === ED ? "noWebGpu" : "unchecked"
    }

    function KD(DD, ED) {
      const aD = (0, uD.storedPackOutcome)(DD, ED);
      return "none" !== aD.kind || "noCompiler" === aD.reason || "presetOff" === aD.reason && null !== DD && null !== ED && (0, uD.shaderPackNeedsCheck)(DD, ED)
    }
    var HD = aD(1435);
    const QD = {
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

    function rD(DD) {
      let {
        value: ED,
        onChange: aD,
        busy: cD,
        presetsDisabled: mD,
        lowOffered: kD = !1,
        onlyNone: TD,
        ownPackName: vD,
        t: nD
      } = DD;
      const sD = PD.map((DD => {
        const ED = QD[DD];
        return {
          value: DD,
          label: (0, HD.jsxs)(HD.Fragment, {
            children: [(0, HD.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: nD(ED.title)
            }), (0, HD.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === DD && null !== vD ? (0, wD.h)(nD, "shaderPack:customSubtitlePack", {
                name: vD
              }) : nD(ED.subtitle)
            })]
          }),
          disabled: cD || TD && "none" !== DD || (0, CD.isShaderPackPreset)(DD) && mD && !("low" === DD && kD)
        }
      }));
      return (0, HD.jsx)(WD.c, {
        className: "ShaderPackChoices",
        options: sD,
        value: ED,
        onChange: aD,
        ariaLabel: nD("settingsMenu:shaderPack")
      })
    }
    var qD = aD(11077),
      BD = aD(2092),
      JD = aD(2079),
      RD = aD(2772),
      XD = aD(2238),
      oD = aD(1407),
      LD = aD(1415),
      xD = aD(117),
      iD = aD(10937);

    function zD() {
      const {
        gameState: DD
      } = (0, kD.n)(["gameState"]);
      return "landingPage" === DD || "studio" === DD ? "inPlace" : vD.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function fD() {
      const {
        pathname: DD,
        search: ED
      } = (0, BD.o)();
      return function() {
        let {
          returnPath: aD = `${DD}${ED}`,
          leavesGame: cD = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, VD.b)(aD, !cD && (0, LD.k)(oD.f.stack())), (0, XD.k)()
      }
    }

    function lD(DD) {
      const ED = fD(),
        aD = (0, JD.useNavigatePreserveSearch)(),
        mD = (0, cD.useRef)(!1);
      return cD => {
        if ("newTab" !== DD) return "inPlace" === DD ? (ED(), void aD(cD)) : void(mD.current || (mD.current = !0, async function() {
          const DD = "shaderPackListing:leaveGameToBrowse";
          return RD.gameBridge.latest("connectedGame").replay ? (0, iD.c)(DD) : (0, iD.e)(DD)
        }().then((DD => {
          DD && (ED({
            returnPath: "/",
            leavesGame: !0
          }), aD(cD))
        })).finally((() => {
          mD.current = !1
        }))));
        window.open(xD.currentUrl.mergeSearchParamsInto(cD), "_blank", "noopener")
      }
    }

    function hD(DD) {
      let {
        to: ED,
        className: aD,
        children: cD
      } = DD;
      const mD = zD(),
        kD = fD(),
        TD = lD(mD);
      return "leaveGame" === mD ? (0, HD.jsx)("a", {
        className: aD,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          TD(ED)
        },
        onKeyDown: DD => {
          "Enter" === DD.key && DD.target === DD.currentTarget && (DD.preventDefault(), TD(ED))
        },
        children: cD
      }) : (0, HD.jsx)(JD.LinkPreserveSearch, {
        to: ED,
        className: aD,
        target: "newTab" === mD ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === mD && kD()
        },
        children: cD
      })
    }
    var YD = aD(1399),
      UD = aD.n(YD),
      pD = aD(8816),
      gD = aD(1911),
      ZD = aD(11074);
    const OD = {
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
      dD = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function DE(DD, ED, aD) {
      const cD = void 0 !== ED.preset ? dD[DD] : void 0;
      return void 0 !== cD ? cD : "failed" === DD && aD ? "shaderPack:notThisBrowser" : "failedRecheck" === DD && ED.listing ? "shaderPack:statusFailedRecheckListed" : OD[DD]
    }

    function EE(DD) {
      var ED, aD;
      let {
        stored: cD,
        checking: mD,
        webGpuUsable: kD,
        changePending: TD,
        compiler: vD,
        t: nD
      } = DD;
      const sD = function(DD, ED, aD, cD, mD) {
          const kD = (0, uD.storedPackOutcome)(DD, mD);
          return "none" === kD.kind ? "noCompiler" === kD.reason ? ED ? "checking" : "noCompiler" : "presetOff" === kD.reason ? (0, uD.shaderPackNeedsCheck)(DD, mD) ? tD(ED, aD) : "failedRecheck" : "otherApiVersion" === kD.reason ? "wrongApiVersion" : "failed" : (0, MD.s)() ? "harnessBuild" : "blocked" === kD.kind ? (0, uD.shaderPackNeedsCheck)(DD, mD) ? tD(ED, aD) : "failedRecheck" : !1 !== aD || AD.f && (0, AD.n)(DD) ? cD ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(cD, mD, kD, TD, vD),
        ID = "failed" === sD || "failedRecheck" === sD,
        SD = ID || "wrongApiVersion" === sD || "noCompiler" === sD,
        CD = "ready" === sD || "readyAfterReload" === sD,
        FD = CD ? cD.validation.offInStrict : [],
        jD = ID ? (0, yD.c)(cD.validation) : null,
        VD = null !== (ED = null === jD || void 0 === jD ? void 0 : jD.warnings) && void 0 !== ED ? ED : CD && null !== (aD = cD.validation.warnings) && void 0 !== aD ? aD : [];
      return (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsxs)("div", {
          className: UD()("ShaderPackStatus", {
            Ready: "ready" === sD,
            Failed: SD
          }),
          children: ["ready" === sD && (0, HD.jsx)(gD.e, {
            name: "circle-check"
          }), SD && (0, HD.jsx)(gD.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === sD ? (0, MD.g)() : nD(DE(sD, cD, !0 === (null === jD || void 0 === jD ? void 0 : jD.forWarnings)), {
            packVersion: String(cD.manifest.apiVersion),
            version: String(pD.c)
          })]
        }), jD && (0, HD.jsx)(ZD.b, {
          diagnostics: jD.errors,
          more: cD.validation.moreErrors,
          t: nD
        }), (0, HD.jsx)(ZD.d, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: FD,
          t: nD
        }), (0, HD.jsx)(ZD.d, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: VD,
          t: nD
        })]
      })
    }

    function aE(DD) {
      let {
        webGpuUsable: ED,
        changePending: aD,
        t: cD
      } = DD;
      const mD = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== DD || AD.f ? ED ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(ED, aD);
      return (0, HD.jsxs)("div", {
        className: UD()("ShaderPackStatus", {
          Ready: "ready" === mD
        }),
        children: ["ready" === mD && (0, HD.jsx)(gD.e, {
          name: "circle-check"
        }), cD(OD[mD])]
      })
    }
    var cE = aD(2040),
      mE = aD(1072),
      kE = aD(11018);

    function TE(DD) {
      let {
        pack: ED,
        keptAside: aD,
        removeDisabled: cD,
        RH: kD,
        paused: TD,
        t: vD,
        ...nD
      } = DD;
      const {
        name: sD,
        author: ID,
        description: uD
      } = ED.manifest;
      return (0, HD.jsxs)("div", {
        className: UD()("SettingBox ShaderPackSummary", {
          KeptAside: aD
        }),
        children: [(0, HD.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, HD.jsxs)("div", {
            children: [(0, HD.jsx)("div", {
              className: "ShaderPackName",
              children: sD
            }), ID && (0, HD.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, wD.h)(vD, "shaderPack:byAuthor", {
                author: ID
              })
            }), uD && (0, HD.jsx)("div", {
              className: "ShaderPackDescription",
              children: uD
            }), ED.listing && (0, HD.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, HD.jsx)(hD, {
                to: (0, kE.Q)(ED.listing.packId),
                className: "ShaderPackListingLink",
                children: vD("shaderPackListing:openPackPage")
              })
            })]
          }), (0, HD.jsx)(mD.U, {
            disabled: cD,
            onClick: kD,
            children: vD("shaderPack:removePack")
          })]
        }), !aD && !TD && (0, HD.jsx)(EE, {
          stored: ED,
          t: vD,
          ...nD
        })]
      })
    }
    var vE = aD(39982);
    const nE = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function sE(DD, ED) {
      const [aD, mD] = (0, cD.useState)((() => DD(ED)));
      return (0, cD.useEffect)((() => {
        function aD() {
          mD(DD(ED))
        }
        return aD(), (0, jD.subscribeShaderPackPresetV2)(aD)
      }), [DD, ED]), aD
    }

    function IE(DD) {
      return null !== DD && void 0 === DD.preset ? DD : null
    }

    function uE(DD) {
      var ED;
      let {
        setApplySettingsCallback: aD
      } = DD;
      const {
        t: WD
      } = (0, TD.H)(), wD = lD(zD()), [MD, AD] = (0, cD.useState)(null), {
        useWebGpu: PD
      } = (0, kD.n)(["clientEscMenuOptions"]).clientEscMenuOptions, tD = sE(jD.shaderPackPresetV2ShowsLow, PD) && null === MD, QD = sE(jD.shaderPackPresetV2OffersLow, PD), BD = (0, cD.useRef)(!1);
      (0, cD.useEffect)((() => {
        tD && (BD.current = !0)
      }), [tD]);
      const [JD, RD] = (0, cD.useState)(null), [XD, oD] = (0, cD.useState)(null), [LD, xD] = (0, cD.useState)(null), [iD] = (0, cD.useState)(sD.l), [fD, YD] = (0, cD.useState)(!1), [UD, pD] = (0, cD.useState)(!0), [gD, ZD] = (0, cD.useState)(!1), OD = (0, mE.c)(), [dD, DE] = (0, cD.useState)(null), {
        loading: kE,
        error: uE,
        setError: yE,
        onFiles: SE
      } = (0, qD.f)((async DD => {
        const ED = await (0, nD.loadPageShaderPackCompiler)();
        if (!ED) return void yE(WD("shaderPack:compilerUnavailable"));
        oD(ED);
        const aD = (0, uD.toStoredShaderPack)(DD, await (0, yD.g)(ED, DD.files));
        await (0, uD.saveShaderPack)(aD, ED) ? (RD(null), AD(aD), CE(MD, aD, ED)) : yE(WD("shaderPack:saveFailed"))
      }));

      function CE(DD, ED, cD) {
        (0, jD.noteShaderPackPresetV2Changed)(),
        function(DD, ED, aD, cD) {
          return aD || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || KD(DD, cD) || KD(ED, cD)
        }(DD, ED, (0, ID.d)(), cD, BD.current) && ((0, ID.f)(), aD(bD.k))
      }
      async function FE(DD, ED) {
        pD(!0), DE(DD), yE(null);
        try {
          await ED()
        } catch (aD) {
          console.error("Failed to change the shader pack", aD), yE(WD("shaderPack:unexpectedError"))
        } finally {
          pD(!1), DE(null)
        }
      }(0, cD.useEffect)((() => {
        let DD = !1;
        return async function() {
          const ED = (0, vD.hasUsableWebGpuAdapter)(),
            [aD, cD] = await Promise.all([(0, SD.g)(), (0, uD.loadOwnShaderPack)()]);
          if (DD) return;
          AD(aD), RD(cD), ZD(!0), pD(!1);
          const mD = null !== aD ? (0, nD.loadPageShaderPackCompiler)() : null,
            kD = await ED;
          if (DD) return;
          xD(kD), kD || (0, vE.f)().then((ED => {
            DD || YD(ED)
          }));
          const TD = await mD;
          if (DD) return;
          if (oD(TD), null === aD || null === TD) return;
          const sD = await (0, CD.withCurrentPreset)(aD, TD),
            ID = kD && !(0, mE.c)() && (0, uD.shaderPackNeedsCheck)(sD, TD) ? await (0, yD.e)(sD, TD) : sD;
          DD || ID === aD || AD((DD => DD === aD ? ID : DD))
        }().catch((ED => {
          console.error("Failed to load the stored shader pack", ED), DD || yE(WD("shaderPack:unexpectedError"))
        })).finally((() => {
          DD || (pD(!1), ZD(!1))
        })), () => {
          DD = !0
        }
      }), []);
      const jE = null !== dD && void 0 !== dD ? dD : UD ? null : ND(MD, tD),
        VE = IE(MD),
        eE = null !== VE && void 0 !== VE ? VE : JD,
        bE = {
          checking: gD,
          webGpuUsable: LD,
          changePending: (0, ID.d)(),
          compiler: XD,
          t: WD
        };
      return (0, HD.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, HD.jsx)("div", {
          className: "ShaderPackIntro",
          children: WD("shaderPack:intro")
        }), (0, HD.jsx)(rD, {
          value: jE,
          onChange: function(DD) {
            const ED = ND(MD, tD);
            DD !== ED && ("custom" === DD && null === JD || (0, cE.reportAnalyticsClick)({
              id: nE[DD],
              value: ED
            }), "custom" !== DD ? function(DD) {
              if ("low" === DD && QD) return FE("low", (async () => {
                if (!await (0, uD.switchShaderPack)(null, XD)) return void yE(WD("shaderPack:saveFailed"));
                (0, jD.noteShaderPackPresetV2BackToArm)();
                const DD = IE(MD);
                null !== DD && RD(DD), AD(null), (0, ID.f)(), aD(bD.k)
              }));
              FE(DD, (async () => {
                let ED = XD,
                  aD = null;
                if ("none" !== DD) {
                  if (ED = await (0, nD.loadPageShaderPackCompiler)(), !ED) return void yE(WD("shaderPack:compilerUnavailable"));
                  oD(ED);
                  const cD = await (0, CD.loadShaderPackPreset)(DD);
                  aD = (0, CD.toStoredPreset)(cD, await (0, yD.g)(ED, cD.files, DD), DD)
                }
                if (!await (0, uD.switchShaderPack)(aD, ED)) return void yE(WD("shaderPack:saveFailed"));
                "low" === DD && (0, FD.noteLowPresetChosen)();
                const cD = IE(MD);
                null !== cD && RD(cD), AD(aD), CE(OD ? null : MD, aD, ED)
              }))
            }(DD) : null !== JD ? FE("custom", (async () => {
              const DD = null !== XD && void 0 !== XD ? XD : await (0, nD.loadPageShaderPackCompiler)();
              oD(DD);
              const ED = await (0, uD.restoreOwnShaderPack)(DD);
              if (null !== ED) {
                if (RD(null), AD(ED), CE(MD, ED, DD), LD && null !== DD && (0, uD.shaderPackNeedsCheck)(ED, DD)) {
                  ZD(!0);
                  try {
                    const aD = await (0, yD.e)(ED, DD);
                    AD((DD => DD === ED ? aD : DD))
                  } finally {
                    ZD(!1)
                  }
                }
              } else yE(WD("shaderPack:saveFailed"))
            })) : wD(VD.f))
          },
          busy: UD || kE,
          presetsDisabled: gD || !0 !== LD,
          lowOffered: QD,
          onlyNone: OD,
          ownPackName: null !== (ED = null === eE || void 0 === eE ? void 0 : eE.manifest.name) && void 0 !== ED ? ED : null,
          t: WD
        }), OD ? (0, HD.jsx)("div", {
          className: "SettingsBoxWarning",
          children: WD(null !== MD ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === LD && !GD(jE, MD, QD) && (0, HD.jsx)("div", {
          className: "SettingsBoxWarning",
          children: WD(iD ? "shaderPack:needsWebGpuDisabledUntilRestart" : fD ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== uE && (0, HD.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [WD("general:error"), ": ", uE]
        }), (0, CD.isShaderPackPreset)(jE) && !OD && (0, HD.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === MD || void 0 === MD ? void 0 : MD.preset) === jE && null === dD ? (0, HD.jsx)(EE, {
            stored: MD,
            ...bE
          }) : tD && null === dD ? (0, HD.jsx)(aE, {
            webGpuUsable: LD,
            changePending: (0, ID.d)(),
            t: WD
          }) : (0, HD.jsx)("div", {
            className: "ShaderPackStatus",
            children: WD("shaderPack:statusChecking")
          })
        }), (0, HD.jsx)(hD, {
          to: VD.f,
          className: "ShaderPackBrowseLink",
          children: (0, HD.jsx)(mD.m, {
            className: "ShaderPackBrowseButton",
            children: WD("shaderPackListing:browse")
          })
        }), eE && (0, HD.jsx)(TE, {
          pack: eE,
          keptAside: null === VE,
          removeDisabled: UD || kE,
          RH: function() {
            return FE(null, (async () => {
              if (null === IE(MD)) return await (0, uD.forgetOwnShaderPack)(), void RD(null);
              await (0, uD.removeShaderPack)(), AD(null), CE(OD ? null : MD, null, XD)
            }))
          },
          paused: OD,
          ...bE
        }), (0, HD.jsx)(qD.d, {
          busy: UD || kE || gD,
          disabled: UD || kE || gD || !0 !== LD || OD,
          onFiles: SE,
          footer: vD.featureFlags.isOwnTopLevelSite && (0, HD.jsx)(eD.c, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  11074: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      d: () => nD
    });
    var cD = aD(1911),
      mD = aD(8808),
      kD = aD(1435);
    const TD = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function vD(DD) {
      let {
        diagnostics: ED,
        more: aD = 0,
        t: cD
      } = DD;
      return (0, kD.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ED.map(((DD, ED) => {
          const aD = (0, mD.f)(DD),
            vD = function(DD, ED) {
              const aD = (0, mD.e)(null !== DD && void 0 !== DD ? DD : []);
              if (0 === aD.length) return null;
              return aD.map((DD => DD.map((DD => ED(TD[DD]))).join(", "))).join("; ")
            }(DD.variants, cD);
          return (0, kD.jsxs)("li", {
            children: [aD && (0, kD.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: aD
            }), DD.message, vD && (0, kD.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: cD("shaderPack:onlyIn", {
                variants: vD
              })
            })]
          }, ED)
        })), aD > 0 && (0, kD.jsx)("li", {
          children: cD("shaderPack:moreErrors", {
            count: String(aD)
          })
        })]
      })
    }

    function nD(DD) {
      let {
        className: ED,
        label: aD,
        diagnostics: mD,
        t: TD
      } = DD;
      return 0 === mD.length ? null : (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsxs)("div", {
          className: ED,
          children: [(0, kD.jsx)(cD.e, {
            name: "triangle-exclamation"
          }), " ", TD(aD)]
        }), (0, kD.jsx)(vD, {
          diagnostics: mD,
          t: TD
        })]
      })
    }
  },
  11077: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      f: () => jD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(8762),
      vD = aD(2025),
      nD = aD(1911),
      sD = aD(1522),
      ID = aD(11080),
      uD = aD(6827),
      yD = aD(8808),
      SD = aD(8825),
      CD = aD(1435);

    function FD(DD) {
      let {
        busy: ED,
        disabled: aD,
        onFiles: cD,
        footer: mD
      } = DD;
      const {
        t: ID
      } = (0, sD.H)(), {
        getRootProps: uD,
        getInputProps: yD,
        isDragActive: FD,
        open: jD
      } = (0, TD.b)({
        onDrop: cD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: aD
      });
      return (0, CD.jsxs)("div", {
        ...uD({
          className: kD()("ShaderPackDropZone", {
            ActiveDrag: FD,
            Disabled: aD
          })
        }),
        children: [(0, CD.jsx)("input", {
          ...yD({
            webkitdirectory: "true"
          })
        }), (0, CD.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [ED && (0, CD.jsx)(vD.c, {}), !ED && (0, CD.jsxs)(CD.Fragment, {
            children: [(0, CD.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, CD.jsx)(nD.e, {
                name: "up-from-bracket"
              })
            }), (0, CD.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: ID((0, SD.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, CD.jsx)(SD.e, {
              disabled: aD,
              openFolderPicker: jD,
              onFiles: cD
            })]
          })]
        }), mD && (0, CD.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: DD => {
            DD.preventDefault()
          },
          children: mD
        })]
      })
    }

    function jD(DD) {
      const {
        t: ED
      } = (0, sD.H)(), [aD, mD] = (0, cD.useState)(!1), [kD, TD] = (0, cD.useState)(null), vD = (0, cD.useRef)(!1);
      return {
        loading: aD,
        error: kD,
        setError: TD,
        onFiles: async function(aD) {
          if (!vD.current) {
            vD.current = !0, mD(!0), TD(null);
            try {
              await DD(await (0, ID.d)(aD))
            } catch (cD) {
              cD instanceof uD.d ? TD((0, yD.h)(ED, cD.translationKey, cD.params)) : (console.error("Failed to load the shader pack", cD), TD(ED("shaderPack:unexpectedError")))
            } finally {
              vD.current = !1, mD(!1)
            }
          }
        }
      }
    }
  },
  11135: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD
    });
    var cD = aD(70),
      mD = aD(11027),
      kD = aD(1522),
      TD = aD(11018),
      vD = aD(1435);
    const nD = "\ue000",
      sD = "\ue001",
      ID = new RegExp(`([${nD}${sD}])`);

    function uD(DD) {
      let {
        href: ED,
        text: aD
      } = DD;
      return (0, vD.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: ED,
        target: "_blank",
        rel: "noopener noreferrer",
        children: aD
      })
    }

    function yD(DD) {
      let {
        className: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)(), yD = aD("shaderPackListing:bloxdhubHelp", {
        site: nD,
        docs: sD
      }).split(ID);
      return (0, vD.jsx)("p", {
        className: ED,
        children: yD.map(((DD, ED) => DD === nD ? (0, vD.jsx)(uD, {
          href: mD.f,
          text: mD.c
        }, ED) : DD === sD ? (0, vD.jsx)(uD, {
          href: TD.d,
          text: aD("shaderPackListing:docsLinkText")
        }, ED) : (0, vD.jsx)(cD.Fragment, {
          children: DD
        }, ED)))
      })
    }
  },
  11018: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => PD,
      F: () => GD,
      H: () => yD,
      K: () => JD,
      L: () => qD,
      P: () => BD,
      Q: () => sD,
      R: () => vD,
      S: () => QD,
      V: () => rD,
      Z: () => jD,
      _: () => ND,
      d: () => nD,
      f: () => FD,
      g: () => MD,
      k: () => SD,
      n: () => tD,
      q: () => ID,
      r: () => KD,
      v: () => RD,
      w: () => uD,
      y: () => CD
    });
    var cD = aD(11027),
      mD = aD(412),
      kD = aD(7748),
      TD = aD(7976);
    const vD = `${TD.f}/publish`,
      nD = "/docs/shaders";

    function sD(DD) {
      return `${TD.f}/${encodeURIComponent(DD)}`
    }

    function ID(DD) {
      return DD.playerHasRank("developer") || DD.playerHasRank("admin")
    }
    const uD = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      yD = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function SD(DD, ED) {
      return DD.withFeatures.includes(ED) ? "with" : DD.withoutFeatures.includes(ED) ? "without" : null
    }

    function CD(DD) {
      return null === DD ? "with" : "with" === DD ? "without" : null
    }

    function FD(DD) {
      return "with" === DD ? "only" : null === DD ? "include" : void 0
    }

    function jD(DD, ED) {
      const aD = SD(DD, ED),
        cD = DD => DD.filter((DD => DD !== ED));
      return {
        withFeatures: null === aD ? [...DD.withFeatures, ED] : cD(DD.withFeatures),
        withoutFeatures: "with" === aD ? [...DD.withoutFeatures, ED] : cD(DD.withoutFeatures)
      }
    }
    const VD = "section",
      eD = "sort",
      bD = "filters",
      WD = "q",
      wD = "banned",
      MD = "popular",
      AD = "strict";

    function PD(DD) {
      var ED, aD, mD;
      const TD = DD.get(VD),
        vD = (null !== (ED = DD.get(bD)) && void 0 !== ED ? ED : AD).split(","),
        nD = DD.get(wD);
      return {
        section: "favourites" === TD || "mine" === TD ? TD : "explore",
        sort: null !== (aD = cD.v.find((ED => ED === DD.get(eD)))) && void 0 !== aD ? aD : MD,
        withFeatures: uD.filter((DD => vD.includes(DD) && !vD.includes(`-${DD}`))),
        withoutFeatures: uD.filter((DD => vD.includes(`-${DD}`))),
        searchQuery: (null === (mD = DD.get(WD)) || void 0 === mD ? void 0 : mD.slice(0, cD.J)) || null,
        pageNumber: (0, kD.h)(DD.get(kD.e)),
        banned: "only" === nD ? "with" : "include" === nD ? null : "without"
      }
    }

    function ND(DD, ED) {
      var aD;
      const cD = HD(ED);
      (0, kD.i)(DD, VD, "explore" === ED.section ? null : ED.section), (0, kD.i)(DD, eD, ED.sort === MD ? null : ED.sort), (0, kD.i)(DD, bD, cD === AD ? null : cD), (0, kD.i)(DD, WD, ED.searchQuery), (0, kD.i)(DD, wD, null !== (aD = FD(ED.banned)) && void 0 !== aD ? aD : null), (0, kD.k)(DD, ED.pageNumber)
    }

    function GD(DD) {
      const ED = new URLSearchParams;
      return ND(ED, {
        section: "explore",
        sort: MD,
        withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${TD.f}?${ED.toString()}`
    }

    function tD(DD) {
      return HD(DD) === AD
    }

    function KD(DD) {
      return null !== DD.searchQuery || "with" === DD.banned || HD(DD) !== AD
    }

    function HD(DD) {
      return uD.flatMap((ED => {
        const aD = SD(DD, ED);
        return "with" === aD ? [ED] : "without" === aD ? [`-${ED}`] : []
      })).join(",")
    }
    const QD = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      rD = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function qD(DD) {
      return Math.round(100 * Math.max(0, 1 - 1 / DD))
    }

    function BD(DD, ED, aD, mD) {
      const kD = [];
      DD.isBanned && kD.push({
        tone: "warning",
        text: mD("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: TD
      } = DD;
      if (null === DD.brokenError || TD && !TD.error || kD.push({
          tone: "warning",
          text: mD("shaderPackListing:ownerBroken"),
          detail: DD.brokenError
        }), null !== TD && void 0 !== TD && TD.error) kD.push({
        tone: "warning",
        text: mD(ED ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, cD.i)(TD.error) ? null : TD.error
      });
      else if (TD) {
        const DD = null === TD.renderNotBefore ? 0 : TD.renderNotBefore - aD,
          cD = String(Math.ceil(DD / 6e4)),
          vD = mD(ED ? DD > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : DD > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: cD
          });
        kD.push({
          tone: "info",
          text: vD,
          detail: null
        })
      }
      return DD.listed || kD.push({
        tone: "info",
        text: mD("shaderPackListing:ownerUnlisted"),
        detail: null
      }), kD
    }

    function JD(DD) {
      return Math.max(1, Math.round(DD / 1024))
    }

    function RD(DD, ED, aD) {
      return DD instanceof mD.e && DD.errorMessageForUser ? DD.errorMessageForUser : ED(aD)
    }
  },
  11104: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      shaderPackTextures: () => vD
    });
    var cD = aD(8818);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ED,
          textureNameToIndex: aD,
          textureAnimationData: kD
        } = DD;
        return mD ??= (0, cD.n)(aD, kD, ED), mD
      })), kD
    }

    function vD() {
      if (null === mD) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return mD
    }
  },
  11109: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => SD,
      g: () => uD
    });
    var cD = aD(6507),
      mD = aD(11115),
      kD = aD(11122),
      TD = aD(11104),
      vD = aD(765);
    const nD = 100,
      sD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.warnings) && void 0 !== ED ? ED : [],
        cD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && sD.some((ED => DD.message.includes(ED))) && aD.some((ED => ED.file === DD.file && ED.line === DD.line))));
      return cD ? {
        forWarnings: cD,
        errors: aD,
        warnings: []
      } : {
        forWarnings: cD,
        errors: DD.errors,
        warnings: aD
      }
    }

    function uD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.t)();
      return yD(DD, DD.gR(ED, (0, TD.shaderPackTextures)()), aD, cD)
    }
    async function yD(DD, ED, aD, mD) {
      if (ED.errors.length > 0) return CD(DD, ED.errors, ED);
      const kD = await
      function(DD) {
        return (0, vD.e)(DD, "validate the shader pack")
      }(mD);
      if (!kD) return null;
      if (void 0 !== aD && (0, cD.x)(aD)) return CD(DD, [], ED);
      const TD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (ED) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ED), null
        }
      }(kD);
      if (!TD) return null;
      let nD = !1;
      TD.lost.then((() => {
        nD = !0
      }));
      try {
        const aD = await Promise.all(ED.validationModules.map((ED => async function(DD, ED, aD) {
          ED.pushErrorScope("validation");
          const cD = ED.createShaderModule({
              code: aD.code
            }),
            mD = ED.popErrorScope(),
            {
              messages: kD
            } = await cD.getCompilationInfo(),
            TD = kD.filter((DD => "error" === DD.type)).map((ED => DD.mapValidationMessage(aD, ED))),
            vD = await mD;
          vD && 0 === TD.length && TD.push({
            file: null,
            line: 0,
            message: vD.message,
            variants: [aD.key]
          });
          return TD
        }(DD, TD, ED))));
        return nD ? null : CD(DD, DD.BX(aD.flat()), ED)
      } catch (sD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sD), null
      } finally {
        TD.destroy()
      }
    }
    async function SD(DD, ED) {
      var aD, cD;
      let nD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ED.gR((0, kD.storedShaderPackFiles)(DD), (0, TD.shaderPackTextures)());
      if (!(0, kD.shaderPackNeedsCheck)(DD, ED) || (0, kD.isOtherApiVersion)(DD) || null !== (aD = DD.validation) && void 0 !== aD && aD.failedInGame) return DD;
      const sD = await yD(ED, nD(), (0, mD.shippedPresetOf)(DD), (0, vD.t)());
      if (!sD) return DD;
      const ID = !1 === (null === (cD = DD.validation) || void 0 === cD ? void 0 : cD.ok) && !DD.validation.fromRecheck,
        uD = {
          ...DD,
          validation: ID ? sD : {
            ...sD,
            fromRecheck: !0
          }
        };
      return await (0, kD.replaceShaderPack)(DD, uD, ED) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), uD
    }

    function CD(DD, ED, aD) {
      return {
        headerVersion: (0, kD.pageShaderPackValidationVersion)(DD),
        ok: 0 === ED.length,
        errors: ED.slice(0, nD),
        moreErrors: Math.max(0, ED.length - nD),
        offInStrict: aD.offInStrict,
        warnings: aD.warnings
      }
    }
  },
  11027: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => TD,
      D: () => cD,
      F: () => yD,
      J: () => ID,
      K: () => wD,
      L: () => uD,
      P: () => sD,
      c: () => FD,
      d: () => VD,
      f: () => jD,
      h: () => SD,
      i: () => WD,
      m: () => CD,
      o: () => AD,
      p: () => nD,
      r: () => mD,
      u: () => MD,
      v: () => kD,
      w: () => vD
    });
    const cD = ["forest", "desert", "water", "night", "cave"];
    const mD = {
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
      kD = ["popular", "updated", "newest"],
      TD = 3,
      vD = 32,
      nD = 300;

    function sD(DD, ED) {
      return DD.slice(0, ED).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ID = 64,
      uD = 512,
      yD = 18e5;

    function SD(DD) {
      const ED = DD,
        aD = null === ED || void 0 === ED ? void 0 : ED.files;
      return "number" === typeof(null === ED || void 0 === ED ? void 0 : ED.apiVersion) && "string" === typeof ED.name && (null === ED.author || "string" === typeof ED.author) && (void 0 === ED.keepCircleShadows || "boolean" === typeof ED.keepCircleShadows) && "object" === typeof aD && null !== aD && Object.values(aD).every((DD => "string" === typeof DD))
    }

    function CD(DD, ED) {
      return {
        apiVersion: ED.apiVersion,
        name: DD.name,
        author: DD.ownerName,
        description: DD.description || null,
        keepCircleShadows: !0 === ED.keepCircleShadows
      }
    }
    const FD = "Bloxdhub",
      jD = "https://bloxdhub.com/shaders";

    function VD(DD) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
    }
    const eD = "Screenshot generation failed.",
      bD = "Its screenshots couldn't be generated:";

    function WD(DD) {
      var ED;
      return DD === eD || null !== (ED = null === DD || void 0 === DD ? void 0 : DD.startsWith(bD)) && void 0 !== ED && ED
    }

    function wD(DD, ED) {
      return `shaderPacks/${DD}/${ED}.json`
    }

    function MD(DD, ED, aD, cD) {
      return null === ED.renderId ? AD(DD, ED.baselineVersion, aD, cD) : `${DD}/${function(DD,ED,aD,cD){return`shaderPacks/${DD}/${ED}/${aD}-${cD}.webp`}(ED.packId,ED.renderId,aD,cD)}`
    }

    function AD(DD, ED, aD, cD) {
      return `${DD}/${function(DD,ED,aD){return`shaderPacks/baseline/${DD}/${ED}-${aD}.webp`}(ED,aD,cD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);