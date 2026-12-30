export const id = 280;
export const ids = [280];
export const modules = {
  42880: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      isMoreOptionsInFooter: () => iD,
      isOnboardingShort: () => zD,
      showOnboardingPopup: () => fD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1608),
      nD = aD(1870),
      sD = aD(2012),
      ID = aD(1642),
      uD = aD(1170),
      yD = aD(7466),
      SD = aD(2134),
      CD = aD(148),
      FD = aD(2132),
      jD = aD(3777),
      VD = aD(1456),
      eD = aD(39753),
      bD = aD(3769),
      WD = aD(3166),
      wD = aD(1454),
      MD = aD(1911),
      AD = aD(1435);
    const PD = "OnboardingMorePanel";

    function ND(DD) {
      let {
        open: ED,
        onToggle: aD
      } = DD;
      const {
        t: cD
      } = (0, TD.H)();
      return (0, AD.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": ED,
        "aria-controls": ED ? PD : void 0,
        onClick: () => {
          ED || (0, yD.j)("more"), aD()
        },
        children: [cD("homePage:onboardingMoreOptions"), (0, AD.jsx)(MD.e, {
          name: ED ? "caret-up" : "caret-down"
        })]
      })
    }
    const GD = Object.entries(SD.d).filter((DD => {
      let [, ED] = DD;
      return "default" === ED.cosmeticPack
    }));

    function tD(DD) {
      return FD.b.default.colourGroups[DD].colours.map(((DD, ED) => {
        let {
          rbg: aD,
          order: cD
        } = DD;
        return {
          rbg: aD,
          order: cD,
          index: ED
        }
      })).sort(((DD, ED) => DD.order - ED.order))
    }
    const KD = tD("eyes"),
      HD = tD("skin");

    function QD(DD, ED) {
      var aD;
      if (void 0 === ED || "default" !== (null === (aD = (0, jD.i)(DD, ED)) || void 0 === aD ? void 0 : aD.cosmeticPack)) return null;
      const cD = (0, jD.g)(ED);
      return cD && [cD[0], Number(cD[1])]
    }

    function rD(DD, ED, aD) {
      return `${DD}_${ED}_${aD}`
    }

    function qD(DD) {
      let {
        label: ED,
        colours: aD,
        picked: cD,
        onPick: mD
      } = DD;
      const {
        t: vD
      } = (0, TD.H)();
      return (0, AD.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, AD.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: ED
        }), (0, AD.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": ED,
          children: aD.map(((DD, ED) => {
            let {
              rbg: aD,
              index: TD
            } = DD;
            return (0, AD.jsx)("button", {
              type: "button",
              className: kD()("OnboardingSwatch", {
                OnboardingSwatchSelected: TD === cD
              }),
              style: {
                backgroundColor: `rgb(${aD.join(",")})`
              },
              role: "radio",
              "aria-checked": TD === cD,
              "aria-label": vD("homePage:onboardingColour", {
                number: ED + 1
              }),
              onClick: () => {
                mD(TD)
              }
            }, TD)
          }))
        })]
      })
    }

    function BD(DD) {
      let {
        moreOptions: ED,
        onToggleMoreOptions: aD,
        moreOptionsBelowPresets: mD
      } = DD;
      const {
        t: vD
      } = (0, TD.H)(), {
        userContext: nD,
        isUserContextUpdating: sD
      } = (0, wD.d)(), [, ID] = (0, cD.useReducer)((DD => DD + 1), 0), uD = (0, cD.useRef)({}), SD = (0, cD.useRef)(null), FD = (0, cD.useRef)({}), jD = (0, WD.e)(), MD = {
        ...nD.getPlayerCosmetics(),
        ...SD.current
      }, tD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => {
        var DD;
        ED && (null === (DD = tD.current) || void 0 === DD || DD.scrollIntoView({
          block: "nearest"
        }))
      }), [ED]);
      const BD = (DD, ED) => {
          (0, eD.d)(DD, Object.entries(ED)), jD.current ? ID() : DD.publishUpdateIfCurrent()
        },
        JD = function(DD) {
          let {
            isDefault: ED = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const aD = {
            ...!sD && nD.isLoggedIn() ? FD.current : SD.current,
            ...DD
          };
          if (!sD) return SD.current = null, FD.current = {}, void BD(nD, aD);
          SD.current = aD, ED || (FD.current = {
            ...FD.current,
            ...DD
          }), ID(), VD.userContextManager.getCurrentUserContext().then((DD => {
            if (SD.current !== aD) return;
            SD.current = null;
            const ED = FD.current;
            FD.current = {};
            const cD = DD.isLoggedIn() ? ED : aD;
            0 !== Object.keys(cD).length ? BD(DD, cD) : jD.current && ID()
          })).catch((DD => {
            console.warn("Couldn't put on the onboarding look held for the account", DD), SD.current === aD && (SD.current = null, FD.current = {}, jD.current && ID())
          }))
        },
        RD = (0, cD.useRef)(!1);
      (0, cD.useEffect)((() => {
        RD.current || (RD.current = !0, !sD && nD.isLoggedIn() || JD((0, CD.Wb)(GD)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, cD.useEffect)((() => () => {
        nD.publishUpdateIfCurrent()
      }), [nD]);
      const XD = QD("eyes", MD.eyes),
        oD = QD("skin", MD.skin);
      return (0, AD.jsxs)(AD.Fragment, {
        children: [(0, AD.jsx)("div", {
          className: "OnboardingPresets",
          children: GD.map(((DD, ED) => {
            let [aD, {
              cosmetics: cD
            }] = DD;
            const mD = function(DD, ED) {
              return Object.entries(ED).every((ED => {
                let [aD, cD] = ED;
                return "skin" === aD || ("eyes" === aD ? (null === (mD = QD("eyes", DD.eyes)) || void 0 === mD ? void 0 : mD[0]) === (null === (kD = QD("eyes", cD)) || void 0 === kD ? void 0 : kD[0]) : DD[aD] === cD);
                var mD, kD
              }))
            }(MD, cD);
            return (0, AD.jsx)("button", {
              type: "button",
              className: kD()("OnboardingPreset", {
                OnboardingPresetSelected: mD
              }),
              "aria-label": vD("homePage:onboardingPreset", {
                number: ED + 1
              }),
              "aria-pressed": mD,
              onClick: () => {
                (0, yD.j)(`preset.${aD}`);
                const {
                  eyes: DD,
                  skin: ED
                } = uD.current;
                JD({
                  ...cD,
                  ...void 0 !== DD && {
                    eyes: rD("eyes", QD("eyes", cD.eyes)[0], DD)
                  },
                  ...void 0 !== ED && {
                    skin: rD("skin", "0", ED)
                  }
                })
              },
              children: (0, AD.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${aD}_preview.png)`
                }
              })
            }, aD)
          }))
        }), mD && (0, AD.jsx)(ND, {
          open: ED,
          onToggle: aD
        }), ED && (0, AD.jsxs)("div", {
          ref: tD,
          id: PD,
          className: "OnboardingMore",
          children: [(0, AD.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, AD.jsx)(bD.e, {
              cosmetics: MD
            })
          }), (0, AD.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, AD.jsx)(qD, {
              label: vD("homePage:onboardingEyeColour"),
              colours: KD,
              picked: null === XD || void 0 === XD ? void 0 : XD[1],
              onPick: DD => {
                var ED;
                (0, yD.j)("eyes"), uD.current.eyes = DD, JD({
                  eyes: rD("eyes", null !== (ED = null === XD || void 0 === XD ? void 0 : XD[0]) && void 0 !== ED ? ED : "0", DD)
                })
              }
            }), (0, AD.jsx)(qD, {
              label: vD("homePage:onboardingSkinColour"),
              colours: HD,
              picked: null === oD || void 0 === oD ? void 0 : oD[1],
              onPick: DD => {
                (0, yD.j)("skin"), uD.current.skin = DD, JD({
                  skin: rD("skin", "0", DD)
                })
              }
            })]
          })]
        })]
      })
    }
    var JD = aD(1574),
      RD = aD(25),
      XD = aD(39746),
      oD = aD(2025),
      LD = aD(2361);

    function xD(DD) {
      const {
        t: ED
      } = (0, TD.H)(), {
        userContext: aD,
        isUserContextUpdating: mD
      } = (0, wD.d)(), kD = mD ? null : aD.getPlayerName(), vD = (0, cD.useRef)(null), [nD, ID] = (0, cD.useState)((() => null === kD ? (0, JD.f)() : null)), [uD, SD] = (0, cD.useState)(null), [CD, FD] = (0, cD.useState)(!1), [jD, VD] = (0, cD.useState)(!1), eD = (0, cD.useRef)("Dy"), bD = (0, WD.e)(), PD = (0, cD.useRef)(null !== nD), ND = (0, cD.useRef)(!1), GD = (0, cD.useRef)(null), tD = null !== nD && void 0 !== nD ? nD : kD, KD = (0, cD.useRef)(null), HD = DD => {
        vD.current && (vD.current.value = DD), ID(DD)
      }, QD = (0, cD.useRef)(!1);
      (0, cD.useEffect)((() => {
        var DD, ED;
        !jD && QD.current && (QD.current = !1, null === (DD = vD.current) || void 0 === DD || DD.focus(), null === (ED = vD.current) || void 0 === ED || ED.select())
      }), [jD]);
      const rD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => {
        var DD;
        null !== uD && (null === (DD = rD.current) || void 0 === DD || DD.scrollIntoView({
          block: "nearest"
        }))
      }), [uD]);
      const qD = (DD, ED) => {
        const aD = document.activeElement === vD.current || QD.current;
        VD(!0), SD(null), DD.then((DD => {
          bD.current && (VD(!1), QD.current = aD, ED(DD))
        }))
      };
      (0, cD.useEffect)((() => {
        var DD, ED;
        RD.d.get("isTouchScreen") || (null === (DD = vD.current) || void 0 === DD || DD.focus(), null === (ED = vD.current) || void 0 === ED || ED.select())
      }), []);
      const BD = () => {
          (0, yD.m)(eD.current), DD()
        },
        xD = (DD, ED) => {
          var aD, cD;
          if (GD.current === DD) return eD.current = null !== (aD = null === (cD = KD.current) || void 0 === cD ? void 0 : cD.outcome) && void 0 !== aD ? aD : "Dy", void BD();
          GD.current = DD, SD(ED)
        },
        iD = DD => "refused" === DD.outcome ? DD.message : ED((0, XD.g)(DD.failure)),
        zD = DD => !(DD.length >= JD.n) && (SD({
          kind: "error",
          message: ED("homePage:changeNameMinLengthError", {
            length: JD.n
          })
        }), !0),
        fD = DD => {
          var cD, mD, TD;
          DD.toLowerCase() !== (null === (cD = null !== (mD = null === (TD = KD.current) || void 0 === TD ? void 0 : TD.name) && void 0 !== mD ? mD : kD) || void 0 === cD ? void 0 : cD.toLowerCase()) ? zD(DD) || qD((0, XD.e)(aD, DD), (aD => {
            "taken" !== aD.outcome ? "refused" !== aD.outcome && "failed" !== aD.outcome ? aD.name !== DD ? (eD.current = "suffixed", KD.current = {
              name: aD.name,
              outcome: eD.current
            }, HD(aD.name), SD({
              kind: "suffixed",
              taken: DD,
              name: aD.name
            })) : BD() : xD(DD, {
              kind: "error",
              message: iD(aD)
            }) : xD(DD, {
              kind: "error",
              message: ED("homePage:onboardingNameAllTaken")
            })
          })) : BD()
        };
      (0, cD.useEffect)((() => {
        if (!jD || null !== kD || !ND.current) return;
        const DD = setTimeout((() => {
          ND.current = !1, VD(!1), xD(tD, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(DD)
        }
      }), [jD, kD]), (0, cD.useEffect)((() => {
        if (null === kD) return;
        const DD = PD.current && "Dy" === eD.current && aD.isLoggedIn();
        PD.current = !1, GD.current = null, "noAccount" === (null === uD || void 0 === uD ? void 0 : uD.kind) && SD(null), DD && HD(kD), ND.current && (ND.current = !1, VD(!1), fD(DD ? kD : tD))
      }), [kD]);
      const lD = "error" === (null === uD || void 0 === uD ? void 0 : uD.kind) ? uD.message : "noAccount" === (null === uD || void 0 === uD ? void 0 : uD.kind) ? ED("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, AD.jsxs)("div", {
          className: "OnboardingNameField",
          ref: rD,
          onFocus: DD => {
            DD.target === vD.current && FD(!0)
          },
          children: [(0, AD.jsx)("div", {
            className: "OnboardingSubtitle",
            children: ED("general:name")
          }), null === tD && (0, AD.jsx)(oD.c, {}), null !== tD && (0, AD.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, AD.jsx)(LD.c, {
              className: "OnboardingNameInput",
              ariaLabel: ED("general:name"),
              maxLength: JD.j,
              defaultValue: tD,
              domRef: vD,
              forcedText: jD ? tD : null,
              onEnter: () => {
                var DD;
                null === (DD = vD.current) || void 0 === DD || DD.blur()
              },
              onValueChange: DD => {
                const aD = (0, JD.p)(DD);
                aD !== DD && vD.current && (vD.current.value = aD), SD(aD !== DD ? {
                  kind: "error",
                  message: ED("homePage:nameCharacters")
                } : null), aD !== tD && (eD.current = "changed"), ID(aD)
              }
            }), (0, AD.jsx)(sD.h, {
              className: "OnboardingRandomName",
              ariaLabel: ED("homePage:onboardingRandomName"),
              disabled: jD,
              onClick: () => {
                (() => {
                  if (SD(null), null === kD || aD.isLoggedIn()) return HD((0, JD.f)()), void(eD.current = "rolled");
                  qD((0, XD.m)(aD), (DD => {
                    var ED, cD;
                    if ("refused" === DD.outcome || "failed" === DD.outcome) return HD(aD.getPlayerName()), eD.current = null !== (ED = null === (cD = KD.current) || void 0 === cD ? void 0 : cD.outcome) && void 0 !== ED ? ED : "Dy", void SD({
                      kind: "error",
                      message: iD(DD)
                    });
                    eD.current = "rolled", KD.current = {
                      name: DD.name,
                      outcome: "rolled"
                    }, HD(DD.name)
                  }))
                })()
              },
              children: (0, AD.jsx)(MD.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === uD || void 0 === uD ? void 0 : uD.kind) && (0, AD.jsx)("div", {
            className: "OnboardingNameNote",
            children: ED("homePage:onboardingNameSuffixed", {
              taken: uD.taken,
              name: uD.name
            })
          }), null !== lD && (0, AD.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: lD
          })]
        }),
        submit: () => {
          if (!jD && null !== tD) {
            if (null === kD) {
              if (zD(tD)) return;
              return QD.current = document.activeElement === vD.current, ND.current = !0, VD(!0), void SD(null)
            }
            fD(tD)
          }
        },
        busy: jD,
        ready: null !== tD,
        hadFocus: CD
      }
    }

    function iD(DD) {
      return DD < 500
    }

    function zD(DD) {
      return DD < 320
    }

    function fD() {
      const DD = {
          finished: !1
        },
        ED = {
          press: null
        };
      return nD.NotificationProvider.showCustomPopup({
        body: aD => (0, AD.jsx)(lD, {
          onFinish: () => {
            DD.finished || ((0, yD.g)(), DD.finished = !0, aD())
          },
          doneRef: ED
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var DD;
          null === (DD = ED.press) || void 0 === DD || DD.call(ED)
        },
        onClose: () => {
          DD.finished || (0, yD.c)()
        }
      })
    }

    function lD(DD) {
      let {
        onFinish: ED,
        doneRef: aD
      } = DD;
      const {
        t: mD
      } = (0, TD.H)(), nD = xD(ED), SD = nD.ready && !nD.busy ? nD.submit : null;
      (0, cD.useEffect)((() => (aD.press = SD, () => {
        aD.press = null
      })));
      const [CD, FD] = (0, cD.useState)(!1), jD = function(DD) {
        const [ED, aD] = (0, cD.useState)(!1);
        return (0, cD.useLayoutEffect)((() => {
          if (DD) return (0, vD.b)((DD => {
            let {
              height: ED
            } = DD;
            aD(zD(ED))
          }))
        }), [DD]), DD && ED
      }(nD.hadFocus), VD = (0, cD.useRef)(null);
      (0, cD.useLayoutEffect)((() => {
        jD && VD.current && (VD.current.scrollTop = 0)
      }), [jD]);
      const eD = (0, uD.k)(((DD, ED) => iD(ED))) || jD,
        bD = () => {
          FD(!CD)
        };
      return (0, cD.useEffect)((() => {
        (0, yD.q)()
      }), []), (0, AD.jsxs)("div", {
        className: kD()("Onboarding", {
          OnboardingShort: jD
        }),
        children: [(0, AD.jsx)(ID.e, {
          children: mD("homePage:onboardingTitle")
        }), (0, AD.jsxs)("div", {
          className: "OnboardingBody",
          ref: VD,
          children: [nD.field, (0, AD.jsx)(BD, {
            moreOptions: CD,
            onToggleMoreOptions: bD,
            moreOptionsBelowPresets: !eD
          })]
        }), (0, AD.jsxs)("div", {
          className: "OnboardingFooter",
          children: [eD && (0, AD.jsx)(ND, {
            open: CD,
            onToggle: bD
          }), (0, AD.jsx)(sD.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            loading: nD.busy,
            disabled: !nD.ready,
            onClick: nD.submit,
            children: mD("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39753: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      f: () => TD
    });
    var cD = aD(2772),
      mD = aD(2062);
    const kD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(DD, ED) {
        DD !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = DD;
        for (const [cD, mD] of ED) this.pending.set(cD, mD);
        if (null !== this.timer) return;
        const aD = this.lastSentAt + 1100 - Date.now();
        aD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), aD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const ED = Array.from(this.pending, (DD => {
          let [ED, aD] = DD;
          return {
            La: ED,
            xa: aD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const aD = ++this.sends;
        for (const {
            La: mD
          }
          of ED) this.latestSend.set(mD, aD);
        const cD = DD => {
            for (const {
                La: cD
              }
              of ED) this.latestSend.get(cD) === aD && (DD ? this.unsaved.delete(cD) : this.unsaved.set(cD, aD))
          },
          kD = this.heldWaiters;
        this.heldWaiters = [];
        const TD = mD.b.updateCosmetics(DD, ED).then((() => (cD(!0), !0)), (DD => (console.error("Failed to update cosmetics", DD), cD(!1), !1))),
          vD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([vD, TD]).then((DD => {
          let [ED, aD] = DD;
          return this.sendsInFlight--, ED && aD
        })), this.inFlight.then((DD => {
          for (const ED of kD) ED(DD)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(DD) {
        return [...this.unsaved.values()].some((ED => ED > DD))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function TD() {
      const DD = kD.sendCount;
      return {
        whenSaved: async () => {
          const ED = await kD.whenSaved();
          return kD.failedSince(DD) ? "failed" : ED ? "saved" : "unsaved"
        }
      }
    }

    function vD(DD, ED) {
      for (const [aD, cD] of ED) DD.setPlayerCosmetics(aD, cD);
      if (null === cD.gameBridge.latest("connectedGame").websocketUrl) kD.save(DD, ED);
      else
        for (const [aD, mD] of ED) cD.gameBridge.send("updateMyCosmetic", {
          La: aD,
          xa: mD
        })
    }
  },
  39746: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eD,
      g: () => sD,
      i: () => FD,
      m: () => CD
    });
    var cD = aD(412),
      mD = aD(1574),
      kD = aD(1530),
      TD = aD(1456),
      vD = aD(2475);
    const nD = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function sD(DD) {
      return nD[DD]
    }

    function ID(DD) {
      return (0, vD.b)(DD) ? "outdated" : DD instanceof cD.e ? 429 === DD.httpCode ? "busy" : "server" : "offline"
    }

    function uD(DD, ED, aD) {
      return (0, TD.postJsonWithMetricsCookiesAndJsonResponse)(`${kD.clientSideServerUrls.indexUrl}${ED}`, aD, {
        retries: 3
      }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", ED, DD), {
        outcome: "failed",
        failure: ID(DD)
      })))
    }

    function yD(DD) {
      return "outcome" in DD && "failed" === DD.outcome
    }

    function SD(DD) {
      return console.error("Error when trying to get with new name from DB", DD), {
        outcome: "refused",
        message: DD
      }
    }
    async function CD(DD) {
      const ED = await uD(DD, "/index/name/random", {});
      return yD(ED) ? ED : "err" in ED ? SD(ED.err) : (DD.setPlayerName(ED.name), {
        outcome: "changed",
        name: ED.name
      })
    }
    async function FD(DD, ED) {
      const aD = await uD(DD, "/index/name/update", {
        name: ED
      });
      return yD(aD) ? aD : "err" in aD ? SD(aD.err) : aD.nameExists ? {
        outcome: "taken"
      } : (DD.setPlayerName(ED), {
        outcome: "changed",
        name: ED
      })
    }

    function jD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const cD = 1 === ED ? 1 : 10 ** (ED - 1),
        kD = String(cD + Math.floor(aD() * (10 ** ED - cD)));
      return `${DD.slice(0,mD.j-ED)}${kD}`
    }
    const VD = [1, 2, 3, 4];
    async function eD(DD, ED) {
      const aD = await FD(DD, ED);
      if ("taken" !== aD.outcome) return aD;
      for (const cD of VD) {
        const aD = jD(ED, cD),
          mD = await FD(DD, aD);
        if ("taken" !== mD.outcome) return mD
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);