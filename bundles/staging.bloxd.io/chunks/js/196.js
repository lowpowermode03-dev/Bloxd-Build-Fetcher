export const id = 196;
export const ids = [196];
export const modules = {
  10414: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => gk,
      c: () => Pk,
      g: () => lk,
      i: () => Rk
    });
    var Qk = Gk(68),
      hk = Gk(10416),
      ck = Gk(6769),
      xk = Gk(1770),
      Hk = Gk(5066),
      Jk = Gk(1291),
      dk = Gk.n(Jk),
      Zk = Gk(19),
      jk = Gk(2113),
      Mk = Gk(1757),
      nk = Gk(2300),
      ek = Gk(10412),
      Xk = Gk(10438),
      Uk = Gk(1322);

    function gk(kk) {
      let {
        label: mk,
        onClick: Gk,
        checked: Qk,
        circleInfoText: hk,
        className: Hk,
        disabled: Jk,
        note: Zk
      } = kk;
      return (0, Uk.jsxs)("div", {
        "aria-disabled": Jk || void 0,
        "data-pad-focusable": !0,
        className: dk()("SettingBox CheckboxContainer", {
          [Hk]: Hk,
          SettingBoxDisabled: Jk
        }),
        onClick: () => {
          Jk || Gk(!Qk)
        },
        children: [(0, Uk.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Uk.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Uk.jsx)(ck.d, {
              className: "SettingsCheckbox",
              checked: Qk,
              disabled: Jk,
              onChange: () => {}
            })
          }), (0, Uk.jsxs)("div", {
            className: "CheckboxText",
            children: [mk, hk && (0, Uk.jsx)("span", {
              onClick: kk => kk.stopPropagation(),
              children: (0, Uk.jsx)(xk.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: hk
              })
            })]
          })]
        }), Zk && (0, Uk.jsx)("div", {
          className: "SettingNote",
          children: Zk
        })]
      })
    }

    function lk(kk) {
      let {
        name: mk,
        onChange: Gk,
        min: hk,
        max: ck,
        step: Hk,
        initValue: Jk,
        circleInfoText: Zk,
        format: jk,
        formatLabel: Mk = jk,
        className: nk,
        padStep: ek,
        disabled: Xk = !1,
        selectableMax: gk,
        cappedNote: lk,
        cappedNoteOnPush: pk = !1,
        note: qk,
        onChangeComplete: Rk,
        labelAction: Pk
      } = kk;
      const [Lk, ik] = (0, Qk.useState)(Jk), Ik = (0, Qk.useRef)(Jk), [Tk, vk] = (0, Qk.useState)(!1);
      (0, Qk.useEffect)((() => {
        Jk !== Ik.current && vk(!1), Ik.current = Jk, ik(Jk)
      }), [Jk]), (0, Qk.useEffect)((() => {
        vk(!1)
      }), [gk]);
      const Sk = void 0 !== gk && gk < ck,
        uk = Sk ? {
          "--slider-selectable": (gk - hk) / (ck - hk)
        } : void 0,
        Dk = Sk && lk && (!pk || Tk) ? lk : qk,
        ak = (0, Uk.jsxs)("div", {
          className: "SliderText",
          children: [`${mk}: ${Mk?Mk(Lk):Lk}`, Zk && (0, Uk.jsx)(xk.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Zk
          })]
        });
      return (0, Uk.jsxs)("div", {
        className: dk()("SettingBox SettingsSliderDiv", {
          [nk]: nk,
          SettingBoxDisabled: Xk,
          SliderCapped: Sk
        }),
        style: uk,
        children: [void 0 === Pk && ak, void 0 !== Pk && (0, Uk.jsxs)("div", {
          className: "SliderHeader",
          children: [ak, Pk]
        }), (0, Uk.jsx)("div", {
          className: "SliderDiv",
          children: (0, Uk.jsx)(Ck, {
            value: Lk,
            min: hk,
            max: ck,
            step: Hk,
            onChange: kk => {
              if (Sk && kk > gk && vk(!0), Sk && kk >= gk && Lk === gk) return;
              const mk = Sk ? Math.min(kk, gk) : kk;
              Sk && mk < gk && vk(!1), Ik.current = mk, ik(mk), Gk(mk)
            },
            onChangeComplete: Rk && (() => {
              Rk(Ik.current)
            }),
            format: jk,
            padStep: ek,
            disabled: Xk
          })
        }), Dk && (0, Uk.jsx)("div", {
          className: "SettingNote",
          children: Dk
        })]
      })
    }
    const pk = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function qk(kk) {
      var mk;
      return (null !== (mk = String(kk).split(".")[1]) && void 0 !== mk ? mk : "").length
    }

    function Ck(kk) {
      let {
        value: mk,
        min: Gk,
        max: ck,
        step: xk,
        onChange: Hk,
        orientation: Jk,
        reverse: dk,
        setIsChanging: Zk,
        tooltip: jk,
        labels: Mk,
        handleLabel: nk,
        format: gk,
        onChangeStart: lk,
        onChangeComplete: Ck,
        padStep: Rk,
        disabled: Pk = !1
      } = kk;
      const Lk = (0, Qk.useRef)(null),
        ik = (0, Qk.useRef)(null);
      (0, Qk.useLayoutEffect)((() => {
        var kk, mk, Gk;
        const Qk = null !== (kk = null === (mk = Lk.current) || void 0 === mk ? void 0 : mk.querySelector(".rangeslider")) && void 0 !== kk ? kk : null;
        null === Qk || void 0 === Qk || Qk.setAttribute("data-pad-slider", ""), null === Qk || void 0 === Qk || Qk.setAttribute("data-pad-focusable", ""), null === Qk || void 0 === Qk || null === (Gk = Qk.querySelector(".rangeslider__handle")) || void 0 === Gk || Gk.setAttribute("data-pad-slider-handle", ""), ik.current = Qk
      }), []), (0, Qk.useLayoutEffect)((() => {
        var kk, mk;
        Pk ? null === (kk = ik.current) || void 0 === kk || kk.setAttribute("aria-disabled", "true") : null === (mk = ik.current) || void 0 === mk || mk.removeAttribute("aria-disabled")
      }), [Pk]);
      const Ik = Math.max(qk(xk), qk(Gk)),
        Tk = kk => {
          if (kk >= ck) return ck;
          if (kk <= Gk) return Gk;
          const mk = Number((Math.round((kk - Gk) / xk) * xk + Gk).toFixed(Ik));
          return Math.min(ck, Math.max(Gk, mk))
        },
        vk = (0, Qk.useRef)(Ck);
      vk.current = Ck, (0, Qk.useEffect)((() => {
        const kk = Lk.current;
        if (!kk) return;
        const mk = kk => {
          var mk;
          pk.has(kk.key) && (null === (mk = vk.current) || void 0 === mk || mk.call(vk))
        };
        return kk.addEventListener("keyup", mk), () => {
          kk.removeEventListener("keyup", mk)
        }
      }), []);
      const Sk = (0, Qk.useRef)(null),
        uk = (0, Qk.useRef)((() => {}));
      uk.current = () => {
        null === Zk || void 0 === Zk || Zk(!1), null === Ck || void 0 === Ck || Ck()
      }, (0, Qk.useLayoutEffect)((() => {
        const kk = Sk.current,
          mk = Lk.current;
        let Gk = !1;
        const Qk = () => {
            kk.state.active && kk.handleEnd()
          },
          hk = kk => {
            Gk = Array.from(kk.touches).some((kk => kk.target instanceof Node && mk.contains(kk.target))), "touchcancel" !== kk.type || Gk || Qk()
          },
          ck = () => {
            Gk || document.hasFocus() || Qk()
          },
          xk = kk => {
            Gk || kk.buttons !== 1 << [0, 2, 1][kk.button] || Qk()
          };
        return mk.addEventListener("touchstart", hk, !0), mk.addEventListener("touchend", hk, !0), mk.addEventListener("touchcancel", hk, !0), window.addEventListener("blur", ck), document.addEventListener("mousedown", xk, !0), () => {
          mk.removeEventListener("touchstart", hk, !0), mk.removeEventListener("touchend", hk, !0), mk.removeEventListener("touchcancel", hk, !0), window.removeEventListener("blur", ck), document.removeEventListener("mousedown", xk, !0), document.removeEventListener("mousemove", kk.handleDrag), document.removeEventListener("mouseup", kk.handleEnd), kk.state.active && uk.current()
        }
      }), []);
      const Dk = (0, Qk.useRef)(!1);
      return (0, ek.f)(ik, {
        adjust: kk => {
          if (Pk) return;
          const Qk = null !== Rk && void 0 !== Rk ? Rk : Math.max(xk, Math.round((ck - Gk) / 20 / xk) * xk),
            hk = Tk(mk + kk * Qk * (dk ? -1 : 1));
          hk !== mk && (null === lk || void 0 === lk || lk(), Hk(hk), null === Ck || void 0 === Ck || Ck())
        },
        setFraction: kk => {
          if (Pk) return;
          const Qk = Tk(Gk + (dk ? 1 - kk : kk) * (ck - Gk));
          Qk !== mk && (Dk.current || (Dk.current = !0, null === lk || void 0 === lk || lk()), Hk(Qk))
        },
        endDrag: () => {
          Dk.current && (Dk.current = !1, null === Ck || void 0 === Ck || Ck())
        }
      }), (0, Uk.jsx)("div", {
        ref: Lk,
        style: {
          display: "contents"
        },
        ...Xk.c,
        children: (0, Uk.jsx)(hk.e, {
          ref: Sk,
          value: mk,
          min: Gk,
          max: ck,
          step: xk,
          onChange: (kk, mk) => {
            if ("keydown" !== mk.type) {
              if ("mousemove" === mk.type && 0 === mk.buttons) return void Sk.current.handleEnd();
              if (Sk.current.state.limit <= 0) return
            }
            Hk(Tk(kk))
          },
          orientation: Jk,
          reverse: dk,
          tooltip: jk,
          labels: Mk,
          handleLabel: nk,
          format: gk,
          onChangeStart: () => {
            null === lk || void 0 === lk || lk(), null === Zk || void 0 === Zk || Zk(!0)
          },
          onChangeComplete: () => {
            uk.current()
          }
        })
      })
    }
    async function Rk() {
      const kk = Mk.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Zk.b.get("gameState") || (0, jk.p)() ? "confirm" : "cancel"
      });
      !0 === await kk.getResult() && (0, nk.reloadBloxd)()
    }

    function Pk(kk) {
      let {
        label: mk,
        options: Gk,
        value: Qk,
        onChange: hk,
        circleInfoText: ck,
        note: Jk
      } = kk;
      return (0, Uk.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Uk.jsxs)("div", {
          className: "SliderText",
          children: [mk, ck && (0, Uk.jsx)(xk.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ck
          })]
        }), (0, Uk.jsx)(Hk.d, {
          ariaLabel: mk,
          options: Gk,
          value: Qk,
          onChange: hk
        }), Jk && (0, Uk.jsx)("div", {
          className: "SettingNote",
          children: Jk
        })]
      })
    }
  },
  10398: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => km
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(7872),
      xk = Gk(434),
      Hk = Gk(450),
      Jk = Gk(2010),
      dk = Gk(1922),
      Zk = Gk(1976),
      jk = Gk(1913),
      Mk = Gk(1770),
      nk = Gk(2077),
      ek = Gk(4925),
      Xk = Gk(5596),
      Uk = Gk(6983),
      gk = Gk(1355),
      lk = Gk(1958),
      pk = Gk(110),
      qk = Gk(1424);
    const Ck = Gk.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var Rk = Gk(1291),
      Pk = Gk.n(Rk),
      Lk = Gk(1807),
      ik = Gk(1757),
      Ik = Gk(7863),
      Tk = Gk(1322);
    const vk = (0, Qk.lazy)((() => Promise.all([Gk.e(151), Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(158), Gk.e(709)]).then((() => Gk(10326))).then((kk => ({
      default: kk.ShaderPackPublishForm
    })))));

    function Sk(kk) {
      let {
        details: mk,
        owner: Gk,
        onChanged: hk
      } = kk;
      const {
        t: xk
      } = (0, qk.F)(), Hk = (0, Zk.useNavigatePreserveSearch)(), {
        userContext: Jk
      } = (0, gk.b)(), [Mk, nk] = (0, Qk.useState)(!1), [ek, Xk] = (0, Qk.useState)(null), [Uk, pk] = (0, Qk.useState)(!1), {
        packId: Ck,
        name: Rk,
        description: Sk,
        live: uk
      } = mk;
      async function Dk(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk;
        nk(!0), Xk(null);
        try {
          await kk(), mk()
        } catch (Gk) {
          console.error("Failed to change a shader pack", Gk), Xk((0, Ik.x)(Gk, xk, "shaderPackListing:ownerActionFailed"))
        } finally {
          nk(!1)
        }
      }
      const ak = (0, Ik.u)(Jk);
      return (0, Tk.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, Tk.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: xk("general:manage")
        }), (0, Ik._)(Gk, !(null === uk || void 0 === uk || !uk.renderId), Date.now(), xk).map((kk => (0, Tk.jsxs)("div", {
          className: Pk()("ShaderPackOwnerNotice", {
            Warning: "warning" === kk.tone
          }),
          children: [(0, Tk.jsx)(Lk.c, {
            name: "warning" === kk.tone ? "triangle-exclamation" : "circle-info"
          }), (0, Tk.jsxs)("div", {
            children: [kk.text, kk.detail && (0, Tk.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: kk.detail
            })]
          })]
        }, kk.text))), mk.ban && (0, Tk.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, Tk.jsx)(Lk.c, {
            name: "ban"
          }), (0, Tk.jsxs)("div", {
            children: ["Banned by ", mk.ban.byName, " on ", new Date(mk.ban.at).toLocaleString()]
          })]
        }), ek && (0, Tk.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: ek
        }), (0, Tk.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, Tk.jsxs)(jk.ab, {
            disabled: Mk,
            onClick: () => {
              !async function() {
                const kk = await ik.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: Rk,
                  maxLength: ck.K,
                  submitText: "general:save",
                  validate: kk => kk.trim().length < ck.O ? xk("shaderPackListing:nameTooShort", {
                    min: String(ck.O)
                  }) : null
                }).getResult();
                "notificationTornDown" !== kk && "submit" === (null === kk || void 0 === kk ? void 0 : kk.type) && kk.value.trim() !== Rk && await Dk((() => lk.b.updateShaderPack(Jk, {
                  packId: Ck,
                  name: kk.value.trim()
                })))
              }()
            },
            children: [(0, Tk.jsx)(Lk.c, {
              name: "pen"
            }), " ", xk("shaderPackListing:rename")]
          }), (0, Tk.jsxs)(jk.ab, {
            disabled: Mk,
            onClick: () => {
              !async function() {
                const kk = await ik.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: Sk,
                  maxLength: ck.w,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== kk && "submit" === (null === kk || void 0 === kk ? void 0 : kk.type) && kk.value.trim() !== Sk && await Dk((() => lk.b.updateShaderPack(Jk, {
                  packId: Ck,
                  description: kk.value.trim()
                })))
              }()
            },
            children: [(0, Tk.jsx)(Lk.c, {
              name: "file-lines"
            }), " ", xk("shaderPackListing:editDescription")]
          }), (0, Tk.jsxs)(jk.ab, {
            disabled: Mk || Gk.isBanned && !Gk.listed,
            onClick: () => {
              Dk((() => lk.b.updateShaderPack(Jk, {
                packId: Ck,
                listed: !Gk.listed
              })))
            },
            children: [(0, Tk.jsx)(Lk.c, {
              name: Gk.listed ? "eye-slash" : "eye"
            }), " ", xk(Gk.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !Gk.isBanned && (0, Tk.jsxs)(jk.d, {
            disabled: Mk,
            onClick: () => {
              pk(!Uk)
            },
            children: [(0, Tk.jsx)(Lk.c, {
              name: "upload"
            }), " ", xk("shaderPackListing:uploadVersion")]
          }), (0, Tk.jsxs)(jk.V, {
            disabled: Mk || Gk.isBanned,
            onClick: () => {
              !async function() {
                !0 === await ik.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await Dk((() => lk.b.deleteShaderPack(Jk, Ck)), (() => {
                  Hk(`${Ik.W}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, Tk.jsx)(Lk.c, {
              name: "trash-can"
            }), " ", xk("general:delete")]
          }), ak && (0, Tk.jsxs)(jk.V, {
            disabled: Mk,
            onClick: () => {
              Dk((() => lk.b.setShaderPackBanned(Jk, Ck, !Gk.isBanned)))
            },
            children: [(0, Tk.jsx)(Lk.c, {
              name: Gk.isBanned ? "circle-check" : "ban"
            }), " ", Gk.isBanned ? "Unban" : "Ban"]
          })]
        }), Uk && (0, Tk.jsx)(Qk.Suspense, {
          fallback: (0, Tk.jsx)(dk.b, {}),
          children: (0, Tk.jsx)(vk, {
            existing: {
              packId: Ck,
              name: Rk,
              description: Sk
            },
            onPublished: () => {
              pk(!1), hk()
            }
          })
        })]
      })
    }
    var uk = Gk(87),
      Dk = Gk(2542),
      ak = Gk(1513),
      wk = Gk(10412),
      Ek = Gk(1439),
      Yk = Gk(10299),
      Ok = Gk(10297),
      Kk = Gk(10310),
      bk = Gk(1500);

    function tk(kk) {
      let {
        item: mk
      } = kk;
      const {
        t: Gk
      } = (0, qk.F)(), [hk] = (0, Yk.g)(), [xk, Hk] = (0, Qk.useState)(hk), [Jk, dk] = (0, Qk.useState)(!1), [Zk, jk] = (0, Qk.useState)(!1), {
        s3Url: Mk
      } = Ek.clientSideServerUrls, {
        width: nk,
        height: ek
      } = ck.A.large, Xk = (0, ck.E)(Mk, mk, xk, "large"), {
        renderVersion: Uk
      } = mk;
      return (0, Tk.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, Tk.jsx)(Kk.b, {
          selected: xk,
          onSelect: kk => {
            Hk(kk), dk(!1)
          },
          imageUrl: kk => (0, ck.E)(Mk, mk, kk, "thumb")
        }), (0, Tk.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!Jk && (0, Tk.jsxs)(bk.c, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === Uk ? void 0 : Gk("shaderPackListing:fullSize"),
            disabled: null === Uk,
            onClick: () => {
              jk(!0)
            },
            children: [(0, Tk.jsx)("img", {
              src: Xk,
              width: nk,
              height: ek,
              alt: Gk(Ik.hb[xk]),
              draggable: !1
            }), (0, Tk.jsx)(Ok.d, {
              item: mk
            })]
          }), !Jk && null !== Uk && (0, Tk.jsxs)(Vk, {
            side: "Right",
            onClick: () => {
              dk(!0)
            },
            children: [(0, Tk.jsx)(Lk.c, {
              name: "arrows-left-right"
            }), " ", Gk("shaderPackListing:compare")]
          }), Jk && null !== Uk && (0, Tk.jsx)(Wk, {
            item: mk,
            packUrl: Xk,
            baselineUrl: (0, ck.s)(Mk, Uk, xk, "large")
          }), Jk && (0, Tk.jsx)(Vk, {
            side: "Left",
            onClick: () => {
              dk(!1)
            },
            children: Gk("shaderPackListing:withPack")
          }), Jk && (0, Tk.jsx)(Vk, {
            side: "Right",
            onClick: () => {
              dk(!1)
            },
            children: Gk("shaderPackListing:withoutPack")
          })]
        }), Zk && (0, Tk.jsx)(Bk, {
          fullUrl: (0, ck.E)(Mk, mk, xk, "full"),
          largeUrl: Xk,
          alt: Gk(Ik.hb[xk]),
          onClose: () => {
            jk(!1)
          }
        })]
      })
    }

    function Bk(kk) {
      let {
        fullUrl: mk,
        largeUrl: Gk,
        alt: hk,
        onClose: ck
      } = kk;
      const xk = (0, Qk.useRef)(null);
      return (0, ak.w)("popup", xk, ck), (0, Qk.useEffect)((() => {
        function kk(kk) {
          "Escape" === kk.key && (kk.stopPropagation(), ck())
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [ck]), (0, uk.createPortal)((0, Tk.jsxs)("div", {
        ref: xk,
        className: "ShaderPackFullSize",
        onClick: ck,
        children: [(0, Tk.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: mk,
          alt: hk,
          draggable: !1,
          style: {
            backgroundImage: `url(${Gk})`
          }
        }), (0, Tk.jsx)(jk.g, {
          className: "ShaderPackFullSizeClose",
          onClick: ck
        })]
      }), document.body)
    }
    const Nk = 5;

    function Wk(kk) {
      let {
        item: mk,
        packUrl: Gk,
        baselineUrl: hk
      } = kk;
      const {
        t: xk
      } = (0, qk.F)(), [Hk, Jk] = (0, Qk.useState)(50), dk = (0, Qk.useRef)(!1), Zk = (0, Qk.useRef)(null), {
        width: jk,
        height: Mk
      } = ck.A.large;

      function nk(kk) {
        Jk((mk => (0, Dk.d)(mk + kk, 0, 100)))
      }

      function ek(kk) {
        const mk = kk.currentTarget.getBoundingClientRect();
        Jk((0, Dk.d)((kk.clientX - mk.left) / mk.width * 100, 0, 100))
      }
      return (0, wk.f)(Zk, {
        adjust: kk => {
          nk(kk * Nk)
        },
        setFraction: kk => {
          Jk(100 * kk)
        },
        endDrag: () => {}
      }), (0, Tk.jsxs)(bk.c, {
        level: 3,
        surface: "raised",
        ref: Zk,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": xk("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(Hk),
        style: {
          "--split": `${Hk}%`
        },
        onKeyDown: function(kk) {
          const mk = "ArrowLeft" === kk.key ? -Nk : "ArrowRight" === kk.key ? Nk : 0;
          0 !== mk && (kk.preventDefault(), nk(mk))
        },
        onPointerDown: kk => {
          dk.current = !0, kk.currentTarget.setPointerCapture(kk.pointerId), ek(kk)
        },
        onPointerMove: kk => {
          dk.current && ek(kk)
        },
        onPointerUp: () => {
          dk.current = !1
        },
        onPointerCancel: () => {
          dk.current = !1
        },
        children: [(0, Tk.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: hk,
          width: jk,
          height: Mk,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${Gk})`
          }
        }), (0, Tk.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, Tk.jsx)("img", {
          className: "ShaderPackComparePack",
          src: Gk,
          width: jk,
          height: Mk,
          alt: "",
          draggable: !1
        }), (0, Tk.jsx)(Ok.d, {
          item: mk,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function Vk(kk) {
      let {
        side: mk,
        onClick: Gk,
        children: Qk
      } = kk;
      return (0, Tk.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${mk}`,
        onClick: Gk,
        children: (0, Tk.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: Qk
        })
      })
    }
    var zk = Gk(10414),
      Ak = Gk(990),
      yk = Gk(1059),
      Fk = Gk(10389);
    const fk = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function rk(kk) {
      const {
        userContext: mk
      } = (0, gk.b)(), [hk, ck] = (0, Qk.useState)(null), [xk, Hk] = (0, Qk.useState)(!1), [Jk, dk] = (0, Qk.useState)(!1), [Zk, jk] = (0, Qk.useState)(null), Mk = null === kk || void 0 === kk ? void 0 : kk.packId, nk = null === kk || void 0 === kk ? void 0 : kk.sourceHash;
      return (0, Qk.useEffect)((() => {
        if (Hk(!1), jk(null), void 0 === Mk) return;
        let kk = !1;
        return Promise.all([(0, pk.hasUsableWebGpuAdapter)(), (0, Fk.g)()]).then((mk => {
          let [Gk, Qk] = mk;
          var hk;
          kk || (ck(Gk), Hk((null === Qk || void 0 === Qk || null === (hk = Qk.listing) || void 0 === hk ? void 0 : hk.packId) === Mk && Qk.listing.sourceHash === nk))
        })).catch((mk => {
          console.error("Failed to check whether this shader pack can be used", mk), kk || ck(!1)
        })), () => {
          kk = !0
        }
      }), [Mk, nk]), {
        webGpuUsable: hk,
        inUse: xk,
        busy: Jk,
        errorKey: Zk,
        use: () => {
          null !== kk && async function(kk) {
            dk(!0), jk(null);
            try {
              const {
                installListedShaderPack: Qk
              } = await Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(160)]).then((() => Gk(43920))), hk = await Qk({
                packId: kk.packId,
                sourceHash: kk.sourceHash,
                name: kk.name,
                ownerName: kk.ownerName,
                description: kk.description
              });
              if ("failed" === hk.kind) return void jk(fk[hk.reason]);
              Hk(!0), lk.b.recordShaderPackDownload(mk, kk.packId).catch((kk => {
                console.error("Failed to count a shader pack's download", kk)
              })), (0, zk.i)()
            } catch (Qk) {
              console.error("Failed to use the shader pack", Qk), jk("shaderPack:unexpectedError")
            } finally {
              dk(!1)
            }
          }(kk)
        }
      }
    }

    function sk(kk) {
      let {
        packUse: mk
      } = kk;
      const {
        t: Gk
      } = (0, qk.F)(), {
        webGpuUsable: Qk,
        inUse: hk,
        busy: ck,
        errorKey: xk,
        use: Hk
      } = mk, Jk = (0, yk.d)(), dk = hk && !Jk;
      return (0, Tk.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, Tk.jsxs)(jk.k, {
          disabled: !0 !== Qk || hk || Jk,
          loading: ck,
          onClick: Hk,
          children: [(0, Tk.jsx)(Lk.c, {
            name: dk ? "check" : "download"
          }), " ", Gk(dk ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), Jk && (0, Tk.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Gk("shaderPack:pausedOnIos")
        }), !Jk && !1 === Qk && (0, Tk.jsx)("div", {
          className: "ShaderPackUseNote",
          children: Gk((0, Ak.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), xk && (0, Tk.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: Gk(xk)
        })]
      })
    }

    function km() {
      var kk;
      const {
        t: mk
      } = (0, qk.F)(), Gk = (0, Zk.useNavigatePreserveSearch)(), {
        packId: ck
      } = (0, hk.v)(), {
        userContext: xk,
        isUserContextUpdating: Hk
      } = (0, gk.b)(), [Mk, ek] = (0, Qk.useState)(null), [Xk, pk] = (0, Qk.useState)(null), [Ck, Rk] = (0, Qk.useState)(0), Pk = (0, Qk.useRef)(0);

      function Lk() {
        var kk;
        null !== (kk = (0, Zk.getPreviousLocation)()) && void 0 !== kk && kk.startsWith(Ik.W) ? Gk(-1) : Gk(Ik.W)
      }(0, Uk.c)(Lk), (0, Yk.d)(), (0, Qk.useEffect)((() => {
        if (Hk || void 0 === ck) return;
        const kk = ++Pk.current;
        pk(null), lk.b.getShaderPack(xk, ck).then((mk => {
          Pk.current === kk && ek(mk)
        })).catch((mk => {
          Pk.current === kk && (console.error("Failed to get the shader pack", mk), ek(null), pk({
            error: mk
          }))
        }))
      }), [ck, xk, Hk, Ck]);
      const ik = () => {
          Rk((kk => kk + 1))
        },
        vk = (null === Mk || void 0 === Mk ? void 0 : Mk.packId) === ck ? Mk : null,
        uk = (0, Yk.k)(),
        Dk = rk(null !== (kk = null === vk || void 0 === vk ? void 0 : vk.live) && void 0 !== kk ? kk : null),
        ak = null !== vk && void 0 !== vk && vk.live ? (0, Tk.jsx)(mm, {
          item: vk.live,
          favourites: uk,
          packUse: Dk
        }) : null;
      return (0, Tk.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== vk && (0, Tk.jsx)(nk.c, {
          meta: (0, Jk.S)(vk.name)
        }), (0, Tk.jsx)(jk.b, {
          onClick: Lk,
          children: mk("shaderPackListing:backToPacks")
        }), null === vk && null === Xk && (0, Tk.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, Tk.jsx)(dk.b, {})
        }), null !== Xk && (0, Tk.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, Ik.x)(Xk.error, mk, "shaderPackListing:loadPackFailed"), (0, Tk.jsx)(jk.d, {
            onClick: ik,
            children: mk("general:tryAgain")
          })]
        }), null !== vk && null === Xk && (0, Tk.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, Tk.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, Tk.jsx)("h1", {
              className: "FullyFancyText",
              children: vk.name
            }), ak]
          }), vk.live && (0, Tk.jsx)(tk, {
            item: vk.live
          }), vk.live && (0, Tk.jsx)(Gm, {
            item: vk.live,
            ownerPreview: vk.ownerPreview,
            bloxdhubSlug: vk.bloxdhubSlug,
            actions: ak
          }), vk.owner && (0, Tk.jsx)(Sk, {
            details: vk,
            owner: vk.owner,
            onChanged: ik
          })]
        })]
      })
    }

    function mm(kk) {
      let {
        item: mk,
        favourites: Gk,
        packUse: Qk
      } = kk;
      const hk = Gk.isFavourite(mk.packId);
      return (0, Tk.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [pk.featureFlags.settings.canUseShaderPacks && (0, Tk.jsx)(sk, {
          packUse: Qk
        }), (0, Tk.jsx)(jk.w, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            Gk.toggle(mk.packId)
          },
          isLiked: !0 === hk,
          isLoading: null === hk
        })]
      })
    }

    function Gm(kk) {
      let {
        item: mk,
        ownerPreview: Gk,
        bloxdhubSlug: Qk,
        actions: hk
      } = kk;
      const {
        t: Hk
      } = (0, qk.F)(), Jk = (0, Xk.q)(), dk = null === Qk ? null : (0, ck.f)(Qk);
      return (0, Tk.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [mk.description && (0, Tk.jsx)("p", {
          className: "ShaderPackDescription",
          children: mk.description
        }), (0, Tk.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== Gk || null !== dk) && (0, Tk.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== Gk ? (0, Tk.jsxs)(Tk.Fragment, {
              children: [(0, Tk.jsx)(ek.f, {
                playerSocialPreview: Gk,
                showLocation: !1,
                linkToProfile: !0
              }), null !== dk && (0, Tk.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: dk,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, Tk.jsx)("img", {
                  src: Ck,
                  alt: ck.e
                })
              })]
            }) : (0, Tk.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: dk,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [ck.e, (0, Tk.jsx)("img", {
                src: Ck,
                alt: ""
              })]
            })
          }), Ik.B.filter((kk => mk.features.includes(kk))).map((kk => (0, Tk.jsx)(Zk.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, Ik.K)(kk),
            children: Hk(Ik.O[kk])
          }, kk)))]
        }), hk, (0, Tk.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, Tk.jsxs)("div", {
            children: [(0, Tk.jsx)("dt", {
              children: Hk("shaderPackListing:downloads")
            }), (0, Tk.jsx)("dd", {
              children: (0, xk.x)(mk.downloads)
            })]
          }), (0, Tk.jsx)(Qm, {
            label: Hk("shaderPackListing:updated"),
            time: mk.listedUpdatedAt,
            now: Jk
          }), (0, Tk.jsx)(Qm, {
            label: Hk("shaderPackListing:created"),
            time: mk.publishedAt,
            now: Jk
          }), null !== mk.gpuCost && (0, Tk.jsxs)("div", {
            children: [(0, Tk.jsx)("dt", {
              children: Hk("shaderPackListing:lag")
            }), (0, Tk.jsx)("dd", {
              children: Hk("shaderPackListing:lagPercent", {
                percent: String((0, Ik.V)(mk.gpuCost))
              })
            })]
          }), (0, Tk.jsxs)("div", {
            children: [(0, Tk.jsx)("dt", {
              children: Hk("shaderPackListing:size")
            }), (0, Tk.jsx)("dd", {
              children: Hk("shaderPackListing:sizeValue", {
                kilobytes: String((0, Ik.S)(mk.sourceBytes))
              })
            })]
          }), (0, Tk.jsxs)("div", {
            children: [(0, Tk.jsx)("dt", {
              children: Hk("shaderPackListing:files")
            }), (0, Tk.jsx)("dd", {
              children: mk.fileCount
            })]
          })]
        })]
      })
    }

    function Qm(kk) {
      let {
        label: mk,
        time: Gk,
        now: Qk
      } = kk;
      const {
        t: hk,
        selectedLanguage: ck
      } = (0, qk.F)(), xk = new Date(Gk);
      let Jk = xk.toLocaleDateString();
      if (Qk - Gk <= 30 * Hk.h) {
        const kk = (0, qk.o)(ck.code, "shaderPackListing:timeAgo");
        Jk = hk("shaderPackListing:timeAgo", {
          time: (0, Hk.V)(kk, Gk, Qk)
        })
      }
      return (0, Tk.jsx)(Mk.h, {
        tooltipInner: xk.toLocaleString(),
        children: (0, Tk.jsxs)("div", {
          children: [(0, Tk.jsx)("dt", {
            children: mk
          }), (0, Tk.jsx)("dd", {
            children: Jk
          })]
        })
      })
    }
  },
  10297: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        item: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ck.F)();
      return null === mk.renderId || mk.previewsOutdated ? (0, xk.jsx)("div", {
        className: hk()("ShaderPackPreviewsNotice", Gk),
        children: (0, xk.jsx)("span", {
          children: Qk(null === mk.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10310: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(7872),
      xk = Gk(1424),
      Hk = Gk(7863),
      Jk = Gk(1322);

    function dk(kk) {
      let {
        selected: mk,
        onSelect: Gk,
        imageUrl: Qk
      } = kk;
      const {
        t: dk
      } = (0, xk.F)();
      return (0, Jk.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: ck.Q.map((kk => {
          const ck = Qk(kk);
          return (0, Jk.jsxs)("button", {
            type: "button",
            "aria-pressed": kk === mk,
            className: hk()("ShaderPackViewOption", {
              Selected: kk === mk
            }),
            onClick: () => {
              Gk(kk)
            },
            children: [null !== ck && (0, Jk.jsx)("img", {
              src: ck,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Jk.jsx)("span", {
              className: "SmallTextBold",
              children: dk(Hk.hb[kk])
            })]
          }, kk)
        }))
      })
    }
  },
  10438: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => jk
    });
    var Qk = Gk(68);
    const hk = "data-tab-swipe-ignore",
      ck = {
        [hk]: ""
      },
      xk = 60,
      Hk = 2.5,
      Jk = 700,
      dk = 24,
      Zk = `input, textarea, select, [contenteditable], [${hk}]`;

    function jk(kk, mk, Gk) {
      const hk = (0, Qk.useRef)(Gk);
      hk.current = Gk, (0, Qk.useEffect)((() => {
        const Gk = kk.current;
        if (!mk || null === Gk) return;
        let Qk = null;
        const ck = kk => {
            Qk = null;
            const mk = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || mk.clientX < dk || mk.clientX > window.innerWidth - dk || null !== kk.target.closest(Zk) || (Qk = {
              x: mk.clientX,
              y: mk.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          jk = kk => {
            const mk = Qk;
            if (Qk = null, null === mk || kk.touches.length > 0 || kk.timeStamp - mk.time > Jk) return;
            const ck = kk.changedTouches[0],
              dk = ck.clientX - mk.x,
              Zk = ck.clientY - mk.y;
            Math.abs(dk) >= xk && Math.abs(dk) >= Hk * Math.abs(Zk) && ! function(kk, mk) {
              for (let Gk = kk; null !== Gk && Gk !== mk; Gk = Gk.parentElement)
                if (Gk.scrollWidth > Gk.clientWidth + 1) {
                  const kk = getComputedStyle(Gk).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(mk.target, Gk) && hk.current(dk < 0 ? 1 : -1)
          },
          Mk = () => {
            Qk = null
          };
        return Gk.addEventListener("touchstart", ck, {
          passive: !0
        }), Gk.addEventListener("touchend", jk, {
          passive: !0
        }), Gk.addEventListener("touchcancel", Mk, {
          passive: !0
        }), () => {
          Gk.removeEventListener("touchstart", ck), Gk.removeEventListener("touchend", jk), Gk.removeEventListener("touchcancel", Mk)
        }
      }), [kk, mk])
    }
  },
  10412: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => xk
    });
    var Qk = Gk(68);
    const hk = new WeakMap,
      ck = kk => {
        var mk;
        const Gk = kk.closest("[data-pad-slider]");
        return Gk && null !== (mk = hk.get(Gk)) && void 0 !== mk ? mk : null
      },
      xk = (kk, mk) => {
        const Gk = (0, Qk.useRef)(mk);
        Gk.current = mk, (0, Qk.useEffect)((() => {
          if (kk.current) return ((kk, mk) => (hk.set(kk, mk), () => {
            hk.get(kk) === mk && hk.delete(kk)
          }))(kk.current, {
            adjust: kk => {
              Gk.current.adjust(kk)
            },
            setFraction: kk => {
              Gk.current.setFraction(kk)
            },
            endDrag: () => {
              Gk.current.endDrag()
            }
          })
        }), [kk])
      }
  },
  10389: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      g: () => ck
    });
    var Qk = Gk(39);
    const hk = "shaderPack";
    async function ck() {
      var kk;
      let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);