export const id = 210;
export const ids = [210];
export const modules = {
  10927: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ,
      f: () => bZ,
      g: () => hZ,
      i: () => cZ
    });
    var aZ = QZ(74),
      sZ = QZ(10935),
      GZ = QZ(7242),
      pZ = QZ(1794),
      yZ = QZ(5467),
      rZ = QZ(1360),
      NZ = QZ.n(rZ),
      gZ = QZ(20),
      IZ = QZ(2126),
      CZ = QZ(1782),
      KZ = QZ(2333),
      vZ = QZ(10918),
      uZ = QZ(10958),
      qZ = QZ(1395);

    function zZ(ZZ) {
      let {
        label: fZ,
        onClick: QZ,
        checked: aZ,
        circleInfoText: sZ,
        className: yZ,
        disabled: rZ,
        note: gZ
      } = ZZ;
      return (0, qZ.jsxs)("div", {
        "aria-disabled": rZ || void 0,
        "data-pad-focusable": !0,
        className: NZ()("SettingBox CheckboxContainer", {
          [yZ]: yZ,
          SettingBoxDisabled: rZ
        }),
        onClick: () => {
          rZ || QZ(!aZ)
        },
        children: [(0, qZ.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qZ.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qZ.jsx)(GZ.c, {
              className: "SettingsCheckbox",
              checked: aZ,
              disabled: rZ,
              onChange: () => {}
            })
          }), (0, qZ.jsxs)("div", {
            className: "CheckboxText",
            children: [fZ, sZ && (0, qZ.jsx)("span", {
              onClick: ZZ => ZZ.stopPropagation(),
              children: (0, qZ.jsx)(pZ.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sZ
              })
            })]
          })]
        }), gZ && (0, qZ.jsx)("div", {
          className: "SettingNote",
          children: gZ
        })]
      })
    }

    function hZ(ZZ) {
      let {
        name: fZ,
        onChange: QZ,
        min: sZ,
        max: GZ,
        step: yZ,
        initValue: rZ,
        circleInfoText: gZ,
        format: IZ,
        formatLabel: CZ = IZ,
        className: KZ,
        padStep: vZ,
        disabled: uZ = !1,
        selectableMax: zZ,
        cappedNote: hZ,
        cappedNoteOnPush: oZ = !1,
        note: nZ,
        onChangeComplete: cZ,
        labelAction: bZ
      } = ZZ;
      const [AZ, WZ] = (0, aZ.useState)(rZ), SZ = (0, aZ.useRef)(rZ), [LZ, eZ] = (0, aZ.useState)(!1);
      (0, aZ.useEffect)((() => {
        rZ !== SZ.current && eZ(!1), SZ.current = rZ, WZ(rZ)
      }), [rZ]), (0, aZ.useEffect)((() => {
        eZ(!1)
      }), [zZ]);
      const MZ = void 0 !== zZ && zZ < GZ,
        XZ = MZ ? {
          "--slider-selectable": (zZ - sZ) / (GZ - sZ)
        } : void 0,
        dZ = MZ && hZ && (!oZ || LZ) ? hZ : nZ,
        EZ = (0, qZ.jsxs)("div", {
          className: "SliderText",
          children: [`${fZ}: ${CZ?CZ(AZ):AZ}`, gZ && (0, qZ.jsx)(pZ.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: gZ
          })]
        });
      return (0, qZ.jsxs)("div", {
        className: NZ()("SettingBox SettingsSliderDiv", {
          [KZ]: KZ,
          SettingBoxDisabled: uZ,
          SliderCapped: MZ
        }),
        style: XZ,
        children: [void 0 === bZ && EZ, void 0 !== bZ && (0, qZ.jsxs)("div", {
          className: "SliderHeader",
          children: [EZ, bZ]
        }), (0, qZ.jsx)("div", {
          className: "SliderDiv",
          children: (0, qZ.jsx)(JZ, {
            value: AZ,
            min: sZ,
            max: GZ,
            step: yZ,
            onChange: ZZ => {
              if (MZ && ZZ > zZ && eZ(!0), MZ && ZZ >= zZ && AZ === zZ) return;
              const fZ = MZ ? Math.min(ZZ, zZ) : ZZ;
              MZ && fZ < zZ && eZ(!1), SZ.current = fZ, WZ(fZ), QZ(fZ)
            },
            onChangeComplete: cZ && (() => {
              cZ(SZ.current)
            }),
            format: IZ,
            padStep: vZ,
            disabled: uZ
          })
        }), dZ && (0, qZ.jsx)("div", {
          className: "SettingNote",
          children: dZ
        })]
      })
    }
    const oZ = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function nZ(ZZ) {
      var fZ;
      return (null !== (fZ = String(ZZ).split(".")[1]) && void 0 !== fZ ? fZ : "").length
    }

    function JZ(ZZ) {
      let {
        value: fZ,
        min: QZ,
        max: GZ,
        step: pZ,
        onChange: yZ,
        orientation: rZ,
        reverse: NZ,
        setIsChanging: gZ,
        tooltip: IZ,
        labels: CZ,
        handleLabel: KZ,
        format: zZ,
        onChangeStart: hZ,
        onChangeComplete: JZ,
        padStep: cZ,
        disabled: bZ = !1
      } = ZZ;
      const AZ = (0, aZ.useRef)(null),
        WZ = (0, aZ.useRef)(null);
      (0, aZ.useLayoutEffect)((() => {
        var ZZ, fZ, QZ;
        const aZ = null !== (ZZ = null === (fZ = AZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(".rangeslider")) && void 0 !== ZZ ? ZZ : null;
        null === aZ || void 0 === aZ || aZ.setAttribute("data-pad-slider", ""), null === aZ || void 0 === aZ || aZ.setAttribute("data-pad-focusable", ""), null === aZ || void 0 === aZ || null === (QZ = aZ.querySelector(".rangeslider__handle")) || void 0 === QZ || QZ.setAttribute("data-pad-slider-handle", ""), WZ.current = aZ
      }), []), (0, aZ.useLayoutEffect)((() => {
        var ZZ, fZ;
        bZ ? null === (ZZ = WZ.current) || void 0 === ZZ || ZZ.setAttribute("aria-disabled", "true") : null === (fZ = WZ.current) || void 0 === fZ || fZ.removeAttribute("aria-disabled")
      }), [bZ]);
      const SZ = Math.max(nZ(pZ), nZ(QZ)),
        LZ = ZZ => {
          if (ZZ >= GZ) return GZ;
          if (ZZ <= QZ) return QZ;
          const fZ = Number((Math.round((ZZ - QZ) / pZ) * pZ + QZ).toFixed(SZ));
          return Math.min(GZ, Math.max(QZ, fZ))
        },
        eZ = (0, aZ.useRef)(JZ);
      eZ.current = JZ, (0, aZ.useEffect)((() => {
        const ZZ = AZ.current;
        if (!ZZ) return;
        const fZ = ZZ => {
          var fZ;
          oZ.has(ZZ.key) && (null === (fZ = eZ.current) || void 0 === fZ || fZ.call(eZ))
        };
        return ZZ.addEventListener("keyup", fZ), () => {
          ZZ.removeEventListener("keyup", fZ)
        }
      }), []);
      const MZ = (0, aZ.useRef)(null),
        XZ = (0, aZ.useRef)((() => {}));
      XZ.current = () => {
        null === gZ || void 0 === gZ || gZ(!1), null === JZ || void 0 === JZ || JZ()
      }, (0, aZ.useLayoutEffect)((() => {
        const ZZ = MZ.current,
          fZ = AZ.current;
        let QZ = !1;
        const aZ = () => {
            ZZ.state.active && ZZ.handleEnd()
          },
          sZ = ZZ => {
            QZ = Array.from(ZZ.touches).some((ZZ => ZZ.target instanceof Node && fZ.contains(ZZ.target))), "touchcancel" !== ZZ.type || QZ || aZ()
          },
          GZ = () => {
            QZ || document.hasFocus() || aZ()
          },
          pZ = ZZ => {
            QZ || ZZ.buttons !== 1 << [0, 2, 1][ZZ.button] || aZ()
          };
        return fZ.addEventListener("touchstart", sZ, !0), fZ.addEventListener("touchend", sZ, !0), fZ.addEventListener("touchcancel", sZ, !0), window.addEventListener("blur", GZ), document.addEventListener("mousedown", pZ, !0), () => {
          fZ.removeEventListener("touchstart", sZ, !0), fZ.removeEventListener("touchend", sZ, !0), fZ.removeEventListener("touchcancel", sZ, !0), window.removeEventListener("blur", GZ), document.removeEventListener("mousedown", pZ, !0), document.removeEventListener("mousemove", ZZ.handleDrag), document.removeEventListener("mouseup", ZZ.handleEnd), ZZ.state.active && XZ.current()
        }
      }), []);
      const dZ = (0, aZ.useRef)(!1);
      return (0, vZ.i)(WZ, {
        adjust: ZZ => {
          if (bZ) return;
          const aZ = null !== cZ && void 0 !== cZ ? cZ : Math.max(pZ, Math.round((GZ - QZ) / 20 / pZ) * pZ),
            sZ = LZ(fZ + ZZ * aZ * (NZ ? -1 : 1));
          sZ !== fZ && (null === hZ || void 0 === hZ || hZ(), yZ(sZ), null === JZ || void 0 === JZ || JZ())
        },
        setFraction: ZZ => {
          if (bZ) return;
          const aZ = LZ(QZ + (NZ ? 1 - ZZ : ZZ) * (GZ - QZ));
          aZ !== fZ && (dZ.current || (dZ.current = !0, null === hZ || void 0 === hZ || hZ()), yZ(aZ))
        },
        endDrag: () => {
          dZ.current && (dZ.current = !1, null === JZ || void 0 === JZ || JZ())
        }
      }), (0, qZ.jsx)("div", {
        ref: AZ,
        style: {
          display: "contents"
        },
        ...uZ.e,
        children: (0, qZ.jsx)(sZ.d, {
          ref: MZ,
          value: fZ,
          min: QZ,
          max: GZ,
          step: pZ,
          onChange: (ZZ, fZ) => {
            if ("keydown" !== fZ.type) {
              if ("mousemove" === fZ.type && 0 === fZ.buttons) return void MZ.current.handleEnd();
              if (MZ.current.state.limit <= 0) return
            }
            yZ(LZ(ZZ))
          },
          orientation: rZ,
          reverse: NZ,
          tooltip: IZ,
          labels: CZ,
          handleLabel: KZ,
          format: zZ,
          onChangeStart: () => {
            null === hZ || void 0 === hZ || hZ(), null === gZ || void 0 === gZ || gZ(!0)
          },
          onChangeComplete: () => {
            XZ.current()
          }
        })
      })
    }
    async function cZ() {
      const ZZ = CZ.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== gZ.e.get("gameState") || (0, IZ.o)() ? "confirm" : "cancel"
      });
      !0 === await ZZ.getResult() && (0, KZ.reloadBloxd)()
    }

    function bZ(ZZ) {
      let {
        label: fZ,
        options: QZ,
        value: aZ,
        onChange: sZ,
        circleInfoText: GZ,
        note: rZ
      } = ZZ;
      return (0, qZ.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qZ.jsxs)("div", {
          className: "SliderText",
          children: [fZ, GZ && (0, qZ.jsx)(pZ.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: GZ
          })]
        }), (0, qZ.jsx)(yZ.d, {
          ariaLabel: fZ,
          options: QZ,
          value: aZ,
          onChange: sZ
        }), rZ && (0, qZ.jsx)("div", {
          className: "SettingNote",
          children: rZ
        })]
      })
    }
  },
  10903: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Qf
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7695),
      pZ = QZ(74),
      yZ = QZ(1979),
      rZ = QZ(10789),
      NZ = QZ(746),
      gZ = QZ(167),
      IZ = QZ(2003),
      CZ = QZ(1923),
      KZ = QZ(1970),
      vZ = QZ(1909),
      uZ = QZ(1794),
      qZ = QZ(2087),
      zZ = QZ(5331),
      hZ = QZ(6022),
      oZ = QZ(7483),
      nZ = QZ(1422),
      JZ = QZ(1957),
      cZ = QZ(116),
      bZ = QZ(1509);
    const AZ = QZ.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var WZ = QZ(1829),
      SZ = QZ(1782),
      LZ = QZ(7761),
      eZ = QZ(10787),
      MZ = QZ(1395);
    const XZ = (0, pZ.lazy)((() => Promise.all([QZ.e(154), QZ.e(105), QZ.e(201), QZ.e(202), QZ.e(161), QZ.e(710)]).then((() => QZ(10819))).then((ZZ => ({
      default: ZZ.ShaderPackPublishForm
    })))));

    function dZ(ZZ) {
      let {
        details: fZ,
        owner: QZ,
        onChanged: aZ
      } = ZZ;
      const {
        t: GZ
      } = (0, bZ.J)(), yZ = (0, KZ.useNavigatePreserveSearch)(), {
        userContext: NZ
      } = (0, nZ.d)(), [gZ, IZ] = (0, pZ.useState)(!1), [uZ, qZ] = (0, pZ.useState)(null), [zZ, hZ] = (0, pZ.useState)(!1), {
        packId: oZ,
        name: cZ,
        description: AZ,
        live: dZ
      } = fZ;
      async function EZ(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aZ;
        IZ(!0), qZ(null);
        try {
          await ZZ(), fZ()
        } catch (QZ) {
          console.error("Failed to change a shader pack", QZ), qZ((0, eZ.x)(QZ, GZ, "shaderPackListing:ownerActionFailed"))
        } finally {
          IZ(!1)
        }
      }
      const tZ = (0, eZ.t)(NZ);
      return (0, MZ.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, MZ.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: GZ("general:manage")
        }), (0, eZ.S)(QZ, !(null === dZ || void 0 === dZ || !dZ.renderId), Date.now(), GZ).map((ZZ => (0, MZ.jsxs)("div", {
          className: sZ()("ShaderPackOwnerNotice", {
            Warning: "warning" === ZZ.tone
          }),
          children: [(0, MZ.jsx)(WZ.d, {
            name: "warning" === ZZ.tone ? "triangle-exclamation" : "circle-info"
          }), (0, MZ.jsxs)("div", {
            children: [ZZ.text, ZZ.detail && (0, MZ.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: ZZ.detail
            })]
          })]
        }, ZZ.text))), fZ.ban && (0, MZ.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, MZ.jsx)(WZ.d, {
            name: "ban"
          }), (0, MZ.jsxs)("div", {
            children: ["Banned by ", fZ.ban.byName, " on ", new Date(fZ.ban.at).toLocaleString()]
          })]
        }), uZ && (0, MZ.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: uZ
        }), (0, MZ.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, MZ.jsxs)(vZ.U, {
            disabled: gZ,
            onClick: () => {
              !async function() {
                const ZZ = await SZ.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: cZ,
                  maxLength: rZ.D,
                  submitText: "general:save",
                  validate: ZZ => ZZ.trim().length < rZ.F ? GZ("shaderPackListing:nameTooShort", {
                    min: String(rZ.F)
                  }) : null
                }).getResult();
                "notificationTornDown" !== ZZ && "submit" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.type) && ZZ.value.trim() !== cZ && await EZ((() => JZ.c.updateShaderPack(NZ, {
                  packId: oZ,
                  name: ZZ.value.trim()
                })))
              }()
            },
            children: [(0, MZ.jsx)(WZ.d, {
              name: "pen"
            }), " ", GZ("shaderPackListing:rename")]
          }), (0, MZ.jsxs)(vZ.U, {
            disabled: gZ,
            onClick: () => {
              !async function() {
                const ZZ = await SZ.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: AZ,
                  maxLength: rZ.t,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== ZZ && "submit" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.type) && ZZ.value.trim() !== AZ && await EZ((() => JZ.c.updateShaderPack(NZ, {
                  packId: oZ,
                  description: ZZ.value.trim()
                })))
              }()
            },
            children: [(0, MZ.jsx)(WZ.d, {
              name: "file-lines"
            }), " ", GZ("shaderPackListing:editDescription")]
          }), (0, MZ.jsxs)(vZ.U, {
            disabled: gZ || QZ.isBanned && !QZ.listed,
            onClick: () => {
              EZ((() => JZ.c.updateShaderPack(NZ, {
                packId: oZ,
                listed: !QZ.listed
              })))
            },
            children: [(0, MZ.jsx)(WZ.d, {
              name: QZ.listed ? "eye-slash" : "eye"
            }), " ", GZ(QZ.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !QZ.isBanned && (0, MZ.jsxs)(vZ.d, {
            disabled: gZ,
            onClick: () => {
              hZ(!zZ)
            },
            children: [(0, MZ.jsx)(WZ.d, {
              name: "upload"
            }), " ", GZ("shaderPackListing:uploadVersion")]
          }), (0, MZ.jsxs)(vZ.P, {
            disabled: gZ || QZ.isBanned,
            onClick: () => {
              !async function() {
                !0 === await SZ.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  tone: "destructive"
                }).getResult() && await EZ((() => JZ.c.deleteShaderPack(NZ, oZ)), (() => {
                  yZ(`${LZ.f}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, MZ.jsx)(WZ.d, {
              name: "trash-can"
            }), " ", GZ("general:delete")]
          }), tZ && (0, MZ.jsxs)(vZ.P, {
            disabled: gZ,
            onClick: () => {
              EZ((() => JZ.c.setShaderPackBanned(NZ, oZ, !QZ.isBanned)))
            },
            children: [(0, MZ.jsx)(WZ.d, {
              name: QZ.isBanned ? "circle-check" : "ban"
            }), " ", QZ.isBanned ? "Unban" : "Ban"]
          })]
        }), zZ && (0, MZ.jsx)(pZ.Suspense, {
          fallback: (0, MZ.jsx)(CZ.d, {}),
          children: (0, MZ.jsx)(XZ, {
            existing: {
              packId: oZ,
              name: cZ,
              description: AZ
            },
            onPublished: () => {
              hZ(!1), aZ()
            }
          })
        })]
      })
    }
    var EZ = QZ(92),
      tZ = QZ(2586),
      iZ = QZ(1590),
      HZ = QZ(10918),
      PZ = QZ(1514),
      UZ = QZ(10801),
      kZ = QZ(10797),
      VZ = QZ(10813),
      DZ = QZ(1581),
      YZ = QZ(1902);

    function OZ(ZZ) {
      let {
        item: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, bZ.J)(), [aZ] = (0, UZ.g)(), [sZ, GZ] = (0, pZ.useState)(aZ), [yZ, NZ] = (0, pZ.useState)(!1), [gZ, IZ] = (0, pZ.useState)(!1), {
        s3Url: CZ
      } = PZ.clientSideServerUrls, {
        width: KZ,
        height: vZ
      } = rZ.u.large, uZ = (0, rZ.x)(CZ, fZ, sZ, "large"), {
        renderVersion: qZ
      } = fZ;
      return (0, MZ.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, MZ.jsx)(VZ.e, {
          selected: sZ,
          onSelect: ZZ => {
            GZ(ZZ), NZ(!1)
          },
          imageUrl: ZZ => (0, rZ.x)(CZ, fZ, ZZ, "thumb")
        }), (0, MZ.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!yZ && (0, MZ.jsxs)(DZ.d, {
            as: "button",
            level: 3,
            surface: "raised",
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === qZ ? void 0 : QZ("shaderPackListing:fullSize"),
            disabled: null === qZ,
            onClick: () => {
              IZ(!0)
            },
            children: [(0, MZ.jsx)("img", {
              src: uZ,
              width: KZ,
              height: vZ,
              alt: QZ(eZ._[sZ]),
              draggable: !1
            }), (0, MZ.jsx)(kZ.d, {
              item: fZ
            })]
          }), !yZ && null !== qZ && (0, MZ.jsxs)(mZ, {
            side: "Right",
            onClick: () => {
              NZ(!0)
            },
            children: [(0, MZ.jsx)(WZ.d, {
              name: "arrows-left-right"
            }), " ", QZ("shaderPackListing:compare")]
          }), yZ && null !== qZ && (0, MZ.jsx)(RZ, {
            item: fZ,
            packUrl: uZ,
            baselineUrl: (0, rZ.q)(CZ, qZ, sZ, "large")
          }), yZ && (0, MZ.jsx)(mZ, {
            side: "Left",
            onClick: () => {
              NZ(!1)
            },
            children: QZ("shaderPackListing:withPack")
          }), yZ && (0, MZ.jsx)(mZ, {
            side: "Right",
            onClick: () => {
              NZ(!1)
            },
            children: QZ("shaderPackListing:withoutPack")
          })]
        }), gZ && (0, MZ.jsx)(FZ, {
          fullUrl: (0, rZ.x)(CZ, fZ, sZ, "full"),
          largeUrl: uZ,
          alt: QZ(eZ._[sZ]),
          onClose: () => {
            IZ(!1)
          }
        })]
      })
    }

    function FZ(ZZ) {
      let {
        fullUrl: fZ,
        largeUrl: QZ,
        alt: aZ,
        onClose: sZ
      } = ZZ;
      const GZ = (0, pZ.useRef)(null);
      return (0, iZ.p)("popup", GZ, sZ), (0, pZ.useEffect)((() => {
        function ZZ(ZZ) {
          "Escape" === ZZ.key && (ZZ.stopPropagation(), sZ())
        }
        return window.addEventListener("keydown", ZZ, !0), () => {
          window.removeEventListener("keydown", ZZ, !0)
        }
      }), [sZ]), (0, EZ.createPortal)((0, MZ.jsxs)("div", {
        ref: GZ,
        className: "ShaderPackFullSize",
        onClick: sZ,
        children: [(0, MZ.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: fZ,
          alt: aZ,
          draggable: !1,
          style: {
            backgroundImage: `url(${QZ})`
          }
        }), (0, MZ.jsx)(vZ.h, {
          className: "ShaderPackFullSizeClose",
          onClick: sZ
        })]
      }), (0, YZ.f)())
    }
    const TZ = 5;

    function RZ(ZZ) {
      let {
        item: fZ,
        packUrl: QZ,
        baselineUrl: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, bZ.J)(), [GZ, yZ] = (0, pZ.useState)(50), NZ = (0, pZ.useRef)(!1), gZ = (0, pZ.useRef)(null), {
        width: IZ,
        height: CZ
      } = rZ.u.large;

      function KZ(ZZ) {
        yZ((fZ => (0, tZ.e)(fZ + ZZ, 0, 100)))
      }

      function vZ(ZZ) {
        const fZ = ZZ.currentTarget.getBoundingClientRect();
        yZ((0, tZ.e)((ZZ.clientX - fZ.left) / fZ.width * 100, 0, 100))
      }
      return (0, HZ.i)(gZ, {
        adjust: ZZ => {
          KZ(ZZ * TZ)
        },
        setFraction: ZZ => {
          yZ(100 * ZZ)
        },
        endDrag: () => {}
      }), (0, MZ.jsxs)(DZ.d, {
        level: 3,
        surface: "raised",
        ref: gZ,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": sZ("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(GZ),
        style: {
          "--split": `${GZ}%`
        },
        onKeyDown: function(ZZ) {
          const fZ = "ArrowLeft" === ZZ.key ? -TZ : "ArrowRight" === ZZ.key ? TZ : 0;
          0 !== fZ && (ZZ.preventDefault(), KZ(fZ))
        },
        onPointerDown: ZZ => {
          NZ.current = !0, ZZ.currentTarget.setPointerCapture(ZZ.pointerId), vZ(ZZ)
        },
        onPointerMove: ZZ => {
          NZ.current && vZ(ZZ)
        },
        onPointerUp: () => {
          NZ.current = !1
        },
        onPointerCancel: () => {
          NZ.current = !1
        },
        children: [(0, MZ.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: aZ,
          width: IZ,
          height: CZ,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${QZ})`
          }
        }), (0, MZ.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, MZ.jsx)("img", {
          className: "ShaderPackComparePack",
          src: QZ,
          width: IZ,
          height: CZ,
          alt: "",
          draggable: !1
        }), (0, MZ.jsx)(kZ.d, {
          item: fZ,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function mZ(ZZ) {
      let {
        side: fZ,
        onClick: QZ,
        children: aZ
      } = ZZ;
      return (0, MZ.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${fZ}`,
        onClick: QZ,
        children: (0, MZ.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: aZ
        })
      })
    }
    var lZ = QZ(10927),
      xZ = QZ(1018),
      wZ = QZ(1084),
      jZ = QZ(10897);
    const BZ = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function Zf(ZZ) {
      const {
        userContext: fZ
      } = (0, nZ.d)(), [aZ, sZ] = (0, pZ.useState)(null), [GZ, yZ] = (0, pZ.useState)(!1), [rZ, NZ] = (0, pZ.useState)(!1), [gZ, IZ] = (0, pZ.useState)(null), CZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.packId, KZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.sourceHash;
      return (0, pZ.useEffect)((() => {
        if (yZ(!1), IZ(null), void 0 === CZ) return;
        let ZZ = !1;
        return Promise.all([(0, cZ.hasUsableWebGpuAdapter)(), (0, jZ.c)()]).then((fZ => {
          let [QZ, aZ] = fZ;
          var GZ;
          ZZ || (sZ(QZ), yZ((null === aZ || void 0 === aZ || null === (GZ = aZ.listing) || void 0 === GZ ? void 0 : GZ.packId) === CZ && aZ.listing.sourceHash === KZ))
        })).catch((fZ => {
          console.error("Failed to check whether this shader pack can be used", fZ), ZZ || sZ(!1)
        })), () => {
          ZZ = !0
        }
      }), [CZ, KZ]), {
        webGpuUsable: aZ,
        inUse: GZ,
        busy: rZ,
        errorKey: gZ,
        use: () => {
          null !== ZZ && async function(ZZ) {
            NZ(!0), IZ(null);
            try {
              const {
                installListedShaderPack: aZ
              } = await Promise.all([QZ.e(105), QZ.e(201), QZ.e(202), QZ.e(163)]).then((() => QZ(44397))), sZ = await aZ({
                packId: ZZ.packId,
                sourceHash: ZZ.sourceHash,
                name: ZZ.name,
                ownerName: ZZ.ownerName,
                description: ZZ.description
              });
              if ("failed" === sZ.kind) return void IZ(BZ[sZ.reason]);
              yZ(!0), JZ.c.recordShaderPackDownload(fZ, ZZ.packId).catch((ZZ => {
                console.error("Failed to count a shader pack's download", ZZ)
              })), (0, lZ.i)()
            } catch (aZ) {
              console.error("Failed to use the shader pack", aZ), IZ("shaderPack:unexpectedError")
            } finally {
              NZ(!1)
            }
          }(ZZ)
        }
      }
    }

    function ff(ZZ) {
      let {
        packUse: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, bZ.J)(), {
        webGpuUsable: aZ,
        inUse: sZ,
        busy: GZ,
        errorKey: pZ,
        use: yZ
      } = fZ, rZ = (0, wZ.b)(), NZ = sZ && !rZ;
      return (0, MZ.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, MZ.jsxs)(vZ.k, {
          disabled: !0 !== aZ || sZ || rZ,
          loading: GZ,
          onClick: yZ,
          children: [(0, MZ.jsx)(WZ.d, {
            name: NZ ? "check" : "download"
          }), " ", QZ(NZ ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), rZ && (0, MZ.jsx)("div", {
          className: "ShaderPackUseNote",
          children: QZ("shaderPack:pausedOnIos")
        }), !rZ && !1 === aZ && (0, MZ.jsx)("div", {
          className: "ShaderPackUseNote",
          children: QZ((0, xZ.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), pZ && (0, MZ.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: QZ(pZ)
        })]
      })
    }

    function Qf() {
      var ZZ;
      const {
        t: fZ
      } = (0, bZ.J)(), {
        packId: QZ
      } = (0, yZ.H)(), {
        userContext: aZ,
        isUserContextUpdating: rZ
      } = (0, nZ.d)(), [NZ, gZ] = (0, pZ.useState)(null), [KZ, uZ] = (0, pZ.useState)(null), [zZ, hZ] = (0, pZ.useState)(0), cZ = (0, pZ.useRef)(0), {
        label: AZ,
        goBack: WZ
      } = (0, LZ.h)();
      (0, oZ.c)(WZ), (0, pZ.useEffect)((() => {
        if (rZ || void 0 === QZ) return;
        const ZZ = ++cZ.current;
        uZ(null), JZ.c.getShaderPack(aZ, QZ).then((fZ => {
          cZ.current === ZZ && gZ(fZ)
        })).catch((fZ => {
          cZ.current === ZZ && (console.error("Failed to get the shader pack", fZ), gZ(null), uZ({
            error: fZ
          }))
        }))
      }), [QZ, aZ, rZ, zZ]);
      const SZ = () => {
          hZ((ZZ => ZZ + 1))
        },
        XZ = (null === NZ || void 0 === NZ ? void 0 : NZ.packId) === QZ ? NZ : null,
        EZ = (0, UZ.j)(),
        tZ = Zf(null !== (ZZ = null === XZ || void 0 === XZ ? void 0 : XZ.live) && void 0 !== ZZ ? ZZ : null),
        iZ = null !== XZ && void 0 !== XZ && XZ.live ? (0, MZ.jsx)(af, {
          item: XZ.live,
          favourites: EZ,
          packUse: tZ
        }) : null;
      return (0, MZ.jsxs)("article", {
        className: sZ()("ShaderPackInformation AnimFadeIn", (0, GZ.n)()),
        children: [null !== XZ && (0, MZ.jsx)(qZ.e, {
          meta: (0, IZ.R)(XZ.name)
        }), (0, MZ.jsx)(vZ.b, {
          onClick: WZ,
          children: AZ
        }), null === XZ && null === KZ && (0, MZ.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, MZ.jsx)(CZ.d, {})
        }), null !== KZ && (0, MZ.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, eZ.x)(KZ.error, fZ, "shaderPackListing:loadPackFailed"), (0, MZ.jsx)(vZ.d, {
            onClick: SZ,
            children: fZ("general:tryAgain")
          })]
        }), null !== XZ && null === KZ && (0, MZ.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, MZ.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, MZ.jsx)("h1", {
              className: "FullyFancyText",
              children: XZ.name
            }), iZ]
          }), XZ.live && (0, MZ.jsx)(OZ, {
            item: XZ.live
          }), XZ.live && (0, MZ.jsx)(sf, {
            item: XZ.live,
            ownerPreview: XZ.ownerPreview,
            bloxdhubSlug: XZ.bloxdhubSlug,
            actions: iZ
          }), XZ.owner && (0, MZ.jsx)(dZ, {
            details: XZ,
            owner: XZ.owner,
            onChanged: SZ
          })]
        })]
      })
    }

    function af(ZZ) {
      let {
        item: fZ,
        favourites: QZ,
        packUse: aZ
      } = ZZ;
      const sZ = QZ.isFavourite(fZ.packId);
      return (0, MZ.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [cZ.featureFlags.settings.canUseShaderPacks && (0, MZ.jsx)(ff, {
          packUse: aZ
        }), (0, MZ.jsx)(vZ.u, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            QZ.toggle(fZ.packId)
          },
          isLiked: !0 === sZ,
          isLoading: null === sZ
        })]
      })
    }

    function sf(ZZ) {
      let {
        item: fZ,
        ownerPreview: QZ,
        bloxdhubSlug: aZ,
        actions: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, bZ.J)(), pZ = (0, hZ.r)(), yZ = null === aZ ? null : (0, rZ.f)(aZ);
      return (0, MZ.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [fZ.description && (0, MZ.jsx)("p", {
          className: "ShaderPackDescription",
          children: fZ.description
        }), (0, MZ.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== QZ || null !== yZ) && (0, MZ.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== QZ ? (0, MZ.jsxs)(MZ.Fragment, {
              children: [(0, MZ.jsx)(zZ.h, {
                playerSocialPreview: QZ,
                showLocation: !1,
                linkToProfile: !0
              }), null !== yZ && (0, MZ.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: yZ,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, MZ.jsx)("img", {
                  src: AZ,
                  alt: rZ.b
                })
              })]
            }) : (0, MZ.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: yZ,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [rZ.b, (0, MZ.jsx)("img", {
                src: AZ,
                alt: ""
              })]
            })
          }), eZ.z.filter((ZZ => fZ.features.includes(ZZ))).map((ZZ => (0, MZ.jsx)(KZ.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, eZ.G)(ZZ),
            children: GZ(eZ.I[ZZ])
          }, ZZ)))]
        }), sZ, (0, MZ.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, MZ.jsxs)("div", {
            children: [(0, MZ.jsx)("dt", {
              children: GZ("shaderPackListing:downloads")
            }), (0, MZ.jsx)("dd", {
              children: (0, NZ.M)(fZ.downloads)
            })]
          }), (0, MZ.jsx)(Gf, {
            label: GZ("shaderPackListing:updated"),
            time: fZ.listedUpdatedAt,
            now: pZ
          }), (0, MZ.jsx)(Gf, {
            label: GZ("shaderPackListing:created"),
            time: fZ.publishedAt,
            now: pZ
          }), null !== fZ.gpuCost && (0, MZ.jsxs)("div", {
            children: [(0, MZ.jsx)("dt", {
              children: GZ("shaderPackListing:lag")
            }), (0, MZ.jsx)("dd", {
              children: GZ("shaderPackListing:lagPercent", {
                percent: String((0, eZ.O)(fZ.gpuCost))
              })
            })]
          }), (0, MZ.jsxs)("div", {
            children: [(0, MZ.jsx)("dt", {
              children: GZ("shaderPackListing:size")
            }), (0, MZ.jsx)("dd", {
              children: GZ("shaderPackListing:sizeValue", {
                kilobytes: String((0, eZ.L)(fZ.sourceBytes))
              })
            })]
          }), (0, MZ.jsxs)("div", {
            children: [(0, MZ.jsx)("dt", {
              children: GZ("shaderPackListing:files")
            }), (0, MZ.jsx)("dd", {
              children: fZ.fileCount
            })]
          })]
        })]
      })
    }

    function Gf(ZZ) {
      let {
        label: fZ,
        time: QZ,
        now: aZ
      } = ZZ;
      const {
        t: sZ,
        selectedLanguage: GZ
      } = (0, bZ.J)(), pZ = new Date(QZ);
      let yZ = pZ.toLocaleDateString();
      if (aZ - QZ <= 30 * gZ.e) {
        const ZZ = (0, bZ.r)(GZ.code, "shaderPackListing:timeAgo");
        yZ = sZ("shaderPackListing:timeAgo", {
          time: (0, gZ.W)(ZZ, QZ, aZ)
        })
      }
      return (0, MZ.jsx)(uZ.h, {
        tooltipInner: pZ.toLocaleString(),
        children: (0, MZ.jsxs)("div", {
          children: [(0, MZ.jsx)("dt", {
            children: fZ
          }), (0, MZ.jsx)("dd", {
            children: yZ
          })]
        })
      })
    }
  },
  10958: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      h: () => IZ
    });
    var aZ = QZ(74);
    const sZ = "data-tab-swipe-ignore",
      GZ = {
        [sZ]: ""
      },
      pZ = 60,
      yZ = 2.5,
      rZ = 700,
      NZ = 24,
      gZ = `input, textarea, select, [contenteditable], [${sZ}]`;

    function IZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ, (0, aZ.useEffect)((() => {
        const QZ = ZZ.current;
        if (!fZ || null === QZ) return;
        let aZ = null;
        const GZ = ZZ => {
            aZ = null;
            const fZ = ZZ.touches[0];
            1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
              x: fZ.clientX,
              y: fZ.clientY,
              time: ZZ.timeStamp,
              target: ZZ.target
            })
          },
          IZ = ZZ => {
            const fZ = aZ;
            if (aZ = null, null === fZ || ZZ.touches.length > 0 || ZZ.timeStamp - fZ.time > rZ) return;
            const GZ = ZZ.changedTouches[0],
              NZ = GZ.clientX - fZ.x,
              gZ = GZ.clientY - fZ.y;
            Math.abs(NZ) >= pZ && Math.abs(NZ) >= yZ * Math.abs(gZ) && ! function(ZZ, fZ) {
              for (let QZ = ZZ; null !== QZ && QZ !== fZ; QZ = QZ.parentElement)
                if (QZ.scrollWidth > QZ.clientWidth + 1) {
                  const ZZ = getComputedStyle(QZ).overflowX;
                  if ("auto" === ZZ || "scroll" === ZZ) return !0
                } return !1
            }(fZ.target, QZ) && sZ.current(NZ < 0 ? 1 : -1)
          },
          CZ = () => {
            aZ = null
          };
        return QZ.addEventListener("touchstart", GZ, {
          passive: !0
        }), QZ.addEventListener("touchend", IZ, {
          passive: !0
        }), QZ.addEventListener("touchcancel", CZ, {
          passive: !0
        }), () => {
          QZ.removeEventListener("touchstart", GZ), QZ.removeEventListener("touchend", IZ), QZ.removeEventListener("touchcancel", CZ)
        }
      }), [ZZ, fZ])
    }
  },
  10918: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => pZ
    });
    var aZ = QZ(74);
    const sZ = new WeakMap,
      GZ = ZZ => {
        var fZ;
        const QZ = ZZ.closest("[data-pad-slider]");
        return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
      },
      pZ = (ZZ, fZ) => {
        const QZ = (0, aZ.useRef)(fZ);
        QZ.current = fZ, (0, aZ.useEffect)((() => {
          if (ZZ.current) return ((ZZ, fZ) => (sZ.set(ZZ, fZ), () => {
            sZ.get(ZZ) === fZ && sZ.delete(ZZ)
          }))(ZZ.current, {
            adjust: ZZ => {
              QZ.current.adjust(ZZ)
            },
            setFraction: ZZ => {
              QZ.current.setFraction(ZZ)
            },
            endDrag: () => {
              QZ.current.endDrag()
            }
          })
        }), [ZZ])
      }
  },
  10897: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => GZ
    });
    var aZ = QZ(34);
    const sZ = "shaderPack";
    async function GZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);