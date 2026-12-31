export const id = 213;
export const ids = [213];
export const modules = {
  11293: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => bU,
      c: () => qU,
      f: () => CU,
      h: () => WU
    });
    var EU = aU(76),
      cU = aU(11302),
      XU = aU(7609),
      dU = aU(1906),
      HU = aU(5980),
      sU = aU(1423),
      hU = aU.n(sU),
      DU = aU(28),
      vU = aU(2231),
      AU = aU(1897),
      nU = aU(2485),
      MU = aU(11288),
      KU = aU(11328),
      VU = aU(1455);

    function bU(UU) {
      let {
        label: pU,
        onClick: aU,
        checked: EU,
        circleInfoText: cU,
        className: HU,
        disabled: sU,
        note: DU
      } = UU;
      return (0, VU.jsxs)("div", {
        "aria-disabled": sU || void 0,
        "data-pad-focusable": !0,
        className: hU()("SettingBox CheckboxContainer", {
          [HU]: HU,
          SettingBoxDisabled: sU
        }),
        onClick: () => {
          sU || aU(!EU)
        },
        children: [(0, VU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, VU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, VU.jsx)(XU.b, {
              className: "SettingsCheckbox",
              checked: EU,
              disabled: sU,
              onChange: () => {}
            })
          }), (0, VU.jsxs)("div", {
            className: "CheckboxText",
            children: [pU, cU && (0, VU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, VU.jsx)(dU.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: cU
              })
            })]
          })]
        }), DU && (0, VU.jsx)("div", {
          className: "SettingNote",
          children: DU
        })]
      })
    }

    function CU(UU) {
      let {
        name: pU,
        onChange: aU,
        min: cU,
        max: XU,
        step: HU,
        initValue: sU,
        circleInfoText: DU,
        format: vU,
        formatLabel: AU = vU,
        className: nU,
        padStep: MU,
        disabled: KU = !1,
        selectableMax: bU,
        cappedNote: CU,
        cappedNoteOnPush: rU = !1,
        note: TU,
        onChangeComplete: WU,
        labelAction: qU
      } = UU;
      const [lU, RU] = (0, EU.useState)(sU), FU = (0, EU.useRef)(sU), [PU, IU] = (0, EU.useState)(!1);
      (0, EU.useEffect)((() => {
        sU !== FU.current && IU(!1), FU.current = sU, RU(sU)
      }), [sU]), (0, EU.useEffect)((() => {
        IU(!1)
      }), [bU]);
      const ZU = void 0 !== bU && bU < XU,
        xU = ZU ? {
          "--slider-selectable": (bU - cU) / (XU - cU)
        } : void 0,
        zU = ZU && CU && (!rU || PU) ? CU : TU,
        BU = (0, VU.jsxs)("div", {
          className: "SliderText",
          children: [`${pU}: ${AU?AU(lU):lU}`, DU && (0, VU.jsx)(dU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: DU
          })]
        });
      return (0, VU.jsxs)("div", {
        className: hU()("SettingBox SettingsSliderDiv", {
          [nU]: nU,
          SettingBoxDisabled: KU,
          SliderCapped: ZU
        }),
        style: xU,
        children: [void 0 === qU && BU, void 0 !== qU && (0, VU.jsxs)("div", {
          className: "SliderHeader",
          children: [BU, qU]
        }), (0, VU.jsx)("div", {
          className: "SliderDiv",
          children: (0, VU.jsx)(fU, {
            value: lU,
            min: cU,
            max: XU,
            step: HU,
            onChange: UU => {
              if (ZU && UU > bU && IU(!0), ZU && UU >= bU && lU === bU) return;
              const pU = ZU ? Math.min(UU, bU) : UU;
              ZU && pU < bU && IU(!1), FU.current = pU, RU(pU), aU(pU)
            },
            onChangeComplete: WU && (() => {
              WU(FU.current)
            }),
            format: vU,
            padStep: MU,
            disabled: KU
          })
        }), zU && (0, VU.jsx)("div", {
          className: "SettingNote",
          children: zU
        })]
      })
    }
    const rU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function TU(UU) {
      var pU;
      return (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length
    }

    function fU(UU) {
      let {
        value: pU,
        min: aU,
        max: XU,
        step: dU,
        onChange: HU,
        orientation: sU,
        reverse: hU,
        setIsChanging: DU,
        tooltip: vU,
        labels: AU,
        handleLabel: nU,
        format: bU,
        onChangeStart: CU,
        onChangeComplete: fU,
        padStep: WU,
        disabled: qU = !1
      } = UU;
      const lU = (0, EU.useRef)(null),
        RU = (0, EU.useRef)(null);
      (0, EU.useLayoutEffect)((() => {
        var UU, pU, aU;
        const EU = null !== (UU = null === (pU = lU.current) || void 0 === pU ? void 0 : pU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === EU || void 0 === EU || EU.setAttribute("data-pad-slider", ""), null === EU || void 0 === EU || EU.setAttribute("data-pad-focusable", ""), null === EU || void 0 === EU || null === (aU = EU.querySelector(".rangeslider__handle")) || void 0 === aU || aU.setAttribute("data-pad-slider-handle", ""), RU.current = EU
      }), []), (0, EU.useLayoutEffect)((() => {
        var UU, pU;
        qU ? null === (UU = RU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (pU = RU.current) || void 0 === pU || pU.removeAttribute("aria-disabled")
      }), [qU]);
      const FU = Math.max(TU(dU), TU(aU)),
        PU = UU => {
          if (UU >= XU) return XU;
          if (UU <= aU) return aU;
          const pU = Number((Math.round((UU - aU) / dU) * dU + aU).toFixed(FU));
          return Math.min(XU, Math.max(aU, pU))
        },
        IU = (0, EU.useRef)(fU);
      IU.current = fU, (0, EU.useEffect)((() => {
        const UU = lU.current;
        if (!UU) return;
        const pU = UU => {
          var pU;
          rU.has(UU.key) && (null === (pU = IU.current) || void 0 === pU || pU.call(IU))
        };
        return UU.addEventListener("keyup", pU), () => {
          UU.removeEventListener("keyup", pU)
        }
      }), []);
      const ZU = (0, EU.useRef)(null),
        xU = (0, EU.useRef)((() => {}));
      xU.current = () => {
        null === DU || void 0 === DU || DU(!1), null === fU || void 0 === fU || fU()
      }, (0, EU.useLayoutEffect)((() => {
        const UU = ZU.current,
          pU = lU.current;
        let aU = !1;
        const EU = () => {
            UU.state.active && UU.handleEnd()
          },
          cU = UU => {
            aU = Array.from(UU.touches).some((UU => UU.target instanceof Node && pU.contains(UU.target))), "touchcancel" !== UU.type || aU || EU()
          },
          XU = () => {
            aU || document.hasFocus() || EU()
          },
          dU = UU => {
            aU || UU.buttons !== 1 << [0, 2, 1][UU.button] || EU()
          };
        return pU.addEventListener("touchstart", cU, !0), pU.addEventListener("touchend", cU, !0), pU.addEventListener("touchcancel", cU, !0), window.addEventListener("blur", XU), document.addEventListener("mousedown", dU, !0), () => {
          pU.removeEventListener("touchstart", cU, !0), pU.removeEventListener("touchend", cU, !0), pU.removeEventListener("touchcancel", cU, !0), window.removeEventListener("blur", XU), document.removeEventListener("mousedown", dU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && xU.current()
        }
      }), []);
      const zU = (0, EU.useRef)(!1);
      return (0, MU.f)(RU, {
        adjust: UU => {
          if (qU) return;
          const EU = null !== WU && void 0 !== WU ? WU : Math.max(dU, Math.round((XU - aU) / 20 / dU) * dU),
            cU = PU(pU + UU * EU * (hU ? -1 : 1));
          cU !== pU && (null === CU || void 0 === CU || CU(), HU(cU), null === fU || void 0 === fU || fU())
        },
        setFraction: UU => {
          if (qU) return;
          const EU = PU(aU + (hU ? 1 - UU : UU) * (XU - aU));
          EU !== pU && (zU.current || (zU.current = !0, null === CU || void 0 === CU || CU()), HU(EU))
        },
        endDrag: () => {
          zU.current && (zU.current = !1, null === fU || void 0 === fU || fU())
        }
      }), (0, VU.jsx)("div", {
        ref: lU,
        style: {
          display: "contents"
        },
        ...KU.e,
        children: (0, VU.jsx)(cU.b, {
          ref: ZU,
          value: pU,
          min: aU,
          max: XU,
          step: dU,
          onChange: (UU, pU) => {
            if ("keydown" !== pU.type) {
              if ("mousemove" === pU.type && 0 === pU.buttons) return void ZU.current.handleEnd();
              if (ZU.current.state.limit <= 0) return
            }
            HU(PU(UU))
          },
          orientation: sU,
          reverse: hU,
          tooltip: vU,
          labels: AU,
          handleLabel: nU,
          format: bU,
          onChangeStart: () => {
            null === CU || void 0 === CU || CU(), null === DU || void 0 === DU || DU(!0)
          },
          onChangeComplete: () => {
            xU.current()
          }
        })
      })
    }
    async function WU() {
      const UU = AU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== DU.e.get("gameState") || (0, vU.s)() ? "confirm" : "cancel"
      });
      !0 === await UU.getResult() && (0, nU.reloadBloxd)()
    }

    function qU(UU) {
      let {
        label: pU,
        options: aU,
        value: EU,
        onChange: cU,
        circleInfoText: XU,
        note: sU
      } = UU;
      return (0, VU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, VU.jsxs)("div", {
          className: "SliderText",
          children: [pU, XU && (0, VU.jsx)(dU.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: XU
          })]
        }), (0, VU.jsx)(HU.e, {
          ariaLabel: pU,
          options: aU,
          value: EU,
          onChange: cU
        }), sU && (0, VU.jsx)("div", {
          className: "SettingNote",
          children: sU
        })]
      })
    }
  },
  11278: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => ap
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8060),
      dU = aU(76),
      HU = aU(2082),
      sU = aU(11153),
      hU = aU(768),
      DU = aU(153),
      vU = aU(2105),
      AU = aU(2027),
      nU = aU(2071),
      MU = aU(2018),
      KU = aU(1906),
      VU = aU(2195),
      bU = aU(3450),
      CU = aU(4023),
      rU = aU(7844),
      TU = aU(1482),
      fU = aU(2056),
      WU = aU(106),
      qU = aU(1609);
    const lU = aU.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var RU = aU(1932),
      FU = aU(1897),
      PU = aU(8115),
      IU = aU(11149),
      ZU = aU(1455);
    const xU = (0, dU.lazy)((() => Promise.all([aU.e(156), aU.e(107), aU.e(204), aU.e(205), aU.e(163), aU.e(718)]).then((() => aU(11191))).then((UU => ({
      default: UU.ShaderPackPublishForm
    })))));

    function zU(UU) {
      let {
        details: pU,
        owner: aU,
        onChanged: EU
      } = UU;
      const {
        t: XU
      } = (0, qU.J)(), HU = (0, nU.useNavigatePreserveSearch)(), {
        userContext: hU
      } = (0, TU.d)(), [DU, vU] = (0, dU.useState)(!1), [KU, VU] = (0, dU.useState)(null), [bU, CU] = (0, dU.useState)(!1), {
        packId: rU,
        name: WU,
        description: lU,
        live: zU
      } = pU;
      async function BU(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU;
        vU(!0), VU(null);
        try {
          await UU(), pU()
        } catch (aU) {
          console.error("Failed to change a shader pack", aU), VU((0, IU.y)(aU, XU, "shaderPackListing:ownerActionFailed"))
        } finally {
          vU(!1)
        }
      }
      async function uU() {
        const UU = await FU.NotificationProvider.showInputPopup({
          title: "shaderPackListing:renameTitle",
          initialValue: WU,
          maxLength: sU.H,
          submitText: "general:save",
          validate: UU => UU.trim().length < sU.J ? XU("shaderPackListing:nameTooShort", {
            min: String(sU.J)
          }) : null
        }).getResult();
        "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== WU && await BU((() => fU.e.updateShaderPack(hU, {
          packId: rU,
          name: UU.value.trim()
        })))
      }
      async function YU() {
        const UU = await FU.NotificationProvider.showInputPopup({
          title: "shaderPackListing:editDescription",
          initialValue: lU,
          maxLength: sU.y,
          multiline: !0,
          allowEmptySubmit: !0,
          submitText: "general:save"
        }).getResult();
        "notificationTornDown" !== UU && "submit" === (null === UU || void 0 === UU ? void 0 : UU.type) && UU.value.trim() !== lU && await BU((() => fU.e.updateShaderPack(hU, {
          packId: rU,
          description: UU.value.trim()
        })))
      }
      async function NU() {
        !0 === await FU.NotificationProvider.showPromptPopup({
          title: "shaderPackListing:deleteTitle",
          subtitle: "shaderPackListing:deleteSubtitle",
          confirmText: "general:delete",
          cancelText: "general:cancel",
          tone: "destructive"
        }).getResult() && await BU((() => fU.e.deleteShaderPack(hU, rU)), (() => {
          HU(`${PU.e}?section=mine`, {
            replace: !0
          })
        }))
      }
      const LU = (0, IU.t)(hU);
      return (0, ZU.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, ZU.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: XU("general:manage")
        }), (0, IU.P)(aU, !(null === zU || void 0 === zU || !zU.renderId), Date.now(), XU).map((UU => (0, ZU.jsxs)("div", {
          className: cU()("ShaderPackOwnerNotice", {
            Warning: "warning" === UU.tone
          }),
          children: [(0, ZU.jsx)(RU.d, {
            name: "warning" === UU.tone ? "triangle-exclamation" : "circle-info"
          }), (0, ZU.jsxs)("div", {
            children: [UU.text, UU.detail && (0, ZU.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: UU.detail
            })]
          })]
        }, UU.text))), pU.ban && (0, ZU.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, ZU.jsx)(RU.d, {
            name: "ban"
          }), (0, ZU.jsxs)("div", {
            children: ["Banned by ", pU.ban.byName, " on ", new Date(pU.ban.at).toLocaleString()]
          })]
        }), KU && (0, ZU.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: KU
        }), (0, ZU.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, ZU.jsxs)(MU.V, {
            disabled: DU,
            onClick: () => {
              uU()
            },
            children: [(0, ZU.jsx)(RU.d, {
              name: "pen"
            }), " ", XU("shaderPackListing:rename")]
          }), (0, ZU.jsxs)(MU.V, {
            disabled: DU,
            onClick: () => {
              YU()
            },
            children: [(0, ZU.jsx)(RU.d, {
              name: "file-lines"
            }), " ", XU("shaderPackListing:editDescription")]
          }), (0, ZU.jsxs)(MU.V, {
            disabled: DU || aU.isBanned && !aU.listed,
            onClick: () => {
              BU((() => fU.e.updateShaderPack(hU, {
                packId: rU,
                listed: !aU.listed
              })))
            },
            children: [(0, ZU.jsx)(RU.d, {
              name: aU.listed ? "eye-slash" : "eye"
            }), " ", XU(aU.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !aU.isBanned && (0, ZU.jsxs)(MU.c, {
            disabled: DU,
            onClick: () => {
              CU(!bU)
            },
            children: [(0, ZU.jsx)(RU.d, {
              name: "upload"
            }), " ", XU("shaderPackListing:uploadVersion")]
          }), (0, ZU.jsxs)(MU.O, {
            disabled: DU || aU.isBanned,
            onClick: () => {
              NU()
            },
            children: [(0, ZU.jsx)(RU.d, {
              name: "trash-can"
            }), " ", XU("general:delete")]
          }), LU && (0, ZU.jsxs)(MU.O, {
            disabled: DU,
            onClick: () => {
              BU((() => fU.e.setShaderPackBanned(hU, rU, !aU.isBanned)))
            },
            children: [(0, ZU.jsx)(RU.d, {
              name: aU.isBanned ? "circle-check" : "ban"
            }), " ", aU.isBanned ? "Unban" : "Ban"]
          })]
        }), bU && (0, ZU.jsx)(dU.Suspense, {
          fallback: (0, ZU.jsx)(AU.c, {}),
          children: (0, ZU.jsx)(xU, {
            existing: {
              packId: rU,
              name: WU,
              description: lU
            },
            onPublished: () => {
              CU(!1), EU()
            }
          })
        })]
      })
    }
    var BU = aU(89),
      uU = aU(2708),
      YU = aU(1673),
      NU = aU(11288),
      LU = aU(1577),
      GU = aU(11164),
      SU = aU(11156),
      iU = aU(11175),
      jU = aU(1651),
      eU = aU(2016);

    function QU(UU) {
      let {
        item: pU
      } = UU;
      const {
        t: aU
      } = (0, qU.J)(), [EU] = (0, GU.i)(), [cU, XU] = (0, dU.useState)(EU), [HU, hU] = (0, dU.useState)(!1), [DU, vU] = (0, dU.useState)(!1), {
        s3Url: AU
      } = LU.clientSideServerUrls, {
        width: nU,
        height: MU
      } = sU.A.large, KU = (0, sU.C)(AU, pU, cU, "large"), {
        renderVersion: VU
      } = pU;
      return (0, ZU.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, ZU.jsx)(iU.b, {
          selected: cU,
          onSelect: UU => {
            XU(UU), hU(!1)
          },
          imageUrl: UU => (0, sU.C)(AU, pU, UU, "thumb")
        }), (0, ZU.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!HU && (0, ZU.jsxs)(jU.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === VU ? void 0 : aU("shaderPackListing:fullSize"),
            disabled: null === VU,
            onClick: () => {
              vU(!0)
            },
            children: [(0, ZU.jsx)("img", {
              src: KU,
              width: nU,
              height: MU,
              alt: aU(IU.Z[cU]),
              draggable: !1
            }), (0, ZU.jsx)(SU.d, {
              item: pU
            })]
          }), !HU && null !== VU && (0, ZU.jsxs)(kU, {
            side: "Right",
            onClick: () => {
              hU(!0)
            },
            children: [(0, ZU.jsx)(RU.d, {
              name: "arrows-left-right"
            }), " ", aU("shaderPackListing:compare")]
          }), HU && null !== VU && (0, ZU.jsx)(yU, {
            item: pU,
            packUrl: KU,
            baselineUrl: (0, sU.u)(AU, VU, cU, "large")
          }), HU && (0, ZU.jsx)(kU, {
            side: "Left",
            onClick: () => {
              hU(!1)
            },
            children: aU("shaderPackListing:withPack")
          }), HU && (0, ZU.jsx)(kU, {
            side: "Right",
            onClick: () => {
              hU(!1)
            },
            children: aU("shaderPackListing:withoutPack")
          })]
        }), DU && (0, ZU.jsx)(tU, {
          fullUrl: (0, sU.C)(AU, pU, cU, "full"),
          largeUrl: KU,
          alt: aU(IU.Z[cU]),
          onClose: () => {
            vU(!1)
          }
        })]
      })
    }

    function tU(UU) {
      let {
        fullUrl: pU,
        largeUrl: aU,
        alt: EU,
        onClose: cU
      } = UU;
      const XU = (0, dU.useRef)(null);
      return (0, YU.x)("popup", XU, cU), (0, dU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), cU())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), [cU]), (0, BU.createPortal)((0, ZU.jsxs)("div", {
        ref: XU,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: cU,
        children: [(0, ZU.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: pU,
          alt: EU,
          draggable: !1,
          style: {
            backgroundImage: `url(${aU})`
          }
        }), (0, ZU.jsx)(MU.f, {
          className: "ShaderPackFullSizeClose",
          onClick: cU
        })]
      }), (0, eU.d)())
    }
    const JU = 5;

    function yU(UU) {
      let {
        item: pU,
        packUrl: aU,
        baselineUrl: EU
      } = UU;
      const {
        t: cU
      } = (0, qU.J)(), [XU, HU] = (0, dU.useState)(50), hU = (0, dU.useRef)(!1), DU = (0, dU.useRef)(null), {
        width: vU,
        height: AU
      } = sU.A.large;

      function nU(UU) {
        HU((pU => (0, uU.e)(pU + UU, 0, 100)))
      }

      function MU(UU) {
        const pU = UU.currentTarget.getBoundingClientRect();
        HU((0, uU.e)((UU.clientX - pU.left) / pU.width * 100, 0, 100))
      }
      return (0, NU.f)(DU, {
        adjust: UU => {
          nU(UU * JU)
        },
        setFraction: UU => {
          HU(100 * UU)
        },
        endDrag: () => {}
      }), (0, ZU.jsxs)(jU.e, {
        level: 3,
        surface: "raised",
        ref: DU,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": cU("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(XU),
        style: {
          "--split": `${XU}%`
        },
        onKeyDown: function(UU) {
          const pU = "ArrowLeft" === UU.key ? -JU : "ArrowRight" === UU.key ? JU : 0;
          0 !== pU && (UU.preventDefault(), nU(pU))
        },
        onPointerDown: UU => {
          hU.current = !0, UU.currentTarget.setPointerCapture(UU.pointerId), MU(UU)
        },
        onPointerMove: UU => {
          hU.current && MU(UU)
        },
        onPointerUp: () => {
          hU.current = !1
        },
        onPointerCancel: () => {
          hU.current = !1
        },
        children: [(0, ZU.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: EU,
          width: vU,
          height: AU,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${aU})`
          }
        }), (0, ZU.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, ZU.jsx)("img", {
          className: "ShaderPackComparePack",
          src: aU,
          width: vU,
          height: AU,
          alt: "",
          draggable: !1
        }), (0, ZU.jsx)(SU.d, {
          item: pU,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function kU(UU) {
      let {
        side: pU,
        onClick: aU,
        children: EU
      } = UU;
      return (0, ZU.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${pU}`,
        onClick: aU,
        children: (0, ZU.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: EU
        })
      })
    }
    var oU = aU(11293),
      gU = aU(1041),
      mU = aU(1128),
      wU = aU(11270);
    const OU = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Up(UU) {
      const {
        userContext: pU
      } = (0, TU.d)(), [EU, cU] = (0, dU.useState)(null), [XU, HU] = (0, dU.useState)(!1), [sU, hU] = (0, dU.useState)(!1), [DU, vU] = (0, dU.useState)(null), AU = null === UU || void 0 === UU ? void 0 : UU.packId, nU = null === UU || void 0 === UU ? void 0 : UU.sourceHash;
      async function MU(UU) {
        hU(!0), vU(null);
        try {
          const {
            installListedShaderPack: EU
          } = await Promise.all([aU.e(107), aU.e(204), aU.e(205), aU.e(164)]).then((() => aU(44857))), cU = await EU({
            packId: UU.packId,
            sourceHash: UU.sourceHash,
            name: UU.name,
            ownerName: UU.ownerName,
            description: UU.description
          });
          if ("failed" === cU.kind) return void vU(OU[cU.reason]);
          HU(!0), fU.e.recordShaderPackDownload(pU, UU.packId).catch((UU => {
            console.error("Failed to count a shader pack's download", UU)
          })), (0, oU.h)()
        } catch (EU) {
          console.error("Failed to use the shader pack", EU), vU("shaderPack:unexpectedError")
        } finally {
          hU(!1)
        }
      }
      return (0, dU.useEffect)((() => {
        if (HU(!1), vU(null), void 0 === AU) return;
        let UU = !1;
        return Promise.all([(0, WU.hasUsableWebGpuAdapter)(), (0, wU.e)()]).then((pU => {
          let [aU, EU] = pU;
          var XU;
          UU || (cU(aU), HU((null === EU || void 0 === EU || null === (XU = EU.listing) || void 0 === XU ? void 0 : XU.packId) === AU && EU.listing.sourceHash === nU))
        })).catch((pU => {
          console.error("Failed to check whether this shader pack can be used", pU), UU || cU(!1)
        })), () => {
          UU = !0
        }
      }), [AU, nU]), {
        webGpuUsable: EU,
        inUse: XU,
        busy: sU,
        errorKey: DU,
        use: () => {
          null !== UU && MU(UU)
        }
      }
    }

    function pp(UU) {
      let {
        packUse: pU
      } = UU;
      const {
        t: aU
      } = (0, qU.J)(), {
        webGpuUsable: EU,
        inUse: cU,
        busy: XU,
        errorKey: dU,
        use: HU
      } = pU, sU = (0, mU.f)(), hU = cU && !sU;
      return (0, ZU.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, ZU.jsxs)(MU.j, {
          disabled: !0 !== EU || cU || sU,
          loading: XU,
          onClick: HU,
          children: [(0, ZU.jsx)(RU.d, {
            name: hU ? "check" : "download"
          }), " ", aU(hU ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), sU && (0, ZU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: aU("shaderPack:pausedOnIos")
        }), !sU && !1 === EU && (0, ZU.jsx)("div", {
          className: "ShaderPackUseNote",
          children: aU((0, gU.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), dU && (0, ZU.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: aU(dU)
        })]
      })
    }

    function ap() {
      var UU;
      const {
        t: pU
      } = (0, qU.J)(), {
        packId: aU
      } = (0, HU.B)(), {
        userContext: EU,
        isUserContextUpdating: sU
      } = (0, TU.d)(), [hU, DU] = (0, dU.useState)(null), [nU, KU] = (0, dU.useState)(null), [bU, CU] = (0, dU.useState)(0), WU = (0, dU.useRef)(0), {
        label: lU,
        goBack: RU
      } = (0, PU.i)();
      (0, rU.c)(RU), (0, dU.useEffect)((() => {
        if (sU || void 0 === aU) return;
        const UU = ++WU.current;
        KU(null), fU.e.getShaderPack(EU, aU).then((pU => {
          WU.current === UU && DU(pU)
        })).catch((pU => {
          WU.current === UU && (console.error("Failed to get the shader pack", pU), DU(null), KU({
            error: pU
          }))
        }))
      }), [aU, EU, sU, bU]);
      const FU = () => {
          CU((UU => UU + 1))
        },
        xU = (null === hU || void 0 === hU ? void 0 : hU.packId) === aU ? hU : null,
        BU = (0, GU.m)(),
        uU = Up(null !== (UU = null === xU || void 0 === xU ? void 0 : xU.live) && void 0 !== UU ? UU : null),
        YU = null !== xU && void 0 !== xU && xU.live ? (0, ZU.jsx)(Ep, {
          item: xU.live,
          favourites: BU,
          packUse: uU
        }) : null;
      return (0, ZU.jsxs)("article", {
        className: cU()("ShaderPackInformation AnimFadeIn", (0, XU.k)()),
        children: [null !== xU && (0, ZU.jsx)(VU.d, {
          meta: (0, vU._)(xU.name)
        }), (0, ZU.jsx)(MU.b, {
          padBack: !0,
          onClick: RU,
          children: lU
        }), null === xU && null === nU && (0, ZU.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, ZU.jsx)(AU.c, {})
        }), null !== nU && (0, ZU.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, IU.y)(nU.error, pU, "shaderPackListing:loadPackFailed"), (0, ZU.jsx)(MU.c, {
            onClick: FU,
            children: pU("general:tryAgain")
          })]
        }), null !== xU && null === nU && (0, ZU.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, ZU.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, ZU.jsx)("h1", {
              className: "FullyFancyText",
              children: xU.name
            }), YU]
          }), xU.live && (0, ZU.jsx)(QU, {
            item: xU.live
          }), xU.live && (0, ZU.jsx)(cp, {
            item: xU.live,
            ownerPreview: xU.ownerPreview,
            bloxdhubSlug: xU.bloxdhubSlug,
            actions: YU
          }), xU.owner && (0, ZU.jsx)(zU, {
            details: xU,
            owner: xU.owner,
            onChanged: FU
          })]
        })]
      })
    }

    function Ep(UU) {
      let {
        item: pU,
        favourites: aU,
        packUse: EU
      } = UU;
      const cU = aU.isFavourite(pU.packId);
      return (0, ZU.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [WU.featureFlags.settings.canUseShaderPacks && (0, ZU.jsx)(pp, {
          packUse: EU
        }), (0, ZU.jsx)(MU.u, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            aU.toggle(pU.packId)
          },
          isLiked: !0 === cU,
          isLoading: null === cU
        })]
      })
    }

    function cp(UU) {
      let {
        item: pU,
        ownerPreview: aU,
        bloxdhubSlug: EU,
        actions: cU
      } = UU;
      const {
        t: XU
      } = (0, qU.J)(), dU = (0, CU.k)(), HU = null === EU ? null : (0, sU.h)(EU);
      return (0, ZU.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [pU.description && (0, ZU.jsx)("p", {
          className: "ShaderPackDescription",
          children: pU.description
        }), (0, ZU.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== aU || null !== HU) && (0, ZU.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== aU ? (0, ZU.jsxs)(ZU.Fragment, {
              children: [(0, ZU.jsx)(bU.g, {
                playerSocialPreview: aU,
                showLocation: !1,
                linkToProfile: !0,
                fullEffect: !0
              }), null !== HU && (0, ZU.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: HU,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, ZU.jsx)("img", {
                  src: lU,
                  alt: sU.e
                })
              })]
            }) : (0, ZU.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: HU,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [sU.e, (0, ZU.jsx)("img", {
                src: lU,
                alt: ""
              })]
            })
          }), IU.z.filter((UU => pU.features.includes(UU))).map((UU => (0, ZU.jsx)(nU.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, IU.E)(UU),
            children: XU(IU.F[UU])
          }, UU)))]
        }), cU, (0, ZU.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, ZU.jsxs)("div", {
            children: [(0, ZU.jsx)("dt", {
              children: XU("shaderPackListing:downloads")
            }), (0, ZU.jsx)("dd", {
              children: (0, hU.H)(pU.downloads)
            })]
          }), (0, ZU.jsx)(Xp, {
            label: XU("shaderPackListing:updated"),
            time: pU.listedUpdatedAt,
            now: dU
          }), (0, ZU.jsx)(Xp, {
            label: XU("shaderPackListing:created"),
            time: pU.publishedAt,
            now: dU
          }), null !== pU.gpuCost && (0, ZU.jsxs)("div", {
            children: [(0, ZU.jsx)("dt", {
              children: XU("shaderPackListing:lag")
            }), (0, ZU.jsx)("dd", {
              children: XU("shaderPackListing:lagPercent", {
                percent: String((0, IU.L)(pU.gpuCost))
              })
            })]
          }), (0, ZU.jsxs)("div", {
            children: [(0, ZU.jsx)("dt", {
              children: XU("shaderPackListing:size")
            }), (0, ZU.jsx)("dd", {
              children: XU("shaderPackListing:sizeValue", {
                kilobytes: String((0, IU.I)(pU.sourceBytes))
              })
            })]
          }), (0, ZU.jsxs)("div", {
            children: [(0, ZU.jsx)("dt", {
              children: XU("shaderPackListing:files")
            }), (0, ZU.jsx)("dd", {
              children: pU.fileCount
            })]
          })]
        })]
      })
    }

    function Xp(UU) {
      let {
        label: pU,
        time: aU,
        now: EU
      } = UU;
      const {
        t: cU,
        selectedLanguage: XU
      } = (0, qU.J)(), dU = new Date(aU);
      let HU = dU.toLocaleDateString();
      if (EU - aU <= 30 * DU.h) {
        const UU = (0, qU.s)(XU.code, "shaderPackListing:timeAgo");
        HU = cU("shaderPackListing:timeAgo", {
          time: (0, DU.T)(UU, aU, EU)
        })
      }
      return (0, ZU.jsx)(KU.g, {
        tooltipInner: dU.toLocaleString(),
        children: (0, ZU.jsxs)("div", {
          children: [(0, ZU.jsx)("dt", {
            children: pU
          }), (0, ZU.jsx)("dd", {
            children: HU
          })]
        })
      })
    }
  },
  11328: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => AU
    });
    var EU = aU(76);
    const cU = "data-tab-swipe-ignore",
      XU = {
        [cU]: ""
      },
      dU = 60,
      HU = 2.5,
      sU = 700,
      hU = 24,
      DU = `input, textarea, select, [contenteditable], [${cU}]`;

    function vU(UU, pU) {
      for (let aU = UU; null !== aU && aU !== pU; aU = aU.parentElement)
        if (aU.scrollWidth > aU.clientWidth + 1) {
          const UU = getComputedStyle(aU).overflowX;
          if ("auto" === UU || "scroll" === UU) return !0
        } return !1
    }

    function AU(UU, pU, aU) {
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        const aU = UU.current;
        if (!pU || null === aU) return;
        let EU = null;
        const XU = UU => {
            EU = null;
            const pU = UU.touches[0];
            1 !== UU.touches.length || !(UU.target instanceof Element) || pU.clientX < hU || pU.clientX > window.innerWidth - hU || null !== UU.target.closest(DU) || (EU = {
              x: pU.clientX,
              y: pU.clientY,
              time: UU.timeStamp,
              target: UU.target
            })
          },
          AU = UU => {
            const pU = EU;
            if (EU = null, null === pU || UU.touches.length > 0 || UU.timeStamp - pU.time > sU) return;
            const XU = UU.changedTouches[0],
              hU = XU.clientX - pU.x,
              DU = XU.clientY - pU.y;
            Math.abs(hU) >= dU && Math.abs(hU) >= HU * Math.abs(DU) && !vU(pU.target, aU) && cU.current(hU < 0 ? 1 : -1)
          },
          nU = () => {
            EU = null
          };
        return aU.addEventListener("touchstart", XU, {
          passive: !0
        }), aU.addEventListener("touchend", AU, {
          passive: !0
        }), aU.addEventListener("touchcancel", nU, {
          passive: !0
        }), () => {
          aU.removeEventListener("touchstart", XU), aU.removeEventListener("touchend", AU), aU.removeEventListener("touchcancel", nU)
        }
      }), [UU, pU])
    }
  },
  11288: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      f: () => HU
    });
    var EU = aU(76);
    const cU = new WeakMap,
      XU = (UU, pU) => (cU.set(UU, pU), () => {
        cU.get(UU) === pU && cU.delete(UU)
      }),
      dU = UU => {
        var pU;
        const aU = UU.closest("[data-pad-slider]");
        return aU && null !== (pU = cU.get(aU)) && void 0 !== pU ? pU : null
      },
      HU = (UU, pU) => {
        const aU = (0, EU.useRef)(pU);
        aU.current = pU, (0, EU.useEffect)((() => {
          if (UU.current) return XU(UU.current, {
            adjust: UU => {
              aU.current.adjust(UU)
            },
            setFraction: UU => {
              aU.current.setFraction(UU)
            },
            endDrag: () => {
              aU.current.endDrag()
            }
          })
        }), [UU])
      }
  },
  11270: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      e: () => XU
    });
    var EU = aU(43);
    const cU = "shaderPack";
    async function XU() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);