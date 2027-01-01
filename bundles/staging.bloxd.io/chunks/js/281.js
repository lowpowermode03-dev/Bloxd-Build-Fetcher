export const id = 281;
export const ids = [281];
export const modules = {
  42857: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      isMoreOptionsInFooter: () => mC,
      isOnboardingShort: () => LC,
      showOnboardingPopup: () => eC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1663),
      kC = zC(1874),
      GC = zC(1992),
      vC = zC(1692),
      pC = zC(1245),
      nC = zC(7540),
      MC = zC(2124),
      NC = zC(169),
      iC = zC(2121),
      tC = zC(3822),
      JC = zC(1479),
      fC = zC(39703),
      UC = zC(3819),
      SC = zC(3209),
      PC = zC(1473),
      WC = zC(1918),
      VC = zC(1449);
    const aC = "OnboardingMorePanel";

    function HC(CC) {
      let {
        open: FC,
        onToggle: zC
      } = CC;
      const {
        t: IC
      } = (0, gC.D)();
      return (0, VC.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": FC,
        "aria-controls": FC ? aC : void 0,
        onClick: () => {
          FC || (0, nC.j)("more"), zC()
        },
        children: [IC("homePage:onboardingMoreOptions"), (0, VC.jsx)(WC.d, {
          name: FC ? "caret-up" : "caret-down"
        })]
      })
    }
    const RC = Object.entries(MC.c).filter((CC => {
      let [, FC] = CC;
      return "default" === FC.cosmeticPack
    }));

    function OC(CC) {
      return iC.b.default.colourGroups[CC].colours.map(((CC, FC) => {
        let {
          rbg: zC,
          order: IC
        } = CC;
        return {
          rbg: zC,
          order: IC,
          index: FC
        }
      })).sort(((CC, FC) => CC.order - FC.order))
    }
    const bC = OC("eyes"),
      xC = OC("skin");

    function ZC(CC, FC) {
      var zC;
      if (void 0 === FC || "default" !== (null === (zC = (0, tC.j)(CC, FC)) || void 0 === zC ? void 0 : zC.cosmeticPack)) return null;
      const IC = (0, tC.g)(FC);
      return IC && [IC[0], Number(IC[1])]
    }

    function EC(CC, FC, zC) {
      return `${CC}_${FC}_${zC}`
    }

    function QC(CC, FC) {
      return Object.entries(FC).every((FC => {
        let [zC, IC] = FC;
        return "skin" === zC || ("eyes" === zC ? (null === (wC = ZC("eyes", CC.eyes)) || void 0 === wC ? void 0 : wC[0]) === (null === (cC = ZC("eyes", IC)) || void 0 === cC ? void 0 : cC[0]) : CC[zC] === IC);
        var wC, cC
      }))
    }

    function DC(CC) {
      let {
        label: FC,
        colours: zC,
        picked: IC,
        onPick: wC
      } = CC;
      const {
        t: yC
      } = (0, gC.D)();
      return (0, VC.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, VC.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: FC
        }), (0, VC.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": FC,
          children: zC.map(((CC, FC) => {
            let {
              rbg: zC,
              index: gC
            } = CC;
            return (0, VC.jsx)("button", {
              type: "button",
              className: cC()("OnboardingSwatch", {
                OnboardingSwatchSelected: gC === IC
              }),
              style: {
                backgroundColor: `rgb(${zC.join(",")})`
              },
              role: "radio",
              "aria-checked": gC === IC,
              "aria-label": yC("homePage:onboardingColour", {
                number: FC + 1
              }),
              onClick: () => {
                wC(gC)
              }
            }, gC)
          }))
        })]
      })
    }

    function uC(CC) {
      let {
        moreOptions: FC,
        onToggleMoreOptions: zC,
        moreOptionsBelowPresets: wC
      } = CC;
      const {
        t: yC
      } = (0, gC.D)(), {
        userContext: kC,
        isUserContextUpdating: GC
      } = (0, PC.d)(), [, vC] = (0, IC.useReducer)((CC => CC + 1), 0), pC = (0, IC.useRef)({}), MC = (0, IC.useRef)(null), iC = (0, IC.useRef)({}), tC = (0, SC.c)(), WC = {
        ...kC.getPlayerCosmetics(),
        ...MC.current
      }, OC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        var CC;
        FC && (null === (CC = OC.current) || void 0 === CC || CC.scrollIntoView({
          block: "nearest"
        }))
      }), [FC]);
      const uC = (CC, FC) => {
          (0, fC.b)(CC, Object.entries(FC)), tC.current ? vC() : CC.publishUpdateIfCurrent()
        },
        qC = function(CC) {
          let {
            isDefault: FC = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const zC = {
            ...!GC && kC.isLoggedIn() ? iC.current : MC.current,
            ...CC
          };
          if (!GC) return MC.current = null, iC.current = {}, void uC(kC, zC);
          MC.current = zC, FC || (iC.current = {
            ...iC.current,
            ...CC
          }), vC(), JC.userContextManager.getCurrentUserContext().then((CC => {
            if (MC.current !== zC) return;
            MC.current = null;
            const FC = iC.current;
            iC.current = {};
            const IC = CC.isLoggedIn() ? FC : zC;
            0 !== Object.keys(IC).length ? uC(CC, IC) : tC.current && vC()
          })).catch((CC => {
            console.warn("Couldn't put on the onboarding look held for the account", CC), MC.current === zC && (MC.current = null, iC.current = {}, tC.current && vC())
          }))
        },
        dC = (0, IC.useRef)(!1);
      (0, IC.useEffect)((() => {
        dC.current || (dC.current = !0, !GC && kC.isLoggedIn() || qC((0, NC.Nb)(RC)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, IC.useEffect)((() => () => {
        kC.publishUpdateIfCurrent()
      }), [kC]);
      const hC = ZC("eyes", WC.eyes),
        TC = ZC("skin", WC.skin);
      return (0, VC.jsxs)(VC.Fragment, {
        children: [(0, VC.jsx)("div", {
          className: "OnboardingPresets",
          children: RC.map(((CC, FC) => {
            let [zC, {
              cosmetics: IC
            }] = CC;
            const wC = QC(WC, IC);
            return (0, VC.jsx)("button", {
              type: "button",
              className: cC()("OnboardingPreset", {
                OnboardingPresetSelected: wC
              }),
              "aria-label": yC("homePage:onboardingPreset", {
                number: FC + 1
              }),
              "aria-pressed": wC,
              onClick: () => {
                (0, nC.j)(`preset.${zC}`);
                const {
                  eyes: CC,
                  skin: FC
                } = pC.current;
                qC({
                  ...IC,
                  ...void 0 !== CC && {
                    eyes: EC("eyes", ZC("eyes", IC.eyes)[0], CC)
                  },
                  ...void 0 !== FC && {
                    skin: EC("skin", "0", FC)
                  }
                })
              },
              children: (0, VC.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${zC}_preview.png)`
                }
              })
            }, zC)
          }))
        }), wC && (0, VC.jsx)(HC, {
          open: FC,
          onToggle: zC
        }), FC && (0, VC.jsxs)("div", {
          ref: OC,
          id: aC,
          className: "OnboardingMore",
          children: [(0, VC.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, VC.jsx)(UC.c, {
              cosmetics: WC
            })
          }), (0, VC.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, VC.jsx)(DC, {
              label: yC("homePage:onboardingEyeColour"),
              colours: bC,
              picked: null === hC || void 0 === hC ? void 0 : hC[1],
              onPick: CC => {
                var FC;
                (0, nC.j)("eyes"), pC.current.eyes = CC, qC({
                  eyes: EC("eyes", null !== (FC = null === hC || void 0 === hC ? void 0 : hC[0]) && void 0 !== FC ? FC : "0", CC)
                })
              }
            }), (0, VC.jsx)(DC, {
              label: yC("homePage:onboardingSkinColour"),
              colours: xC,
              picked: null === TC || void 0 === TC ? void 0 : TC[1],
              onPick: CC => {
                (0, nC.j)("skin"), pC.current.skin = CC, qC({
                  skin: EC("skin", "0", CC)
                })
              }
            })]
          })]
        })]
      })
    }
    var qC = zC(1631),
      dC = zC(29),
      hC = zC(39701),
      TC = zC(2009),
      BC = zC(2346);

    function XC(CC) {
      const {
        t: FC
      } = (0, gC.D)(), {
        userContext: zC,
        isUserContextUpdating: wC
      } = (0, PC.d)(), cC = wC ? null : zC.getPlayerName(), yC = (0, IC.useRef)(null), [kC, vC] = (0, IC.useState)((() => null === cC ? (0, qC.e)() : null)), [pC, MC] = (0, IC.useState)(null), [NC, iC] = (0, IC.useState)(!1), [tC, JC] = (0, IC.useState)(!1), fC = (0, IC.useRef)("Kp"), UC = (0, SC.c)(), aC = (0, IC.useRef)(null !== kC), HC = (0, IC.useRef)(!1), RC = (0, IC.useRef)(null), OC = null !== kC && void 0 !== kC ? kC : cC, bC = (0, IC.useRef)(null), xC = CC => {
        yC.current && (yC.current.value = CC), vC(CC)
      }, ZC = (0, IC.useRef)(!1);
      (0, IC.useEffect)((() => {
        var CC, FC;
        !tC && ZC.current && (ZC.current = !1, null === (CC = yC.current) || void 0 === CC || CC.focus(), null === (FC = yC.current) || void 0 === FC || FC.select())
      }), [tC]);
      const EC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        var CC;
        null !== pC && (null === (CC = EC.current) || void 0 === CC || CC.scrollIntoView({
          block: "nearest"
        }))
      }), [pC]);
      const QC = (CC, FC) => {
          const zC = document.activeElement === yC.current || ZC.current;
          JC(!0), MC(null), CC.then((CC => {
            UC.current && (JC(!1), ZC.current = zC, FC(CC))
          }))
        },
        DC = () => {
          if (MC(null), null === cC || zC.isLoggedIn()) return xC((0, qC.e)()), void(fC.current = "rolled");
          QC((0, hC.k)(zC), (CC => {
            var FC, IC;
            if ("refused" === CC.outcome || "failed" === CC.outcome) return xC(zC.getPlayerName()), fC.current = null !== (FC = null === (IC = bC.current) || void 0 === IC ? void 0 : IC.outcome) && void 0 !== FC ? FC : "Kp", void MC({
              kind: "error",
              message: mC(CC)
            });
            fC.current = "rolled", bC.current = {
              name: CC.name,
              outcome: "rolled"
            }, xC(CC.name)
          }))
        };
      (0, IC.useEffect)((() => {
        var CC, FC;
        dC.b.get("isTouchScreen") || (null === (CC = yC.current) || void 0 === CC || CC.focus(), null === (FC = yC.current) || void 0 === FC || FC.select())
      }), []);
      const uC = () => {
          (0, nC.n)(fC.current), CC()
        },
        XC = (CC, FC) => {
          var zC, IC;
          if (RC.current === CC) return fC.current = null !== (zC = null === (IC = bC.current) || void 0 === IC ? void 0 : IC.outcome) && void 0 !== zC ? zC : "Kp", void uC();
          RC.current = CC, MC(FC)
        },
        mC = CC => "refused" === CC.outcome ? CC.message : FC((0, hC.e)(CC.failure)),
        LC = CC => !(CC.length >= qC.h) && (MC({
          kind: "error",
          message: FC("homePage:changeNameMinLengthError", {
            length: qC.h
          })
        }), !0),
        lC = CC => {
          var IC, wC, gC;
          CC.toLowerCase() !== (null === (IC = null !== (wC = null === (gC = bC.current) || void 0 === gC ? void 0 : gC.name) && void 0 !== wC ? wC : cC) || void 0 === IC ? void 0 : IC.toLowerCase()) ? LC(CC) || QC((0, hC.b)(zC, CC), (zC => {
            "taken" !== zC.outcome ? "refused" !== zC.outcome && "failed" !== zC.outcome ? zC.name !== CC ? (fC.current = "suffixed", bC.current = {
              name: zC.name,
              outcome: fC.current
            }, xC(zC.name), MC({
              kind: "suffixed",
              taken: CC,
              name: zC.name
            })) : uC() : XC(CC, {
              kind: "error",
              message: mC(zC)
            }) : XC(CC, {
              kind: "error",
              message: FC("homePage:onboardingNameAllTaken")
            })
          })) : uC()
        };
      (0, IC.useEffect)((() => {
        if (!tC || null !== cC || !HC.current) return;
        const CC = setTimeout((() => {
          HC.current = !1, JC(!1), XC(OC, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(CC)
        }
      }), [tC, cC]), (0, IC.useEffect)((() => {
        if (null === cC) return;
        const CC = aC.current && "Kp" === fC.current && zC.isLoggedIn();
        aC.current = !1, RC.current = null, "noAccount" === (null === pC || void 0 === pC ? void 0 : pC.kind) && MC(null), CC && xC(cC), HC.current && (HC.current = !1, JC(!1), lC(CC ? cC : OC))
      }), [cC]);
      const eC = "error" === (null === pC || void 0 === pC ? void 0 : pC.kind) ? pC.message : "noAccount" === (null === pC || void 0 === pC ? void 0 : pC.kind) ? FC("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, VC.jsxs)("div", {
          className: "OnboardingNameField",
          ref: EC,
          onFocus: CC => {
            CC.target === yC.current && iC(!0)
          },
          children: [(0, VC.jsx)("div", {
            className: "OnboardingSubtitle",
            children: FC("general:name")
          }), null === OC && (0, VC.jsx)(TC.b, {}), null !== OC && (0, VC.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, VC.jsx)(BC.e, {
              className: "OnboardingNameInput",
              ariaLabel: FC("general:name"),
              maxLength: qC.g,
              defaultValue: OC,
              domRef: yC,
              forcedText: tC ? OC : null,
              onEnter: () => {
                var CC;
                null === (CC = yC.current) || void 0 === CC || CC.blur()
              },
              onValueChange: CC => {
                const zC = (0, qC.l)(CC);
                zC !== CC && yC.current && (yC.current.value = zC), MC(zC !== CC ? {
                  kind: "error",
                  message: FC("homePage:nameCharacters")
                } : null), zC !== OC && (fC.current = "changed"), vC(zC)
              }
            }), (0, VC.jsx)(GC.h, {
              className: "OnboardingRandomName",
              ariaLabel: FC("homePage:onboardingRandomName"),
              disabled: tC,
              onClick: () => {
                DC()
              },
              children: (0, VC.jsx)(WC.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === pC || void 0 === pC ? void 0 : pC.kind) && (0, VC.jsx)("div", {
            className: "OnboardingNameNote",
            children: FC("homePage:onboardingNameSuffixed", {
              taken: pC.taken,
              name: pC.name
            })
          }), null !== eC && (0, VC.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: eC
          })]
        }),
        submit: () => {
          if (!tC && null !== OC) {
            if (null === cC) {
              if (LC(OC)) return;
              return ZC.current = document.activeElement === yC.current, HC.current = !0, JC(!0), void MC(null)
            }
            lC(OC)
          }
        },
        busy: tC,
        ready: null !== OC,
        hadFocus: NC
      }
    }

    function mC(CC) {
      return CC < 500
    }

    function LC(CC) {
      return CC < 320
    }

    function lC(CC) {
      const [FC, zC] = (0, IC.useState)(!1);
      return (0, IC.useLayoutEffect)((() => {
        if (CC) return (0, yC.c)((CC => {
          let {
            height: FC
          } = CC;
          zC(LC(FC))
        }))
      }), [CC]), CC && FC
    }

    function eC() {
      const CC = {
          finished: !1
        },
        FC = {
          press: null
        };
      return kC.NotificationProvider.showCustomPopup({
        body: zC => (0, VC.jsx)(sC, {
          onFinish: () => {
            CC.finished || ((0, nC.f)(), CC.finished = !0, zC())
          },
          doneRef: FC
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var CC;
          null === (CC = FC.press) || void 0 === CC || CC.call(FC)
        },
        onClose: () => {
          CC.finished || (0, nC.b)()
        }
      })
    }

    function sC(CC) {
      let {
        onFinish: FC,
        doneRef: zC
      } = CC;
      const {
        t: wC
      } = (0, gC.D)(), yC = XC(FC), kC = yC.ready && !yC.busy ? yC.submit : null;
      (0, IC.useEffect)((() => (zC.press = kC, () => {
        zC.press = null
      })));
      const [MC, NC] = (0, IC.useState)(!1), iC = lC(yC.hadFocus), tC = (0, IC.useRef)(null);
      (0, IC.useLayoutEffect)((() => {
        iC && tC.current && (tC.current.scrollTop = 0)
      }), [iC]);
      const JC = (0, pC.q)(((CC, FC) => mC(FC))) || iC,
        fC = () => {
          NC(!MC)
        };
      return (0, IC.useEffect)((() => {
        (0, nC.r)()
      }), []), (0, VC.jsxs)("div", {
        className: cC()("Onboarding", {
          OnboardingShort: iC
        }),
        children: [(0, VC.jsx)(vC.c, {
          children: wC("homePage:onboardingTitle")
        }), (0, VC.jsxs)("div", {
          className: "OnboardingBody",
          ref: tC,
          children: [yC.field, (0, VC.jsx)(uC, {
            moreOptions: MC,
            onToggleMoreOptions: fC,
            moreOptionsBelowPresets: !JC
          })]
        }), (0, VC.jsxs)("div", {
          className: "OnboardingFooter",
          children: [JC && (0, VC.jsx)(HC, {
            open: MC,
            onToggle: fC
          }), (0, VC.jsx)(GC.q, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            loading: yC.busy,
            disabled: !yC.ready,
            onClick: yC.submit,
            children: wC("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39703: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      f: () => gC
    });
    var IC = zC(2744),
      wC = zC(2052);
    const cC = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(CC, FC) {
        CC !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = CC;
        for (const [IC, wC] of FC) this.pending.set(IC, wC);
        if (null !== this.timer) return;
        const zC = this.lastSentAt + 1100 - Date.now();
        zC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), zC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(CC) {
        const FC = Array.from(this.pending, (CC => {
          let [FC, zC] = CC;
          return {
            Pc: FC,
            Wc: zC
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const zC = ++this.sends;
        for (const {
            Pc: wC
          }
          of FC) this.latestSend.set(wC, zC);
        const IC = CC => {
            for (const {
                Pc: IC
              }
              of FC) this.latestSend.get(IC) === zC && (CC ? this.unsaved.delete(IC) : this.unsaved.set(IC, zC))
          },
          cC = this.heldWaiters;
        this.heldWaiters = [];
        const gC = wC.d.updateCosmetics(CC, FC).then((() => (IC(!0), !0)), (CC => (console.error("Failed to update cosmetics", CC), IC(!1), !1))),
          yC = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([yC, gC]).then((CC => {
          let [FC, zC] = CC;
          return this.sendsInFlight--, FC && zC
        })), this.inFlight.then((CC => {
          for (const FC of cC) FC(CC)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(CC) {
        return [...this.unsaved.values()].some((FC => FC > CC))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((CC => {
          this.heldWaiters.push(CC)
        }))
      }
    };

    function gC() {
      const CC = cC.sendCount;
      return {
        whenSaved: async () => {
          const FC = await cC.whenSaved();
          return cC.failedSince(CC) ? "failed" : FC ? "saved" : "unsaved"
        }
      }
    }

    function yC(CC, FC) {
      for (const [zC, IC] of FC) CC.setPlayerCosmetics(zC, IC);
      if (null === IC.gameBridge.latest("connectedGame").websocketUrl) cC.save(CC, FC);
      else
        for (const [zC, wC] of FC) IC.gameBridge.send("updateMyCosmetic", {
          Pc: zC,
          Wc: wC
        })
    }
  },
  39701: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => fC,
      e: () => GC,
      i: () => iC,
      k: () => NC
    });
    var IC = zC(453),
      wC = zC(1631),
      cC = zC(1558),
      gC = zC(1479),
      yC = zC(2467);
    const kC = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function GC(CC) {
      return kC[CC]
    }

    function vC(CC) {
      return (0, yC.b)(CC) ? "outdated" : CC instanceof IC.b ? 429 === CC.httpCode ? "busy" : "server" : "offline"
    }

    function pC(CC, FC, zC) {
      return (0, gC.postJsonWithMetricsCookiesAndJsonResponse)(`${cC.clientSideServerUrls.indexUrl}${FC}`, zC, {
        retries: 3
      }, CC.getMetricsCookies()).catch((CC => (console.error("Bad response from the server when trying to change name:", FC, CC), {
        outcome: "failed",
        failure: vC(CC)
      })))
    }

    function nC(CC) {
      return "outcome" in CC && "failed" === CC.outcome
    }

    function MC(CC) {
      return console.error("Error when trying to get with new name from DB", CC), {
        outcome: "refused",
        message: CC
      }
    }
    async function NC(CC) {
      const FC = await pC(CC, "/index/name/random", {});
      return nC(FC) ? FC : "err" in FC ? MC(FC.err) : (CC.setPlayerName(FC.name), {
        outcome: "changed",
        name: FC.name
      })
    }
    async function iC(CC, FC) {
      const zC = await pC(CC, "/index/name/update", {
        name: FC
      });
      return nC(zC) ? zC : "err" in zC ? MC(zC.err) : zC.nameExists ? {
        outcome: "taken"
      } : (CC.setPlayerName(FC), {
        outcome: "changed",
        name: FC
      })
    }

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const IC = 1 === FC ? 1 : 10 ** (FC - 1),
        cC = String(IC + Math.floor(zC() * (10 ** FC - IC)));
      return `${CC.slice(0,wC.g-FC)}${cC}`
    }
    const JC = [1, 2, 3, 4];
    async function fC(CC, FC) {
      const zC = await iC(CC, FC);
      if ("taken" !== zC.outcome) return zC;
      for (const IC of JC) {
        const zC = tC(FC, IC),
          wC = await iC(CC, zC);
        if ("taken" !== wC.outcome) return wC
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);