export const id = 199;
export const ids = [199];
export const modules = {
  10690: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi,
      f: () => Ti,
      h: () => Yi,
      j: () => ti
    });
    var ei = Ui(80),
      Ri = Ui(10698),
      Wi = Ui(7103),
      mi = Ui(1815),
      li = Ui(5328),
      Gi = Ui(1320),
      Ii = Ui.n(Gi),
      vi = Ui(22),
      Si = Ui(2190),
      Pi = Ui(1803),
      Di = Ui(2365),
      Zi = Ui(10685),
      Xi = Ui(10719),
      Qi = Ui(1366);

    function zi(ii) {
      let {
        label: ui,
        onClick: Ui,
        checked: ei,
        circleInfoText: Ri,
        className: li,
        disabled: Gi,
        note: vi
      } = ii;
      return (0, Qi.jsxs)("div", {
        "aria-disabled": Gi || void 0,
        "data-pad-focusable": !0,
        className: Ii()("SettingBox CheckboxContainer", {
          [li]: li,
          SettingBoxDisabled: Gi
        }),
        onClick: () => {
          Gi || Ui(!ei)
        },
        children: [(0, Qi.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Qi.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Qi.jsx)(Wi.d, {
              className: "SettingsCheckbox",
              checked: ei,
              disabled: Gi,
              onChange: () => {}
            })
          }), (0, Qi.jsxs)("div", {
            className: "CheckboxText",
            children: [ui, Ri && (0, Qi.jsx)("span", {
              onClick: ii => ii.stopPropagation(),
              children: (0, Qi.jsx)(mi.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Ri
              })
            })]
          })]
        }), vi && (0, Qi.jsx)("div", {
          className: "SettingNote",
          children: vi
        })]
      })
    }

    function Yi(ii) {
      let {
        name: ui,
        onChange: Ui,
        min: Ri,
        max: Wi,
        step: li,
        initValue: Gi,
        circleInfoText: vi,
        format: Si,
        formatLabel: Pi = Si,
        className: Di,
        padStep: Zi,
        disabled: Xi = !1,
        selectableMax: zi,
        cappedNote: Yi,
        cappedNoteOnPush: di = !1,
        note: si,
        onChangeComplete: ti,
        labelAction: Ti
      } = ii;
      const [qi, gi] = (0, ei.useState)(Gi), ri = (0, ei.useRef)(Gi), [ki, ji] = (0, ei.useState)(!1);
      (0, ei.useEffect)((() => {
        Gi !== ri.current && ji(!1), ri.current = Gi, gi(Gi)
      }), [Gi]), (0, ei.useEffect)((() => {
        ji(!1)
      }), [zi]);
      const ni = void 0 !== zi && zi < Wi,
        Vi = ni ? {
          "--slider-selectable": (zi - Ri) / (Wi - Ri)
        } : void 0,
        Hi = ni && Yi && (!di || ki) ? Yi : si,
        Ei = (0, Qi.jsxs)("div", {
          className: "SliderText",
          children: [`${ui}: ${Pi?Pi(qi):qi}`, vi && (0, Qi.jsx)(mi.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vi
          })]
        });
      return (0, Qi.jsxs)("div", {
        className: Ii()("SettingBox SettingsSliderDiv", {
          [Di]: Di,
          SettingBoxDisabled: Xi,
          SliderCapped: ni
        }),
        style: Vi,
        children: [void 0 === Ti && Ei, void 0 !== Ti && (0, Qi.jsxs)("div", {
          className: "SliderHeader",
          children: [Ei, Ti]
        }), (0, Qi.jsx)("div", {
          className: "SliderDiv",
          children: (0, Qi.jsx)(Oi, {
            value: qi,
            min: Ri,
            max: Wi,
            step: li,
            onChange: ii => {
              if (ni && ii > zi && ji(!0), ni && ii >= zi && qi === zi) return;
              const ui = ni ? Math.min(ii, zi) : ii;
              ni && ui < zi && ji(!1), ri.current = ui, gi(ui), Ui(ui)
            },
            onChangeComplete: ti && (() => {
              ti(ri.current)
            }),
            format: Si,
            padStep: Zi,
            disabled: Xi
          })
        }), Hi && (0, Qi.jsx)("div", {
          className: "SettingNote",
          children: Hi
        })]
      })
    }
    const di = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function si(ii) {
      var ui;
      return (null !== (ui = String(ii).split(".")[1]) && void 0 !== ui ? ui : "").length
    }

    function Oi(ii) {
      let {
        value: ui,
        min: Ui,
        max: Wi,
        step: mi,
        onChange: li,
        orientation: Gi,
        reverse: Ii,
        setIsChanging: vi,
        tooltip: Si,
        labels: Pi,
        handleLabel: Di,
        format: zi,
        onChangeStart: Yi,
        onChangeComplete: Oi,
        padStep: ti,
        disabled: Ti = !1
      } = ii;
      const qi = (0, ei.useRef)(null),
        gi = (0, ei.useRef)(null);
      (0, ei.useLayoutEffect)((() => {
        var ii, ui, Ui;
        const ei = null !== (ii = null === (ui = qi.current) || void 0 === ui ? void 0 : ui.querySelector(".rangeslider")) && void 0 !== ii ? ii : null;
        null === ei || void 0 === ei || ei.setAttribute("data-pad-slider", ""), null === ei || void 0 === ei || ei.setAttribute("data-pad-focusable", ""), null === ei || void 0 === ei || null === (Ui = ei.querySelector(".rangeslider__handle")) || void 0 === Ui || Ui.setAttribute("data-pad-slider-handle", ""), gi.current = ei
      }), []), (0, ei.useLayoutEffect)((() => {
        var ii, ui;
        Ti ? null === (ii = gi.current) || void 0 === ii || ii.setAttribute("aria-disabled", "true") : null === (ui = gi.current) || void 0 === ui || ui.removeAttribute("aria-disabled")
      }), [Ti]);
      const ri = Math.max(si(mi), si(Ui)),
        ki = ii => {
          if (ii >= Wi) return Wi;
          if (ii <= Ui) return Ui;
          const ui = Number((Math.round((ii - Ui) / mi) * mi + Ui).toFixed(ri));
          return Math.min(Wi, Math.max(Ui, ui))
        },
        ji = (0, ei.useRef)(Oi);
      ji.current = Oi, (0, ei.useEffect)((() => {
        const ii = qi.current;
        if (!ii) return;
        const ui = ii => {
          var ui;
          di.has(ii.key) && (null === (ui = ji.current) || void 0 === ui || ui.call(ji))
        };
        return ii.addEventListener("keyup", ui), () => {
          ii.removeEventListener("keyup", ui)
        }
      }), []);
      const ni = (0, ei.useRef)(null),
        Vi = (0, ei.useRef)((() => {}));
      Vi.current = () => {
        null === vi || void 0 === vi || vi(!1), null === Oi || void 0 === Oi || Oi()
      }, (0, ei.useLayoutEffect)((() => {
        const ii = ni.current,
          ui = qi.current;
        let Ui = !1;
        const ei = () => {
            ii.state.active && ii.handleEnd()
          },
          Ri = ii => {
            Ui = Array.from(ii.touches).some((ii => ii.target instanceof Node && ui.contains(ii.target))), "touchcancel" !== ii.type || Ui || ei()
          },
          Wi = () => {
            Ui || document.hasFocus() || ei()
          },
          mi = ii => {
            Ui || ii.buttons !== 1 << [0, 2, 1][ii.button] || ei()
          };
        return ui.addEventListener("touchstart", Ri, !0), ui.addEventListener("touchend", Ri, !0), ui.addEventListener("touchcancel", Ri, !0), window.addEventListener("blur", Wi), document.addEventListener("mousedown", mi, !0), () => {
          ui.removeEventListener("touchstart", Ri, !0), ui.removeEventListener("touchend", Ri, !0), ui.removeEventListener("touchcancel", Ri, !0), window.removeEventListener("blur", Wi), document.removeEventListener("mousedown", mi, !0), document.removeEventListener("mousemove", ii.handleDrag), document.removeEventListener("mouseup", ii.handleEnd), ii.state.active && Vi.current()
        }
      }), []);
      const Hi = (0, ei.useRef)(!1);
      return (0, Zi.e)(gi, {
        adjust: ii => {
          if (Ti) return;
          const ei = null !== ti && void 0 !== ti ? ti : Math.max(mi, Math.round((Wi - Ui) / 20 / mi) * mi),
            Ri = ki(ui + ii * ei * (Ii ? -1 : 1));
          Ri !== ui && (null === Yi || void 0 === Yi || Yi(), li(Ri), null === Oi || void 0 === Oi || Oi())
        },
        setFraction: ii => {
          if (Ti) return;
          const ei = ki(Ui + (Ii ? 1 - ii : ii) * (Wi - Ui));
          ei !== ui && (Hi.current || (Hi.current = !0, null === Yi || void 0 === Yi || Yi()), li(ei))
        },
        endDrag: () => {
          Hi.current && (Hi.current = !1, null === Oi || void 0 === Oi || Oi())
        }
      }), (0, Qi.jsx)("div", {
        ref: qi,
        style: {
          display: "contents"
        },
        ...Xi.c,
        children: (0, Qi.jsx)(Ri.e, {
          ref: ni,
          value: ui,
          min: Ui,
          max: Wi,
          step: mi,
          onChange: (ii, ui) => {
            if ("keydown" !== ui.type) {
              if ("mousemove" === ui.type && 0 === ui.buttons) return void ni.current.handleEnd();
              if (ni.current.state.limit <= 0) return
            }
            li(ki(ii))
          },
          orientation: Gi,
          reverse: Ii,
          tooltip: Si,
          labels: Pi,
          handleLabel: Di,
          format: zi,
          onChangeStart: () => {
            null === Yi || void 0 === Yi || Yi(), null === vi || void 0 === vi || vi(!0)
          },
          onChangeComplete: () => {
            Vi.current()
          }
        })
      })
    }
    async function ti() {
      const ii = Pi.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== vi.c.get("gameState") || (0, Si.q)() ? "confirm" : "cancel"
      });
      !0 === await ii.getResult() && (0, Di.reloadBloxd)()
    }

    function Ti(ii) {
      let {
        label: ui,
        options: Ui,
        value: ei,
        onChange: Ri,
        circleInfoText: Wi,
        note: Gi
      } = ii;
      return (0, Qi.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Qi.jsxs)("div", {
          className: "SliderText",
          children: [ui, Wi && (0, Qi.jsx)(mi.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Wi
          })]
        }), (0, Qi.jsx)(li.e, {
          ariaLabel: ui,
          options: Ui,
          value: ei,
          onChange: Ri
        }), Gi && (0, Qi.jsx)("div", {
          className: "SettingNote",
          children: Gi
        })]
      })
    }
  },
  10673: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => uu
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(8217),
      mi = Ui(764),
      li = Ui(171),
      Gi = Ui(2046),
      Ii = Ui(1956),
      vi = Ui(2013),
      Si = Ui(1939),
      Pi = Ui(1815),
      Di = Ui(2145),
      Zi = Ui(5191),
      Xi = Ui(5884),
      Qi = Ui(7315),
      zi = Ui(1397),
      Yi = Ui(1996),
      di = Ui(121),
      si = Ui(1470);
    const Oi = Ui.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var ti = Ui(1320),
      Ti = Ui.n(ti),
      qi = Ui(1845),
      gi = Ui(1803),
      ri = Ui(8208),
      ki = Ui(1366);
    const ji = (0, ei.lazy)((() => Promise.all([Ui.e(155), Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(162), Ui.e(710)]).then((() => Ui(10586))).then((ii => ({
      default: ii.ShaderPackPublishForm
    })))));

    function ni(ii) {
      let {
        details: ui,
        owner: Ui,
        onChanged: Ri
      } = ii;
      const {
        t: mi
      } = (0, si.H)(), li = (0, vi.useNavigatePreserveSearch)(), {
        userContext: Gi
      } = (0, zi.d)(), [Pi, Di] = (0, ei.useState)(!1), [Zi, Xi] = (0, ei.useState)(null), [Qi, di] = (0, ei.useState)(!1), {
        packId: Oi,
        name: ti,
        description: ni,
        live: Vi
      } = ui;
      async function Hi(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri;
        Di(!0), Xi(null);
        try {
          await ii(), ui()
        } catch (Ui) {
          console.error("Failed to change a shader pack", Ui), Xi((0, ri.y)(Ui, mi, "shaderPackListing:ownerActionFailed"))
        } finally {
          Di(!1)
        }
      }
      const Ei = (0, ri.r)(Gi);
      return (0, ki.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, ki.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: mi("general:manage")
        }), (0, ri._)(Ui, !(null === Vi || void 0 === Vi || !Vi.renderId), Date.now(), mi).map((ii => (0, ki.jsxs)("div", {
          className: Ti()("ShaderPackOwnerNotice", {
            Warning: "warning" === ii.tone
          }),
          children: [(0, ki.jsx)(qi.e, {
            name: "warning" === ii.tone ? "triangle-exclamation" : "circle-info"
          }), (0, ki.jsxs)("div", {
            children: [ii.text, ii.detail && (0, ki.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ii.detail
            })]
          })]
        }, ii.text))), ui.ban && (0, ki.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, ki.jsx)(qi.e, {
            name: "ban"
          }), (0, ki.jsxs)("div", {
            children: ["Banned by ", ui.ban.byName, " on ", new Date(ui.ban.at).toLocaleString()]
          })]
        }), Zi && (0, ki.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Zi
        }), (0, ki.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, ki.jsxs)(Si.U, {
            disabled: Pi,
            onClick: () => {
              !async function() {
                const ii = await gi.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: ti,
                  maxLength: Wi.L,
                  submitText: "general:save",
                  validate: ii => ii.trim().length < Wi.N ? mi("shaderPackListing:nameTooShort", {
                    min: String(Wi.N)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ii && "submit" === (null === ii || void 0 === ii ? void 0 : ii.type) && ii.value.trim() !== ti && await Hi((() => Yi.d.updateShaderPack(Gi, {
                  packId: Oi,
                  name: ii.value.trim()
                })))
              }()
            },
            children: [(0, ki.jsx)(qi.e, {
              name: "pen"
            }), " ", mi("shaderPackListing:rename")]
          }), (0, ki.jsxs)(Si.U, {
            disabled: Pi,
            onClick: () => {
              !async function() {
                const ii = await gi.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: ni,
                  maxLength: Wi.z,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ii && "submit" === (null === ii || void 0 === ii ? void 0 : ii.type) && ii.value.trim() !== ni && await Hi((() => Yi.d.updateShaderPack(Gi, {
                  packId: Oi,
                  description: ii.value.trim()
                })))
              }()
            },
            children: [(0, ki.jsx)(qi.e, {
              name: "file-lines"
            }), " ", mi("shaderPackListing:editDescription")]
          }), (0, ki.jsxs)(Si.U, {
            disabled: Pi || Ui.isBanned && !Ui.listed,
            onClick: () => {
              Hi((() => Yi.d.updateShaderPack(Gi, {
                packId: Oi,
                listed: !Ui.listed
              })))
            },
            children: [(0, ki.jsx)(qi.e, {
              name: Ui.listed ? "eye-slash" : "eye"
            }), " ", mi(Ui.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Ui.isBanned && (0, ki.jsxs)(Si.e, {
            disabled: Pi,
            onClick: () => {
              di(!Qi)
            },
            children: [(0, ki.jsx)(qi.e, {
              name: "upload"
            }), " ", mi("shaderPackListing:uploadVersion")]
          }), (0, ki.jsxs)(Si.P, {
            disabled: Pi || Ui.isBanned,
            onClick: () => {
              !async function() {
                !0 === await gi.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await Hi((() => Yi.d.deleteShaderPack(Gi, Oi)), (() => {
                  li(`${ri.Z}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, ki.jsx)(qi.e, {
              name: "trash-can"
            }), " ", mi("general:delete")]
          }), Ei && (0, ki.jsxs)(Si.P, {
            disabled: Pi,
            onClick: () => {
              Hi((() => Yi.d.setShaderPackBanned(Gi, Oi, !Ui.isBanned)))
            },
            children: [(0, ki.jsx)(qi.e, {
              name: Ui.isBanned ? "circle-check" : "ban"
            }), " ", Ui.isBanned ? "Unban" : "Ban"]
          })]
        }), Qi && (0, ki.jsx)(ei.Suspense, {
          fallback: (0, ki.jsx)(Ii.e, {}),
          children: (0, ki.jsx)(ji, {
            existing: {
              packId: Oi,
              name: ti,
              description: ni
            },
            onPublished: () => {
              di(!1), Ri()
            }
          })
        })]
      })
    }
    var Vi = Ui(96),
      Hi = Ui(2573),
      Ei = Ui(1569),
      fi = Ui(10685),
      Ni = Ui(1478),
      yi = Ui(10554),
      Ki = Ui(10550),
      ci = Ui(10571),
      oi = Ui(1557);

    function Fi(ii) {
      let {
        item: ui
      } = ii;
      const {
        t: Ui
      } = (0, si.H)(), [Ri] = (0, yi.g)(), [mi, li] = (0, ei.useState)(Ri), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(!1), {
        s3Url: Pi
      } = Ni.clientSideServerUrls, {
        width: Di,
        height: Zi
      } = Wi.C.large, Xi = (0, Wi.G)(Pi, ui, mi, "large"), {
        renderVersion: Qi
      } = ui;
      return (0, ki.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, ki.jsx)(ci.c, {
          selected: mi,
          onSelect: ii => {
            li(ii), Ii(!1)
          },
          imageUrl: ii => (0, Wi.G)(Pi, ui, ii, "thumb")
        }), (0, ki.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Gi && (0, ki.jsxs)(oi.e, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Qi ? void 0 : Ui("shaderPackListing:fullSize"),
            disabled: null === Qi,
            onClick: () => {
              Si(!0)
            },
            children: [(0, ki.jsx)("img", {
              src: Xi,
              width: Di,
              height: Zi,
              alt: Ui(ri.jb[mi]),
              draggable: !1
            }), (0, ki.jsx)(Ki.b, {
              item: ui
            })]
          }), !Gi && null !== Qi && (0, ki.jsxs)(Mi, {
            side: "Right",
            onClick: () => {
              Ii(!0)
            },
            children: [(0, ki.jsx)(qi.e, {
              name: "arrows-left-right"
            }), " ", Ui("shaderPackListing:compare")]
          }), Gi && null !== Qi && (0, ki.jsx)(Ai, {
            item: ui,
            packUrl: Xi,
            baselineUrl: (0, Wi.v)(Pi, Qi, mi, "large")
          }), Gi && (0, ki.jsx)(Mi, {
            side: "Left",
            onClick: () => {
              Ii(!1)
            },
            children: Ui("shaderPackListing:withPack")
          }), Gi && (0, ki.jsx)(Mi, {
            side: "Right",
            onClick: () => {
              Ii(!1)
            },
            children: Ui("shaderPackListing:withoutPack")
          })]
        }), vi && (0, ki.jsx)(xi, {
          fullUrl: (0, Wi.G)(Pi, ui, mi, "full"),
          largeUrl: Xi,
          alt: Ui(ri.jb[mi]),
          onClose: () => {
            Si(!1)
          }
        })]
      })
    }

    function xi(ii) {
      let {
        fullUrl: ui,
        largeUrl: Ui,
        alt: Ri,
        onClose: Wi
      } = ii;
      const mi = (0, ei.useRef)(null);
      return (0, Ei.q)("popup", mi, Wi), (0, ei.useEffect)((() => {
        function ii(ii) {
          "Escape" === ii.key && (ii.stopPropagation(), Wi())
        }
        return window.addEventListener("keydown", ii, !0), () => {
          window.removeEventListener("keydown", ii, !0)
        }
      }), [Wi]), (0, Vi.createPortal)((0, ki.jsxs)("div", {
        ref: mi,
        className: "ShaderPackFullSize",
        onClick: Wi,
        children: [(0, ki.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: ui,
          alt: Ri,
          draggable: !1,
          style: {
            backgroundImage: `url(${Ui})`
          }
        }), (0, ki.jsx)(Si.h, {
          className: "ShaderPackFullSizeClose",
          onClick: Wi
        })]
      }), document.body)
    }
    const ai = 5;

    function Ai(ii) {
      let {
        item: ui,
        packUrl: Ui,
        baselineUrl: Ri
      } = ii;
      const {
        t: mi
      } = (0, si.H)(), [li, Gi] = (0, ei.useState)(50), Ii = (0, ei.useRef)(!1), vi = (0, ei.useRef)(null), {
        width: Si,
        height: Pi
      } = Wi.C.large;

      function Di(ii) {
        Gi((ui => (0, Hi.d)(ui + ii, 0, 100)))
      }

      function Zi(ii) {
        const ui = ii.currentTarget.getBoundingClientRect();
        Gi((0, Hi.d)((ii.clientX - ui.left) / ui.width * 100, 0, 100))
      }
      return (0, fi.e)(vi, {
        adjust: ii => {
          Di(ii * ai)
        },
        setFraction: ii => {
          Gi(100 * ii)
        },
        endDrag: () => {}
      }), (0, ki.jsxs)(oi.e, {
        level: 3,
        surface: "raised",
        ref: vi,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": mi("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(li),
        style: {
          "--split": `${li}%`
        },
        onKeyDown: function(ii) {
          const ui = "ArrowLeft" === ii.key ? -ai : "ArrowRight" === ii.key ? ai : 0;
          0 !== ui && (ii.preventDefault(), Di(ui))
        },
        onPointerDown: ii => {
          Ii.current = !0, ii.currentTarget.setPointerCapture(ii.pointerId), Zi(ii)
        },
        onPointerMove: ii => {
          Ii.current && Zi(ii)
        },
        onPointerUp: () => {
          Ii.current = !1
        },
        onPointerCancel: () => {
          Ii.current = !1
        },
        children: [(0, ki.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: Ri,
          width: Si,
          height: Pi,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Ui})`
          }
        }), (0, ki.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, ki.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Ui,
          width: Si,
          height: Pi,
          alt: "",
          draggable: !1
        }), (0, ki.jsx)(Ki.b, {
          item: ui,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Mi(ii) {
      let {
        side: ui,
        onClick: Ui,
        children: ei
      } = ii;
      return (0, ki.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${ui}`,
        onClick: Ui,
        children: (0, ki.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: ei
        })
      })
    }
    var bi = Ui(10690),
      Ji = Ui(1017),
      wi = Ui(1082),
      Bi = Ui(10660);
    const Li = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Ci(ii) {
      const {
        userContext: ui
      } = (0, zi.d)(), [Ri, Wi] = (0, ei.useState)(null), [mi, li] = (0, ei.useState)(!1), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(null), Pi = null === ii || void 0 === ii ? void 0 : ii.packId, Di = null === ii || void 0 === ii ? void 0 : ii.sourceHash;
      return (0, ei.useEffect)((() => {
        if (li(!1), Si(null), void 0 === Pi) return;
        let ii = !1;
        return Promise.all([(0, di.hasUsableWebGpuAdapter)(), (0, Bi.g)()]).then((ui => {
          let [Ui, ei] = ui;
          var Ri;
          ii || (Wi(Ui), li((null === ei || void 0 === ei || null === (Ri = ei.listing) || void 0 === Ri ? void 0 : Ri.packId) === Pi && ei.listing.sourceHash === Di))
        })).catch((ui => {
          console.error("Failed to check whether this shader pack can be used", ui), ii || Wi(!1)
        })), () => {
          ii = !0
        }
      }), [Pi, Di]), {
        webGpuUsable: Ri,
        inUse: mi,
        busy: Gi,
        errorKey: vi,
        use: () => {
          null !== ii && async function(ii) {
            Ii(!0), Si(null);
            try {
              const {
                installListedShaderPack: ei
              } = await Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(164)]).then((() => Ui(43869))), Ri = await ei({
                packId: ii.packId,
                sourceHash: ii.sourceHash,
                name: ii.name,
                ownerName: ii.ownerName,
                description: ii.description
              });
              if ("failed" === Ri.kind) return void Si(Li[Ri.reason]);
              li(!0), Yi.d.recordShaderPackDownload(ui, ii.packId).catch((ii => {
                console.error("Failed to count a shader pack's download", ii)
              })), (0, bi.j)()
            } catch (ei) {
              console.error("Failed to use the shader pack", ei), Si("shaderPack:unexpectedError")
            } finally {
              Ii(!1)
            }
          }(ii)
        }
      }
    }

    function iu(ii) {
      let {
        packUse: ui
      } = ii;
      const {
        t: Ui
      } = (0, si.H)(), {
        webGpuUsable: ei,
        inUse: Ri,
        busy: Wi,
        errorKey: mi,
        use: li
      } = ui, Gi = (0, wi.e)(), Ii = Ri && !Gi;
      return (0, ki.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, ki.jsxs)(Si.j, {
          disabled: !0 !== ei || Ri || Gi,
          loading: Wi,
          onClick: li,
          children: [(0, ki.jsx)(qi.e, {
            name: Ii ? "check" : "download"
          }), " ", Ui(Ii ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Gi && (0, ki.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Ui("shaderPack:pausedOnIos")
        }), !Gi && !1 === ei && (0, ki.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Ui((0, Ji.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), mi && (0, ki.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Ui(mi)
        })]
      })
    }

    function uu() {
      var ii;
      const {
        t: ui
      } = (0, si.H)(), Ui = (0, vi.useNavigatePreserveSearch)(), {
        packId: Wi
      } = (0, Ri.C)(), {
        userContext: mi,
        isUserContextUpdating: li
      } = (0, zi.d)(), [Pi, Zi] = (0, ei.useState)(null), [Xi, di] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(0), Ti = (0, ei.useRef)(0);

      function qi() {
        var ii;
        null !== (ii = (0, vi.getPreviousLocation)()) && void 0 !== ii && ii.startsWith(ri.Z) ? Ui(-1) : Ui(ri.Z)
      }(0, Qi.d)(qi), (0, yi.d)(), (0, ei.useEffect)((() => {
        if (li || void 0 === Wi) return;
        const ii = ++Ti.current;
        di(null), Yi.d.getShaderPack(mi, Wi).then((ui => {
          Ti.current === ii && Zi(ui)
        })).catch((ui => {
          Ti.current === ii && (console.error("Failed to get the shader pack", ui), Zi(null), di({
            error: ui
          }))
        }))
      }), [Wi, mi, li, Oi]);
      const gi = () => {
          ti((ii => ii + 1))
        },
        ji = (null === Pi || void 0 === Pi ? void 0 : Pi.packId) === Wi ? Pi : null,
        Vi = (0, yi.h)(),
        Hi = Ci(null !== (ii = null === ji || void 0 === ji ? void 0 : ji.live) && void 0 !== ii ? ii : null),
        Ei = null !== ji && void 0 !== ji && ji.live ? (0, ki.jsx)(Uu, {
          item: ji.live,
          favourites: Vi,
          packUse: Hi
        }) : null;
      return (0, ki.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== ji && (0, ki.jsx)(Di.b, {
          meta: (0, Gi.db)(ji.name)
        }), (0, ki.jsx)(Si.b, {
          onClick: qi,
          children: ui("shaderPackListing:backToPacks")
        }), null === ji && null === Xi && (0, ki.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, ki.jsx)(Ii.e, {})
        }), null !== Xi && (0, ki.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, ri.y)(Xi.error, ui, "shaderPackListing:loadPackFailed"), (0, ki.jsx)(Si.e, {
            onClick: gi,
            children: ui("general:tryAgain")
          })]
        }), null !== ji && null === Xi && (0, ki.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, ki.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, ki.jsx)("h1", {
              className: "FullyFancyText",
              children: ji.name
            }), Ei]
          }), ji.live && (0, ki.jsx)(Fi, {
            item: ji.live
          }), ji.live && (0, ki.jsx)(eu, {
            item: ji.live,
            ownerPreview: ji.ownerPreview,
            bloxdhubSlug: ji.bloxdhubSlug,
            actions: Ei
          }), ji.owner && (0, ki.jsx)(ni, {
            details: ji,
            owner: ji.owner,
            onChanged: gi
          })]
        })]
      })
    }

    function Uu(ii) {
      let {
        item: ui,
        favourites: Ui,
        packUse: ei
      } = ii;
      const Ri = Ui.isFavourite(ui.packId);
      return (0, ki.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [di.featureFlags.settings.canUseShaderPacks && (0, ki.jsx)(iu, {
          packUse: ei
        }), (0, ki.jsx)(Si.x, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Ui.toggle(ui.packId)
          },
          isLiked: !0 === Ri,
          isLoading: null === Ri
        })]
      })
    }

    function eu(ii) {
      let {
        item: ui,
        ownerPreview: Ui,
        bloxdhubSlug: ei,
        actions: Ri
      } = ii;
      const {
        t: li
      } = (0, si.H)(), Gi = (0, Xi.m)(), Ii = null === ei ? null : (0, Wi.g)(ei);
      return (0, ki.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [ui.description && (0, ki.jsx)("p", {
          className: "ShaderPackDescription",
          children: ui.description
        }), (0, ki.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Ui || null !== Ii) && (0, ki.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Ui ? (0, ki.jsxs)(ki.Fragment, {
              children: [(0, ki.jsx)(Zi.h, {
                playerSocialPreview: Ui,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Ii && (0, ki.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Ii,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, ki.jsx)("img", {
                  src: Oi,
                  alt: Wi.c
                })
              })]
            }) : (0, ki.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Ii,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Wi.c, (0, ki.jsx)("img", {
                src: Oi,
                alt: ""
              })]
            })
          }), ri.z.filter((ii => ui.features.includes(ii))).map((ii => (0, ki.jsx)(vi.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, ri.L)(ii),
            children: li(ri.N[ii])
          }, ii)))]
        }), Ri, (0, ki.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, ki.jsxs)("div", {
            children: [(0, ki.jsx)("dt", {
              children: li("shaderPackListing:downloads")
            }), (0, ki.jsx)("dd", {
              children: (0, mi.Q)(ui.downloads)
            })]
          }), (0, ki.jsx)(Ru, {
            label: li("shaderPackListing:updated"),
            time: ui.listedUpdatedAt,
            now: Gi
          }), (0, ki.jsx)(Ru, {
            label: li("shaderPackListing:created"),
            time: ui.publishedAt,
            now: Gi
          }), null !== ui.gpuCost && (0, ki.jsxs)("div", {
            children: [(0, ki.jsx)("dt", {
              children: li("shaderPackListing:lag")
            }), (0, ki.jsx)("dd", {
              children: li("shaderPackListing:lagPercent", {
                percent: String((0, ri.V)(ui.gpuCost))
              })
            })]
          }), (0, ki.jsxs)("div", {
            children: [(0, ki.jsx)("dt", {
              children: li("shaderPackListing:size")
            }), (0, ki.jsx)("dd", {
              children: li("shaderPackListing:sizeValue", {
                kilobytes: String((0, ri.R)(ui.sourceBytes))
              })
            })]
          }), (0, ki.jsxs)("div", {
            children: [(0, ki.jsx)("dt", {
              children: li("shaderPackListing:files")
            }), (0, ki.jsx)("dd", {
              children: ui.fileCount
            })]
          })]
        })]
      })
    }

    function Ru(ii) {
      let {
        label: ui,
        time: Ui,
        now: ei
      } = ii;
      const {
        t: Ri,
        selectedLanguage: Wi
      } = (0, si.H)(), mi = new Date(Ui);
      let Gi = mi.toLocaleDateString();
      if (ei - Ui <= 30 * li.f) {
        const ii = (0, si.s)(Wi.code, "shaderPackListing:timeAgo");
        Gi = Ri("shaderPackListing:timeAgo", {
          time: (0, li.W)(ii, Ui, ei)
        })
      }
      return (0, ki.jsx)(Pi.i, {
        tooltipInner: mi.toLocaleString(),
        children: (0, ki.jsxs)("div", {
          children: [(0, ki.jsx)("dt", {
            children: ui
          }), (0, ki.jsx)("dd", {
            children: Gi
          })]
        })
      })
    }
  },
  10550: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(1366);

    function li(ii) {
      let {
        item: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)();
      return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
        className: Ri()("ShaderPackPreviewsNotice", Ui),
        children: (0, mi.jsx)("span", {
          children: ei(null === ui.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10571: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(8217),
      mi = Ui(1470),
      li = Ui(8208),
      Gi = Ui(1366);

    function Ii(ii) {
      let {
        selected: ui,
        onSelect: Ui,
        imageUrl: ei
      } = ii;
      const {
        t: Ii
      } = (0, mi.H)();
      return (0, Gi.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Wi.Q.map((ii => {
          const Wi = ei(ii);
          return (0, Gi.jsxs)("button", {
            type: "button",
            "aria-pressed": ii === ui,
            className: Ri()("ShaderPackViewOption", {
              Selected: ii === ui
            }),
            onClick: () => {
              Ui(ii)
            },
            children: [null !== Wi && (0, Gi.jsx)("img", {
              src: Wi,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Gi.jsx)("span", {
              className: "SmallTextBold",
              children: Ii(li.jb[ii])
            })]
          }, ii)
        }))
      })
    }
  },
  10719: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      f: () => Si
    });
    var ei = Ui(80);
    const Ri = "data-tab-swipe-ignore",
      Wi = {
        [Ri]: ""
      },
      mi = 60,
      li = 2.5,
      Gi = 700,
      Ii = 24,
      vi = `input, textarea, select, [contenteditable], [${Ri}]`;

    function Si(ii, ui, Ui) {
      const Ri = (0, ei.useRef)(Ui);
      Ri.current = Ui, (0, ei.useEffect)((() => {
        const Ui = ii.current;
        if (!ui || null === Ui) return;
        let ei = null;
        const Wi = ii => {
            ei = null;
            const ui = ii.touches[0];
            1 !== ii.touches.length || !(ii.target instanceof Element) || ui.clientX < Ii || ui.clientX > window.innerWidth - Ii || null !== ii.target.closest(vi) || (ei = {
              x: ui.clientX,
              y: ui.clientY,
              time: ii.timeStamp,
              target: ii.target
            })
          },
          Si = ii => {
            const ui = ei;
            if (ei = null, null === ui || ii.touches.length > 0 || ii.timeStamp - ui.time > Gi) return;
            const Wi = ii.changedTouches[0],
              Ii = Wi.clientX - ui.x,
              vi = Wi.clientY - ui.y;
            Math.abs(Ii) >= mi && Math.abs(Ii) >= li * Math.abs(vi) && ! function(ii, ui) {
              for (let Ui = ii; null !== Ui && Ui !== ui; Ui = Ui.parentElement)
                if (Ui.scrollWidth > Ui.clientWidth + 1) {
                  const ii = getComputedStyle(Ui).overflowX;
                  if ("auto" === ii || "scroll" === ii) return !0
                } return !1
            }(ui.target, Ui) && Ri.current(Ii < 0 ? 1 : -1)
          },
          Pi = () => {
            ei = null
          };
        return Ui.addEventListener("touchstart", Wi, {
          passive: !0
        }), Ui.addEventListener("touchend", Si, {
          passive: !0
        }), Ui.addEventListener("touchcancel", Pi, {
          passive: !0
        }), () => {
          Ui.removeEventListener("touchstart", Wi), Ui.removeEventListener("touchend", Si), Ui.removeEventListener("touchcancel", Pi)
        }
      }), [ii, ui])
    }
  },
  10685: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      e: () => mi
    });
    var ei = Ui(80);
    const Ri = new WeakMap,
      Wi = ii => {
        var ui;
        const Ui = ii.closest("[data-pad-slider]");
        return Ui && null !== (ui = Ri.get(Ui)) && void 0 !== ui ? ui : null
      },
      mi = (ii, ui) => {
        const Ui = (0, ei.useRef)(ui);
        Ui.current = ui, (0, ei.useEffect)((() => {
          if (ii.current) return ((ii, ui) => (Ri.set(ii, ui), () => {
            Ri.get(ii) === ui && Ri.delete(ii)
          }))(ii.current, {
            adjust: ii => {
              Ui.current.adjust(ii)
            },
            setFraction: ii => {
              Ui.current.setFraction(ii)
            },
            endDrag: () => {
              Ui.current.endDrag()
            }
          })
        }), [ii])
      }
  },
  10660: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => Wi
    });
    var ei = Ui(45);
    const Ri = "shaderPack";
    async function Wi() {
      var ii;
      let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);