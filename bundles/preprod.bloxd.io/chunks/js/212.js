export const id = 212;
export const ids = [212];
export const modules = {
  11133: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => um,
      g: () => km,
      h: () => Pm,
      l: () => Zm
    });
    var am = Qm(54),
      Xm = Qm(11136),
      Om = Qm(7469),
      nm = Qm(1809),
      gm = Qm(5911),
      Ym = Qm(1349),
      cm = Qm.n(Ym),
      Km = Qm(16),
      ym = Qm(2162),
      em = Qm(1805),
      Fm = Qm(2403),
      bm = Qm(11124),
      Vm = Qm(11161),
      Dm = Qm(1375);

    function um(mm) {
      let {
        label: xm,
        onClick: Qm,
        checked: am,
        circleInfoText: Xm,
        className: gm,
        disabled: Ym,
        note: Km
      } = mm;
      return (0, Dm.jsxs)("div", {
        "aria-disabled": Ym || void 0,
        "data-pad-focusable": !0,
        className: cm()("SettingBox CheckboxContainer", {
          [gm]: gm,
          SettingBoxDisabled: Ym
        }),
        onClick: () => {
          Ym || Qm(!am)
        },
        children: [(0, Dm.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Dm.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Dm.jsx)(Om.c, {
              className: "SettingsCheckbox",
              checked: am,
              disabled: Ym,
              onChange: () => {}
            })
          }), (0, Dm.jsxs)("div", {
            className: "CheckboxText",
            children: [xm, Xm && (0, Dm.jsx)("span", {
              onClick: mm => mm.stopPropagation(),
              children: (0, Dm.jsx)(nm.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Xm
              })
            })]
          })]
        }), Km && (0, Dm.jsx)("div", {
          className: "SettingNote",
          children: Km
        })]
      })
    }

    function Pm(mm) {
      let {
        name: xm,
        onChange: Qm,
        min: Xm,
        max: Om,
        step: gm,
        initValue: Ym,
        circleInfoText: Km,
        format: ym,
        formatLabel: em = ym,
        className: Fm,
        padStep: bm,
        disabled: Vm = !1,
        selectableMax: um,
        cappedNote: Pm,
        cappedNoteOnPush: tm = !1,
        note: Jm,
        onChangeComplete: Zm,
        labelAction: km
      } = mm;
      const [om, Sm] = (0, am.useState)(Ym), Tm = (0, am.useRef)(Ym), [rm, dm] = (0, am.useState)(!1);
      (0, am.useEffect)((() => {
        Ym !== Tm.current && dm(!1), Tm.current = Ym, Sm(Ym)
      }), [Ym]), (0, am.useEffect)((() => {
        dm(!1)
      }), [um]);
      const sm = void 0 !== um && um < Om,
        Gm = sm ? {
          "--slider-selectable": (um - Xm) / (Om - Xm)
        } : void 0,
        fm = sm && Pm && (!tm || rm) ? Pm : Jm,
        hm = (0, Dm.jsxs)("div", {
          className: "SliderText",
          children: [`${xm}: ${em?em(om):om}`, Km && (0, Dm.jsx)(nm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Km
          })]
        });
      return (0, Dm.jsxs)("div", {
        className: cm()("SettingBox SettingsSliderDiv", {
          [Fm]: Fm,
          SettingBoxDisabled: Vm,
          SliderCapped: sm
        }),
        style: Gm,
        children: [void 0 === km && hm, void 0 !== km && (0, Dm.jsxs)("div", {
          className: "SliderHeader",
          children: [hm, km]
        }), (0, Dm.jsx)("div", {
          className: "SliderDiv",
          children: (0, Dm.jsx)(Am, {
            value: om,
            min: Xm,
            max: Om,
            step: gm,
            onChange: mm => {
              if (sm && mm > um && dm(!0), sm && mm >= um && om === um) return;
              const xm = sm ? Math.min(mm, um) : mm;
              sm && xm < um && dm(!1), Tm.current = xm, Sm(xm), Qm(xm)
            },
            onChangeComplete: Zm && (() => {
              Zm(Tm.current)
            }),
            format: ym,
            padStep: bm,
            disabled: Vm
          })
        }), fm && (0, Dm.jsx)("div", {
          className: "SettingNote",
          children: fm
        })]
      })
    }
    const tm = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Jm(mm) {
      var xm;
      return (null !== (xm = String(mm).split(".")[1]) && void 0 !== xm ? xm : "").length
    }

    function Am(mm) {
      let {
        value: xm,
        min: Qm,
        max: Om,
        step: nm,
        onChange: gm,
        orientation: Ym,
        reverse: cm,
        setIsChanging: Km,
        tooltip: ym,
        labels: em,
        handleLabel: Fm,
        format: um,
        onChangeStart: Pm,
        onChangeComplete: Am,
        padStep: Zm,
        disabled: km = !1
      } = mm;
      const om = (0, am.useRef)(null),
        Sm = (0, am.useRef)(null);
      (0, am.useLayoutEffect)((() => {
        var mm, xm, Qm;
        const am = null !== (mm = null === (xm = om.current) || void 0 === xm ? void 0 : xm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
        null === am || void 0 === am || am.setAttribute("data-pad-slider", ""), null === am || void 0 === am || am.setAttribute("data-pad-focusable", ""), null === am || void 0 === am || null === (Qm = am.querySelector(".rangeslider__handle")) || void 0 === Qm || Qm.setAttribute("data-pad-slider-handle", ""), Sm.current = am
      }), []), (0, am.useLayoutEffect)((() => {
        var mm, xm;
        km ? null === (mm = Sm.current) || void 0 === mm || mm.setAttribute("aria-disabled", "true") : null === (xm = Sm.current) || void 0 === xm || xm.removeAttribute("aria-disabled")
      }), [km]);
      const Tm = Math.max(Jm(nm), Jm(Qm)),
        rm = mm => {
          if (mm >= Om) return Om;
          if (mm <= Qm) return Qm;
          const xm = Number((Math.round((mm - Qm) / nm) * nm + Qm).toFixed(Tm));
          return Math.min(Om, Math.max(Qm, xm))
        },
        dm = (0, am.useRef)(Am);
      dm.current = Am, (0, am.useEffect)((() => {
        const mm = om.current;
        if (!mm) return;
        const xm = mm => {
          var xm;
          tm.has(mm.key) && (null === (xm = dm.current) || void 0 === xm || xm.call(dm))
        };
        return mm.addEventListener("keyup", xm), () => {
          mm.removeEventListener("keyup", xm)
        }
      }), []);
      const sm = (0, am.useRef)(null),
        Gm = (0, am.useRef)((() => {}));
      Gm.current = () => {
        null === Km || void 0 === Km || Km(!1), null === Am || void 0 === Am || Am()
      }, (0, am.useLayoutEffect)((() => {
        const mm = sm.current,
          xm = om.current;
        let Qm = !1;
        const am = () => {
            mm.state.active && mm.handleEnd()
          },
          Xm = mm => {
            Qm = Array.from(mm.touches).some((mm => mm.target instanceof Node && xm.contains(mm.target))), "touchcancel" !== mm.type || Qm || am()
          },
          Om = () => {
            Qm || document.hasFocus() || am()
          },
          nm = mm => {
            Qm || mm.buttons !== 1 << [0, 2, 1][mm.button] || am()
          };
        return xm.addEventListener("touchstart", Xm, !0), xm.addEventListener("touchend", Xm, !0), xm.addEventListener("touchcancel", Xm, !0), window.addEventListener("blur", Om), document.addEventListener("mousedown", nm, !0), () => {
          xm.removeEventListener("touchstart", Xm, !0), xm.removeEventListener("touchend", Xm, !0), xm.removeEventListener("touchcancel", Xm, !0), window.removeEventListener("blur", Om), document.removeEventListener("mousedown", nm, !0), document.removeEventListener("mousemove", mm.handleDrag), document.removeEventListener("mouseup", mm.handleEnd), mm.state.active && Gm.current()
        }
      }), []);
      const fm = (0, am.useRef)(!1);
      return (0, bm.f)(Sm, {
        adjust: mm => {
          if (km) return;
          const am = null !== Zm && void 0 !== Zm ? Zm : Math.max(nm, Math.round((Om - Qm) / 20 / nm) * nm),
            Xm = rm(xm + mm * am * (cm ? -1 : 1));
          Xm !== xm && (null === Pm || void 0 === Pm || Pm(), gm(Xm), null === Am || void 0 === Am || Am())
        },
        setFraction: mm => {
          if (km) return;
          const am = rm(Qm + (cm ? 1 - mm : mm) * (Om - Qm));
          am !== xm && (fm.current || (fm.current = !0, null === Pm || void 0 === Pm || Pm()), gm(am))
        },
        endDrag: () => {
          fm.current && (fm.current = !1, null === Am || void 0 === Am || Am())
        }
      }), (0, Dm.jsx)("div", {
        ref: om,
        style: {
          display: "contents"
        },
        ...Vm.c,
        children: (0, Dm.jsx)(Xm.b, {
          ref: sm,
          value: xm,
          min: Qm,
          max: Om,
          step: nm,
          onChange: (mm, xm) => {
            if ("keydown" !== xm.type) {
              if ("mousemove" === xm.type && 0 === xm.buttons) return void sm.current.handleEnd();
              if (sm.current.state.limit <= 0) return
            }
            gm(rm(mm))
          },
          orientation: Ym,
          reverse: cm,
          tooltip: ym,
          labels: em,
          handleLabel: Fm,
          format: um,
          onChangeStart: () => {
            null === Pm || void 0 === Pm || Pm(), null === Km || void 0 === Km || Km(!0)
          },
          onChangeComplete: () => {
            Gm.current()
          }
        })
      })
    }
    async function Zm() {
      const mm = em.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Km.e.get("gameState") || (0, ym.s)() ? "confirm" : "cancel"
      });
      !0 === await mm.getResult() && (0, Fm.reloadBloxd)()
    }

    function km(mm) {
      let {
        label: xm,
        options: Qm,
        value: am,
        onChange: Xm,
        circleInfoText: Om,
        note: Ym
      } = mm;
      return (0, Dm.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Dm.jsxs)("div", {
          className: "SliderText",
          children: [xm, Om && (0, Dm.jsx)(nm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Om
          })]
        }), (0, Dm.jsx)(gm.d, {
          ariaLabel: xm,
          options: Qm,
          value: am,
          onChange: Xm
        }), Ym && (0, Dm.jsx)("div", {
          className: "SettingNote",
          children: Ym
        })]
      })
    }
  },
  11110: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => ax
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(7907),
      nm = Qm(54),
      gm = Qm(2014),
      Ym = Qm(11011),
      cm = Qm(715),
      Km = Qm(135),
      ym = Qm(2042),
      em = Qm(1949),
      Fm = Qm(2007),
      bm = Qm(1934),
      Vm = Qm(1809),
      Dm = Qm(2127),
      um = Qm(3392),
      Pm = Qm(3980),
      tm = Qm(7705),
      Jm = Qm(1394),
      Am = Qm(1994),
      Zm = Qm(89),
      km = Qm(1469);
    const om = Qm.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Sm = Qm(1835),
      Tm = Qm(1805),
      rm = Qm(7966),
      dm = Qm(11007),
      sm = Qm(1375);
    const Gm = (0, nm.lazy)((() => Promise.all([Qm.e(156), Qm.e(107), Qm.e(203), Qm.e(204), Qm.e(163), Qm.e(716)]).then((() => Qm(11032))).then((mm => ({
      default: mm.ShaderPackPublishForm
    })))));

    function fm(mm) {
      let {
        details: xm,
        owner: Qm,
        onChanged: am
      } = mm;
      const {
        t: Om
      } = (0, km.A)(), gm = (0, Fm.useNavigatePreserveSearch)(), {
        userContext: cm
      } = (0, Jm.d)(), [Km, ym] = (0, nm.useState)(!1), [Vm, Dm] = (0, nm.useState)(null), [um, Pm] = (0, nm.useState)(!1), {
        packId: tm,
        name: Zm,
        description: om,
        live: fm
      } = xm;
      async function hm(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am;
        ym(!0), Dm(null);
        try {
          await mm(), xm()
        } catch (Qm) {
          console.error("Failed to change a shader pack", Qm), Dm((0, dm.t)(Qm, Om, "shaderPackListing:ownerActionFailed"))
        } finally {
          ym(!1)
        }
      }
      const Um = (0, dm.n)(cm);
      return (0, sm.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, sm.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Om("general:manage")
        }), (0, dm.O)(Qm, !(null === fm || void 0 === fm || !fm.renderId), Date.now(), Om).map((mm => (0, sm.jsxs)("div", {
          className: Xm()("ShaderPackOwnerNotice", {
            Warning: "warning" === mm.tone
          }),
          children: [(0, sm.jsx)(Sm.d, {
            name: "warning" === mm.tone ? "triangle-exclamation" : "circle-info"
          }), (0, sm.jsxs)("div", {
            children: [mm.text, mm.detail && (0, sm.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: mm.detail
            })]
          })]
        }, mm.text))), xm.ban && (0, sm.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, sm.jsx)(Sm.d, {
            name: "ban"
          }), (0, sm.jsxs)("div", {
            children: ["Banned by ", xm.ban.byName, " on ", new Date(xm.ban.at).toLocaleString()]
          })]
        }), Vm && (0, sm.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Vm
        }), (0, sm.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, sm.jsxs)(bm._, {
            disabled: Km,
            onClick: () => {
              !async function() {
                const mm = await Tm.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Zm,
                  maxLength: Ym.H,
                  submitText: "general:save",
                  validate: mm => mm.trim().length < Ym.J ? Om("shaderPackListing:nameTooShort", {
                    min: String(Ym.J)
                  }) : null
                }).getResult();
                "notificationTornDown" !== mm && "submit" === (null === mm || void 0 === mm ? void 0 : mm.type) && mm.value.trim() !== Zm && await hm((() => Am.b.updateShaderPack(cm, {
                  packId: tm,
                  name: mm.value.trim()
                })))
              }()
            },
            children: [(0, sm.jsx)(Sm.d, {
              name: "pen"
            }), " ", Om("shaderPackListing:rename")]
          }), (0, sm.jsxs)(bm._, {
            disabled: Km,
            onClick: () => {
              !async function() {
                const mm = await Tm.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: om,
                  maxLength: Ym.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== mm && "submit" === (null === mm || void 0 === mm ? void 0 : mm.type) && mm.value.trim() !== om && await hm((() => Am.b.updateShaderPack(cm, {
                  packId: tm,
                  description: mm.value.trim()
                })))
              }()
            },
            children: [(0, sm.jsx)(Sm.d, {
              name: "file-lines"
            }), " ", Om("shaderPackListing:editDescription")]
          }), (0, sm.jsxs)(bm._, {
            disabled: Km || Qm.isBanned && !Qm.listed,
            onClick: () => {
              hm((() => Am.b.updateShaderPack(cm, {
                packId: tm,
                listed: !Qm.listed
              })))
            },
            children: [(0, sm.jsx)(Sm.d, {
              name: Qm.listed ? "eye-slash" : "eye"
            }), " ", Om(Qm.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Qm.isBanned && (0, sm.jsxs)(bm.f, {
            disabled: Km,
            onClick: () => {
              Pm(!um)
            },
            children: [(0, sm.jsx)(Sm.d, {
              name: "upload"
            }), " ", Om("shaderPackListing:uploadVersion")]
          }), (0, sm.jsxs)(bm.V, {
            disabled: Km || Qm.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Tm.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await hm((() => Am.b.deleteShaderPack(cm, tm)), (() => {
                  gm(`${rm.f}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, sm.jsx)(Sm.d, {
              name: "trash-can"
            }), " ", Om("general:delete")]
          }), Um && (0, sm.jsxs)(bm.V, {
            disabled: Km,
            onClick: () => {
              hm((() => Am.b.setShaderPackBanned(cm, tm, !Qm.isBanned)))
            },
            children: [(0, sm.jsx)(Sm.d, {
              name: Qm.isBanned ? "circle-check" : "ban"
            }), " ", Qm.isBanned ? "Unban" : "Ban"]
          })]
        }), um && (0, sm.jsx)(nm.Suspense, {
          fallback: (0, sm.jsx)(em.c, {}),
          children: (0, sm.jsx)(Gm, {
            existing: {
              packId: tm,
              name: Zm,
              description: om
            },
            onPublished: () => {
              Pm(!1), am()
            }
          })
        })]
      })
    }
    var hm = Qm(63),
      Um = Qm(2651),
      Nm = Qm(1541),
      wm = Qm(11124),
      Im = Qm(1485),
      Em = Qm(11018),
      Bm = Qm(11013),
      pm = Qm(11025),
      lm = Qm(1523),
      Mm = Qm(1929);

    function im(mm) {
      let {
        item: xm
      } = mm;
      const {
        t: Qm
      } = (0, km.A)(), [am] = (0, Em.d)(), [Xm, Om] = (0, nm.useState)(am), [gm, cm] = (0, nm.useState)(!1), [Km, ym] = (0, nm.useState)(!1), {
        s3Url: em
      } = Im.clientSideServerUrls, {
        width: Fm,
        height: bm
      } = Ym.w.large, Vm = (0, Ym.z)(em, xm, Xm, "large"), {
        renderVersion: Dm
      } = xm;
      return (0, sm.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, sm.jsx)(pm.b, {
          selected: Xm,
          onSelect: mm => {
            Om(mm), cm(!1)
          },
          imageUrl: mm => (0, Ym.z)(em, xm, mm, "thumb")
        }), (0, sm.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!gm && (0, sm.jsxs)(lm.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Dm ? void 0 : Qm("shaderPackListing:fullSize"),
            disabled: null === Dm,
            onClick: () => {
              ym(!0)
            },
            children: [(0, sm.jsx)("img", {
              src: Vm,
              width: Fm,
              height: bm,
              alt: Qm(dm.X[Xm]),
              draggable: !1
            }), (0, sm.jsx)(Bm.b, {
              item: xm
            })]
          }), !gm && null !== Dm && (0, sm.jsxs)(zm, {
            side: "Right",
            onClick: () => {
              cm(!0)
            },
            children: [(0, sm.jsx)(Sm.d, {
              name: "arrows-left-right"
            }), " ", Qm("shaderPackListing:compare")]
          }), gm && null !== Dm && (0, sm.jsx)(qm, {
            item: xm,
            packUrl: Vm,
            baselineUrl: (0, Ym.r)(em, Dm, Xm, "large")
          }), gm && (0, sm.jsx)(zm, {
            side: "Left",
            onClick: () => {
              cm(!1)
            },
            children: Qm("shaderPackListing:withPack")
          }), gm && (0, sm.jsx)(zm, {
            side: "Right",
            onClick: () => {
              cm(!1)
            },
            children: Qm("shaderPackListing:withoutPack")
          })]
        }), Km && (0, sm.jsx)(Wm, {
          fullUrl: (0, Ym.z)(em, xm, Xm, "full"),
          largeUrl: Vm,
          alt: Qm(dm.X[Xm]),
          onClose: () => {
            ym(!1)
          }
        })]
      })
    }

    function Wm(mm) {
      let {
        fullUrl: xm,
        largeUrl: Qm,
        alt: am,
        onClose: Xm
      } = mm;
      const Om = (0, nm.useRef)(null);
      return (0, Nm.w)("popup", Om, Xm), (0, nm.useEffect)((() => {
        function mm(mm) {
          "Escape" === mm.key && (mm.stopPropagation(), Xm())
        }
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), [Xm]), (0, hm.createPortal)((0, sm.jsxs)("div", {
        ref: Om,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: Xm,
        children: [(0, sm.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: xm,
          alt: am,
          draggable: !1,
          style: {
            backgroundImage: `url(${Qm})`
          }
        }), (0, sm.jsx)(bm.h, {
          className: "ShaderPackFullSizeClose",
          onClick: Xm
        })]
      }), (0, Mm.g)())
    }
    const jm = 5;

    function qm(mm) {
      let {
        item: xm,
        packUrl: Qm,
        baselineUrl: am
      } = mm;
      const {
        t: Xm
      } = (0, km.A)(), [Om, gm] = (0, nm.useState)(50), cm = (0, nm.useRef)(!1), Km = (0, nm.useRef)(null), {
        width: ym,
        height: em
      } = Ym.w.large;

      function Fm(mm) {
        gm((xm => (0, Um.b)(xm + mm, 0, 100)))
      }

      function bm(mm) {
        const xm = mm.currentTarget.getBoundingClientRect();
        gm((0, Um.b)((mm.clientX - xm.left) / xm.width * 100, 0, 100))
      }
      return (0, wm.f)(Km, {
        adjust: mm => {
          Fm(mm * jm)
        },
        setFraction: mm => {
          gm(100 * mm)
        },
        endDrag: () => {}
      }), (0, sm.jsxs)(lm.e, {
        level: 3,
        surface: "raised",
        ref: Km,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": Xm("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Om),
        style: {
          "--split": `${Om}%`
        },
        onKeyDown: function(mm) {
          const xm = "ArrowLeft" === mm.key ? -jm : "ArrowRight" === mm.key ? jm : 0;
          0 !== xm && (mm.preventDefault(), Fm(xm))
        },
        onPointerDown: mm => {
          cm.current = !0, mm.currentTarget.setPointerCapture(mm.pointerId), bm(mm)
        },
        onPointerMove: mm => {
          cm.current && bm(mm)
        },
        onPointerUp: () => {
          cm.current = !1
        },
        onPointerCancel: () => {
          cm.current = !1
        },
        children: [(0, sm.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: am,
          width: ym,
          height: em,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Qm})`
          }
        }), (0, sm.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, sm.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Qm,
          width: ym,
          height: em,
          alt: "",
          draggable: !1
        }), (0, sm.jsx)(Bm.b, {
          item: xm,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function zm(mm) {
      let {
        side: xm,
        onClick: Qm,
        children: am
      } = mm;
      return (0, sm.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${xm}`,
        onClick: Qm,
        children: (0, sm.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: am
        })
      })
    }
    var Lm = Qm(11133),
      Cm = Qm(989),
      Rm = Qm(1063),
      Hm = Qm(11097);
    const mx = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function xx(mm) {
      const {
        userContext: xm
      } = (0, Jm.d)(), [am, Xm] = (0, nm.useState)(null), [Om, gm] = (0, nm.useState)(!1), [Ym, cm] = (0, nm.useState)(!1), [Km, ym] = (0, nm.useState)(null), em = null === mm || void 0 === mm ? void 0 : mm.packId, Fm = null === mm || void 0 === mm ? void 0 : mm.sourceHash;
      return (0, nm.useEffect)((() => {
        if (gm(!1), ym(null), void 0 === em) return;
        let mm = !1;
        return Promise.all([(0, Zm.hasUsableWebGpuAdapter)(), (0, Hm.d)()]).then((xm => {
          let [Qm, am] = xm;
          var Om;
          mm || (Xm(Qm), gm((null === am || void 0 === am || null === (Om = am.listing) || void 0 === Om ? void 0 : Om.packId) === em && am.listing.sourceHash === Fm))
        })).catch((xm => {
          console.error("Failed to check whether this shader pack can be used", xm), mm || Xm(!1)
        })), () => {
          mm = !0
        }
      }), [em, Fm]), {
        webGpuUsable: am,
        inUse: Om,
        busy: Ym,
        errorKey: Km,
        use: () => {
          null !== mm && async function(mm) {
            cm(!0), ym(null);
            try {
              const {
                installListedShaderPack: am
              } = await Promise.all([Qm.e(107), Qm.e(203), Qm.e(204), Qm.e(165)]).then((() => Qm(44316))), Xm = await am({
                packId: mm.packId,
                sourceHash: mm.sourceHash,
                name: mm.name,
                ownerName: mm.ownerName,
                description: mm.description
              });
              if ("failed" === Xm.kind) return void ym(mx[Xm.reason]);
              gm(!0), Am.b.recordShaderPackDownload(xm, mm.packId).catch((mm => {
                console.error("Failed to count a shader pack's download", mm)
              })), (0, Lm.l)()
            } catch (am) {
              console.error("Failed to use the shader pack", am), ym("shaderPack:unexpectedError")
            } finally {
              cm(!1)
            }
          }(mm)
        }
      }
    }

    function Qx(mm) {
      let {
        packUse: xm
      } = mm;
      const {
        t: Qm
      } = (0, km.A)(), {
        webGpuUsable: am,
        inUse: Xm,
        busy: Om,
        errorKey: nm,
        use: gm
      } = xm, Ym = (0, Rm.c)(), cm = Xm && !Ym;
      return (0, sm.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, sm.jsxs)(bm.l, {
          disabled: !0 !== am || Xm || Ym,
          loading: Om,
          onClick: gm,
          children: [(0, sm.jsx)(Sm.d, {
            name: cm ? "check" : "download"
          }), " ", Qm(cm ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Ym && (0, sm.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Qm("shaderPack:pausedOnIos")
        }), !Ym && !1 === am && (0, sm.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Qm((0, Cm.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), nm && (0, sm.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Qm(nm)
        })]
      })
    }

    function ax() {
      var mm;
      const {
        t: xm
      } = (0, km.A)(), {
        packId: Qm
      } = (0, gm.C)(), {
        userContext: am,
        isUserContextUpdating: Ym
      } = (0, Jm.d)(), [cm, Km] = (0, nm.useState)(null), [Fm, Vm] = (0, nm.useState)(null), [um, Pm] = (0, nm.useState)(0), Zm = (0, nm.useRef)(0), {
        label: om,
        goBack: Sm
      } = (0, rm.i)();
      (0, tm.c)(Sm), (0, nm.useEffect)((() => {
        if (Ym || void 0 === Qm) return;
        const mm = ++Zm.current;
        Vm(null), Am.b.getShaderPack(am, Qm).then((xm => {
          Zm.current === mm && Km(xm)
        })).catch((xm => {
          Zm.current === mm && (console.error("Failed to get the shader pack", xm), Km(null), Vm({
            error: xm
          }))
        }))
      }), [Qm, am, Ym, um]);
      const Tm = () => {
          Pm((mm => mm + 1))
        },
        Gm = (null === cm || void 0 === cm ? void 0 : cm.packId) === Qm ? cm : null,
        hm = (0, Em.g)(),
        Um = xx(null !== (mm = null === Gm || void 0 === Gm ? void 0 : Gm.live) && void 0 !== mm ? mm : null),
        Nm = null !== Gm && void 0 !== Gm && Gm.live ? (0, sm.jsx)(Xx, {
          item: Gm.live,
          favourites: hm,
          packUse: Um
        }) : null;
      return (0, sm.jsxs)("article", {
        className: Xm()("ShaderPackInformation AnimFadeIn", (0, Om.o)()),
        children: [null !== Gm && (0, sm.jsx)(Dm.b, {
          meta: (0, ym.V)(Gm.name)
        }), (0, sm.jsx)(bm.e, {
          padBack: !0,
          onClick: Sm,
          children: om
        }), null === Gm && null === Fm && (0, sm.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, sm.jsx)(em.c, {})
        }), null !== Fm && (0, sm.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, dm.t)(Fm.error, xm, "shaderPackListing:loadPackFailed"), (0, sm.jsx)(bm.f, {
            onClick: Tm,
            children: xm("general:tryAgain")
          })]
        }), null !== Gm && null === Fm && (0, sm.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, sm.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, sm.jsx)("h1", {
              className: "FullyFancyText",
              children: Gm.name
            }), Nm]
          }), Gm.live && (0, sm.jsx)(im, {
            item: Gm.live
          }), Gm.live && (0, sm.jsx)(Ox, {
            item: Gm.live,
            ownerPreview: Gm.ownerPreview,
            bloxdhubSlug: Gm.bloxdhubSlug,
            actions: Nm
          }), Gm.owner && (0, sm.jsx)(fm, {
            details: Gm,
            owner: Gm.owner,
            onChanged: Tm
          })]
        })]
      })
    }

    function Xx(mm) {
      let {
        item: xm,
        favourites: Qm,
        packUse: am
      } = mm;
      const Xm = Qm.isFavourite(xm.packId);
      return (0, sm.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Zm.featureFlags.settings.canUseShaderPacks && (0, sm.jsx)(Qx, {
          packUse: am
        }), (0, sm.jsx)(bm.B, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Qm.toggle(xm.packId)
          },
          isLiked: !0 === Xm,
          isLoading: null === Xm
        })]
      })
    }

    function Ox(mm) {
      let {
        item: xm,
        ownerPreview: Qm,
        bloxdhubSlug: am,
        actions: Xm
      } = mm;
      const {
        t: Om
      } = (0, km.A)(), nm = (0, Pm.m)(), gm = null === am ? null : (0, Ym.f)(am);
      return (0, sm.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [xm.description && (0, sm.jsx)("p", {
          className: "ShaderPackDescription",
          children: xm.description
        }), (0, sm.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Qm || null !== gm) && (0, sm.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Qm ? (0, sm.jsxs)(sm.Fragment, {
              children: [(0, sm.jsx)(um.f, {
                playerSocialPreview: Qm,
                showLocation: !1,
                linkToProfile: !0,
                fullEffect: !0
              }), null !== gm && (0, sm.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: gm,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, sm.jsx)("img", {
                  src: om,
                  alt: Ym.b
                })
              })]
            }) : (0, sm.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: gm,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Ym.b, (0, sm.jsx)("img", {
                src: om,
                alt: ""
              })]
            })
          }), dm.v.filter((mm => xm.features.includes(mm))).map((mm => (0, sm.jsx)(Fm.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, dm.C)(mm),
            children: Om(dm.F[mm])
          }, mm)))]
        }), Xm, (0, sm.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, sm.jsxs)("div", {
            children: [(0, sm.jsx)("dt", {
              children: Om("shaderPackListing:downloads")
            }), (0, sm.jsx)("dd", {
              children: (0, cm.E)(xm.downloads)
            })]
          }), (0, sm.jsx)(nx, {
            label: Om("shaderPackListing:updated"),
            time: xm.listedUpdatedAt,
            now: nm
          }), (0, sm.jsx)(nx, {
            label: Om("shaderPackListing:created"),
            time: xm.publishedAt,
            now: nm
          }), null !== xm.gpuCost && (0, sm.jsxs)("div", {
            children: [(0, sm.jsx)("dt", {
              children: Om("shaderPackListing:lag")
            }), (0, sm.jsx)("dd", {
              children: Om("shaderPackListing:lagPercent", {
                percent: String((0, dm.K)(xm.gpuCost))
              })
            })]
          }), (0, sm.jsxs)("div", {
            children: [(0, sm.jsx)("dt", {
              children: Om("shaderPackListing:size")
            }), (0, sm.jsx)("dd", {
              children: Om("shaderPackListing:sizeValue", {
                kilobytes: String((0, dm.G)(xm.sourceBytes))
              })
            })]
          }), (0, sm.jsxs)("div", {
            children: [(0, sm.jsx)("dt", {
              children: Om("shaderPackListing:files")
            }), (0, sm.jsx)("dd", {
              children: xm.fileCount
            })]
          })]
        })]
      })
    }

    function nx(mm) {
      let {
        label: xm,
        time: Qm,
        now: am
      } = mm;
      const {
        t: Xm,
        selectedLanguage: Om
      } = (0, km.A)(), nm = new Date(Qm);
      let gm = nm.toLocaleDateString();
      if (am - Qm <= 30 * Km.e) {
        const mm = (0, km.n)(Om.code, "shaderPackListing:timeAgo");
        gm = Xm("shaderPackListing:timeAgo", {
          time: (0, Km.K)(mm, Qm, am)
        })
      }
      return (0, sm.jsx)(Vm.g, {
        tooltipInner: nm.toLocaleString(),
        children: (0, sm.jsxs)("div", {
          children: [(0, sm.jsx)("dt", {
            children: xm
          }), (0, sm.jsx)("dd", {
            children: gm
          })]
        })
      })
    }
  },
  11161: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      e: () => ym
    });
    var am = Qm(54);
    const Xm = "data-tab-swipe-ignore",
      Om = {
        [Xm]: ""
      },
      nm = 60,
      gm = 2.5,
      Ym = 700,
      cm = 24,
      Km = `input, textarea, select, [contenteditable], [${Xm}]`;

    function ym(mm, xm, Qm) {
      const Xm = (0, am.useRef)(Qm);
      Xm.current = Qm, (0, am.useEffect)((() => {
        const Qm = mm.current;
        if (!xm || null === Qm) return;
        let am = null;
        const Om = mm => {
            am = null;
            const xm = mm.touches[0];
            1 !== mm.touches.length || !(mm.target instanceof Element) || xm.clientX < cm || xm.clientX > window.innerWidth - cm || null !== mm.target.closest(Km) || (am = {
              x: xm.clientX,
              y: xm.clientY,
              time: mm.timeStamp,
              target: mm.target
            })
          },
          ym = mm => {
            const xm = am;
            if (am = null, null === xm || mm.touches.length > 0 || mm.timeStamp - xm.time > Ym) return;
            const Om = mm.changedTouches[0],
              cm = Om.clientX - xm.x,
              Km = Om.clientY - xm.y;
            Math.abs(cm) >= nm && Math.abs(cm) >= gm * Math.abs(Km) && ! function(mm, xm) {
              for (let Qm = mm; null !== Qm && Qm !== xm; Qm = Qm.parentElement)
                if (Qm.scrollWidth > Qm.clientWidth + 1) {
                  const mm = getComputedStyle(Qm).overflowX;
                  if ("auto" === mm || "scroll" === mm) return !0
                } return !1
            }(xm.target, Qm) && Xm.current(cm < 0 ? 1 : -1)
          },
          em = () => {
            am = null
          };
        return Qm.addEventListener("touchstart", Om, {
          passive: !0
        }), Qm.addEventListener("touchend", ym, {
          passive: !0
        }), Qm.addEventListener("touchcancel", em, {
          passive: !0
        }), () => {
          Qm.removeEventListener("touchstart", Om), Qm.removeEventListener("touchend", ym), Qm.removeEventListener("touchcancel", em)
        }
      }), [mm, xm])
    }
  },
  11124: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      f: () => nm
    });
    var am = Qm(54);
    const Xm = new WeakMap,
      Om = mm => {
        var xm;
        const Qm = mm.closest("[data-pad-slider]");
        return Qm && null !== (xm = Xm.get(Qm)) && void 0 !== xm ? xm : null
      },
      nm = (mm, xm) => {
        const Qm = (0, am.useRef)(xm);
        Qm.current = xm, (0, am.useEffect)((() => {
          if (mm.current) return ((mm, xm) => (Xm.set(mm, xm), () => {
            Xm.get(mm) === xm && Xm.delete(mm)
          }))(mm.current, {
            adjust: mm => {
              Qm.current.adjust(mm)
            },
            setFraction: mm => {
              Qm.current.setFraction(mm)
            },
            endDrag: () => {
              Qm.current.endDrag()
            }
          })
        }), [mm])
      }
  },
  11097: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => Om
    });
    var am = Qm(32);
    const Xm = "shaderPack";
    async function Om() {
      var mm;
      let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);