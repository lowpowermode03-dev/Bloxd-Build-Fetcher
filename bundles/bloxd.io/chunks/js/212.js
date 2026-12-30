export const id = 212;
export const ids = [212];
export const modules = {
  11157: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => VD,
      g: () => AD,
      i: () => eD,
      k: () => MD
    });
    var cD = aD(70),
      mD = aD(11161),
      kD = aD(7544),
      TD = aD(1883),
      vD = aD(5867),
      nD = aD(1399),
      sD = aD.n(nD),
      ID = aD(25),
      uD = aD(2238),
      yD = aD(1870),
      SD = aD(2478),
      CD = aD(11154),
      FD = aD(11187),
      jD = aD(1435);

    function VD(DD) {
      let {
        label: ED,
        onClick: aD,
        checked: cD,
        circleInfoText: mD,
        className: vD,
        disabled: nD,
        note: ID
      } = DD;
      return (0, jD.jsxs)("div", {
        "aria-disabled": nD || void 0,
        "data-pad-focusable": !0,
        className: sD()("SettingBox CheckboxContainer", {
          [vD]: vD,
          SettingBoxDisabled: nD
        }),
        onClick: () => {
          nD || aD(!cD)
        },
        children: [(0, jD.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, jD.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, jD.jsx)(kD.d, {
              className: "SettingsCheckbox",
              checked: cD,
              disabled: nD,
              onChange: () => {}
            })
          }), (0, jD.jsxs)("div", {
            className: "CheckboxText",
            children: [ED, mD && (0, jD.jsx)("span", {
              onClick: DD => DD.stopPropagation(),
              children: (0, jD.jsx)(TD.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: mD
              })
            })]
          })]
        }), ID && (0, jD.jsx)("div", {
          className: "SettingNote",
          children: ID
        })]
      })
    }

    function eD(DD) {
      let {
        name: ED,
        onChange: aD,
        min: mD,
        max: kD,
        step: vD,
        initValue: nD,
        circleInfoText: ID,
        format: uD,
        formatLabel: yD = uD,
        className: SD,
        padStep: CD,
        disabled: FD = !1,
        selectableMax: VD,
        cappedNote: eD,
        cappedNoteOnPush: bD = !1,
        note: WD,
        onChangeComplete: MD,
        labelAction: AD
      } = DD;
      const [PD, ND] = (0, cD.useState)(nD), GD = (0, cD.useRef)(nD), [tD, KD] = (0, cD.useState)(!1);
      (0, cD.useEffect)((() => {
        nD !== GD.current && KD(!1), GD.current = nD, ND(nD)
      }), [nD]), (0, cD.useEffect)((() => {
        KD(!1)
      }), [VD]);
      const HD = void 0 !== VD && VD < kD,
        QD = HD ? {
          "--slider-selectable": (VD - mD) / (kD - mD)
        } : void 0,
        rD = HD && eD && (!bD || tD) ? eD : WD,
        qD = (0, jD.jsxs)("div", {
          className: "SliderText",
          children: [`${ED}: ${yD?yD(PD):PD}`, ID && (0, jD.jsx)(TD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ID
          })]
        });
      return (0, jD.jsxs)("div", {
        className: sD()("SettingBox SettingsSliderDiv", {
          [SD]: SD,
          SettingBoxDisabled: FD,
          SliderCapped: HD
        }),
        style: QD,
        children: [void 0 === AD && qD, void 0 !== AD && (0, jD.jsxs)("div", {
          className: "SliderHeader",
          children: [qD, AD]
        }), (0, jD.jsx)("div", {
          className: "SliderDiv",
          children: (0, jD.jsx)(wD, {
            value: PD,
            min: mD,
            max: kD,
            step: vD,
            onChange: DD => {
              if (HD && DD > VD && KD(!0), HD && DD >= VD && PD === VD) return;
              const ED = HD ? Math.min(DD, VD) : DD;
              HD && ED < VD && KD(!1), GD.current = ED, ND(ED), aD(ED)
            },
            onChangeComplete: MD && (() => {
              MD(GD.current)
            }),
            format: uD,
            padStep: CD,
            disabled: FD
          })
        }), rD && (0, jD.jsx)("div", {
          className: "SettingNote",
          children: rD
        })]
      })
    }
    const bD = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function WD(DD) {
      var ED;
      return (null !== (ED = String(DD).split(".")[1]) && void 0 !== ED ? ED : "").length
    }

    function wD(DD) {
      let {
        value: ED,
        min: aD,
        max: kD,
        step: TD,
        onChange: vD,
        orientation: nD,
        reverse: sD,
        setIsChanging: ID,
        tooltip: uD,
        labels: yD,
        handleLabel: SD,
        format: VD,
        onChangeStart: eD,
        onChangeComplete: wD,
        padStep: MD,
        disabled: AD = !1
      } = DD;
      const PD = (0, cD.useRef)(null),
        ND = (0, cD.useRef)(null);
      (0, cD.useLayoutEffect)((() => {
        var DD, ED, aD;
        const cD = null !== (DD = null === (ED = PD.current) || void 0 === ED ? void 0 : ED.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
        null === cD || void 0 === cD || cD.setAttribute("data-pad-slider", ""), null === cD || void 0 === cD || cD.setAttribute("data-pad-focusable", ""), null === cD || void 0 === cD || null === (aD = cD.querySelector(".rangeslider__handle")) || void 0 === aD || aD.setAttribute("data-pad-slider-handle", ""), ND.current = cD
      }), []), (0, cD.useLayoutEffect)((() => {
        var DD, ED;
        AD ? null === (DD = ND.current) || void 0 === DD || DD.setAttribute("aria-disabled", "true") : null === (ED = ND.current) || void 0 === ED || ED.removeAttribute("aria-disabled")
      }), [AD]);
      const GD = Math.max(WD(TD), WD(aD)),
        tD = DD => {
          if (DD >= kD) return kD;
          if (DD <= aD) return aD;
          const ED = Number((Math.round((DD - aD) / TD) * TD + aD).toFixed(GD));
          return Math.min(kD, Math.max(aD, ED))
        },
        KD = (0, cD.useRef)(wD);
      KD.current = wD, (0, cD.useEffect)((() => {
        const DD = PD.current;
        if (!DD) return;
        const ED = DD => {
          var ED;
          bD.has(DD.key) && (null === (ED = KD.current) || void 0 === ED || ED.call(KD))
        };
        return DD.addEventListener("keyup", ED), () => {
          DD.removeEventListener("keyup", ED)
        }
      }), []);
      const HD = (0, cD.useRef)(null),
        QD = (0, cD.useRef)((() => {}));
      QD.current = () => {
        null === ID || void 0 === ID || ID(!1), null === wD || void 0 === wD || wD()
      }, (0, cD.useLayoutEffect)((() => {
        const DD = HD.current,
          ED = PD.current;
        let aD = !1;
        const cD = () => {
            DD.state.active && DD.handleEnd()
          },
          mD = DD => {
            aD = Array.from(DD.touches).some((DD => DD.target instanceof Node && ED.contains(DD.target))), "touchcancel" !== DD.type || aD || cD()
          },
          kD = () => {
            aD || document.hasFocus() || cD()
          },
          TD = DD => {
            aD || DD.buttons !== 1 << [0, 2, 1][DD.button] || cD()
          };
        return ED.addEventListener("touchstart", mD, !0), ED.addEventListener("touchend", mD, !0), ED.addEventListener("touchcancel", mD, !0), window.addEventListener("blur", kD), document.addEventListener("mousedown", TD, !0), () => {
          ED.removeEventListener("touchstart", mD, !0), ED.removeEventListener("touchend", mD, !0), ED.removeEventListener("touchcancel", mD, !0), window.removeEventListener("blur", kD), document.removeEventListener("mousedown", TD, !0), document.removeEventListener("mousemove", DD.handleDrag), document.removeEventListener("mouseup", DD.handleEnd), DD.state.active && QD.current()
        }
      }), []);
      const rD = (0, cD.useRef)(!1);
      return (0, CD.i)(ND, {
        adjust: DD => {
          if (AD) return;
          const cD = null !== MD && void 0 !== MD ? MD : Math.max(TD, Math.round((kD - aD) / 20 / TD) * TD),
            mD = tD(ED + DD * cD * (sD ? -1 : 1));
          mD !== ED && (null === eD || void 0 === eD || eD(), vD(mD), null === wD || void 0 === wD || wD())
        },
        setFraction: DD => {
          if (AD) return;
          const cD = tD(aD + (sD ? 1 - DD : DD) * (kD - aD));
          cD !== ED && (rD.current || (rD.current = !0, null === eD || void 0 === eD || eD()), vD(cD))
        },
        endDrag: () => {
          rD.current && (rD.current = !1, null === wD || void 0 === wD || wD())
        }
      }), (0, jD.jsx)("div", {
        ref: PD,
        style: {
          display: "contents"
        },
        ...FD.e,
        children: (0, jD.jsx)(mD.e, {
          ref: HD,
          value: ED,
          min: aD,
          max: kD,
          step: TD,
          onChange: (DD, ED) => {
            if ("keydown" !== ED.type) {
              if ("mousemove" === ED.type && 0 === ED.buttons) return void HD.current.handleEnd();
              if (HD.current.state.limit <= 0) return
            }
            vD(tD(DD))
          },
          orientation: nD,
          reverse: sD,
          tooltip: uD,
          labels: yD,
          handleLabel: SD,
          format: VD,
          onChangeStart: () => {
            null === eD || void 0 === eD || eD(), null === ID || void 0 === ID || ID(!0)
          },
          onChangeComplete: () => {
            QD.current()
          }
        })
      })
    }
    async function MD() {
      const DD = yD.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== ID.d.get("gameState") || (0, uD.t)() ? "confirm" : "cancel"
      });
      !0 === await DD.getResult() && (0, SD.reloadBloxd)()
    }

    function AD(DD) {
      let {
        label: ED,
        options: aD,
        value: cD,
        onChange: mD,
        circleInfoText: kD,
        note: nD
      } = DD;
      return (0, jD.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, jD.jsxs)("div", {
          className: "SliderText",
          children: [ED, kD && (0, jD.jsx)(TD.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kD
          })]
        }), (0, jD.jsx)(vD.c, {
          ariaLabel: ED,
          options: aD,
          value: cD,
          onChange: mD
        }), nD && (0, jD.jsx)("div", {
          className: "SettingNote",
          children: nD
        })]
      })
    }
  },
  11143: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => aE
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7929),
      TD = aD(70),
      vD = aD(2092),
      nD = aD(11027),
      sD = aD(715),
      ID = aD(148),
      uD = aD(2116),
      yD = aD(2025),
      SD = aD(2079),
      CD = aD(2012),
      FD = aD(1883),
      jD = aD(2203),
      VD = aD(3401),
      eD = aD(4001),
      bD = aD(7739),
      WD = aD(1454),
      wD = aD(2062),
      MD = aD(104),
      AD = aD(1522);
    const PD = aD.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var ND = aD(1911),
      GD = aD(1870),
      tD = aD(7976),
      KD = aD(11018),
      HD = aD(1435);
    const QD = (0, TD.lazy)((() => Promise.all([aD.e(156), aD.e(107), aD.e(203), aD.e(204), aD.e(163), aD.e(716)]).then((() => aD(11066))).then((DD => ({
      default: DD.ShaderPackPublishForm
    })))));

    function rD(DD) {
      let {
        details: ED,
        owner: aD,
        onChanged: cD
      } = DD;
      const {
        t: kD
      } = (0, AD.H)(), vD = (0, SD.useNavigatePreserveSearch)(), {
        userContext: sD
      } = (0, WD.d)(), [ID, uD] = (0, TD.useState)(!1), [FD, jD] = (0, TD.useState)(null), [VD, eD] = (0, TD.useState)(!1), {
        packId: bD,
        name: MD,
        description: PD,
        live: rD
      } = ED;
      async function qD(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cD;
        uD(!0), jD(null);
        try {
          await DD(), ED()
        } catch (aD) {
          console.error("Failed to change a shader pack", aD), jD((0, KD.v)(aD, kD, "shaderPackListing:ownerActionFailed"))
        } finally {
          uD(!1)
        }
      }
      const BD = (0, KD.q)(sD);
      return (0, HD.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, HD.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: kD("general:manage")
        }), (0, KD.P)(aD, !(null === rD || void 0 === rD || !rD.renderId), Date.now(), kD).map((DD => (0, HD.jsxs)("div", {
          className: mD()("ShaderPackOwnerNotice", {
            Warning: "warning" === DD.tone
          }),
          children: [(0, HD.jsx)(ND.e, {
            name: "warning" === DD.tone ? "triangle-exclamation" : "circle-info"
          }), (0, HD.jsxs)("div", {
            children: [DD.text, DD.detail && (0, HD.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: DD.detail
            })]
          })]
        }, DD.text))), ED.ban && (0, HD.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, HD.jsx)(ND.e, {
            name: "ban"
          }), (0, HD.jsxs)("div", {
            children: ["Banned by ", ED.ban.byName, " on ", new Date(ED.ban.at).toLocaleString()]
          })]
        }), FD && (0, HD.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: FD
        }), (0, HD.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, HD.jsxs)(CD.Y, {
            disabled: ID,
            onClick: () => {
              !async function() {
                const DD = await GD.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: MD,
                  maxLength: nD.w,
                  submitText: "general:save",
                  validate: DD => DD.trim().length < nD.A ? kD("shaderPackListing:nameTooShort", {
                    min: String(nD.A)
                  }) : null
                }).getResult();
                "notificationTornDown" !== DD && "submit" === (null === DD || void 0 === DD ? void 0 : DD.type) && DD.value.trim() !== MD && await qD((() => wD.b.updateShaderPack(sD, {
                  packId: bD,
                  name: DD.value.trim()
                })))
              }()
            },
            children: [(0, HD.jsx)(ND.e, {
              name: "pen"
            }), " ", kD("shaderPackListing:rename")]
          }), (0, HD.jsxs)(CD.Y, {
            disabled: ID,
            onClick: () => {
              !async function() {
                const DD = await GD.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: PD,
                  maxLength: nD.p,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== DD && "submit" === (null === DD || void 0 === DD ? void 0 : DD.type) && DD.value.trim() !== PD && await qD((() => wD.b.updateShaderPack(sD, {
                  packId: bD,
                  description: DD.value.trim()
                })))
              }()
            },
            children: [(0, HD.jsx)(ND.e, {
              name: "file-lines"
            }), " ", kD("shaderPackListing:editDescription")]
          }), (0, HD.jsxs)(CD.Y, {
            disabled: ID || aD.isBanned && !aD.listed,
            onClick: () => {
              qD((() => wD.b.updateShaderPack(sD, {
                packId: bD,
                listed: !aD.listed
              })))
            },
            children: [(0, HD.jsx)(ND.e, {
              name: aD.listed ? "eye-slash" : "eye"
            }), " ", kD(aD.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !aD.isBanned && (0, HD.jsxs)(CD.h, {
            disabled: ID,
            onClick: () => {
              eD(!VD)
            },
            children: [(0, HD.jsx)(ND.e, {
              name: "upload"
            }), " ", kD("shaderPackListing:uploadVersion")]
          }), (0, HD.jsxs)(CD.U, {
            disabled: ID || aD.isBanned,
            onClick: () => {
              !async function() {
                !0 === await GD.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await qD((() => wD.b.deleteShaderPack(sD, bD)), (() => {
                  vD(`${tD.f}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, HD.jsx)(ND.e, {
              name: "trash-can"
            }), " ", kD("general:delete")]
          }), BD && (0, HD.jsxs)(CD.U, {
            disabled: ID,
            onClick: () => {
              qD((() => wD.b.setShaderPackBanned(sD, bD, !aD.isBanned)))
            },
            children: [(0, HD.jsx)(ND.e, {
              name: aD.isBanned ? "circle-check" : "ban"
            }), " ", aD.isBanned ? "Unban" : "Ban"]
          })]
        }), VD && (0, HD.jsx)(TD.Suspense, {
          fallback: (0, HD.jsx)(yD.c, {}),
          children: (0, HD.jsx)(QD, {
            existing: {
              packId: bD,
              name: MD,
              description: PD
            },
            onPublished: () => {
              eD(!1), cD()
            }
          })
        })]
      })
    }
    var qD = aD(85),
      BD = aD(2722),
      JD = aD(1606),
      RD = aD(11154),
      XD = aD(1530),
      oD = aD(11035),
      LD = aD(11031),
      xD = aD(11053),
      iD = aD(1583),
      zD = aD(2007);

    function fD(DD) {
      let {
        item: ED
      } = DD;
      const {
        t: aD
      } = (0, AD.H)(), [cD] = (0, oD.c)(), [mD, kD] = (0, TD.useState)(cD), [vD, sD] = (0, TD.useState)(!1), [ID, uD] = (0, TD.useState)(!1), {
        s3Url: yD
      } = XD.clientSideServerUrls, {
        width: SD,
        height: CD
      } = nD.r.large, FD = (0, nD.u)(yD, ED, mD, "large"), {
        renderVersion: jD
      } = ED;
      return (0, HD.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, HD.jsx)(xD.e, {
          selected: mD,
          onSelect: DD => {
            kD(DD), sD(!1)
          },
          imageUrl: DD => (0, nD.u)(yD, ED, DD, "thumb")
        }), (0, HD.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!vD && (0, HD.jsxs)(iD.c, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === jD ? void 0 : aD("shaderPackListing:fullSize"),
            disabled: null === jD,
            onClick: () => {
              uD(!0)
            },
            children: [(0, HD.jsx)("img", {
              src: FD,
              width: SD,
              height: CD,
              alt: aD(KD.V[mD]),
              draggable: !1
            }), (0, HD.jsx)(LD.c, {
              item: ED
            })]
          }), !vD && null !== jD && (0, HD.jsxs)(UD, {
            side: "Right",
            onClick: () => {
              sD(!0)
            },
            children: [(0, HD.jsx)(ND.e, {
              name: "arrows-left-right"
            }), " ", aD("shaderPackListing:compare")]
          }), vD && null !== jD && (0, HD.jsx)(YD, {
            item: ED,
            packUrl: FD,
            baselineUrl: (0, nD.o)(yD, jD, mD, "large")
          }), vD && (0, HD.jsx)(UD, {
            side: "Left",
            onClick: () => {
              sD(!1)
            },
            children: aD("shaderPackListing:withPack")
          }), vD && (0, HD.jsx)(UD, {
            side: "Right",
            onClick: () => {
              sD(!1)
            },
            children: aD("shaderPackListing:withoutPack")
          })]
        }), ID && (0, HD.jsx)(lD, {
          fullUrl: (0, nD.u)(yD, ED, mD, "full"),
          largeUrl: FD,
          alt: aD(KD.V[mD]),
          onClose: () => {
            uD(!1)
          }
        })]
      })
    }

    function lD(DD) {
      let {
        fullUrl: ED,
        largeUrl: aD,
        alt: cD,
        onClose: mD
      } = DD;
      const kD = (0, TD.useRef)(null);
      return (0, JD.v)("popup", kD, mD), (0, TD.useEffect)((() => {
        function DD(DD) {
          "Escape" === DD.key && (DD.stopPropagation(), mD())
        }
        return window.addEventListener("keydown", DD, !0), () => {
          window.removeEventListener("keydown", DD, !0)
        }
      }), [mD]), (0, qD.createPortal)((0, HD.jsxs)("div", {
        ref: kD,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: mD,
        children: [(0, HD.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: ED,
          alt: cD,
          draggable: !1,
          style: {
            backgroundImage: `url(${aD})`
          }
        }), (0, HD.jsx)(CD.l, {
          className: "ShaderPackFullSizeClose",
          onClick: mD
        })]
      }), (0, zD.d)())
    }
    const hD = 5;

    function YD(DD) {
      let {
        item: ED,
        packUrl: aD,
        baselineUrl: cD
      } = DD;
      const {
        t: mD
      } = (0, AD.H)(), [kD, vD] = (0, TD.useState)(50), sD = (0, TD.useRef)(!1), ID = (0, TD.useRef)(null), {
        width: uD,
        height: yD
      } = nD.r.large;

      function SD(DD) {
        vD((ED => (0, BD.e)(ED + DD, 0, 100)))
      }

      function CD(DD) {
        const ED = DD.currentTarget.getBoundingClientRect();
        vD((0, BD.e)((DD.clientX - ED.left) / ED.width * 100, 0, 100))
      }
      return (0, RD.i)(ID, {
        adjust: DD => {
          SD(DD * hD)
        },
        setFraction: DD => {
          vD(100 * DD)
        },
        endDrag: () => {}
      }), (0, HD.jsxs)(iD.c, {
        level: 3,
        surface: "raised",
        ref: ID,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": mD("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(kD),
        style: {
          "--split": `${kD}%`
        },
        onKeyDown: function(DD) {
          const ED = "ArrowLeft" === DD.key ? -hD : "ArrowRight" === DD.key ? hD : 0;
          0 !== ED && (DD.preventDefault(), SD(ED))
        },
        onPointerDown: DD => {
          sD.current = !0, DD.currentTarget.setPointerCapture(DD.pointerId), CD(DD)
        },
        onPointerMove: DD => {
          sD.current && CD(DD)
        },
        onPointerUp: () => {
          sD.current = !1
        },
        onPointerCancel: () => {
          sD.current = !1
        },
        children: [(0, HD.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: cD,
          width: uD,
          height: yD,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${aD})`
          }
        }), (0, HD.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, HD.jsx)("img", {
          className: "ShaderPackComparePack",
          src: aD,
          width: uD,
          height: yD,
          alt: "",
          draggable: !1
        }), (0, HD.jsx)(LD.c, {
          item: ED,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function UD(DD) {
      let {
        side: ED,
        onClick: aD,
        children: cD
      } = DD;
      return (0, HD.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${ED}`,
        onClick: aD,
        children: (0, HD.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: cD
        })
      })
    }
    var pD = aD(11157),
      gD = aD(979),
      ZD = aD(1072),
      OD = aD(11129);
    const dD = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function DE(DD) {
      const {
        userContext: ED
      } = (0, WD.d)(), [cD, mD] = (0, TD.useState)(null), [kD, vD] = (0, TD.useState)(!1), [nD, sD] = (0, TD.useState)(!1), [ID, uD] = (0, TD.useState)(null), yD = null === DD || void 0 === DD ? void 0 : DD.packId, SD = null === DD || void 0 === DD ? void 0 : DD.sourceHash;
      return (0, TD.useEffect)((() => {
        if (vD(!1), uD(null), void 0 === yD) return;
        let DD = !1;
        return Promise.all([(0, MD.hasUsableWebGpuAdapter)(), (0, OD.g)()]).then((ED => {
          let [aD, cD] = ED;
          var kD;
          DD || (mD(aD), vD((null === cD || void 0 === cD || null === (kD = cD.listing) || void 0 === kD ? void 0 : kD.packId) === yD && cD.listing.sourceHash === SD))
        })).catch((ED => {
          console.error("Failed to check whether this shader pack can be used", ED), DD || mD(!1)
        })), () => {
          DD = !0
        }
      }), [yD, SD]), {
        webGpuUsable: cD,
        inUse: kD,
        busy: nD,
        errorKey: ID,
        use: () => {
          null !== DD && async function(DD) {
            sD(!0), uD(null);
            try {
              const {
                installListedShaderPack: cD
              } = await Promise.all([aD.e(107), aD.e(203), aD.e(204), aD.e(165)]).then((() => aD(44683))), mD = await cD({
                packId: DD.packId,
                sourceHash: DD.sourceHash,
                name: DD.name,
                ownerName: DD.ownerName,
                description: DD.description
              });
              if ("failed" === mD.kind) return void uD(dD[mD.reason]);
              vD(!0), wD.b.recordShaderPackDownload(ED, DD.packId).catch((DD => {
                console.error("Failed to count a shader pack's download", DD)
              })), (0, pD.k)()
            } catch (cD) {
              console.error("Failed to use the shader pack", cD), uD("shaderPack:unexpectedError")
            } finally {
              sD(!1)
            }
          }(DD)
        }
      }
    }

    function EE(DD) {
      let {
        packUse: ED
      } = DD;
      const {
        t: aD
      } = (0, AD.H)(), {
        webGpuUsable: cD,
        inUse: mD,
        busy: kD,
        errorKey: TD,
        use: vD
      } = ED, nD = (0, ZD.c)(), sD = mD && !nD;
      return (0, HD.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, HD.jsxs)(CD.m, {
          disabled: !0 !== cD || mD || nD,
          loading: kD,
          onClick: vD,
          children: [(0, HD.jsx)(ND.e, {
            name: sD ? "check" : "download"
          }), " ", aD(sD ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), nD && (0, HD.jsx)("div", {
          className: "ShaderPackUseNote",
          children: aD("shaderPack:pausedOnIos")
        }), !nD && !1 === cD && (0, HD.jsx)("div", {
          className: "ShaderPackUseNote",
          children: aD((0, gD.l)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), TD && (0, HD.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: aD(TD)
        })]
      })
    }

    function aE() {
      var DD;
      const {
        t: ED
      } = (0, AD.H)(), {
        packId: aD
      } = (0, vD.z)(), {
        userContext: cD,
        isUserContextUpdating: nD
      } = (0, WD.d)(), [sD, ID] = (0, TD.useState)(null), [SD, FD] = (0, TD.useState)(null), [VD, eD] = (0, TD.useState)(0), MD = (0, TD.useRef)(0), {
        label: PD,
        goBack: ND
      } = (0, tD.j)();
      (0, bD.b)(ND), (0, TD.useEffect)((() => {
        if (nD || void 0 === aD) return;
        const DD = ++MD.current;
        FD(null), wD.b.getShaderPack(cD, aD).then((ED => {
          MD.current === DD && ID(ED)
        })).catch((ED => {
          MD.current === DD && (console.error("Failed to get the shader pack", ED), ID(null), FD({
            error: ED
          }))
        }))
      }), [aD, cD, nD, VD]);
      const GD = () => {
          eD((DD => DD + 1))
        },
        QD = (null === sD || void 0 === sD ? void 0 : sD.packId) === aD ? sD : null,
        qD = (0, oD.e)(),
        BD = DE(null !== (DD = null === QD || void 0 === QD ? void 0 : QD.live) && void 0 !== DD ? DD : null),
        JD = null !== QD && void 0 !== QD && QD.live ? (0, HD.jsx)(cE, {
          item: QD.live,
          favourites: qD,
          packUse: BD
        }) : null;
      return (0, HD.jsxs)("article", {
        className: mD()("ShaderPackInformation AnimFadeIn", (0, kD.p)()),
        children: [null !== QD && (0, HD.jsx)(jD.b, {
          meta: (0, uD.bb)(QD.name)
        }), (0, HD.jsx)(CD.d, {
          padBack: !0,
          onClick: ND,
          children: PD
        }), null === QD && null === SD && (0, HD.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, HD.jsx)(yD.c, {})
        }), null !== SD && (0, HD.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, KD.v)(SD.error, ED, "shaderPackListing:loadPackFailed"), (0, HD.jsx)(CD.h, {
            onClick: GD,
            children: ED("general:tryAgain")
          })]
        }), null !== QD && null === SD && (0, HD.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, HD.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, HD.jsx)("h1", {
              className: "FullyFancyText",
              children: QD.name
            }), JD]
          }), QD.live && (0, HD.jsx)(fD, {
            item: QD.live
          }), QD.live && (0, HD.jsx)(mE, {
            item: QD.live,
            ownerPreview: QD.ownerPreview,
            bloxdhubSlug: QD.bloxdhubSlug,
            actions: JD
          }), QD.owner && (0, HD.jsx)(rD, {
            details: QD,
            owner: QD.owner,
            onChanged: GD
          })]
        })]
      })
    }

    function cE(DD) {
      let {
        item: ED,
        favourites: aD,
        packUse: cD
      } = DD;
      const mD = aD.isFavourite(ED.packId);
      return (0, HD.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [MD.featureFlags.settings.canUseShaderPacks && (0, HD.jsx)(EE, {
          packUse: cD
        }), (0, HD.jsx)(CD.A, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            aD.toggle(ED.packId)
          },
          isLiked: !0 === mD,
          isLoading: null === mD
        })]
      })
    }

    function mE(DD) {
      let {
        item: ED,
        ownerPreview: aD,
        bloxdhubSlug: cD,
        actions: mD
      } = DD;
      const {
        t: kD
      } = (0, AD.H)(), TD = (0, eD.o)(), vD = null === cD ? null : (0, nD.d)(cD);
      return (0, HD.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [ED.description && (0, HD.jsx)("p", {
          className: "ShaderPackDescription",
          children: ED.description
        }), (0, HD.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== aD || null !== vD) && (0, HD.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== aD ? (0, HD.jsxs)(HD.Fragment, {
              children: [(0, HD.jsx)(VD.c, {
                playerSocialPreview: aD,
                showLocation: !1,
                linkToProfile: !0,
                fullEffect: !0
              }), null !== vD && (0, HD.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: vD,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, HD.jsx)("img", {
                  src: PD,
                  alt: nD.c
                })
              })]
            }) : (0, HD.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: vD,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [nD.c, (0, HD.jsx)("img", {
                src: PD,
                alt: ""
              })]
            })
          }), KD.w.filter((DD => ED.features.includes(DD))).map((DD => (0, HD.jsx)(SD.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, KD.F)(DD),
            children: kD(KD.H[DD])
          }, DD)))]
        }), mD, (0, HD.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, HD.jsxs)("div", {
            children: [(0, HD.jsx)("dt", {
              children: kD("shaderPackListing:downloads")
            }), (0, HD.jsx)("dd", {
              children: (0, sD.I)(ED.downloads)
            })]
          }), (0, HD.jsx)(kE, {
            label: kD("shaderPackListing:updated"),
            time: ED.listedUpdatedAt,
            now: TD
          }), (0, HD.jsx)(kE, {
            label: kD("shaderPackListing:created"),
            time: ED.publishedAt,
            now: TD
          }), null !== ED.gpuCost && (0, HD.jsxs)("div", {
            children: [(0, HD.jsx)("dt", {
              children: kD("shaderPackListing:lag")
            }), (0, HD.jsx)("dd", {
              children: kD("shaderPackListing:lagPercent", {
                percent: String((0, KD.L)(ED.gpuCost))
              })
            })]
          }), (0, HD.jsxs)("div", {
            children: [(0, HD.jsx)("dt", {
              children: kD("shaderPackListing:size")
            }), (0, HD.jsx)("dd", {
              children: kD("shaderPackListing:sizeValue", {
                kilobytes: String((0, KD.K)(ED.sourceBytes))
              })
            })]
          }), (0, HD.jsxs)("div", {
            children: [(0, HD.jsx)("dt", {
              children: kD("shaderPackListing:files")
            }), (0, HD.jsx)("dd", {
              children: ED.fileCount
            })]
          })]
        })]
      })
    }

    function kE(DD) {
      let {
        label: ED,
        time: aD,
        now: cD
      } = DD;
      const {
        t: mD,
        selectedLanguage: kD
      } = (0, AD.H)(), TD = new Date(aD);
      let vD = TD.toLocaleDateString();
      if (cD - aD <= 30 * ID.g) {
        const DD = (0, AD.p)(kD.code, "shaderPackListing:timeAgo");
        vD = mD("shaderPackListing:timeAgo", {
          time: (0, ID.U)(DD, aD, cD)
        })
      }
      return (0, HD.jsx)(FD.d, {
        tooltipInner: TD.toLocaleString(),
        children: (0, HD.jsxs)("div", {
          children: [(0, HD.jsx)("dt", {
            children: ED
          }), (0, HD.jsx)("dd", {
            children: vD
          })]
        })
      })
    }
  },
  11187: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => uD
    });
    var cD = aD(70);
    const mD = "data-tab-swipe-ignore",
      kD = {
        [mD]: ""
      },
      TD = 60,
      vD = 2.5,
      nD = 700,
      sD = 24,
      ID = `input, textarea, select, [contenteditable], [${mD}]`;

    function uD(DD, ED, aD) {
      const mD = (0, cD.useRef)(aD);
      mD.current = aD, (0, cD.useEffect)((() => {
        const aD = DD.current;
        if (!ED || null === aD) return;
        let cD = null;
        const kD = DD => {
            cD = null;
            const ED = DD.touches[0];
            1 !== DD.touches.length || !(DD.target instanceof Element) || ED.clientX < sD || ED.clientX > window.innerWidth - sD || null !== DD.target.closest(ID) || (cD = {
              x: ED.clientX,
              y: ED.clientY,
              time: DD.timeStamp,
              target: DD.target
            })
          },
          uD = DD => {
            const ED = cD;
            if (cD = null, null === ED || DD.touches.length > 0 || DD.timeStamp - ED.time > nD) return;
            const kD = DD.changedTouches[0],
              sD = kD.clientX - ED.x,
              ID = kD.clientY - ED.y;
            Math.abs(sD) >= TD && Math.abs(sD) >= vD * Math.abs(ID) && ! function(DD, ED) {
              for (let aD = DD; null !== aD && aD !== ED; aD = aD.parentElement)
                if (aD.scrollWidth > aD.clientWidth + 1) {
                  const DD = getComputedStyle(aD).overflowX;
                  if ("auto" === DD || "scroll" === DD) return !0
                } return !1
            }(ED.target, aD) && mD.current(sD < 0 ? 1 : -1)
          },
          yD = () => {
            cD = null
          };
        return aD.addEventListener("touchstart", kD, {
          passive: !0
        }), aD.addEventListener("touchend", uD, {
          passive: !0
        }), aD.addEventListener("touchcancel", yD, {
          passive: !0
        }), () => {
          aD.removeEventListener("touchstart", kD), aD.removeEventListener("touchend", uD), aD.removeEventListener("touchcancel", yD)
        }
      }), [DD, ED])
    }
  },
  11154: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => TD
    });
    var cD = aD(70);
    const mD = new WeakMap,
      kD = DD => {
        var ED;
        const aD = DD.closest("[data-pad-slider]");
        return aD && null !== (ED = mD.get(aD)) && void 0 !== ED ? ED : null
      },
      TD = (DD, ED) => {
        const aD = (0, cD.useRef)(ED);
        aD.current = ED, (0, cD.useEffect)((() => {
          if (DD.current) return ((DD, ED) => (mD.set(DD, ED), () => {
            mD.get(DD) === ED && mD.delete(DD)
          }))(DD.current, {
            adjust: DD => {
              aD.current.adjust(DD)
            },
            setFraction: DD => {
              aD.current.setFraction(DD)
            },
            endDrag: () => {
              aD.current.endDrag()
            }
          })
        }), [DD])
      }
  },
  11129: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => kD
    });
    var cD = aD(44);
    const mD = "shaderPack";
    async function kD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (DD = await cD.d.getItem(mD, ED)) && void 0 !== DD ? DD : null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);