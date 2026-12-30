export const id = 211;
export const ids = [211];
export const modules = {
  11044: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Mw,
      g: () => yw,
      j: () => nw,
      n: () => Pw
    });
    var sw = xw(66),
      Kw = xw(11049),
      ow = xw(7419),
      vw = xw(1912),
      Ow = xw(5756),
      Ww = xw(1412),
      Sw = xw.n(Ww),
      Cw = xw(14),
      Hw = xw(2303),
      bw = xw(1897),
      mw = xw(2579),
      Dw = xw(11041),
      Yw = xw(11070),
      tw = xw(1446);

    function Mw(ww) {
      let {
        label: dw,
        onClick: xw,
        checked: sw,
        circleInfoText: Kw,
        className: Ow,
        disabled: Ww,
        note: Cw
      } = ww;
      return (0, tw.jsxs)("div", {
        "aria-disabled": Ww || void 0,
        "data-pad-focusable": !0,
        className: Sw()("SettingBox CheckboxContainer", {
          [Ow]: Ow,
          SettingBoxDisabled: Ww
        }),
        onClick: () => {
          Ww || xw(!sw)
        },
        children: [(0, tw.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, tw.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, tw.jsx)(ow.e, {
              className: "SettingsCheckbox",
              checked: sw,
              disabled: Ww,
              onChange: () => {}
            })
          }), (0, tw.jsxs)("div", {
            className: "CheckboxText",
            children: [dw, Kw && (0, tw.jsx)("span", {
              onClick: ww => ww.stopPropagation(),
              children: (0, tw.jsx)(vw.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Kw
              })
            })]
          })]
        }), Cw && (0, tw.jsx)("div", {
          className: "SettingNote",
          children: Cw
        })]
      })
    }

    function nw(ww) {
      let {
        name: dw,
        onChange: xw,
        min: Kw,
        max: ow,
        step: Ow,
        initValue: Ww,
        circleInfoText: Cw,
        format: Hw,
        formatLabel: bw = Hw,
        className: mw,
        padStep: Dw,
        disabled: Yw = !1,
        selectableMax: Mw,
        cappedNote: nw,
        cappedNoteOnPush: Vw = !1,
        note: Iw,
        onChangeComplete: Pw,
        labelAction: yw
      } = ww;
      const [Ew, fw] = (0, sw.useState)(Ww), Jw = (0, sw.useRef)(Ww), [pw, Tw] = (0, sw.useState)(!1);
      (0, sw.useEffect)((() => {
        Ww !== Jw.current && Tw(!1), Jw.current = Ww, fw(Ww)
      }), [Ww]), (0, sw.useEffect)((() => {
        Tw(!1)
      }), [Mw]);
      const Uw = void 0 !== Mw && Mw < ow,
        iw = Uw ? {
          "--slider-selectable": (Mw - Kw) / (ow - Kw)
        } : void 0,
        aw = Uw && nw && (!Vw || pw) ? nw : Iw,
        Aw = (0, tw.jsxs)("div", {
          className: "SliderText",
          children: [`${dw}: ${bw?bw(Ew):Ew}`, Cw && (0, tw.jsx)(vw.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Cw
          })]
        });
      return (0, tw.jsxs)("div", {
        className: Sw()("SettingBox SettingsSliderDiv", {
          [mw]: mw,
          SettingBoxDisabled: Yw,
          SliderCapped: Uw
        }),
        style: iw,
        children: [void 0 === yw && Aw, void 0 !== yw && (0, tw.jsxs)("div", {
          className: "SliderHeader",
          children: [Aw, yw]
        }), (0, tw.jsx)("div", {
          className: "SliderDiv",
          children: (0, tw.jsx)(Nw, {
            value: Ew,
            min: Kw,
            max: ow,
            step: Ow,
            onChange: ww => {
              if (Uw && ww > Mw && Tw(!0), Uw && ww >= Mw && Ew === Mw) return;
              const dw = Uw ? Math.min(ww, Mw) : ww;
              Uw && dw < Mw && Tw(!1), Jw.current = dw, fw(dw), xw(dw)
            },
            onChangeComplete: Pw && (() => {
              Pw(Jw.current)
            }),
            format: Hw,
            padStep: Dw,
            disabled: Yw
          })
        }), aw && (0, tw.jsx)("div", {
          className: "SettingNote",
          children: aw
        })]
      })
    }
    const Vw = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Iw(ww) {
      var dw;
      return (null !== (dw = String(ww).split(".")[1]) && void 0 !== dw ? dw : "").length
    }

    function Nw(ww) {
      let {
        value: dw,
        min: xw,
        max: ow,
        step: vw,
        onChange: Ow,
        orientation: Ww,
        reverse: Sw,
        setIsChanging: Cw,
        tooltip: Hw,
        labels: bw,
        handleLabel: mw,
        format: Mw,
        onChangeStart: nw,
        onChangeComplete: Nw,
        padStep: Pw,
        disabled: yw = !1
      } = ww;
      const Ew = (0, sw.useRef)(null),
        fw = (0, sw.useRef)(null);
      (0, sw.useLayoutEffect)((() => {
        var ww, dw, xw;
        const sw = null !== (ww = null === (dw = Ew.current) || void 0 === dw ? void 0 : dw.querySelector(".rangeslider")) && void 0 !== ww ? ww : null;
        null === sw || void 0 === sw || sw.setAttribute("data-pad-slider", ""), null === sw || void 0 === sw || sw.setAttribute("data-pad-focusable", ""), null === sw || void 0 === sw || null === (xw = sw.querySelector(".rangeslider__handle")) || void 0 === xw || xw.setAttribute("data-pad-slider-handle", ""), fw.current = sw
      }), []), (0, sw.useLayoutEffect)((() => {
        var ww, dw;
        yw ? null === (ww = fw.current) || void 0 === ww || ww.setAttribute("aria-disabled", "true") : null === (dw = fw.current) || void 0 === dw || dw.removeAttribute("aria-disabled")
      }), [yw]);
      const Jw = Math.max(Iw(vw), Iw(xw)),
        pw = ww => {
          if (ww >= ow) return ow;
          if (ww <= xw) return xw;
          const dw = Number((Math.round((ww - xw) / vw) * vw + xw).toFixed(Jw));
          return Math.min(ow, Math.max(xw, dw))
        },
        Tw = (0, sw.useRef)(Nw);
      Tw.current = Nw, (0, sw.useEffect)((() => {
        const ww = Ew.current;
        if (!ww) return;
        const dw = ww => {
          var dw;
          Vw.has(ww.key) && (null === (dw = Tw.current) || void 0 === dw || dw.call(Tw))
        };
        return ww.addEventListener("keyup", dw), () => {
          ww.removeEventListener("keyup", dw)
        }
      }), []);
      const Uw = (0, sw.useRef)(null),
        iw = (0, sw.useRef)((() => {}));
      iw.current = () => {
        null === Cw || void 0 === Cw || Cw(!1), null === Nw || void 0 === Nw || Nw()
      }, (0, sw.useLayoutEffect)((() => {
        const ww = Uw.current,
          dw = Ew.current;
        let xw = !1;
        const sw = () => {
            ww.state.active && ww.handleEnd()
          },
          Kw = ww => {
            xw = Array.from(ww.touches).some((ww => ww.target instanceof Node && dw.contains(ww.target))), "touchcancel" !== ww.type || xw || sw()
          },
          ow = () => {
            xw || document.hasFocus() || sw()
          },
          vw = ww => {
            xw || ww.buttons !== 1 << [0, 2, 1][ww.button] || sw()
          };
        return dw.addEventListener("touchstart", Kw, !0), dw.addEventListener("touchend", Kw, !0), dw.addEventListener("touchcancel", Kw, !0), window.addEventListener("blur", ow), document.addEventListener("mousedown", vw, !0), () => {
          dw.removeEventListener("touchstart", Kw, !0), dw.removeEventListener("touchend", Kw, !0), dw.removeEventListener("touchcancel", Kw, !0), window.removeEventListener("blur", ow), document.removeEventListener("mousedown", vw, !0), document.removeEventListener("mousemove", ww.handleDrag), document.removeEventListener("mouseup", ww.handleEnd), ww.state.active && iw.current()
        }
      }), []);
      const aw = (0, sw.useRef)(!1);
      return (0, Dw.e)(fw, {
        adjust: ww => {
          if (yw) return;
          const sw = null !== Pw && void 0 !== Pw ? Pw : Math.max(vw, Math.round((ow - xw) / 20 / vw) * vw),
            Kw = pw(dw + ww * sw * (Sw ? -1 : 1));
          Kw !== dw && (null === nw || void 0 === nw || nw(), Ow(Kw), null === Nw || void 0 === Nw || Nw())
        },
        setFraction: ww => {
          if (yw) return;
          const sw = pw(xw + (Sw ? 1 - ww : ww) * (ow - xw));
          sw !== dw && (aw.current || (aw.current = !0, null === nw || void 0 === nw || nw()), Ow(sw))
        },
        endDrag: () => {
          aw.current && (aw.current = !1, null === Nw || void 0 === Nw || Nw())
        }
      }), (0, tw.jsx)("div", {
        ref: Ew,
        style: {
          display: "contents"
        },
        ...Yw.c,
        children: (0, tw.jsx)(Kw.e, {
          ref: Uw,
          value: dw,
          min: xw,
          max: ow,
          step: vw,
          onChange: (ww, dw) => {
            if ("keydown" !== dw.type) {
              if ("mousemove" === dw.type && 0 === dw.buttons) return void Uw.current.handleEnd();
              if (Uw.current.state.limit <= 0) return
            }
            Ow(pw(ww))
          },
          orientation: Ww,
          reverse: Sw,
          tooltip: Hw,
          labels: bw,
          handleLabel: mw,
          format: Mw,
          onChangeStart: () => {
            null === nw || void 0 === nw || nw(), null === Cw || void 0 === Cw || Cw(!0)
          },
          onChangeComplete: () => {
            iw.current()
          }
        })
      })
    }
    async function Pw() {
      const ww = bw.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Cw.c.get("gameState") || (0, Hw.q)() ? "confirm" : "cancel"
      });
      !0 === await ww.getResult() && (0, mw.reloadBloxd)()
    }

    function yw(ww) {
      let {
        label: dw,
        options: xw,
        value: sw,
        onChange: Kw,
        circleInfoText: ow,
        note: Ww
      } = ww;
      return (0, tw.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, tw.jsxs)("div", {
          className: "SliderText",
          children: [dw, ow && (0, tw.jsx)(vw.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ow
          })]
        }), (0, tw.jsx)(Ow.b, {
          ariaLabel: dw,
          options: xw,
          value: sw,
          onChange: Kw
        }), Ww && (0, tw.jsx)("div", {
          className: "SettingNote",
          children: Ww
        })]
      })
    }
  },
  11032: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => sd
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7883),
      vw = xw(66),
      Ow = xw(2138),
      Ww = xw(10936),
      Sw = xw(801),
      Cw = xw(161),
      Hw = xw(2168),
      bw = xw(2059),
      mw = xw(2125),
      Dw = xw(2053),
      Yw = xw(1912),
      tw = xw(2262),
      Mw = xw(3440),
      nw = xw(3994),
      Vw = xw(7656),
      Iw = xw(1473),
      Nw = xw(2100),
      Pw = xw(106),
      yw = xw(1567);
    const Ew = xw.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var fw = xw(1943),
      Jw = xw(1897),
      pw = xw(7937),
      Tw = xw(10930),
      Uw = xw(1446);
    const iw = (0, vw.lazy)((() => Promise.all([xw.e(155), xw.e(106), xw.e(202), xw.e(203), xw.e(162), xw.e(714)]).then((() => xw(10958))).then((ww => ({
      default: ww.ShaderPackPublishForm
    })))));

    function aw(ww) {
      let {
        details: dw,
        owner: xw,
        onChanged: sw
      } = ww;
      const {
        t: ow
      } = (0, yw.I)(), Ow = (0, mw.useNavigatePreserveSearch)(), {
        userContext: Sw
      } = (0, Iw.b)(), [Cw, Hw] = (0, vw.useState)(!1), [Yw, tw] = (0, vw.useState)(null), [Mw, nw] = (0, vw.useState)(!1), {
        packId: Vw,
        name: Pw,
        description: Ew,
        live: aw
      } = dw;
      async function Aw(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sw;
        Hw(!0), tw(null);
        try {
          await ww(), dw()
        } catch (xw) {
          console.error("Failed to change a shader pack", xw), tw((0, Tw.x)(xw, ow, "shaderPackListing:ownerActionFailed"))
        } finally {
          Hw(!1)
        }
      }
      const jw = (0, Tw.q)(Sw);
      return (0, Uw.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Uw.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: ow("general:manage")
        }), (0, Tw.R)(xw, !(null === aw || void 0 === aw || !aw.renderId), Date.now(), ow).map((ww => (0, Uw.jsxs)("div", {
          className: Kw()("ShaderPackOwnerNotice", {
            Warning: "warning" === ww.tone
          }),
          children: [(0, Uw.jsx)(fw.b, {
            name: "warning" === ww.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Uw.jsxs)("div", {
            children: [ww.text, ww.detail && (0, Uw.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ww.detail
            })]
          })]
        }, ww.text))), dw.ban && (0, Uw.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Uw.jsx)(fw.b, {
            name: "ban"
          }), (0, Uw.jsxs)("div", {
            children: ["Banned by ", dw.ban.byName, " on ", new Date(dw.ban.at).toLocaleString()]
          })]
        }), Yw && (0, Uw.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Yw
        }), (0, Uw.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Uw.jsxs)(Dw.Y, {
            disabled: Cw,
            onClick: () => {
              !async function() {
                const ww = await Jw.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Pw,
                  maxLength: Ww.D,
                  submitText: "general:save",
                  validate: ww => ww.trim().length < Ww.F ? ow("shaderPackListing:nameTooShort", {
                    min: String(Ww.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ww && "submit" === (null === ww || void 0 === ww ? void 0 : ww.type) && ww.value.trim() !== Pw && await Aw((() => Nw.d.updateShaderPack(Sw, {
                  packId: Vw,
                  name: ww.value.trim()
                })))
              }()
            },
            children: [(0, Uw.jsx)(fw.b, {
              name: "pen"
            }), " ", ow("shaderPackListing:rename")]
          }), (0, Uw.jsxs)(Dw.Y, {
            disabled: Cw,
            onClick: () => {
              !async function() {
                const ww = await Jw.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Ew,
                  maxLength: Ww.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ww && "submit" === (null === ww || void 0 === ww ? void 0 : ww.type) && ww.value.trim() !== Ew && await Aw((() => Nw.d.updateShaderPack(Sw, {
                  packId: Vw,
                  description: ww.value.trim()
                })))
              }()
            },
            children: [(0, Uw.jsx)(fw.b, {
              name: "file-lines"
            }), " ", ow("shaderPackListing:editDescription")]
          }), (0, Uw.jsxs)(Dw.Y, {
            disabled: Cw || xw.isBanned && !xw.listed,
            onClick: () => {
              Aw((() => Nw.d.updateShaderPack(Sw, {
                packId: Vw,
                listed: !xw.listed
              })))
            },
            children: [(0, Uw.jsx)(fw.b, {
              name: xw.listed ? "eye-slash" : "eye"
            }), " ", ow(xw.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !xw.isBanned && (0, Uw.jsxs)(Dw.f, {
            disabled: Cw,
            onClick: () => {
              nw(!Mw)
            },
            children: [(0, Uw.jsx)(fw.b, {
              name: "upload"
            }), " ", ow("shaderPackListing:uploadVersion")]
          }), (0, Uw.jsxs)(Dw.S, {
            disabled: Cw || xw.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Jw.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await Aw((() => Nw.d.deleteShaderPack(Sw, Vw)), (() => {
                  Ow(`${pw.h}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Uw.jsx)(fw.b, {
              name: "trash-can"
            }), " ", ow("general:delete")]
          }), jw && (0, Uw.jsxs)(Dw.S, {
            disabled: Cw,
            onClick: () => {
              Aw((() => Nw.d.setShaderPackBanned(Sw, Vw, !xw.isBanned)))
            },
            children: [(0, Uw.jsx)(fw.b, {
              name: xw.isBanned ? "circle-check" : "ban"
            }), " ", xw.isBanned ? "Unban" : "Ban"]
          })]
        }), Mw && (0, Uw.jsx)(vw.Suspense, {
          fallback: (0, Uw.jsx)(bw.b, {}),
          children: (0, Uw.jsx)(iw, {
            existing: {
              packId: Vw,
              name: Pw,
              description: Ew
            },
            onPublished: () => {
              nw(!1), sw()
            }
          })
        })]
      })
    }
    var Aw = xw(77),
      jw = xw(2792),
      hw = xw(1664),
      qw = xw(11041),
      uw = xw(1584),
      rw = xw(10943),
      lw = xw(10941),
      kw = xw(10948),
      Qw = xw(1649),
      Rw = xw(2044);

    function zw(ww) {
      let {
        item: dw
      } = ww;
      const {
        t: xw
      } = (0, yw.I)(), [sw] = (0, rw.f)(), [Kw, ow] = (0, vw.useState)(sw), [Ow, Sw] = (0, vw.useState)(!1), [Cw, Hw] = (0, vw.useState)(!1), {
        s3Url: bw
      } = uw.clientSideServerUrls, {
        width: mw,
        height: Dw
      } = Ww.v.large, Yw = (0, Ww.y)(bw, dw, Kw, "large"), {
        renderVersion: tw
      } = dw;
      return (0, Uw.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Uw.jsx)(kw.e, {
          selected: Kw,
          onSelect: ww => {
            ow(ww), Sw(!1)
          },
          imageUrl: ww => (0, Ww.y)(bw, dw, ww, "thumb")
        }), (0, Uw.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Ow && (0, Uw.jsxs)(Qw.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === tw ? void 0 : xw("shaderPackListing:fullSize"),
            disabled: null === tw,
            onClick: () => {
              Hw(!0)
            },
            children: [(0, Uw.jsx)("img", {
              src: Yw,
              width: mw,
              height: Dw,
              alt: xw(Tw.$[Kw]),
              draggable: !1
            }), (0, Uw.jsx)(lw.d, {
              item: dw
            })]
          }), !Ow && null !== tw && (0, Uw.jsxs)(Zw, {
            side: "Right",
            onClick: () => {
              Sw(!0)
            },
            children: [(0, Uw.jsx)(fw.b, {
              name: "arrows-left-right"
            }), " ", xw("shaderPackListing:compare")]
          }), Ow && null !== tw && (0, Uw.jsx)(Fw, {
            item: dw,
            packUrl: Yw,
            baselineUrl: (0, Ww.o)(bw, tw, Kw, "large")
          }), Ow && (0, Uw.jsx)(Zw, {
            side: "Left",
            onClick: () => {
              Sw(!1)
            },
            children: xw("shaderPackListing:withPack")
          }), Ow && (0, Uw.jsx)(Zw, {
            side: "Right",
            onClick: () => {
              Sw(!1)
            },
            children: xw("shaderPackListing:withoutPack")
          })]
        }), Cw && (0, Uw.jsx)(ew, {
          fullUrl: (0, Ww.y)(bw, dw, Kw, "full"),
          largeUrl: Yw,
          alt: xw(Tw.$[Kw]),
          onClose: () => {
            Hw(!1)
          }
        })]
      })
    }

    function ew(ww) {
      let {
        fullUrl: dw,
        largeUrl: xw,
        alt: sw,
        onClose: Kw
      } = ww;
      const ow = (0, vw.useRef)(null);
      return (0, hw.s)("popup", ow, Kw), (0, vw.useEffect)((() => {
        function ww(ww) {
          "Escape" === ww.key && (ww.stopPropagation(), Kw())
        }
        return window.addEventListener("keydown", ww, !0), () => {
          window.removeEventListener("keydown", ww, !0)
        }
      }), [Kw]), (0, Aw.createPortal)((0, Uw.jsxs)("div", {
        ref: ow,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: Kw,
        children: [(0, Uw.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: dw,
          alt: sw,
          draggable: !1,
          style: {
            backgroundImage: `url(${xw})`
          }
        }), (0, Uw.jsx)(Dw.i, {
          className: "ShaderPackFullSizeClose",
          onClick: Kw
        })]
      }), (0, Rw.d)())
    }
    const Gw = 5;

    function Fw(ww) {
      let {
        item: dw,
        packUrl: xw,
        baselineUrl: sw
      } = ww;
      const {
        t: Kw
      } = (0, yw.I)(), [ow, Ow] = (0, vw.useState)(50), Sw = (0, vw.useRef)(!1), Cw = (0, vw.useRef)(null), {
        width: Hw,
        height: bw
      } = Ww.v.large;

      function mw(ww) {
        Ow((dw => (0, jw.e)(dw + ww, 0, 100)))
      }

      function Dw(ww) {
        const dw = ww.currentTarget.getBoundingClientRect();
        Ow((0, jw.e)((ww.clientX - dw.left) / dw.width * 100, 0, 100))
      }
      return (0, qw.e)(Cw, {
        adjust: ww => {
          mw(ww * Gw)
        },
        setFraction: ww => {
          Ow(100 * ww)
        },
        endDrag: () => {}
      }), (0, Uw.jsxs)(Qw.e, {
        level: 3,
        surface: "raised",
        ref: Cw,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Kw("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(ow),
        style: {
          "--split": `${ow}%`
        },
        onKeyDown: function(ww) {
          const dw = "ArrowLeft" === ww.key ? -Gw : "ArrowRight" === ww.key ? Gw : 0;
          0 !== dw && (ww.preventDefault(), mw(dw))
        },
        onPointerDown: ww => {
          Sw.current = !0, ww.currentTarget.setPointerCapture(ww.pointerId), Dw(ww)
        },
        onPointerMove: ww => {
          Sw.current && Dw(ww)
        },
        onPointerUp: () => {
          Sw.current = !1
        },
        onPointerCancel: () => {
          Sw.current = !1
        },
        children: [(0, Uw.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: sw,
          width: Hw,
          height: bw,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${xw})`
          }
        }), (0, Uw.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Uw.jsx)("img", {
          className: "ShaderPackComparePack",
          src: xw,
          width: Hw,
          height: bw,
          alt: "",
          draggable: !1
        }), (0, Uw.jsx)(lw.d, {
          item: dw,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Zw(ww) {
      let {
        side: dw,
        onClick: xw,
        children: sw
      } = ww;
      return (0, Uw.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${dw}`,
        onClick: xw,
        children: (0, Uw.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: sw
        })
      })
    }
    var Xw = xw(11044),
      Bw = xw(1061),
      Lw = xw(1126),
      gw = xw(11024);
    const wd = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function dd(ww) {
      const {
        userContext: dw
      } = (0, Iw.b)(), [sw, Kw] = (0, vw.useState)(null), [ow, Ow] = (0, vw.useState)(!1), [Ww, Sw] = (0, vw.useState)(!1), [Cw, Hw] = (0, vw.useState)(null), bw = null === ww || void 0 === ww ? void 0 : ww.packId, mw = null === ww || void 0 === ww ? void 0 : ww.sourceHash;
      return (0, vw.useEffect)((() => {
        if (Ow(!1), Hw(null), void 0 === bw) return;
        let ww = !1;
        return Promise.all([(0, Pw.hasUsableWebGpuAdapter)(), (0, gw.e)()]).then((dw => {
          let [xw, sw] = dw;
          var ow;
          ww || (Kw(xw), Ow((null === sw || void 0 === sw || null === (ow = sw.listing) || void 0 === ow ? void 0 : ow.packId) === bw && sw.listing.sourceHash === mw))
        })).catch((dw => {
          console.error("Failed to check whether this shader pack can be used", dw), ww || Kw(!1)
        })), () => {
          ww = !0
        }
      }), [bw, mw]), {
        webGpuUsable: sw,
        inUse: ow,
        busy: Ww,
        errorKey: Cw,
        use: () => {
          null !== ww && async function(ww) {
            Sw(!0), Hw(null);
            try {
              const {
                installListedShaderPack: sw
              } = await Promise.all([xw.e(106), xw.e(202), xw.e(203), xw.e(164)]).then((() => xw(44380))), Kw = await sw({
                packId: ww.packId,
                sourceHash: ww.sourceHash,
                name: ww.name,
                ownerName: ww.ownerName,
                description: ww.description
              });
              if ("failed" === Kw.kind) return void Hw(wd[Kw.reason]);
              Ow(!0), Nw.d.recordShaderPackDownload(dw, ww.packId).catch((ww => {
                console.error("Failed to count a shader pack's download", ww)
              })), (0, Xw.n)()
            } catch (sw) {
              console.error("Failed to use the shader pack", sw), Hw("shaderPack:unexpectedError")
            } finally {
              Sw(!1)
            }
          }(ww)
        }
      }
    }

    function xd(ww) {
      let {
        packUse: dw
      } = ww;
      const {
        t: xw
      } = (0, yw.I)(), {
        webGpuUsable: sw,
        inUse: Kw,
        busy: ow,
        errorKey: vw,
        use: Ow
      } = dw, Ww = (0, Lw.d)(), Sw = Kw && !Ww;
      return (0, Uw.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Uw.jsxs)(Dw.m, {
          disabled: !0 !== sw || Kw || Ww,
          loading: ow,
          onClick: Ow,
          children: [(0, Uw.jsx)(fw.b, {
            name: Sw ? "check" : "download"
          }), " ", xw(Sw ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Ww && (0, Uw.jsx)("div", {
          className: "ShaderPackUseNote",
          children: xw("shaderPack:pausedOnIos")
        }), !Ww && !1 === sw && (0, Uw.jsx)("div", {
          className: "ShaderPackUseNote",
          children: xw((0, Bw.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), vw && (0, Uw.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: xw(vw)
        })]
      })
    }

    function sd() {
      var ww;
      const {
        t: dw
      } = (0, yw.I)(), {
        packId: xw
      } = (0, Ow.C)(), {
        userContext: sw,
        isUserContextUpdating: Ww
      } = (0, Iw.b)(), [Sw, Cw] = (0, vw.useState)(null), [mw, Yw] = (0, vw.useState)(null), [Mw, nw] = (0, vw.useState)(0), Pw = (0, vw.useRef)(0), {
        label: Ew,
        goBack: fw
      } = (0, pw.i)();
      (0, Vw.e)(fw), (0, vw.useEffect)((() => {
        if (Ww || void 0 === xw) return;
        const ww = ++Pw.current;
        Yw(null), Nw.d.getShaderPack(sw, xw).then((dw => {
          Pw.current === ww && Cw(dw)
        })).catch((dw => {
          Pw.current === ww && (console.error("Failed to get the shader pack", dw), Cw(null), Yw({
            error: dw
          }))
        }))
      }), [xw, sw, Ww, Mw]);
      const Jw = () => {
          nw((ww => ww + 1))
        },
        iw = (null === Sw || void 0 === Sw ? void 0 : Sw.packId) === xw ? Sw : null,
        Aw = (0, rw.j)(),
        jw = dd(null !== (ww = null === iw || void 0 === iw ? void 0 : iw.live) && void 0 !== ww ? ww : null),
        hw = null !== iw && void 0 !== iw && iw.live ? (0, Uw.jsx)(Kd, {
          item: iw.live,
          favourites: Aw,
          packUse: jw
        }) : null;
      return (0, Uw.jsxs)("article", {
        className: Kw()("ShaderPackInformation AnimFadeIn", (0, ow.j)()),
        children: [null !== iw && (0, Uw.jsx)(tw.d, {
          meta: (0, Hw.N)(iw.name)
        }), (0, Uw.jsx)(Dw.c, {
          onClick: fw,
          children: Ew
        }), null === iw && null === mw && (0, Uw.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Uw.jsx)(bw.b, {})
        }), null !== mw && (0, Uw.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Tw.x)(mw.error, dw, "shaderPackListing:loadPackFailed"), (0, Uw.jsx)(Dw.f, {
            onClick: Jw,
            children: dw("general:tryAgain")
          })]
        }), null !== iw && null === mw && (0, Uw.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Uw.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Uw.jsx)("h1", {
              className: "FullyFancyText",
              children: iw.name
            }), hw]
          }), iw.live && (0, Uw.jsx)(zw, {
            item: iw.live
          }), iw.live && (0, Uw.jsx)(od, {
            item: iw.live,
            ownerPreview: iw.ownerPreview,
            bloxdhubSlug: iw.bloxdhubSlug,
            actions: hw
          }), iw.owner && (0, Uw.jsx)(aw, {
            details: iw,
            owner: iw.owner,
            onChanged: Jw
          })]
        })]
      })
    }

    function Kd(ww) {
      let {
        item: dw,
        favourites: xw,
        packUse: sw
      } = ww;
      const Kw = xw.isFavourite(dw.packId);
      return (0, Uw.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Pw.featureFlags.settings.canUseShaderPacks && (0, Uw.jsx)(xd, {
          packUse: sw
        }), (0, Uw.jsx)(Dw.v, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            xw.toggle(dw.packId)
          },
          isLiked: !0 === Kw,
          isLoading: null === Kw
        })]
      })
    }

    function od(ww) {
      let {
        item: dw,
        ownerPreview: xw,
        bloxdhubSlug: sw,
        actions: Kw
      } = ww;
      const {
        t: ow
      } = (0, yw.I)(), vw = (0, nw.l)(), Ow = null === sw ? null : (0, Ww.e)(sw);
      return (0, Uw.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [dw.description && (0, Uw.jsx)("p", {
          className: "ShaderPackDescription",
          children: dw.description
        }), (0, Uw.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== xw || null !== Ow) && (0, Uw.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== xw ? (0, Uw.jsxs)(Uw.Fragment, {
              children: [(0, Uw.jsx)(Mw.d, {
                playerSocialPreview: xw,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Ow && (0, Uw.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Ow,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Uw.jsx)("img", {
                  src: Ew,
                  alt: Ww.d
                })
              })]
            }) : (0, Uw.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Ow,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Ww.d, (0, Uw.jsx)("img", {
                src: Ew,
                alt: ""
              })]
            })
          }), Tw.A.filter((ww => dw.features.includes(ww))).map((ww => (0, Uw.jsx)(mw.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Tw.G)(ww),
            children: ow(Tw.J[ww])
          }, ww)))]
        }), Kw, (0, Uw.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Uw.jsxs)("div", {
            children: [(0, Uw.jsx)("dt", {
              children: ow("shaderPackListing:downloads")
            }), (0, Uw.jsx)("dd", {
              children: (0, Sw.J)(dw.downloads)
            })]
          }), (0, Uw.jsx)(vd, {
            label: ow("shaderPackListing:updated"),
            time: dw.listedUpdatedAt,
            now: vw
          }), (0, Uw.jsx)(vd, {
            label: ow("shaderPackListing:created"),
            time: dw.publishedAt,
            now: vw
          }), null !== dw.gpuCost && (0, Uw.jsxs)("div", {
            children: [(0, Uw.jsx)("dt", {
              children: ow("shaderPackListing:lag")
            }), (0, Uw.jsx)("dd", {
              children: ow("shaderPackListing:lagPercent", {
                percent: String((0, Tw.O)(dw.gpuCost))
              })
            })]
          }), (0, Uw.jsxs)("div", {
            children: [(0, Uw.jsx)("dt", {
              children: ow("shaderPackListing:size")
            }), (0, Uw.jsx)("dd", {
              children: ow("shaderPackListing:sizeValue", {
                kilobytes: String((0, Tw.L)(dw.sourceBytes))
              })
            })]
          }), (0, Uw.jsxs)("div", {
            children: [(0, Uw.jsx)("dt", {
              children: ow("shaderPackListing:files")
            }), (0, Uw.jsx)("dd", {
              children: dw.fileCount
            })]
          })]
        })]
      })
    }

    function vd(ww) {
      let {
        label: dw,
        time: xw,
        now: sw
      } = ww;
      const {
        t: Kw,
        selectedLanguage: ow
      } = (0, yw.I)(), vw = new Date(xw);
      let Ow = vw.toLocaleDateString();
      if (sw - xw <= 30 * Cw.h) {
        const ww = (0, yw.t)(ow.code, "shaderPackListing:timeAgo");
        Ow = Kw("shaderPackListing:timeAgo", {
          time: (0, Cw.X)(ww, xw, sw)
        })
      }
      return (0, Uw.jsx)(Yw.g, {
        tooltipInner: vw.toLocaleString(),
        children: (0, Uw.jsxs)("div", {
          children: [(0, Uw.jsx)("dt", {
            children: dw
          }), (0, Uw.jsx)("dd", {
            children: Ow
          })]
        })
      })
    }
  },
  11070: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => Hw
    });
    var sw = xw(66);
    const Kw = "data-tab-swipe-ignore",
      ow = {
        [Kw]: ""
      },
      vw = 60,
      Ow = 2.5,
      Ww = 700,
      Sw = 24,
      Cw = `input, textarea, select, [contenteditable], [${Kw}]`;

    function Hw(ww, dw, xw) {
      const Kw = (0, sw.useRef)(xw);
      Kw.current = xw, (0, sw.useEffect)((() => {
        const xw = ww.current;
        if (!dw || null === xw) return;
        let sw = null;
        const ow = ww => {
            sw = null;
            const dw = ww.touches[0];
            1 !== ww.touches.length || !(ww.target instanceof Element) || dw.clientX < Sw || dw.clientX > window.innerWidth - Sw || null !== ww.target.closest(Cw) || (sw = {
              x: dw.clientX,
              y: dw.clientY,
              time: ww.timeStamp,
              target: ww.target
            })
          },
          Hw = ww => {
            const dw = sw;
            if (sw = null, null === dw || ww.touches.length > 0 || ww.timeStamp - dw.time > Ww) return;
            const ow = ww.changedTouches[0],
              Sw = ow.clientX - dw.x,
              Cw = ow.clientY - dw.y;
            Math.abs(Sw) >= vw && Math.abs(Sw) >= Ow * Math.abs(Cw) && ! function(ww, dw) {
              for (let xw = ww; null !== xw && xw !== dw; xw = xw.parentElement)
                if (xw.scrollWidth > xw.clientWidth + 1) {
                  const ww = getComputedStyle(xw).overflowX;
                  if ("auto" === ww || "scroll" === ww) return !0
                } return !1
            }(dw.target, xw) && Kw.current(Sw < 0 ? 1 : -1)
          },
          bw = () => {
            sw = null
          };
        return xw.addEventListener("touchstart", ow, {
          passive: !0
        }), xw.addEventListener("touchend", Hw, {
          passive: !0
        }), xw.addEventListener("touchcancel", bw, {
          passive: !0
        }), () => {
          xw.removeEventListener("touchstart", ow), xw.removeEventListener("touchend", Hw), xw.removeEventListener("touchcancel", bw)
        }
      }), [ww, dw])
    }
  },
  11041: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => vw
    });
    var sw = xw(66);
    const Kw = new WeakMap,
      ow = ww => {
        var dw;
        const xw = ww.closest("[data-pad-slider]");
        return xw && null !== (dw = Kw.get(xw)) && void 0 !== dw ? dw : null
      },
      vw = (ww, dw) => {
        const xw = (0, sw.useRef)(dw);
        xw.current = dw, (0, sw.useEffect)((() => {
          if (ww.current) return ((ww, dw) => (Kw.set(ww, dw), () => {
            Kw.get(ww) === dw && Kw.delete(ww)
          }))(ww.current, {
            adjust: ww => {
              xw.current.adjust(ww)
            },
            setFraction: ww => {
              xw.current.setFraction(ww)
            },
            endDrag: () => {
              xw.current.endDrag()
            }
          })
        }), [ww])
      }
  },
  11024: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => ow
    });
    var sw = xw(30);
    const Kw = "shaderPack";
    async function ow() {
      var ww;
      let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ww = await sw.h.getItem(Kw, dw)) && void 0 !== ww ? ww : null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);