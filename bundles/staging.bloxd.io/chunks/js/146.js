export const id = 146;
export const ids = [146, 150];
export const modules = {
  39404: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh,
      h: () => Hh
    });
    var xh = Bh(52),
      Vh = Bh(1804),
      kh = Bh(1467),
      Oh = Bh(1937),
      vh = Bh(6975),
      Zh = Bh(8513),
      Rh = Bh(1546),
      nh = Bh(1569),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        loading: bh,
        schematics: Bh,
        onSchematicPicked: xh,
        selectedSchematicIdList: Vh = [],
        disableAutoExport: Zh
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)();
      return (0, oh.jsxs)("div", {
        className: "SchematicList",
        children: [bh && (0, oh.jsx)(Oh.c, {}), !bh && 0 === Bh.length && (0, oh.jsx)("div", {
          className: "NoSchematicsText",
          children: Rh("worldBuilder:noSavedSchematic")
        }), !bh && Bh.map((hh => (0, oh.jsx)(vh.g, {
          source: {
            type: "schematic",
            schematic: hh
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            xh(hh)
          },
          isSelected: Vh.includes(hh.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: hh.isAutoExported && Zh,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, hh.schematicId)))]
      })
    }

    function Th(hh) {
      let {
        ownedSchematics: bh,
        currentWorldSchematicId: Bh,
        onClose: Vh
      } = hh;
      const {
        t: Oh
      } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
      return (0, oh.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === vh && (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)(nh.e, {
            role: "heading",
            "aria-level": 1,
            children: Oh("worldBuilder:schematicList")
          }), (0, oh.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, oh.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Oh("worldBuilder:clickSchematicForOptions")
            }), (0, oh.jsx)(Rh.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, oh.jsx)(Wh, {
                loading: !1,
                schematics: bh,
                onSchematicPicked: hh => {
                  Th(hh)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== vh && (0, oh.jsx)(Zh.g, {
          schematic: vh,
          inSourceWorld: vh.schematicId === Bh,
          onSchematicUpdate: hh => {
            Th(hh)
          },
          onClose: () => {
            Th(null), Vh()
          }
        })]
      })
    }

    function Hh(hh) {
      let {
        ownedSchematics: bh,
        currentWorldSchematicId: Bh,
        onClose: xh
      } = hh;
      Vh.NotificationProvider.showCustomPopup({
        body: hh => (0, oh.jsx)(Th, {
          ownedSchematics: bh,
          currentWorldSchematicId: Bh,
          onClose: hh
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: xh,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8599: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(8563),
      vh = Bh(1937),
      Zh = Bh(1467),
      Rh = Bh(6658),
      nh = Bh(6811),
      oh = Bh(1835),
      Wh = Bh(6666),
      Th = Bh(8606),
      Hh = Bh(8624),
      th = Bh(1364);

    function fh(hh) {
      let {
        folderName: bh,
        onTexturePackUpdated: Vh,
        disabled: fh = !1,
        maxFileSizeMb: Xh,
        packOwner: Kh
      } = hh;
      const {
        t: mh
      } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
      async function ph(hh) {
        lh(!0), Qh([]), Lh.current = null;
        try {
          const {
            texturePackJson: bh,
            warnings: xh
          } = await (0, Rh.r)(hh);
          if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
          if (void 0 !== Xh) {
            const hh = JSON.stringify(bh).length / 1048576;
            if (hh > Xh) return void ih(mh("customTexturePack:packTooBig", {
              size: hh.toFixed(1),
              max: Xh
            }))
          }
          ih(null);
          const kh = xh.map((hh => {
            let {
              translationKey: bh,
              params: Bh
            } = hh;
            return (0, Th.e)(mh, bh, Bh)
          }));
          Qh(kh), Vh(bh), Lh.current = bh,
            function(hh, bh) {
              const xh = hh.modelOverrides;
              xh && Bh.e(301).then((() => Bh(40019))).then((Bh => {
                let {
                  packDisplayName: Vh,
                  refusedPackModels: kh,
                  packModelSummary: Oh
                } = Bh;
                const vh = Vh(hh.metaData),
                  Zh = Oh(vh, kh(vh, xh, !1));
                Zh && bh(Zh)
              })).catch((hh => {
                console.error("Checking the texture pack's models failed:", hh)
              }))
            }(bh, (hh => {
              Lh.current === bh && Qh([...kh, hh])
            }))
        } catch (bh) {
          if (bh instanceof Wh.e) {
            const hh = "customTexturePack:invalidPack" !== bh.translationKey || (0, Hh.f)() ? bh.translationKey : "customTexturePack:invalidPackZip";
            ih((0, Th.e)(mh, hh, bh.params))
          } else console.error("Couldn't read the texture pack", bh), ih(mh("customTexturePack:errorTitle"))
        } finally {
          lh(!1)
        }
      }
      const {
        getRootProps: dh,
        getInputProps: Ih,
        isDragActive: Jh,
        open: Sh
      } = (0, Oh.b)({
        onDrop: ph,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: fh
      });
      return (0, th.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, th.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [mh("settingsMenu:customTextureWarning"), ".", (0, th.jsx)("br", {}), mh("settingsMenu:viewDocumentation"), ":", " ", (0, th.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Ch && (0, th.jsxs)("div", {
          className: "CustomTextureError",
          children: [mh("general:error"), ": ", Ch]
        }), Yh.length > 0 && (0, th.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, th.jsx)("div", {
            children: mh("customTexturePack:loadedWithSkips")
          }), Yh.map((hh => (0, th.jsx)("div", {
            children: hh
          }, hh)))]
        }), (0, th.jsxs)("div", {
          ...dh({
            className: kh()("CustomTextureFolderUpload", {
              ActiveDrag: Jh,
              Disabled: fh
            })
          }),
          children: [(0, th.jsx)("input", {
            ...Ih({
              webkitdirectory: "true"
            })
          }), wh && (0, th.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, th.jsx)(vh.c, {})
          }), !wh && !Jh && bh && (0, th.jsxs)(th.Fragment, {
            children: [(0, th.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, th.jsx)(oh.b, {
                name: "folder-image"
              })
            }), (0, th.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: bh
            })]
          }), !wh && (Jh || !bh) && (0, th.jsxs)(th.Fragment, {
            children: [(0, th.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, th.jsx)(oh.b, {
                name: "up-from-bracket"
              })
            }), (0, th.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: mh((0, Hh.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !wh && (0, th.jsx)(Hh.d, {
            disabled: fh,
            openFolderPicker: Sh,
            onFiles: hh => {
              ph(hh)
            }
          })]
        })]
      })
    }
  },
  8624: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      f: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1924),
      kh = Bh(1467),
      Oh = Bh(87),
      vh = Bh(6586),
      Zh = Bh(1364);

    function Rh() {
      return !(0, Oh.isMobile)()
    }

    function nh(hh) {
      let {
        disabled: bh,
        openFolderPicker: Bh,
        onFiles: Oh
      } = hh;
      const {
        t: nh
      } = (0, kh.D)(), oh = (0, xh.useRef)(null);
      return (0, Zh.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Zh.jsx)("input", {
          ref: oh,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(hh) {
            const bh = Array.from(hh.target.files);
            hh.target.value = "", Oh(bh)
          }
        }), Rh() && (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: Bh,
          children: nh("general:chooseFolder")
        }), (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: () => {
            (0, vh.g)(oh.current)
          },
          children: nh("general:chooseZip")
        })]
      })
    }
  },
  8594: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      g: () => fh
    });
    var xh = Bh(6658),
      Vh = Bh(3065),
      kh = Bh(52),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(1546),
      Rh = Bh(1937),
      nh = Bh(6654),
      oh = Bh(1804),
      Wh = Bh(8599),
      Th = Bh(8630),
      Hh = Bh(1364);

    function th() {
      var hh;
      const [, bh] = (0, kh.useReducer)((hh => hh + 1), 0);

      function Bh(hh) {
        nh.c.setFromJson(hh, "player");
        const Bh = nh.c.saveTexturePack(),
          xh = nh.c.toJson();
        Bh.then((hh => {
          hh && (0, Th.d)(xh)
        })), bh()
      }
      async function Oh(hh) {
        if (nh.c.getId() !== hh.metaData.id) {
          if (nh.c.getId() === Vh.n.CUSTOM && nh.c.getFromFolderName()) {
            const hh = oh.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await hh.getResult()) return
          }
          Bh(hh)
        }
      }
      const vh = xh.e,
        Zh = [vh, ...Object.values(Vh.n).filter((hh => hh !== vh))];
      return (0, Hh.jsx)(Hh.Fragment, {
        children: (0, Hh.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Hh.jsx)("div", {
            className: "TexturePackList",
            children: Zh.map((hh => (0, Hh.jsx)(fh, {
              id: hh,
              isSelected: hh === nh.c.getId(),
              setSelected: Oh
            }, hh)))
          }), nh.c.getId() === Vh.n.CUSTOM && (0, Hh.jsx)(Wh.e, {
            folderName: null !== (hh = nh.c.getFromFolderName()) && void 0 !== hh ? hh : null,
            onTexturePackUpdated: function(hh) {
              Bh(hh)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function fh(hh) {
      let {
        id: bh,
        isSelected: Bh,
        setSelected: Oh,
        disabled: nh = !1
      } = hh;
      const [oh, Wh] = (0, kh.useState)(!0), [Th, th] = (0, kh.useState)(""), [fh, Xh] = (0, kh.useState)(""), [Kh, mh] = (0, kh.useState)(""), wh = (0, kh.useRef)({});
      return (0, kh.useEffect)((() => {
        (0, xh.o)(bh).then((hh => {
          var bh;
          hh && (wh.current = hh, Wh(!1), th(wh.current.metaData.name), Xh(wh.current.metaData.author), mh(null !== (bh = wh.current.metaData.previewImage) && void 0 !== bh ? bh : ""))
        })).catch((hh => {
          console.warn(`Failed to fetch texture pack ${bh}`, hh)
        }))
      }), [bh]), (0, Hh.jsxs)(Zh.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": nh || void 0,
        className: vh()("TexturePack", {
          Selected: Bh,
          Custom: bh === Vh.n.CUSTOM,
          Disabled: nh
        }),
        onClick: () => {
          oh || nh || Oh(wh.current)
        },
        children: [(0, Hh.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Kh ? `url(${Kh})` : void 0
          }
        }), oh && (0, Hh.jsx)("div", {
          className: "TexturePackName",
          children: (0, Hh.jsx)(Rh.c, {})
        }), !oh && Th && (0, Hh.jsx)("div", {
          className: "TexturePackName",
          children: Th
        }), !oh && fh && (0, Hh.jsx)("div", {
          className: "TexturePackAuthor",
          children: fh
        })]
      })
    }
  },
  8606: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(8612);
    const Vh = [hh => hh.strict ? "strict" : "nonStrict", hh => hh.program];

    function kh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const xh = {};
      for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
      return hh(bh, xh).replace(/\0(\w+)\0/g, ((hh, bh) => Bh[bh]))
    }

    function Oh(hh) {
      return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
    }

    function vh(hh) {
      const bh = new Map(hh.map((hh => [Zh(hh).join("."), hh])));
      if (0 === bh.size) return [];
      const Bh = nh([...bh.values()]);
      return 0 === Bh[0].length ? [] : Bh
    }

    function Zh(hh) {
      return Vh.map((bh => bh(hh)))
    }
    const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));

    function nh(hh) {
      const bh = Vh.map((bh => new Set(hh.map(bh)))),
        Bh = bh.reduce(((hh, bh) => hh * bh.size), 1),
        xh = bh.every(((hh, bh) => 1 === hh.size || hh.size === Rh[bh]));
      if (Bh === hh.length && xh) return [Vh.filter(((hh, Bh) => 1 === bh[Bh].size)).map((bh => bh(hh[0])))];
      let kh = null;
      for (let Oh = 0; Oh < Vh.length; Oh++) {
        if (1 === bh[Oh].size) continue;
        const Bh = oh(hh, Vh[Oh]).flatMap(nh);
        (null === kh || Bh.length < kh.length) && (kh = Bh)
      }
      return kh
    }

    function oh(hh, bh) {
      const Bh = new Map;
      for (const Vh of hh) {
        var xh;
        const hh = bh(Vh);
        Bh.set(hh, [...null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : [], Vh])
      }
      return [...Bh.values()]
    }
  },
  55627: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      runClientGameMessage: () => zh
    });
    var xh = Bh(4069),
      Vh = Bh(128),
      kh = Bh(4104),
      Oh = Bh(1748),
      vh = Bh(39404),
      Zh = Bh(8563),
      Rh = Bh(1326),
      nh = Bh.n(Rh),
      oh = Bh(52),
      Wh = Bh(1804),
      Th = Bh(1924),
      Hh = Bh(133),
      th = Bh(1467),
      fh = Bh(1835),
      Xh = Bh(1546),
      Kh = Bh(1569),
      mh = Bh(1364);

    function wh(hh) {
      let {
        onFilePicked: bh
      } = hh;
      const {
        t: Bh
      } = (0, th.D)(), [xh, Vh] = (0, oh.useState)(null), {
        getRootProps: kh,
        getInputProps: Oh,
        isDragActive: vh
      } = (0, Zh.b)({
        onDrop: hh => {
          hh.length > 0 && Vh(hh[0])
        },
        useFsAccessApi: !1
      }), Rh = xh && xh.size > 1024 * Hh.sc;
      return (0, mh.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, mh.jsxs)("div", {
          ...kh({
            className: nh()("SchematicUpload", {
              ActiveDrag: vh
            })
          }),
          children: [(0, mh.jsx)("input", {
            ...Oh({
              accept: ".bloxdschem"
            })
          }), !vh && xh ? (0, mh.jsxs)(mh.Fragment, {
            children: [(0, mh.jsx)("div", {
              className: nh()("SchematicUploadIcon", "Active", {
                TooBig: Rh
              }),
              children: (0, mh.jsx)(fh.b, {
                name: "file-lines"
              })
            }), (0, mh.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: xh.name
            })]
          }) : (0, mh.jsxs)(mh.Fragment, {
            children: [(0, mh.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, mh.jsx)(fh.b, {
                name: "up-from-bracket"
              })
            }), (0, mh.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Bh("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, mh.jsx)(Th.l, {
          disabled: Rh || !xh,
          className: "SchematicUploadButton",
          onClick: () => {
            !Rh && xh && bh(xh)
          },
          children: Rh ? Bh("worldBuilder:fileTooBig", {
            maxSizeKb: Hh.sc
          }) : Bh("worldBuilder:upload")
        })]
      })
    }

    function lh(hh) {
      let {
        ownedSchematics: bh,
        onClose: Bh,
        onChosenPreset: xh,
        onChosenFile: Vh
      } = hh;
      const {
        t: kh
      } = (0, th.D)();
      return (0, mh.jsxs)(mh.Fragment, {
        children: [(0, mh.jsx)(Kh.e, {
          role: "heading",
          "aria-level": 1,
          children: kh("worldBuilder:loadSchematic")
        }), (0, mh.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, mh.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: kh("worldBuilder:chooseOneOfYourSchematics")
          }), (0, mh.jsx)(Xh.c, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, mh.jsx)(vh.e, {
              schematics: bh,
              onSchematicPicked: hh => {
                xh(hh.schematicId), Bh()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, mh.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: kh("worldBuilder:uploadNewSchematic")
          }), (0, mh.jsx)(wh, {
            onFilePicked: async hh => {
              try {
                await Vh(hh)
              } catch (bh) {
                console.warn("Schematic upload failed", bh)
              } finally {
                Bh()
              }
            }
          })]
        })]
      })
    }
    var Ch = Bh(8513),
      ih = Bh(2240),
      Yh = Bh(7290),
      Qh = Bh(734);

    function Lh(hh) {
      var bh;
      let {
        ownedSchematics: Bh,
        onClose: xh,
        onChosenEdit: Vh,
        onChosenNew: kh,
        onChosenDownload: Oh
      } = hh;
      const {
        t: Zh
      } = (0, th.D)(), [Rh, nh] = (0, oh.useState)("choose"), [Wh, Hh] = (0, oh.useState)(null), [fh, wh] = (0, oh.useState)(null);
      return (0, mh.jsxs)(mh.Fragment, {
        children: [(0, mh.jsx)(Kh.e, {
          role: "heading",
          "aria-level": 1,
          children: Zh("worldBuilder:saveSchematic")
        }), (0, mh.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Rh && (0, mh.jsxs)(mh.Fragment, {
            children: [(0, mh.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Zh("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, mh.jsx)(Xh.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, mh.jsx)(vh.e, {
                schematics: Bh,
                onSchematicPicked: hh => {
                  Hh(hh.schematicId), wh("existing"), nh("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, mh.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Zh("general:otherOptions")
            }), (0, mh.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, mh.jsx)(Th.l, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  wh("new"), nh("save")
                },
                children: Zh("worldBuilder:saveAsNewSchematic")
              }), (0, mh.jsx)(Th.c, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  wh("file"), nh("save")
                },
                children: Zh("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Rh && (0, mh.jsx)(ph, {
            type: fh,
            ownedSchematics: Bh,
            onSubmit: (hh, bh, Bh) => {
              "file" === fh ? Oh(bh, hh) : "new" === fh ? kh(bh, Bh, hh) : Vh(Wh, bh, Bh, hh), xh()
            },
            onBack: () => {
              nh("choose")
            },
            prepopName: "existing" === fh ? null === (bh = Bh.find((hh => hh.schematicId === Wh))) || void 0 === bh ? void 0 : bh.name : null
          })]
        })]
      })
    }

    function ph(hh) {
      let {
        type: bh,
        prepopName: Bh,
        ownedSchematics: xh,
        onSubmit: Vh,
        onBack: kh
      } = hh;
      const {
        t: Oh
      } = (0, th.D)(), [vh, Zh] = (0, oh.useState)(""), [Rh, Wh] = (0, oh.useState)(""), [Hh, fh] = (0, oh.useState)(null), [Xh, Kh] = (0, oh.useState)(!0), wh = hh => {
        var Vh;
        hh = null !== (Vh = hh) && void 0 !== Vh ? Vh : vh;
        const kh = (0, Qh.db)(hh, "new" === bh || "existing" === bh && hh !== Bh);
        return kh ? (fh(Oh(kh.translationKey, kh.params)), !1) : "new" === bh && xh.find((bh => bh.name === hh)) ? (fh(Oh("worldBuilder:schematicAlreadyExists")), !1) : (fh(null), !0)
      };
      return (0, mh.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, mh.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Oh("general:name")
        }), (0, mh.jsx)(ih.b, {
          className: nh()("SaveSchematicName", {
            Error: Hh
          }),
          forcedText: Bh,
          onValueChange: hh => {
            Zh(hh), wh(hh)
          },
          placeholderText: Oh("worldBuilder:schematicNamePlaceholder"),
          maxLength: Qh.W
        }), (0, mh.jsx)("h2", {
          className: nh()("SaveSchematicError", {
            Hidden: !Hh
          }),
          children: Hh
        }), (0, mh.jsx)("h2", {
          className: nh()("SchematicPopupSubtitle", {
            Hidden: "file" === bh
          }),
          children: Oh("general:description")
        }), (0, mh.jsx)(ih.b, {
          className: nh()("SaveSchematicDescription", {
            Hidden: "file" === bh
          }),
          onValueChange: Wh,
          placeholderText: Oh("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Qh.V,
          useTextarea: !0
        }), (0, mh.jsxs)("div", {
          className: nh()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === bh
          }),
          children: [(0, mh.jsx)(Yh.c, {
            checked: Xh,
            onChange: hh => {
              Kh(hh.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, mh.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Oh("existing" === bh ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === bh && (0, mh.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Oh("worldBuilder:lobbyCodeWarning")
        }), (0, mh.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, mh.jsx)(Th.l, {
            className: "SaveSchematicButton",
            onClick: () => {
              wh() && Vh(Xh, vh, Rh)
            },
            children: Oh("file" === bh ? "general:download" : "general:save")
          }), (0, mh.jsx)(Th.R, {
            className: "SaveSchematicButton",
            onClick: kh,
            children: Oh("general:cancel")
          })]
        })]
      })
    }
    var dh = Bh(1965),
      Ih = Bh(1514),
      Jh = Bh(1391);
    async function Sh(hh) {
      var bh;
      let Bh;
      try {
        const bh = await Jh.userContextManager.getCurrentUserContext();
        Bh = await dh.c.makeSocialApiRequest("/social/get-custom-game-live-counts", bh, {
          schematicId: hh
        })
      } catch (kh) {
        return console.warn("Couldn't count a custom game's players before saving over it", kh), !0
      }
      if (!((null === (bh = Bh) || void 0 === bh ? void 0 : bh.players) >= 1)) return !0;
      const xh = function(hh) {
          let {
            lobbies: bh,
            players: Bh
          } = hh;
          return bh > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Bh > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Bh),
        Vh = (0, th.p)(Ih.f.get().getCurrentLanguageCode(), xh);
      return !0 === await Wh.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: xh,
        textOpts: {
          title: {
            lobbies: Bh.lobbies.toLocaleString(Vh),
            players: Bh.players.toLocaleString(Vh)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var ah = Bh(2639),
      Nh = Bh(1473),
      gh = Bh(2374),
      Fh = Bh(42950);
    let sh = null;

    function qh(hh) {
      ah.gameBridge.send("sendChatMessage", {
        kv: `//export ${hh}`,
        channelName: null
      })
    }

    function zh(hh, bh) {
      if ("devDownloadJson" !== hh) ! function(hh, bh) {
        const Bh = Nh.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Oh.c)().websocketUrl);
        let Zh = !1;
        const Rh = async (hh, bh) => {
          if (Zh) return;
          Zh = !0;
          const {
            gameNameWithVariation: xh,
            lobbyName: Vh
          } = (0, Oh.c)(), vh = {
            gameNameWithVariation: xh,
            lobbyName: Vh
          };
          return await (0, Jh.postJsonWithMetricsCookiesAndJsonResponse)(`${Bh}/schematic/${hh}`, kh.m[hh].toBuffer({
            ...vh,
            ...bh
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === hh) {
          let hh = !1;
          ! function(hh) {
            let {
              ownedSchematics: bh,
              onChosenDownload: Bh,
              onChosenEdit: xh,
              onChosenNew: Vh,
              onClose: kh
            } = hh;
            Wh.NotificationProvider.showCustomPopup({
              body: hh => (0, mh.jsx)(Lh, {
                ownedSchematics: bh,
                onChosenDownload: Bh,
                onChosenEdit: xh,
                onChosenNew: Vh,
                onClose: hh
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: kh,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: bh,
            onChosenDownload: (hh, bh) => {
              Rh("download-schematic", {
                name: hh,
                includeLobbyCode: bh
              }).then((bh => {
                let {
                  buffer: {
                    data: Bh
                  }
                } = bh;
                const Vh = xh.vW.from(Bh);
                (0, gh.downloadBlob)(new Blob([Vh], {
                  type: "application/octet-stream"
                }), `${hh}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (hh) return;
              Rh("cancel", {})
            },
            onChosenEdit: (bh, Bh, xh, Vh) => {
              const kh = {
                schematicId: bh,
                name: Bh,
                description: xh,
                includeLobbyCode: Vh
              };
              hh = !0, Sh(bh).then((hh => {
                if (hh) Rh("save-to-profile", kh);
                else {
                  Rh("cancel", {})
                }
              }))
            },
            onChosenNew: (hh, bh, Bh) => {
              Rh("save-to-profile", {
                schematicId: null,
                name: hh,
                description: bh,
                includeLobbyCode: Bh
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === hh) ! function(hh) {
          let {
            ownedSchematics: bh,
            onChosenFile: Bh,
            onChosenPreset: xh,
            onClose: Vh
          } = hh;
          Wh.NotificationProvider.showCustomPopup({
            body: hh => (0, mh.jsx)(lh, {
              ownedSchematics: bh,
              onChosenFile: Bh,
              onChosenPreset: xh,
              onClose: hh
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Vh,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: bh,
          onChosenFile: async hh => {
            const bh = xh.vW.from(await hh.arrayBuffer()),
              {
                gameNameWithVariation: Vh,
                lobbyName: vh
              } = (0, Oh.c)();
            await (0, Jh.postBinaryWithMetricsCookiesAndCustomResponse)(`${Bh}/schematic/upload-schematic`, kh.m["upload-schematic"].toBuffer({
              gameNameWithVariation: Vh,
              lobbyName: vh,
              schematic: bh
            }), {
              retries: 1
            }, Jh.HttpPayloadType.json)
          },
          onChosenPreset: hh => {
            Rh("load-from-profile", {
              schematicId: hh
            })
          },
          onClose: () => {
            Rh("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === hh)(0, vh.h)({
          ownedSchematics: Array.isArray(bh) ? bh : bh.schematics,
          currentWorldSchematicId: Array.isArray(bh) ? null : bh.currentWorldSchematicId,
          onClose: () => {
            Rh("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === hh) {
          var nh;
          const hh = null !== (nh = bh.schematic) && void 0 !== nh ? nh : bh;
          (0, Ch.j)({
            schematic: hh,
            inSourceWorld: hh.schematicId === bh.currentWorldSchematicId,
            presetGameCategory: (0, Fh.j)(),
            onClose: () => {
              Rh("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === hh) {
          var oh;
          if (!Array.isArray(bh) || "string" !== typeof bh[0] || "string" !== typeof bh[1]) return;
          const [hh, Bh] = bh;
          if ((null === (oh = sh) || void 0 === oh ? void 0 : oh.token) === Bh) return void(null !== sh.answer && qh(sh.answer));
          const xh = {
            token: Bh,
            answer: null
          };
          sh = xh, Sh(hh).then((hh => {
            xh.answer = `${hh?Vh.p:Vh.l}${Bh}`, qh(xh.answer)
          }))
        } else console.error(`Unknown plugin message type ${hh}`)
      }(hh, bh);
      else {
        const hh = JSON.stringify(bh.data, null, 2);
        (0, gh.downloadBlob)(new Blob([hh], {
          type: "application/json"
        }), bh.filename)
      }
    }
  },
  8634: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return Oh(hh, bh)
    }

    function Vh(hh, bh) {
      return Oh(kh(hh), kh(bh))
    }

    function kh(hh) {
      var bh, Bh, xh, Vh, kh;
      return {
        textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
        modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
        skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
        customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
      }
    }

    function Oh(hh, bh) {
      if (hh === bh) return !0;
      if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
      const Bh = hh,
        xh = bh,
        Vh = Object.keys(Bh);
      return Vh.length === Object.keys(xh).length && Vh.every((hh => Object.prototype.hasOwnProperty.call(xh, hh) && Oh(Bh[hh], xh[hh])))
    }
    Bh.d(bh, {
      c: () => Vh,
      g: () => xh
    })
  },
  8630: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => vh
    });
    var xh = Bh(3065),
      Vh = Bh(8634);
    let kh = null;

    function Oh(hh) {
      kh = {
        pack: hh.metaData.id === xh.e ? null : hh
      }
    }

    function vh(hh) {
      return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
    }
  },
  8533: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Hh,
      C: () => th,
      D: () => kh,
      E: () => vh,
      H: () => Rh,
      b: () => Oh,
      f: () => Vh,
      j: () => oh,
      l: () => Wh,
      p: () => fh,
      q: () => Zh,
      u: () => xh,
      y: () => Th
    });
    const xh = ["public", "unlisted", "private"],
      Vh = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kh = 20,
      Oh = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Zh = ["default", "customSchematic"],
      Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      nh = ["survival", "peaceful", "creative"],
      oh = ["default", "flat", "twoDimensions", "skyGrid"],
      Wh = ["dayNight", "fallDamage", "survivalGuns"],
      Th = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Hh(hh) {
      return nh.includes(hh)
    }

    function th(hh) {
      return oh.includes(hh)
    }
    const fh = ["global", "perLobby", "none"]
  },
  8573: (hh, bh, Bh) => {
    var xh = Bh(8578);

    function Vh() {}

    function kh() {}
    kh.resetWarningCache = Vh, hh.exports = function() {
      function hh(hh, bh, Bh, Vh, kh, Oh) {
        if (Oh !== xh) {
          var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vh.name = "Invariant Violation", vh
        }
      }

      function bh() {
        return hh
      }
      hh.isRequired = hh;
      var Bh = {
        array: hh,
        bigint: hh,
        bool: hh,
        func: hh,
        number: hh,
        object: hh,
        string: hh,
        symbol: hh,
        any: hh,
        arrayOf: bh,
        element: hh,
        elementType: hh,
        instanceOf: bh,
        node: hh,
        objectOf: bh,
        oneOf: bh,
        oneOfType: bh,
        shape: bh,
        exact: bh,
        checkPropTypes: kh,
        resetWarningCache: Vh
      };
      return Bh.PropTypes = Bh, Bh
    }
  },
  8568: (hh, bh, Bh) => {
    hh.exports = Bh(8573)()
  },
  8578: hh => {
    hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);