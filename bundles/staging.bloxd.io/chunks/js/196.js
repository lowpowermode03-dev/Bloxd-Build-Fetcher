export const id = 196;
export const ids = [196];
export const modules = {
  10176: (II, LI, eI) => {
    eI.d(LI, {
      e: () => BI,
      g: () => wI,
      i: () => hI,
      j: () => CI
    });
    var AI = eI(73),
      XI = eI(10184),
      aI = eI(6636),
      KI = eI(1745),
      SI = eI(4953),
      fI = eI(1309),
      GI = eI.n(fI),
      uI = eI(26),
      yI = eI(2089),
      TI = eI(1736),
      HI = eI(2294),
      vI = eI(10171),
      cI = eI(10203),
      JI = eI(1336);

    function BI(II) {
      let {
        label: LI,
        onClick: eI,
        checked: AI,
        circleInfoText: XI,
        className: SI,
        disabled: fI,
        note: uI
      } = II;
      return (0, JI.jsxs)("div", {
        "aria-disabled": fI || void 0,
        "data-pad-focusable": !0,
        className: GI()("SettingBox CheckboxContainer", {
          [SI]: SI,
          SettingBoxDisabled: fI
        }),
        onClick: () => {
          fI || eI(!AI)
        },
        children: [(0, JI.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, JI.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, JI.jsx)(aI.e, {
              className: "SettingsCheckbox",
              checked: AI,
              disabled: fI,
              onChange: () => {}
            })
          }), (0, JI.jsxs)("div", {
            className: "CheckboxText",
            children: [LI, XI && (0, JI.jsx)("span", {
              onClick: II => II.stopPropagation(),
              children: (0, JI.jsx)(KI.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: XI
              })
            })]
          })]
        }), uI && (0, JI.jsx)("div", {
          className: "SettingNote",
          children: uI
        })]
      })
    }

    function hI(II) {
      let {
        name: LI,
        onChange: eI,
        min: XI,
        max: aI,
        step: SI,
        initValue: fI,
        circleInfoText: uI,
        format: yI,
        formatLabel: TI = yI,
        className: HI,
        padStep: vI,
        disabled: cI = !1,
        selectableMax: BI,
        cappedNote: hI,
        cappedNoteOnPush: pI = !1,
        note: zI,
        onChangeComplete: CI,
        labelAction: wI
      } = II;
      const [mI, UI] = (0, AI.useState)(fI), sI = (0, AI.useRef)(fI), [WI, FI] = (0, AI.useState)(!1);
      (0, AI.useEffect)((() => {
        fI !== sI.current && FI(!1), sI.current = fI, UI(fI)
      }), [fI]), (0, AI.useEffect)((() => {
        FI(!1)
      }), [BI]);
      const lI = void 0 !== BI && BI < aI,
        nI = lI ? {
          "--slider-selectable": (BI - XI) / (aI - XI)
        } : void 0,
        DI = lI && hI && (!pI || WI) ? hI : zI,
        OI = (0, JI.jsxs)("div", {
          className: "SliderText",
          children: [`${LI}: ${TI?TI(mI):mI}`, uI && (0, JI.jsx)(KI.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: uI
          })]
        });
      return (0, JI.jsxs)("div", {
        className: GI()("SettingBox SettingsSliderDiv", {
          [HI]: HI,
          SettingBoxDisabled: cI,
          SliderCapped: lI
        }),
        style: nI,
        children: [void 0 === wI && OI, void 0 !== wI && (0, JI.jsxs)("div", {
          className: "SliderHeader",
          children: [OI, wI]
        }), (0, JI.jsx)("div", {
          className: "SliderDiv",
          children: (0, JI.jsx)(dI, {
            value: mI,
            min: XI,
            max: aI,
            step: SI,
            onChange: II => {
              if (lI && II > BI && FI(!0), lI && II >= BI && mI === BI) return;
              const LI = lI ? Math.min(II, BI) : II;
              lI && LI < BI && FI(!1), sI.current = LI, UI(LI), eI(LI)
            },
            onChangeComplete: CI && (() => {
              CI(sI.current)
            }),
            format: yI,
            padStep: vI,
            disabled: cI
          })
        }), DI && (0, JI.jsx)("div", {
          className: "SettingNote",
          children: DI
        })]
      })
    }
    const pI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function zI(II) {
      var LI;
      return (null !== (LI = String(II).split(".")[1]) && void 0 !== LI ? LI : "").length
    }

    function dI(II) {
      let {
        value: LI,
        min: eI,
        max: aI,
        step: KI,
        onChange: SI,
        orientation: fI,
        reverse: GI,
        setIsChanging: uI,
        tooltip: yI,
        labels: TI,
        handleLabel: HI,
        format: BI,
        onChangeStart: hI,
        onChangeComplete: dI,
        padStep: CI,
        disabled: wI = !1
      } = II;
      const mI = (0, AI.useRef)(null),
        UI = (0, AI.useRef)(null);
      (0, AI.useLayoutEffect)((() => {
        var II, LI, eI;
        const AI = null !== (II = null === (LI = mI.current) || void 0 === LI ? void 0 : LI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
        null === AI || void 0 === AI || AI.setAttribute("data-pad-slider", ""), null === AI || void 0 === AI || AI.setAttribute("data-pad-focusable", ""), null === AI || void 0 === AI || null === (eI = AI.querySelector(".rangeslider__handle")) || void 0 === eI || eI.setAttribute("data-pad-slider-handle", ""), UI.current = AI
      }), []), (0, AI.useLayoutEffect)((() => {
        var II, LI;
        wI ? null === (II = UI.current) || void 0 === II || II.setAttribute("aria-disabled", "true") : null === (LI = UI.current) || void 0 === LI || LI.removeAttribute("aria-disabled")
      }), [wI]);
      const sI = Math.max(zI(KI), zI(eI)),
        WI = II => {
          if (II >= aI) return aI;
          if (II <= eI) return eI;
          const LI = Number((Math.round((II - eI) / KI) * KI + eI).toFixed(sI));
          return Math.min(aI, Math.max(eI, LI))
        },
        FI = (0, AI.useRef)(dI);
      FI.current = dI, (0, AI.useEffect)((() => {
        const II = mI.current;
        if (!II) return;
        const LI = II => {
          var LI;
          pI.has(II.key) && (null === (LI = FI.current) || void 0 === LI || LI.call(FI))
        };
        return II.addEventListener("keyup", LI), () => {
          II.removeEventListener("keyup", LI)
        }
      }), []);
      const lI = (0, AI.useRef)(null),
        nI = (0, AI.useRef)((() => {}));
      nI.current = () => {
        null === uI || void 0 === uI || uI(!1), null === dI || void 0 === dI || dI()
      }, (0, AI.useLayoutEffect)((() => {
        const II = lI.current,
          LI = mI.current;
        let eI = !1;
        const AI = () => {
            II.state.active && II.handleEnd()
          },
          XI = II => {
            eI = Array.from(II.touches).some((II => II.target instanceof Node && LI.contains(II.target))), "touchcancel" !== II.type || eI || AI()
          },
          aI = () => {
            eI || document.hasFocus() || AI()
          },
          KI = II => {
            eI || II.buttons !== 1 << [0, 2, 1][II.button] || AI()
          };
        return LI.addEventListener("touchstart", XI, !0), LI.addEventListener("touchend", XI, !0), LI.addEventListener("touchcancel", XI, !0), window.addEventListener("blur", aI), document.addEventListener("mousedown", KI, !0), () => {
          LI.removeEventListener("touchstart", XI, !0), LI.removeEventListener("touchend", XI, !0), LI.removeEventListener("touchcancel", XI, !0), window.removeEventListener("blur", aI), document.removeEventListener("mousedown", KI, !0), document.removeEventListener("mousemove", II.handleDrag), document.removeEventListener("mouseup", II.handleEnd), II.state.active && nI.current()
        }
      }), []);
      const DI = (0, AI.useRef)(!1);
      return (0, vI.e)(UI, {
        adjust: II => {
          if (wI) return;
          const AI = null !== CI && void 0 !== CI ? CI : Math.max(KI, Math.round((aI - eI) / 20 / KI) * KI),
            XI = WI(LI + II * AI * (GI ? -1 : 1));
          XI !== LI && (null === hI || void 0 === hI || hI(), SI(XI), null === dI || void 0 === dI || dI())
        },
        setFraction: II => {
          if (wI) return;
          const AI = WI(eI + (GI ? 1 - II : II) * (aI - eI));
          AI !== LI && (DI.current || (DI.current = !0, null === hI || void 0 === hI || hI()), SI(AI))
        },
        endDrag: () => {
          DI.current && (DI.current = !1, null === dI || void 0 === dI || dI())
        }
      }), (0, JI.jsx)("div", {
        ref: mI,
        style: {
          display: "contents"
        },
        ...cI.b,
        children: (0, JI.jsx)(XI.d, {
          ref: lI,
          value: LI,
          min: eI,
          max: aI,
          step: KI,
          onChange: (II, LI) => {
            if ("keydown" !== LI.type) {
              if ("mousemove" === LI.type && 0 === LI.buttons) return void lI.current.handleEnd();
              if (lI.current.state.limit <= 0) return
            }
            SI(WI(II))
          },
          orientation: fI,
          reverse: GI,
          tooltip: yI,
          labels: TI,
          handleLabel: HI,
          format: BI,
          onChangeStart: () => {
            null === hI || void 0 === hI || hI(), null === uI || void 0 === uI || uI(!0)
          },
          onChangeComplete: () => {
            nI.current()
          }
        })
      })
    }
    async function CI() {
      const II = TI.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== uI.e.get("gameState") || (0, yI.x)() ? "confirm" : "cancel"
      });
      !0 === await II.getResult() && (0, HI.reloadBloxd)()
    }

    function wI(II) {
      let {
        label: LI,
        options: eI,
        value: AI,
        onChange: XI,
        circleInfoText: aI,
        note: fI
      } = II;
      return (0, JI.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, JI.jsxs)("div", {
          className: "SliderText",
          children: [LI, aI && (0, JI.jsx)(KI.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: aI
          })]
        }), (0, JI.jsx)(SI.b, {
          ariaLabel: LI,
          options: eI,
          value: AI,
          onChange: XI
        }), fI && (0, JI.jsx)("div", {
          className: "SettingNote",
          children: fI
        })]
      })
    }
  },
  10161: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => oI
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(7750),
      KI = eI(424),
      SI = eI(441),
      fI = eI(1957),
      GI = eI(1864),
      uI = eI(1921),
      yI = eI(1853),
      TI = eI(1745),
      HI = eI(2047),
      vI = eI(4810),
      cI = eI(5457),
      JI = eI(6855),
      BI = eI(1367),
      hI = eI(1905),
      pI = eI(121),
      zI = eI(1438);
    const dI = eI.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var CI = eI(1309),
      wI = eI.n(CI),
      mI = eI(1771),
      UI = eI(1736),
      sI = eI(7748),
      WI = eI(1336);
    const FI = (0, AI.lazy)((() => Promise.all([eI.e(151), eI.e(104), eI.e(197), eI.e(198), eI.e(158), eI.e(709)]).then((() => eI(10083))).then((II => ({
      default: II.ShaderPackPublishForm
    })))));

    function lI(II) {
      let {
        details: LI,
        owner: eI,
        onChanged: XI
      } = II;
      const {
        t: KI
      } = (0, zI.C)(), SI = (0, uI.useNavigatePreserveSearch)(), {
        userContext: fI
      } = (0, BI.d)(), [TI, HI] = (0, AI.useState)(!1), [vI, cI] = (0, AI.useState)(null), [JI, pI] = (0, AI.useState)(!1), {
        packId: dI,
        name: CI,
        description: lI,
        live: nI
      } = LI;
      async function DI(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI;
        HI(!0), cI(null);
        try {
          await II(), LI()
        } catch (eI) {
          console.error("Failed to change a shader pack", eI), cI((0, sI.x)(eI, KI, "shaderPackListing:ownerActionFailed"))
        } finally {
          HI(!1)
        }
      }
      const OI = (0, sI.s)(fI);
      return (0, WI.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, WI.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: KI("general:manage")
        }), (0, sI.Z)(eI, !(null === nI || void 0 === nI || !nI.renderId), Date.now(), KI).map((II => (0, WI.jsxs)("div", {
          className: wI()("ShaderPackOwnerNotice", {
            Warning: "warning" === II.tone
          }),
          children: [(0, WI.jsx)(mI.d, {
            name: "warning" === II.tone ? "triangle-exclamation" : "circle-info"
          }), (0, WI.jsxs)("div", {
            children: [II.text, II.detail && (0, WI.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: II.detail
            })]
          })]
        }, II.text))), LI.ban && (0, WI.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, WI.jsx)(mI.d, {
            name: "ban"
          }), (0, WI.jsxs)("div", {
            children: ["Banned by ", LI.ban.byName, " on ", new Date(LI.ban.at).toLocaleString()]
          })]
        }), vI && (0, WI.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: vI
        }), (0, WI.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, WI.jsxs)(yI.W, {
            disabled: TI,
            onClick: () => {
              !async function() {
                const II = await UI.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: CI,
                  maxLength: aI.H,
                  submitText: "general:save",
                  validate: II => II.trim().length < aI.I ? KI("shaderPackListing:nameTooShort", {
                    min: String(aI.I)
                  }) : null
                }).getResult();
                "notificationTornDown" !== II && "submit" === (null === II || void 0 === II ? void 0 : II.type) && II.value.trim() !== CI && await DI((() => hI.b.updateShaderPack(fI, {
                  packId: dI,
                  name: II.value.trim()
                })))
              }()
            },
            children: [(0, WI.jsx)(mI.d, {
              name: "pen"
            }), " ", KI("shaderPackListing:rename")]
          }), (0, WI.jsxs)(yI.W, {
            disabled: TI,
            onClick: () => {
              !async function() {
                const II = await UI.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: lI,
                  maxLength: aI.v,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== II && "submit" === (null === II || void 0 === II ? void 0 : II.type) && II.value.trim() !== lI && await DI((() => hI.b.updateShaderPack(fI, {
                  packId: dI,
                  description: II.value.trim()
                })))
              }()
            },
            children: [(0, WI.jsx)(mI.d, {
              name: "file-lines"
            }), " ", KI("shaderPackListing:editDescription")]
          }), (0, WI.jsxs)(yI.W, {
            disabled: TI || eI.isBanned && !eI.listed,
            onClick: () => {
              DI((() => hI.b.updateShaderPack(fI, {
                packId: dI,
                listed: !eI.listed
              })))
            },
            children: [(0, WI.jsx)(mI.d, {
              name: eI.listed ? "eye-slash" : "eye"
            }), " ", KI(eI.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !eI.isBanned && (0, WI.jsxs)(yI.f, {
            disabled: TI,
            onClick: () => {
              pI(!JI)
            },
            children: [(0, WI.jsx)(mI.d, {
              name: "upload"
            }), " ", KI("shaderPackListing:uploadVersion")]
          }), (0, WI.jsxs)(yI.P, {
            disabled: TI || eI.isBanned,
            onClick: () => {
              !async function() {
                !0 === await UI.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await DI((() => hI.b.deleteShaderPack(fI, dI)), (() => {
                  SI(`${sI.V}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, WI.jsx)(mI.d, {
              name: "trash-can"
            }), " ", KI("general:delete")]
          }), OI && (0, WI.jsxs)(yI.P, {
            disabled: TI,
            onClick: () => {
              DI((() => hI.b.setShaderPackBanned(fI, dI, !eI.isBanned)))
            },
            children: [(0, WI.jsx)(mI.d, {
              name: eI.isBanned ? "circle-check" : "ban"
            }), " ", eI.isBanned ? "Unban" : "Ban"]
          })]
        }), JI && (0, WI.jsx)(AI.Suspense, {
          fallback: (0, WI.jsx)(GI.e, {}),
          children: (0, WI.jsx)(FI, {
            existing: {
              packId: dI,
              name: CI,
              description: lI
            },
            onPublished: () => {
              pI(!1), XI()
            }
          })
        })]
      })
    }
    var nI = eI(97),
      DI = eI(2487),
      OI = eI(1543),
      MI = eI(10171),
      NI = eI(1451),
      ZI = eI(10056),
      jI = eI(10051),
      QI = eI(10071),
      iI = eI(1533);

    function VI(II) {
      let {
        item: LI
      } = II;
      const {
        t: eI
      } = (0, zI.C)(), [XI] = (0, ZI.i)(), [KI, SI] = (0, AI.useState)(XI), [fI, GI] = (0, AI.useState)(!1), [uI, yI] = (0, AI.useState)(!1), {
        s3Url: TI
      } = NI.clientSideServerUrls, {
        width: HI,
        height: vI
      } = aI.z.large, cI = (0, aI.D)(TI, LI, KI, "large"), {
        renderVersion: JI
      } = LI;
      return (0, WI.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, WI.jsx)(QI.c, {
          selected: KI,
          onSelect: II => {
            SI(II), GI(!1)
          },
          imageUrl: II => (0, aI.D)(TI, LI, II, "thumb")
        }), (0, WI.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!fI && (0, WI.jsxs)(iI.b, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === JI ? void 0 : eI("shaderPackListing:fullSize"),
            disabled: null === JI,
            onClick: () => {
              yI(!0)
            },
            children: [(0, WI.jsx)("img", {
              src: cI,
              width: HI,
              height: vI,
              alt: eI(sI.fb[KI]),
              draggable: !1
            }), (0, WI.jsx)(jI.e, {
              item: LI
            })]
          }), !fI && null !== JI && (0, WI.jsxs)(rI, {
            side: "Right",
            onClick: () => {
              GI(!0)
            },
            children: [(0, WI.jsx)(mI.d, {
              name: "arrows-left-right"
            }), " ", eI("shaderPackListing:compare")]
          }), fI && null !== JI && (0, WI.jsx)(YI, {
            item: LI,
            packUrl: cI,
            baselineUrl: (0, aI.s)(TI, JI, KI, "large")
          }), fI && (0, WI.jsx)(rI, {
            side: "Left",
            onClick: () => {
              GI(!1)
            },
            children: eI("shaderPackListing:withPack")
          }), fI && (0, WI.jsx)(rI, {
            side: "Right",
            onClick: () => {
              GI(!1)
            },
            children: eI("shaderPackListing:withoutPack")
          })]
        }), uI && (0, WI.jsx)(EI, {
          fullUrl: (0, aI.D)(TI, LI, KI, "full"),
          largeUrl: cI,
          alt: eI(sI.fb[KI]),
          onClose: () => {
            yI(!1)
          }
        })]
      })
    }

    function EI(II) {
      let {
        fullUrl: LI,
        largeUrl: eI,
        alt: XI,
        onClose: aI
      } = II;
      const KI = (0, AI.useRef)(null);
      return (0, OI.p)("popup", KI, aI), (0, AI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), aI())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), [aI]), (0, nI.createPortal)((0, WI.jsxs)("div", {
        ref: KI,
        className: "ShaderPackFullSize",
        onClick: aI,
        children: [(0, WI.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: LI,
          alt: XI,
          draggable: !1,
          style: {
            backgroundImage: `url(${eI})`
          }
        }), (0, WI.jsx)(yI.i, {
          className: "ShaderPackFullSizeClose",
          onClick: aI
        })]
      }), document.body)
    }
    const xI = 5;

    function YI(II) {
      let {
        item: LI,
        packUrl: eI,
        baselineUrl: XI
      } = II;
      const {
        t: KI
      } = (0, zI.C)(), [SI, fI] = (0, AI.useState)(50), GI = (0, AI.useRef)(!1), uI = (0, AI.useRef)(null), {
        width: yI,
        height: TI
      } = aI.z.large;

      function HI(II) {
        fI((LI => (0, DI.b)(LI + II, 0, 100)))
      }

      function vI(II) {
        const LI = II.currentTarget.getBoundingClientRect();
        fI((0, DI.b)((II.clientX - LI.left) / LI.width * 100, 0, 100))
      }
      return (0, MI.e)(uI, {
        adjust: II => {
          HI(II * xI)
        },
        setFraction: II => {
          fI(100 * II)
        },
        endDrag: () => {}
      }), (0, WI.jsxs)(iI.b, {
        level: 3,
        surface: "raised",
        ref: uI,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": KI("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(SI),
        style: {
          "--split": `${SI}%`
        },
        onKeyDown: function(II) {
          const LI = "ArrowLeft" === II.key ? -xI : "ArrowRight" === II.key ? xI : 0;
          0 !== LI && (II.preventDefault(), HI(LI))
        },
        onPointerDown: II => {
          GI.current = !0, II.currentTarget.setPointerCapture(II.pointerId), vI(II)
        },
        onPointerMove: II => {
          GI.current && vI(II)
        },
        onPointerUp: () => {
          GI.current = !1
        },
        onPointerCancel: () => {
          GI.current = !1
        },
        children: [(0, WI.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: XI,
          width: yI,
          height: TI,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${eI})`
          }
        }), (0, WI.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, WI.jsx)("img", {
          className: "ShaderPackComparePack",
          src: eI,
          width: yI,
          height: TI,
          alt: "",
          draggable: !1
        }), (0, WI.jsx)(jI.e, {
          item: LI,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function rI(II) {
      let {
        side: LI,
        onClick: eI,
        children: AI
      } = II;
      return (0, WI.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${LI}`,
        onClick: eI,
        children: (0, WI.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: AI
        })
      })
    }
    var RI = eI(10176),
      qI = eI(986),
      tI = eI(1052),
      gI = eI(10150);
    const PI = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function bI(II) {
      const {
        userContext: LI
      } = (0, BI.d)(), [XI, aI] = (0, AI.useState)(null), [KI, SI] = (0, AI.useState)(!1), [fI, GI] = (0, AI.useState)(!1), [uI, yI] = (0, AI.useState)(null), TI = null === II || void 0 === II ? void 0 : II.packId, HI = null === II || void 0 === II ? void 0 : II.sourceHash;
      return (0, AI.useEffect)((() => {
        if (SI(!1), yI(null), void 0 === TI) return;
        let II = !1;
        return Promise.all([(0, pI.hasUsableWebGpuAdapter)(), (0, gI.g)()]).then((LI => {
          let [eI, AI] = LI;
          var XI;
          II || (aI(eI), SI((null === AI || void 0 === AI || null === (XI = AI.listing) || void 0 === XI ? void 0 : XI.packId) === TI && AI.listing.sourceHash === HI))
        })).catch((LI => {
          console.error("Failed to check whether this shader pack can be used", LI), II || aI(!1)
        })), () => {
          II = !0
        }
      }), [TI, HI]), {
        webGpuUsable: XI,
        inUse: KI,
        busy: fI,
        errorKey: uI,
        use: () => {
          null !== II && async function(II) {
            GI(!0), yI(null);
            try {
              const {
                installListedShaderPack: AI
              } = await Promise.all([eI.e(104), eI.e(197), eI.e(198), eI.e(160)]).then((() => eI(43836))), XI = await AI({
                packId: II.packId,
                sourceHash: II.sourceHash,
                name: II.name,
                ownerName: II.ownerName,
                description: II.description
              });
              if ("failed" === XI.kind) return void yI(PI[XI.reason]);
              SI(!0), hI.b.recordShaderPackDownload(LI, II.packId).catch((II => {
                console.error("Failed to count a shader pack's download", II)
              })), (0, RI.j)()
            } catch (AI) {
              console.error("Failed to use the shader pack", AI), yI("shaderPack:unexpectedError")
            } finally {
              GI(!1)
            }
          }(II)
        }
      }
    }

    function kI(II) {
      let {
        packUse: LI
      } = II;
      const {
        t: eI
      } = (0, zI.C)(), {
        webGpuUsable: AI,
        inUse: XI,
        busy: aI,
        errorKey: KI,
        use: SI
      } = LI, fI = (0, tI.b)(), GI = XI && !fI;
      return (0, WI.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, WI.jsxs)(yI.k, {
          disabled: !0 !== AI || XI || fI,
          loading: aI,
          onClick: SI,
          children: [(0, WI.jsx)(mI.d, {
            name: GI ? "check" : "download"
          }), " ", eI(GI ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), fI && (0, WI.jsx)("div", {
          className: "ShaderPackUseNote",
          children: eI("shaderPack:pausedOnIos")
        }), !fI && !1 === AI && (0, WI.jsx)("div", {
          className: "ShaderPackUseNote",
          children: eI((0, qI.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), KI && (0, WI.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: eI(KI)
        })]
      })
    }

    function oI() {
      var II;
      const {
        t: LI
      } = (0, zI.C)(), eI = (0, uI.useNavigatePreserveSearch)(), {
        packId: aI
      } = (0, XI.z)(), {
        userContext: KI,
        isUserContextUpdating: SI
      } = (0, BI.d)(), [TI, vI] = (0, AI.useState)(null), [cI, pI] = (0, AI.useState)(null), [dI, CI] = (0, AI.useState)(0), wI = (0, AI.useRef)(0);

      function mI() {
        var II;
        null !== (II = (0, uI.getPreviousLocation)()) && void 0 !== II && II.startsWith(sI.V) ? eI(-1) : eI(sI.V)
      }(0, JI.e)(mI), (0, ZI.b)(), (0, AI.useEffect)((() => {
        if (SI || void 0 === aI) return;
        const II = ++wI.current;
        pI(null), hI.b.getShaderPack(KI, aI).then((LI => {
          wI.current === II && vI(LI)
        })).catch((LI => {
          wI.current === II && (console.error("Failed to get the shader pack", LI), vI(null), pI({
            error: LI
          }))
        }))
      }), [aI, KI, SI, dI]);
      const UI = () => {
          CI((II => II + 1))
        },
        FI = (null === TI || void 0 === TI ? void 0 : TI.packId) === aI ? TI : null,
        nI = (0, ZI.j)(),
        DI = bI(null !== (II = null === FI || void 0 === FI ? void 0 : FI.live) && void 0 !== II ? II : null),
        OI = null !== FI && void 0 !== FI && FI.live ? (0, WI.jsx)(IL, {
          item: FI.live,
          favourites: nI,
          packUse: DI
        }) : null;
      return (0, WI.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== FI && (0, WI.jsx)(HI.b, {
          meta: (0, fI.T)(FI.name)
        }), (0, WI.jsx)(yI.e, {
          onClick: mI,
          children: LI("shaderPackListing:backToPacks")
        }), null === FI && null === cI && (0, WI.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, WI.jsx)(GI.e, {})
        }), null !== cI && (0, WI.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, sI.x)(cI.error, LI, "shaderPackListing:loadPackFailed"), (0, WI.jsx)(yI.f, {
            onClick: UI,
            children: LI("general:tryAgain")
          })]
        }), null !== FI && null === cI && (0, WI.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, WI.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, WI.jsx)("h1", {
              className: "FullyFancyText",
              children: FI.name
            }), OI]
          }), FI.live && (0, WI.jsx)(VI, {
            item: FI.live
          }), FI.live && (0, WI.jsx)(LL, {
            item: FI.live,
            ownerPreview: FI.ownerPreview,
            bloxdhubSlug: FI.bloxdhubSlug,
            actions: OI
          }), FI.owner && (0, WI.jsx)(lI, {
            details: FI,
            owner: FI.owner,
            onChanged: UI
          })]
        })]
      })
    }

    function IL(II) {
      let {
        item: LI,
        favourites: eI,
        packUse: AI
      } = II;
      const XI = eI.isFavourite(LI.packId);
      return (0, WI.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [pI.featureFlags.settings.canUseShaderPacks && (0, WI.jsx)(kI, {
          packUse: AI
        }), (0, WI.jsx)(yI.w, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            eI.toggle(LI.packId)
          },
          isLiked: !0 === XI,
          isLoading: null === XI
        })]
      })
    }

    function LL(II) {
      let {
        item: LI,
        ownerPreview: eI,
        bloxdhubSlug: AI,
        actions: XI
      } = II;
      const {
        t: SI
      } = (0, zI.C)(), fI = (0, cI.n)(), GI = null === AI ? null : (0, aI.f)(AI);
      return (0, WI.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [LI.description && (0, WI.jsx)("p", {
          className: "ShaderPackDescription",
          children: LI.description
        }), (0, WI.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== eI || null !== GI) && (0, WI.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== eI ? (0, WI.jsxs)(WI.Fragment, {
              children: [(0, WI.jsx)(vI.h, {
                playerSocialPreview: eI,
                showLocation: !1,
                linkToProfile: !0
              }), null !== GI && (0, WI.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: GI,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, WI.jsx)("img", {
                  src: dI,
                  alt: aI.d
                })
              })]
            }) : (0, WI.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: GI,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [aI.d, (0, WI.jsx)("img", {
                src: dI,
                alt: ""
              })]
            })
          }), sI.y.filter((II => LI.features.includes(II))).map((II => (0, WI.jsx)(uI.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, sI.K)(II),
            children: SI(sI.N[II])
          }, II)))]
        }), XI, (0, WI.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, WI.jsxs)("div", {
            children: [(0, WI.jsx)("dt", {
              children: SI("shaderPackListing:downloads")
            }), (0, WI.jsx)("dd", {
              children: (0, KI.D)(LI.downloads)
            })]
          }), (0, WI.jsx)(eL, {
            label: SI("shaderPackListing:updated"),
            time: LI.listedUpdatedAt,
            now: fI
          }), (0, WI.jsx)(eL, {
            label: SI("shaderPackListing:created"),
            time: LI.publishedAt,
            now: fI
          }), null !== LI.gpuCost && (0, WI.jsxs)("div", {
            children: [(0, WI.jsx)("dt", {
              children: SI("shaderPackListing:lag")
            }), (0, WI.jsx)("dd", {
              children: SI("shaderPackListing:lagPercent", {
                percent: String((0, sI.T)(LI.gpuCost))
              })
            })]
          }), (0, WI.jsxs)("div", {
            children: [(0, WI.jsx)("dt", {
              children: SI("shaderPackListing:size")
            }), (0, WI.jsx)("dd", {
              children: SI("shaderPackListing:sizeValue", {
                kilobytes: String((0, sI.P)(LI.sourceBytes))
              })
            })]
          }), (0, WI.jsxs)("div", {
            children: [(0, WI.jsx)("dt", {
              children: SI("shaderPackListing:files")
            }), (0, WI.jsx)("dd", {
              children: LI.fileCount
            })]
          })]
        })]
      })
    }

    function eL(II) {
      let {
        label: LI,
        time: eI,
        now: AI
      } = II;
      const {
        t: XI,
        selectedLanguage: aI
      } = (0, zI.C)(), KI = new Date(eI);
      let fI = KI.toLocaleDateString();
      if (AI - eI <= 30 * SI.f) {
        const II = (0, zI.o)(aI.code, "shaderPackListing:timeAgo");
        fI = XI("shaderPackListing:timeAgo", {
          time: (0, SI.Y)(II, eI, AI)
        })
      }
      return (0, WI.jsx)(TI.c, {
        tooltipInner: KI.toLocaleString(),
        children: (0, WI.jsxs)("div", {
          children: [(0, WI.jsx)("dt", {
            children: LI
          }), (0, WI.jsx)("dd", {
            children: fI
          })]
        })
      })
    }
  },
  10051: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(1336);

    function SI(II) {
      let {
        item: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, aI.C)();
      return null === LI.renderId || LI.previewsOutdated ? (0, KI.jsx)("div", {
        className: XI()("ShaderPackPreviewsNotice", eI),
        children: (0, KI.jsx)("span", {
          children: AI(null === LI.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10071: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(7750),
      KI = eI(1438),
      SI = eI(7748),
      fI = eI(1336);

    function GI(II) {
      let {
        selected: LI,
        onSelect: eI,
        imageUrl: AI
      } = II;
      const {
        t: GI
      } = (0, KI.C)();
      return (0, fI.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: aI.M.map((II => {
          const aI = AI(II);
          return (0, fI.jsxs)("button", {
            type: "button",
            "aria-pressed": II === LI,
            className: XI()("ShaderPackViewOption", {
              Selected: II === LI
            }),
            onClick: () => {
              eI(II)
            },
            children: [null !== aI && (0, fI.jsx)("img", {
              src: aI,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fI.jsx)("span", {
              className: "SmallTextBold",
              children: GI(SI.fb[II])
            })]
          }, II)
        }))
      })
    }
  },
  10203: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      d: () => yI
    });
    var AI = eI(73);
    const XI = "data-tab-swipe-ignore",
      aI = {
        [XI]: ""
      },
      KI = 60,
      SI = 2.5,
      fI = 700,
      GI = 24,
      uI = `input, textarea, select, [contenteditable], [${XI}]`;

    function yI(II, LI, eI) {
      const XI = (0, AI.useRef)(eI);
      XI.current = eI, (0, AI.useEffect)((() => {
        const eI = II.current;
        if (!LI || null === eI) return;
        let AI = null;
        const aI = II => {
            AI = null;
            const LI = II.touches[0];
            1 !== II.touches.length || !(II.target instanceof Element) || LI.clientX < GI || LI.clientX > window.innerWidth - GI || null !== II.target.closest(uI) || (AI = {
              x: LI.clientX,
              y: LI.clientY,
              time: II.timeStamp,
              target: II.target
            })
          },
          yI = II => {
            const LI = AI;
            if (AI = null, null === LI || II.touches.length > 0 || II.timeStamp - LI.time > fI) return;
            const aI = II.changedTouches[0],
              GI = aI.clientX - LI.x,
              uI = aI.clientY - LI.y;
            Math.abs(GI) >= KI && Math.abs(GI) >= SI * Math.abs(uI) && ! function(II, LI) {
              for (let eI = II; null !== eI && eI !== LI; eI = eI.parentElement)
                if (eI.scrollWidth > eI.clientWidth + 1) {
                  const II = getComputedStyle(eI).overflowX;
                  if ("auto" === II || "scroll" === II) return !0
                } return !1
            }(LI.target, eI) && XI.current(GI < 0 ? 1 : -1)
          },
          TI = () => {
            AI = null
          };
        return eI.addEventListener("touchstart", aI, {
          passive: !0
        }), eI.addEventListener("touchend", yI, {
          passive: !0
        }), eI.addEventListener("touchcancel", TI, {
          passive: !0
        }), () => {
          eI.removeEventListener("touchstart", aI), eI.removeEventListener("touchend", yI), eI.removeEventListener("touchcancel", TI)
        }
      }), [II, LI])
    }
  },
  10171: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      e: () => KI
    });
    var AI = eI(73);
    const XI = new WeakMap,
      aI = II => {
        var LI;
        const eI = II.closest("[data-pad-slider]");
        return eI && null !== (LI = XI.get(eI)) && void 0 !== LI ? LI : null
      },
      KI = (II, LI) => {
        const eI = (0, AI.useRef)(LI);
        eI.current = LI, (0, AI.useEffect)((() => {
          if (II.current) return ((II, LI) => (XI.set(II, LI), () => {
            XI.get(II) === LI && XI.delete(II)
          }))(II.current, {
            adjust: II => {
              eI.current.adjust(II)
            },
            setFraction: II => {
              eI.current.setFraction(II)
            },
            endDrag: () => {
              eI.current.endDrag()
            }
          })
        }), [II])
      }
  },
  10150: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => aI
    });
    var AI = eI(42);
    const XI = "shaderPack";
    async function aI() {
      var II;
      let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);