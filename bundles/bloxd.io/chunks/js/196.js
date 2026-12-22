export const id = 196;
export const ids = [196];
export const modules = {
  10365: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => bF,
      f: () => RF,
      i: () => vF,
      l: () => aF
    });
    var EF = yF(70),
      VF = yF(10373),
      UF = yF(6751),
      ZF = yF(1803),
      pF = yF(5022),
      uF = yF(1302),
      HF = yF.n(uF),
      NF = yF(15),
      rF = yF(2172),
      AF = yF(1789),
      CF = yF(2378),
      JF = yF(10357),
      GF = yF(10395),
      eF = yF(1343);

    function bF(FF) {
      let {
        label: LF,
        onClick: yF,
        checked: EF,
        circleInfoText: VF,
        className: pF,
        disabled: uF,
        note: NF
      } = FF;
      return (0, eF.jsxs)("div", {
        "aria-disabled": uF || void 0,
        "data-pad-focusable": !0,
        className: HF()("SettingBox CheckboxContainer", {
          [pF]: pF,
          SettingBoxDisabled: uF
        }),
        onClick: () => {
          uF || yF(!EF)
        },
        children: [(0, eF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, eF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, eF.jsx)(UF.e, {
              className: "SettingsCheckbox",
              checked: EF,
              disabled: uF,
              onChange: () => {}
            })
          }), (0, eF.jsxs)("div", {
            className: "CheckboxText",
            children: [LF, VF && (0, eF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, eF.jsx)(ZF.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: VF
              })
            })]
          })]
        }), NF && (0, eF.jsx)("div", {
          className: "SettingNote",
          children: NF
        })]
      })
    }

    function vF(FF) {
      let {
        name: LF,
        onChange: yF,
        min: VF,
        max: UF,
        step: pF,
        initValue: uF,
        circleInfoText: NF,
        format: rF,
        formatLabel: AF = rF,
        className: CF,
        padStep: JF,
        disabled: GF = !1,
        selectableMax: bF,
        cappedNote: vF,
        cappedNoteOnPush: QF = !1,
        note: MF,
        onChangeComplete: aF,
        labelAction: RF
      } = FF;
      const [qF, gF] = (0, EF.useState)(uF), fF = (0, EF.useRef)(uF), [tF, XF] = (0, EF.useState)(!1);
      (0, EF.useEffect)((() => {
        uF !== fF.current && XF(!1), fF.current = uF, gF(uF)
      }), [uF]), (0, EF.useEffect)((() => {
        XF(!1)
      }), [bF]);
      const kF = void 0 !== bF && bF < UF,
        PF = kF ? {
          "--slider-selectable": (bF - VF) / (UF - VF)
        } : void 0,
        nF = kF && vF && (!QF || tF) ? vF : MF,
        IF = (0, eF.jsxs)("div", {
          className: "SliderText",
          children: [`${LF}: ${AF?AF(qF):qF}`, NF && (0, eF.jsx)(ZF.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: NF
          })]
        });
      return (0, eF.jsxs)("div", {
        className: HF()("SettingBox SettingsSliderDiv", {
          [CF]: CF,
          SettingBoxDisabled: GF,
          SliderCapped: kF
        }),
        style: PF,
        children: [void 0 === RF && IF, void 0 !== RF && (0, eF.jsxs)("div", {
          className: "SliderHeader",
          children: [IF, RF]
        }), (0, eF.jsx)("div", {
          className: "SliderDiv",
          children: (0, eF.jsx)(wF, {
            value: qF,
            min: VF,
            max: UF,
            step: pF,
            onChange: FF => {
              if (kF && FF > bF && XF(!0), kF && FF >= bF && qF === bF) return;
              const LF = kF ? Math.min(FF, bF) : FF;
              kF && LF < bF && XF(!1), fF.current = LF, gF(LF), yF(LF)
            },
            onChangeComplete: aF && (() => {
              aF(fF.current)
            }),
            format: rF,
            padStep: JF,
            disabled: GF
          })
        }), nF && (0, eF.jsx)("div", {
          className: "SettingNote",
          children: nF
        })]
      })
    }
    const QF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function MF(FF) {
      var LF;
      return (null !== (LF = String(FF).split(".")[1]) && void 0 !== LF ? LF : "").length
    }

    function wF(FF) {
      let {
        value: LF,
        min: yF,
        max: UF,
        step: ZF,
        onChange: pF,
        orientation: uF,
        reverse: HF,
        setIsChanging: NF,
        tooltip: rF,
        labels: AF,
        handleLabel: CF,
        format: bF,
        onChangeStart: vF,
        onChangeComplete: wF,
        padStep: aF,
        disabled: RF = !1
      } = FF;
      const qF = (0, EF.useRef)(null),
        gF = (0, EF.useRef)(null);
      (0, EF.useLayoutEffect)((() => {
        var FF, LF, yF;
        const EF = null !== (FF = null === (LF = qF.current) || void 0 === LF ? void 0 : LF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === EF || void 0 === EF || EF.setAttribute("data-pad-slider", ""), null === EF || void 0 === EF || EF.setAttribute("data-pad-focusable", ""), null === EF || void 0 === EF || null === (yF = EF.querySelector(".rangeslider__handle")) || void 0 === yF || yF.setAttribute("data-pad-slider-handle", ""), gF.current = EF
      }), []), (0, EF.useLayoutEffect)((() => {
        var FF, LF;
        RF ? null === (FF = gF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (LF = gF.current) || void 0 === LF || LF.removeAttribute("aria-disabled")
      }), [RF]);
      const fF = Math.max(MF(ZF), MF(yF)),
        tF = FF => {
          if (FF >= UF) return UF;
          if (FF <= yF) return yF;
          const LF = Number((Math.round((FF - yF) / ZF) * ZF + yF).toFixed(fF));
          return Math.min(UF, Math.max(yF, LF))
        },
        XF = (0, EF.useRef)(wF);
      XF.current = wF, (0, EF.useEffect)((() => {
        const FF = qF.current;
        if (!FF) return;
        const LF = FF => {
          var LF;
          QF.has(FF.key) && (null === (LF = XF.current) || void 0 === LF || LF.call(XF))
        };
        return FF.addEventListener("keyup", LF), () => {
          FF.removeEventListener("keyup", LF)
        }
      }), []);
      const kF = (0, EF.useRef)(null),
        PF = (0, EF.useRef)((() => {}));
      PF.current = () => {
        null === NF || void 0 === NF || NF(!1), null === wF || void 0 === wF || wF()
      }, (0, EF.useLayoutEffect)((() => {
        const FF = kF.current,
          LF = qF.current;
        let yF = !1;
        const EF = () => {
            FF.state.active && FF.handleEnd()
          },
          VF = FF => {
            yF = Array.from(FF.touches).some((FF => FF.target instanceof Node && LF.contains(FF.target))), "touchcancel" !== FF.type || yF || EF()
          },
          UF = () => {
            yF || document.hasFocus() || EF()
          },
          ZF = FF => {
            yF || FF.buttons !== 1 << [0, 2, 1][FF.button] || EF()
          };
        return LF.addEventListener("touchstart", VF, !0), LF.addEventListener("touchend", VF, !0), LF.addEventListener("touchcancel", VF, !0), window.addEventListener("blur", UF), document.addEventListener("mousedown", ZF, !0), () => {
          LF.removeEventListener("touchstart", VF, !0), LF.removeEventListener("touchend", VF, !0), LF.removeEventListener("touchcancel", VF, !0), window.removeEventListener("blur", UF), document.removeEventListener("mousedown", ZF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && PF.current()
        }
      }), []);
      const nF = (0, EF.useRef)(!1);
      return (0, JF.e)(gF, {
        adjust: FF => {
          if (RF) return;
          const EF = null !== aF && void 0 !== aF ? aF : Math.max(ZF, Math.round((UF - yF) / 20 / ZF) * ZF),
            VF = tF(LF + FF * EF * (HF ? -1 : 1));
          VF !== LF && (null === vF || void 0 === vF || vF(), pF(VF), null === wF || void 0 === wF || wF())
        },
        setFraction: FF => {
          if (RF) return;
          const EF = tF(yF + (HF ? 1 - FF : FF) * (UF - yF));
          EF !== LF && (nF.current || (nF.current = !0, null === vF || void 0 === vF || vF()), pF(EF))
        },
        endDrag: () => {
          nF.current && (nF.current = !1, null === wF || void 0 === wF || wF())
        }
      }), (0, eF.jsx)("div", {
        ref: qF,
        style: {
          display: "contents"
        },
        ...GF.e,
        children: (0, eF.jsx)(VF.e, {
          ref: kF,
          value: LF,
          min: yF,
          max: UF,
          step: ZF,
          onChange: (FF, LF) => {
            if ("keydown" !== LF.type) {
              if ("mousemove" === LF.type && 0 === LF.buttons) return void kF.current.handleEnd();
              if (kF.current.state.limit <= 0) return
            }
            pF(tF(FF))
          },
          orientation: uF,
          reverse: HF,
          tooltip: rF,
          labels: AF,
          handleLabel: CF,
          format: bF,
          onChangeStart: () => {
            null === vF || void 0 === vF || vF(), null === NF || void 0 === NF || NF(!0)
          },
          onChangeComplete: () => {
            PF.current()
          }
        })
      })
    }
    async function aF() {
      const FF = AF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== NF.b.get("gameState") || (0, rF.p)() ? "confirm" : "cancel"
      });
      !0 === await FF.getResult() && (0, CF.reloadBloxd)()
    }

    function RF(FF) {
      let {
        label: LF,
        options: yF,
        value: EF,
        onChange: VF,
        circleInfoText: UF,
        note: uF
      } = FF;
      return (0, eF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, eF.jsxs)("div", {
          className: "SliderText",
          children: [LF, UF && (0, eF.jsx)(ZF.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: UF
          })]
        }), (0, eF.jsx)(pF.b, {
          ariaLabel: LF,
          options: yF,
          value: EF,
          onChange: VF
        }), uF && (0, eF.jsx)("div", {
          className: "SettingNote",
          children: uF
        })]
      })
    }
  },
  10345: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => dF
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(7857),
      ZF = yF(419),
      pF = yF(439),
      uF = yF(2045),
      HF = yF(1945),
      NF = yF(2001),
      rF = yF(1936),
      AF = yF(1803),
      CF = yF(2134),
      JF = yF(4887),
      GF = yF(5591),
      eF = yF(7023),
      bF = yF(1374),
      vF = yF(1984),
      QF = yF(104),
      MF = yF(1469);
    const wF = yF.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var aF = yF(1302),
      RF = yF.n(aF),
      qF = yF(1824),
      gF = yF(1789),
      fF = yF(7848),
      tF = yF(1343);
    const XF = (0, EF.lazy)((() => Promise.all([yF.e(151), yF.e(104), yF.e(197), yF.e(198), yF.e(158), yF.e(709)]).then((() => yF(10268))).then((FF => ({
      default: FF.ShaderPackPublishForm
    })))));

    function kF(FF) {
      let {
        details: LF,
        owner: yF,
        onChanged: VF
      } = FF;
      const {
        t: ZF
      } = (0, MF.H)(), pF = (0, NF.useNavigatePreserveSearch)(), {
        userContext: uF
      } = (0, bF.e)(), [AF, CF] = (0, EF.useState)(!1), [JF, GF] = (0, EF.useState)(null), [eF, QF] = (0, EF.useState)(!1), {
        packId: wF,
        name: aF,
        description: kF,
        live: PF
      } = LF;
      async function nF(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF;
        CF(!0), GF(null);
        try {
          await FF(), LF()
        } catch (yF) {
          console.error("Failed to change a shader pack", yF), GF((0, fF.B)(yF, ZF, "shaderPackListing:ownerActionFailed"))
        } finally {
          CF(!1)
        }
      }
      const IF = (0, fF.u)(uF);
      return (0, tF.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, tF.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: ZF("general:manage")
        }), (0, fF.$)(yF, !(null === PF || void 0 === PF || !PF.renderId), Date.now(), ZF).map((FF => (0, tF.jsxs)("div", {
          className: RF()("ShaderPackOwnerNotice", {
            Warning: "warning" === FF.tone
          }),
          children: [(0, tF.jsx)(qF.b, {
            name: "warning" === FF.tone ? "triangle-exclamation" : "circle-info"
          }), (0, tF.jsxs)("div", {
            children: [FF.text, FF.detail && (0, tF.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: FF.detail
            })]
          })]
        }, FF.text))), LF.ban && (0, tF.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, tF.jsx)(qF.b, {
            name: "ban"
          }), (0, tF.jsxs)("div", {
            children: ["Banned by ", LF.ban.byName, " on ", new Date(LF.ban.at).toLocaleString()]
          })]
        }), JF && (0, tF.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: JF
        }), (0, tF.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, tF.jsxs)(rF.R, {
            disabled: AF,
            onClick: () => {
              !async function() {
                const FF = await gF.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: aF,
                  maxLength: UF.I,
                  submitText: "general:save",
                  validate: FF => FF.trim().length < UF.K ? ZF("shaderPackListing:nameTooShort", {
                    min: String(UF.K)
                  }) : null
                }).getResult();
                "notificationTornDown" !== FF && "submit" === (null === FF || void 0 === FF ? void 0 : FF.type) && FF.value.trim() !== aF && await nF((() => vF.b.updateShaderPack(uF, {
                  packId: wF,
                  name: FF.value.trim()
                })))
              }()
            },
            children: [(0, tF.jsx)(qF.b, {
              name: "pen"
            }), " ", ZF("shaderPackListing:rename")]
          }), (0, tF.jsxs)(rF.R, {
            disabled: AF,
            onClick: () => {
              !async function() {
                const FF = await gF.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: kF,
                  maxLength: UF.v,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== FF && "submit" === (null === FF || void 0 === FF ? void 0 : FF.type) && FF.value.trim() !== kF && await nF((() => vF.b.updateShaderPack(uF, {
                  packId: wF,
                  description: FF.value.trim()
                })))
              }()
            },
            children: [(0, tF.jsx)(qF.b, {
              name: "file-lines"
            }), " ", ZF("shaderPackListing:editDescription")]
          }), (0, tF.jsxs)(rF.R, {
            disabled: AF || yF.isBanned && !yF.listed,
            onClick: () => {
              nF((() => vF.b.updateShaderPack(uF, {
                packId: wF,
                listed: !yF.listed
              })))
            },
            children: [(0, tF.jsx)(qF.b, {
              name: yF.listed ? "eye-slash" : "eye"
            }), " ", ZF(yF.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !yF.isBanned && (0, tF.jsxs)(rF.d, {
            disabled: AF,
            onClick: () => {
              QF(!eF)
            },
            children: [(0, tF.jsx)(qF.b, {
              name: "upload"
            }), " ", ZF("shaderPackListing:uploadVersion")]
          }), (0, tF.jsxs)(rF.M, {
            disabled: AF || yF.isBanned,
            onClick: () => {
              !async function() {
                !0 === await gF.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await nF((() => vF.b.deleteShaderPack(uF, wF)), (() => {
                  pF(`${fF._}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, tF.jsx)(qF.b, {
              name: "trash-can"
            }), " ", ZF("general:delete")]
          }), IF && (0, tF.jsxs)(rF.M, {
            disabled: AF,
            onClick: () => {
              nF((() => vF.b.setShaderPackBanned(uF, wF, !yF.isBanned)))
            },
            children: [(0, tF.jsx)(qF.b, {
              name: yF.isBanned ? "circle-check" : "ban"
            }), " ", yF.isBanned ? "Unban" : "Ban"]
          })]
        }), eF && (0, tF.jsx)(EF.Suspense, {
          fallback: (0, tF.jsx)(HF.c, {}),
          children: (0, tF.jsx)(XF, {
            existing: {
              packId: wF,
              name: aF,
              description: kF
            },
            onPublished: () => {
              QF(!1), VF()
            }
          })
        })]
      })
    }
    var PF = yF(87),
      nF = yF(2589),
      IF = yF(1563),
      DF = yF(10357),
      WF = yF(1484),
      KF = yF(10245),
      cF = yF(10241),
      mF = yF(10259),
      hF = yF(1546);

    function zF(FF) {
      let {
        item: LF
      } = FF;
      const {
        t: yF
      } = (0, MF.H)(), [VF] = (0, KF.e)(), [ZF, pF] = (0, EF.useState)(VF), [uF, HF] = (0, EF.useState)(!1), [NF, rF] = (0, EF.useState)(!1), {
        s3Url: AF
      } = WF.clientSideServerUrls, {
        width: CF,
        height: JF
      } = UF.z.large, GF = (0, UF.D)(AF, LF, ZF, "large"), {
        renderVersion: eF
      } = LF;
      return (0, tF.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, tF.jsx)(mF.e, {
          selected: ZF,
          onSelect: FF => {
            pF(FF), HF(!1)
          },
          imageUrl: FF => (0, UF.D)(AF, LF, FF, "thumb")
        }), (0, tF.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!uF && (0, tF.jsxs)(hF.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === eF ? void 0 : yF("shaderPackListing:fullSize"),
            disabled: null === eF,
            onClick: () => {
              rF(!0)
            },
            children: [(0, tF.jsx)("img", {
              src: GF,
              width: CF,
              height: JF,
              alt: yF(fF.kb[ZF]),
              draggable: !1
            }), (0, tF.jsx)(cF.b, {
              item: LF
            })]
          }), !uF && null !== eF && (0, tF.jsxs)(SF, {
            side: "Right",
            onClick: () => {
              HF(!0)
            },
            children: [(0, tF.jsx)(qF.b, {
              name: "arrows-left-right"
            }), " ", yF("shaderPackListing:compare")]
          }), uF && null !== eF && (0, tF.jsx)(sF, {
            item: LF,
            packUrl: GF,
            baselineUrl: (0, UF.u)(AF, eF, ZF, "large")
          }), uF && (0, tF.jsx)(SF, {
            side: "Left",
            onClick: () => {
              HF(!1)
            },
            children: yF("shaderPackListing:withPack")
          }), uF && (0, tF.jsx)(SF, {
            side: "Right",
            onClick: () => {
              HF(!1)
            },
            children: yF("shaderPackListing:withoutPack")
          })]
        }), NF && (0, tF.jsx)(BF, {
          fullUrl: (0, UF.D)(AF, LF, ZF, "full"),
          largeUrl: GF,
          alt: yF(fF.kb[ZF]),
          onClose: () => {
            rF(!1)
          }
        })]
      })
    }

    function BF(FF) {
      let {
        fullUrl: LF,
        largeUrl: yF,
        alt: VF,
        onClose: UF
      } = FF;
      const ZF = (0, EF.useRef)(null);
      return (0, IF.p)("popup", ZF, UF), (0, EF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), UF())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), [UF]), (0, PF.createPortal)((0, tF.jsxs)("div", {
        ref: ZF,
        className: "ShaderPackFullSize",
        onClick: UF,
        children: [(0, tF.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: LF,
          alt: VF,
          draggable: !1,
          style: {
            backgroundImage: `url(${yF})`
          }
        }), (0, tF.jsx)(rF.h, {
          className: "ShaderPackFullSizeClose",
          onClick: UF
        })]
      }), document.body)
    }
    const oF = 5;

    function sF(FF) {
      let {
        item: LF,
        packUrl: yF,
        baselineUrl: VF
      } = FF;
      const {
        t: ZF
      } = (0, MF.H)(), [pF, uF] = (0, EF.useState)(50), HF = (0, EF.useRef)(!1), NF = (0, EF.useRef)(null), {
        width: rF,
        height: AF
      } = UF.z.large;

      function CF(FF) {
        uF((LF => (0, nF.e)(LF + FF, 0, 100)))
      }

      function JF(FF) {
        const LF = FF.currentTarget.getBoundingClientRect();
        uF((0, nF.e)((FF.clientX - LF.left) / LF.width * 100, 0, 100))
      }
      return (0, DF.e)(NF, {
        adjust: FF => {
          CF(FF * oF)
        },
        setFraction: FF => {
          uF(100 * FF)
        },
        endDrag: () => {}
      }), (0, tF.jsxs)(hF.d, {
        level: 3,
        surface: "raised",
        ref: NF,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": ZF("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(pF),
        style: {
          "--split": `${pF}%`
        },
        onKeyDown: function(FF) {
          const LF = "ArrowLeft" === FF.key ? -oF : "ArrowRight" === FF.key ? oF : 0;
          0 !== LF && (FF.preventDefault(), CF(LF))
        },
        onPointerDown: FF => {
          HF.current = !0, FF.currentTarget.setPointerCapture(FF.pointerId), JF(FF)
        },
        onPointerMove: FF => {
          HF.current && JF(FF)
        },
        onPointerUp: () => {
          HF.current = !1
        },
        onPointerCancel: () => {
          HF.current = !1
        },
        children: [(0, tF.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: VF,
          width: rF,
          height: AF,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${yF})`
          }
        }), (0, tF.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, tF.jsx)("img", {
          className: "ShaderPackComparePack",
          src: yF,
          width: rF,
          height: AF,
          alt: "",
          draggable: !1
        }), (0, tF.jsx)(cF.b, {
          item: LF,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function SF(FF) {
      let {
        side: LF,
        onClick: yF,
        children: EF
      } = FF;
      return (0, tF.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${LF}`,
        onClick: yF,
        children: (0, tF.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: EF
        })
      })
    }
    var lF = yF(10365),
      OF = yF(965),
      jF = yF(1008),
      YF = yF(10338);
    const xF = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function TF(FF) {
      const {
        userContext: LF
      } = (0, bF.e)(), [VF, UF] = (0, EF.useState)(null), [ZF, pF] = (0, EF.useState)(!1), [uF, HF] = (0, EF.useState)(!1), [NF, rF] = (0, EF.useState)(null), AF = null === FF || void 0 === FF ? void 0 : FF.packId, CF = null === FF || void 0 === FF ? void 0 : FF.sourceHash;
      return (0, EF.useEffect)((() => {
        if (pF(!1), rF(null), void 0 === AF) return;
        let FF = !1;
        return Promise.all([(0, QF.hasUsableWebGpuAdapter)(), (0, YF.h)()]).then((LF => {
          let [yF, EF] = LF;
          var VF;
          FF || (UF(yF), pF((null === EF || void 0 === EF || null === (VF = EF.listing) || void 0 === VF ? void 0 : VF.packId) === AF && EF.listing.sourceHash === CF))
        })).catch((LF => {
          console.error("Failed to check whether this shader pack can be used", LF), FF || UF(!1)
        })), () => {
          FF = !0
        }
      }), [AF, CF]), {
        webGpuUsable: VF,
        inUse: ZF,
        busy: uF,
        errorKey: NF,
        use: () => {
          null !== FF && async function(FF) {
            HF(!0), rF(null);
            try {
              const {
                installListedShaderPack: EF
              } = await Promise.all([yF.e(104), yF.e(197), yF.e(198), yF.e(160)]).then((() => yF(43999))), VF = await EF({
                packId: FF.packId,
                sourceHash: FF.sourceHash,
                name: FF.name,
                ownerName: FF.ownerName,
                description: FF.description
              });
              if ("failed" === VF.kind) return void rF(xF[VF.reason]);
              pF(!0), vF.b.recordShaderPackDownload(LF, FF.packId).catch((FF => {
                console.error("Failed to count a shader pack's download", FF)
              })), (0, lF.l)()
            } catch (EF) {
              console.error("Failed to use the shader pack", EF), rF("shaderPack:unexpectedError")
            } finally {
              HF(!1)
            }
          }(FF)
        }
      }
    }

    function iF(FF) {
      let {
        packUse: LF
      } = FF;
      const {
        t: yF
      } = (0, MF.H)(), {
        webGpuUsable: EF,
        inUse: VF,
        busy: UF,
        errorKey: ZF,
        use: pF
      } = LF, uF = (0, jF.e)(), HF = VF && !uF;
      return (0, tF.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, tF.jsxs)(rF.i, {
          disabled: !0 !== EF || VF || uF,
          loading: UF,
          onClick: pF,
          children: [(0, tF.jsx)(qF.b, {
            name: HF ? "check" : "download"
          }), " ", yF(HF ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), uF && (0, tF.jsx)("div", {
          className: "ShaderPackUseNote",
          children: yF("shaderPack:pausedOnIos")
        }), !uF && !1 === EF && (0, tF.jsx)("div", {
          className: "ShaderPackUseNote",
          children: yF((0, OF.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), ZF && (0, tF.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: yF(ZF)
        })]
      })
    }

    function dF() {
      var FF;
      const {
        t: LF
      } = (0, MF.H)(), yF = (0, NF.useNavigatePreserveSearch)(), {
        packId: UF
      } = (0, VF.s)(), {
        userContext: ZF,
        isUserContextUpdating: pF
      } = (0, bF.e)(), [AF, JF] = (0, EF.useState)(null), [GF, QF] = (0, EF.useState)(null), [wF, aF] = (0, EF.useState)(0), RF = (0, EF.useRef)(0);

      function qF() {
        var FF;
        null !== (FF = (0, NF.getPreviousLocation)()) && void 0 !== FF && FF.startsWith(fF._) ? yF(-1) : yF(fF._)
      }(0, eF.b)(qF), (0, KF.b)(), (0, EF.useEffect)((() => {
        if (pF || void 0 === UF) return;
        const FF = ++RF.current;
        QF(null), vF.b.getShaderPack(ZF, UF).then((LF => {
          RF.current === FF && JF(LF)
        })).catch((LF => {
          RF.current === FF && (console.error("Failed to get the shader pack", LF), JF(null), QF({
            error: LF
          }))
        }))
      }), [UF, ZF, pF, wF]);
      const gF = () => {
          aF((FF => FF + 1))
        },
        XF = (null === AF || void 0 === AF ? void 0 : AF.packId) === UF ? AF : null,
        PF = (0, KF.f)(),
        nF = TF(null !== (FF = null === XF || void 0 === XF ? void 0 : XF.live) && void 0 !== FF ? FF : null),
        IF = null !== XF && void 0 !== XF && XF.live ? (0, tF.jsx)(FL, {
          item: XF.live,
          favourites: PF,
          packUse: nF
        }) : null;
      return (0, tF.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== XF && (0, tF.jsx)(CF.c, {
          meta: (0, uF.Z)(XF.name)
        }), (0, tF.jsx)(rF.c, {
          onClick: qF,
          children: LF("shaderPackListing:backToPacks")
        }), null === XF && null === GF && (0, tF.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, tF.jsx)(HF.c, {})
        }), null !== GF && (0, tF.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, fF.B)(GF.error, LF, "shaderPackListing:loadPackFailed"), (0, tF.jsx)(rF.d, {
            onClick: gF,
            children: LF("general:tryAgain")
          })]
        }), null !== XF && null === GF && (0, tF.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, tF.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, tF.jsx)("h1", {
              className: "FullyFancyText",
              children: XF.name
            }), IF]
          }), XF.live && (0, tF.jsx)(zF, {
            item: XF.live
          }), XF.live && (0, tF.jsx)(LL, {
            item: XF.live,
            ownerPreview: XF.ownerPreview,
            bloxdhubSlug: XF.bloxdhubSlug,
            actions: IF
          }), XF.owner && (0, tF.jsx)(kF, {
            details: XF,
            owner: XF.owner,
            onChanged: gF
          })]
        })]
      })
    }

    function FL(FF) {
      let {
        item: LF,
        favourites: yF,
        packUse: EF
      } = FF;
      const VF = yF.isFavourite(LF.packId);
      return (0, tF.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [QF.featureFlags.settings.canUseShaderPacks && (0, tF.jsx)(iF, {
          packUse: EF
        }), (0, tF.jsx)(rF.q, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            yF.toggle(LF.packId)
          },
          isLiked: !0 === VF,
          isLoading: null === VF
        })]
      })
    }

    function LL(FF) {
      let {
        item: LF,
        ownerPreview: yF,
        bloxdhubSlug: EF,
        actions: VF
      } = FF;
      const {
        t: pF
      } = (0, MF.H)(), uF = (0, GF.o)(), HF = null === EF ? null : (0, UF.f)(EF);
      return (0, tF.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [LF.description && (0, tF.jsx)("p", {
          className: "ShaderPackDescription",
          children: LF.description
        }), (0, tF.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== yF || null !== HF) && (0, tF.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== yF ? (0, tF.jsxs)(tF.Fragment, {
              children: [(0, tF.jsx)(JF.i, {
                playerSocialPreview: yF,
                showLocation: !1,
                linkToProfile: !0
              }), null !== HF && (0, tF.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: HF,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, tF.jsx)("img", {
                  src: wF,
                  alt: UF.e
                })
              })]
            }) : (0, tF.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: HF,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [UF.e, (0, tF.jsx)("img", {
                src: wF,
                alt: ""
              })]
            })
          }), fF.E.filter((FF => LF.features.includes(FF))).map((FF => (0, tF.jsx)(NF.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, fF.M)(FF),
            children: pF(fF.Q[FF])
          }, FF)))]
        }), VF, (0, tF.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, tF.jsxs)("div", {
            children: [(0, tF.jsx)("dt", {
              children: pF("shaderPackListing:downloads")
            }), (0, tF.jsx)("dd", {
              children: (0, ZF.C)(LF.downloads)
            })]
          }), (0, tF.jsx)(yL, {
            label: pF("shaderPackListing:updated"),
            time: LF.listedUpdatedAt,
            now: uF
          }), (0, tF.jsx)(yL, {
            label: pF("shaderPackListing:created"),
            time: LF.publishedAt,
            now: uF
          }), null !== LF.gpuCost && (0, tF.jsxs)("div", {
            children: [(0, tF.jsx)("dt", {
              children: pF("shaderPackListing:lag")
            }), (0, tF.jsx)("dd", {
              children: pF("shaderPackListing:lagPercent", {
                percent: String((0, fF.Y)(LF.gpuCost))
              })
            })]
          }), (0, tF.jsxs)("div", {
            children: [(0, tF.jsx)("dt", {
              children: pF("shaderPackListing:size")
            }), (0, tF.jsx)("dd", {
              children: pF("shaderPackListing:sizeValue", {
                kilobytes: String((0, fF.U)(LF.sourceBytes))
              })
            })]
          }), (0, tF.jsxs)("div", {
            children: [(0, tF.jsx)("dt", {
              children: pF("shaderPackListing:files")
            }), (0, tF.jsx)("dd", {
              children: LF.fileCount
            })]
          })]
        })]
      })
    }

    function yL(FF) {
      let {
        label: LF,
        time: yF,
        now: EF
      } = FF;
      const {
        t: VF,
        selectedLanguage: UF
      } = (0, MF.H)(), ZF = new Date(yF);
      let uF = ZF.toLocaleDateString();
      if (EF - yF <= 30 * pF.e) {
        const FF = (0, MF.q)(UF.code, "shaderPackListing:timeAgo");
        uF = VF("shaderPackListing:timeAgo", {
          time: (0, pF.T)(FF, yF, EF)
        })
      }
      return (0, tF.jsx)(AF.e, {
        tooltipInner: ZF.toLocaleString(),
        children: (0, tF.jsxs)("div", {
          children: [(0, tF.jsx)("dt", {
            children: LF
          }), (0, tF.jsx)("dd", {
            children: uF
          })]
        })
      })
    }
  },
  10241: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(1343);

    function pF(FF) {
      let {
        item: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, UF.H)();
      return null === LF.renderId || LF.previewsOutdated ? (0, ZF.jsx)("div", {
        className: VF()("ShaderPackPreviewsNotice", yF),
        children: (0, ZF.jsx)("span", {
          children: EF(null === LF.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10259: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(7857),
      ZF = yF(1469),
      pF = yF(7848),
      uF = yF(1343);

    function HF(FF) {
      let {
        selected: LF,
        onSelect: yF,
        imageUrl: EF
      } = FF;
      const {
        t: HF
      } = (0, ZF.H)();
      return (0, uF.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: UF.L.map((FF => {
          const UF = EF(FF);
          return (0, uF.jsxs)("button", {
            type: "button",
            "aria-pressed": FF === LF,
            className: VF()("ShaderPackViewOption", {
              Selected: FF === LF
            }),
            onClick: () => {
              yF(FF)
            },
            children: [null !== UF && (0, uF.jsx)("img", {
              src: UF,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, uF.jsx)("span", {
              className: "SmallTextBold",
              children: HF(pF.kb[FF])
            })]
          }, FF)
        }))
      })
    }
  },
  10395: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      f: () => rF
    });
    var EF = yF(70);
    const VF = "data-tab-swipe-ignore",
      UF = {
        [VF]: ""
      },
      ZF = 60,
      pF = 2.5,
      uF = 700,
      HF = 24,
      NF = `input, textarea, select, [contenteditable], [${VF}]`;

    function rF(FF, LF, yF) {
      const VF = (0, EF.useRef)(yF);
      VF.current = yF, (0, EF.useEffect)((() => {
        const yF = FF.current;
        if (!LF || null === yF) return;
        let EF = null;
        const UF = FF => {
            EF = null;
            const LF = FF.touches[0];
            1 !== FF.touches.length || !(FF.target instanceof Element) || LF.clientX < HF || LF.clientX > window.innerWidth - HF || null !== FF.target.closest(NF) || (EF = {
              x: LF.clientX,
              y: LF.clientY,
              time: FF.timeStamp,
              target: FF.target
            })
          },
          rF = FF => {
            const LF = EF;
            if (EF = null, null === LF || FF.touches.length > 0 || FF.timeStamp - LF.time > uF) return;
            const UF = FF.changedTouches[0],
              HF = UF.clientX - LF.x,
              NF = UF.clientY - LF.y;
            Math.abs(HF) >= ZF && Math.abs(HF) >= pF * Math.abs(NF) && ! function(FF, LF) {
              for (let yF = FF; null !== yF && yF !== LF; yF = yF.parentElement)
                if (yF.scrollWidth > yF.clientWidth + 1) {
                  const FF = getComputedStyle(yF).overflowX;
                  if ("auto" === FF || "scroll" === FF) return !0
                } return !1
            }(LF.target, yF) && VF.current(HF < 0 ? 1 : -1)
          },
          AF = () => {
            EF = null
          };
        return yF.addEventListener("touchstart", UF, {
          passive: !0
        }), yF.addEventListener("touchend", rF, {
          passive: !0
        }), yF.addEventListener("touchcancel", AF, {
          passive: !0
        }), () => {
          yF.removeEventListener("touchstart", UF), yF.removeEventListener("touchend", rF), yF.removeEventListener("touchcancel", AF)
        }
      }), [FF, LF])
    }
  },
  10357: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => ZF
    });
    var EF = yF(70);
    const VF = new WeakMap,
      UF = FF => {
        var LF;
        const yF = FF.closest("[data-pad-slider]");
        return yF && null !== (LF = VF.get(yF)) && void 0 !== LF ? LF : null
      },
      ZF = (FF, LF) => {
        const yF = (0, EF.useRef)(LF);
        yF.current = LF, (0, EF.useEffect)((() => {
          if (FF.current) return ((FF, LF) => (VF.set(FF, LF), () => {
            VF.get(FF) === LF && VF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              yF.current.adjust(FF)
            },
            setFraction: FF => {
              yF.current.setFraction(FF)
            },
            endDrag: () => {
              yF.current.endDrag()
            }
          })
        }), [FF])
      }
  },
  10338: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      h: () => UF
    });
    var EF = yF(36);
    const VF = "shaderPack";
    async function UF() {
      var FF;
      let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (FF = await EF.f.getItem(VF, LF)) && void 0 !== FF ? FF : null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);