export const id = 213;
export const ids = [213];
export const modules = {
  11421: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC,
      f: () => VC,
      i: () => fC,
      k: () => WC
    });
    var IC = zC(81),
      wC = zC(11428),
      cC = zC(7639),
      gC = zC(1889),
      yC = zC(5950),
      kC = zC(1420),
      GC = zC.n(kC),
      vC = zC(29),
      pC = zC(2229),
      nC = zC(1874),
      MC = zC(2470),
      NC = zC(11418),
      iC = zC(11454),
      tC = zC(1449);

    function JC(CC) {
      let {
        label: FC,
        onClick: zC,
        checked: IC,
        circleInfoText: wC,
        className: yC,
        disabled: kC,
        note: vC
      } = CC;
      return (0, tC.jsxs)("div", {
        "aria-disabled": kC || void 0,
        "data-pad-focusable": !0,
        className: GC()("SettingBox CheckboxContainer", {
          [yC]: yC,
          SettingBoxDisabled: kC
        }),
        onClick: () => {
          kC || zC(!IC)
        },
        children: [(0, tC.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, tC.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, tC.jsx)(cC.c, {
              className: "SettingsCheckbox",
              checked: IC,
              disabled: kC,
              onChange: () => {}
            })
          }), (0, tC.jsxs)("div", {
            className: "CheckboxText",
            children: [FC, wC && (0, tC.jsx)("span", {
              onClick: CC => CC.stopPropagation(),
              children: (0, tC.jsx)(gC.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: wC
              })
            })]
          })]
        }), vC && (0, tC.jsx)("div", {
          className: "SettingNote",
          children: vC
        })]
      })
    }

    function fC(CC) {
      let {
        name: FC,
        onChange: zC,
        min: wC,
        max: cC,
        step: yC,
        initValue: kC,
        circleInfoText: vC,
        format: pC,
        formatLabel: nC = pC,
        className: MC,
        padStep: NC,
        disabled: iC = !1,
        selectableMax: JC,
        cappedNote: fC,
        cappedNoteOnPush: UC = !1,
        note: SC,
        onChangeComplete: WC,
        labelAction: VC
      } = CC;
      const [aC, HC] = (0, IC.useState)(kC), RC = (0, IC.useRef)(kC), [OC, bC] = (0, IC.useState)(!1);
      (0, IC.useEffect)((() => {
        kC !== RC.current && bC(!1), RC.current = kC, HC(kC)
      }), [kC]), (0, IC.useEffect)((() => {
        bC(!1)
      }), [JC]);
      const xC = void 0 !== JC && JC < cC,
        ZC = xC ? {
          "--slider-selectable": (JC - wC) / (cC - wC)
        } : void 0,
        EC = xC && fC && (!UC || OC) ? fC : SC,
        QC = (0, tC.jsxs)("div", {
          className: "SliderText",
          children: [`${FC}: ${nC?nC(aC):aC}`, vC && (0, tC.jsx)(gC.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vC
          })]
        });
      return (0, tC.jsxs)("div", {
        className: GC()("SettingBox SettingsSliderDiv", {
          [MC]: MC,
          SettingBoxDisabled: iC,
          SliderCapped: xC
        }),
        style: ZC,
        children: [void 0 === VC && QC, void 0 !== VC && (0, tC.jsxs)("div", {
          className: "SliderHeader",
          children: [QC, VC]
        }), (0, tC.jsx)("div", {
          className: "SliderDiv",
          children: (0, tC.jsx)(PC, {
            value: aC,
            min: wC,
            max: cC,
            step: yC,
            onChange: CC => {
              if (xC && CC > JC && bC(!0), xC && CC >= JC && aC === JC) return;
              const FC = xC ? Math.min(CC, JC) : CC;
              xC && FC < JC && bC(!1), RC.current = FC, HC(FC), zC(FC)
            },
            onChangeComplete: WC && (() => {
              WC(RC.current)
            }),
            format: pC,
            padStep: NC,
            disabled: iC
          })
        }), EC && (0, tC.jsx)("div", {
          className: "SettingNote",
          children: EC
        })]
      })
    }
    const UC = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function SC(CC) {
      var FC;
      return (null !== (FC = String(CC).split(".")[1]) && void 0 !== FC ? FC : "").length
    }

    function PC(CC) {
      let {
        value: FC,
        min: zC,
        max: cC,
        step: gC,
        onChange: yC,
        orientation: kC,
        reverse: GC,
        setIsChanging: vC,
        tooltip: pC,
        labels: nC,
        handleLabel: MC,
        format: JC,
        onChangeStart: fC,
        onChangeComplete: PC,
        padStep: WC,
        disabled: VC = !1
      } = CC;
      const aC = (0, IC.useRef)(null),
        HC = (0, IC.useRef)(null);
      (0, IC.useLayoutEffect)((() => {
        var CC, FC, zC;
        const IC = null !== (CC = null === (FC = aC.current) || void 0 === FC ? void 0 : FC.querySelector(".rangeslider")) && void 0 !== CC ? CC : null;
        null === IC || void 0 === IC || IC.setAttribute("data-pad-slider", ""), null === IC || void 0 === IC || IC.setAttribute("data-pad-focusable", ""), null === IC || void 0 === IC || null === (zC = IC.querySelector(".rangeslider__handle")) || void 0 === zC || zC.setAttribute("data-pad-slider-handle", ""), HC.current = IC
      }), []), (0, IC.useLayoutEffect)((() => {
        var CC, FC;
        VC ? null === (CC = HC.current) || void 0 === CC || CC.setAttribute("aria-disabled", "true") : null === (FC = HC.current) || void 0 === FC || FC.removeAttribute("aria-disabled")
      }), [VC]);
      const RC = Math.max(SC(gC), SC(zC)),
        OC = CC => {
          if (CC >= cC) return cC;
          if (CC <= zC) return zC;
          const FC = Number((Math.round((CC - zC) / gC) * gC + zC).toFixed(RC));
          return Math.min(cC, Math.max(zC, FC))
        },
        bC = (0, IC.useRef)(PC);
      bC.current = PC, (0, IC.useEffect)((() => {
        const CC = aC.current;
        if (!CC) return;
        const FC = CC => {
          var FC;
          UC.has(CC.key) && (null === (FC = bC.current) || void 0 === FC || FC.call(bC))
        };
        return CC.addEventListener("keyup", FC), () => {
          CC.removeEventListener("keyup", FC)
        }
      }), []);
      const xC = (0, IC.useRef)(null),
        ZC = (0, IC.useRef)((() => {}));
      ZC.current = () => {
        null === vC || void 0 === vC || vC(!1), null === PC || void 0 === PC || PC()
      }, (0, IC.useLayoutEffect)((() => {
        const CC = xC.current,
          FC = aC.current;
        let zC = !1;
        const IC = () => {
            CC.state.active && CC.handleEnd()
          },
          wC = CC => {
            zC = Array.from(CC.touches).some((CC => CC.target instanceof Node && FC.contains(CC.target))), "touchcancel" !== CC.type || zC || IC()
          },
          cC = () => {
            zC || document.hasFocus() || IC()
          },
          gC = CC => {
            zC || CC.buttons !== 1 << [0, 2, 1][CC.button] || IC()
          };
        return FC.addEventListener("touchstart", wC, !0), FC.addEventListener("touchend", wC, !0), FC.addEventListener("touchcancel", wC, !0), window.addEventListener("blur", cC), document.addEventListener("mousedown", gC, !0), () => {
          FC.removeEventListener("touchstart", wC, !0), FC.removeEventListener("touchend", wC, !0), FC.removeEventListener("touchcancel", wC, !0), window.removeEventListener("blur", cC), document.removeEventListener("mousedown", gC, !0), document.removeEventListener("mousemove", CC.handleDrag), document.removeEventListener("mouseup", CC.handleEnd), CC.state.active && ZC.current()
        }
      }), []);
      const EC = (0, IC.useRef)(!1);
      return (0, NC.h)(HC, {
        adjust: CC => {
          if (VC) return;
          const IC = null !== WC && void 0 !== WC ? WC : Math.max(gC, Math.round((cC - zC) / 20 / gC) * gC),
            wC = OC(FC + CC * IC * (GC ? -1 : 1));
          wC !== FC && (null === fC || void 0 === fC || fC(), yC(wC), null === PC || void 0 === PC || PC())
        },
        setFraction: CC => {
          if (VC) return;
          const IC = OC(zC + (GC ? 1 - CC : CC) * (cC - zC));
          IC !== FC && (EC.current || (EC.current = !0, null === fC || void 0 === fC || fC()), yC(IC))
        },
        endDrag: () => {
          EC.current && (EC.current = !1, null === PC || void 0 === PC || PC())
        }
      }), (0, tC.jsx)("div", {
        ref: aC,
        style: {
          display: "contents"
        },
        ...iC.d,
        children: (0, tC.jsx)(wC.b, {
          ref: xC,
          value: FC,
          min: zC,
          max: cC,
          step: gC,
          onChange: (CC, FC) => {
            if ("keydown" !== FC.type) {
              if ("mousemove" === FC.type && 0 === FC.buttons) return void xC.current.handleEnd();
              if (xC.current.state.limit <= 0) return
            }
            yC(OC(CC))
          },
          orientation: kC,
          reverse: GC,
          tooltip: pC,
          labels: nC,
          handleLabel: MC,
          format: JC,
          onChangeStart: () => {
            null === fC || void 0 === fC || fC(), null === vC || void 0 === vC || vC(!0)
          },
          onChangeComplete: () => {
            ZC.current()
          }
        })
      })
    }
    async function WC() {
      const CC = nC.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== vC.b.get("gameState") || (0, pC.q)() ? "confirm" : "cancel"
      });
      !0 === await CC.getResult() && (0, MC.reloadBloxd)()
    }

    function VC(CC) {
      let {
        label: FC,
        options: zC,
        value: IC,
        onChange: wC,
        circleInfoText: cC,
        note: kC
      } = CC;
      return (0, tC.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, tC.jsxs)("div", {
          className: "SliderText",
          children: [FC, cC && (0, tC.jsx)(gC.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: cC
          })]
        }), (0, tC.jsx)(yC.d, {
          ariaLabel: FC,
          options: zC,
          value: IC,
          onChange: wC
        }), kC && (0, tC.jsx)("div", {
          className: "SettingNote",
          children: kC
        })]
      })
    }
  },
  11408: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => zF
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8065),
      gC = zC(81),
      yC = zC(2081),
      kC = zC(11280),
      GC = zC(810),
      vC = zC(169),
      pC = zC(2107),
      nC = zC(2009),
      MC = zC(2068),
      NC = zC(1992),
      iC = zC(1889),
      tC = zC(2200),
      JC = zC(3487),
      fC = zC(4032),
      UC = zC(7872),
      SC = zC(1473),
      PC = zC(2052),
      WC = zC(119),
      VC = zC(1598);
    const aC = zC.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var HC = zC(1918),
      RC = zC(1874),
      OC = zC(8124),
      bC = zC(11277),
      xC = zC(1449);
    const ZC = (0, gC.lazy)((() => Promise.all([zC.e(156), zC.e(107), zC.e(204), zC.e(205), zC.e(163), zC.e(718)]).then((() => zC(11314))).then((CC => ({
      default: CC.ShaderPackPublishForm
    })))));

    function EC(CC) {
      let {
        details: FC,
        owner: zC,
        onChanged: IC
      } = CC;
      const {
        t: cC
      } = (0, VC.D)(), yC = (0, MC.useNavigatePreserveSearch)(), {
        userContext: GC
      } = (0, SC.d)(), [vC, pC] = (0, gC.useState)(!1), [iC, tC] = (0, gC.useState)(null), [JC, fC] = (0, gC.useState)(!1), {
        packId: UC,
        name: WC,
        description: aC,
        live: EC
      } = FC;
      async function QC(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IC;
        pC(!0), tC(null);
        try {
          await CC(), FC()
        } catch (zC) {
          console.error("Failed to change a shader pack", zC), tC((0, bC.p)(zC, cC, "shaderPackListing:ownerActionFailed"))
        } finally {
          pC(!1)
        }
      }
      async function DC() {
        const CC = await RC.NotificationProvider.showInputPopup({
          title: "shaderPackListing:renameTitle",
          initialValue: WC,
          maxLength: kC.C,
          submitText: "general:save",
          validate: CC => CC.trim().length < kC.F ? cC("shaderPackListing:nameTooShort", {
            min: String(kC.F)
          }) : null
        }).getResult();
        "notificationTornDown" !== CC && "submit" === (null === CC || void 0 === CC ? void 0 : CC.type) && CC.value.trim() !== WC && await QC((() => PC.d.updateShaderPack(GC, {
          packId: UC,
          name: CC.value.trim()
        })))
      }
      async function uC() {
        const CC = await RC.NotificationProvider.showInputPopup({
          title: "shaderPackListing:editDescription",
          initialValue: aC,
          maxLength: kC.w,
          multiline: !0,
          allowEmptySubmit: !0,
          submitText: "general:save"
        }).getResult();
        "notificationTornDown" !== CC && "submit" === (null === CC || void 0 === CC ? void 0 : CC.type) && CC.value.trim() !== aC && await QC((() => PC.d.updateShaderPack(GC, {
          packId: UC,
          description: CC.value.trim()
        })))
      }
      async function qC() {
        !0 === await RC.NotificationProvider.showPromptPopup({
          title: "shaderPackListing:deleteTitle",
          subtitle: "shaderPackListing:deleteSubtitle",
          confirmText: "general:delete",
          cancelText: "general:cancel",
          tone: "destructive"
        }).getResult() && await QC((() => PC.d.deleteShaderPack(GC, UC)), (() => {
          yC(`${OC.h}?section=mine`, {
            replace: !0
          })
        }))
      }
      const dC = (0, bC.j)(GC);
      return (0, xC.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, xC.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: cC("general:manage")
        }), (0, bC.H)(zC, !(null === EC || void 0 === EC || !EC.renderId), Date.now(), cC).map((CC => (0, xC.jsxs)("div", {
          className: wC()("ShaderPackOwnerNotice", {
            Warning: "warning" === CC.tone
          }),
          children: [(0, xC.jsx)(HC.d, {
            name: "warning" === CC.tone ? "triangle-exclamation" : "circle-info"
          }), (0, xC.jsxs)("div", {
            children: [CC.text, CC.detail && (0, xC.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: CC.detail
            })]
          })]
        }, CC.text))), FC.ban && (0, xC.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, xC.jsx)(HC.d, {
            name: "ban"
          }), (0, xC.jsxs)("div", {
            children: ["Banned by ", FC.ban.byName, " on ", new Date(FC.ban.at).toLocaleString()]
          })]
        }), iC && (0, xC.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: iC
        }), (0, xC.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, xC.jsxs)(NC.bb, {
            disabled: vC,
            onClick: () => {
              DC()
            },
            children: [(0, xC.jsx)(HC.d, {
              name: "pen"
            }), " ", cC("shaderPackListing:rename")]
          }), (0, xC.jsxs)(NC.bb, {
            disabled: vC,
            onClick: () => {
              uC()
            },
            children: [(0, xC.jsx)(HC.d, {
              name: "file-lines"
            }), " ", cC("shaderPackListing:editDescription")]
          }), (0, xC.jsxs)(NC.bb, {
            disabled: vC || zC.isBanned && !zC.listed,
            onClick: () => {
              QC((() => PC.d.updateShaderPack(GC, {
                packId: UC,
                listed: !zC.listed
              })))
            },
            children: [(0, xC.jsx)(HC.d, {
              name: zC.listed ? "eye-slash" : "eye"
            }), " ", cC(zC.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !zC.isBanned && (0, xC.jsxs)(NC.h, {
            disabled: vC,
            onClick: () => {
              fC(!JC)
            },
            children: [(0, xC.jsx)(HC.d, {
              name: "upload"
            }), " ", cC("shaderPackListing:uploadVersion")]
          }), (0, xC.jsxs)(NC.W, {
            disabled: vC || zC.isBanned,
            onClick: () => {
              qC()
            },
            children: [(0, xC.jsx)(HC.d, {
              name: "trash-can"
            }), " ", cC("general:delete")]
          }), dC && (0, xC.jsxs)(NC.W, {
            disabled: vC,
            onClick: () => {
              QC((() => PC.d.setShaderPackBanned(GC, UC, !zC.isBanned)))
            },
            children: [(0, xC.jsx)(HC.d, {
              name: zC.isBanned ? "circle-check" : "ban"
            }), " ", zC.isBanned ? "Unban" : "Ban"]
          })]
        }), JC && (0, xC.jsx)(gC.Suspense, {
          fallback: (0, xC.jsx)(nC.b, {}),
          children: (0, xC.jsx)(ZC, {
            existing: {
              packId: UC,
              name: WC,
              description: aC
            },
            onPublished: () => {
              fC(!1), IC()
            }
          })
        })]
      })
    }
    var QC = zC(98),
      DC = zC(2707),
      uC = zC(1654),
      qC = zC(11418),
      dC = zC(1558),
      hC = zC(11297),
      TC = zC(11289),
      BC = zC(11303),
      XC = zC(1644),
      mC = zC(1985);

    function LC(CC) {
      let {
        item: FC
      } = CC;
      const {
        t: zC
      } = (0, VC.D)(), [IC] = (0, hC.e)(), [wC, cC] = (0, gC.useState)(IC), [yC, GC] = (0, gC.useState)(!1), [vC, pC] = (0, gC.useState)(!1), {
        s3Url: nC
      } = dC.clientSideServerUrls, {
        width: MC,
        height: NC
      } = kC.y.large, iC = (0, kC.A)(nC, FC, wC, "large"), {
        renderVersion: tC
      } = FC;
      return (0, xC.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, xC.jsx)(BC.d, {
          selected: wC,
          onSelect: CC => {
            cC(CC), GC(!1)
          },
          imageUrl: CC => (0, kC.A)(nC, FC, CC, "thumb")
        }), (0, xC.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!yC && (0, xC.jsxs)(XC.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === tC ? void 0 : zC("shaderPackListing:fullSize"),
            disabled: null === tC,
            onClick: () => {
              pC(!0)
            },
            children: [(0, xC.jsx)("img", {
              src: iC,
              width: MC,
              height: NC,
              alt: zC(bC.S[wC]),
              draggable: !1
            }), (0, xC.jsx)(TC.b, {
              item: FC
            })]
          }), !yC && null !== tC && (0, xC.jsxs)(jC, {
            side: "Right",
            onClick: () => {
              GC(!0)
            },
            children: [(0, xC.jsx)(HC.d, {
              name: "arrows-left-right"
            }), " ", zC("shaderPackListing:compare")]
          }), yC && null !== tC && (0, xC.jsx)(sC, {
            item: FC,
            packUrl: iC,
            baselineUrl: (0, kC.s)(nC, tC, wC, "large")
          }), yC && (0, xC.jsx)(jC, {
            side: "Left",
            onClick: () => {
              GC(!1)
            },
            children: zC("shaderPackListing:withPack")
          }), yC && (0, xC.jsx)(jC, {
            side: "Right",
            onClick: () => {
              GC(!1)
            },
            children: zC("shaderPackListing:withoutPack")
          })]
        }), vC && (0, xC.jsx)(lC, {
          fullUrl: (0, kC.A)(nC, FC, wC, "full"),
          largeUrl: iC,
          alt: zC(bC.S[wC]),
          onClose: () => {
            pC(!1)
          }
        })]
      })
    }

    function lC(CC) {
      let {
        fullUrl: FC,
        largeUrl: zC,
        alt: IC,
        onClose: wC
      } = CC;
      const cC = (0, gC.useRef)(null);
      return (0, uC.j)("popup", cC, wC), (0, gC.useEffect)((() => {
        function CC(CC) {
          "Escape" === CC.key && (CC.stopPropagation(), wC())
        }
        return window.addEventListener("keydown", CC, !0), () => {
          window.removeEventListener("keydown", CC, !0)
        }
      }), [wC]), (0, QC.createPortal)((0, xC.jsxs)("div", {
        ref: cC,
        className: "ShaderPackFullSize",
        "data-click-sound": "off",
        onClick: wC,
        children: [(0, xC.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: FC,
          alt: IC,
          draggable: !1,
          style: {
            backgroundImage: `url(${zC})`
          }
        }), (0, xC.jsx)(NC.m, {
          className: "ShaderPackFullSizeClose",
          onClick: wC
        })]
      }), (0, mC.h)())
    }
    const eC = 5;

    function sC(CC) {
      let {
        item: FC,
        packUrl: zC,
        baselineUrl: IC
      } = CC;
      const {
        t: wC
      } = (0, VC.D)(), [cC, yC] = (0, gC.useState)(50), GC = (0, gC.useRef)(!1), vC = (0, gC.useRef)(null), {
        width: pC,
        height: nC
      } = kC.y.large;

      function MC(CC) {
        yC((FC => (0, DC.c)(FC + CC, 0, 100)))
      }

      function NC(CC) {
        const FC = CC.currentTarget.getBoundingClientRect();
        yC((0, DC.c)((CC.clientX - FC.left) / FC.width * 100, 0, 100))
      }
      return (0, qC.h)(vC, {
        adjust: CC => {
          MC(CC * eC)
        },
        setFraction: CC => {
          yC(100 * CC)
        },
        endDrag: () => {}
      }), (0, xC.jsxs)(XC.d, {
        level: 3,
        surface: "raised",
        ref: vC,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": wC("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(cC),
        style: {
          "--split": `${cC}%`
        },
        onKeyDown: function(CC) {
          const FC = "ArrowLeft" === CC.key ? -eC : "ArrowRight" === CC.key ? eC : 0;
          0 !== FC && (CC.preventDefault(), MC(FC))
        },
        onPointerDown: CC => {
          GC.current = !0, CC.currentTarget.setPointerCapture(CC.pointerId), NC(CC)
        },
        onPointerMove: CC => {
          GC.current && NC(CC)
        },
        onPointerUp: () => {
          GC.current = !1
        },
        onPointerCancel: () => {
          GC.current = !1
        },
        children: [(0, xC.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: IC,
          width: pC,
          height: nC,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${zC})`
          }
        }), (0, xC.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, xC.jsx)("img", {
          className: "ShaderPackComparePack",
          src: zC,
          width: pC,
          height: nC,
          alt: "",
          draggable: !1
        }), (0, xC.jsx)(TC.b, {
          item: FC,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function jC(CC) {
      let {
        side: FC,
        onClick: zC,
        children: IC
      } = CC;
      return (0, xC.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${FC}`,
        onClick: zC,
        children: (0, xC.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: IC
        })
      })
    }
    var KC = zC(11421),
      YC = zC(1080),
      rC = zC(1164),
      AC = zC(11401);
    const oC = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function CF(CC) {
      const {
        userContext: FC
      } = (0, SC.d)(), [IC, wC] = (0, gC.useState)(null), [cC, yC] = (0, gC.useState)(!1), [kC, GC] = (0, gC.useState)(!1), [vC, pC] = (0, gC.useState)(null), nC = null === CC || void 0 === CC ? void 0 : CC.packId, MC = null === CC || void 0 === CC ? void 0 : CC.sourceHash;
      async function NC(CC) {
        GC(!0), pC(null);
        try {
          const {
            installListedShaderPack: IC
          } = await Promise.all([zC.e(107), zC.e(204), zC.e(205), zC.e(164)]).then((() => zC(44635))), wC = await IC({
            packId: CC.packId,
            sourceHash: CC.sourceHash,
            name: CC.name,
            ownerName: CC.ownerName,
            description: CC.description
          });
          if ("failed" === wC.kind) return void pC(oC[wC.reason]);
          yC(!0), PC.d.recordShaderPackDownload(FC, CC.packId).catch((CC => {
            console.error("Failed to count a shader pack's download", CC)
          })), (0, KC.k)()
        } catch (IC) {
          console.error("Failed to use the shader pack", IC), pC("shaderPack:unexpectedError")
        } finally {
          GC(!1)
        }
      }
      return (0, gC.useEffect)((() => {
        if (yC(!1), pC(null), void 0 === nC) return;
        let CC = !1;
        return Promise.all([(0, WC.hasUsableWebGpuAdapter)(), (0, AC.e)()]).then((FC => {
          let [zC, IC] = FC;
          var cC;
          CC || (wC(zC), yC((null === IC || void 0 === IC || null === (cC = IC.listing) || void 0 === cC ? void 0 : cC.packId) === nC && IC.listing.sourceHash === MC))
        })).catch((FC => {
          console.error("Failed to check whether this shader pack can be used", FC), CC || wC(!1)
        })), () => {
          CC = !0
        }
      }), [nC, MC]), {
        webGpuUsable: IC,
        inUse: cC,
        busy: kC,
        errorKey: vC,
        use: () => {
          null !== CC && NC(CC)
        }
      }
    }

    function FF(CC) {
      let {
        packUse: FC
      } = CC;
      const {
        t: zC
      } = (0, VC.D)(), {
        webGpuUsable: IC,
        inUse: wC,
        busy: cC,
        errorKey: gC,
        use: yC
      } = FC, kC = (0, rC.f)(), GC = wC && !kC;
      return (0, xC.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, xC.jsxs)(NC.q, {
          disabled: !0 !== IC || wC || kC,
          loading: cC,
          onClick: yC,
          children: [(0, xC.jsx)(HC.d, {
            name: GC ? "check" : "download"
          }), " ", zC(GC ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), kC && (0, xC.jsx)("div", {
          className: "ShaderPackUseNote",
          children: zC("shaderPack:pausedOnIos")
        }), !kC && !1 === IC && (0, xC.jsx)("div", {
          className: "ShaderPackUseNote",
          children: zC((0, YC.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), gC && (0, xC.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: zC(gC)
        })]
      })
    }

    function zF() {
      var CC;
      const {
        t: FC
      } = (0, VC.D)(), {
        packId: zC
      } = (0, yC.C)(), {
        userContext: IC,
        isUserContextUpdating: kC
      } = (0, SC.d)(), [GC, vC] = (0, gC.useState)(null), [MC, iC] = (0, gC.useState)(null), [JC, fC] = (0, gC.useState)(0), WC = (0, gC.useRef)(0), {
        label: aC,
        goBack: HC
      } = (0, OC.i)();
      (0, UC.d)(HC), (0, gC.useEffect)((() => {
        if (kC || void 0 === zC) return;
        const CC = ++WC.current;
        iC(null), PC.d.getShaderPack(IC, zC).then((FC => {
          WC.current === CC && vC(FC)
        })).catch((FC => {
          WC.current === CC && (console.error("Failed to get the shader pack", FC), vC(null), iC({
            error: FC
          }))
        }))
      }), [zC, IC, kC, JC]);
      const RC = () => {
          fC((CC => CC + 1))
        },
        ZC = (null === GC || void 0 === GC ? void 0 : GC.packId) === zC ? GC : null,
        QC = (0, hC.f)(),
        DC = CF(null !== (CC = null === ZC || void 0 === ZC ? void 0 : ZC.live) && void 0 !== CC ? CC : null),
        uC = null !== ZC && void 0 !== ZC && ZC.live ? (0, xC.jsx)(IF, {
          item: ZC.live,
          favourites: QC,
          packUse: DC
        }) : null;
      return (0, xC.jsxs)("article", {
        className: wC()("ShaderPackInformation AnimFadeIn", (0, cC.l)()),
        children: [null !== ZC && (0, xC.jsx)(tC.d, {
          meta: (0, pC.$)(ZC.name)
        }), (0, xC.jsx)(NC.d, {
          padBack: !0,
          onClick: HC,
          children: aC
        }), null === ZC && null === MC && (0, xC.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, xC.jsx)(nC.b, {})
        }), null !== MC && (0, xC.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, bC.p)(MC.error, FC, "shaderPackListing:loadPackFailed"), (0, xC.jsx)(NC.h, {
            onClick: RC,
            children: FC("general:tryAgain")
          })]
        }), null !== ZC && null === MC && (0, xC.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, xC.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, xC.jsx)("h1", {
              className: "FullyFancyText",
              children: ZC.name
            }), uC]
          }), ZC.live && (0, xC.jsx)(LC, {
            item: ZC.live
          }), ZC.live && (0, xC.jsx)(wF, {
            item: ZC.live,
            ownerPreview: ZC.ownerPreview,
            bloxdhubSlug: ZC.bloxdhubSlug,
            actions: uC
          }), ZC.owner && (0, xC.jsx)(EC, {
            details: ZC,
            owner: ZC.owner,
            onChanged: RC
          })]
        })]
      })
    }

    function IF(CC) {
      let {
        item: FC,
        favourites: zC,
        packUse: IC
      } = CC;
      const wC = zC.isFavourite(FC.packId);
      return (0, xC.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [WC.featureFlags.settings.canUseShaderPacks && (0, xC.jsx)(FF, {
          packUse: IC
        }), (0, xC.jsx)(NC.G, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            zC.toggle(FC.packId)
          },
          isLiked: !0 === wC,
          isLoading: null === wC
        })]
      })
    }

    function wF(CC) {
      let {
        item: FC,
        ownerPreview: zC,
        bloxdhubSlug: IC,
        actions: wC
      } = CC;
      const {
        t: cC
      } = (0, VC.D)(), gC = (0, fC.p)(), yC = null === IC ? null : (0, kC.g)(IC);
      return (0, xC.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [FC.description && (0, xC.jsx)("p", {
          className: "ShaderPackDescription",
          children: FC.description
        }), (0, xC.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== zC || null !== yC) && (0, xC.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== zC ? (0, xC.jsxs)(xC.Fragment, {
              children: [(0, xC.jsx)(JC.g, {
                playerSocialPreview: zC,
                showLocation: !1,
                linkToProfile: !0,
                fullEffect: !0
              }), null !== yC && (0, xC.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: yC,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, xC.jsx)("img", {
                  src: aC,
                  alt: kC.d
                })
              })]
            }) : (0, xC.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: yC,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [kC.d, (0, xC.jsx)("img", {
                src: aC,
                alt: ""
              })]
            })
          }), bC.q.filter((CC => FC.features.includes(CC))).map((CC => (0, xC.jsx)(MC.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, bC.w)(CC),
            children: cC(bC.z[CC])
          }, CC)))]
        }), wC, (0, xC.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, xC.jsxs)("div", {
            children: [(0, xC.jsx)("dt", {
              children: cC("shaderPackListing:downloads")
            }), (0, xC.jsx)("dd", {
              children: (0, GC.J)(FC.downloads)
            })]
          }), (0, xC.jsx)(cF, {
            label: cC("shaderPackListing:updated"),
            time: FC.listedUpdatedAt,
            now: gC
          }), (0, xC.jsx)(cF, {
            label: cC("shaderPackListing:created"),
            time: FC.publishedAt,
            now: gC
          }), null !== FC.gpuCost && (0, xC.jsxs)("div", {
            children: [(0, xC.jsx)("dt", {
              children: cC("shaderPackListing:lag")
            }), (0, xC.jsx)("dd", {
              children: cC("shaderPackListing:lagPercent", {
                percent: String((0, bC.E)(FC.gpuCost))
              })
            })]
          }), (0, xC.jsxs)("div", {
            children: [(0, xC.jsx)("dt", {
              children: cC("shaderPackListing:size")
            }), (0, xC.jsx)("dd", {
              children: cC("shaderPackListing:sizeValue", {
                kilobytes: String((0, bC.C)(FC.sourceBytes))
              })
            })]
          }), (0, xC.jsxs)("div", {
            children: [(0, xC.jsx)("dt", {
              children: cC("shaderPackListing:files")
            }), (0, xC.jsx)("dd", {
              children: FC.fileCount
            })]
          })]
        })]
      })
    }

    function cF(CC) {
      let {
        label: FC,
        time: zC,
        now: IC
      } = CC;
      const {
        t: wC,
        selectedLanguage: cC
      } = (0, VC.D)(), gC = new Date(zC);
      let yC = gC.toLocaleDateString();
      if (IC - zC <= 30 * vC.h) {
        const CC = (0, VC.q)(cC.code, "shaderPackListing:timeAgo");
        yC = wC("shaderPackListing:timeAgo", {
          time: (0, vC.Y)(CC, zC, IC)
        })
      }
      return (0, xC.jsx)(iC.g, {
        tooltipInner: gC.toLocaleString(),
        children: (0, xC.jsxs)("div", {
          children: [(0, xC.jsx)("dt", {
            children: FC
          }), (0, xC.jsx)("dd", {
            children: yC
          })]
        })
      })
    }
  },
  11454: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      f: () => nC
    });
    var IC = zC(81);
    const wC = "data-tab-swipe-ignore",
      cC = {
        [wC]: ""
      },
      gC = 60,
      yC = 2.5,
      kC = 700,
      GC = 24,
      vC = `input, textarea, select, [contenteditable], [${wC}]`;

    function pC(CC, FC) {
      for (let zC = CC; null !== zC && zC !== FC; zC = zC.parentElement)
        if (zC.scrollWidth > zC.clientWidth + 1) {
          const CC = getComputedStyle(zC).overflowX;
          if ("auto" === CC || "scroll" === CC) return !0
        } return !1
    }

    function nC(CC, FC, zC) {
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        const zC = CC.current;
        if (!FC || null === zC) return;
        let IC = null;
        const cC = CC => {
            IC = null;
            const FC = CC.touches[0];
            1 !== CC.touches.length || !(CC.target instanceof Element) || FC.clientX < GC || FC.clientX > window.innerWidth - GC || null !== CC.target.closest(vC) || (IC = {
              x: FC.clientX,
              y: FC.clientY,
              time: CC.timeStamp,
              target: CC.target
            })
          },
          nC = CC => {
            const FC = IC;
            if (IC = null, null === FC || CC.touches.length > 0 || CC.timeStamp - FC.time > kC) return;
            const cC = CC.changedTouches[0],
              GC = cC.clientX - FC.x,
              vC = cC.clientY - FC.y;
            Math.abs(GC) >= gC && Math.abs(GC) >= yC * Math.abs(vC) && !pC(FC.target, zC) && wC.current(GC < 0 ? 1 : -1)
          },
          MC = () => {
            IC = null
          };
        return zC.addEventListener("touchstart", cC, {
          passive: !0
        }), zC.addEventListener("touchend", nC, {
          passive: !0
        }), zC.addEventListener("touchcancel", MC, {
          passive: !0
        }), () => {
          zC.removeEventListener("touchstart", cC), zC.removeEventListener("touchend", nC), zC.removeEventListener("touchcancel", MC)
        }
      }), [CC, FC])
    }
  },
  11418: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      h: () => yC
    });
    var IC = zC(81);
    const wC = new WeakMap,
      cC = (CC, FC) => (wC.set(CC, FC), () => {
        wC.get(CC) === FC && wC.delete(CC)
      }),
      gC = CC => {
        var FC;
        const zC = CC.closest("[data-pad-slider]");
        return zC && null !== (FC = wC.get(zC)) && void 0 !== FC ? FC : null
      },
      yC = (CC, FC) => {
        const zC = (0, IC.useRef)(FC);
        zC.current = FC, (0, IC.useEffect)((() => {
          if (CC.current) return cC(CC.current, {
            adjust: CC => {
              zC.current.adjust(CC)
            },
            setFraction: CC => {
              zC.current.setFraction(CC)
            },
            endDrag: () => {
              zC.current.endDrag()
            }
          })
        }), [CC])
      }
  },
  11401: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      e: () => cC
    });
    var IC = zC(53);
    const wC = "shaderPack";
    async function cC() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await IC.h.getItem(wC, FC)) && void 0 !== CC ? CC : null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);