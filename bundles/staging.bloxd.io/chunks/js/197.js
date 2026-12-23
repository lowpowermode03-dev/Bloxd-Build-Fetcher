export const id = 197;
export const ids = [197];
export const modules = {
  10440: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => gV,
      e: () => qV,
      g: () => YV,
      h: () => tV
    });
    var kV = FV(76),
      iV = FV(10446),
      lV = FV(6816),
      fV = FV(1878),
      KV = FV(5086),
      yV = FV(1414),
      IV = FV.n(yV),
      dV = FV(21),
      XV = FV(2208),
      MV = FV(1863),
      LV = FV(2423),
      jV = FV(10435),
      RV = FV(10465),
      eV = FV(1444);

    function gV(VV) {
      let {
        label: GV,
        onClick: FV,
        checked: kV,
        circleInfoText: iV,
        className: KV,
        disabled: yV,
        note: dV
      } = VV;
      return (0, eV.jsxs)("div", {
        "aria-disabled": yV || void 0,
        "data-pad-focusable": !0,
        className: IV()("SettingBox CheckboxContainer", {
          [KV]: KV,
          SettingBoxDisabled: yV
        }),
        onClick: () => {
          yV || FV(!kV)
        },
        children: [(0, eV.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, eV.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, eV.jsx)(lV.e, {
              className: "SettingsCheckbox",
              checked: kV,
              disabled: yV,
              onChange: () => {}
            })
          }), (0, eV.jsxs)("div", {
            className: "CheckboxText",
            children: [GV, iV && (0, eV.jsx)("span", {
              onClick: VV => VV.stopPropagation(),
              children: (0, eV.jsx)(fV.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: iV
              })
            })]
          })]
        }), dV && (0, eV.jsx)("div", {
          className: "SettingNote",
          children: dV
        })]
      })
    }

    function YV(VV) {
      let {
        name: GV,
        onChange: FV,
        min: iV,
        max: lV,
        step: KV,
        initValue: yV,
        circleInfoText: dV,
        format: XV,
        formatLabel: MV = XV,
        className: LV,
        padStep: jV,
        disabled: RV = !1,
        selectableMax: gV,
        cappedNote: YV,
        cappedNoteOnPush: wV = !1,
        note: oV,
        onChangeComplete: tV,
        labelAction: qV
      } = VV;
      const [AV, TV] = (0, kV.useState)(yV), cV = (0, kV.useRef)(yV), [pV, aV] = (0, kV.useState)(!1);
      (0, kV.useEffect)((() => {
        yV !== cV.current && aV(!1), cV.current = yV, TV(yV)
      }), [yV]), (0, kV.useEffect)((() => {
        aV(!1)
      }), [gV]);
      const BV = void 0 !== gV && gV < lV,
        mV = BV ? {
          "--slider-selectable": (gV - iV) / (lV - iV)
        } : void 0,
        DV = BV && YV && (!wV || pV) ? YV : oV,
        CV = (0, eV.jsxs)("div", {
          className: "SliderText",
          children: [`${GV}: ${MV?MV(AV):AV}`, dV && (0, eV.jsx)(fV.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: dV
          })]
        });
      return (0, eV.jsxs)("div", {
        className: IV()("SettingBox SettingsSliderDiv", {
          [LV]: LV,
          SettingBoxDisabled: RV,
          SliderCapped: BV
        }),
        style: mV,
        children: [void 0 === qV && CV, void 0 !== qV && (0, eV.jsxs)("div", {
          className: "SliderHeader",
          children: [CV, qV]
        }), (0, eV.jsx)("div", {
          className: "SliderDiv",
          children: (0, eV.jsx)(OV, {
            value: AV,
            min: iV,
            max: lV,
            step: KV,
            onChange: VV => {
              if (BV && VV > gV && aV(!0), BV && VV >= gV && AV === gV) return;
              const GV = BV ? Math.min(VV, gV) : VV;
              BV && GV < gV && aV(!1), cV.current = GV, TV(GV), FV(GV)
            },
            onChangeComplete: tV && (() => {
              tV(cV.current)
            }),
            format: XV,
            padStep: jV,
            disabled: RV
          })
        }), DV && (0, eV.jsx)("div", {
          className: "SettingNote",
          children: DV
        })]
      })
    }
    const wV = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function oV(VV) {
      var GV;
      return (null !== (GV = String(VV).split(".")[1]) && void 0 !== GV ? GV : "").length
    }

    function OV(VV) {
      let {
        value: GV,
        min: FV,
        max: lV,
        step: fV,
        onChange: KV,
        orientation: yV,
        reverse: IV,
        setIsChanging: dV,
        tooltip: XV,
        labels: MV,
        handleLabel: LV,
        format: gV,
        onChangeStart: YV,
        onChangeComplete: OV,
        padStep: tV,
        disabled: qV = !1
      } = VV;
      const AV = (0, kV.useRef)(null),
        TV = (0, kV.useRef)(null);
      (0, kV.useLayoutEffect)((() => {
        var VV, GV, FV;
        const kV = null !== (VV = null === (GV = AV.current) || void 0 === GV ? void 0 : GV.querySelector(".rangeslider")) && void 0 !== VV ? VV : null;
        null === kV || void 0 === kV || kV.setAttribute("data-pad-slider", ""), null === kV || void 0 === kV || kV.setAttribute("data-pad-focusable", ""), null === kV || void 0 === kV || null === (FV = kV.querySelector(".rangeslider__handle")) || void 0 === FV || FV.setAttribute("data-pad-slider-handle", ""), TV.current = kV
      }), []), (0, kV.useLayoutEffect)((() => {
        var VV, GV;
        qV ? null === (VV = TV.current) || void 0 === VV || VV.setAttribute("aria-disabled", "true") : null === (GV = TV.current) || void 0 === GV || GV.removeAttribute("aria-disabled")
      }), [qV]);
      const cV = Math.max(oV(fV), oV(FV)),
        pV = VV => {
          if (VV >= lV) return lV;
          if (VV <= FV) return FV;
          const GV = Number((Math.round((VV - FV) / fV) * fV + FV).toFixed(cV));
          return Math.min(lV, Math.max(FV, GV))
        },
        aV = (0, kV.useRef)(OV);
      aV.current = OV, (0, kV.useEffect)((() => {
        const VV = AV.current;
        if (!VV) return;
        const GV = VV => {
          var GV;
          wV.has(VV.key) && (null === (GV = aV.current) || void 0 === GV || GV.call(aV))
        };
        return VV.addEventListener("keyup", GV), () => {
          VV.removeEventListener("keyup", GV)
        }
      }), []);
      const BV = (0, kV.useRef)(null),
        mV = (0, kV.useRef)((() => {}));
      mV.current = () => {
        null === dV || void 0 === dV || dV(!1), null === OV || void 0 === OV || OV()
      }, (0, kV.useLayoutEffect)((() => {
        const VV = BV.current,
          GV = AV.current;
        let FV = !1;
        const kV = () => {
            VV.state.active && VV.handleEnd()
          },
          iV = VV => {
            FV = Array.from(VV.touches).some((VV => VV.target instanceof Node && GV.contains(VV.target))), "touchcancel" !== VV.type || FV || kV()
          },
          lV = () => {
            FV || document.hasFocus() || kV()
          },
          fV = VV => {
            FV || VV.buttons !== 1 << [0, 2, 1][VV.button] || kV()
          };
        return GV.addEventListener("touchstart", iV, !0), GV.addEventListener("touchend", iV, !0), GV.addEventListener("touchcancel", iV, !0), window.addEventListener("blur", lV), document.addEventListener("mousedown", fV, !0), () => {
          GV.removeEventListener("touchstart", iV, !0), GV.removeEventListener("touchend", iV, !0), GV.removeEventListener("touchcancel", iV, !0), window.removeEventListener("blur", lV), document.removeEventListener("mousedown", fV, !0), document.removeEventListener("mousemove", VV.handleDrag), document.removeEventListener("mouseup", VV.handleEnd), VV.state.active && mV.current()
        }
      }), []);
      const DV = (0, kV.useRef)(!1);
      return (0, jV.f)(TV, {
        adjust: VV => {
          if (qV) return;
          const kV = null !== tV && void 0 !== tV ? tV : Math.max(fV, Math.round((lV - FV) / 20 / fV) * fV),
            iV = pV(GV + VV * kV * (IV ? -1 : 1));
          iV !== GV && (null === YV || void 0 === YV || YV(), KV(iV), null === OV || void 0 === OV || OV())
        },
        setFraction: VV => {
          if (qV) return;
          const kV = pV(FV + (IV ? 1 - VV : VV) * (lV - FV));
          kV !== GV && (DV.current || (DV.current = !0, null === YV || void 0 === YV || YV()), KV(kV))
        },
        endDrag: () => {
          DV.current && (DV.current = !1, null === OV || void 0 === OV || OV())
        }
      }), (0, eV.jsx)("div", {
        ref: AV,
        style: {
          display: "contents"
        },
        ...RV.d,
        children: (0, eV.jsx)(iV.c, {
          ref: BV,
          value: GV,
          min: FV,
          max: lV,
          step: fV,
          onChange: (VV, GV) => {
            if ("keydown" !== GV.type) {
              if ("mousemove" === GV.type && 0 === GV.buttons) return void BV.current.handleEnd();
              if (BV.current.state.limit <= 0) return
            }
            KV(pV(VV))
          },
          orientation: yV,
          reverse: IV,
          tooltip: XV,
          labels: MV,
          handleLabel: LV,
          format: gV,
          onChangeStart: () => {
            null === YV || void 0 === YV || YV(), null === dV || void 0 === dV || dV(!0)
          },
          onChangeComplete: () => {
            mV.current()
          }
        })
      })
    }
    async function tV() {
      const VV = MV.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== dV.e.get("gameState") || (0, XV.n)() ? "confirm" : "cancel"
      });
      !0 === await VV.getResult() && (0, LV.reloadBloxd)()
    }

    function qV(VV) {
      let {
        label: GV,
        options: FV,
        value: kV,
        onChange: iV,
        circleInfoText: lV,
        note: yV
      } = VV;
      return (0, eV.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, eV.jsxs)("div", {
          className: "SliderText",
          children: [GV, lV && (0, eV.jsx)(fV.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: lV
          })]
        }), (0, eV.jsx)(KV.c, {
          ariaLabel: GV,
          options: FV,
          value: kV,
          onChange: iV
        }), yV && (0, eV.jsx)("div", {
          className: "SettingNote",
          children: yV
        })]
      })
    }
  },
  10425: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => QV
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(7961),
      fV = FV(786),
      KV = FV(169),
      yV = FV(2076),
      IV = FV(1988),
      dV = FV(2043),
      XV = FV(1979),
      MV = FV(1878),
      LV = FV(2168),
      jV = FV(4969),
      RV = FV(5617),
      eV = FV(7053),
      gV = FV(1472),
      YV = FV(2019),
      wV = FV(116),
      oV = FV(1565);
    const OV = FV.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var tV = FV(1414),
      qV = FV.n(tV),
      AV = FV(1897),
      TV = FV(1863),
      cV = FV(7957),
      pV = FV(1444);
    const aV = (0, kV.lazy)((() => Promise.all([FV.e(153), FV.e(104), FV.e(198), FV.e(199), FV.e(160), FV.e(708)]).then((() => FV(10354))).then((VV => ({
      default: VV.ShaderPackPublishForm
    })))));

    function BV(VV) {
      let {
        details: GV,
        owner: FV,
        onChanged: iV
      } = VV;
      const {
        t: fV
      } = (0, oV.D)(), KV = (0, dV.useNavigatePreserveSearch)(), {
        userContext: yV
      } = (0, gV.e)(), [MV, LV] = (0, kV.useState)(!1), [jV, RV] = (0, kV.useState)(null), [eV, wV] = (0, kV.useState)(!1), {
        packId: OV,
        name: tV,
        description: BV,
        live: mV
      } = GV;
      async function DV(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV;
        LV(!0), RV(null);
        try {
          await VV(), GV()
        } catch (FV) {
          console.error("Failed to change a shader pack", FV), RV((0, cV.t)(FV, fV, "shaderPackListing:ownerActionFailed"))
        } finally {
          LV(!1)
        }
      }
      const CV = (0, cV.p)(yV);
      return (0, pV.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, pV.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: fV("general:manage")
        }), (0, cV.Q)(FV, !(null === mV || void 0 === mV || !mV.renderId), Date.now(), fV).map((VV => (0, pV.jsxs)("div", {
          className: qV()("ShaderPackOwnerNotice", {
            Warning: "warning" === VV.tone
          }),
          children: [(0, pV.jsx)(AV.e, {
            name: "warning" === VV.tone ? "triangle-exclamation" : "circle-info"
          }), (0, pV.jsxs)("div", {
            children: [VV.text, VV.detail && (0, pV.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: VV.detail
            })]
          })]
        }, VV.text))), GV.ban && (0, pV.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, pV.jsx)(AV.e, {
            name: "ban"
          }), (0, pV.jsxs)("div", {
            children: ["Banned by ", GV.ban.byName, " on ", new Date(GV.ban.at).toLocaleString()]
          })]
        }), jV && (0, pV.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: jV
        }), (0, pV.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, pV.jsxs)(XV.W, {
            disabled: MV,
            onClick: () => {
              !async function() {
                const VV = await TV.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: tV,
                  maxLength: lV.J,
                  submitText: "general:save",
                  validate: VV => VV.trim().length < lV.K ? fV("shaderPackListing:nameTooShort", {
                    min: String(lV.K)
                  }) : null
                }).getResult();
                "notificationTornDown" !== VV && "submit" === (null === VV || void 0 === VV ? void 0 : VV.type) && VV.value.trim() !== tV && await DV((() => YV.e.updateShaderPack(yV, {
                  packId: OV,
                  name: VV.value.trim()
                })))
              }()
            },
            children: [(0, pV.jsx)(AV.e, {
              name: "pen"
            }), " ", fV("shaderPackListing:rename")]
          }), (0, pV.jsxs)(XV.W, {
            disabled: MV,
            onClick: () => {
              !async function() {
                const VV = await TV.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: BV,
                  maxLength: lV.y,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== VV && "submit" === (null === VV || void 0 === VV ? void 0 : VV.type) && VV.value.trim() !== BV && await DV((() => YV.e.updateShaderPack(yV, {
                  packId: OV,
                  description: VV.value.trim()
                })))
              }()
            },
            children: [(0, pV.jsx)(AV.e, {
              name: "file-lines"
            }), " ", fV("shaderPackListing:editDescription")]
          }), (0, pV.jsxs)(XV.W, {
            disabled: MV || FV.isBanned && !FV.listed,
            onClick: () => {
              DV((() => YV.e.updateShaderPack(yV, {
                packId: OV,
                listed: !FV.listed
              })))
            },
            children: [(0, pV.jsx)(AV.e, {
              name: FV.listed ? "eye-slash" : "eye"
            }), " ", fV(FV.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !FV.isBanned && (0, pV.jsxs)(XV.d, {
            disabled: MV,
            onClick: () => {
              wV(!eV)
            },
            children: [(0, pV.jsx)(AV.e, {
              name: "upload"
            }), " ", fV("shaderPackListing:uploadVersion")]
          }), (0, pV.jsxs)(XV.P, {
            disabled: MV || FV.isBanned,
            onClick: () => {
              !async function() {
                !0 === await TV.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await DV((() => YV.e.deleteShaderPack(yV, OV)), (() => {
                  KV(`${cV.N}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, pV.jsx)(AV.e, {
              name: "trash-can"
            }), " ", fV("general:delete")]
          }), CV && (0, pV.jsxs)(XV.P, {
            disabled: MV,
            onClick: () => {
              DV((() => YV.e.setShaderPackBanned(yV, OV, !FV.isBanned)))
            },
            children: [(0, pV.jsx)(AV.e, {
              name: FV.isBanned ? "circle-check" : "ban"
            }), " ", FV.isBanned ? "Unban" : "Ban"]
          })]
        }), eV && (0, pV.jsx)(kV.Suspense, {
          fallback: (0, pV.jsx)(IV.c, {}),
          children: (0, pV.jsx)(aV, {
            existing: {
              packId: OV,
              name: tV,
              description: BV
            },
            onPublished: () => {
              wV(!1), iV()
            }
          })
        })]
      })
    }
    var mV = FV(89),
      DV = FV(2603),
      CV = FV(1664),
      UV = FV(10435),
      JV = FV(1572),
      EV = FV(10331),
      uV = FV(10326),
      rV = FV(10343),
      ZV = FV(1649);

    function WV(VV) {
      let {
        item: GV
      } = VV;
      const {
        t: FV
      } = (0, oV.D)(), [iV] = (0, EV.i)(), [fV, KV] = (0, kV.useState)(iV), [yV, IV] = (0, kV.useState)(!1), [dV, XV] = (0, kV.useState)(!1), {
        s3Url: MV
      } = JV.clientSideServerUrls, {
        width: LV,
        height: jV
      } = lV.A.large, RV = (0, lV.E)(MV, GV, fV, "large"), {
        renderVersion: eV
      } = GV;
      return (0, pV.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, pV.jsx)(rV.e, {
          selected: fV,
          onSelect: VV => {
            KV(VV), IV(!1)
          },
          imageUrl: VV => (0, lV.E)(MV, GV, VV, "thumb")
        }), (0, pV.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!yV && (0, pV.jsxs)(ZV.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === eV ? void 0 : FV("shaderPackListing:fullSize"),
            disabled: null === eV,
            onClick: () => {
              XV(!0)
            },
            children: [(0, pV.jsx)("img", {
              src: RV,
              width: LV,
              height: jV,
              alt: FV(cV.W[fV]),
              draggable: !1
            }), (0, pV.jsx)(uV.d, {
              item: GV
            })]
          }), !yV && null !== eV && (0, pV.jsxs)(HV, {
            side: "Right",
            onClick: () => {
              IV(!0)
            },
            children: [(0, pV.jsx)(AV.e, {
              name: "arrows-left-right"
            }), " ", FV("shaderPackListing:compare")]
          }), yV && null !== eV && (0, pV.jsx)(PV, {
            item: GV,
            packUrl: RV,
            baselineUrl: (0, lV.v)(MV, eV, fV, "large")
          }), yV && (0, pV.jsx)(HV, {
            side: "Left",
            onClick: () => {
              IV(!1)
            },
            children: FV("shaderPackListing:withPack")
          }), yV && (0, pV.jsx)(HV, {
            side: "Right",
            onClick: () => {
              IV(!1)
            },
            children: FV("shaderPackListing:withoutPack")
          })]
        }), dV && (0, pV.jsx)(vV, {
          fullUrl: (0, lV.E)(MV, GV, fV, "full"),
          largeUrl: RV,
          alt: FV(cV.W[fV]),
          onClose: () => {
            XV(!1)
          }
        })]
      })
    }

    function vV(VV) {
      let {
        fullUrl: GV,
        largeUrl: FV,
        alt: iV,
        onClose: lV
      } = VV;
      const fV = (0, kV.useRef)(null);
      return (0, CV.v)("popup", fV, lV), (0, kV.useEffect)((() => {
        function VV(VV) {
          "Escape" === VV.key && (VV.stopPropagation(), lV())
        }
        return window.addEventListener("keydown", VV, !0), () => {
          window.removeEventListener("keydown", VV, !0)
        }
      }), [lV]), (0, mV.createPortal)((0, pV.jsxs)("div", {
        ref: fV,
        className: "ShaderPackFullSize",
        onClick: lV,
        children: [(0, pV.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: GV,
          alt: iV,
          draggable: !1,
          style: {
            backgroundImage: `url(${FV})`
          }
        }), (0, pV.jsx)(XV.g, {
          className: "ShaderPackFullSizeClose",
          onClick: lV
        })]
      }), document.body)
    }
    const SV = 5;

    function PV(VV) {
      let {
        item: GV,
        packUrl: FV,
        baselineUrl: iV
      } = VV;
      const {
        t: fV
      } = (0, oV.D)(), [KV, yV] = (0, kV.useState)(50), IV = (0, kV.useRef)(!1), dV = (0, kV.useRef)(null), {
        width: XV,
        height: MV
      } = lV.A.large;

      function LV(VV) {
        yV((GV => (0, DV.d)(GV + VV, 0, 100)))
      }

      function jV(VV) {
        const GV = VV.currentTarget.getBoundingClientRect();
        yV((0, DV.d)((VV.clientX - GV.left) / GV.width * 100, 0, 100))
      }
      return (0, UV.f)(dV, {
        adjust: VV => {
          LV(VV * SV)
        },
        setFraction: VV => {
          yV(100 * VV)
        },
        endDrag: () => {}
      }), (0, pV.jsxs)(ZV.e, {
        level: 3,
        surface: "raised",
        ref: dV,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": fV("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(KV),
        style: {
          "--split": `${KV}%`
        },
        onKeyDown: function(VV) {
          const GV = "ArrowLeft" === VV.key ? -SV : "ArrowRight" === VV.key ? SV : 0;
          0 !== GV && (VV.preventDefault(), LV(GV))
        },
        onPointerDown: VV => {
          IV.current = !0, VV.currentTarget.setPointerCapture(VV.pointerId), jV(VV)
        },
        onPointerMove: VV => {
          IV.current && jV(VV)
        },
        onPointerUp: () => {
          IV.current = !1
        },
        onPointerCancel: () => {
          IV.current = !1
        },
        children: [(0, pV.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: iV,
          width: XV,
          height: MV,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${FV})`
          }
        }), (0, pV.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, pV.jsx)("img", {
          className: "ShaderPackComparePack",
          src: FV,
          width: XV,
          height: MV,
          alt: "",
          draggable: !1
        }), (0, pV.jsx)(uV.d, {
          item: GV,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function HV(VV) {
      let {
        side: GV,
        onClick: FV,
        children: kV
      } = VV;
      return (0, pV.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${GV}`,
        onClick: FV,
        children: (0, pV.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: kV
        })
      })
    }
    var nV = FV(10440),
      xV = FV(1035),
      sV = FV(1110),
      NV = FV(10419);
    const zV = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function bV(VV) {
      const {
        userContext: GV
      } = (0, gV.e)(), [iV, lV] = (0, kV.useState)(null), [fV, KV] = (0, kV.useState)(!1), [yV, IV] = (0, kV.useState)(!1), [dV, XV] = (0, kV.useState)(null), MV = null === VV || void 0 === VV ? void 0 : VV.packId, LV = null === VV || void 0 === VV ? void 0 : VV.sourceHash;
      return (0, kV.useEffect)((() => {
        if (KV(!1), XV(null), void 0 === MV) return;
        let VV = !1;
        return Promise.all([(0, wV.hasUsableWebGpuAdapter)(), (0, NV.i)()]).then((GV => {
          let [FV, kV] = GV;
          var iV;
          VV || (lV(FV), KV((null === kV || void 0 === kV || null === (iV = kV.listing) || void 0 === iV ? void 0 : iV.packId) === MV && kV.listing.sourceHash === LV))
        })).catch((GV => {
          console.error("Failed to check whether this shader pack can be used", GV), VV || lV(!1)
        })), () => {
          VV = !0
        }
      }), [MV, LV]), {
        webGpuUsable: iV,
        inUse: fV,
        busy: yV,
        errorKey: dV,
        use: () => {
          null !== VV && async function(VV) {
            IV(!0), XV(null);
            try {
              const {
                installListedShaderPack: kV
              } = await Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(162)]).then((() => FV(43874))), iV = await kV({
                packId: VV.packId,
                sourceHash: VV.sourceHash,
                name: VV.name,
                ownerName: VV.ownerName,
                description: VV.description
              });
              if ("failed" === iV.kind) return void XV(zV[iV.reason]);
              KV(!0), YV.e.recordShaderPackDownload(GV, VV.packId).catch((VV => {
                console.error("Failed to count a shader pack's download", VV)
              })), (0, nV.h)()
            } catch (kV) {
              console.error("Failed to use the shader pack", kV), XV("shaderPack:unexpectedError")
            } finally {
              IV(!1)
            }
          }(VV)
        }
      }
    }

    function hV(VV) {
      let {
        packUse: GV
      } = VV;
      const {
        t: FV
      } = (0, oV.D)(), {
        webGpuUsable: kV,
        inUse: iV,
        busy: lV,
        errorKey: fV,
        use: KV
      } = GV, yV = (0, sV.b)(), IV = iV && !yV;
      return (0, pV.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, pV.jsxs)(XV.h, {
          disabled: !0 !== kV || iV || yV,
          loading: lV,
          onClick: KV,
          children: [(0, pV.jsx)(AV.e, {
            name: IV ? "check" : "download"
          }), " ", FV(IV ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), yV && (0, pV.jsx)("div", {
          className: "ShaderPackUseNote",
          children: FV("shaderPack:pausedOnIos")
        }), !yV && !1 === kV && (0, pV.jsx)("div", {
          className: "ShaderPackUseNote",
          children: FV((0, xV.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), fV && (0, pV.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: FV(fV)
        })]
      })
    }

    function QV() {
      var VV;
      const {
        t: GV
      } = (0, oV.D)(), FV = (0, dV.useNavigatePreserveSearch)(), {
        packId: lV
      } = (0, iV.r)(), {
        userContext: fV,
        isUserContextUpdating: KV
      } = (0, gV.e)(), [MV, jV] = (0, kV.useState)(null), [RV, wV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(0), qV = (0, kV.useRef)(0);

      function AV() {
        var VV;
        null !== (VV = (0, dV.getPreviousLocation)()) && void 0 !== VV && VV.startsWith(cV.N) ? FV(-1) : FV(cV.N)
      }(0, eV.e)(AV), (0, EV.b)(), (0, kV.useEffect)((() => {
        if (KV || void 0 === lV) return;
        const VV = ++qV.current;
        wV(null), YV.e.getShaderPack(fV, lV).then((GV => {
          qV.current === VV && jV(GV)
        })).catch((GV => {
          qV.current === VV && (console.error("Failed to get the shader pack", GV), jV(null), wV({
            error: GV
          }))
        }))
      }), [lV, fV, KV, OV]);
      const TV = () => {
          tV((VV => VV + 1))
        },
        aV = (null === MV || void 0 === MV ? void 0 : MV.packId) === lV ? MV : null,
        mV = (0, EV.m)(),
        DV = bV(null !== (VV = null === aV || void 0 === aV ? void 0 : aV.live) && void 0 !== VV ? VV : null),
        CV = null !== aV && void 0 !== aV && aV.live ? (0, pV.jsx)(VG, {
          item: aV.live,
          favourites: mV,
          packUse: DV
        }) : null;
      return (0, pV.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== aV && (0, pV.jsx)(LV.e, {
          meta: (0, yV.V)(aV.name)
        }), (0, pV.jsx)(XV.c, {
          onClick: AV,
          children: GV("shaderPackListing:backToPacks")
        }), null === aV && null === RV && (0, pV.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, pV.jsx)(IV.c, {})
        }), null !== RV && (0, pV.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, cV.t)(RV.error, GV, "shaderPackListing:loadPackFailed"), (0, pV.jsx)(XV.d, {
            onClick: TV,
            children: GV("general:tryAgain")
          })]
        }), null !== aV && null === RV && (0, pV.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, pV.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, pV.jsx)("h1", {
              className: "FullyFancyText",
              children: aV.name
            }), CV]
          }), aV.live && (0, pV.jsx)(WV, {
            item: aV.live
          }), aV.live && (0, pV.jsx)(GG, {
            item: aV.live,
            ownerPreview: aV.ownerPreview,
            bloxdhubSlug: aV.bloxdhubSlug,
            actions: CV
          }), aV.owner && (0, pV.jsx)(BV, {
            details: aV,
            owner: aV.owner,
            onChanged: TV
          })]
        })]
      })
    }

    function VG(VV) {
      let {
        item: GV,
        favourites: FV,
        packUse: kV
      } = VV;
      const iV = FV.isFavourite(GV.packId);
      return (0, pV.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [wV.featureFlags.settings.canUseShaderPacks && (0, pV.jsx)(hV, {
          packUse: kV
        }), (0, pV.jsx)(XV.r, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            FV.toggle(GV.packId)
          },
          isLiked: !0 === iV,
          isLoading: null === iV
        })]
      })
    }

    function GG(VV) {
      let {
        item: GV,
        ownerPreview: FV,
        bloxdhubSlug: kV,
        actions: iV
      } = VV;
      const {
        t: KV
      } = (0, oV.D)(), yV = (0, RV.p)(), IV = null === kV ? null : (0, lV.i)(kV);
      return (0, pV.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [GV.description && (0, pV.jsx)("p", {
          className: "ShaderPackDescription",
          children: GV.description
        }), (0, pV.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== FV || null !== IV) && (0, pV.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== FV ? (0, pV.jsxs)(pV.Fragment, {
              children: [(0, pV.jsx)(jV.f, {
                playerSocialPreview: FV,
                showLocation: !1,
                linkToProfile: !0
              }), null !== IV && (0, pV.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: IV,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, pV.jsx)("img", {
                  src: OV,
                  alt: lV.e
                })
              })]
            }) : (0, pV.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: IV,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [lV.e, (0, pV.jsx)("img", {
                src: OV,
                alt: ""
              })]
            })
          }), cV.v.filter((VV => GV.features.includes(VV))).map((VV => (0, pV.jsx)(dV.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, cV.E)(VV),
            children: KV(cV.H[VV])
          }, VV)))]
        }), iV, (0, pV.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, pV.jsxs)("div", {
            children: [(0, pV.jsx)("dt", {
              children: KV("shaderPackListing:downloads")
            }), (0, pV.jsx)("dd", {
              children: (0, fV.I)(GV.downloads)
            })]
          }), (0, pV.jsx)(FG, {
            label: KV("shaderPackListing:updated"),
            time: GV.listedUpdatedAt,
            now: yV
          }), (0, pV.jsx)(FG, {
            label: KV("shaderPackListing:created"),
            time: GV.publishedAt,
            now: yV
          }), null !== GV.gpuCost && (0, pV.jsxs)("div", {
            children: [(0, pV.jsx)("dt", {
              children: KV("shaderPackListing:lag")
            }), (0, pV.jsx)("dd", {
              children: KV("shaderPackListing:lagPercent", {
                percent: String((0, cV.K)(GV.gpuCost))
              })
            })]
          }), (0, pV.jsxs)("div", {
            children: [(0, pV.jsx)("dt", {
              children: KV("shaderPackListing:size")
            }), (0, pV.jsx)("dd", {
              children: KV("shaderPackListing:sizeValue", {
                kilobytes: String((0, cV.I)(GV.sourceBytes))
              })
            })]
          }), (0, pV.jsxs)("div", {
            children: [(0, pV.jsx)("dt", {
              children: KV("shaderPackListing:files")
            }), (0, pV.jsx)("dd", {
              children: GV.fileCount
            })]
          })]
        })]
      })
    }

    function FG(VV) {
      let {
        label: GV,
        time: FV,
        now: kV
      } = VV;
      const {
        t: iV,
        selectedLanguage: lV
      } = (0, oV.D)(), fV = new Date(FV);
      let yV = fV.toLocaleDateString();
      if (kV - FV <= 30 * KV.f) {
        const VV = (0, oV.p)(lV.code, "shaderPackListing:timeAgo");
        yV = iV("shaderPackListing:timeAgo", {
          time: (0, KV.R)(VV, FV, kV)
        })
      }
      return (0, pV.jsx)(MV.i, {
        tooltipInner: fV.toLocaleString(),
        children: (0, pV.jsxs)("div", {
          children: [(0, pV.jsx)("dt", {
            children: GV
          }), (0, pV.jsx)("dd", {
            children: yV
          })]
        })
      })
    }
  },
  10326: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(1444);

    function KV(VV) {
      let {
        item: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, lV.D)();
      return null === GV.renderId || GV.previewsOutdated ? (0, fV.jsx)("div", {
        className: iV()("ShaderPackPreviewsNotice", FV),
        children: (0, fV.jsx)("span", {
          children: kV(null === GV.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10343: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(7961),
      fV = FV(1565),
      KV = FV(7957),
      yV = FV(1444);

    function IV(VV) {
      let {
        selected: GV,
        onSelect: FV,
        imageUrl: kV
      } = VV;
      const {
        t: IV
      } = (0, fV.D)();
      return (0, yV.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: lV.O.map((VV => {
          const lV = kV(VV);
          return (0, yV.jsxs)("button", {
            type: "button",
            "aria-pressed": VV === GV,
            className: iV()("ShaderPackViewOption", {
              Selected: VV === GV
            }),
            onClick: () => {
              FV(VV)
            },
            children: [null !== lV && (0, yV.jsx)("img", {
              src: lV,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, yV.jsx)("span", {
              className: "SmallTextBold",
              children: IV(KV.W[VV])
            })]
          }, VV)
        }))
      })
    }
  },
  10465: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      e: () => XV
    });
    var kV = FV(76);
    const iV = "data-tab-swipe-ignore",
      lV = {
        [iV]: ""
      },
      fV = 60,
      KV = 2.5,
      yV = 700,
      IV = 24,
      dV = `input, textarea, select, [contenteditable], [${iV}]`;

    function XV(VV, GV, FV) {
      const iV = (0, kV.useRef)(FV);
      iV.current = FV, (0, kV.useEffect)((() => {
        const FV = VV.current;
        if (!GV || null === FV) return;
        let kV = null;
        const lV = VV => {
            kV = null;
            const GV = VV.touches[0];
            1 !== VV.touches.length || !(VV.target instanceof Element) || GV.clientX < IV || GV.clientX > window.innerWidth - IV || null !== VV.target.closest(dV) || (kV = {
              x: GV.clientX,
              y: GV.clientY,
              time: VV.timeStamp,
              target: VV.target
            })
          },
          XV = VV => {
            const GV = kV;
            if (kV = null, null === GV || VV.touches.length > 0 || VV.timeStamp - GV.time > yV) return;
            const lV = VV.changedTouches[0],
              IV = lV.clientX - GV.x,
              dV = lV.clientY - GV.y;
            Math.abs(IV) >= fV && Math.abs(IV) >= KV * Math.abs(dV) && ! function(VV, GV) {
              for (let FV = VV; null !== FV && FV !== GV; FV = FV.parentElement)
                if (FV.scrollWidth > FV.clientWidth + 1) {
                  const VV = getComputedStyle(FV).overflowX;
                  if ("auto" === VV || "scroll" === VV) return !0
                } return !1
            }(GV.target, FV) && iV.current(IV < 0 ? 1 : -1)
          },
          MV = () => {
            kV = null
          };
        return FV.addEventListener("touchstart", lV, {
          passive: !0
        }), FV.addEventListener("touchend", XV, {
          passive: !0
        }), FV.addEventListener("touchcancel", MV, {
          passive: !0
        }), () => {
          FV.removeEventListener("touchstart", lV), FV.removeEventListener("touchend", XV), FV.removeEventListener("touchcancel", MV)
        }
      }), [VV, GV])
    }
  },
  10435: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      f: () => fV
    });
    var kV = FV(76);
    const iV = new WeakMap,
      lV = VV => {
        var GV;
        const FV = VV.closest("[data-pad-slider]");
        return FV && null !== (GV = iV.get(FV)) && void 0 !== GV ? GV : null
      },
      fV = (VV, GV) => {
        const FV = (0, kV.useRef)(GV);
        FV.current = GV, (0, kV.useEffect)((() => {
          if (VV.current) return ((VV, GV) => (iV.set(VV, GV), () => {
            iV.get(VV) === GV && iV.delete(VV)
          }))(VV.current, {
            adjust: VV => {
              FV.current.adjust(VV)
            },
            setFraction: VV => {
              FV.current.setFraction(VV)
            },
            endDrag: () => {
              FV.current.endDrag()
            }
          })
        }), [VV])
      }
  },
  10419: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV
    });
    var kV = FV(36);
    const iV = "shaderPack";
    async function lV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);