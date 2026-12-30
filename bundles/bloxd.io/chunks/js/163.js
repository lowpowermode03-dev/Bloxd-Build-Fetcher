export const id = 163;
export const ids = [163, 296];
export const modules = {
  39899: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(59);
    const aK = 2e3,
      AK = 10;

    function XK(KK) {
      let {
        waiting: wK,
        store: iK,
        data: XK,
        arrived: VK,
        onArrived: rK,
        onGaveUp: QK
      } = KK;
      const WK = (0, pK.useRef)({
        arrived: VK,
        onArrived: rK,
        onGaveUp: QK
      });
      WK.current = {
        arrived: VK,
        onArrived: rK,
        onGaveUp: QK
      }, (0, pK.useEffect)((() => {
        wK && WK.current.arrived(XK) && WK.current.onArrived()
      }), [wK, XK]), (0, pK.useEffect)((() => {
        if (!wK) return;
        let KK, pK = !1,
          XK = 0;
        const VK = () => {
            KK = setTimeout((() => {
              rK()
            }), aK)
          },
          rK = async () => {
            XK++, await iK.refresh(), pK || WK.current.arrived(iK.getState().data) || (XK >= AK ? WK.current.onGaveUp() : VK())
          };
        return VK(), () => {
          pK = !0, clearTimeout(KK)
        }
      }), [wK, iK])
    }
  },
  39581: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      EverythingMenu: () => uR
    });
    var pK = iK(59),
      aK = iK(78),
      AK = iK(1397),
      XK = iK(1162),
      VK = iK(4996),
      rK = iK(96),
      QK = iK(1496),
      WK = iK(2742),
      UK = iK(7636),
      vK = iK(1916),
      sK = iK(26),
      jK = iK(1342),
      tK = iK(1353),
      RK = iK(1966),
      cK = iK(438),
      PK = iK(430),
      uK = iK(775),
      YK = iK(39586),
      qK = iK(2708),
      gK = iK(5919),
      IK = iK(1904),
      LK = iK(36),
      HK = iK(7489);
    const hK = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function NK(KK) {
      return hK.has(KK) ? WK.gameBridge.lookup("uL", null) : null
    }

    function bK(KK) {
      if (!(0, PK.K)(sK.e.get("clientEscMenuOptions")[KK])) return sK.e.get("clientEscMenuOptions")[KK];
      const wK = NK(KK);
      return null !== wK ? wK[hK.get(KK)] : LK.f.getItem(KK)
    }

    function CK(KK, wK, iK) {
      return null !== iK && KK >= wK && iK > KK
    }

    function DK(KK) {
      let wK, iK = null;
      const pK = {
        own(pK) {
          const aK = function(KK, wK) {
            if ((0, PK.K)(LK.f.getItem(KK))) return null;
            const iK = "vertical" === hK.get(KK) ? 1 : 0;
            return (0, qK.d)((0, UK.f)()[iK], wK[iK], (0, YK.b)(wK)[iK])
          }(KK, pK);
          return void 0 !== wK && aK === wK || (iK = aK), iK
        },
        toSave(KK, iK, aK) {
          const AK = pK.own(aK);
          return wK = CK(KK, iK, AK) ? AK : KK, wK
        }
      };
      return pK
    }

    function JK(KK, wK, iK) {
      return pK => {
        const aK = wK.own(iK);
        return CK(pK, KK, aK) ? `\u2066${`${aK}\xa0\u2192\xa0${pK}`}\u2069` : String(pK)
      }
    }

    function MK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK;
      if ("useTouchControls" === KK) return void(0, HK.e)(wK);
      KK in sK.e.get("clientEscMenuOptions") && sK.e.setClientEscMenuOptions({
        [KK]: wK
      });
      const pK = NK(KK);
      null !== pK && WK.gameBridge.send("setChunkAddDistance", {
        ...pK,
        [hK.get(KK)]: wK
      }), LK.f.setItem(KK, iK)
    }
    var OK = iK(857),
      dK = iK(2004);
    const fK = /party\s*voice/i;
    let eK = !1;

    function oK(KK) {
      return Object.keys(KK).some((KK => KK.startsWith("__reactFiber$")))
    }
    const FK = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function ZK(KK) {
      var wK;
      return (null !== (wK = KK.textContent) && void 0 !== wK ? wK : "").replace(/\s+/g, " ").trim()
    }

    function xK(KK) {
      for (const wK of function(KK) {
          const wK = new Set;
          for (const iK of KK.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) wK.add(iK);
          for (const iK of [KK, ...KK.querySelectorAll(FK)])
            for (const KK of iK.children) wK.add(KK);
          return [...wK]
        }(KK))
        if (!oK(wK) || !wK.matches(FK) && fK.test(ZK(wK))) return wK;
      return null
    }

    function yK(KK) {
      return KK.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const zK = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function SK(KK) {
      const wK = document.createTreeWalker(KK, NodeFilter.SHOW_TEXT, {
        acceptNode: KK => {
          var wK, iK;
          return zK.has(null !== (wK = null === (iK = KK.parentElement) || void 0 === iK ? void 0 : iK.tagName.toUpperCase()) && void 0 !== wK ? wK : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let AK = wK.nextNode(); null !== AK; AK = wK.nextNode()) {
        var iK;
        const KK = (null !== (iK = AK.textContent) && void 0 !== iK ? iK : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== KK) {
          var pK, aK;
          return (null !== (pK = null === (aK = KK.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === aK ? void 0 : aK[0]) && void 0 !== pK ? pK : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function mK(KK, wK) {
      const iK = yK(wK).slice(0, 40) || "blank";
      return `${(yK(KK.toLowerCase())||"none").slice(0,Math.max(23,OK.Gb-1-iK.length))}:${iK}`.slice(0, OK.Gb)
    }
    var TK = iK(7300),
      GK = iK(39588),
      EK = iK(39595),
      kK = iK(1974),
      lK = iK(1884),
      nK = iK(7949),
      BK = iK(2337),
      Kw = iK(1988),
      ww = iK(11264),
      iw = iK(39616),
      pw = iK(5242),
      aw = iK(1368);

    function Aw(KK) {
      let {
        setApplySettingsCallback: wK
      } = KK;
      const {
        clientEscMenuOptions: iK
      } = (0, sK.t)(["clientEscMenuOptions"]), [aK, AK] = (0, pK.useState)(!1), [XK, VK] = (0, pK.useState)(!1), [rK, QK] = (0, pK.useState)(6400), [WK, UK] = (0, pK.useState)(3600), [vK, jK] = (0, pK.useState)(!1), [tK, RK] = (0, pK.useState)(!1);

      function cK(KK) {
        const wK = "screenshot" === KK ? VK : AK;
        wK(!0);
        const iK = vK ? "normals" : tK ? "depth" : null;
        iw.devTools.downloadScene(KK, {
          width: rK,
          height: WK,
          colouring: iK
        }).catch((KK => {
          console.error("Couldn't download the scene", KK)
        })).finally((() => {
          wK(!1)
        }))
      }
      return (0, aw.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, aw.jsx)(kK.f, {
            onClick: pw.f,
            children: "Open Console"
          })]
        }), (0, aw.jsx)(ww.b, {
          label: "Disable Ambient Occlusion",
          checked: iK.disableAmbientOcclusion,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              disableAmbientOcclusion: KK
            }), wK(ww.e)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), iw.devTools.supports("ambientLight") && (0, aw.jsx)(ww.d, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: iK.ambientLightIntensity,
          onChange: KK => {
            iw.devTools.setAmbientLightIntensity(KK).then((() => {
              sK.e.setClientEscMenuOptions({
                ambientLightIntensity: KK
              })
            })).catch((KK => {
              console.error("Couldn't set the ambient light", KK)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), iw.devTools.supports("weaponRaycasts") && (0, aw.jsx)(ww.b, {
          label: "Show Weapon Raycasts",
          checked: iK.showWeaponRaycasts,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              showWeaponRaycasts: KK
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, aw.jsx)(ww.b, {
          label: "Hide Nametags",
          checked: iK.hideNametags,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              hideNametags: KK
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), iw.devTools.supports("sceneDownload") && (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(ww.b, {
            label: "Apply normal-based coloring",
            checked: vK,
            onClick: KK => {
              jK(KK), KK && RK(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, aw.jsx)(ww.b, {
            label: "Apply depth-based coloring",
            checked: tK,
            onClick: KK => {
              RK(KK), KK && jK(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, aw.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, aw.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, aw.jsx)(BK.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (KK, wK) => {
                const iK = parseInt(KK) || 6400;
                QK(iK)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: rK.toString()
            }), (0, aw.jsx)("span", {
              children: "X"
            }), (0, aw.jsx)(BK.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (KK, wK) => {
                const iK = parseInt(KK) || 3600;
                UK(iK)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: WK.toString()
            }), (0, aw.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, aw.jsxs)(kK.f, {
                onClick: () => {
                  cK("screenshot")
                },
                disabled: XK,
                children: [XK && (0, aw.jsx)(Kw.e, {}), "Download Screenshot"]
              }), (0, aw.jsxs)(kK.f, {
                onClick: () => {
                  cK("glb")
                },
                disabled: aK,
                children: [aK && (0, aw.jsx)(Kw.e, {}), "Download GLB"]
              })]
            })]
          }), (0, aw.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Xw = iK(4756),
      Vw = iK(6367),
      rw = iK(1403),
      Qw = iK(39499),
      Ww = iK(5719),
      Uw = iK(5733),
      vw = iK(1561),
      sw = iK(718),
      jw = iK(2029),
      tw = iK(5273);

    function Rw() {
      const {
        t: KK
      } = (0, QK.C)(), {
        userContext: wK
      } = (0, AK.c)(), iK = (0, jw.useNavigatePreserveSearch)();
      return (0, aw.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, aw.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, vw.c)(wK.getPlayerName(), !rK.featureFlags.canSeeRealPlayerNames)
        }), (0, aw.jsxs)(kK._, {
          className: "AccountSettingsEditName",
          title: KK("playerProfile:changeName"),
          onClick: () => {
            (0, tw.h)(), iK((0, sw.i)({
              name: wK.getPlayerName()
            }), {
              state: tw.d
            })
          },
          children: [(0, aw.jsx)(lK.b, {
            name: "pen"
          }), " ", KK("general:edit")]
        })]
      })
    }
    var Pw = iK(5255),
      uw = iK(414),
      Yw = iK(2962),
      qw = iK(3113),
      gw = iK(39489),
      Iw = iK(7225),
      Lw = iK(2018),
      Hw = iK(146),
      hw = iK(400),
      Nw = iK(4885),
      bw = iK(2888),
      Cw = iK(7441),
      Dw = iK(1525),
      Jw = iK(5526),
      Mw = iK(1854),
      Ow = iK(5454),
      dw = iK(5991),
      fw = iK(5905);

    function ew(KK) {
      let {
        preview: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), pK = (0, dw.c)().retiredRankRefundTextKey, aK = (0, fw.d)(wK, pK), AK = wK.premiumCurrency.toLocaleString();
      return (0, aw.jsx)(aw.Fragment, {
        children: iK(pK, {
          time: aK,
          amount: AK,
          superFriendLimit: (0, Dw.b)([hw.t.rank]),
          friendLimit: (0, Dw.b)([])
        })
      })
    }

    function ow(KK, wK) {
      Mw.NotificationProvider.showAlertPopup({
        title: KK,
        textOpts: wK,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Fw(KK, wK, iK) {
      const pK = wK instanceof uw.b ? wK.errorMessageForUser : null;
      null === pK && console.error(`Retired rank refund: ${KK} failed:`, wK), ow(null !== pK && void 0 !== pK ? pK : iK)
    }

    function Zw(KK) {
      let {
        className: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), [aK, AK] = (0, pK.useState)(!1);
      return (0, aw.jsx)(kK.h, {
        className: wK,
        loading: aK,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          AK(!0), async function() {
            let KK;
            try {
              KK = await (0, Jw.e)()
            } catch (wK) {
              return void Fw("loading the preview", wK, "store:rankCheckFailed")
            }
            if (!0 === await Mw.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, aw.jsx)(ew, {
                  preview: KK
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const KK = await (0, Jw.i)();
              (await rw.userContextManager.getCurrentUserContext()).setRanks(KK.ranks), Ow.premiumCurrencyWalletStore.refresh(), ow("store:retiredRankRefunded", {
                title: {
                  amount: KK.premiumCurrency.toLocaleString()
                }
              })
            } catch (wK) {
              Fw("refunding", wK, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            AK(!1)
          }))
        },
        children: iK("store:retiredRankRefund")
      })
    }
    var xw = iK(1774),
      yw = iK(5548),
      zw = iK(7429),
      Sw = iK(7435);
    var mw = iK(7324),
      Tw = iK(5721),
      Gw = iK(5623),
      Ew = iK(2867),
      kw = iK(10879);
    var lw = iK(5893);

    function nw(KK) {
      var wK;
      let {
        className: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = function() {
        const {
          userContext: KK
        } = (0, AK.c)(), {
          superRankInfo: wK
        } = KK, iK = (0, Hw.fc)(wK) ? wK.tier : null, pK = null === iK ? null : (0, hw.k)(iK), aK = null === pK ? null : {
          entitlementId: pK,
          placementId: (0, Nw.q)(hw.f.id).placementId,
          renewalPlacementIdOf: KK => (0, Gw.d)({
            productId: KK
          }) ? Ew.s : null
        }, XK = (0, kw.i)(aK, null !== iK || KK.ranksMayChange);
        return {
          ...XK,
          tierId: null === XK.subscription ? null : iK
        }
      }(), XK = null === aK.tierId ? "" : pK((0, Nw.q)(aK.tierId).nameKey), VK = null === (wK = aK.subscription) || void 0 === wK ? void 0 : wK.info, rK = void 0 !== VK && (0, Gw.d)({
        productId: (0, kw.e)(VK)
      });
      return (0, aw.jsx)(lw.f, {
        management: aK,
        name: XK,
        weeklyName: rK ? pK("store:weeklyPlan", {
          rank: XK
        }) : null,
        className: iK
      })
    }
    var Bw = iK(5878),
      Ki = iK(4029),
      wi = iK(5499),
      ii = iK(2836),
      ai = iK(5586),
      Ai = iK(3389),
      Xi = iK(2198),
      Vi = iK(5634),
      ri = iK(5886),
      Qi = iK(5865);

    function Wi(KK) {
      const {
        t: wK,
        selectedLanguage: iK
      } = (0, QK.C)(), {
        userContext: aK
      } = (0, AK.c)(), {
        superRankInfo: XK
      } = aK, VK = (0, ii.usePurchasesAllowed)(), rK = KK && ((0, Hw.fc)(XK) || aK.ranksMayChange) && VK, {
        accountId: WK,
        data: UK
      } = (0, Ai.g)(Vi.e, rK);
      if ((0, pK.useEffect)((() => {
          if (rK) return Vi.e.watchAccount(), Vi.e.refreshOnPush(Xi.c, "billing")
        }), [rK]), !rK || !(0, Hw.fc)(XK) || null === UK || WK !== aK.whamm) return null;
      const vK = (0, hw.k)(XK.tier),
        sK = null === vK ? null : (0, Qi.b)(UK, vK, Date.now());
      if (null === sK) return null;
      const jK = sK.renews ? "store:renewsOn" : "store:endsOn",
        tK = (0, QK.g)(iK.code, jK, sK.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        RK = (0, ii.getBillingStore)(),
        cK = null !== RK && (0, ai.l)(RK) ? (0, ri.p)(UK, RK) : null;
      return {
        text: wK(jK, {
          date: tK
        }),
        manageUrl: cK
      }
    }
    var Ui = iK(5977),
      vi = iK(6070),
      si = iK(1340),
      ji = iK.n(si);

    function ti(KK) {
      let {
        subscribable: wK,
        days: iK,
        price: aK,
        buying: AK,
        onBuyDays: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), [rK, WK] = (0, pK.useState)(ii.subscriptionsSold), UK = (0, Ui.e)(wK && rK), vK = wK && rK && !UK;
      return (0, aw.jsxs)(aw.Fragment, {
        children: [wK && (0, aw.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, aw.jsx)(vi.b, {
            onOfferedChange: WK,
            source: "accountSettings"
          })
        }), vK && (0, aw.jsx)(Ui.d, {
          days: iK,
          price: aK,
          disabled: AK,
          onClick: XK
        }), !vK && (0, aw.jsxs)(kK.k, {
          className: ji()("AccountSettingsHyperRankProlong", {
            GemSalientB: UK
          }),
          loading: AK,
          onClick: XK,
          children: [(0, aw.jsx)(Nw.k, {}), VK("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: iK,
            price: aK
          })]
        })]
      })
    }
    var Ri = iK(1574),
      ci = iK(39504),
      Pi = iK(6297),
      ui = iK(4934);

    function Yi() {
      const {
        t: KK
      } = (0, QK.C)(), {
        data: wK,
        failed: iK
      } = (0, Ai.g)(Pi.g, !0);
      return 0 === (null === wK || void 0 === wK ? void 0 : wK.length) || null === wK && !iK ? null : (0, aw.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, aw.jsx)("div", {
          className: "AccountSettingsLabel",
          children: KK("paymentHistory:title")
        }), null === wK && iK && (0, aw.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: KK("paymentHistory:loadFailed")
        }), null !== wK && (0, aw.jsx)("ul", {
          className: "PaymentHistoryList",
          children: wK.map((wK => (0, aw.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, aw.jsx)(ui.d, {
              entry: wK
            }), (0, aw.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, aw.jsx)("div", {
                children: (0, ui.i)(KK, wK)
              }), (0, aw.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(wK.at).toLocaleDateString(), "number" === typeof wK.orderId && ` \xb7 ${KK("paymentHistory:order",{orderId:wK.orderId})}`]
              })]
            })]
          }, (0, Pi.e)(wK))))
        })]
      })
    }
    var qi = iK(2862),
      gi = iK(5854),
      Ii = iK(10859),
      Li = iK(10864),
      Hi = iK(10870),
      Ni = iK(10909),
      bi = iK(3344),
      Ci = iK(10884),
      Di = iK(4942),
      Ji = iK(10900);

    function Mi() {
      return qi.h ? (0, aw.jsx)(Oi, {}) : null
    }

    function Oi() {
      var KK, wK;
      const {
        t: iK
      } = (0, QK.C)(), {
        data: pK,
        failed: aK
      } = (0, Ii.g)(), AK = (0, kw.i)(Li.o, !0), XK = null !== (KK = null === pK || void 0 === pK ? void 0 : pK.active) && void 0 !== KK ? KK : [], VK = (0, Hi.h)(AK), rK = (0, Li.k)(AK.subscription, null !== (wK = null === VK || void 0 === VK ? void 0 : VK.movingTo) && void 0 !== wK ? wK : null, XK), WK = null !== pK && (pK.ownedCores > 0 || XK.length > 0) || null !== AK.subscription && (null !== pK || aK), UK = null !== pK && AK.loaded && !WK, vK = (0, Ji.j)(UK);
      return WK || null !== vK ? (0, aw.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, aw.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, aw.jsx)(Di.g, {}), iK("memberCores:planName"), null !== pK && pK.ownedCores > 0 && (0, aw.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", iK("memberCores:freeCount", {
              free: String(pK.freeCores),
              owned: String(pK.ownedCores)
            }), ")"]
          })]
        }), null !== vK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("div", {
            className: "SettingNote",
            children: iK("memberCores:getNote")
          }), (0, aw.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, aw.jsxs)(kK.k, {
              className: "AccountSettingsMemberCoresAction",
              to: bi.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: jK.d,
              children: [(0, aw.jsx)(Di.g, {}), iK("memberCores:fromPrice", {
                price: (0, gi.h)(iK, vK.smallestPlan, "long")
              })]
            })
          })]
        }), WK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(Ci.e, {
            management: AK,
            backsMemberships: null === pK || XK.length > 0
          }), null === pK && (0, aw.jsx)("div", {
            className: "SettingNote",
            children: iK("memberCores:loadFailed")
          }), XK.length > 0 && (0, aw.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, Ii.e)(pK, AK) && (0, aw.jsx)("div", {
              className: "SettingNote",
              children: iK("memberCores:coresEnded")
            }), XK.map((KK => {
              var wK;
              return (0, aw.jsx)(Ni.c, {
                delegation: KK,
                endsAt: null !== (wK = rK.get(KK.delegationId)) && void 0 !== wK ? wK : null,
                compact: !0
              }, KK.delegationId)
            }))]
          }), (0, aw.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, aw.jsx)(kK.h, {
              className: "AccountSettingsMemberCoresAction",
              to: bi.f,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: jK.d,
              children: iK("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var di = iK(3135),
      fi = iK(39629),
      ei = iK(39632);

    function oi() {
      Mw.NotificationProvider.showCustomPopup({
        body: KK => (0, aw.jsx)(ei.d, {
          initialCode: null,
          onSpend: () => {
            KK(), (0, Ki.r)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function Fi() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, fi.i)() ? (0, aw.jsxs)("div", {
        className: "SettingBox",
        children: [(0, aw.jsx)("div", {
          className: "AccountSettingsLabel",
          children: KK("giftCardRedeem:settingsLabel")
        }), (0, aw.jsx)(di.c, {
          onClick: oi,
          children: KK("giftCardRedeem:link")
        })]
      }) : null
    }
    var Zi = iK(6074),
      xi = iK(1536),
      yi = iK(7917),
      zi = iK(1116),
      Si = iK(1505),
      mi = iK(1777),
      Ti = iK(3165),
      Gi = iK(5177);
    const Ei = {
      appStore: {
        name: ri.v.appStore,
        ...cK.Ec.appStore
      },
      googlePlay: {
        name: ri.v.googlePlay,
        ...cK.Ec.googlePlay
      },
      discord: {
        name: ri.v.discord,
        ...cK.Ec.discord
      }
    };

    function ki(KK) {
      let {
        warnings: wK,
        subscriptions: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, aw.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [wK.map((KK => (0, aw.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: pK(KK)
        }, KK))), null === iK && (0, aw.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: pK("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== iK && iK.length > 0 && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: pK("auth:deleteAccountStoreSubscriptions")
          }), (0, aw.jsx)(Gi.b, {
            className: "DeleteAccountSubtitleLinks",
            links: iK.map((KK => {
              let {
                store: wK,
                managementUrl: iK
              } = KK;
              return {
                ...Ei[wK],
                url: iK
              }
            }))
          })]
        })]
      })
    }

    function li(KK) {
      let {
        deletion: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, QK.C)(), aK = KK => null === KK ? "" : (0, QK.g)(pK.code, wK.message, KK, {
        dateStyle: "medium"
      });
      return (0, aw.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [iK(wK.message, {
          date: aK(wK.erasesAt),
          until: aK(wK.keptUntil),
          reviewDate: aK(wK.reviewAt)
        }), (0, aw.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: iK("auth:accountDeletionFooter")
        })]
      })
    }
    var ni = iK(7967);

    function Bi() {
      const {
        userContext: KK,
        isUserContextUpdating: wK
      } = (0, AK.c)(), {
        t: iK
      } = (0, QK.C)(), [aK, XK] = (0, pK.useState)(!1), [VK, WK] = (0, pK.useState)(null), [UK, vK] = (0, pK.useState)(null), jK = (0, Ti.e)(), tK = wK || aK, RK = aK || wK && (null === UK || void 0 === UK ? void 0 : UK.account) === KK.whamm;
      return (0, aw.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, aw.jsxs)(di.c, {
          onClick: async function() {
            if (!aK) {
              XK(!0);
              try {
                const wK = await async function() {
                  const [wK, pK] = await Promise.all([(0, ri.e)(), wp(KK)]);
                  if (!jK.current) return xi.c.ok();
                  const aK = (0, vw.c)(KK.getPlayerName(), !rK.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Mw.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: aK
                        }
                      },
                      subtitle: (0, aw.jsx)(ki, {
                        warnings: Kp(KK.hasLogin(), pK),
                        subscriptions: wK
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: pK ? iK("auth:deleteAccountTypedConfirm", {
                        playerName: aK
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return xi.c.ok();
                  const AK = await (0, rw.postJsonWithMetricsCookiesAndJsonResponse)(`${Si.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: sK.e.get("gameState")
                  }, {
                    retries: 3
                  }, KK.getMetricsCookies());
                  if (AK.error) return xi.c.error(AK.error);
                  const {
                    deletion: XK
                  } = AK;
                  return await Mw.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, aw.jsx)(li, {
                      deletion: XK
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, uK.isDiscordClient)() && (0, mi.o)("User deleted their account"), ni.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), vK({
                    account: KK.whamm
                  }), (0, yi.c)(KK.whamm, {
                    keepStoredGuest: !0
                  }), xi.c.ok()
                }(), pK = wK.isError() ? wK.asError().message : null;
                WK(pK)
              } catch (wK) {
                console.error("Failed to delete account:", wK), WK(iK("auth:genericDeleteAccountError"))
              }
              XK(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: tK,
          children: [iK("auth:deleteAccount"), RK ? (0, aw.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, aw.jsx)(Kw.e, {})
          }) : (0, aw.jsx)(lK.b, {
            name: "arrow-up-right-from-square"
          })]
        }), VK && (0, aw.jsx)("div", {
          className: "DeleteAccountError",
          children: VK
        })]
      })
    }

    function Kp(KK, wK) {
      const iK = KK ? ["auth:deleteAccountPromptWarning"] : [wK ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, uK.isDiscordClient)() ? [...iK, "auth:discordActivityKickWarning"] : iK
    }
    async function wp(KK) {
      try {
        const {
          accountCreatedAt: wK
        } = await (0, zi.l)(Lw.e.getPlayerProfile(KK, {
          lowerCaseName: KK.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== wK && Date.now() - wK >= 7 * Hw.d
      } catch (wK) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", wK), !0
      }
    }
    var ip = iK(3384),
      pp = iK(3842),
      ap = iK(3840);

    function Ap() {
      const {
        t: KK
      } = (0, QK.C)(), {
        blockNonFriends: wK
      } = (0, sK.t)(["blockNonFriends"]), {
        userContext: iK
      } = (0, AK.c)(), [aK, XK] = (0, pK.useState)(!1), [VK, rK] = (0, pK.useState)(!1);
      return (0, aw.jsx)(ww.b, {
        label: KK("settingsMenu:blockNonFriends"),
        circleInfoText: KK("settingsMenu:blockNonFriendsInfo"),
        note: VK ? KK("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: wK,
        disabled: aK,
        onClick: KK => {
          (0, dK.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: KK ? "on" : "off"
          }), XK(!0), rK(!1), Lw.e.setBlockNonFriends(iK, KK).then((() => {
            sK.e.set({
              blockNonFriends: KK
            })
          })).catch((KK => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", KK), rK(!0)
          })).finally((() => {
            XK(!1)
          }))
        }
      })
    }

    function Xp() {
      const {
        t: KK
      } = (0, QK.C)(), {
        data: wK,
        failed: iK
      } = (0, Ai.g)(ip.d, !0), pK = null === wK ? null : (0, ip.e)(wK);
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(Ap, {}), (0, aw.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, aw.jsx)("div", {
            className: "AccountSettingsLabel",
            children: KK("settingsMenu:blockedAndIgnoredPlayers")
          }), null === pK && !iK && (0, aw.jsx)(Kw.e, {}), null === pK && iK && (0, aw.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [KK("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, aw.jsx)(kK.f, {
              className: "SmallTextLight",
              onClick: () => {
                ip.d.refresh()
              },
              children: KK("general:tryAgain")
            })]
          }), 0 === (null === pK || void 0 === pK ? void 0 : pK.length) && (0, aw.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: KK("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== pK && pK.length > 0 && (0, aw.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: pK.map((wK => {
              let {
                name: iK,
                exclusion: pK
              } = wK;
              const aK = ap.e[pK];
              return (0, aw.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, aw.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: iK
                }), (0, aw.jsx)(kK.h, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, pp.f)(aK, iK, {
                      chatMessage: null
                    })
                  },
                  children: KK(ap.g[aK].text)
                })]
              }, iK)
            }))
          })]
        })]
      })
    }
    const Vp = (0, pK.memo)((function(KK) {
      var wK;
      let {
        inGame: iK
      } = KK;
      const {
        t: aK,
        selectedLanguage: XK
      } = (0, QK.C)(), {
        hideSocialLocationFrom: VK,
        directMessagesOff: WK,
        accountTooNewToDirectMessage: UK
      } = (0, sK.t)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), vK = (0, Iw.j)(), jK = (0, ii.usePurchasesAllowed)(), tK = (0, Zi.h)();
      (0, Tw.h)();
      const RK = (0, Xw.e)(),
        {
          userContext: cK,
          isUserContextUpdating: PK
        } = (0, AK.c)();
      (0, Pw.o)();
      const uK = (0, Hw.Ub)((0, QK.m)(XK.code, "general:timeLeft"), cK.superRankInfo),
        YK = null === (wK = Wi(!0)) || void 0 === wK ? void 0 : wK.text,
        qK = Date.now(),
        gK = (0, bw.j)(qK),
        IK = (0, Nw.y)(qK),
        LK = (0, bw.h)(qK),
        HK = (0, Nw.q)(gK.id),
        {
          purchasing: hK,
          error: NK,
          purchase: bK
        } = (0, Ww.e)(Uw.b),
        CK = LK && (0, aw.jsxs)(kK.k, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, wi.e)({
              productId: IK.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, aw.jsx)(Nw.k, {}), aK(HK.giftKey)]
        }),
        DK = (0, Nw.m)(cK.getPlayerRanks(), qK),
        JK = (0, Nw.u)(cK.superRankInfo, qK),
        MK = function() {
          var KK;
          return (0, yw.c)(xw.mb, (null !== (KK = (0, Sw.g)()) && void 0 !== KK ? KK : zw.h).settingsLine)
        }(),
        OK = (0, mw.b)(null !== JK && void 0 !== JK ? JK : qK, "superRankEnds:settingsLine"),
        fK = gK.id !== hw.t.id || (0, Hw.fc)(cK.superRankInfo),
        eK = fK && !DK && (0, Hw.fc)(cK.superRankInfo) ? cK.superRankInfo : null,
        oK = uK ? aK("general:timeLeft", {
          time: uK
        }) : !(fK && jK) && YK,
        [FK, ZK] = (0, pK.useState)(!1),
        [xK, yK] = (0, pK.useState)(!1),
        zK = (0, pK.useRef)(null);
      (0, Vw.c)(zK, iK);
      const SK = (0, Yw.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        mK = cK !== rw.NULL_USER_CONTEXT && !cK.isLoggedIn() && 0 !== (null === SK || void 0 === SK ? void 0 : SK.length),
        [TK, GK] = (0, pK.useState)([]),
        [EK, nK] = (0, pK.useState)(!1),
        BK = cK.playerHasRank("youtuber"),
        iw = (0, pK.useCallback)((() => Lw.e.getPlayerProfile(cK, {
          lowerCaseName: cK.getPlayerName().toLowerCase()
        }).then((KK => {
          GK(KK.socialLinks)
        })).catch((KK => {
          console.error("Failed to refresh social links", KK)
        }))), [cK]);
      (0, pK.useEffect)((() => {
        const KK = setInterval(RK, 1e3);
        return () => {
          clearInterval(KK)
        }
      }), [RK]), (0, pK.useEffect)((() => {
        if (!BK || PK) return;
        let KK = !1;
        return nK(!0), GK([]), Lw.e.getPlayerProfile(cK, {
          lowerCaseName: cK.getPlayerName().toLowerCase()
        }).then((wK => {
          KK || GK(wK.socialLinks)
        })).catch((KK => {
          console.error("Failed to load social links", KK)
        })).finally((() => {
          KK || nK(!1)
        })), () => {
          KK = !0
        }
      }), [BK, PK, cK]);
      const pw = (0, aw.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [aK("homePage:discordNamePopupTitle"), (0, aw.jsxs)(jw.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, sw.i)({
            name: cK.getPlayerName()
          }),
          showPress: !0,
          ...(0, Pw.j)(cK, {
            closeMenus: !iK,
            plainClicksOnly: !0
          }),
          children: [(0, aw.jsx)(lK.b, {
            name: "arrow-up-right-from-square"
          }), " ", aK(iK ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, aw.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [iK && (0, aw.jsx)(Ri.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: aK("settingsMenu:accountSettingsInGameWarning")
        }), iK && (0, aw.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [pw, (0, aw.jsx)(Rw, {})]
        }), (0, aw.jsxs)("div", {
          ref: zK,
          className: ji()("AccountSettingsLockable", {
            AccountSettingsLocked: iK
          }),
          "data-pad-ignore": iK || void 0,
          children: [!iK && (0, aw.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [pw, (0, aw.jsx)(gw.c, {})]
          }), (0, aw.jsx)(ww.b, {
            label: (() => {
              if ((0, Dw.m)(VK)) {
                const KK = (0, QK.m)(XK.code, "general:timeLeft"),
                  wK = (0, Hw.T)(KK, Date.now(), VK + Dw.k);
                return `${aK("settingsMenu:hideSocialLocation")} (${aK("general:timeLeft",{time:wK})})`
              }
              return aK("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const KK = !(0, Dw.m)(VK);
              (0, dK.reportAnalyticsClick)({
                id: "social.hide_location",
                value: KK ? "on" : "off"
              }), ZK(!0), Lw.e.setHideSocialLocation(cK, KK).then((() => {
                sK.e.set({
                  hideSocialLocationFrom: KK ? Date.now() : null
                })
              })).finally((() => {
                ZK(!1)
              }))
            },
            checked: (0, Dw.m)(VK),
            disabled: FK
          }), uw.A && null === vK && !UK && (0, aw.jsx)(ww.b, {
            label: aK("directMessage:allowSetting"),
            onClick: KK => {
              (0, dK.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: KK ? "on" : "off"
              }), yK(!0), Lw.e.setDirectMessagesOff(cK, !KK).then((() => {
                sK.e.set({
                  directMessagesOff: !KK
                })
              })).catch((KK => {
                console.error("Failed to change whether friends can message the player", KK)
              })).finally((() => {
                yK(!1)
              }))
            },
            checked: !WK,
            disabled: xK
          }), BK && (0, aw.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, aw.jsx)("div", {
              className: "AccountSettingsLabel",
              children: aK("settingsMenu:socialLinks")
            }), EK && (0, aw.jsx)(Kw.e, {}), !EK && (0, aw.jsx)(ci.b, {
              socialLinks: TK,
              editable: !0,
              userContext: cK,
              onLinksUpdated: iw
            })]
          }), !iK && (0, aw.jsxs)("div", {
            className: "SettingBox",
            children: [(0, aw.jsx)("div", {
              className: "AccountSettingsLabel",
              children: aK(mK ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, aw.jsx)(qw.d, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, Qw.e)(cK) && (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, aw.jsx)(Qw.c, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, aw.jsx)(Bi, {})]
          }), iK && (0, aw.jsx)(Bi, {}), null !== eK && (0, aw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, aw.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, aw.jsx)(Nw.i, {
                tierId: eK.tier
              })
            }), (0, aw.jsx)(nw, {})]
          }), !DK && jK && (0, aw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, aw.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, aw.jsx)(Nw.i, {
                tierId: gK.id
              })
            }), null !== JK && (0, aw.jsx)(Cw.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: JK,
              timeLeft: MK ? OK : void 0
            }), (0, aw.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, aw.jsxs)(kK.k, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Ki.r)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, aw.jsx)(Nw.k, {}), aK(null !== JK ? "store:upgradeToHyperRank" : HK.getKey)]
              }), null !== JK && (0, aw.jsx)(Zw, {
                className: "AccountSettingsHyperRankProlong"
              }), CK]
            }), (0, aw.jsx)(Zi.d, {
              ...tK
            })]
          }), DK && (0, aw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, aw.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, aw.jsx)(Nw.i, {
                tierId: gK.id
              }), oK && (0, aw.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", oK, ")"]
              })]
            }), fK && (0, aw.jsx)(nw, {}), jK && LK && (0, aw.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, Hw.fc)(cK.superRankInfo) && (0, aw.jsx)(ti, {
                subscribable: gK.id === hw.f.id,
                days: IK.product.days,
                price: IK.price,
                buying: hK,
                onBuyDays: () => {
                  bK(IK.id, "accountSettings")
                }
              }), CK]
            }), NK && (0, aw.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: aK(NK)
            }), (0, aw.jsx)(Zi.d, {
              ...tK
            })]
          }), (0, aw.jsx)(Bw.d, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, aw.jsx)(Mi, {}), (0, aw.jsx)(Fi, {}), (0, aw.jsx)(Yi, {}), rK.featureFlags.useSocialFeatures && (0, aw.jsx)(Xp, {})]
        })]
      })
    }));
    var rp = iK(39660),
      Qp = iK(6021),
      Wp = iK(1538),
      Up = iK(1948),
      vp = iK(2796),
      sp = iK(13921),
      jp = iK(39664);

    function tp() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, vp.k)("localPlayerAlive") ? (0, aw.jsx)(sp.b, {
        icon: "camera-alt",
        title: KK("screenshotMode:title"),
        sub: KK("screenshotMode:entrySub"),
        onClick: jp.d
      }) : null
    }
    var Rp = iK(39677),
      cp = iK(39686);
    const Pp = [.8, .9, 1, 1.1, 1.25];

    function Yp(KK, wK) {
      if (null !== KK && "site" !== KK) return wK("disableChat" === KK ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const qp = (0, pK.memo)((function(KK) {
      let {
        inGame: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, QK.C)(), {
        clientEscMenuOptions: aK,
        showDebugOverlay: AK,
        isTouchScreen: XK
      } = (0, sK.t)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), WK = (0, VK.h)("hideCoordinates"), UK = (0, Iw.j)(), vK = (0, cp.h)(aK, XK);
      let jK = "settingsMenu:showCoordinates",
        tK = "settingsMenu:showChunkCoordinates";

      function RK(KK) {
        const wK = new Intl.DisplayNames([KK], {
          type: "language"
        }).of(KK);
        return wK.charAt(0).toUpperCase() + wK.slice(1)
      }
      return WK && (jK = "settingsMenu:showCoordinatesHidden", tK = "settingsMenu:showChunkCoordinatesHidden"), (0, aw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [wK && rK.featureFlags.canUseInviteLinks && (0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: iK("settingsMenu:inviteLink")
          }), (0, aw.jsx)(rp.e, {})]
        }), (0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: iK("settingsMenu:language")
          }), (0, aw.jsx)(Qp.d, {
            options: Object.entries(QK.k).map((KK => {
              let [wK, iK] = KK;
              return {
                label: (0, aw.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, aw.jsx)("img", {
                    src: iK.flagImg,
                    alt: "flag"
                  }), (0, aw.jsxs)("span", {
                    children: [RK(wK), " ", (0, aw.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", wK, ")"]
                    })]
                  })]
                }),
                value: wK
              }
            })),
            value: pK.code,
            onChange: KK => {
              Wp.g.get().setCurrentLanguage(KK.value)
            }
          })]
        }), (0, aw.jsx)(ww.c, {
          label: iK("settingsMenu:uiSize"),
          options: Pp.map((KK => ({
            value: String(KK),
            label: `${Math.round(100*KK)}%`
          }))),
          value: String(aK.uiSize),
          onChange: KK => {
            sK.e.setClientEscMenuOptions({
              uiSize: Number(KK)
            })
          },
          circleInfoText: iK("settingsMenu:uiSizeInfo")
        }), wK && XK && (0, Rp.e)() && (0, aw.jsx)(tp, {}), !(0, rK.isMobileApp)() && (0, Up.h)() && rK.featureFlags.useForceRotateForceFullscreenOverlay && (0, aw.jsx)(ww.b, {
          label: iK("settingsMenu:disableFullscreenMode"),
          checked: aK.disableFullscreen,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              disableFullscreen: KK
            })
          }
        }), (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(ww.b, {
            label: iK(jK),
            checked: aK.showCoordinates,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showCoordinates: KK
              })
            },
            disabled: WK
          }), (0, aw.jsx)(ww.b, {
            label: iK(tK),
            checked: aK.showChunkCoordinates,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showChunkCoordinates: KK
              })
            },
            disabled: WK
          }), (0, aw.jsx)(ww.b, {
            label: iK("settingsMenu:showFps"),
            checked: aK.showFPS,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showFPS: KK
              })
            }
          }), aK.experimentalNewHud && (0, aw.jsx)(ww.c, {
            label: iK("hudInfo:position"),
            options: cK.Wb.filter((KK => (0, cp.d)(KK, XK))).map((KK => ({
              value: KK,
              label: iK(`hudInfo:${KK}`)
            }))),
            value: vK,
            onChange: KK => {
              !async function(KK) {
                if ("topRight" === KK) {
                  const KK = Mw.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await KK.getResult()) return
                }
                sK.e.setClientEscMenuOptions({
                  hudInfoPosition: KK
                })
              }(KK)
            },
            circleInfoText: iK("hudInfo:positionInfo"),
            note: "topRight" === vK ? iK("hudInfo:topRightNote") : void 0
          }), "site" !== UK && (0, aw.jsx)(ww.b, {
            label: iK("settingsMenu:showChat"),
            checked: null === UK && aK.showChat,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showChat: KK
              })
            },
            disabled: null !== UK,
            note: Yp(UK, iK)
          }), (0, aw.jsx)(ww.b, {
            label: iK("settingsMenu:showDebugOverlay"),
            checked: AK,
            onClick: KK => {
              sK.e.set({
                showDebugOverlay: KK
              })
            }
          }), (0, aw.jsx)(ww.b, {
            label: iK("settingsMenu:showNewItemIndicator"),
            checked: aK.showNewItemIndicator,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showNewItemIndicator: KK
              })
            }
          }), (0, aw.jsx)(ww.b, {
            label: iK("settingsMenu:showTeamSymbols"),
            checked: aK.showTeamSymbols,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showTeamSymbols: KK
              })
            },
            circleInfoText: iK("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, aw.jsx)(ww.b, {
          label: iK("settingsMenu:legacyNavigationBar"),
          checked: aK.legacyNavigationBar,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              legacyNavigationBar: KK
            })
          },
          circleInfoText: iK("settingsMenu:legacyNavigationBarInfo")
        }), (0, aw.jsx)(ww.b, {
          label: iK("newHud:setting"),
          checked: aK.experimentalNewHud,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              experimentalNewHud: KK
            }), (0, dK.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: KK ? "on" : "off"
            })
          },
          circleInfoText: iK("newHud:settingInfo")
        })]
      })
    }));

    function gp(KK) {
      return `${Math.round(100*KK)}%`
    }
    const Ip = (0, pK.memo)((function() {
      const {
        t: KK
      } = (0, QK.C)(), {
        soundVolume: wK,
        musicVolume: iK,
        clientEscMenuOptions: pK
      } = (0, sK.t)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, aw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(ww.d, {
            name: KK("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: iK,
            onChange: KK => {
              sK.e.set({
                musicVolume: Math.round(100 * KK) / 100
              })
            },
            format: gp
          }), (0, aw.jsx)(ww.d, {
            name: KK("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: wK,
            onChange: KK => {
              sK.e.set({
                soundVolume: Math.round(100 * KK) / 100
              })
            },
            format: gp
          })]
        }), (0, aw.jsx)(ww.b, {
          label: KK("settingsMenu:showSoundDirections"),
          checked: pK.showSoundDirections,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              showSoundDirections: KK
            })
          },
          circleInfoText: KK("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var Lp = iK(1084),
      Hp = iK(3352),
      hp = iK(3348);
    const Np = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function bp() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, Ti.e)(), {
        mobilePushNotificationsCanAsk: iK
      } = (0, sK.t)(["mobilePushNotificationsCanAsk"]), [aK, AK] = (0, pK.useState)(null), [XK, VK] = (0, pK.useState)(!1), [rK, WK] = (0, pK.useState)(null), [UK, vK] = (0, pK.useState)(!1), jK = (0, pK.useCallback)((() => {
        (0, Hp.c)().then((KK => {
          wK.current && (AK(KK), VK(!1))
        })).catch((KK => {
          console.error("Failed to load push notification targets:", KK), wK.current && VK(!0)
        }))
      }), [wK]), tK = (0, pK.useCallback)((() => {
        (0, hp.g)().then((KK => {
          wK.current && WK((() => KK))
        }))
      }), [wK]);
      (0, pK.useEffect)((() => {
        jK()
      }), [jK]), (0, pK.useEffect)((() => {
        tK()
      }), [tK, iK]), (0, RK.f)(Hp.i, jK);
      const cK = null === aK ? [] : Object.keys(Np).filter((KK => aK[KK] > 0));
      return (0, aw.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, aw.jsx)("div", {
          className: "SliderText",
          children: KK("notificationSettings:pushNotifications")
        }), null === aK && XK && (0, aw.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: KK("notificationSettings:pushTargetsLoadFailed")
        }), null !== aK && 0 === cK.length && (0, aw.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: KK("notificationSettings:pushTargetsNone")
        }), cK.length > 0 && (0, aw.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: cK.map((wK => {
            var iK;
            return (0, aw.jsx)("li", {
              children: KK(Np[wK], {
                count: null !== (iK = null === aK || void 0 === aK ? void 0 : aK[wK]) && void 0 !== iK ? iK : 0
              })
            }, wK)
          }))
        }), null !== rK && (0, aw.jsx)(kK.f, {
          className: "PushNotificationSettingsButton",
          loading: UK,
          onClick: () => {
            vK(!0), rK().catch((KK => {
              console.error("Failed to turn on push notifications:", KK)
            })).finally((() => {
              wK.current && (vK(!1), tK())
            }))
          },
          children: KK("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Cp = iK(5292),
      Dp = iK(3330),
      Jp = iK(2219);
    async function Mp() {
      return "dailyDropReminderAsked_" + (await rw.userContextManager.getCurrentUserContext()).whamm
    }

    function Op(KK) {
      return async function(KK) {
        if (KK.remindersOn || (0, sK.h)(sK.e.get("gameState"))) return null;
        const wK = await Mp();
        if (null !== LK.f.getItem(wK)) return null;
        const [iK, pK] = await Promise.all([(0, hp.g)().catch((KK => (console.error("Couldn't tell whether this device can take push notifications:", KK), null))), dp()]);
        if (null === iK && !pK) return null;
        if (null !== iK && ((0, Dp.d)() || (0, hp.j)())) return null;
        return {
          askedKey: wK,
          requester: iK
        }
      }(KK).catch((KK => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", KK), null)))
    }

    function dp() {
      return (0, Hp.c)().then((KK => KK.app + KK.browser + KK.msnPlay > 0), (KK => (console.error("Couldn't tell where push notifications reach this account:", KK), !0)))
    }
    async function fp(KK) {
      const wK = (0, Cp.u)({
          remindersOn: !0
        }),
        iK = null === KK ? Promise.resolve() : KK(),
        [pK, aK] = await Promise.allSettled([wK, iK]);
      "rejected" === pK.status && console.error("Failed to turn on Lucky Skin Block reminders:", pK.reason), "rejected" === aK.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", aK.reason), "rejected" !== pK.status && "rejected" !== aK.status || Jp.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const ep = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      op = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Fp(KK) {
      let {
        setting: wK,
        value: iK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)(), AK = (0, Ti.e)(), [XK, VK] = (0, pK.useState)(null), [rK, WK] = (0, pK.useState)(!1), [UK, vK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        "remindersOn" === wK && (0, hp.g)().then((KK => {
          AK.current && vK((() => KK))
        }), (KK => {
          console.error("Couldn't tell whether this device can take push notifications:", KK)
        }))
      }), [wK, AK]), (0, aw.jsx)(ww.b, {
        className: ji()({
          DailyDropSettingFailed: rK
        }),
        label: aK(op[wK].label),
        checked: null !== XK && void 0 !== XK ? XK : iK,
        note: rK ? aK("dailyDrop:settingFailed") : void 0,
        onClick: KK => {
          null === XK && (VK(KK), WK(!1), KK && null !== UK && UK().catch((KK => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", KK)
          })), (0, Cp.t)("daily_drop.setting", `${op[wK].reportAs}_${KK?"on":"off"}`), "remindersOn" === wK && Mp().then((KK => {
            LK.f.setItem(KK, !0)
          }), (KK => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", KK)
          })), (0, Cp.u)("hidden" === wK ? {
            hidden: KK
          } : {
            remindersOn: KK
          }).catch((KK => {
            console.error(`Failed to save the Lucky Skin Block's ${wK} setting:`, KK), AK.current && WK(!0)
          })).finally((() => {
            AK.current && VK(null)
          })))
        }
      })
    }
    const Zp = (0, pK.memo)((function() {
      const {
        t: KK
      } = (0, QK.C)(), {
        clientEscMenuOptions: wK
      } = (0, sK.t)(["clientEscMenuOptions"]), {
        userContext: iK
      } = (0, AK.c)(), pK = iK.dailyDrop;
      return (0, aw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [rK.featureFlags.useSocialFeatures && (0, aw.jsx)(ww.c, {
          label: KK("notificationSettings:friendRequests"),
          options: Lp.e.map((wK => ({
            value: wK,
            label: KK(ep[wK].label)
          }))),
          value: wK.friendRequestNotifications,
          onChange: KK => {
            sK.e.setClientEscMenuOptions({
              friendRequestNotifications: KK
            })
          },
          circleInfoText: (0, aw.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Lp.e.map((wK => (0, aw.jsxs)("div", {
              children: [(0, aw.jsx)("b", {
                children: KK(ep[wK].label)
              }), ": ", KK(ep[wK].info)]
            }, wK)))
          })
        }), rK.featureFlags.useSocialFeatures && (0, aw.jsx)(ww.b, {
          label: KK("settingsMenu:showFriendOnlineToasts"),
          checked: wK.showFriendOnlineToasts,
          onClick: KK => {
            sK.e.setClientEscMenuOptions({
              showFriendOnlineToasts: KK
            })
          }
        }), null !== pK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(Fp, {
            setting: "remindersOn",
            value: pK.remindersOn
          }), (0, aw.jsx)(Fp, {
            setting: "hidden",
            value: pK.hidden
          })]
        }), (0, aw.jsx)(bp, {})]
      })
    }));
    var xp = iK(866),
      yp = iK(970),
      zp = iK(1034),
      Sp = iK(11239),
      mp = iK(6452),
      Tp = iK(29),
      Gp = iK(1130),
      Ep = iK(1149),
      kp = iK(1135);

    function lp() {
      const {
        t: KK
      } = (0, QK.C)(), {
        clientEscMenuOptions: wK
      } = (0, sK.t)(["clientEscMenuOptions"]), iK = (0, kp.l)(Gp.o), aK = (0, pK.useRef)({
        landscape: !1,
        portrait: !1
      });
      aK.current.landscape ||= (0, Ep.c)(), aK.current.portrait ||= (0, Ep.e)();
      const AK = function(KK, wK, iK) {
        return KK ? wK ? ["portrait", "landscape"] : ["portrait"] : iK ? ["landscape", "portrait"] : ["landscape"]
      }(iK, aK.current.landscape, aK.current.portrait);
      return (0, aw.jsx)(aw.Fragment, {
        children: AK.map((iK => {
          const pK = function(KK) {
              return "portrait" === KK ? "cameraFOVPortrait" : "cameraFOV"
            }(iK),
            aK = "portrait" === iK || AK.length > 1,
            XK = KK("portrait" === iK ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, aw.jsx)(ww.d, {
            name: aK ? `${KK("settingsMenu:fieldOfView")} (${XK})` : KK("settingsMenu:fieldOfView"),
            min: Gp.k,
            max: Gp.i,
            step: 1,
            initValue: wK[pK],
            onChange: KK => {
              sK.e.setClientEscMenuOptions("cameraFOVPortrait" === pK ? {
                cameraFOVPortrait: KK
              } : {
                cameraFOV: KK
              })
            }
          }, iK)
        }))
      })
    }
    var np = iK(6910),
      Bp = iK(39691);

    function Ka() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), {
        clientEscMenuOptions: iK
      } = (0, sK.t)(["clientEscMenuOptions"]), [aK, AK] = (0, pK.useState)(!1), [XK, VK] = (0, pK.useState)(!1), rK = () => {
        AK((0, Bp.N)()), VK((0, np.e)("pixelScale"))
      };
      (0, pK.useEffect)((() => (rK(), (0, Bp.V)(rK))), []), (0, RK.f)("appManagerUpdated|clientEscMenuOptions", rK);
      const WK = iK.pixelSmoothing && (XK || aK) ? (0, aw.jsx)(wa, {
        on: !XK
      }) : null;
      return (0, aw.jsx)(ww.d, {
        name: wK("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (KK = iK.pixelScale) && void 0 !== KK ? KK : 1,
        onChange: KK => {
          const wK = KK !== sK.e.get("clientEscMenuOptions").pixelScale || (0, Bp.J)();
          wK && (0, np.g)("pixelScale"), sK.e.setClientEscMenuOptions({
            pixelScale: KK
          }), wK && (0, Bp.d)()
        },
        circleInfoText: wK("settingsMenu:pixelScaleInfo"),
        note: aK ? wK("settingsMenu:pixelScaleLowered") : void 0,
        format: KK => `${KK}x`,
        labelAction: WK
      })
    }

    function wa(KK) {
      let {
        on: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)();
      return (0, aw.jsx)(kK._, {
        ariaLabel: iK("settingsMenu:pixelScaleAutoLabel"),
        active: wK,
        pressed: wK,
        onClick: () => {
          wK ? (0, np.g)("pixelScale") : ((0, np.b)("pixelScale"), sK.e.setClientEscMenuOptions({
            pixelScale: (0, rK.getDeviceDefaultPixelScale)()
          })), (0, Bp.d)()
        },
        children: iK("settingsMenu:pixelScaleAuto")
      })
    }
    var ia = iK(39704),
      pa = iK(39707),
      aa = iK(39710);

    function Aa(KK) {
      var wK, aK, AK;
      let {
        minChunkAddDist: XK,
        getValue: WK,
        onChange: UK,
        setApplySettingsCallback: vK
      } = KK;
      const {
        t: jK
      } = (0, QK.C)(), {
        clientEscMenuOptions: tK
      } = (0, sK.t)(["clientEscMenuOptions", "showDistantNametags"]), [, uK] = (0, pK.useReducer)((KK => KK + 1), 0);
      (0, RK.f)("updatedChunkLoadDist", uK);
      const qK = (0, pK.useRef)(tK.antiAliasing),
        gK = (0, pK.useRef)(tK.useWebGpu),
        [IK, HK] = (0, pK.useState)(null),
        [hK, NK] = (0, pK.useState)(!1),
        [bK, CK] = (0, pK.useState)((() => (0, mp.f)(rK.featureFlags.settings.canUseShaderPacks))),
        [MK] = (0, pK.useState)((() => sK.e.isWebGpuDefaultOff())),
        [OK] = (0, pK.useState)(yp.h),
        [dK] = (0, pK.useState)(zp.i),
        [fK] = (0, pK.useState)((() => !0 === LK.f.getItem(cK.Xc)));
      (0, pK.useEffect)((() => {
        let KK = !1;
        return (0, rK.hasUsableWebGpuAdapter)().then((async wK => {
          const iK = !wK && await (0, aa.g)();
          KK || (HK(wK || iK), NK(iK))
        })), (0, mp.i)(rK.featureFlags.settings.canUseShaderPacks) && (0, Sp.g)().then((async wK => {
          const pK = null !== wK && await async function(KK) {
            const [{
              isShaderPackActive: wK
            }, {
              loadPageShaderPackCompiler: pK
            }] = await Promise.all([iK.e(207).then((() => iK(11236))), Promise.all([iK.e(106), iK.e(203), iK.e(206)]).then((() => iK(11204)))]);
            return wK(KK, await pK())
          }(wK);
          KK || CK(pK)
        })), () => {
          KK = !0
        }
      }), []);
      const eK = (!(bK && !fK) || !hK) && IK,
        oK = function(KK, wK, iK, pK, aK, AK) {
          return AK ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(KK, wK) {
            return KK && !wK
          }(iK, pK) && !0 === wK ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== wK ? "settingsMenu:newWebGpu" : aK ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: KK && !1 !== wK,
            disabled: !0 !== wK
          }
        }(tK.useWebGpu, eK, bK, MK, OK, dK),
        FK = (0, VK.h)("lightingOverride"),
        ZK = !(0, PK.K)(FK);
      let xK = "settingsMenu:enableLighting";
      ZK && (xK = FK ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const yK = KK => {
          var wK, iK;
          const pK = null !== (wK = KK.antiAliasing) && void 0 !== wK ? wK : tK.antiAliasing,
            aK = null !== (iK = KK.useWebGpu) && void 0 !== iK ? iK : tK.useWebGpu,
            AK = pK !== qK.current || aK !== gK.current;
          vK(AK ? ww.e : null)
        },
        zK = (0, VK.h)("fogChunkDistanceOverride"),
        SK = (0, VK.h)("fogBlockDistanceOverride"),
        mK = !(0, PK.K)(zK) || !(0, PK.K)(SK),
        TK = mK ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [GK, EK] = (0, YK.b)(XK),
        [kK, lK] = (0, pa.d)(XK),
        nK = jK("settingsMenu:chunkLoadDistanceDeviceLimit"),
        BK = Math.min(null !== (wK = WK("chunkHorizAddDist")) && void 0 !== wK ? wK : XK[0], kK),
        [Kw] = (0, pK.useState)((() => DK("chunkHorizAddDist"))),
        [pw] = (0, pK.useState)((() => DK("chunkVertAddDist"))),
        Aw = !mK && function(KK, wK) {
          return !0 === KK.showFog && KK.fogChunkDistance > wK
        }(tK, BK);
      return (0, aw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(ww.d, {
            name: jK("settingsMenu:horizontalChunkLoadDistance"),
            min: XK[0],
            max: GK,
            selectableMax: kK,
            cappedNote: nK,
            cappedNoteOnPush: !0,
            formatLabel: JK(kK, Kw, XK),
            step: 1,
            initValue: BK,
            onChange: KK => {
              !0 === WK("showFog") && KK < WK("fogChunkDistance") && UK("fogChunkDistance", KK), UK("chunkHorizAddDist", KK, Kw.toSave(KK, kK, XK)), Tp.m.OU("updatedChunkLoadDist")
            },
            circleInfoText: jK("settingsMenu:chunkLoadDistanceInfo")
          }), (0, aw.jsx)(ww.d, {
            name: jK("settingsMenu:verticalChunkLoadDistance"),
            min: XK[1],
            max: EK,
            selectableMax: lK,
            cappedNote: nK,
            cappedNoteOnPush: !0,
            formatLabel: JK(lK, pw, XK),
            step: 1,
            initValue: Math.min(null !== (aK = WK("chunkVertAddDist")) && void 0 !== aK ? aK : XK[1], lK),
            onChange: KK => {
              UK("chunkVertAddDist", KK, pw.toSave(KK, lK, XK)), Tp.m.OU("updatedChunkLoadDist")
            },
            circleInfoText: jK("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(ww.b, {
            label: jK(TK),
            checked: tK.showFog,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showFog: KK
              })
            },
            disabled: mK,
            className: ji()({
              SettingBoxWarning: Aw
            })
          }), (0, aw.jsx)(ww.d, {
            name: jK("settingsMenu:fogChunkDistance"),
            min: XK[0],
            max: xp.k.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (AK = tK.fogChunkDistance) && void 0 !== AK ? AK : XK[0],
            onChange: KK => {
              sK.e.setClientEscMenuOptions({
                fogChunkDistance: KK
              }), Tp.m.OU("fogChunkDistanceChanged", KK)
            },
            circleInfoText: jK("settingsMenu:fogChunkDistanceInfo"),
            disabled: mK || !1 === WK("showFog"),
            className: ji()({
              SettingBoxWarning: Aw
            })
          }), Aw && (0, aw.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: jK("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(lp, {}), (0, aw.jsx)(Ka, {})]
        }), (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(ww.b, {
            label: jK("settingsMenu:chunkFadeIn"),
            checked: tK.chunkFadeIn,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                chunkFadeIn: KK
              })
            },
            circleInfoText: jK("settingsMenu:chunkFadeInInfo")
          }), iw.devTools.supports("chunkBorders") && (0, aw.jsx)(ww.b, {
            label: jK("settingsMenu:showChunkBorders"),
            checked: tK.showChunkBorders,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                showChunkBorders: KK
              })
            },
            circleInfoText: jK("settingsMenu:showChunkBordersInfo")
          }), (0, aw.jsx)(ww.b, {
            label: jK(xK),
            checked: tK.enableLighting,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                enableLighting: KK
              })
            },
            disabled: ZK
          }), (0, aw.jsx)(ww.b, {
            label: jK("settingsMenu:disableViewBobbing"),
            checked: tK.disableBobbing,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                disableBobbing: KK
              })
            },
            circleInfoText: jK("settingsMenu:disableViewBobbingInfo")
          }), (0, aw.jsx)(ww.b, {
            label: jK("settingsMenu:antiAliasing"),
            checked: tK.antiAliasing,
            onClick: KK => {
              yK({
                antiAliasing: KK
              }), (0, np.g)("antiAliasing"), sK.e.setClientEscMenuOptions({
                antiAliasing: KK
              })
            },
            circleInfoText: jK("settingsMenu:antiAliasingInfo")
          }), (0, aw.jsx)(ww.b, {
            label: jK("settingsMenu:pixelSmoothing"),
            checked: tK.pixelSmoothing,
            onClick: KK => {
              sK.e.setClientEscMenuOptions({
                pixelSmoothing: KK
              })
            },
            circleInfoText: jK("settingsMenu:pixelSmoothingInfo")
          }), (0, aw.jsx)(ww.b, {
            label: jK("settingsMenu:distantNametags"),
            checked: (0, ia.d)(),
            onClick: KK => {
              sK.e.set({
                showDistantNametags: KK
              })
            },
            circleInfoText: jK("settingsMenu:distantNametagsInfo")
          }), (0, aw.jsx)(ww.b, {
            label: jK(oK.translationKey),
            checked: oK.checked,
            onClick: KK => {
              yK({
                useWebGpu: KK
              }), sK.e.setWebGpuSettingByToggle(KK)
            },
            circleInfoText: jK("settingsMenu:newWebGpuInfo"),
            disabled: oK.disabled
          })]
        })]
      })
    }
    var Xa = iK(13899),
      Va = iK(39716),
      ra = iK(13909),
      Qa = iK(13924),
      Wa = iK(39720);
    const Ua = {
        color: 16777215,
        name: "white"
      },
      va = {
        color: 0,
        name: "black"
      },
      sa = [Ua, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, va],
      ja = [va, Ua];

    function ta(KK) {
      return `${KK} px`
    }

    function Ra(KK) {
      return `${KK}%`
    }

    function ca(KK) {
      let {
        settings: wK,
        onChange: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = (KK, pK) => {
        iK((0, Wa.w)(wK, KK, pK))
      }, AK = function(KK, iK) {
        let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ta;
        const {
          min: AK,
          max: XK,
          step: VK
        } = Wa.c[KK];
        return (0, aw.jsx)(ww.d, {
          name: iK,
          min: AK,
          max: XK,
          step: VK,
          initValue: wK[KK],
          format: pK,
          onChange: wK => {
            aK(KK, wK)
          }
        }, KK)
      }, XK = (KK, iK, AK) => (0, aw.jsx)(Qa.b, {
        label: KK,
        value: (0, Wa.m)(wK[iK]),
        swatches: AK.map((KK => {
          let {
            color: wK,
            name: iK
          } = KK;
          return {
            colour: (0, Wa.m)(wK),
            label: pK(`crosshairSettings:color_${iK}`)
          }
        })),
        customLabel: pK("crosshairSettings:customColor"),
        onChange: KK => {
          const wK = (0, Wa.r)(KK);
          null !== wK && aK(iK, wK)
        }
      }), VK = ["lines", "dot", "circle"].filter((KK => wK[KK])), rK = (KK, iK, pK) => (0, aw.jsx)(ww.b, {
        label: iK,
        checked: wK[KK],
        disabled: 1 === VK.length && VK[0] === KK,
        circleInfoText: pK,
        onClick: wK => {
          aK(KK, wK)
        }
      }, KK), WK = "shapes" === wK.style;
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(ww.c, {
          label: pK("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: pK("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: pK("crosshairSettings:styleShapes")
          }],
          value: wK.style,
          onChange: KK => {
            aK("style", KK)
          }
        }), XK(pK("crosshairSettings:color"), "color", sa), AK("opacity", pK("crosshairSettings:opacity"), Ra), !WK && AK("size", pK("crosshairSettings:size"), Ra), WK && (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [rK("lines", pK("crosshairSettings:lines")), wK.lines && AK("lineLength", pK("crosshairSettings:lineLength")), wK.lines && AK("lineThickness", pK("crosshairSettings:lineThickness")), wK.lines && AK("gap", pK("crosshairSettings:gap")), wK.lines && rK("tStyle", pK("crosshairSettings:tStyle"))]
        }), WK && (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [rK("dot", pK("crosshairSettings:dot")), wK.dot && AK("dotSize", pK("crosshairSettings:dotSize"))]
        }), WK && (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [rK("circle", pK("crosshairSettings:circle")), wK.circle && AK("circleRadius", pK("crosshairSettings:circleRadius")), wK.circle && AK("circleThickness", pK("crosshairSettings:circleThickness"))]
        }), (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [AK("outline", pK("crosshairSettings:outline"), (KK => KK > 0 ? ta(KK) : pK("crosshairSettings:off"))), wK.outline > 0 && XK(pK("crosshairSettings:outlineColor"), "outlineColor", ja)]
        }), rK("growOnClick", pK("crosshairSettings:growOnClick")), WK && rK("forGuns", pK("crosshairSettings:forGuns"), pK("crosshairSettings:forGunsInfo"))]
      })
    }
    var Pa = iK(1591),
      ua = iK(8105),
      Ya = iK(8209),
      qa = iK(8252),
      ga = iK(8266);
    const Ia = ["sky", "grass", "stone", "sand", "snow", "night"],
      La = "4rem";

    function Ha(KK) {
      return {
        backgroundImage: `url(${KK})`,
        backgroundSize: `${La} ${La}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function ha(KK) {
      return {
        ...(() => {
          switch (KK) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Ha(ua);
            case "stone":
              return Ha(Ya);
            case "sand":
              return Ha(qa);
            case "snow":
              return Ha(ga);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Na(KK) {
      return Object.freeze({
        ...Wa.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...KK
      })
    }
    const ba = [{
        id: "default",
        settings: Wa.f
      }, {
        id: "cross",
        settings: Na({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Na({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: Na({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Na({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Na({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Na({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Na({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Ca = ["growOnClick", "forGuns"];
    var Da = iK(39729);

    function Ja(KK) {
      let {
        label: wK,
        selected: iK,
        onClick: pK,
        className: aK,
        style: AK,
        children: XK
      } = KK;
      return (0, aw.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": iK,
        title: wK,
        "aria-label": wK,
        "data-pad-focusable": !0,
        className: ji()("CrosshairBackdropSwatch", aK, {
          Selected: iK
        }),
        style: AK,
        onClick: pK,
        children: XK
      })
    }

    function Ma(KK) {
      let {
        backdrop: wK,
        onChange: iK,
        game: pK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)();
      return (0, aw.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": aK("crosshairSettings:background"),
        children: [pK && (0, aw.jsx)(Ja, {
          label: aK("crosshairSettings:bg_game"),
          selected: pK.selected,
          onClick: pK.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, aw.jsx)(lK.b, {
            name: "cube"
          })
        }), Ia.map((KK => (0, aw.jsx)(Ja, {
          label: aK(`crosshairSettings:bg_${KK}`),
          selected: !(null !== pK && void 0 !== pK && pK.selected) && KK === wK,
          style: ha(KK),
          onClick: () => {
            iK(KK)
          }
        }, KK)))]
      })
    }

    function Oa(KK) {
      let {
        settings: wK,
        touch: iK,
        backdrop: pK,
        onChange: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), XK = function(KK) {
        var wK;
        return null !== (wK = ba.find((wK => (0, Wa.t)(wK.settings, KK, Ca)))) && void 0 !== wK ? wK : null
      }(wK);
      return (0, aw.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": AK("crosshairSettings:presets"),
        children: ba.map((KK => {
          const VK = (null === XK || void 0 === XK ? void 0 : XK.id) === KK.id;
          return (0, aw.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": VK,
            "data-pad-focusable": !0,
            className: ji()("CrosshairPreset", {
              Selected: VK
            }),
            onClick: () => {
              aK(function(KK, wK) {
                return {
                  ...wK.settings,
                  growOnClick: KK.growOnClick,
                  forGuns: KK.forGuns
                }
              }(wK, KK))
            },
            children: [(0, aw.jsx)("div", {
              className: "CrosshairPresetStage",
              style: ha(pK),
              children: (0, aw.jsx)(Da.c, {
                settings: KK.settings,
                touch: iK,
                inPreview: !0
              })
            }), (0, aw.jsx)("div", {
              className: "CrosshairPresetName",
              children: AK(`crosshairSettings:preset_${KK.id}`)
            })]
          }, KK.id)
        }))
      })
    }
    var da = iK(2315);

    function fa(KK, wK) {
      const [iK, aK] = (0, pK.useState)(!1), AK = () => {
        aK(!1)
      }, [XK, VK] = (0, pK.useState)(!1), rK = (0, pK.useRef)({
        growOnClick: KK.growOnClick,
        forGuns: KK.forGuns
      });
      (0, pK.useEffect)((() => {
        const wK = rK.current;
        rK.current = {
          growOnClick: KK.growOnClick,
          forGuns: KK.forGuns
        }, (KK.growOnClick && !wK.growOnClick || KK.forGuns && !wK.forGuns) && VK(!0)
      }), [KK.growOnClick, KK.forGuns]), (0, pK.useEffect)((() => {
        if (!XK) return;
        const KK = setTimeout((() => {
          VK(!1)
        }), 600);
        return () => {
          clearTimeout(KK)
        }
      }), [XK]);
      const QK = iK || XK;
      return {
        view: {
          pressed: QK,
          spread: QK && KK.forGuns && !KK.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: KK => {
            !KK.target.closest(wK) && (0, da.b)(KK.currentTarget, KK.pointerId) && aK(!0)
          },
          onPointerUp: AK,
          onPointerCancel: AK,
          onLostPointerCapture: AK
        }
      }
    }

    function ea(KK) {
      let {
        settings: wK,
        touch: iK,
        backdrop: pK,
        className: aK,
        children: AK,
        label: XK
      } = KK;
      const VK = fa(wK, ".CrosshairStageControls");
      return (0, aw.jsxs)(Ri.d, {
        level: 2,
        className: ji()("CrosshairStage", aK),
        style: ha(pK),
        ...VK.handlers,
        children: [(0, aw.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": XK,
          children: (0, aw.jsx)(Da.c, {
            settings: wK,
            touch: iK,
            inPreview: !0,
            ...VK.view
          })
        }), AK]
      })
    }
    var oa = iK(1969);
    const Fa = "crosshairFullScreen";

    function Za(KK) {
      let {
        settings: wK,
        touch: iK,
        backdrop: AK,
        onBackdrop: XK,
        inGame: VK,
        onChange: rK,
        onClose: WK
      } = KK;
      const {
        t: UK
      } = (0, QK.C)(), vK = (0, pK.useRef)(null);
      (0, Pa.m)("popup", vK, WK),
      function(KK) {
        const wK = (0, pK.useRef)(KK);
        wK.current = KK, (0, pK.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Fa]: !0
          }, "");
          let KK = !1;
          const iK = () => {
            KK = !0, wK.current()
          };
          return window.addEventListener("popstate", iK), () => {
            var wK;
            window.removeEventListener("popstate", iK), !KK && null !== (wK = window.history.state) && void 0 !== wK && wK[Fa] && window.history.back()
          }
        }), [])
      }(WK);
      const jK = (0, pK.useRef)(WK);
      jK.current = WK, (0, pK.useEffect)((() => {
        function KK(KK) {
          "Escape" === KK.key && (KK.stopPropagation(), jK.current())
        }
        return window.addEventListener("keydown", KK, !0), () => {
          window.removeEventListener("keydown", KK, !0)
        }
      }), []);
      const tK = fa(wK, ".CrosshairFullScreenPanel"),
        [RK, cK] = (0, pK.useState)(!0),
        PK = RK && VK;
      (0, pK.useEffect)((() => {
        if (PK) return sK.e.set({
          crosshairGameView: !0
        }), () => {
          sK.e.set({
            crosshairGameView: !1
          })
        }
      }), [PK]);
      const [uK, YK] = (0, pK.useState)(!0);
      return (0, aK.createPortal)((0, aw.jsxs)("div", {
        ref: vK,
        className: "CrosshairFullScreen",
        style: PK ? void 0 : ha(AK),
        ...tK.handlers,
        children: [(0, aw.jsx)(Da.c, {
          settings: wK,
          touch: iK,
          inEditor: !0,
          ...tK.view
        }), (0, aw.jsxs)(Ri.d, {
          level: 2,
          className: ji()("CrosshairFullScreenPanel", {
            Collapsed: !uK
          }),
          children: [(0, aw.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, aw.jsx)(Ma, {
              backdrop: AK,
              onChange: KK => {
                cK(!1), XK(KK)
              },
              game: VK ? {
                selected: PK,
                onSelect: () => {
                  cK(!0)
                }
              } : void 0
            }), (0, aw.jsx)(kK._, {
              className: "CrosshairPanelToggle",
              ariaLabel: UK(uK ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                YK(!uK)
              },
              children: (0, aw.jsx)(lK.b, {
                name: uK ? "caret-up" : "pen"
              })
            }), (0, aw.jsx)(kK.f, {
              className: "CrosshairFullScreenDone",
              onClick: WK,
              padDefaultFocus: !0,
              children: UK("crosshairSettings:done")
            })]
          }), uK && (0, aw.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, aw.jsx)(Oa, {
              settings: wK,
              touch: iK,
              backdrop: AK,
              onChange: rK
            }), (0, aw.jsx)(ca, {
              settings: wK,
              onChange: rK
            })]
          })]
        })]
      }), (0, oa.f)())
    }
    var xa = iK(6171),
      ya = iK(39736);

    function za(KK) {
      let {
        settings: wK,
        onChange: iK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)(), AK = (0, ya.f)(wK), [XK, VK] = (0, xa.n)(), [rK, WK] = (0, pK.useState)(!1), UK = (0, pK.useRef)(null), [vK, sK] = (0, xa.n)(), [jK, tK] = (0, pK.useState)(!1);
      return (0, aw.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, aw.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, aw.jsxs)(kK._, {
            className: ji()("CrosshairCopy", {
              ActiveSecondaryButton: XK
            }),
            onClick: () => {
              (0, xa.j)(AK, {
                useShareSheet: !1,
                onOutcome: KK => {
                  WK("failed" === KK), "copied" === KK && VK()
                }
              })
            },
            children: [(0, aw.jsx)(lK.b, {
              name: XK ? "check" : "copy"
            }), " ", aK(XK ? "general:copied" : "crosshairSettings:copy")]
          }), (0, aw.jsx)(BK.d, {
            className: "CrosshairPaste",
            domRef: UK,
            ariaLabel: aK("crosshairSettings:paste"),
            placeholderText: aK("crosshairSettings:paste"),
            onValueChange: KK => {
              const wK = (0, ya.e)(KK);
              tK(!wK && KK.trim().length >= ya.c), wK && (iK(wK), UK.current.value = "", sK())
            }
          })]
        }), rK && (0, aw.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: AK,
          "aria-label": aK("crosshairSettings:copy"),
          onFocus: KK => {
            KK.currentTarget.select()
          }
        }), (0, aw.jsxs)("div", {
          "aria-live": "polite",
          children: [jK && (0, aw.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: aK("crosshairSettings:pasteInvalid")
          }), vK && !jK && (0, aw.jsx)("div", {
            className: "CrosshairShareNote",
            children: aK("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Sa = iK(39744);
    let ma = "sky";

    function Ta() {
      const {
        t: KK
      } = (0, QK.C)(), {
        isTouchScreen: wK,
        gameState: iK,
        clientEscMenuOptions: aK
      } = (0, sK.t)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), AK = (0, Sa.j)(), [XK, VK] = (0, pK.useState)(ma), rK = KK => {
        ma = KK, VK(KK)
      }, [WK, UK] = (0, pK.useState)(!1);
      return (0, aw.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, aw.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, aw.jsx)(ea, {
            className: "CrosshairPreviewStage",
            settings: AK,
            touch: wK,
            backdrop: XK,
            label: KK("crosshairSettings:preview"),
            children: (0, aw.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, aw.jsx)(Ma, {
                backdrop: XK,
                onChange: rK
              }), (0, aw.jsxs)(kK._, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  UK(!0)
                },
                children: [(0, aw.jsx)(lK.b, {
                  name: "expand"
                }), " ", KK("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, aw.jsx)("div", {
          className: "SettingBox",
          children: (0, aw.jsx)(Oa, {
            settings: AK,
            touch: wK,
            backdrop: XK,
            onChange: Sa.e
          })
        }), (0, aw.jsx)(za, {
          settings: AK,
          onChange: Sa.e
        }), wK && (0, aw.jsx)(ra.e, {
          note: (0, Va.h)(wK, aK.touchActionButtons) ? KK("crosshairSettings:touchNote") : void 0
        }), (0, aw.jsx)(ca, {
          settings: AK,
          onChange: Sa.e
        }), WK && (0, aw.jsx)(Za, {
          settings: AK,
          touch: wK,
          backdrop: XK,
          onBackdrop: rK,
          inGame: "inGame" === iK,
          onChange: Sa.e,
          onClose: () => {
            UK(!1)
          }
        })]
      })
    }
    var Ga = iK(13907),
      Ea = iK(8851),
      ka = iK(39752),
      la = iK(7251),
      na = iK(2720),
      Ba = iK(39760),
      KA = iK(11001),
      wA = iK(1087);
    const iA = (0, pK.memo)((function() {
      const {
        clientEscMenuOptions: KK
      } = (0, sK.t)(["clientEscMenuOptions"]), {
        recording: wK,
        clipping: iK,
        hasClipBuffer: aK
      } = (0, vp.k)("replayRecorder"), AK = (0, vp.h)("connectedGame", (KK => KK.replay)), XK = (0, la.l)(), rK = !1 === (0, VK.h)("canRecordReplays"), QK = !(0, Ba.l)();
      (0, pK.useEffect)((() => {
        WK.gameBridge.send("setRecorderPrefs", {
          clipping: KK.enableClipping,
          clipSeconds: KK.clipDurationSeconds
        })
      }), [KK.enableClipping, KK.clipDurationSeconds]);
      const UK = XK || AK,
        vK = !UK && !rK && !QK,
        tK = wK || vK,
        RK = vK,
        cK = RK && iK && !wK;

      function PK() {
        tK && WK.gameBridge.send("toggleRecording", null)
      }
      return (0, aw.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: wK ? (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsxs)(kK.R, {
                className: "ReplayViewerCategoryButton",
                onClick: PK,
                disabled: !tK,
                children: [(0, aw.jsx)("span", {
                  children: "Stop Recording"
                }), (0, aw.jsx)(na.c, {
                  noaAction: "recordGame"
                })]
              }), (0, aw.jsx)(ka.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, aw.jsxs)(kK.f, {
              className: "ReplayViewerCategoryButton",
              onClick: PK,
              disabled: !tK,
              children: [(0, aw.jsx)("span", {
                children: "Start Recording"
              }), (0, aw.jsx)(na.c, {
                noaAction: "recordGame"
              })]
            })
          }), QK && (0, aw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: KA.d.appCantSave.text
          }), rK && !QK && (0, aw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), UK && !wK && !QK && (0, aw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, aw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, aw.jsx)(ww.b, {
            label: "Enable clipping",
            checked: KK.enableClipping,
            disabled: !RK,
            onClick: function(KK) {
              RK && sK.e.setClientEscMenuOptions({
                enableClipping: KK
              })
            },
            className: ji()({
              SettingBoxDisabled: !RK
            })
          }), (0, aw.jsx)(ww.d, {
            name: "Clip duration (seconds)",
            min: wA.k,
            max: wA.i,
            step: wA.d,
            initValue: KK.clipDurationSeconds,
            onChange: function(KK) {
              sK.e.setClientEscMenuOptions({
                clipDurationSeconds: KK
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !RK || !KK.enableClipping
          })]
        }), (0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsxs)(kK.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              cK && WK.gameBridge.send("saveClip", null)
            },
            disabled: !cK,
            children: [(0, aw.jsx)("span", {
              children: "Record clip"
            }), (0, aw.jsx)(na.c, {
              noaAction: "recordClip"
            })]
          }), KK.enableClipping && !aK && RK && !wK && (0, aw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), wK && (0, aw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsxs)(kK.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, la.h)(!0), jK.h.close()
            },
            disabled: XK,
            children: [(0, aw.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, aw.jsx)(na.c, {
              noaAction: "replayViewerOpen"
            })]
          }), XK && (0, aw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, aw.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));

    function pA(KK, wK) {
      const iK = 10 ** wK;
      return Math.round(KK * iK) / iK
    }

    function aA(KK, wK) {
      return `${pA(KK,1)}x${pA(wK,1)}`
    }

    function AA(KK, wK, iK, pK) {
      return `${aA(KK,wK)}+${pA(iK,1)}+${pA(pK,1)}`
    }

    function XA() {
      var KK, wK;
      const iK = [`inner ${aA(window.innerWidth,window.innerHeight)}`, `screen ${aA(window.screen.width,window.screen.height)}`],
        pK = window.visualViewport;
      pK && iK.push(`visual ${AA(pK.width,pK.height,pK.offsetLeft,pK.offsetTop)}@${pA(pK.scale,2)}`), iK.push(`dpr ${pA(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Up.t)() ? "yes" : "no"));
      const aK = null === (KK = window.screen.orientation) || void 0 === KK ? void 0 : KK.type;
      aK && iK.push(`orientation ${aK}`);
      const AK = null !== (wK = document.getElementById("wasm-game-canvas")) && void 0 !== wK ? wK : document.getElementById("noa-canvas");
      if (AK) {
        const KK = AK.getBoundingClientRect(),
          wK = "hidden" === getComputedStyle(AK).visibility ? " hidden" : "";
        iK.push(`canvas ${AA(KK.width,KK.height,KK.left,KK.top)}${wK}`)
      } else iK.push("canvas none");
      return iK.join(" ")
    }
    let VA = null;
    const rA = ["bug", "feedback"],
      QA = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      WA = ["idea", "balance", "like", "dislike", "other"],
      UA = {
        bug: QA,
        feedback: WA
      },
      vA = ["minor", "moderate", "urgent"];
    const sA = ["image/png", "image/jpeg", "image/webp"],
      jA = [...sA, "video/mp4", "video/webm"];
    const tA = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        breakStateLength: 500,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      RA = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var cA = iK(39769),
      PA = iK(1517);
    const uA = 1024 * Number.parseInt("32KB", 10),
      YA = ["recentErrors", "deviceLines"];

    function qA(KK) {
      var wK;
      return (new TextEncoder).encode(null !== (wK = JSON.stringify(KK)) && void 0 !== wK ? wK : "").length
    }

    function gA(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var KK, wK;
          const iK = null !== (KK = null === (wK = rw.userContextManager.peekCurrentUserContext()) || void 0 === wK ? void 0 : wK.getMetricsCookies()) && void 0 !== KK ? KK : null;
          return uA - (null === iK ? 4096 : qA(iK) + 512)
        }(),
        iK = KK;
      for (const pK of YA) {
        if (qA(iK) <= wK) break;
        const KK = {
          ...iK.context
        };
        delete KK[pK], iK = {
          ...iK,
          context: KK
        }
      }
      return iK
    }
    var IA = iK(432),
      LA = iK(710),
      HA = iK(2009),
      hA = iK(2380),
      NA = iK(7998),
      bA = iK(2578),
      CA = iK(1787),
      DA = iK(1208);
    async function JA(KK, wK) {
      let iK;
      const pK = new Promise((KK => {
        iK = setTimeout((() => {
          KK(!1)
        }), wK)
      }));
      try {
        return await Promise.race([KK.then((() => !0)), pK])
      } finally {
        clearTimeout(iK)
      }
    }
    var MA = iK(1193),
      OA = iK(10591),
      dA = iK(1610),
      fA = iK(8645),
      eA = iK(4964),
      oA = iK(1794);
    const FA = [
      [eA.u.Keyboard, "typing"],
      [eA.u.KeysDisabled, "keys off"],
      [eA.u.LookFrozen, "look frozen"],
      [eA.u.ClicksSuppressed, "clicks swallowed"],
      [eA.u.Qte, "qte"],
      [eA.u.TouchControls, "touch controls"],
      [eA.u.Menu, "menu"],
      [eA.u.InventoryOpen, "inventory"],
      [eA.u.ScreenshotMode, "screenshot mode"]
    ];

    function ZA(KK) {
      return `${Math.max(0,Math.round(KK/1e3))}s`
    }

    function xA(KK) {
      try {
        return (0, OA.h)(KK).slice(0, 60)
      } catch {
        return `block ${KK}`
      }
    }

    function yA(KK, wK) {
      switch (KK[wK + fA.q.Rule]) {
        case fA.V.Default:
          return "game default";
        case fA.V.Cell:
          return "block rule";
        case fA.V.Type:
          return "block type rule";
        case fA.V.Area: {
          const iK = wK + fA.q.Area,
            [pK, aK, AK] = [KK[iK], KK[iK + 1], KK[iK + 2]];
          return aK >= 1e4 ? `area rule ${pK}x${AK} full height` : `area rule ${pK}x${aK}x${AK}`
        }
        default:
          return `rule ${KK[wK+fA.q.Rule]}`
      }
    }

    function zA(KK) {
      const wK = KK[fA.q.Block];
      return 0 === wK ? "target none" : `target ${xA(wK)}, ${1===KK[fA.q.CanChange]?"can":"can't"} change it (${yA(KK,0)})`
    }

    function SA() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: wK,
        vj: iK,
        refusedAtMs: pK
      } = (0, oA.A)();
      if (null === wK || wK.length < fA.q.Words) return;
      const aK = [zA(wK)];
      if (null === iK) aK.push("pointer never locked");
      else {
        const wK = ZA(KK - iK.atMs),
          pK = null === iK.gI ? "" : ` after ${ZA(iK.gI)} on`;
        aK.push(iK.locked ? `pointer lock on ${wK}` : `pointer lock off ${wK}${pK}`)
      }
      aK.push(null === pK ? "no refusal" : `last refusal ${ZA(KK-pK)} ago${function(KK){const wK=KK[fA.q.Refused+fA.q.Block],iK=1===KK[fA.q.Refused+fA.q.CanChange]?", can change it now":"";return 0===wK?"":` on ${xA(wK)} (${yA(KK,fA.q.Refused)}${iK})`}(wK)}`);
      const AK = wK[fA.q.Undos];
      aK.push(0 === AK ? "no server undo" : `server undos ${AK} in a minute, last ${ZA(wK[fA.q.UndoAgeMs])} ago`), 1 === wK[fA.q.AltHeld] && aK.push("alt held"), 1 === wK[fA.q.BreakHeld] && aK.push("break held");
      const XK = wK[fA.q.Capture],
        VK = FA.filter((KK => {
          let [wK] = KK;
          return 0 !== (XK & wK)
        })).map((KK => {
          let [, wK] = KK;
          return wK
        }));
      aK.push(`capture ${0===VK.length?"none":VK.join("+")}`);
      const rK = (0, dA.q)();
      return aK.push(`open menus ${0===rK.length?"none":rK.join("+")}`), aK.join("; ").slice(0, tA.breakStateLength)
    }
    var mA = iK(2541);
    async function TA(KK) {
      const wK = tA,
        pK = (0, DA.f)(),
        aK = {
          build: "" === pK ? String(IA.b) : `${IA.b}+${pK}`,
          client: bA.p.client,
          site: uK.siteUsed,
          userAgent: navigator.userAgent.slice(0, wK.userAgentLength),
          language: Wp.g.get().getCurrentLanguageCode()
        },
        AK = (0, MA.v)();
      null !== AK && (aK.visitSessionId = AK);
      const XK = (0, HA.b)().route.slice(0, wK.routeLength);
      "" !== XK && (aK.route = XK), aK.viewport = function() {
        var KK;
        return null !== (KK = VA) && void 0 !== KK ? KK : XA()
      }().slice(0, wK.stringLength);
      const VK = (0, NA.f)();
      null !== VK && (aK.replayRecordingId = VK);
      const rK = hA.appBridge.appHello;
      if (rK) {
        aK.app = {
          platform: rK.platform
        };
        const KK = [rK.appVersion, "" === rK.build ? "" : `(${rK.build})`].filter(Boolean).join(" ");
        "" !== KK && (aK.app.version = KK.slice(0, wK.stringLength))
      }
      const QK = (0, oA.C)();
      null !== QK.renderBackend && (aK.renderBackend = QK.renderBackend.slice(0, wK.stringLength));
      const WK = (0, CA.b)();
      if (null !== WK.gameNameWithVariation) {
        aK.game = WK.gameNameWithVariation, null !== WK.lobbyName && (aK.lobby = (0, LA.B)(WK.lobbyName) ? String(WK.lobbyName) : "private");
        const KK = function(KK) {
          if (null !== KK) try {
            return new URL(KK).host || void 0
          } catch {
            return
          }
        }(WK.websocketUrl);
        void 0 !== KK && (aK.serverId = KK.slice(0, wK.stringLength)), null !== QK.fps && (aK.fps = Math.round(10 * QK.fps) / 10), null !== QK.pingMs && (aK.pingMs = Math.round(QK.pingMs));
        const iK = SA();
        void 0 !== iK && (aK.breakState = iK)
      } else void 0 !== KK && "" !== KK && (aK.game = KK.slice(0, wK.stringLength));
      const UK = function() {
        const KK = tA.recentErrorFieldLength;
        return (0, mA.o)().slice(-tA.recentErrors).map((wK => {
          let {
            atMs: iK,
            kind: pK,
            code: aK,
            message: AK,
            fingerprint: XK
          } = wK;
          const VK = {
            atMs: Math.round(iK),
            kind: pK.slice(0, KK),
            code: aK.slice(0, KK),
            message: AK
          };
          return null !== XK && (VK.fingerprint = XK), VK
        }))
      }();
      UK.length > 0 && (aK.recentErrors = UK);
      const vK = await async function() {
        let KK;
        return await JA((async () => {
          const wK = await iK.e(38).then((() => iK(14413)));
          await JA(wK.clientHintsRead, 300), KK = wK.debugDeviceLines().slice(0, tA.deviceLines).map((KK => KK.slice(0, tA.deviceLineLength)))
        })().catch((KK => {
          console.warn("The player report's device lines didn't load", KK)
        })), 1500), KK
      }();
      return void 0 !== vK && (aK.deviceLines = vK), aK
    }
    var GA = iK(7309);

    function EA(KK) {
      const {
        maxAttachments: wK,
        contentTypes: iK
      } = function(KK) {
        return KK ? {
          maxAttachments: 2,
          contentTypes: sA
        } : {
          maxAttachments: 5,
          contentTypes: jA
        }
      }(KK);
      return {
        maxFiles: wK,
        contentTypes: iK,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function kA() {
      return EA(function() {
        var KK;
        const wK = null === (KK = rw.userContextManager.peekCurrentUserContext()) || void 0 === KK ? void 0 : KK.signedInAccountId();
        return void 0 === wK || null === wK
      }())
    }

    function lA(KK, wK) {
      let {
        kind: iK,
        category: pK,
        severity: aK,
        text: AK,
        files: XK
      } = KK;
      if (!(iK in UA)) return "invalid";
      if (!UA[iK].includes(pK)) return "badCategory";
      if (! function(KK, wK) {
          return void 0 === wK || null === wK ? "bug" !== KK : vA.includes(wK)
        }(iK, aK)) return "badSeverity";
      if (AK.length < wK.minTextLength) return "textTooShort";
      if (AK.length > wK.maxTextLength) return "textTooLong";
      if (XK.length > wK.maxFiles) return "tooManyAttachments";
      for (const VK of XK) {
        if (!wK.contentTypes.includes(VK.type)) return "attachmentTypeNotAllowed";
        if (VK.size < 1) return "invalid";
        if (VK.size > wK.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function nA(KK, wK) {
      const iK = new Set,
        pK = new Set;
      return await Promise.all(KK.map((async KK => {
        const aK = wK[KK.index];
        void 0 === aK || pK.has(KK.index) || (pK.add(KK.index), await async function(KK, wK) {
          try {
            const iK = await fetch(KK.uploadUrl, {
                method: "PUT",
                headers: KK.headers,
                body: wK,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, PA.v)(cA.q + (0, cA.t)(wK.size))
              }),
              pK = iK.ok || 412 === iK.status;
            return pK || console.warn(`A player report attachment's upload was answered ${iK.status}`), pK
          } catch (iK) {
            return console.warn("A player report attachment didn't upload", iK instanceof Error ? iK.name : ""), !1
          }
        }(KK, aK) && iK.add(KK.index))
      }))), wK.flatMap(((KK, wK) => iK.has(wK) ? [] : [wK]))
    }

    function BA(KK) {
      if (!(KK instanceof uw.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === KK.httpCode) {
        const wK = KK.responseBody,
          iK = function(KK) {
            return "string" === typeof KK && RA.includes(KK)
          }(null === wK || void 0 === wK ? void 0 : wK.reason) ? wK.reason : "invalid";
        return "disabled" === iK ? ((0, GA.e)(), {
          ok: !1,
          reason: iK
        }) : "rateLimited" === iK ? {
          ok: !1,
          reason: iK
        } : {
          ok: !1,
          reason: "refused",
          refusal: iK
        }
      }
      return 429 === KK.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === KK.httpCode || 400 === KK.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function KX(KK) {
      return (0, rw.postJsonWithMetricsCookiesAndJsonResponse)(`${Si.clientSideServerUrls.indexUrl}/index/player-report/submit`, KK, {
        retries: 0
      })
    }
    async function wX(KK) {
      try {
        if ((0, GA.m)()) return {
          ok: !1,
          reason: "disabled"
        };
        const iK = {
            ...KK,
            text: KK.text.trim(),
            files: [...KK.files]
          },
          pK = lA(iK, kA());
        if (null !== pK) return {
          ok: !1,
          reason: "refused",
          refusal: pK
        };
        const aK = iK.files.map((KK => ({
            contentType: KK.type,
            byteLength: KK.size
          }))),
          AK = await TA(iK.game).catch((KK => (console.warn("A player report's context couldn't be read", KK), {}))),
          XK = {
            kind: iK.kind,
            category: iK.category,
            text: iK.text,
            attachments: aK,
            context: AK
          };
        let VK;
        void 0 !== iK.severity && (XK.severity = iK.severity);
        try {
          VK = await async function(KK) {
            const wK = gA(KK);
            try {
              return await KX(wK)
            } catch (iK) {
              const pK = gA(KK, 0);
              if (!(iK instanceof uw.b) || 413 !== iK.httpCode || JSON.stringify(pK) === JSON.stringify(wK)) throw iK;
              return await KX(pK)
            }
          }(XK)
        } catch (wK) {
          return BA(wK)
        }
        const rK = !0 === VK.attachmentsRefused,
          QK = rK ? [] : await nA(Array.isArray(VK.uploads) ? VK.uploads : [], iK.files);
        return {
          ok: !0,
          reportId: String(VK.reportId),
          attachmentsFailed: QK.length,
          attachmentsRefused: rK
        }
      } catch (iK) {
        return console.warn("A player report couldn't be sent", iK instanceof Error ? iK.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var iX = iK(5819),
      pX = iK(7313);
    const aX = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      AX = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      XX = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      VX = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      rX = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      QX = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      WX = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      UX = 1048576;

    function vX(KK) {
      return KK.contentTypes.some((KK => KK.startsWith("video/")))
    }

    function sX(KK) {
      return {
        min: String(KK.minTextLength),
        max: String(KK.maxFiles),
        size: String(Math.floor(KK.maxFileBytes / UX))
      }
    }
    const jX = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function tX(KK, wK) {
      return "attachmentTypeNotAllowed" !== KK || vX(wK) ? jX[KK] : "feedback:fileTypeImages"
    }
    var RX = iK(6709);
    const cX = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function PX(KK) {
      var wK;
      const iK = null === (wK = /\.([a-z0-9]+)$/i.exec(KK.name)) || void 0 === wK ? void 0 : wK[1].toLowerCase(),
        pK = "" === KK.type && void 0 !== iK ? cX[iK] : void 0;
      return void 0 === pK ? KK : new File([KK], KK.name, {
        type: pK,
        lastModified: KK.lastModified
      })
    }

    function uX(KK, wK) {
      return KK.contentTypes.some((KK => KK === wK))
    }

    function YX(KK) {
      let {
        files: wK,
        onChange: iK,
        limits: aK,
        disabled: AK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), VK = (0, pK.useRef)(null), [rK, WK] = (0, pK.useState)(null), UK = sX(aK);
      return (0, aw.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, aw.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, aw.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [vX(aK) && XK("feedback:attachHintClips", UK), !vX(aK) && XK("feedback:attachHintImages", UK)]
          }), (0, aw.jsx)("input", {
            ref: VK,
            type: "file",
            accept: aK.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: KK => {
              var pK;
              const AK = Array.from(null !== (pK = KK.target.files) && void 0 !== pK ? pK : []);
              KK.target.value = "";
              const XK = function(KK, wK, iK) {
                const pK = [...KK];
                let aK = null;
                for (const AK of wK.map(PX)) {
                  let KK = null;
                  uX(iK, AK.type) ? 0 === AK.size ? KK = "invalid" : AK.size > iK.maxFileBytes ? KK = "attachmentTooLarge" : pK.length >= iK.maxFiles && (KK = "tooManyAttachments") : KK = "attachmentTypeNotAllowed", null === KK ? pK.push(AK) : aK ??= KK
                }
                return {
                  files: pK,
                  refusal: aK
                }
              }(wK, AK, aK);
              WK(XK.refusal), iK(XK.files)
            }
          }), (0, aw.jsx)(kK.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: AK || wK.length >= aK.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, RX.c)(VK.current)
            },
            children: XK("feedback:attach")
          })]
        }), wK.length > 0 && (0, aw.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: wK.map(((KK, pK) => {
            return (0, aw.jsxs)(Ri.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, aw.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: KK.name
              }), (0, aw.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (aK = KK.size, aK >= UX ? `${(aK/UX).toFixed(1)} MB` : `${Math.max(1,Math.round(aK/1024))} KB`)
              }), (0, aw.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": XK("feedback:removeFile", {
                  name: KK.name
                }),
                onClick: () => {
                  WK(null), iK(wK.filter(((KK, wK) => wK !== pK)))
                },
                children: (0, aw.jsx)(lK.b, {
                  name: "xmark"
                })
              })]
            }, `${pK}:${KK.name}`);
            var aK
          }))
        }), null !== rK && (0, aw.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: XK(tX(rK, aK), UK)
        })]
      })
    }

    function qX(KK, wK, iK) {
      return KK.attachmentsRefused && wK > 0 ? "feedback:sentWithoutAttachments" : KK.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : WX[iK]
    }

    function gX(KK) {
      let {
        onSent: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), {
        gameState: aK
      } = (0, sK.t)(["gameState"]), AK = kA(), [XK] = (0, pK.useState)(pX.i), {
        opened: VK
      } = XK, [WK, UK] = (0, pK.useState)(VK.kind), [vK, tK] = (0, pK.useState)(VK.categories), [RK, PK] = (0, pK.useState)(VK.severities), [uK, YK] = (0, pK.useState)(VK.text), [qK, gK] = (0, pK.useState)(VK.game), [IK, LK] = (0, pK.useState)([]), [HK, hK] = (0, pK.useState)(!1), [NK, bK] = (0, pK.useState)(null), [CK, DK] = (0, pK.useState)(0), JK = (0, pK.useRef)(!0), MK = (0, pK.useRef)(!1), OK = (0, pK.useRef)(VK);
      OK.current = {
        kind: WK,
        categories: vK,
        severities: RK,
        text: uK,
        game: qK
      }, (0, pK.useEffect)((() => () => {
        JK.current = !1, MK.current || (0, pX.m)(OK.current, XK)
      }), [XK]);
      const dK = "bug" === WK,
        fK = vK[WK],
        eK = RK[WK],
        oK = uK.trim(),
        FK = oK.length >= AK.minTextLength,
        ZK = null !== fK && FK && !HK,
        xK = "inGame" !== aK,
        yK = !(0, rK.isMobileApp)(),
        zK = sX(AK),
        SK = async () => {
          if (null === fK || !ZK) return;
          hK(!0), bK(null);
          const KK = qK.trim(),
            iK = {
              kind: WK,
              category: fK,
              ...null === eK ? {} : {
                severity: eK
              },
              text: oK,
              files: IK,
              ...xK && "" !== KK ? {
                game: KK
              } : {}
            },
            pK = OK.current;
          let aK;
          MK.current = !0, (0, pX.q)(pK, XK.owner);
          try {
            aK = await wX(iK)
          } catch (rK) {
            console.warn("The feedback form's report threw", rK), aK = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === aK.ok) return (0, pX.d)(pK), Jp.i.showMessage({
            translationKey: qX(aK, IK.length, WK)
          }), void wK();
          if (!JK.current) {
            const KK = "disabled" === aK.reason ? "feedback:disabled" : (0, pX.f)(pK) ? "feedback:failedKept" : "feedback:failed";
            return void Jp.i.showMessage({
              translationKey: KK
            })
          }
          const VK = function(KK, wK) {
            switch (KK.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return tX(KK.refusal, wK);
              default:
                return "feedback:failed"
            }
          }(aK, AK);
          MK.current = !1, hK(!1), bK(VK)
        }, mK = dK ? QA.map((KK => ({
          value: KK,
          label: iK(AX[KK])
        }))) : WA.map((KK => ({
          value: KK,
          label: iK(XX[KK])
        })));
      return (0, aw.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, aw.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: HK,
          children: (0, aw.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, aw.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, aw.jsx)(iX.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: iK("feedback:title"),
                options: rA.map((KK => ({
                  value: KK,
                  label: iK(aX[KK])
                }))),
                value: WK,
                onChange: UK
              })
            }), (0, aw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, aw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: iK("feedback:type")
              }), (0, aw.jsx)(Qp.d, {
                options: mK,
                value: null !== fK && void 0 !== fK ? fK : "",
                placeholder: iK("feedback:chooseType"),
                disabled: HK,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: KK => {
                  if (dK && "social" === KK.value) return DK(CK + 1), void
                  function(KK) {
                    "inGame" === KK ? (jK.h.openPage(cK.q.LOBBY_LEADERBOARD), Jp.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : rK.featureFlags.useSocialFeatures ? (jK.h.openPage(cK.q.SOCIAL), Jp.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Jp.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(aK);
                  tK(dK ? {
                    ...vK,
                    bug: KK.value
                  } : {
                    ...vK,
                    feedback: KK.value
                  })
                }
              }, `${WK}-${CK}`)]
            }), (0, aw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, aw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: iK(VX[WK])
              }), (0, aw.jsx)(iX.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: iK(VX[WK]),
                options: vA.map((KK => ({
                  value: KK,
                  label: iK(rX[WK][KK])
                }))),
                value: eK,
                onChange: KK => {
                  PK({
                    ...RK,
                    [WK]: KK
                  })
                }
              })]
            }), xK && (0, aw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, aw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: iK("general:game")
              }), (0, aw.jsx)(BK.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: VK.game,
                placeholderText: iK("feedback:gamePlaceholder"),
                ariaLabel: iK("feedback:gamePlaceholder"),
                onValueChange: gK
              })]
            }), (0, aw.jsx)(BK.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: AK.maxTextLength,
              defaultValue: VK.text,
              placeholderText: iK(QX[WK]),
              ariaLabel: iK(QX[WK]),
              onValueChange: YK
            }), (0, aw.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, aw.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!FK && iK("feedback:tooShort", zK), FK && null === fK && iK("feedback:chooseTypeToSend")]
              }), (0, aw.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${uK.length} / ${AK.maxTextLength}`
              })]
            }), yK && (0, aw.jsx)(YX, {
              files: IK,
              onChange: LK,
              limits: AK,
              disabled: HK
            }), dK && (0, aw.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: iK("feedback:playerReportNote")
            })]
          })
        }), null !== NK && (0, aw.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: iK(NK, zK)
        }), (0, aw.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, aw.jsx)(kK.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              SK()
            },
            disabled: !ZK,
            loading: HK,
            children: iK("feedback:send")
          })
        })]
      })
    }

    function IX() {
      const [KK, wK] = (0, pK.useState)(0);
      return (0, pK.useEffect)((() => {
        ! function() {
          try {
            VA = XA()
          } catch (KK) {
            VA = null, console.warn("The player report's viewport wasn't read", KK)
          }
        }()
      }), []), (0, aw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, aw.jsx)(gX, {
          onSent: () => {
            wK((KK => KK + 1))
          }
        }, KK)
      })
    }
    var LX = iK(4877),
      HX = iK(4869);

    function hX() {
      jK.h.close()
    }

    function NX() {
      const [KK, wK] = (0, pK.useState)([]);
      return (0, pK.useEffect)((() => {
        let KK = !1;
        return (0, LX.e)().then((iK => {
          KK || wK(iK)
        })).catch((KK => {
          console.warn("Failed to load the update logs", KK)
        })), () => {
          KK = !0
        }
      }), []), (0, aw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, aw.jsx)("div", {
          className: "UpdateLogsContainer",
          children: KK.map(((KK, wK) => (0, aw.jsx)(HX.g, {
            updateLog: KK,
            index: wK,
            close: hX
          }, wK)))
        })
      })
    }

    function bX() {
      return Promise.all([iK.e(106), iK.e(202), iK.e(203), iK.e(199)]).then((() => iK(45053))).then((KK => ({
        default: KK.ShaderPackCategory
      })), (KK => (console.error("Failed to load the shader pack settings", KK), {
        default: CX
      })))
    }

    function CX() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, aw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: KK("shaderPack:tabLoadFailed")
      })
    }
    const DX = (0, pK.lazy)((() => iK.e(354).then((() => iK(45048))).then((KK => ({
        default: KK.BloxdInformation
      }))))),
      JX = (0, pK.lazy)(bX);

    function MX() {
      const KK = new Date,
        wK = 6 * (KK.getMonth() + KK.getDate()) % cK.J.length;
      return [...cK.J, ...cK.J].slice(wK, wK + 6)
    }

    function OX() {
      const {
        t: KK
      } = (0, QK.C)(), [wK] = (0, pK.useState)(MX);
      return (0, aw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, aw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, aw.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: KK("settingsMenu:unblockedDomainsDescription")
          }), (0, aw.jsx)("div", {
            className: "AlternativeDomainsList",
            children: wK.map((KK => (0, aw.jsxs)(kK.f, {
              onClick: () => {
                window.open(`https://${KK}`)
              },
              children: [(0, aw.jsx)(lK.b, {
                name: "arrow-up-right-from-square"
              }), " ", KK]
            }, KK)))
          })]
        })
      })
    }
    const dX = (0, pK.memo)((function(KK) {
      let {
        tab: wK,
        inGame: iK,
        minChunkAddDist: aK,
        setApplySettingsCallback: AK
      } = KK;
      switch (wK) {
        case "account":
          return (0, aw.jsx)(Vp, {
            inGame: iK
          });
        case "general":
          return (0, aw.jsx)(qp, {
            inGame: iK
          });
        case "audio":
          return (0, aw.jsx)(Ip, {});
        case "notifications":
          return (0, aw.jsx)(Zp, {});
        case "graphics":
          return (0, aw.jsx)(Aa, {
            minChunkAddDist: aK,
            getValue: bK,
            onChange: MK,
            setApplySettingsCallback: AK
          });
        case "texturePack":
          return (0, aw.jsx)(Ea.d, {});
        case "Ts":
          return (0, aw.jsx)(pK.Suspense, {
            fallback: (0, aw.jsx)(nK.d, {}),
            children: (0, aw.jsx)(JX, {
              setApplySettingsCallback: AK
            })
          });
        case "controls":
          return (0, aw.jsx)(Xa.g, {});
        case "crosshair":
          return (0, aw.jsx)(Ta, {});
        case "controller":
          return (0, aw.jsx)(Ga.d, {});
        case "updateLog":
          return (0, aw.jsx)(NX, {});
        case "information":
          return (0, aw.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, aw.jsx)("div", {
              className: "SettingBox",
              children: (0, aw.jsx)(pK.Suspense, {
                fallback: (0, aw.jsx)(nK.d, {}),
                children: (0, aw.jsx)(DX, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, aw.jsx)(OX, {});
        case "replayViewer":
          return (0, aw.jsx)(iA, {});
        case "developerTools":
          return (0, aw.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, aw.jsx)(Aw, {
              setApplySettingsCallback: AK
            })
          });
        case "feedback":
          return (0, aw.jsx)(IX, {})
      }
    }));

    function fX(KK) {
      return KK ? "general" : "account"
    }
    const eX = new Map,
      oX = [2, 2],
      FX = (0, pK.memo)((function(KK) {
        let {
          show: wK
        } = KK;
        const {
          gameState: iK,
          openSettingsCategory: aK
        } = (0, sK.t)(["gameState", "openSettingsCategory"]), {
          userContext: LK
        } = (0, AK.c)(), {
          t: HK
        } = (0, QK.C)(), hK = (0, TK.e)(), NK = (0, pK.useContext)(GK.j).tabs, [CK, DK] = (0, pK.useState)(null), JK = (0, pK.useRef)(null), OK = (0, VK.h)("minChunkAddDist"), fK = "inGame" === iK, [oK, FK] = (0, pK.useState)({
          tab: fX(fK),
          seq: 0
        }), ZK = (0, pK.useRef)(0), [yK, zK] = (0, pK.useState)(null), lK = (0, pK.useRef)(yK);
        lK.current = yK;
        const [nK, BK] = (0, pK.useState)(!1), Kw = (0, pK.useRef)(null), ww = (0, RK.i)(vK.i, (0, vK.c)()), iw = (KK, wK, iK) => {
          switch (KK) {
            case "replayViewer":
              return fK;
            case "developerTools":
              return (0, XK.f)(LK);
            case "texturePack":
              return rK.featureFlags.settings.canChangeTexturePack;
            case "Ts":
              return rK.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return rK.featureFlags.useSocialFeatures || null !== LK.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== uK.siteUsed;
            case "controller":
              return rK.featureFlags.useControllerSupport && (ww || "controller" === wK);
            case "feedback":
              return iK;
            default:
              return !0
          }
        }, pw = oK.tab, Aw = Object.keys(gK.d).filter((KK => iw(KK, pw, hK || nK))), Xw = Aw.includes(pw) ? pw : fX(fK), [Vw, rw] = (0, pK.useState)(!1), Qw = (0, pK.useRef)(null);
        if (Vw !== wK)
          if (rw(wK), ZK.current++, wK) {
            var Ww;
            const KK = sK.e.get("openSettingsCategory");
            Kw.current = KK, BK(hK);
            const wK = (0, IK.p)() ? eX.get(fK) : void 0,
              iK = Qw.current,
              pK = iK && jK.h.stack().includes(iK.screen) ? iK.tab : null,
              aK = null !== (Ww = null !== KK && void 0 !== KK ? KK : pK) && void 0 !== Ww ? Ww : wK;
            Qw.current = null, FK({
              tab: void 0 !== aK && iw(aK, aK, hK) ? aK : fX(fK),
              seq: oK.seq + 1
            }), zK(null)
          } else {
            const KK = jK.h.stack().find((KK => "page" === KK.kind && KK.page === cK.q.SETTINGS));
            Qw.current = KK ? {
              tab: Xw,
              screen: KK
            } : null
          }(0, RK.f)("toggleFullCoordinateOverlay", (() => {
            const KK = bK("showCoordinates") && bK("showChunkCoordinates") && bK("showFPS");
            MK("showCoordinates", !KK), MK("showChunkCoordinates", !KK), MK("showFPS", !KK)
          }));
        const Uw = null !== CK && void 0 !== CK ? CK : NK;
        (0, pK.useEffect)((() => {
          if (wK && null !== Uw) return function(KK) {
            if (eK) return () => {};
            let wK = null,
              iK = null;
            const pK = () => {
                var KK;
                null !== iK && (clearTimeout(iK), iK = null), null === (KK = wK) || void 0 === KK || KK.disconnect(), wK = null
              },
              aK = () => {
                const wK = xK(KK);
                null !== wK && (eK = !0, pK(), (0, dK.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: mK(window.location.hostname, SK(wK))
                }))
              };
            return iK = setTimeout((() => {
              iK = null, aK(), eK || (wK = new MutationObserver(aK), wK.observe(KK, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), pK
          }(Uw)
        }), [wK, Uw]), (0, pK.useLayoutEffect)((() => {
          null !== JK.current && (JK.current.scrollTop = 0)
        }), [oK.seq]), (0, pK.useEffect)((() => {
          if ((0, PK.K)(OK)) return;
          const [KK, wK] = (0, UK.f)(), [iK, pK] = (0, YK.b)(OK), aK = (0, qK.d)(OK[0], KK, iK), AK = (0, qK.d)(OK[1], wK, pK);
          WK.gameBridge.send("setChunkAddDistance", {
            horizontal: aK,
            vertical: AK
          })
        }), [OK]);
        const vw = (0, pK.useCallback)((KK => {
            zK((() => KK))
          }), []),
          sw = (0, pK.useRef)(!1),
          jw = (0, pK.useRef)(null),
          tw = (0, pK.useCallback)((async () => {
            const KK = lK.current;
            if (null !== KK) {
              lK.current = null, zK(null), sw.current = !0;
              try {
                await KK()
              } finally {
                sw.current = !1;
                const KK = jw.current;
                jw.current = null, KK && (0, tK.B)(jK.h.stack()) === cK.q.SETTINGS && KK()
              }
            }
          }), []),
          Rw = (0, pK.useCallback)((async KK => {
            eX.set(fK, KK);
            const wK = ++ZK.current;
            KK !== Xw && await tw(), wK === ZK.current && FK((wK => ({
              tab: KK,
              seq: wK.seq + 1
            })))
          }), [fK, Xw, tw]);
        return (0, pK.useEffect)((() => {
          if (null !== aK) {
            if (sK.e.set({
                openSettingsCategory: null
              }), Kw.current === aK) return Kw.current = null, void eX.set(fK, aK);
            Rw(aK)
          }
        }), [aK, fK, Rw]), (0, pK.useEffect)((() => {
          if (!wK) return;
          const KK = jK.h.registerHold((KK => sw.current ? (jw.current = KK, !0) : null !== lK.current && (jw.current = KK, tw(), !0)));
          return () => {
            KK(), jw.current = null, tw()
          }
        }), [wK, tw]), wK ? (0, aw.jsx)(EK.h, {
          tabs: Aw.map((KK => ({
            value: KK,
            icon: gK.d[KK].icon,
            label: HK(gK.d[KK].displayName)
          }))),
          value: Xw,
          ariaLabel: HK("general:settings"),
          swipeable: !0,
          tabsRef: DK,
          tallTabs: !0,
          onChange: KK => {
            Rw(KK)
          },
          children: (0, aw.jsx)("div", {
            ref: JK,
            className: "SettingsMenu",
            children: (0, aw.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, aw.jsx)(dX, {
                tab: Xw,
                inGame: fK,
                minChunkAddDist: null !== OK && void 0 !== OK ? OK : oX,
                setApplySettingsCallback: vw
              }, Xw), null !== yK && (0, aw.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, aw.jsx)(kK.f, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    tw()
                  },
                  children: HK("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var ZX = iK(3786);

    function xX() {
      const {
        userContext: KK
      } = (0, AK.c)();
      return (0, aw.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, aw.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, aw.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, aw.jsx)(ZX.e, {
            outfit: KK.getPlayerCosmetics()
          })
        })]
      })
    }
    var yX = iK(3820),
      zX = iK(4074),
      SX = iK(39777),
      mX = iK(5309);
    const TX = (0, pK.lazy)((() => (0, yX.e)((KK => KK.loadCharacterCustomisationUI()), (KK => KK.CharacterCustomisationUI)))),
      GX = "openCustomisationTab";

    function EX(KK) {
      var wK, iK, aK;
      let {
        show: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), {
        userContext: rK
      } = (0, AK.c)(), WK = (0, ii.usePurchasesAllowed)(), UK = (0, pK.useRef)(null);
      var vK, sK;
      rK !== rw.NULL_USER_CONTEXT && (null === (wK = UK.current) || void 0 === wK ? void 0 : wK.whamm) !== rK.whamm && (UK.current = {
        whamm: rK.whamm,
        mountKey: (null !== (vK = null === (sK = UK.current) || void 0 === sK ? void 0 : sK.mountKey) && void 0 !== vK ? vK : -1) + 1
      });
      const [jK, tK] = (0, pK.useState)("characters"), [PK, uK] = (0, pK.useState)({
        tab: "characters",
        seq: 0
      }), YK = KK => {
        uK((wK => ({
          tab: KK,
          seq: wK.seq + 1
        })))
      };
      (0, RK.f)(GX, YK);
      const qK = null !== (0, mX.l)(),
        gK = rK.getOwnedCosmeticPacks(),
        IK = cK.xc.filter((KK => "pet" === KK || "aura" === KK || "hands" === KK || "walk" === KK ? qK || (0, zX.p)(KK).some((wK => wK !== `${KK}_none` && (0, zX.G)(KK, wK, gK))) : "cape" !== KK && "nameColour" !== KK || ((0, hw.c)(rK.getPlayerRanks()) || WK || "cape" === KK && (0, zX.p)(KK).some((wK => !(0, zX.v)(KK, wK) && (0, zX.G)(KK, wK, gK)))))).join(),
        LK = (0, pK.useMemo)((() => IK.split(",")), [IK]);
      return XK ? (0, aw.jsx)(EK.h, {
        tabs: LK.map((KK => ({
          value: KK,
          icon: cK.X[KK],
          label: VK(cK._[KK])
        }))),
        value: jK,
        ariaLabel: VK("general:customize"),
        reselectable: !0,
        onChange: YK,
        children: (0, aw.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, aw.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, aw.jsx)(pK.Suspense, {
              fallback: (0, aw.jsx)(xX, {}),
              children: (0, aw.jsx)(TX, {
                sections: LK,
                jump: PK,
                onSectionShown: tK
              }, null !== (iK = null === (aK = UK.current) || void 0 === aK ? void 0 : aK.mountKey) && void 0 !== iK ? iK : 0)
            })
          })
        })
      }) : null
    }
    var kX = iK(39786),
      lX = iK(7700),
      nX = iK(7069),
      BX = iK(13782),
      KV = iK(39795),
      wV = iK(39805),
      iV = iK(10572),
      pV = iK(2908),
      aV = iK(8732);

    function AV(KK) {
      let {
        item: wK,
        size: iK
      } = KK;
      const {
        image: pK,
        schematicId: aK,
        imageColour: AK
      } = wK;
      if (aK) return (0, aw.jsx)("div", {
        className: "ShopSchematic",
        style: iK && {
          width: `${iK.width}rem`,
          height: `${iK.height}rem`
        },
        children: (0, aw.jsx)(aV.d, {
          game: {
            schematicId: aK
          }
        })
      });
      if ((0, iV.h)(pK)) {
        const KK = iK && `${iK.height}rem`;
        return (0, aw.jsx)("img", {
          src: Di.r[pK],
          style: iK && {
            width: KK,
            height: KK
          },
          alt: pK,
          draggable: !1
        })
      }
      var XK, VK, rK;
      if ((0, pV.h)(pK)) return iK ? (0, aw.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${iK.width}rem`,
          height: "0",
          minHeight: `${iK.height}rem`
        },
        children: (0, aw.jsx)(pV.e, {
          itemName: pK,
          amount: null !== (XK = wK.amount) && void 0 !== XK ? XK : 0,
          amountFontSize: iK.height / 4 + "rem",
          enchantmentTier: null === (VK = wK.enchant) || void 0 === VK ? void 0 : VK.tier
        })
      }) : (0, aw.jsx)(pV.e, {
        itemName: pK,
        amount: 0,
        enchantmentTier: null === (rK = wK.enchant) || void 0 === rK ? void 0 : rK.tier
      });
      const QK = pK.slice(-4);
      return ".jpg" === QK || ".png" === QK ? (0, aw.jsx)(XV, {
        image: pK,
        width: null === iK || void 0 === iK ? void 0 : iK.width
      }) : (0, aw.jsx)(lK.b, {
        name: pK,
        className: "SelectedItemImage",
        style: {
          color: AK
        }
      })
    }

    function XV(KK) {
      let {
        image: wK,
        width: iK
      } = KK;
      const {
        gameNameWithVariation: pK
      } = (0, vp.k)("connectedGame"), aK = wK.endsWith(".jpg");
      return (0, aw.jsx)("img", {
        className: ji()({
          ShopPixelImage: !aK
        }),
        style: void 0 === iK ? void 0 : {
          width: `${aK?1.6*iK:iK}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Hw.yb)(pK)}/${wK}`,
        alt: wK,
        draggable: !1
      })
    }
    var VV = iK(3014),
      rV = iK(39612),
      QV = iK(2713),
      WV = iK(39814),
      UV = iK(1552),
      vV = iK(2309),
      sV = iK(13890),
      jV = iK(5014),
      tV = iK(5021),
      RV = iK(39816);
    const cV = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function PV(KK) {
      for (const {
          threshold: wK,
          suffix: iK
        }
        of cV)
        if (KK >= wK) {
          const pK = KK / wK;
          return pK >= 100 ? `${Math.floor(pK)}${iK}` : pK >= 10 ? `${pK.toFixed(1).replace(/\.0$/,"")}${iK}` : `${pK.toFixed(2).replace(/\.?0+$/,"")}${iK}`
        } return String(KK)
    }
    var uV = iK(2319);
    const YV = {
        normal: "0.8em",
        big: "1em"
      },
      qV = (0, pK.memo)((function(KK) {
        let {
          item: wK,
          amount: iK = 0,
          size: pK = "normal",
          tier: aK = null
        } = KK;
        return (0, aw.jsx)("div", {
          className: ji()("SmpSlot", `SmpSlot-${pK}`),
          children: wK && (0, aw.jsx)(pV.e, {
            itemName: wK,
            amount: iK > 1 ? iK : 0,
            amountFontSize: YV[pK],
            enchantmentTier: aK
          })
        })
      }));

    function gV(KK) {
      let {
        enchant: wK
      } = KK;
      const iK = wK ? (0, KV.f)(wK.enchantments) : [];
      return 0 === iK.length ? null : (0, aw.jsx)("small", {
        className: "SmpEnchantments",
        children: iK.map((KK => {
          let [iK, pK] = KK;
          return (0, aw.jsxs)("span", {
            children: [(0, aw.jsx)(QV.b, {
              text: [{
                icon: (0, KV.d)(iK, null === wK || void 0 === wK ? void 0 : wK.enchantmentData)
              }]
            }), (0, KV.e)(iK, pK)]
          }, iK)
        }))
      })
    }

    function IV(KK) {
      let {
        amount: wK,
        exact: iK = !1,
        className: pK
      } = KK;
      return (0, aw.jsxs)("span", {
        className: ji()("SmpGold", pK),
        children: [(0, aw.jsx)("span", {
          className: "SmpCoin",
          children: (0, aw.jsx)(pV.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), iK ? wK.toLocaleString("en-US") : PV(wK)]
      })
    }

    function LV(KK) {
      let {
        className: wK,
        children: iK
      } = KK;
      return (0, aw.jsx)(Ri.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: wK,
        children: iK
      })
    }

    function HV(KK) {
      let {
        className: wK,
        children: iK,
        ...pK
      } = KK;
      return (0, aw.jsx)(Ri.d, {
        ...pK,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: wK,
        children: iK
      })
    }

    function hV(KK) {
      let {
        count: wK = 5,
        grid: iK = !1
      } = KK;
      return (0, aw.jsx)("div", {
        className: iK ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: wK
        }, ((KK, wK) => (0, aw.jsxs)(LV, {
          className: ji()(iK ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, aw.jsx)("div", {
            className: ji()("SmpSlot", iK ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, aw.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, aw.jsx)("b", {}), (0, aw.jsx)("small", {})]
          }), (0, aw.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, wK)))
      })
    }

    function NV(KK) {
      let {
        title: wK,
        children: iK
      } = KK;
      return (0, aw.jsxs)(Ri.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, aw.jsx)("b", {
          children: wK
        }), iK && (0, aw.jsx)("small", {
          children: iK
        })]
      })
    }

    function bV(KK) {
      let {
        entry: wK
      } = KK;
      return (0, aw.jsx)(NV, {
        title: (0, aw.jsx)(QV.b, {
          text: wK.item.customTitle
        }),
        children: (0, aw.jsx)(QV.b, {
          text: wK.item.description
        })
      })
    }

    function CV(KK) {
      return 0 === KK.options.length ? null : (0, aw.jsx)(iX.e, {
        ...KK,
        className: ji()("SmpChoice", KK.className),
        reselectable: !0
      })
    }

    function DV() {
      return (0, aw.jsx)("span", {
        className: "SmpLoader",
        children: (0, aw.jsx)(Kw.e, {})
      })
    }

    function JV(KK) {
      let {
        value: wK,
        onChange: iK,
        min: aK = 1,
        max: AK,
        step: XK = 1,
        label: VK
      } = KK;
      const rK = (0, pK.useRef)(null),
        QK = (0, pK.useRef)(wK);
      QK.current = wK;
      const [WK, UK] = (0, pK.useState)(null), vK = KK => Math.max(aK, Math.min(AK, Math.floor(KK))), sK = KK => {
        const wK = QK.current,
          pK = "function" === typeof XK ? XK(wK, KK) : XK,
          aK = vK(wK + pK * KK);
        QK.current = aK, iK(aK)
      };
      (0, pK.useEffect)((() => {
        if (null === WK) return;
        let KK;
        const wK = () => {
            UK(null)
          },
          iK = setTimeout((() => {
            KK = setInterval((() => {
              sK(WK);
              const KK = QK.current;
              (WK > 0 ? KK >= AK : KK <= aK) && wK()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", wK), window.addEventListener("pointercancel", wK), window.addEventListener("blur", wK), () => {
          clearTimeout(iK), clearInterval(KK), window.removeEventListener("pointerup", wK), window.removeEventListener("pointercancel", wK), window.removeEventListener("blur", wK)
        }
      }), [WK]), (0, pK.useEffect)((() => {
        const KK = rK.current;
        KK && document.activeElement !== KK && KK.value !== String(wK) && (KK.value = String(wK))
      }), [wK]), (0, pK.useEffect)((() => {
        const KK = rK.current;
        if (!KK) return;
        const wK = () => {
          KK.value = String(QK.current)
        };
        return KK.addEventListener("blur", wK), () => {
          KK.removeEventListener("blur", wK)
        }
      }), []);
      const jK = KK => (0, aw.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${KK>0?"More":"Less"} ${VK}`,
        disabled: KK > 0 ? wK >= AK : wK <= aK,
        onPointerDown: wK => {
          0 === wK.button && ((0, uV.p)(), sK(KK), UK(KK))
        },
        onKeyDown: wK => {
          "Enter" !== wK.key && " " !== wK.key || sK(KK)
        },
        onContextMenu: KK => {
          KK.preventDefault()
        },
        children: KK > 0 ? "+" : "\u2212"
      });
      return (0, aw.jsxs)("div", {
        className: "SmpStepper",
        children: [jK(-1), (0, aw.jsx)(BK.d, {
          className: "SmpStepperInput",
          domRef: rK,
          defaultValue: String(wK),
          ariaLabel: VK,
          type: "text",
          blurOnEnter: !0,
          onValueChange: KK => {
            const wK = KK.replace(/[^\d]/g, "");
            rK.current && wK !== KK && (rK.current.value = wK), "" !== wK && iK(vK(Number(wK)))
          }
        }), jK(1)]
      })
    }

    function MV(KK) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, KK))) - 1))
    }
    var OV = iK(39822),
      dV = iK(722);
    const fV = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    dV.x, Hw.nc.length;
    new Map;
    var eV = iK(6918);

    function oV(KK, wK) {
      var iK;
      return wK && (null === (iK = KK[wK]) || void 0 === iK ? void 0 : iK.smp) || null
    }

    function FV(KK, wK) {
      const iK = [];
      for (const aK of (0, RV.p)(KK)) {
        var pK;
        const AK = KK[aK];
        (null === (pK = AK.smp) || void 0 === pK ? void 0 : pK.kind) === wK && iK.push({
          key: aK,
          item: AK,
          meta: AK.smp
        })
      }
      return iK
    }

    function ZV(KK, wK) {
      var iK;
      return null !== (iK = FV(KK, wK)[0]) && void 0 !== iK ? iK : null
    }
    const xV = "50% 0% 50% 0%",
      yV = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function zV(KK) {
      const wK = KK - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: iK,
          suffix: pK
        }
        of yV)
        if (wK >= iK) return `${Math.floor(wK/iK)}${pK}`;
      return "<1s"
    }

    function SV(KK) {
      const wK = KK.map(BX.c),
        iK = [];
      return wK.forEach(((KK, pK) => {
        const aK = function(KK) {
            const wK = KK.match(/\d+/);
            return wK ? Number(wK[0]) : 0
          }(KK),
          AK = pK === wK.length - 1;
        (AK || 1 === aK || 10 === aK || 100 === aK) && iK.push({
          label: KK,
          quantity: aK,
          isAll: AK
        })
      })), iK
    }
    let mV = null;

    function TV(KK, wK) {
      const iK = wK.trim().toLowerCase();
      if (!iK) return [];
      const pK = KK => {
          if (KK === iK) return 0;
          if (KK.startsWith(iK)) return 1;
          const wK = KK.indexOf(iK);
          return -1 === wK ? -1 : 2 + wK
        },
        aK = [];
      for (const VK of KK) {
        const KK = [pK(VK.lowerLabel), pK(VK.lowerName)].filter((KK => -1 !== KK));
        KK.length && aK.push({
          item: VK,
          rank: Math.min(...KK)
        })
      }
      if (aK.length > 0) return aK.sort(((KK, wK) => KK.rank - wK.rank)).map((KK => KK.item));
      const AK = [...iK],
        XK = KK => {
          let wK = 0;
          for (const iK of AK) {
            if (wK = KK.indexOf(iK, wK), -1 === wK) return !1;
            wK++
          }
          return !0
        };
      return KK.filter((KK => XK(KK.lowerLabel) || XK(KK.lowerName)))
    }

    function GV(KK, wK) {
      var iK;
      return null !== (iK = null === KK || void 0 === KK ? void 0 : KK[wK]) && void 0 !== iK ? iK : wK
    }

    function EV(KK, wK) {
      const iK = KK.userInput;
      return void 0 !== wK && "dropdown" === (null === iK || void 0 === iK ? void 0 : iK.type) && iK.dropdownOptions.map(BX.c).includes(wK) ? wK : function(KK) {
        const wK = KK.userInput;
        if ("dropdown" !== (null === wK || void 0 === wK ? void 0 : wK.type) || 0 === wK.dropdownOptions.length) return null;
        const iK = wK.dropdownOptions.map(BX.c);
        return wK.initialValue && iK.includes(wK.initialValue) ? wK.initialValue : iK[iK.length - 1]
      }(KK)
    }

    function kV(KK) {
      return void 0 === KK ? "" : JSON.stringify(KK)
    }
    const lV = (0, pK.createContext)(null);

    function nV() {
      return (0, pK.useContext)(lV)
    }
    var BV = iK(3969);
    const Kr = (0, pK.memo)((function(KK) {
        let {
          name: wK,
          label: iK,
          onPick: pK
        } = KK;
        return (0, aw.jsxs)(HV, {
          className: "SmpCatalogueTile",
          title: iK,
          onClick: () => {
            pK(wK)
          },
          children: [(0, aw.jsx)(qV, {
            item: wK,
            size: "big"
          }), (0, aw.jsx)("span", {
            children: iK
          })]
        })
      })),
      wr = (0, pK.memo)((function(KK) {
        let {
          items: wK,
          query: iK,
          onPick: aK
        } = KK;
        const {
          t: AK
        } = (0, QK.C)(), [XK, VK] = (0, pK.useState)(new Set), rK = (0, pK.useMemo)((() => function(KK) {
          const wK = new Map;
          for (const iK of KK) {
            let KK = wK.get(iK.category);
            KK || (KK = [], wK.set(iK.category, KK)), KK.push(iK)
          }
          return [...fV, "other"].filter((KK => wK.has(KK))).map((KK => ({
            category: KK,
            items: wK.get(KK)
          })))
        }(wK)), [wK]), WK = (0, pK.useMemo)((() => TV(wK, iK).slice(0, 60)), [wK, iK]);
        return iK.trim() ? 0 === WK.length ? (0, aw.jsx)(NV, {
          title: AK("smpShop:noItemsFound", {
            query: iK.trim()
          }),
          children: AK("smpShop:tryShorterName")
        }) : (0, aw.jsx)(BV.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: xV,
          observerUpdateDeps: [iK],
          children: WK.map((KK => (0, aw.jsx)(Kr, {
            name: KK.name,
            label: KK.label,
            onPick: aK
          }, KK.name)))
        }) : (0, aw.jsx)(aw.Fragment, {
          children: rK.map((KK => {
            let {
              category: wK,
              items: iK
            } = KK;
            const pK = XK.has(wK) || iK.length <= 48,
              rK = pK ? iK : iK.slice(0, 48);
            return (0, aw.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, aw.jsxs)("h4", {
                children: [AK("other" === wK ? "smpShop:otherItems" : `creativeInventory:${wK}`), !pK && (0, aw.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    VK(new Set([...XK, wK]))
                  },
                  children: AK("smpShop:showAll", {
                    count: iK.length
                  })
                })]
              }), (0, aw.jsx)(BV.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: xV,
                observerUpdateDeps: [pK],
                children: rK.map((KK => (0, aw.jsx)(Kr, {
                  name: KK.name,
                  label: KK.label,
                  onPick: aK
                }, KK.name)))
              })]
            }, wK)
          }))
        })
      }));

    function ir(KK, wK) {
      const {
        searched: iK,
        shown: aK,
        searchFor: AK,
        loading: XK
      } = function(KK, wK) {
        var iK;
        const aK = nV(),
          [AK, XK] = (0, pK.useState)(void 0),
          VK = (0, pK.useRef)(void 0),
          rK = (0, pK.useRef)(0),
          QK = (0, pK.useRef)(void 0),
          WK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.meta.item) && void 0 !== iK ? iK : null,
          UK = !!KK && aK.isPending(KK.key);
        (0, pK.useEffect)((() => {
          if (!KK || UK || !wK || void 0 === AK || AK === WK) return;
          const iK = AK === VK.current && aK.gaveUpAt(KK.key) > rK.current && QK.current !== AK;
          (AK !== VK.current || iK) && aK.act(KK.key, null !== AK && void 0 !== AK ? AK : "*", iK) && (iK && (QK.current = AK), VK.current = AK, rK.current = Date.now())
        }), [KK, UK, wK, AK, WK, aK]);
        const vK = (0, pK.useCallback)((KK => {
            VK.current = void 0, QK.current = void 0, XK(KK)
          }), []),
          sK = void 0 !== AK && AK !== WK && (UK || VK.current !== AK);
        return {
          searched: WK,
          shown: sK ? AK : WK,
          searchFor: vK,
          loading: sK || UK || null !== WK && !wK
        }
      }(KK, wK), VK = (0, pK.useMemo)((() => function() {
        var KK;
        let wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const aK = `${(0,eV.i)()}\x1f${wK.join("\x1e")}\x1f${iK.join("\x1e")}\x1f${JSON.stringify(pK)}`;
        if ((null === (KK = mV) || void 0 === KK ? void 0 : KK.key) === aK) return mV.items;
        const AK = new Set(iK),
          XK = new Set,
          VK = [],
          rK = (KK, wK) => {
            var iK;
            if (!KK || XK.has(KK) || AK.has(KK)) return;
            XK.add(KK);
            const aK = null !== (iK = pK[KK]) && void 0 !== iK ? iK : KK;
            VK.push({
              name: KK,
              label: aK,
              lowerLabel: aK.toLowerCase(),
              lowerName: KK.toLowerCase(),
              category: wK
            })
          };
        for (const WK of (0, OV.creativeItemIds)()) {
          var QK;
          (0, OV.itemIsDisabled)(WK, !0, !0, !1) || (0, OV.showOnlyInCreativeSearch)(WK) || rK((0, eV.f)(WK), null !== (QK = (0, OV.creativeCategoryOf)(WK)) && void 0 !== QK ? QK : "other")
        }
        for (const WK of wK) rK(WK, "other");
        return mV = {
          key: aK,
          items: VK
        }, VK
      }(null === KK || void 0 === KK ? void 0 : KK.meta.extra, null === KK || void 0 === KK ? void 0 : KK.meta.excluded, null === KK || void 0 === KK ? void 0 : KK.meta.names)), [null === KK || void 0 === KK ? void 0 : KK.meta.extra, null === KK || void 0 === KK ? void 0 : KK.meta.excluded, null === KK || void 0 === KK ? void 0 : KK.meta.names]), [rK, QK] = (0, pK.useState)(""), [WK, UK] = (0, pK.useState)(0), [vK, sK] = (0, pK.useState)("recent"), jK = (0, pK.useCallback)((KK => {
        QK(""), UK((KK => KK + 1)), AK(KK)
      }), [AK]), tK = "browse" === vK || "" !== rK.trim();
      return {
        searched: iK,
        shown: aK,
        searchFor: AK,
        loading: XK,
        catalogue: VK,
        names: null === KK || void 0 === KK ? void 0 : KK.meta.names,
        query: rK,
        setQuery: QK,
        searchBoxKey: WK,
        pickItem: jK,
        setView: sK,
        browsing: tK
      }
    }

    function pr(KK) {
      let {
        browser: wK,
        children: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = nV();
      return (0, aw.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, aw.jsx)("div", {
          className: "SmpSearch",
          children: (0, aw.jsx)(BK.d, {
            className: "SmpSearchInput",
            placeholderText: pK("smpShop:searchPlaceholder"),
            defaultValue: wK.query,
            onValueChange: KK => {
              wK.setQuery(KK), wK.searched && KK.trim() && wK.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const KK = TV(wK.catalogue, wK.query)[0];
              KK ? wK.pickItem(KK.name) : wK.query.trim() && aK.notify(pK("smpShop:noItemsFound", {
                query: wK.query.trim()
              }))
            }
          }, wK.searchBoxKey)
        }), iK]
      })
    }

    function ar(KK) {
      let {
        browser: wK,
        recentLabel: iK,
        children: pK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)();
      return (0, aw.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, aw.jsx)(CV, {
          options: [{
            value: "recent",
            label: iK
          }, {
            value: "browse",
            label: aK("smpShop:browseItems")
          }],
          value: wK.browsing ? "browse" : "recent",
          onChange: wK.setView,
          ariaLabel: aK("smpShop:show")
        }), !wK.browsing && pK]
      })
    }

    function Ar(KK) {
      let {
        item: wK,
        names: iK,
        summary: pK,
        onBack: aK,
        children: AK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)();
      return (0, aw.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, aw.jsx)(kK.b, {
          className: "SmpBackButton",
          onClick: aK,
          children: XK("general:back")
        }), (0, aw.jsx)(qV, {
          item: wK,
          size: "big"
        }), (0, aw.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, aw.jsx)("b", {
            children: GV(iK, wK)
          }), pK && (0, aw.jsx)("small", {
            children: pK
          })]
        }), AK]
      })
    }

    function Xr(KK) {
      let {
        browser: wK,
        className: iK,
        action: pK,
        above: aK,
        list: AK,
        summary: XK,
        recentLabel: VK,
        listControls: rK,
        onBack: QK
      } = KK;
      return (0, aw.jsxs)("div", {
        className: ji()("SmpScreen", iK),
        children: [(0, aw.jsx)(pr, {
          browser: wK,
          children: pK
        }), wK.shown && (0, aw.jsx)(Ar, {
          item: wK.shown,
          names: wK.names,
          summary: !wK.loading && XK,
          onBack: () => {
            null === QK || void 0 === QK || QK(), wK.searchFor(null)
          },
          children: rK
        }), aK, wK.shown ? AK : (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(ar, {
            browser: wK,
            recentLabel: VK,
            children: rK
          }), wK.browsing ? (0, aw.jsx)(wr, {
            items: wK.catalogue,
            query: wK.query,
            onPick: wK.pickItem
          }) : AK]
        })]
      })
    }

    function Vr(KK, wK) {
      const iK = KK.map((KK => {
        let {
          meta: wK
        } = KK;
        return wK.pricePerItem
      }));
      return "min" === wK ? Math.min(...iK) : Math.max(...iK)
    }
    var rr = iK(11174);
    const Qr = (0, pK.memo)((function(KK) {
      var wK, iK, pK;
      const {
        t: aK
      } = (0, QK.C)(), AK = null === KK.seller, XK = KK.quantity * KK.pricePerItem;
      return (0, aw.jsxs)(LV, {
        className: KK.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, aw.jsx)(qV, {
          item: KK.item,
          amount: KK.quantity,
          size: KK.grid ? "big" : "normal",
          tier: null !== (wK = null === (iK = KK.enchant) || void 0 === iK ? void 0 : iK.tier) && void 0 !== wK ? wK : null
        }), (0, aw.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, aw.jsx)("b", {
            children: (0, aw.jsx)(QV.b, {
              text: null !== (pK = KK.title) && void 0 !== pK ? pK : `${KK.quantity}x ${KK.item}`
            })
          }), (0, aw.jsx)(gV, {
            enchant: KK.enchant
          }), (0, aw.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, aw.jsx)("span", {
              children: AK ? aK("smpShop:you") : (0, aw.jsx)(QV.b, {
                text: [{
                  entityName: KK.seller
                }]
              })
            }), (0, aw.jsx)("span", {
              children: aK("smpShop:timeLeft", {
                time: zV(KK.expiresAt)
              })
            })]
          })]
        }), (0, aw.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, aw.jsx)(IV, {
            amount: KK.pricePerItem
          }), (0, aw.jsx)("small", {
            children: aK("smpShop:each")
          })]
        }), (0, aw.jsx)(kK.f, {
          className: "SmpBuyButton",
          disabled: AK || !KK.canAfford && !KK.busy,
          loading: KK.busy,
          onClick: () => {
            KK.onBuy(KK.itemKey)
          },
          children: AK ? aK("smpShop:yours") : (0, aw.jsx)(IV, {
            amount: XK
          })
        })]
      })
    }));

    function Wr(KK) {
      let {
        view: wK,
        onChange: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, aw.jsx)(iX.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: pK("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, aw.jsx)(lK.b, {
            name: "list"
          }),
          ariaLabel: pK("smpShop:listView")
        }, {
          value: "grid",
          label: (0, aw.jsx)(lK.b, {
            name: "grid-2"
          }),
          ariaLabel: pK("smpShop:gridView")
        }],
        value: wK,
        onChange: iK
      })
    }

    function Ur(KK) {
      let {
        entries: wK,
        view: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = nV(), AK = "grid" === iK;
      return (0, aw.jsxs)(aw.Fragment, {
        children: [!AK && (0, aw.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, aw.jsx)("span", {}), (0, aw.jsx)("span", {
            children: pK("smpShop:columnItem")
          }), (0, aw.jsx)("span", {
            children: pK("smpShop:columnPriceEach")
          }), (0, aw.jsx)("span", {
            children: pK("smpShop:columnTotal")
          })]
        }), (0, aw.jsx)(BV.b, {
          lazyLoadedClassName: AK ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: xV,
          observerUpdateDeps: [wK.length],
          children: wK.map((KK => {
            let {
              key: wK,
              item: iK,
              meta: pK
            } = KK;
            const XK = pK.quantity * pK.pricePerItem;
            return (0, aw.jsx)(Qr, {
              itemKey: wK,
              item: pK.item,
              title: iK.customTitle,
              quantity: pK.quantity,
              pricePerItem: pK.pricePerItem,
              seller: pK.seller,
              expiresAt: pK.expiresAt,
              enchant: iK.enchant,
              busy: aK.isPending(wK) || null !== pK.seller && !1 === iK.canBuy,
              canAfford: aK.canAfford(iK, XK),
              grid: AK,
              onBuy: aK.act
            }, wK)
          }))
        }, iK)]
      })
    }
    const vr = [1, 10, 100],
      sr = [1, 10, 100, 999];

    function jr(KK) {
      var wK, iK, aK, AK, XK, VK, rK, WK, UK, vK;
      const {
        t: sK
      } = (0, QK.C)(), jK = nV(), {
        creator: tK,
        mode: RK
      } = KK, [cK, PK] = (0, pK.useState)(null !== (wK = null === tK || void 0 === tK ? void 0 : tK.meta.item) && void 0 !== wK ? wK : null), [uK, YK] = (0, pK.useState)(1), [qK, gK] = (0, pK.useState)(0), [IK, LK] = (0, pK.useState)(""), [HK, hK] = (0, pK.useState)(0), NK = (0, pK.useRef)(cK), bK = (0, pK.useRef)(!1), [CK, DK] = (0, pK.useState)(!1), JK = null !== (iK = null === tK || void 0 === tK ? void 0 : tK.meta.item) && void 0 !== iK ? iK : null, MK = null !== (aK = null === tK || void 0 === tK ? void 0 : tK.meta.owned) && void 0 !== aK ? aK : 0;
      (0, pK.useEffect)((() => {
        KK.searching || null === JK || JK === NK.current || (NK.current = JK, bK.current = !1, PK(JK), gK(0), YK("list" === RK ? Math.max(1, MK) : 1))
      }), [JK, KK.searching]);
      const OK = !!tK && !!cK && tK.meta.item === cK,
        dK = OK ? tK.meta.owned : null !== (AK = null === (XK = KK.inventory) || void 0 === XK || null === (VK = XK.find((KK => KK.item === cK))) || void 0 === VK ? void 0 : VK.quantity) && void 0 !== AK ? AK : 0,
        fK = "list" === RK ? Math.max(1, dK) : 45954,
        eK = null !== (rK = KK.prices[0]) && void 0 !== rK ? rK : null,
        oK = KK.prices.length ? Math.round(KK.prices.reduce(((KK, wK) => KK + wK), 0) / KK.prices.length) : null,
        FK = null === (WK = KK.inventory) || void 0 === WK || null === (UK = WK.find((KK => KK.item === cK))) || void 0 === UK ? void 0 : UK.sellPrice;
      (0, pK.useEffect)((() => {
        var KK;
        OK && (YK((KK => "list" === RK ? Math.min(Math.max(1, KK), Math.max(1, dK)) : KK)), bK.current || gK(null !== (KK = null !== eK && void 0 !== eK ? eK : oK) && void 0 !== KK ? KK : Math.max(1, null !== FK && void 0 !== FK ? FK : 1)))
      }), [OK, dK, cK, eK, oK]);
      const ZK = KK => {
          bK.current = !0, gK(KK)
        },
        xK = wK => {
          var iK, pK, aK;
          NK.current = wK, bK.current = !1, DK(!1), LK(""), hK((KK => KK + 1)), PK(wK), gK(0), YK("list" === RK && null !== (iK = null === (pK = KK.inventory) || void 0 === pK || null === (aK = pK.find((KK => KK.item === wK))) || void 0 === aK ? void 0 : aK.quantity) && void 0 !== iK ? iK : 1), (null === tK || void 0 === tK ? void 0 : tK.meta.item) !== wK && KK.onPickItem(wK)
        },
        yK = uK * qK,
        zK = "list" === RK && null !== tK && void 0 !== tK && tK.meta.fee ? function(KK, wK) {
          const iK = Math.max(0, wK - KK.taxFreeAllowance);
          return Math.ceil(Math.round(iK * KK.rate * 1e6) / 1e6)
        }(tK.meta.fee, yK) : 0,
        SK = !!tK && jK.isPending(tK.key),
        mK = OK && !KK.searching && uK >= 1 && qK >= 1 && ("order" === RK || dK >= uK) && !SK,
        TK = !!cK && !OK && !KK.searching && uK >= 1 && qK >= 1,
        GK = () => {
          mK ? jK.act(tK.key, `${uK}|${qK}`) : TK && (KK.onPickItem(cK), DK(!0))
        };
      (0, pK.useEffect)((() => {
        CK && OK && !KK.searching && (DK(!1), GK())
      }), [CK, OK, KK.searching]);
      const EK = !!cK && !OK && (KK.searching || CK),
        nK = cK ? GV(KK.names, cK) : "",
        Kw = (0, pK.useMemo)((() => TV(KK.catalogue, IK).slice(0, 8)), [KK.catalogue, IK]),
        ww = ("list" === RK ? vr.filter((KK => KK < dK)) : sr).map((KK => ({
          value: KK,
          label: String(KK)
        })));
      "list" === RK && dK > 0 && ww.push({
        value: dK,
        label: sK("smpShop:all", {
          count: dK
        })
      });
      const iw = [];
      return null !== eK && (eK > 1 && iw.push({
        value: eK - 1,
        label: sK("smpShop:undercut", {
          price: PV(eK - 1)
        })
      }), iw.push({
        value: eK,
        label: sK("smpShop:lowest", {
          price: PV(eK)
        })
      })), null !== oK && oK !== eK && iw.push({
        value: oK,
        label: sK("smpShop:average", {
          price: PV(oK)
        })
      }), (0, aw.jsxs)(Ri.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, aw.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, aw.jsx)("b", {
            children: sK("list" === RK ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, aw.jsx)(HV, {
            className: "SmpIconButton",
            "aria-label": sK("smpShop:close"),
            onClick: KK.onClose,
            children: (0, aw.jsx)(lK.b, {
              name: "xmark"
            })
          })]
        }), "list" === RK && (0, aw.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (vK = KK.inventory) && void 0 !== vK && vK.length ? KK.inventory.map((KK => {
            let {
              item: wK,
              quantity: iK
            } = KK;
            return (0, aw.jsx)(HV, {
              title: wK,
              className: ji()("SmpPickerSlot", {
                SmpPickerSlotOn: wK === cK
              }),
              onClick: () => {
                xK(wK)
              },
              children: (0, aw.jsx)(qV, {
                item: wK,
                amount: iK
              })
            }, wK)
          })) : (0, aw.jsx)("span", {
            className: "SmpMuted",
            children: sK("smpShop:nothingToList")
          })
        }), ("list" === RK || !cK) && (0, aw.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, aw.jsx)(BK.d, {
            className: "SmpSearchInput",
            placeholderText: sK("list" === RK ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: IK,
            onValueChange: LK,
            blurOnEnter: !0,
            onEnter: () => {
              Kw[0] && xK(Kw[0].name)
            }
          }, HK), Kw.length > 0 && (0, aw.jsx)("div", {
            className: "SmpPicker",
            children: Kw.map((KK => {
              let {
                name: wK
              } = KK;
              return (0, aw.jsx)(HV, {
                title: wK,
                className: ji()("SmpPickerSlot", {
                  SmpPickerSlotOn: wK === cK
                }),
                onClick: () => {
                  xK(wK)
                },
                children: (0, aw.jsx)(qV, {
                  item: wK
                })
              }, wK)
            }))
          })]
        }), cK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsxs)("div", {
            className: "SmpPickedName",
            children: [nK, EK && (0, aw.jsx)(DV, {})]
          }), (0, aw.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, aw.jsxs)("div", {
              className: "SmpField",
              children: [(0, aw.jsxs)("span", {
                children: [sK("smpShop:quantity"), "list" === RK && OK && (0, aw.jsx)("small", {
                  children: sK("smpShop:youHave", {
                    count: dK
                  })
                })]
              }), (0, aw.jsx)(JV, {
                value: uK,
                onChange: YK,
                max: fK,
                label: sK("smpShop:quantity")
              }), (0, aw.jsx)(CV, {
                options: ww,
                value: uK,
                onChange: YK,
                ariaLabel: sK("smpShop:quantity")
              })]
            }), (0, aw.jsxs)("div", {
              className: "SmpField",
              children: [(0, aw.jsx)("span", {
                children: sK("smpShop:pricePerItem")
              }), (0, aw.jsx)(JV, {
                value: Math.max(1, qK),
                onChange: ZK,
                max: 9999999,
                step: MV,
                label: sK("smpShop:pricePerItem")
              }), (0, aw.jsx)(CV, {
                options: iw,
                value: qK,
                onChange: ZK,
                ariaLabel: sK("smpShop:pricePerItem")
              })]
            })]
          }), "list" === RK && (0, aw.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, aw.jsxs)("span", {
              children: [sK("smpShop:youGet"), " ", (0, aw.jsx)(IV, {
                amount: Math.max(0, yK - zK),
                exact: !0
              })]
            }), (0, aw.jsx)("small", {
              children: zK > 0 ? sK("smpShop:listingFee", {
                fee: zK.toLocaleString("en-US")
              }) : sK("smpShop:listingRules")
            })]
          }), (0, aw.jsx)(kK.q, {
            className: "SmpSubmit",
            disabled: !mK && !TK && !SK,
            loading: SK || EK || OK && KK.searching,
            onClick: GK,
            children: "list" === RK ? sK("smpShop:listButton", {
              count: uK,
              item: nK
            }) : (0, aw.jsxs)(aw.Fragment, {
              children: [sK("smpShop:orderButton", {
                count: uK,
                item: nK
              }), " ", qK >= 1 && (0, aw.jsx)(IV, {
                amount: yK
              })]
            })
          })]
        })]
      })
    }

    function tr() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), iK = nV(), aK = null === (KK = iK.shopInfo[iK.categoryKey]) || void 0 === KK ? void 0 : KK.items, AK = ZV(aK, "search"), XK = ZV(aK, "creator"), VK = FV(aK, "enchantedCreator"), rK = FV(aK, "listing"), WK = ZV(aK, "empty"), UK = ir(AK, rK.length > 0 || null !== WK), {
        searched: vK,
        shown: sK,
        loading: jK
      } = UK, [tK, RK] = (0, pK.useState)(!1), [cK, PK] = function() {
        const [KK, wK] = (0, rr.b)("smpMarketView", "list");
        return ["grid" === KK ? "grid" : "list", wK]
      }(), uK = "grid" === cK, YK = (0, pK.useMemo)((() => rK.filter((KK => {
        let {
          meta: wK
        } = KK;
        return null !== wK.seller && wK.item === vK
      })).map((KK => {
        let {
          meta: wK
        } = KK;
        return wK.pricePerItem
      })).sort(((KK, wK) => KK - wK))), [rK, vK]), qK = (0, pK.useMemo)((() => {
        const KK = new Set(UK.catalogue.map((KK => {
          let {
            name: wK
          } = KK;
          return wK
        })));
        return function(KK) {
          for (const wK in KK)
            if ("sell" === KK[wK].smp) return FV(KK[wK].items, "sell").filter((KK => {
              let {
                item: wK
              } = KK;
              return !wK.enchant
            })).map((KK => {
              let {
                meta: wK
              } = KK;
              return {
                item: wK.item,
                quantity: wK.quantity,
                sellPrice: wK.pricePerItem
              }
            }));
          return []
        }(iK.shopInfo).filter((wK => {
          let {
            item: iK
          } = wK;
          return KK.has(iK)
        }))
      }), [iK.shopInfo, UK.catalogue]);
      return (0, aw.jsx)(Xr, {
        browser: UK,
        className: "SmpMarketTab",
        recentLabel: wK("smpShop:recentlyListed"),
        action: (0, aw.jsx)(kK.q, {
          className: "SmpSellButton",
          onClick: () => {
            RK((KK => !KK))
          },
          children: wK("smpShop:sell")
        }),
        above: tK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(jr, {
            mode: "list",
            creator: XK,
            inventory: qK,
            catalogue: UK.catalogue,
            names: UK.names,
            searching: jK,
            prices: YK,
            onPickItem: UK.searchFor,
            onClose: () => {
              RK(!1)
            }
          }), VK.length > 0 && (0, aw.jsx)(Rr, {
            entries: VK
          })]
        }),
        listControls: (0, aw.jsx)(Wr, {
          view: cK,
          onChange: PK
        }),
        summary: sK && (rK.length > 0 ? wK(1 === rK.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: rK.length,
          price: PV(Vr(rK, "min"))
        }) : wK("smpShop:noOneSelling", {
          item: GV(UK.names, sK)
        })),
        list: jK ? (0, aw.jsx)(hV, {
          grid: uK
        }) : rK.length > 0 ? (0, aw.jsx)(Ur, {
          entries: rK,
          view: cK
        }) : WK ? (0, aw.jsx)(bV, {
          entry: WK
        }) : (0, aw.jsx)(hV, {
          count: 3,
          grid: uK
        })
      })
    }

    function Rr(KK) {
      let {
        entries: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), aK = nV(), [AK, XK] = (0, pK.useState)({});
      return (0, aw.jsx)("div", {
        className: "SmpList",
        children: wK.map((KK => {
          var wK, pK, VK;
          let {
            key: rK,
            item: QK,
            meta: WK
          } = KK;
          const UK = null !== (wK = AK[rK]) && void 0 !== wK ? wK : 1;
          return (0, aw.jsxs)(LV, {
            className: "SmpRow",
            children: [(0, aw.jsx)(qV, {
              item: WK.item,
              amount: WK.quantity,
              tier: null !== (pK = null === (VK = QK.enchant) || void 0 === VK ? void 0 : VK.tier) && void 0 !== pK ? pK : null
            }), (0, aw.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, aw.jsx)("b", {
                children: (0, aw.jsx)(QV.b, {
                  text: QK.customTitle
                })
              }), (0, aw.jsx)(gV, {
                enchant: QK.enchant
              })]
            }), (0, aw.jsx)(JV, {
              value: UK,
              onChange: KK => {
                XK({
                  ...AK,
                  [rK]: KK
                })
              },
              max: 9999999,
              step: MV,
              label: iK("smpShop:pricePerItem")
            }), (0, aw.jsxs)(kK.q, {
              loading: aK.isPending(rK),
              onClick: () => {
                aK.act(rK, String(UK))
              },
              children: [iK("smpShop:list"), " ", (0, aw.jsx)(IV, {
                amount: UK
              })]
            })]
          }, rK)
        }))
      })
    }
    const cr = (0, pK.memo)((function(KK) {
      let {
        itemKey: wK,
        item: iK,
        quantity: pK,
        pricePerItem: aK,
        tier: AK,
        selected: XK,
        onSelect: VK
      } = KK;
      return (0, aw.jsxs)(HV, {
        className: ji()("SmpInventorySlot", {
          SmpInventorySlotOn: XK
        }),
        title: iK,
        onClick: () => {
          VK(wK)
        },
        children: [(0, aw.jsx)(qV, {
          item: iK,
          amount: pK,
          tier: AK
        }), (0, aw.jsx)(IV, {
          amount: aK
        })]
      })
    }));

    function Pr() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), iK = nV(), aK = null === (KK = iK.shopInfo[iK.categoryKey]) || void 0 === KK ? void 0 : KK.items, AK = FV(aK, "sell"), XK = ZV(aK, "empty"), [VK, rK] = (0, pK.useState)(null), [WK, UK] = (0, pK.useState)({}), vK = AK.find((KK => {
        let {
          key: wK
        } = KK;
        return wK === VK
      }));
      return 0 === AK.length ? (0, aw.jsx)("div", {
        className: "SmpScreen",
        children: (0, aw.jsx)(NV, {
          title: XK ? (0, aw.jsx)(QV.b, {
            text: XK.item.customTitle
          }) : wK("smpShop:nothingToSell"),
          children: XK && (0, aw.jsx)(QV.b, {
            text: XK.item.description
          })
        })
      }) : (0, aw.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, aw.jsx)("div", {
          className: "SmpInventoryGrid",
          children: AK.map((KK => {
            var wK, iK;
            let {
              key: pK,
              item: aK,
              meta: AK
            } = KK;
            return (0, aw.jsx)(cr, {
              itemKey: pK,
              item: AK.item,
              quantity: AK.quantity,
              pricePerItem: AK.pricePerItem,
              tier: null !== (wK = null === (iK = aK.enchant) || void 0 === iK ? void 0 : iK.tier) && void 0 !== wK ? wK : null,
              selected: pK === VK,
              onSelect: rK
            }, pK)
          }))
        }), (0, aw.jsx)(Ri.d, {
          level: 3,
          surface: "panel",
          className: ji()("SmpSellBar", {
            SmpSellBarIdle: !vK
          }),
          children: vK ? (0, aw.jsx)(ur, {
            entry: vK,
            choice: EV(vK.item, WK[vK.key]),
            onChoose: KK => {
              UK({
                ...WK,
                [vK.key]: KK
              })
            }
          }) : (0, aw.jsx)("span", {
            className: "SmpMuted",
            children: wK("smpShop:tapToSell")
          })
        })]
      })
    }

    function ur(KK) {
      var wK, iK, pK, aK;
      let {
        entry: AK,
        choice: XK,
        onChoose: VK
      } = KK;
      const {
        t: rK
      } = (0, QK.C)(), WK = nV(), {
        key: UK,
        item: vK,
        meta: sK
      } = AK, jK = SV("dropdown" === (null === (wK = vK.userInput) || void 0 === wK ? void 0 : wK.type) ? vK.userInput.dropdownOptions : []), tK = null === XK ? 0 : -(0, BX.b)(vK, XK);
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(qV, {
          item: sK.item,
          amount: sK.quantity,
          tier: null !== (iK = null === (pK = vK.enchant) || void 0 === pK ? void 0 : pK.tier) && void 0 !== iK ? iK : null
        }), (0, aw.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, aw.jsx)("b", {
            children: (0, aw.jsx)(QV.b, {
              text: null !== (aK = vK.customTitle) && void 0 !== aK ? aK : sK.item
            })
          }), (0, aw.jsx)(gV, {
            enchant: vK.enchant
          }), (0, aw.jsx)("small", {
            children: rK("smpShop:sellEach", {
              count: sK.quantity
            })
          })]
        }), (0, aw.jsx)(CV, {
          options: jK.map((KK => {
            let {
              label: wK,
              quantity: iK,
              isAll: pK
            } = KK;
            return {
              value: wK,
              label: pK ? rK("smpShop:all", {
                count: iK
              }) : String(iK)
            }
          })),
          value: XK,
          onChange: VK,
          ariaLabel: rK("smpShop:quantity")
        }), (0, aw.jsxs)(kK.q, {
          loading: WK.isPending(UK),
          disabled: null === XK,
          onClick: () => {
            WK.act(UK, XK)
          },
          children: [rK("smpShop:sellButton"), " ", (0, aw.jsx)(IV, {
            amount: tK
          })]
        })]
      })
    }
    var Yr = iK(4797),
      qr = iK(2938),
      gr = iK(2833),
      Ir = iK(4794);

    function Lr(KK) {
      let {
        count: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), pK = (0, AK.c)().userContext.getPlayerRanks().includes(hw.f.rank), aK = (0, gr.f)(), XK = pK ? Yr.h : Yr.d;
      return (0, aw.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [iK(wK > XK ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: wK,
          limit: XK
        }), !pK && aK && (0, aw.jsxs)(HV, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Ir.v)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, aw.jsx)(qr.c, {}), " ", iK("smpShop:hyperRankUpTo", {
            count: Yr.h
          })]
        })]
      })
    }

    function Hr() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), iK = nV(), pK = null === (KK = iK.shopInfo[iK.categoryKey]) || void 0 === KK ? void 0 : KK.items, aK = FV(pK, "collect"), AK = FV(pK, "myListing"), XK = (KK, wK) => iK.isPending(KK) || !1 === wK.canBuy;
      return (0, aw.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, aw.jsx)("h3", {
          className: "SmpSectionTitle",
          children: wK("smpShop:readyToCollect")
        }), aK.length > 0 ? (0, aw.jsx)("div", {
          className: "SmpList",
          children: aK.map((KK => {
            var pK, aK;
            let {
              key: AK,
              item: VK,
              meta: rK
            } = KK;
            return (0, aw.jsxs)(LV, {
              className: "SmpRow",
              children: [(0, aw.jsx)(qV, {
                item: "sold" === rK.type ? "Gold Coin" : rK.item,
                amount: "sold" === rK.type ? 0 : rK.quantity,
                tier: null !== (pK = null === (aK = VK.enchant) || void 0 === aK ? void 0 : aK.tier) && void 0 !== pK ? pK : null
              }), (0, aw.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, aw.jsx)("b", {
                  children: (0, aw.jsx)(QV.b, {
                    text: VK.customTitle
                  })
                }), (0, aw.jsx)(gV, {
                  enchant: VK.enchant
                }), (0, aw.jsx)("small", {
                  children: (0, aw.jsx)(QV.b, {
                    text: VK.description
                  })
                })]
              }), (0, aw.jsx)(kK.k, {
                loading: XK(AK, VK),
                onClick: () => {
                  iK.act(AK)
                },
                children: wK("smpShop:collect")
              })]
            }, AK)
          }))
        }) : (0, aw.jsx)(NV, {
          title: wK("smpShop:nothingToCollect"),
          children: wK("smpShop:nothingToCollectHint")
        }), (0, aw.jsx)(Lr, {
          count: AK.length
        }), AK.length > 0 ? (0, aw.jsx)("div", {
          className: "SmpList",
          children: AK.map((KK => {
            var pK, aK;
            let {
              key: AK,
              item: VK,
              meta: rK
            } = KK;
            return (0, aw.jsxs)(LV, {
              className: "SmpRow",
              children: [(0, aw.jsx)(qV, {
                item: rK.item,
                amount: rK.quantity,
                tier: null !== (pK = null === (aK = VK.enchant) || void 0 === aK ? void 0 : aK.tier) && void 0 !== pK ? pK : null
              }), (0, aw.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, aw.jsx)("b", {
                  children: (0, aw.jsx)(QV.b, {
                    text: VK.customTitle
                  })
                }), (0, aw.jsx)(gV, {
                  enchant: VK.enchant
                }), (0, aw.jsx)("small", {
                  children: wK("smpShop:timeLeft", {
                    time: zV(rK.expiresAt)
                  })
                })]
              }), (0, aw.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, aw.jsx)(IV, {
                  amount: rK.pricePerItem
                }), (0, aw.jsx)("small", {
                  children: wK("smpShop:each")
                })]
              }), (0, aw.jsx)(kK.R, {
                loading: XK(AK, VK),
                onClick: () => {
                  iK.act(AK)
                },
                children: wK("smpShop:cancel")
              })]
            }, AK)
          }))
        }) : (0, aw.jsx)(NV, {
          title: wK("smpShop:noActiveListings"),
          children: wK("smpShop:noActiveListingsHint")
        })]
      })
    }

    function hr(KK) {
      let {
        done: wK,
        of: iK
      } = KK;
      return (0, aw.jsx)("span", {
        className: "SmpProgress",
        children: (0, aw.jsx)("i", {
          style: {
            width: `${Math.min(100,wK/Math.max(1,iK)*100)}%`
          }
        })
      })
    }

    function Nr(KK) {
      var wK, iK, pK;
      let {
        entry: aK,
        choice: AK,
        onChoose: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), rK = nV(), {
        key: WK,
        item: UK,
        meta: vK
      } = aK, sK = "dropdown" === (null === (wK = UK.userInput) || void 0 === wK ? void 0 : wK.type) ? UK.userInput.dropdownOptions : [], jK = !0 === vK.processing, tK = null !== vK.creator && (vK.owned > 0 || jK), RK = tK && vK.owned > 0 ? SV(sK) : [], cK = null === AK ? 0 : null !== (iK = null === (pK = RK.find((KK => KK.label === AK))) || void 0 === pK ? void 0 : pK.quantity) && void 0 !== iK ? iK : 0;
      return (0, aw.jsxs)(LV, {
        className: "SmpRow SmpOrderRow",
        children: [(0, aw.jsx)(qV, {
          item: vK.item
        }), (0, aw.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, aw.jsx)("b", {
            children: (0, aw.jsx)(QV.b, {
              text: UK.customTitle
            })
          }), (0, aw.jsxs)("small", {
            children: [(0, aw.jsx)(IV, {
              amount: vK.pricePerItem
            }), " ", VK("smpShop:each"), " \xb7", " ", null === vK.creator ? VK("smpShop:you") : (0, aw.jsx)(QV.b, {
              text: [{
                entityName: vK.creator
              }]
            })]
          }), (0, aw.jsx)(hr, {
            done: vK.delivered,
            of: vK.wanted
          })]
        }), tK ? (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(CV, {
            options: RK.map((KK => {
              let {
                label: wK,
                quantity: iK,
                isAll: pK
              } = KK;
              return {
                value: wK,
                label: pK ? VK("smpShop:max", {
                  count: iK
                }) : String(iK)
              }
            })),
            value: AK,
            onChange: XK,
            ariaLabel: VK("smpShop:quantity")
          }), (0, aw.jsxs)(kK.q, {
            loading: rK.isPending(WK) || jK,
            disabled: null === AK,
            onClick: () => {
              rK.act(WK, AK)
            },
            children: [VK("smpShop:deliver"), " ", (0, aw.jsx)(IV, {
              amount: cK * vK.pricePerItem
            })]
          })]
        }) : (0, aw.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === vK.creator ? VK("smpShop:yourOrder") : VK("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function br() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), iK = nV(), aK = null === (KK = iK.shopInfo[iK.categoryKey]) || void 0 === KK ? void 0 : KK.items, AK = ZV(aK, "search"), XK = ZV(aK, "creator"), VK = FV(aK, "order"), rK = ZV(aK, "empty"), WK = ir(AK, VK.length > 0 || null !== rK), [UK, vK] = (0, pK.useState)(!1), [sK, jK] = (0, pK.useState)({});
      return (0, aw.jsx)(Xr, {
        browser: WK,
        recentLabel: wK("smpShop:recentOrders"),
        action: (0, aw.jsx)(kK.q, {
          onClick: () => {
            vK((KK => !KK))
          },
          children: wK("smpShop:createOrder")
        }),
        above: UK && (0, aw.jsx)(jr, {
          mode: "order",
          creator: XK,
          catalogue: WK.catalogue,
          names: WK.names,
          searching: WK.loading,
          prices: [],
          onPickItem: WK.searchFor,
          onClose: () => {
            vK(!1)
          }
        }),
        onBack: () => {
          vK(!1)
        },
        summary: VK.length > 0 && wK(1 === VK.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: VK.length,
          price: PV(Vr(VK, "max"))
        }),
        list: WK.loading ? (0, aw.jsx)(hV, {}) : VK.length > 0 ? (0, aw.jsx)(BV.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: xV,
          observerUpdateDeps: [VK.length],
          children: VK.map((KK => (0, aw.jsx)(Nr, {
            entry: KK,
            choice: EV(KK.item, sK[KK.key]),
            onChoose: wK => {
              jK({
                ...sK,
                [KK.key]: wK
              })
            }
          }, KK.key)))
        }) : rK ? (0, aw.jsx)(bV, {
          entry: rK
        }) : (0, aw.jsx)(hV, {
          count: 3
        })
      })
    }

    function Cr() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), iK = nV(), pK = FV(null === (KK = iK.shopInfo[iK.categoryKey]) || void 0 === KK ? void 0 : KK.items, "myOrder");
      return 0 === pK.length ? (0, aw.jsx)("div", {
        className: "SmpScreen",
        children: (0, aw.jsx)(NV, {
          title: wK("smpShop:noOrders"),
          children: wK("smpShop:noOrdersHint")
        })
      }) : (0, aw.jsx)("div", {
        className: "SmpScreen",
        children: (0, aw.jsx)("div", {
          className: "SmpList",
          children: pK.map((KK => {
            let {
              key: pK,
              item: aK,
              meta: AK
            } = KK;
            const XK = iK.isPending(pK) || !1 === aK.canBuy;
            return (0, aw.jsxs)(LV, {
              className: "SmpRow",
              children: [(0, aw.jsx)(qV, {
                item: AK.item,
                amount: AK.collectable
              }), (0, aw.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, aw.jsx)("b", {
                  children: (0, aw.jsx)(QV.b, {
                    text: aK.customTitle
                  })
                }), (0, aw.jsxs)("small", {
                  children: [(0, aw.jsx)(IV, {
                    amount: AK.pricePerItem
                  }), " ", wK("smpShop:each"), AK.collectable > 0 && ` \xb7 ${wK("smpShop:readyCount",{count:AK.collectable})}`]
                }), (0, aw.jsx)(hr, {
                  done: AK.delivered,
                  of: AK.wanted
                })]
              }), AK.collectable > 0 ? (0, aw.jsx)(kK.k, {
                loading: XK,
                onClick: () => {
                  iK.act(pK)
                },
                children: wK("smpShop:collectCount", {
                  count: AK.collectable
                })
              }) : (0, aw.jsx)(kK.R, {
                loading: XK,
                onClick: () => {
                  iK.act(pK)
                },
                children: wK("smpShop:cancel")
              })]
            }, pK)
          }))
        })
      })
    }
    const Dr = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Jr = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Mr(KK, wK) {
      let iK = !1;
      const pK = {};
      for (const aK in KK) wK(aK, KK[aK]) ? pK[aK] = KK[aK] : iK = !0;
      return iK ? pK : KK
    }

    function Or(KK) {
      var wK, iK, aK, AK;
      const {
        show: XK,
        shopInfo: VK,
        selectedCategoryKey: rK
      } = KK, {
        t: WK
      } = (0, QK.C)(), UK = null !== rK && void 0 !== rK ? rK : "", vK = oV(VK, UK), sK = null === (wK = VK[UK]) || void 0 === wK ? void 0 : wK.items, jK = null !== vK, [tK, RK] = (0, pK.useState)({}), [cK, PK] = (0, pK.useState)([]), [uK, YK] = (0, pK.useState)(!1), [qK, gK] = (0, pK.useState)(null), [, IK] = (0, pK.useState)(0), LK = (0, pK.useRef)(0), HK = (0, pK.useRef)({}), hK = (0, pK.useRef)({
        items: sK,
        pending: tK,
        shopInfo: VK,
        active: jK,
        show: XK,
        canAfford: KK.canAfford,
        buy: KK.buy
      });
      hK.current = {
        items: sK,
        pending: tK,
        shopInfo: VK,
        active: jK,
        show: XK,
        canAfford: KK.canAfford,
        buy: KK.buy
      };
      const NK = (0, pK.useCallback)((KK => {
        LK.current++;
        const wK = LK.current;
        PK((iK => [{
          id: wK,
          text: KK
        }, ...iK].slice(0, 8))), gK(wK)
      }), []);
      (0, pK.useEffect)((() => {
        if (null === qK) return;
        const KK = setTimeout((() => {
          gK(null)
        }), RV.e);
        return () => {
          clearTimeout(KK)
        }
      }), [qK]), (0, pK.useEffect)((() => {
        const wK = KK.message;
        if (!wK) return;
        const {
          shopInfo: iK,
          active: pK,
          items: aK
        } = hK.current, AK = null !== wK.categoryKey ? null !== oV(iK, wK.categoryKey) : pK;
        (AK || pK) && NK(wK.text), AK && RK((KK => Mr(KK, (KK => {
          var wK, iK;
          return !Dr.has(null === aK || void 0 === aK || null === (wK = aK[KK]) || void 0 === wK || null === (iK = wK.smp) || void 0 === iK ? void 0 : iK.kind)
        }))))
      }), [KK.message, NK]), (0, pK.useEffect)((() => {
        RK((KK => Mr(KK, ((KK, wK) => kV(null === sK || void 0 === sK ? void 0 : sK[KK]) === wK.snapshot))))
      }), [VK, sK]);
      const bK = Object.keys(tK).length > 0;
      (0, pK.useEffect)((() => {
        if (!bK) return;
        const KK = setInterval((() => {
          const {
            pending: KK,
            items: wK,
            show: iK
          } = hK.current;
          if (!iK) return;
          IK((KK => KK + 1));
          const pK = Date.now(),
            aK = Object.keys(KK).filter((iK => pK - KK[iK].at >= 12e3 && kV(null === wK || void 0 === wK ? void 0 : wK[iK]) === KK[iK].snapshot));
          if (0 === aK.length) return;
          const AK = aK.some((iK => {
            var pK, aK;
            return "search" !== (null === wK || void 0 === wK || null === (pK = wK[iK]) || void 0 === pK || null === (aK = pK.smp) || void 0 === aK ? void 0 : aK.kind) || KK[iK].resend
          }));
          for (const XK of aK) HK.current[XK] = pK;
          RK((KK => Mr(KK, (KK => !aK.includes(KK))))), AK && NK(WK("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(KK)
        }
      }), [bK]), (0, pK.useEffect)((() => {
        RK({})
      }), [UK]), (0, pK.useEffect)((() => {
        XK || YK(!1)
      }), [XK]);
      const CK = (0, pK.useCallback)((function(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: pK,
            pending: aK,
            canAfford: AK,
            buy: XK
          } = hK.current, VK = null === pK || void 0 === pK ? void 0 : pK[KK];
          if (!VK || KK in aK || !1 === VK.canBuy) return !1;
          if (!AK(VK, (0, BX.b)(VK, wK))) return !1;
          XK(KK, VK, wK);
          const rK = {
            snapshot: kV(VK),
            at: Date.now(),
            resend: iK
          };
          return hK.current.pending = {
            ...hK.current.pending,
            [KK]: rK
          }, RK((wK => ({
            ...wK,
            [KK]: rK
          }))), !0
        }), []),
        DK = (0, pK.useMemo)((() => ({
          shopInfo: VK,
          categoryKey: UK,
          canAfford: KK.canAfford,
          isPending: KK => KK in tK,
          gaveUpAt: KK => {
            var wK;
            return null !== (wK = HK.current[KK]) && void 0 !== wK ? wK : 0
          },
          act: CK,
          notify: NK
        })), [VK, UK, KK.canAfford, tK, CK, NK]),
        JK = Math.min(...Object.values(tK).map((KK => KK.at))),
        MK = bK && Date.now() - JK > 1500,
        OK = cK.length > 1,
        dK = null !== (iK = null === (aK = VK[UK]) || void 0 === aK ? void 0 : aK.customTitle) && void 0 !== iK ? iK : UK,
        fK = null === (AK = VK[UK]) || void 0 === AK ? void 0 : AK.description;
      let eK = null;
      return "market" === vK ? eK = (0, aw.jsx)(tr, {}) : "sell" === vK ? eK = (0, aw.jsx)(Pr, {}) : "collect" === vK ? eK = (0, aw.jsx)(Hr, {}) : "orders" === vK ? eK = (0, aw.jsx)(br, {}) : "myOrders" === vK && (eK = (0, aw.jsx)(Cr, {})), (0, aw.jsx)(lV.Provider, {
        value: DK,
        children: (0, aw.jsx)("div", {
          className: "SmpShopHost",
          hidden: !jK,
          children: (0, aw.jsxs)("div", {
            className: "SmpShop",
            children: [(0, aw.jsx)("header", {
              className: "SmpHeader",
              children: (0, aw.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, aw.jsxs)("h2", {
                  children: [vK && (0, aw.jsx)(lK.b, {
                    name: Jr[vK]
                  }), WK(dK)]
                }), fK && (0, aw.jsx)("p", {
                  children: (0, aw.jsx)(QV.b, {
                    text: fK
                  })
                })]
              })
            }), (0, aw.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: XK && eK
            }), (0, aw.jsxs)("button", {
              type: "button",
              className: ji()("SmpStatus", {
                SmpStatusWaiting: bK,
                SmpStatusFresh: !bK && null !== qK,
                SmpStatusHasHistory: OK
              }),
              "aria-live": "polite",
              "aria-expanded": OK ? uK : void 0,
              onClick: () => {
                OK && YK((KK => !KK))
              },
              children: [bK ? (0, aw.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, aw.jsx)(DV, {}), WK(MK ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : cK[0] ? (0, aw.jsx)("span", {
                className: "SmpStatusText",
                children: (0, aw.jsx)(QV.b, {
                  text: cK[0].text
                })
              }, cK[0].id) : (0, aw.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: WK("smpShop:ready")
              }), OK && (0, aw.jsx)("small", {
                children: WK("smpShop:recentMessages", {
                  count: cK.length
                })
              })]
            }), uK && OK && (0, aw.jsx)(Ri.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: cK.map((KK => (0, aw.jsx)("div", {
                children: (0, aw.jsx)(QV.b, {
                  text: KK.text
                })
              }, KK.id)))
            })]
          })
        })
      })
    }
    var dr = iK(2765),
      fr = iK(10737);
    const er = "\x1floadout";

    function or(KK) {
      const wK = [];
      for (const iK in KK) {
        const pK = KK[iK].loadout;
        pK && wK.push({
          categoryKey: iK,
          config: pK
        })
      }
      return wK.sort(((KK, wK) => Fr(KK.config) - Fr(wK.config)))
    }

    function Fr(KK) {
      return "gun" === KK.slot ? 0 : KK.tier
    }

    function Zr(KK) {
      const wK = [];
      for (const iK of (0, RV.p)(KK)) KK[iK].loadout ? wK.includes(er) || wK.push(er) : wK.push(iK);
      return wK
    }

    function xr(KK, wK) {
      const iK = [];
      for (const pK in KK) {
        const aK = KK[pK].loadout;
        (null === aK || void 0 === aK ? void 0 : aK.kind) === wK && iK.push({
          key: pK,
          item: KK[pK],
          meta: aK
        })
      }
      return iK.sort(((KK, wK) => {
        const iK = zr(KK.meta) - zr(wK.meta);
        return 0 !== iK ? iK : KK.meta.free !== wK.meta.free ? KK.meta.free ? -1 : 1 : KK.key.localeCompare(wK.key)
      }))
    }
    const yr = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function zr(KK) {
      return "gun" === KK.kind ? yr.indexOf(KK.gunClass) : 0
    }
    const Sr = ["damage", "fireRate", "accuracy"];

    function mr(KK, wK) {
      var iK, pK, aK;
      const AK = fr.b[KK];
      if (!AK) return null;
      const XK = {
        ...AK,
        ...wK
      };
      return {
        damage: XK.damage * (null !== (iK = XK.shotPelletCount) && void 0 !== iK ? iK : 1),
        fireRate: Tr(XK.fireRate, null !== (pK = XK.burstCount) && void 0 !== pK ? pK : 1, null !== (aK = XK.burstDelay) && void 0 !== aK ? aK : 0),
        accuracy: -(XK.altInaccuracyStanding + XK.altInaccuracyFromShot),
        clipSize: XK.clipSize
      }
    }

    function Tr(KK, wK, iK) {
      return 6e4 * wK / (6e4 / KK + (wK - 1) * iK)
    }

    function Gr(KK, wK, iK, pK) {
      if ("accuracy" !== KK) return iK <= 0 ? 1 : wK / iK;
      const aK = Math.sqrt(-pK) - Math.sqrt(-iK);
      return aK <= 0 ? 1 : 1 - (Math.sqrt(-wK) - Math.sqrt(-iK)) / aK * .94
    }

    function Er(KK) {
      let {
        iconName: wK
      } = KK;
      return WK.gameBridge.lookup("isItemName", wK) ? (0, aw.jsx)(pV.e, {
        itemName: wK,
        amount: 1
      }) : (0, aw.jsx)(lK.b, {
        name: wK,
        className: "2x"
      })
    }

    function kr(KK) {
      let {
        currency: wK,
        className: iK,
        iconRef: pK
      } = KK;
      return (0, aw.jsx)("span", {
        ref: pK,
        className: iK,
        style: {
          color: wK.iconColour
        },
        children: (0, aw.jsx)(Er, {
          iconName: wK.icon
        })
      })
    }
    const lr = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function nr(KK) {
      let {
        entry: wK,
        stats: iK,
        bars: pK,
        compared: aK,
        buy: AK,
        canAfford: XK,
        currency: VK
      } = KK;
      const {
        t: rK
      } = (0, QK.C)(), {
        meta: WK
      } = wK;
      return (0, aw.jsxs)("div", {
        className: ji()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: WK.equipped,
          LoadoutCardLocked: !WK.unlocked
        }),
        children: [!WK.unlocked && (0, aw.jsx)(lK.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, aw.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, aw.jsx)(pV.e, {
            itemName: WK.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, aw.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, aw.jsx)("b", {
            children: wK.key
          }), (0, aw.jsxs)("small", {
            children: [rK(lr[WK.gunClass]), iK && (0, aw.jsxs)(aw.Fragment, {
              children: [" \xb7 ", rK("loadoutShop:rounds", {
                count: iK.clipSize
              })]
            })]
          })]
        }), iK && pK && (0, aw.jsx)("div", {
          className: "LoadoutStats",
          children: Sr.map((KK => {
            const wK = aK ? function(KK, wK) {
              const iK = Math.max(Math.abs(KK), Math.abs(wK), 1);
              return Math.abs(KK - wK) / iK < .05 ? null : KK > wK ? "better" : "worse"
            }(iK[KK], aK[KK]) : null;
            return (0, aw.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, aw.jsx)("span", {
                children: rK(`loadoutShop:${KK}`)
              }), (0, aw.jsx)("div", {
                className: "LoadoutBar",
                children: (0, aw.jsx)("i", {
                  className: ji()({
                    LoadoutBarBetter: "better" === wK,
                    LoadoutBarWorse: "worse" === wK
                  }),
                  style: {
                    width: 100 * pK[KK] + "%"
                  }
                })
              })]
            }, KK)
          }))
        }), (0, aw.jsx)(KQ, {
          entry: wK,
          buy: AK,
          canAfford: XK,
          currency: VK
        })]
      })
    }

    function Br(KK) {
      let {
        entry: wK,
        buy: iK,
        canAfford: pK,
        currency: aK
      } = KK;
      const {
        meta: AK
      } = wK;
      return (0, aw.jsxs)("div", {
        className: ji()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: AK.equipped,
          LoadoutCardLocked: !AK.unlocked
        }),
        children: [!AK.unlocked && (0, aw.jsx)(lK.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, aw.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, aw.jsx)(lK.b, {
            name: AK.icon
          })
        }), (0, aw.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, aw.jsx)("b", {
            children: wK.key
          }), (0, aw.jsx)("small", {
            children: AK.description
          })]
        }), (0, aw.jsx)(KQ, {
          entry: wK,
          buy: iK,
          canAfford: pK,
          currency: aK
        })]
      })
    }

    function KQ(KK) {
      let {
        entry: wK,
        buy: iK,
        canAfford: pK,
        currency: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), {
        meta: XK,
        item: VK
      } = wK, rK = () => {
        iK(wK.key, VK)
      };
      return (0, aw.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [XK.equipped && (0, aw.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, aw.jsx)(lK.b, {
            name: "check"
          }), AK("loadoutShop:equipped")]
        }), XK.unlocked && !XK.equipped && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("span", {
            className: "LoadoutCardState",
            children: XK.free ? AK("loadoutShop:free") : AK("loadoutShop:owned")
          }), (0, aw.jsx)(kK.f, {
            className: "LoadoutCardButton",
            disabled: !pK,
            onClick: rK,
            children: AK("loadoutShop:equip")
          })]
        }), !XK.unlocked && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsxs)("span", {
            className: ji()("LoadoutPrice", {
              LoadoutPriceShort: !pK
            }),
            children: [aK && (0, aw.jsx)(kr, {
              currency: aK,
              className: "LoadoutPriceIcon"
            }), VK.cost]
          }), (0, aw.jsx)(kK.k, {
            className: "LoadoutCardButton",
            disabled: !pK,
            onClick: rK,
            children: AK("loadoutShop:unlock")
          })]
        })]
      })
    }

    function wQ(KK) {
      let {
        shopInfo: wK,
        selectedCategoryKey: iK,
        selectCategory: aK,
        buy: AK,
        canAfford: XK,
        currencyAmounts: VK
      } = KK;
      const {
        t: rK
      } = (0, QK.C)(), WK = or(wK), {
        loadout: UK,
        items: vK
      } = wK[iK], sK = KK => XK(KK, (0, BX.b)(KK, null)), jK = {
        buy: (KK, wK) => {
          sK(wK) && AK(KK, wK)
        },
        affordable: sK,
        currencyAmounts: VK
      };
      return (0, aw.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, aw.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, aw.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, aw.jsx)("h2", {
              children: rK("loadoutShop:title")
            }), (0, aw.jsx)("p", {
              children: rK("loadoutShop:subtitle")
            })]
          }), (0, aw.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: WK.map((KK => {
              var AK, XK;
              const {
                config: rK
              } = KK;
              return (0, aw.jsxs)(pK.Fragment, {
                children: ["perk" === rK.slot && (0, aw.jsx)(pQ, {
                  points: rK.points,
                  reached: (null !== (AK = null === VK || void 0 === VK || null === (XK = VK[rK.pointsCurrency]) || void 0 === XK ? void 0 : XK.amount) && void 0 !== AK ? AK : 0) >= rK.points
                }), (0, aw.jsx)(aQ, {
                  slot: KK,
                  items: wK[KK.categoryKey].items,
                  selected: KK.categoryKey === iK,
                  onClick: () => {
                    aK(KK.categoryKey)
                  }
                })]
              }, KK.categoryKey)
            }))
          }), (0, aw.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === UK || void 0 === UK ? void 0 : UK.slot) && (0, aw.jsx)(XQ, {
              items: vK,
              ...jK
            }), "perk" === (null === UK || void 0 === UK ? void 0 : UK.slot) && (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)("p", {
                className: "LoadoutPickerNote",
                children: rK("loadoutShop:tierPicker", {
                  tier: UK.tier,
                  points: UK.points
                })
              }), (0, aw.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: xr(vK, "perk").map((KK => (0, aw.jsx)(Br, {
                  entry: KK,
                  buy: jK.buy,
                  canAfford: sK(KK.item),
                  currency: iQ(VK, KK.item)
                }, KK.key)))
              })]
            })]
          })]
        })
      })
    }

    function iQ(KK, wK) {
      return wK.currency ? null === KK || void 0 === KK ? void 0 : KK[wK.currency] : void 0
    }

    function pQ(KK) {
      let {
        points: wK,
        reached: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, aw.jsxs)("div", {
        className: ji()("LoadoutStep", {
          LoadoutStepReached: iK
        }),
        title: pK("loadoutShop:pointsTooltip", {
          points: wK
        }),
        children: [(0, aw.jsx)(lK.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, aw.jsxs)("span", {
          children: [iK && (0, aw.jsx)(lK.b, {
            name: "check"
          }), pK("loadoutShop:points", {
            points: wK
          })]
        })]
      })
    }

    function aQ(KK) {
      let {
        slot: wK,
        items: iK,
        selected: pK,
        onClick: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), {
        config: XK
      } = wK, VK = "gun" === XK.slot ? AQ(xr(iK, "gun")) : AQ(xr(iK, "perk")), rK = "gun" === XK.slot ? AK("loadoutShop:gun") : AK("loadoutShop:tier", {
        tier: XK.tier
      });
      return (0, aw.jsxs)("button", {
        type: "button",
        className: ji()("LoadoutSlot", {
          LoadoutSlotSelected: pK,
          LoadoutSlotEmpty: !VK
        }),
        "data-pad-tab": !0,
        "data-pad-selected": pK ? "true" : void 0,
        "aria-pressed": pK,
        onClick: aK,
        children: [(0, aw.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === VK || void 0 === VK ? void 0 : VK.meta.kind) && (0, aw.jsx)(pV.e, {
            itemName: VK.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === VK || void 0 === VK ? void 0 : VK.meta.kind) && (0, aw.jsx)(lK.b, {
            name: VK.meta.icon
          }), !VK && (0, aw.jsx)(lK.b, {
            name: "plus"
          })]
        }), (0, aw.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, aw.jsx)("small", {
            children: rK
          }), (0, aw.jsx)("b", {
            children: VK ? VK.key : AK("gun" === XK.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function AQ(KK) {
      var wK;
      return null !== (wK = KK.find((KK => KK.meta.equipped))) && void 0 !== wK ? wK : null
    }

    function XQ(KK) {
      let {
        items: wK,
        buy: iK,
        affordable: pK,
        currencyAmounts: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), XK = xr(wK, "gun"), VK = AQ(XK), rK = {};
      for (const {
          meta: QK
        }
        of XK) {
        const KK = dr.e.get(`${QK.gun}GunStats`),
          wK = mr(QK.gun, KK);
        wK && (rK[QK.gun] = wK)
      }
      const WK = function(KK) {
          const wK = {},
            iK = {};
          for (const aK of Sr) {
            wK[aK] = -1 / 0, iK[aK] = 1 / 0;
            for (const pK in KK) wK[aK] = Math.max(wK[aK], KK[pK][aK]), iK[aK] = Math.min(iK[aK], KK[pK][aK])
          }
          const pK = {};
          for (const aK in KK) {
            pK[aK] = {};
            for (const AK of Sr) pK[aK][AK] = Math.max(.06, Gr(AK, KK[aK][AK], wK[AK], iK[AK]))
          }
          return pK
        }(rK),
        UK = VK ? rK[VK.meta.gun] : void 0,
        [vK, sK] = AK("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, aw.jsxs)(aw.Fragment, {
        children: [VK && (0, aw.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [vK, (0, aw.jsx)("b", {
            className: "LoadoutGold",
            children: VK.key
          }), sK]
        }), (0, aw.jsx)("div", {
          className: "LoadoutGunGrid",
          children: XK.map((KK => (0, aw.jsx)(nr, {
            entry: KK,
            stats: rK[KK.meta.gun],
            bars: WK[KK.meta.gun],
            compared: KK.meta.equipped ? void 0 : UK,
            buy: iK,
            canAfford: pK(KK.item),
            currency: iQ(aK, KK.item)
          }, KK.key)))
        })]
      })
    }
    var VQ = iK(2477),
      rQ = iK(2328);
    const QQ = (0, pK.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var WQ = iK(6750),
      UQ = iK(39824);

    function vQ(KK, wK, iK) {
      const pK = KK.filter((KK => KK !== wK));
      return pK.splice(iK, 0, wK), pK
    }

    function sQ(KK, wK) {
      return KK.length === wK.length && KK.every(((KK, iK) => KK === wK[iK]))
    }
    var jQ = iK(39835);

    function tQ(KK) {
      let {
        count: wK,
        max: iK,
        canReset: aK,
        onReset: AK,
        onDone: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), [rK, WK] = (0, pK.useState)(!1);
      return (0, pK.useEffect)((() => {
        if (!rK) return;
        const KK = window.setTimeout((() => {
          WK(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(KK)
        }
      }), [rK]), (0, aw.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, aw.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: VK("bedwarsShop:editing")
        }), (0, aw.jsxs)(Ri.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: ji()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: wK >= iK
          }),
          title: VK("bedwarsShop:pinnedCount", {
            pinned: wK,
            max: iK
          }),
          children: [(0, aw.jsx)(lK.b, {
            name: "thumbs-up"
          }), wK, "/", iK]
        }), (0, aw.jsxs)(Ri.d, {
          level: 3,
          surface: "raised",
          interactive: aK,
          as: "button",
          type: "button",
          className: ji()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: rK
          }),
          disabled: !aK,
          "aria-label": VK("bedwarsShop:resetQuickBuy"),
          title: VK("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            rK ? (WK(!1), AK()) : WK(!0)
          },
          children: [(0, aw.jsx)(lK.b, {
            name: "rotate-left"
          }), rK && VK("bedwarsShop:resetConfirm")]
        }), (0, aw.jsxs)(Ri.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: XK,
          children: [(0, aw.jsx)(lK.b, {
            name: "check"
          }), VK("bedwarsShop:done")]
        })]
      })
    }
    var RQ = iK(39838),
      cQ = iK(1998);

    function PQ(KK) {
      let {
        item: wK,
        state: iK,
        currency: pK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)();
      if ((0, UQ.F)(iK)) {
        var AK;
        const KK = null === (AK = wK.bedwars) || void 0 === AK ? void 0 : AK.tiers,
          pK = void 0 !== KK && KK.owned >= KK.total;
        return (0, aw.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, aw.jsx)(lK.b, {
            name: "done" === iK ? "check" : "xmark"
          }), pK && aK("bedwarsShop:max"), !pK && wK.buyButtonText && (0, aw.jsx)(QV.b, {
            text: wK.buyButtonText
          })]
        })
      }
      return (0, aw.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [pK && (0, aw.jsx)(kr, {
          currency: pK,
          className: "BedwarsTilePriceIcon"
        }), (0, aw.jsx)("b", {
          children: (0, BX.b)(wK, null)
        }), "short" === iK && (0, aw.jsx)(lK.b, {
          name: "lock"
        })]
      })
    }

    function uQ(KK) {
      let {
        paid: wK,
        price: iK
      } = KK;
      return (0, aw.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, aw.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * wK / iK + "%"
          }
        }), (0, aw.jsxs)("b", {
          children: [wK, "/", iK]
        })]
      })
    }

    function YQ(KK) {
      var wK;
      let {
        item: iK
      } = KK;
      return (0, aw.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, aw.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [iK.image && (0, aw.jsx)(AV, {
            item: iK
          }), (null !== (wK = iK.amount) && void 0 !== wK ? wK : 0) > 1 && (0, aw.jsx)("b", {
            className: "BedwarsTileAmount",
            children: iK.amount
          })]
        })
      })
    }

    function qQ(KK) {
      var wK, iK, aK, AK, XK, VK;
      let {
        itemKey: rK,
        keyCode: WK,
        touch: UK,
        item: vK,
        state: sK,
        currency: jK,
        waiting: tK,
        actions: RK
      } = KK;
      const {
        t: cK
      } = (0, QK.C)(), PK = (0, pK.useRef)(null), uK = (0, pK.useRef)({
        itemKey: rK,
        state: sK,
        actions: RK
      });
      uK.current = {
        itemKey: rK,
        state: sK,
        actions: RK
      };
      const YK = (0, pK.useRef)(null),
        qK = (0, pK.useRef)(0),
        gK = (0, pK.useRef)(0),
        IK = (0, pK.useRef)(null),
        LK = (0, pK.useRef)(!1),
        HK = !0 === (null === (wK = vK.bedwars) || void 0 === wK ? void 0 : wK.stackable),
        hK = null === (iK = vK.bedwars) || void 0 === iK ? void 0 : iK.board,
        NK = () => {
          var KK, wK;
          window.clearTimeout(qK.current), window.clearInterval(gK.current), null === (KK = IK.current) || void 0 === KK || KK.abort(), IK.current = null, YK.current = null, null === (wK = PK.current) || void 0 === wK || wK.classList.remove("BedwarsTileHolding")
        };
      (0, pK.useEffect)((() => NK), []);
      const bK = (0, UQ.F)(sK);
      return (0, aw.jsxs)(Ri.d, {
        as: "button",
        level: 3,
        interactive: !bK,
        ref: PK,
        type: "button",
        className: ji()("BedwarsTile", `BedwarsTile-${sK}`),
        "data-key-code": null !== WK && void 0 !== WK ? WK : void 0,
        "aria-disabled": bK || void 0,
        "data-pad-repeat": null !== (aK = (0, sV.e)(vK)) && void 0 !== aK ? aK : void 0,
        "data-pad-repeat-wait": tK || void 0,
        onPointerDown: KK => {
          if (KK.button > 0 || (0, vV.q)(KK.nativeEvent)) return;
          NK(), LK.current = !1, YK.current = {
            x: KK.clientX,
            y: KK.clientY
          };
          const wK = "mouse" !== KK.pointerType;
          qK.current = window.setTimeout((() => {
            (KK => {
              const wK = PK.current;
              if (!YK.current || !wK) return;
              const iK = HK && "buy" === uK.current.state;
              if ((iK || KK) && (LK.current = !0, (0, uV.r)(), KK && uK.current.actions.showTip(uK.current.itemKey, wK), iK && uK.current.actions.attempt(uK.current.itemKey, wK, !1))) {
                wK.classList.add("BedwarsTileHolding");
                const KK = new AbortController;
                window.addEventListener("pointerdown", NK, {
                  capture: !0,
                  signal: KK.signal
                }), window.addEventListener("blur", NK, {
                  signal: KK.signal
                }), document.addEventListener("visibilitychange", NK, {
                  signal: KK.signal
                }), IK.current = KK;
                let iK = 0;
                gK.current = window.setInterval((() => {
                  (++iK > 16 || !uK.current.actions.attempt(uK.current.itemKey, wK, !0)) && NK()
                }), 250)
              }
            })(wK)
          }), 380)
        },
        onPointerMove: KK => {
          const wK = YK.current;
          !wK || LK.current || (0, cQ.d)(wK, KK) || window.clearTimeout(qK.current)
        },
        onPointerUp: NK,
        onPointerCancel: NK,
        onPointerLeave: KK => {
          NK(), "mouse" === KK.pointerType && RK.showTip(null, null)
        },
        onPointerEnter: KK => {
          "mouse" === KK.pointerType && PK.current && RK.showTip(rK, PK.current)
        },
        onContextMenu: KK => {
          KK.preventDefault()
        },
        onClick: KK => {
          const wK = LK.current && KK.detail > 0;
          KK.detail > 0 && (LK.current = !1), wK || PK.current && RK.attempt(rK, PK.current, !1)
        },
        children: [(WK || UK || vK.badge) && (0, aw.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [WK && (0, aw.jsx)(na.c, {
            keyCode: WK,
            padHidesKey: !0
          }), UK && (0, aw.jsx)(Ri.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: KK => {
              KK.stopPropagation()
            },
            onClick: KK => {
              KK.stopPropagation(), RK.showTip(rK, PK.current)
            },
            children: (0, aw.jsx)(lK.b, {
              name: "circle-info"
            })
          }), vK.badge && (0, aw.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, aw.jsx)(QV.b, {
              text: vK.badge.text
            })
          })]
        }), (null === (AK = vK.bedwars) || void 0 === AK ? void 0 : AK.tiers) && (0, aw.jsx)(RQ.e, {
          owned: vK.bedwars.tiers.owned,
          total: vK.bedwars.tiers.total
        }), (0, aw.jsx)(YQ, {
          item: vK
        }), (0, aw.jsxs)("span", {
          className: "BedwarsTileName",
          children: [hK && cK(`bedwarsShop:${hK}`), !hK && (0, aw.jsx)(QV.b, {
            text: null !== (XK = vK.customTitle) && void 0 !== XK ? XK : rK
          })]
        }), hK && (0, aw.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, aw.jsx)(QV.b, {
            text: vK.description
          })
        }), (null === (VK = vK.bedwars) || void 0 === VK ? void 0 : VK.chipIn) && (0, aw.jsx)(uQ, {
          paid: vK.bedwars.chipIn.paid,
          price: vK.bedwars.chipIn.price
        }), (0, aw.jsx)(PQ, {
          item: vK,
          state: sK,
          currency: jK
        })]
      })
    }

    function gQ(KK) {
      KK.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function IQ(KK) {
      var wK, iK;
      let {
        itemKey: pK,
        item: aK,
        className: AK,
        corner: XK,
        extra: VK,
        bar: rK,
        ...QK
      } = KK;
      return (0, aw.jsxs)(Ri.d, {
        as: "button",
        level: 3,
        type: "button",
        className: ji()("BedwarsTile", "BedwarsEditTile", AK),
        onContextMenu: KK => {
          KK.preventDefault()
        },
        ...QK,
        children: [(0, aw.jsx)("span", {
          className: "BedwarsTileCorner",
          children: XK
        }), VK, (null === (wK = aK.bedwars) || void 0 === wK ? void 0 : wK.tiers) && (0, aw.jsx)(RQ.e, {
          owned: aK.bedwars.tiers.owned,
          total: aK.bedwars.tiers.total
        }), (0, aw.jsx)(YQ, {
          item: aK
        }), (0, aw.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, aw.jsx)(QV.b, {
            text: null !== (iK = aK.customTitle) && void 0 !== iK ? iK : pK
          })
        }), rK]
      })
    }

    function LQ(KK) {
      let {
        shopInfo: wK,
        categoryKey: iK,
        editable: aK,
        draft: AK,
        setDraft: XK,
        touch: VK,
        tileStateOf: rK,
        currencyOf: WK,
        keyCodes: UK
      } = KK;
      const {
        t: vK
      } = (0, QK.C)(), sK = aK.maxPins, [jK, tK] = (0, pK.useState)(null), RK = null !== jK && AK.includes(jK) ? jK : null, cK = function(KK) {
        const [wK, iK] = (0, pK.useState)(null), aK = (0, pK.useRef)(null), AK = (0, pK.useRef)(null), XK = (0, pK.useRef)(!1), VK = (0, pK.useRef)(KK);
        return VK.current = KK, (0, pK.useEffect)((() => () => {
          var KK;
          null === (KK = AK.current) || void 0 === KK || KK.abort()
        }), []), {
          dragging: wK,
          ghostRef: aK,
          onPointerDown: (KK, wK) => {
            var pK;
            if (XK.current = !1, wK.button > 0 || (0, vV.q)(wK.nativeEvent)) return;
            null === (pK = AK.current) || void 0 === pK || pK.abort();
            const rK = new AbortController;
            AK.current = rK;
            const QK = {
                x: wK.clientX,
                y: wK.clientY
              },
              WK = wK.pointerId;
            let UK = !1;
            window.addEventListener("pointermove", (wK => {
              if (wK.pointerId !== WK || !UK && (0, cQ.d)(QK, wK)) return;
              UK || (UK = !0, (0, uV.r)(), iK({
                pin: KK,
                x: wK.clientX,
                y: wK.clientY
              }));
              const pK = aK.current;
              pK && (pK.style.left = `${wK.clientX}px`, pK.style.top = `${wK.clientY}px`), VK.current(KK, wK.clientX, wK.clientY)
            }), {
              signal: rK.signal
            });
            const vK = KK => {
              KK.pointerId === WK && (rK.abort(), UK && (XK.current = !0, iK(null)))
            };
            window.addEventListener("pointerup", vK, {
              signal: rK.signal
            }), window.addEventListener("pointercancel", vK, {
              signal: rK.signal
            })
          },
          endsDrag: () => {
            const KK = XK.current;
            return XK.current = !1, KK
          }
        }
      }(((KK, wK, iK) => {
        var pK;
        const aK = null === (pK = document.elementFromPoint(wK, iK)) || void 0 === pK ? void 0 : pK.closest("[data-qb-slot]"),
          VK = aK ? Math.min(Number(aK.dataset.qbSlot), AK.length - 1) : -1; - 1 !== VK && AK[VK] !== KK && XK(vQ(AK, KK, VK))
      })), PK = wK[iK].items;
      if (iK !== aK.categoryKey) return (0, aw.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, UQ.S)(PK).map((KK => {
          var wK;
          const iK = PK[KK],
            pK = null === (wK = iK.bedwars) || void 0 === wK ? void 0 : wK.pin,
            aK = void 0 !== pK && AK.includes(pK);
          return (0, aw.jsx)(IQ, {
            itemKey: KK,
            item: iK,
            className: ji()({
              BedwarsEditTilePinned: aK,
              BedwarsEditTileOff: void 0 === pK || !aK && AK.length >= sK
            }),
            "aria-disabled": void 0 === pK || void 0,
            "aria-pressed": aK,
            corner: null,
            bar: (0, aw.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, aw.jsx)(lK.b, {
                name: aK ? "check" : "plus"
              }), vK(aK ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: KK => {
              const wK = void 0 === pK ? null : function(KK, wK, iK) {
                return KK.includes(wK) ? KK.filter((KK => KK !== wK)) : KK.length < iK ? [...KK, wK] : null
              }(AK, pK, sK);
              wK ? XK(wK) : gQ(KK.currentTarget)
            }
          }, KK)
        }))
      });
      const uK = function(KK) {
          const wK = new Map;
          for (const {
              categoryKey: pK,
              tab: aK
            }
            of(0, UQ.m)(KK)) {
            if (null === aK || "quickBuy" === aK) continue;
            const AK = KK[pK].items;
            for (const KK in AK) {
              var iK;
              const aK = null === (iK = AK[KK].bedwars) || void 0 === iK ? void 0 : iK.pin;
              void 0 === aK || wK.has(aK) || wK.set(aK, {
                categoryKey: pK,
                itemKey: KK
              })
            }
          }
          return wK
        }(wK),
        YK = AK.flatMap((KK => {
          const iK = uK.get(KK);
          return iK ? [{
            pin: KK,
            ...iK,
            item: wK[iK.categoryKey].items[iK.itemKey]
          }] : []
        })),
        qK = function(KK) {
          return (0, UQ.S)(KK).filter((wK => {
            var iK;
            return void 0 === (null === (iK = KK[wK].bedwars) || void 0 === iK ? void 0 : iK.pin)
          }))
        }(PK),
        gK = Math.max(0, sK - YK.length),
        IK = cK.dragging && uK.get(cK.dragging.pin),
        LK = KK => {
          null !== RK && XK(vQ(AK, RK, Math.min(KK, AK.length - 1))), tK(null)
        };
      return (0, aw.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [YK.map(((KK, wK) => {
          var iK, pK;
          let {
            pin: aK,
            itemKey: QK,
            item: sK
          } = KK;
          const jK = VK ? null : null !== (iK = UK[wK]) && void 0 !== iK ? iK : null;
          return (0, aw.jsx)(IQ, {
            itemKey: QK,
            item: sK,
            className: ji()("BedwarsEditTileMovable", `BedwarsTile-${rK(sK)}`, {
              BedwarsEditTileSelected: RK === aK,
              BedwarsEditTileDragging: (null === (pK = cK.dragging) || void 0 === pK ? void 0 : pK.pin) === aK
            }),
            "data-qb-slot": wK,
            "data-pad-key": `quickBuy-${aK}`,
            "aria-pressed": RK === aK,
            corner: (0, aw.jsxs)(aw.Fragment, {
              children: [jK && (0, aw.jsx)(na.c, {
                keyCode: jK,
                padHidesKey: !0
              }), VK && (0, aw.jsx)(lK.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, aw.jsx)(Ri.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": vK("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: KK => {
                KK.stopPropagation()
              },
              onClick: KK => {
                KK.stopPropagation(), tK(null), XK(AK.filter((KK => KK !== aK)))
              },
              children: (0, aw.jsx)(lK.b, {
                name: "xmark"
              })
            }),
            bar: (0, aw.jsx)(PQ, {
              item: sK,
              state: rK(sK),
              currency: WK(sK)
            }),
            onPointerDown: KK => {
              cK.onPointerDown(aK, KK)
            },
            onClick: () => {
              cK.endsDrag() || (null === RK || RK === aK ? tK(RK === aK ? null : aK) : LK(wK))
            }
          }, aK)
        })), qK.map(((KK, wK) => {
          var iK;
          const pK = PK[KK],
            aK = VK ? null : null !== (iK = UK[YK.length + wK]) && void 0 !== iK ? iK : null;
          return (0, aw.jsx)(IQ, {
            itemKey: KK,
            item: pK,
            className: ji()("BedwarsEditTileLocked", `BedwarsTile-${rK(pK)}`),
            "data-qb-slot": YK.length + wK,
            title: vK("bedwarsShop:luckyLocked"),
            corner: (0, aw.jsxs)(aw.Fragment, {
              children: [aK && (0, aw.jsx)(na.c, {
                keyCode: aK,
                padHidesKey: !0
              }), pK.badge && (0, aw.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, aw.jsx)(QV.b, {
                  text: pK.badge.text
                })
              })]
            }),
            extra: (0, aw.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, aw.jsx)(lK.b, {
                name: "lock"
              })
            }),
            bar: (0, aw.jsx)(PQ, {
              item: pK,
              state: rK(pK),
              currency: WK(pK)
            }),
            onClick: KK => {
              null === RK ? gQ(KK.currentTarget) : LK(AK.length - 1)
            }
          }, KK)
        })), Array.from({
          length: gK
        }, ((KK, wK) => (0, aw.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": YK.length + qK.length + wK,
          children: (0, aw.jsx)(lK.b, {
            name: "plus"
          })
        }, wK))), cK.dragging && IK && (0, aw.jsx)("span", {
          ref: cK.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: cK.dragging.x,
            top: cK.dragging.y
          },
          children: (0, aw.jsx)(AV, {
            item: wK[IK.categoryKey].items[IK.itemKey]
          })
        })]
      })
    }
    var HQ = iK(2773);
    const hQ = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      NQ = new Map([
        [HQ.k, "shield-halved"],
        [HQ.n, "gavel"],
        [HQ.r, "hammer"]
      ]);

    function bQ(KK) {
      let {
        tabs: wK,
        labels: iK,
        named: pK,
        selectedCategoryKey: aK,
        selectCategory: AK,
        traderDot: XK,
        disabled: VK,
        editKey: rK,
        manageLobby: WK
      } = KK;
      const {
        t: UK
      } = (0, QK.C)();
      return (0, aw.jsxs)("nav", {
        className: ji()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: pK
        }),
        "data-pad-tabs": "2",
        children: [wK.map(((KK, wK) => {
          var rK;
          const {
            categoryKey: QK,
            tab: WK
          } = KK, UK = QK === aK, vK = iK[wK], sK = VK(KK);
          return (0, aw.jsxs)(Ri.d, {
            level: 3,
            surface: "raised",
            interactive: !sK,
            as: "button",
            type: "button",
            className: ji()("BedwarsShopTab", {
              BedwarsShopTabSelected: UK
            }),
            "aria-label": pK ? void 0 : vK,
            title: pK ? void 0 : vK,
            "aria-pressed": UK,
            disabled: sK,
            "data-pad-tab": !0,
            "data-pad-selected": UK ? "true" : void 0,
            "data-pad-default-focus": UK && (0, sV.i)(QK) || void 0,
            onClick: () => {
              AK(QK)
            },
            children: [(0, aw.jsx)(lK.b, {
              name: null === WK ? null !== (rK = NQ.get(QK)) && void 0 !== rK ? rK : "list" : hQ[WK]
            }), pK && (0, aw.jsx)("span", {
              className: "BedwarsShopTabName",
              children: vK
            }), (0, UQ.J)(WK) && !UK && XK && (0, aw.jsx)(VV.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, QK)
        })), rK && (0, aw.jsx)(Ri.d, {
          level: 3,
          surface: "raised",
          interactive: !rK.disabled,
          as: "button",
          type: "button",
          className: ji()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": rK.editing
          }),
          "aria-label": UK(rK.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: UK(rK.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": rK.editing,
          disabled: rK.disabled,
          onClick: rK.toggle,
          children: (0, aw.jsx)(lK.b, {
            name: rK.editing ? "check" : "pen"
          })
        }), WK && (0, aw.jsx)(Ri.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": UK("lobbyManageEntry:manageLobby"),
          title: UK("lobbyManageEntry:manageLobby"),
          onClick: WK,
          "data-pad-destructive": !0,
          children: (0, aw.jsx)(lK.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function CQ(KK) {
      var wK;
      const iK = function(KK) {
          var wK;
          const iK = (0, UQ.m)(KK).find((KK => {
              let {
                tab: wK
              } = KK;
              return "quickBuy" === wK
            })),
            pK = iK && (null === (wK = KK[iK.categoryKey].bedwars) || void 0 === wK ? void 0 : wK.quickBuy);
          return iK && pK ? {
            categoryKey: iK.categoryKey,
            ...pK
          } : null
        }(KK),
        [aK, AK] = (0, pK.useState)(null),
        XK = (0, pK.useRef)(aK);
      XK.current = aK;
      const VK = null === iK || void 0 === iK ? void 0 : iK.pins,
        rK = (0, pK.useRef)(VK);
      rK.current = VK;
      const [QK, UK] = (0, pK.useState)(null), vK = () => {
        var KK;
        const wK = XK.current;
        if (!wK) return null;
        const iK = null !== (KK = rK.current) && void 0 !== KK ? KK : wK.from;
        return sQ(wK.pins, wK.from) || sQ(wK.pins, iK) ? null : (WK.gameBridge.send("saveBedwarsQuickBuy", {
          pins: wK.pins
        }), iK)
      }, sK = () => {
        const KK = vK();
        KK && UK(KK), AK(null)
      }, jK = null !== iK;
      (0, pK.useEffect)((() => {
        !jK && XK.current && sK()
      }), [jK]), (0, pK.useEffect)((() => () => {
        vK()
      }), []);
      const tK = null !== QK && void 0 !== VK && sQ(VK, QK);
      return QK && !tK && UK(null), {
        editable: iK,
        saving: tK,
        draft: null !== (wK = null === aK || void 0 === aK ? void 0 : aK.pins) && void 0 !== wK ? wK : null,
        setDraft: KK => {
          AK((wK => wK && {
            from: wK.from,
            pins: KK
          }))
        },
        start: () => {
          iK && AK({
            from: iK.pins,
            pins: [...iK.pins]
          })
        },
        finish: sK
      }
    }

    function DQ(KK) {
      let {
        scrollerRef: wK
      } = KK;
      const iK = (0, pK.useRef)(null),
        aK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => {
        const KK = wK.current,
          pK = iK.current,
          AK = aK.current;
        if (!KK || !pK || !AK) return;
        const XK = () => {
          const wK = KK.clientHeight / Math.max(1, KK.scrollHeight);
          pK.classList.toggle("BedwarsShopScrollbarIdle", KK.scrollHeight - KK.clientHeight <= 1);
          const iK = Math.max(28, Math.round(pK.clientHeight * Math.min(1, wK))),
            aK = Math.max(1, KK.scrollHeight - KK.clientHeight);
          AK.style.height = `${iK}px`, AK.style.transform = `translateY(${Math.round((pK.clientHeight-iK)*KK.scrollTop/aK)}px)`
        };
        XK(), KK.addEventListener("scroll", XK, {
          passive: !0
        });
        const VK = new ResizeObserver(XK);
        return VK.observe(KK), KK.firstElementChild && VK.observe(KK.firstElementChild), () => {
          KK.removeEventListener("scroll", XK), VK.disconnect()
        }
      }), [wK]);
      return (0, aw.jsx)("div", {
        ref: iK,
        className: "BedwarsShopScrollbar",
        onPointerDown: KK => {
          const iK = wK.current,
            pK = aK.current;
          if (!iK || !pK || KK.target !== KK.currentTarget) return;
          const AK = KK.clientY < pK.getBoundingClientRect().top;
          iK.scrollBy({
            top: (AK ? -1 : 1) * iK.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, aw.jsx)(Ri.d, {
          level: 2,
          surface: "control",
          ref: aK,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: KK => {
            const pK = wK.current,
              AK = iK.current,
              XK = aK.current;
            if (!pK || !AK || !XK) return;
            KK.preventDefault(), KK.stopPropagation(), XK.setPointerCapture(KK.pointerId);
            const VK = KK.clientY,
              rK = pK.scrollTop,
              QK = (pK.scrollHeight - pK.clientHeight) / Math.max(1, AK.clientHeight - XK.offsetHeight),
              WK = KK => {
                pK.scrollTop = rK + (KK.clientY - VK) * QK
              },
              UK = () => {
                XK.removeEventListener("pointermove", WK), XK.removeEventListener("pointerup", UK), XK.removeEventListener("pointercancel", UK)
              };
            XK.addEventListener("pointermove", WK), XK.addEventListener("pointerup", UK), XK.addEventListener("pointercancel", UK)
          }
        })
      })
    }
    var JQ = iK(10827),
      MQ = iK(5460),
      OQ = iK(39840);

    function dQ(KK) {
      let {
        currencyAmounts: wK,
        fx: iK,
        onFxEnd: pK
      } = KK;
      return (0, aw.jsx)("div", {
        className: "BedwarsShopWallet",
        children: wK && fQ(Object.keys(wK)).map((KK => {
          const aK = wK[KK];
          return aK.hidden ? null : (0, aw.jsx)(eQ, {
            currency: KK,
            info: aK,
            fx: iK.filter((wK => wK.currency === KK)),
            onFxEnd: pK
          }, KK)
        }))
      })
    }

    function fQ(KK) {
      const wK = KK => {
        const wK = OQ.d.indexOf(KK);
        return -1 === wK ? OQ.d.length : wK
      };
      return [...KK].sort(((KK, iK) => wK(KK) - wK(iK)))
    }

    function eQ(KK) {
      var wK;
      let {
        currency: iK,
        info: aK,
        fx: AK,
        onFxEnd: XK
      } = KK;
      const VK = (0, pK.useRef)(null),
        rK = (0, pK.useRef)(null);
      (0, MQ.i)(iK, rK);
      const QK = (0, MQ.m)(iK, aK.amount),
        WK = null === (wK = AK.findLast((KK => null === KK.amount))) || void 0 === wK ? void 0 : wK.id;
      return (0, pK.useEffect)((() => {
        var KK;
        void 0 !== WK && (null === (KK = VK.current) || void 0 === KK || KK.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [WK]), (0, aw.jsxs)(Ri.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: VK,
        className: ji()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === QK
        }),
        title: iK,
        children: [(0, aw.jsx)(kr, {
          currency: aK,
          className: "BedwarsShopChipIcon",
          iconRef: rK
        }), (0, aw.jsx)("b", {
          children: (0, JQ.c)(QK, 4)
        }), AK.map((KK => (0, aw.jsx)("i", {
          className: null === KK.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            XK(KK.id)
          },
          children: null !== KK.amount && `-${KK.amount}`
        }, KK.id)))]
      })
    }
    const oQ = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const FQ = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let ZQ = !1;

    function xQ() {
      return !ZQ
    }
    const yQ = ["upgrades", "luckyUpgrades"],
      zQ = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function SQ(KK) {
      var wK, iK, aK;
      const {
        shopInfo: AK,
        selectedCategoryKey: XK,
        selectCategory: VK,
        canAfford: rK,
        currencyAmounts: WK,
        awaitingPurchase: UK,
        message: vK,
        renderCategoryRows: jK,
        manageLobby: tK
      } = KK, {
        t: RK
      } = (0, QK.C)(), {
        isTouchScreen: cK
      } = (0, sK.t)(["isTouchScreen"]), PK = !0 === (null === (wK = (0, jQ.c)()) || void 0 === wK ? void 0 : wK.goldDot), uK = (0, pK.useContext)(QQ), YK = (0, kp.l)(UQ.i), qK = (0, UQ.e)(AK, YK), gK = (0, UQ.N)(AK, qK), IK = (0, UQ.bb)(AK, qK, YK), LK = (0, pK.useRef)(null), HK = (0, pK.useRef)(null), hK = (0, pK.useRef)(null), NK = (0, pK.useRef)(0), [bK, CK] = (0, pK.useState)(null), [DK, JK] = (0, pK.useState)([]), [MK, OK] = (0, pK.useState)([]), dK = CQ(AK), fK = dK.draft, eK = (0, UQ.m)(AK), oK = (0, pK.useRef)(null), FK = eK.map((KK => {
        var wK;
        let {
          categoryKey: iK,
          tab: pK
        } = KK;
        return RK(null === pK ? null !== (wK = AK[iK].customTitle) && void 0 !== wK ? wK : iK : `bedwarsShop:${pK}`)
      })), ZK = [...FK, tK && "manageLobby", dK.editable && "editQuickBuy", fK && "editing"].join(), xK = function(KK, wK) {
        const [iK, aK] = (0, pK.useState)(""), [AK, XK] = (0, pK.useState)("measureIcons"), VK = (0, pK.useRef)(0), [rK, QK] = (0, pK.useState)(""), WK = `${iK}|${wK}`, UK = (0, pK.useRef)(null);
        return (0, pK.useLayoutEffect)((() => {
          const wK = KK.current;
          if (!wK) return;
          const iK = new ResizeObserver((() => {
            var KK, iK;
            const pK = wK.querySelector(oQ);
            aK(`${wK.offsetWidth}:${null!==(KK=null===pK||void 0===pK?void 0:pK.offsetWidth)&&void 0!==KK?KK:0}x${null!==(iK=null===pK||void 0===pK?void 0:pK.offsetHeight)&&void 0!==iK?iK:0}`)
          }));
          return iK.observe(wK), UK.current = iK, () => {
            iK.disconnect(), UK.current = null
          }
        }), [KK]), (0, pK.useLayoutEffect)((() => {
          var wK;
          const iK = UK.current,
            pK = null === (wK = KK.current) || void 0 === wK ? void 0 : wK.querySelector(oQ);
          if (iK && pK) return iK.observe(pK), () => {
            iK.unobserve(pK)
          }
        }), [KK, wK]), (0, pK.useLayoutEffect)((() => {
          XK("measureIcons")
        }), [iK, wK]), (0, pK.useLayoutEffect)((() => {
          const wK = KK.current;
          if (wK && 0 !== wK.offsetWidth)
            if ("measureIcons" === AK) VK.current = wK.offsetHeight, XK("measureNames");
            else if ("measureNames" === AK) {
            QK(WK);
            const KK = wK.querySelector(".BedwarsShopTabs"),
              iK = wK.getBoundingClientRect().right - parseFloat(getComputedStyle(wK).paddingRight),
              pK = wK.scrollWidth > wK.clientWidth + 1 || null !== KK && KK.getBoundingClientRect().right > iK + 1;
            XK(wK.offsetHeight > VK.current || pK ? "icons" : "names")
          }
        }), [AK, iK, KK, WK]), {
          named: "names" === AK || "measureNames" === AK,
          settled: ("names" === AK || "icons" === AK) && rK === WK
        }
      }(oK, ZK), yK = function(KK, wK, iK, aK, AK) {
        const [XK, VK] = (0, pK.useState)(""), [rK, QK] = (0, pK.useState)(!1);
        return (0, pK.useLayoutEffect)((() => {
          const wK = KK.current;
          if (!wK) return;
          const iK = new ResizeObserver((() => {
            VK(`${wK.offsetWidth}x${wK.offsetHeight}`)
          }));
          return iK.observe(wK), () => {
            iK.disconnect()
          }
        }), [KK]), (0, pK.useLayoutEffect)((() => {
          QK(!1)
        }), [XK, aK]), (0, pK.useLayoutEffect)((() => {
          const KK = wK.current,
            pK = iK.current;
          !rK && AK && KK && pK && KK.offsetHeight > 0 && pK.offsetHeight > KK.offsetHeight + 1 && QK(!0)
        }), [wK, iK, rK, AK, XK, aK]), rK
      }(LK, HK, hK, `${IK}|${ZK}`, xK.settled), zK = null === (iK = eK.find((KK => KK.categoryKey === XK))) || void 0 === iK ? void 0 : iK.tab, SK = (0, UQ.D)(null !== zK && void 0 !== zK ? zK : null), mK = AK[XK].items, TK = (0, UQ.o)(mK), GK = (0, UQ.S)(mK), EK = (0, UQ.Z)(AK, XK, YK), kK = KK => rK(KK, (0, BX.b)(KK, null)), lK = KK => KK.currency ? null === WK || void 0 === WK ? void 0 : WK[KK.currency] : void 0, nK = (0, pK.useRef)({
        props: KK,
        items: mK,
        selectedTab: zK
      });
      nK.current = {
        props: KK,
        items: mK,
        selectedTab: zK
      }, (0, pK.useEffect)((() => {
        var KK;
        null === (KK = HK.current) || void 0 === KK || KK.scrollTo({
          top: 0
        }), CK(null)
      }), [XK]), (0, WQ.e)((KK => !cK && zQ.includes(KK.code) && !KK.ctrlKey && !KK.altKey && !KK.metaKey && !(0, VQ.isTypingInInput)()), (KK => {
        if (KK.stopPropagation(), !KK.repeat) {
          var wK;
          const iK = null === (wK = HK.current) || void 0 === wK ? void 0 : wK.querySelector(`.BedwarsTile[data-key-code="${KK.code}"]`);
          (0, rQ.g)((() => {
            null === iK || void 0 === iK || iK.click()
          }))
        }
      }));
      const BK = KK => {
          JK((wK => [...wK, KK]))
        },
        Kw = {
          attempt: (KK, wK, iK) => {
            const {
              props: pK,
              items: aK,
              selectedTab: AK
            } = nK.current, XK = aK[KK];
            if (!XK) return !1;
            if (iK && pK.awaitingPurchase) return !0;
            const VK = (0, BX.b)(XK, null),
              rK = (0, UQ.V)(XK, pK.canAfford(XK, VK));
            if ("buy" !== rK) return wK.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === rK && XK.currency && BK({
              id: NK.current++,
              currency: XK.currency,
              amount: null
            }), !1;
            pK.buy(KK, XK), wK.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), XK.currency && VK > 0 && BK({
              id: NK.current++,
              currency: XK.currency,
              amount: VK
            });
            const QK = wK.querySelector(".BedwarsTileArtBox");
            if (QK && AK && !yQ.includes(AK)) {
              const KK = QK.getBoundingClientRect(),
                wK = {
                  id: NK.current++,
                  item: XK,
                  left: KK.left,
                  top: KK.top,
                  size: KK.width,
                  drop: window.innerHeight - KK.top
                };
              OK((KK => [...KK, wK]))
            }
            return !0
          },
          showTip: (KK, wK) => {
            if (null === KK || null === wK) return void CK(null);
            const iK = wK.getBoundingClientRect();
            CK({
              itemKey: KK,
              left: iK.left + iK.width / 2,
              top: iK.top,
              bottom: iK.bottom
            })
          }
        },
        ww = (KK, wK, iK) => {
          var pK;
          const aK = mK[wK];
          return (0, aw.jsx)(qQ, {
            itemKey: wK,
            keyCode: null !== (pK = zQ[iK]) && void 0 !== pK ? pK : null,
            touch: cK,
            item: aK,
            state: (0, UQ.V)(aK, kK(aK)),
            currency: lK(aK),
            waiting: UK,
            actions: Kw
          }, KK)
        },
        iw = dK.editable,
        pw = iw && {
          editing: null !== fK,
          disabled: dK.saving,
          toggle: () => {
            null === fK ? dK.start() : dK.finish(), VK(iw.categoryKey)
          }
        },
        Aw = bK ? mK[bK.itemKey] : void 0;
      ! function(KK, wK) {
        const iK = (0, pK.useRef)(KK);
        iK.current = KK, (0, pK.useEffect)((() => {
          const KK = () => {
            ZQ = iK.current, wK(null)
          };
          return window.addEventListener("pointerdown", KK, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", KK, {
              capture: !0
            }), ZQ = !1
          }
        }), [wK])
      }(void 0 !== Aw, CK);
      const Xw = {
        "--bwRows": gK,
        "--bwCols": qK.columns,
        "--bwTileMinW": `${qK.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, aw.jsxs)("div", {
        ref: LK,
        className: ji()("BedwarsShopHost", {
          BedwarsShopTouch: cK,
          BedwarsShopScrolls: yK,
          BedwarsShopFullTiles: qK.fullTiles
        }),
        style: Xw,
        children: [(0, aw.jsxs)(Ri.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: ji()("BedwarsShop", {
            BedwarsShopEditing: fK
          }),
          children: [(0, aw.jsxs)("header", {
            ref: oK,
            className: "BedwarsShopHead",
            children: [(0, aw.jsx)(bQ, {
              tabs: eK,
              labels: FK,
              named: xK.named,
              selectedCategoryKey: XK,
              selectCategory: VK,
              traderDot: PK,
              disabled: KK => {
                let {
                  categoryKey: wK,
                  tab: iK
                } = KK;
                return null !== fK && ! function(KK, wK) {
                  return "quickBuy" === KK || Object.values(wK).some((KK => {
                    var wK;
                    return void 0 !== (null === (wK = KK.bedwars) || void 0 === wK ? void 0 : wK.pin)
                  }))
                }(iK, AK[wK].items)
              },
              editKey: pw,
              manageLobby: tK
            }), fK && iw && pw && (0, aw.jsx)(tQ, {
              count: fK.length,
              max: iw.maxPins,
              canReset: !sQ(fK, iw.defaults),
              onReset: () => {
                dK.setDraft([...iw.defaults])
              },
              onDone: pw.toggle
            }), !fK && (0, aw.jsx)(dQ, {
              currencyAmounts: WK,
              fx: DK,
              onFxEnd: KK => {
                JK((wK => wK.filter((wK => wK.id !== KK))))
              }
            }), (0, aw.jsx)("div", {
              ref: uK,
              className: "BedwarsShopClose"
            })]
          }), (0, aw.jsxs)(Ri.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": IK
            },
            children: [(0, aw.jsx)("div", {
              ref: hK,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, aw.jsx)("div", {
              ref: HK,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                CK(null)
              },
              children: (0, aw.jsxs)("div", {
                className: ji()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, UQ.v)(mK)
                }),
                children: [SK && (0, aw.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: jK()
                }), TK.length > 0 && (0, aw.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": TK.length
                  },
                  children: TK.map(((KK, wK) => {
                    let {
                      stat: iK,
                      itemKey: pK
                    } = KK;
                    return ww(iK, pK, wK)
                  }))
                }), fK && iw && !SK && (0, aw.jsx)(LQ, {
                  shopInfo: AK,
                  categoryKey: XK,
                  editable: iw,
                  draft: fK,
                  setDraft: dK.setDraft,
                  touch: cK,
                  tileStateOf: KK => (0, UQ.V)(KK, kK(KK)),
                  currencyOf: lK,
                  keyCodes: zQ
                }, XK), !fK && !SK && (0, aw.jsx)("div", {
                  className: ji()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== EK
                  }),
                  style: null === EK ? void 0 : {
                    "--bwGridRows": EK
                  },
                  children: GK.map(((KK, wK) => ww(KK, KK, TK.length + wK)))
                })]
              })
            }), (0, aw.jsx)(DQ, {
              scrollerRef: HK
            })]
          }), vK]
        }), bK && Aw && (0, aw.jsxs)(Ri.d, {
          level: 3,
          surface: "page",
          className: ji()("BedwarsShopTip", {
            BedwarsShopTipBelow: bK.top < 120
          }),
          style: {
            "--bwTipX": `${bK.left}px`,
            top: bK.top < 120 ? bK.bottom : bK.top
          },
          children: [(0, aw.jsx)("b", {
            children: (0, aw.jsx)(QV.b, {
              text: null !== (aK = Aw.customTitle) && void 0 !== aK ? aK : bK.itemKey
            })
          }), (0, aw.jsx)(QV.b, {
            text: Aw.description
          })]
        }), MK.map((KK => (0, aw.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: KK.left,
            top: KK.top,
            width: KK.size,
            height: KK.size,
            "--bwDrop": `${KK.drop}px`
          },
          onAnimationEnd: () => {
            OK((wK => wK.filter((wK => wK.id !== KK.id))))
          },
          children: KK.item.image && (0, aw.jsx)(AV, {
            item: KK.item
          })
        }, KK.id)))]
      })
    }

    function mQ(KK) {
      let {
        currency: wK,
        info: iK,
        smaller: aK,
        show: AK
      } = KK;
      const XK = (0, pK.useRef)(null);
      (0, MQ.i)(wK, XK, AK);
      const VK = (0, MQ.m)(wK, iK.amount);
      return (0, aw.jsxs)("div", {
        className: ji()("ShopCurrencyDiv", {
          SmallText: aK
        }),
        children: [(0, aw.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, aw.jsx)("div", {
            ref: XK,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: iK.iconColour
            },
            children: (0, aw.jsx)(Er, {
              iconName: iK.icon
            })
          }), "\xa0", (0, JQ.c)(VK, 6)]
        }), void 0 !== iK.subtext && iK.subtext.length > 0 && (0, aw.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, aw.jsx)(QV.b, {
            text: iK.subtext
          })
        })]
      })
    }
    class TQ {
      constructor(KK) {
        this.info = KK
      }
      static fromShopInfo(KK) {
        const wK = {};
        for (const iK in KK) {
          const pK = !0 === KK[iK].redDot && !0 !== KK[iK].forceRemoveRedDot;
          wK[iK] = {
            redDot: pK,
            items: {}
          };
          for (const aK in KK[iK].items) {
            const pK = KK[iK].items[aK],
              AK = !0 === pK.redDot && !0 !== pK.forceRemoveRedDot;
            wK[iK].items[aK] = {
              redDot: AK
            }
          }
        }
        return new TQ(wK)
      }
      anyCategoryHasRedDots() {
        for (const KK in this.info)
          if (this.categoryHasRedDot(KK)) return !0;
        return !1
      }
      doesCategoryExist(KK) {
        return !(0, PK.K)(this.info[KK])
      }
      categoryHasRedDot(KK) {
        return !0 === this.info[KK].redDot
      }
      updateCategoryRedDot(KK, wK) {
        this.info[KK].redDot = wK
      }
      doesItemExist(KK, wK) {
        return this.doesCategoryExist(KK) && !(0, PK.K)(this.info[KK].items[wK])
      }
      itemHasRedDot(KK, wK) {
        return !0 === this.info[KK].items[wK].redDot
      }
      updateItemRedDot(KK, wK, iK) {
        this.info[KK].items[wK].redDot = iK
      }
      shallowCopy() {
        return new TQ(this.info)
      }
    }

    function GQ(KK, wK) {
      return `${KK}\x1f${wK}`
    }

    function EQ(KK, wK, iK) {
      const pK = TQ.fromShopInfo(KK);
      for (const VK in KK) {
        var aK;
        if (iK.doesCategoryExist(VK)) {
          (null === (aK = wK[VK]) || void 0 === aK ? void 0 : aK.redDot) === KK[VK].redDot && pK.updateCategoryRedDot(VK, iK.categoryHasRedDot(VK));
          for (const aK in KK[VK].items) {
            var AK, XK;
            iK.doesItemExist(VK, aK) && ((null === (AK = wK[VK]) || void 0 === AK || null === (XK = AK.items[aK]) || void 0 === XK ? void 0 : XK.redDot) === KK[VK].items[aK].redDot && pK.updateItemRedDot(VK, aK, iK.itemHasRedDot(VK, aK)))
          }
        }
      }
      return pK
    }

    function kQ(KK, wK, iK, pK, aK) {
      if (null !== wK && !pK) return wK;
      if (null === iK || !KK[iK] || aK && !pK) {
        const wK = (0, UQ.r)(KK);
        return wK.length > 0 ? wK[0] : null
      }
      return iK
    }

    function lQ(KK, wK, iK) {
      if ((0, PK.K)(KK) || 0 === Object.keys(KK).length) return {
        shopInfo: {},
        redDotInfo: TQ.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: pK,
        autoSelectCategory: aK
      } = function(KK) {
        const wK = uK.siteUsedData[uK.siteUsed].adConfig.showRewardedAds,
          iK = {};
        let pK = null;
        for (const aK in KK) {
          const AK = KK[aK],
            XK = {};
          let VK = !1;
          for (const KK in AK.items) {
            const iK = AK.items[KK];
            (0, BX.g)(iK, wK) && (XK[KK] = iK, VK = !0)
          }
          VK && (iK[aK] = {
            ...AK,
            items: XK
          }, !0 === AK.autoSelectCategory && (pK = aK))
        }
        return {
          shopInfo: iK,
          autoSelectCategory: pK
        }
      }(KK);
      return {
        shopInfo: pK,
        redDotInfo: EQ(pK, wK.shopInfo, wK.redDotInfo),
        selectedCategoryKey: kQ(pK, aK, wK.selectedCategoryKey, iK, (0, UQ.z)(pK) && !(0, UQ.z)(wK.shopInfo))
      }
    }

    function nQ(KK, wK, iK, pK, aK) {
      const AK = {},
        XK = (KK, wK, XK, VK) => {
          var rK, QK;
          const WK = GQ(KK, wK),
            UK = null !== (rK = iK[WK]) && void 0 !== rK ? rK : iK[wK];
          if (null !== (QK = VK.userInput) && void 0 !== QK && QK.type) switch (VK.userInput.type) {
            case "dropdown": {
              var vK;
              const KK = !UK || !VK.userInput.dropdownOptions.some((KK => (0, BX.c)(KK) === UK)),
                wK = VK.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === XK || void 0 === XK || null === (vK = XK.userInput) || void 0 === vK ? void 0 : vK.type) || JSON.stringify(XK.userInput.dropdownOptions) !== JSON.stringify(VK.userInput.dropdownOptions)),
                iK = VK.userInput,
                pK = !(0, PK.K)(iK.initialValue) && iK.dropdownOptions.some((KK => (0, BX.c)(KK) === iK.initialValue));
              var sK;
              if (KK || wK)
                if (pK) AK[WK] = null !== (sK = VK.userInput.initialValue) && void 0 !== sK ? sK : null;
                else VK.userInput.dropdownOptions.length > 0 ? AK[WK] = (0, BX.c)(VK.userInput.dropdownOptions[0]) : AK[WK] = null;
              else AK[WK] = UK;
              return
            }
            case "text":
            case "number":
              var jK, tK, RK;
              if ((null === XK || void 0 === XK ? void 0 : XK.userInput) !== VK.userInput) AK[WK] = null !== (jK = null !== (tK = VK.userInput.initialValue) && void 0 !== tK ? tK : UK) && void 0 !== jK ? jK : "";
              else AK[WK] = null !== (RK = null !== UK && void 0 !== UK ? UK : VK.userInput.initialValue) && void 0 !== RK ? RK : "";
              return;
            case "color":
              var cK, uK, YK;
              if ((null === XK || void 0 === XK ? void 0 : XK.userInput) !== VK.userInput) AK[WK] = null !== (cK = null !== (uK = VK.userInput.initialValue) && void 0 !== uK ? uK : UK) && void 0 !== cK ? cK : "#000000";
              else AK[WK] = null !== (YK = null !== UK && void 0 !== UK ? UK : VK.userInput.initialValue) && void 0 !== YK ? YK : "#000000";
              return;
            case "player": {
              const KK = (0, BX.e)(pK, aK, VK.userInput);
              return void(UK && KK.includes(UK) ? AK[WK] = UK : AK[WK] = KK.length > 0 ? KK[0] : null)
            }
          }
        };
      for (const rK in KK)
        for (const iK in KK[rK].items) {
          var VK;
          const pK = KK[rK].items[iK];
          XK(rK, iK, null === (VK = wK[rK]) || void 0 === VK ? void 0 : VK.items[iK], pK)
        }
      return AK
    }
    var BQ = iK(896);
    const KW = (0, pK.memo)((function(KK) {
      let {
        show: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), aK = (0, vp.h)("players", aW), AK = (0, vp.h)("players", AW), XK = (0, jV.b)(), [rK, UK] = (0, pK.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: TQ.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), vK = (0, pK.useRef)(""), sK = (0, pK.useRef)(null), tK = (0, pK.useRef)(0), PK = (0, pK.useRef)(void 0), uK = (0, pK.useRef)(null), YK = (0, pK.useRef)(rK), qK = (0, pK.useRef)(null), gK = (0, pK.useRef)(!1), IK = rK.redDotInfo.anyCategoryHasRedDots(), [LK, HK] = (0, pK.useState)(null), hK = (0, pK.useRef)(!1);
      let NK = !1,
        bK = 0,
        CK = 0;
      if (rK.currencyAmounts) {
        for (const KK in rK.currencyAmounts) {
          var DK;
          const wK = rK.currencyAmounts[KK];
          wK.hidden || (bK++, (null === (DK = wK.subtext) || void 0 === DK ? void 0 : DK.length) > 0 && CK++)
        }
        NK = bK + CK > 4
      }(0, pK.useEffect)((() => {
        Tp.m.OU("showShopIconRedDot", IK, !0)
      }), [IK]), (0, pK.useEffect)((() => {
        WK.gameBridge.send("setShopOpen", wK), wK || (clearTimeout(PK.current), UK((KK => KK.awaitingPurchase ? {
          ...KK,
          awaitingPurchase: !1
        } : KK)))
      }), [wK]), (0, pK.useEffect)((() => () => {
        WK.gameBridge.send("setShopOpen", !1), clearTimeout(PK.current)
      }), []), (0, pK.useEffect)((() => {
        var KK;
        YK.current = rK, (0, jQ.b)((null !== (KK = qK.current) && void 0 !== KK ? KK : rK).shopInfo, rK.currencyAmounts)
      }), [rK]), (0, pK.useEffect)((() => {
        if (null === LK) return;
        return (0, vV.e)("pointerdown", (KK => {
          const wK = KK.target;
          null !== wK && void 0 !== wK && wK.closest(".ShopItem") || HK(null)
        }))
      }), [LK]);
      const JK = KK => {
          UK((wK => ({
            ...wK,
            ...KK
          })))
        },
        MK = KK => {
          var wK;
          clearTimeout(null === (wK = rK.onBoughtInfo) || void 0 === wK ? void 0 : wK.timeout);
          const iK = setTimeout((() => {
            JK({
              onBoughtInfo: null
            })
          }), RV.e);
          vK.current = KK, JK({
            onBoughtInfo: {
              text: KK,
              timeout: iK,
              categoryKey: sK.current
            }
          })
        },
        OK = KK => {
          const wK = lQ(KK, rK, !0);
          return (0 === Object.keys(wK.shopInfo).length || gK.current && !(0, UQ.z)(wK.shopInfo)) && jK.h.closePage(cK.q.SHOP), {
            ...wK,
            userInputsPerItem: nQ(wK.shopInfo, rK.shopInfo, rK.userInputsPerItem, aK, AK)
          }
        },
        dK = () => {
          var KK;
          return null !== (KK = qK.current) && void 0 !== KK ? KK : rK
        },
        fK = KK => {
          const wK = dK(),
            iK = lQ(KK, wK, !1);
          qK.current = iK, oK(), (0, jQ.b)(iK.shopInfo, YK.current.currencyAmounts);
          const pK = iK.redDotInfo.anyCategoryHasRedDots();
          pK !== wK.redDotInfo.anyCategoryHasRedDots() && Tp.m.OU("showShopIconRedDot", pK, !0)
        },
        eK = () => {
          const KK = qK.current;
          null !== KK && (qK.current = null, UK((wK => {
            const iK = nQ(KK.shopInfo, wK.shopInfo, wK.userInputsPerItem, aK, AK);
            return {
              ...wK,
              ...KK,
              userInputsPerItem: iK
            }
          })))
        },
        {
          schedulePremount: oK,
          itemsToDraw: FK
        } = function(KK, wK) {
          const iK = (0, pK.useRef)(null),
            aK = (0, pK.useRef)(null),
            AK = (0, vp.h)("connectedGame", (KK => KK.gameNameWithVariation)),
            XK = (0, pK.useRef)(AK),
            VK = (0, pK.useRef)(0),
            [rK, QK] = (0, pK.useState)(null),
            WK = (0, pK.useRef)(null);
          var UK;
          XK.current !== AK && (XK.current = AK, VK.current++, iK.current = null, null === (UK = WK.current) || void 0 === UK || UK.call(WK), WK.current = null);
          const vK = rK === VK.current;
          return (0, pK.useEffect)((() => () => {
            var KK;
            null === (KK = WK.current) || void 0 === KK || KK.call(WK)
          }), []), (0, pK.useEffect)((() => {
            const wK = aK.current;
            if (KK || null === wK) return;
            (0, Qp.g)(wK), document.activeElement instanceof HTMLElement && wK.contains(document.activeElement) && document.activeElement.blur();
            const iK = wK.closest(".ShopItemsWrapper");
            null !== iK && (iK.scrollTop = 0)
          }), [KK]), (0, pK.useLayoutEffect)((() => {
            vK && wK()
          }), [vK]), {
            schedulePremount: () => {
              if (vK || null !== WK.current || !(0, BQ.d)()) return;
              const KK = VK.current;
              WK.current = (0, BQ.f)((() => {
                QK(KK)
              }))
            },
            itemsToDraw: (wK, AK) => {
              if (null !== iK.current && (!wK || !KK)) return iK.current;
              if (!KK && (!wK || !vK)) return null;
              const XK = (0, pK.cloneElement)(AK(), {
                ref: aK
              });
              return iK.current = XK, XK
            }
          }
        }(wK, eK),
        ZK = (KK, wK, iK) => {
          const pK = rK.selectedCategoryKey,
            aK = GQ(pK, KK),
            AK = null !== iK && void 0 !== iK ? iK : rK.userInputsPerItem[aK],
            XK = {
              categoryKey: pK,
              itemKey: KK,
              userInput: AK
            };
          if (sK.current = pK, wK.isRewardedAd) {
            if (Date.now() - tK.current < 5e3) return;
            (0, mi.hb)((() => {
              var iK, pK, AK;
              console.log("bought rewarded ad");
              const VK = qK.current,
                rK = (null !== VK && void 0 !== VK ? VK : YK.current).shopInfo,
                QK = XK.categoryKey ? null === (iK = rK[XK.categoryKey]) || void 0 === iK ? void 0 : iK.items[KK] : null;
              if (!QK || !QK.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (pK = wK.userInput) || void 0 === pK ? void 0 : pK.type) === (null === QK || void 0 === QK || null === (AK = QK.userInput) || void 0 === AK ? void 0 : AK.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: UK,
                userInputsPerItem: vK
              } = YK.current, sK = zK.current;
              XK.userInput = (null === VK ? vK : nQ(VK.shopInfo, UK, vK, sK.playerIds, sK.localPlayerId))[aK], WK.gameBridge.send("buyShopItem", XK), wK.onBoughtMessage && MK(wK.onBoughtMessage)
            })), tK.current = Date.now()
          } else {
            WK.gameBridge.send("buyShopItem", XK), JK({
              awaitingPurchase: !0
            }), clearTimeout(PK.current), PK.current = setTimeout((() => {
              uK.current = null, JK({
                awaitingPurchase: !1
              })
            }), 1e3);
            const KK = (0, BX.b)(wK, AK);
            if (uK.current = null, !isNaN(KK) && (0, RV.j)(rK.currencyAmounts, wK.currency)) {
              0 !== KK && (uK.current = {
                currency: wK.currency,
                amountBefore: rK.currencyAmounts[wK.currency].amount
              });
              const iK = {
                ...rK.currencyAmounts
              };
              iK[wK.currency].amount -= KK, JK({
                currencyAmounts: iK
              })
            }
            wK.onBoughtMessage && MK(wK.onBoughtMessage)
          }
        },
        xK = (KK, wK) => {
          if (null === wK || !KK.shopInfo[wK]) return KK;
          let iK = KK.redDotInfo;
          return iK.categoryHasRedDot(wK) && (iK.updateCategoryRedDot(wK, !1), iK = iK.shallowCopy()), {
            ...KK,
            selectedCategoryKey: wK,
            redDotInfo: iK
          }
        },
        yK = KK => {
          eK(), UK((wK => xK(wK, KK)))
        };
      (0, RK.f)(sV.n, (() => {
        eK(), UK((KK => {
          const wK = (0, sV.r)((0, UQ.r)(KK.shopInfo), KK.selectedCategoryKey, (wK => (0, sV.j)(KK.shopInfo[wK].items)));
          return wK === KK.selectedCategoryKey ? KK : xK(KK, wK)
        }))
      })), (0, RK.f)("showShopFromServer", (KK => {
        let {
          toggle: iK,
          WK: pK
        } = KK;
        const aK = 0 !== Object.keys(dK().shopInfo).length;
        pK && yK(pK), !aK || iK && wK ? jK.h.closePage(cK.q.SHOP) : jK.h.openPage(cK.q.SHOP)
      })), (0, RK.f)(RV.n, (KK => {
        yK(KK), jK.h.openPage(cK.q.SHOP)
      })), (0, RK.f)("closeShopOnDamaged", (() => {
        wK && jK.h.close()
      })), (0, RK.f)("overShopInfo", (KK => {
        MK(KK)
      })), (0, VK.e)("currencyAmounts", (KK => {
        var wK;
        const iK = uK.current;
        iK && (null === KK || void 0 === KK || null === (wK = KK[iK.currency]) || void 0 === wK ? void 0 : wK.amount) === iK.amountBefore ? JK({
          currencyAmounts: KK
        }) : (uK.current = null, JK({
          currencyAmounts: KK,
          awaitingPurchase: !1
        }))
      })), (0, VK.e)("shopInfo", (KK => {
        wK ? JK({
          ...OK(KK),
          awaitingPurchase: !1
        }) : fK(KK)
      })), (0, pK.useLayoutEffect)((() => {
        wK && (gK.current = (0, UQ.z)(dK().shopInfo), eK())
      }), [wK]);
      const zK = (0, pK.useRef)({
        playerIds: aK,
        localPlayerId: AK
      });
      (0, pK.useEffect)((() => {
        zK.current.playerIds === aK && zK.current.localPlayerId === AK || (zK.current = {
          playerIds: aK,
          localPlayerId: AK
        }, wK ? UK((KK => {
          const wK = OK(KK.shopInfo);
          return {
            ...KK,
            ...wK
          }
        })) : fK(dK().shopInfo))
      }), [aK, AK]);
      const SK = rK.selectedCategoryKey,
        mK = (0, gr.f)(),
        TK = (KK, wK) => (0, RV.i)(rK.currencyAmounts, KK, wK),
        GK = (KK, wK) => {
          var iK, pK, aK;
          const AK = GQ(SK, KK),
            XK = rK.shopInfo[SK].items[KK],
            VK = mK ? XK : function(KK) {
              var wK, iK, pK, aK, AK;
              const XK = KK.ifHyperRankUnsold;
              if (!XK) return KK;
              return {
                ...KK,
                canBuy: null !== (wK = XK.canBuy) && void 0 !== wK ? wK : KK.canBuy,
                buyButtonText: null !== (iK = XK.buyButtonText) && void 0 !== iK ? iK : KK.buyButtonText,
                customTitle: null !== (pK = XK.customTitle) && void 0 !== pK ? pK : KK.customTitle,
                description: null !== (aK = XK.description) && void 0 !== aK ? aK : KK.description,
                hidden: null !== (AK = XK.hidden) && void 0 !== AK ? AK : KK.hidden
              }
            }(XK);
          if (VK.hidden) return null;
          const QK = rK.userInputsPerItem[AK],
            WK = (0, BX.b)(VK, QK),
            UK = TK(VK, WK),
            vK = VK.enchant,
            sK = vK ? (0, Hw.ib)(null !== (iK = VK.customTitle) && void 0 !== iK ? iK : KK, {
              colour: Hw.bb[vK.tier]
            }) : null !== (pK = VK.customTitle) && void 0 !== pK ? pK : KK,
            jK = wK => {
              const iK = null !== wK && void 0 !== wK ? wK : QK,
                pK = void 0 !== wK ? (0, BX.b)(VK, wK) : WK;
              TK(VK, pK) && null !== iK && ZK(KK, VK, wK);
              let aK = rK.redDotInfo;
              aK.itemHasRedDot(SK, KK) && (aK.updateItemRedDot(SK, KK, !1), aK = aK.shallowCopy()), JK({
                redDotInfo: aK
              })
            };
          return VK.hyperRankOffer && !VK.userInput ? (0, aw.jsx)(WV.b, {
            title: sK,
            buttonText: VK.buyButtonText,
            onClick: () => {
              jK()
            }
          }, AK) : (0, aw.jsxs)(Ri.d, {
            level: 3,
            size: "medium",
            interactive: !VK.userInput && UK,
            className: ji()("ShopItem", {
              ShopItemNoInput: !VK.userInput,
              ShopItemNoInputCanBuy: !VK.userInput && UK,
              ShopItemNoInputSelected: VK.isSelected,
              ShopItemEnchant: !!vK
            }),
            "data-pad-focusable": !VK.userInput || void 0,
            "data-pad-unavailable": !VK.userInput && !UK || void 0,
            "data-pad-repeat": null !== (aK = (0, sV.e)(VK)) && void 0 !== aK ? aK : void 0,
            "data-pad-repeat-wait": rK.awaitingPurchase || void 0,
            onClick: () => {
              if (vK && hK.current) {
                if (LK !== AK) return void HK(AK);
                HK(null)
              }
              VK.userInput || jK()
            },
            onPointerDown: KK => {
              vK && (hK.current = (0, wV.v)(KK))
            },
            onPointerEnter: KK => {
              vK && !(0, wV.v)(KK) && HK(AK)
            },
            onPointerLeave: KK => {
              vK && !(0, wV.v)(KK) && HK((KK => KK === AK ? null : KK))
            },
            style: {
              zIndex: Object.keys(rK.shopInfo[SK].items).length - wK
            },
            children: [rK.redDotInfo.itemHasRedDot(SK, KK) && (0, aw.jsx)(VV.d, {
              top: "-6px",
              right: "-6px"
            }), VK.badge && (0, aw.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, aw.jsx)("div", {
                className: ji()("ShopBadgeMain", VK.badge.type),
                children: (0, aw.jsx)(QV.b, {
                  text: VK.badge.text
                })
              })
            }), (0, aw.jsx)("div", {
              className: "ShopItemLeft",
              children: VK.image && (0, aw.jsx)(AV, {
                item: VK,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, aw.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, aw.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, aw.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, aw.jsx)(QV.b, {
                    text: sK
                  })
                }), (0, aw.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, aw.jsx)(QV.b, {
                    text: VK.description
                  })
                })]
              }), VK.userInput && (0, aw.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: KK => {
                  KK.stopPropagation()
                },
                children: [(0, aw.jsx)(iW, {
                  item: VK,
                  currInput: QK,
                  updateInput: wK => {
                    ((KK, wK, iK) => {
                      const pK = GQ(KK, wK),
                        aK = {
                          ...rK.userInputsPerItem
                        };
                      aK[pK] = iK, JK({
                        userInputsPerItem: aK
                      })
                    })(SK, KK, wK)
                  },
                  onSubmit: KK => {
                    jK(KK)
                  }
                }), ("dropdown" !== VK.userInput.type || !VK.userInput.autoSubmit) && (0, aw.jsx)(kK.f, {
                  className: "ItemCostButton",
                  disabled: !UK && null !== QK,
                  onClick: () => {
                    jK()
                  },
                  children: (0, aw.jsx)(wW, {
                    item: VK,
                    cost: WK,
                    currencyAmounts: rK.currencyAmounts
                  })
                })]
              })]
            }), !VK.userInput && (0, aw.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, aw.jsx)(wW, {
                item: VK,
                cost: WK,
                currencyAmounts: rK.currencyAmounts
              })
            }), vK && LK === AK && (0, aw.jsxs)(Ri.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, aw.jsx)(QV.b, {
                text: sK
              }), (0, aw.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, aw.jsx)(QV.b, {
                  text: (0, KV.b)("", vK.enchantments, vK.enchantmentData)
                })
              })]
            })]
          }, AK)
        },
        EK = function(KK) {
          for (const wK in KK)
            if (KK[wK].smp) return !0;
          return !1
        }(rK.shopInfo),
        lK = oV(rK.shopInfo, SK),
        nK = function(KK, wK) {
          var iK;
          return !!wK && !(null === (iK = KK[wK]) || void 0 === iK || !iK.loadout)
        }(rK.shopInfo, SK),
        BK = () => {
          (0, tV.f)({
            page: (0, tV.e)(),
            source: "shop"
          })
        },
        Kw = (0, UQ.z)(rK.shopInfo),
        ww = Kw && wK,
        iw = () => {
          var KK;
          return (0, aw.jsxs)(aw.Fragment, {
            children: [(null === (KK = rK.shopInfo[SK]) || void 0 === KK ? void 0 : KK.description) && (0, aw.jsx)(Ri.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, aw.jsx)(QV.b, {
                text: rK.shopInfo[SK].description
              })
            }), FK(null === qK.current, (() => {
              var KK;
              return (0, aw.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, RV.p)(null === (KK = rK.shopInfo[SK]) || void 0 === KK ? void 0 : KK.items).map(((KK, wK) => GK(KK, wK)))
              })
            }))]
          })
        },
        pw = (0, aw.jsx)("div", {
          className: ji()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== rK.onBoughtInfo
          }),
          children: (0, aw.jsx)(QV.b, {
            text: vK.current
          })
        });
      return (0, aw.jsxs)(nX.b, {
        className: ji()("Menu ShopBody", {
          ShopBodyBedwars: ww
        }),
        show: wK,
        children: [ww && rK.shopInfo[SK] && (0, aw.jsx)(SQ, {
          shopInfo: rK.shopInfo,
          selectedCategoryKey: SK,
          selectCategory: yK,
          buy: ZK,
          canAfford: TK,
          currencyAmounts: rK.currencyAmounts,
          awaitingPurchase: rK.awaitingPurchase,
          message: pw,
          renderCategoryRows: iw,
          manageLobby: XK ? BK : null
        }), 0 !== Object.keys(rK.shopInfo).length && !Kw && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, aw.jsx)(rV.e, {
              items: Zr(rK.shopInfo).map((KK => {
                var wK;
                return KK === er ? {
                  id: KK,
                  title: iK("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: KK,
                  title: iK(null !== (wK = rK.shopInfo[KK].customTitle) && void 0 !== wK ? wK : KK),
                  redDot: rK.redDotInfo.categoryHasRedDot(KK)
                }
              })),
              link: XK ? {
                faIcon: "users-gear",
                title: iK("lobbyManageEntry:manageLobby"),
                onClick: BK
              } : void 0,
              selectedItemId: nK ? er : SK,
              onClick: KK => {
                KK !== er ? yK(KK) : nK || yK(or(rK.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, sV.i)(SK)
            }), (0, aw.jsx)("div", {
              className: "MenuSideBarFooter",
              children: rK.currencyAmounts && Object.keys(rK.currencyAmounts).map((KK => {
                const iK = rK.currencyAmounts[KK];
                return iK.hidden ? null : (0, aw.jsx)(mQ, {
                  currency: KK,
                  info: iK,
                  smaller: NK,
                  show: wK
                }, KK)
              }))
            })]
          }), (0, aw.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [EK && (0, aw.jsx)(Or, {
              show: wK,
              shopInfo: rK.shopInfo,
              selectedCategoryKey: SK,
              buy: (KK, wK, iK) => {
                ZK(KK, wK, iK)
              },
              canAfford: TK,
              message: rK.onBoughtInfo
            }), nK && wK && (0, aw.jsxs)(aw.Fragment, {
              children: [pw, (0, aw.jsx)(wQ, {
                shopInfo: rK.shopInfo,
                selectedCategoryKey: SK,
                selectCategory: yK,
                buy: ZK,
                canAfford: TK,
                currencyAmounts: rK.currencyAmounts
              })]
            }), null === lK && !nK && (0, aw.jsxs)(aw.Fragment, {
              children: [pw, (0, aw.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, aw.jsx)("div", {
                  className: "ShopItemsInner",
                  children: iw()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function wW(KK) {
      let {
        item: wK,
        cost: iK,
        currencyAmounts: pK
      } = KK;
      const aK = !isNaN(iK) && 0 !== iK && (0, RV.j)(pK, wK.currency);
      let AK = null;
      return wK.buyButtonText ? AK = wK.buyButtonText : aK ? (AK = iK, wK.sell && (AK = -1 * iK), AK = AK.toString()) : 0 === iK ? AK = "Free" : wK.isRewardedAd && (AK = "Watch ad"), (0, PK.K)(AK) || " " === AK ? null : (0, aw.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [aK && (0, aw.jsx)("div", {
          style: {
            color: pK[wK.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, aw.jsx)(Er, {
            iconName: pK[wK.currency].icon
          })
        }), (0, aw.jsx)("div", {
          className: "BuyItemCost",
          children: (0, aw.jsx)(QV.b, {
            text: AK
          })
        })]
      })
    }

    function iW(KK) {
      let {
        item: wK,
        currInput: iK,
        updateInput: aK,
        onSubmit: AK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), VK = (0, pK.useRef)(null);
      if ((0, pK.useEffect)((() => {
          const KK = VK.current;
          KK && KK.value !== iK && document.activeElement !== KK && (KK.value = null !== iK && void 0 !== iK ? iK : "")
        }), [iK]), !wK.userInput) return null;
      let WK = wK.userInput;
      if (rK.featureFlags.sanitizeShopInput && "text" === wK.userInput.type && (WK = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === WK.type || "number" === WK.type) {
        var UK, vK;
        console.assert(void 0 !== iK, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(wK)}`);
        const KK = "text" === WK.type && WK.wordCharsOnly;
        return (0, aw.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, aw.jsx)(BK.d, {
            className: "ShopItemUserInputText",
            placeholderText: XK(WK.placeholderText),
            defaultValue: iK,
            domRef: VK,
            onValueChange: (wK, iK) => {
              !0 === KK && (wK = (0, LA.Y)(wK)), VK.current.value = wK, aK(wK)
            },
            onEnter: AK,
            type: WK.type
          }, (null !== (UK = WK.initialValue) && void 0 !== UK ? UK : "") + (null !== (vK = WK.placeholderText) && void 0 !== vK ? vK : ""))
        })
      }
      if ("dropdown" === WK.type) {
        console.assert(void 0 !== iK, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(wK)}`);
        const KK = WK.autoSubmit;
        return (0, aw.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, aw.jsx)(Qp.d, {
            revealOnOpen: !0,
            options: WK.dropdownOptions.map((KK => (0, BX.c)(KK))),
            value: iK,
            onChange: wK => {
              let {
                value: iK
              } = wK;
              aK(iK), KK && AK(iK)
            }
          })
        })
      }
      return "player" === WK.type ? (0, aw.jsx)(pW, {
        userInput: WK,
        currInput: iK,
        updateInput: aK
      }) : "color" === WK.type ? (0, aw.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, aw.jsx)("input", {
          type: "color",
          value: iK,
          onChange: KK => {
            aK(KK.target.value)
          }
        })
      }) : null
    }

    function pW(KK) {
      let {
        userInput: wK,
        currInput: iK,
        updateInput: pK
      } = KK;
      const aK = (0, vp.k)("players"),
        AK = (0, vp.k)("hiddenPlayerNames"),
        XK = (0, BX.e)(aK.ids, aK.localId, wK);
      return (0, aw.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, aw.jsx)(Qp.d, {
          revealOnOpen: !0,
          options: XK.map((KK => {
            const {
              name: wK
            } = aK.byId[KK];
            return {
              value: KK,
              label: null === wK ? "" : (0, UV.g)(wK, AK)
            }
          })),
          value: iK,
          onChange: KK => {
            let {
              value: wK
            } = KK;
            pK(wK)
          }
        })
      })
    }

    function aW(KK) {
      let {
        ids: wK
      } = KK;
      return wK
    }

    function AW(KK) {
      let {
        localId: wK
      } = KK;
      return wK
    }
    var XW = iK(39849),
      VW = iK(39597);
    const rW = (0, pK.lazy)((() => Promise.resolve().then((() => iK(7925))).then((KK => KK.inGameUiLoaded().then((() => ({
        default: KK.Lobbyleaderboard
      }))))))),
      QW = (0, pK.lazy)((() => iK.e(153).then((() => iK(45058))).then((KK => ({
        default: KK.LobbyManageView
      })))));

    function WW(KK) {
      let {
        show: wK
      } = KK;
      return wK ? (0, aw.jsx)(UW, {}) : null
    }

    function UW() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, jV.b)(), iK = (0, VK.h)("lobbyTeamColumns"), [aK, AK] = (0, pK.useState)(iK ? "teams" : "lobby"), XK = [{
        value: "lobby",
        icon: "trophy",
        label: KK(iK ? "lobbyManage:allStats" : "general:lobby")
      }];
      return iK && XK.unshift({
        value: "teams",
        icon: "user-group",
        label: KK("lobbyManage:teams")
      }), (0, aw.jsxs)(pK.Suspense, {
        fallback: (0, aw.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, aw.jsx)(Kw.e, {})
        }),
        children: [wK && (0, aw.jsx)(QW, {
          leaderboard: (0, aw.jsx)(rW, {})
        }), !wK && (0, aw.jsxs)(EK.d, {
          bleed: !0,
          children: [(0, aw.jsx)(VW.c, {
            tabs: XK,
            value: aK,
            ariaLabel: KK("general:lobby"),
            onChange: AK
          }), (0, aw.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, aw.jsx)(XW.b, {}), (0, aw.jsx)(rW, {
              fillsPage: !0,
              teamColumns: "teams" === aK ? iK : null
            })]
          })]
        })]
      })
    }
    var vW = iK(5217);
    const sW = (0, vW.c)() ? {
      Count: (0, pK.lazy)((() => Promise.all([iK.e(319), iK.e(314), iK.e(317), iK.e(321), iK.e(352), iK.e(353)]).then((() => iK(45034))).then((KK => ({
        default: KK.AchievementsTabCount
      }))))),
      Shown: (0, pK.lazy)((() => Promise.all([iK.e(319), iK.e(314), iK.e(317), iK.e(321), iK.e(352), iK.e(353)]).then((() => iK(45034))).then((KK => ({
        default: KK.AchievementsTabShown
      })))))
    } : null;
    const jW = sW && {
      Label: function(KK) {
        let {
          nameClassName: wK,
          short: iK = !1
        } = KK;
        const {
          t: aK
        } = (0, QK.C)(), {
          Count: AK
        } = sW;
        return (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)("span", {
            className: wK,
            children: (0, aw.jsx)("span", {
              children: aK(iK ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, aw.jsx)(pK.Suspense, {
            fallback: null,
            children: (0, aw.jsx)(AK, {})
          })]
        })
      },
      Shown: function(KK) {
        let {
          children: wK
        } = KK;
        const {
          Shown: iK
        } = sW;
        return (0, aw.jsx)(pK.Suspense, {
          fallback: wK,
          children: (0, aw.jsx)(iK, {
            children: wK
          })
        })
      }
    };
    var tW = iK(6738),
      RW = iK(39608),
      cW = iK(407),
      PW = iK(3797),
      uW = iK(3778),
      YW = iK(3745),
      qW = iK(7892),
      gW = iK(1146),
      IW = iK(39858);
    const LW = {
      radius: 50,
      min: 36,
      max: 70
    };

    function HW() {
      const {
        userContext: KK
      } = (0, AK.c)(), wK = (0, pK.useRef)(null), iK = (0, gW.f)("(max-aspect-ratio: 2/3)"), [aK, XK] = (0, pK.useState)(!1), VK = (0, qW.e)(), rK = (0, pK.useMemo)((() => {
        var wK;
        return {
          name: KK === rw.NULL_USER_CONTEXT ? "" : KK.getPlayerName(),
          ranks: KK.getPlayerRanks(),
          nameColour: null !== (wK = KK.getPlayerCosmetics().nameColour) && void 0 !== wK ? wK : cW.b
        }
      }), [KK]), QK = KK.getPlayerCosmetics(), WK = JSON.stringify(QK);
      (0, pK.useEffect)((() => {
        var KK;
        null !== (KK = wK.current) && void 0 !== KK && KK.isReady() && wK.current.setAllCosmetics(QK)
      }), [WK]);
      const UK = (0, aw.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, aw.jsx)(YW.b, {
          cosmetics: QK
        })
      });
      if (aK) return (0, aw.jsx)("div", {
        className: "PauseMenuCharacter",
        children: UK
      });
      const vK = iK ? void 0 : LW;
      return VK ? (0, aw.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, aw.jsx)(uW.d, {
          ref: wK,
          owner: "pauseMenu",
          nametag: rK,
          zoom: vK,
          loadingOutfit: QK,
          still: !(0, IW.y)(QK),
          onReady: () => {
            wK.current.setAllCosmetics(QK)
          },
          onSetupFailed: () => {
            XK(!0)
          }
        })
      }) : (0, aw.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, aw.jsx)(ZX.e, {
          zoom: vK,
          outfit: (0, PW.w)(QK, void 0)
        })
      })
    }
    var hW = iK(1361),
      NW = iK(3423),
      bW = iK(1379),
      CW = iK(8293);

    function DW(KK, wK, iK) {
      var aK, AK;
      let XK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const VK = (0, pK.useRef)(null);
      return VK.current = null !== (aK = null !== (AK = null !== wK && void 0 !== wK ? wK : VK.current) && void 0 !== AK ? AK : JW(KK)) && void 0 !== aK ? aK : iK, (0, pK.useEffect)((() => {
        null === wK || XK || JW(KK) === wK || LK.f.setItem(KK, wK)
      }), [KK, wK, XK]), VK.current
    }

    function JW(KK) {
      const wK = LK.f.getItem(KK);
      return "boolean" === typeof wK ? wK : null
    }

    function MW(KK, wK) {
      const iK = (0, pK.useRef)(wK);
      return KK || (iK.current = wK), iK.current
    }

    function OW() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, uK.isDiscordClient)() ? (0, aw.jsx)(kK.R, {
        onClick: () => {
          (0, mi.o)()
        },
        children: (0, aw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, aw.jsx)(lK.b, {
            name: "right-from-bracket"
          }), KK("settingsMenu:exitGame")]
        })
      }) : null
    }

    function dW(KK) {
      let {
        shown: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), pK = function() {
        const {
          userContext: KK
        } = (0, AK.c)(), wK = KK !== rw.NULL_USER_CONTEXT, iK = wK && !KK.isLoggedIn(), pK = (0, Yw.g)({
          enabled: iK
        });
        return !(wK && !iK) && pK && pK.length > 0
      }();
      return MW(wK, DW("hubOffersLogin", pK, (0, Yw.e)())) ? (0, aw.jsx)(kK.f, {
        disabled: !1 === pK,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          jK.h.openAccountSettings()
        },
        children: (0, aw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, aw.jsx)(lK.b, {
            name: "triangle-exclamation"
          }), iK("auth:login")]
        })
      }) : null
    }

    function fW(KK) {
      var wK;
      let {
        onPressEarly: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), {
        userContext: aK,
        isUserContextUpdating: XK
      } = (0, AK.c)();
      (0, Pw.o)();
      const VK = XK ? null : (0, Pw.j)(aK, {
        holdsPress: !1
      });
      return (0, aw.jsx)(kK.f, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === VK || void 0 === VK ? void 0 : VK.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (wK = null === VK || void 0 === VK ? void 0 : VK.onClick) && void 0 !== wK ? wK : iK,
        children: (0, aw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, aw.jsx)(lK.b, {
            name: "user"
          }), (0, aw.jsx)("span", {
            className: "PauseMenuIconName",
            children: pK("general:profile")
          })]
        })
      })
    }

    function eW(KK) {
      let {
        onBack: wK
      } = KK;
      const {
        userContext: iK,
        isUserContextUpdating: aK
      } = (0, AK.c)();
      return (0, pK.useEffect)((() => {
        aK || (0, Pw.e)(iK)
      }), [iK, aK]), (0, aw.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, aw.jsx)(CW.h, {
          onBack: wK
        })
      })
    }

    function oW() {
      const {
        userContext: KK
      } = (0, AK.c)(), wK = KK.getPlayerCosmetics().profileEffect, iK = wK ? NW.g[wK] : void 0;
      return (0, aw.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [iK && (0, aw.jsx)(iK, {
          simple: !0
        }), (0, bW.d)().motion && (0, aw.jsx)(hW.d, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var FW = iK(5043),
      ZW = iK(39872);

    function xW(KK) {
      let {
        canInvite: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), {
        shownLobbyName: pK
      } = (0, vp.k)("connectedGame"), aK = (0, ZW.e)();
      return (0, aw.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, aw.jsx)(yW, {
          gameTitle: aK,
          lobbyName: pK
        }), wK && (0, aw.jsxs)(kK._, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: FW.h,
          children: [(0, aw.jsx)(lK.b, {
            name: "user-plus"
          }), iK("general:invite")]
        })]
      })
    }

    function yW(KK) {
      let {
        gameTitle: wK,
        lobbyName: iK
      } = KK;
      const aK = (0, pK.useRef)(null),
        [AK, XK] = (0, pK.useState)("closed"),
        [VK, rK] = (0, pK.useState)(!1);
      (0, pK.useLayoutEffect)((() => {
        const KK = aK.current,
          wK = new ResizeObserver((() => {
            const wK = Array.from(KK.children).some((KK => KK.scrollWidth > KK.clientWidth));
            rK(wK), wK || XK("closed")
          }));
        return wK.observe(KK), () => {
          wK.disconnect()
        }
      }), [wK, iK]);
      const QK = "closed" !== AK && VK;
      return (0, aw.jsxs)("div", {
        className: ji()("PauseMenuGameNames", {
          Expandable: VK
        }),
        ...VK ? (0, kK.kb)() : {},
        "aria-expanded": VK ? "open" === AK : void 0,
        onClick: VK ? () => {
          XK("open" === AK ? "closing" : "open")
        } : void 0,
        children: [(0, aw.jsxs)("div", {
          ref: aK,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === AK || void 0,
          children: [(0, aw.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === wK && (0, aw.jsx)(Kw.e, {}), wK]
          }), iK && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, aw.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: iK
            })]
          })]
        }), QK && (0, aw.jsxs)("div", {
          className: ji()("PauseMenuGameNamesFull", {
            Closing: "closing" === AK
          }),
          onAnimationEnd: () => {
            "closing" === AK && XK("closed")
          },
          children: [(0, aw.jsxs)("div", {
            children: [null === wK && (0, aw.jsx)(Kw.e, {}), wK]
          }), iK && (0, aw.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: iK
          })]
        })]
      })
    }

    function zW(KK) {
      const wK = (0, ii.usePurchasesAnswer)(),
        {
          userContext: iK
        } = (0, AK.c)(),
        {
          storeAnswerOverdue: aK
        } = (0, sK.t)(["storeAnswerOverdue"]),
        XK = !0 === wK || null !== KK,
        VK = !XK && !aK && (null === wK || iK === rw.NULL_USER_CONTEXT);
      return (0, pK.useEffect)((() => {
        if (!VK) return;
        const KK = setTimeout((() => {
          sK.e.set({
            storeAnswerOverdue: !0
          })
        }), 1e4);
        return () => {
          clearTimeout(KK)
        }
      }), [VK]), VK ? null : XK
    }

    function SW() {
      return (0, aw.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function mW() {
      const KK = (0, Ki.M)(),
        {
          view: wK
        } = (0, Cp.v)(),
        {
          storeAnswerOverdue: iK
        } = (0, sK.t)(["storeAnswerOverdue"]),
        pK = zW(wK);
      return {
        shown: DW("menuStoreShown", pK, !(0, ii.isBillingStoreKnown)() || null !== (0, ii.getBillingStore)(), iK && !1 === pK),
        badge: null !== KK && void 0 !== KK ? KK : "ready" === (null === wK || void 0 === wK ? void 0 : wK.kind) ? "dot" : null
      }
    }

    function TW(KK) {
      let {
        badge: wK
      } = KK;
      return (0, aw.jsxs)(aw.Fragment, {
        children: ["new" === wK && (0, aw.jsx)(SW, {}), "dot" === wK && (0, aw.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var GW = iK(4981),
      EW = iK(5054),
      kW = iK(3815),
      lW = iK(8389);

    function nW(KK) {
      let {
        icon: wK,
        name: iK,
        shortName: pK = iK,
        padKey: aK,
        className: AK,
        analyticsClick: XK,
        onClick: VK,
        badges: rK,
        children: QK
      } = KK;
      return (0, aw.jsx)(kK._, {
        className: ji()("PauseMenuIconButton", AK),
        title: iK,
        analyticsClick: XK,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: aK,
        onClick: VK,
        children: (0, aw.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, aw.jsx)(lK.b, {
            name: wK
          }), pK && (0, aw.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, aw.jsx)("span", {
              children: pK
            })
          }), QK, rK && (0, aw.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: rK
          })]
        })
      })
    }

    function BW(KK) {
      let {
        labelled: wK,
        open: iK,
        children: aK
      } = KK;
      const AK = (0, pK.useRef)(null);
      return (0, pK.useLayoutEffect)((() => {
        if (wK || !iK) return;
        const KK = AK.current;
        let pK = 1;
        const aK = new ResizeObserver((() => {
            const wK = KK.querySelectorAll(".PauseMenuIconButton");
            if (0 === wK.length || 0 === KK.clientWidth) return;
            const iK = getComputedStyle(wK[0]),
              aK = parseFloat(iK.fontSize),
              AK = parseFloat(iK.paddingLeft) + parseFloat(iK.paddingRight),
              XK = parseFloat(getComputedStyle(wK[0].querySelector(".PauseMenuIconFace")).columnGap),
              VK = [];
            for (const KK of wK) {
              const wK = KK.querySelector(".PauseMenuIconName"),
                iK = KK.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              VK.push({
                box: wK,
                width: wK.firstElementChild.getBoundingClientRect().width / pK,
                room: KK.clientWidth - AK - iK - XK - 1
              })
            }
            let rK = Math.max(Math.min(1, lW.b.minText / aK), Math.min(1, ...VK.map((KK => KK.room / KK.width))));
            const QK = (0, kW.b)() ? 1 : 4 / 3,
              WK = VK.every((KK => KK.room / KK.width * QK >= rK));
            KK.dataset.iconWords = WK ? "shown" : "none", WK || (rK = 1), Math.abs(rK - pK) > .001 && (pK = rK, KK.style.setProperty("--pauseMenuIconWordScale", String(pK)));
            for (const KK of VK) {
              const wK = KK.width * pK - KK.room,
                iK = WK && wK > .5;
              KK.box.toggleAttribute("data-scrolls", iK), iK && KK.box.style.setProperty("--pauseMenuIconWordShift", `${wK}px`)
            }
          })),
          XK = () => {
            aK.disconnect(), aK.observe(KK);
            for (const wK of KK.querySelectorAll(".PauseMenuIconFace > :first-child")) aK.observe(wK)
          };
        XK();
        const VK = new MutationObserver(XK);
        return VK.observe(KK, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", XK), () => {
          aK.disconnect(), VK.disconnect(), document.fonts.removeEventListener("loadingdone", XK), delete KK.dataset.iconWords, KK.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [wK, iK]), (0, aw.jsx)("div", {
        ref: AK,
        className: ji()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: wK
        }),
        children: aK
      })
    }

    function KU(KK) {
      let {
        action: wK
      } = KK;
      const {
        isTouchScreen: iK
      } = (0, sK.t)(["isTouchScreen"]), pK = (0, IK.A)();
      return iK && !pK ? null : (0, aw.jsx)(na.c, {
        className: "PauseMenuKey",
        noaAction: wK,
        padHidesKey: !0
      })
    }

    function wU(KK) {
      let {
        page: wK,
        icon: iK,
        Button: pK = kK.f,
        className: aK,
        title: AK,
        analyticsClick: XK,
        padDefaultFocus: VK,
        disabled: rK,
        children: QK
      } = KK;
      return (0, aw.jsx)(pK, {
        className: aK,
        title: AK,
        analyticsClick: XK,
        padDefaultFocus: VK,
        disabled: rK,
        padKey: `pauseMenu-${wK}`,
        touchPressOn: "pointerup",
        onClick: () => {
          jK.h.openPage(wK)
        },
        children: (0, aw.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, aw.jsx)(lK.b, {
            name: iK
          }), QK]
        })
      })
    }

    function iU(KK) {
      let {
        page: wK,
        labelled: iK = !1,
        ...pK
      } = KK;
      return iK ? (0, aw.jsxs)(wU, {
        page: wK,
        icon: pK.icon,
        className: pK.className,
        title: pK.name,
        analyticsClick: pK.analyticsClick,
        children: [pK.name && (0, aw.jsx)("span", {
          className: "PauseMenuIconName",
          children: pK.name
        }), pK.children, pK.badges]
      }) : (0, aw.jsx)(nW, {
        ...pK,
        padKey: `pauseMenu-${wK}`,
        onClick: () => {
          jK.h.openPage(wK)
        }
      })
    }

    function pU(KK) {
      let {
        shown: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), pK = mW();
      return MW(wK, pK.shown) ? (0, aw.jsxs)(wU, {
        page: cK.q.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: kK.I,
        disabled: !pK.shown,
        children: [iK("store:title"), (0, aw.jsx)(TW, {
          badge: pK.badge
        })]
      }) : null
    }

    function aU(KK) {
      let {
        inGame: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)();
      return (0, mX.l)() ? (0, aw.jsx)(iU, {
        page: cK.q.SEASON_PASS,
        icon: "ticket-perforated",
        name: iK("seasonPass:title"),
        shortName: iK("seasonPass:titleShort"),
        className: ji()({
          PauseMenuChristmasButton: !wK && (0, bW.d)().theme
        }),
        labelled: !wK
      }) : null
    }

    function AU() {
      const KK = (0, GW.s)().length > 0;
      return (0, aw.jsx)(xW, {
        canInvite: KK
      })
    }

    function XU(KK) {
      let {
        inGame: wK,
        keyBadge: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = !!(0, VK.h)("canCustomiseChar");
      return wK && !aK ? null : (0, aw.jsxs)(wU, {
        page: cK.q.CUSTOMISATION,
        icon: "shirt",
        children: [pK("general:customize"), iK && (0, aw.jsx)(KU, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function VU() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, EW.c)() ? (0, aw.jsx)(nW, {
        icon: GW.n.icon,
        name: KK("general:lobby"),
        padKey: `pauseMenu-${cK.q.LOBBY_LEADERBOARD}`,
        onClick: GW.n.open
      }) : null
    }

    function rU() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, GW.t)();
      return null === wK ? null : (0, aw.jsx)(nW, {
        icon: GW.p.icon,
        name: KK("general:tasksAndLeaderboards"),
        shortName: KK("tasks" === wK ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: GW.p.open
      })
    }

    function QU() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, GW.q)();
      return wK ? (0, aw.jsx)(nW, {
        icon: wK.icon,
        name: KK("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: wK.open
      }) : null
    }
    var WU = iK(5279),
      UU = iK(39880);

    function vU(KK) {
      let {
        show: wK,
        open: iK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)(), {
        gameState: AK
      } = (0, sK.t)(["gameState"]), XK = "inGame" === AK, [VK, WK] = (0, pK.useState)(!1);
      (0, pK.useEffect)((() => {
        wK || WK(!1)
      }), [wK]);
      const UK = wK && !XK && VK,
        vK = wK && !UK,
        tK = jW && (0, aw.jsx)(iU, {
          page: cK.I,
          icon: "trophy",
          className: ji()({
            PauseMenuBadgedButton: !XK
          }),
          labelled: !XK,
          children: (0, aw.jsx)(jW.Label, {
            nameClassName: "PauseMenuIconName",
            short: XK
          })
        }),
        RK = iK && tK && jW && (0, aw.jsx)(jW.Shown, {
          children: tK
        }),
        PK = (0, aw.jsxs)("div", {
          className: ji()("PauseMenuScroll", {
            PauseMenuHub: !XK
          }),
          style: vK ? void 0 : {
            display: "none"
          },
          children: [!XK && (0, aw.jsx)(oW, {}), (0, aw.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, aw.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, aw.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, aw.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, aw.jsx)(Kw.e, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), XK && iK && (0, aw.jsx)(AU, {})]
              }), XK && (0, aw.jsx)(kK.k, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  jK.h.close(), (0, dA.s)(dA.b), Tp.m.OU(tW.g)
                },
                children: (0, aw.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, aw.jsx)(lK.b, {
                    name: "play"
                  }), aK("general:resume")]
                })
              }), iK && (0, aw.jsx)(pU, {
                shown: wK
              }), (0, aw.jsxs)(wU, {
                page: cK.q.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !XK,
                children: [aK("general:settings"), iK && (0, aw.jsx)(KU, {
                  action: "OpenSettingsPage"
                })]
              }), XK && (0, aw.jsx)(RW.d, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !XK && (0, aw.jsx)(dW, {
                shown: wK
              }), !XK && (0, aw.jsx)(OW, {}), (0, aw.jsxs)(BW, {
                labelled: !XK,
                open: iK,
                children: [!XK && RK, XK && rK.featureFlags.useSocialFeatures && (0, aw.jsx)(iU, {
                  page: cK.q.SOCIAL,
                  icon: "user-group",
                  name: aK("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: iK && (0, aw.jsx)(WU.e, {})
                }), iK && (0, aw.jsx)(aU, {
                  inGame: XK
                }), XK && RK, !XK && (0, aw.jsx)(fW, {
                  onPressEarly: () => {
                    WK(!0)
                  }
                }), (0, aw.jsx)(VU, {}), XK && (0, aw.jsx)(rU, {}), XK && (0, aw.jsx)(QU, {})]
              })]
            }), (0, aw.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [vK && (0, aw.jsx)(HW, {}), (0, aw.jsx)(XU, {
                inGame: XK,
                keyBadge: iK
              })]
            })]
          })]
        });
      return (0, aw.jsxs)(aw.Fragment, {
        children: [PK, UK && (0, aw.jsx)(eW, {
          onBack: () => {
            WK(!1)
          }
        })]
      })
    }
    const sU = (0, pK.memo)((function(KK) {
      let {
        open: wK,
        show: iK
      } = KK;
      return (0, UU.e)(wK, {
        idleOnly: !0
      }) ? (0, aw.jsx)(vU, {
        show: iK,
        open: wK
      }) : null
    }));
    iK(5504);
    var jU = iK(5781),
      tU = iK(2076),
      RU = iK(4894),
      cU = iK(5533),
      PU = iK(5514),
      uU = iK(1983),
      YU = iK(5710),
      qU = iK(5535),
      gU = iK(5824),
      IU = iK(4088),
      LU = iK(6048),
      HU = iK(4082),
      hU = iK(3295),
      NU = iK(7934),
      bU = iK(5561);
    const CU = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function DU(KK, wK) {
      const [aK] = (0, pK.useState)(hU.f), [AK, XK] = (0, pK.useState)(!1);
      aK && wK && !AK && XK(!0),
        function(KK) {
          const wK = (0, IK.A)(),
            aK = KK && !wK;
          (0, pK.useEffect)((() => {
            if (!aK) return;
            let KK = null,
              wK = null,
              pK = null;
            const AK = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, bU.getBillingClient)().purchaseUnderWay,
              XK = () => {
                var iK;
                null === (iK = pK) || void 0 === iK || iK(), pK = null, null !== KK && (clearTimeout(KK), KK = null), null !== wK && (clearTimeout(wK), wK = null)
              },
              VK = () => {
                (0, NU.h)(!1), (0, NU.g)(!1), XK(), KK = setTimeout((() => {
                  KK = null, pK = (0, BQ.f)((() => {
                    pK = null, AK() ? VK() : ((0, NU.h)(!0), wK = setTimeout((() => {
                      wK = null, pK = (0, BQ.f)((() => {
                        pK = null, AK() ? VK() : (0, NU.g)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => iK(7925))).then((KK => {
                      KK.startBackgroundGameSetup()
                    }), (KK => {
                      console.warn("Background game setup: its chunk failed to load", KK)
                    })))
                  }))
                }), 2e3)
              };
            for (const iK of CU) window.addEventListener(iK, VK, {
              capture: !0,
              passive: !0
            });
            return VK(), () => {
              for (const KK of CU) window.removeEventListener(KK, VK, {
                capture: !0
              });
              XK(), (0, NU.h)(!1), (0, NU.g)(!1)
            }
          }), [aK])
        }(aK && AK && KK)
    }
    var JU = iK(4031),
      MU = iK(5994),
      OU = iK(6018),
      dU = iK(6037),
      fU = iK(6039);

    function eU(KK) {
      let {
        giftRecipient: wK,
        selfName: iK,
        inputRef: pK,
        pickerRef: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), XK = (0, fU.g)(), {
        suggestions: VK,
        loaded: rK
      } = (0, fU.j)({
        selfName: iK,
        max: XK ? void 0 : 0
      }), {
        query: WK,
        via: UK,
        recipient: vK,
        recipientCosmetics: sK
      } = wK, jK = WK.trim().toLowerCase(), tK = "search" !== UK && jK ? VK.find((KK => KK.name.toLowerCase() === jK)) : void 0, RK = "" !== jK && !tK, {
        showPicker: cK,
        showChooseFriendLink: PK,
        typeNameInstead: uK,
        chooseFriendInstead: YK
      } = (0, fU.e)({
        pickerOn: XK,
        suggestions: VK,
        loaded: rK,
        typedName: RK,
        friendChosen: void 0 !== tK,
        inputRef: pK
      }), qK = (0, aw.jsx)(OU.b, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: AK("socialBar:enterPlayerName"),
        giftRecipient: wK,
        inputRef: pK,
        text: WK
      });
      return XK ? cK ? (0, aw.jsx)(dU.e, {
        className: "CosmeticShopGiftPicker",
        handleRef: aK,
        suggestions: VK,
        loaded: rK,
        chosenName: null !== (gK = null === tK || void 0 === tK ? void 0 : tK.name) && void 0 !== gK ? gK : null,
        chosenCosmetics: tK ? sK : null,
        pending: void 0 !== tK && "pending" === vK.status,
        onChoose: KK => {
          "gift" !== (0, IU.l)(WK) && (0, dK.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), wK.choose(KK.name, KK.kind)
        },
        onTypeNameInstead: uK
      }) : (0, aw.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [qK, PK && (0, aw.jsx)(dU.c, {
          onClick: () => {
            YK(), RK && wK.clear()
          }
        })]
      }) : qK;
      var gK
    }
    var oU = iK(5965),
      FU = iK(5783),
      ZU = iK(2086),
      xU = iK(7218),
      yU = iK(6679),
      zU = iK(6305);

    function SU(KK) {
      let {
        wearer: wK
      } = KK;
      return (0, aw.jsx)(zU.e, {
        className: "HyperRankShowcase",
        wearer: wK,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var mU = iK(5943),
      TU = iK(3705);
    const GU = iK.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function EU() {
      (0, TU.i)(GU, {
        lowPriority: !1
      })
    }

    function kU() {
      const {
        t: KK
      } = (0, QK.C)(), [wK, iK] = (0, pK.useState)("starting"), aK = (0, pK.useRef)(null), AK = (0, Ti.e)(), XK = (0, pK.useRef)(null), VK = (0, pK.useCallback)((() => {
        const KK = aK.current;
        null !== KK.error && KK.load();
        const wK = KK.play();
        XK.current = wK, wK.catch((KK => {
          (0, xU.b)("Failed to play Super Rank video", KK), AK.current && XK.current === wK && iK("failed")
        }))
      }), [AK]);
      return (0, pK.useEffect)((() => {
        const KK = aK.current;
        let wK;

        function iK() {
          clearTimeout(wK), wK = setTimeout(VK, 3e3)
        }
        return VK(), KK.addEventListener("ended", iK), () => {
          clearTimeout(wK), KK.removeEventListener("ended", iK)
        }
      }), [VK]), (0, aw.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, aw.jsx)("video", {
          ref: aK,
          src: `${Si.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: GU,
          muted: !0,
          playsInline: !0,
          controls: "playing" === wK,
          onPlaying: () => {
            iK("playing")
          },
          onError: () => {
            iK("failed")
          }
        }), ("failed" === wK || "loading" === wK) && (0, aw.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, aw.jsx)(kK.f, {
            ariaLabel: KK("general:play"),
            loading: "loading" === wK,
            onClick: () => {
              iK("loading"), VK()
            },
            touchPressOn: "pointerup",
            children: (0, aw.jsx)(lK.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function lU(KK) {
      let {
        tierId: wK,
        wearer: iK,
        onBack: pK,
        cta: aK,
        recipient: AK,
        afterCta: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), rK = "hyper" === (0, Nw.q)(wK).look;
      return (0, aw.jsxs)("div", {
        className: ji()("StoreSuperRankDetail", {
          StoreHyperRankDetail: rK
        }),
        children: [(0, aw.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, aw.jsx)(kK.b, {
            className: "StoreDetailBackButton",
            onClick: pK,
            padBack: !0,
            showPress: !0,
            children: VK("general:back")
          }), (0, aw.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, aw.jsx)(Nw.i, {
              tierId: wK
            })
          }), AK]
        }), (0, aw.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [rK && (0, aw.jsx)(SU, {
            wearer: iK
          }), !rK && (0, aw.jsx)(kU, {}), (0, aw.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [rK && (0, aw.jsx)(mU.b, {}), !rK && (0, aw.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, aw.jsx)(yU.d, {
                tierId: wK
              })
            }), (0, aw.jsxs)("div", {
              className: "StoreTileActions",
              children: [aK, XK]
            })]
          })]
        })]
      })
    }
    var nU = iK(6084),
      BU = iK(5792);

    function Kv() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, aw.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, aw.jsxs)("li", {
          children: [(0, aw.jsx)(lK.b, {
            name: "check"
          }), (0, aw.jsx)(oU.g, {
            text: KK("store:colourfulNames")
          })]
        }), (0, aw.jsxs)("li", {
          children: [(0, aw.jsx)(lK.b, {
            name: "check"
          }), KK("store:perkCapes")]
        }), (0, aw.jsxs)("li", {
          children: [(0, aw.jsx)(lK.b, {
            name: "check"
          }), KK((0, dw.c)().key)]
        }), (0, aw.jsxs)("li", {
          children: [(0, aw.jsx)(lK.b, {
            name: "check"
          }), KK("store:perkFriends", {
            count: (0, Dw.b)(["super"])
          })]
        })]
      })
    }

    function wv(KK, wK) {
      return 1 === wK ? KK("store:oneDayLeft") : KK("store:daysLeft", {
        days: wK
      })
    }

    function iv(KK) {
      let {
        daysLeft: wK,
        totalDays: iK,
        urgent: pK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)(), AK = iK > 0 ? Math.min(1, Math.max(.03, wK / iK)) : 1;
      return (0, aw.jsxs)("div", {
        className: ji()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: pK
        }),
        children: [(0, aw.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: wv(aK, wK)
        }), (0, aw.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, aw.jsx)("i", {
            style: {
              width: 100 * AK + "%"
            }
          })
        })]
      })
    }

    function pv(KK) {
      var wK;
      let {
        state: iK,
        urgent: aK,
        daysLeft: AK,
        totalDays: XK,
        recipientHasSuperRank: VK,
        busy: rK,
        highlight: WK,
        onOpen: UK,
        onAct: vK,
        onNeedRecipient: sK,
        wearer: jK,
        live: tK,
        portrait: RK,
        half: cK = !1
      } = KK;
      const {
        t: PK
      } = (0, QK.C)(), uK = Date.now(), YK = (0, Nw.v)(uK), qK = "hyper" === YK.look, gK = (0, mX.d)(), IK = qK ? void 0 : EU, LK = (0, oU.j)(iK), HK = (0, Nw.y)(uK), {
        days: hK
      } = HK.product, NK = PK("store:recipientHasSuperRank", {
        giftDays: hK
      }), bK = null === (wK = Wi("subscribed" === iK)) || void 0 === wK ? void 0 : wK.text, CK = qK && !LK && "subscribed" !== iK && "pending" !== iK && (0, ii.subscriptionsSold)(), [DK, JK] = (0, pK.useState)(!0), [MK, OK] = (0, pK.useState)(!1), dK = (0, pK.useContext)(nU.b), fK = (0, pK.useRef)(null);
      return (0, BU.d)(fK), (0, aw.jsx)(Ri.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: ji()("StoreTile StoreSuperRankTile", {
          StoreTileGift: LK,
          BoxLiftByOffset: LK,
          StoreSuperRankTileUrgent: aK,
          StoreSuperRankTileWithChip: VK,
          StoreSuperRankTileGiftReady: "gift" === iK,
          StoreHyperRankTile: qK,
          StoreHyperRankTileHalf: cK,
          StoreHyperRankTileButtonsAside: cK || null === gK,
          StoreHyperRankTileInGameAds: cK && (0, dw.f)(),
          StoreHyperRankTileWeekly: CK && MK
        }),
        ...(0, oU.i)(PK(YK.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: IK,
        onFocus: IK,
        onClick: UK,
        children: (0, aw.jsxs)("div", {
          className: "StoreTileClip",
          children: [qK && (0, aw.jsx)(zU.e, {
            className: "StoreHyperRankTileStage",
            wearer: jK,
            active: tK && !dK,
            turnable: !0
          }), !qK && (0, aw.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${YK.artUrl})`
            }
          }), LK && (0, aw.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, aw.jsxs)("div", {
            className: "StoreTileContent",
            children: [VK && (0, aw.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: NK,
              children: NK
            }), (0, aw.jsx)("div", {
              ref: fK,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, aw.jsx)(Nw.i, {
                tierId: (0, bw.j)(uK).id
              })
            }), LK && (0, aw.jsx)("div", {
              className: "StoreTilePitch",
              children: PK("store:giftPitch", {
                days: hK
              })
            }), "recharge" === iK && (0, aw.jsx)(iv, {
              daysLeft: AK,
              totalDays: XK,
              urgent: aK
            }), bK && (0, aw.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, aw.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: bK
              })
            }), qK && (0, aw.jsx)(mU.c, {
              portrait: RK,
              summary: cK
            }), !qK && (0, aw.jsx)(Kv, {}), (0, aw.jsxs)("div", {
              className: "StoreTileActions",
              children: [CK && (0, aw.jsx)(vi.b, {
                onOfferedChange: JK,
                onWeeklyShownChange: OK,
                advertisesPass: !0
              }), (0, ZU.f)(HK.product.tierId, uK) && (0, aw.jsx)(oU.h, {
                state: iK,
                item: "superRank",
                price: HK.price,
                busy: rK,
                highlight: WK,
                quiet: CK && DK,
                onAct: vK,
                onNeedRecipient: sK
              }), "needsRecipient" === iK && (0, aw.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: PK("store:pickRecipientFirst")
              }), aK && (0, aw.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === AK ? PK((0, dw.c)().endsInOneDayKey) : PK((0, dw.c)().endsInDaysKey, {
                  days: AK
                })
              })]
            })]
          })]
        })
      })
    }
    var av = iK(2073),
      Av = iK(1350),
      Xv = iK(5921),
      Vv = iK(1995),
      rv = iK(2083),
      Qv = iK(39887);

    function Wv(KK) {
      let {
        character: wK,
        drawn: iK,
        onDrawn: aK
      } = KK;
      const AK = (0, pK.useRef)(null);
      if ((0, pK.useContext)(nU.b)) return null;
      const XK = (0, Qv.b)(wK);
      return (0, aw.jsx)("div", {
        className: ji()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: iK
        }),
        children: (0, aw.jsx)(uW.d, {
          ref: AK,
          framing: "store",
          turntableFromYaw: iK ? XK.yaw : null,
          loadingCover: iK,
          onReady: () => {
            var KK, iK;
            null === (KK = AK.current) || void 0 === KK || KK.setOrbit(XK), null === (iK = AK.current) || void 0 === iK || iK.setAllCosmetics(rv.d[wK].cosmetics)
          },
          onDrawn: aK
        })
      })
    }
    var Uv = iK(5755),
      vv = iK(5758);
    const sv = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      jv = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function tv(KK) {
      var wK;
      let {
        tile: iK,
        seasonPass: aK,
        canGoLive: AK,
        live: XK,
        busy: VK,
        highlight: rK,
        onLiveStart: WK,
        onLiveEnd: UK,
        onOpen: vK,
        onAct: sK,
        onNeedRecipient: jK
      } = KK;
      const {
        t: tK
      } = (0, QK.C)(), {
        pack: RK,
        state: cK
      } = iK, PK = tU.c[RK], uK = (0, tU.f)(RK), YK = (0, JU.r)(RK), qK = YU.m[YK], gK = jv.has(YK), {
        tier: IK
      } = PK, LK = (0, vv.j)(RK), HK = "legendary" === IK || "mythic" === IK || "ultra" === IK, hK = (0, pK.useRef)(null);
      (0, Vv.b)(hK, "epic" === IK || HK || gK);
      const [NK, bK] = (0, pK.useState)(!1);
      return !XK && NK && bK(!1), (0, aw.jsx)(Ri.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: hK,
        className: ji()("StoreCharacterCard", sv[IK], {
          StoreCharacterCardOwned: "owned" === cK || "recipientOwns" === cK,
          StoreCharacterCardGift: (0, oU.j)(cK),
          BoxLiftByOffset: (0, oU.j)(cK),
          StoreCharacterCardItem: void 0 === uK
        }),
        onPointerMove: KK => {
          "mouse" !== KK.pointerType || 0 === KK.movementX && 0 === KK.movementY || !AK || XK || void 0 === uK || WK()
        },
        onPointerLeave: UK,
        children: (0, aw.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, aw.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: qK && (0, aw.jsx)(qK, {
              simple: !0
            })
          }), HK && (0, aw.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, aw.jsxs)(jw.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, av.g)({
              kind: "pack",
              pack: RK
            }, Date.now()),
            "data-store-item": RK,
            onClick: KK => {
              (0, Av.d)(KK) && (KK.preventDefault(), vK())
            },
            children: [(0, aw.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, aw.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, aw.jsx)("div", {
                className: ji()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: NK
                }),
                style: {
                  backgroundImage: `url(${(0,JU.z)(RK)})`
                }
              }), XK && void 0 !== uK && (0, aw.jsx)(Wv, {
                character: uK,
                drawn: NK,
                onDrawn: () => {
                  bK(!0)
                }
              })]
            }), (0, aw.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (wK = PK.displayName) && void 0 !== wK ? wK : RK
            }), (0, aw.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, aw.jsx)(Uv.e, {
                tier: IK
              }), LK.length > 0 && (0, aw.jsx)("span", {
                className: ji()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: LK.length > 1
                }),
                children: LK.map((KK => {
                  let {
                    icon: wK,
                    label: iK
                  } = KK;
                  return (0, aw.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, aw.jsx)(lK.b, {
                      name: wK,
                      className: "StoreCharacterAnimatedIcon"
                    }), iK]
                  }, wK)
                }))
              }), null !== aK && (0, Xv.P)(aK, RK) && (0, aw.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: tK("store:inBlockPass", {
                  emoji: aK.emoji
                })
              })]
            })]
          }), (0, aw.jsx)("div", {
            className: "StoreCharacterScrim"
          }), gK && (0, aw.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, aw.jsx)(SW, {})
          }), (0, aw.jsx)(vv.b, {
            labels: LK,
            iconOnly: !0,
            className: ji()({
              PackAnimationBadgesBelowOwned: "owned" === cK
            })
          }), "owned" === cK && (0, aw.jsx)("span", {
            className: "StoreCharacterOwned",
            title: tK("general:owned"),
            "aria-label": tK("general:owned"),
            children: (0, aw.jsx)(lK.b, {
              name: "check"
            })
          }), (0, aw.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, aw.jsx)(oU.h, {
              state: cK,
              item: RK,
              price: (0, RU.e)(RK),
              busy: VK,
              highlight: rK,
              onAct: sK,
              onNeedRecipient: jK
            })
          })]
        })
      })
    }

    function Rv(KK) {
      let {
        tiles: wK,
        busy: iK,
        highlightItem: aK,
        onOpen: AK,
        onAct: XK,
        onNeedRecipient: VK,
        livePack: rK,
        setLivePack: QK
      } = KK;
      const [WK] = (0, pK.useState)(hU.f), UK = (0, mX.d)();
      return (0, aw.jsx)("div", {
        className: "StoreCharacterGrid",
        children: wK.map((KK => (0, aw.jsx)(tv, {
          tile: KK,
          seasonPass: UK,
          canGoLive: !WK,
          live: rK === KK.pack,
          busy: iK,
          highlight: aK === KK.pack,
          onLiveStart: () => {
            QK(KK.pack)
          },
          onLiveEnd: () => {
            QK((wK => wK === KK.pack ? null : wK))
          },
          onOpen: () => {
            AK(KK.pack)
          },
          onAct: () => {
            XK(KK.pack)
          },
          onNeedRecipient: VK
        }, KK.pack)))
      })
    }
    const cv = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Pv = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var uv = iK(755);
    const Yv = new URLSearchParams(window.location.search).has("storeFeatured"),
      qv = Yv || "featured" === uv.c.store_featured_v1;
    var gv = iK(39899),
      Iv = iK(10919),
      Lv = iK(10924),
      Hv = iK(10915),
      hv = iK(4945);
    const Nv = [
      [1],
      [2],
      [1, 2],
      [1, 2, 1],
      [2, 3],
      [1, 2, 3],
      [3, 4],
      [3, 2, 3],
      [2, 3, 4],
      [1, 2, 3, 4]
    ];

    function bv(KK) {
      let {
        count: wK,
        lit: iK = wK
      } = KK;
      const pK = Nv[Math.min(wK, 10) - 1];
      let aK = 0;
      return (0, aw.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": pK.length,
          "--clusterWidest": Math.max(...pK)
        },
        "aria-hidden": !0,
        children: pK.map(((KK, wK) => (0, aw.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: KK
          }, (() => {
            const KK = aK++;
            return (0, aw.jsx)("img", {
              className: ji()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: KK >= iK
              }),
              style: {
                "--coreIndex": KK
              },
              src: hv.b,
              alt: "",
              draggable: !1
            }, KK)
          }))
        }, wK)))
      })
    }

    function Cv() {
      return (0, aw.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((KK, wK) => (0, aw.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * wK + 22.5 + "deg"
          }
        }, wK)))
      })
    }
    var Dv = iK(10890);

    function Jv(KK) {
      let {
        cluster: wK,
        burstFrom: iK = null,
        children: pK
      } = KK;
      return (0, aw.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, aw.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, aw.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== iK && performance.now() - iK < 1200 && (0, aw.jsx)(Cv, {}, iK), (0, aw.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((KK, wK) => (0, aw.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, wK)))
          }), wK]
        }), (0, aw.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: pK
        })]
      })
    }

    function Mv(KK, wK) {
      return iK => {
        let {
          game: pK,
          fewestCores: aK
        } = iK;
        return aK <= KK && !wK.some((KK => {
          let {
            schematicId: wK
          } = KK;
          return wK === pK.schematicId
        }))
      }
    }

    function Ov(KK) {
      let {
        games: wK,
        joinable: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return 0 === wK.length ? null : (0, aw.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, aw.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: pK("memberCores:storeGames")
        }), (0, aw.jsx)(Dv.c, {
          games: wK,
          layout: "card",
          joinable: iK,
          analyticsValue: "game",
          onClick: jK.d
        })]
      })
    }

    function dv(KK) {
      var wK, iK;
      let {
        offer: {
          games: aK,
          levels: AK
        },
        active: XK,
        waiting: VK,
        onSubscribed: rK,
        onNoneSold: WK
      } = KK;
      const {
        t: UK
      } = (0, QK.C)(), {
        plans: vK,
        loadFailed: sK,
        retry: jK,
        purchaseUnderWay: tK,
        subscribeHeld: RK,
        notice: cK,
        subscribePlan: PK
      } = (0, Hi.e)(Uw.b), [uK, YK] = (0, pK.useState)(null), qK = 0 === (null === vK || void 0 === vK ? void 0 : vK.length) && null === cK;
      (0, pK.useEffect)((() => {
        qK && WK()
      }), [qK, WK]);
      const gK = null !== (wK = null === (iK = (0, Iv.h)(vK, uK)) || void 0 === iK ? void 0 : iK.cores) && void 0 !== wK ? wK : AK[0];
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(Jv, {
          cluster: (0, aw.jsx)(bv, {
            count: gK
          }, gK),
          children: (0, Ew.I)(gK)
        }), (0, aw.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [sK && (0, aw.jsx)(Iv.e, {
            retry: jK
          }), !sK && (0, aw.jsx)(Iv.d, {
            plans: VK ? null : vK,
            loadingLevels: AK,
            Lj: {
              cores: uK,
              set: YK
            },
            actionLabel: KK => UK("payments:subscribe", {
              price: KK
            }),
            busy: tK,
            paymentPending: RK,
            notice: cK,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: KK => {
              PK(KK, "memberCores").then((KK => {
                "completed" === (null === KK || void 0 === KK ? void 0 : KK.kind) && rK()
              }))
            }
          })]
        }), (0, aw.jsx)(Ov, {
          games: aK,
          joinable: Mv(gK, XK)
        })]
      })
    }

    function fv(KK) {
      var wK, iK, aK;
      let {
        games: AK,
        mine: XK,
        subscription: VK,
        awaitingCores: rK,
        arrivedAt: WK,
        canJoin: UK
      } = KK;
      const {
        t: vK
      } = (0, QK.C)(), sK = (0, Hi.j)(VK), [tK, RK] = (0, pK.useState)(null), cK = null !== (wK = null === XK || void 0 === XK ? void 0 : XK.ownedCores) && void 0 !== wK ? wK : 0, PK = null !== (iK = null === XK || void 0 === XK ? void 0 : XK.freeCores) && void 0 !== iK ? iK : 0, uK = cK > 0 && null !== tK && tK > cK && null !== sK && void 0 !== sK && sK.levels.includes(tK) ? tK : null, YK = null === uK ? 0 : uK - cK, qK = null !== (aK = null === XK || void 0 === XK ? void 0 : XK.active) && void 0 !== aK ? aK : [], gK = (0, aw.jsx)(Ov, {
        games: AK,
        joinable: Mv(PK + YK, qK)
      }, "games");
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsxs)(Jv, {
          burstFrom: WK,
          cluster: (0, aw.jsx)(bv, {
            count: null !== uK && void 0 !== uK ? uK : Math.max(cK, 1),
            lit: PK + YK
          }, `${cK}/${PK}/${uK}`),
          children: [null !== uK && (0, Ew.I)(uK), null === uK && null !== XK && cK > 0 && (0, aw.jsx)(Hv.e, {
            mine: XK,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === cK && rK && vK("creatorPurchase:awaitingCores")]
        }), UK && gK, (0, aw.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== sK && (0, aw.jsx)(Lv.e, {
            upgrading: sK,
            quiet: UK,
            Lj: {
              cores: tK,
              set: RK
            }
          }), (0, aw.jsx)(kK.h, {
            className: "StoreMemberCoresMine",
            to: bi.f,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: jK.d,
            children: vK("memberCores:title")
          })]
        }), !UK && gK]
      })
    }
    const ev = (0, pK.memo)((function(KK) {
      var wK, iK, aK, XK;
      let {
        offer: VK,
        onNoneSold: rK
      } = KK;
      const {
        t: WK
      } = (0, QK.C)(), UK = (0, pK.useRef)(null);
      (0, Vv.b)(UK);
      const {
        data: vK,
        failed: sK
      } = (0, Ii.g)(), jK = function(KK) {
        const [wK, iK] = (0, pK.useState)(null), aK = (0, pK.useRef)(null);
        return (0, pK.useEffect)((() => {
          null === KK ? iK(null) : null !== aK.current && KK > aK.current && iK(performance.now()), aK.current = KK
        }), [KK]), wK
      }(null === vK ? null : vK.ownedCores), tK = (0, kw.i)(Li.o, !0), {
        userContext: RK
      } = (0, AK.c)(), cK = (0, pK.useRef)(RK.whamm);
      cK.current = RK.whamm;
      const [PK, uK] = (0, pK.useState)(void 0), YK = PK === RK.whamm;
      (0, gv.c)({
        waiting: YK,
        store: Ii.d,
        data: vK,
        arrived: KK => {
          var wK;
          return (null !== (wK = null === KK || void 0 === KK ? void 0 : KK.ownedCores) && void 0 !== wK ? wK : 0) > 0
        },
        onArrived: () => {
          uK(void 0)
        },
        onGaveUp: () => {
          uK(void 0)
        }
      });
      const qK = (null !== (wK = null === vK || void 0 === vK ? void 0 : vK.ownedCores) && void 0 !== wK ? wK : 0) > 0 || null !== tK.subscription || YK,
        gK = VK.games.some(Mv(null !== (iK = null === vK || void 0 === vK ? void 0 : vK.freeCores) && void 0 !== iK ? iK : 0, null !== (aK = null === vK || void 0 === vK ? void 0 : vK.active) && void 0 !== aK ? aK : []));
      return (0, aw.jsxs)(Ri.d, {
        ref: UK,
        level: 3,
        size: "medium",
        surface: "content",
        className: ji()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: gK
        }),
        "data-store-item": "memberCores",
        children: [(0, aw.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, aw.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, aw.jsx)(lK.b, {
              name: "gamepad"
            }), WK("memberCores:stepJoin")]
          }), (0, aw.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, aw.jsx)(lK.b, {
              name: "star"
            }), WK("memberCores:stepPerks")]
          })]
        }), !qK && (0, aw.jsx)(dv, {
          offer: VK,
          active: null !== (XK = null === vK || void 0 === vK ? void 0 : vK.active) && void 0 !== XK ? XK : [],
          waiting: !tK.loaded && !tK.loadFailed || null === vK && !sK,
          onSubscribed: () => {
            uK(cK.current), tK.reload()
          },
          onNoneSold: rK
        }), qK && (0, aw.jsx)(fv, {
          games: VK.games,
          mine: vK,
          subscription: tK,
          awaitingCores: YK,
          arrivedAt: jK,
          canJoin: gK
        })]
      })
    }));
    var ov = iK(39903),
      Fv = iK(4927),
      Zv = iK(39909),
      xv = iK(4907),
      yv = iK(4915);

    function zv() {
      (0, yv.g)(), oi()
    }

    function Sv() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, aw.jsxs)(Ri.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, aw.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, aw.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: Zv.g,
            alt: "",
            draggable: !1
          }), (0, aw.jsx)(lK.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, aw.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: KK("giftCard:subline")
        }), (0, aw.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, aw.jsxs)(kK.k, {
            className: "GiftCardStoreTileBuy",
            onClick: xv.e,
            ariaLabel: KK("giftCard:storeTileBuyLabel"),
            children: [KK("general:buy"), " ", (0, aw.jsx)(lK.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, aw.jsx)(kK._, {
            className: "GiftCardStoreTileRedeem",
            onClick: zv,
            children: KK("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var mv = iK(4033);

    function Tv() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, Ji.j)(), [iK, aK] = (0, pK.useState)(!1), AK = (0, pK.useCallback)((() => {
        aK(!0)
      }), []);
      return null === wK || iK ? null : (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(ov.d, {
          title: KK("memberCores:planName")
        }), (0, aw.jsx)(ev, {
          offer: wK,
          onNoneSold: AK
        })]
      })
    }

    function Gv(KK) {
      let {
        mountAtOnce: wK,
        children: iK
      } = KK;
      const aK = (0, pK.useRef)(null),
        [AK, XK] = (0, pK.useState)(wK),
        VK = (0, qW.e)();
      return (0, pK.useLayoutEffect)((() => {
        const KK = aK.current;
        KK && KK.getBoundingClientRect().top < KK.parentElement.getBoundingClientRect().bottom && XK(!0)
      }), []), AK || VK ? (0, aw.jsx)(aw.Fragment, {
        children: iK
      }) : (0, aw.jsx)("div", {
        ref: aK
      })
    }

    function Ev(KK) {
      const [wK, iK] = (0, pK.useState)(null), [aK, AK] = (0, pK.useState)(KK.hidden);
      aK !== KK.hidden && (AK(KK.hidden), KK.hidden || iK(null));
      const XK = (0, qW.e)(),
        VK = (0, pK.useRef)(!1);
      return (XK || KK.mountAtOnce || KK.hidden) && (VK.current = !0), VK.current ? (0, aw.jsx)(nU.b.Provider, {
        value: KK.hidden,
        children: (0, aw.jsx)(Bv, {
          ...KK,
          livePack: wK,
          setLivePack: iK
        })
      }) : (0, aw.jsx)(lv, {
        layout: KK.layout,
        portrait: KK.portrait,
        bundlesShown: null === KK.bundleGift || !(0, rK.isMobileApp)(),
        dailyDrop: !!KK.dailyDropTile,
        dealBanner: KK.dealBanner ? KK.dealPackCount : 0
      })
    }

    function kv(KK) {
      let {
        count: wK,
        className: iK
      } = KK;
      return (0, aw.jsx)(aw.Fragment, {
        children: Array.from({
          length: wK
        }, ((KK, wK) => (0, aw.jsx)("div", {
          className: ji()("StoreSkeletonBlock", iK)
        }, wK)))
      })
    }

    function lv(KK) {
      let {
        layout: wK,
        portrait: iK,
        bundlesShown: pK,
        dailyDrop: aK,
        dealBanner: AK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), {
        packTiles: VK,
        featuredTiles: rK,
        otherCharacterTiles: WK,
        featuredBand: UK,
        rankHalf: vK
      } = nv(wK, iK), sK = pK ? (0, mv.d)().length : 0, jK = null !== wK.superRank && (0, aw.jsx)("div", {
        className: ji()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, Nw.v)(Date.now()).look,
          StoreSkeletonRankHalf: vK,
          StoreSkeletonRankEnding: !vK && wK.superRank.urgent && (0, ii.subscriptionsSold)()
        })
      }), tK = (0, aw.jsx)(kv, {
        count: AK > 0 ? 1 : 0,
        className: ji()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: AK > 1
        })
      }), RK = (0, aw.jsx)(kv, {
        count: sK,
        className: "StoreSkeletonBundle"
      });
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(sK > 0 || aK || AK > 0) && (0, aw.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!aK && tK, (sK > 0 || aK) && (0, aw.jsxs)("div", {
            className: ji()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === sK
            }),
            children: [aK && (0, aw.jsx)(kv, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), aK && AK > 0 && (0, aw.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: tK
            }), sK > 0 && (0, aw.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: RK
            })]
          })]
        }), jK && !vK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(ov.d, {
            title: XK("store:rank")
          }), jK]
        }), UK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(ov.d, {
            title: XK("store:featured")
          }), (0, aw.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, aw.jsxs)("div", {
              className: ji()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: vK
              }),
              style: {
                "--featuredCount": rK.length
              },
              children: [vK && jK, (0, aw.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, aw.jsx)(kv, {
                  count: rK.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), VK.length > 0 && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(ov.d, {
            title: XK("store:bundles")
          }), (0, aw.jsx)("div", {
            className: "StorePackGrid",
            children: (0, aw.jsx)(kv, {
              count: VK.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, aw.jsx)(ov.d, {
          title: XK("store:characters")
        }), (0, aw.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, aw.jsx)(kv, {
            count: WK.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function nv(KK, wK) {
      const iK = KK.packs.filter((KK => void 0 === (0, tU.f)(KK.pack) && !(0, tU.i)(KK.pack))),
        pK = KK.packs.filter((KK => void 0 !== (0, tU.f)(KK.pack))),
        aK = KK.packs.filter((KK => (0, tU.i)(KK.pack))),
        {
          featured: AK,
          rest: XK
        } = qv ? function(KK, wK) {
          const iK = new Map(KK.map((KK => [KK.pack, KK]))),
            pK = KK => KK.flatMap((KK => {
              const wK = iK.get(KK);
              return wK ? [wK] : []
            })),
            aK = pK(cv),
            AK = wK ? aK.slice(0, aK.length - aK.length % 2) : aK,
            XK = new Set([...cv, ...Pv]),
            VK = KK.filter((KK => !XK.has(KK.pack)));
          return {
            featured: AK,
            rest: [...aK.slice(AK.length), ...pK(Pv), ...VK]
          }
        }(pK, wK) : {
          featured: [],
          rest: pK
        },
        VK = AK.length > 0;
      return {
        packTiles: iK,
        itemTiles: aK,
        featuredTiles: AK,
        otherCharacterTiles: XK,
        featuredBand: VK,
        rankHalf: VK && null !== KK.superRank && "hyper" === (0, Nw.v)(Date.now()).look
      }
    }
    const Bv = (0, pK.memo)(Ks, ((KK, wK) => wK.hidden));

    function Ks(KK) {
      let {
        layout: wK,
        livePack: iK,
        setLivePack: aK,
        mountAtOnce: AK,
        bundleGift: XK,
        superRankTotalDays: VK,
        busy: rK,
        highlightItem: WK,
        onOpen: UK,
        onAct: vK,
        onNeedRecipient: sK,
        dailyDropTile: jK,
        dealBanner: tK,
        rankWearer: RK,
        portrait: cK,
        memberCoresShown: PK
      } = KK;
      const {
        t: uK
      } = (0, QK.C)(), YK = (0, Fv.n)(), {
        packTiles: qK,
        itemTiles: gK,
        featuredTiles: IK,
        otherCharacterTiles: LK,
        featuredBand: HK,
        rankHalf: hK
      } = nv(wK, cK);
      (0, pK.useEffect)((() => {
        !Yv && (0, uv.e)("store_featured_v1") && (0, uv.h)("store_featured_v1")
      }), []);
      const NK = null === iK,
        bK = null !== wK.superRank && (0, aw.jsx)(pv, {
          state: wK.superRank.state,
          urgent: wK.superRank.urgent,
          daysLeft: wK.superRankDaysLeft,
          totalDays: VK,
          recipientHasSuperRank: wK.recipientHasSuperRank,
          wearer: RK,
          live: NK,
          portrait: cK,
          half: hK,
          busy: rK,
          highlight: "superRank" === WK,
          onOpen: () => {
            UK("superRank")
          },
          onAct: () => {
            vK("superRank")
          },
          onNeedRecipient: sK
        });
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(FU.c, {
          className: "StoreSuperGems",
          gift: XK,
          highlightSku: WK,
          leadingTile: jK,
          afterLeadingTile: tK
        }), bK && !hK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(ov.d, {
            title: uK("store:rank")
          }), bK]
        }), HK && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsx)(ov.d, {
            title: uK("store:featured")
          }), (0, aw.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, aw.jsxs)("div", {
              className: ji()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: hK
              }),
              style: {
                "--featuredCount": IK.length
              },
              children: [hK && bK, (0, aw.jsx)(Rv, {
                tiles: IK,
                busy: rK,
                highlightItem: WK,
                onOpen: UK,
                onAct: vK,
                onNeedRecipient: sK,
                livePack: iK,
                setLivePack: aK
              })]
            })
          })]
        }), (0, aw.jsxs)(Gv, {
          mountAtOnce: AK,
          children: [qK.length > 0 && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(ov.d, {
              title: uK("store:bundles")
            }), (0, aw.jsx)("div", {
              className: "StorePackGrid",
              children: qK.map((KK => (0, aw.jsx)(oU.e, {
                pack: KK.pack,
                state: KK.state,
                busy: rK,
                onOpen: () => {
                  UK(KK.pack)
                },
                onAct: () => {
                  vK(KK.pack)
                },
                onNeedRecipient: sK
              }, KK.pack)))
            })]
          }), (0, aw.jsxs)(Gv, {
            mountAtOnce: AK,
            children: [(0, aw.jsx)(ov.d, {
              title: uK("store:characters")
            }), (0, aw.jsx)(Rv, {
              tiles: LK,
              busy: rK,
              highlightItem: WK,
              onOpen: UK,
              onAct: vK,
              onNeedRecipient: sK,
              livePack: iK,
              setLivePack: aK
            }), gK.length > 0 && (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)(ov.d, {
                title: uK("store:premiumItems")
              }), (0, aw.jsx)(Rv, {
                tiles: gK,
                busy: rK,
                highlightItem: WK,
                onOpen: UK,
                onAct: vK,
                onNeedRecipient: sK,
                livePack: iK,
                setLivePack: aK
              })]
            }), YK && (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)(ov.d, {
                title: uK("giftCard:storeTileTitle")
              }), (0, aw.jsx)(Sv, {})]
            }), PK && (0, aw.jsx)(Tv, {})]
          })]
        })]
      })
    }
    var ws = iK(39462),
      ps = iK(4912);

    function as(KK) {
      let {
        giftName: wK,
        onChooseRecipient: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return wK ? (0, aw.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: pK("store:giftFor", {
          name: wK
        }),
        children: [IU.e, " ", pK("store:giftFor", {
          name: wK
        })]
      }) : (0, aw.jsxs)("div", {
        ...(0, kK.kb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: iK,
        children: [IU.e, " ", pK("store:chooseRecipient")]
      })
    }

    function As(KK) {
      return (0, bw.d)(Date.now()) ? (0, aw.jsx)(Vs, {
        ...KK
      }) : (0, aw.jsx)(Xs, {
        ...KK
      })
    }

    function Xs(KK) {
      let {
        state: wK,
        wearer: iK,
        mode: pK,
        giftName: aK,
        busy: AK,
        highlight: XK,
        purchaseError: VK,
        onBack: rK,
        onChooseRecipient: WK,
        onAct: UK
      } = KK;
      const {
        t: vK
      } = (0, QK.C)(), sK = Wi("gift" !== pK);
      return (0, aw.jsx)(lU, {
        tierId: hw.t.id,
        wearer: iK,
        onBack: rK,
        recipient: "gift" === pK && (0, aw.jsx)(as, {
          giftName: aK,
          onChooseRecipient: WK
        }),
        cta: (0, aw.jsx)(oU.h, {
          state: wK,
          item: "superRank",
          price: (0, Nw.y)(Date.now()).price,
          busy: AK,
          highlight: XK,
          onAct: UK,
          onNeedRecipient: WK
        }),
        afterCta: (0, aw.jsxs)(aw.Fragment, {
          children: [sK && (0, aw.jsx)("span", {
            className: "StoreTileNote",
            children: sK.text
          }), (null === sK || void 0 === sK ? void 0 : sK.manageUrl) && (0, aw.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: sK.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: KK => {
              (0, ps.f)(KK, sK.manageUrl)
            },
            children: vK("payments:manageSubscription")
          }), VK && (0, aw.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: vK(VK)
          })]
        })
      })
    }

    function Vs(KK) {
      let {
        state: wK,
        daysLeft: iK,
        wearer: aK,
        mode: AK,
        giftName: XK,
        busy: VK,
        highlight: rK,
        purchaseError: WK,
        onBack: UK,
        onChooseRecipient: vK,
        onAct: sK
      } = KK;
      const {
        t: jK
      } = (0, QK.C)(), tK = Date.now(), RK = "gift" !== AK, cK = RK && "subscribed" === wK, PK = RK && !cK && "pending" !== wK && (0, ii.subscriptionsSold)(), [uK, YK] = (0, pK.useState)(!0);
      return (0, aw.jsx)(lU, {
        tierId: hw.f.id,
        wearer: aK,
        onBack: UK,
        recipient: !RK && (0, aw.jsx)(as, {
          giftName: XK,
          onChooseRecipient: vK
        }),
        cta: (0, aw.jsxs)(aw.Fragment, {
          children: ["recharge" === wK && iK > 0 && (0, aw.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: wv(jK, iK)
          }), PK && (0, aw.jsx)(vi.b, {
            onOfferedChange: YK,
            prefetch: !0,
            advertisesPass: !0
          }), RK && (0, aw.jsx)(nw, {}), !cK && (0, ZU.f)(hw.f.id, tK) && (0, aw.jsx)(oU.h, {
            state: wK,
            item: "superRank",
            price: (0, Nw.y)(tK).price,
            busy: VK,
            highlight: rK,
            quiet: PK && uK,
            onAct: sK,
            onNeedRecipient: vK
          })]
        }),
        afterCta: WK && (0, aw.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: jK(WK)
        })
      })
    }
    var rs = iK(5730);
    var Qs = iK(5409);

    function Ws(KK) {
      let {
        state: wK,
        view: iK,
        claiming: aK,
        onOpen: AK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), VK = (0, pK.useRef)(null), rK = "ready" === iK.kind;
      return (0, Vv.b)(VK, rK), (0, aw.jsxs)(Ri.d, {
        level: 3,
        ref: VK,
        className: ji()("DailyDropTile", {
          DailyDropTileReady: rK
        }),
        children: [rK && (0, aw.jsx)(VV.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, aw.jsx)("div", {
          className: "DailyDropTileTitle",
          children: XK("dailyDrop:name")
        }), (0, aw.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, aw.jsx)(Qs.b, {
            className: "DailyDropTileBlock"
          }), (0, aw.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, aw.jsx)("span", {
              children: XK("dailyDrop:basicItems")
            }), " ", (0, aw.jsx)("span", {
              children: XK("dailyDrop:collected", {
                count: wK.collected.length,
                total: wK.total
              })
            })]
          })]
        }), "ready" === iK.kind && (0, aw.jsx)(kK.k, {
          className: "DailyDropTileOpen",
          onClick: AK,
          loading: aK,
          children: XK("dailyDrop:open")
        }), "waiting" === iK.kind && (0, aw.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: XK("dailyDrop:nextIn", {
            count: iK.hours
          })
        })]
      })
    }
    var Us = iK(3748);
    const vs = Math.PI / 180;

    function ss(KK) {
      return KK / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function ts(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const pK = (KK / (2 * Math.PI / iK) % iK + iK) % iK;
      let aK = null,
        AK = 1 / 0;
      for (let XK = 0; XK < iK; XK++) {
        if (!wK[XK]) continue;
        const KK = Math.abs(XK - pK),
          VK = Math.min(KK, iK - KK);
        VK < AK && (aK = XK, AK = VK)
      }
      return aK
    }

    function Rs(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const pK = ts(KK, wK, iK);
      if (null === pK) return KK;
      const aK = ss(pK, iK) - KK;
      return KK + aK - 2 * Math.PI * Math.round(aK / (2 * Math.PI))
    }
    const cs = 32;

    function Ps(KK) {
      if (0 === KK.width || 0 === KK.height) return !0;
      const wK = document.createElement("canvas");
      wK.width = cs, wK.height = cs;
      const iK = wK.getContext("2d", {
        willReadFrequently: !0
      });
      if (!iK) return !0;
      iK.drawImage(KK, 0, 0, cs, cs);
      const {
        data: pK
      } = iK.getImageData(0, 0, cs, cs);
      for (let aK = 3; aK < pK.length; aK += 4)
        if (pK[aK] > 0) return !1;
      return !0
    }

    function us(KK) {
      KK.width = 0, KK.height = 0
    }

    function Ys() {
      return "hidden" === document.visibilityState
    }
    async function qs(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Ys() ? new Promise((KK => {
          const wK = () => {
            Ys() || (document.removeEventListener("visibilitychange", wK), KK())
          };
          document.addEventListener("visibilitychange", wK)
        })) : Promise.resolve());
        const iK = Math.min(wK(), 1e3);
        if (iK <= 0) return null;
        const pK = await KK.captureFrame(iK);
        if (null !== pK || !Ys()) return null !== pK && Ps(pK) ? (us(pK), null) : pK
      }
    }
    async function gs(KK, wK) {
      const iK = performance.now();
      let pK = 0,
        aK = Ys() ? iK : null;
      const AK = () => {
          Ys() ? aK ??= performance.now() : null !== aK && (pK += performance.now() - aK, aK = null)
        },
        XK = () => {
          const KK = performance.now();
          return 3e3 - (KK - iK - pK - (null === aK ? 0 : KK - aK))
        };
      document.addEventListener("visibilitychange", AK);
      try {
        let iK = await qs(KK);
        for (; null === iK && wK() && XK() > 0;) iK = await qs(KK, XK);
        return iK
      } finally {
        document.removeEventListener("visibilitychange", AK)
      }
    }

    function Is(KK) {
      let {
        cosmetics: wK
      } = KK;
      return (0, aw.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, aw.jsx)(YW.b, {
          cosmetics: wK
        })
      })
    }

    function Ls(KK) {
      let {
        worn: wK,
        wa: iK,
        ia: aK,
        prompting: AK,
        className: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), rK = (0, pK.useRef)(null), [WK, UK] = (0, pK.useState)(null), [vK, sK] = (0, pK.useState)(!1), jK = (0, pK.useMemo)((() => ({
        ...wK,
        [iK]: aK
      })), [wK, iK, aK]), tK = (0, pK.useRef)([]), RK = (0, pK.useRef)(null), cK = (0, pK.useRef)(0), PK = (0, pK.useRef)(null), uK = (0, pK.useRef)(!0), YK = (0, pK.useCallback)((() => {
        const KK = RK.current,
          wK = tK.current,
          iK = ts(cK.current, wK),
          pK = null === iK ? null : wK[iK],
          aK = null === KK || void 0 === KK ? void 0 : KK.getContext("2d");
        KK && pK && aK && (KK.width === pK.width && KK.height === pK.height || (KK.width = pK.width, KK.height = pK.height), aK.clearRect(0, 0, KK.width, KK.height), aK.drawImage(pK, 0, 0))
      }), []);
      async function qK(KK, wK) {
        const iK = performance.now(),
          pK = () => rK.current === KK;
        let aK = 0;
        for (const AK of function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const wK = [],
              iK = new Set;
            for (let pK = KK / 2; pK >= 1 && Number.isInteger(pK); pK /= 2)
              for (let aK = 0; aK < KK; aK += pK) iK.has(aK) || (iK.add(aK), wK.push(aK));
            for (let pK = 0; pK < KK; pK++) iK.has(pK) || wK.push(pK);
            return wK
          }()) {
          if (!pK()) break;
          KK.turnCamera(ss(AK));
          const iK = 0 === AK ? await gs(wK, pK) : await qs(wK);
          if (!pK()) {
            null !== iK && us(iK);
            break
          }
          if (null !== iK) tK.current[AK] = iK, aK++, 0 === AK && UK("stills");
          else if (0 === AK) break
        }
        aK > 0 && console.info(`Lucky Skin Block's Before: ${aK} stills in ${Math.round(performance.now()-iK)} ms`)
      }

      function gK(KK) {
        var wK, iK;
        (null === (wK = PK.current) || void 0 === wK ? void 0 : wK.pointerId) === KK.pointerId && (PK.current = null, uK.current || (cK.current = Rs(cK.current, tK.current), YK(), null === (iK = rK.current) || void 0 === iK || iK.turnCamera(cK.current)))
      }(0, pK.useEffect)((() => {
        "stills" === WK && YK()
      }), [WK, YK]), (0, pK.useEffect)((() => () => {
        for (const KK of tK.current) KK && us(KK);
        tK.current = []
      }), []);
      const IK = AK,
        LK = IK ? {
          onPointerDown: KK => {
            null === PK.current && (KK.currentTarget.setPointerCapture(KK.pointerId), PK.current = {
              pointerId: KK.pointerId,
              startX: KK.clientX,
              startTurn: cK.current
            })
          },
          onPointerMove: KK => {
            const wK = PK.current;
            var iK;
            null !== wK && wK.pointerId === KK.pointerId && (cK.current = wK.startTurn - (KK.clientX - wK.startX) * vs, YK(), uK.current || null === (iK = rK.current) || void 0 === iK || iK.turnCamera(cK.current))
          },
          onPointerUp: gK,
          onPointerCancel: gK
        } : {};
      return (0, aw.jsxs)("div", {
        className: ji()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: IK
        }, XK),
        children: [(0, aw.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, aw.jsxs)(Ri.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...LK,
            children: ["stills" === WK && (0, aw.jsx)("canvas", {
              ref: RK,
              className: "DailyDropRevealBeforeStill"
            }), "head" === WK && (0, aw.jsx)(Is, {
              cosmetics: wK
            }), null === WK && (0, aw.jsx)(ZX.g, {
              outfit: wK
            })]
          }), (0, aw.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: VK("dailyDrop:before")
          })]
        }), (0, aw.jsx)(lK.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, aw.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, aw.jsxs)(Ri.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, aw.jsx)("div", {
              className: ji()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: vK
              }),
              children: (0, aw.jsx)(uW.d, {
                ref: rK,
                loadingCover: !1,
                onReady: () => {
                  var KK, iK;
                  null === (KK = rK.current) || void 0 === KK || KK.resetCamera(), null === (iK = rK.current) || void 0 === iK || iK.setAllCosmetics(wK)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const KK = rK.current;
                      if (!KK) return;
                      const wK = KK.getDevTools();
                      try {
                        wK && await qK(KK, wK)
                      } catch (AK) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", AK)
                      } finally {
                        uK.current = !1
                      }
                      if (rK.current !== KK) return;
                      tK.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Cp.t)("daily_drop.before_head", "no_front_still"), UK("head")), null === PK.current && (cK.current = Rs(cK.current, tK.current)), KK.turnCamera(cK.current), YK(), KK.updateCosmetic(iK, aK);
                      const pK = new Promise((KK => {
                        setTimeout(KK, 1e4)
                      }));
                      await Promise.race([KK.ensureReadyForCapture(iK), pK]).catch((KK => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", KK)
                      })), rK.current === KK && sK(!0)
                    }()
                  }))
                }
              })
            }), !vK && (0, aw.jsx)(ZX.g, {
              outfit: jK
            }), (0, aw.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...LK
            })]
          }), (0, aw.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: VK("dailyDrop:after")
          })]
        })]
      })
    }
    const Hs = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      hs = {
        opening: 900,
        shrinking: 700
      };

    function Ns(KK) {
      let {
        drop: wK,
        onClose: iK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)(), {
        userContext: XK
      } = (0, AK.c)(), {
        state: VK,
        view: rK
      } = (0, Cp.v)(), [WK, UK] = (0, pK.useState)("closed"), [vK] = (0, pK.useState)((() => ({
        ...XK.getPlayerCosmetics()
      }))), [tK] = (0, pK.useState)((() => (0, Cp.k)(wK, vK))), [RK, PK] = (0, pK.useState)(!1), [uK, YK] = (0, pK.useState)(!1), [qK] = (0, pK.useState)((() => null === VK ? Promise.resolve(null) : Op(VK))), [gK, IK] = (0, pK.useState)(null), HK = (0, Ti.e)(), {
        gameState: hK
      } = (0, sK.t)(["gameState"]);
      async function NK() {
        const KK = await qK;
        HK.current && (null === KK ? (iK(), async function(KK) {
          let wK = null;
          try {
            const iK = await Mp();
            null === KK || KK.remindersOn || null !== LK.f.getItem(iK) || (wK = iK)
          } catch (pK) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", pK)
          }
          if (null === wK) return void await (0, Dp.l)("dailyDrop");
          const iK = wK;
          await (0, Dp.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              LK.f.setItem(iK, !0), fp(null)
            }
          })
        }(VK)) : ((0, Dp.g)(), IK(KK), UK("remind")))
      }

      function bK(KK) {
        null !== gK && function(KK, wK) {
          LK.f.setItem(KK.askedKey, !0), (0, hp.n)(), (0, Cp.t)("daily_drop.remind", wK ? "yes" : "no"), wK && fp(KK.requester)
        }(gK, KK), iK()
      }(0, pK.useEffect)((() => {
        (0, Cp.t)("daily_drop.reveal_step", WK)
      }), [WK]), (0, pK.useEffect)((() => {
        const KK = hs[WK];
        if (void 0 === KK) return;
        const wK = setTimeout((() => {
          UK(Hs[WK])
        }), KK);
        return () => {
          clearTimeout(wK)
        }
      }), [WK]);
      const CK = aK(`dailyDrop:kind_${tK.wa}`),
        DK = VK && aK("dailyDrop:collected", {
          count: VK.collected.length,
          total: VK.total
        }),
        JK = "revealed" === WK || "shrinking" === WK,
        MK = "equip" !== WK && "remind" !== WK;
      return (0, aw.jsx)(lX.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === WK ? () => {
          bK(!1)
        } : iK,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, aw.jsxs)(Ri.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: ji()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === WK,
            DailyDropRevealShrinking: "shrinking" === WK,
            DailyDropRevealFiguresShown: "shrinking" === WK || "equip" === WK || "remind" === WK
          }),
          children: [(0, aw.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, aw.jsx)(Ls, {
              className: "DailyDropRevealStageFigures",
              worn: vK,
              wa: tK.wa,
              ia: tK.ia,
              prompting: !MK
            }), ("closed" === WK || "opening" === WK) && (0, aw.jsx)(Qs.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === WK
            }), JK && (0, aw.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, aw.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Us.i)(tK.wa,tK.ia).previewTex}.png`,
                alt: CK,
                draggable: !1
              })
            })]
          }), MK && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, aw.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: JK ? CK : aK("dailyDrop:name")
              }), "closed" === WK && (0, aw.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aK("dailyDrop:tapToOpen")
              }), "revealed" === WK && (0, aw.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aK("dailyDrop:tapToContinue")
              })]
            }), (0, aw.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": aK("closed" === WK ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                UK(Hs[WK])
              }
            })]
          }), "equip" === WK && (0, aw.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, aw.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: CK
            }), (0, aw.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aK("dailyDrop:equipQuestion")
            }), (0, aw.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, aw.jsx)(kK.f, {
                className: "DailyDropRevealButton",
                disabled: RK,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Cp.t)("daily_drop.not_now", wK), NK()
                },
                children: aK("dailyDrop:notNow")
              }), (0, aw.jsx)(kK.f, {
                className: "DailyDropRevealButton",
                loading: RK,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Cp.t)("daily_drop.equip", wK), PK(!0), YK(!1);
                    try {
                      await (0, Cp.h)(XK, tK.wa, tK.ia)
                    } catch (KK) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", KK), PK(!1), void YK(!0)
                    }
                    await NK()
                  }()
                },
                children: aK("dailyDrop:equip")
              })]
            }), uK && (0, aw.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: aK("dailyDrop:equipFailed")
            }), !(0, sK.h)(hK) && (0, aw.jsxs)(di.c, {
              disabled: RK,
              onClick: () => {
                var KK;
                (0, Cp.t)("daily_drop.customise", wK), KK = tK.wa, (0, SX.d)(), Tp.m.OU(GX, KK), jK.h.openPage(cK.q.CUSTOMISATION), iK()
              },
              children: [aK("dailyDrop:customise"), " ", (0, aw.jsx)(lK.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), DK && (0, aw.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [DK, "waiting" === (null === rK || void 0 === rK ? void 0 : rK.kind) && ` \xb7 ${aK("dailyDrop:nextInInline",{count:rK.hours})}`]
            })]
          }), "remind" === WK && (0, aw.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, aw.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aK("dailyDrop:remindTitle")
            }), (0, aw.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: aK("dailyDrop:remindSubtitle")
            }), (0, aw.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, aw.jsx)(kK.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  bK(!1)
                },
                children: aK("dailyDrop:remindNo")
              }), (0, aw.jsx)(kK.k, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  bK(!0)
                },
                children: aK("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var bs = iK(6109);

    function Cs(KK, wK) {
      const {
        t: iK
      } = (0, QK.C)(), aK = zW((0, Cp.v)().view), AK = function(KK, wK, iK) {
        const {
          state: aK,
          view: AK
        } = (0, Cp.v)(), [XK, VK] = (0, pK.useState)(!1), [rK, QK] = (0, pK.useState)(!1), [WK, UK] = (0, pK.useState)(null), vK = (0, pK.useRef)(null), sK = (0, pK.useRef)(!1), tK = wK && "ready" === (null === AK || void 0 === AK ? void 0 : AK.kind);
        (0, pK.useEffect)((() => {
          KK ? tK && !sK.current && (sK.current = !0, (0, Cp.t)("daily_drop.shown", "tile")) : sK.current = !1
        }), [KK, tK]), (0, pK.useEffect)((() => {
          KK || (qK(), QK(!1))
        }), [KK]);
        const RK = (0, pK.useRef)(!1),
          PK = null !== WK;
        (0, pK.useEffect)((() => {
          KK && !1 === iK ? RK.current ? jK.h.closePage(cK.q.COSMETIC_SHOP) : PK || jK.h.openPage(cK.q.CUSTOMISATION) : RK.current = KK && null === iK
        }), [KK, iK, PK]);
        const uK = (0, pK.useRef)(!1),
          YK = (0, pK.useRef)(KK);

        function qK() {
          null !== vK.current && (vK.current = null, UK(null))
        }
        return YK.current = KK, {
          state: aK,
          view: AK,
          claiming: XK,
          claimFailed: rK,
          reveal: WK,
          open: async function() {
            if (!uK.current) {
              uK.current = !0, VK(!0), QK(!1);
              try {
                const {
                  state: KK,
                  drop: wK
                } = await (0, Cp.d)();
                if (null === KK || null === wK) return;
                if (!YK.current) return;
                (0, Cp.t)("daily_drop.open", wK), vK.current = {
                  state: KK,
                  drop: wK
                }, UK(vK.current)
              } catch (KK) {
                console.error("Failed to claim the Lucky Skin Block", KK), YK.current && QK(!0)
              } finally {
                uK.current = !1, VK(!1)
              }
            }
          },
          closeReveal: qK
        }
      }(KK, wK, aK), XK = null !== AK.view || null !== AK.reveal;
      return {
        shown: XK || null !== aK ? XK : null,
        tile: AK.state && AK.view && (0, aw.jsx)(Ws, {
          state: AK.state,
          view: AK.view,
          claiming: AK.claiming,
          onOpen: AK.open
        }),
        claimFailed: AK.claimFailed && (0, aw.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: iK("dailyDrop:claimFailed")
        }),
        reveal: AK.reveal && (0, aw.jsx)(Ns, {
          drop: AK.reveal.drop,
          onClose: AK.closeReveal
        })
      }
    }

    function Ds(KK) {
      let {
        show: wK
      } = KK;
      const iK = Cs(wK, wK);
      return (0, Ki.I)(wK && !0 === iK.shown, (0, Ki.L)(), (KK => {
        (0, Cp.t)("daily_drop.store_only_open", KK)
      })), wK && !1 !== iK.shown ? null === iK.shown ? (0, aw.jsx)(nK.d, {}) : (0, aw.jsx)(EK.d, {
        className: "Store",
        children: (0, aw.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [iK.claimFailed, iK.tile && (0, aw.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [iK.tile, (0, aw.jsx)(bs.c, {})]
          }), iK.reveal]
        })
      }) : null
    }
    var Ms = iK(2134),
      Os = iK(6164),
      ds = iK(7487),
      fs = iK(1606);

    function es(KK) {
      let {
        close: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), [aK, AK] = (0, pK.useState)(!1), XK = (VK = window.location.origin, rK = iK("giftCard:heading"), {
        link: `${VK}${Ms.e}`,
        text: rK
      });
      var VK, rK;
      return (0, aw.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, aw.jsx)(fs.d, {
          children: iK("giftCardExitPrompt:title")
        }), (0, aw.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: iK("giftCardExitPrompt:text")
        }), (0, aw.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, aw.jsxs)(kK.k, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, xv.e)(), wK()
            },
            children: [iK("giftCardExitPrompt:view"), " ", (0, aw.jsx)(lK.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, aw.jsx)(Os.e, {
            getLink: () => XK.link,
            shareText: XK.text,
            label: KK => KK ? (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)(lK.b, {
                name: "up-from-bracket"
              }), " ", iK("giftCardExitPrompt:share")]
            }) : (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)(lK.b, {
                name: "copy"
              }), " ", iK("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, aw.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, aw.jsx)(ds.d, {
            checked: aK,
            onChange: KK => {
              var wK;
              wK = KK.target.checked, AK(wK), (0, yv.m)(wK)
            }
          }), iK("giftCardExitPrompt:neverAgain")]
        }), (0, aw.jsx)(kK.R, {
          className: "GiftCardExitPromptCancel",
          onClick: wK,
          children: iK("general:cancel")
        })]
      })
    }

    function os(KK) {
      const wK = (0, Fv.n)(),
        iK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => {
        if (KK) return void(iK.current = (0, yv.d)());
        const pK = iK.current;
        if (null === pK) return;
        iK.current = null;
        const aK = () => {
            var KK, wK;
            return "pause" === (null !== (KK = null === (wK = (0, tK.P)(sK.e.get("menuStack"))) || void 0 === wK ? void 0 : wK.kind) && void 0 !== KK ? KK : "pause")
          },
          AK = () => (0, sK.h)(sK.e.get("gameState")),
          XK = (0, yv.r)(Date.now());
        (0, yv.c)({
          giftCardsInStore: wK,
          menuClosed: aK(),
          inGame: AK(),
          idleVisit: (0, yv.v)(pK) && "giftCardRedeem" !== (0, Ki.g)(),
          ...(0, yv.i)(),
          today: XK
        }) && function(KK) {
          if (!(0, av.j)(window.location.pathname)) return void KK();
          let wK = 0;
          const iK = () => {
            wK++, (0, av.j)(window.location.pathname) && wK < 60 ? requestAnimationFrame(iK) : ((0, av.j)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(KK))
          };
          requestAnimationFrame(iK)
        }((() => {
          aK() && !AK() && (0, yv.i)().lastShownDay !== XK && ((0, yv.p)(XK), Mw.NotificationProvider.showCustomPopup({
            body: KK => (0, aw.jsx)(es, {
              close: KK
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [KK])
    }
    var Fs = iK(5420),
      Zs = iK(5808),
      xs = iK(39954),
      ys = iK(39963);

    function zs(KK) {
      let {
        view: wK,
        highlight: iK,
        scrollSignal: aK,
        onScrolledIntoView: AK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), {
        purchaseUnderWay: VK,
        notice: rK,
        needsLogin: WK,
        buyPack: UK
      } = (0, ys.i)("banner");
      (0, Fs.N)(wK.arm, "banner");
      const vK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => {
        var KK;
        aK > 0 && (null === (KK = vK.current) || void 0 === KK || KK.scrollIntoView({
          block: "nearest"
        }), AK())
      }), [aK]), (0, aw.jsxs)(Ri.d, {
        level: 3,
        size: "medium",
        ref: vK,
        className: "NewPlayerDealBanner",
        children: [(0, aw.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, aw.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: XK("newPlayerDeal:title")
          }), (0, aw.jsx)(xs.c, {
            endsAt: wK.endsAt
          })]
        }), (0, aw.jsx)(xs.d, {
          view: wK,
          needsLogin: WK,
          busy: VK,
          highlight: iK,
          onBuy: KK => {
            UK(wK, KK)
          }
        }), (0, aw.jsx)(Zs.e, {
          notice: rK,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    iK(39957);
    var Ss = iK(5422);

    function ms(KK) {
      let {
        wallet: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, aw.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, aw.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, aw.jsx)("span", {
            children: pK("newPlayerDeal:giftable")
          }), (0, aw.jsx)(Di.k, {
            amount: (0, Ow.getGiftableBalance)(wK)
          }), (0, aw.jsx)("span", {
            children: pK("newPlayerDeal:ungiftable")
          }), (0, aw.jsx)(Di.k, {
            amount: wK.ungiftable
          })]
        }), (0, aw.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: pK("newPlayerDeal:ungiftableWhy")
        }), (0, aw.jsx)(kK.k, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: iK,
          children: pK("general:ok")
        })]
      })
    }

    function Ts(KK) {
      Mw.NotificationProvider.showCustomPopup({
        body: wK => (0, aw.jsx)(ms, {
          wallet: KK,
          close: wK
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Gs = {
        kind: "board"
      },
      Es = {
        display: "none"
      };
    let ks = !1;

    function ls(KK) {
      let {
        show: wK,
        onHomepage: iK,
        onPackPage: aK
      } = KK;
      const {
        userContext: XK
      } = (0, AK.c)(), VK = (0, jK.l)();
      DU(wK && VK && iK, aK), (0, pK.useEffect)((() => {
        VK && (0, ws.prefetchStoreOffers)(iK)
      }), [VK, iK]), (0, pK.useEffect)((() => {
        VK && !wK && iK && (0, JU.C)()
      }), [VK, wK, iK]);
      const rK = Date.now(),
        QK = (0, IU.o)({
          superRankDaysLeft: (0, IU.q)(XK.superRankInfo, (0, Nw.y)(rK).product.tierId, rK),
          openedThisSession: ks || wK,
          seenNewItems: (0, Ki.j)()
        });
      return (0, pK.useEffect)((() => {
        (0, Ki.E)(QK)
      }), [QK]), null
    }(0, Ki.B)(ws.prefetchStoreOffers);
    const ns = (0, pK.memo)((function(KK) {
      var wK, iK;
      let {
        show: aK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), {
        userContext: VK
      } = (0, AK.c)(), rK = (0, ii.usePurchasesAllowed)(), WK = VK !== rw.NULL_USER_CONTEXT, UK = (0, LU.l)(VK, aK), [vK, jK] = (0, jU.b)(), {
        pageTabs: tK
      } = (0, pK.useContext)(GK.j), {
        page: RK,
        urlMode: cK,
        goTo: PK
      } = (0, HU.d)(), uK = function(KK) {
        return "superRank" === KK.kind ? "superRank" : "pack" === KK.kind ? KK.pack : null
      }(RK), {
        gameState: YK
      } = (0, sK.t)(["gameState"]), qK = "landingPage" === YK;
      (0, Tw.h)(aK), os(aK);
      const gK = (0, Fv.n)(),
        [IK, LK] = (0, pK.useState)(0),
        HK = (0, pK.useRef)(0),
        [hK, NK] = (0, pK.useState)(null),
        [bK, CK] = (0, pK.useState)(null),
        [DK, JK] = (0, pK.useState)(null),
        [MK, OK] = (0, pK.useState)(null),
        [fK, eK] = (0, pK.useState)(0),
        oK = (0, pK.useRef)(null),
        FK = (0, pK.useRef)(null),
        [ZK, xK] = (0, pK.useState)(!1),
        yK = (0, pK.useRef)(null),
        zK = (0, pK.useRef)(null),
        SK = (0, pK.useRef)(null),
        mK = (0, pK.useRef)(null),
        TK = (0, pK.useRef)(!1),
        kK = (0, pK.useRef)(0);
      (0, pK.useEffect)((() => () => {
        kK.current++
      }), [aK, RK.kind]);
      const lK = (0, Ki.L)(),
        nK = (0, pK.useRef)(0);

      function BK() {
        LK((KK => KK + 1))
      }(0, pK.useEffect)((() => {
        if (aK) {
          if (ks = !0, (0, Ki.q)(), lK && lK.seq !== nK.current) {
            var KK;
            nK.current = lK.seq, "loginResume" !== lK.source && (0, Ki.G)();
            const wK = (0, Ki.e)(lK);
            cK || PK(wK), OK(null !== (KK = lK.highlight) && void 0 !== KK ? KK : null);
            const iK = "newPlayerDeal" === lK.source || "loginResume" === lK.source && void 0 !== lK.highlight && (0, Fs.d)(VK).includes(lK.highlight);
            eK((KK => iK ? KK + 1 : 0)), CK(null), "gift" === lK.mode && lK.giftRecipientName ? UK.choose(lK.giftRecipientName, "prefilled") : UK.clear(), "gift" !== lK.mode || lK.giftRecipientName || BK()
          }
        } else eK(0)
      }), [aK, lK]), (0, Ki.I)(aK, lK, (KK => {
        (0, dK.reportAnalyticsClick)({
          id: "store.open",
          value: KK
        })
      }));
      const Kw = (0, Fs.J)(),
        ww = null !== MK && null === Kw && null === (0, Fs.h)((0, Fs.c)(VK)) && (0, Fs.d)(VK).includes(MK);
      (0, pK.useEffect)((() => {
        if (!MK) return;
        const KK = setTimeout((() => {
          OK(null)
        }), ww ? 15e3 : 4e3);
        return () => {
          clearTimeout(KK)
        }
      }), [MK, ww]), (0, pK.useLayoutEffect)((() => {
        if (!aK) return SK.current = null, void(mK.current = null);
        var KK, wK;
        if (uK) return SK.current = uK, void(null === (KK = FK.current) || void 0 === KK || null === (wK = KK.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === wK || wK.focus());
        const iK = oK.current;
        if (iK && SK.current) {
          const KK = mK.current;
          null !== KK && (iK.scrollTop = KK);
          const wK = iK.querySelector(`[data-store-item="${SK.current}"]`);
          if (wK) {
            const pK = wK.getBoundingClientRect(),
              aK = iK.getBoundingClientRect();
            wK.focus({
              preventScroll: null !== KK && pK.bottom > aK.top && pK.top < aK.bottom
            })
          }
          SK.current = null
        }
      }), [uK, aK]), (0, pK.useEffect)((() => {
        CK(null)
      }), [UK.query, uK]), (0, pK.useEffect)((() => {
        if (!DK) return;
        const KK = setTimeout((() => {
          JK(null)
        }), 8e3);
        return () => {
          clearTimeout(KK)
        }
      }), [DK]);
      const iw = VK.superRankInfo,
        pw = VK.getOwnedCosmeticPacks(),
        Aw = (0, IU.l)(UK.query),
        Xw = (0, IU.f)({
          mode: Aw,
          playerKnown: WK,
          superRankInfo: iw,
          soldTierId: (0, Nw.y)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: pw,
          packs: tU.p,
          recipient: UK.recipient
        }),
        Vw = VK.isLoggedIn();
      (0, pK.useEffect)((() => {
        if (!Vw || !aK) return;
        const KK = (0, Fs.d)(VK),
          wK = (0, Ki.G)((wK => !0 !== wK.newPlayerDeal && !KK.includes(wK.item))),
          iK = wK && (0, IU.k)(wK, tU.p);
        wK && iK && ((0, dK.reportAnalyticsClick)({
          id: "store.login_resume",
          value: wK.item
        }), (0, Ki.r)(iK))
      }), [Vw, aK]);
      const Qw = aK && "gift" === Aw,
        Ww = (0, pK.useRef)(Qw);
      Ww.current = Qw;
      const vw = "none" !== UK.recipient.status,
        sw = (0, pK.useRef)(!1);
      (0, pK.useEffect)((() => {
        Qw ? vw && !sw.current && (sw.current = !0, async function(KK) {
          var wK;
          if ("gift" === (null === (wK = (0, Ss.l)()) || void 0 === wK ? void 0 : wK.show)) return void Ts(Ss.c);
          const iK = await (0, Ow.getPremiumCurrencyWallet)();
          null !== iK && iK.ungiftable > 0 && KK() && Ts(iK)
        }((() => Ww.current))) : sw.current = !1
      }), [Qw, vw]);
      const jw = "self" === Aw,
        tw = Cs(aK, aK && jw && "board" === RK.kind),
        Rw = (0, aw.jsx)(ls, {
          show: aK,
          onHomepage: qK,
          onPackPage: "pack" === RK.kind
        });
      if (!aK || !rK) return ZK && xK(!1), (0, aw.jsx)(aw.Fragment, {
        children: Rw
      });
      const Pw = jK > vK,
        uw = Pw && vK <= 700,
        Yw = !uw && jK <= 420,
        qw = "gift" === Aw ? (0, IU.j)(UK.recipient) : null,
        gw = null !== hK,
        Iw = "gift" === Aw ? {
          name: qw,
          cosmetics: UK.recipientCosmetics,
          gift: !0
        } : {
          name: WK && VK.getPlayerName() || null,
          cosmetics: VK.getPlayerCosmetics(),
          gift: !1
        };

      function Lw(KK, wK) {
        (0, dK.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${wK?"gift":"self"}:${KK}`
        }), wK && (UK.recordGift(wK.name, KK), Hw(wK))
      }

      function Hw(KK) {
        (0, LU.j)({
          name: KK.name,
          cosmetics: KK.cosmetics
        }), PK(Gs), JK((wK => {
          var iK;
          return {
            name: KK.name,
            seq: (null !== (iK = null === wK || void 0 === wK ? void 0 : wK.seq) && void 0 !== iK ? iK : 0) + 1
          }
        }))
      }
      async function hw(KK) {
        var wK, iK;
        if (TK.current) return;
        CK(null), OK(null);
        const pK = "gift" === Aw ? {
          name: (0, IU.j)(UK.recipient),
          cosmetics: UK.recipientCosmetics
        } : null;
        if (pK && !pK.name) return void BK();
        const aK = "superRank" === KK ? (0, Nw.y)(Date.now()).id : (0, RU.c)(KK),
          AK = (0, Ki.g)();
        TK.current = !0;
        const XK = "superRank" !== KK || (0, PU.e)();
        if (!0 !== XK) {
          NK(KK);
          const wK = kK.current,
            iK = await XK;
          if (NK(null), !iK || kK.current !== wK) return void(TK.current = !1)
        }
        const VK = await (0, qU.f)(aK, null !== (wK = null === pK || void 0 === pK ? void 0 : pK.name) && void 0 !== wK ? wK : null, Uw.c, AK);
        if (TK.current = !1, !VK) return;
        NK(KK);
        const rK = await Ow.premiumCurrencyWalletStore.purchase(aK, null !== (iK = null === pK || void 0 === pK ? void 0 : pK.name) && void 0 !== iK ? iK : null, VK, AK);
        if (NK(null), rK) return rK === cU.d.rankTierNotSold && (0, Tw.b)(aK), void CK(rK);
        Lw(KK, pK), pK ? (0, gU.j)(VK) : (0, rs.e)(aK)
      }
      const bw = ji()("Store", {
        StoreGift: "gift" === Aw,
        StorePortrait: uw,
        StoreCompact: Yw
      });
      let Cw = null;
      if ("pack" === RK.kind) {
        const KK = RK.pack,
          wK = Xw.packs.find((wK => wK.pack === KK)),
          iK = "error" === UK.recipient.status ? UK.recipient.error : null,
          pK = null !== bK && void 0 !== bK ? bK : iK;
        Cw = (0, aw.jsx)(EK.d, {
          ref: FK,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, aw.jsx)(YU.e, {
            pack: KK,
            onBack: () => {
              PK(Gs)
            },
            onPurchased: () => {
              Lw(KK, null)
            },
            giftCta: wK && (0, aw.jsx)(oU.h, {
              state: "gift" === Aw ? wK.state : "needsRecipient",
              item: KK,
              price: (Dw = KK, "superRank" === Dw ? (0, Nw.y)(Date.now()).price : (0, RU.e)(Dw)),
              busy: gw,
              onAct: () => {
                hw(KK)
              },
              onNeedRecipient: () => {
                yK.current ? yK.current.focus() : zK.current ? zK.current.open() : (PK(Gs), BK())
              },
              highlight: MK === KK
            }),
            giftNote: pK && XK(pK),
            recipientInput: (0, aw.jsx)(eU, {
              giftRecipient: UK,
              selfName: WK ? VK.getPlayerName() : "",
              inputRef: yK,
              pickerRef: zK
            }),
            onBuyForYourself: UK.clear,
            ownedPacks: pw,
            startAsGift: "gift" === Aw,
            highlightCta: MK === KK
          }, KK)
        })
      }
      var Dw;
      "superRank" === RK.kind && null !== Xw.superRank && (Cw = (0, aw.jsx)(EK.d, {
        ref: FK,
        className: ji()(bw, "StoreDetailView"),
        clearFoot: !0,
        children: (0, aw.jsx)(As, {
          state: Xw.superRank.state,
          daysLeft: Xw.superRankDaysLeft,
          wearer: Iw,
          mode: Aw,
          giftName: qw,
          busy: gw,
          highlight: "superRank" === MK,
          purchaseError: bK,
          onBack: () => {
            PK(Gs)
          },
          onChooseRecipient: () => {
            PK(Gs), BK()
          },
          onAct: () => {
            hw("superRank")
          }
        })
      }));
      const Jw = null === Cw;
      if (Jw && !ZK && xK(!0), !Jw && !ZK) return (0, aw.jsxs)(aw.Fragment, {
        children: [Rw, Cw]
      });
      const Mw = (0, aw.jsx)(MU.d, {
        selfName: WK ? VK.getPlayerName() : "",
        giftRecipient: UK,
        suggestionsVersion: null !== (wK = null === DK || void 0 === DK ? void 0 : DK.seq) && void 0 !== wK ? wK : 0,
        pulseSignal: Jw ? IK : 0,
        focusedSignalRef: HK,
        disabled: gw || !WK,
        self: gK ? "menu" : "radio",
        onAskForName: BK
      });
      return (0, aw.jsxs)(aw.Fragment, {
        children: [Rw, Cw, (0, aw.jsx)(EK.d, {
          className: bw,
          style: Jw ? void 0 : Es,
          children: (0, aw.jsxs)("div", {
            ref: oK,
            className: "StoreScroller",
            onScroll: KK => {
              Jw && (mK.current = KK.currentTarget.scrollTop)
            },
            children: [(Pw || tK) && Mw, !Pw && !tK && Jw && (0, aw.jsx)(GK.f, {
              children: (0, aw.jsx)("div", {
                className: ji()("StoreBarControls", {
                  StoreCompact: Yw
                }),
                children: Mw
              })
            }), DK && (0, aw.jsxs)(Ri.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                JK(null)
              },
              children: [(0, aw.jsx)(uU.c, {
                showSignal: DK.seq
              }), IU.e, " ", XK("store:giftSent", {
                name: DK.name
              })]
            }, DK.seq), !DK && bK && (0, aw.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: XK(bK)
            }), jw && tw.claimFailed, (0, aw.jsx)(Ev, {
              layout: Xw,
              hidden: !Jw,
              mountAtOnce: null !== SK.current,
              bundleGift: "gift" === Aw ? {
                recipientName: qw,
                lookingUp: "pending" === UK.recipient.status,
                busy: gw,
                onNeedRecipient: BK,
                onSent: KK => {
                  (0, dK.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Hw({
                    name: KK,
                    cosmetics: UK.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, IU.u)(iw),
              busy: gw,
              highlightItem: MK,
              onOpen: function(KK) {
                (0, dK.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: KK
                }), PK((0, Ki.f)(KK))
              },
              onAct: hw,
              onNeedRecipient: BK,
              dailyDropTile: jw && tw.tile,
              rankWearer: Iw,
              portrait: uw,
              memberCoresShown: "self" === Aw && qK,
              dealPackCount: null !== (iK = null === Kw || void 0 === Kw ? void 0 : Kw.packs.length) && void 0 !== iK ? iK : 0,
              dealBanner: "self" === Aw && null !== Kw && (0, aw.jsx)(zs, {
                view: Kw,
                highlight: MK,
                scrollSignal: fK,
                onScrolledIntoView: () => {
                  eK(0)
                }
              })
            }), tw.reveal]
          })
        })]
      })
    }));
    var Bs = iK(13670),
      Kj = iK(6351),
      wj = iK(7126),
      ij = iK(6544);
    var pj = iK(3278),
      aj = iK(3837),
      Aj = iK(1862),
      Xj = iK(6133),
      Vj = iK(3994),
      rj = iK(3985);

    function Qj(KK) {
      let {
        children: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)();
      return (0, aw.jsxs)(Vj.e, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, aw.jsx)(rj.e, {
          label: (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(lK.b, {
              name: "user-group"
            }), " ", iK("socialBar:party")]
          })
        }), (0, aw.jsx)(Xj.e, {}), wK]
      })
    }
    var Wj = iK(6251),
      Uj = iK(3974),
      vj = iK(6266),
      sj = iK(3991),
      jj = iK(3959),
      tj = iK(3395),
      Rj = iK(4932),
      cj = iK(3219),
      Pj = iK(3319),
      uj = iK(2809),
      Yj = iK(6236),
      qj = iK(6232),
      gj = iK(4012),
      Ij = iK(1245),
      Lj = iK(3952),
      Hj = iK(4007),
      hj = iK(3947);

    function Nj() {
      var KK;
      const {
        t: wK
      } = (0, QK.C)(), iK = (0, Iw.j)(), {
        conversations: pK = [],
        canStart: aK = !1
      } = null !== (KK = (0, Lj.j)()) && void 0 !== KK ? KK : {};
      if (0 === pK.length && !aK || null !== iK) return null;
      const AK = pK.filter((KK => {
        let {
          isUnread: wK
        } = KK;
        return wK
      })).length;
      return (0, aw.jsxs)(Vj.e, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, aw.jsx)(rj.e, {
          label: (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(lK.b, {
              name: "comment-dots"
            }), " ", wK("conversation:messages")]
          }),
          meta: AK > 0 ? (0, aw.jsx)(rj.d, {
            count: AK
          }) : void 0
        }), pK.slice(0, 3).map((KK => (0, aw.jsx)(Hj.b, {
          conversation: KK,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, hj.e)({
              kind: "conversation",
              id: KK.id
            })
          }
        }, KK.id))), (0, aw.jsx)(kK._, {
          className: "SmallTextLight",
          onClick: () => {
            (0, hj.e)({
              kind: "list"
            })
          },
          children: wK("conversation:openMessages")
        })]
      })
    }

    function bj(KK) {
      Xi.c.removeFriendFromState(KK)
    }

    function Cj(KK) {
      let {
        friends: wK,
        loading: iK,
        followsLeader: pK,
        showHiddenLocationWarning: aK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), {
        userContext: VK
      } = (0, AK.c)();
      return (0, aw.jsxs)(Vj.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, aw.jsx)(rj.e, {
          label: (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(lK.b, {
              name: uj.d
            }), " ", XK("socialBar:friends")]
          }),
          meta: (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(rj.d, {
              count: wK.length
            }), wK.length >= (0, Dw.b)(VK.getPlayerRanks()) && (0, aw.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: XK("socialBar:limitReached")
            })]
          })
        }), aK && (0, aw.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, aw.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, aw.jsx)(lK.b, {
              name: "info-circle"
            })
          }), (0, aw.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: XK("socialBar:locationIsHidden")
          })]
        }), iK && (0, aw.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, aw.jsx)(Kw.e, {})
        }), !iK && 0 === wK.length && (0, aw.jsx)(sj.c, {
          icon: "user-plus",
          children: XK("socialBar:noFriends")
        }), !iK && wK.length > 0 && (0, aw.jsx)("div", {
          className: "PlayerRows",
          children: (0, aw.jsx)(BV.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [wK],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: wK.map(((KK, iK) => (0, aw.jsx)(Uj.h, {
              playerSocialPreview: KK,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: bj,
              zIndex: wK.length - iK,
              children: (0, aw.jsx)(Uj.e, {
                friend: KK,
                followsLeader: pK,
                analyticsSurface: "social_menu"
              })
            }, `${KK.name}_${KK.isError}`)))
          })
        })]
      })
    }
    var Dj = iK(6215);

    function Jj(KK) {
      let {
        show: wK
      } = KK;
      return wK ? (0, aw.jsx)(Mj, {}) : null
    }

    function Mj() {
      const {
        t: KK
      } = (0, QK.C)(), {
        followsLeader: wK,
        partyInformation: iK
      } = (0, pj.k)(), {
        loading: aK,
        friends: AK,
        requests: XK,
        invites: VK,
        sameNetwork: rK
      } = (0, Xi.h)(), {
        hideSocialLocationFrom: WK
      } = (0, sK.t)(["hideSocialLocationFrom"]), UK = Ij.k && (0, Dw.m)(WK), [vK, jK] = (0, pK.useState)(gj.j);
      (0, pK.useEffect)((() => {
        (0, gj.c)()
      }), []);
      const tK = (0, aj.f)(),
        RK = XK.map((KK => KK.name)),
        {
          state: cK,
          recentRequesters: PK
        } = (0, tj.k)(),
        uK = new Map([...("loaded" === cK.status ? cK.recentPlayers : []).map((KK => [KK.preview.name, KK])), ...PK.map((KK => [KK.name, KK]))]);
      return (0, aw.jsx)(EK.d, {
        children: (0, aw.jsx)("div", {
          className: "SocialMenu",
          ref: tK,
          children: (0, aw.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, aw.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, aw.jsx)(Qj, {
                children: !(0, Dj.d)() && (0, aw.jsx)(Wj.e, {
                  title: KK("socialBar:inviteFriendsToParty"),
                  players: (0, Wj.j)(AK, iK),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, aw.jsxs)(Vj.e, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, aw.jsx)(rj.e, {
                  label: (0, aw.jsxs)(aw.Fragment, {
                    children: [(0, aw.jsx)(lK.b, {
                      name: "user-plus"
                    }), " ", KK("socialBar:addFriend")]
                  })
                }), (0, aw.jsx)(qj.d, {
                  analyticsValue: "social_menu"
                }), (0, aw.jsx)(Yj.c, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, aw.jsx)(Nj, {}), VK.length > 0 && (0, aw.jsxs)(Vj.e, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, aw.jsx)(rj.e, {
                  label: (0, aw.jsxs)(aw.Fragment, {
                    children: [(0, aw.jsx)(lK.b, {
                      name: "bell"
                    }), " ", KK("socialBar:invites")]
                  }),
                  meta: (0, aw.jsx)(rj.d, {
                    count: VK.length
                  })
                }), VK.map((wK => (0, aw.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, aw.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, aw.jsx)(Rj.b, {
                      invite: wK
                    })
                  }), (0, aw.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, aw.jsx)(Rj.f, {
                      invite: wK
                    })
                  }), (0, aw.jsx)(kK.k, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, cj.g)(wK)
                    },
                    analyticsClick: (0, cj.h)(wK, !0, "social_menu"),
                    children: "playRequest" === wK.destination.kind ? KK("general:accept") : KK("general:join")
                  }), (0, aw.jsx)(Aj.d, {
                    tooltipInner: (0, aw.jsx)(aw.Fragment, {
                      children: KK("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, aw.jsx)(kK.h, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === vK || void 0 === vK ? void 0 : vK.kind) && vK.inviteId === wK.id,
                      onClick: () => {
                        Xi.c.declineInvite(wK.id)
                      },
                      analyticsClick: (0, cj.h)(wK, !1, "social_menu"),
                      children: (0, aw.jsx)(lK.b, {
                        name: "xmark"
                      })
                    })
                  })]
                }, wK.id)))]
              }), (0, aw.jsxs)(Vj.e, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, aw.jsx)(rj.e, {
                  label: (0, aw.jsxs)(aw.Fragment, {
                    children: [(0, aw.jsx)(lK.b, {
                      name: uj.e
                    }), " ", KK("socialBar:requests")]
                  }),
                  meta: (0, aw.jsxs)(aw.Fragment, {
                    children: [(0, aw.jsx)(rj.d, {
                      count: XK.length
                    }), XK.length === Dw.s && (0, aw.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: KK("socialBar:limitReached")
                    })]
                  })
                }), aK && (0, aw.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, aw.jsx)(Kw.e, {})
                }), !aK && 0 === XK.length && (0, aw.jsx)(sj.c, {
                  icon: "user-check",
                  children: KK("socialBar:noFriendRequests")
                }), !aK && XK.length > 0 && (0, aw.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, aw.jsx)(BV.b, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [XK],
                    children: XK.map(((wK, iK) => {
                      const pK = uK.get(wK.name);
                      return (0, aw.jsxs)(Uj.h, {
                        playerSocialPreview: wK,
                        zIndex: XK.length - iK,
                        padDefaultFocus: (0, gj.h)(vK, wK.name, iK),
                        status: pK && (0, aw.jsx)(jj.e, {
                          gameNameWithVariation: pK.gameNameWithVariation,
                          isPrivateLobby: pK.isPrivateLobby
                        }),
                        children: [(0, aw.jsx)(Aj.d, {
                          tooltipInner: (0, aw.jsx)(aw.Fragment, {
                            children: KK("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, aw.jsx)(kK.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              jK((0, gj.f)(RK, iK)), (0, Pj.c)(wK.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, aw.jsx)(lK.b, {
                              name: "check"
                            })
                          })
                        }), (0, aw.jsx)(Aj.d, {
                          tooltipInner: (0, aw.jsx)(aw.Fragment, {
                            children: KK("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, aw.jsx)(kK.h, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              jK((0, gj.f)(RK, iK)), (0, Pj.c)(wK.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, aw.jsx)(lK.b, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${wK.name}_${wK.isError}`)
                    }))
                  })
                })]
              }), (0, aw.jsx)(jj.j, {}), Ij.k && !aK && rK.length > 0 && (0, aw.jsxs)(Vj.e, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, aw.jsx)(rj.e, {
                  label: (0, aw.jsxs)(aw.Fragment, {
                    children: [(0, aw.jsx)(lK.b, {
                      name: "wifi"
                    }), " ", KK("socialBar:sameNetwork")]
                  }),
                  meta: (0, aw.jsx)(rj.d, {
                    count: rK.length
                  })
                }), (0, aw.jsx)(vj.d, {
                  players: rK,
                  friends: AK,
                  followsLeader: wK
                })]
              })]
            }), (0, aw.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, aw.jsx)(Cj, {
                friends: AK,
                loading: aK,
                followsLeader: wK,
                showHiddenLocationWarning: UK
              })
            })]
          })
        })
      })
    }
    var Oj = iK(5356),
      dj = iK(4015),
      fj = iK(5315),
      ej = iK(2095),
      oj = iK(5300);
    let Fj = null,
      Zj = 0;
    var xj = iK(39971),
      yj = iK(1170),
      zj = iK(5929);

    function Sj(KK) {
      let {
        count: wK,
        claiming: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return 0 === wK ? null : (0, aw.jsx)(kK.k, {
        className: "SeasonPassClaimAllButton",
        loading: iK,
        onClick: () => {
          mX.c.claimAll().catch((KK => {
            console.error("Failed to claim all season pass rewards", KK)
          }))
        },
        children: pK("seasonPass:claimAll", {
          count: wK
        })
      })
    }

    function mj(KK) {
      let {
        view: wK,
        claiming: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), {
        userContext: aK
      } = (0, AK.c)(), {
        config: XK,
        state: VK,
        tier: rK,
        xpIntoTier: WK,
        xpForNextTier: UK,
        placeholder: vK
      } = wK, sK = Date.now(), jK = (0, fj.p)(wK, sK), tK = rK >= XK.tierCount, RK = !vK && jK && !tK && UK > 0, cK = UK > 0 && !tK ? Math.min(100, WK / UK * 100) : 100, PK = (0, fj.k)(wK, sK);
      return (0, aw.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, aw.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, aw.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, aw.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: pK("seasonPass:titleSeason", {
                season: (0, Xv.H)(pK, VK.seasonId)
              })
            }), (0, aw.jsx)(Aj.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, aw.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, aw.jsx)("li", {
                  children: pK("seasonPass:infoEarnXp", {
                    xp: xj.d
                  })
                }), (0, aw.jsx)("li", {
                  children: pK("seasonPass:infoTiers", {
                    xp: XK.xpPerTier,
                    tiers: XK.tierCount
                  })
                }), (0, aw.jsx)("li", {
                  children: pK("seasonPass:infoTracks")
                }), (0, aw.jsx)("li", {
                  children: pK("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, aw.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, aw.jsx)(lK.b, {
              name: "hourglass"
            }), " ", jK ? pK("seasonPass:endsIn", {
              time: (0, zj.c)((wK.endsAtMs - sK) / 6e4)
            }) : (0, Xv.b)(wK.claimEndsAtMs, pK, sK)]
          })]
        }), (0, aw.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, aw.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, aw.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: pK("seasonPass:tier"),
              "aria-label": vK ? void 0 : `${pK("seasonPass:tier")} ${rK}`,
              children: !vK && rK
            }), (0, aw.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": vK ? void 0 : Math.round(cK),
              "aria-busy": vK,
              children: [(0, aw.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${cK}%`
                }
              }), (0, aw.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!vK && tK && pK("seasonPass:passComplete"), RK && pK("seasonPass:xpProgress", {
                  xp: WK,
                  xpForNextTier: UK
                })]
              })]
            }), RK && (0, aw.jsxs)(aw.Fragment, {
              children: [(0, aw.jsx)(lK.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, aw.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: rK + 1
              })]
            })]
          }), (0, aw.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [jK && !tK && PK && (0, aw.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, aw.jsx)(lK.b, {
                name: "angles-up"
              }), " ", pK("seasonPass:xpBoostActive", {
                multiplier: PK.multiplier,
                time: (0, zj.c)(Math.ceil((PK.endsAtMs - sK) / 6e4))
              })]
            }), jK && !tK && !PK && (0, aw.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: pK("seasonPass:playToEarn")
            }), aK.type === yj.b.ANONYMOUS && (0, aw.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: pK("seasonPass:logInToKeep")
            })]
          })]
        }), (0, aw.jsx)(Sj, {
          count: wK.claimable.length,
          claiming: iK
        })]
      })
    }
    var Tj = iK(5948),
      Gj = iK(5804),
      Ej = iK(39974),
      kj = iK(39986),
      lj = iK(39979);

    function nj(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: aK
      } = (0, QK.C)(), {
        config: AK,
        state: XK
      } = wK, VK = AK.tierCount, rK = (0, fj.p)(wK) ? (0, Oj.h)(AK, XK.xp, VK) : null, [WK, UK] = (0, pK.useState)(null), vK = (0, pK.useRef)(!0);
      if ((0, pK.useEffect)((() => (vK.current = !0, () => {
          vK.current = !1
        })), []), null === rK && null === WK) return null;
      return (0, aw.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, aw.jsx)(Aj.d, {
          tooltipInner: (0, aw.jsx)("div", {
            className: "CircleInfoTooltip",
            children: iK(XK.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, aw.jsx)(kK.k, {
            loading: null !== WK,
            onClick: () => {
              null !== rK && null === WK && (async KK => {
                const wK = (0, Oj.g)(AK, {
                  tier: VK,
                  track: XK.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, lj.d)(iK, aK.code, wK, VK, KK)) return;
                UK(KK);
                const pK = await (0, lj.h)(VK, KK);
                vK.current && UK(null), null !== pK && Jp.i.showMessage({
                  translationKey: pK
                })
              })(rK)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${VK}:${rK}`
            },
            children: (0, aw.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [iK("seasonPass:unlockAll"), (0, aw.jsx)("span", {
                children: "\xb7"
              }), (0, aw.jsx)(Di.k, {
                amount: null !== rK && void 0 !== rK ? rK : WK
              })]
            })
          })
        })
      })
    }
    var Bj = iK(39992),
      Kt = iK(5999),
      wt = iK(39604),
      it = iK(7862);
    const pt = {
      display: "none"
    };

    function At(KK) {
      const [wK, iK] = (0, pK.useState)({
        show: KK,
        key: 0,
        hiddenKeys: []
      });
      wK.show !== KK && iK(KK ? {
        ...wK,
        show: KK
      } : {
        show: KK,
        key: wK.key + 1,
        hiddenKeys: [...wK.hiddenKeys, wK.key]
      });
      const aK = wK.hiddenKeys.length > 0;
      return (0, pK.useEffect)((() => {
        if (aK) return (0, BQ.f)((() => {
          iK((KK => ({
            ...KK,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [aK]), KK ? {
        keys: [...wK.hiddenKeys, wK.key],
        shownKey: wK.key
      } : {
        keys: wK.hiddenKeys,
        shownKey: null
      }
    }
    const Xt = {
        left: 1,
        right: 1
      },
      Vt = {
        left: 0,
        right: 0
      };

    function rt(KK) {
      var wK, iK;
      let {
        view: aK,
        claimingKeys: XK,
        hyperWaitingCount: VK,
        onClaim: rK,
        hidden: WK = !1
      } = KK;
      const {
        t: UK
      } = (0, QK.C)(), vK = (0, pK.useRef)(null), sK = (0, pK.useRef)(null);
      (0, Vv.b)(sK);
      const {
        config: jK,
        tier: tK,
        xpIntoTier: RK,
        xpForNextTier: cK,
        state: PK
      } = aK, uK = (0, AK.c)().userContext.getOwnedCosmeticPacks(), YK = (0, fj.p)(aK), qK = (0, kj.k)(PK.hasHyperRank, YK), gK = (0, pK.useRef)(!1);
      (0, pK.useLayoutEffect)((() => {
        aK.placeholder || (gK.current = !1)
      }), [aK.placeholder]);
      const IK = null !== (wK = null === (iK = aK.claimable[0]) || void 0 === iK ? void 0 : iK.tier) && void 0 !== wK ? wK : Math.min(tK + 1, jK.tierCount),
        {
          drawn: LK,
          allDrawn: HK,
          show: hK,
          showAll: NK
        } = (0, it.k)(jK.tierCount, Qt, WK),
        bK = (0, pK.useRef)(null);
      (0, pK.useLayoutEffect)((() => {
        const KK = vK.current;
        if (!gK.current) {
          const wK = KK.querySelector(`[data-tier="${IK}"]`).getBoundingClientRect(),
            iK = KK.getBoundingClientRect();
          KK.scrollLeft += wK.left - iK.left - .3 * KK.clientWidth, KK.scrollTop += wK.top - iK.top - .3 * KK.clientHeight, bK.current = {
            left: KK.scrollLeft,
            top: KK.scrollTop
          }
        }
        HK || hK((0, it.e)(KK, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [IK, aK.placeholder]), (0, pK.useLayoutEffect)((() => {
        if (HK) return;
        const KK = vK.current;
        return (0, it.i)(KK, (() => {
          hK((0, it.e)(KK, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [HK, hK]), (0, wt.b)(vK, {
        onWheel: () => {
          gK.current = !0
        }
      });
      const CK = (0, Kt.c)(),
        DK = cK > 0 ? RK / cK : 1;
      return (0, aw.jsxs)("div", {
        className: ji()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !PK.hasHyperRank
        }),
        style: WK ? pt : void 0,
        children: [(0, aw.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, aw.jsxs)("div", {
            className: ji()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !PK.hasHyperRank || qK
            }),
            ref: sK,
            children: [(0, aw.jsx)(Gj.b, {
              track: "hyper",
              name: UK("seasonPass:hyperTrack"),
              locked: !PK.hasHyperRank
            }), (0, aw.jsx)(kj.d, {
              waitingCount: VK,
              hasHyperRank: PK.hasHyperRank,
              accruing: YK
            })]
          }), (0, aw.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, aw.jsx)(Gj.b, {
              track: "free",
              name: UK("seasonPass:freeTrack")
            })
          })]
        }), (0, aw.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: vK,
          ...CK,
          onPointerDown: KK => {
            gK.current = !0, CK.onPointerDown(KK)
          },
          onScroll: KK => {
            const wK = bK.current,
              {
                scrollLeft: iK,
                scrollTop: pK
              } = KK.currentTarget;
            HK || (null === wK || void 0 === wK ? void 0 : wK.left) === iK && wK.top === pK || NK()
          },
          children: (0, aw.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [jK.tiers.map((KK => {
              const wK = KK.tier,
                iK = function(KK, wK, iK) {
                  if (KK <= wK) return "reached";
                  return iK && KK === wK + 1 ? "earning" : "locked"
                }(wK, tK, YK),
                pK = "earning" === iK,
                AK = wK === jK.tierCount,
                VK = function(KK, wK, iK, pK, aK) {
                  const AK = Math.max(0, Math.min(1, aK));
                  if (KK < wK) return Xt;
                  const XK = pK && wK < iK;
                  return KK === wK ? XK ? {
                    left: 1,
                    right: Math.min(1, 2 * AK)
                  } : Xt : XK && KK === wK + 1 ? {
                    left: 0 === wK ? AK : Math.max(0, 2 * AK - 1),
                    right: 0
                  } : Vt
                }(wK, tK, jK.tierCount, YK, DK);
              return (0, aw.jsx)(Wt, {
                tierRewards: KK,
                final: AK,
                drawTiles: AK || wK >= LK.from && wK <= LK.to,
                nodeState: iK,
                roadFillLeft: VK.left,
                roadFillRight: VK.right,
                progress: pK ? DK : 0,
                freeState: aK.tileState({
                  tier: wK,
                  track: "free"
                }),
                hyperState: aK.tileState({
                  tier: wK,
                  track: "hyper"
                }),
                freeClaiming: XK.has((0, fj.r)({
                  tier: wK,
                  track: "free"
                })),
                hyperClaiming: XK.has((0, fj.r)({
                  tier: wK,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Xv.j)(jK, {
                  tier: wK,
                  track: "free"
                }, uK),
                hyperOwnedSuperGems: (0, Xv.j)(jK, {
                  tier: wK,
                  track: "hyper"
                }, uK),
                hasHyperRank: PK.hasHyperRank,
                onClaim: rK
              }, wK)
            })), !aK.placeholder && (0, aw.jsx)(nj, {
              view: aK
            })]
          })
        })]
      })
    }
    const Qt = 2;
    const Wt = (0, pK.memo)((function(KK) {
      let {
        tierRewards: wK,
        final: iK,
        drawTiles: pK,
        nodeState: aK,
        roadFillLeft: AK,
        roadFillRight: XK,
        progress: VK,
        freeState: rK,
        hyperState: QK,
        freeClaiming: WK,
        hyperClaiming: UK,
        freeOwnedSuperGems: vK,
        hyperOwnedSuperGems: sK,
        hasHyperRank: jK,
        onClaim: tK
      } = KK;
      const {
        tier: RK
      } = wK;
      return (0, aw.jsxs)("div", {
        className: ji()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: iK
        }),
        "data-tier": RK,
        children: [(0, aw.jsx)(st, {
          tier: RK,
          track: "hyper",
          reward: pK ? wK.hyper : null,
          tileState: QK,
          claiming: UK,
          ownedSuperGems: sK,
          hyperMark: vt(jK, QK),
          final: iK,
          onClaim: tK
        }), (0, aw.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, aw.jsx)(Ut, {
            side: "left",
            fill: AK
          }), (0, aw.jsx)(Ut, {
            side: "right",
            fill: XK
          }), (0, aw.jsx)(Bj.c, {
            tier: RK,
            state: aK,
            progress: VK
          })]
        }), (0, aw.jsx)(st, {
          tier: RK,
          track: "free",
          reward: pK ? wK.free : null,
          tileState: rK,
          claiming: WK,
          ownedSuperGems: vK,
          hyperMark: null,
          final: iK,
          onClaim: tK
        })]
      })
    }));

    function Ut(KK) {
      let {
        side: wK,
        fill: iK
      } = KK;
      return (0, aw.jsx)("span", {
        className: ji()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === wK,
          SeasonPassTrackRoadRight: "right" === wK,
          SeasonPassTrackRoadFilled: iK >= 1
        }),
        children: iK > 0 && iK < 1 && (0, aw.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": iK
          }
        })
      })
    }

    function vt(KK, wK) {
      return KK ? null : "claimed" === wK ? "bolt" : "padlock"
    }

    function st(KK) {
      let {
        tier: wK,
        track: iK,
        reward: pK,
        tileState: aK,
        claiming: AK,
        ownedSuperGems: XK,
        hyperMark: VK,
        final: rK,
        onClaim: WK
      } = KK;
      const {
        t: UK
      } = (0, QK.C)();
      return pK ? (0, aw.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iK}`,
        children: (0, aw.jsx)(Tj.c, {
          reward: pK,
          tileState: aK,
          track: iK,
          size: "large",
          onClaim: () => {
            WK({
              tier: wK,
              track: iK
            })
          },
          claiming: AK,
          hyperMark: VK,
          ownedSuperGems: XK,
          onPreview: () => {
            (0, Ej.m)(pK, {
              tier: wK,
              track: iK
            })
          },
          children: rK && (0, aw.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: UK("seasonPass:finalReward")
          })
        })
      }) : (0, aw.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iK}`
      })
    }
    var jt = iK(5360),
      tt = (iK(39995), iK(7828)),
      Rt = iK(5766);

    function ct(KK, wK) {
      return null === KK ? {
        name: wK("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Pt(KK)
    }

    function Pt(KK) {
      var wK;
      return {
        name: null !== (wK = tU.c[KK].displayName) && void 0 !== wK ? wK : KK,
        previewUrl: (0, Rt.d)(KK)
      }
    }

    function ut(KK) {
      let {
        className: wK,
        onBeforeOpen: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, ii.usePurchasesAllowed)() ? (0, aw.jsxs)(kK.k, {
        className: wK,
        onClick: () => {
          null === iK || void 0 === iK || iK(), (0, Ki.r)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, aw.jsx)(lK.b, {
          name: "gift"
        }), " ", pK("store:sendGift")]
      }) : null
    }

    function Yt(KK, wK, iK) {
      let pK = null;
      return null !== iK && (pK = iK.unlocked[wK] ? 0 : KK.superGems - iK.superGems), {
        pack: KK.pack,
        earnedBy: (0, aw.jsx)(Di.k, {
          amount: KK.superGems
        }),
        toGo: pK
      }
    }

    function qt(KK, wK) {
      (0, Ej.i)((0, aw.jsx)(gt, {
        prize: KK,
        accruing: wK
      }))
    }

    function gt(KK) {
      let {
        prize: {
          pack: wK,
          earnedBy: iK,
          toGo: aK,
          topPlaces: AK
        },
        accruing: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), rK = null !== (0, mX.d)() && XK, WK = ct(wK, VK), UK = (0, pK.useMemo)((() => null === wK ? null : (0, Xv.m)(wK)), [wK]), vK = function(KK, wK, iK) {
        if (null === wK) return null;
        if (0 === wK) return KK("seasonPass:giftingUnlocked");
        return iK ? KK("seasonPass:giftingPreviewLocked", {
          superGems: wK.toLocaleString()
        }) : KK("seasonPass:seasonOver")
      }(VK, aK, rK);
      return (0, aw.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, aw.jsx)(fs.d, {
          children: WK.name
        }), (0, aw.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, aw.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: iK
          }), (0, aw.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, aw.jsx)(lK.b, {
              name: "gift"
            }), VK("seasonPass:giftingTab")]
          })]
        }), (0, aw.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== UK && (0, aw.jsx)(Ej.b, {
            outfit: UK
          }), null === UK && (0, aw.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, aw.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== WK.previewUrl && (0, aw.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: WK.previewUrl,
                alt: "",
                draggable: !1
              }), null === WK.previewUrl && (0, aw.jsx)(lK.b, {
                name: "crown"
              })]
            })
          })]
        }), null === wK && (0, aw.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: VK(rK ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== wK && void 0 !== AK && (0, aw.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, aw.jsx)(Uv.e, {
            tier: tU.c[wK].tier
          }), VK(rK ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: AK
          })]
        }), null !== vK && (0, aw.jsxs)("div", {
          className: ji()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === aK
          }),
          children: [(0, aw.jsx)(lK.b, {
            name: 0 === aK ? "check" : "lock"
          }), vK]
        }), 0 !== aK && rK && (0, aw.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, aw.jsx)(ut, {
            onBeforeOpen: Ej.e
          })
        })]
      })
    }
    var It = iK(6094);

    function Lt(KK) {
      let {
        config: wK,
        own: iK,
        accruing: pK,
        endsAtMs: aK
      } = KK;
      const {
        t: AK,
        selectedLanguage: XK
      } = (0, QK.C)(), VK = (0, ii.usePurchasesAllowed)(), rK = (0, It.f)(pK && VK), WK = aK + 1743e5;
      let UK = AK("seasonPass:giftingExplainerText");
      if (!pK && (0, oj.B)() < WK + 21e5) {
        const KK = (0, QK.g)(XK.code, "seasonPass:giftingOverResultsText", WK, {
          day: "numeric",
          month: "short"
        });
        UK = AK("seasonPass:giftingOverResultsText", {
          date: KK
        })
      } else pK || (UK = AK("seasonPass:giftingOverText"));
      return (0, aw.jsxs)(Ri.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, aw.jsxs)("div", {
          children: [(0, aw.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, aw.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: AK("seasonPass:giftingExplainerTitle")
            }), (0, aw.jsx)(Aj.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, aw.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, aw.jsx)("li", {
                  children: AK(pK ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, aw.jsx)("li", {
                  children: AK("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, aw.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: UK
          })]
        }), (0, aw.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [wK.tiers.map(((KK, wK) => (0, aw.jsx)(Ht, {
            prize: Yt(KK, wK, iK),
            accruing: pK
          }, KK.pack))), (0, aw.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), wK.topPacks.map(((KK, wK) => {
            let {
              pack: aK,
              places: XK
            } = KK;
            return (0, aw.jsx)(Ht, {
              prize: {
                pack: aK,
                earnedBy: AK("seasonPass:giftingTopPlaces", {
                  places: XK
                }),
                toGo: null !== iK && void 0 !== iK && iK.topPacksOwned[wK] ? 0 : null,
                topPlaces: XK
              },
              accruing: pK
            }, aK)
          })), (0, aw.jsx)(Ht, {
            prize: {
              pack: null,
              earnedBy: AK("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: pK
          })]
        }), pK && (0, aw.jsx)(ut, {
          className: "SeasonGiftingExplainerCta"
        }), rK && (0, aw.jsx)(It.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function Ht(KK) {
      let {
        prize: wK,
        accruing: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)(), aK = ct(wK.pack, pK);
      return (0, aw.jsxs)("button", {
        type: "button",
        className: ji()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === wK.pack
        }),
        onClick: () => {
          qt(wK, iK)
        },
        children: [(0, aw.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== aK.previewUrl && (0, aw.jsx)("img", {
            src: aK.previewUrl,
            alt: "",
            draggable: !1
          }), null === aK.previewUrl && (0, aw.jsx)(lK.b, {
            name: "crown"
          })]
        }), (0, aw.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: aK.name
        }), (0, aw.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: wK.earnedBy
        })]
      })
    }
    iK(39997);
    var ht = iK(4953),
      Nt = iK(5348),
      bt = iK(3406);

    function Ct(KK) {
      var wK, iK;
      let {
        leaderboard: pK,
        config: aK,
        accruing: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), rK = (0, tt.d)(pK), WK = (0, Rt.d)((0, ht.f)(aK).pack), {
        userContext: UK
      } = (0, AK.c)(), vK = (0, ht.l)(aK.tiers, pK.own.superGems, UK.playerHasRank("developer"), !0 === pK.totalsForAll) ? pK.own.superGems : null, sK = aK.tiers.length, jK = void 0 !== pK.around && pK.around.length > 0 ? pK.around : null, tK = null !== jK && jK[0].rank > (null !== (wK = null === (iK = pK.entries.at(-1)) || void 0 === iK ? void 0 : iK.rank) && void 0 !== wK ? wK : 0) + 1;
      return (0, aw.jsxs)(Ri.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, aw.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: VK("seasonPass:giftingLeaderboard")
        }), 0 === pK.entries.length && (0, aw.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: VK(XK ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), pK.entries.length > 0 && (0, aw.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: pK.entries.map((KK => (0, aw.jsx)(Dt, {
            entry: KK,
            totalsForAll: !0 === pK.totalsForAll,
            config: aK,
            accruing: XK,
            topPackUrl: WK,
            lastTier: sK
          }, KK.player.name)))
        }), null !== jK && (0, aw.jsxs)("div", {
          className: ji()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === pK.totalsForAll
          }),
          children: [tK && (0, aw.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, aw.jsx)(lK.b, {
              name: "ellipsis"
            })
          }), (0, aw.jsx)("ol", {
            className: ji()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !tK
            }),
            role: "list",
            children: jK.map((KK => (0, aw.jsx)(Dt, {
              entry: KK,
              totalsForAll: !0 === pK.totalsForAll,
              config: aK,
              accruing: XK,
              topPackUrl: WK,
              lastTier: sK
            }, KK.player.name)))
          })]
        }), null === jK && null !== rK && (0, aw.jsxs)("div", {
          className: ji()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === pK.totalsForAll
          }),
          children: ["number" === typeof rK && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)("span", {
              className: "SeasonGiftingRank",
              children: rK.toLocaleString()
            }), (0, aw.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: VK("seasonPass:giftingYou")
            })]
          }), "unnumbered" === rK && (0, aw.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: VK("seasonPass:giftingYou")
          }), "unranked" === rK && (0, aw.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: VK("seasonPass:giftingNotRanked", {
              places: Nt.i.toLocaleString()
            })
          }), (0, aw.jsx)(Ot, {
            superGems: vK,
            lastTier: sK
          })]
        })]
      })
    }

    function Dt(KK) {
      let {
        entry: wK,
        totalsForAll: iK,
        config: pK,
        accruing: aK,
        topPackUrl: AK,
        lastTier: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)();
      return (0, aw.jsxs)("li", {
        className: ji()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: wK.isOwn,
          SeasonGiftingRowTop: null !== wK.topPlace
        }),
        children: [(0, aw.jsx)("span", {
          className: "SeasonGiftingRank",
          children: wK.rank.toLocaleString()
        }), (0, aw.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, aw.jsx)(bt.c, {
            playerSocialPreview: {
              ...wK.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), iK && (0, aw.jsx)(Mt, {
          topPlace: wK.topPlace,
          config: pK,
          accruing: aK
        }), !iK && (0, aw.jsxs)(aw.Fragment, {
          children: [1 === wK.topPlace && (0, aw.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: VK("seasonPass:giftingWinsCharacter"),
            "aria-label": VK("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, aw.jsx)(lK.b, {
              name: "crown"
            })
          }), null !== wK.topPlace && null !== AK && (0, aw.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: AK,
            alt: VK("seasonPass:giftingWinsCape"),
            title: VK("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, aw.jsx)(Ot, {
          superGems: wK.superGems,
          lastTier: XK
        })]
      })
    }
    const Jt = {
      seasonGifting1GiftBot: "robot"
    };

    function Mt(KK) {
      let {
        topPlace: wK,
        config: iK,
        accruing: pK
      } = KK;
      const {
        t: aK
      } = (0, QK.C)(), XK = (0, AK.c)().userContext.getOwnedCosmeticPacks();
      if (null === wK) return null;
      const VK = [];
      1 === wK && VK.push({
        key: "ultra",
        name: aK("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: aK("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const rK = [...iK.topPacks].sort(((KK, wK) => KK.places - wK.places));
      for (const {
          pack: AK,
          places: QK
        }
        of rK)
        if (wK <= QK) {
          var WK;
          const KK = Pt(AK);
          VK.push({
            key: AK,
            name: KK.name,
            previewUrl: KK.previewUrl,
            icon: null !== (WK = Jt[AK]) && void 0 !== WK ? WK : null,
            prize: {
              pack: AK,
              earnedBy: aK("seasonPass:giftingTopPlaces", {
                places: QK
              }),
              toGo: XK.includes(AK) ? 0 : null,
              topPlaces: QK
            }
          })
        } return (0, aw.jsx)(aw.Fragment, {
        children: VK.map((KK => {
          let {
            key: wK,
            name: iK,
            previewUrl: aK,
            icon: AK,
            prize: XK
          } = KK;
          return (0, aw.jsxs)("button", {
            type: "button",
            className: ji()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === AK
            }),
            title: iK,
            "aria-label": iK,
            onClick: () => {
              qt(XK, pK)
            },
            children: [null !== AK && (0, aw.jsx)(lK.b, {
              name: AK
            }), null === AK && null !== aK && (0, aw.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: aK,
              alt: "",
              draggable: !1
            })]
          }, wK)
        }))
      })
    }

    function Ot(KK) {
      let {
        superGems: wK,
        lastTier: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return null === wK ? (0, aw.jsx)(Aj.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: pK("seasonPass:giftingTotalsHidden", {
          tier: iK
        })
      }) : (0, aw.jsx)(Di.k, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: wK
      })
    }

    function dt(KK) {
      var wK, iK;
      let {
        config: aK,
        own: AK,
        accruing: XK
      } = KK;
      const {
        t: VK
      } = (0, QK.C)(), rK = null !== (wK = null === AK || void 0 === AK ? void 0 : AK.superGems) && void 0 !== wK ? wK : 0, WK = null !== (iK = null === AK || void 0 === AK ? void 0 : AK.unlocked) && void 0 !== iK ? iK : [], UK = aK.tiers[aK.tiers.length - 1], vK = null !== AK && WK.every(Boolean), sK = Math.min((0, ht.e)(aK.tiers, rK), aK.tiers.length - 1);
      return (0, aw.jsxs)(Ri.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, aw.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, aw.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: VK("seasonPass:giftingYourGifts")
          }), vK && XK && (0, aw.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: VK("seasonPass:giftingAllUnlocked")
          }), !XK && (0, aw.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: VK("seasonPass:seasonOver")
          })]
        }), null !== AK && (0, aw.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": VK("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": UK.superGems,
          "aria-valuenow": Math.min(rK, UK.superGems),
          "aria-valuetext": VK("seasonPass:giftingTotalA11y", {
            superGems: rK.toLocaleString()
          })
        }), (0, aw.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: aK.tiers.map(((KK, wK) => {
            const iK = Pt(KK.pack),
              QK = (0, tt.b)(aK.tiers, wK, rK);
            return (0, aw.jsxs)(pK.Fragment, {
              children: [(0, aw.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, aw.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * QK + "%"
                  }
                }), null !== AK && wK === sK && (0, aw.jsx)(Ri.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": QK
                  },
                  children: (0, aw.jsx)(Di.k, {
                    amount: rK
                  })
                })]
              }), (0, aw.jsxs)("button", {
                type: "button",
                className: ji()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: WK[wK]
                }),
                onClick: () => {
                  qt(Yt(KK, wK, AK), XK)
                },
                children: [(0, aw.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, aw.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: VK("seasonPass:previewTier", {
                      tier: wK + 1
                    })
                  }), null !== iK.previewUrl && (0, aw.jsx)("img", {
                    src: iK.previewUrl,
                    alt: "",
                    draggable: !1
                  }), WK[wK] && (0, aw.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: VK("seasonPass:giftingUnlocked"),
                    children: (0, aw.jsx)(lK.b, {
                      name: "check"
                    })
                  })]
                }), (0, aw.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: iK.name
                }), (0, aw.jsx)(Di.k, {
                  className: "SeasonGiftingRoadAmount",
                  amount: KK.superGems
                })]
              })]
            }, KK.pack)
          }))
        })]
      })
    }

    function ft(KK) {
      let {
        message: wK,
        onRetry: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, aw.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, aw.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: wK
        }), (0, aw.jsx)(kK.f, {
          className: "SeasonPassScreenRetry",
          onClick: iK,
          children: pK("seasonPass:retry")
        })]
      })
    }
    var et = iK(7834);

    function ot(KK) {
      let {
        seasonId: wK,
        config: iK,
        accruing: pK,
        endsAtMs: aK
      } = KK;
      const {
        t: XK
      } = (0, QK.C)(), {
        state: VK,
        retry: rK
      } = (0, et.e)(wK, !0), WK = (0, AK.c)().userContext.getOwnedCosmeticPacks(), UK = "loaded" === VK.status ? {
        superGems: VK.leaderboard.own.superGems,
        unlocked: (0, tt.e)(iK.tiers, VK.leaderboard.own.superGems, WK),
        topPacksOwned: iK.topPacks.map((KK => {
          let {
            pack: wK
          } = KK;
          return WK.includes(wK)
        }))
      } : null;
      return (0, aw.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, aw.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === VK.status && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(dt, {
              config: iK,
              own: null,
              accruing: pK
            }), (0, aw.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, aw.jsx)(Kw.e, {})
            })]
          }), "error" === VK.status && (0, aw.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, aw.jsx)(ft, {
              message: XK("seasonPass:errorLoadGifting"),
              onRetry: rK
            })
          }), "loaded" === VK.status && null !== UK && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(dt, {
              config: iK,
              own: UK,
              accruing: pK
            }), (0, aw.jsx)(Ct, {
              leaderboard: VK.leaderboard,
              config: iK,
              accruing: pK
            })]
          })]
        }), (0, aw.jsx)(Lt, {
          config: iK,
          own: UK,
          accruing: pK,
          endsAtMs: aK
        })]
      })
    }
    var Ft = iK(11284);

    function Zt(KK) {
      let {
        show: wK
      } = KK;
      const {
        keys: iK,
        shownKey: pK
      } = At(wK);
      return (0, aw.jsx)(aw.Fragment, {
        children: iK.map((KK => (0, aw.jsx)(xt, {
          show: KK === pK
        }, KK)))
      })
    }

    function xt(KK) {
      let {
        show: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), aK = (0, mX.k)();
      (0, pK.useEffect)((() => wK ? Ej.e : void 0), [wK]);
      const [XK, VK] = (0, dj.d)(wK, (KK => {
        (0, dK.reportAnalyticsClick)({
          id: "season_pass.open",
          value: KK
        })
      })), {
        userContext: rK
      } = (0, AK.c)(), WK = "loaded" === aK.status ? aK.view : "noSeason" === aK.status ? null : function(KK) {
        var wK;
        let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const pK = (0, oj.B)(iK),
          aK = (0, ej.i)(pK);
        if (null === aK) return null;
        if ((null === (wK = Fj) || void 0 === wK ? void 0 : wK.config) !== aK || Fj.state.hasHyperRank !== KK || Zj !== (0, oj.g)()) {
          Zj = (0, oj.g)();
          const wK = {
            seasonId: aK.seasonId,
            seasonNumber: aK.seasonNumber,
            xp: 0,
            endsInMs: aK.endsAtMs - pK,
            claimEndsInMs: aK.endsAtMs + aK.claimGraceMs - pK,
            hasHyperRank: KK,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          Fj = {
            ...(0, fj.f)(aK, wK, iK),
            claimable: [],
            placeholder: !0
          }
        }
        return Fj
      }(rK.getPlayerRanks().includes("hyper"));
      return (0, aw.jsxs)(EK.d, {
        className: "SeasonPassScreen",
        style: wK ? void 0 : pt,
        bleed: !0,
        children: [null === WK && "loading" === aK.status && (0, aw.jsx)(Kw.e, {}), null === WK && "error" === aK.status && (0, aw.jsx)(yt, {}), "noSeason" === aK.status && (0, aw.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, aw.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Xv.f)(iK)
          })
        }), null !== WK && (0, aw.jsx)(St, {
          show: wK,
          view: WK,
          claimingKeys: "loaded" === aK.status ? aK.claimingKeys : zt,
          loadFailed: "error" === aK.status,
          tab: XK,
          onTabChange: VK
        })]
      })
    }

    function yt() {
      const {
        t: KK
      } = (0, QK.C)();
      return (0, aw.jsx)(ft, {
        message: KK("seasonPass:errorLoad"),
        onRetry: () => {
          mX.c.retry()
        }
      })
    }
    const zt = new Set;

    function St(KK) {
      let {
        show: wK,
        view: iK,
        claimingKeys: aK,
        loadFailed: AK,
        tab: XK,
        onTabChange: VK
      } = KK;
      const {
        t: rK
      } = (0, QK.C)(), WK = iK.config.gifting, UK = null !== WK && "gifting" === XK, vK = (0, fj.j)(iK), sK = aK.size > 0, jK = (0, jt.y)(), tK = (0, pK.useRef)({
        view: iK,
        itemsEnabled: jK
      });
      tK.current = {
        view: iK,
        itemsEnabled: jK
      };
      const RK = (0, pK.useCallback)((KK => {
          const {
            view: wK,
            itemsEnabled: iK
          } = tK.current, pK = (0, Oj.g)(wK.config, KK);
          null !== pK && (0, fj.q)(pK, wK, iK) ? (0, Ej.m)(pK, KK) : function(KK) {
            mX.c.claim(KK).catch((KK => {
              console.error("Failed to claim season pass reward", KK)
            }))
          }(KK)
        }), []),
        {
          body: cK,
          pageTabs: PK
        } = (0, pK.useContext)(GK.j);
      (0, Ft.e)(cK, wK && null !== WK && PK, (KK => {
        VK(1 === KK ? "gifting" : "pass")
      }));
      const {
        keys: uK,
        shownKey: YK
      } = At(!UK && !AK);
      return (0, aw.jsxs)("div", {
        className: ji()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: UK,
          SeasonPassScreenPlaceholder: iK.placeholder
        }),
        children: [(0, aw.jsx)(mj, {
          view: iK,
          claiming: sK
        }), wK && null !== WK && !PK && (0, aw.jsx)(VW.c, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: rK("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: rK("seasonPass:giftingTab")
          }],
          value: XK,
          ariaLabel: rK("seasonPass:title"),
          onChange: VK,
          swipeable: !0
        }), UK && (0, aw.jsx)(ot, {
          seasonId: iK.state.seasonId,
          config: WK,
          accruing: (0, fj.p)(iK),
          endsAtMs: iK.config.endsAtMs
        }, iK.state.seasonId), !UK && AK && (0, aw.jsx)(yt, {}), uK.map((KK => {
          const AK = !wK || KK !== YK;
          return (0, aw.jsxs)(pK.Fragment, {
            children: [(0, aw.jsx)(rt, {
              view: iK,
              claimingKeys: aK,
              hyperWaitingCount: vK,
              onClaim: RK,
              hidden: AK
            }), (0, aw.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: AK ? pt : void 0,
              children: [(0, aw.jsx)(Sj, {
                count: iK.claimable.length,
                claiming: sK
              }), (0, aw.jsx)(kj.d, {
                waitingCount: vK,
                hasHyperRank: iK.state.hasHyperRank,
                accruing: (0, fj.p)(iK)
              })]
            })]
          }, KK)
        }))]
      })
    }
    var mt = iK(5450);

    function Tt() {
      return (0, aw.jsx)(mt.f, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var Gt = iK(1583);

    function Et(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return iK => (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)("span", {
          className: iK,
          children: KK
        }), wK]
      })
    }

    function kt(KK) {
      return (0, tK.r)((0, tK.D)(KK))
    }

    function lt() {
      const {
        t: KK
      } = (0, QK.C)(), {
        gameState: wK
      } = (0, sK.t)(["gameState"]), iK = (0, mX.l)(), pK = mW(), aK = !!(0, VK.h)("canCustomiseChar"), AK = (0, EW.c)(), XK = "inGame" === wK, WK = KK => () => {
        jK.h.openPage(KK)
      }, UK = [{
        key: kt(cK.q.SETTINGS),
        page: cK.q.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: KK("general:settings"),
        name: Et(KK("general:settings")),
        open: WK(cK.q.SETTINGS),
        Shown: null
      }];
      if (XK && !aK || UK.push({
          key: kt(cK.q.CUSTOMISATION),
          page: cK.q.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: KK("general:customize"),
          name: Et(KK("general:customize")),
          open: WK(cK.q.CUSTOMISATION),
          Shown: null
        }), rK.featureFlags.useSocialFeatures && UK.push({
          key: kt(cK.q.SOCIAL),
          page: cK.q.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: KK("socialBar:social"),
          name: Et(KK("socialBar:social"), (0, aw.jsx)(WU.e, {})),
          open: () => {
            (0, dK.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), jK.h.openPage(cK.q.SOCIAL)
          },
          Shown: null
        }), iK) {
        const wK = null !== iK.gifting;
        UK.push({
          key: kt(cK.q.SEASON_PASS),
          page: cK.q.SEASON_PASS,
          seasonPassTab: wK ? "pass" : null,
          icon: "ticket-perforated",
          title: KK("seasonPass:title"),
          name: Et(KK("seasonPass:title")),
          open: () => {
            (0, dj.b)("menuTab")
          },
          Shown: null
        }), wK && UK.push({
          key: `${kt(cK.q.SEASON_PASS)}_gifting`,
          page: cK.q.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: KK("seasonPass:giftingTab"),
          name: Et(KK("seasonPass:giftingTab")),
          open: () => {
            (0, dj.b)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (jW) {
        const {
          Label: KK,
          Shown: wK
        } = jW;
        UK.push({
          key: kt(cK.I),
          page: cK.I,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: wK => (0, aw.jsx)(KK, {
            nameClassName: wK
          }),
          open: WK(cK.I),
          Shown: wK
        })
      }
      return pK.shown && UK.push({
        key: kt(cK.q.COSMETIC_SHOP),
        page: cK.q.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: KK("store:title"),
        name: Et(KK("store:title"), (0, aw.jsx)(TW, {
          badge: pK.badge
        })),
        open: WK(cK.q.COSMETIC_SHOP),
        Shown: null
      }), AK && UK.push({
        key: kt(cK.q.LOBBY_LEADERBOARD),
        page: cK.q.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: GW.n.icon,
        title: KK("general:lobby"),
        name: Et(KK("general:lobby")),
        open: GW.n.open,
        Shown: null
      }), UK
    }

    function nt(KK) {
      let {
        entry: wK,
        children: iK
      } = KK;
      const {
        Shown: pK
      } = wK;
      return null === pK ? (0, aw.jsx)(aw.Fragment, {
        children: iK
      }) : (0, aw.jsx)(pK, {
        children: iK
      })
    }

    function Bt(KK, wK, iK) {
      return KK.page === wK && (null === KK.seasonPassTab || KK.seasonPassTab === iK)
    }
    var KR = iK(1388);
    const wR = ["full", "named", "compact", "icons"];

    function iR(KK) {
      var wK;
      let {
        entry: iK,
        open: pK,
        joined: aK,
        inGame: AK
      } = KK;
      const XK = {
          ...AK ? {
            role: "button"
          } : (0, kK.kb)({
            focusOnClick: !1
          }),
          ...Gt.c
        },
        VK = (0, cQ.g)((KK => {
          (0, kK.cb)(KK.currentTarget), pK || iK.open()
        }), "pointerup");
      return (0, aw.jsxs)("div", {
        ...XK,
        ...(0, dK.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: iK.key
        }, pK),
        onPointerDown: KK => {
          XK.onPointerDown(KK), VK.onPointerDown(KK)
        },
        onPointerUp: KK => {
          XK.onPointerUp(KK), VK.onPointerUp(KK)
        },
        onClick: VK.onClick,
        title: null !== (wK = iK.title) && void 0 !== wK ? wK : void 0,
        "aria-current": pK ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": pK ? "true" : void 0,
        className: ji()("MenuPageTab", {
          MenuPageTabOpen: pK,
          MenuPageTabJoined: aK
        }),
        children: [(0, aw.jsx)(lK.b, {
          name: iK.icon,
          fixedWidth: !0
        }), iK.name("MenuPageTabName")]
      })
    }

    function pR(KK) {
      let {
        page: wK
      } = KK;
      const {
        t: iK
      } = (0, QK.C)(), {
        gameState: aK
      } = (0, sK.t)(["gameState"]), AK = lt(), XK = (0, dj.e)(), [VK, rK] = (0, pK.useState)(null), [WK, UK] = (0, pK.useState)(null);
      ! function(KK, wK) {
        (0, pK.useLayoutEffect)((() => {
          if (!KK || !wK) return;
          const iK = KK.parentElement,
            pK = () => wK.offsetWidth <= KK.clientWidth + 1,
            aK = new ResizeObserver((() => {
              var KK;
              if ((0, KR.s)(window.innerWidth, window.innerHeight)) return void(iK.dataset.pageTabs = "dropdown");
              let wK = wR.indexOf(null !== (KK = iK.dataset.pageTabs) && void 0 !== KK ? KK : "");
              if (-1 === wK && (wK = void 0 === iK.dataset.pageTabs ? 0 : wR.length - 1, iK.dataset.pageTabs = wR[wK]), pK()) {
                for (; wK > 0; wK--)
                  if (iK.dataset.pageTabs = wR[wK - 1], !pK()) return void(iK.dataset.pageTabs = wR[wK])
              } else {
                for (wK++; wK < wR.length; wK++)
                  if (iK.dataset.pageTabs = wR[wK], pK()) return;
                iK.dataset.pageTabs = "dropdown"
              }
            }));
          aK.observe(iK), aK.observe(KK), aK.observe(wK);
          for (const wK of iK.children)
            if (wK !== KK) {
              aK.observe(wK);
              for (const KK of wK.children) aK.observe(KK)
            } return () => {
            aK.disconnect(), delete iK.dataset.pageTabs
          }
        }), [KK, wK])
      }(VK, WK);
      const vK = "inGame" === aK;
      return (0, aw.jsx)("div", {
        ref: rK,
        className: "MenuPageTabs",
        children: (0, aw.jsx)("div", {
          ref: UK,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": iK("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: AK.map(((KK, iK) => (0, aw.jsx)(nt, {
            entry: KK,
            children: (0, aw.jsx)(iR, {
              entry: KK,
              open: Bt(KK, wK, XK),
              joined: iK > 0 && AK[iK - 1].page === KK.page,
              inGame: vK
            })
          }, KK.key)))
        })
      })
    }
    var aR = iK(2190);

    function AR(KK) {
      let {
        entryKey: wK,
        onCount: iK
      } = KK;
      return (0, pK.useEffect)((() => (iK(wK, 1), () => {
        iK(wK, -1)
      })), [wK, iK]), null
    }

    function XR(KK) {
      let {
        entry: wK,
        onTouchPick: iK
      } = KK;
      const pK = (0, cQ.g)((() => {
        iK(wK)
      }), "pointerup");
      return (0, aw.jsxs)("div", {
        ...Gt.c,
        onPointerDown: KK => {
          Gt.c.onPointerDown(KK), pK.onPointerDown(KK)
        },
        onPointerUp: KK => {
          Gt.c.onPointerUp(KK), pK.onPointerUp(KK)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, aw.jsx)(lK.b, {
          name: wK.icon,
          fixedWidth: !0
        }), wK.name("MenuPageTabsDropdownRowName")]
      })
    }

    function VR(KK) {
      var wK, iK;
      let {
        page: aK
      } = KK;
      const {
        t: AK
      } = (0, QK.C)(), {
        gameState: XK
      } = (0, sK.t)(["gameState"]), VK = lt(), rK = (0, dj.e)(), WK = (0, pK.useRef)(null), [UK, vK] = (0, pK.useState)((() => new Map)), jK = (0, pK.useCallback)(((KK, wK) => {
        vK((iK => {
          var pK;
          return new Map(iK).set(KK, (null !== (pK = iK.get(KK)) && void 0 !== pK ? pK : 0) + wK)
        }))
      }), []);
      (0, pK.useEffect)((() => {
        const KK = WK.current;
        return (0, aR.c)((() => (0, aR.w)() && (0, Qp.g)(KK)))
      }), []), (0, pK.useEffect)((() => {
        const KK = WK.current,
          wK = new ResizeObserver((wK => {
            let [iK] = wK;
            0 === iK.contentRect.height && (0, Qp.g)(KK)
          }));
        return wK.observe(KK), () => {
          wK.disconnect()
        }
      }), []);
      const tK = VK.filter((KK => null !== KK.Shown)),
        RK = VK.filter((KK => {
          var wK;
          return null === KK.Shown || (null !== (wK = UK.get(KK.key)) && void 0 !== wK ? wK : 0) > 0
        })),
        cK = VK.find((KK => Bt(KK, aK, rK))),
        PK = KK => {
          KK !== cK && ((0, dK.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: KK.key
          }), KK.open())
        },
        uK = KK => {
          (0, Qp.g)(WK.current), PK(KK)
        };
      return (0, aw.jsxs)("div", {
        ref: WK,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: KK => {
          (0, kK.cb)(KK.currentTarget)
        },
        children: [tK.map((KK => (0, aw.jsx)(nt, {
          entry: KK,
          children: (0, aw.jsx)(AR, {
            entryKey: KK.key,
            onCount: jK
          })
        }, KK.key))), (0, aw.jsx)(Qp.d, {
          options: RK.map((KK => ({
            value: KK.key,
            label: (0, aw.jsx)(XR, {
              entry: KK,
              onTouchPick: uK
            })
          }))),
          value: null !== (wK = null === cK || void 0 === cK ? void 0 : cK.key) && void 0 !== wK ? wK : "",
          label: (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)(lK.b, {
              name: null !== (iK = null === cK || void 0 === cK ? void 0 : cK.icon) && void 0 !== iK ? iK : "layer-group",
              fixedWidth: !0
            }), (0, aw.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === cK || void 0 === cK ? void 0 : cK.name("MenuPageTabsDropdownName"), void 0 === cK && (0, aw.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: AK("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== XK,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: KK => {
            const wK = RK.find((wK => wK.key === KK.value));
            PK(wK)
          }
        })]
      })
    }
    var rR = iK(40001),
      QR = iK(4860),
      WR = iK(40007),
      UR = iK(40011),
      vR = iK(40018),
      sR = iK(1355);
    const jR = (0, pK.lazy)((() => Promise.all([iK.e(148), iK.e(269), iK.e(270), iK.e(150)]).then((() => iK(42934))).then((KK => ({
      default: KK.CodeEditor
    })))));

    function tR() {
      jK.h.openPage(cK.q.WORLD_CODE)
    }

    function RR() {
      null === jK.h.topDialog() ? jK.h.close() : jK.h.closePage(cK.q.WORLD_CODE)
    }
    const cR = (0, pK.memo)((function(KK) {
        let {
          show: wK
        } = KK;
        const {
          gameState: iK
        } = (0, sK.t)(["gameState"]);
        return "inGame" === iK && (0, aw.jsx)(pK.Suspense, {
          fallback: null,
          children: (0, aw.jsx)(jR, {
            show: wK,
            onOpen: tR,
            onClose: RR,
            isLobbyCode: !0
          })
        })
      })),
      PR = (0, vW.c)() ? (0, pK.lazy)((() => Promise.all([iK.e(319), iK.e(314), iK.e(317), iK.e(321), iK.e(352), iK.e(353)]).then((() => iK(45034))))) : null,
      uR = (0, pK.memo)((function() {
        const {
          t: KK
        } = (0, QK.C)(), {
          gameState: wK,
          crosshairGameView: iK,
          everythingMenuOverLoadingScreen: XK,
          worldPanelHud: VK
        } = (0, sK.t)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), WK = (0, rR.b)("legacyNavigationBar"), UK = (0, jK.o)(), vK = (0, sR.b)(UK), RK = (0, tK.B)(vK), PK = (0, tK.n)(vK), YK = (0, tK.l)(UK), qK = (0, tK.f)(UK), gK = "inGame" === wK, IK = (0, ii.usePurchasesAllowed)(), [LK, HK] = (0, pK.useState)(null), hK = (0, pK.useRef)(null), NK = (0, tK.k)(UK, cK.q.CUSTOMISATION);
        (0, pK.useEffect)((() => {
          NK && (0, dK.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, QR.c)()
          })
        }), [NK]), (0, pK.useEffect)((() => {
          !qK && sK.e.get("everythingMenuOverLoadingScreen") && sK.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [qK]);
        const bK = RK === cK.q.SHOP,
          CK = (0, pK.useRef)(null),
          DK = (0, pK.useCallback)((() => null !== CK.current && (0, Bs.e)(CK.current)), []);
        (0, pK.useEffect)((() => jK.h.registerStepBack(DK)), [DK]);
        const JK = qK && !iK && null === (0, tK.N)(UK),
          MK = function(KK) {
            const {
              userContext: wK
            } = (0, AK.c)(), iK = DW("menuAdForRanks", wK !== rw.NULL_USER_CONTEXT ? (0, wj.f)(wK.getPlayerRanks()) : null, !0), pK = !(0, rK.isMobileApp)() && (0, ij.m)() && iK;
            return {
              shown: MW(KK, pK) && KK,
              mountsAd: pK
            }
          }(JK && RK !== cK.q.COSMETIC_SHOP && RK !== cK.q.WORLD_CODE),
          OK = !gK,
          fK = JK && OK;
        let eK = OK || RK === cK.I ? "1" : "0.85";
        null !== VK && (eK = "0"), (0, pK.useLayoutEffect)((() => {
          if (fK) return sK.e.set({
            menuCoversPage: !0
          }), () => {
            sK.e.set({
              menuCoversPage: !1
            })
          }
        }), [fK]), (0, UR.c)("EverythingMenuShown", JK), (0, UR.c)("EverythingMenuCoversPage", fK);
        const oK = (0, pK.useRef)(null),
          FK = JK && gK;
        (0, WR.f)(oK, FK && PK, ".PauseMenuLeave", "leave"), (0, WR.f)(oK, FK, ".EverythingMenuBody", "menu");
        const ZK = null !== RK && !bK,
          xK = ZK && RK !== cK.q.WORLD_CODE && WK,
          [yK, zK] = (0, pK.useState)(null),
          [SK, mK] = (0, pK.useState)(null),
          TK = (0, pK.useMemo)((() => ({
            page: yK,
            tabs: SK,
            body: CK,
            pageTabs: xK
          })), [yK, SK, xK]),
          [EK, lK] = (0, pK.useState)(0),
          BK = EK > 0;
        (0, WR.f)(oK, FK && ZK, BK ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const Kw = (0, aw.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: mK
          }),
          ww = (0, aw.jsx)("div", {
            className: ji()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== LK,
              EverythingMenuCloseButtonInBar: ZK
            }),
            "data-click-sound": "on",
            onClick: () => {
              jK.h.closeTop()
            },
            children: (0, aw.jsx)(kK.j, {
              className: "EverythingMenuCloseButton",
              padBack: null === LK
            })
          });
        return (0, aw.jsx)(kX.c, {
          showing: qK,
          globallyUniqueKey: dA.b,
          alwaysMountChildren: !0,
          keepsMovement: bK,
          doGameplayStartStopOnShow: gK && RK !== cK.q.WORLD_CODE,
          children: (0, aw.jsx)(nX.b, {
            className: ji()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: XK,
              EverythingMenuWorldTouchControl: "touchControls" === VK
            }),
            show: JK,
            children: (0, aw.jsx)(lX.b, {
              close: () => {
                jK.h.back()
              },
              escDoesExit: RK !== cK.q.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== LK ? FQ : void 0,
              closeOnPressBackground: xQ,
              children: (0, aw.jsxs)("div", {
                className: ji()("EverythingMenu", {
                  EverythingMenuWithBar: ZK && !BK,
                  EverythingMenuWithAd: MK.shown
                }),
                ref: oK,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": eK
                },
                children: [(null !== RK && !ZK || PK && !gK) && null === LK && ww, null !== RK && null !== LK && (0, aK.createPortal)(ww, LK), (0, aw.jsx)("div", {
                  ref: CK,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, aw.jsx)(GK.j.Provider, {
                    value: TK,
                    children: (0, aw.jsxs)(GK.d.Provider, {
                      value: lK,
                      children: [(YK || gK) && (0, aw.jsx)(sU, {
                        open: YK,
                        show: PK
                      }), (0, aw.jsx)(FX, {
                        show: RK === cK.q.SETTINGS
                      }), (0, aw.jsx)(EX, {
                        show: RK === cK.q.CUSTOMISATION
                      }), (0, aw.jsx)(QQ.Provider, {
                        value: HK,
                        children: (0, aw.jsx)(pK.Suspense, {
                          fallback: null,
                          children: (0, aw.jsx)(KW, {
                            show: bK
                          })
                        })
                      }), (0, aw.jsx)(WW, {
                        show: RK === cK.q.LOBBY_LEADERBOARD
                      }), IK && (0, aw.jsx)(ns, {
                        show: RK === cK.q.COSMETIC_SHOP
                      }), !IK && (0, aw.jsx)(Ds, {
                        show: RK === cK.q.COSMETIC_SHOP
                      }), (0, aw.jsx)(Jj, {
                        show: RK === cK.q.SOCIAL
                      }), (0, aw.jsx)(Zt, {
                        show: RK === cK.q.SEASON_PASS
                      }), (0, aw.jsx)(cR, {
                        show: RK === cK.q.WORLD_CODE
                      }), PR && RK === cK.I && (0, aw.jsx)(pK.Suspense, {
                        fallback: (0, aw.jsx)(nK.d, {}),
                        children: (0, aw.jsx)(PR, {})
                      })]
                    })
                  })
                }), ZK && (0, aw.jsxs)("div", {
                  className: ji()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: BK,
                    EverythingMenuBarWithPageTabs: xK
                  }),
                  "data-taps-while-playing": "touchControls" === VK ? "" : void 0,
                  children: [(0, aw.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!BK && (0, aw.jsx)(RW.f, {
                      place: "bar"
                    }), xK && (0, aw.jsx)(VR, {
                      page: RK
                    }), xK && Kw, (0, aw.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: zK
                    })]
                  }), !xK && Kw, xK && (0, aw.jsx)(pR, {
                    page: RK
                  }), (0, aw.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!gK && (0, uK.isDiscordClient)() && (0, aw.jsx)(kK.R, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, mi.o)()
                      },
                      children: KK("settingsMenu:exitGame")
                    }), IK && (0, aw.jsx)(Tt, {}), null === LK && ww]
                  })]
                }), (0, aw.jsx)(pK.Suspense, {
                  fallback: null,
                  children: (0, aw.jsx)(vR.b, {})
                }), (MK.mountsAd || MK.shown) && (0, aw.jsx)(nX.b, {
                  ref: hK,
                  className: ji()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: bK
                  }),
                  show: MK.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: MK.mountsAd && (0, aw.jsx)(Kj.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: hK
                    },
                    showing: MK.shown,
                    verticalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  39909: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      g: () => WK
    });
    const pK = iK.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      aK = iK.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      AK = iK.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      XK = iK.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      VK = iK.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      rK = new Map([
        [2100, pK],
        [5250, AK],
        [11e3, XK],
        [22e3, VK]
      ]);

    function QK(KK) {
      return rK.get(KK)
    }
    const WK = aK
  },
  39954: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => tK,
      d: () => cK
    });
    iK(39957);
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1574),
      rK = iK(1974),
      QK = iK(5444),
      WK = iK(1884),
      UK = iK(4942),
      vK = iK(5783),
      sK = iK(4031),
      jK = iK(1368);

    function tK(KK) {
      let {
        endsAt: wK,
        className: iK,
        children: pK
      } = KK;
      return (0, jK.jsxs)(VK.d, {
        level: 2,
        as: "span",
        className: AK()("NewPlayerDealClock", iK),
        children: [(0, jK.jsx)(WK.b, {
          name: "hourglass"
        }), (0, jK.jsx)(QK.g, {
          toTime: wK
        }), pK]
      })
    }

    function RK(KK) {
      let {
        offered: wK,
        needsLogin: iK,
        busy: pK,
        highlight: aK,
        lit: QK,
        onBuy: WK
      } = KK;
      const {
        t: tK
      } = (0, XK.C)(), {
        pack: RK
      } = wK, cK = (0, vK.g)(wK.package), PK = tK("newPlayerDeal:split", {
        usual: RK.usualGems.toLocaleString(),
        bonus: (RK.gems - RK.usualGems).toLocaleString()
      });
      return (0, jK.jsxs)(VK.d, {
        level: 2,
        className: AK()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aK
        }),
        children: [(0, jK.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [QK && (0, jK.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, jK.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, jK.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jK.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, jK.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, jK.jsx)("img", {
            src: sK.c[wK.tier],
            alt: "",
            draggable: !1
          }), (0, jK.jsx)(VK.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: tK("newPlayerDeal:tag")
          })]
        }), (0, jK.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, jK.jsx)(UK.k, {
            className: "NewPlayerDealPackAmount",
            amount: RK.gems
          }), QK && (0, jK.jsx)(VK.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: PK
          }), !QK && (0, jK.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: PK
          })]
        }), (0, jK.jsx)(rK.k, {
          className: "NewPlayerDealBuy",
          loading: pK,
          onClick: WK,
          ariaLabel: tK("newPlayerDeal:buyLabel", {
            amount: RK.gems.toLocaleString(),
            price: cK
          }),
          children: tK(iK ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: cK
          })
        })]
      })
    }

    function cK(KK) {
      let {
        view: wK,
        needsLogin: iK,
        busy: aK,
        highlight: rK,
        lit: QK = !1,
        limitBelow: WK = !0,
        onBuy: UK
      } = KK;
      const {
        t: vK
      } = (0, XK.C)();
      return (0, jK.jsxs)("div", {
        className: AK()("NewPlayerDealPacks", wK.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [wK.packs.map(((KK, wK) => (0, jK.jsxs)(pK.Fragment, {
          children: [wK > 0 && (0, jK.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, jK.jsx)("i", {})
          }), (0, jK.jsx)(RK, {
            offered: KK,
            needsLogin: iK,
            busy: aK,
            highlight: rK === KK.pack.packageId,
            lit: QK,
            onBuy: () => {
              UK(KK)
            }
          })]
        }, KK.pack.packageId))), WK && (0, jK.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, jK.jsx)(VK.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: vK("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39963: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => NK,
      i: () => CK,
      l: () => hK
    });
    iK(39957);
    var pK = iK(5533),
      aK = iK(2004),
      AK = iK(5517),
      XK = iK(5597),
      VK = iK(5669),
      rK = iK(5648),
      QK = iK(5561),
      WK = iK(1496),
      UK = iK(1854),
      vK = iK(1397),
      sK = iK(1974),
      jK = iK(1884),
      tK = iK(4942),
      RK = iK(5454),
      cK = iK(5609),
      PK = iK(5420),
      uK = iK(5422),
      YK = iK(5429),
      qK = iK(1368);
    const gK = new VK.d(QK.getBillingClient, QK.addPurchaseRecordListener);

    function IK(KK, wK) {
      return (null === KK || !(0, PK.m)(KK)) && ((0, aK.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${wK.pack.packageId}`
      }), null !== KK && (0, PK.s)(KK), (0, cK.r)() || NK(wK.pack.gems), !0)
    }
    const LK = "newPlayerDeal";

    function HK(KK, wK) {
      const iK = KK.packs[wK];
      return void 0 === iK ? null : {
        pkg: iK.package,
        hostInput: (0, rK.d)(LK, null)
      }
    }

    function hK(KK, wK) {
      const iK = null === (0, uK.l)() && !wK;
      (0, rK.j)(iK ? HK(KK, 0) : null), (0, rK.j)(iK ? HK(KK, 1) : null)
    }

    function NK(KK) {
      UK.NotificationProvider.showCustomPopup({
        body: wK => (0, qK.jsx)(bK, {
          gems: KK,
          close: wK
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function bK(KK) {
      let {
        gems: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, WK.C)();
      return (0, qK.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, qK.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, qK.jsx)(jK.b, {
            name: "circle-check"
          }), (0, qK.jsx)(tK.k, {
            amount: wK
          }), (0, qK.jsx)("span", {
            children: pK("newPlayerDeal:added")
          })]
        }), (0, qK.jsx)(sK.k, {
          className: "NewPlayerDealAddedOk",
          onClick: iK,
          children: pK("general:ok")
        })]
      })
    }

    function CK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: iK
      } = (0, vK.c)(), aK = (KK, iK) => {
        wK(), (0, AK.e)(KK, iK, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: VK,
        notice: rK,
        buy: WK
      } = (0, XK.e)(aK), UK = (0, QK.usePageBillingEligible)(iK), sK = (0, uK.l)(), jK = null === sK ? !UK : sK.guest && !iK.isLoggedIn();
      return {
        purchaseUnderWay: VK,
        notice: rK,
        needsLogin: jK,
        buyPack: function(wK, AK) {
          (0, PK.C)("new_player_deal.buy", (0, YK.b)(wK.arm, KK, AK.pack.packageId)), null === sK ? WK(function(KK) {
            return {
              sku: KK.pack.packageId,
              tier: KK.tier,
              amount: KK.pack.gems,
              bonusPercent: 0,
              package: KK.package
            }
          }(AK), null, LK, {
            followPending: !1
          }).then((KK => {
            ! function(KK, wK, iK) {
              const aK = (0, PK.c)(wK);
              switch (KK.kind) {
                case "completed":
                  IK(aK, iK);
                  break;
                case "pending":
                case "blocked":
                  gK.followForPage(KK.intentId, (() => {
                    RK.premiumCurrencyWalletStore.refresh(), IK(aK, iK)
                  }));
                  break;
                case "unknownPackage":
                  (0, PK.F)(wK, null);
                  break;
                case "failed":
                  KK.errorKey === pK.d.newPlayerDealUnavailable && (0, PK.F)(wK, null)
              }
            }(KK, iK, AK)
          })) : jK ? aK(AK.pack.packageId, null) : IK((0, PK.c)(iK), AK) && (0, cK.r)() && (0, cK.C)({
            amount: AK.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: AK.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40018: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => gK,
      e: () => LK,
      i: () => IK
    });
    var pK = iK(59),
      aK = iK(438),
      AK = iK(4996),
      XK = iK(1574),
      VK = iK(1974),
      rK = iK(1884),
      QK = iK(1496),
      WK = iK(26),
      UK = iK(1353),
      vK = iK(40025),
      sK = iK(10985),
      jK = iK(40027);
    const tK = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function RK(KK, wK) {
      const iK = 0 === KK.kills ? null : wK(1 === KK.kills && KK.finalKill ? "postMatch:potgFinalKill" : tK[Math.min(KK.kills, tK.length - 1)]);
      if (0 === KK.beds) return null !== iK && void 0 !== iK ? iK : "";
      if (null === iK) return 1 === KK.beds ? wK("postMatch:potgBedBreak") : wK("postMatch:potgBedBreaks", {
        count: String(KK.beds)
      });
      const pK = 1 === KK.beds ? wK("postMatch:potgBedBreakJoined") : wK("postMatch:potgBedBreaks", {
        count: String(KK.beds)
      });
      return wK("postMatch:potgKillsAndBeds", {
        kills: iK,
        beds: pK
      })
    }
    var cK = iK(40032),
      PK = iK(1368);
    let uK = null;
    const YK = new Set;

    function qK() {
      const KK = IK(),
        wK = function() {
          const [KK, wK] = (0, pK.useState)(uK);
          return (0, pK.useEffect)((() => {
            const KK = () => {
              wK(uK)
            };
            return YK.add(KK), KK(), () => {
              YK.delete(KK)
            }
          }), []), KK
        }(),
        iK = (0, cK.k)(),
        aK = (0, vK.c)(),
        {
          isUiHidden: AK
        } = (0, WK.t)(["isUiHidden"]);
      return null === KK || wK === KK.key || iK || aK || AK ? null : KK
    }

    function gK() {
      const KK = qK(),
        wK = function() {
          const {
            isTouchScreen: KK,
            menuStack: wK
          } = (0, WK.t)(["isTouchScreen", "menuStack"]);
          return !KK && (0, UK.f)(wK) && !(0, UK.k)(wK, aK.q.SHOP) && !(0, UK.k)(wK, aK.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: iK
        } = (0, WK.t)(["crosshairGameView"]);
      return null === KK || !wK || iK ? null : (0, PK.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, PK.jsx)(LK, {
          offer: KK,
          close: () => {
            ! function(KK) {
              uK = KK;
              for (const wK of YK) wK()
            }(KK.key)
          }
        })
      })
    }

    function IK() {
      const KK = (0, AK.h)("matchReplay");
      return null !== KK && (0, sK.g)(KK.key) ? null : KK
    }

    function LK(KK) {
      let {
        offer: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, QK.C)();
      return (0, PK.jsxs)(XK.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== wK.play && (0, PK.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, PK.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: pK("postMatch:playOfTheGame", {
              name: wK.play.name
            })
          }), (0, PK.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: RK(wK.play, pK)
          })]
        }), (0, PK.jsxs)(VK.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var KK, iK;
            (0, sK.l)(wK.key, null !== (KK = null === (iK = wK.play) || void 0 === iK ? void 0 : iK.playerEntityId) && void 0 !== KK ? KK : null).catch(jK.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, PK.jsx)(rK.b, {
            name: "play"
          }), " ", null !== wK.play ? pK("postMatch:watch") : pK("postMatch:watchMatch")]
        }), void 0 !== iK && (0, PK.jsx)(VK.j, {
          className: "MatchReplayCardClose",
          onClick: iK,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39489: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => sK
    });
    var pK = iK(59),
      aK = iK(1561),
      AK = iK(1496),
      XK = iK(96),
      VK = iK(39492),
      rK = iK(1397),
      QK = iK(1974),
      WK = iK(2337),
      UK = iK(1884),
      vK = iK(1368);

    function sK(KK) {
      var wK;
      let {
        onRenamed: iK,
        passEscape: sK = !1,
        autoFocus: jK = !1
      } = KK;
      const {
        t: tK
      } = (0, AK.C)(), {
        userContext: RK
      } = (0, rK.c)(), [cK, PK] = (0, pK.useState)(null !== (wK = RK.getPlayerName()) && void 0 !== wK ? wK : ""), [uK, YK] = (0, pK.useState)(null), [qK, gK] = (0, pK.useState)(!1), IK = (0, pK.useRef)(null), LK = (0, pK.useRef)(iK);
      LK.current = iK;
      const HK = (0, pK.useRef)(!0);

      function hK(KK) {
        KK !== cK && ((0, aK.l)(KK) ? (KK = (0, aK.p)(KK), YK(tK("homePage:nameCharacters"))) : YK(null), IK.current && (IK.current.value = KK), PK(KK))
      }
      return (0, pK.useEffect)((() => (HK.current = !0, () => {
        HK.current = !1
      })), []), (0, pK.useEffect)((() => {
        var KK;
        PK(null !== (KK = RK.getPlayerName()) && void 0 !== KK ? KK : "")
      }), [RK]), (0, pK.useEffect)((() => {
        const KK = IK.current;
        jK && KK && (KK.focus(), KK.setSelectionRange(KK.value.length, KK.value.length))
      }), []), (0, vK.jsxs)(vK.Fragment, {
        children: [(0, vK.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, vK.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [XK.featureFlags.canChangeName && (0, vK.jsx)(WK.d, {
              className: "EnterName",
              placeholderText: tK("homePage:enterName"),
              maxLength: aK.h,
              defaultValue: cK,
              onValueChange: KK => {
                hK(KK)
              },
              forcedText: qK || !XK.featureFlags.canChangeName ? cK : null,
              blurOnEnter: !0,
              passEscape: sK,
              domRef: IK
            }), (0, vK.jsx)(QK.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                hK((0, aK.d)())
              },
              children: (0, vK.jsx)(UK.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !XK.featureFlags.canChangeName && (0, vK.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, aK.c)(cK, !XK.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, vK.jsx)(QK.f, {
            className: "ChooseNameButton",
            disabled: qK || cK === RK.getPlayerName(),
            onClick: () => {
              cK.length < aK.j ? YK(tK("homePage:changeNameMinLengthError", {
                length: aK.j
              })) : cK.length > aK.h ? YK(tK("homePage:changeNameMaxLengthError", {
                length: aK.h
              })) : (gK(!0), YK(null), (0, VK.g)(RK, cK).then((KK => {
                var wK;
                "changed" === KK.outcome && (null === (wK = LK.current) || void 0 === wK || wK.call(LK, KK.name));
                HK.current && (gK(!1), "taken" === KK.outcome ? YK(tK("homePage:nameTaken")) : "refused" === KK.outcome ? YK(KK.message) : "failed" === KK.outcome && YK(tK((0, VK.f)(KK.failure))))
              })))
            },
            children: tK("general:choose")
          })]
        }), uK && (0, vK.jsx)("div", {
          className: "ChooseAccNameError",
          children: uK
        })]
      })
    }
  },
  39814: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK
    });
    var pK = iK(1574),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2004),
      VK = iK(1998),
      rK = iK(2938),
      QK = iK(2713),
      WK = iK(1368);

    function UK(KK) {
      return Array.isArray(KK) ? KK.map((KK => "object" === typeof KK && "style" in KK && KK.style ? {
        ...KK,
        style: {
          ...KK.style,
          colour: void 0,
          color: void 0
        }
      } : KK)) : KK
    }

    function vK(KK) {
      var wK, iK;
      let {
        title: aK,
        buttonText: vK,
        onClick: sK,
        analyticsClick: jK,
        touchPressOn: tK,
        compact: RK = !1
      } = KK;
      return (0, WK.jsxs)(pK.d, {
        level: 2,
        className: AK()("ShopHyperOffer", {
          Compact: RK
        }),
        "data-pad-focusable": !0,
        ...(0, XK.getAnalyticsClickAttributes)(jK),
        ...tK ? (0, VK.g)(sK, tK) : {
          onClick: sK
        },
        children: [(0, WK.jsx)(rK.c, {
          className: "ShopHyperOfferLogo"
        }), (0, WK.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, WK.jsx)(QK.b, {
            text: null !== (wK = UK(aK)) && void 0 !== wK ? wK : ""
          })
        }), !RK && void 0 !== vK && (0, WK.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, WK.jsx)(QK.b, {
            text: null !== (iK = UK(vK)) && void 0 !== iK ? iK : ""
          })
        })]
      })
    }
  },
  39499: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => UK,
      e: () => WK
    });
    var pK = iK(1496),
      aK = iK(96),
      AK = iK(7917),
      XK = iK(1397),
      VK = iK(1974),
      rK = iK(1884),
      QK = iK(1368);

    function WK(KK) {
      return aK.featureFlags.useLogin && (null !== KK.loggedInInfo || KK.isLoggedIn())
    }

    function UK(KK) {
      let {
        className: wK
      } = KK;
      const {
        t: iK
      } = (0, pK.C)(), {
        userContext: aK
      } = (0, XK.c)();
      return WK(aK) ? (0, QK.jsxs)(VK.R, {
        onClick: () => {
          (0, AK.c)(aK.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: aK.type
        },
        className: wK,
        children: [(0, QK.jsx)(rK.b, {
          name: "right-from-bracket"
        }), iK("auth:signOut")]
      }) : null
    }
  },
  39504: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7796),
      XK = iK(1496),
      VK = iK(1884),
      rK = iK(1974),
      QK = iK(2018),
      WK = iK(1854),
      UK = iK(5179),
      vK = iK(1574),
      sK = iK(1368);
    const jK = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function tK(KK) {
      let {
        platform: wK
      } = KK;
      const iK = "youtube" === wK;
      return (0, sK.jsxs)("span", {
        className: aK()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: iK
        }),
        children: [iK && (0, sK.jsx)(UK.c, {
          variant: "white"
        }), !iK && (0, sK.jsx)(VK.b, {
          name: jK[wK].icon,
          kit: "brands"
        })]
      })
    }

    function RK(KK) {
      let {
        platform: wK,
        link: iK,
        editable: pK,
        userContext: aK,
        onLinksUpdated: UK
      } = KK;
      const {
        t: RK
      } = (0, XK.C)(), cK = jK[wK];
      if (!iK && !pK) return null;

      function PK() {
        var KK;
        if (!aK || !UK) return;
        WK.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: cK.name
            }
          },
          prefixText: AK.s[wK],
          placeholderText: "playBloxd",
          initialValue: null !== (KK = null === iK || void 0 === iK ? void 0 : iK.handle) && void 0 !== KK ? KK : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: iK ? "general:remove" : void 0
        }).getResult().then((async KK => {
          if ("notificationTornDown" !== KK && null !== KK) try {
            "submit" === KK.type ? await QK.e.setSocialLink(aK, wK, KK.value) : await QK.e.clearSocialLink(aK, wK), UK()
          } catch (iK) {
            console.error("Failed to update social link", iK), WK.NotificationProvider.showAlertPopup({
              title: iK.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (iK) {
        const KK = `@${iK.handle}`;
        return (0, sK.jsxs)(vK.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": cK.color
          },
          href: iK.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, sK.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, sK.jsx)(tK, {
              platform: wK
            }), (0, sK.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, sK.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: KK
              })
            })]
          }), pK && (0, sK.jsx)(vK.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, rK.kb)({
              stopPropagation: !0
            }),
            onClick: KK => {
              KK.stopPropagation(), KK.preventDefault(), PK()
            },
            children: (0, sK.jsx)(VK.b, {
              name: "pen-to-square"
            })
          }), !pK && (0, sK.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, sK.jsx)(VK.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, sK.jsxs)(vK.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": cK.color
        },
        ...(0, rK.kb)(),
        onClick: () => {
          PK()
        },
        children: [(0, sK.jsx)(tK, {
          platform: wK
        }), (0, sK.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, sK.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: cK.name
          }), (0, sK.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: RK("homePage:profileSocialLinkAdd")
          })]
        }), (0, sK.jsx)(vK.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, sK.jsx)(VK.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function cK(KK) {
      let {
        socialLinks: wK,
        editable: iK = !1,
        userContext: pK,
        onLinksUpdated: aK
      } = KK;
      if (!iK && 0 === wK.length) return null;
      const XK = new Map(wK.map((KK => [KK.platform, KK]))),
        VK = iK ? AK.q : wK.map((KK => KK.platform));
      return (0, sK.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, sK.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: VK.map((KK => (0, sK.jsx)(RK, {
            platform: KK,
            link: XK.get(KK),
            editable: iK,
            userContext: pK,
            onLinksUpdated: aK
          }, KK)))
        })
      })
    }
  },
  39903: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(1368);

    function aK(KK) {
      let {
        title: wK
      } = KK;
      return (0, pK.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, pK.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: wK
        })
      })
    }
  },
  39462: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      prefetchStoreOffers: () => VK
    });
    var pK = iK(26),
      aK = iK(5551),
      AK = iK(2482),
      XK = iK(10900);

    function VK(KK) {
      let wK = !1;
      (0, AK.d)((() => {
        (0, aK.k)();
        (wK || void 0 === KK ? "landingPage" === pK.e.get("gameState") : KK) && (0, XK.e)()
      })), wK = !0
    }
  },
  39838: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1368);

    function XK(KK) {
      let {
        owned: wK,
        total: iK
      } = KK;
      return iK <= 1 ? null : (0, AK.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: iK
        }, ((KK, iK) => (0, AK.jsx)("span", {
          className: aK()("TierPip", {
            Filled: iK < wK
          })
        }, iK)))
      })
    }
  },
  39777: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      e: () => tK,
      i: () => RK
    });
    var pK = iK(59),
      aK = iK(438),
      AK = iK(26),
      XK = iK(1353),
      VK = iK(5373),
      rK = iK(5382),
      QK = iK(29);
    let WK = null;

    function UK() {
      WK = null
    }

    function vK(KK) {
      const wK = KK.getOwnedCosmeticPacks(),
        iK = (0, rK.c)(KK.dailyDrop, wK);
      return (KK, pK) => (0, VK.w)(KK, pK, wK) || (0, rK.d)(iK, KK, pK)
    }

    function sK(KK, wK) {
      const iK = {};
      for (const pK of Object.keys(KK)) {
        const aK = KK[pK];
        void 0 !== aK && wK(pK, aK) && (iK[pK] = aK)
      }
      return iK
    }

    function jK(KK, wK) {
      return null === WK || (0, XK.B)(KK) !== aK.q.CUSTOMISATION || WK.account !== wK ? null : WK
    }

    function tK(KK) {
      (0, pK.useEffect)((() => {
        UK()
      }), []);
      const [wK] = (0, pK.useState)((() => {
        const wK = jK(AK.e.get("menuStack"), KK.whamm);
        if (null === wK) return null;
        const iK = function(KK, wK, iK, pK, aK) {
          const AK = {},
            XK = {};
          let VK = !1,
            rK = !1;
          for (const WK of Object.keys(KK)) {
            const QK = KK[WK];
            if (void 0 === QK || iK[WK] !== pK[WK]) continue;
            const UK = aK(WK, QK);
            wK[WK] !== QK || UK ? (AK[WK] = QK, XK[WK] = UK, VK ||= UK) : rK = !0
          }
          if (!VK) return {};
          if (!rK) return AK;
          const QK = {};
          for (const WK of Object.keys(AK)) XK[WK] && (QK[WK] = AK[WK]);
          return QK
        }(wK.triedOn, wK.lockedThen, wK.worn, KK.getPlayerCosmetics(), vK(KK));
        return {
          ...wK,
          triedOn: iK
        }
      }));
      return wK
    }

    function RK(KK, wK, iK) {
      const VK = (0, pK.useRef)({
        userContext: KK,
        state: wK,
        scrollTop: iK
      });
      VK.current = {
        userContext: KK,
        state: wK,
        scrollTop: iK
      }, (0, pK.useEffect)((() => () => {
        const KK = VK.current;
        ! function(KK, wK) {
          const iK = (0, XK.k)(KK, aK.q.CUSTOMISATION) && (0, XK.B)(KK) !== aK.q.CUSTOMISATION;
          WK = iK ? wK : null
        }(AK.e.get("menuStack"), function(KK, wK, iK, pK) {
          return {
            ...wK,
            account: KK.whamm,
            scrollTop: iK,
            worn: {
              ...KK.getPlayerCosmetics()
            },
            lockedThen: sK(wK.triedOn, pK)
          }
        }(KK.userContext, KK.state, KK.scrollTop(), vK(KK.userContext)))
      }), [])
    }
    QK.m.subscribe("appManagerUpdated|menuStack", (KK => {
      ! function(KK) {
        null === WK || (0, XK.k)(KK, aK.q.CUSTOMISATION) || (WK = null)
      }(KK)
    }))
  },
  39863: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK,
      e: () => rK,
      g: () => VK
    });
    var pK = iK(137);
    const aK = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let AK = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      XK = aK;
    new Map, new Map, new Map;

    function VK(KK) {
      var wK;
      return null !== (wK = (0, pK.b)(AK, KK)) && void 0 !== wK ? wK : null
    }

    function rK(KK) {
      var wK;
      return null !== (wK = (0, pK.b)(XK, KK)) && void 0 !== wK ? wK : null
    }

    function QK(KK, wK) {
      const iK = KK[wK];
      return void 0 === iK || null === ("pet" === wK ? VK(iK) : rK(iK)) ? null : iK
    }
  },
  39760: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => XK,
      l: () => rK,
      o: () => QK,
      r: () => VK
    });
    var pK = iK(96),
      aK = iK(2480);
    const AK = ".bloxdreplay",
      XK = "application/octet-stream";

    function VK() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${AK}`
    }

    function rK() {
      return !(0, pK.isMobileApp)()
    }

    function QK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VK();
      return (0, aK.d)(new Blob([KK], {
        type: XK
      }), wK), wK
    }
  },
  11011: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      d: () => AK
    });
    var pK = iK(11001);
    let aK = {
      open: async () => {
        throw new Error(pK.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function AK(KK) {
      aK = KK
    }

    function XK() {
      return aK
    }
  },
  11001: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => QK,
      f: () => WK,
      j: () => rK
    });
    var pK = iK(29);
    const aK = 1500,
      AK = 1e3,
      XK = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      VK = new Set(Object.values(XK).filter((KK => "Error" === KK.type)).map((KK => KK.text)));

    function rK(KK) {
      return KK instanceof Error && VK.has(KK.message) ? KK.message : void 0
    }

    function QK(KK) {
      pK.m.OU("hideBottomMessage", KK.text)
    }

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.timeoutMs) && void 0 !== wK ? wK : "Error" === KK.type ? aK : AK;
      pK.m.OU("showBottomMessage", {
        message: KK.text,
        timeoutLength: iK,
        type: KK.type
      })
    }
  },
  39716: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      h: () => aK
    });
    var pK = iK(26);

    function aK(KK, wK) {
      return KK && !wK
    }

    function AK() {
      return aK(pK.e.get("isTouchScreen"), pK.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39849: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = (0, iK(1921).h)((KK => KK.PadLobbyShortcuts))
  },
  39840: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => sK,
      F: () => vK,
      G: () => rK,
      I: () => WK,
      M: () => PK,
      d: () => AK,
      h: () => aK,
      k: () => VK,
      m: () => UK,
      o: () => QK,
      q: () => XK,
      s: () => tK,
      w: () => RK,
      z: () => uK
    });
    var pK = iK(146);
    const aK = "bedwarsHud:",
      AK = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function XK(KK) {
      if ("" !== KK) return {
        "--team": (0, pK.I)(KK),
        "--teamText": (0, pK.M)(KK)
      }
    }

    function VK(KK) {
      return `${(0,pK.F)(KK)} Bed`
    }

    function rK(KK) {
      const wK = /^_?(\w+) Bed$/.exec(KK);
      return wK ? (0, pK.y)(wK[1]) : null
    }

    function QK(KK, wK) {
      return KK(`${aK}team_${wK}`)
    }

    function WK(KK, wK) {
      return [...KK.filter((KK => {
        let [iK] = KK;
        return iK === wK
      })), ...KK.filter((KK => {
        let [iK] = KK;
        return iK !== wK
      }))]
    }

    function UK(KK, wK) {
      return KK(`${aK}phase_${wK}`)
    }

    function vK(KK) {
      switch (KK) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function sK(KK) {
      return "slowerRespawns" === KK ? "hourglass" : "shield-halved"
    }
    const jK = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function tK(KK, wK, iK) {
      return jK.has(wK) ? KK(`${aK}upgrade_${wK}`, {
        level: (0, pK.A)(iK)
      }) : KK("alarm" === wK && iK >= 2 ? `${aK}upgrade_recallAlarm` : `${aK}upgrade_${wK}`)
    }

    function RK(KK) {
      return KK.chest ? null : AK.map((wK => {
        let iK = 0;
        for (const aK of KK.player) {
          var pK;
          if ((null === aK || void 0 === aK ? void 0 : aK.name) === wK) iK += null !== (pK = aK.amount) && void 0 !== pK ? pK : 1
        }
        return iK
      })).join(",")
    }

    function cK(KK) {
      return KK.split(",").map(Number)
    }

    function PK(KK, wK) {
      const iK = null === wK ? void 0 : cK(wK);
      return Object.fromEntries(AK.map(((wK, pK) => {
        var aK;
        const AK = KK[wK],
          XK = null !== (aK = null === AK || void 0 === AK ? void 0 : AK.amount) && void 0 !== aK ? aK : 0,
          VK = null === AK || void 0 === AK ? void 0 : AK.inventoryAmount;
        return [wK, iK && void 0 !== VK ? Math.max(0, XK + iK[pK] - VK) : XK]
      })))
    }

    function uK(KK, wK) {
      const iK = cK(wK);
      return AK.every(((wK, pK) => {
        var aK;
        return (null === (aK = KK[wK]) || void 0 === aK ? void 0 : aK.inventoryAmount) === iK[pK]
      }))
    }
  },
  8871: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK.e,
      e: () => aK,
      h: () => pK.m
    });
    var pK = iK(8877);
    const aK = [!1, !0].flatMap((KK => ["terrain", "liquid", "model", "sky"].map((wK => ({
      strict: KK,
      program: wK
    })))))
  },
  11239: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => AK
    });
    var pK = iK(36);
    const aK = "shaderPack";
    async function AK() {
      var KK;
      let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (KK = await pK.c.getItem(aK, wK)) && void 0 !== KK ? KK : null
    }
  },
  39492: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => PK,
      f: () => QK,
      g: () => tK,
      i: () => jK
    });
    var pK = iK(414),
      aK = iK(1561),
      AK = iK(1505),
      XK = iK(1403),
      VK = iK(2471);
    const rK = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function QK(KK) {
      return rK[KK]
    }

    function WK(KK) {
      return (0, VK.e)(KK) ? "outdated" : KK instanceof pK.b ? 429 === KK.httpCode ? "busy" : "server" : "offline"
    }

    function UK(KK, wK, iK) {
      return (0, XK.postJsonWithMetricsCookiesAndJsonResponse)(`${AK.clientSideServerUrls.indexUrl}${wK}`, iK, {
        retries: 3
      }, KK.getMetricsCookies()).catch((KK => (console.error("Bad response from the server when trying to change name:", wK, KK), {
        outcome: "failed",
        failure: WK(KK)
      })))
    }

    function vK(KK) {
      return "outcome" in KK && "failed" === KK.outcome
    }

    function sK(KK) {
      return console.error("Error when trying to get with new name from DB", KK), {
        outcome: "refused",
        message: KK
      }
    }
    async function jK(KK) {
      const wK = await UK(KK, "/index/name/random", {});
      return vK(wK) ? wK : "err" in wK ? sK(wK.err) : (KK.setPlayerName(wK.name), {
        outcome: "changed",
        name: wK.name
      })
    }
    async function tK(KK, wK) {
      const iK = await UK(KK, "/index/name/update", {
        name: wK
      });
      return vK(iK) ? iK : "err" in iK ? sK(iK.err) : iK.nameExists ? {
        outcome: "taken"
      } : (KK.setPlayerName(wK), {
        outcome: "changed",
        name: wK
      })
    }

    function RK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pK = 1 === wK ? 1 : 10 ** (wK - 1),
        AK = String(pK + Math.floor(iK() * (10 ** wK - pK)));
      return `${KK.slice(0,aK.h-wK)}${AK}`
    }
    const cK = [1, 2, 3, 4];
    async function PK(KK, wK) {
      const iK = await tK(KK, wK);
      if ("taken" !== iK.outcome) return iK;
      for (const pK of cK) {
        const iK = RK(wK, pK),
          aK = await tK(KK, iK);
        if ("taken" !== aK.outcome) return aK
      }
      return {
        outcome: "taken"
      }
    }
  },
  39707: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => AK,
      l: () => XK
    });
    var pK = iK(39586);
    let aK = null;

    function AK(KK) {
      aK = null === KK ? null : {
        ...KK
      }
    }

    function XK(KK) {
      return null === aK ? KK : {
        horizontal: Math.min(KK.horizontal, aK.horizontal),
        vertical: Math.min(KK.vertical, aK.vertical)
      }
    }

    function VK(KK) {
      const [wK, iK] = (0, pK.b)(KK);
      return null === aK ? [wK, iK] : [Math.max(KK[0], Math.min(wK, aK.horizontal)), Math.max(KK[1], Math.min(iK, aK.vertical))]
    }
  },
  39704: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => rK
    });
    var pK = iK(26);
    const aK = 24,
      AK = "farNametags",
      XK = 1e5;

    function VK() {
      var KK;
      return null === (KK = pK.e.get("showDistantNametags")) || void 0 === KK || KK
    }

    function rK() {
      var KK;
      return null !== (KK = function() {
        const KK = new URLSearchParams(window.location.search).get(AK),
          wK = null === KK || "" === KK ? NaN : Number(KK);
        return Number.isFinite(wK) && wK >= 0 ? Math.min(wK, XK) : null
      }()) && void 0 !== KK ? KK : VK() ? 0 : aK
    }
  },
  10580: (KK, wK, iK) => {
    function pK(KK) {
      let wK = AK[KK];
      const iK = KK.split(" ");
      if (iK.splice(iK.length - 2, 2), iK.length > 0) {
        const KK = iK.join(" "),
          pK = aK[KK];
        pK && (wK = pK)
      }
      return wK
    }
    iK.d(wK, {
      c: () => AK,
      d: () => pK
    });
    const aK = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      AK = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10752: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  10827: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      e: () => XK
    });
    const pK = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function aK(KK) {
      let wK, iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof KK) {
        if (!Number.isFinite(KK)) return "0";
        if (Math.abs(KK) < 100) {
          const wK = KK < 0 ? "-" : "",
            iK = Math.abs(KK);
          return iK >= 10 ? `${wK}${iK.toFixed(1).replace(/\.0$/,"")}` : `${wK}${iK.toFixed(2).replace(/\.?0+$/,"")}`
        }
        wK = BigInt(Math.floor(KK))
      } else wK = KK;
      const aK = wK < 0n ? -wK : wK,
        AK = wK < 0n ? "-" : "",
        XK = aK.toString();
      if (XK.length <= iK) return `${AK}${XK}`;
      const VK = 3 * Math.floor((XK.length - 1) / 3);
      if (VK < 3) return `${AK}${XK}`;
      if (VK > 3 * pK.length) {
        const KK = XK[0],
          wK = XK.slice(1, 3).replace(/0+$/, "");
        return `${AK}${wK?`${KK}.${wK}`:KK}e${XK.length-1}`
      }
      const {
        threshold: rK,
        suffix: QK
      } = pK[pK.length - VK / 3], WK = aK / rK, UK = Number(1000n * (aK % rK) / rK), vK = Number(WK) + UK / 1e3;
      let sK;
      return sK = vK >= 100 ? Math.floor(vK).toString() : vK >= 10 ? vK.toFixed(1).replace(/\.0$/, "") : vK.toFixed(2).replace(/\.?0+$/, ""), `${AK}${sK}${QK}`
    }
    const AK = pK.map((KK => {
      let {
        threshold: wK,
        suffix: iK
      } = KK;
      return {
        threshold: Number(wK),
        suffix: iK
      }
    })).filter((KK => {
      let {
        threshold: wK
      } = KK;
      return Number.isFinite(wK)
    }));

    function XK(KK) {
      const wK = Math.abs(KK),
        iK = KK < 0 ? "-" : "";
      for (const {
          threshold: pK,
          suffix: aK
        }
        of AK)
        if (wK >= pK) {
          const KK = wK / pK;
          if (KK >= 1e3) return `${iK}${wK.toExponential(2).replace("e+","e")}`;
          let AK;
          return AK = KK >= 100 ? Math.floor(KK).toString() : KK >= 10 ? KK.toFixed(1).replace(/\.0$/, "") : KK.toFixed(2).replace(/\.?0+$/, ""), `${iK}${AK}${aK}`
        } return `${iK}${wK}`
    }
  },
  39586: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(866);

    function aK(KK) {
      return [Math.max(pK.k.maxChunkHorizAddDistance, KK[0]), Math.max(pK.k.maxChunkVertAddDistance, KK[1])]
    }
  },
  10572: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => RK,
      f: () => cK,
      h: () => jK,
      j: () => UK,
      k: () => vK
    });
    var pK = iK(10577),
      aK = iK(10583),
      AK = iK(10580),
      XK = iK(137);
    const VK = new Set(["Air", "Unloaded", "temp"]),
      rK = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      QK = new Set(pK.d);

    function WK(KK) {
      var wK;
      return !VK.has(KK) && !rK.test(KK) && (null === (wK = (0, XK.b)(aK.g, KK)) || void 0 === wK ? void 0 : wK.name) === KK
    }

    function UK(KK) {
      return QK.has(KK)
    }

    function vK(KK) {
      return WK(KK) || UK(KK)
    }
    const sK = ["SuperGem", "MemberCore"];

    function jK(KK) {
      return sK.includes(KK)
    }
    let tK = null;

    function RK() {
      return null === tK && (aK.f.finish(), tK = Object.keys(aK.g).filter(WK).sort(((KK, wK) => Number(void 0 === aK.g[KK].type) - Number(void 0 === aK.g[wK].type)))), tK
    }

    function cK(KK) {
      var wK, iK;
      return ("GrayscaleArmour" === (null === (wK = (0, XK.b)(aK.g, KK)) || void 0 === wK ? void 0 : wK.type) || Object.hasOwn(AK.c, KK)) && null !== (iK = (0, AK.d)(KK)) && void 0 !== iK ? iK : null
    }
  },
  10577: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      d: () => aK
    });
    const pK = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      aK = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10730: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    var pK = iK(10646);
    const aK = "Air",
      AK = new pK.f(aK, 0, "", (0, pK.l)(""))
  },
  39971: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = 10
  },
  39774: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK,
      f: () => aK,
      h: () => VK,
      l: () => AK,
      m: () => XK
    });
    const pK = 4194304,
      aK = 16777216,
      AK = 25,
      XK = 4096,
      VK = 8192
  },
  39769: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      f: () => rK,
      h: () => aK,
      i: () => VK,
      m: () => XK,
      p: () => WK,
      q: () => QK,
      t: () => UK
    });
    var pK = iK(39774);
    const aK = "/v1/part",
      AK = "/v1/finish",
      XK = "/v1/release",
      VK = "/v1/relay",
      rK = pK.b,
      QK = 6e4,
      WK = 15e3;

    function UK(KK) {
      return Math.ceil(KK / 16384 * 1e3)
    }
  },
  39957: () => {},
  8877: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => vK,
      c: () => VK,
      d: () => XK,
      e: () => pK,
      h: () => tK,
      i: () => UK,
      m: () => aK,
      q: () => AK,
      t: () => QK,
      x: () => WK
    });
    const pK = 5;

    function aK(KK) {
      return KK === pK
    }

    function AK(KK) {
      return [...KK.features]
    }
    const XK = 262144,
      VK = 256,
      rK = 256;

    function QK(KK) {
      if ("object" !== typeof KK || null === KK || Array.isArray(KK)) return "The pack has no files.";
      const wK = [];
      for (const [iK, pK] of Object.entries(KK)) {
        if ("string" !== typeof pK) return `${iK} isn't text.`;
        wK.push({
          path: iK,
          source: pK
        })
      }
      return wK.sort(((KK, wK) => UK(KK.path, wK.path))),
        function(KK) {
          if (0 === KK.length) return "The pack has no .wgsl files.";
          if (KK.length > VK) return `The pack has more than ${VK} .wgsl files.`;
          const wK = new Set;
          for (const {
              path: iK
            }
            of KK) {
            const KK = sK(iK);
            if (null !== KK) return KK;
            if (wK.has(iK)) return `The pack has two files at ${iK}.`;
            wK.add(iK)
          }
          return vK(KK) > XK ? `The pack's .wgsl files are over ${XK/1024} KB in total.` : null
        }(wK) ?? wK
    }

    function WK(KK) {
      const wK = {};
      for (const iK of KK) wK[iK.path] = iK.source;
      return wK
    }

    function UK(KK, wK) {
      return KK < wK ? -1 : KK > wK ? 1 : 0
    }

    function vK(KK) {
      const wK = new TextEncoder;
      let iK = 0;
      for (const {
          source: pK
        }
        of KK) iK += wK.encode(pK).byteLength;
      return iK
    }

    function sK(KK) {
      if (!KK.toLowerCase().endsWith(".wgsl")) return `${KK} isn't a .wgsl file.`;
      if (KK.length > rK) return `A file path is over ${rK} characters.`;
      if (KK.includes("\\") || /[\u0000-\u001f]/.test(KK)) return `${KK} isn't a valid file path.`;
      return KK.split("/").some((KK => "" === KK || "." === KK || ".." === KK)) ? `${KK} isn't a valid file path.` : null
    }
    const jK = /^(.*)\[rot\[([1-4])$/;

    function tK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const pK = new Map;
      wK.forEach(((KK, wK) => {
        let {
          numAnimStates: iK,
          animStartIdx: aK
        } = KK;
        for (let AK = 1; AK < iK; AK++) pK.set(aK + AK - 1, wK)
      }));
      const aK = Object.entries(KK),
        AK = new Map;
      for (const [tK, RK] of aK) {
        const KK = jK.exec(tK);
        "1" === KK?.[2] && AK.set(KK[1], RK + 1)
      }
      const XK = KK => {
          const wK = jK.exec(KK);
          return wK && AK.has(wK[1]) ? {
            root: wK[1],
            rotation: Number(wK[2]) - 1
          } : null
        },
        VK = new Set(aK.map((KK => {
          let [wK] = KK;
          return XK(wK)?.root ?? wK
        }))),
        rK = (KK, iK) => {
          const pK = KK.replace(/_?0$/, "");
          return (wK[iK]?.numAnimStates ?? 0) > 1 && !VK.has(pK) ? pK : KK
        },
        QK = new Map;
      for (const [jK, tK] of aK) QK.set(tK, rK(XK(jK)?.root ?? jK, tK));
      const WK = aK.reduce(((KK, wK) => {
          let [, iK] = wK;
          return Math.max(KK, iK + 1)
        }), 0),
        UK = Array.from({
          length: WK
        }, ((KK, wK) => ({
          id: wK + 1,
          rotation: 0
        }))),
        vK = new Map,
        sK = new Map;
      for (const [jK, tK] of aK) {
        const KK = XK(jK),
          wK = pK.get(tK);
        if (void 0 !== wK) {
          const iK = QK.get(wK);
          sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "frame"
          }), KK && !sK.has(KK.root) && sK.set(KK.root, {
            name: KK.root,
            texture: iK,
            kind: "frame"
          });
          continue
        }
        const iK = QK.get(tK),
          aK = KK?.root ?? jK;
        if (iK !== aK && sK.set(aK, {
            name: aK,
            texture: iK,
            kind: "frame"
          }), KK) {
          const wK = AK.get(KK.root);
          UK[tK] = {
            id: wK,
            rotation: KK.rotation
          }, vK.set(iK, wK), sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "rotation"
          })
        } else vK.set(iK, tK + 1)
      }
      for (const jK of vK.keys()) sK.delete(jK);
      for (const [jK, tK] of iK) {
        const KK = vK.get(tK);
        void 0 === KK || vK.has(jK) || (vK.set(jK, KK), sK.delete(jK))
      }
      return {
        named: [...vK].sort(((KK, wK) => {
          let [iK] = KK, [pK] = wK;
          return iK < pK ? -1 : iK > pK ? 1 : 0
        })).map((KK => {
          let [wK, iK] = KK;
          return {
            name: wK,
            id: iK
          }
        })),
        aliases: [...sK.values()],
        layers: UK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);