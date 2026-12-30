export const id = 199;
export const ids = [199, 206];
export const modules = {
  45394: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      ShaderPackCategory: () => bH
    });
    var dm = Um(50),
      xm = Um(1946),
      Am = Um(1471),
      Dm = Um(92),
      Bm = Um(11061),
      Pm = Um(977),
      Lm = Um(6419),
      Fm = Um(11107),
      hm = Um(11093),
      bm = Um(11114),
      am = Um(11102),
      km = Um(6392),
      Rm = Um(6431),
      lm = Um(7951),
      Im = Um(11116),
      Nm = Um(11135),
      sm = Um(5755),
      pm = Um(8809),
      Mm = Um(6413),
      Km = Um(6435);
    const Qm = ["none", ...am.SHADER_PACK_PRESETS, "custom"];

    function qm(mm, Hm) {
      return null === mm && Hm ? "low" : function(mm) {
        return null === mm ? "none" : (0, am.isShaderPackPreset)(mm.preset) ? mm.preset : "custom"
      }(mm)
    }

    function cm(mm, Hm, Um) {
      return "low" === mm && Km.c && (Um || null !== Hm && (0, Km.e)(Hm))
    }

    function Xm(mm, Hm) {
      return mm ? "checking" : !1 === Hm ? "noWebGpu" : "unchecked"
    }

    function tm(mm, Hm) {
      const Um = (0, Fm.storedPackOutcome)(mm, Hm);
      return "none" !== Um.kind || "noCompiler" === Um.reason || "presetOff" === Um.reason && null !== mm && null !== Hm && (0, Fm.shaderPackNeedsCheck)(mm, Hm)
    }
    var jm = Um(1361);
    const Zm = {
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

    function Cm(mm) {
      let {
        value: Hm,
        onChange: Um,
        busy: dm,
        presetsDisabled: xm,
        lowOffered: Am = !1,
        onlyNone: Dm,
        ownPackName: Bm,
        t: Pm
      } = mm;
      const Lm = Qm.map((mm => {
        const Hm = Zm[mm];
        return {
          value: mm,
          label: (0, jm.jsxs)(jm.Fragment, {
            children: [(0, jm.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Pm(Hm.title)
            }), (0, jm.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === mm && null !== Bm ? (0, pm.i)(Pm, "shaderPack:customSubtitlePack", {
                name: Bm
              }) : Pm(Hm.subtitle)
            })]
          }),
          disabled: dm || Dm && "none" !== mm || (0, am.isShaderPackPreset)(mm) && xm && !("low" === mm && Am)
        }
      }));
      return (0, jm.jsx)(sm.e, {
        className: "ShaderPackChoices",
        options: Lm,
        value: Hm,
        onChange: Um,
        ariaLabel: Pm("settingsMenu:shaderPack")
      })
    }
    var nm = Um(11050),
      om = Um(2008),
      zm = Um(1997),
      Jm = Um(14),
      um = Um(2704),
      Tm = Um(2179),
      em = Um(1321),
      Sm = Um(1336),
      rm = Um(106),
      gm = Um(10924);

    function ym() {
      const {
        gameState: mm
      } = (0, Jm.l)(["gameState"]);
      return "landingPage" === mm || "studio" === mm ? "inPlace" : Dm.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Em() {
      const {
        pathname: mm,
        search: Hm
      } = (0, om.q)();
      return function() {
        let {
          returnPath: Um = `${mm}${Hm}`,
          leavesGame: dm = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, lm.c)(Um, !dm && (0, Sm.r)(em.d.stack())), (0, Tm.d)()
      }
    }

    function Vm(mm) {
      const Hm = Em(),
        Um = (0, zm.useNavigatePreserveSearch)(),
        xm = (0, dm.useRef)(!1);
      return dm => {
        if ("newTab" !== mm) return "inPlace" === mm ? (Hm(), void Um(dm)) : void(xm.current || (xm.current = !0, async function() {
          const mm = "shaderPackListing:leaveGameToBrowse";
          return um.gameBridge.latest("connectedGame").replay ? (0, gm.c)(mm) : (0, gm.g)(mm)
        }().then((mm => {
          mm && (Hm({
            returnPath: "/",
            leavesGame: !0
          }), Um(dm))
        })).finally((() => {
          xm.current = !1
        }))));
        window.open(rm.currentUrl.mergeSearchParamsInto(dm), "_blank", "noopener")
      }
    }

    function Wm(mm) {
      let {
        to: Hm,
        className: Um,
        children: dm
      } = mm;
      const xm = ym(),
        Am = Em(),
        Dm = Vm(xm);
      return "leaveGame" === xm ? (0, jm.jsx)("a", {
        className: Um,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Dm(Hm)
        },
        onKeyDown: mm => {
          "Enter" === mm.key && mm.target === mm.currentTarget && (mm.preventDefault(), Dm(Hm))
        },
        children: dm
      }) : (0, jm.jsx)(zm.LinkPreserveSearch, {
        to: Hm,
        className: Um,
        target: "newTab" === xm ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === xm && Am()
        },
        children: dm
      })
    }
    var Om = Um(1319),
      fm = Um.n(Om),
      Gm = Um(8811),
      wm = Um(1844),
      Ym = Um(11047);
    const im = {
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
      mH = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function HH(mm, Hm, Um) {
      const dm = void 0 !== Hm.preset ? mH[mm] : void 0;
      return void 0 !== dm ? dm : "failed" === mm && Um ? "shaderPack:notThisBrowser" : "failedRecheck" === mm && Hm.listing ? "shaderPack:statusFailedRecheckListed" : im[mm]
    }

    function UH(mm) {
      var Hm, Um;
      let {
        stored: dm,
        checking: xm,
        webGpuUsable: Am,
        changePending: Dm,
        compiler: Bm,
        t: Pm
      } = mm;
      const Lm = function(mm, Hm, Um, dm, xm) {
          const Am = (0, Fm.storedPackOutcome)(mm, xm);
          return "none" === Am.kind ? "noCompiler" === Am.reason ? Hm ? "checking" : "noCompiler" : "presetOff" === Am.reason ? (0, Fm.shaderPackNeedsCheck)(mm, xm) ? Xm(Hm, Um) : "failedRecheck" : "otherApiVersion" === Am.reason ? "wrongApiVersion" : "failed" : (0, Mm.x)() ? "harnessBuild" : "blocked" === Am.kind ? (0, Fm.shaderPackNeedsCheck)(mm, xm) ? Xm(Hm, Um) : "failedRecheck" : !1 !== Um || Km.c && (0, Km.e)(mm) ? dm ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(dm, xm, Am, Dm, Bm),
        bm = "failed" === Lm || "failedRecheck" === Lm,
        am = bm || "wrongApiVersion" === Lm || "noCompiler" === Lm,
        km = "ready" === Lm || "readyAfterReload" === Lm,
        Rm = km ? dm.validation.offInStrict : [],
        lm = bm ? (0, hm.b)(dm.validation) : null,
        Im = null !== (Hm = null === lm || void 0 === lm ? void 0 : lm.warnings) && void 0 !== Hm ? Hm : km && null !== (Um = dm.validation.warnings) && void 0 !== Um ? Um : [];
      return (0, jm.jsxs)(jm.Fragment, {
        children: [(0, jm.jsxs)("div", {
          className: fm()("ShaderPackStatus", {
            Ready: "ready" === Lm,
            Failed: am
          }),
          children: ["ready" === Lm && (0, jm.jsx)(wm.d, {
            name: "circle-check"
          }), am && (0, jm.jsx)(wm.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Lm ? (0, Mm.h)() : Pm(HH(Lm, dm, !0 === (null === lm || void 0 === lm ? void 0 : lm.forWarnings)), {
            packVersion: String(dm.manifest.apiVersion),
            version: String(Gm.d)
          })]
        }), lm && (0, jm.jsx)(Ym.b, {
          diagnostics: lm.errors,
          more: dm.validation.moreErrors,
          t: Pm
        }), (0, jm.jsx)(Ym.c, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Rm,
          t: Pm
        }), (0, jm.jsx)(Ym.c, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Im,
          t: Pm
        })]
      })
    }

    function dH(mm) {
      let {
        webGpuUsable: Hm,
        changePending: Um,
        t: dm
      } = mm;
      const xm = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== mm || Km.c ? Hm ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(Hm, Um);
      return (0, jm.jsxs)("div", {
        className: fm()("ShaderPackStatus", {
          Ready: "ready" === xm
        }),
        children: ["ready" === xm && (0, jm.jsx)(wm.d, {
          name: "circle-check"
        }), dm(im[xm])]
      })
    }
    var xH = Um(1972),
      AH = Um(1063),
      DH = Um(11010);

    function BH(mm) {
      let {
        pack: Hm,
        keptAside: Um,
        removeDisabled: dm,
        xJ: Am,
        paused: Dm,
        t: Bm,
        ...Pm
      } = mm;
      const {
        name: Lm,
        author: Fm,
        description: hm
      } = Hm.manifest;
      return (0, jm.jsxs)("div", {
        className: fm()("SettingBox ShaderPackSummary", {
          KeptAside: Um
        }),
        children: [(0, jm.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, jm.jsxs)("div", {
            children: [(0, jm.jsx)("div", {
              className: "ShaderPackName",
              children: Lm
            }), Fm && (0, jm.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, pm.i)(Bm, "shaderPack:byAuthor", {
                author: Fm
              })
            }), hm && (0, jm.jsx)("div", {
              className: "ShaderPackDescription",
              children: hm
            }), Hm.listing && (0, jm.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, jm.jsx)(Wm, {
                to: (0, DH.P)(Hm.listing.packId),
                className: "ShaderPackListingLink",
                children: Bm("shaderPackListing:openPackPage")
              })
            })]
          }), (0, jm.jsx)(xm.Q, {
            disabled: dm,
            onClick: Am,
            children: Bm("shaderPack:removePack")
          })]
        }), !Um && !Dm && (0, jm.jsx)(UH, {
          stored: Hm,
          t: Bm,
          ...Pm
        })]
      })
    }
    var PH = Um(39948);
    const LH = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function FH(mm) {
      const [Hm, Um] = (0, dm.useState)(mm);
      return (0, dm.useEffect)((() => {
        function Hm() {
          Um(mm())
        }
        return Hm(), (0, Rm.subscribeShaderPackPresetV2)(Hm)
      }), [mm]), Hm
    }

    function hH(mm) {
      return null !== mm && void 0 === mm.preset ? mm : null
    }

    function bH(mm) {
      var Hm;
      let {
        setApplySettingsCallback: Um
      } = mm;
      const {
        t: sm
      } = (0, Am.I)(), pm = Vm(ym()), [Mm, Km] = (0, dm.useState)(null), Qm = FH(Rm.shaderPackPresetV2ShowsLow) && null === Mm, Xm = FH(Rm.shaderPackPresetV2OffersLow), Zm = (0, dm.useRef)(!1);
      (0, dm.useEffect)((() => {
        Qm && (Zm.current = !0)
      }), [Qm]);
      const [om, zm] = (0, dm.useState)(null), [Jm, um] = (0, dm.useState)(null), [Tm, em] = (0, dm.useState)(null), [Sm] = (0, dm.useState)(Pm.f), [rm, gm] = (0, dm.useState)(!1), [Em, Om] = (0, dm.useState)(!0), [fm, Gm] = (0, dm.useState)(!1), wm = (0, AH.e)(), [Ym, im] = (0, dm.useState)(null), {
        loading: mH,
        error: HH,
        setError: DH,
        onFiles: bH
      } = (0, nm.e)((async mm => {
        const Hm = await (0, Bm.loadPageShaderPackCompiler)();
        if (!Hm) return void DH(sm("shaderPack:compilerUnavailable"));
        um(Hm);
        const Um = (0, Fm.toStoredShaderPack)(mm, await (0, hm.i)(Hm, mm.files));
        await (0, Fm.saveShaderPack)(Um, Hm) ? (zm(null), Km(Um), aH(Mm, Um, Hm)) : DH(sm("shaderPack:saveFailed"))
      }));

      function aH(mm, Hm, dm) {
        (0, Rm.noteShaderPackPresetV2Changed)(),
        function(mm, Hm, Um, dm) {
          return Um || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || tm(mm, dm) || tm(Hm, dm)
        }(mm, Hm, (0, Lm.b)(), dm, Zm.current) && ((0, Lm.c)(), Um(Nm.i))
      }
      async function kH(mm, Hm) {
        Om(!0), im(mm), DH(null);
        try {
          await Hm()
        } catch (Um) {
          console.error("Failed to change the shader pack", Um), DH(sm("shaderPack:unexpectedError"))
        } finally {
          Om(!1), im(null)
        }
      }(0, dm.useEffect)((() => {
        let mm = !1;
        return async function() {
          const Hm = (0, Dm.hasUsableWebGpuAdapter)(),
            [Um, dm] = await Promise.all([(0, bm.f)(), (0, Fm.loadOwnShaderPack)()]);
          if (mm) return;
          Km(Um), zm(dm), Gm(!0), Om(!1);
          const xm = null !== Um ? (0, Bm.loadPageShaderPackCompiler)() : null,
            Am = await Hm;
          if (mm) return;
          em(Am), Am || (0, PH.f)().then((Hm => {
            mm || gm(Hm)
          }));
          const Pm = await xm;
          if (mm) return;
          if (um(Pm), null === Um || null === Pm) return;
          const Lm = await (0, am.withCurrentPreset)(Um, Pm),
            km = Am && !(0, AH.e)() && (0, Fm.shaderPackNeedsCheck)(Lm, Pm) ? await (0, hm.f)(Lm, Pm) : Lm;
          mm || km === Um || Km((mm => mm === Um ? km : mm))
        }().catch((Hm => {
          console.error("Failed to load the stored shader pack", Hm), mm || DH(sm("shaderPack:unexpectedError"))
        })).finally((() => {
          mm || (Om(!1), Gm(!1))
        })), () => {
          mm = !0
        }
      }), []);
      const RH = null !== Ym && void 0 !== Ym ? Ym : Em ? null : qm(Mm, Qm),
        lH = hH(Mm),
        IH = null !== lH && void 0 !== lH ? lH : om,
        NH = {
          checking: fm,
          webGpuUsable: Tm,
          changePending: (0, Lm.b)(),
          compiler: Jm,
          t: sm
        };
      return (0, jm.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, jm.jsx)("div", {
          className: "ShaderPackIntro",
          children: sm("shaderPack:intro")
        }), (0, jm.jsx)(Cm, {
          value: RH,
          onChange: function(mm) {
            const Hm = qm(Mm, Qm);
            mm !== Hm && ("custom" === mm && null === om || (0, xH.reportAnalyticsClick)({
              id: LH[mm],
              value: Hm
            }), "custom" !== mm ? function(mm) {
              if ("low" === mm && Xm) return kH("low", (async () => {
                if (!await (0, Fm.switchShaderPack)(null, Jm)) return void DH(sm("shaderPack:saveFailed"));
                (0, Rm.noteShaderPackPresetV2BackToArm)();
                const mm = hH(Mm);
                null !== mm && zm(mm), Km(null), (0, Lm.c)(), Um(Nm.i)
              }));
              kH(mm, (async () => {
                let Hm = Jm,
                  Um = null;
                if ("none" !== mm) {
                  if (Hm = await (0, Bm.loadPageShaderPackCompiler)(), !Hm) return void DH(sm("shaderPack:compilerUnavailable"));
                  um(Hm);
                  const dm = await (0, am.loadShaderPackPreset)(mm);
                  Um = (0, am.toStoredPreset)(dm, await (0, hm.i)(Hm, dm.files, mm), mm)
                }
                if (!await (0, Fm.switchShaderPack)(Um, Hm)) return void DH(sm("shaderPack:saveFailed"));
                "low" === mm && (0, km.noteLowPresetChosen)();
                const dm = hH(Mm);
                null !== dm && zm(dm), Km(Um), aH(wm ? null : Mm, Um, Hm)
              }))
            }(mm) : null !== om ? kH("custom", (async () => {
              const mm = null !== Jm && void 0 !== Jm ? Jm : await (0, Bm.loadPageShaderPackCompiler)();
              um(mm);
              const Hm = await (0, Fm.restoreOwnShaderPack)(mm);
              if (null !== Hm) {
                if (zm(null), Km(Hm), aH(Mm, Hm, mm), Tm && null !== mm && (0, Fm.shaderPackNeedsCheck)(Hm, mm)) {
                  Gm(!0);
                  try {
                    const Um = await (0, hm.f)(Hm, mm);
                    Km((mm => mm === Hm ? Um : mm))
                  } finally {
                    Gm(!1)
                  }
                }
              } else DH(sm("shaderPack:saveFailed"))
            })) : pm(lm.f))
          },
          busy: Em || mH,
          presetsDisabled: fm || !0 !== Tm,
          lowOffered: Xm,
          onlyNone: wm,
          ownPackName: null !== (Hm = null === IH || void 0 === IH ? void 0 : IH.manifest.name) && void 0 !== Hm ? Hm : null,
          t: sm
        }), wm ? (0, jm.jsx)("div", {
          className: "SettingsBoxWarning",
          children: sm(null !== Mm ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Tm && !cm(RH, Mm, Xm) && (0, jm.jsx)("div", {
          className: "SettingsBoxWarning",
          children: sm(Sm ? "shaderPack:needsWebGpuDisabledUntilRestart" : rm ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== HH && (0, jm.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [sm("general:error"), ": ", HH]
        }), (0, am.isShaderPackPreset)(RH) && !wm && (0, jm.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Mm || void 0 === Mm ? void 0 : Mm.preset) === RH && null === Ym ? (0, jm.jsx)(UH, {
            stored: Mm,
            ...NH
          }) : Qm && null === Ym ? (0, jm.jsx)(dH, {
            webGpuUsable: Tm,
            changePending: (0, Lm.b)(),
            t: sm
          }) : (0, jm.jsx)("div", {
            className: "ShaderPackStatus",
            children: sm("shaderPack:statusChecking")
          })
        }), (0, jm.jsx)(Wm, {
          to: lm.f,
          className: "ShaderPackBrowseLink",
          children: (0, jm.jsx)(xm.h, {
            className: "ShaderPackBrowseButton",
            children: sm("shaderPackListing:browse")
          })
        }), IH && (0, jm.jsx)(BH, {
          pack: IH,
          keptAside: null === lH,
          removeDisabled: Em || mH,
          xJ: function() {
            return kH(null, (async () => {
              if (null === hH(Mm)) return await (0, Fm.forgetOwnShaderPack)(), void zm(null);
              await (0, Fm.removeShaderPack)(), Km(null), aH(wm ? null : Mm, null, Jm)
            }))
          },
          paused: wm,
          ...NH
        }), (0, jm.jsx)(nm.b, {
          busy: Em || mH || fm,
          disabled: Em || mH || fm || !0 !== Tm || wm,
          onFiles: bH,
          footer: Dm.featureFlags.isOwnTopLevelSite && (0, jm.jsx)(Im.b, {
            className: "ShaderPackCategoryHelp"
          })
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
  11010: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Xm,
      E: () => bm,
      H: () => Jm,
      J: () => om,
      L: () => zm,
      P: () => Lm,
      R: () => Bm,
      V: () => Cm,
      Z: () => nm,
      ab: () => lm,
      b: () => Pm,
      c: () => Rm,
      cb: () => cm,
      d: () => Km,
      g: () => am,
      k: () => tm,
      n: () => Fm,
      q: () => jm,
      t: () => um,
      x: () => hm,
      y: () => km,
      z: () => qm
    });
    var dm = Um(11013),
      xm = Um(454),
      Am = Um(7684),
      Dm = Um(7951);
    const Bm = `${Dm.f}/publish`,
      Pm = "/docs/shaders";

    function Lm(mm) {
      return `${Dm.f}/${encodeURIComponent(mm)}`
    }

    function Fm(mm) {
      return mm.playerHasRank("developer") || mm.playerHasRank("admin")
    }
    const hm = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      bm = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function am(mm, Hm) {
      return mm.withFeatures.includes(Hm) ? "with" : mm.withoutFeatures.includes(Hm) ? "without" : null
    }

    function km(mm) {
      return null === mm ? "with" : "with" === mm ? "without" : null
    }

    function Rm(mm) {
      return "with" === mm ? "only" : null === mm ? "include" : void 0
    }

    function lm(mm, Hm) {
      const Um = am(mm, Hm),
        dm = mm => mm.filter((mm => mm !== Hm));
      return {
        withFeatures: null === Um ? [...mm.withFeatures, Hm] : dm(mm.withFeatures),
        withoutFeatures: "with" === Um ? [...mm.withoutFeatures, Hm] : dm(mm.withoutFeatures)
      }
    }
    const Im = "section",
      Nm = "sort",
      sm = "filters",
      pm = "q",
      Mm = "banned",
      Km = "popular",
      Qm = "strict";

    function qm(mm) {
      var Hm, Um, xm;
      const Dm = mm.get(Im),
        Bm = (null !== (Hm = mm.get(sm)) && void 0 !== Hm ? Hm : Qm).split(","),
        Pm = mm.get(Mm);
      return {
        section: "favourites" === Dm || "mine" === Dm ? Dm : "explore",
        sort: null !== (Um = dm.E.find((Hm => Hm === mm.get(Nm)))) && void 0 !== Um ? Um : Km,
        withFeatures: hm.filter((mm => Bm.includes(mm) && !Bm.includes(`-${mm}`))),
        withoutFeatures: hm.filter((mm => Bm.includes(`-${mm}`))),
        searchQuery: (null === (xm = mm.get(pm)) || void 0 === xm ? void 0 : xm.slice(0, dm.M)) || null,
        pageNumber: (0, Am.f)(mm.get(Am.e)),
        banned: "only" === Pm ? "with" : "include" === Pm ? null : "without"
      }
    }

    function cm(mm, Hm) {
      var Um;
      const dm = Zm(Hm);
      (0, Am.j)(mm, Im, "explore" === Hm.section ? null : Hm.section), (0, Am.j)(mm, Nm, Hm.sort === Km ? null : Hm.sort), (0, Am.j)(mm, sm, dm === Qm ? null : dm), (0, Am.j)(mm, pm, Hm.searchQuery), (0, Am.j)(mm, Mm, null !== (Um = Rm(Hm.banned)) && void 0 !== Um ? Um : null), (0, Am.l)(mm, Hm.pageNumber)
    }

    function Xm(mm) {
      const Hm = new URLSearchParams;
      return cm(Hm, {
        section: "explore",
        sort: Km,
        withFeatures: "strict" === mm ? [mm] : [mm, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Dm.f}?${Hm.toString()}`
    }

    function tm(mm) {
      return Zm(mm) === Qm
    }

    function jm(mm) {
      return null !== mm.searchQuery || "with" === mm.banned || Zm(mm) !== Qm
    }

    function Zm(mm) {
      return hm.flatMap((Hm => {
        const Um = am(mm, Hm);
        return "with" === Um ? [Hm] : "without" === Um ? [`-${Hm}`] : []
      })).join(",")
    }
    const Cm = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      nm = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function om(mm) {
      return Math.round(100 * Math.max(0, 1 - 1 / mm))
    }

    function zm(mm, Hm, Um, xm) {
      const Am = [];
      mm.isBanned && Am.push({
        tone: "warning",
        text: xm("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Dm
      } = mm;
      if (null === mm.brokenError || Dm && !Dm.error || Am.push({
          tone: "warning",
          text: xm("shaderPackListing:ownerBroken"),
          detail: mm.brokenError
        }), null !== Dm && void 0 !== Dm && Dm.error) Am.push({
        tone: "warning",
        text: xm(Hm ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, dm.o)(Dm.error) ? null : Dm.error
      });
      else if (Dm) {
        const mm = null === Dm.renderNotBefore ? 0 : Dm.renderNotBefore - Um,
          dm = String(Math.ceil(mm / 6e4)),
          Bm = xm(Hm ? mm > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : mm > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: dm
          });
        Am.push({
          tone: "info",
          text: Bm,
          detail: null
        })
      }
      return mm.listed || Am.push({
        tone: "info",
        text: xm("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Am
    }

    function Jm(mm) {
      return Math.max(1, Math.round(mm / 1024))
    }

    function um(mm, Hm, Um) {
      return mm instanceof xm.b && mm.errorMessageForUser ? mm.errorMessageForUser : Hm(Um)
    }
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
  11013: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => xm,
      C: () => Km,
      E: () => Am,
      G: () => Bm,
      H: () => Dm,
      K: () => dm,
      L: () => bm,
      M: () => Fm,
      Q: () => Mm,
      R: () => hm,
      U: () => Lm,
      e: () => Rm,
      f: () => Im,
      i: () => lm,
      k: () => am,
      o: () => pm,
      q: () => km,
      u: () => Qm,
      x: () => Pm
    });
    const dm = ["forest", "desert", "water", "night", "cave"];
    const xm = {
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
      Am = ["popular", "updated", "newest"],
      Dm = 3,
      Bm = 32,
      Pm = 300;

    function Lm(mm, Hm) {
      return mm.slice(0, Hm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Fm = 64,
      hm = 512,
      bm = 18e5;

    function am(mm) {
      const Hm = mm,
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.files;
      return "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.apiVersion) && "string" === typeof Hm.name && (null === Hm.author || "string" === typeof Hm.author) && (void 0 === Hm.keepCircleShadows || "boolean" === typeof Hm.keepCircleShadows) && "object" === typeof Um && null !== Um && Object.values(Um).every((mm => "string" === typeof mm))
    }

    function km(mm, Hm) {
      return {
        apiVersion: Hm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === Hm.keepCircleShadows
      }
    }
    const Rm = "Bloxdhub",
      lm = "https://bloxdhub.com/shaders";

    function Im(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Nm = "Screenshot generation failed.",
      sm = "Its screenshots couldn't be generated:";

    function pm(mm) {
      var Hm;
      return mm === Nm || null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.startsWith(sm)) && void 0 !== Hm && Hm
    }

    function Mm(mm, Hm) {
      return `shaderPacks/${mm}/${Hm}.json`
    }

    function Km(mm, Hm, Um, dm) {
      return null === Hm.renderId ? Qm(mm, Hm.baselineVersion, Um, dm) : `${mm}/${function(mm,Hm,Um,dm){return`shaderPacks/${mm}/${Hm}/${Um}-${dm}.webp`}(Hm.packId,Hm.renderId,Um,dm)}`
    }

    function Qm(mm, Hm, Um, dm) {
      return `${mm}/${function(mm,Hm,Um){return`shaderPacks/baseline/${mm}/${Hm}-${Um}.webp`}(Hm,Um,dm)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);