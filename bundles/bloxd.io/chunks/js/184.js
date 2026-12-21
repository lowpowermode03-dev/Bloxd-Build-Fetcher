export const id = 184;
export const ids = [184];
export const modules = {
  10156: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => PE,
      f: () => HE,
      j: () => oE,
      m: () => bE
    });
    var uE = XE(86),
      OE = XE(10162),
      pE = XE(6828),
      lE = XE(1865),
      UE = XE(5044),
      DE = XE(1392),
      qE = XE.n(DE),
      CE = XE(25),
      IE = XE(2200),
      cE = XE(1850),
      LE = XE(2391),
      ME = XE(10151),
      eE = XE(10185),
      AE = XE(1412);

    function PE(EE) {
      let {
        label: mE,
        onClick: XE,
        checked: uE,
        circleInfoText: OE,
        className: UE,
        disabled: DE,
        note: CE
      } = EE;
      return (0, AE.jsxs)("div", {
        "aria-disabled": DE || void 0,
        "data-pad-focusable": !0,
        className: qE()("SettingBox CheckboxContainer", {
          [UE]: UE,
          SettingBoxDisabled: DE
        }),
        onClick: () => {
          DE || XE(!uE)
        },
        children: [(0, AE.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, AE.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, AE.jsx)(pE.c, {
              className: "SettingsCheckbox",
              checked: uE,
              disabled: DE,
              onChange: () => {}
            })
          }), (0, AE.jsxs)("div", {
            className: "CheckboxText",
            children: [mE, OE && (0, AE.jsx)("span", {
              onClick: EE => EE.stopPropagation(),
              children: (0, AE.jsx)(lE.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: OE
              })
            })]
          })]
        }), CE && (0, AE.jsx)("div", {
          className: "SettingNote",
          children: CE
        })]
      })
    }

    function oE(EE) {
      let {
        name: mE,
        onChange: XE,
        min: OE,
        max: pE,
        step: UE,
        initValue: DE,
        circleInfoText: CE,
        format: IE,
        formatLabel: cE = IE,
        className: LE,
        padStep: ME,
        disabled: eE = !1,
        selectableMax: PE,
        cappedNote: oE,
        cappedNoteOnPush: JE = !1,
        note: TE,
        onChangeComplete: bE,
        labelAction: HE
      } = EE;
      const [hE, jE] = (0, uE.useState)(DE), zE = (0, uE.useRef)(DE), [QE, SE] = (0, uE.useState)(!1);
      (0, uE.useEffect)((() => {
        DE !== zE.current && SE(!1), zE.current = DE, jE(DE)
      }), [DE]), (0, uE.useEffect)((() => {
        SE(!1)
      }), [PE]);
      const iE = void 0 !== PE && PE < pE,
        sE = iE ? {
          "--slider-selectable": (PE - OE) / (pE - OE)
        } : void 0,
        RE = iE && oE && (!JE || QE) ? oE : TE,
        BE = (0, AE.jsxs)("div", {
          className: "SliderText",
          children: [`${mE}: ${cE?cE(hE):hE}`, CE && (0, AE.jsx)(lE.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: CE
          })]
        });
      return (0, AE.jsxs)("div", {
        className: qE()("SettingBox SettingsSliderDiv", {
          [LE]: LE,
          SettingBoxDisabled: eE,
          SliderCapped: iE
        }),
        style: sE,
        children: [void 0 === HE && BE, void 0 !== HE && (0, AE.jsxs)("div", {
          className: "SliderHeader",
          children: [BE, HE]
        }), (0, AE.jsx)("div", {
          className: "SliderDiv",
          children: (0, AE.jsx)(yE, {
            value: hE,
            min: OE,
            max: pE,
            step: UE,
            onChange: EE => {
              if (iE && EE > PE && SE(!0), iE && EE >= PE && hE === PE) return;
              const mE = iE ? Math.min(EE, PE) : EE;
              iE && mE < PE && SE(!1), zE.current = mE, jE(mE), XE(mE)
            },
            onChangeComplete: bE && (() => {
              bE(zE.current)
            }),
            format: IE,
            padStep: ME,
            disabled: eE
          })
        }), RE && (0, AE.jsx)("div", {
          className: "SettingNote",
          children: RE
        })]
      })
    }
    const JE = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function TE(EE) {
      var mE;
      return (null !== (mE = String(EE).split(".")[1]) && void 0 !== mE ? mE : "").length
    }

    function yE(EE) {
      let {
        value: mE,
        min: XE,
        max: pE,
        step: lE,
        onChange: UE,
        orientation: DE,
        reverse: qE,
        setIsChanging: CE,
        tooltip: IE,
        labels: cE,
        handleLabel: LE,
        format: PE,
        onChangeStart: oE,
        onChangeComplete: yE,
        padStep: bE,
        disabled: HE = !1
      } = EE;
      const hE = (0, uE.useRef)(null),
        jE = (0, uE.useRef)(null);
      (0, uE.useLayoutEffect)((() => {
        var EE, mE, XE;
        const uE = null !== (EE = null === (mE = hE.current) || void 0 === mE ? void 0 : mE.querySelector(".rangeslider")) && void 0 !== EE ? EE : null;
        null === uE || void 0 === uE || uE.setAttribute("data-pad-slider", ""), null === uE || void 0 === uE || uE.setAttribute("data-pad-focusable", ""), null === uE || void 0 === uE || null === (XE = uE.querySelector(".rangeslider__handle")) || void 0 === XE || XE.setAttribute("data-pad-slider-handle", ""), jE.current = uE
      }), []), (0, uE.useLayoutEffect)((() => {
        var EE, mE;
        HE ? null === (EE = jE.current) || void 0 === EE || EE.setAttribute("aria-disabled", "true") : null === (mE = jE.current) || void 0 === mE || mE.removeAttribute("aria-disabled")
      }), [HE]);
      const zE = Math.max(TE(lE), TE(XE)),
        QE = EE => {
          if (EE >= pE) return pE;
          if (EE <= XE) return XE;
          const mE = Number((Math.round((EE - XE) / lE) * lE + XE).toFixed(zE));
          return Math.min(pE, Math.max(XE, mE))
        },
        SE = (0, uE.useRef)(yE);
      SE.current = yE, (0, uE.useEffect)((() => {
        const EE = hE.current;
        if (!EE) return;
        const mE = EE => {
          var mE;
          JE.has(EE.key) && (null === (mE = SE.current) || void 0 === mE || mE.call(SE))
        };
        return EE.addEventListener("keyup", mE), () => {
          EE.removeEventListener("keyup", mE)
        }
      }), []);
      const iE = (0, uE.useRef)(null),
        sE = (0, uE.useRef)((() => {}));
      sE.current = () => {
        null === CE || void 0 === CE || CE(!1), null === yE || void 0 === yE || yE()
      }, (0, uE.useLayoutEffect)((() => {
        const EE = iE.current,
          mE = hE.current;
        let XE = !1;
        const uE = () => {
            EE.state.active && EE.handleEnd()
          },
          OE = EE => {
            XE = Array.from(EE.touches).some((EE => EE.target instanceof Node && mE.contains(EE.target))), "touchcancel" !== EE.type || XE || uE()
          },
          pE = () => {
            XE || document.hasFocus() || uE()
          },
          lE = EE => {
            XE || EE.buttons !== 1 << [0, 2, 1][EE.button] || uE()
          };
        return mE.addEventListener("touchstart", OE, !0), mE.addEventListener("touchend", OE, !0), mE.addEventListener("touchcancel", OE, !0), window.addEventListener("blur", pE), document.addEventListener("mousedown", lE, !0), () => {
          mE.removeEventListener("touchstart", OE, !0), mE.removeEventListener("touchend", OE, !0), mE.removeEventListener("touchcancel", OE, !0), window.removeEventListener("blur", pE), document.removeEventListener("mousedown", lE, !0), document.removeEventListener("mousemove", EE.handleDrag), document.removeEventListener("mouseup", EE.handleEnd), EE.state.active && sE.current()
        }
      }), []);
      const RE = (0, uE.useRef)(!1);
      return (0, ME.g)(jE, {
        adjust: EE => {
          if (HE) return;
          const uE = null !== bE && void 0 !== bE ? bE : Math.max(lE, Math.round((pE - XE) / 20 / lE) * lE),
            OE = QE(mE + EE * uE * (qE ? -1 : 1));
          OE !== mE && (null === oE || void 0 === oE || oE(), UE(OE), null === yE || void 0 === yE || yE())
        },
        setFraction: EE => {
          if (HE) return;
          const uE = QE(XE + (qE ? 1 - EE : EE) * (pE - XE));
          uE !== mE && (RE.current || (RE.current = !0, null === oE || void 0 === oE || oE()), UE(uE))
        },
        endDrag: () => {
          RE.current && (RE.current = !1, null === yE || void 0 === yE || yE())
        }
      }), (0, AE.jsx)("div", {
        ref: hE,
        style: {
          display: "contents"
        },
        ...eE.b,
        children: (0, AE.jsx)(OE.e, {
          ref: iE,
          value: mE,
          min: XE,
          max: pE,
          step: lE,
          onChange: (EE, mE) => {
            if ("keydown" !== mE.type) {
              if ("mousemove" === mE.type && 0 === mE.buttons) return void iE.current.handleEnd();
              if (iE.current.state.limit <= 0) return
            }
            UE(QE(EE))
          },
          orientation: DE,
          reverse: qE,
          tooltip: IE,
          labels: cE,
          handleLabel: LE,
          format: PE,
          onChangeStart: () => {
            null === oE || void 0 === oE || oE(), null === CE || void 0 === CE || CE(!0)
          },
          onChangeComplete: () => {
            sE.current()
          }
        })
      })
    }
    async function bE() {
      const EE = cE.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== CE.e.get("gameState") || (0, IE.v)() ? "confirm" : "cancel"
      });
      !0 === await EE.getResult() && (0, LE.reloadBloxd)()
    }

    function HE(EE) {
      let {
        label: mE,
        options: XE,
        value: uE,
        onChange: OE,
        circleInfoText: pE,
        note: DE
      } = EE;
      return (0, AE.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, AE.jsxs)("div", {
          className: "SliderText",
          children: [mE, pE && (0, AE.jsx)(lE.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: pE
          })]
        }), (0, AE.jsx)(UE.c, {
          ariaLabel: mE,
          options: XE,
          value: uE,
          onChange: OE
        }), DE && (0, AE.jsx)("div", {
          className: "SettingNote",
          children: DE
        })]
      })
    }
  },
  10138: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => tE
    });
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(7934),
      lE = XE(441),
      UE = XE(460),
      DE = XE(2078),
      qE = XE(2001),
      CE = XE(2050),
      IE = XE(1991),
      cE = XE(1865),
      LE = XE(2164),
      ME = XE(4915),
      eE = XE(5544),
      AE = XE(7050),
      PE = XE(1441),
      oE = XE(2032),
      JE = XE(129),
      TE = XE(1530);
    const yE = XE.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var bE = XE(1392),
      HE = XE.n(bE),
      hE = XE(1897),
      jE = XE(1850),
      zE = XE(7930),
      QE = XE(1412);
    const SE = (0, uE.lazy)((() => Promise.all([XE.e(150), XE.e(104), XE.e(185), XE.e(186), XE.e(157), XE.e(702)]).then((() => XE(10077))).then((EE => ({
      default: EE.ShaderPackPublishForm
    })))));

    function iE(EE) {
      let {
        details: mE,
        owner: XE,
        onChanged: OE
      } = EE;
      const {
        t: lE
      } = (0, TE.F)(), UE = (0, CE.useNavigatePreserveSearch)(), {
        userContext: DE
      } = (0, PE.d)(), [cE, LE] = (0, uE.useState)(!1), [ME, eE] = (0, uE.useState)(null), [AE, JE] = (0, uE.useState)(!1), {
        packId: yE,
        name: bE,
        description: iE,
        live: sE
      } = mE;
      async function RE(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
        LE(!0), eE(null);
        try {
          await EE(), mE()
        } catch (XE) {
          console.error("Failed to change a shader pack", XE), eE((0, zE.B)(XE, lE, "shaderPackListing:ownerActionFailed"))
        } finally {
          LE(!1)
        }
      }
      const BE = (0, zE.v)(DE);
      return (0, QE.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, QE.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: lE("general:manage")
        }), (0, zE.$)(XE, !(null === sE || void 0 === sE || !sE.renderId), Date.now(), lE).map((EE => (0, QE.jsxs)("div", {
          className: HE()("ShaderPackOwnerNotice", {
            Warning: "warning" === EE.tone
          }),
          children: [(0, QE.jsx)(hE.d, {
            name: "warning" === EE.tone ? "triangle-exclamation" : "circle-info"
          }), (0, QE.jsxs)("div", {
            children: [EE.text, EE.detail && (0, QE.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: EE.detail
            })]
          })]
        }, EE.text))), mE.ban && (0, QE.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, QE.jsx)(hE.d, {
            name: "ban"
          }), (0, QE.jsxs)("div", {
            children: ["Banned by ", mE.ban.byName, " on ", new Date(mE.ban.at).toLocaleString()]
          })]
        }), ME && (0, QE.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: ME
        }), (0, QE.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, QE.jsxs)(IE.V, {
            disabled: cE,
            onClick: () => {
              !async function() {
                const EE = await jE.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: bE,
                  maxLength: pE.z,
                  submitText: "general:save",
                  validate: EE => EE.trim().length < pE.B ? lE("shaderPackListing:nameTooShort", {
                    min: String(pE.B)
                  }) : null
                }).getResult();
                "notificationTornDown" !== EE && "submit" === (null === EE || void 0 === EE ? void 0 : EE.type) && EE.value.trim() !== bE && await RE((() => oE.b.updateShaderPack(DE, {
                  packId: yE,
                  name: EE.value.trim()
                })))
              }()
            },
            children: [(0, QE.jsx)(hE.d, {
              name: "pen"
            }), " ", lE("shaderPackListing:rename")]
          }), (0, QE.jsxs)(IE.V, {
            disabled: cE,
            onClick: () => {
              !async function() {
                const EE = await jE.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: iE,
                  maxLength: pE.n,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== EE && "submit" === (null === EE || void 0 === EE ? void 0 : EE.type) && EE.value.trim() !== iE && await RE((() => oE.b.updateShaderPack(DE, {
                  packId: yE,
                  description: EE.value.trim()
                })))
              }()
            },
            children: [(0, QE.jsx)(hE.d, {
              name: "file-lines"
            }), " ", lE("shaderPackListing:editDescription")]
          }), (0, QE.jsxs)(IE.V, {
            disabled: cE || XE.isBanned && !XE.listed,
            onClick: () => {
              RE((() => oE.b.updateShaderPack(DE, {
                packId: yE,
                listed: !XE.listed
              })))
            },
            children: [(0, QE.jsx)(hE.d, {
              name: XE.listed ? "eye-slash" : "eye"
            }), " ", lE(XE.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !XE.isBanned && (0, QE.jsxs)(IE.f, {
            disabled: cE,
            onClick: () => {
              JE(!AE)
            },
            children: [(0, QE.jsx)(hE.d, {
              name: "upload"
            }), " ", lE("shaderPackListing:uploadVersion")]
          }), (0, QE.jsxs)(IE.Q, {
            disabled: cE || XE.isBanned,
            onClick: () => {
              !async function() {
                !0 === await jE.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await RE((() => oE.b.deleteShaderPack(DE, yE)), (() => {
                  UE(`${zE.X}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, QE.jsx)(hE.d, {
              name: "trash-can"
            }), " ", lE("general:delete")]
          }), BE && (0, QE.jsxs)(IE.Q, {
            disabled: cE,
            onClick: () => {
              RE((() => oE.b.setShaderPackBanned(DE, yE, !XE.isBanned)))
            },
            children: [(0, QE.jsx)(hE.d, {
              name: XE.isBanned ? "circle-check" : "ban"
            }), " ", XE.isBanned ? "Unban" : "Ban"]
          })]
        }), AE && (0, QE.jsx)(uE.Suspense, {
          fallback: (0, QE.jsx)(qE.b, {}),
          children: (0, QE.jsx)(SE, {
            existing: {
              packId: yE,
              name: bE,
              description: iE
            },
            onPublished: () => {
              JE(!1), OE()
            }
          })
        })]
      })
    }
    var sE = XE(105),
      RE = XE(2595),
      BE = XE(1623),
      fE = XE(10151),
      KE = XE(1547),
      gE = XE(10056),
      WE = XE(10052),
      xE = XE(10072),
      NE = XE(1607);

    function FE(EE) {
      let {
        item: mE
      } = EE;
      const {
        t: XE
      } = (0, TE.F)(), [OE] = (0, gE.j)(), [lE, UE] = (0, uE.useState)(OE), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(!1), {
        s3Url: cE
      } = KE.clientSideServerUrls, {
        width: LE,
        height: ME
      } = pE.r.large, eE = (0, pE.u)(cE, mE, lE, "large"), {
        renderVersion: AE
      } = mE;
      return (0, QE.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, QE.jsx)(xE.e, {
          selected: lE,
          onSelect: EE => {
            UE(EE), qE(!1)
          },
          imageUrl: EE => (0, pE.u)(cE, mE, EE, "thumb")
        }), (0, QE.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!DE && (0, QE.jsxs)(NE.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === AE ? void 0 : XE("shaderPackListing:fullSize"),
            disabled: null === AE,
            onClick: () => {
              IE(!0)
            },
            children: [(0, QE.jsx)("img", {
              src: eE,
              width: LE,
              height: ME,
              alt: XE(zE.eb[lE]),
              draggable: !1
            }), (0, QE.jsx)(WE.c, {
              item: mE
            })]
          }), !DE && null !== AE && (0, QE.jsxs)(nE, {
            side: "Right",
            onClick: () => {
              qE(!0)
            },
            children: [(0, QE.jsx)(hE.d, {
              name: "arrows-left-right"
            }), " ", XE("shaderPackListing:compare")]
          }), DE && null !== AE && (0, QE.jsx)(vE, {
            item: mE,
            packUrl: eE,
            baselineUrl: (0, pE.l)(cE, AE, lE, "large")
          }), DE && (0, QE.jsx)(nE, {
            side: "Left",
            onClick: () => {
              qE(!1)
            },
            children: XE("shaderPackListing:withPack")
          }), DE && (0, QE.jsx)(nE, {
            side: "Right",
            onClick: () => {
              qE(!1)
            },
            children: XE("shaderPackListing:withoutPack")
          })]
        }), CE && (0, QE.jsx)(wE, {
          fullUrl: (0, pE.u)(cE, mE, lE, "full"),
          largeUrl: eE,
          alt: XE(zE.eb[lE]),
          onClose: () => {
            IE(!1)
          }
        })]
      })
    }

    function wE(EE) {
      let {
        fullUrl: mE,
        largeUrl: XE,
        alt: OE,
        onClose: pE
      } = EE;
      const lE = (0, uE.useRef)(null);
      return (0, BE.q)("popup", lE, pE), (0, uE.useEffect)((() => {
        function EE(EE) {
          "Escape" === EE.key && (EE.stopPropagation(), pE())
        }
        return window.addEventListener("keydown", EE, !0), () => {
          window.removeEventListener("keydown", EE, !0)
        }
      }), [pE]), (0, sE.createPortal)((0, QE.jsxs)("div", {
        ref: lE,
        className: "ShaderPackFullSize",
        onClick: pE,
        children: [(0, QE.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: mE,
          alt: OE,
          draggable: !1,
          style: {
            backgroundImage: `url(${XE})`
          }
        }), (0, QE.jsx)(IE.l, {
          className: "ShaderPackFullSizeClose",
          onClick: pE
        })]
      }), document.body)
    }
    const GE = 5;

    function vE(EE) {
      let {
        item: mE,
        packUrl: XE,
        baselineUrl: OE
      } = EE;
      const {
        t: lE
      } = (0, TE.F)(), [UE, DE] = (0, uE.useState)(50), qE = (0, uE.useRef)(!1), CE = (0, uE.useRef)(null), {
        width: IE,
        height: cE
      } = pE.r.large;

      function LE(EE) {
        DE((mE => (0, RE.e)(mE + EE, 0, 100)))
      }

      function ME(EE) {
        const mE = EE.currentTarget.getBoundingClientRect();
        DE((0, RE.e)((EE.clientX - mE.left) / mE.width * 100, 0, 100))
      }
      return (0, fE.g)(CE, {
        adjust: EE => {
          LE(EE * GE)
        },
        setFraction: EE => {
          DE(100 * EE)
        },
        endDrag: () => {}
      }), (0, QE.jsxs)(NE.e, {
        level: 3,
        surface: "raised",
        ref: CE,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": lE("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(UE),
        style: {
          "--split": `${UE}%`
        },
        onKeyDown: function(EE) {
          const mE = "ArrowLeft" === EE.key ? -GE : "ArrowRight" === EE.key ? GE : 0;
          0 !== mE && (EE.preventDefault(), LE(mE))
        },
        onPointerDown: EE => {
          qE.current = !0, EE.currentTarget.setPointerCapture(EE.pointerId), ME(EE)
        },
        onPointerMove: EE => {
          qE.current && ME(EE)
        },
        onPointerUp: () => {
          qE.current = !1
        },
        onPointerCancel: () => {
          qE.current = !1
        },
        children: [(0, QE.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: OE,
          width: IE,
          height: cE,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${XE})`
          }
        }), (0, QE.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, QE.jsx)("img", {
          className: "ShaderPackComparePack",
          src: XE,
          width: IE,
          height: cE,
          alt: "",
          draggable: !1
        }), (0, QE.jsx)(WE.c, {
          item: mE,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function nE(EE) {
      let {
        side: mE,
        onClick: XE,
        children: uE
      } = EE;
      return (0, QE.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${mE}`,
        onClick: XE,
        children: (0, QE.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: uE
        })
      })
    }
    var VE = XE(10156),
      YE = XE(1048),
      kE = XE(1118),
      rE = XE(5777);
    const ZE = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function dE(EE) {
      const {
        userContext: mE
      } = (0, PE.d)(), [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(null), cE = null === EE || void 0 === EE ? void 0 : EE.packId, LE = null === EE || void 0 === EE ? void 0 : EE.sourceHash;
      return (0, uE.useEffect)((() => {
        if (UE(!1), IE(null), void 0 === cE) return;
        let EE = !1;
        return Promise.all([(0, JE.hasUsableWebGpuAdapter)(), (0, rE.e)()]).then((mE => {
          let [XE, uE] = mE;
          var OE;
          EE || (pE(XE), UE((null === uE || void 0 === uE || null === (OE = uE.listing) || void 0 === OE ? void 0 : OE.packId) === cE && uE.listing.sourceHash === LE))
        })).catch((mE => {
          console.error("Failed to check whether this shader pack can be used", mE), EE || pE(!1)
        })), () => {
          EE = !0
        }
      }), [cE, LE]), {
        webGpuUsable: OE,
        inUse: lE,
        busy: DE,
        errorKey: CE,
        use: () => {
          null !== EE && async function(EE) {
            qE(!0), IE(null);
            try {
              const {
                installListedShaderPack: uE
              } = await Promise.all([XE.e(104), XE.e(185), XE.e(186), XE.e(192)]).then((() => XE(43482))), OE = await uE({
                packId: EE.packId,
                sourceHash: EE.sourceHash,
                name: EE.name,
                ownerName: EE.ownerName,
                description: EE.description
              });
              if ("failed" === OE.kind) return void IE(ZE[OE.reason]);
              UE(!0), oE.b.recordShaderPackDownload(mE, EE.packId).catch((EE => {
                console.error("Failed to count a shader pack's download", EE)
              })), (0, VE.m)()
            } catch (uE) {
              console.error("Failed to use the shader pack", uE), IE("shaderPack:unexpectedError")
            } finally {
              qE(!1)
            }
          }(EE)
        }
      }
    }

    function aE(EE) {
      let {
        packUse: mE
      } = EE;
      const {
        t: XE
      } = (0, TE.F)(), {
        webGpuUsable: uE,
        inUse: OE,
        busy: pE,
        errorKey: lE,
        use: UE
      } = mE, DE = (0, kE.d)(), qE = OE && !DE;
      return (0, QE.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, QE.jsxs)(IE.o, {
          disabled: !0 !== uE || OE || DE,
          loading: pE,
          onClick: UE,
          children: [(0, QE.jsx)(hE.d, {
            name: qE ? "check" : "download"
          }), " ", XE(qE ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), DE && (0, QE.jsx)("div", {
          className: "ShaderPackUseNote",
          children: XE("shaderPack:pausedOnIos")
        }), !DE && !1 === uE && (0, QE.jsx)("div", {
          className: "ShaderPackUseNote",
          children: XE((0, YE.j)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), lE && (0, QE.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: XE(lE)
        })]
      })
    }

    function tE() {
      var EE;
      const {
        t: mE
      } = (0, TE.F)(), XE = (0, CE.useNavigatePreserveSearch)(), {
        packId: pE
      } = (0, OE.E)(), {
        userContext: lE,
        isUserContextUpdating: UE
      } = (0, PE.d)(), [cE, ME] = (0, uE.useState)(null), [eE, JE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(0), HE = (0, uE.useRef)(0);

      function hE() {
        var EE;
        null !== (EE = (0, CE.getPreviousLocation)()) && void 0 !== EE && EE.startsWith(zE.X) ? XE(-1) : XE(zE.X)
      }(0, AE.d)(hE), (0, gE.e)(), (0, uE.useEffect)((() => {
        if (UE || void 0 === pE) return;
        const EE = ++HE.current;
        JE(null), oE.b.getShaderPack(lE, pE).then((mE => {
          HE.current === EE && ME(mE)
        })).catch((mE => {
          HE.current === EE && (console.error("Failed to get the shader pack", mE), ME(null), JE({
            error: mE
          }))
        }))
      }), [pE, lE, UE, yE]);
      const jE = () => {
          bE((EE => EE + 1))
        },
        SE = (null === cE || void 0 === cE ? void 0 : cE.packId) === pE ? cE : null,
        sE = (0, gE.m)(),
        RE = dE(null !== (EE = null === SE || void 0 === SE ? void 0 : SE.live) && void 0 !== EE ? EE : null),
        BE = null !== SE && void 0 !== SE && SE.live ? (0, QE.jsx)(Em, {
          item: SE.live,
          favourites: sE,
          packUse: RE
        }) : null;
      return (0, QE.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== SE && (0, QE.jsx)(LE.d, {
          meta: (0, DE.eb)(SE.name)
        }), (0, QE.jsx)(IE.d, {
          onClick: hE,
          children: mE("shaderPackListing:backToPacks")
        }), null === SE && null === eE && (0, QE.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, QE.jsx)(qE.b, {})
        }), null !== eE && (0, QE.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, zE.B)(eE.error, mE, "shaderPackListing:loadPackFailed"), (0, QE.jsx)(IE.f, {
            onClick: jE,
            children: mE("general:tryAgain")
          })]
        }), null !== SE && null === eE && (0, QE.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, QE.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, QE.jsx)("h1", {
              className: "FullyFancyText",
              children: SE.name
            }), BE]
          }), SE.live && (0, QE.jsx)(FE, {
            item: SE.live
          }), SE.live && (0, QE.jsx)(mm, {
            item: SE.live,
            ownerPreview: SE.ownerPreview,
            bloxdhubSlug: SE.bloxdhubSlug,
            actions: BE
          }), SE.owner && (0, QE.jsx)(iE, {
            details: SE,
            owner: SE.owner,
            onChanged: jE
          })]
        })]
      })
    }

    function Em(EE) {
      let {
        item: mE,
        favourites: XE,
        packUse: uE
      } = EE;
      const OE = XE.isFavourite(mE.packId);
      return (0, QE.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [JE.featureFlags.settings.canUseShaderPacks && (0, QE.jsx)(aE, {
          packUse: uE
        }), (0, QE.jsx)(IE.A, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            XE.toggle(mE.packId)
          },
          isLiked: !0 === OE,
          isLoading: null === OE
        })]
      })
    }

    function mm(EE) {
      let {
        item: mE,
        ownerPreview: XE,
        bloxdhubSlug: uE,
        actions: OE
      } = EE;
      const {
        t: UE
      } = (0, TE.F)(), DE = (0, eE.p)(), qE = null === uE ? null : (0, pE.e)(uE);
      return (0, QE.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [mE.description && (0, QE.jsx)("p", {
          className: "ShaderPackDescription",
          children: mE.description
        }), (0, QE.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== XE || null !== qE) && (0, QE.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== XE ? (0, QE.jsxs)(QE.Fragment, {
              children: [(0, QE.jsx)(ME.h, {
                playerSocialPreview: XE,
                showLocation: !1,
                linkToProfile: !0
              }), null !== qE && (0, QE.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: qE,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, QE.jsx)("img", {
                  src: yE,
                  alt: pE.c
                })
              })]
            }) : (0, QE.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: qE,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [pE.c, (0, QE.jsx)("img", {
                src: yE,
                alt: ""
              })]
            })
          }), zE.F.filter((EE => mE.features.includes(EE))).map((EE => (0, QE.jsx)(CE.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, zE.Q)(EE),
            children: UE(zE.T[EE])
          }, EE)))]
        }), OE, (0, QE.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, QE.jsxs)("div", {
            children: [(0, QE.jsx)("dt", {
              children: UE("shaderPackListing:downloads")
            }), (0, QE.jsx)("dd", {
              children: (0, lE.F)(mE.downloads)
            })]
          }), (0, QE.jsx)(Xm, {
            label: UE("shaderPackListing:updated"),
            time: mE.listedUpdatedAt,
            now: DE
          }), (0, QE.jsx)(Xm, {
            label: UE("shaderPackListing:created"),
            time: mE.publishedAt,
            now: DE
          }), null !== mE.gpuCost && (0, QE.jsxs)("div", {
            children: [(0, QE.jsx)("dt", {
              children: UE("shaderPackListing:lag")
            }), (0, QE.jsx)("dd", {
              children: UE("shaderPackListing:lagPercent", {
                percent: String((0, zE.W)(mE.gpuCost))
              })
            })]
          }), (0, QE.jsxs)("div", {
            children: [(0, QE.jsx)("dt", {
              children: UE("shaderPackListing:size")
            }), (0, QE.jsx)("dd", {
              children: UE("shaderPackListing:sizeValue", {
                kilobytes: String((0, zE.V)(mE.sourceBytes))
              })
            })]
          }), (0, QE.jsxs)("div", {
            children: [(0, QE.jsx)("dt", {
              children: UE("shaderPackListing:files")
            }), (0, QE.jsx)("dd", {
              children: mE.fileCount
            })]
          })]
        })]
      })
    }

    function Xm(EE) {
      let {
        label: mE,
        time: XE,
        now: uE
      } = EE;
      const {
        t: OE,
        selectedLanguage: pE
      } = (0, TE.F)(), lE = new Date(XE);
      let DE = lE.toLocaleDateString();
      if (uE - XE <= 30 * UE.f) {
        const EE = (0, TE.q)(pE.code, "shaderPackListing:timeAgo");
        DE = OE("shaderPackListing:timeAgo", {
          time: (0, UE.O)(EE, XE, uE)
        })
      }
      return (0, QE.jsx)(cE.g, {
        tooltipInner: lE.toLocaleString(),
        children: (0, QE.jsxs)("div", {
          children: [(0, QE.jsx)("dt", {
            children: mE
          }), (0, QE.jsx)("dd", {
            children: DE
          })]
        })
      })
    }
  },
  10052: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(1412);

    function UE(EE) {
      let {
        item: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, pE.F)();
      return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
        className: OE()("ShaderPackPreviewsNotice", XE),
        children: (0, lE.jsx)("span", {
          children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10072: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(7934),
      lE = XE(1530),
      UE = XE(7930),
      DE = XE(1412);

    function qE(EE) {
      let {
        selected: mE,
        onSelect: XE,
        imageUrl: uE
      } = EE;
      const {
        t: qE
      } = (0, lE.F)();
      return (0, DE.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: pE.E.map((EE => {
          const pE = uE(EE);
          return (0, DE.jsxs)("button", {
            type: "button",
            "aria-pressed": EE === mE,
            className: OE()("ShaderPackViewOption", {
              Selected: EE === mE
            }),
            onClick: () => {
              XE(EE)
            },
            children: [null !== pE && (0, DE.jsx)("img", {
              src: pE,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, DE.jsx)("span", {
              className: "SmallTextBold",
              children: qE(UE.eb[EE])
            })]
          }, EE)
        }))
      })
    }
  },
  10185: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      f: () => IE
    });
    var uE = XE(86);
    const OE = "data-tab-swipe-ignore",
      pE = {
        [OE]: ""
      },
      lE = 60,
      UE = 2.5,
      DE = 700,
      qE = 24,
      CE = `input, textarea, select, [contenteditable], [${OE}]`;

    function IE(EE, mE, XE) {
      const OE = (0, uE.useRef)(XE);
      OE.current = XE, (0, uE.useEffect)((() => {
        const XE = EE.current;
        if (!mE || null === XE) return;
        let uE = null;
        const pE = EE => {
            uE = null;
            const mE = EE.touches[0];
            1 !== EE.touches.length || !(EE.target instanceof Element) || mE.clientX < qE || mE.clientX > window.innerWidth - qE || null !== EE.target.closest(CE) || (uE = {
              x: mE.clientX,
              y: mE.clientY,
              time: EE.timeStamp,
              target: EE.target
            })
          },
          IE = EE => {
            const mE = uE;
            if (uE = null, null === mE || EE.touches.length > 0 || EE.timeStamp - mE.time > DE) return;
            const pE = EE.changedTouches[0],
              qE = pE.clientX - mE.x,
              CE = pE.clientY - mE.y;
            Math.abs(qE) >= lE && Math.abs(qE) >= UE * Math.abs(CE) && ! function(EE, mE) {
              for (let XE = EE; null !== XE && XE !== mE; XE = XE.parentElement)
                if (XE.scrollWidth > XE.clientWidth + 1) {
                  const EE = getComputedStyle(XE).overflowX;
                  if ("auto" === EE || "scroll" === EE) return !0
                } return !1
            }(mE.target, XE) && OE.current(qE < 0 ? 1 : -1)
          },
          cE = () => {
            uE = null
          };
        return XE.addEventListener("touchstart", pE, {
          passive: !0
        }), XE.addEventListener("touchend", IE, {
          passive: !0
        }), XE.addEventListener("touchcancel", cE, {
          passive: !0
        }), () => {
          XE.removeEventListener("touchstart", pE), XE.removeEventListener("touchend", IE), XE.removeEventListener("touchcancel", cE)
        }
      }), [EE, mE])
    }
  },
  10151: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      g: () => lE
    });
    var uE = XE(86);
    const OE = new WeakMap,
      pE = EE => {
        var mE;
        const XE = EE.closest("[data-pad-slider]");
        return XE && null !== (mE = OE.get(XE)) && void 0 !== mE ? mE : null
      },
      lE = (EE, mE) => {
        const XE = (0, uE.useRef)(mE);
        XE.current = mE, (0, uE.useEffect)((() => {
          if (EE.current) return ((EE, mE) => (OE.set(EE, mE), () => {
            OE.get(EE) === mE && OE.delete(EE)
          }))(EE.current, {
            adjust: EE => {
              XE.current.adjust(EE)
            },
            setFraction: EE => {
              XE.current.setFraction(EE)
            },
            endDrag: () => {
              XE.current.endDrag()
            }
          })
        }), [EE])
      }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);