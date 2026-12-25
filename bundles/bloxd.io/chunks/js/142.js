export const id = 142;
export const ids = [142, 204];
export const modules = {
  44579: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      ShaderPackCategory: () => xr
    });
    var kt = Bt(69),
      St = Bt(1902),
      Nt = Bt(1452),
      gt = Bt(112),
      Lt = Bt(10617),
      Yt = Bt(1003),
      Dt = Bt(6014),
      dt = Bt(10652),
      xt = Bt(10647),
      nt = Bt(10657),
      Ut = Bt(10649),
      Mt = Bt(5990),
      it = Bt(6027),
      Wt = Bt(8176),
      ft = Bt(10661),
      Kt = Bt(10678),
      Zt = Bt(5200),
      Xt = Bt(8321),
      Qt = Bt(6008),
      wt = Bt(6035);
    const ht = ["none", ...Ut.SHADER_PACK_PRESETS, "custom"];

    function Ot(tt, rt) {
      return null === tt && rt ? "low" : function(tt) {
        return null === tt ? "none" : (0, Ut.isShaderPackPreset)(tt.preset) ? tt.preset : "custom"
      }(tt)
    }

    function jt(tt, rt, Bt) {
      return "low" === tt && wt.f && (Bt || null !== rt && (0, wt.m)(rt))
    }

    function Pt(tt, rt) {
      return tt ? "checking" : !1 === rt ? "noWebGpu" : "unchecked"
    }

    function ct(tt, rt) {
      const Bt = (0, dt.storedPackOutcome)(tt, rt);
      return "none" !== Bt.kind || "noCompiler" === Bt.reason || "presetOff" === Bt.reason && null !== tt && null !== rt && (0, dt.shaderPackNeedsCheck)(tt, rt)
    }
    var bt = Bt(1338);
    const mt = {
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

    function yt(tt) {
      let {
        value: rt,
        onChange: Bt,
        busy: kt,
        presetsDisabled: St,
        lowOffered: Nt = !1,
        onlyNone: gt,
        ownPackName: Lt,
        t: Yt
      } = tt;
      const Dt = ht.map((tt => {
        const rt = mt[tt];
        return {
          value: tt,
          label: (0, bt.jsxs)(bt.Fragment, {
            children: [(0, bt.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Yt(rt.title)
            }), (0, bt.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === tt && null !== Lt ? (0, Xt.l)(Yt, "shaderPack:customSubtitlePack", {
                name: Lt
              }) : Yt(rt.subtitle)
            })]
          }),
          disabled: kt || gt && "none" !== tt || (0, Ut.isShaderPackPreset)(tt) && St && !("low" === tt && Nt)
        }
      }));
      return (0, bt.jsx)(Zt.c, {
        className: "ShaderPackChoices",
        options: Dt,
        value: rt,
        onChange: Bt,
        ariaLabel: Yt("settingsMenu:shaderPack")
      })
    }
    var Ft = Bt(10604),
      pt = Bt(1989),
      st = Bt(1977),
      Ct = Bt(13),
      Vt = Bt(2571),
      Tt = Bt(2127),
      ut = Bt(1316),
      Jt = Bt(1326),
      At = Bt(122),
      qt = Bt(10469);

    function zt() {
      const {
        gameState: tt
      } = (0, Ct.j)(["gameState"]);
      return "landingPage" === tt || "studio" === tt ? "inPlace" : gt.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function lt() {
      const {
        pathname: tt,
        search: rt
      } = (0, pt.q)();
      return function() {
        let {
          returnPath: Bt = `${tt}${rt}`,
          leavesGame: kt = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, Wt.E)(Bt, !kt && (0, Jt.m)(ut.g.stack())), (0, Tt.f)()
      }
    }

    function ot(tt) {
      const rt = lt(),
        Bt = (0, st.useNavigatePreserveSearch)(),
        St = (0, kt.useRef)(!1);
      return kt => {
        if ("newTab" !== tt) return "inPlace" === tt ? (rt(), void Bt(kt)) : void(St.current || (St.current = !0, async function() {
          const tt = "shaderPackListing:leaveGameToBrowse";
          return Vt.gameBridge.latest("connectedGame").replay ? (0, qt.c)(tt) : (0, qt.g)(tt)
        }().then((tt => {
          tt && (rt({
            returnPath: "/",
            leavesGame: !0
          }), Bt(kt))
        })).finally((() => {
          St.current = !1
        }))));
        window.open(At.currentUrl.mergeSearchParamsInto(kt), "_blank", "noopener")
      }
    }

    function et(tt) {
      let {
        to: rt,
        className: Bt,
        children: kt
      } = tt;
      const St = zt(),
        Nt = lt(),
        gt = ot(St);
      return "leaveGame" === St ? (0, bt.jsx)("a", {
        className: Bt,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          gt(rt)
        },
        onKeyDown: tt => {
          "Enter" === tt.key && tt.target === tt.currentTarget && (tt.preventDefault(), gt(rt))
        },
        children: kt
      }) : (0, bt.jsx)(st.LinkPreserveSearch, {
        to: rt,
        className: Bt,
        target: "newTab" === St ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === St && Nt()
        },
        children: kt
      })
    }
    var Ht = Bt(1313),
      vt = Bt.n(Ht),
      It = Bt(8330),
      Gt = Bt(1815),
      Rt = Bt(10597);
    const Et = {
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
      tr = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function rr(tt, rt, Bt) {
      const kt = void 0 !== rt.preset ? tr[tt] : void 0;
      return void 0 !== kt ? kt : "failed" === tt && Bt ? "shaderPack:notThisBrowser" : "failedRecheck" === tt && rt.listing ? "shaderPack:statusFailedRecheckListed" : Et[tt]
    }

    function Br(tt) {
      var rt, Bt;
      let {
        stored: kt,
        checking: St,
        webGpuUsable: Nt,
        changePending: gt,
        compiler: Lt,
        t: Yt
      } = tt;
      const Dt = function(tt, rt, Bt, kt, St) {
          const Nt = (0, dt.storedPackOutcome)(tt, St);
          return "none" === Nt.kind ? "noCompiler" === Nt.reason ? rt ? "checking" : "noCompiler" : "presetOff" === Nt.reason ? (0, dt.shaderPackNeedsCheck)(tt, St) ? Pt(rt, Bt) : "failedRecheck" : "otherApiVersion" === Nt.reason ? "wrongApiVersion" : "failed" : (0, Qt.u)() ? "harnessBuild" : "blocked" === Nt.kind ? (0, dt.shaderPackNeedsCheck)(tt, St) ? Pt(rt, Bt) : "failedRecheck" : !1 !== Bt || wt.f && (0, wt.m)(tt) ? kt ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(kt, St, Nt, gt, Lt),
        nt = "failed" === Dt || "failedRecheck" === Dt,
        Ut = nt || "wrongApiVersion" === Dt || "noCompiler" === Dt,
        Mt = "ready" === Dt || "readyAfterReload" === Dt,
        it = Mt ? kt.validation.offInStrict : [],
        Wt = nt ? (0, xt.b)(kt.validation) : null,
        ft = null !== (rt = null === Wt || void 0 === Wt ? void 0 : Wt.warnings) && void 0 !== rt ? rt : Mt && null !== (Bt = kt.validation.warnings) && void 0 !== Bt ? Bt : [];
      return (0, bt.jsxs)(bt.Fragment, {
        children: [(0, bt.jsxs)("div", {
          className: vt()("ShaderPackStatus", {
            Ready: "ready" === Dt,
            Failed: Ut
          }),
          children: ["ready" === Dt && (0, bt.jsx)(Gt.b, {
            name: "circle-check"
          }), Ut && (0, bt.jsx)(Gt.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Dt ? (0, Qt.g)() : Yt(rr(Dt, kt, !0 === (null === Wt || void 0 === Wt ? void 0 : Wt.forWarnings)), {
            packVersion: String(kt.manifest.apiVersion),
            version: String(It.b)
          })]
        }), Wt && (0, bt.jsx)(Rt.d, {
          diagnostics: Wt.errors,
          more: kt.validation.moreErrors,
          t: Yt
        }), (0, bt.jsx)(Rt.e, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: it,
          t: Yt
        }), (0, bt.jsx)(Rt.e, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: ft,
          t: Yt
        })]
      })
    }

    function kr(tt) {
      let {
        webGpuUsable: rt,
        changePending: Bt,
        t: kt
      } = tt;
      const St = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== tt || wt.f ? rt ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(rt, Bt);
      return (0, bt.jsxs)("div", {
        className: vt()("ShaderPackStatus", {
          Ready: "ready" === St
        }),
        children: ["ready" === St && (0, bt.jsx)(Gt.b, {
          name: "circle-check"
        }), kt(Et[St])]
      })
    }
    var Sr = Bt(1938),
      Nr = Bt(1064);

    function gr(tt) {
      let {
        pack: rt,
        keptAside: Bt,
        removeDisabled: kt,
        ZC: Nt,
        paused: gt,
        t: Lt,
        ...Yt
      } = tt;
      const {
        name: Dt,
        author: dt,
        description: xt
      } = rt.manifest;
      return (0, bt.jsxs)("div", {
        className: vt()("SettingBox ShaderPackSummary", {
          KeptAside: Bt
        }),
        children: [(0, bt.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, bt.jsxs)("div", {
            children: [(0, bt.jsx)("div", {
              className: "ShaderPackName",
              children: Dt
            }), dt && (0, bt.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Xt.l)(Lt, "shaderPack:byAuthor", {
                author: dt
              })
            }), xt && (0, bt.jsx)("div", {
              className: "ShaderPackDescription",
              children: xt
            }), rt.listing && (0, bt.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, bt.jsx)(et, {
                to: (0, Wt._)(rt.listing.packId),
                className: "ShaderPackListingLink",
                children: Lt("shaderPackListing:openPackPage")
              })
            })]
          }), (0, bt.jsx)(St.T, {
            disabled: kt,
            onClick: Nt,
            children: Lt("shaderPack:removePack")
          })]
        }), !Bt && !gt && (0, bt.jsx)(Br, {
          stored: rt,
          t: Lt,
          ...Yt
        })]
      })
    }
    var Lr = Bt(39298);
    const Yr = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Dr(tt) {
      const [rt, Bt] = (0, kt.useState)(tt);
      return (0, kt.useEffect)((() => {
        function rt() {
          Bt(tt())
        }
        return rt(), (0, it.subscribeShaderPackPresetV2)(rt)
      }), [tt]), rt
    }

    function dr(tt) {
      return null !== tt && void 0 === tt.preset ? tt : null
    }

    function xr(tt) {
      var rt;
      let {
        setApplySettingsCallback: Bt
      } = tt;
      const {
        t: Zt
      } = (0, Nt.B)(), Xt = ot(zt()), [Qt, wt] = (0, kt.useState)(null), ht = Dr(it.shaderPackPresetV2ShowsLow) && null === Qt, Pt = Dr(it.shaderPackPresetV2OffersLow), mt = (0, kt.useRef)(!1);
      (0, kt.useEffect)((() => {
        ht && (mt.current = !0)
      }), [ht]);
      const [pt, st] = (0, kt.useState)(null), [Ct, Vt] = (0, kt.useState)(null), [Tt, ut] = (0, kt.useState)(null), [Jt] = (0, kt.useState)(Yt.l), [At, qt] = (0, kt.useState)(!1), [lt, Ht] = (0, kt.useState)(!0), [vt, It] = (0, kt.useState)(!1), Gt = (0, Nr.d)(), [Rt, Et] = (0, kt.useState)(null), {
        loading: tr,
        error: rr,
        setError: xr,
        onFiles: nr
      } = (0, Ft.i)((async tt => {
        const rt = await (0, Lt.loadPageShaderPackCompiler)();
        if (!rt) return void xr(Zt("shaderPack:compilerUnavailable"));
        Vt(rt);
        const Bt = (0, dt.toStoredShaderPack)(tt, await (0, xt.i)(rt, tt.files));
        await (0, dt.saveShaderPack)(Bt, rt) ? (st(null), wt(Bt), Ur(Qt, Bt, rt)) : xr(Zt("shaderPack:saveFailed"))
      }));

      function Ur(tt, rt, kt) {
        (0, it.noteShaderPackPresetV2Changed)(),
        function(tt, rt, Bt, kt) {
          return Bt || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || ct(tt, kt) || ct(rt, kt)
        }(tt, rt, (0, Dt.b)(), kt, mt.current) && ((0, Dt.d)(), Bt(Kt.m))
      }
      async function Mr(tt, rt) {
        Ht(!0), Et(tt), xr(null);
        try {
          await rt()
        } catch (Bt) {
          console.error("Failed to change the shader pack", Bt), xr(Zt("shaderPack:unexpectedError"))
        } finally {
          Ht(!1), Et(null)
        }
      }(0, kt.useEffect)((() => {
        let tt = !1;
        return async function() {
          const rt = (0, gt.hasUsableWebGpuAdapter)(),
            [Bt, kt] = await Promise.all([(0, nt.g)(), (0, dt.loadOwnShaderPack)()]);
          if (tt) return;
          wt(Bt), st(kt), It(!0), Ht(!1);
          const St = null !== Bt ? (0, Lt.loadPageShaderPackCompiler)() : null,
            Nt = await rt;
          if (tt) return;
          ut(Nt), Nt || (0, Lr.d)().then((rt => {
            tt || qt(rt)
          }));
          const Yt = await St;
          if (tt) return;
          if (Vt(Yt), null === Bt || null === Yt) return;
          const Dt = await (0, Ut.withCurrentPreset)(Bt, Yt),
            Mt = Nt && !(0, Nr.d)() && (0, dt.shaderPackNeedsCheck)(Dt, Yt) ? await (0, xt.f)(Dt, Yt) : Dt;
          tt || Mt === Bt || wt((tt => tt === Bt ? Mt : tt))
        }().catch((rt => {
          console.error("Failed to load the stored shader pack", rt), tt || xr(Zt("shaderPack:unexpectedError"))
        })).finally((() => {
          tt || (Ht(!1), It(!1))
        })), () => {
          tt = !0
        }
      }), []);
      const ir = null !== Rt && void 0 !== Rt ? Rt : lt ? null : Ot(Qt, ht),
        Wr = dr(Qt),
        fr = null !== Wr && void 0 !== Wr ? Wr : pt,
        Kr = {
          checking: vt,
          webGpuUsable: Tt,
          changePending: (0, Dt.b)(),
          compiler: Ct,
          t: Zt
        };
      return (0, bt.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, bt.jsx)("div", {
          className: "ShaderPackIntro",
          children: Zt("shaderPack:intro")
        }), (0, bt.jsx)(yt, {
          value: ir,
          onChange: function(tt) {
            const rt = Ot(Qt, ht);
            tt !== rt && ("custom" === tt && null === pt || (0, Sr.reportAnalyticsClick)({
              id: Yr[tt],
              value: rt
            }), "custom" !== tt ? function(tt) {
              if ("low" === tt && Pt) return Mr("low", (async () => {
                if (!await (0, dt.switchShaderPack)(null, Ct)) return void xr(Zt("shaderPack:saveFailed"));
                (0, it.noteShaderPackPresetV2BackToArm)();
                const tt = dr(Qt);
                null !== tt && st(tt), wt(null), (0, Dt.d)(), Bt(Kt.m)
              }));
              Mr(tt, (async () => {
                let rt = Ct,
                  Bt = null;
                if ("none" !== tt) {
                  if (rt = await (0, Lt.loadPageShaderPackCompiler)(), !rt) return void xr(Zt("shaderPack:compilerUnavailable"));
                  Vt(rt);
                  const kt = await (0, Ut.loadShaderPackPreset)(tt);
                  Bt = (0, Ut.toStoredPreset)(kt, await (0, xt.i)(rt, kt.files, tt), tt)
                }
                if (!await (0, dt.switchShaderPack)(Bt, rt)) return void xr(Zt("shaderPack:saveFailed"));
                "low" === tt && (0, Mt.noteLowPresetChosen)();
                const kt = dr(Qt);
                null !== kt && st(kt), wt(Bt), Ur(Gt ? null : Qt, Bt, rt)
              }))
            }(tt) : null !== pt ? Mr("custom", (async () => {
              const tt = null !== Ct && void 0 !== Ct ? Ct : await (0, Lt.loadPageShaderPackCompiler)();
              Vt(tt);
              const rt = await (0, dt.restoreOwnShaderPack)(tt);
              if (null !== rt) {
                if (st(null), wt(rt), Ur(Qt, rt, tt), Tt && null !== tt && (0, dt.shaderPackNeedsCheck)(rt, tt)) {
                  It(!0);
                  try {
                    const Bt = await (0, xt.f)(rt, tt);
                    wt((tt => tt === rt ? Bt : tt))
                  } finally {
                    It(!1)
                  }
                }
              } else xr(Zt("shaderPack:saveFailed"))
            })) : Xt(Wt.V))
          },
          busy: lt || tr,
          presetsDisabled: vt || !0 !== Tt,
          lowOffered: Pt,
          onlyNone: Gt,
          ownPackName: null !== (rt = null === fr || void 0 === fr ? void 0 : fr.manifest.name) && void 0 !== rt ? rt : null,
          t: Zt
        }), Gt ? (0, bt.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Zt(null !== Qt ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Tt && !jt(ir, Qt, Pt) && (0, bt.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Zt(Jt ? "shaderPack:needsWebGpuDisabledUntilRestart" : At ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== rr && (0, bt.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Zt("general:error"), ": ", rr]
        }), (0, Ut.isShaderPackPreset)(ir) && !Gt && (0, bt.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Qt || void 0 === Qt ? void 0 : Qt.preset) === ir && null === Rt ? (0, bt.jsx)(Br, {
            stored: Qt,
            ...Kr
          }) : ht && null === Rt ? (0, bt.jsx)(kr, {
            webGpuUsable: Tt,
            changePending: (0, Dt.b)(),
            t: Zt
          }) : (0, bt.jsx)("div", {
            className: "ShaderPackStatus",
            children: Zt("shaderPack:statusChecking")
          })
        }), (0, bt.jsx)(et, {
          to: Wt.V,
          className: "ShaderPackBrowseLink",
          children: (0, bt.jsx)(St.l, {
            className: "ShaderPackBrowseButton",
            children: Zt("shaderPackListing:browse")
          })
        }), fr && (0, bt.jsx)(gr, {
          pack: fr,
          keptAside: null === Wr,
          removeDisabled: lt || tr,
          ZC: function() {
            return Mr(null, (async () => {
              if (null === dr(Qt)) return await (0, dt.forgetOwnShaderPack)(), void st(null);
              await (0, dt.removeShaderPack)(), wt(null), Ur(Gt ? null : Qt, null, Ct)
            }))
          },
          paused: Gt,
          ...Kr
        }), (0, bt.jsx)(Ft.e, {
          busy: lt || tr || vt,
          disabled: lt || tr || vt || !0 !== Tt || Gt,
          onFiles: nr,
          footer: gt.featureFlags.isOwnTopLevelSite && (0, bt.jsx)(ft.e, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10597: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      e: () => Yt
    });
    var kt = Bt(1815),
      St = Bt(8321),
      Nt = Bt(1338);
    const gt = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Lt(tt) {
      let {
        diagnostics: rt,
        more: Bt = 0,
        t: kt
      } = tt;
      return (0, Nt.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [rt.map(((tt, rt) => {
          const Bt = (0, St.i)(tt),
            Lt = function(tt, rt) {
              const Bt = (0, St.e)(null !== tt && void 0 !== tt ? tt : []);
              if (0 === Bt.length) return null;
              return Bt.map((tt => tt.map((tt => rt(gt[tt]))).join(", "))).join("; ")
            }(tt.variants, kt);
          return (0, Nt.jsxs)("li", {
            children: [Bt && (0, Nt.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Bt
            }), tt.message, Lt && (0, Nt.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kt("shaderPack:onlyIn", {
                variants: Lt
              })
            })]
          }, rt)
        })), Bt > 0 && (0, Nt.jsx)("li", {
          children: kt("shaderPack:moreErrors", {
            count: String(Bt)
          })
        })]
      })
    }

    function Yt(tt) {
      let {
        className: rt,
        label: Bt,
        diagnostics: St,
        t: gt
      } = tt;
      return 0 === St.length ? null : (0, Nt.jsxs)(Nt.Fragment, {
        children: [(0, Nt.jsxs)("div", {
          className: rt,
          children: [(0, Nt.jsx)(kt.b, {
            name: "triangle-exclamation"
          }), " ", gt(Bt)]
        }), (0, Nt.jsx)(Lt, {
          diagnostics: St,
          t: gt
        })]
      })
    }
  },
  10604: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      i: () => Wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(8263),
      Lt = Bt(1912),
      Yt = Bt(1815),
      Dt = Bt(1452),
      dt = Bt(10610),
      xt = Bt(6309),
      nt = Bt(8321),
      Ut = Bt(8336),
      Mt = Bt(1338);

    function it(tt) {
      let {
        busy: rt,
        disabled: Bt,
        onFiles: kt,
        footer: St
      } = tt;
      const {
        t: dt
      } = (0, Dt.B)(), {
        getRootProps: xt,
        getInputProps: nt,
        isDragActive: it,
        open: Wt
      } = (0, gt.b)({
        onDrop: kt,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Bt
      });
      return (0, Mt.jsxs)("div", {
        ...xt({
          className: Nt()("ShaderPackDropZone", {
            ActiveDrag: it,
            Disabled: Bt
          })
        }),
        children: [(0, Mt.jsx)("input", {
          ...nt({
            webkitdirectory: "true"
          })
        }), (0, Mt.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [rt && (0, Mt.jsx)(Lt.c, {}), !rt && (0, Mt.jsxs)(Mt.Fragment, {
            children: [(0, Mt.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Mt.jsx)(Yt.b, {
                name: "up-from-bracket"
              })
            }), (0, Mt.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: dt((0, Ut.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Mt.jsx)(Ut.c, {
              disabled: Bt,
              openFolderPicker: Wt,
              onFiles: kt
            })]
          })]
        }), St && (0, Mt.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: tt => {
            tt.preventDefault()
          },
          children: St
        })]
      })
    }

    function Wt(tt) {
      const {
        t: rt
      } = (0, Dt.B)(), [Bt, St] = (0, kt.useState)(!1), [Nt, gt] = (0, kt.useState)(null), Lt = (0, kt.useRef)(!1);
      return {
        loading: Bt,
        error: Nt,
        setError: gt,
        onFiles: async function(Bt) {
          if (!Lt.current) {
            Lt.current = !0, St(!0), gt(null);
            try {
              await tt(await (0, dt.e)(Bt))
            } catch (kt) {
              kt instanceof xt.e ? gt((0, nt.l)(rt, kt.translationKey, kt.params)) : (console.error("Failed to load the shader pack", kt), gt(rt("shaderPack:unexpectedError")))
            } finally {
              Lt.current = !1, St(!1)
            }
          }
        }
      }
    }
  },
  10661: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt
    });
    var kt = Bt(69),
      St = Bt(8179),
      Nt = Bt(1452),
      gt = Bt(8176),
      Lt = Bt(1338);
    const Yt = "\ue000",
      Dt = "\ue001",
      dt = new RegExp(`([${Yt}${Dt}])`);

    function xt(tt) {
      let {
        href: rt,
        text: Bt
      } = tt;
      return (0, Lt.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: rt,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Bt
      })
    }

    function nt(tt) {
      let {
        className: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)(), nt = Bt("shaderPackListing:bloxdhubHelp", {
        site: Yt,
        docs: Dt
      }).split(dt);
      return (0, Lt.jsx)("p", {
        className: rt,
        children: nt.map(((tt, rt) => tt === Yt ? (0, Lt.jsx)(xt, {
          href: St.h,
          text: St.b
        }, rt) : tt === Dt ? (0, Lt.jsx)(xt, {
          href: gt.d,
          text: Bt("shaderPackListing:docsLinkText")
        }, rt) : (0, Lt.jsx)(kt.Fragment, {
          children: tt
        }, rt)))
      })
    }
  },
  8176: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => bt,
      E: () => xt,
      H: () => yt,
      L: () => Wt,
      P: () => Jt,
      S: () => Tt,
      V: () => gt,
      Y: () => ut,
      _: () => Dt,
      bb: () => Lt,
      d: () => Yt,
      eb: () => Ct,
      f: () => Zt,
      gb: () => Vt,
      h: () => Pt,
      j: () => ft,
      k: () => Ut,
      kb: () => Xt,
      m: () => nt,
      n: () => Ft,
      nb: () => mt,
      o: () => Mt,
      s: () => pt,
      u: () => At,
      v: () => it,
      y: () => Kt
    });
    var kt = Bt(8179),
      St = Bt(459),
      Nt = Bt(7181);
    const gt = "/shader-packs",
      Lt = `${gt}/publish`,
      Yt = "/docs/shaders";

    function Dt(tt) {
      return `${gt}/${encodeURIComponent(tt)}`
    }
    let dt = null;

    function xt(tt) {
      dt = {
        path: tt,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function nt() {
      return dt
    }

    function Ut() {
      dt = null
    }

    function Mt(tt) {
      return tt.playerHasRank("developer") || tt.playerHasRank("admin")
    }
    const it = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Wt = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function ft(tt, rt) {
      return tt.withFeatures.includes(rt) ? "with" : tt.withoutFeatures.includes(rt) ? "without" : null
    }

    function Kt(tt) {
      return null === tt ? "with" : "with" === tt ? "without" : null
    }

    function Zt(tt) {
      return "with" === tt ? "only" : null === tt ? "include" : void 0
    }

    function Xt(tt, rt) {
      const Bt = ft(tt, rt),
        kt = tt => tt.filter((tt => tt !== rt));
      return {
        withFeatures: null === Bt ? [...tt.withFeatures, rt] : kt(tt.withFeatures),
        withoutFeatures: "with" === Bt ? [...tt.withoutFeatures, rt] : kt(tt.withoutFeatures)
      }
    }
    const Qt = "section",
      wt = "sort",
      ht = "filters",
      Ot = "q",
      jt = "banned",
      Pt = "popular",
      ct = "strict";

    function bt(tt) {
      var rt, Bt, St;
      const gt = tt.get(Qt),
        Lt = (null !== (rt = tt.get(ht)) && void 0 !== rt ? rt : ct).split(","),
        Yt = tt.get(jt);
      return {
        section: "favourites" === gt || "mine" === gt ? gt : "explore",
        sort: null !== (Bt = kt.C.find((rt => rt === tt.get(wt)))) && void 0 !== Bt ? Bt : Pt,
        withFeatures: it.filter((tt => Lt.includes(tt) && !Lt.includes(`-${tt}`))),
        withoutFeatures: it.filter((tt => Lt.includes(`-${tt}`))),
        searchQuery: (null === (St = tt.get(Ot)) || void 0 === St ? void 0 : St.slice(0, kt.Q)) || null,
        pageNumber: (0, Nt.i)(tt.get(Nt.e)),
        banned: "only" === Yt ? "with" : "include" === Yt ? null : "without"
      }
    }

    function mt(tt, rt) {
      var Bt;
      const kt = st(rt);
      (0, Nt.j)(tt, Qt, "explore" === rt.section ? null : rt.section), (0, Nt.j)(tt, wt, rt.sort === Pt ? null : rt.sort), (0, Nt.j)(tt, ht, kt === ct ? null : kt), (0, Nt.j)(tt, Ot, rt.searchQuery), (0, Nt.j)(tt, jt, null !== (Bt = Zt(rt.banned)) && void 0 !== Bt ? Bt : null), (0, Nt.m)(tt, rt.pageNumber)
    }

    function yt(tt) {
      const rt = new URLSearchParams;
      return mt(rt, {
        section: "explore",
        sort: Pt,
        withFeatures: "strict" === tt ? [tt] : [tt, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${gt}?${rt.toString()}`
    }

    function Ft(tt) {
      return st(tt) === ct
    }

    function pt(tt) {
      return null !== tt.searchQuery || "with" === tt.banned || st(tt) !== ct
    }

    function st(tt) {
      return it.flatMap((rt => {
        const Bt = ft(tt, rt);
        return "with" === Bt ? [rt] : "without" === Bt ? [`-${rt}`] : []
      })).join(",")
    }
    const Ct = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Vt = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Tt(tt) {
      return Math.round(100 * Math.max(0, 1 - 1 / tt))
    }

    function ut(tt, rt, Bt, St) {
      const Nt = [];
      tt.isBanned && Nt.push({
        tone: "warning",
        text: St("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: gt
      } = tt;
      if (null === tt.brokenError || gt && !gt.error || Nt.push({
          tone: "warning",
          text: St("shaderPackListing:ownerBroken"),
          detail: tt.brokenError
        }), null !== gt && void 0 !== gt && gt.error) Nt.push({
        tone: "warning",
        text: St(rt ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kt.k)(gt.error) ? null : gt.error
      });
      else if (gt) {
        const tt = null === gt.renderNotBefore ? 0 : gt.renderNotBefore - Bt,
          kt = String(Math.ceil(tt / 6e4)),
          Lt = St(rt ? tt > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : tt > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kt
          });
        Nt.push({
          tone: "info",
          text: Lt,
          detail: null
        })
      }
      return tt.listed || Nt.push({
        tone: "info",
        text: St("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Nt
    }

    function Jt(tt) {
      return Math.max(1, Math.round(tt / 1024))
    }

    function At(tt, rt, Bt) {
      return tt instanceof St.c && tt.errorMessageForUser ? tt.errorMessageForUser : rt(Bt)
    }
  },
  10638: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      shaderPackTextures: () => Lt
    });
    var kt = Bt(8334);
    let St = null,
      Nt = null;

    function gt() {
      return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: rt,
          textureNameToIndex: Bt,
          textureAnimationData: Nt
        } = tt;
        return St ??= (0, kt.h)(Bt, Nt, rt), St
      })), Nt
    }

    function Lt() {
      if (null === St) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return St
    }
  },
  10647: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Ut,
      i: () => xt
    });
    var kt = Bt(6035),
      St = Bt(10649),
      Nt = Bt(10652),
      gt = Bt(10638),
      Lt = Bt(814);
    const Yt = 100,
      Dt = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.warnings) && void 0 !== rt ? rt : [],
        kt = tt.errors.length > 0 && 0 === tt.moreErrors && tt.errors.every((tt => null !== tt.file && Dt.some((rt => tt.message.includes(rt))) && Bt.some((rt => rt.file === tt.file && rt.line === tt.line))));
      return kt ? {
        forWarnings: kt,
        errors: Bt,
        warnings: []
      } : {
        forWarnings: kt,
        errors: tt.errors,
        warnings: Bt
      }
    }

    function xt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Lt.y)();
      return nt(tt, tt.RJ(rt, (0, gt.shaderPackTextures)()), Bt, kt)
    }
    async function nt(tt, rt, Bt, St) {
      if (rt.errors.length > 0) return Mt(tt, rt.errors, rt);
      const Nt = await
      function(tt) {
        return (0, Lt.e)(tt, "validate the shader pack")
      }(St);
      if (!Nt) return null;
      if (void 0 !== Bt && (0, kt.z)(Bt)) return Mt(tt, [], rt);
      const gt = await async function(tt) {
        try {
          return await tt.requestDevice()
        } catch (rt) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", rt), null
        }
      }(Nt);
      if (!gt) return null;
      let Yt = !1;
      gt.lost.then((() => {
        Yt = !0
      }));
      try {
        const Bt = await Promise.all(rt.validationModules.map((rt => async function(tt, rt, Bt) {
          rt.pushErrorScope("validation");
          const kt = rt.createShaderModule({
              code: Bt.code
            }),
            St = rt.popErrorScope(),
            {
              messages: Nt
            } = await kt.getCompilationInfo(),
            gt = Nt.filter((tt => "error" === tt.type)).map((rt => tt.mapValidationMessage(Bt, rt))),
            Lt = await St;
          Lt && 0 === gt.length && gt.push({
            file: null,
            line: 0,
            message: Lt.message,
            variants: [Bt.key]
          });
          return gt
        }(tt, gt, rt))));
        return Yt ? null : Mt(tt, tt.Yq(Bt.flat()), rt)
      } catch (Dt) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Dt), null
      } finally {
        gt.destroy()
      }
    }
    async function Ut(tt, rt) {
      var Bt, kt;
      let Yt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => rt.RJ((0, Nt.storedShaderPackFiles)(tt), (0, gt.shaderPackTextures)());
      if (!(0, Nt.shaderPackNeedsCheck)(tt, rt) || (0, Nt.isOtherApiVersion)(tt) || null !== (Bt = tt.validation) && void 0 !== Bt && Bt.failedInGame) return tt;
      const Dt = await nt(rt, Yt(), (0, St.shippedPresetOf)(tt), (0, Lt.y)());
      if (!Dt) return tt;
      const dt = !1 === (null === (kt = tt.validation) || void 0 === kt ? void 0 : kt.ok) && !tt.validation.fromRecheck,
        xt = {
          ...tt,
          validation: dt ? Dt : {
            ...Dt,
            fromRecheck: !0
          }
        };
      return await (0, Nt.replaceShaderPack)(tt, xt, rt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xt
    }

    function Mt(tt, rt, Bt) {
      return {
        headerVersion: (0, Nt.pageShaderPackValidationVersion)(tt),
        ok: 0 === rt.length,
        errors: rt.slice(0, Yt),
        moreErrors: Math.max(0, rt.length - Yt),
        offInStrict: Bt.offInStrict,
        warnings: Bt.warnings
      }
    }
  },
  8179: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Nt,
      F: () => Lt,
      J: () => gt,
      M: () => kt,
      P: () => nt,
      Q: () => dt,
      R: () => Qt,
      T: () => xt,
      V: () => Dt,
      b: () => it,
      e: () => ft,
      h: () => Wt,
      i: () => Ut,
      k: () => Xt,
      l: () => Mt,
      p: () => ht,
      s: () => Yt,
      w: () => St,
      z: () => wt
    });
    const kt = ["forest", "desert", "water", "night", "cave"];
    const St = {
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
      Nt = ["popular", "updated", "newest"],
      gt = 3,
      Lt = 32,
      Yt = 300;

    function Dt(tt, rt) {
      return tt.slice(0, rt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const dt = 64,
      xt = 512,
      nt = 18e5;

    function Ut(tt) {
      const rt = tt,
        Bt = null === rt || void 0 === rt ? void 0 : rt.files;
      return "number" === typeof(null === rt || void 0 === rt ? void 0 : rt.apiVersion) && "string" === typeof rt.name && (null === rt.author || "string" === typeof rt.author) && (void 0 === rt.keepCircleShadows || "boolean" === typeof rt.keepCircleShadows) && "object" === typeof Bt && null !== Bt && Object.values(Bt).every((tt => "string" === typeof tt))
    }

    function Mt(tt, rt) {
      return {
        apiVersion: rt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === rt.keepCircleShadows
      }
    }
    const it = "Bloxdhub",
      Wt = "https://bloxdhub.com/shaders";

    function ft(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const Kt = "Screenshot generation failed.",
      Zt = "Its screenshots couldn't be generated:";

    function Xt(tt) {
      var rt;
      return tt === Kt || null !== (rt = null === tt || void 0 === tt ? void 0 : tt.startsWith(Zt)) && void 0 !== rt && rt
    }

    function Qt(tt, rt) {
      return `shaderPacks/${tt}/${rt}.json`
    }

    function wt(tt, rt, Bt, kt) {
      return null === rt.renderId ? ht(tt, rt.baselineVersion, Bt, kt) : `${tt}/${function(tt,rt,Bt,kt){return`shaderPacks/${tt}/${rt}/${Bt}-${kt}.webp`}(rt.packId,rt.renderId,Bt,kt)}`
    }

    function ht(tt, rt, Bt, kt) {
      return `${tt}/${function(tt,rt,Bt){return`shaderPacks/baseline/${tt}/${rt}-${Bt}.webp`}(rt,Bt,kt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);