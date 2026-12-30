export const id = 211;
export const ids = [211];
export const modules = {
  11135: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Im,
      d: () => Qm,
      f: () => Nm,
      i: () => Km
    });
    var dm = Um(50),
      xm = Um(11142),
      Am = Um(7428),
      Dm = Um(1822),
      Bm = Um(5755),
      Pm = Um(1319),
      Lm = Um.n(Pm),
      Fm = Um(14),
      hm = Um(2179),
      bm = Um(1814),
      am = Um(2438),
      km = Um(11131),
      Rm = Um(11155),
      lm = Um(1361);

    function Im(mm) {
      let {
        label: Hm,
        onClick: Um,
        checked: dm,
        circleInfoText: xm,
        className: Bm,
        disabled: Pm,
        note: Fm
      } = mm;
      return (0, lm.jsxs)("div", {
        "aria-disabled": Pm || void 0,
        "data-pad-focusable": !0,
        className: Lm()("SettingBox CheckboxContainer", {
          [Bm]: Bm,
          SettingBoxDisabled: Pm
        }),
        onClick: () => {
          Pm || Um(!dm)
        },
        children: [(0, lm.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, lm.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, lm.jsx)(Am.b, {
              className: "SettingsCheckbox",
              checked: dm,
              disabled: Pm,
              onChange: () => {}
            })
          }), (0, lm.jsxs)("div", {
            className: "CheckboxText",
            children: [Hm, xm && (0, lm.jsx)("span", {
              onClick: mm => mm.stopPropagation(),
              children: (0, lm.jsx)(Dm.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: xm
              })
            })]
          })]
        }), Fm && (0, lm.jsx)("div", {
          className: "SettingNote",
          children: Fm
        })]
      })
    }

    function Nm(mm) {
      let {
        name: Hm,
        onChange: Um,
        min: xm,
        max: Am,
        step: Bm,
        initValue: Pm,
        circleInfoText: Fm,
        format: hm,
        formatLabel: bm = hm,
        className: am,
        padStep: km,
        disabled: Rm = !1,
        selectableMax: Im,
        cappedNote: Nm,
        cappedNoteOnPush: sm = !1,
        note: pm,
        onChangeComplete: Km,
        labelAction: Qm
      } = mm;
      const [qm, cm] = (0, dm.useState)(Pm), Xm = (0, dm.useRef)(Pm), [tm, jm] = (0, dm.useState)(!1);
      (0, dm.useEffect)((() => {
        Pm !== Xm.current && jm(!1), Xm.current = Pm, cm(Pm)
      }), [Pm]), (0, dm.useEffect)((() => {
        jm(!1)
      }), [Im]);
      const Zm = void 0 !== Im && Im < Am,
        Cm = Zm ? {
          "--slider-selectable": (Im - xm) / (Am - xm)
        } : void 0,
        nm = Zm && Nm && (!sm || tm) ? Nm : pm,
        om = (0, lm.jsxs)("div", {
          className: "SliderText",
          children: [`${Hm}: ${bm?bm(qm):qm}`, Fm && (0, lm.jsx)(Dm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Fm
          })]
        });
      return (0, lm.jsxs)("div", {
        className: Lm()("SettingBox SettingsSliderDiv", {
          [am]: am,
          SettingBoxDisabled: Rm,
          SliderCapped: Zm
        }),
        style: Cm,
        children: [void 0 === Qm && om, void 0 !== Qm && (0, lm.jsxs)("div", {
          className: "SliderHeader",
          children: [om, Qm]
        }), (0, lm.jsx)("div", {
          className: "SliderDiv",
          children: (0, lm.jsx)(Mm, {
            value: qm,
            min: xm,
            max: Am,
            step: Bm,
            onChange: mm => {
              if (Zm && mm > Im && jm(!0), Zm && mm >= Im && qm === Im) return;
              const Hm = Zm ? Math.min(mm, Im) : mm;
              Zm && Hm < Im && jm(!1), Xm.current = Hm, cm(Hm), Um(Hm)
            },
            onChangeComplete: Km && (() => {
              Km(Xm.current)
            }),
            format: hm,
            padStep: km,
            disabled: Rm
          })
        }), nm && (0, lm.jsx)("div", {
          className: "SettingNote",
          children: nm
        })]
      })
    }
    const sm = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function pm(mm) {
      var Hm;
      return (null !== (Hm = String(mm).split(".")[1]) && void 0 !== Hm ? Hm : "").length
    }

    function Mm(mm) {
      let {
        value: Hm,
        min: Um,
        max: Am,
        step: Dm,
        onChange: Bm,
        orientation: Pm,
        reverse: Lm,
        setIsChanging: Fm,
        tooltip: hm,
        labels: bm,
        handleLabel: am,
        format: Im,
        onChangeStart: Nm,
        onChangeComplete: Mm,
        padStep: Km,
        disabled: Qm = !1
      } = mm;
      const qm = (0, dm.useRef)(null),
        cm = (0, dm.useRef)(null);
      (0, dm.useLayoutEffect)((() => {
        var mm, Hm, Um;
        const dm = null !== (mm = null === (Hm = qm.current) || void 0 === Hm ? void 0 : Hm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
        null === dm || void 0 === dm || dm.setAttribute("data-pad-slider", ""), null === dm || void 0 === dm || dm.setAttribute("data-pad-focusable", ""), null === dm || void 0 === dm || null === (Um = dm.querySelector(".rangeslider__handle")) || void 0 === Um || Um.setAttribute("data-pad-slider-handle", ""), cm.current = dm
      }), []), (0, dm.useLayoutEffect)((() => {
        var mm, Hm;
        Qm ? null === (mm = cm.current) || void 0 === mm || mm.setAttribute("aria-disabled", "true") : null === (Hm = cm.current) || void 0 === Hm || Hm.removeAttribute("aria-disabled")
      }), [Qm]);
      const Xm = Math.max(pm(Dm), pm(Um)),
        tm = mm => {
          if (mm >= Am) return Am;
          if (mm <= Um) return Um;
          const Hm = Number((Math.round((mm - Um) / Dm) * Dm + Um).toFixed(Xm));
          return Math.min(Am, Math.max(Um, Hm))
        },
        jm = (0, dm.useRef)(Mm);
      jm.current = Mm, (0, dm.useEffect)((() => {
        const mm = qm.current;
        if (!mm) return;
        const Hm = mm => {
          var Hm;
          sm.has(mm.key) && (null === (Hm = jm.current) || void 0 === Hm || Hm.call(jm))
        };
        return mm.addEventListener("keyup", Hm), () => {
          mm.removeEventListener("keyup", Hm)
        }
      }), []);
      const Zm = (0, dm.useRef)(null),
        Cm = (0, dm.useRef)((() => {}));
      Cm.current = () => {
        null === Fm || void 0 === Fm || Fm(!1), null === Mm || void 0 === Mm || Mm()
      }, (0, dm.useLayoutEffect)((() => {
        const mm = Zm.current,
          Hm = qm.current;
        let Um = !1;
        const dm = () => {
            mm.state.active && mm.handleEnd()
          },
          xm = mm => {
            Um = Array.from(mm.touches).some((mm => mm.target instanceof Node && Hm.contains(mm.target))), "touchcancel" !== mm.type || Um || dm()
          },
          Am = () => {
            Um || document.hasFocus() || dm()
          },
          Dm = mm => {
            Um || mm.buttons !== 1 << [0, 2, 1][mm.button] || dm()
          };
        return Hm.addEventListener("touchstart", xm, !0), Hm.addEventListener("touchend", xm, !0), Hm.addEventListener("touchcancel", xm, !0), window.addEventListener("blur", Am), document.addEventListener("mousedown", Dm, !0), () => {
          Hm.removeEventListener("touchstart", xm, !0), Hm.removeEventListener("touchend", xm, !0), Hm.removeEventListener("touchcancel", xm, !0), window.removeEventListener("blur", Am), document.removeEventListener("mousedown", Dm, !0), document.removeEventListener("mousemove", mm.handleDrag), document.removeEventListener("mouseup", mm.handleEnd), mm.state.active && Cm.current()
        }
      }), []);
      const nm = (0, dm.useRef)(!1);
      return (0, km.f)(cm, {
        adjust: mm => {
          if (Qm) return;
          const dm = null !== Km && void 0 !== Km ? Km : Math.max(Dm, Math.round((Am - Um) / 20 / Dm) * Dm),
            xm = tm(Hm + mm * dm * (Lm ? -1 : 1));
          xm !== Hm && (null === Nm || void 0 === Nm || Nm(), Bm(xm), null === Mm || void 0 === Mm || Mm())
        },
        setFraction: mm => {
          if (Qm) return;
          const dm = tm(Um + (Lm ? 1 - mm : mm) * (Am - Um));
          dm !== Hm && (nm.current || (nm.current = !0, null === Nm || void 0 === Nm || Nm()), Bm(dm))
        },
        endDrag: () => {
          nm.current && (nm.current = !1, null === Mm || void 0 === Mm || Mm())
        }
      }), (0, lm.jsx)("div", {
        ref: qm,
        style: {
          display: "contents"
        },
        ...Rm.e,
        children: (0, lm.jsx)(xm.b, {
          ref: Zm,
          value: Hm,
          min: Um,
          max: Am,
          step: Dm,
          onChange: (mm, Hm) => {
            if ("keydown" !== Hm.type) {
              if ("mousemove" === Hm.type && 0 === Hm.buttons) return void Zm.current.handleEnd();
              if (Zm.current.state.limit <= 0) return
            }
            Bm(tm(mm))
          },
          orientation: Pm,
          reverse: Lm,
          tooltip: hm,
          labels: bm,
          handleLabel: am,
          format: Im,
          onChangeStart: () => {
            null === Nm || void 0 === Nm || Nm(), null === Fm || void 0 === Fm || Fm(!0)
          },
          onChangeComplete: () => {
            Cm.current()
          }
        })
      })
    }
    async function Km() {
      const mm = bm.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Fm.d.get("gameState") || (0, hm.o)() ? "confirm" : "cancel"
      });
      !0 === await mm.getResult() && (0, am.reloadBloxd)()
    }

    function Qm(mm) {
      let {
        label: Hm,
        options: Um,
        value: dm,
        onChange: xm,
        circleInfoText: Am,
        note: Pm
      } = mm;
      return (0, lm.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, lm.jsxs)("div", {
          className: "SliderText",
          children: [Hm, Am && (0, lm.jsx)(Dm.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Am
          })]
        }), (0, lm.jsx)(Bm.e, {
          ariaLabel: Hm,
          options: Um,
          value: dm,
          onChange: xm
        }), Pm && (0, lm.jsx)("div", {
          className: "SettingNote",
          children: Pm
        })]
      })
    }
  },
  11124: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => dH
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7897),
      Dm = Um(50),
      Bm = Um(2008),
      Pm = Um(11013),
      Lm = Um(780),
      Fm = Um(151),
      hm = Um(2036),
      bm = Um(1957),
      am = Um(1997),
      km = Um(1946),
      Rm = Um(1822),
      lm = Um(2142),
      Im = Um(3420),
      Nm = Um(3960),
      sm = Um(7679),
      pm = Um(1376),
      Mm = Um(1988),
      Km = Um(92),
      Qm = Um(1471);
    const qm = Um.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var cm = Um(1844),
      Xm = Um(1814),
      tm = Um(7951),
      jm = Um(11010),
      Zm = Um(1361);
    const Cm = (0, Dm.lazy)((() => Promise.all([Um.e(155), Um.e(106), Um.e(202), Um.e(203), Um.e(162), Um.e(714)]).then((() => Um(11042))).then((mm => ({
      default: mm.ShaderPackPublishForm
    })))));

    function nm(mm) {
      let {
        details: Hm,
        owner: Um,
        onChanged: dm
      } = mm;
      const {
        t: Am
      } = (0, Qm.I)(), Bm = (0, am.useNavigatePreserveSearch)(), {
        userContext: Lm
      } = (0, pm.e)(), [Fm, hm] = (0, Dm.useState)(!1), [Rm, lm] = (0, Dm.useState)(null), [Im, Nm] = (0, Dm.useState)(!1), {
        packId: sm,
        name: Km,
        description: qm,
        live: nm
      } = Hm;
      async function om(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dm;
        hm(!0), lm(null);
        try {
          await mm(), Hm()
        } catch (Um) {
          console.error("Failed to change a shader pack", Um), lm((0, jm.t)(Um, Am, "shaderPackListing:ownerActionFailed"))
        } finally {
          hm(!1)
        }
      }
      const zm = (0, jm.n)(Lm);
      return (0, Zm.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Zm.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: Am("general:manage")
        }), (0, jm.L)(Um, !(null === nm || void 0 === nm || !nm.renderId), Date.now(), Am).map((mm => (0, Zm.jsxs)("div", {
          className: xm()("ShaderPackOwnerNotice", {
            Warning: "warning" === mm.tone
          }),
          children: [(0, Zm.jsx)(cm.d, {
            name: "warning" === mm.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Zm.jsxs)("div", {
            children: [mm.text, mm.detail && (0, Zm.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: mm.detail
            })]
          })]
        }, mm.text))), Hm.ban && (0, Zm.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Zm.jsx)(cm.d, {
            name: "ban"
          }), (0, Zm.jsxs)("div", {
            children: ["Banned by ", Hm.ban.byName, " on ", new Date(Hm.ban.at).toLocaleString()]
          })]
        }), Rm && (0, Zm.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Rm
        }), (0, Zm.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Zm.jsxs)(km.X, {
            disabled: Fm,
            onClick: () => {
              !async function() {
                const mm = await Xm.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Km,
                  maxLength: Pm.G,
                  submitText: "general:save",
                  validate: mm => mm.trim().length < Pm.H ? Am("shaderPackListing:nameTooShort", {
                    min: String(Pm.H)
                  }) : null
                }).getResult();
                "notificationTornDown" !== mm && "submit" === (null === mm || void 0 === mm ? void 0 : mm.type) && mm.value.trim() !== Km && await om((() => Mm.d.updateShaderPack(Lm, {
                  packId: sm,
                  name: mm.value.trim()
                })))
              }()
            },
            children: [(0, Zm.jsx)(cm.d, {
              name: "pen"
            }), " ", Am("shaderPackListing:rename")]
          }), (0, Zm.jsxs)(km.X, {
            disabled: Fm,
            onClick: () => {
              !async function() {
                const mm = await Xm.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: qm,
                  maxLength: Pm.x,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== mm && "submit" === (null === mm || void 0 === mm ? void 0 : mm.type) && mm.value.trim() !== qm && await om((() => Mm.d.updateShaderPack(Lm, {
                  packId: sm,
                  description: mm.value.trim()
                })))
              }()
            },
            children: [(0, Zm.jsx)(cm.d, {
              name: "file-lines"
            }), " ", Am("shaderPackListing:editDescription")]
          }), (0, Zm.jsxs)(km.X, {
            disabled: Fm || Um.isBanned && !Um.listed,
            onClick: () => {
              om((() => Mm.d.updateShaderPack(Lm, {
                packId: sm,
                listed: !Um.listed
              })))
            },
            children: [(0, Zm.jsx)(cm.d, {
              name: Um.listed ? "eye-slash" : "eye"
            }), " ", Am(Um.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Um.isBanned && (0, Zm.jsxs)(km.d, {
            disabled: Fm,
            onClick: () => {
              Nm(!Im)
            },
            children: [(0, Zm.jsx)(cm.d, {
              name: "upload"
            }), " ", Am("shaderPackListing:uploadVersion")]
          }), (0, Zm.jsxs)(km.Q, {
            disabled: Fm || Um.isBanned,
            onClick: () => {
              !async function() {
                !0 === await Xm.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await om((() => Mm.d.deleteShaderPack(Lm, sm)), (() => {
                  Bm(`${tm.f}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Zm.jsx)(cm.d, {
              name: "trash-can"
            }), " ", Am("general:delete")]
          }), zm && (0, Zm.jsxs)(km.Q, {
            disabled: Fm,
            onClick: () => {
              om((() => Mm.d.setShaderPackBanned(Lm, sm, !Um.isBanned)))
            },
            children: [(0, Zm.jsx)(cm.d, {
              name: Um.isBanned ? "circle-check" : "ban"
            }), " ", Um.isBanned ? "Unban" : "Ban"]
          })]
        }), Im && (0, Zm.jsx)(Dm.Suspense, {
          fallback: (0, Zm.jsx)(bm.e, {}),
          children: (0, Zm.jsx)(Cm, {
            existing: {
              packId: sm,
              name: Km,
              description: qm
            },
            onPublished: () => {
              Nm(!1), dm()
            }
          })
        })]
      })
    }
    var om = Um(65),
      zm = Um(2658),
      Jm = Um(1559),
      um = Um(11131),
      Tm = Um(1478),
      em = Um(11017),
      Sm = Um(11015),
      rm = Um(11030),
      gm = Um(1544),
      ym = Um(1943);

    function Em(mm) {
      let {
        item: Hm
      } = mm;
      const {
        t: Um
      } = (0, Qm.I)(), [dm] = (0, em.e)(), [xm, Am] = (0, Dm.useState)(dm), [Bm, Lm] = (0, Dm.useState)(!1), [Fm, hm] = (0, Dm.useState)(!1), {
        s3Url: bm
      } = Tm.clientSideServerUrls, {
        width: am,
        height: km
      } = Pm.B.large, Rm = (0, Pm.C)(bm, Hm, xm, "large"), {
        renderVersion: lm
      } = Hm;
      return (0, Zm.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Zm.jsx)(rm.d, {
          selected: xm,
          onSelect: mm => {
            Am(mm), Lm(!1)
          },
          imageUrl: mm => (0, Pm.C)(bm, Hm, mm, "thumb")
        }), (0, Zm.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Bm && (0, Zm.jsxs)(gm.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === lm ? void 0 : Um("shaderPackListing:fullSize"),
            disabled: null === lm,
            onClick: () => {
              hm(!0)
            },
            children: [(0, Zm.jsx)("img", {
              src: Rm,
              width: am,
              height: km,
              alt: Um(jm.Z[xm]),
              draggable: !1
            }), (0, Zm.jsx)(Sm.d, {
              item: Hm
            })]
          }), !Bm && null !== lm && (0, Zm.jsxs)(fm, {
            side: "Right",
            onClick: () => {
              Lm(!0)
            },
            children: [(0, Zm.jsx)(cm.d, {
              name: "arrows-left-right"
            }), " ", Um("shaderPackListing:compare")]
          }), Bm && null !== lm && (0, Zm.jsx)(Om, {
            item: Hm,
            packUrl: Rm,
            baselineUrl: (0, Pm.u)(bm, lm, xm, "large")
          }), Bm && (0, Zm.jsx)(fm, {
            side: "Left",
            onClick: () => {
              Lm(!1)
            },
            children: Um("shaderPackListing:withPack")
          }), Bm && (0, Zm.jsx)(fm, {
            side: "Right",
            onClick: () => {
              Lm(!1)
            },
            children: Um("shaderPackListing:withoutPack")
          })]
        }), Fm && (0, Zm.jsx)(Vm, {
          fullUrl: (0, Pm.C)(bm, Hm, xm, "full"),
          largeUrl: Rm,
          alt: Um(jm.Z[xm]),
          onClose: () => {
            hm(!1)
          }
        })]
      })
    }

    function Vm(mm) {
      let {
        fullUrl: Hm,
        largeUrl: Um,
        alt: dm,
        onClose: xm
      } = mm;
      const Am = (0, Dm.useRef)(null);
      return (0, Jm.v)("popup", Am, xm), (0, Dm.useEffect)((() => {
        function mm(mm) {
          "Escape" === mm.key && (mm.stopPropagation(), xm())
        }
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), [xm]), (0, om.createPortal)((0, Zm.jsxs)("div", {
        ref: Am,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: xm,
        children: [(0, Zm.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: Hm,
          alt: dm,
          draggable: !1,
          style: {
            backgroundImage: `url(${Um})`
          }
        }), (0, Zm.jsx)(km.f, {
          className: "ShaderPackFullSizeClose",
          onClick: xm
        })]
      }), (0, ym.e)())
    }
    const Wm = 5;

    function Om(mm) {
      let {
        item: Hm,
        packUrl: Um,
        baselineUrl: dm
      } = mm;
      const {
        t: xm
      } = (0, Qm.I)(), [Am, Bm] = (0, Dm.useState)(50), Lm = (0, Dm.useRef)(!1), Fm = (0, Dm.useRef)(null), {
        width: hm,
        height: bm
      } = Pm.B.large;

      function am(mm) {
        Bm((Hm => (0, zm.c)(Hm + mm, 0, 100)))
      }

      function km(mm) {
        const Hm = mm.currentTarget.getBoundingClientRect();
        Bm((0, zm.c)((mm.clientX - Hm.left) / Hm.width * 100, 0, 100))
      }
      return (0, um.f)(Fm, {
        adjust: mm => {
          am(mm * Wm)
        },
        setFraction: mm => {
          Bm(100 * mm)
        },
        endDrag: () => {}
      }), (0, Zm.jsxs)(gm.d, {
        level: 3,
        surface: "raised",
        ref: Fm,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": xm("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Am),
        style: {
          "--split": `${Am}%`
        },
        onKeyDown: function(mm) {
          const Hm = "ArrowLeft" === mm.key ? -Wm : "ArrowRight" === mm.key ? Wm : 0;
          0 !== Hm && (mm.preventDefault(), am(Hm))
        },
        onPointerDown: mm => {
          Lm.current = !0, mm.currentTarget.setPointerCapture(mm.pointerId), km(mm)
        },
        onPointerMove: mm => {
          Lm.current && km(mm)
        },
        onPointerUp: () => {
          Lm.current = !1
        },
        onPointerCancel: () => {
          Lm.current = !1
        },
        children: [(0, Zm.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: dm,
          width: hm,
          height: bm,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Um})`
          }
        }), (0, Zm.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Zm.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Um,
          width: hm,
          height: bm,
          alt: "",
          draggable: !1
        }), (0, Zm.jsx)(Sm.d, {
          item: Hm,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function fm(mm) {
      let {
        side: Hm,
        onClick: Um,
        children: dm
      } = mm;
      return (0, Zm.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${Hm}`,
        onClick: Um,
        children: (0, Zm.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: dm
        })
      })
    }
    var Gm = Um(11135),
      wm = Um(977),
      Ym = Um(1063),
      im = Um(11114);
    const mH = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function HH(mm) {
      const {
        userContext: Hm
      } = (0, pm.e)(), [dm, xm] = (0, Dm.useState)(null), [Am, Bm] = (0, Dm.useState)(!1), [Pm, Lm] = (0, Dm.useState)(!1), [Fm, hm] = (0, Dm.useState)(null), bm = null === mm || void 0 === mm ? void 0 : mm.packId, am = null === mm || void 0 === mm ? void 0 : mm.sourceHash;
      return (0, Dm.useEffect)((() => {
        if (Bm(!1), hm(null), void 0 === bm) return;
        let mm = !1;
        return Promise.all([(0, Km.hasUsableWebGpuAdapter)(), (0, im.f)()]).then((Hm => {
          let [Um, dm] = Hm;
          var Am;
          mm || (xm(Um), Bm((null === dm || void 0 === dm || null === (Am = dm.listing) || void 0 === Am ? void 0 : Am.packId) === bm && dm.listing.sourceHash === am))
        })).catch((Hm => {
          console.error("Failed to check whether this shader pack can be used", Hm), mm || xm(!1)
        })), () => {
          mm = !0
        }
      }), [bm, am]), {
        webGpuUsable: dm,
        inUse: Am,
        busy: Pm,
        errorKey: Fm,
        use: () => {
          null !== mm && async function(mm) {
            Lm(!0), hm(null);
            try {
              const {
                installListedShaderPack: dm
              } = await Promise.all([Um.e(106), Um.e(202), Um.e(203), Um.e(164)]).then((() => Um(44675))), xm = await dm({
                packId: mm.packId,
                sourceHash: mm.sourceHash,
                name: mm.name,
                ownerName: mm.ownerName,
                description: mm.description
              });
              if ("failed" === xm.kind) return void hm(mH[xm.reason]);
              Bm(!0), Mm.d.recordShaderPackDownload(Hm, mm.packId).catch((mm => {
                console.error("Failed to count a shader pack's download", mm)
              })), (0, Gm.i)()
            } catch (dm) {
              console.error("Failed to use the shader pack", dm), hm("shaderPack:unexpectedError")
            } finally {
              Lm(!1)
            }
          }(mm)
        }
      }
    }

    function UH(mm) {
      let {
        packUse: Hm
      } = mm;
      const {
        t: Um
      } = (0, Qm.I)(), {
        webGpuUsable: dm,
        inUse: xm,
        busy: Am,
        errorKey: Dm,
        use: Bm
      } = Hm, Pm = (0, Ym.e)(), Lm = xm && !Pm;
      return (0, Zm.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Zm.jsxs)(km.h, {
          disabled: !0 !== dm || xm || Pm,
          loading: Am,
          onClick: Bm,
          children: [(0, Zm.jsx)(cm.d, {
            name: Lm ? "check" : "download"
          }), " ", Um(Lm ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Pm && (0, Zm.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Um("shaderPack:pausedOnIos")
        }), !Pm && !1 === dm && (0, Zm.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Um((0, wm.f)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), Dm && (0, Zm.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Um(Dm)
        })]
      })
    }

    function dH() {
      var mm;
      const {
        t: Hm
      } = (0, Qm.I)(), {
        packId: Um
      } = (0, Bm.A)(), {
        userContext: dm,
        isUserContextUpdating: Pm
      } = (0, pm.e)(), [Lm, Fm] = (0, Dm.useState)(null), [am, Rm] = (0, Dm.useState)(null), [Im, Nm] = (0, Dm.useState)(0), Km = (0, Dm.useRef)(0), {
        label: qm,
        goBack: cm
      } = (0, tm.g)();
      (0, sm.c)(cm), (0, Dm.useEffect)((() => {
        if (Pm || void 0 === Um) return;
        const mm = ++Km.current;
        Rm(null), Mm.d.getShaderPack(dm, Um).then((Hm => {
          Km.current === mm && Fm(Hm)
        })).catch((Hm => {
          Km.current === mm && (console.error("Failed to get the shader pack", Hm), Fm(null), Rm({
            error: Hm
          }))
        }))
      }), [Um, dm, Pm, Im]);
      const Xm = () => {
          Nm((mm => mm + 1))
        },
        Cm = (null === Lm || void 0 === Lm ? void 0 : Lm.packId) === Um ? Lm : null,
        om = (0, em.g)(),
        zm = HH(null !== (mm = null === Cm || void 0 === Cm ? void 0 : Cm.live) && void 0 !== mm ? mm : null),
        Jm = null !== Cm && void 0 !== Cm && Cm.live ? (0, Zm.jsx)(xH, {
          item: Cm.live,
          favourites: om,
          packUse: zm
        }) : null;
      return (0, Zm.jsxs)("article", {
        className: xm()("ShaderPackInformation AnimFadeIn", (0, Am.k)()),
        children: [null !== Cm && (0, Zm.jsx)(lm.e, {
          meta: (0, hm.V)(Cm.name)
        }), (0, Zm.jsx)(km.b, {
          onClick: cm,
          children: qm
        }), null === Cm && null === am && (0, Zm.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Zm.jsx)(bm.e, {})
        }), null !== am && (0, Zm.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, jm.t)(am.error, Hm, "shaderPackListing:loadPackFailed"), (0, Zm.jsx)(km.d, {
            onClick: Xm,
            children: Hm("general:tryAgain")
          })]
        }), null !== Cm && null === am && (0, Zm.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Zm.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Zm.jsx)("h1", {
              className: "FullyFancyText",
              children: Cm.name
            }), Jm]
          }), Cm.live && (0, Zm.jsx)(Em, {
            item: Cm.live
          }), Cm.live && (0, Zm.jsx)(AH, {
            item: Cm.live,
            ownerPreview: Cm.ownerPreview,
            bloxdhubSlug: Cm.bloxdhubSlug,
            actions: Jm
          }), Cm.owner && (0, Zm.jsx)(nm, {
            details: Cm,
            owner: Cm.owner,
            onChanged: Xm
          })]
        })]
      })
    }

    function xH(mm) {
      let {
        item: Hm,
        favourites: Um,
        packUse: dm
      } = mm;
      const xm = Um.isFavourite(Hm.packId);
      return (0, Zm.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Km.featureFlags.settings.canUseShaderPacks && (0, Zm.jsx)(UH, {
          packUse: dm
        }), (0, Zm.jsx)(km.v, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Um.toggle(Hm.packId)
          },
          isLiked: !0 === xm,
          isLoading: null === xm
        })]
      })
    }

    function AH(mm) {
      let {
        item: Hm,
        ownerPreview: Um,
        bloxdhubSlug: dm,
        actions: xm
      } = mm;
      const {
        t: Am
      } = (0, Qm.I)(), Dm = (0, Nm.o)(), Bm = null === dm ? null : (0, Pm.f)(dm);
      return (0, Zm.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [Hm.description && (0, Zm.jsx)("p", {
          className: "ShaderPackDescription",
          children: Hm.description
        }), (0, Zm.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Um || null !== Bm) && (0, Zm.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Um ? (0, Zm.jsxs)(Zm.Fragment, {
              children: [(0, Zm.jsx)(Im.e, {
                playerSocialPreview: Um,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Bm && (0, Zm.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Bm,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Zm.jsx)("img", {
                  src: qm,
                  alt: Pm.e
                })
              })]
            }) : (0, Zm.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Bm,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Pm.e, (0, Zm.jsx)("img", {
                src: qm,
                alt: ""
              })]
            })
          }), jm.x.filter((mm => Hm.features.includes(mm))).map((mm => (0, Zm.jsx)(am.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, jm.A)(mm),
            children: Am(jm.E[mm])
          }, mm)))]
        }), xm, (0, Zm.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Zm.jsxs)("div", {
            children: [(0, Zm.jsx)("dt", {
              children: Am("shaderPackListing:downloads")
            }), (0, Zm.jsx)("dd", {
              children: (0, Lm.K)(Hm.downloads)
            })]
          }), (0, Zm.jsx)(DH, {
            label: Am("shaderPackListing:updated"),
            time: Hm.listedUpdatedAt,
            now: Dm
          }), (0, Zm.jsx)(DH, {
            label: Am("shaderPackListing:created"),
            time: Hm.publishedAt,
            now: Dm
          }), null !== Hm.gpuCost && (0, Zm.jsxs)("div", {
            children: [(0, Zm.jsx)("dt", {
              children: Am("shaderPackListing:lag")
            }), (0, Zm.jsx)("dd", {
              children: Am("shaderPackListing:lagPercent", {
                percent: String((0, jm.J)(Hm.gpuCost))
              })
            })]
          }), (0, Zm.jsxs)("div", {
            children: [(0, Zm.jsx)("dt", {
              children: Am("shaderPackListing:size")
            }), (0, Zm.jsx)("dd", {
              children: Am("shaderPackListing:sizeValue", {
                kilobytes: String((0, jm.H)(Hm.sourceBytes))
              })
            })]
          }), (0, Zm.jsxs)("div", {
            children: [(0, Zm.jsx)("dt", {
              children: Am("shaderPackListing:files")
            }), (0, Zm.jsx)("dd", {
              children: Hm.fileCount
            })]
          })]
        })]
      })
    }

    function DH(mm) {
      let {
        label: Hm,
        time: Um,
        now: dm
      } = mm;
      const {
        t: xm,
        selectedLanguage: Am
      } = (0, Qm.I)(), Dm = new Date(Um);
      let Bm = Dm.toLocaleDateString();
      if (dm - Um <= 30 * Fm.g) {
        const mm = (0, Qm.s)(Am.code, "shaderPackListing:timeAgo");
        Bm = xm("shaderPackListing:timeAgo", {
          time: (0, Fm.O)(mm, Um, dm)
        })
      }
      return (0, Zm.jsx)(Rm.d, {
        tooltipInner: Dm.toLocaleString(),
        children: (0, Zm.jsxs)("div", {
          children: [(0, Zm.jsx)("dt", {
            children: Hm
          }), (0, Zm.jsx)("dd", {
            children: Bm
          })]
        })
      })
    }
  },
  11155: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => hm
    });
    var dm = Um(50);
    const xm = "data-tab-swipe-ignore",
      Am = {
        [xm]: ""
      },
      Dm = 60,
      Bm = 2.5,
      Pm = 700,
      Lm = 24,
      Fm = `input, textarea, select, [contenteditable], [${xm}]`;

    function hm(mm, Hm, Um) {
      const xm = (0, dm.useRef)(Um);
      xm.current = Um, (0, dm.useEffect)((() => {
        const Um = mm.current;
        if (!Hm || null === Um) return;
        let dm = null;
        const Am = mm => {
            dm = null;
            const Hm = mm.touches[0];
            1 !== mm.touches.length || !(mm.target instanceof Element) || Hm.clientX < Lm || Hm.clientX > window.innerWidth - Lm || null !== mm.target.closest(Fm) || (dm = {
              x: Hm.clientX,
              y: Hm.clientY,
              time: mm.timeStamp,
              target: mm.target
            })
          },
          hm = mm => {
            const Hm = dm;
            if (dm = null, null === Hm || mm.touches.length > 0 || mm.timeStamp - Hm.time > Pm) return;
            const Am = mm.changedTouches[0],
              Lm = Am.clientX - Hm.x,
              Fm = Am.clientY - Hm.y;
            Math.abs(Lm) >= Dm && Math.abs(Lm) >= Bm * Math.abs(Fm) && ! function(mm, Hm) {
              for (let Um = mm; null !== Um && Um !== Hm; Um = Um.parentElement)
                if (Um.scrollWidth > Um.clientWidth + 1) {
                  const mm = getComputedStyle(Um).overflowX;
                  if ("auto" === mm || "scroll" === mm) return !0
                } return !1
            }(Hm.target, Um) && xm.current(Lm < 0 ? 1 : -1)
          },
          bm = () => {
            dm = null
          };
        return Um.addEventListener("touchstart", Am, {
          passive: !0
        }), Um.addEventListener("touchend", hm, {
          passive: !0
        }), Um.addEventListener("touchcancel", bm, {
          passive: !0
        }), () => {
          Um.removeEventListener("touchstart", Am), Um.removeEventListener("touchend", hm), Um.removeEventListener("touchcancel", bm)
        }
      }), [mm, Hm])
    }
  },
  11131: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(50);
    const xm = new WeakMap,
      Am = mm => {
        var Hm;
        const Um = mm.closest("[data-pad-slider]");
        return Um && null !== (Hm = xm.get(Um)) && void 0 !== Hm ? Hm : null
      },
      Dm = (mm, Hm) => {
        const Um = (0, dm.useRef)(Hm);
        Um.current = Hm, (0, dm.useEffect)((() => {
          if (mm.current) return ((mm, Hm) => (xm.set(mm, Hm), () => {
            xm.get(mm) === Hm && xm.delete(mm)
          }))(mm.current, {
            adjust: mm => {
              Um.current.adjust(mm)
            },
            setFraction: mm => {
              Um.current.setFraction(mm)
            },
            endDrag: () => {
              Um.current.endDrag()
            }
          })
        }), [mm])
      }
  },
  11114: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => Am
    });
    var dm = Um(25);
    const xm = "shaderPack";
    async function Am() {
      var mm;
      let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await dm.e.getItem(xm, Hm)) && void 0 !== mm ? mm : null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);