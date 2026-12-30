export const id = 146;
export const ids = [146, 150];
export const modules = {
  39525: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      c: () => Dw
    });
    var sw = xw(66),
      Kw = xw(1897),
      ow = xw(1567),
      vw = xw(2059),
      Ow = xw(7081),
      Ww = xw(8643),
      Sw = xw(1649),
      Cw = xw(1685),
      Hw = xw(1446);

    function bw(ww) {
      let {
        loading: dw,
        schematics: xw,
        onSchematicPicked: sw,
        selectedSchematicIdList: Kw = [],
        disableAutoExport: Ww
      } = ww;
      const {
        t: Sw
      } = (0, ow.I)();
      return (0, Hw.jsxs)("div", {
        className: "SchematicList",
        children: [dw && (0, Hw.jsx)(vw.b, {}), !dw && 0 === xw.length && (0, Hw.jsx)("div", {
          className: "NoSchematicsText",
          children: Sw("worldBuilder:noSavedSchematic")
        }), !dw && xw.map((ww => (0, Hw.jsx)(Ow.i, {
          source: {
            type: "schematic",
            schematic: ww
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            sw(ww)
          },
          isSelected: Kw.includes(ww.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ww.isAutoExported && Ww,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ww.schematicId)))]
      })
    }

    function mw(ww) {
      let {
        ownedSchematics: dw,
        currentWorldSchematicId: xw,
        onClose: Kw
      } = ww;
      const {
        t: vw
      } = (0, ow.I)(), [Ow, mw] = (0, sw.useState)(null);
      return (0, Hw.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ow && (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)(Cw.d, {
            role: "heading",
            "aria-level": 1,
            children: vw("worldBuilder:schematicList")
          }), (0, Hw.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, Hw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: vw("worldBuilder:clickSchematicForOptions")
            }), (0, Hw.jsx)(Sw.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Hw.jsx)(bw, {
                loading: !1,
                schematics: dw,
                onSchematicPicked: ww => {
                  mw(ww)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Ow && (0, Hw.jsx)(Ww.g, {
          schematic: Ow,
          inSourceWorld: Ow.schematicId === xw,
          onSchematicUpdate: ww => {
            mw(ww)
          },
          onClose: () => {
            mw(null), Kw()
          }
        })]
      })
    }

    function Dw(ww) {
      let {
        ownedSchematics: dw,
        currentWorldSchematicId: xw,
        onClose: sw
      } = ww;
      Kw.NotificationProvider.showCustomPopup({
        body: ww => (0, Hw.jsx)(mw, {
          ownedSchematics: dw,
          currentWorldSchematicId: xw,
          onClose: ww
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: sw,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8733: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(8704),
      Ow = xw(2059),
      Ww = xw(1567),
      Sw = xw(6709),
      Cw = xw(6876),
      Hw = xw(1943),
      bw = xw(6713),
      mw = xw(8739),
      Dw = xw(8755),
      Yw = xw(1446);

    function tw(ww) {
      let {
        folderName: dw,
        onTexturePackUpdated: Kw,
        disabled: tw = !1,
        maxFileSizeMb: Mw,
        packOwner: nw
      } = ww;
      const {
        t: Vw
      } = (0, Ww.I)(), [Iw, Nw] = (0, sw.useState)(!1), [Pw, yw] = (0, sw.useState)(null), [Ew, fw] = (0, sw.useState)([]), Jw = (0, sw.useRef)(null);
      async function pw(ww) {
        Nw(!0), fw([]), Jw.current = null;
        try {
          const {
            texturePackJson: dw,
            warnings: sw
          } = await (0, Sw.l)(ww);
          if ("customGame" === nw && (0, Cw.g)(dw)) return void yw(Vw(Cw.c));
          if (void 0 !== Mw) {
            const ww = JSON.stringify(dw).length / 1048576;
            if (ww > Mw) return void yw(Vw("customTexturePack:packTooBig", {
              size: ww.toFixed(1),
              max: Mw
            }))
          }
          yw(null);
          const ow = sw.map((ww => {
            let {
              translationKey: dw,
              params: xw
            } = ww;
            return (0, mw.i)(Vw, dw, xw)
          }));
          fw(ow), Kw(dw), Jw.current = dw,
            function(ww, dw) {
              const sw = ww.modelOverrides;
              sw && xw.e(301).then((() => xw(40151))).then((xw => {
                let {
                  packDisplayName: Kw,
                  refusedPackModels: ow,
                  packModelSummary: vw
                } = xw;
                const Ow = Kw(ww.metaData),
                  Ww = vw(Ow, ow(Ow, sw, !1));
                Ww && dw(Ww)
              })).catch((ww => {
                console.error("Checking the texture pack's models failed:", ww)
              }))
            }(dw, (ww => {
              Jw.current === dw && fw([...ow, ww])
            }))
        } catch (dw) {
          if (dw instanceof bw.d) {
            const ww = "customTexturePack:invalidPack" !== dw.translationKey || (0, Dw.g)() ? dw.translationKey : "customTexturePack:invalidPackZip";
            yw((0, mw.i)(Vw, ww, dw.params))
          } else console.error("Couldn't read the texture pack", dw), yw(Vw("customTexturePack:errorTitle"))
        } finally {
          Nw(!1)
        }
      }
      const {
        getRootProps: Tw,
        getInputProps: Uw,
        isDragActive: iw,
        open: aw
      } = (0, vw.c)({
        onDrop: pw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: tw
      });
      return (0, Yw.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Yw.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Vw("settingsMenu:customTextureWarning"), ".", (0, Yw.jsx)("br", {}), Vw("settingsMenu:viewDocumentation"), ":", " ", (0, Yw.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Pw && (0, Yw.jsxs)("div", {
          className: "CustomTextureError",
          children: [Vw("general:error"), ": ", Pw]
        }), Ew.length > 0 && (0, Yw.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Yw.jsx)("div", {
            children: Vw("customTexturePack:loadedWithSkips")
          }), Ew.map((ww => (0, Yw.jsx)("div", {
            children: ww
          }, ww)))]
        }), (0, Yw.jsxs)("div", {
          ...Tw({
            className: ow()("CustomTextureFolderUpload", {
              ActiveDrag: iw,
              Disabled: tw
            })
          }),
          children: [(0, Yw.jsx)("input", {
            ...Uw({
              webkitdirectory: "true"
            })
          }), Iw && (0, Yw.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Yw.jsx)(Ow.b, {})
          }), !Iw && !iw && dw && (0, Yw.jsxs)(Yw.Fragment, {
            children: [(0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Yw.jsx)(Hw.b, {
                name: "folder-image"
              })
            }), (0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: dw
            })]
          }), !Iw && (iw || !dw) && (0, Yw.jsxs)(Yw.Fragment, {
            children: [(0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Yw.jsx)(Hw.b, {
                name: "up-from-bracket"
              })
            }), (0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Vw((0, Dw.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Iw && (0, Yw.jsx)(Dw.d, {
            disabled: tw,
            openFolderPicker: aw,
            onFiles: ww => {
              pw(ww)
            }
          })]
        })]
      })
    }
  },
  8755: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Sw
    });
    var sw = xw(66),
      Kw = xw(2053),
      ow = xw(1567),
      vw = xw(106),
      Ow = xw(6629),
      Ww = xw(1446);

    function Sw() {
      return !(0, vw.isMobile)()
    }

    function Cw(ww) {
      let {
        disabled: dw,
        openFolderPicker: xw,
        onFiles: vw
      } = ww;
      const {
        t: Cw
      } = (0, ow.I)(), Hw = (0, sw.useRef)(null);
      return (0, Ww.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ww.jsx)("input", {
          ref: Hw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const dw = Array.from(ww.target.files);
            ww.target.value = "", vw(dw)
          }
        }), Sw() && (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: xw,
          children: Cw("general:chooseFolder")
        }), (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: () => {
            (0, Ow.g)(Hw.current)
          },
          children: Cw("general:chooseZip")
        })]
      })
    }
  },
  8729: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      h: () => tw
    });
    var sw = xw(6709),
      Kw = xw(3246),
      ow = xw(66),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(1649),
      Sw = xw(2059),
      Cw = xw(6703),
      Hw = xw(1897),
      bw = xw(8733),
      mw = xw(8761),
      Dw = xw(1446);

    function Yw() {
      var ww;
      const [, dw] = (0, ow.useReducer)((ww => ww + 1), 0);

      function xw(ww) {
        Cw.b.setFromJson(ww, "player");
        const xw = Cw.b.saveTexturePack(),
          sw = Cw.b.toJson();
        xw.then((ww => {
          ww && (0, mw.d)(sw)
        })), dw()
      }
      async function vw(ww) {
        if (Cw.b.getId() !== ww.metaData.id) {
          if (Cw.b.getId() === Kw.r.CUSTOM && Cw.b.getFromFolderName()) {
            const ww = Hw.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ww.getResult()) return
          }
          xw(ww)
        }
      }
      const Ow = sw.e,
        Ww = [Ow, ...Object.values(Kw.r).filter((ww => ww !== Ow))];
      return (0, Dw.jsx)(Dw.Fragment, {
        children: (0, Dw.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Dw.jsx)("div", {
            className: "TexturePackList",
            children: Ww.map((ww => (0, Dw.jsx)(tw, {
              id: ww,
              isSelected: ww === Cw.b.getId(),
              setSelected: vw
            }, ww)))
          }), Cw.b.getId() === Kw.r.CUSTOM && (0, Dw.jsx)(bw.e, {
            folderName: null !== (ww = Cw.b.getFromFolderName()) && void 0 !== ww ? ww : null,
            onTexturePackUpdated: function(ww) {
              xw(ww)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function tw(ww) {
      let {
        id: dw,
        isSelected: xw,
        setSelected: vw,
        disabled: Cw = !1
      } = ww;
      const [Hw, bw] = (0, ow.useState)(!0), [mw, Yw] = (0, ow.useState)(""), [tw, Mw] = (0, ow.useState)(""), [nw, Vw] = (0, ow.useState)(""), Iw = (0, ow.useRef)({});
      return (0, ow.useEffect)((() => {
        (0, sw.k)(dw).then((ww => {
          var dw;
          ww && (Iw.current = ww, bw(!1), Yw(Iw.current.metaData.name), Mw(Iw.current.metaData.author), Vw(null !== (dw = Iw.current.metaData.previewImage) && void 0 !== dw ? dw : ""))
        })).catch((ww => {
          console.warn(`Failed to fetch texture pack ${dw}`, ww)
        }))
      }), [dw]), (0, Dw.jsxs)(Ww.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Cw || void 0,
        className: Ow()("TexturePack", {
          Selected: xw,
          Custom: dw === Kw.r.CUSTOM,
          Disabled: Cw
        }),
        onClick: () => {
          Hw || Cw || vw(Iw.current)
        },
        children: [(0, Dw.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: nw ? `url(${nw})` : void 0
          }
        }), Hw && (0, Dw.jsx)("div", {
          className: "TexturePackName",
          children: (0, Dw.jsx)(Sw.b, {})
        }), !Hw && mw && (0, Dw.jsx)("div", {
          className: "TexturePackName",
          children: mw
        }), !Hw && tw && (0, Dw.jsx)("div", {
          className: "TexturePackAuthor",
          children: tw
        })]
      })
    }
  },
  8739: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      e: () => vw,
      i: () => ow
    });
    var sw = xw(8742);
    const Kw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function ow(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const sw = {};
      for (const Kw in xw) sw[Kw] = `\0${Kw}\0`;
      return ww(dw, sw).replace(/\0(\w+)\0/g, ((ww, dw) => xw[dw]))
    }

    function vw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function Ow(ww) {
      const dw = new Map(ww.map((ww => [Ww(ww).join("."), ww])));
      if (0 === dw.size) return [];
      const xw = Cw([...dw.values()]);
      return 0 === xw[0].length ? [] : xw
    }

    function Ww(ww) {
      return Kw.map((dw => dw(ww)))
    }
    const Sw = Kw.map((ww => new Set(sw.i.map(ww)).size));

    function Cw(ww) {
      const dw = Kw.map((dw => new Set(ww.map(dw)))),
        xw = dw.reduce(((ww, dw) => ww * dw.size), 1),
        sw = dw.every(((ww, dw) => 1 === ww.size || ww.size === Sw[dw]));
      if (xw === ww.length && sw) return [Kw.filter(((ww, xw) => 1 === dw[xw].size)).map((dw => dw(ww[0])))];
      let ow = null;
      for (let vw = 0; vw < Kw.length; vw++) {
        if (1 === dw[vw].size) continue;
        const xw = Hw(ww, Kw[vw]).flatMap(Cw);
        (null === ow || xw.length < ow.length) && (ow = xw)
      }
      return ow
    }

    function Hw(ww, dw) {
      const xw = new Map;
      for (const Kw of ww) {
        var sw;
        const ww = dw(Kw);
        xw.set(ww, [...null !== (sw = xw.get(ww)) && void 0 !== sw ? sw : [], Kw])
      }
      return [...xw.values()]
    }
  },
  55534: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      runClientGameMessage: () => lw
    });
    var sw = xw(4209),
      Kw = xw(156),
      ow = xw(4242),
      vw = xw(1847),
      Ow = xw(39525),
      Ww = xw(8704),
      Sw = xw(1412),
      Cw = xw.n(Sw),
      Hw = xw(66),
      bw = xw(1897),
      mw = xw(2053),
      Dw = xw(161),
      Yw = xw(1567),
      tw = xw(1943),
      Mw = xw(1649),
      nw = xw(1685),
      Vw = xw(1446);

    function Iw(ww) {
      let {
        onFilePicked: dw
      } = ww;
      const {
        t: xw
      } = (0, Yw.I)(), [sw, Kw] = (0, Hw.useState)(null), {
        getRootProps: ow,
        getInputProps: vw,
        isDragActive: Ow
      } = (0, Ww.c)({
        onDrop: ww => {
          ww.length > 0 && Kw(ww[0])
        },
        useFsAccessApi: !1
      }), Sw = sw && sw.size > 1024 * Dw.Ac;
      return (0, Vw.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Vw.jsxs)("div", {
          ...ow({
            className: Cw()("SchematicUpload", {
              ActiveDrag: Ow
            })
          }),
          children: [(0, Vw.jsx)("input", {
            ...vw({
              accept: ".bloxdschem"
            })
          }), !Ow && sw ? (0, Vw.jsxs)(Vw.Fragment, {
            children: [(0, Vw.jsx)("div", {
              className: Cw()("SchematicUploadIcon", "Active", {
                TooBig: Sw
              }),
              children: (0, Vw.jsx)(tw.b, {
                name: "file-lines"
              })
            }), (0, Vw.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: sw.name
            })]
          }) : (0, Vw.jsxs)(Vw.Fragment, {
            children: [(0, Vw.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Vw.jsx)(tw.b, {
                name: "up-from-bracket"
              })
            }), (0, Vw.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: xw("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Vw.jsx)(mw.m, {
          disabled: Sw || !sw,
          className: "SchematicUploadButton",
          onClick: () => {
            !Sw && sw && dw(sw)
          },
          children: Sw ? xw("worldBuilder:fileTooBig", {
            maxSizeKb: Dw.Ac
          }) : xw("worldBuilder:upload")
        })]
      })
    }

    function Nw(ww) {
      let {
        ownedSchematics: dw,
        onClose: xw,
        onChosenPreset: sw,
        onChosenFile: Kw
      } = ww;
      const {
        t: ow
      } = (0, Yw.I)();
      return (0, Vw.jsxs)(Vw.Fragment, {
        children: [(0, Vw.jsx)(nw.d, {
          role: "heading",
          "aria-level": 1,
          children: ow("worldBuilder:loadSchematic")
        }), (0, Vw.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, Vw.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: ow("worldBuilder:chooseOneOfYourSchematics")
          }), (0, Vw.jsx)(Mw.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, Vw.jsx)(Ow.b, {
              schematics: dw,
              onSchematicPicked: ww => {
                sw(ww.schematicId), xw()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, Vw.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: ow("worldBuilder:uploadNewSchematic")
          }), (0, Vw.jsx)(Iw, {
            onFilePicked: async ww => {
              try {
                await Kw(ww)
              } catch (dw) {
                console.warn("Schematic upload failed", dw)
              } finally {
                xw()
              }
            }
          })]
        })]
      })
    }
    var Pw = xw(8643),
      yw = xw(2456),
      Ew = xw(7419),
      fw = xw(801);

    function Jw(ww) {
      var dw;
      let {
        ownedSchematics: xw,
        onClose: sw,
        onChosenEdit: Kw,
        onChosenNew: ow,
        onChosenDownload: vw
      } = ww;
      const {
        t: Ww
      } = (0, Yw.I)(), [Sw, Cw] = (0, Hw.useState)("choose"), [bw, Dw] = (0, Hw.useState)(null), [tw, Iw] = (0, Hw.useState)(null);
      return (0, Vw.jsxs)(Vw.Fragment, {
        children: [(0, Vw.jsx)(nw.d, {
          role: "heading",
          "aria-level": 1,
          children: Ww("worldBuilder:saveSchematic")
        }), (0, Vw.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Sw && (0, Vw.jsxs)(Vw.Fragment, {
            children: [(0, Vw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Ww("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, Vw.jsx)(Mw.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Vw.jsx)(Ow.b, {
                schematics: xw,
                onSchematicPicked: ww => {
                  Dw(ww.schematicId), Iw("existing"), Cw("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, Vw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Ww("general:otherOptions")
            }), (0, Vw.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, Vw.jsx)(mw.m, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Iw("new"), Cw("save")
                },
                children: Ww("worldBuilder:saveAsNewSchematic")
              }), (0, Vw.jsx)(mw.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Iw("file"), Cw("save")
                },
                children: Ww("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Sw && (0, Vw.jsx)(pw, {
            type: tw,
            ownedSchematics: xw,
            onSubmit: (ww, dw, xw) => {
              "file" === tw ? vw(dw, ww) : "new" === tw ? ow(dw, xw, ww) : Kw(bw, dw, xw, ww), sw()
            },
            onBack: () => {
              Cw("choose")
            },
            prepopName: "existing" === tw ? null === (dw = xw.find((ww => ww.schematicId === bw))) || void 0 === dw ? void 0 : dw.name : null
          })]
        })]
      })
    }

    function pw(ww) {
      let {
        type: dw,
        prepopName: xw,
        ownedSchematics: sw,
        onSubmit: Kw,
        onBack: ow
      } = ww;
      const {
        t: vw
      } = (0, Yw.I)(), [Ow, Ww] = (0, Hw.useState)(""), [Sw, bw] = (0, Hw.useState)(""), [Dw, tw] = (0, Hw.useState)(null), [Mw, nw] = (0, Hw.useState)(!0), Iw = ww => {
        var Kw;
        ww = null !== (Kw = ww) && void 0 !== Kw ? Kw : Ow;
        const ow = (0, fw.jb)(ww, "new" === dw || "existing" === dw && ww !== xw);
        return ow ? (tw(vw(ow.translationKey, ow.params)), !1) : "new" === dw && sw.find((dw => dw.name === ww)) ? (tw(vw("worldBuilder:schematicAlreadyExists")), !1) : (tw(null), !0)
      };
      return (0, Vw.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Vw.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: vw("general:name")
        }), (0, Vw.jsx)(yw.b, {
          className: Cw()("SaveSchematicName", {
            Error: Dw
          }),
          forcedText: xw,
          onValueChange: ww => {
            Ww(ww), Iw(ww)
          },
          placeholderText: vw("worldBuilder:schematicNamePlaceholder"),
          maxLength: fw.fb
        }), (0, Vw.jsx)("h2", {
          className: Cw()("SaveSchematicError", {
            Hidden: !Dw
          }),
          children: Dw
        }), (0, Vw.jsx)("h2", {
          className: Cw()("SchematicPopupSubtitle", {
            Hidden: "file" === dw
          }),
          children: vw("general:description")
        }), (0, Vw.jsx)(yw.b, {
          className: Cw()("SaveSchematicDescription", {
            Hidden: "file" === dw
          }),
          onValueChange: bw,
          placeholderText: vw("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: fw.bb,
          useTextarea: !0
        }), (0, Vw.jsxs)("div", {
          className: Cw()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === dw
          }),
          children: [(0, Vw.jsx)(Ew.e, {
            checked: Mw,
            onChange: ww => {
              nw(ww.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Vw.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: vw("existing" === dw ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === dw && (0, Vw.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: vw("worldBuilder:lobbyCodeWarning")
        }), (0, Vw.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Vw.jsx)(mw.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              Iw() && Kw(Mw, Ow, Sw)
            },
            children: vw("file" === dw ? "general:download" : "general:save")
          }), (0, Vw.jsx)(mw.P, {
            className: "SaveSchematicButton",
            onClick: ow,
            children: vw("general:cancel")
          })]
        })]
      })
    }
    var Tw = xw(2100),
      Uw = xw(1619),
      iw = xw(1481);
    async function aw(ww) {
      var dw;
      let xw;
      try {
        const dw = await iw.userContextManager.getCurrentUserContext();
        xw = await Tw.d.makeSocialApiRequest("/social/get-custom-game-live-counts", dw, {
          schematicId: ww
        })
      } catch (ow) {
        return console.warn("Couldn't count a custom game's players before saving over it", ow), !0
      }
      if (!((null === (dw = xw) || void 0 === dw ? void 0 : dw.players) >= 1)) return !0;
      const sw = function(ww) {
          let {
            lobbies: dw,
            players: xw
          } = ww;
          return dw > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : xw > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(xw),
        Kw = (0, Yw.t)(Uw.f.get().getCurrentLanguageCode(), sw);
      return !0 === await bw.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: sw,
        textOpts: {
          title: {
            lobbies: xw.lobbies.toLocaleString(Kw),
            players: xw.players.toLocaleString(Kw)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var Aw = xw(2826),
      jw = xw(1584),
      hw = xw(2579),
      qw = xw(42994);
    let uw = null;

    function rw(ww) {
      Aw.gameBridge.send("sendChatMessage", {
        yO: `//export ${ww}`,
        channelName: null
      })
    }

    function lw(ww, dw) {
      if ("devDownloadJson" !== ww) ! function(ww, dw) {
        const xw = jw.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, vw.e)().websocketUrl);
        let Ww = !1;
        const Sw = async (ww, dw) => {
          if (Ww) return;
          Ww = !0;
          const {
            gameNameWithVariation: sw,
            lobbyName: Kw
          } = (0, vw.e)(), Ow = {
            gameNameWithVariation: sw,
            lobbyName: Kw
          };
          return await (0, iw.postJsonWithMetricsCookiesAndJsonResponse)(`${xw}/schematic/${ww}`, ow.m[ww].toBuffer({
            ...Ow,
            ...dw
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ww) {
          let ww = !1;
          ! function(ww) {
            let {
              ownedSchematics: dw,
              onChosenDownload: xw,
              onChosenEdit: sw,
              onChosenNew: Kw,
              onClose: ow
            } = ww;
            bw.NotificationProvider.showCustomPopup({
              body: ww => (0, Vw.jsx)(Jw, {
                ownedSchematics: dw,
                onChosenDownload: xw,
                onChosenEdit: sw,
                onChosenNew: Kw,
                onClose: ww
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: ow,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: dw,
            onChosenDownload: (ww, dw) => {
              Sw("download-schematic", {
                name: ww,
                includeLobbyCode: dw
              }).then((dw => {
                let {
                  buffer: {
                    data: xw
                  }
                } = dw;
                const Kw = sw.nb.from(xw);
                (0, hw.downloadBlob)(new Blob([Kw], {
                  type: "application/octet-stream"
                }), `${ww}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (ww) return;
              Sw("cancel", {})
            },
            onChosenEdit: (dw, xw, sw, Kw) => {
              const ow = {
                schematicId: dw,
                name: xw,
                description: sw,
                includeLobbyCode: Kw
              };
              ww = !0, aw(dw).then((ww => {
                if (ww) Sw("save-to-profile", ow);
                else {
                  Sw("cancel", {})
                }
              }))
            },
            onChosenNew: (ww, dw, xw) => {
              Sw("save-to-profile", {
                schematicId: null,
                name: ww,
                description: dw,
                includeLobbyCode: xw
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === ww) ! function(ww) {
          let {
            ownedSchematics: dw,
            onChosenFile: xw,
            onChosenPreset: sw,
            onClose: Kw
          } = ww;
          bw.NotificationProvider.showCustomPopup({
            body: ww => (0, Vw.jsx)(Nw, {
              ownedSchematics: dw,
              onChosenFile: xw,
              onChosenPreset: sw,
              onClose: ww
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Kw,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: dw,
          onChosenFile: async ww => {
            const dw = sw.nb.from(await ww.arrayBuffer()),
              {
                gameNameWithVariation: Kw,
                lobbyName: Ow
              } = (0, vw.e)();
            await (0, iw.postBinaryWithMetricsCookiesAndCustomResponse)(`${xw}/schematic/upload-schematic`, ow.m["upload-schematic"].toBuffer({
              gameNameWithVariation: Kw,
              lobbyName: Ow,
              schematic: dw
            }), {
              retries: 1
            }, iw.HttpPayloadType.json)
          },
          onChosenPreset: ww => {
            Sw("load-from-profile", {
              schematicId: ww
            })
          },
          onClose: () => {
            Sw("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ww)(0, Ow.c)({
          ownedSchematics: Array.isArray(dw) ? dw : dw.schematics,
          currentWorldSchematicId: Array.isArray(dw) ? null : dw.currentWorldSchematicId,
          onClose: () => {
            Sw("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ww) {
          var Cw;
          const ww = null !== (Cw = dw.schematic) && void 0 !== Cw ? Cw : dw;
          (0, Pw.h)({
            schematic: ww,
            inSourceWorld: ww.schematicId === dw.currentWorldSchematicId,
            presetGameCategory: (0, qw.j)(),
            onClose: () => {
              Sw("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === ww) {
          var Hw;
          if (!Array.isArray(dw) || "string" !== typeof dw[0] || "string" !== typeof dw[1]) return;
          const [ww, xw] = dw;
          if ((null === (Hw = uw) || void 0 === Hw ? void 0 : Hw.token) === xw) return void(null !== uw.answer && rw(uw.answer));
          const sw = {
            token: xw,
            answer: null
          };
          uw = sw, aw(ww).then((ww => {
            sw.answer = `${ww?Kw.q:Kw.p}${xw}`, rw(sw.answer)
          }))
        } else console.error(`Unknown plugin message type ${ww}`)
      }(ww, dw);
      else {
        const ww = JSON.stringify(dw.data, null, 2);
        (0, hw.downloadBlob)(new Blob([ww], {
          type: "application/json"
        }), dw.filename)
      }
    }
  },
  8763: (ww, dw, xw) => {
    function sw(ww, dw) {
      return vw(ww, dw)
    }

    function Kw(ww, dw) {
      return vw(ow(ww), ow(dw))
    }

    function ow(ww) {
      var dw, xw, sw, Kw, ow;
      return {
        textureOverrides: null !== (dw = ww.textureOverrides) && void 0 !== dw ? dw : {},
        modelOverrides: null !== (xw = ww.modelOverrides) && void 0 !== xw ? xw : {},
        skyBoxes: null !== (sw = ww.skyBoxes) && void 0 !== sw ? sw : {},
        customCss: null !== (Kw = ww.customCss) && void 0 !== Kw ? Kw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ow = ww.animations) && void 0 !== ow ? ow : {}
      }
    }

    function vw(ww, dw) {
      if (ww === dw) return !0;
      if ("object" !== typeof ww || "object" !== typeof dw || null === ww || null === dw || Array.isArray(ww) !== Array.isArray(dw)) return !1;
      const xw = ww,
        sw = dw,
        Kw = Object.keys(xw);
      return Kw.length === Object.keys(sw).length && Kw.every((ww => Object.prototype.hasOwnProperty.call(sw, ww) && vw(xw[ww], sw[ww])))
    }
    xw.d(dw, {
      d: () => Kw,
      e: () => sw
    })
  },
  8761: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      f: () => Ow
    });
    var sw = xw(3246),
      Kw = xw(8763);
    let ow = null;

    function vw(ww) {
      ow = {
        pack: ww.metaData.id === sw.c ? null : ww
      }
    }

    function Ow(ww) {
      return !(null === ow || !(0, Kw.e)(ow.pack, ww)) && (ow = null, !0)
    }
  },
  8669: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => ow,
      E: () => Ow,
      H: () => Sw,
      b: () => vw,
      f: () => Kw,
      j: () => Hw,
      l: () => bw,
      m: () => tw,
      q: () => Ww,
      r: () => sw,
      t: () => mw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = ["public", "unlisted", "private"],
      Kw = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      ow = 20,
      vw = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Ow = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ww = ["default", "customSchematic"],
      Sw = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Cw = ["survival", "peaceful", "creative"],
      Hw = ["default", "flat", "twoDimensions", "skyGrid"],
      bw = ["dayNight", "fallDamage", "survivalGuns"],
      mw = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Dw(ww) {
      return Cw.includes(ww)
    }

    function Yw(ww) {
      return Hw.includes(ww)
    }
    const tw = ["global", "perLobby", "none"]
  },
  8716: (ww, dw, xw) => {
    var sw = xw(8718);

    function Kw() {}

    function ow() {}
    ow.resetWarningCache = Kw, ww.exports = function() {
      function ww(ww, dw, xw, Kw, ow, vw) {
        if (vw !== sw) {
          var Ow = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ow.name = "Invariant Violation", Ow
        }
      }

      function dw() {
        return ww
      }
      ww.isRequired = ww;
      var xw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: dw,
        element: ww,
        elementType: ww,
        instanceOf: dw,
        node: ww,
        objectOf: dw,
        oneOf: dw,
        oneOfType: dw,
        shape: dw,
        exact: dw,
        checkPropTypes: ow,
        resetWarningCache: Kw
      };
      return xw.PropTypes = xw, xw
    }
  },
  8708: (ww, dw, xw) => {
    ww.exports = xw(8716)()
  },
  8718: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);