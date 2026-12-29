export const id = 211;
export const ids = [211];
export const modules = {
  10949: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Xh,
      f: () => ih,
      i: () => Kh,
      m: () => Ch
    });
    var xh = Bh(52),
      Vh = Bh(10954),
      kh = Bh(7290),
      Oh = Bh(1815),
      vh = Bh(5662),
      Zh = Bh(1326),
      Rh = Bh.n(Zh),
      nh = Bh(19),
      oh = Bh(2129),
      Wh = Bh(1804),
      Th = Bh(2374),
      Hh = Bh(10945),
      th = Bh(10981),
      fh = Bh(1364);

    function Xh(hh) {
      let {
        label: bh,
        onClick: Bh,
        checked: xh,
        circleInfoText: Vh,
        className: vh,
        disabled: Zh,
        note: nh
      } = hh;
      return (0, fh.jsxs)("div", {
        "aria-disabled": Zh || void 0,
        "data-pad-focusable": !0,
        className: Rh()("SettingBox CheckboxContainer", {
          [vh]: vh,
          SettingBoxDisabled: Zh
        }),
        onClick: () => {
          Zh || Bh(!xh)
        },
        children: [(0, fh.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, fh.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, fh.jsx)(kh.c, {
              className: "SettingsCheckbox",
              checked: xh,
              disabled: Zh,
              onChange: () => {}
            })
          }), (0, fh.jsxs)("div", {
            className: "CheckboxText",
            children: [bh, Vh && (0, fh.jsx)("span", {
              onClick: hh => hh.stopPropagation(),
              children: (0, fh.jsx)(Oh.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Vh
              })
            })]
          })]
        }), nh && (0, fh.jsx)("div", {
          className: "SettingNote",
          children: nh
        })]
      })
    }

    function Kh(hh) {
      let {
        name: bh,
        onChange: Bh,
        min: Vh,
        max: kh,
        step: vh,
        initValue: Zh,
        circleInfoText: nh,
        format: oh,
        formatLabel: Wh = oh,
        className: Th,
        padStep: Hh,
        disabled: th = !1,
        selectableMax: Xh,
        cappedNote: Kh,
        cappedNoteOnPush: mh = !1,
        note: wh,
        onChangeComplete: Ch,
        labelAction: ih
      } = hh;
      const [Yh, Qh] = (0, xh.useState)(Zh), Lh = (0, xh.useRef)(Zh), [ph, dh] = (0, xh.useState)(!1);
      (0, xh.useEffect)((() => {
        Zh !== Lh.current && dh(!1), Lh.current = Zh, Qh(Zh)
      }), [Zh]), (0, xh.useEffect)((() => {
        dh(!1)
      }), [Xh]);
      const Ih = void 0 !== Xh && Xh < kh,
        Jh = Ih ? {
          "--slider-selectable": (Xh - Vh) / (kh - Vh)
        } : void 0,
        Sh = Ih && Kh && (!mh || ph) ? Kh : wh,
        ah = (0, fh.jsxs)("div", {
          className: "SliderText",
          children: [`${bh}: ${Wh?Wh(Yh):Yh}`, nh && (0, fh.jsx)(Oh.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nh
          })]
        });
      return (0, fh.jsxs)("div", {
        className: Rh()("SettingBox SettingsSliderDiv", {
          [Th]: Th,
          SettingBoxDisabled: th,
          SliderCapped: Ih
        }),
        style: Jh,
        children: [void 0 === ih && ah, void 0 !== ih && (0, fh.jsxs)("div", {
          className: "SliderHeader",
          children: [ah, ih]
        }), (0, fh.jsx)("div", {
          className: "SliderDiv",
          children: (0, fh.jsx)(lh, {
            value: Yh,
            min: Vh,
            max: kh,
            step: vh,
            onChange: hh => {
              if (Ih && hh > Xh && dh(!0), Ih && hh >= Xh && Yh === Xh) return;
              const bh = Ih ? Math.min(hh, Xh) : hh;
              Ih && bh < Xh && dh(!1), Lh.current = bh, Qh(bh), Bh(bh)
            },
            onChangeComplete: Ch && (() => {
              Ch(Lh.current)
            }),
            format: oh,
            padStep: Hh,
            disabled: th
          })
        }), Sh && (0, fh.jsx)("div", {
          className: "SettingNote",
          children: Sh
        })]
      })
    }
    const mh = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wh(hh) {
      var bh;
      return (null !== (bh = String(hh).split(".")[1]) && void 0 !== bh ? bh : "").length
    }

    function lh(hh) {
      let {
        value: bh,
        min: Bh,
        max: kh,
        step: Oh,
        onChange: vh,
        orientation: Zh,
        reverse: Rh,
        setIsChanging: nh,
        tooltip: oh,
        labels: Wh,
        handleLabel: Th,
        format: Xh,
        onChangeStart: Kh,
        onChangeComplete: lh,
        padStep: Ch,
        disabled: ih = !1
      } = hh;
      const Yh = (0, xh.useRef)(null),
        Qh = (0, xh.useRef)(null);
      (0, xh.useLayoutEffect)((() => {
        var hh, bh, Bh;
        const xh = null !== (hh = null === (bh = Yh.current) || void 0 === bh ? void 0 : bh.querySelector(".rangeslider")) && void 0 !== hh ? hh : null;
        null === xh || void 0 === xh || xh.setAttribute("data-pad-slider", ""), null === xh || void 0 === xh || xh.setAttribute("data-pad-focusable", ""), null === xh || void 0 === xh || null === (Bh = xh.querySelector(".rangeslider__handle")) || void 0 === Bh || Bh.setAttribute("data-pad-slider-handle", ""), Qh.current = xh
      }), []), (0, xh.useLayoutEffect)((() => {
        var hh, bh;
        ih ? null === (hh = Qh.current) || void 0 === hh || hh.setAttribute("aria-disabled", "true") : null === (bh = Qh.current) || void 0 === bh || bh.removeAttribute("aria-disabled")
      }), [ih]);
      const Lh = Math.max(wh(Oh), wh(Bh)),
        ph = hh => {
          if (hh >= kh) return kh;
          if (hh <= Bh) return Bh;
          const bh = Number((Math.round((hh - Bh) / Oh) * Oh + Bh).toFixed(Lh));
          return Math.min(kh, Math.max(Bh, bh))
        },
        dh = (0, xh.useRef)(lh);
      dh.current = lh, (0, xh.useEffect)((() => {
        const hh = Yh.current;
        if (!hh) return;
        const bh = hh => {
          var bh;
          mh.has(hh.key) && (null === (bh = dh.current) || void 0 === bh || bh.call(dh))
        };
        return hh.addEventListener("keyup", bh), () => {
          hh.removeEventListener("keyup", bh)
        }
      }), []);
      const Ih = (0, xh.useRef)(null),
        Jh = (0, xh.useRef)((() => {}));
      Jh.current = () => {
        null === nh || void 0 === nh || nh(!1), null === lh || void 0 === lh || lh()
      }, (0, xh.useLayoutEffect)((() => {
        const hh = Ih.current,
          bh = Yh.current;
        let Bh = !1;
        const xh = () => {
            hh.state.active && hh.handleEnd()
          },
          Vh = hh => {
            Bh = Array.from(hh.touches).some((hh => hh.target instanceof Node && bh.contains(hh.target))), "touchcancel" !== hh.type || Bh || xh()
          },
          kh = () => {
            Bh || document.hasFocus() || xh()
          },
          Oh = hh => {
            Bh || hh.buttons !== 1 << [0, 2, 1][hh.button] || xh()
          };
        return bh.addEventListener("touchstart", Vh, !0), bh.addEventListener("touchend", Vh, !0), bh.addEventListener("touchcancel", Vh, !0), window.addEventListener("blur", kh), document.addEventListener("mousedown", Oh, !0), () => {
          bh.removeEventListener("touchstart", Vh, !0), bh.removeEventListener("touchend", Vh, !0), bh.removeEventListener("touchcancel", Vh, !0), window.removeEventListener("blur", kh), document.removeEventListener("mousedown", Oh, !0), document.removeEventListener("mousemove", hh.handleDrag), document.removeEventListener("mouseup", hh.handleEnd), hh.state.active && Jh.current()
        }
      }), []);
      const Sh = (0, xh.useRef)(!1);
      return (0, Hh.c)(Qh, {
        adjust: hh => {
          if (ih) return;
          const xh = null !== Ch && void 0 !== Ch ? Ch : Math.max(Oh, Math.round((kh - Bh) / 20 / Oh) * Oh),
            Vh = ph(bh + hh * xh * (Rh ? -1 : 1));
          Vh !== bh && (null === Kh || void 0 === Kh || Kh(), vh(Vh), null === lh || void 0 === lh || lh())
        },
        setFraction: hh => {
          if (ih) return;
          const xh = ph(Bh + (Rh ? 1 - hh : hh) * (kh - Bh));
          xh !== bh && (Sh.current || (Sh.current = !0, null === Kh || void 0 === Kh || Kh()), vh(xh))
        },
        endDrag: () => {
          Sh.current && (Sh.current = !1, null === lh || void 0 === lh || lh())
        }
      }), (0, fh.jsx)("div", {
        ref: Yh,
        style: {
          display: "contents"
        },
        ...th.c,
        children: (0, fh.jsx)(Vh.e, {
          ref: Ih,
          value: bh,
          min: Bh,
          max: kh,
          step: Oh,
          onChange: (hh, bh) => {
            if ("keydown" !== bh.type) {
              if ("mousemove" === bh.type && 0 === bh.buttons) return void Ih.current.handleEnd();
              if (Ih.current.state.limit <= 0) return
            }
            vh(ph(hh))
          },
          orientation: Zh,
          reverse: Rh,
          tooltip: oh,
          labels: Wh,
          handleLabel: Th,
          format: Xh,
          onChangeStart: () => {
            null === Kh || void 0 === Kh || Kh(), null === nh || void 0 === nh || nh(!0)
          },
          onChangeComplete: () => {
            Jh.current()
          }
        })
      })
    }
    async function Ch() {
      const hh = Wh.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== nh.d.get("gameState") || (0, oh.t)() ? "confirm" : "cancel"
      });
      !0 === await hh.getResult() && (0, Th.reloadBloxd)()
    }

    function ih(hh) {
      let {
        label: bh,
        options: Bh,
        value: xh,
        onChange: Vh,
        circleInfoText: kh,
        note: Zh
      } = hh;
      return (0, fh.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, fh.jsxs)("div", {
          className: "SliderText",
          children: [bh, kh && (0, fh.jsx)(Oh.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kh
          })]
        }), (0, fh.jsx)(vh.d, {
          ariaLabel: bh,
          options: Bh,
          value: xh,
          onChange: Vh
        }), Zh && (0, fh.jsx)("div", {
          className: "SettingNote",
          children: Zh
        })]
      })
    }
  },
  10933: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Bb
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7724),
      Oh = Bh(52),
      vh = Bh(1986),
      Zh = Bh(10820),
      Rh = Bh(734),
      nh = Bh(133),
      oh = Bh(2009),
      Wh = Bh(1937),
      Th = Bh(1974),
      Hh = Bh(1924),
      th = Bh(1815),
      fh = Bh(2086),
      Xh = Bh(3306),
      Kh = Bh(3839),
      mh = Bh(7526),
      wh = Bh(1388),
      lh = Bh(1965),
      Ch = Bh(87),
      ih = Bh(1467);
    const Yh = Bh.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Qh = Bh(1835),
      Lh = Bh(1804),
      ph = Bh(7786),
      dh = Bh(10815),
      Ih = Bh(1364);
    const Jh = (0, Oh.lazy)((() => Promise.all([Bh.e(155), Bh.e(106), Bh.e(202), Bh.e(203), Bh.e(162), Bh.e(714)]).then((() => Bh(10860))).then((hh => ({
      default: hh.ShaderPackPublishForm
    })))));

    function Sh(hh) {
      let {
        details: bh,
        owner: Bh,
        onChanged: xh
      } = hh;
      const {
        t: kh
      } = (0, ih.D)(), vh = (0, Th.useNavigatePreserveSearch)(), {
        userContext: Rh
      } = (0, wh.e)(), [nh, oh] = (0, Oh.useState)(!1), [th, fh] = (0, Oh.useState)(null), [Xh, Kh] = (0, Oh.useState)(!1), {
        packId: mh,
        name: Ch,
        description: Yh,
        live: Sh
      } = bh;
      async function ah(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xh;
        oh(!0), fh(null);
        try {
          await hh(), bh()
        } catch (Bh) {
          console.error("Failed to change a shader pack", Bh), fh((0, dh.w)(Bh, kh, "shaderPackListing:ownerActionFailed"))
        } finally {
          oh(!1)
        }
      }
      const Nh = (0, dh.s)(Rh);
      return (0, Ih.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Ih.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: kh("general:manage")
        }), (0, dh.V)(Bh, !(null === Sh || void 0 === Sh || !Sh.renderId), Date.now(), kh).map((hh => (0, Ih.jsxs)("div", {
          className: Vh()("ShaderPackOwnerNotice", {
            Warning: "warning" === hh.tone
          }),
          children: [(0, Ih.jsx)(Qh.b, {
            name: "warning" === hh.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Ih.jsxs)("div", {
            children: [hh.text, hh.detail && (0, Ih.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: hh.detail
            })]
          })]
        }, hh.text))), bh.ban && (0, Ih.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Ih.jsx)(Qh.b, {
            name: "ban"
          }), (0, Ih.jsxs)("div", {
            children: ["Banned by ", bh.ban.byName, " on ", new Date(bh.ban.at).toLocaleString()]
          })]
        }), th && (0, Ih.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: th
        }), (0, Ih.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Ih.jsxs)(Hh._, {
            disabled: nh,
            onClick: () => {
              !async function() {
                const hh = await Lh.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Ch,
                  maxLength: Zh.v,
                  submitText: "general:save",
                  validate: hh => hh.trim().length < Zh.x ? kh("shaderPackListing:nameTooShort", {
                    min: String(Zh.x)
                  }) : null
                }).getResult();
                "notificationTornDown" !== hh && "submit" === (null === hh || void 0 === hh ? void 0 : hh.type) && hh.value.trim() !== Ch && await ah((() => lh.c.updateShaderPack(Rh, {
                  packId: mh,
                  name: hh.value.trim()
                })))
              }()
            },
            children: [(0, Ih.jsx)(Qh.b, {
              name: "pen"
            }), " ", kh("shaderPackListing:rename")]
          }), (0, Ih.jsxs)(Hh._, {
            disabled: nh,
            onClick: () => {
              !async function() {
                const hh = await Lh.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Yh,
                  maxLength: Zh.n,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== hh && "submit" === (null === hh || void 0 === hh ? void 0 : hh.type) && hh.value.trim() !== Yh && await ah((() => lh.c.updateShaderPack(Rh, {
                  packId: mh,
                  description: hh.value.trim()
                })))
              }()
            },
            children: [(0, Ih.jsx)(Qh.b, {
              name: "file-lines"
            }), " ", kh("shaderPackListing:editDescription")]
          }), (0, Ih.jsxs)(Hh._, {
            disabled: nh || Bh.isBanned && !Bh.listed,
            onClick: () => {
              ah((() => lh.c.updateShaderPack(Rh, {
                packId: mh,
                listed: !Bh.listed
              })))
            },
            children: [(0, Ih.jsx)(Qh.b, {
              name: Bh.listed ? "eye-slash" : "eye"
            }), " ", kh(Bh.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Bh.isBanned && (0, Ih.jsxs)(Hh.c, {
            disabled: nh,
            onClick: () => {
              Kh(!Xh)
            },
            children: [(0, Ih.jsx)(Qh.b, {
              name: "upload"
            }), " ", kh("shaderPackListing:uploadVersion")]
          }), (0, Ih.jsxs)(Hh.U, {
            disabled: nh || Bh.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Lh.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await ah((() => lh.c.deleteShaderPack(Rh, mh)), (() => {
                  vh(`${ph.g}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Ih.jsx)(Qh.b, {
              name: "trash-can"
            }), " ", kh("general:delete")]
          }), Nh && (0, Ih.jsxs)(Hh.U, {
            disabled: nh,
            onClick: () => {
              ah((() => lh.c.setShaderPackBanned(Rh, mh, !Bh.isBanned)))
            },
            children: [(0, Ih.jsx)(Qh.b, {
              name: Bh.isBanned ? "circle-check" : "ban"
            }), " ", Bh.isBanned ? "Unban" : "Ban"]
          })]
        }), Xh && (0, Ih.jsx)(Oh.Suspense, {
          fallback: (0, Ih.jsx)(Wh.c, {}),
          children: (0, Ih.jsx)(Jh, {
            existing: {
              packId: mh,
              name: Ch,
              description: Yh
            },
            onPublished: () => {
              Kh(!1), xh()
            }
          })
        })]
      })
    }
    var ah = Bh(66),
      Nh = Bh(2598),
      gh = Bh(1559),
      Fh = Bh(10945),
      sh = Bh(1473),
      qh = Bh(10836),
      zh = Bh(10827),
      ch = Bh(10846),
      Dh = Bh(1546),
      jh = Bh(1916);

    function eh(hh) {
      let {
        item: bh
      } = hh;
      const {
        t: Bh
      } = (0, ih.D)(), [xh] = (0, qh.f)(), [Vh, kh] = (0, Oh.useState)(xh), [vh, Rh] = (0, Oh.useState)(!1), [nh, oh] = (0, Oh.useState)(!1), {
        s3Url: Wh
      } = sh.clientSideServerUrls, {
        width: Th,
        height: Hh
      } = Zh.o.large, th = (0, Zh.r)(Wh, bh, Vh, "large"), {
        renderVersion: fh
      } = bh;
      return (0, Ih.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Ih.jsx)(ch.c, {
          selected: Vh,
          onSelect: hh => {
            kh(hh), Rh(!1)
          },
          imageUrl: hh => (0, Zh.r)(Wh, bh, hh, "thumb")
        }), (0, Ih.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!vh && (0, Ih.jsxs)(Dh.c, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === fh ? void 0 : Bh("shaderPackListing:fullSize"),
            disabled: null === fh,
            onClick: () => {
              oh(!0)
            },
            children: [(0, Ih.jsx)("img", {
              src: th,
              width: Th,
              height: Hh,
              alt: Bh(dh.cb[Vh]),
              draggable: !1
            }), (0, Ih.jsx)(zh.c, {
              item: bh
            })]
          }), !vh && null !== fh && (0, Ih.jsxs)(rh, {
            side: "Right",
            onClick: () => {
              Rh(!0)
            },
            children: [(0, Ih.jsx)(Qh.b, {
              name: "arrows-left-right"
            }), " ", Bh("shaderPackListing:compare")]
          }), vh && null !== fh && (0, Ih.jsx)(Ph, {
            item: bh,
            packUrl: th,
            baselineUrl: (0, Zh.m)(Wh, fh, Vh, "large")
          }), vh && (0, Ih.jsx)(rh, {
            side: "Left",
            onClick: () => {
              Rh(!1)
            },
            children: Bh("shaderPackListing:withPack")
          }), vh && (0, Ih.jsx)(rh, {
            side: "Right",
            onClick: () => {
              Rh(!1)
            },
            children: Bh("shaderPackListing:withoutPack")
          })]
        }), nh && (0, Ih.jsx)(Gh, {
          fullUrl: (0, Zh.r)(Wh, bh, Vh, "full"),
          largeUrl: th,
          alt: Bh(dh.cb[Vh]),
          onClose: () => {
            oh(!1)
          }
        })]
      })
    }

    function Gh(hh) {
      let {
        fullUrl: bh,
        largeUrl: Bh,
        alt: xh,
        onClose: Vh
      } = hh;
      const kh = (0, Oh.useRef)(null);
      return (0, gh.t)("popup", kh, Vh), (0, Oh.useEffect)((() => {
        function hh(hh) {
          "Escape" === hh.key && (hh.stopPropagation(), Vh())
        }
        return window.addEventListener("keydown", hh, !0), () => {
          window.removeEventListener("keydown", hh, !0)
        }
      }), [Vh]), (0, ah.createPortal)((0, Ih.jsxs)("div", {
        ref: kh,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: Vh,
        children: [(0, Ih.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: bh,
          alt: xh,
          draggable: !1,
          style: {
            backgroundImage: `url(${Bh})`
          }
        }), (0, Ih.jsx)(Hh.j, {
          className: "ShaderPackFullSizeClose",
          onClick: Vh
        })]
      }), (0, jh.e)())
    }
    const yh = 5;

    function Ph(hh) {
      let {
        item: bh,
        packUrl: Bh,
        baselineUrl: xh
      } = hh;
      const {
        t: Vh
      } = (0, ih.D)(), [kh, vh] = (0, Oh.useState)(50), Rh = (0, Oh.useRef)(!1), nh = (0, Oh.useRef)(null), {
        width: oh,
        height: Wh
      } = Zh.o.large;

      function Th(hh) {
        vh((bh => (0, Nh.b)(bh + hh, 0, 100)))
      }

      function Hh(hh) {
        const bh = hh.currentTarget.getBoundingClientRect();
        vh((0, Nh.b)((hh.clientX - bh.left) / bh.width * 100, 0, 100))
      }
      return (0, Fh.c)(nh, {
        adjust: hh => {
          Th(hh * yh)
        },
        setFraction: hh => {
          vh(100 * hh)
        },
        endDrag: () => {}
      }), (0, Ih.jsxs)(Dh.c, {
        level: 3,
        surface: "raised",
        ref: nh,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Vh("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(kh),
        style: {
          "--split": `${kh}%`
        },
        onKeyDown: function(hh) {
          const bh = "ArrowLeft" === hh.key ? -yh : "ArrowRight" === hh.key ? yh : 0;
          0 !== bh && (hh.preventDefault(), Th(bh))
        },
        onPointerDown: hh => {
          Rh.current = !0, hh.currentTarget.setPointerCapture(hh.pointerId), Hh(hh)
        },
        onPointerMove: hh => {
          Rh.current && Hh(hh)
        },
        onPointerUp: () => {
          Rh.current = !1
        },
        onPointerCancel: () => {
          Rh.current = !1
        },
        children: [(0, Ih.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: xh,
          width: oh,
          height: Wh,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Bh})`
          }
        }), (0, Ih.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Ih.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Bh,
          width: oh,
          height: Wh,
          alt: "",
          draggable: !1
        }), (0, Ih.jsx)(zh.c, {
          item: bh,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function rh(hh) {
      let {
        side: bh,
        onClick: Bh,
        children: xh
      } = hh;
      return (0, Ih.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${bh}`,
        onClick: Bh,
        children: (0, Ih.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: xh
        })
      })
    }
    var Uh = Bh(10949),
      Ah = Bh(979),
      Mh = Bh(1048),
      Eh = Bh(10922);
    const uh = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function hb(hh) {
      const {
        userContext: bh
      } = (0, wh.e)(), [xh, Vh] = (0, Oh.useState)(null), [kh, vh] = (0, Oh.useState)(!1), [Zh, Rh] = (0, Oh.useState)(!1), [nh, oh] = (0, Oh.useState)(null), Wh = null === hh || void 0 === hh ? void 0 : hh.packId, Th = null === hh || void 0 === hh ? void 0 : hh.sourceHash;
      return (0, Oh.useEffect)((() => {
        if (vh(!1), oh(null), void 0 === Wh) return;
        let hh = !1;
        return Promise.all([(0, Ch.hasUsableWebGpuAdapter)(), (0, Eh.e)()]).then((bh => {
          let [Bh, xh] = bh;
          var kh;
          hh || (Vh(Bh), vh((null === xh || void 0 === xh || null === (kh = xh.listing) || void 0 === kh ? void 0 : kh.packId) === Wh && xh.listing.sourceHash === Th))
        })).catch((bh => {
          console.error("Failed to check whether this shader pack can be used", bh), hh || Vh(!1)
        })), () => {
          hh = !0
        }
      }), [Wh, Th]), {
        webGpuUsable: xh,
        inUse: kh,
        busy: Zh,
        errorKey: nh,
        use: () => {
          null !== hh && async function(hh) {
            Rh(!0), oh(null);
            try {
              const {
                installListedShaderPack: xh
              } = await Promise.all([Bh.e(106), Bh.e(202), Bh.e(203), Bh.e(164)]).then((() => Bh(44330))), Vh = await xh({
                packId: hh.packId,
                sourceHash: hh.sourceHash,
                name: hh.name,
                ownerName: hh.ownerName,
                description: hh.description
              });
              if ("failed" === Vh.kind) return void oh(uh[Vh.reason]);
              vh(!0), lh.c.recordShaderPackDownload(bh, hh.packId).catch((hh => {
                console.error("Failed to count a shader pack's download", hh)
              })), (0, Uh.m)()
            } catch (xh) {
              console.error("Failed to use the shader pack", xh), oh("shaderPack:unexpectedError")
            } finally {
              Rh(!1)
            }
          }(hh)
        }
      }
    }

    function bb(hh) {
      let {
        packUse: bh
      } = hh;
      const {
        t: Bh
      } = (0, ih.D)(), {
        webGpuUsable: xh,
        inUse: Vh,
        busy: kh,
        errorKey: Oh,
        use: vh
      } = bh, Zh = (0, Mh.e)(), Rh = Vh && !Zh;
      return (0, Ih.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Ih.jsxs)(Hh.l, {
          disabled: !0 !== xh || Vh || Zh,
          loading: kh,
          onClick: vh,
          children: [(0, Ih.jsx)(Qh.b, {
            name: Rh ? "check" : "download"
          }), " ", Bh(Rh ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Zh && (0, Ih.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Bh("shaderPack:pausedOnIos")
        }), !Zh && !1 === xh && (0, Ih.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Bh((0, Ah.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Oh && (0, Ih.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Bh(Oh)
        })]
      })
    }

    function Bb() {
      var hh;
      const {
        t: bh
      } = (0, ih.D)(), {
        packId: Bh
      } = (0, vh.t)(), {
        userContext: xh,
        isUserContextUpdating: Zh
      } = (0, wh.e)(), [Rh, nh] = (0, Oh.useState)(null), [Th, th] = (0, Oh.useState)(null), [Xh, Kh] = (0, Oh.useState)(0), Ch = (0, Oh.useRef)(0), {
        label: Yh,
        goBack: Qh
      } = (0, ph.h)();
      (0, mh.c)(Qh), (0, Oh.useEffect)((() => {
        if (Zh || void 0 === Bh) return;
        const hh = ++Ch.current;
        th(null), lh.c.getShaderPack(xh, Bh).then((bh => {
          Ch.current === hh && nh(bh)
        })).catch((bh => {
          Ch.current === hh && (console.error("Failed to get the shader pack", bh), nh(null), th({
            error: bh
          }))
        }))
      }), [Bh, xh, Zh, Xh]);
      const Lh = () => {
          Kh((hh => hh + 1))
        },
        Jh = (null === Rh || void 0 === Rh ? void 0 : Rh.packId) === Bh ? Rh : null,
        ah = (0, qh.i)(),
        Nh = hb(null !== (hh = null === Jh || void 0 === Jh ? void 0 : Jh.live) && void 0 !== hh ? hh : null),
        gh = null !== Jh && void 0 !== Jh && Jh.live ? (0, Ih.jsx)(xb, {
          item: Jh.live,
          favourites: ah,
          packUse: Nh
        }) : null;
      return (0, Ih.jsxs)("article", {
        className: Vh()("ShaderPackInformation AnimFadeIn", (0, kh.o)()),
        children: [null !== Jh && (0, Ih.jsx)(fh.b, {
          meta: (0, oh.V)(Jh.name)
        }), (0, Ih.jsx)(Hh.b, {
          onClick: Qh,
          children: Yh
        }), null === Jh && null === Th && (0, Ih.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Ih.jsx)(Wh.c, {})
        }), null !== Th && (0, Ih.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, dh.w)(Th.error, bh, "shaderPackListing:loadPackFailed"), (0, Ih.jsx)(Hh.c, {
            onClick: Lh,
            children: bh("general:tryAgain")
          })]
        }), null !== Jh && null === Th && (0, Ih.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Ih.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Ih.jsx)("h1", {
              className: "FullyFancyText",
              children: Jh.name
            }), gh]
          }), Jh.live && (0, Ih.jsx)(eh, {
            item: Jh.live
          }), Jh.live && (0, Ih.jsx)(Vb, {
            item: Jh.live,
            ownerPreview: Jh.ownerPreview,
            bloxdhubSlug: Jh.bloxdhubSlug,
            actions: gh
          }), Jh.owner && (0, Ih.jsx)(Sh, {
            details: Jh,
            owner: Jh.owner,
            onChanged: Lh
          })]
        })]
      })
    }

    function xb(hh) {
      let {
        item: bh,
        favourites: Bh,
        packUse: xh
      } = hh;
      const Vh = Bh.isFavourite(bh.packId);
      return (0, Ih.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Ch.featureFlags.settings.canUseShaderPacks && (0, Ih.jsx)(bb, {
          packUse: xh
        }), (0, Ih.jsx)(Hh.y, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Bh.toggle(bh.packId)
          },
          isLiked: !0 === Vh,
          isLoading: null === Vh
        })]
      })
    }

    function Vb(hh) {
      let {
        item: bh,
        ownerPreview: Bh,
        bloxdhubSlug: xh,
        actions: Vh
      } = hh;
      const {
        t: kh
      } = (0, ih.D)(), Oh = (0, Kh.m)(), vh = null === xh ? null : (0, Zh.e)(xh);
      return (0, Ih.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [bh.description && (0, Ih.jsx)("p", {
          className: "ShaderPackDescription",
          children: bh.description
        }), (0, Ih.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Bh || null !== vh) && (0, Ih.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Bh ? (0, Ih.jsxs)(Ih.Fragment, {
              children: [(0, Ih.jsx)(Xh.f, {
                playerSocialPreview: Bh,
                showLocation: !1,
                linkToProfile: !0
              }), null !== vh && (0, Ih.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: vh,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Ih.jsx)("img", {
                  src: Yh,
                  alt: Zh.d
                })
              })]
            }) : (0, Ih.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: vh,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Zh.d, (0, Ih.jsx)("img", {
                src: Yh,
                alt: ""
              })]
            })
          }), dh.A.filter((hh => bh.features.includes(hh))).map((hh => (0, Ih.jsx)(Th.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, dh.I)(hh),
            children: kh(dh.K[hh])
          }, hh)))]
        }), Vh, (0, Ih.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Ih.jsxs)("div", {
            children: [(0, Ih.jsx)("dt", {
              children: kh("shaderPackListing:downloads")
            }), (0, Ih.jsx)("dd", {
              children: (0, Rh.B)(bh.downloads)
            })]
          }), (0, Ih.jsx)(kb, {
            label: kh("shaderPackListing:updated"),
            time: bh.listedUpdatedAt,
            now: Oh
          }), (0, Ih.jsx)(kb, {
            label: kh("shaderPackListing:created"),
            time: bh.publishedAt,
            now: Oh
          }), null !== bh.gpuCost && (0, Ih.jsxs)("div", {
            children: [(0, Ih.jsx)("dt", {
              children: kh("shaderPackListing:lag")
            }), (0, Ih.jsx)("dd", {
              children: kh("shaderPackListing:lagPercent", {
                percent: String((0, dh.R)(bh.gpuCost))
              })
            })]
          }), (0, Ih.jsxs)("div", {
            children: [(0, Ih.jsx)("dt", {
              children: kh("shaderPackListing:size")
            }), (0, Ih.jsx)("dd", {
              children: kh("shaderPackListing:sizeValue", {
                kilobytes: String((0, dh.O)(bh.sourceBytes))
              })
            })]
          }), (0, Ih.jsxs)("div", {
            children: [(0, Ih.jsx)("dt", {
              children: kh("shaderPackListing:files")
            }), (0, Ih.jsx)("dd", {
              children: bh.fileCount
            })]
          })]
        })]
      })
    }

    function kb(hh) {
      let {
        label: bh,
        time: Bh,
        now: xh
      } = hh;
      const {
        t: Vh,
        selectedLanguage: kh
      } = (0, ih.D)(), Oh = new Date(Bh);
      let vh = Oh.toLocaleDateString();
      if (xh - Bh <= 30 * nh.g) {
        const hh = (0, ih.p)(kh.code, "shaderPackListing:timeAgo");
        vh = Vh("shaderPackListing:timeAgo", {
          time: (0, nh.R)(hh, Bh, xh)
        })
      }
      return (0, Ih.jsx)(th.f, {
        tooltipInner: Oh.toLocaleString(),
        children: (0, Ih.jsxs)("div", {
          children: [(0, Ih.jsx)("dt", {
            children: bh
          }), (0, Ih.jsx)("dd", {
            children: vh
          })]
        })
      })
    }
  },
  10981: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      f: () => oh
    });
    var xh = Bh(52);
    const Vh = "data-tab-swipe-ignore",
      kh = {
        [Vh]: ""
      },
      Oh = 60,
      vh = 2.5,
      Zh = 700,
      Rh = 24,
      nh = `input, textarea, select, [contenteditable], [${Vh}]`;

    function oh(hh, bh, Bh) {
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh, (0, xh.useEffect)((() => {
        const Bh = hh.current;
        if (!bh || null === Bh) return;
        let xh = null;
        const kh = hh => {
            xh = null;
            const bh = hh.touches[0];
            1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
              x: bh.clientX,
              y: bh.clientY,
              time: hh.timeStamp,
              target: hh.target
            })
          },
          oh = hh => {
            const bh = xh;
            if (xh = null, null === bh || hh.touches.length > 0 || hh.timeStamp - bh.time > Zh) return;
            const kh = hh.changedTouches[0],
              Rh = kh.clientX - bh.x,
              nh = kh.clientY - bh.y;
            Math.abs(Rh) >= Oh && Math.abs(Rh) >= vh * Math.abs(nh) && ! function(hh, bh) {
              for (let Bh = hh; null !== Bh && Bh !== bh; Bh = Bh.parentElement)
                if (Bh.scrollWidth > Bh.clientWidth + 1) {
                  const hh = getComputedStyle(Bh).overflowX;
                  if ("auto" === hh || "scroll" === hh) return !0
                } return !1
            }(bh.target, Bh) && Vh.current(Rh < 0 ? 1 : -1)
          },
          Wh = () => {
            xh = null
          };
        return Bh.addEventListener("touchstart", kh, {
          passive: !0
        }), Bh.addEventListener("touchend", oh, {
          passive: !0
        }), Bh.addEventListener("touchcancel", Wh, {
          passive: !0
        }), () => {
          Bh.removeEventListener("touchstart", kh), Bh.removeEventListener("touchend", oh), Bh.removeEventListener("touchcancel", Wh)
        }
      }), [hh, bh])
    }
  },
  10945: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      c: () => Oh
    });
    var xh = Bh(52);
    const Vh = new WeakMap,
      kh = hh => {
        var bh;
        const Bh = hh.closest("[data-pad-slider]");
        return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
      },
      Oh = (hh, bh) => {
        const Bh = (0, xh.useRef)(bh);
        Bh.current = bh, (0, xh.useEffect)((() => {
          if (hh.current) return ((hh, bh) => (Vh.set(hh, bh), () => {
            Vh.get(hh) === bh && Vh.delete(hh)
          }))(hh.current, {
            adjust: hh => {
              Bh.current.adjust(hh)
            },
            setFraction: hh => {
              Bh.current.setFraction(hh)
            },
            endDrag: () => {
              Bh.current.endDrag()
            }
          })
        }), [hh])
      }
  },
  10922: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      e: () => kh
    });
    var xh = Bh(34);
    const Vh = "shaderPack";
    async function kh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);