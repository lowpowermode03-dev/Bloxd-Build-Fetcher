export const id = 200;
export const ids = [200, 207];
export const modules = {
  44990: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      ShaderPackCategory: () => yx
    });
    var am = Qm(54),
      Xm = Qm(1934),
      Om = Qm(16),
      nm = Qm(1469),
      gm = Qm(89),
      Ym = Qm(11064),
      cm = Qm(989),
      Km = Qm(6493),
      ym = Qm(11093),
      em = Qm(11082),
      Fm = Qm(11097),
      bm = Qm(11086),
      Vm = Qm(6464),
      Dm = Qm(6511),
      um = Qm(7966),
      Pm = Qm(11101),
      tm = Qm(11133),
      Jm = Qm(5911),
      Am = Qm(8750),
      Zm = Qm(6485),
      km = Qm(6520);
    const om = ["none", ...bm.SHADER_PACK_PRESETS, "custom"];

    function Sm(mm, xm) {
      return null === mm && xm ? "low" : function(mm) {
        return null === mm ? "none" : (0, bm.isShaderPackPreset)(mm.preset) ? mm.preset : "custom"
      }(mm)
    }

    function Tm(mm, xm, Qm) {
      return "low" === mm && km.e && (Qm || null !== xm && (0, km.j)(xm))
    }

    function rm(mm, xm) {
      return mm ? "checking" : !1 === xm ? "noWebGpu" : "unchecked"
    }

    function dm(mm, xm) {
      const Qm = (0, ym.storedPackOutcome)(mm, xm);
      return "none" !== Qm.kind || "noCompiler" === Qm.reason || "presetOff" === Qm.reason && null !== mm && null !== xm && (0, ym.shaderPackNeedsCheck)(mm, xm)
    }
    var sm = Qm(1375);
    const Gm = {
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

    function fm(mm) {
      let {
        value: xm,
        onChange: Qm,
        busy: am,
        presetsDisabled: Xm,
        lowOffered: Om = !1,
        onlyNone: nm,
        ownPackName: gm,
        t: Ym
      } = mm;
      const cm = om.map((mm => {
        const xm = Gm[mm];
        return {
          value: mm,
          label: (0, sm.jsxs)(sm.Fragment, {
            children: [(0, sm.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Ym(xm.title)
            }), (0, sm.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === mm && null !== gm ? (0, Am.i)(Ym, "shaderPack:customSubtitlePack", {
                name: gm
              }) : Ym(xm.subtitle)
            })]
          }),
          disabled: am || nm && "none" !== mm || (0, bm.isShaderPackPreset)(mm) && Xm && !("low" === mm && Om)
        }
      }));
      return (0, sm.jsx)(Jm.d, {
        className: "ShaderPackChoices",
        options: cm,
        value: xm,
        onChange: Qm,
        ariaLabel: Ym("settingsMenu:shaderPack")
      })
    }
    var hm = Qm(11048),
      Um = Qm(2014),
      Nm = Qm(2007),
      wm = Qm(2695),
      Im = Qm(2162),
      Em = Qm(1351),
      Bm = Qm(1361),
      pm = Qm(102),
      lm = Qm(10909);

    function Mm() {
      const {
        gameState: mm
      } = (0, Om.s)(["gameState"]);
      return "landingPage" === mm || "studio" === mm ? "inPlace" : gm.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function im() {
      const {
        pathname: mm,
        search: xm
      } = (0, Um.s)();
      return function() {
        let {
          returnPath: Qm = `${mm}${xm}`,
          leavesGame: am = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, um.c)(Qm, !am && (0, Bm.q)(Em.d.stack())), (0, Im.k)()
      }
    }

    function Wm(mm) {
      const xm = im(),
        Qm = (0, Nm.useNavigatePreserveSearch)(),
        Xm = (0, am.useRef)(!1);
      return am => {
        if ("newTab" !== mm) return "inPlace" === mm ? (xm(), void Qm(am)) : void(Xm.current || (Xm.current = !0, async function() {
          const mm = "shaderPackListing:leaveGameToBrowse";
          return wm.gameBridge.latest("connectedGame").replay ? (0, lm.c)(mm) : (0, lm.e)(mm)
        }().then((mm => {
          mm && (xm({
            returnPath: "/",
            leavesGame: !0
          }), Qm(am))
        })).finally((() => {
          Xm.current = !1
        }))));
        window.open(pm.currentUrl.mergeSearchParamsInto(am), "_blank", "noopener")
      }
    }

    function jm(mm) {
      let {
        to: xm,
        className: Qm,
        children: am
      } = mm;
      const Xm = Mm(),
        Om = im(),
        nm = Wm(Xm);
      return "leaveGame" === Xm ? (0, sm.jsx)("a", {
        className: Qm,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          nm(xm)
        },
        onKeyDown: mm => {
          "Enter" === mm.key && mm.target === mm.currentTarget && (mm.preventDefault(), nm(xm))
        },
        children: am
      }) : (0, sm.jsx)(Nm.LinkPreserveSearch, {
        to: xm,
        className: Qm,
        target: "newTab" === Xm ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Xm && Om()
        },
        children: am
      })
    }
    var qm = Qm(1349),
      zm = Qm.n(qm),
      Lm = Qm(8753),
      Cm = Qm(1835),
      Rm = Qm(11039);
    const Hm = {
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
      mx = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function xx(mm, xm, Qm) {
      const am = void 0 !== xm.preset ? mx[mm] : void 0;
      return void 0 !== am ? am : "failed" === mm && Qm ? "shaderPack:notThisBrowser" : "failedRecheck" === mm && xm.listing ? "shaderPack:statusFailedRecheckListed" : Hm[mm]
    }

    function Qx(mm) {
      var xm, Qm;
      let {
        stored: am,
        checking: Xm,
        webGpuUsable: Om,
        changePending: nm,
        compiler: gm,
        t: Ym
      } = mm;
      const cm = function(mm, xm, Qm, am, Xm) {
          const Om = (0, ym.storedPackOutcome)(mm, Xm);
          return "none" === Om.kind ? "noCompiler" === Om.reason ? xm ? "checking" : "noCompiler" : "presetOff" === Om.reason ? (0, ym.shaderPackNeedsCheck)(mm, Xm) ? rm(xm, Qm) : "failedRecheck" : "otherApiVersion" === Om.reason ? "wrongApiVersion" : "failed" : (0, Zm.u)() ? "harnessBuild" : "blocked" === Om.kind ? (0, ym.shaderPackNeedsCheck)(mm, Xm) ? rm(xm, Qm) : "failedRecheck" : !1 !== Qm || km.e && (0, km.j)(mm) ? am ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(am, Xm, Om, nm, gm),
        Km = "failed" === cm || "failedRecheck" === cm,
        Fm = Km || "wrongApiVersion" === cm || "noCompiler" === cm,
        bm = "ready" === cm || "readyAfterReload" === cm,
        Vm = bm ? am.validation.offInStrict : [],
        Dm = Km ? (0, em.c)(am.validation) : null,
        um = null !== (xm = null === Dm || void 0 === Dm ? void 0 : Dm.warnings) && void 0 !== xm ? xm : bm && null !== (Qm = am.validation.warnings) && void 0 !== Qm ? Qm : [];
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsxs)("div", {
          className: zm()("ShaderPackStatus", {
            Ready: "ready" === cm,
            Failed: Fm
          }),
          children: ["ready" === cm && (0, sm.jsx)(Cm.d, {
            name: "circle-check"
          }), Fm && (0, sm.jsx)(Cm.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === cm ? (0, Zm.f)() : Ym(xx(cm, am, !0 === (null === Dm || void 0 === Dm ? void 0 : Dm.forWarnings)), {
            packVersion: String(am.manifest.apiVersion),
            version: String(Lm.d)
          })]
        }), Dm && (0, sm.jsx)(Rm.b, {
          diagnostics: Dm.errors,
          more: am.validation.moreErrors,
          t: Ym
        }), (0, sm.jsx)(Rm.f, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Vm,
          t: Ym
        }), (0, sm.jsx)(Rm.f, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: um,
          t: Ym
        })]
      })
    }

    function ax(mm) {
      let {
        webGpuUsable: xm,
        changePending: Qm,
        t: am
      } = mm;
      const Xm = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== mm || km.e ? xm ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(xm, Qm);
      return (0, sm.jsxs)("div", {
        className: zm()("ShaderPackStatus", {
          Ready: "ready" === Xm
        }),
        children: ["ready" === Xm && (0, sm.jsx)(Cm.d, {
          name: "circle-check"
        }), am(Hm[Xm])]
      })
    }
    var Xx = Qm(1969),
      Ox = Qm(1063),
      nx = Qm(11007);

    function gx(mm) {
      let {
        pack: xm,
        keptAside: Qm,
        removeDisabled: am,
        rU: Om,
        paused: nm,
        t: gm,
        ...Ym
      } = mm;
      const {
        name: cm,
        author: Km,
        description: ym
      } = xm.manifest;
      return (0, sm.jsxs)("div", {
        className: zm()("SettingBox ShaderPackSummary", {
          KeptAside: Qm
        }),
        children: [(0, sm.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, sm.jsxs)("div", {
            children: [(0, sm.jsx)("div", {
              className: "ShaderPackName",
              children: cm
            }), Km && (0, sm.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Am.i)(gm, "shaderPack:byAuthor", {
                author: Km
              })
            }), ym && (0, sm.jsx)("div", {
              className: "ShaderPackDescription",
              children: ym
            }), xm.listing && (0, sm.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, sm.jsx)(jm, {
                to: (0, nx.P)(xm.listing.packId),
                className: "ShaderPackListingLink",
                children: gm("shaderPackListing:openPackPage")
              })
            })]
          }), (0, sm.jsx)(Xm.V, {
            disabled: am,
            onClick: Om,
            children: gm("shaderPack:removePack")
          })]
        }), !Qm && !nm && (0, sm.jsx)(Qx, {
          stored: xm,
          t: gm,
          ...Ym
        })]
      })
    }
    var Yx = Qm(39655);
    const vx = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function cx(mm, xm) {
      const [Qm, Xm] = (0, am.useState)((() => mm(xm)));
      return (0, am.useEffect)((() => {
        function Qm() {
          Xm(mm(xm))
        }
        return Qm(), (0, Dm.subscribeShaderPackPresetV2)(Qm)
      }), [mm, xm]), Qm
    }

    function Kx(mm) {
      return null !== mm && void 0 === mm.preset ? mm : null
    }

    function yx(mm) {
      var xm;
      let {
        setApplySettingsCallback: Qm
      } = mm;
      const {
        t: Jm
      } = (0, nm.A)(), Am = Wm(Mm()), [Zm, km] = (0, am.useState)(null), {
        useWebGpu: om
      } = (0, Om.s)(["clientEscMenuOptions"]).clientEscMenuOptions, rm = cx(Dm.shaderPackPresetV2ShowsLow, om) && null === Zm, Gm = cx(Dm.shaderPackPresetV2OffersLow, om), Um = (0, am.useRef)(!1);
      (0, am.useEffect)((() => {
        rm && (Um.current = !0)
      }), [rm]);
      const [Nm, wm] = (0, am.useState)(null), [Im, Em] = (0, am.useState)(null), [Bm, pm] = (0, am.useState)(null), [lm] = (0, am.useState)(cm.k), [im, qm] = (0, am.useState)(!1), [zm, Lm] = (0, am.useState)(!0), [Cm, Rm] = (0, am.useState)(!1), Hm = (0, Ox.c)(), [mx, xx] = (0, am.useState)(null), {
        loading: nx,
        error: yx,
        setError: ex,
        onFiles: Fx
      } = (0, hm.f)((async mm => {
        const xm = await (0, Ym.loadPageShaderPackCompiler)();
        if (!xm) return void ex(Jm("shaderPack:compilerUnavailable"));
        Em(xm);
        const Qm = (0, ym.toStoredShaderPack)(mm, await (0, em.g)(xm, mm.files));
        await (0, ym.saveShaderPack)(Qm, xm) ? (wm(null), km(Qm), bx(Zm, Qm, xm)) : ex(Jm("shaderPack:saveFailed"))
      }));

      function bx(mm, xm, am) {
        (0, Dm.noteShaderPackPresetV2Changed)(),
        function(mm, xm, Qm, am) {
          return Qm || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || dm(mm, am) || dm(xm, am)
        }(mm, xm, (0, Km.d)(), am, Um.current) && ((0, Km.e)(), Qm(tm.l))
      }
      async function Vx(mm, xm) {
        Lm(!0), xx(mm), ex(null);
        try {
          await xm()
        } catch (Qm) {
          console.error("Failed to change the shader pack", Qm), ex(Jm("shaderPack:unexpectedError"))
        } finally {
          Lm(!1), xx(null)
        }
      }(0, am.useEffect)((() => {
        let mm = !1;
        return async function() {
          const xm = (0, gm.hasUsableWebGpuAdapter)(),
            [Qm, am] = await Promise.all([(0, Fm.d)(), (0, ym.loadOwnShaderPack)()]);
          if (mm) return;
          km(Qm), wm(am), Rm(!0), Lm(!1);
          const Xm = null !== Qm ? (0, Ym.loadPageShaderPackCompiler)() : null,
            Om = await xm;
          if (mm) return;
          pm(Om), Om || (0, Yx.d)().then((xm => {
            mm || qm(xm)
          }));
          const nm = await Xm;
          if (mm) return;
          if (Em(nm), null === Qm || null === nm) return;
          const cm = await (0, bm.withCurrentPreset)(Qm, nm),
            Km = Om && !(0, Ox.c)() && (0, ym.shaderPackNeedsCheck)(cm, nm) ? await (0, em.e)(cm, nm) : cm;
          mm || Km === Qm || km((mm => mm === Qm ? Km : mm))
        }().catch((xm => {
          console.error("Failed to load the stored shader pack", xm), mm || ex(Jm("shaderPack:unexpectedError"))
        })).finally((() => {
          mm || (Lm(!1), Rm(!1))
        })), () => {
          mm = !0
        }
      }), []);
      const Dx = null !== mx && void 0 !== mx ? mx : zm ? null : Sm(Zm, rm),
        ux = Kx(Zm),
        Px = null !== ux && void 0 !== ux ? ux : Nm,
        tx = {
          checking: Cm,
          webGpuUsable: Bm,
          changePending: (0, Km.d)(),
          compiler: Im,
          t: Jm
        };
      return (0, sm.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, sm.jsx)("div", {
          className: "ShaderPackIntro",
          children: Jm("shaderPack:intro")
        }), (0, sm.jsx)(fm, {
          value: Dx,
          onChange: function(mm) {
            const xm = Sm(Zm, rm);
            mm !== xm && ("custom" === mm && null === Nm || (0, Xx.reportAnalyticsClick)({
              id: vx[mm],
              value: xm
            }), "custom" !== mm ? function(mm) {
              if ("low" === mm && Gm) return Vx("low", (async () => {
                if (!await (0, ym.switchShaderPack)(null, Im)) return void ex(Jm("shaderPack:saveFailed"));
                (0, Dm.noteShaderPackPresetV2BackToArm)();
                const mm = Kx(Zm);
                null !== mm && wm(mm), km(null), (0, Km.e)(), Qm(tm.l)
              }));
              Vx(mm, (async () => {
                let xm = Im,
                  Qm = null;
                if ("none" !== mm) {
                  if (xm = await (0, Ym.loadPageShaderPackCompiler)(), !xm) return void ex(Jm("shaderPack:compilerUnavailable"));
                  Em(xm);
                  const am = await (0, bm.loadShaderPackPreset)(mm);
                  Qm = (0, bm.toStoredPreset)(am, await (0, em.g)(xm, am.files, mm), mm)
                }
                if (!await (0, ym.switchShaderPack)(Qm, xm)) return void ex(Jm("shaderPack:saveFailed"));
                "low" === mm && (0, Vm.noteLowPresetChosen)();
                const am = Kx(Zm);
                null !== am && wm(am), km(Qm), bx(Hm ? null : Zm, Qm, xm)
              }))
            }(mm) : null !== Nm ? Vx("custom", (async () => {
              const mm = null !== Im && void 0 !== Im ? Im : await (0, Ym.loadPageShaderPackCompiler)();
              Em(mm);
              const xm = await (0, ym.restoreOwnShaderPack)(mm);
              if (null !== xm) {
                if (wm(null), km(xm), bx(Zm, xm, mm), Bm && null !== mm && (0, ym.shaderPackNeedsCheck)(xm, mm)) {
                  Rm(!0);
                  try {
                    const Qm = await (0, em.e)(xm, mm);
                    km((mm => mm === xm ? Qm : mm))
                  } finally {
                    Rm(!1)
                  }
                }
              } else ex(Jm("shaderPack:saveFailed"))
            })) : Am(um.f))
          },
          busy: zm || nx,
          presetsDisabled: Cm || !0 !== Bm,
          lowOffered: Gm,
          onlyNone: Hm,
          ownPackName: null !== (xm = null === Px || void 0 === Px ? void 0 : Px.manifest.name) && void 0 !== xm ? xm : null,
          t: Jm
        }), Hm ? (0, sm.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Jm(null !== Zm ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Bm && !Tm(Dx, Zm, Gm) && (0, sm.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Jm(lm ? "shaderPack:needsWebGpuDisabledUntilRestart" : im ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== yx && (0, sm.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Jm("general:error"), ": ", yx]
        }), (0, bm.isShaderPackPreset)(Dx) && !Hm && (0, sm.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Zm || void 0 === Zm ? void 0 : Zm.preset) === Dx && null === mx ? (0, sm.jsx)(Qx, {
            stored: Zm,
            ...tx
          }) : rm && null === mx ? (0, sm.jsx)(ax, {
            webGpuUsable: Bm,
            changePending: (0, Km.d)(),
            t: Jm
          }) : (0, sm.jsx)("div", {
            className: "ShaderPackStatus",
            children: Jm("shaderPack:statusChecking")
          })
        }), (0, sm.jsx)(jm, {
          to: um.f,
          className: "ShaderPackBrowseLink",
          children: (0, sm.jsx)(Xm.l, {
            className: "ShaderPackBrowseButton",
            children: Jm("shaderPackListing:browse")
          })
        }), Px && (0, sm.jsx)(gx, {
          pack: Px,
          keptAside: null === ux,
          removeDisabled: zm || nx,
          rU: function() {
            return Vx(null, (async () => {
              if (null === Kx(Zm)) return await (0, ym.forgetOwnShaderPack)(), void wm(null);
              await (0, ym.removeShaderPack)(), km(null), bx(Hm ? null : Zm, null, Im)
            }))
          },
          paused: Hm,
          ...tx
        }), (0, sm.jsx)(hm.c, {
          busy: zm || nx || Cm,
          disabled: zm || nx || Cm || !0 !== Bm || Hm,
          onFiles: Fx,
          footer: gm.featureFlags.isOwnTopLevelSite && (0, sm.jsx)(Pm.e, {
            className: "ShaderPackCategoryHelp"
          })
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
  11007: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => om,
      C: () => Tm,
      F: () => em,
      G: () => Nm,
      K: () => hm,
      O: () => Um,
      P: () => cm,
      R: () => gm,
      T: () => Gm,
      X: () => fm,
      Y: () => Dm,
      ab: () => Sm,
      d: () => Ym,
      e: () => Vm,
      g: () => Zm,
      h: () => Fm,
      k: () => rm,
      n: () => Km,
      r: () => dm,
      t: () => wm,
      v: () => ym,
      x: () => bm
    });
    var am = Qm(11011),
      Xm = Qm(433),
      Om = Qm(7712),
      nm = Qm(7966);
    const gm = `${nm.f}/publish`,
      Ym = "/docs/shaders";

    function cm(mm) {
      return `${nm.f}/${encodeURIComponent(mm)}`
    }

    function Km(mm) {
      return mm.playerHasRank("developer") || mm.playerHasRank("admin")
    }
    const ym = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      em = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Fm(mm, xm) {
      return mm.withFeatures.includes(xm) ? "with" : mm.withoutFeatures.includes(xm) ? "without" : null
    }

    function bm(mm) {
      return null === mm ? "with" : "with" === mm ? "without" : null
    }

    function Vm(mm) {
      return "with" === mm ? "only" : null === mm ? "include" : void 0
    }

    function Dm(mm, xm) {
      const Qm = Fm(mm, xm),
        am = mm => mm.filter((mm => mm !== xm));
      return {
        withFeatures: null === Qm ? [...mm.withFeatures, xm] : am(mm.withFeatures),
        withoutFeatures: "with" === Qm ? [...mm.withoutFeatures, xm] : am(mm.withoutFeatures)
      }
    }
    const um = "section",
      Pm = "sort",
      tm = "filters",
      Jm = "q",
      Am = "banned",
      Zm = "popular",
      km = "strict";

    function om(mm) {
      var xm, Qm, Xm;
      const nm = mm.get(um),
        gm = (null !== (xm = mm.get(tm)) && void 0 !== xm ? xm : km).split(","),
        Ym = mm.get(Am);
      return {
        section: "favourites" === nm || "mine" === nm ? nm : "explore",
        sort: null !== (Qm = am.D.find((xm => xm === mm.get(Pm)))) && void 0 !== Qm ? Qm : Zm,
        withFeatures: ym.filter((mm => gm.includes(mm) && !gm.includes(`-${mm}`))),
        withoutFeatures: ym.filter((mm => gm.includes(`-${mm}`))),
        searchQuery: (null === (Xm = mm.get(Jm)) || void 0 === Xm ? void 0 : Xm.slice(0, am.R)) || null,
        pageNumber: (0, Om.h)(mm.get(Om.e)),
        banned: "only" === Ym ? "with" : "include" === Ym ? null : "without"
      }
    }

    function Sm(mm, xm) {
      var Qm;
      const am = sm(xm);
      (0, Om.j)(mm, um, "explore" === xm.section ? null : xm.section), (0, Om.j)(mm, Pm, xm.sort === Zm ? null : xm.sort), (0, Om.j)(mm, tm, am === km ? null : am), (0, Om.j)(mm, Jm, xm.searchQuery), (0, Om.j)(mm, Am, null !== (Qm = Vm(xm.banned)) && void 0 !== Qm ? Qm : null), (0, Om.m)(mm, xm.pageNumber)
    }

    function Tm(mm) {
      const xm = new URLSearchParams;
      return Sm(xm, {
        section: "explore",
        sort: Zm,
        withFeatures: "strict" === mm ? [mm] : [mm, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${nm.f}?${xm.toString()}`
    }

    function rm(mm) {
      return sm(mm) === km
    }

    function dm(mm) {
      return null !== mm.searchQuery || "with" === mm.banned || sm(mm) !== km
    }

    function sm(mm) {
      return ym.flatMap((xm => {
        const Qm = Fm(mm, xm);
        return "with" === Qm ? [xm] : "without" === Qm ? [`-${xm}`] : []
      })).join(",")
    }
    const Gm = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      fm = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function hm(mm) {
      return Math.round(100 * Math.max(0, 1 - 1 / mm))
    }

    function Um(mm, xm, Qm, Xm) {
      const Om = [];
      mm.isBanned && Om.push({
        tone: "warning",
        text: Xm("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: nm
      } = mm;
      if (null === mm.brokenError || nm && !nm.error || Om.push({
          tone: "warning",
          text: Xm("shaderPackListing:ownerBroken"),
          detail: mm.brokenError
        }), null !== nm && void 0 !== nm && nm.error) Om.push({
        tone: "warning",
        text: Xm(xm ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, am.k)(nm.error) ? null : nm.error
      });
      else if (nm) {
        const mm = null === nm.renderNotBefore ? 0 : nm.renderNotBefore - Qm,
          am = String(Math.ceil(mm / 6e4)),
          gm = Xm(xm ? mm > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : mm > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: am
          });
        Om.push({
          tone: "info",
          text: gm,
          detail: null
        })
      }
      return mm.listed || Om.push({
        tone: "info",
        text: Xm("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Om
    }

    function Nm(mm) {
      return Math.max(1, Math.round(mm / 1024))
    }

    function wm(mm, xm, Qm) {
      return mm instanceof Xm.d && mm.errorMessageForUser ? mm.errorMessageForUser : xm(Qm)
    }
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
  11011: (mm, xm, Qm) => {
    Qm.d(xm, {
      D: () => Om,
      H: () => gm,
      J: () => nm,
      K: () => am,
      N: () => em,
      R: () => Km,
      T: () => Am,
      W: () => ym,
      Z: () => cm,
      b: () => Vm,
      f: () => um,
      g: () => Dm,
      i: () => Fm,
      k: () => Jm,
      o: () => bm,
      r: () => km,
      t: () => Ym,
      w: () => Xm,
      z: () => Zm
    });
    const am = ["forest", "desert", "water", "night", "cave"];
    const Xm = {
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
      Om = ["popular", "updated", "newest"],
      nm = 3,
      gm = 32,
      Ym = 300;

    function cm(mm, xm) {
      return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Km = 64,
      ym = 512,
      em = 18e5;

    function Fm(mm) {
      const xm = mm,
        Qm = null === xm || void 0 === xm ? void 0 : xm.files;
      return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof Qm && null !== Qm && Object.values(Qm).every((mm => "string" === typeof mm))
    }

    function bm(mm, xm) {
      return {
        apiVersion: xm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === xm.keepCircleShadows
      }
    }
    const Vm = "Bloxdhub",
      Dm = "https://bloxdhub.com/shaders";

    function um(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Pm = "Screenshot generation failed.",
      tm = "Its screenshots couldn't be generated:";

    function Jm(mm) {
      var xm;
      return mm === Pm || null !== (xm = null === mm || void 0 === mm ? void 0 : mm.startsWith(tm)) && void 0 !== xm && xm
    }

    function Am(mm, xm) {
      return `shaderPacks/${mm}/${xm}.json`
    }

    function Zm(mm, xm, Qm, am) {
      return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
    }

    function km(mm, xm, Qm, am) {
      return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);