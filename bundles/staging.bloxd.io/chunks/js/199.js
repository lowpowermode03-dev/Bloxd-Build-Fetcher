export const id = 199;
export const ids = [199];
export const modules = {
  10678: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => ft,
      e: () => ht,
      i: () => Kt,
      m: () => wt
    });
    var kt = Bt(69),
      St = Bt(10683),
      Nt = Bt(6920),
      gt = Bt(1787),
      Lt = Bt(5200),
      Yt = Bt(1313),
      Dt = Bt.n(Yt),
      dt = Bt(13),
      xt = Bt(2127),
      nt = Bt(1781),
      Ut = Bt(2320),
      Mt = Bt(10676),
      it = Bt(10700),
      Wt = Bt(1338);

    function ft(tt) {
      let {
        label: rt,
        onClick: Bt,
        checked: kt,
        circleInfoText: St,
        className: Lt,
        disabled: Yt,
        note: dt
      } = tt;
      return (0, Wt.jsxs)("div", {
        "aria-disabled": Yt || void 0,
        "data-pad-focusable": !0,
        className: Dt()("SettingBox CheckboxContainer", {
          [Lt]: Lt,
          SettingBoxDisabled: Yt
        }),
        onClick: () => {
          Yt || Bt(!kt)
        },
        children: [(0, Wt.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Wt.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Wt.jsx)(Nt.e, {
              className: "SettingsCheckbox",
              checked: kt,
              disabled: Yt,
              onChange: () => {}
            })
          }), (0, Wt.jsxs)("div", {
            className: "CheckboxText",
            children: [rt, St && (0, Wt.jsx)("span", {
              onClick: tt => tt.stopPropagation(),
              children: (0, Wt.jsx)(gt.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: St
              })
            })]
          })]
        }), dt && (0, Wt.jsx)("div", {
          className: "SettingNote",
          children: dt
        })]
      })
    }

    function Kt(tt) {
      let {
        name: rt,
        onChange: Bt,
        min: St,
        max: Nt,
        step: Lt,
        initValue: Yt,
        circleInfoText: dt,
        format: xt,
        formatLabel: nt = xt,
        className: Ut,
        padStep: Mt,
        disabled: it = !1,
        selectableMax: ft,
        cappedNote: Kt,
        cappedNoteOnPush: Zt = !1,
        note: Xt,
        onChangeComplete: wt,
        labelAction: ht
      } = tt;
      const [Ot, jt] = (0, kt.useState)(Yt), Pt = (0, kt.useRef)(Yt), [ct, bt] = (0, kt.useState)(!1);
      (0, kt.useEffect)((() => {
        Yt !== Pt.current && bt(!1), Pt.current = Yt, jt(Yt)
      }), [Yt]), (0, kt.useEffect)((() => {
        bt(!1)
      }), [ft]);
      const mt = void 0 !== ft && ft < Nt,
        yt = mt ? {
          "--slider-selectable": (ft - St) / (Nt - St)
        } : void 0,
        Ft = mt && Kt && (!Zt || ct) ? Kt : Xt,
        pt = (0, Wt.jsxs)("div", {
          className: "SliderText",
          children: [`${rt}: ${nt?nt(Ot):Ot}`, dt && (0, Wt.jsx)(gt.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: dt
          })]
        });
      return (0, Wt.jsxs)("div", {
        className: Dt()("SettingBox SettingsSliderDiv", {
          [Ut]: Ut,
          SettingBoxDisabled: it,
          SliderCapped: mt
        }),
        style: yt,
        children: [void 0 === ht && pt, void 0 !== ht && (0, Wt.jsxs)("div", {
          className: "SliderHeader",
          children: [pt, ht]
        }), (0, Wt.jsx)("div", {
          className: "SliderDiv",
          children: (0, Wt.jsx)(Qt, {
            value: Ot,
            min: St,
            max: Nt,
            step: Lt,
            onChange: tt => {
              if (mt && tt > ft && bt(!0), mt && tt >= ft && Ot === ft) return;
              const rt = mt ? Math.min(tt, ft) : tt;
              mt && rt < ft && bt(!1), Pt.current = rt, jt(rt), Bt(rt)
            },
            onChangeComplete: wt && (() => {
              wt(Pt.current)
            }),
            format: xt,
            padStep: Mt,
            disabled: it
          })
        }), Ft && (0, Wt.jsx)("div", {
          className: "SettingNote",
          children: Ft
        })]
      })
    }
    const Zt = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Xt(tt) {
      var rt;
      return (null !== (rt = String(tt).split(".")[1]) && void 0 !== rt ? rt : "").length
    }

    function Qt(tt) {
      let {
        value: rt,
        min: Bt,
        max: Nt,
        step: gt,
        onChange: Lt,
        orientation: Yt,
        reverse: Dt,
        setIsChanging: dt,
        tooltip: xt,
        labels: nt,
        handleLabel: Ut,
        format: ft,
        onChangeStart: Kt,
        onChangeComplete: Qt,
        padStep: wt,
        disabled: ht = !1
      } = tt;
      const Ot = (0, kt.useRef)(null),
        jt = (0, kt.useRef)(null);
      (0, kt.useLayoutEffect)((() => {
        var tt, rt, Bt;
        const kt = null !== (tt = null === (rt = Ot.current) || void 0 === rt ? void 0 : rt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
        null === kt || void 0 === kt || kt.setAttribute("data-pad-slider", ""), null === kt || void 0 === kt || kt.setAttribute("data-pad-focusable", ""), null === kt || void 0 === kt || null === (Bt = kt.querySelector(".rangeslider__handle")) || void 0 === Bt || Bt.setAttribute("data-pad-slider-handle", ""), jt.current = kt
      }), []), (0, kt.useLayoutEffect)((() => {
        var tt, rt;
        ht ? null === (tt = jt.current) || void 0 === tt || tt.setAttribute("aria-disabled", "true") : null === (rt = jt.current) || void 0 === rt || rt.removeAttribute("aria-disabled")
      }), [ht]);
      const Pt = Math.max(Xt(gt), Xt(Bt)),
        ct = tt => {
          if (tt >= Nt) return Nt;
          if (tt <= Bt) return Bt;
          const rt = Number((Math.round((tt - Bt) / gt) * gt + Bt).toFixed(Pt));
          return Math.min(Nt, Math.max(Bt, rt))
        },
        bt = (0, kt.useRef)(Qt);
      bt.current = Qt, (0, kt.useEffect)((() => {
        const tt = Ot.current;
        if (!tt) return;
        const rt = tt => {
          var rt;
          Zt.has(tt.key) && (null === (rt = bt.current) || void 0 === rt || rt.call(bt))
        };
        return tt.addEventListener("keyup", rt), () => {
          tt.removeEventListener("keyup", rt)
        }
      }), []);
      const mt = (0, kt.useRef)(null),
        yt = (0, kt.useRef)((() => {}));
      yt.current = () => {
        null === dt || void 0 === dt || dt(!1), null === Qt || void 0 === Qt || Qt()
      }, (0, kt.useLayoutEffect)((() => {
        const tt = mt.current,
          rt = Ot.current;
        let Bt = !1;
        const kt = () => {
            tt.state.active && tt.handleEnd()
          },
          St = tt => {
            Bt = Array.from(tt.touches).some((tt => tt.target instanceof Node && rt.contains(tt.target))), "touchcancel" !== tt.type || Bt || kt()
          },
          Nt = () => {
            Bt || document.hasFocus() || kt()
          },
          gt = tt => {
            Bt || tt.buttons !== 1 << [0, 2, 1][tt.button] || kt()
          };
        return rt.addEventListener("touchstart", St, !0), rt.addEventListener("touchend", St, !0), rt.addEventListener("touchcancel", St, !0), window.addEventListener("blur", Nt), document.addEventListener("mousedown", gt, !0), () => {
          rt.removeEventListener("touchstart", St, !0), rt.removeEventListener("touchend", St, !0), rt.removeEventListener("touchcancel", St, !0), window.removeEventListener("blur", Nt), document.removeEventListener("mousedown", gt, !0), document.removeEventListener("mousemove", tt.handleDrag), document.removeEventListener("mouseup", tt.handleEnd), tt.state.active && yt.current()
        }
      }), []);
      const Ft = (0, kt.useRef)(!1);
      return (0, Mt.f)(jt, {
        adjust: tt => {
          if (ht) return;
          const kt = null !== wt && void 0 !== wt ? wt : Math.max(gt, Math.round((Nt - Bt) / 20 / gt) * gt),
            St = ct(rt + tt * kt * (Dt ? -1 : 1));
          St !== rt && (null === Kt || void 0 === Kt || Kt(), Lt(St), null === Qt || void 0 === Qt || Qt())
        },
        setFraction: tt => {
          if (ht) return;
          const kt = ct(Bt + (Dt ? 1 - tt : tt) * (Nt - Bt));
          kt !== rt && (Ft.current || (Ft.current = !0, null === Kt || void 0 === Kt || Kt()), Lt(kt))
        },
        endDrag: () => {
          Ft.current && (Ft.current = !1, null === Qt || void 0 === Qt || Qt())
        }
      }), (0, Wt.jsx)("div", {
        ref: Ot,
        style: {
          display: "contents"
        },
        ...it.c,
        children: (0, Wt.jsx)(St.b, {
          ref: mt,
          value: rt,
          min: Bt,
          max: Nt,
          step: gt,
          onChange: (tt, rt) => {
            if ("keydown" !== rt.type) {
              if ("mousemove" === rt.type && 0 === rt.buttons) return void mt.current.handleEnd();
              if (mt.current.state.limit <= 0) return
            }
            Lt(ct(tt))
          },
          orientation: Yt,
          reverse: Dt,
          tooltip: xt,
          labels: nt,
          handleLabel: Ut,
          format: ft,
          onChangeStart: () => {
            null === Kt || void 0 === Kt || Kt(), null === dt || void 0 === dt || dt(!0)
          },
          onChangeComplete: () => {
            yt.current()
          }
        })
      })
    }
    async function wt() {
      const tt = nt.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== dt.e.get("gameState") || (0, xt.s)() ? "confirm" : "cancel"
      });
      !0 === await tt.getResult() && (0, Ut.reloadBloxd)()
    }

    function ht(tt) {
      let {
        label: rt,
        options: Bt,
        value: kt,
        onChange: St,
        circleInfoText: Nt,
        note: Yt
      } = tt;
      return (0, Wt.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Wt.jsxs)("div", {
          className: "SliderText",
          children: [rt, Nt && (0, Wt.jsx)(gt.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Nt
          })]
        }), (0, Wt.jsx)(Lt.c, {
          ariaLabel: rt,
          options: Bt,
          value: kt,
          onChange: St
        }), Yt && (0, Wt.jsx)("div", {
          className: "SettingNote",
          children: Yt
        })]
      })
    }
  },
  10664: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => tr
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(8179),
      gt = Bt(778),
      Lt = Bt(155),
      Yt = Bt(2005),
      Dt = Bt(1912),
      dt = Bt(1977),
      xt = Bt(1902),
      nt = Bt(1787),
      Ut = Bt(2088),
      Mt = Bt(5068),
      it = Bt(5763),
      Wt = Bt(7174),
      ft = Bt(1366),
      Kt = Bt(1960),
      Zt = Bt(112),
      Xt = Bt(1452);
    const Qt = Bt.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var wt = Bt(1313),
      ht = Bt.n(wt),
      Ot = Bt(1815),
      jt = Bt(1781),
      Pt = Bt(8176),
      ct = Bt(1338);
    const bt = (0, kt.lazy)((() => Promise.all([Bt.e(155), Bt.e(105), Bt.e(200), Bt.e(201), Bt.e(162), Bt.e(710)]).then((() => Bt(10592))).then((tt => ({
      default: tt.ShaderPackPublishForm
    })))));

    function mt(tt) {
      let {
        details: rt,
        owner: Bt,
        onChanged: St
      } = tt;
      const {
        t: gt
      } = (0, Xt.B)(), Lt = (0, dt.useNavigatePreserveSearch)(), {
        userContext: Yt
      } = (0, ft.e)(), [nt, Ut] = (0, kt.useState)(!1), [Mt, it] = (0, kt.useState)(null), [Wt, Zt] = (0, kt.useState)(!1), {
        packId: Qt,
        name: wt,
        description: mt,
        live: yt
      } = rt;
      async function Ft(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St;
        Ut(!0), it(null);
        try {
          await tt(), rt()
        } catch (Bt) {
          console.error("Failed to change a shader pack", Bt), it((0, Pt.u)(Bt, gt, "shaderPackListing:ownerActionFailed"))
        } finally {
          Ut(!1)
        }
      }
      const pt = (0, Pt.o)(Yt);
      return (0, ct.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, ct.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: gt("general:manage")
        }), (0, Pt.Y)(Bt, !(null === yt || void 0 === yt || !yt.renderId), Date.now(), gt).map((tt => (0, ct.jsxs)("div", {
          className: ht()("ShaderPackOwnerNotice", {
            Warning: "warning" === tt.tone
          }),
          children: [(0, ct.jsx)(Ot.b, {
            name: "warning" === tt.tone ? "triangle-exclamation" : "circle-info"
          }), (0, ct.jsxs)("div", {
            children: [tt.text, tt.detail && (0, ct.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: tt.detail
            })]
          })]
        }, tt.text))), rt.ban && (0, ct.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, ct.jsx)(Ot.b, {
            name: "ban"
          }), (0, ct.jsxs)("div", {
            children: ["Banned by ", rt.ban.byName, " on ", new Date(rt.ban.at).toLocaleString()]
          })]
        }), Mt && (0, ct.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: Mt
        }), (0, ct.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, ct.jsxs)(xt.X, {
            disabled: nt,
            onClick: () => {
              !async function() {
                const tt = await jt.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: wt,
                  maxLength: Nt.F,
                  submitText: "general:save",
                  validate: tt => tt.trim().length < Nt.J ? gt("shaderPackListing:nameTooShort", {
                    min: String(Nt.J)
                  }) : null
                }).getResult();
                "notificationTornDown" !== tt && "submit" === (null === tt || void 0 === tt ? void 0 : tt.type) && tt.value.trim() !== wt && await Ft((() => Kt.e.updateShaderPack(Yt, {
                  packId: Qt,
                  name: tt.value.trim()
                })))
              }()
            },
            children: [(0, ct.jsx)(Ot.b, {
              name: "pen"
            }), " ", gt("shaderPackListing:rename")]
          }), (0, ct.jsxs)(xt.X, {
            disabled: nt,
            onClick: () => {
              !async function() {
                const tt = await jt.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: mt,
                  maxLength: Nt.s,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== tt && "submit" === (null === tt || void 0 === tt ? void 0 : tt.type) && tt.value.trim() !== mt && await Ft((() => Kt.e.updateShaderPack(Yt, {
                  packId: Qt,
                  description: tt.value.trim()
                })))
              }()
            },
            children: [(0, ct.jsx)(Ot.b, {
              name: "file-lines"
            }), " ", gt("shaderPackListing:editDescription")]
          }), (0, ct.jsxs)(xt.X, {
            disabled: nt || Bt.isBanned && !Bt.listed,
            onClick: () => {
              Ft((() => Kt.e.updateShaderPack(Yt, {
                packId: Qt,
                listed: !Bt.listed
              })))
            },
            children: [(0, ct.jsx)(Ot.b, {
              name: Bt.listed ? "eye-slash" : "eye"
            }), " ", gt(Bt.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Bt.isBanned && (0, ct.jsxs)(xt.g, {
            disabled: nt,
            onClick: () => {
              Zt(!Wt)
            },
            children: [(0, ct.jsx)(Ot.b, {
              name: "upload"
            }), " ", gt("shaderPackListing:uploadVersion")]
          }), (0, ct.jsxs)(xt.T, {
            disabled: nt || Bt.isBanned,
            onClick: () => {
              !async function() {
                !0 === await jt.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await Ft((() => Kt.e.deleteShaderPack(Yt, Qt)), (() => {
                  Lt(`${Pt.V}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, ct.jsx)(Ot.b, {
              name: "trash-can"
            }), " ", gt("general:delete")]
          }), pt && (0, ct.jsxs)(xt.T, {
            disabled: nt,
            onClick: () => {
              Ft((() => Kt.e.setShaderPackBanned(Yt, Qt, !Bt.isBanned)))
            },
            children: [(0, ct.jsx)(Ot.b, {
              name: Bt.isBanned ? "circle-check" : "ban"
            }), " ", Bt.isBanned ? "Unban" : "Ban"]
          })]
        }), Wt && (0, ct.jsx)(kt.Suspense, {
          fallback: (0, ct.jsx)(Dt.c, {}),
          children: (0, ct.jsx)(bt, {
            existing: {
              packId: Qt,
              name: wt,
              description: mt
            },
            onPublished: () => {
              Zt(!1), St()
            }
          })
        })]
      })
    }
    var yt = Bt(91),
      Ft = Bt(2525),
      pt = Bt(1559),
      st = Bt(10676),
      Ct = Bt(1465),
      Vt = Bt(10569),
      Tt = Bt(10562),
      ut = Bt(10581),
      Jt = Bt(1540);

    function At(tt) {
      let {
        item: rt
      } = tt;
      const {
        t: Bt
      } = (0, Xt.B)(), [St] = (0, Vt.e)(), [gt, Lt] = (0, kt.useState)(St), [Yt, Dt] = (0, kt.useState)(!1), [dt, xt] = (0, kt.useState)(!1), {
        s3Url: nt
      } = Ct.clientSideServerUrls, {
        width: Ut,
        height: Mt
      } = Nt.w.large, it = (0, Nt.z)(nt, rt, gt, "large"), {
        renderVersion: Wt
      } = rt;
      return (0, ct.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, ct.jsx)(ut.e, {
          selected: gt,
          onSelect: tt => {
            Lt(tt), Dt(!1)
          },
          imageUrl: tt => (0, Nt.z)(nt, rt, tt, "thumb")
        }), (0, ct.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Yt && (0, ct.jsxs)(Jt.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Wt ? void 0 : Bt("shaderPackListing:fullSize"),
            disabled: null === Wt,
            onClick: () => {
              xt(!0)
            },
            children: [(0, ct.jsx)("img", {
              src: it,
              width: Ut,
              height: Mt,
              alt: Bt(Pt.gb[gt]),
              draggable: !1
            }), (0, ct.jsx)(Tt.d, {
              item: rt
            })]
          }), !Yt && null !== Wt && (0, ct.jsxs)(ot, {
            side: "Right",
            onClick: () => {
              Dt(!0)
            },
            children: [(0, ct.jsx)(Ot.b, {
              name: "arrows-left-right"
            }), " ", Bt("shaderPackListing:compare")]
          }), Yt && null !== Wt && (0, ct.jsx)(lt, {
            item: rt,
            packUrl: it,
            baselineUrl: (0, Nt.p)(nt, Wt, gt, "large")
          }), Yt && (0, ct.jsx)(ot, {
            side: "Left",
            onClick: () => {
              Dt(!1)
            },
            children: Bt("shaderPackListing:withPack")
          }), Yt && (0, ct.jsx)(ot, {
            side: "Right",
            onClick: () => {
              Dt(!1)
            },
            children: Bt("shaderPackListing:withoutPack")
          })]
        }), dt && (0, ct.jsx)(qt, {
          fullUrl: (0, Nt.z)(nt, rt, gt, "full"),
          largeUrl: it,
          alt: Bt(Pt.gb[gt]),
          onClose: () => {
            xt(!1)
          }
        })]
      })
    }

    function qt(tt) {
      let {
        fullUrl: rt,
        largeUrl: Bt,
        alt: St,
        onClose: Nt
      } = tt;
      const gt = (0, kt.useRef)(null);
      return (0, pt.z)("popup", gt, Nt), (0, kt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), Nt())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), [Nt]), (0, yt.createPortal)((0, ct.jsxs)("div", {
        ref: gt,
        className: "ShaderPackFullSize",
        onClick: Nt,
        children: [(0, ct.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: rt,
          alt: St,
          draggable: !1,
          style: {
            backgroundImage: `url(${Bt})`
          }
        }), (0, ct.jsx)(xt.k, {
          className: "ShaderPackFullSizeClose",
          onClick: Nt
        })]
      }), document.body)
    }
    const zt = 5;

    function lt(tt) {
      let {
        item: rt,
        packUrl: Bt,
        baselineUrl: St
      } = tt;
      const {
        t: gt
      } = (0, Xt.B)(), [Lt, Yt] = (0, kt.useState)(50), Dt = (0, kt.useRef)(!1), dt = (0, kt.useRef)(null), {
        width: xt,
        height: nt
      } = Nt.w.large;

      function Ut(tt) {
        Yt((rt => (0, Ft.e)(rt + tt, 0, 100)))
      }

      function Mt(tt) {
        const rt = tt.currentTarget.getBoundingClientRect();
        Yt((0, Ft.e)((tt.clientX - rt.left) / rt.width * 100, 0, 100))
      }
      return (0, st.f)(dt, {
        adjust: tt => {
          Ut(tt * zt)
        },
        setFraction: tt => {
          Yt(100 * tt)
        },
        endDrag: () => {}
      }), (0, ct.jsxs)(Jt.d, {
        level: 3,
        surface: "raised",
        ref: dt,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": gt("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Lt),
        style: {
          "--split": `${Lt}%`
        },
        onKeyDown: function(tt) {
          const rt = "ArrowLeft" === tt.key ? -zt : "ArrowRight" === tt.key ? zt : 0;
          0 !== rt && (tt.preventDefault(), Ut(rt))
        },
        onPointerDown: tt => {
          Dt.current = !0, tt.currentTarget.setPointerCapture(tt.pointerId), Mt(tt)
        },
        onPointerMove: tt => {
          Dt.current && Mt(tt)
        },
        onPointerUp: () => {
          Dt.current = !1
        },
        onPointerCancel: () => {
          Dt.current = !1
        },
        children: [(0, ct.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: St,
          width: xt,
          height: nt,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Bt})`
          }
        }), (0, ct.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, ct.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Bt,
          width: xt,
          height: nt,
          alt: "",
          draggable: !1
        }), (0, ct.jsx)(Tt.d, {
          item: rt,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function ot(tt) {
      let {
        side: rt,
        onClick: Bt,
        children: kt
      } = tt;
      return (0, ct.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${rt}`,
        onClick: Bt,
        children: (0, ct.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: kt
        })
      })
    }
    var et = Bt(10678),
      Ht = Bt(1003),
      vt = Bt(1064),
      It = Bt(10657);
    const Gt = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Rt(tt) {
      const {
        userContext: rt
      } = (0, ft.e)(), [St, Nt] = (0, kt.useState)(null), [gt, Lt] = (0, kt.useState)(!1), [Yt, Dt] = (0, kt.useState)(!1), [dt, xt] = (0, kt.useState)(null), nt = null === tt || void 0 === tt ? void 0 : tt.packId, Ut = null === tt || void 0 === tt ? void 0 : tt.sourceHash;
      return (0, kt.useEffect)((() => {
        if (Lt(!1), xt(null), void 0 === nt) return;
        let tt = !1;
        return Promise.all([(0, Zt.hasUsableWebGpuAdapter)(), (0, It.g)()]).then((rt => {
          let [Bt, kt] = rt;
          var St;
          tt || (Nt(Bt), Lt((null === kt || void 0 === kt || null === (St = kt.listing) || void 0 === St ? void 0 : St.packId) === nt && kt.listing.sourceHash === Ut))
        })).catch((rt => {
          console.error("Failed to check whether this shader pack can be used", rt), tt || Nt(!1)
        })), () => {
          tt = !0
        }
      }), [nt, Ut]), {
        webGpuUsable: St,
        inUse: gt,
        busy: Yt,
        errorKey: dt,
        use: () => {
          null !== tt && async function(tt) {
            Dt(!0), xt(null);
            try {
              const {
                installListedShaderPack: kt
              } = await Promise.all([Bt.e(105), Bt.e(200), Bt.e(201), Bt.e(164)]).then((() => Bt(43911))), St = await kt({
                packId: tt.packId,
                sourceHash: tt.sourceHash,
                name: tt.name,
                ownerName: tt.ownerName,
                description: tt.description
              });
              if ("failed" === St.kind) return void xt(Gt[St.reason]);
              Lt(!0), Kt.e.recordShaderPackDownload(rt, tt.packId).catch((tt => {
                console.error("Failed to count a shader pack's download", tt)
              })), (0, et.m)()
            } catch (kt) {
              console.error("Failed to use the shader pack", kt), xt("shaderPack:unexpectedError")
            } finally {
              Dt(!1)
            }
          }(tt)
        }
      }
    }

    function Et(tt) {
      let {
        packUse: rt
      } = tt;
      const {
        t: Bt
      } = (0, Xt.B)(), {
        webGpuUsable: kt,
        inUse: St,
        busy: Nt,
        errorKey: gt,
        use: Lt
      } = rt, Yt = (0, vt.d)(), Dt = St && !Yt;
      return (0, ct.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, ct.jsxs)(xt.l, {
          disabled: !0 !== kt || St || Yt,
          loading: Nt,
          onClick: Lt,
          children: [(0, ct.jsx)(Ot.b, {
            name: Dt ? "check" : "download"
          }), " ", Bt(Dt ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Yt && (0, ct.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Bt("shaderPack:pausedOnIos")
        }), !Yt && !1 === kt && (0, ct.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Bt((0, Ht.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), gt && (0, ct.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Bt(gt)
        })]
      })
    }

    function tr() {
      var tt;
      const {
        t: rt
      } = (0, Xt.B)(), Bt = (0, dt.useNavigatePreserveSearch)(), {
        packId: Nt
      } = (0, St.x)(), {
        userContext: gt,
        isUserContextUpdating: Lt
      } = (0, ft.e)(), [nt, Mt] = (0, kt.useState)(null), [it, Zt] = (0, kt.useState)(null), [Qt, wt] = (0, kt.useState)(0), ht = (0, kt.useRef)(0);

      function Ot() {
        var tt;
        null !== (tt = (0, dt.getPreviousLocation)()) && void 0 !== tt && tt.startsWith(Pt.V) ? Bt(-1) : Bt(Pt.V)
      }(0, Wt.e)(Ot), (0, Vt.b)(), (0, kt.useEffect)((() => {
        if (Lt || void 0 === Nt) return;
        const tt = ++ht.current;
        Zt(null), Kt.e.getShaderPack(gt, Nt).then((rt => {
          ht.current === tt && Mt(rt)
        })).catch((rt => {
          ht.current === tt && (console.error("Failed to get the shader pack", rt), Mt(null), Zt({
            error: rt
          }))
        }))
      }), [Nt, gt, Lt, Qt]);
      const jt = () => {
          wt((tt => tt + 1))
        },
        bt = (null === nt || void 0 === nt ? void 0 : nt.packId) === Nt ? nt : null,
        yt = (0, Vt.h)(),
        Ft = Rt(null !== (tt = null === bt || void 0 === bt ? void 0 : bt.live) && void 0 !== tt ? tt : null),
        pt = null !== bt && void 0 !== bt && bt.live ? (0, ct.jsx)(rr, {
          item: bt.live,
          favourites: yt,
          packUse: Ft
        }) : null;
      return (0, ct.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== bt && (0, ct.jsx)(Ut.d, {
          meta: (0, Yt.$)(bt.name)
        }), (0, ct.jsx)(xt.e, {
          onClick: Ot,
          children: rt("shaderPackListing:backToPacks")
        }), null === bt && null === it && (0, ct.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, ct.jsx)(Dt.c, {})
        }), null !== it && (0, ct.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Pt.u)(it.error, rt, "shaderPackListing:loadPackFailed"), (0, ct.jsx)(xt.g, {
            onClick: jt,
            children: rt("general:tryAgain")
          })]
        }), null !== bt && null === it && (0, ct.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, ct.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, ct.jsx)("h1", {
              className: "FullyFancyText",
              children: bt.name
            }), pt]
          }), bt.live && (0, ct.jsx)(At, {
            item: bt.live
          }), bt.live && (0, ct.jsx)(Br, {
            item: bt.live,
            ownerPreview: bt.ownerPreview,
            bloxdhubSlug: bt.bloxdhubSlug,
            actions: pt
          }), bt.owner && (0, ct.jsx)(mt, {
            details: bt,
            owner: bt.owner,
            onChanged: jt
          })]
        })]
      })
    }

    function rr(tt) {
      let {
        item: rt,
        favourites: Bt,
        packUse: kt
      } = tt;
      const St = Bt.isFavourite(rt.packId);
      return (0, ct.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [Zt.featureFlags.settings.canUseShaderPacks && (0, ct.jsx)(Et, {
          packUse: kt
        }), (0, ct.jsx)(xt.x, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Bt.toggle(rt.packId)
          },
          isLiked: !0 === St,
          isLoading: null === St
        })]
      })
    }

    function Br(tt) {
      let {
        item: rt,
        ownerPreview: Bt,
        bloxdhubSlug: kt,
        actions: St
      } = tt;
      const {
        t: Lt
      } = (0, Xt.B)(), Yt = (0, it.o)(), Dt = null === kt ? null : (0, Nt.e)(kt);
      return (0, ct.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [rt.description && (0, ct.jsx)("p", {
          className: "ShaderPackDescription",
          children: rt.description
        }), (0, ct.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Bt || null !== Dt) && (0, ct.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Bt ? (0, ct.jsxs)(ct.Fragment, {
              children: [(0, ct.jsx)(Mt.i, {
                playerSocialPreview: Bt,
                showLocation: !1,
                linkToProfile: !0
              }), null !== Dt && (0, ct.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: Dt,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, ct.jsx)("img", {
                  src: Qt,
                  alt: Nt.b
                })
              })]
            }) : (0, ct.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: Dt,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [Nt.b, (0, ct.jsx)("img", {
                src: Qt,
                alt: ""
              })]
            })
          }), Pt.v.filter((tt => rt.features.includes(tt))).map((tt => (0, ct.jsx)(dt.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Pt.H)(tt),
            children: Lt(Pt.L[tt])
          }, tt)))]
        }), St, (0, ct.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, ct.jsxs)("div", {
            children: [(0, ct.jsx)("dt", {
              children: Lt("shaderPackListing:downloads")
            }), (0, ct.jsx)("dd", {
              children: (0, gt.J)(rt.downloads)
            })]
          }), (0, ct.jsx)(kr, {
            label: Lt("shaderPackListing:updated"),
            time: rt.listedUpdatedAt,
            now: Yt
          }), (0, ct.jsx)(kr, {
            label: Lt("shaderPackListing:created"),
            time: rt.publishedAt,
            now: Yt
          }), null !== rt.gpuCost && (0, ct.jsxs)("div", {
            children: [(0, ct.jsx)("dt", {
              children: Lt("shaderPackListing:lag")
            }), (0, ct.jsx)("dd", {
              children: Lt("shaderPackListing:lagPercent", {
                percent: String((0, Pt.S)(rt.gpuCost))
              })
            })]
          }), (0, ct.jsxs)("div", {
            children: [(0, ct.jsx)("dt", {
              children: Lt("shaderPackListing:size")
            }), (0, ct.jsx)("dd", {
              children: Lt("shaderPackListing:sizeValue", {
                kilobytes: String((0, Pt.P)(rt.sourceBytes))
              })
            })]
          }), (0, ct.jsxs)("div", {
            children: [(0, ct.jsx)("dt", {
              children: Lt("shaderPackListing:files")
            }), (0, ct.jsx)("dd", {
              children: rt.fileCount
            })]
          })]
        })]
      })
    }

    function kr(tt) {
      let {
        label: rt,
        time: Bt,
        now: kt
      } = tt;
      const {
        t: St,
        selectedLanguage: Nt
      } = (0, Xt.B)(), gt = new Date(Bt);
      let Yt = gt.toLocaleDateString();
      if (kt - Bt <= 30 * Lt.d) {
        const tt = (0, Xt.m)(Nt.code, "shaderPackListing:timeAgo");
        Yt = St("shaderPackListing:timeAgo", {
          time: (0, Lt.O)(tt, Bt, kt)
        })
      }
      return (0, ct.jsx)(nt.h, {
        tooltipInner: gt.toLocaleString(),
        children: (0, ct.jsxs)("div", {
          children: [(0, ct.jsx)("dt", {
            children: rt
          }), (0, ct.jsx)("dd", {
            children: Yt
          })]
        })
      })
    }
  },
  10562: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        item: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)();
      return null === rt.renderId || rt.previewsOutdated ? (0, gt.jsx)("div", {
        className: St()("ShaderPackPreviewsNotice", Bt),
        children: (0, gt.jsx)("span", {
          children: kt(null === rt.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10581: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(8179),
      gt = Bt(1452),
      Lt = Bt(8176),
      Yt = Bt(1338);

    function Dt(tt) {
      let {
        selected: rt,
        onSelect: Bt,
        imageUrl: kt
      } = tt;
      const {
        t: Dt
      } = (0, gt.B)();
      return (0, Yt.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Nt.M.map((tt => {
          const Nt = kt(tt);
          return (0, Yt.jsxs)("button", {
            type: "button",
            "aria-pressed": tt === rt,
            className: St()("ShaderPackViewOption", {
              Selected: tt === rt
            }),
            onClick: () => {
              Bt(tt)
            },
            children: [null !== Nt && (0, Yt.jsx)("img", {
              src: Nt,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Yt.jsx)("span", {
              className: "SmallTextBold",
              children: Dt(Lt.gb[tt])
            })]
          }, tt)
        }))
      })
    }
  },
  10700: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => xt
    });
    var kt = Bt(69);
    const St = "data-tab-swipe-ignore",
      Nt = {
        [St]: ""
      },
      gt = 60,
      Lt = 2.5,
      Yt = 700,
      Dt = 24,
      dt = `input, textarea, select, [contenteditable], [${St}]`;

    function xt(tt, rt, Bt) {
      const St = (0, kt.useRef)(Bt);
      St.current = Bt, (0, kt.useEffect)((() => {
        const Bt = tt.current;
        if (!rt || null === Bt) return;
        let kt = null;
        const Nt = tt => {
            kt = null;
            const rt = tt.touches[0];
            1 !== tt.touches.length || !(tt.target instanceof Element) || rt.clientX < Dt || rt.clientX > window.innerWidth - Dt || null !== tt.target.closest(dt) || (kt = {
              x: rt.clientX,
              y: rt.clientY,
              time: tt.timeStamp,
              target: tt.target
            })
          },
          xt = tt => {
            const rt = kt;
            if (kt = null, null === rt || tt.touches.length > 0 || tt.timeStamp - rt.time > Yt) return;
            const Nt = tt.changedTouches[0],
              Dt = Nt.clientX - rt.x,
              dt = Nt.clientY - rt.y;
            Math.abs(Dt) >= gt && Math.abs(Dt) >= Lt * Math.abs(dt) && ! function(tt, rt) {
              for (let Bt = tt; null !== Bt && Bt !== rt; Bt = Bt.parentElement)
                if (Bt.scrollWidth > Bt.clientWidth + 1) {
                  const tt = getComputedStyle(Bt).overflowX;
                  if ("auto" === tt || "scroll" === tt) return !0
                } return !1
            }(rt.target, Bt) && St.current(Dt < 0 ? 1 : -1)
          },
          nt = () => {
            kt = null
          };
        return Bt.addEventListener("touchstart", Nt, {
          passive: !0
        }), Bt.addEventListener("touchend", xt, {
          passive: !0
        }), Bt.addEventListener("touchcancel", nt, {
          passive: !0
        }), () => {
          Bt.removeEventListener("touchstart", Nt), Bt.removeEventListener("touchend", xt), Bt.removeEventListener("touchcancel", nt)
        }
      }), [tt, rt])
    }
  },
  10676: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      f: () => gt
    });
    var kt = Bt(69);
    const St = new WeakMap,
      Nt = tt => {
        var rt;
        const Bt = tt.closest("[data-pad-slider]");
        return Bt && null !== (rt = St.get(Bt)) && void 0 !== rt ? rt : null
      },
      gt = (tt, rt) => {
        const Bt = (0, kt.useRef)(rt);
        Bt.current = rt, (0, kt.useEffect)((() => {
          if (tt.current) return ((tt, rt) => (St.set(tt, rt), () => {
            St.get(tt) === rt && St.delete(tt)
          }))(tt.current, {
            adjust: tt => {
              Bt.current.adjust(tt)
            },
            setFraction: tt => {
              Bt.current.setFraction(tt)
            },
            endDrag: () => {
              Bt.current.endDrag()
            }
          })
        }), [tt])
      }
  },
  10657: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt
    });
    var kt = Bt(31);
    const St = "shaderPack";
    async function Nt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);