export const id = 211;
export const ids = [211];
export const modules = {
  11264: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => cK,
      c: () => IK,
      d: () => PK,
      e: () => gK
    });
    var pK = iK(59),
      aK = iK(11268),
      AK = iK(7487),
      XK = iK(1862),
      VK = iK(5819),
      rK = iK(1340),
      QK = iK.n(rK),
      WK = iK(26),
      UK = iK(2190),
      vK = iK(1854),
      sK = iK(2477),
      jK = iK(11262),
      tK = iK(11284),
      RK = iK(1368);

    function cK(KK) {
      let {
        label: wK,
        onClick: iK,
        checked: pK,
        circleInfoText: aK,
        className: VK,
        disabled: rK,
        note: WK
      } = KK;
      return (0, RK.jsxs)("div", {
        "aria-disabled": rK || void 0,
        "data-pad-focusable": !0,
        className: QK()("SettingBox CheckboxContainer", {
          [VK]: VK,
          SettingBoxDisabled: rK
        }),
        onClick: () => {
          rK || iK(!pK)
        },
        children: [(0, RK.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, RK.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, RK.jsx)(AK.d, {
              className: "SettingsCheckbox",
              checked: pK,
              disabled: rK,
              onChange: () => {}
            })
          }), (0, RK.jsxs)("div", {
            className: "CheckboxText",
            children: [wK, aK && (0, RK.jsx)("span", {
              onClick: KK => KK.stopPropagation(),
              children: (0, RK.jsx)(XK.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aK
              })
            })]
          })]
        }), WK && (0, RK.jsx)("div", {
          className: "SettingNote",
          children: WK
        })]
      })
    }

    function PK(KK) {
      let {
        name: wK,
        onChange: iK,
        min: aK,
        max: AK,
        step: VK,
        initValue: rK,
        circleInfoText: WK,
        format: UK,
        formatLabel: vK = UK,
        className: sK,
        padStep: jK,
        disabled: tK = !1,
        selectableMax: cK,
        cappedNote: PK,
        cappedNoteOnPush: uK = !1,
        note: YK,
        onChangeComplete: gK,
        labelAction: IK
      } = KK;
      const [LK, HK] = (0, pK.useState)(rK), hK = (0, pK.useRef)(rK), [NK, bK] = (0, pK.useState)(!1);
      (0, pK.useEffect)((() => {
        rK !== hK.current && bK(!1), hK.current = rK, HK(rK)
      }), [rK]), (0, pK.useEffect)((() => {
        bK(!1)
      }), [cK]);
      const CK = void 0 !== cK && cK < AK,
        DK = CK ? {
          "--slider-selectable": (cK - aK) / (AK - aK)
        } : void 0,
        JK = CK && PK && (!uK || NK) ? PK : YK,
        MK = (0, RK.jsxs)("div", {
          className: "SliderText",
          children: [`${wK}: ${vK?vK(LK):LK}`, WK && (0, RK.jsx)(XK.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: WK
          })]
        });
      return (0, RK.jsxs)("div", {
        className: QK()("SettingBox SettingsSliderDiv", {
          [sK]: sK,
          SettingBoxDisabled: tK,
          SliderCapped: CK
        }),
        style: DK,
        children: [void 0 === IK && MK, void 0 !== IK && (0, RK.jsxs)("div", {
          className: "SliderHeader",
          children: [MK, IK]
        }), (0, RK.jsx)("div", {
          className: "SliderDiv",
          children: (0, RK.jsx)(qK, {
            value: LK,
            min: aK,
            max: AK,
            step: VK,
            onChange: KK => {
              if (CK && KK > cK && bK(!0), CK && KK >= cK && LK === cK) return;
              const wK = CK ? Math.min(KK, cK) : KK;
              CK && wK < cK && bK(!1), hK.current = wK, HK(wK), iK(wK)
            },
            onChangeComplete: gK && (() => {
              gK(hK.current)
            }),
            format: UK,
            padStep: jK,
            disabled: tK
          })
        }), JK && (0, RK.jsx)("div", {
          className: "SettingNote",
          children: JK
        })]
      })
    }
    const uK = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function YK(KK) {
      var wK;
      return (null !== (wK = String(KK).split(".")[1]) && void 0 !== wK ? wK : "").length
    }

    function qK(KK) {
      let {
        value: wK,
        min: iK,
        max: AK,
        step: XK,
        onChange: VK,
        orientation: rK,
        reverse: QK,
        setIsChanging: WK,
        tooltip: UK,
        labels: vK,
        handleLabel: sK,
        format: cK,
        onChangeStart: PK,
        onChangeComplete: qK,
        padStep: gK,
        disabled: IK = !1
      } = KK;
      const LK = (0, pK.useRef)(null),
        HK = (0, pK.useRef)(null);
      (0, pK.useLayoutEffect)((() => {
        var KK, wK, iK;
        const pK = null !== (KK = null === (wK = LK.current) || void 0 === wK ? void 0 : wK.querySelector(".rangeslider")) && void 0 !== KK ? KK : null;
        null === pK || void 0 === pK || pK.setAttribute("data-pad-slider", ""), null === pK || void 0 === pK || pK.setAttribute("data-pad-focusable", ""), null === pK || void 0 === pK || null === (iK = pK.querySelector(".rangeslider__handle")) || void 0 === iK || iK.setAttribute("data-pad-slider-handle", ""), HK.current = pK
      }), []), (0, pK.useLayoutEffect)((() => {
        var KK, wK;
        IK ? null === (KK = HK.current) || void 0 === KK || KK.setAttribute("aria-disabled", "true") : null === (wK = HK.current) || void 0 === wK || wK.removeAttribute("aria-disabled")
      }), [IK]);
      const hK = Math.max(YK(XK), YK(iK)),
        NK = KK => {
          if (KK >= AK) return AK;
          if (KK <= iK) return iK;
          const wK = Number((Math.round((KK - iK) / XK) * XK + iK).toFixed(hK));
          return Math.min(AK, Math.max(iK, wK))
        },
        bK = (0, pK.useRef)(qK);
      bK.current = qK, (0, pK.useEffect)((() => {
        const KK = LK.current;
        if (!KK) return;
        const wK = KK => {
          var wK;
          uK.has(KK.key) && (null === (wK = bK.current) || void 0 === wK || wK.call(bK))
        };
        return KK.addEventListener("keyup", wK), () => {
          KK.removeEventListener("keyup", wK)
        }
      }), []);
      const CK = (0, pK.useRef)(null),
        DK = (0, pK.useRef)((() => {}));
      DK.current = () => {
        null === WK || void 0 === WK || WK(!1), null === qK || void 0 === qK || qK()
      }, (0, pK.useLayoutEffect)((() => {
        const KK = CK.current,
          wK = LK.current;
        let iK = !1;
        const pK = () => {
            KK.state.active && KK.handleEnd()
          },
          aK = KK => {
            iK = Array.from(KK.touches).some((KK => KK.target instanceof Node && wK.contains(KK.target))), "touchcancel" !== KK.type || iK || pK()
          },
          AK = () => {
            iK || document.hasFocus() || pK()
          },
          XK = KK => {
            iK || KK.buttons !== 1 << [0, 2, 1][KK.button] || pK()
          };
        return wK.addEventListener("touchstart", aK, !0), wK.addEventListener("touchend", aK, !0), wK.addEventListener("touchcancel", aK, !0), window.addEventListener("blur", AK), document.addEventListener("mousedown", XK, !0), () => {
          wK.removeEventListener("touchstart", aK, !0), wK.removeEventListener("touchend", aK, !0), wK.removeEventListener("touchcancel", aK, !0), window.removeEventListener("blur", AK), document.removeEventListener("mousedown", XK, !0), document.removeEventListener("mousemove", KK.handleDrag), document.removeEventListener("mouseup", KK.handleEnd), KK.state.active && DK.current()
        }
      }), []);
      const JK = (0, pK.useRef)(!1);
      return (0, jK.g)(HK, {
        adjust: KK => {
          if (IK) return;
          const pK = null !== gK && void 0 !== gK ? gK : Math.max(XK, Math.round((AK - iK) / 20 / XK) * XK),
            aK = NK(wK + KK * pK * (QK ? -1 : 1));
          aK !== wK && (null === PK || void 0 === PK || PK(), VK(aK), null === qK || void 0 === qK || qK())
        },
        setFraction: KK => {
          if (IK) return;
          const pK = NK(iK + (QK ? 1 - KK : KK) * (AK - iK));
          pK !== wK && (JK.current || (JK.current = !0, null === PK || void 0 === PK || PK()), VK(pK))
        },
        endDrag: () => {
          JK.current && (JK.current = !1, null === qK || void 0 === qK || qK())
        }
      }), (0, RK.jsx)("div", {
        ref: LK,
        style: {
          display: "contents"
        },
        ...tK.c,
        children: (0, RK.jsx)(aK.c, {
          ref: CK,
          value: wK,
          min: iK,
          max: AK,
          step: XK,
          onChange: (KK, wK) => {
            if ("keydown" !== wK.type) {
              if ("mousemove" === wK.type && 0 === wK.buttons) return void CK.current.handleEnd();
              if (CK.current.state.limit <= 0) return
            }
            VK(NK(KK))
          },
          orientation: rK,
          reverse: QK,
          tooltip: UK,
          labels: vK,
          handleLabel: sK,
          format: cK,
          onChangeStart: () => {
            null === PK || void 0 === PK || PK(), null === WK || void 0 === WK || WK(!0)
          },
          onChangeComplete: () => {
            DK.current()
          }
        })
      })
    }
    async function gK() {
      const KK = vK.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== WK.e.get("gameState") || (0, UK.s)() ? "confirm" : "cancel"
      });
      !0 === await KK.getResult() && (0, sK.reloadBloxd)()
    }

    function IK(KK) {
      let {
        label: wK,
        options: iK,
        value: pK,
        onChange: aK,
        circleInfoText: AK,
        note: rK
      } = KK;
      return (0, RK.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, RK.jsxs)("div", {
          className: "SliderText",
          children: [wK, AK && (0, RK.jsx)(XK.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AK
          })]
        }), (0, RK.jsx)(VK.e, {
          ariaLabel: wK,
          options: iK,
          value: pK,
          onChange: aK
        }), rK && (0, RK.jsx)("div", {
          className: "SettingNote",
          children: rK
        })]
      })
    }
  },
  11248: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => iw
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(7949),
      XK = iK(59),
      VK = iK(2037),
      rK = iK(11163),
      QK = iK(710),
      WK = iK(146),
      UK = iK(2069),
      vK = iK(1988),
      sK = iK(2029),
      jK = iK(1974),
      tK = iK(1862),
      RK = iK(2145),
      cK = iK(3406),
      PK = iK(3959),
      uK = iK(7725),
      YK = iK(1397),
      qK = iK(2018),
      gK = iK(96),
      IK = iK(1496);
    const LK = iK.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var HK = iK(1884),
      hK = iK(1854),
      NK = iK(8014),
      bK = iK(11154),
      CK = iK(1368);
    const DK = (0, XK.lazy)((() => Promise.all([iK.e(155), iK.e(106), iK.e(202), iK.e(203), iK.e(162), iK.e(714)]).then((() => iK(11189))).then((KK => ({
      default: KK.ShaderPackPublishForm
    })))));

    function JK(KK) {
      let {
        details: wK,
        owner: iK,
        onChanged: pK
      } = KK;
      const {
        t: AK
      } = (0, IK.C)(), VK = (0, sK.useNavigatePreserveSearch)(), {
        userContext: QK
      } = (0, YK.c)(), [WK, UK] = (0, XK.useState)(!1), [tK, RK] = (0, XK.useState)(null), [cK, PK] = (0, XK.useState)(!1), {
        packId: uK,
        name: gK,
        description: LK,
        live: JK
      } = wK;
      async function MK(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pK;
        UK(!0), RK(null);
        try {
          await KK(), wK()
        } catch (iK) {
          console.error("Failed to change a shader pack", iK), RK((0, bK.w)(iK, AK, "shaderPackListing:ownerActionFailed"))
        } finally {
          UK(!1)
        }
      }
      const OK = (0, bK.o)(QK);
      return (0, CK.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, CK.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: AK("general:manage")
        }), (0, bK.U)(iK, !(null === JK || void 0 === JK || !JK.renderId), Date.now(), AK).map((KK => (0, CK.jsxs)("div", {
          className: aK()("ShaderPackOwnerNotice", {
            Warning: "warning" === KK.tone
          }),
          children: [(0, CK.jsx)(HK.b, {
            name: "warning" === KK.tone ? "triangle-exclamation" : "circle-info"
          }), (0, CK.jsxs)("div", {
            children: [KK.text, KK.detail && (0, CK.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: KK.detail
            })]
          })]
        }, KK.text))), wK.ban && (0, CK.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, CK.jsx)(HK.b, {
            name: "ban"
          }), (0, CK.jsxs)("div", {
            children: ["Banned by ", wK.ban.byName, " on ", new Date(wK.ban.at).toLocaleString()]
          })]
        }), tK && (0, CK.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: tK
        }), (0, CK.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, CK.jsxs)(jK._, {
            disabled: WK,
            onClick: () => {
              !async function() {
                const KK = await hK.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: gK,
                  maxLength: rK.C,
                  submitText: "general:save",
                  validate: KK => KK.trim().length < rK.D ? AK("shaderPackListing:nameTooShort", {
                    min: String(rK.D)
                  }) : null
                }).getResult();
                "notificationTornDown" !== KK && "submit" === (null === KK || void 0 === KK ? void 0 : KK.type) && KK.value.trim() !== gK && await MK((() => qK.e.updateShaderPack(QK, {
                  packId: uK,
                  name: KK.value.trim()
                })))
              }()
            },
            children: [(0, CK.jsx)(HK.b, {
              name: "pen"
            }), " ", AK("shaderPackListing:rename")]
          }), (0, CK.jsxs)(jK._, {
            disabled: WK,
            onClick: () => {
              !async function() {
                const KK = await hK.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: LK,
                  maxLength: rK.r,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== KK && "submit" === (null === KK || void 0 === KK ? void 0 : KK.type) && KK.value.trim() !== LK && await MK((() => qK.e.updateShaderPack(QK, {
                  packId: uK,
                  description: KK.value.trim()
                })))
              }()
            },
            children: [(0, CK.jsx)(HK.b, {
              name: "file-lines"
            }), " ", AK("shaderPackListing:editDescription")]
          }), (0, CK.jsxs)(jK._, {
            disabled: WK || iK.isBanned && !iK.listed,
            onClick: () => {
              MK((() => qK.e.updateShaderPack(QK, {
                packId: uK,
                listed: !iK.listed
              })))
            },
            children: [(0, CK.jsx)(HK.b, {
              name: iK.listed ? "eye-slash" : "eye"
            }), " ", AK(iK.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !iK.isBanned && (0, CK.jsxs)(jK.f, {
            disabled: WK,
            onClick: () => {
              PK(!cK)
            },
            children: [(0, CK.jsx)(HK.b, {
              name: "upload"
            }), " ", AK("shaderPackListing:uploadVersion")]
          }), (0, CK.jsxs)(jK.V, {
            disabled: WK || iK.isBanned,
            onClick: () => {
              !async function() {
                !0 === await hK.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await MK((() => qK.e.deleteShaderPack(QK, uK)), (() => {
                  VK(`${NK.f}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, CK.jsx)(HK.b, {
              name: "trash-can"
            }), " ", AK("general:delete")]
          }), OK && (0, CK.jsxs)(jK.V, {
            disabled: WK,
            onClick: () => {
              MK((() => qK.e.setShaderPackBanned(QK, uK, !iK.isBanned)))
            },
            children: [(0, CK.jsx)(HK.b, {
              name: iK.isBanned ? "circle-check" : "ban"
            }), " ", iK.isBanned ? "Unban" : "Ban"]
          })]
        }), cK && (0, CK.jsx)(XK.Suspense, {
          fallback: (0, CK.jsx)(vK.e, {}),
          children: (0, CK.jsx)(DK, {
            existing: {
              packId: uK,
              name: gK,
              description: LK
            },
            onPublished: () => {
              PK(!1), pK()
            }
          })
        })]
      })
    }
    var MK = iK(78),
      OK = iK(2708),
      dK = iK(1591),
      fK = iK(11262),
      eK = iK(1505),
      oK = iK(11171),
      FK = iK(11165),
      ZK = iK(11182),
      xK = iK(1574),
      yK = iK(1969);

    function zK(KK) {
      let {
        item: wK
      } = KK;
      const {
        t: iK
      } = (0, IK.C)(), [pK] = (0, oK.c)(), [aK, AK] = (0, XK.useState)(pK), [VK, QK] = (0, XK.useState)(!1), [WK, UK] = (0, XK.useState)(!1), {
        s3Url: vK
      } = eK.clientSideServerUrls, {
        width: sK,
        height: jK
      } = rK.t.large, tK = (0, rK.u)(vK, wK, aK, "large"), {
        renderVersion: RK
      } = wK;
      return (0, CK.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, CK.jsx)(ZK.e, {
          selected: aK,
          onSelect: KK => {
            AK(KK), QK(!1)
          },
          imageUrl: KK => (0, rK.u)(vK, wK, KK, "thumb")
        }), (0, CK.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!VK && (0, CK.jsxs)(xK.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === RK ? void 0 : iK("shaderPackListing:fullSize"),
            disabled: null === RK,
            onClick: () => {
              UK(!0)
            },
            children: [(0, CK.jsx)("img", {
              src: tK,
              width: sK,
              height: jK,
              alt: iK(bK.cb[aK]),
              draggable: !1
            }), (0, CK.jsx)(FK.d, {
              item: wK
            })]
          }), !VK && null !== RK && (0, CK.jsxs)(GK, {
            side: "Right",
            onClick: () => {
              QK(!0)
            },
            children: [(0, CK.jsx)(HK.b, {
              name: "arrows-left-right"
            }), " ", iK("shaderPackListing:compare")]
          }), VK && null !== RK && (0, CK.jsx)(TK, {
            item: wK,
            packUrl: tK,
            baselineUrl: (0, rK.q)(vK, RK, aK, "large")
          }), VK && (0, CK.jsx)(GK, {
            side: "Left",
            onClick: () => {
              QK(!1)
            },
            children: iK("shaderPackListing:withPack")
          }), VK && (0, CK.jsx)(GK, {
            side: "Right",
            onClick: () => {
              QK(!1)
            },
            children: iK("shaderPackListing:withoutPack")
          })]
        }), WK && (0, CK.jsx)(SK, {
          fullUrl: (0, rK.u)(vK, wK, aK, "full"),
          largeUrl: tK,
          alt: iK(bK.cb[aK]),
          onClose: () => {
            UK(!1)
          }
        })]
      })
    }

    function SK(KK) {
      let {
        fullUrl: wK,
        largeUrl: iK,
        alt: pK,
        onClose: aK
      } = KK;
      const AK = (0, XK.useRef)(null);
      return (0, dK.m)("popup", AK, aK), (0, XK.useEffect)((() => {
        function KK(KK) {
          "Escape" === KK.key && (KK.stopPropagation(), aK())
        }
        return window.addEventListener("keydown", KK, !0), () => {
          window.removeEventListener("keydown", KK, !0)
        }
      }), [aK]), (0, MK.createPortal)((0, CK.jsxs)("div", {
        ref: AK,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: aK,
        children: [(0, CK.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: wK,
          alt: pK,
          draggable: !1,
          style: {
            backgroundImage: `url(${iK})`
          }
        }), (0, CK.jsx)(jK.j, {
          className: "ShaderPackFullSizeClose",
          onClick: aK
        })]
      }), (0, yK.f)())
    }
    const mK = 5;

    function TK(KK) {
      let {
        item: wK,
        packUrl: iK,
        baselineUrl: pK
      } = KK;
      const {
        t: aK
      } = (0, IK.C)(), [AK, VK] = (0, XK.useState)(50), QK = (0, XK.useRef)(!1), WK = (0, XK.useRef)(null), {
        width: UK,
        height: vK
      } = rK.t.large;

      function sK(KK) {
        VK((wK => (0, OK.d)(wK + KK, 0, 100)))
      }

      function jK(KK) {
        const wK = KK.currentTarget.getBoundingClientRect();
        VK((0, OK.d)((KK.clientX - wK.left) / wK.width * 100, 0, 100))
      }
      return (0, fK.g)(WK, {
        adjust: KK => {
          sK(KK * mK)
        },
        setFraction: KK => {
          VK(100 * KK)
        },
        endDrag: () => {}
      }), (0, CK.jsxs)(xK.d, {
        level: 3,
        surface: "raised",
        ref: WK,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": aK("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(AK),
        style: {
          "--split": `${AK}%`
        },
        onKeyDown: function(KK) {
          const wK = "ArrowLeft" === KK.key ? -mK : "ArrowRight" === KK.key ? mK : 0;
          0 !== wK && (KK.preventDefault(), sK(wK))
        },
        onPointerDown: KK => {
          QK.current = !0, KK.currentTarget.setPointerCapture(KK.pointerId), jK(KK)
        },
        onPointerMove: KK => {
          QK.current && jK(KK)
        },
        onPointerUp: () => {
          QK.current = !1
        },
        onPointerCancel: () => {
          QK.current = !1
        },
        children: [(0, CK.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: pK,
          width: UK,
          height: vK,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${iK})`
          }
        }), (0, CK.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, CK.jsx)("img", {
          className: "ShaderPackComparePack",
          src: iK,
          width: UK,
          height: vK,
          alt: "",
          draggable: !1
        }), (0, CK.jsx)(FK.d, {
          item: wK,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function GK(KK) {
      let {
        side: wK,
        onClick: iK,
        children: pK
      } = KK;
      return (0, CK.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${wK}`,
        onClick: iK,
        children: (0, CK.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: pK
        })
      })
    }
    var EK = iK(11264),
      kK = iK(970),
      lK = iK(1051),
      nK = iK(11239);
    const BK = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Kw(KK) {
      const {
        userContext: wK
      } = (0, YK.c)(), [pK, aK] = (0, XK.useState)(null), [AK, VK] = (0, XK.useState)(!1), [rK, QK] = (0, XK.useState)(!1), [WK, UK] = (0, XK.useState)(null), vK = null === KK || void 0 === KK ? void 0 : KK.packId, sK = null === KK || void 0 === KK ? void 0 : KK.sourceHash;
      return (0, XK.useEffect)((() => {
        if (VK(!1), UK(null), void 0 === vK) return;
        let KK = !1;
        return Promise.all([(0, gK.hasUsableWebGpuAdapter)(), (0, nK.g)()]).then((wK => {
          let [iK, pK] = wK;
          var AK;
          KK || (aK(iK), VK((null === pK || void 0 === pK || null === (AK = pK.listing) || void 0 === AK ? void 0 : AK.packId) === vK && pK.listing.sourceHash === sK))
        })).catch((wK => {
          console.error("Failed to check whether this shader pack can be used", wK), KK || aK(!1)
        })), () => {
          KK = !0
        }
      }), [vK, sK]), {
        webGpuUsable: pK,
        inUse: AK,
        busy: rK,
        errorKey: WK,
        use: () => {
          null !== KK && async function(KK) {
            QK(!0), UK(null);
            try {
              const {
                installListedShaderPack: pK
              } = await Promise.all([iK.e(106), iK.e(202), iK.e(203), iK.e(164)]).then((() => iK(44351))), aK = await pK({
                packId: KK.packId,
                sourceHash: KK.sourceHash,
                name: KK.name,
                ownerName: KK.ownerName,
                description: KK.description
              });
              if ("failed" === aK.kind) return void UK(BK[aK.reason]);
              VK(!0), qK.e.recordShaderPackDownload(wK, KK.packId).catch((KK => {
                console.error("Failed to count a shader pack's download", KK)
              })), (0, EK.e)()
            } catch (pK) {
              console.error("Failed to use the shader pack", pK), UK("shaderPack:unexpectedError")
            } finally {
              QK(!1)
            }
          }(KK)
        }
      }
    }

    function ww(KK) {
      let {
        packUse: wK
      } = KK;
      const {
        t: iK
      } = (0, IK.C)(), {
        webGpuUsable: pK,
        inUse: aK,
        busy: AK,
        errorKey: XK,
        use: VK
      } = wK, rK = (0, lK.c)(), QK = aK && !rK;
      return (0, CK.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, CK.jsxs)(jK.k, {
          disabled: !0 !== pK || aK || rK,
          loading: AK,
          onClick: VK,
          children: [(0, CK.jsx)(HK.b, {
            name: QK ? "check" : "download"
          }), " ", iK(QK ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), rK && (0, CK.jsx)("div", {
          className: "ShaderPackUseNote",
          children: iK("shaderPack:pausedOnIos")
        }), !rK && !1 === pK && (0, CK.jsx)("div", {
          className: "ShaderPackUseNote",
          children: iK((0, kK.h)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), XK && (0, CK.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: iK(XK)
        })]
      })
    }

    function iw() {
      var KK;
      const {
        t: wK
      } = (0, IK.C)(), {
        packId: iK
      } = (0, VK.z)(), {
        userContext: pK,
        isUserContextUpdating: rK
      } = (0, YK.c)(), [QK, WK] = (0, XK.useState)(null), [sK, tK] = (0, XK.useState)(null), [cK, PK] = (0, XK.useState)(0), gK = (0, XK.useRef)(0), {
        label: LK,
        goBack: HK
      } = (0, NK.j)();
      (0, uK.c)(HK), (0, XK.useEffect)((() => {
        if (rK || void 0 === iK) return;
        const KK = ++gK.current;
        tK(null), qK.e.getShaderPack(pK, iK).then((wK => {
          gK.current === KK && WK(wK)
        })).catch((wK => {
          gK.current === KK && (console.error("Failed to get the shader pack", wK), WK(null), tK({
            error: wK
          }))
        }))
      }), [iK, pK, rK, cK]);
      const hK = () => {
          PK((KK => KK + 1))
        },
        DK = (null === QK || void 0 === QK ? void 0 : QK.packId) === iK ? QK : null,
        MK = (0, oK.g)(),
        OK = Kw(null !== (KK = null === DK || void 0 === DK ? void 0 : DK.live) && void 0 !== KK ? KK : null),
        dK = null !== DK && void 0 !== DK && DK.live ? (0, CK.jsx)(pw, {
          item: DK.live,
          favourites: MK,
          packUse: OK
        }) : null;
      return (0, CK.jsxs)("article", {
        className: aK()("ShaderPackInformation AnimFadeIn", (0, AK.o)()),
        children: [null !== DK && (0, CK.jsx)(RK.c, {
          meta: (0, UK.cb)(DK.name)
        }), (0, CK.jsx)(jK.b, {
          onClick: HK,
          children: LK
        }), null === DK && null === sK && (0, CK.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, CK.jsx)(vK.e, {})
        }), null !== sK && (0, CK.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, bK.w)(sK.error, wK, "shaderPackListing:loadPackFailed"), (0, CK.jsx)(jK.f, {
            onClick: hK,
            children: wK("general:tryAgain")
          })]
        }), null !== DK && null === sK && (0, CK.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, CK.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, CK.jsx)("h1", {
              className: "FullyFancyText",
              children: DK.name
            }), dK]
          }), DK.live && (0, CK.jsx)(zK, {
            item: DK.live
          }), DK.live && (0, CK.jsx)(aw, {
            item: DK.live,
            ownerPreview: DK.ownerPreview,
            bloxdhubSlug: DK.bloxdhubSlug,
            actions: dK
          }), DK.owner && (0, CK.jsx)(JK, {
            details: DK,
            owner: DK.owner,
            onChanged: hK
          })]
        })]
      })
    }

    function pw(KK) {
      let {
        item: wK,
        favourites: iK,
        packUse: pK
      } = KK;
      const aK = iK.isFavourite(wK.packId);
      return (0, CK.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [gK.featureFlags.settings.canUseShaderPacks && (0, CK.jsx)(ww, {
          packUse: pK
        }), (0, CK.jsx)(jK.x, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            iK.toggle(wK.packId)
          },
          isLiked: !0 === aK,
          isLoading: null === aK
        })]
      })
    }

    function aw(KK) {
      let {
        item: wK,
        ownerPreview: iK,
        bloxdhubSlug: pK,
        actions: aK
      } = KK;
      const {
        t: AK
      } = (0, IK.C)(), XK = (0, PK.m)(), VK = null === pK ? null : (0, rK.g)(pK);
      return (0, CK.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [wK.description && (0, CK.jsx)("p", {
          className: "ShaderPackDescription",
          children: wK.description
        }), (0, CK.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== iK || null !== VK) && (0, CK.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== iK ? (0, CK.jsxs)(CK.Fragment, {
              children: [(0, CK.jsx)(cK.c, {
                playerSocialPreview: iK,
                showLocation: !1,
                linkToProfile: !0
              }), null !== VK && (0, CK.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: VK,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, CK.jsx)("img", {
                  src: LK,
                  alt: rK.c
                })
              })]
            }) : (0, CK.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: VK,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [rK.c, (0, CK.jsx)("img", {
                src: LK,
                alt: ""
              })]
            })
          }), bK.y.filter((KK => wK.features.includes(KK))).map((KK => (0, CK.jsx)(sK.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, bK.J)(KK),
            children: AK(bK.M[KK])
          }, KK)))]
        }), aK, (0, CK.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, CK.jsxs)("div", {
            children: [(0, CK.jsx)("dt", {
              children: AK("shaderPackListing:downloads")
            }), (0, CK.jsx)("dd", {
              children: (0, QK.I)(wK.downloads)
            })]
          }), (0, CK.jsx)(Aw, {
            label: AK("shaderPackListing:updated"),
            time: wK.listedUpdatedAt,
            now: XK
          }), (0, CK.jsx)(Aw, {
            label: AK("shaderPackListing:created"),
            time: wK.publishedAt,
            now: XK
          }), null !== wK.gpuCost && (0, CK.jsxs)("div", {
            children: [(0, CK.jsx)("dt", {
              children: AK("shaderPackListing:lag")
            }), (0, CK.jsx)("dd", {
              children: AK("shaderPackListing:lagPercent", {
                percent: String((0, bK.Q)(wK.gpuCost))
              })
            })]
          }), (0, CK.jsxs)("div", {
            children: [(0, CK.jsx)("dt", {
              children: AK("shaderPackListing:size")
            }), (0, CK.jsx)("dd", {
              children: AK("shaderPackListing:sizeValue", {
                kilobytes: String((0, bK.P)(wK.sourceBytes))
              })
            })]
          }), (0, CK.jsxs)("div", {
            children: [(0, CK.jsx)("dt", {
              children: AK("shaderPackListing:files")
            }), (0, CK.jsx)("dd", {
              children: wK.fileCount
            })]
          })]
        })]
      })
    }

    function Aw(KK) {
      let {
        label: wK,
        time: iK,
        now: pK
      } = KK;
      const {
        t: aK,
        selectedLanguage: AK
      } = (0, IK.C)(), XK = new Date(iK);
      let VK = XK.toLocaleDateString();
      if (pK - iK <= 30 * WK.d) {
        const KK = (0, IK.m)(AK.code, "shaderPackListing:timeAgo");
        VK = aK("shaderPackListing:timeAgo", {
          time: (0, WK.T)(KK, iK, pK)
        })
      }
      return (0, CK.jsx)(tK.d, {
        tooltipInner: XK.toLocaleString(),
        children: (0, CK.jsxs)("div", {
          children: [(0, CK.jsx)("dt", {
            children: wK
          }), (0, CK.jsx)("dd", {
            children: VK
          })]
        })
      })
    }
  },
  11284: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => UK
    });
    var pK = iK(59);
    const aK = "data-tab-swipe-ignore",
      AK = {
        [aK]: ""
      },
      XK = 60,
      VK = 2.5,
      rK = 700,
      QK = 24,
      WK = `input, textarea, select, [contenteditable], [${aK}]`;

    function UK(KK, wK, iK) {
      const aK = (0, pK.useRef)(iK);
      aK.current = iK, (0, pK.useEffect)((() => {
        const iK = KK.current;
        if (!wK || null === iK) return;
        let pK = null;
        const AK = KK => {
            pK = null;
            const wK = KK.touches[0];
            1 !== KK.touches.length || !(KK.target instanceof Element) || wK.clientX < QK || wK.clientX > window.innerWidth - QK || null !== KK.target.closest(WK) || (pK = {
              x: wK.clientX,
              y: wK.clientY,
              time: KK.timeStamp,
              target: KK.target
            })
          },
          UK = KK => {
            const wK = pK;
            if (pK = null, null === wK || KK.touches.length > 0 || KK.timeStamp - wK.time > rK) return;
            const AK = KK.changedTouches[0],
              QK = AK.clientX - wK.x,
              WK = AK.clientY - wK.y;
            Math.abs(QK) >= XK && Math.abs(QK) >= VK * Math.abs(WK) && ! function(KK, wK) {
              for (let iK = KK; null !== iK && iK !== wK; iK = iK.parentElement)
                if (iK.scrollWidth > iK.clientWidth + 1) {
                  const KK = getComputedStyle(iK).overflowX;
                  if ("auto" === KK || "scroll" === KK) return !0
                } return !1
            }(wK.target, iK) && aK.current(QK < 0 ? 1 : -1)
          },
          vK = () => {
            pK = null
          };
        return iK.addEventListener("touchstart", AK, {
          passive: !0
        }), iK.addEventListener("touchend", UK, {
          passive: !0
        }), iK.addEventListener("touchcancel", vK, {
          passive: !0
        }), () => {
          iK.removeEventListener("touchstart", AK), iK.removeEventListener("touchend", UK), iK.removeEventListener("touchcancel", vK)
        }
      }), [KK, wK])
    }
  },
  11262: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      g: () => XK
    });
    var pK = iK(59);
    const aK = new WeakMap,
      AK = KK => {
        var wK;
        const iK = KK.closest("[data-pad-slider]");
        return iK && null !== (wK = aK.get(iK)) && void 0 !== wK ? wK : null
      },
      XK = (KK, wK) => {
        const iK = (0, pK.useRef)(wK);
        iK.current = wK, (0, pK.useEffect)((() => {
          if (KK.current) return ((KK, wK) => (aK.set(KK, wK), () => {
            aK.get(KK) === wK && aK.delete(KK)
          }))(KK.current, {
            adjust: KK => {
              iK.current.adjust(KK)
            },
            setFraction: KK => {
              iK.current.setFraction(KK)
            },
            endDrag: () => {
              iK.current.endDrag()
            }
          })
        }), [KK])
      }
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
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);