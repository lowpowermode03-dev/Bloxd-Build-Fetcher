export const id = 147;
export const ids = [147, 151];
export const modules = {
  8720: (mm, xm, Qm) => {
    var am = Qm(8728);

    function Xm() {}

    function Om() {}
    Om.resetWarningCache = Xm, mm.exports = function() {
      function mm(mm, xm, Qm, Xm, Om, nm) {
        if (nm !== am) {
          var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gm.name = "Invariant Violation", gm
        }
      }

      function xm() {
        return mm
      }
      mm.isRequired = mm;
      var Qm = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: xm,
        element: mm,
        elementType: mm,
        instanceOf: xm,
        node: mm,
        objectOf: xm,
        oneOf: xm,
        oneOfType: xm,
        shape: xm,
        exact: xm,
        checkPropTypes: Om,
        resetWarningCache: Xm
      };
      return Qm.PropTypes = Qm, Qm
    }
  },
  8714: (mm, xm, Qm) => {
    mm.exports = Qm(8720)()
  },
  8728: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39372: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      i: () => bm
    });
    var am = Qm(54),
      Xm = Qm(1805),
      Om = Qm(1469),
      nm = Qm(1949),
      gm = Qm(7145),
      Ym = Qm(8655),
      cm = Qm(1523),
      Km = Qm(1577),
      ym = Qm(1375);

    function em(mm) {
      let {
        loading: xm,
        schematics: Qm,
        onSchematicPicked: am,
        selectedSchematicIdList: Xm = [],
        disableAutoExport: Ym
      } = mm;
      const {
        t: cm
      } = (0, Om.A)();
      return (0, ym.jsxs)("div", {
        className: "SchematicList",
        children: [xm && (0, ym.jsx)(nm.c, {}), !xm && 0 === Qm.length && (0, ym.jsx)("div", {
          className: "NoSchematicsText",
          children: cm("worldBuilder:noSavedSchematic")
        }), !xm && Qm.map((mm => (0, ym.jsx)(gm.f, {
          source: {
            type: "schematic",
            schematic: mm
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            am(mm)
          },
          isSelected: Xm.includes(mm.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: mm.isAutoExported && Ym,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, mm.schematicId)))]
      })
    }

    function Fm(mm) {
      let {
        ownedSchematics: xm,
        currentWorldSchematicId: Qm,
        onClose: Xm
      } = mm;
      const {
        t: nm
      } = (0, Om.A)(), [gm, Fm] = (0, am.useState)(null);
      return (0, ym.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gm && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(Km.c, {
            role: "heading",
            "aria-level": 1,
            children: nm("worldBuilder:schematicList")
          }), (0, ym.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, ym.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nm("worldBuilder:clickSchematicForOptions")
            }), (0, ym.jsx)(cm.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, ym.jsx)(em, {
                loading: !1,
                schematics: xm,
                onSchematicPicked: mm => {
                  Fm(mm)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== gm && (0, ym.jsx)(Ym.g, {
          schematic: gm,
          inSourceWorld: gm.schematicId === Qm,
          onSchematicUpdate: mm => {
            Fm(mm)
          },
          onClose: () => {
            Fm(null), Xm()
          }
        })]
      })
    }

    function bm(mm) {
      let {
        ownedSchematics: xm,
        currentWorldSchematicId: Qm,
        onClose: am
      } = mm;
      Xm.NotificationProvider.showCustomPopup({
        body: mm => (0, ym.jsx)(Fm, {
          ownedSchematics: xm,
          currentWorldSchematicId: Qm,
          onClose: mm
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: am,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8632: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1949),
      gm = Qm(6055),
      Ym = Qm(822),
      cm = Qm(6025),
      Km = Qm(7164),
      ym = Qm(1375);

    function em(mm) {
      let {
        game: xm,
        defer: Qm = !1
      } = mm;
      const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
        em = (0, cm.f)(xm, am),
        Fm = (0, gm.c)(em, {
          defer: Qm
        }),
        bm = void 0 !== Fm.blurhash;
      return (0, ym.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
          loaderType: "Secondary"
        }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
          className: Xm()("SchematicImage", Km.j, {
            SchematicImageFadeIn: Fm.fadeIn && !bm
          }),
          style: (0, Km.g)(Fm),
          children: (0, ym.jsx)(Km.c, {
            image: Fm
          })
        }), Fm.failed && (0, ym.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ym.jsx)(Om.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8744: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(8710),
      gm = Qm(1949),
      Ym = Qm(1469),
      cm = Qm(6807),
      Km = Qm(6967),
      ym = Qm(1835),
      em = Qm(6811),
      Fm = Qm(8750),
      bm = Qm(8767),
      Vm = Qm(1375);

    function Dm(mm) {
      let {
        folderName: xm,
        onTexturePackUpdated: Xm,
        disabled: Dm = !1,
        maxFileSizeMb: um,
        packOwner: Pm
      } = mm;
      const {
        t: tm
      } = (0, Ym.A)(), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)([]), Tm = (0, am.useRef)(null);
      async function rm(mm) {
        Am(!0), Sm([]), Tm.current = null;
        try {
          const {
            texturePackJson: xm,
            warnings: am
          } = await (0, cm.o)(mm);
          if ("customGame" === Pm && (0, Km.l)(xm)) return void km(tm(Km.c));
          if (void 0 !== um) {
            const mm = JSON.stringify(xm).length / 1048576;
            if (mm > um) return void km(tm("customTexturePack:packTooBig", {
              size: mm.toFixed(1),
              max: um
            }))
          }
          km(null);
          const Om = am.map((mm => {
            let {
              translationKey: xm,
              params: Qm
            } = mm;
            return (0, Fm.i)(tm, xm, Qm)
          }));
          Sm(Om), Xm(xm), Tm.current = xm,
            function(mm, xm) {
              const am = mm.modelOverrides;
              am && Qm.e(303).then((() => Qm(39997))).then((Qm => {
                let {
                  packDisplayName: Xm,
                  refusedPackModels: Om,
                  packModelSummary: nm
                } = Qm;
                const gm = Xm(mm.metaData),
                  Ym = nm(gm, Om(gm, am, !1));
                Ym && xm(Ym)
              })).catch((mm => {
                console.error("Checking the texture pack's models failed:", mm)
              }))
            }(xm, (mm => {
              Tm.current === xm && Sm([...Om, mm])
            }))
        } catch (xm) {
          if (xm instanceof em.c) {
            const mm = "customTexturePack:invalidPack" !== xm.translationKey || (0, bm.f)() ? xm.translationKey : "customTexturePack:invalidPackZip";
            km((0, Fm.i)(tm, mm, xm.params))
          } else console.error("Couldn't read the texture pack", xm), km(tm("customTexturePack:errorTitle"))
        } finally {
          Am(!1)
        }
      }
      const {
        getRootProps: dm,
        getInputProps: sm,
        isDragActive: Gm,
        open: fm
      } = (0, nm.c)({
        onDrop: rm,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Dm
      });
      return (0, Vm.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Vm.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [tm("settingsMenu:customTextureWarning"), ".", (0, Vm.jsx)("br", {}), tm("settingsMenu:viewDocumentation"), ":", " ", (0, Vm.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Zm && (0, Vm.jsxs)("div", {
          className: "CustomTextureError",
          children: [tm("general:error"), ": ", Zm]
        }), om.length > 0 && (0, Vm.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Vm.jsx)("div", {
            children: tm("customTexturePack:loadedWithSkips")
          }), om.map((mm => (0, Vm.jsx)("div", {
            children: mm
          }, mm)))]
        }), (0, Vm.jsxs)("div", {
          ...dm({
            className: Om()("CustomTextureFolderUpload", {
              ActiveDrag: Gm,
              Disabled: Dm
            })
          }),
          children: [(0, Vm.jsx)("input", {
            ...sm({
              webkitdirectory: "true"
            })
          }), Jm && (0, Vm.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Vm.jsx)(gm.c, {})
          }), !Jm && !Gm && xm && (0, Vm.jsxs)(Vm.Fragment, {
            children: [(0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Vm.jsx)(ym.d, {
                name: "folder-image"
              })
            }), (0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: xm
            })]
          }), !Jm && (Gm || !xm) && (0, Vm.jsxs)(Vm.Fragment, {
            children: [(0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Vm.jsx)(ym.d, {
                name: "up-from-bracket"
              })
            }), (0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: tm((0, bm.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Jm && (0, Vm.jsx)(bm.c, {
            disabled: Dm,
            openFolderPicker: fm,
            onFiles: mm => {
              rm(mm)
            }
          })]
        })]
      })
    }
  },
  8767: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1934),
      Om = Qm(1469),
      nm = Qm(89),
      gm = Qm(6744),
      Ym = Qm(1375);

    function cm() {
      return !(0, nm.isMobile)()
    }

    function Km(mm) {
      let {
        disabled: xm,
        openFolderPicker: Qm,
        onFiles: nm
      } = mm;
      const {
        t: Km
      } = (0, Om.A)(), ym = (0, am.useRef)(null);
      return (0, Ym.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ym.jsx)("input", {
          ref: ym,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const xm = Array.from(mm.target.files);
            mm.target.value = "", nm(xm)
          }
        }), cm() && (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: Qm,
          children: Km("general:chooseFolder")
        }), (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: () => {
            (0, gm.i)(ym.current)
          },
          children: Km("general:chooseZip")
        })]
      })
    }
  },
  8736: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      f: () => Dm
    });
    var am = Qm(6807),
      Xm = Qm(3154),
      Om = Qm(54),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(1523),
      cm = Qm(1949),
      Km = Qm(6803),
      ym = Qm(1805),
      em = Qm(8744),
      Fm = Qm(8774),
      bm = Qm(1375);

    function Vm() {
      var mm;
      const [, xm] = (0, Om.useReducer)((mm => mm + 1), 0);

      function Qm(mm) {
        Km.b.setFromJson(mm, "player");
        const Qm = Km.b.saveTexturePack(),
          am = Km.b.toJson();
        Qm.then((mm => {
          mm && (0, Fm.b)(am)
        })), xm()
      }
      async function nm(mm) {
        if (Km.b.getId() !== mm.metaData.id) {
          if (Km.b.getId() === Xm.r.CUSTOM && Km.b.getFromFolderName()) {
            const mm = ym.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await mm.getResult()) return
          }
          Qm(mm)
        }
      }
      const gm = am.e,
        Ym = [gm, ...Object.values(Xm.r).filter((mm => mm !== gm))];
      return (0, bm.jsx)(bm.Fragment, {
        children: (0, bm.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, bm.jsx)("div", {
            className: "TexturePackList",
            children: Ym.map((mm => (0, bm.jsx)(Dm, {
              id: mm,
              isSelected: mm === Km.b.getId(),
              setSelected: nm
            }, mm)))
          }), Km.b.getId() === Xm.r.CUSTOM && (0, bm.jsx)(em.c, {
            folderName: null !== (mm = Km.b.getFromFolderName()) && void 0 !== mm ? mm : null,
            onTexturePackUpdated: function(mm) {
              Qm(mm)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Dm(mm) {
      let {
        id: xm,
        isSelected: Qm,
        setSelected: nm,
        disabled: Km = !1
      } = mm;
      const [ym, em] = (0, Om.useState)(!0), [Fm, Vm] = (0, Om.useState)(""), [Dm, um] = (0, Om.useState)(""), [Pm, tm] = (0, Om.useState)(""), Jm = (0, Om.useRef)({});
      return (0, Om.useEffect)((() => {
        (0, am.n)(xm).then((mm => {
          var xm;
          mm && (Jm.current = mm, em(!1), Vm(Jm.current.metaData.name), um(Jm.current.metaData.author), tm(null !== (xm = Jm.current.metaData.previewImage) && void 0 !== xm ? xm : ""))
        })).catch((mm => {
          console.warn(`Failed to fetch texture pack ${xm}`, mm)
        }))
      }), [xm]), (0, bm.jsxs)(Ym.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Km || void 0,
        className: gm()("TexturePack", {
          Selected: Qm,
          Custom: xm === Xm.r.CUSTOM,
          Disabled: Km
        }),
        onClick: () => {
          ym || Km || nm(Jm.current)
        },
        children: [(0, bm.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Pm ? `url(${Pm})` : void 0
          }
        }), ym && (0, bm.jsx)("div", {
          className: "TexturePackName",
          children: (0, bm.jsx)(cm.c, {})
        }), !ym && Fm && (0, bm.jsx)("div", {
          className: "TexturePackName",
          children: Fm
        }), !ym && Dm && (0, bm.jsx)("div", {
          className: "TexturePackAuthor",
          children: Dm
        })]
      })
    }
  },
  8750: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => nm,
      i: () => Om
    });
    var am = Qm(8753);
    const Xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Om(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const am = {};
      for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
      return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
    }

    function nm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function gm(mm) {
      const xm = new Map(mm.map((mm => [Ym(mm).join("."), mm])));
      if (0 === xm.size) return [];
      const Qm = Km([...xm.values()]);
      return 0 === Qm[0].length ? [] : Qm
    }

    function Ym(mm) {
      return Xm.map((xm => xm(mm)))
    }
    const cm = Xm.map((mm => new Set(am.f.map(mm)).size));

    function Km(mm) {
      const xm = Xm.map((xm => new Set(mm.map(xm)))),
        Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
        am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
      if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
      let Om = null;
      for (let nm = 0; nm < Xm.length; nm++) {
        if (1 === xm[nm].size) continue;
        const Qm = ym(mm, Xm[nm]).flatMap(Km);
        (null === Om || Qm.length < Om.length) && (Om = Qm)
      }
      return Om
    }

    function ym(mm, xm) {
      const Qm = new Map;
      for (const Xm of mm) {
        var am;
        const mm = xm(Xm);
        Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
      }
      return [...Qm.values()]
    }
  },
  55474: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      runClientGameMessage: () => Bm
    });
    var am = Qm(4201),
      Xm = Qm(127),
      Om = Qm(4226),
      nm = Qm(1747),
      gm = Qm(39372),
      Ym = Qm(8710),
      cm = Qm(1349),
      Km = Qm.n(cm),
      ym = Qm(54),
      em = Qm(1805),
      Fm = Qm(1934),
      bm = Qm(135),
      Vm = Qm(1469),
      Dm = Qm(1835),
      um = Qm(1523),
      Pm = Qm(1577),
      tm = Qm(1375);

    function Jm(mm) {
      let {
        onFilePicked: xm
      } = mm;
      const {
        t: Qm
      } = (0, Vm.A)(), [am, Xm] = (0, ym.useState)(null), {
        getRootProps: Om,
        getInputProps: nm,
        isDragActive: gm
      } = (0, Ym.c)({
        onDrop: mm => {
          mm.length > 0 && Xm(mm[0])
        },
        useFsAccessApi: !1
      }), cm = am && am.size > 1024 * bm.yc;
      return (0, tm.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, tm.jsxs)("div", {
          ...Om({
            className: Km()("SchematicUpload", {
              ActiveDrag: gm
            })
          }),
          children: [(0, tm.jsx)("input", {
            ...nm({
              accept: ".bloxdschem"
            })
          }), !gm && am ? (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("div", {
              className: Km()("SchematicUploadIcon", "Active", {
                TooBig: cm
              }),
              children: (0, tm.jsx)(Dm.d, {
                name: "file-lines"
              })
            }), (0, tm.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: am.name
            })]
          }) : (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, tm.jsx)(Dm.d, {
                name: "up-from-bracket"
              })
            }), (0, tm.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Qm("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, tm.jsx)(Fm.l, {
          disabled: cm || !am,
          className: "SchematicUploadButton",
          onClick: () => {
            !cm && am && xm(am)
          },
          children: cm ? Qm("worldBuilder:fileTooBig", {
            maxSizeKb: bm.yc
          }) : Qm("worldBuilder:upload")
        })]
      })
    }

    function Am(mm) {
      let {
        ownedSchematics: xm,
        onClose: Qm,
        onChosenPreset: am,
        onChosenFile: Xm
      } = mm;
      const {
        t: Om
      } = (0, Vm.A)();
      return (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsx)(Pm.c, {
          role: "heading",
          "aria-level": 1,
          children: Om("worldBuilder:loadSchematic")
        }), (0, tm.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, tm.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Om("worldBuilder:chooseOneOfYourSchematics")
          }), (0, tm.jsx)(um.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, tm.jsx)(gm.e, {
              schematics: xm,
              onSchematicPicked: mm => {
                am(mm.schematicId), Qm()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, tm.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Om("worldBuilder:uploadNewSchematic")
          }), (0, tm.jsx)(Jm, {
            onFilePicked: async mm => {
              try {
                await Xm(mm)
              } catch (xm) {
                console.warn("Schematic upload failed", xm)
              } finally {
                Qm()
              }
            }
          })]
        })]
      })
    }
    var Zm = Qm(8655),
      km = Qm(2307),
      om = Qm(7469),
      Sm = Qm(715);

    function Tm(mm) {
      var xm;
      let {
        ownedSchematics: Qm,
        onClose: am,
        onChosenEdit: Xm,
        onChosenNew: Om,
        onChosenDownload: nm
      } = mm;
      const {
        t: Ym
      } = (0, Vm.A)(), [cm, Km] = (0, ym.useState)("choose"), [em, bm] = (0, ym.useState)(null), [Dm, Jm] = (0, ym.useState)(null);
      return (0, tm.jsxs)(tm.Fragment, {
        children: [(0, tm.jsx)(Pm.c, {
          role: "heading",
          "aria-level": 1,
          children: Ym("worldBuilder:saveSchematic")
        }), (0, tm.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === cm && (0, tm.jsxs)(tm.Fragment, {
            children: [(0, tm.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Ym("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, tm.jsx)(um.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, tm.jsx)(gm.e, {
                schematics: Qm,
                onSchematicPicked: mm => {
                  bm(mm.schematicId), Jm("existing"), Km("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, tm.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Ym("general:otherOptions")
            }), (0, tm.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, tm.jsx)(Fm.l, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Jm("new"), Km("save")
                },
                children: Ym("worldBuilder:saveAsNewSchematic")
              }), (0, tm.jsx)(Fm.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Jm("file"), Km("save")
                },
                children: Ym("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== cm && (0, tm.jsx)(rm, {
            type: Dm,
            ownedSchematics: Qm,
            onSubmit: (mm, xm, Qm) => {
              "file" === Dm ? nm(xm, mm) : "new" === Dm ? Om(xm, Qm, mm) : Xm(em, xm, Qm, mm), am()
            },
            onBack: () => {
              Km("choose")
            },
            prepopName: "existing" === Dm ? null === (xm = Qm.find((mm => mm.schematicId === em))) || void 0 === xm ? void 0 : xm.name : null
          })]
        })]
      })
    }

    function rm(mm) {
      let {
        type: xm,
        prepopName: Qm,
        ownedSchematics: am,
        onSubmit: Xm,
        onBack: Om
      } = mm;
      const {
        t: nm
      } = (0, Vm.A)(), [gm, Ym] = (0, ym.useState)(""), [cm, em] = (0, ym.useState)(""), [bm, Dm] = (0, ym.useState)(null), [um, Pm] = (0, ym.useState)(!0), Jm = mm => {
        var Xm;
        mm = null !== (Xm = mm) && void 0 !== Xm ? Xm : gm;
        const Om = (0, Sm.ib)(mm, "new" === xm || "existing" === xm && mm !== Qm);
        return Om ? (Dm(nm(Om.translationKey, Om.params)), !1) : "new" === xm && am.find((xm => xm.name === mm)) ? (Dm(nm("worldBuilder:schematicAlreadyExists")), !1) : (Dm(null), !0)
      };
      return (0, tm.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, tm.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: nm("general:name")
        }), (0, tm.jsx)(km.b, {
          className: Km()("SaveSchematicName", {
            Error: bm
          }),
          forcedText: Qm,
          onValueChange: mm => {
            Ym(mm), Jm(mm)
          },
          placeholderText: nm("worldBuilder:schematicNamePlaceholder"),
          maxLength: Sm.Y
        }), (0, tm.jsx)("h2", {
          className: Km()("SaveSchematicError", {
            Hidden: !bm
          }),
          children: bm
        }), (0, tm.jsx)("h2", {
          className: Km()("SchematicPopupSubtitle", {
            Hidden: "file" === xm
          }),
          children: nm("general:description")
        }), (0, tm.jsx)(km.b, {
          className: Km()("SaveSchematicDescription", {
            Hidden: "file" === xm
          }),
          onValueChange: em,
          placeholderText: nm("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Sm.X,
          useTextarea: !0
        }), (0, tm.jsxs)("div", {
          className: Km()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === xm
          }),
          children: [(0, tm.jsx)(om.c, {
            checked: um,
            onChange: mm => {
              Pm(mm.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, tm.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: nm("existing" === xm ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === xm && (0, tm.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: nm("worldBuilder:lobbyCodeWarning")
        }), (0, tm.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, tm.jsx)(Fm.l, {
            className: "SaveSchematicButton",
            onClick: () => {
              Jm() && Xm(um, gm, cm)
            },
            children: nm("file" === xm ? "general:download" : "general:save")
          }), (0, tm.jsx)(Fm.T, {
            className: "SaveSchematicButton",
            onClick: Om,
            children: nm("general:cancel")
          })]
        })]
      })
    }
    var dm = Qm(1994),
      sm = Qm(1501),
      Gm = Qm(1397);
    async function fm(mm) {
      var xm;
      let Qm;
      try {
        const xm = await Gm.userContextManager.getCurrentUserContext();
        Qm = await dm.b.makeSocialApiRequest("/social/get-custom-game-live-counts", xm, {
          schematicId: mm
        })
      } catch (Om) {
        return console.warn("Couldn't count a custom game's players before saving over it", Om), !0
      }
      if (!((null === (xm = Qm) || void 0 === xm ? void 0 : xm.players) >= 1)) return !0;
      const am = function(mm) {
          let {
            lobbies: xm,
            players: Qm
          } = mm;
          return xm > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Qm > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Qm),
        Xm = (0, Vm.n)(sm.g.get().getCurrentLanguageCode(), am);
      return !0 === await em.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: am,
        textOpts: {
          title: {
            lobbies: Qm.lobbies.toLocaleString(Xm),
            players: Qm.players.toLocaleString(Xm)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var hm = Qm(2695),
      Um = Qm(1485),
      Nm = Qm(2403),
      wm = Qm(42900);
    let Im = null;

    function Em(mm) {
      hm.gameBridge.send("sendChatMessage", {
        DK: `//export ${mm}`,
        channelName: null
      })
    }

    function Bm(mm, xm) {
      if ("devDownloadJson" !== mm) ! function(mm, xm) {
        const Qm = Um.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, nm.e)().websocketUrl);
        let Ym = !1;
        const cm = async (mm, xm) => {
          if (Ym) return;
          Ym = !0;
          const {
            gameNameWithVariation: am,
            lobbyName: Xm
          } = (0, nm.e)(), gm = {
            gameNameWithVariation: am,
            lobbyName: Xm
          };
          return await (0, Gm.postJsonWithMetricsCookiesAndJsonResponse)(`${Qm}/schematic/${mm}`, Om.n[mm].toBuffer({
            ...gm,
            ...xm
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === mm) {
          let mm = !1;
          ! function(mm) {
            let {
              ownedSchematics: xm,
              onChosenDownload: Qm,
              onChosenEdit: am,
              onChosenNew: Xm,
              onClose: Om
            } = mm;
            em.NotificationProvider.showCustomPopup({
              body: mm => (0, tm.jsx)(Tm, {
                ownedSchematics: xm,
                onChosenDownload: Qm,
                onChosenEdit: am,
                onChosenNew: Xm,
                onClose: mm
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: Om,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: xm,
            onChosenDownload: (mm, xm) => {
              cm("download-schematic", {
                name: mm,
                includeLobbyCode: xm
              }).then((xm => {
                let {
                  buffer: {
                    data: Qm
                  }
                } = xm;
                const Xm = am.CK.from(Qm);
                (0, Nm.downloadBlob)(new Blob([Xm], {
                  type: "application/octet-stream"
                }), `${mm}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (mm) return;
              cm("cancel", {})
            },
            onChosenEdit: (xm, Qm, am, Xm) => {
              const Om = {
                schematicId: xm,
                name: Qm,
                description: am,
                includeLobbyCode: Xm
              };
              mm = !0, fm(xm).then((mm => {
                if (mm) cm("save-to-profile", Om);
                else {
                  cm("cancel", {})
                }
              }))
            },
            onChosenNew: (mm, xm, Qm) => {
              cm("save-to-profile", {
                schematicId: null,
                name: mm,
                description: xm,
                includeLobbyCode: Qm
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === mm) ! function(mm) {
          let {
            ownedSchematics: xm,
            onChosenFile: Qm,
            onChosenPreset: am,
            onClose: Xm
          } = mm;
          em.NotificationProvider.showCustomPopup({
            body: mm => (0, tm.jsx)(Am, {
              ownedSchematics: xm,
              onChosenFile: Qm,
              onChosenPreset: am,
              onClose: mm
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Xm,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: xm,
          onChosenFile: async mm => {
            const xm = am.CK.from(await mm.arrayBuffer()),
              {
                gameNameWithVariation: Xm,
                lobbyName: gm
              } = (0, nm.e)();
            await (0, Gm.postBinaryWithMetricsCookiesAndCustomResponse)(`${Qm}/schematic/upload-schematic`, Om.n["upload-schematic"].toBuffer({
              gameNameWithVariation: Xm,
              lobbyName: gm,
              schematic: xm
            }), {
              retries: 1
            }, Gm.HttpPayloadType.json)
          },
          onChosenPreset: mm => {
            cm("load-from-profile", {
              schematicId: mm
            })
          },
          onClose: () => {
            cm("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === mm)(0, gm.i)({
          ownedSchematics: Array.isArray(xm) ? xm : xm.schematics,
          currentWorldSchematicId: Array.isArray(xm) ? null : xm.currentWorldSchematicId,
          onClose: () => {
            cm("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === mm) {
          var Km;
          const mm = null !== (Km = xm.schematic) && void 0 !== Km ? Km : xm;
          (0, Zm.k)({
            schematic: mm,
            inSourceWorld: mm.schematicId === xm.currentWorldSchematicId,
            presetGameCategory: (0, wm.k)(),
            onClose: () => {
              cm("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === mm) {
          var ym;
          if (!Array.isArray(xm) || "string" !== typeof xm[0] || "string" !== typeof xm[1]) return;
          const [mm, Qm] = xm;
          if ((null === (ym = Im) || void 0 === ym ? void 0 : ym.token) === Qm) return void(null !== Im.answer && Em(Im.answer));
          const am = {
            token: Qm,
            answer: null
          };
          Im = am, fm(mm).then((mm => {
            am.answer = `${mm?Xm.j:Xm.i}${Qm}`, Em(am.answer)
          }))
        } else console.error(`Unknown plugin message type ${mm}`)
      }(mm, xm);
      else {
        const mm = JSON.stringify(xm.data, null, 2);
        (0, Nm.downloadBlob)(new Blob([mm], {
          type: "application/json"
        }), xm.filename)
      }
    }
  },
  8780: (mm, xm, Qm) => {
    function am(mm, xm) {
      return nm(mm, xm)
    }

    function Xm(mm, xm) {
      return nm(Om(mm), Om(xm))
    }

    function Om(mm) {
      var xm, Qm, am, Xm, Om;
      return {
        textureOverrides: null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {},
        modelOverrides: null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {},
        skyBoxes: null !== (am = mm.skyBoxes) && void 0 !== am ? am : {},
        customCss: null !== (Xm = mm.customCss) && void 0 !== Xm ? Xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Om = mm.animations) && void 0 !== Om ? Om : {}
      }
    }

    function nm(mm, xm) {
      if (mm === xm) return !0;
      if ("object" !== typeof mm || "object" !== typeof xm || null === mm || null === xm || Array.isArray(mm) !== Array.isArray(xm)) return !1;
      const Qm = mm,
        am = xm,
        Xm = Object.keys(Qm);
      return Xm.length === Object.keys(am).length && Xm.every((mm => Object.prototype.hasOwnProperty.call(am, mm) && nm(Qm[mm], am[mm])))
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  8774: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      e: () => gm
    });
    var am = Qm(3154),
      Xm = Qm(8780);
    let Om = null;

    function nm(mm) {
      Om = {
        pack: mm.metaData.id === am.e ? null : mm
      }
    }

    function gm(mm) {
      return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
    }
  },
  8682: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Vm,
      E: () => Om,
      H: () => gm,
      L: () => cm,
      e: () => nm,
      f: () => Xm,
      j: () => ym,
      m: () => em,
      q: () => Dm,
      s: () => Ym,
      t: () => am,
      x: () => Fm,
      y: () => bm
    });
    const am = ["public", "unlisted", "private"],
      Xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Om = 20,
      nm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ym = ["default", "customSchematic"],
      cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Km = ["survival", "peaceful", "creative"],
      ym = ["default", "flat", "twoDimensions", "skyGrid"],
      em = ["dayNight", "fallDamage", "survivalGuns"],
      Fm = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function bm(mm) {
      return Km.includes(mm)
    }

    function Vm(mm) {
      return ym.includes(mm)
    }
    const Dm = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);