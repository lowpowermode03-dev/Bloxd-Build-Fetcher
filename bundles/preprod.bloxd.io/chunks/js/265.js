export const id = 265;
export const ids = [265];
export const modules = {
  42187: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => aV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(5661),
      KV = FV(27),
      yV = FV(3165),
      IV = FV(5450),
      dV = FV(2694),
      XV = FV(21),
      MV = FV(2605),
      LV = FV(42193),
      jV = FV(4056),
      RV = FV(5580),
      eV = FV(4992),
      gV = FV(4979),
      YV = FV(4973),
      wV = FV(6621),
      oV = FV(42197),
      OV = FV(3143),
      tV = FV(2696),
      qV = FV(42215);
    const AV = 15e3,
      TV = 6e4;
    FV(42217);
    var cV = FV(1444);

    function pV(VV) {
      for (let FV = VV.length - 1; FV >= 0; FV--) {
        const kV = "string" === typeof(GV = VV[FV]) ? GV : "str" in GV && "string" === typeof GV.str ? GV.str : "";
        if ("" !== kV.trim()) return kV
      }
      var GV;
      return ""
    }

    function aV(VV) {
      let {
        messages: GV,
        reportedPlayers: FV,
        linesLimited: iV = !1
      } = VV;
      const lV = function(VV, GV) {
        const [FV, iV] = (0, kV.useState)(null), [lV, fV] = (0, kV.useState)(0);
        (0, kV.useEffect)((() => {
          if (GV) return (0, qV.q)((() => {
            iV(performance.now())
          }))
        }), [GV]);
        const KV = performance.now(),
          yV = null !== FV && KV - FV < TV,
          IV = Math.min(yV ? 6 : 3, VV.length);
        let dV = 0;
        for (; dV < IV && KV - VV[dV].receivedAt < AV;) dV++;
        const XV = dV > 0 ? VV[dV - 1].receivedAt + AV : 1 / 0,
          MV = Math.min(XV, yV ? FV + TV : 1 / 0);
        return (0, kV.useEffect)((() => {
          if (!GV || MV === 1 / 0) return;
          const VV = setTimeout((() => {
            fV((VV => VV + 1))
          }), Math.max(0, Math.ceil(MV - performance.now())));
          return () => {
            clearTimeout(VV)
          }
        }), [GV, MV, lV]), GV ? dV : void 0
      }(GV, iV);
      return (0, cV.jsx)(cV.Fragment, {
        children: GV.map(((VV, GV) => (0, cV.jsx)(BV, {
          message: VV,
          reportedPlayers: FV,
          hidden: void 0 !== lV && GV >= lV
        }, VV.clientChatMsgId)))
      })
    }
    const BV = (0, kV.memo)((function(VV) {
      var GV;
      let {
        message: FV,
        reportedPlayers: iV,
        hidden: qV
      } = VV;
      const AV = (0, kV.useRef)(null),
        [TV] = (0, kV.useState)(OV.i),
        aV = (0, kV.useRef)(!1);
      aV.current ||= qV;
      const {
        author: BV
      } = FV, mV = null === BV || void 0 === BV ? void 0 : BV.id, DV = null !== (GV = null === BV || void 0 === BV ? void 0 : BV.name) && void 0 !== GV ? GV : void 0, CV = (0, dV.e)(DV), UV = null !== BV && void 0 !== BV && BV.profileEffect ? jV.g[BV.profileEffect] : void 0, JV = null !== BV && !BV.local, {
        worldCodeLineId: EV
      } = FV, uV = (0, tV.g)("hiddenPlayerNames", (VV => (0, RV.l)(JV, DV, VV))), rV = null === FV.serverChatMsgId || null === BV ? null : {
        text: pV(FV.content),
        hiddenFromReplay: FV.hiddenFromReplay,
        serverChatMsgId: FV.serverChatMsgId,
        authorId: BV.id
      }, ZV = (0, IV.m)(JV && null !== DV && void 0 !== DV ? DV : null), WV = (0, YV.h)(AV);
      (0, kV.useEffect)((() => () => {
        YV.c.closeIfOwner(AV)
      }), []);
      const vV = null !== BV && null !== EV,
        SV = [];
      JV && null !== rV && !iV.includes(mV) && SV.push({
        icon: "flag",
        text: vV ? "general:reportPlayer" : "general:report",
        onClick: () => {
          KV.i.wX("OpenReportMenu", {
            playerEId: mV,
            playerName: DV,
            Nd: rV,
            serverChatMsgId: rV.serverChatMsgId
          })
        }
      }), null !== EV && SV.push({
        icon: "flag",
        text: vV ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          KV.i.wX("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Nd: {
              text: (0, fV.e)(FV.content),
              hiddenFromReplay: FV.hiddenFromReplay
            },
            serverChatMsgId: EV
          })
        }
      });
      const PV = JV && void 0 !== DV ? (0, wV.d)(ZV, DV, rV) : [];
      return (0, cV.jsxs)("div", {
        ref: AV,
        className: lV()("MessageWrapper", {
          ChatMsgSelectWrapper: mV,
          Still: TV || aV.current,
          HiddenLine: qV
        }),
        "data-replay-hidden": FV.hiddenFromReplay ? "" : void 0,
        onContextMenu: uV ? VV => {
          (0, eV.d)(AV, VV, {
            ...(0, RV.j)(mV, DV),
            showLocation: !1,
            status: null,
            extraActions: SV,
            moderationActions: (0, oV.b)(DV),
            friendRequestSource: "chat"
          }, XV.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: uV ? VV => {
          (0, gV.c)(VV, (() => (0, RV.j)(mV, DV).playerSocialPreview))
        } : void 0,
        children: [UV && (0, cV.jsx)(UV, {
          className: "ChatMessageBackground",
          simple: !0
        }), (JV || null !== EV) && !WV && (0, cV.jsx)(LV.b, {
          className: "ChatFloatingActions",
          triggerElementRef: AV,
          options: [...SV.map((VV => {
            let {
              icon: GV,
              text: FV,
              onClick: kV
            } = VV;
            return {
              icon: GV,
              text: FV,
              onPointerDown: kV
            }
          })), ...PV, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: VV => {
              (0, yV.k)(DV, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: uV && "blocked" !== ZV
          }]
        }), (0, cV.jsx)(MV.c, {
          text: FV.content,
          friendBadgeFor: CV ? DV : void 0
        }, FV.clientChatMsgId)]
      }, FV.clientChatMsgId)
    }))
  },
  42485: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      CodeEditor: () => Ki
    });
    var kV = FV(76),
      iV = FV(27),
      lV = FV(1966),
      fV = FV(481),
      KV = FV(2645),
      yV = FV(42489),
      IV = FV(42512),
      dV = FV(2696),
      XV = FV(3447),
      MV = FV(1475),
      LV = FV(1649),
      jV = FV(7017),
      RV = FV(4304),
      eV = FV(1979),
      gV = FV(116),
      YV = FV(2619),
      wV = FV(1988),
      oV = FV(1414),
      OV = FV.n(oV),
      tV = FV(1565),
      qV = FV(786),
      AV = FV(799),
      TV = FV(4299),
      cV = FV(42531),
      pV = FV(167),
      aV = FV(41595),
      BV = FV(169),
      mV = FV(1897),
      DV = FV(1870),
      CV = FV(1863),
      UV = FV(4254),
      JV = FV(1444);

    function EV(VV) {
      let {
        peers: GV
      } = VV;
      const [FV, iV] = (0, kV.useState)(null), lV = (0, dV.i)("players"), fV = (0, kV.useRef)(GV);
      GV.length > 0 && (fV.current = GV);
      const KV = fV.current;
      return 0 === KV.length ? null : (0, JV.jsx)("div", {
        className: "CodeEditorPresence",
        children: KV.map((VV => {
          var GV, kV;
          const fV = null !== (GV = null === (kV = lV.byId[VV.playerId]) || void 0 === kV ? void 0 : kV.cosmetics) && void 0 !== GV ? GV : {};
          return (0, JV.jsxs)("div", {
            className: OV()("PresenceIcon", {
              Viewer: !VV.isEditor
            }),
            style: {
              backgroundColor: VV.colour
            },
            onMouseEnter: () => {
              iV(VV.playerId)
            },
            onMouseLeave: () => {
              iV(null)
            },
            children: [(0, JV.jsx)(UV.d, {
              cosmetics: fV
            }), FV === VV.playerId && (0, JV.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: VV.colour
              },
              children: VV.playerName
            })]
          }, VV.playerId)
        }))
      })
    }
    var uV = FV(1164),
      rV = FV(42520),
      ZV = FV(42193),
      WV = FV(42537);

    function vV(VV) {
      const GV = VV.split("/"),
        FV = [];
      for (let kV = 1; kV < GV.length; kV++) FV.push(GV.slice(0, kV).join("/"));
      return FV
    }

    function SV(VV) {
      return VV.slice(VV.lastIndexOf("/") + 1)
    }
    var PV = FV(42525);
    const HV = (0, kV.memo)((function(VV) {
      var GV;
      let {
        files: FV,
        activePath: iV,
        canEdit: lV,
        directoryLinked: fV,
        pluginNames: KV,
        activePluginName: yV,
        activePluginFile: IV,
        onSelect: dV,
        onSelectPlugin: XV,
        onCreate: MV,
        onRename: LV,
        onRenameFolder: jV,
        onDelete: RV,
        onToggleDirectorySync: gV,
        schematics: YV,
        onManageSchematic: wV
      } = VV;
      const {
        t: oV
      } = (0, tV.D)(), OV = null !== (GV = (0, cV.d)(FV)) && void 0 !== GV ? GV : AV.c, qV = Object.keys(FV), [pV, BV] = (0, kV.useState)((() => new Set)), DV = function(VV, GV, FV) {
        const kV = {
          folders: new Map,
          files: []
        };
        for (const fV of VV) {
          if (fV === GV) continue;
          let VV = kV;
          for (const GV of vV(fV)) {
            let FV = VV.folders.get(GV);
            FV || (FV = {
              folders: new Map,
              files: []
            }, VV.folders.set(GV, FV)), VV = FV
          }
          VV.files.push(fV)
        }
        const iV = [];
        VV.includes(GV) && iV.push({
          kind: "file",
          path: GV,
          name: SV(GV),
          depth: 0
        });
        const lV = (VV, GV) => {
          const kV = [...VV.folders.entries()].sort(((VV, GV) => {
            let [FV] = VV, [kV] = GV;
            return FV.localeCompare(kV)
          }));
          for (const [fV, KV] of kV) {
            const VV = FV.has(fV);
            iV.push({
              kind: "folder",
              path: fV,
              name: SV(fV),
              depth: GV,
              collapsed: VV
            }), VV || lV(KV, GV + 1)
          }
          VV.files.sort(((VV, GV) => VV.localeCompare(GV)));
          for (const FV of VV.files) iV.push({
            kind: "file",
            path: FV,
            name: SV(FV),
            depth: GV
          })
        };
        return lV(kV, 0), iV
      }(qV, OV, pV);
      (0, kV.useEffect)((() => {
        BV((VV => {
          const GV = new Set(VV);
          let FV = !1;
          for (const kV of vV(iV)) FV = GV.delete(kV) || FV;
          return FV ? GV : VV
        }))
      }), [iV]);
      const UV = qV.length >= aV.G,
        EV = (VV, GV) => {
          if (VV.length > TV.x) return `Path must be at most ${TV.x} characters`;
          if (!(0, TV.v)(VV)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === VV) return "index.d.ts cannot be the world-code entry";
          const kV = !!GV && (0, cV.f)(GV, VV);
          if (GV && (0, cV.j)(GV) && !kV) return `Cannot rename ${GV} (only swapping ${AV.c} and ${AV.f} is allowed)`;
          if (VV in FV) return "A file with that path already exists";
          if ((0, cV.j)(VV) && !kV) {
            if ((VV === AV.c ? AV.f : AV.c) in FV) return `World code cannot have both ${AV.c} and ${AV.f}`
          }
          return null
        },
        uV = VV => {
          CV.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === VV ? void 0 : `${VV}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${PV.c}`,
            validate: VV => EV(VV)
          }).getResult().then((VV => {
            "notificationTornDown" !== VV && null !== VV && "submit" === VV.type && MV(VV.value)
          }))
        },
        ZV = VV => {
          CV.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: VV,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${PV.c}`,
            validate: GV => GV === VV ? "That is already the file's path" : EV(GV, VV)
          }).getResult().then((GV => {
            "notificationTornDown" !== GV && null !== GV && "submit" === GV.type && LV(VV, GV.value)
          }))
        },
        HV = VV => {
          const GV = VV => VV.replace(/\/+$/, "");
          CV.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: VV,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${PV.c}`,
            validate: FV => {
              const kV = GV(FV);
              if (kV === VV) return "That is already the folder's path";
              for (const [GV, iV] of(0, cV.m)(qV, VV, kV)) {
                const VV = EV(iV, GV);
                if (null !== VV) return VV
              }
              return null
            }
          }).getResult().then((FV => {
            "notificationTornDown" !== FV && null !== FV && "submit" === FV.type && jV(VV, GV(FV.value))
          }))
        },
        nV = VV => {
          CV.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: VV
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: PV.c
          }).getResult().then((GV => {
            !0 === GV && RV(VV)
          }))
        };
      return (0, JV.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, JV.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, JV.jsx)("span", {
            children: "Files"
          }), lV && !UV && (0, JV.jsx)(eV.l, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              uV()
            },
            children: (0, JV.jsx)(mV.e, {
              name: "plus"
            })
          })]
        }), (0, JV.jsxs)("div", {
          className: "FileTreeList",
          children: [DV.map((VV => {
            const GV = VV.path;
            if ("folder" === VV.kind) return (0, JV.jsx)(sV, {
              path: GV,
              name: VV.name,
              depth: VV.depth,
              collapsed: VV.collapsed,
              onToggle: () => {
                var VV;
                VV = GV, BV((GV => {
                  const FV = new Set(GV);
                  return FV.delete(VV) || FV.add(VV), FV
                }))
              },
              canCreate: lV && !UV,
              canRename: lV,
              onCreate: uV,
              onRename: HV
            }, `folder:${GV}`);
            const kV = (0, cV.j)(GV),
              fV = AV.c in FV && AV.f in FV,
              KV = !kV || fV,
              IV = null === yV && GV === iV;
            return (0, JV.jsx)(zV, {
              path: GV,
              label: VV.name,
              depth: VV.depth,
              isActive: IV,
              canRename: lV,
              onSelect: dV,
              onRename: ZV,
              onDelete: nV,
              canDelete: KV && lV
            }, GV)
          })), (0, JV.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, JV.jsxs)("span", {
              children: ["Schematics (", Object.keys(YV).length, "/", WV.f, ")"]
            }), lV && (0, JV.jsx)(eV.l, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(YV).length >= WV.f,
              onClick: () => {
                wV("")
              },
              children: (0, JV.jsx)(mV.e, {
                name: "plus"
              })
            })]
          }), Object.keys(YV).sort().map((VV => (0, JV.jsx)(zV, {
            path: VV,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: wV
          }, VV))), KV.length > 0 && (0, JV.jsxs)(JV.Fragment, {
            children: [(0, JV.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, JV.jsx)("span", {
                children: "Plugins"
              })
            }), KV.map((VV => {
              var GV;
              const FV = rV.g[VV],
                kV = Object.keys(null !== (GV = null === FV || void 0 === FV ? void 0 : FV.files) && void 0 !== GV ? GV : {
                  "index.ts": ""
                }).sort(((VV, GV) => "index.ts" === VV ? -1 : "index.ts" === GV ? 1 : VV.localeCompare(GV)));
              return (0, JV.jsxs)("div", {
                children: [(0, JV.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, cV.w)(VV)
                }), kV.map((GV => (0, JV.jsx)(zV, {
                  path: GV,
                  nested: !0,
                  isActive: yV === VV && IV === GV,
                  canRename: !1,
                  onSelect: () => {
                    XV(VV, GV)
                  },
                  canDelete: !1
                }, GV)))]
              }, VV)
            }))]
          })]
        }), (0, JV.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, JV.jsx)(eV.d, {
            className: "FileTreeFooterButton",
            onClick: gV,
            children: oV(fV ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function nV(VV) {
      return VV > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": VV
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function xV(VV) {
      let {
        depth: GV
      } = VV;
      return (0, JV.jsx)(JV.Fragment, {
        children: Array.from({
          length: GV
        }, ((VV, GV) => (0, JV.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": GV
          }
        }, GV)))
      })
    }

    function sV(VV) {
      let {
        path: GV,
        name: FV,
        depth: kV,
        collapsed: iV,
        onToggle: lV,
        canCreate: fV,
        canRename: KV,
        onCreate: yV,
        onRename: IV
      } = VV;
      const dV = [];
      fV && dV.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          yV(GV)
        }
      }), KV && dV.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          IV(GV)
        }
      });
      const XV = nV(kV);
      return (0, JV.jsxs)("div", {
        className: OV()("FileTreeItem FileTreeFolder", XV.className),
        style: XV.style,
        children: [(0, JV.jsx)(xV, {
          depth: kV
        }), (0, JV.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !iV,
          onClick: lV,
          children: [(0, JV.jsx)(mV.e, {
            className: "FileTreeFolderCaret",
            name: iV ? "caret-right" : "caret-down"
          }), (0, JV.jsx)(mV.e, {
            className: "FileTreeFolderIcon",
            name: iV ? "folder" : "folder-open"
          }), FV]
        }), (0, JV.jsx)(NV, {
          path: GV,
          actions: dV
        })]
      })
    }

    function NV(VV) {
      let {
        path: GV,
        actions: FV
      } = VV;
      const iV = (0, kV.useRef)(null);
      return 0 === FV.length ? null : (0, JV.jsxs)("div", {
        ref: iV,
        className: "FileTreeItemActions",
        children: [(0, JV.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${GV}`,
          children: (0, JV.jsx)(mV.e, {
            name: "ellipsis"
          })
        }), (0, JV.jsx)(ZV.b, {
          triggerElementRef: iV,
          options: FV
        })]
      })
    }

    function zV(VV) {
      let {
        path: GV,
        label: FV = GV,
        depth: kV = 0,
        isActive: iV,
        canRename: lV,
        onSelect: fV,
        onRename: KV,
        onDelete: yV,
        canDelete: IV,
        nested: dV
      } = VV;
      const XV = [];
      lV && KV && XV.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          KV(GV)
        }
      }), IV && yV && XV.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          yV(GV)
        }
      });
      const MV = nV(kV);
      return (0, JV.jsxs)("div", {
        className: OV()("FileTreeItem", MV.className, {
          Active: iV,
          Nested: dV
        }),
        style: MV.style,
        children: [(0, JV.jsx)(xV, {
          depth: kV
        }), (0, JV.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: FV === GV ? void 0 : GV,
          onClick: () => {
            fV(GV)
          },
          children: FV
        }), (0, JV.jsx)(NV, {
          path: GV,
          actions: XV
        })]
      })
    }
    async function bV(VV) {
      const GV = (0, cV.d)(VV);
      if (!GV || "" === VV[GV].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: kV
      } = await Promise.all([FV.e(361), FV.e(362)]).then((() => FV(54812)));
      return (0, rV.c)(kV(VV))
    }
    var hV = FV(42542),
      QV = FV(472),
      VG = FV(1683);

    function GG(VV, GV) {
      const FV = Object.keys(VV),
        kV = Object.keys(GV);
      if (FV.length !== kV.length) return !1;
      for (const iV of FV)
        if (!(iV in GV) || VV[iV] !== GV[iV]) return !1;
      return !0
    }

    function FG(VV, GV) {
      const FV = [],
        kV = [],
        iV = [];
      for (const lV of Object.keys(GV)) lV in VV ? VV[lV] !== GV[lV] && iV.push(lV) : FV.push(lV);
      for (const lV of Object.keys(VV)) lV in GV || kV.push(lV);
      return FV.sort(), kV.sort(), iV.sort(), {
        creates: FV,
        deletes: kV,
        updates: iV
      }
    }

    function kG(VV, GV) {
      var FV;
      const kV = {
          ...VV
        },
        iV = (0, cV.d)(GV),
        lV = (0, cV.d)(kV);
      if (AV.c in kV && AV.f in kV) {
        const VV = null !== iV && void 0 !== iV ? iV : AV.f,
          FV = VV === AV.c ? AV.f : AV.c;
        var fV;
        if (!(VV in kV)) kV[VV] = null !== (fV = GV[VV]) && void 0 !== fV ? fV : "";
        return delete kV[FV], kV
      }
      var KV;
      return iV && !(iV in kV) ? (lV || (kV[iV] = null !== (KV = GV[iV]) && void 0 !== KV ? KV : ""), kV) : (lV || iV || (kV[AV.c] = null !== (FV = kV[AV.c]) && void 0 !== FV ? FV : "", delete kV[AV.f]), kV)
    }

    function iG(VV, GV) {
      const FV = (0, cV.d)(GV),
        kV = AV.c in GV && AV.f in GV;
      return VV.filter((VV => !(0, cV.j)(VV) || (!!kV || FV !== VV)))
    }
    async function lG(VV, GV, kV) {
      const iV = VV.getLobbyFiles(),
        lV = (0, aV.p)(kV, (0, cV.q)(iV, GV)),
        fV = await VV.ensureJoined(GV),
        yV = (0, TV.A)(fV.docKey);
      if (fV.doc === lV) return;
      for (let FV = 0; FV < 100; FV++) {
        const FV = VV.getCollabSnapshot();
        if (FV && (0, TV.A)(FV.docKey) === yV && VV.getActivePath() === GV) {
          if (VV.replaceActiveDoc(yV, lV)) return;
          await (0, QV.J)(40)
        } else await (0, QV.J)(40)
      }
      const {
        ChangeSet: IV
      } = await FV.e(358).then((() => FV(54460))), dV = VV.getCollabSnapshot(), LV = dV && (0, TV.A)(dV.docKey) === yV ? dV : fV;
      await async function(VV, GV, FV, kV) {
        const iV = VV.of({
            from: 0,
            to: FV.length,
            insert: kV
          }, FV.length),
          lV = JSON.stringify([{
            clientID: GV.clientID,
            changes: iV.toJSON()
          }]),
          fV = (0, TV.A)(GV.docKey);
        lV.length <= TV.k ? KV.gameBridge.send("sendCodeCollab", {
          Cl: TV.d.Push,
          Ul: fV,
          Jl: GV.version,
          rl: lV
        }) : await (0, MV.postJsonWithMetricsCookiesAndJsonResponse)(`${GV.httpConfig.gsUrl}/code/collab-push`, XV.k["collab-push"].toBuffer({
          gameNameWithVariation: GV.httpConfig.gameNameWithVariation,
          lobbyName: GV.httpConfig.lobbyName,
          docKey: fV,
          version: GV.version,
          updates: lV
        }), {
          retries: 0
        })
      }(IV, LV, LV.doc, lV)
    }
    class fG {
      constructor(VV) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = VV
      }
      async writeLobbyFiles(VV) {
        const GV = {
            ...this.bridge.getLobbyFiles()
          },
          FV = {
            ...GV
          };
        for (const {
            path: lV,
            text: fV
          }
          of VV) FV[lV] = fV;
        if (!VV.every((VV => {
            let {
              path: GV,
              text: kV
            } = VV;
            return (0, aV.p)(kV, (0, cV.q)(FV, GV)) === kV
          }))) return !1;
        const kV = [];
        try {
          for (const {
              path: GV,
              text: FV
            }
            of VV) kV.push(GV), GV in this.bridge.getLobbyFiles() || (this.bridge.createFile(GV, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(GV, !0)), await lG(this.bridge, GV, FV)
        } catch (iV) {
          for (const VV of kV) VV in GV ? await lG(this.bridge, VV, GV[VV]).catch((GV => {
            console.error("World Code AI: couldn't put back", VV, GV)
          })) : this.bridge.deleteFile(VV);
          throw iV
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const VV = await (0, hV.o)(this.bridge.getStorageKey());
        return !!VV && (this.handle = VV, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(VV), !0)
      }
      async unlinkFolder() {
        const VV = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, hV.c)(VV), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const VV = this.bridge.getStorageKey(),
          GV = await (0, hV.n)(VV);
        return !!GV && (!!await (0, hV.e)(GV, "readwrite") && (this.handle = GV, this.linked = !0, await (0, hV.x)(VV, GV), await this.scaffoldLocalTypes(GV), !0))
      }
      scaffoldLocalTypes(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const kV = (await bV(GV)).map((VV => rV.g[VV])),
              iV = kV.map((VV => {
                var GV;
                return `${VV.name}:${Object.keys(null!==(GV=null===VV||void 0===VV?void 0:VV.files)&&void 0!==GV?GV:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === iV) return;
            const {
              ensureLocalBloxdTypes: lV
            } = await Promise.all([FV.e(117), FV.e(359), FV.e(366)]).then((() => FV(54817)));
            await lV(VV, kV), this.scaffoldedPluginNamesKey = iV
          } catch (kV) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", kV)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(VV) {
        this.handle && await this.scaffoldLocalTypes(this.handle, VV), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(VV)
      }
      async onDocTextChanged(VV, GV) {
        if (!this.handle) return;
        const FV = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [VV]: GV
        })];
        this.running && (this.pendingDocText.set(VV, GV), FV.push(this.flushDocTextToDisk())), await Promise.all(FV)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const VV = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const GV = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [FV, kV] of GV) this.lastSynced[FV] !== kV && (await (0, hV.G)(VV, FV, kV), this.lastSynced = {
              ...this.lastSynced,
              [FV]: kV
            })
          }
        } catch (GV) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", GV), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
        } finally {
          this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
        }
      }
      settleAfterApplying() {
        this.flushDocTextToDisk(), this.recheckDiskFiles()
      }
      async recheckDiskFiles() {
        if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
          this.recheckingDisk = !0;
          try {
            await this.onDiskFilesChanged(await (0, hV.s)(this.handle))
          } catch (VV) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", VV)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, hV.e)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const GV = this.bridge.getLobbyFiles(),
              FV = await (0, hV.s)(this.handle);
            for (const VV of Object.keys(GV).filter(WV.b)) {
              if (FV[VV] === hV.j) return void this.bridge.setMessage(`Move ${VV} outside the linked folder before syncing its placeholder.`, "warning");
              FV[VV] = WV.p
            }
            if (GG(FV, GV)) {
              for (const VV of Object.keys(GV).filter(WV.b)) await (0, hV.G)(this.handle, VV, WV.p);
              return this.lastSynced = {
                ...FV
              }, void this.beginWatch()
            }
            const kV = await this.promptReconcile(function(VV) {
              return null !== (0, cV.d)(VV)
            }(FV));
            if ("unlink" === kV) return void await this.unlinkFolder();
            if ("dismissed" === kV) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === kV) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(FV);
                for (const VV of Object.keys(GV).filter(WV.b)) await (0, hV.G)(this.handle, VV, WV.p);
                this.lastSynced = {
                  ...await (0, hV.s)(this.handle)
                }
              } else await (0, hV.J)(this.handle, GV), this.lastSynced = {
                ...GV
              }
            } catch (VV) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", VV), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(VV) {
        return await new Promise((GV => {
          const FV = [{
              choice: "local",
              Button: eV.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: eV.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: eV.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            kV = (0, JV.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, JV.jsx)(VG.d, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, JV.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: VV ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, JV.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: FV.filter((GV => "local" !== GV.choice || VV)).map((VV => {
                  let {
                    choice: FV,
                    Button: kV,
                    labelKey: lV,
                    descriptionKey: fV
                  } = VV;
                  return (0, JV.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, JV.jsx)(kV, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (VV => {
                          iV.tearDownNotification(), GV(VV)
                        })(FV)
                      },
                      children: this.bridge.t(`codeEditor:${lV}`)
                    }), (0, JV.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${fV}`)
                    })]
                  }, FV)
                }))
              })]
            }),
            iV = CV.NotificationProvider.showCustomPopup({
              body: kV,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: PV.c
            });
          iV.getResult().then((VV => {
            "notificationTornDown" === VV && GV("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, hV.B)(this.handle, (VV => {
          this.onDiskFilesChanged(VV)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (VV) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", VV)
        }
      }
      async onDiskFilesChanged(VV) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const GV = this.bridge.getLobbyFiles();
        let FV = kG(VV, this.lastSynced);
        for (const lV in GV)
          if ((0, WV.b)(lV) && FV[lV] === hV.j) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const kV = Object.keys(FV).filter((VV => (0, WV.b)(VV) && !(VV in GV)));
        kV.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const lV of Object.keys(GV).filter(WV.b))(lV in FV || kV.length > 0 || !(lV in this.lastSynced)) && (FV[lV] = WV.p);
        if (!GG(FV, VV)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(VV, FV), FV = kG(await (0, hV.s)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!GG(FV, this.lastSynced)) {
          this.applying = !0;
          try {
            const VV = FG(this.lastSynced, FV);
            if (await this.pushDiskDeltaToLobby(FV, GV), null !== this.lastLobbySeen)
              for (const FV of [...VV.creates, ...VV.updates, ...VV.deletes])(0, WV.b)(FV) || (FV in GV ? this.lastLobbySeen[FV] = GV[FV] : delete this.lastLobbySeen[FV]);
            this.lastSynced = {
              ...FV
            }
          } catch (iV) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", iV), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(VV, GV) {
        if (this.handle) {
          for (const FV of Object.keys(VV)) FV in GV || await (0, hV.t)(this.handle, FV);
          for (const [FV, kV] of Object.entries(GV)) VV[FV] !== kV && await (0, hV.G)(this.handle, FV, kV)
        }
      }
      async applyRemoteTreeToDisk(VV) {
        if (!this.handle) return;
        const GV = this.lastLobbySeen;
        if (null === GV) return void(this.lastLobbySeen = {
          ...VV
        });
        const FV = Object.keys(VV).filter((FV => GV[FV] !== VV[FV])),
          kV = Object.keys(GV).filter((GV => !(GV in VV)));
        if (0 !== FV.length || 0 !== kV.length) {
          this.applying = !0;
          try {
            for (const GV of [...kV, ...FV]) try {
              if (GV in VV) await (0, hV.G)(this.handle, GV, VV[GV]), this.lastSynced = {
                ...this.lastSynced,
                [GV]: VV[GV]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [GV]: VV[GV]
              };
              else {
                await (0, hV.t)(this.handle, GV);
                const VV = {
                  ...this.lastSynced
                };
                delete VV[GV], this.lastSynced = VV;
                const FV = {
                  ...this.lastLobbySeen
                };
                delete FV[GV], this.lastLobbySeen = FV
              }
            } catch (iV) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", iV), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(VV, GV) {
        const FV = function(VV, GV) {
          const FV = (0, cV.d)(VV),
            kV = (0, cV.d)(GV);
          return FV && kV && FV !== kV ? {
            from: FV,
            to: kV
          } : null
        }(VV, GV);
        return !!FV && (this.bridge.renameFile(FV.from, FV.to), await this.bridge.waitForLobbyPath(FV.to, !0), !0)
      }
      async applyLocalTreeToLobby(VV) {
        var GV;
        const FV = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), VV);
        const kV = this.bridge.getLobbyFiles(),
          iV = FG(kV, VV),
          lV = iG(iV.deletes, kV);
        for (const IV of iV.creates)(0, WV.b)(IV) || (this.bridge.createFile(IV, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(IV, !0));
        for (const IV of lV)(0, WV.b)(IV) || (this.bridge.deleteFile(IV), await this.bridge.waitForLobbyPath(IV, !1));
        if (!(0, cV.d)(this.bridge.getLobbyFiles()) && !(0, cV.d)(VV)) {
          if (this.bridge.createFile(AV.c, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(AV.c, !0), !this.handle) return;
          await (0, hV.G)(this.handle, AV.c, ""), VV = {
            ...VV,
            [AV.c]: ""
          }
        }
        const fV = this.bridge.getLobbyFiles();
        for (const IV of Object.keys(VV))(0, WV.b)(IV) || fV[IV] !== VV[IV] && await lG(this.bridge, IV, VV[IV]);
        const KV = this.bridge.getLobbyFiles(),
          yV = FV in KV ? FV : null !== (GV = (0, cV.d)(KV)) && void 0 !== GV ? GV : AV.c;
        await this.bridge.ensureJoined(yV)
      }
      async pushDiskDeltaToLobby(VV, GV) {
        const FV = this.bridge.getActivePath(),
          kV = await this.renameLobbyEntryIfSwitched(GV, VV) ? this.bridge.getLobbyFiles() : GV,
          iV = FG(this.lastSynced, VV),
          lV = iG(iV.deletes, kV).filter((VV => VV in kV));
        for (const fV of iV.creates)(0, WV.b)(fV) || (fV in this.bridge.getLobbyFiles() || (this.bridge.createFile(fV, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(fV, !0)), await lG(this.bridge, fV, VV[fV]));
        for (const fV of lV)(0, WV.b)(fV) ? await this.bridge.deleteSchematic(fV) : (this.bridge.deleteFile(fV), await this.bridge.waitForLobbyPath(fV, !1));
        for (const fV of iV.updates)(0, WV.b)(fV) || await lG(this.bridge, fV, VV[fV]);
        FV in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== FV && await this.bridge.ensureJoined(FV)
      }
    }
    var KG = FV(1572);

    function yG() {
      const {
        websocketUrl: VV,
        gameNameWithVariation: GV,
        lobbyName: FV
      } = KV.gameBridge.latest("connectedGame");
      return {
        gsUrl: KG.clientSideServerUrls.getHttpUrlFromWebSocketUrl(VV),
        gameNameWithVariation: GV,
        lobbyName: FV
      }
    }
    async function IG(VV) {
      const {
        gsUrl: GV,
        gameNameWithVariation: FV,
        lobbyName: kV
      } = yG();
      return await (0, MV.postBinaryWithMetricsCookiesAndCustomResponse)(`${GV}/code/schematics`, XV.Eb.schematics.toBuffer({
        gameNameWithVariation: FV,
        lobbyName: kV,
        request: JSON.stringify(VV)
      }), {
        retries: 0
      }, MV.HttpPayloadType.json)
    }
    var dG = FV(453),
      XG = FV(2351),
      MG = FV(38867);

    function LG(VV) {
      let {
        path: GV,
        revision: FV
      } = VV;
      const [iV, lV] = (0, kV.useState)(""), [fV, KV] = (0, kV.useState)(!1), [yV, IV] = (0, kV.useState)(0);
      return (0, kV.useEffect)((() => {
        let VV = !1;
        return lV(""), KV(!1), IG({
          action: "preview",
          path: GV
        }).then((GV => {
          VV || lV(`data:image/webp;base64,${GV.previewBase64}`)
        })).catch((GV => {
          console.error("Could not load schematic preview", GV), VV || KV(!0)
        })), () => {
          VV = !0
        }
      }), [GV, FV, yV]), (0, JV.jsxs)("div", {
        className: "SchematicPreview",
        children: [iV && (0, JV.jsx)("img", {
          src: iV,
          alt: `Preview of ${GV}`
        }), !iV && !fV && (0, JV.jsx)(wV.c, {
          loaderType: "Secondary"
        }), fV && (0, JV.jsxs)(JV.Fragment, {
          children: [(0, JV.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, JV.jsx)(eV.d, {
            onClick: () => {
              IV(yV + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var jG = FV(6088);

    function RG(VV) {
      var GV;
      let {
        initialPath: FV,
        onChanged: iV,
        onClose: lV
      } = VV;
      const fV = "" === FV,
        [KV, yV] = (0, kV.useState)(null),
        [IV, dV] = (0, kV.useState)(FV),
        [XV, LV] = (0, kV.useState)(!1),
        [jV, RV] = (0, kV.useState)(!1),
        [gV, YV] = (0, kV.useState)(null),
        [wV, oV] = (0, kV.useState)(!1),
        [OV, tV] = (0, kV.useState)(""),
        qV = (0, kV.useRef)(null),
        AV = (0, kV.useRef)(!1),
        TV = (0, kV.useRef)(!0);
      (0, kV.useEffect)((() => (TV.current = !0, IG({
        action: "state"
      }).then((VV => {
        TV.current && yV(VV)
      })).catch((VV => {
        console.error("Could not load schematic assets", VV), TV.current && tV("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        TV.current = !1
      })), []);
      const cV = null === KV || void 0 === KV ? void 0 : KV.assets[FV],
        pV = Object.keys(null !== (GV = null === KV || void 0 === KV ? void 0 : KV.assets) && void 0 !== GV ? GV : {}).length,
        aV = IV.trim(),
        BV = aV ? (0, WV.b)(aV) ? null !== KV && void 0 !== KV && KV.assets[aV] && (fV || aV !== FV) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        mV = !!aV && !BV && (fV ? pV < WV.f : aV !== FV),
        DV = wV || !KV;
      async function CV(VV) {
        if (!AV.current && TV.current) {
          AV.current = !0, oV(!0), tV("");
          try {
            const GV = await IG({
              ...VV,
              expectedRevision: KV.revision
            });
            iV(GV), TV.current && lV()
          } catch (FV) {
            var GV;
            if (console.error("Schematic asset operation failed", FV), TV.current) tV(FV instanceof dG.e ? null !== (GV = FV.errorMessageForUser) && void 0 !== GV ? GV : FV.message : String(FV));
            try {
              const VV = await IG({
                action: "state"
              });
              iV(VV), TV.current && yV(VV)
            } catch (kV) {
              console.error("Could not refresh schematic assets", kV)
            }
          } finally {
            AV.current = !1, TV.current && oV(!1)
          }
        }
      }
      return (0, JV.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, JV.jsx)(VG.d, {
          children: fV ? "New schematic" : XV ? "Rename schematic" : "Schematic"
        }), OV && (0, JV.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: OV
        }), !KV && !OV && (0, JV.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, JV.jsxs)("fieldset", {
          disabled: DV,
          children: [fV || XV ? (0, JV.jsxs)("label", {
            className: "SchematicField",
            children: [(0, JV.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, JV.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, JV.jsx)(XG.c, {
                className: "InputGenericPopupInput",
                defaultValue: FV,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: dV
              }, XV ? "rename" : "create")
            })]
          }) : (0, JV.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: FV
          }), (fV || XV) && BV && (0, JV.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: BV
          }), fV ? (0, JV.jsxs)(JV.Fragment, {
            children: [pV >= WV.f && (0, JV.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", WV.f, " maximum)."]
            }), jV ? (0, JV.jsxs)(JV.Fragment, {
              children: [(0, JV.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, JV.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": DV || !mV,
                children: (0, JV.jsx)(MG.d, {
                  loading: null === gV,
                  schematics: null !== gV && void 0 !== gV ? gV : [],
                  disableAutoExport: !0,
                  onSchematicPicked: VV => {
                    !DV && mV && CV({
                      action: "profile",
                      path: aV,
                      schematicId: VV.schematicId
                    })
                  }
                })
              }), (0, JV.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, JV.jsx)(eV.d, {
                  className: "InputGenericPopupButton",
                  disabled: DV,
                  onClick: () => {
                    RV(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, JV.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, JV.jsx)(eV.d, {
                className: "InputGenericPopupButton",
                disabled: DV || !mV,
                onClick: () => {
                  (0, jG.d)(qV.current)
                },
                children: "Upload Schematic"
              }), (0, JV.jsx)(eV.d, {
                className: "InputGenericPopupButton",
                disabled: DV || !mV,
                onClick: () => {
                  !async function() {
                    if (RV(!0), tV(""), !gV) try {
                      const VV = await (0, MV.postJsonWithMetricsCookiesAndJsonResponse)(`${KG.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      TV.current && YV(VV)
                    } catch (VV) {
                      console.error("Could not load profile schematics", VV), TV.current && (RV(!1), tV("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, JV.jsx)("input", {
              ref: qV,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: VV => {
                var GV;
                const FV = null === (GV = VV.target.files) || void 0 === GV ? void 0 : GV[0];
                if (VV.target.value = "", !FV) return;
                if (FV.size > WV.j) return void tV("The schematic file is too large.");
                const kV = aV;
                oV(!0);
                const iV = new FileReader;
                iV.onload = () => {
                  CV({
                    action: "upload",
                    path: kV,
                    base64: String(iV.result).split(",")[1]
                  })
                }, iV.onerror = () => {
                  console.error("Could not read schematic file", iV.error), TV.current && (oV(!1), tV("Could not read the selected file."))
                }, iV.readAsDataURL(FV)
              }
            })]
          }) : cV ? (0, JV.jsxs)(JV.Fragment, {
            children: [!XV && (0, JV.jsx)(LG, {
              path: FV,
              revision: KV.revision
            }), !XV && (0, JV.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(cV.byteSize / 1024), " KB \xb7 ", cV.dimensions.join(" \xd7 "), " blocks"]
            }), (0, JV.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: XV ? (0, JV.jsxs)(JV.Fragment, {
                children: [(0, JV.jsx)(eV.d, {
                  className: "InputGenericPopupButton",
                  disabled: DV || !mV,
                  onClick: () => {
                    CV({
                      action: "rename",
                      path: FV,
                      newPath: aV
                    })
                  },
                  children: "Rename"
                }), (0, JV.jsx)(eV.d, {
                  className: "InputGenericPopupButton",
                  disabled: DV,
                  onClick: () => {
                    LV(!1), dV(FV)
                  },
                  children: "Cancel"
                })]
              }) : (0, JV.jsxs)(JV.Fragment, {
                children: [(0, JV.jsx)(eV.d, {
                  className: "InputGenericPopupButton",
                  disabled: DV,
                  onClick: () => {
                    LV(!0)
                  },
                  children: "Rename"
                }), (0, JV.jsx)(eV.N, {
                  className: "InputGenericPopupButton",
                  disabled: DV,
                  onClick: () => {
                    CV({
                      action: "remove",
                      path: FV
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : KV && (0, JV.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function eG(VV) {
      if ("string" !== typeof VV) return null;
      try {
        const GV = JSON.parse(VV);
        return (0, cV.l)(null === GV || void 0 === GV ? void 0 : GV.worldCodeEngine) && "boolean" === typeof GV.engineLocked && function(VV) {
          if (null === VV) return !0;
          const GV = null === VV || void 0 === VV ? void 0 : VV.location;
          return "string" === typeof(null === VV || void 0 === VV ? void 0 : VV.reason) && (null === GV || "string" === typeof(null === GV || void 0 === GV ? void 0 : GV.path) && Number.isInteger(GV.line))
        }(GV.fallback) ? GV : (console.error("[CodeCollab] Malformed engine settings", VV), null)
      } catch (GV) {
        return console.error("[CodeCollab] Failed to parse engine settings", GV), null
      }
    }

    function gG(VV) {
      let {
        length: GV,
        worldCodeOtherFilesLength: FV
      } = VV;
      const {
        t: kV,
        selectedLanguage: iV
      } = (0, tV.D)(), lV = void 0 !== FV, fV = lV ? (yV = FV, (KV = GV) >= (0, aV.E)(yV) ? "full" : KV + yV >= 48e4 ? "counter" : "none") : function(VV) {
        return VV >= aV.f ? "full" : VV >= 3e4 ? "counter" : "none"
      }(GV);
      var KV, yV;
      const IV = "full" === fV ? lV ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        dV = (0, tV.p)(iV.code, IV),
        XV = (lV ? aV.K : aV.f).toLocaleString(dV),
        MV = lV ? GV + FV : GV;
      return (0, JV.jsxs)(JV.Fragment, {
        children: ["counter" === fV && (0, JV.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: kV(IV, {
            length: MV.toLocaleString(dV),
            max: XV
          })
        }), (0, JV.jsx)("div", {
          className: "full" === fV ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === fV && kV(IV, {
            max: XV
          })
        })]
      })
    }

    function YG(VV) {
      let {
        fallback: GV,
        onGoToLine: FV
      } = VV;
      const {
        t: kV
      } = (0, tV.D)(), {
        location: iV
      } = GV;
      return (0, JV.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [kV("codeEditorEngine:notice", {
          reason: GV.reason
        }), iV && (0, JV.jsxs)(JV.Fragment, {
          children: [" ", (0, JV.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              FV(iV.path, iV.line)
            },
            children: kV("codeEditorEngine:goToLine", {
              line: String(iV.line)
            })
          })]
        })]
      })
    }
    var wG = FV(42491),
      oG = FV(8022),
      OG = FV(42550),
      tG = FV(6816),
      qG = FV(42554),
      AG = FV(42558),
      TG = FV(42566),
      cG = FV(42570),
      pG = FV(89),
      aG = FV(1186),
      BG = FV(42576);
    const mG = ["chat", "console", "worldView", "docs", "ai"],
      DG = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      CG = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      UG = ["left", "right", "top", "bottom"];

    function JG(VV) {
      return {
        ids: [VV],
        active: VV
      }
    }
    const EG = {
      left: [JG("chat")],
      right: [JG("worldView"), JG("docs"), JG("ai")],
      top: [],
      bottom: [JG("console")]
    };

    function uG(VV) {
      return "left" === VV || "right" === VV
    }

    function rG(VV, GV) {
      return UG.find((FV => VV[FV].some((VV => VV.ids.includes(GV)))))
    }

    function ZG(VV, GV) {
      return VV[rG(VV, GV)].find((VV => VV.ids.includes(GV)))
    }

    function WG(VV, GV) {
      return Object.fromEntries(UG.map((FV => [FV, VV[FV].map(GV).filter((VV => VV.ids.length > 0))])))
    }

    function vG(VV, GV) {
      const FV = VV.ids.indexOf(GV);
      if (-1 === FV) return VV;
      const kV = VV.ids.filter((VV => VV !== GV));
      return {
        ids: kV,
        active: VV.active === GV ? kV[Math.min(FV, kV.length - 1)] : VV.active
      }
    }

    function SG(VV, GV, FV) {
      if ("join" in FV) return FV.join === GV ? VV : WG(VV, (VV => {
        const kV = vG(VV, GV);
        return kV.ids.includes(FV.join) ? {
          ids: [...kV.ids, GV],
          active: GV
        } : kV
      }));
      const kV = WG(VV, (VV => vG(VV, GV)));
      return kV[FV.dock].push(JG(GV)), kV
    }

    function PG(VV, GV) {
      return ZG(VV, GV).active === GV ? VV : WG(VV, (VV => VV.ids.includes(GV) ? {
        ...VV,
        active: GV
      } : VV))
    }

    function HG(VV, GV) {
      return WG(VV, (VV => {
        const FV = VV.ids.filter((VV => GV.includes(VV)));
        return {
          ids: FV,
          active: FV.includes(VV.active) ? VV.active : FV[0]
        }
      }))
    }

    function nG(VV, GV) {
      return UG.every((FV => VV[FV].length === GV[FV].length && VV[FV].every(((VV, kV) => {
        const iV = GV[FV][kV];
        return VV.active === iV.active && VV.ids.length === iV.ids.length && VV.ids.every(((VV, GV) => iV.ids[GV] === VV))
      }))))
    }
    const xG = new TG.c("codeEditorPanelDocks", EG, (function(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const GV = new Set,
        FV = Object.fromEntries(UG.map((FV => {
          const kV = VV[FV],
            iV = (Array.isArray(kV) ? kV : []).flatMap((VV => {
              if ("object" !== typeof VV || null === VV) return [];
              const {
                ids: FV,
                active: kV
              } = VV, iV = (Array.isArray(FV) ? FV : []).filter((VV => !(!mG.includes(VV) || GV.has(VV)) && (GV.add(VV), !0)));
              return 0 === iV.length ? [] : [{
                ids: iV,
                active: iV.includes(kV) ? kV : iV[0]
              }]
            }));
          return [FV, iV]
        })));
      for (const kV of mG) GV.has(kV) || FV[rG(EG, kV)].push(JG(kV));
      return FV
    }));

    function sG(VV) {
      xG.set(PG(xG.get(), VV))
    }

    function NG(VV) {
      let {
        ids: GV,
        front: FV,
        closers: kV,
        activate: iV,
        onPress: lV,
        consumeClick: fV
      } = VV;
      const {
        t: KV
      } = (0, tV.D)();
      return (0, JV.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: GV.map((VV => {
          const GV = KV(DG[VV]),
            yV = kV[VV],
            IV = "worldView" === VV && VV !== FV;
          return (0, JV.jsxs)("div", {
            className: OV()("PanelTab", {
              Front: VV === FV,
              Closable: !!yV,
              Paused: IV
            }),
            children: [(0, JV.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": VV === FV,
              "data-pad-tab": !0,
              "data-pad-selected": VV === FV ? "true" : "false",
              "data-pad-key": `panelTab-${VV}`,
              onPointerDown: lV && (GV => {
                lV(VV, GV)
              }),
              onClick: () => {
                fV() || iV(VV)
              },
              children: [lV && (0, JV.jsx)(mV.e, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, JV.jsx)(mV.e, {
                name: IV ? "pause" : CG[VV]
              }), (0, JV.jsx)("span", {
                className: "PanelTabTitle",
                children: IV ? KV("codeEditorPanels:worldPaused") : GV
              })]
            }), yV && (0, JV.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": KV("codeEditorPanels:closeTab", {
                panel: GV
              }),
              onClick: yV,
              children: (0, JV.jsx)(mV.e, {
                name: "xmark"
              })
            })]
          }, VV)
        }))
      })
    }
    const zG = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      bG = ["ai", "docs"];

    function hG(VV) {
      return VV.includes("console") ? "max(10rem, 45%)" : VV.some((VV => bG.includes(VV))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function QG(VV) {
      let {
        id: GV,
        host: FV,
        front: iV
      } = VV;
      const lV = (0, kV.useRef)(null);
      return (0, kV.useLayoutEffect)((() => {
        const VV = lV.current;
        return VV.appendChild(FV), () => {
          VV.removeChild(FV)
        }
      }), [FV]), (0, JV.jsx)("div", {
        ref: lV,
        className: OV()("CodeEditorPanelSlot", {
          Behind: !iV
        }),
        "data-panel-id": GV
      })
    }

    function VF(VV) {
      let {
        dock: GV,
        groups: FV,
        groupKey: kV,
        size: iV,
        hostFor: lV,
        closers: fV,
        worldExpanded: KV,
        movable: yV,
        onPress: IV,
        consumeClick: dV,
        activate: XV,
        hint: MV
      } = VV;
      const jV = uG(GV),
        RV = FV.some((VV => "worldView" === VV.active)),
        eV = RV && KV,
        gV = VV => FV.some((GV => GV.ids.includes(VV)));
      return (0, JV.jsx)(BG.e, {
        side: GV,
        defaultSize: iV,
        covers: eV ? "always" : gV("worldView") || gV("ai") ? "narrow" : void 0,
        className: OV()({
          HoldsWorld: gV("worldView")
        }),
        children: (0, JV.jsx)("div", {
          className: OV()("CodeEditorDock", jV ? "Vertical" : "Horizontal", {
            WorldInFront: RV,
            WorldExpanded: eV,
            Movable: yV
          }),
          "data-dock": GV,
          children: FV.map(((VV, GV) => {
            const iV = GV === FV.length - 1,
              KV = VV.active,
              RV = VV.ids.length > 1,
              eV = "worldView" === KV && !RV && jV ? void 0 : 100 / FV.length + "%";
            return (0, JV.jsx)(BG.e, {
              side: iV ? void 0 : jV ? "top" : "left",
              defaultSize: iV ? void 0 : eV,
              onClose: RV ? void 0 : fV[KV],
              className: OV()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === KV,
                Tabbed: RV
              }),
              children: (0, JV.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": KV,
                children: [RV && (0, JV.jsx)(NG, {
                  ids: VV.ids,
                  front: KV,
                  closers: fV,
                  activate: XV,
                  onPress: yV ? IV : void 0,
                  consumeClick: dV
                }), (0, JV.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: VV.ids.map((VV => (0, JV.jsx)(QG, {
                    id: VV,
                    host: lV(VV),
                    front: VV === KV
                  }, VV)))
                }), (null === MV || void 0 === MV ? void 0 : MV.front) === KV && (0, JV.jsx)(LV.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: MV.content
                })]
              })
            }, kV(VV))
          }))
        })
      })
    }
    const GF = 40,
      FF = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function kF(VV) {
      return [VV.left + VV.width / 2, VV.top + VV.height / 2]
    }

    function iF(VV) {
      const [GV, FV] = kF(VV);
      return {
        left: GV - 70,
        top: FV - 70,
        width: 140,
        height: 140
      }
    }

    function lF(VV, GV) {
      const {
        left: FV,
        top: kV,
        width: iV,
        height: lV
      } = VV;
      return GV ? {
        left: FV,
        top: kV + lV / 2,
        width: iV,
        height: lV / 2
      } : {
        left: FV + iV / 2,
        top: kV,
        width: iV / 2,
        height: lV
      }
    }

    function fF(VV, GV) {
      let {
        main: FV,
        centre: kV
      } = GV;
      if (uG(VV)) {
        const GV = .3 * kV.width;
        return {
          left: "left" === VV ? kV.left : kV.left + kV.width - GV,
          top: FV.top,
          width: GV,
          height: FV.height
        }
      }
      const iV = .3 * kV.height;
      return {
        left: kV.left,
        top: "top" === VV ? kV.top : kV.top + kV.height - iV,
        width: kV.width,
        height: iV
      }
    }

    function KF(VV, GV, FV, kV) {
      return uG(VV) ? FV.codeWidth + kV - GV.width < 280 : FV.code.height + kV - GV.height < 160
    }

    function yF(VV, GV, FV) {
      const [kV, iV] = kF(GV), lV = VV.filter((VV => "worldView" !== VV));
      let fV = null,
        KV = 1 / 0;
      for (const yV of lV.length > 0 ? lV : VV) {
        const VV = FV.groups[yV];
        if (VV) {
          const [GV, FV] = kF(VV), lV = Math.hypot(GV - kV, FV - iV);
          lV < KV && (fV = yV, KV = lV)
        }
      }
      return fV
    }

    function IF(VV, GV, FV, kV) {
      const iV = HG(VV, GV),
        lV = UG.flatMap((VV => iV[VV].filter((VV => !VV.ids.includes(FV))).map((VV => VV.active)))),
        fV = VV => iV[VV].filter((VV => VV.ids.some((VV => VV !== FV)))).length + 1,
        KV = rG(VV, FV),
        yV = 1 === iV[KV].length && 1 === iV[KV][0].ids.length && !!kV.docks[KV],
        IV = VV => yV && uG(VV) === uG(KV) ? uG(VV) ? kV.docks[KV].width : kV.docks[KV].height : 0,
        dV = iV[KV].some((VV => 1 === VV.ids.length && VV.ids[0] === FV)),
        XV = VV => {
          const GV = kV.docks[VV];
          if (!GV || VV === KV && dV) return !1;
          const lV = ((VV, GV) => {
            const lV = iV[VV].findIndex((VV => VV.ids.includes("worldView"))),
              fV = iV[VV][lV],
              KV = null === fV || void 0 === fV ? void 0 : fV.ids.filter((VV => VV !== FV));
            return uG(VV) && "worldView" !== FV && "worldView" === (null === KV || void 0 === KV ? void 0 : KV.join()) ? 1 === fV.ids.length && lV < iV[VV].length - 1 ? kV.groups.worldView.height : Math.min(9 * GV.width / 16, GV.height / 2) : 0
          })(VV, GV);
          return ((uG(VV) ? GV.height : GV.width) - lV) / (fV(VV) - (lV > 0 ? 1 : 0)) < 160
        },
        MV = [],
        LV = (lV, fV) => {
          var KV;
          fV ? MV.push({
            ...lV,
            place: {
              join: fV
            },
            preview: kV.groups[fV],
            keepsCodeRoom: !0
          }) : (KV = lV.place, nG(HG(SG(VV, FV, KV), GV), iV) || MV.push({
            ...lV,
            keepsCodeRoom: !1
          }))
        },
        [jV, RV] = kF(kV.main),
        [eV, gV] = kF(kV.code),
        YV = {
          left: [kV.main.left + 10 + 20, RV],
          right: [kV.main.left + kV.main.width - 10 - 20, RV],
          top: [jV, kV.main.top + 10 + 20],
          bottom: [jV, kV.main.top + kV.main.height - 10 - 20]
        };
      for (const wV of UG) {
        const VV = {
            dock: wV
          },
          GV = kV.docks[wV],
          FV = fV(wV) > 1 && GV ? lF(GV, uG(wV)) : fF(wV, kV),
          KV = (0 === iV[wV].length ? KF(wV, FV, kV, IV(wV)) : XV(wV)) ? yF(lV, FV, kV) : null,
          [yV, dV] = FF[wV];
        LV({
          key: `edge-${wV}`,
          kind: "edge",
          arrow: wV,
          x: YV[wV][0],
          y: YV[wV][1],
          place: VV,
          preview: FV
        }, KV), LV({
          key: `compass-${wV}`,
          kind: "compass",
          arrow: wV,
          x: eV + 44 * yV,
          y: gV + 44 * dV,
          place: VV,
          preview: FV
        }, KV)
      }
      for (const wV of lV) {
        const VV = kV.groups[wV];
        if (VV) {
          const [GV, FV] = kF(VV);
          MV.push({
            key: `tab-${wV}`,
            kind: "tab",
            arrow: null,
            x: GV,
            y: FV,
            place: {
              join: wV
            },
            preview: VV,
            keepsCodeRoom: !1
          })
        }
      }
      return MV
    }

    function dF(VV, GV, FV) {
      var kV, iV;
      return null !== (kV = null !== (iV = VV.find((VV => Math.abs(GV - VV.x) <= 20 && Math.abs(FV - VV.y) <= 20))) && void 0 !== iV ? iV : VV.find((VV => "tab" === VV.kind && (VV => {
        let {
          left: kV,
          top: iV,
          width: lV,
          height: fV
        } = VV;
        return GV >= kV && GV <= kV + lV && FV >= iV && FV <= iV + fV
      })(VV.preview)))) && void 0 !== kV ? kV : null
    }
    const XF = {
      left: {
        name: "arrow-left"
      },
      right: {
        name: "arrow-left",
        flip: "horizontal"
      },
      top: {
        name: "arrow-up"
      },
      bottom: {
        name: "arrow-up",
        flip: "vertical"
      }
    };

    function MF(VV) {
      let {
        drag: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), {
        main: kV,
        guides: iV,
        target: lV
      } = GV, fV = VV => ({
        left: VV.left - kV.left,
        top: VV.top - kV.top,
        width: VV.width,
        height: VV.height
      }), KV = iV.some((VV => "compass" === VV.kind)), yV = GV.x - kV.left > kV.width - 200;
      return (0, JV.jsxs)("div", {
        className: "PanelDockGuides",
        children: [lV && (0, JV.jsx)("div", {
          className: "PanelDockPreview",
          style: fV(lV.preview)
        }), KV && (0, JV.jsx)(LV.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: fV(iF(GV.code))
        }), iV.map((VV => {
          const GV = VV.arrow && XF[VV.arrow];
          return (0, JV.jsxs)("div", {
            className: OV()("PanelDockGuide", `PanelDockGuide-${VV.kind}`, {
              Targeted: VV === lV
            }),
            style: fV({
              left: VV.x - 20,
              top: VV.y - 20,
              width: GF,
              height: GF
            }),
            children: [GV && (0, JV.jsx)(mV.e, {
              name: GV.name,
              flip: GV.flip
            }), !GV && (0, JV.jsx)(mV.e, {
              name: "layer-group"
            })]
          }, VV.key)
        })), (0, JV.jsxs)(LV.e, {
          level: 2,
          className: OV()("PanelDockDragLabel", {
            Left: yV
          }),
          style: {
            left: GV.x - kV.left,
            top: GV.y - kV.top
          },
          children: [FV(DG[GV.id]), lV && "join" in lV.place && (0, JV.jsx)("div", {
            className: "PanelDockDragNote",
            children: FV(lV.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: FV(DG[lV.place.join])
            })
          })]
        })]
      })
    }
    var LF = FV(60),
      jF = FV(2208),
      RF = FV(2423);

    function eF(VV, GV) {
      (0, kV.useEffect)((() => {
        if (!VV) return;
        const FV = VV => {
          if ("Escape" === VV.key) {
            if (!(0, jF.r)(GV)) return;
            VV.stopPropagation(), VV.preventDefault(), GV()
          } else FV = VV.code, Object.entries(YV.y).some((VV => {
            let [GV, kV] = VV;
            const iV = LF.d[GV];
            return iV.includes("ui") && !iV.includes("core") && kV.includes(FV)
          })) && !(0, RF.isTextEntry)(VV.target) && VV.preventDefault();
          var FV
        };
        window.addEventListener("keydown", FV, !0);
        const kV = (0, jF.m)(GV);
        return () => {
          window.removeEventListener("keydown", FV, !0), kV()
        }
      }), [VV, GV])
    }

    function gF(VV) {
      const {
        left: GV,
        top: FV,
        width: kV,
        height: iV
      } = VV.getBoundingClientRect();
      return {
        left: GV,
        top: FV,
        width: kV,
        height: iV
      }
    }

    function YF(VV) {
      var GV, FV;
      const kV = gF(VV.querySelector(".CodeEditorCentreRow")),
        iV = {
          main: gF(VV),
          centre: gF(VV.querySelector(".CodeEditorCentre")),
          code: kV,
          codeWidth: kV.width - (null !== (GV = null === (FV = VV.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === FV ? void 0 : FV.getBoundingClientRect().width) && void 0 !== GV ? GV : 0),
          docks: {},
          groups: {}
        };
      for (const lV of VV.querySelectorAll("[data-dock]")) iV.docks[lV.dataset.dock] = gF(lV);
      for (const lV of VV.querySelectorAll("[data-group-front]")) iV.groups[lV.dataset.groupFront] = gF(lV);
      return iV
    }

    function wF(VV, GV, FV) {
      const [iV, lV] = (0, kV.useState)(null), fV = (0, kV.useRef)({
        layout: VV,
        shown: GV,
        onDrop: FV
      });
      fV.current = {
        layout: VV,
        shown: GV,
        onDrop: FV
      };
      const KV = (0, kV.useRef)(null),
        yV = (0, kV.useRef)(!1);
      eF(null !== iV, (0, kV.useCallback)((() => {
        var VV;
        null === (VV = KV.current) || void 0 === VV || VV.call(KV)
      }), []));
      const IV = (0, kV.useCallback)(((VV, GV) => {
        if (0 !== GV.button || KV.current) return;
        GV.preventDefault();
        const FV = GV.currentTarget,
          kV = FV.closest(".CodeEditorMainArea"),
          {
            pointerId: iV,
            clientX: IV,
            clientY: dV
          } = GV;
        let XV = null;
        yV.current = !1;
        const MV = GV => {
            if (GV.pointerId === iV) {
              if (!XV) {
                if (Math.hypot(GV.clientX - IV, GV.clientY - dV) < 6) return;
                const {
                  layout: FV,
                  shown: iV
                } = fV.current, lV = YF(kV);
                XV = {
                  id: VV,
                  x: 0,
                  y: 0,
                  main: lV.main,
                  code: lV.code,
                  guides: IF(FV, iV, VV, lV),
                  target: null
                }, yV.current = !0
              }
              GV.preventDefault(), XV = {
                ...XV,
                x: GV.clientX,
                y: GV.clientY,
                target: dF(XV.guides, GV.clientX, GV.clientY)
              }, lV(XV)
            }
          },
          LV = GV => {
            if (GV.pointerId !== iV) return;
            const FV = XV && dF(XV.guides, GV.clientX, GV.clientY);
            eV(), RV(), FV && fV.current.onDrop(VV, FV.place, FV.keepsCodeRoom)
          },
          jV = VV => {
            VV.pointerId === iV && gV()
          },
          RV = () => {
            setTimeout((() => {
              yV.current = !1
            }))
          },
          eV = () => {
            KV.current = null, window.removeEventListener("pointermove", MV), window.removeEventListener("pointerup", LV), window.removeEventListener("lostpointercapture", jV), FV.isConnected && FV.hasPointerCapture(iV) && FV.releasePointerCapture(iV), lV(null)
          },
          gV = () => {
            eV(), yV.current && window.addEventListener("pointerup", RV, {
              once: !0
            })
          };
        KV.current = gV, FV.setPointerCapture(iV), window.addEventListener("pointermove", MV), window.addEventListener("pointerup", LV), window.addEventListener("lostpointercapture", jV)
      }), []);
      return {
        drag: iV,
        press: IV,
        consumeClick: (0, kV.useCallback)((() => yV.current), [])
      }
    }

    function oF() {
      const VV = (0, aG.g)(BG.g),
        [GV, FV] = (0, TG.x)(xG),
        kV = VV ? EG : GV,
        iV = nG(kV, EG) ? null : () => {
          FV(EG)
        };
      return {
        narrow: VV,
        layout: kV,
        setLayout: FV,
        reset: iV
      }
    }

    function OF(VV) {
      const {
        layout: GV
      } = oF();
      return function(VV, GV) {
        const FV = HG(VV, GV);
        return UG.flatMap((VV => FV[VV].map((VV => VV.active))))
      }(GV, VV)
    }

    function tF(VV) {
      let {
        panels: GV,
        worldExpanded: FV,
        children: iV
      } = VV;
      const {
        t: lV
      } = (0, tV.D)(), {
        narrow: fV,
        layout: KV,
        setLayout: yV
      } = oF(), IV = !fV && !FV, dV = mG.filter((VV => !1 !== GV[VV])), XV = VV => GV[VV], [MV] = (0, kV.useState)((() => new Map)), LV = (0, kV.useRef)(KV), jV = (0, kV.useRef)(null);
      nG(LV.current, KV) || (jV.current ??= function(VV) {
        const GV = [],
          FV = document.activeElement;
        let kV = null;
        for (const iV of VV) {
          for (const VV of iV.querySelectorAll("*")) 0 === VV.scrollTop && 0 === VV.scrollLeft || GV.push([VV, VV.scrollTop, VV.scrollLeft]);
          FV instanceof HTMLElement && iV.contains(FV) && (kV = () => FV)
        }
        return () => {
          var VV, FV;
          for (const [kV, iV, lV] of GV) kV.scrollTop = iV, kV.scrollLeft = lV;
          null === (VV = kV) || void 0 === VV || null === (FV = VV()) || void 0 === FV || FV.focus({
            preventScroll: !0
          })
        }
      }(MV.values())), (0, kV.useLayoutEffect)((() => {
        var VV;
        LV.current = KV, null === (VV = jV.current) || void 0 === VV || VV.call(jV), jV.current = null
      }), [KV]);
      const [RV, eV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        if (!RV) return;
        const VV = setTimeout((() => {
          eV(null)
        }), 5e3);
        return () => {
          clearTimeout(VV)
        }
      }), [RV]);
      const gV = (0, kV.useCallback)(((VV, GV) => {
          eV({
            front: VV,
            content: lV("codeEditorPanels:joinedForCode", {
              panel: lV(DG[VV]),
              group: lV(DG[GV])
            })
          })
        }), [lV]),
        YV = (0, kV.useCallback)(((VV, GV, FV) => {
          yV(SG(xG.get(), VV, GV)), FV && "join" in GV && gV(VV, GV.join)
        }), [yV, gV]),
        {
          drag: wV,
          press: oV,
          consumeClick: qV
        } = wF(KV, dV, YV),
        AV = (0, kV.useRef)(null);
      AV.current = (VV, GV) => {
        const FV = GV.target;
        IV && FV.closest("[data-panel-drag]") && !FV.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && oV(VV, GV)
      };
      const TV = VV => {
          let GV = MV.get(VV);
          return GV || (GV = document.createElement("div"), GV.className = "CodeEditorPanelHost", GV.addEventListener("pointerdown", (GV => {
            AV.current(VV, GV)
          })), MV.set(VV, GV)), GV
        },
        cV = (VV, GV) => {
          const FV = function(VV, GV, FV, kV) {
            const iV = rG(VV, FV),
              lV = HG(VV, GV)[iV],
              fV = kV.groups[FV];
            if (!lV.some((VV => 1 === VV.ids.length && VV.ids[0] === FV)) || !fV) return null;
            const KV = uG(iV);
            return (lV.length > 1 ? (KV ? fV.height : fV.width) < 160 : KV ? kV.codeWidth < 280 : kV.code.height < 160) ? yF(Object.keys(kV.groups).filter((VV => VV !== FV)), fV, kV) : null
          }(GV, dV, VV, YF(TV(VV).closest(".CodeEditorMainArea")));
          return FV ? (gV(VV, FV), SG(GV, VV, {
            join: FV
          })) : GV
        },
        pV = (0, kV.useRef)(null),
        aV = dV.join();
      (0, kV.useLayoutEffect)((() => {
        const VV = pV.current;
        pV.current = dV;
        const GV = dV.filter((GV => VV && !VV.includes(GV)));
        if (fV || 0 === GV.length) return;
        const FV = xG.get(),
          kV = GV.reduce(PG, FV),
          iV = 1 === GV.length ? cV(GV[0], kV) : kV;
        nG(iV, FV) || yV(iV)
      }), [aV, fV]);
      const BV = Object.fromEntries(dV.map((VV => [VV, XV(VV).close]))),
        mV = HG(KV, dV),
        DV = VV => ZG(KV, VV.ids[0]).ids[0],
        CV = function(VV) {
          const GV = GV => VV[GV].flatMap((VV => VV.ids)),
            FV = VV => {
              const FV = GV(VV);
              return FV.length > 0 ? zG.find((VV => {
                let [GV] = VV;
                return FV.includes(GV)
              }))[1] : "0px"
            },
            kV = GV("left").some((VV => "chat" !== VV));
          return {
            left: FV("left"),
            right: kV ? `min(${FV("right")}, calc(70% - ${FV("left")}))` : FV("right"),
            top: hG(GV("top")),
            bottom: hG(GV("bottom"))
          }
        }(mV),
        UV = VV => mV[VV].length > 0 && (0, JV.jsx)(VF, {
          dock: VV,
          groups: mV[VV],
          groupKey: DV,
          size: CV[VV],
          hostFor: TV,
          closers: BV,
          worldExpanded: FV,
          movable: IV,
          onPress: oV,
          consumeClick: qV,
          activate: sG,
          hint: RV
        });
      return (0, JV.jsxs)(JV.Fragment, {
        children: [UV("left"), (0, JV.jsxs)("div", {
          className: OV()("CodeEditorCentre", {
            HoldsWorld: [...mV.top, ...mV.bottom].some((VV => VV.ids.includes("worldView")))
          }),
          children: [UV("top"), (0, JV.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: iV
          }), UV("bottom")]
        }), UV("right"), wV && (0, JV.jsx)(MF, {
          drag: wV
        }), dV.map((VV => (0, pG.createPortal)(XV(VV).content, TV(VV), VV)))]
      })
    }

    function qF(VV) {
      let {
        label: GV,
        hint: FV
      } = VV;
      return (0, JV.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, JV.jsx)("span", {
          children: GV
        }), (0, JV.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: FV
        })]
      })
    }

    function AF(VV) {
      let {
        label: GV,
        hint: FV,
        checked: kV,
        onChange: iV
      } = VV;
      return (0, JV.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, JV.jsx)(qF, {
          label: GV,
          hint: FV
        }), (0, JV.jsx)(tG.e, {
          checked: kV,
          onChange: VV => {
            iV(VV.target.checked)
          }
        })]
      })
    }

    function TF(VV) {
      let {
        setting: GV,
        label: FV,
        hint: kV
      } = VV;
      const [iV, lV] = (0, TG.x)(GV);
      return (0, JV.jsx)(AF, {
        label: FV,
        hint: kV,
        checked: iV,
        onChange: lV
      })
    }

    function cF() {
      const {
        t: VV
      } = (0, tV.D)(), GV = (0, OG.d)(), FV = (0, OG.h)();
      return GV ? (0, JV.jsx)(JV.Fragment, {
        children: ["logs", "errors"].map((kV => {
          var iV;
          const lV = wG.q[kV],
            fV = GV.state.rules.find((VV => VV.key === lV));
          return fV ? (0, JV.jsx)(AF, {
            label: VV("logs" === kV ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: VV("codeEditorConsole:inChatHint"),
            checked: null !== (iV = FV.get(lV)) && void 0 !== iV ? iV : !0 === fV.value,
            onChange: VV => {
              FV.hold(lV, VV, GV.send({
                type: "setRule",
                key: lV,
                value: VV
              }, `rule:${lV}`))
            }
          }, lV) : null
        }))
      }) : null
    }

    function pF() {
      const {
        t: VV
      } = (0, tV.D)(), {
        reset: GV
      } = oF();
      return GV ? (0, JV.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, JV.jsx)(qF, {
          label: VV("codeEditorPanels:panelLayout"),
          hint: VV("codeEditorPanels:panelLayoutHint")
        }), (0, JV.jsx)(eV.e, {
          className: "CodeEditorButton",
          onClick: GV,
          children: VV("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function aF(VV) {
      let {
        engine: GV,
        onSetEngine: FV,
        aiHints: kV,
        isWorldCode: iV,
        variation: lV
      } = VV;
      const {
        t: fV
      } = (0, tV.D)(), [KV] = (0, TG.x)(TG.h), {
        answer: yV,
        hasPlayer: IV
      } = (0, AG.e)(qG.h);
      return (0, JV.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, JV.jsx)(VG.d, {
          children: fV("codeEditor:moreOptions")
        }), GV && (0, JV.jsx)(AF, {
          label: fV("codeEditorEngine:toggle"),
          hint: fV("codeEditorEngine:toggleHint"),
          checked: "ses" === GV,
          onChange: VV => {
            FV(VV ? "ses" : "quickjs")
          }
        }), kV && (0, JV.jsx)(AF, {
          label: fV("codeEditorAiHints:toggle"),
          hint: fV("codeEditorAiHints:toggleHint"),
          checked: kV.shown,
          onChange: kV.setShown
        }), kV && IV && (0, JV.jsx)(AF, {
          label: fV("aiHelperSafetyCheck:toggle"),
          hint: fV("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === yV,
          onChange: cG.e
        }), kV && TG.h.canChange && (0, JV.jsx)(AF, {
          label: fV("codeEditorAiKeySafetyCheck:toggle"),
          hint: fV("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: KV,
          onChange: cG.c
        }), (0, JV.jsx)(TF, {
          setting: TG.l,
          label: fV("codeEditorConsole:errorNotes"),
          hint: fV("codeEditorConsole:errorNotesHint")
        }), (0, JV.jsx)(TF, {
          setting: TG.p,
          label: fV("codeEditorConsole:logNotes"),
          hint: fV("codeEditorConsole:logNotesHint")
        }), iV && (0, JV.jsx)(TF, {
          setting: TG.t,
          label: fV("codeEditorWhatRan:toggle"),
          hint: fV("codeEditorWhatRan:toggleHint")
        }), (0, JV.jsx)(cF, {}), (0, JV.jsx)(pF, {}), lV && (0, JV.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, JV.jsx)(oG.g, {
            label: "codeEditor:variationLabel",
            children: (0, JV.jsx)(XG.c, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: lV.name,
              onValueChange: lV.setName,
              onEnter: lV.reload
            })
          }), (0, JV.jsx)(eV.z, {
            className: "CodeEditorButton",
            onClick: lV.reload,
            children: fV("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var BF = FV(1878),
      mF = FV(39026),
      DF = FV(39031);

    function CF(VV) {
      let {
        close: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), kV = [{
        name: FV("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: FV("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: FV("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, JV.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, JV.jsx)(VG.d, {
          children: FV("codeEditor:tutorialsTitle")
        }), (0, JV.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: kV.map((VV => (0, JV.jsx)(eV.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              GV(), (0, DF.O)(VV.tutorial)
            },
            children: VV.name
          }, VV.tutorial)))
        })]
      })
    }
    var UF = FV(36);

    function JF() {
      const {
        t: VV
      } = (0, tV.D)();
      return (0, JV.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, JV.jsx)("p", {
          children: VV("winterGameJam:enter")
        }), (0, JV.jsx)("p", {
          children: VV("winterGameJam:prize")
        })]
      })
    }
    const EF = "winterGameJamPopupShown",
      uF = ["welcome", "docsOverview", "aiHelperOverview"];

    function rF(VV) {
      let {
        onExport: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), iV = (0, kV.useRef)(null), lV = (0, kV.useRef)(GV);
      lV.current = GV;
      const fV = () => {
        UF.j.setItem(EF, !0), iV.current = function(VV) {
          let {
            onPublish: GV
          } = VV;
          return CV.NotificationProvider.showCustomPopup({
            body: VV => (0, JV.jsx)(DV.k, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, JV.jsx)(JF, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  VV(), GV()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: PV.c
          })
        }({
          onPublish: () => {
            lV.current("Holiday")
          }
        })
      };
      return (0, kV.useEffect)((() => {
        const VV = () => {
          !0 === UF.j.getItem(EF) || uF.some((VV => null !== (0, DF.r)(VV))) || CV.NotificationProvider.hasPopup() || fV()
        };
        let GV = setTimeout(VV, 0);
        const FV = () => {
            clearTimeout(GV), GV = setTimeout(VV, 0)
          },
          kV = (0, DF.Q)(FV),
          lV = CV.NotificationProvider.subscribePopupChanges(FV);
        return () => {
          var VV;
          clearTimeout(GV), kV(), lV(), null === (VV = iV.current) || void 0 === VV || VV.tearDownNotification()
        }
      }), []), (0, JV.jsxs)(eV.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: FV("winterGameJam:button"),
        onClick: fV,
        children: [(0, JV.jsx)(mV.e, {
          name: "snowflake"
        }), (0, JV.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: FV("winterGameJam:button")
        })]
      })
    }
    var ZF = FV(813),
      WF = FV(2605),
      vF = FV(42187),
      SF = FV(5653);
    const PF = (0, kV.forwardRef)((function(VV, GV) {
      let {
        value: FV,
        onChange: kV,
        onSubmit: iV,
        placeholder: lV,
        maxLength: fV,
        rows: KV = 2,
        allowNewLines: yV = !1,
        onKeyDown: IV,
        before: dV
      } = VV;
      const {
        t: XV
      } = (0, tV.D)(), MV = "" !== FV.trim(), LV = () => {
        MV && iV()
      };
      return (0, JV.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [dV, (0, JV.jsx)("textarea", {
          ref: GV,
          className: "PanelPromptInput",
          value: FV,
          maxLength: fV,
          rows: KV,
          placeholder: lV,
          spellCheck: !1,
          autoComplete: "off",
          onChange: VV => {
            kV(yV ? VV.target.value : VV.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: VV => {
            VV.nativeEvent.isComposing || 229 === VV.nativeEvent.keyCode ? VV.stopPropagation() : "Escape" !== VV.key && (VV.stopPropagation(), null === IV || void 0 === IV || IV(VV), VV.defaultPrevented || "Enter" !== VV.key || yV && VV.shiftKey || (VV.preventDefault(), LV()))
          }
        }), (0, JV.jsx)(eV.d, {
          className: "PanelPromptSend",
          disabled: !MV,
          onClick: LV,
          ariaLabel: XV("codeEditorPanels:send"),
          children: (0, JV.jsx)(mV.e, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function HF(VV) {
      let {
        inputRef: GV
      } = VV;
      const {
        t: FV
      } = (0, tV.D)(), {
        messages: iV,
        reportedPlayers: lV,
        channel: fV
      } = (0, SF.m)(), [KV, yV] = (0, kV.useState)(""), IV = (0, kV.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, JV.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, JV.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, JV.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: FV("codeEditorChat:title")
          })
        }), 0 === iV.length ? (0, JV.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: FV("codeEditorChat:empty")
        }) : (0, JV.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, JV.jsx)(vF.c, {
            messages: iV,
            reportedPlayers: lV
          })
        }), (0, JV.jsx)(PF, {
          ref: GV,
          value: KV,
          onChange: yV,
          onSubmit: () => {
            (0, SF.k)(KV), yV(""), IV.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: BV.yc,
          rows: 1,
          placeholder: fV ? FV("touchOnly" === (0, ZF.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: fV.channelName
          }) : FV("codeEditorChat:placeholder"),
          before: fV && (0, JV.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: fV.elementBgColor
            },
            onClick: () => {
              SF.e.selectNextChannel(), GV.current.focus()
            },
            children: (0, JV.jsx)(WF.c, {
              text: fV.elementContent
            })
          }),
          onKeyDown: VV => {
            const GV = KV === IV.current.text;
            if ("ArrowUp" !== VV.key && "ArrowDown" !== VV.key || !GV && "" !== KV) "Tab" === VV.key && !VV.shiftKey && fV && (VV.preventDefault(), SF.e.selectNextChannel());
            else {
              VV.preventDefault();
              const FV = GV ? IV.current.stepsBack : 0;
              IV.current = (0, SF.j)(FV + ("ArrowUp" === VV.key ? 1 : -1)), yV(IV.current.text)
            }
          }
        })]
      })
    }
    var nF = FV(21),
      xF = FV(2612),
      sF = FV(1695);
    class NF {
      constructor(VV, GV, FV) {
        this.measure = VV, this.apply = GV, this.now = FV, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var VV, GV;
        return null !== (VV = null === (GV = this.last) || void 0 === GV ? void 0 : GV.rect) && void 0 !== VV ? VV : null
      }
      sync() {
        const VV = function(VV) {
          const GV = Math.round(VV.left),
            FV = Math.round(VV.top);
          return {
            left: GV,
            top: FV,
            width: Math.round(VV.right) - GV,
            height: Math.round(VV.bottom) - FV
          }
        }(this.measure());
        if (VV.width <= 0 || VV.height <= 0) return;
        const GV = this.now(),
          FV = this.last;
        let kV = {
          width: VV.width,
          height: VV.height
        };
        null === FV || VV.width === FV.rect.width && VV.height === FV.rect.height || (this.resizing = GV - this.resizedAt < 100, this.resizedAt = GV);
        const iV = null !== FV && this.resizing && GV - this.resizedAt < 100 && (VV.width !== FV.bufferSize.width || VV.height !== FV.bufferSize.height);
        iV && (this.stretchedAt ??= GV), iV && GV - this.stretchedAt < 250 ? kV = FV.bufferSize : this.stretchedAt = null;
        const lV = {
          rect: VV,
          bufferSize: kV
        };
        var fV, KV;
        null !== FV && (KV = lV, (fV = FV).rect.left === KV.rect.left && fV.rect.top === KV.rect.top && fV.rect.width === KV.rect.width && fV.rect.height === KV.rect.height && fV.bufferSize.width === KV.bufferSize.width && fV.bufferSize.height === KV.bufferSize.height) || (this.last = lV, this.apply(lV))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function zF(VV) {
      const {
        style: GV
      } = document.documentElement;
      for (const [FV, kV] of [
          ["--worldViewLeft", null === VV || void 0 === VV ? void 0 : VV.left],
          ["--worldViewTop", null === VV || void 0 === VV ? void 0 : VV.top],
          ["--worldViewWidth", null === VV || void 0 === VV ? void 0 : VV.width],
          ["--worldViewHeight", null === VV || void 0 === VV ? void 0 : VV.height]
        ]) void 0 === kV ? GV.removeProperty(FV) : GV.setProperty(FV, `${kV}px`)
    }
    var bF = FV(1690);

    function hF(VV) {
      return (0, bF.q)().some((GV => GV !== VV))
    }

    function QF(VV, GV) {
      return VV.map((VV => GV ? String(VV) : VV.toFixed(1))).join(", ")
    }

    function Vk(VV) {
      let {
        freeCamera: GV,
        picking: FV,
        hovered: iV
      } = VV;
      const {
        t: lV
      } = (0, tV.D)(), fV = (0, kV.useRef)(null), yV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => {
        const VV = (VV, GV) => {
            VV.textContent !== GV && (VV.textContent = GV)
          },
          FV = () => {
            const FV = GV ? KV.gameBridge.lookup("freeCameraPos", null) : null;
            VV(fV.current, QF(null !== FV && void 0 !== FV ? FV : KV.gameBridge.lookup("localPos", null), !1));
            const kV = KV.gameBridge.lookup("targetedBlockPos", null);
            VV(yV.current, kV ? QF(kV, !0) : "-")
          };
        return FV(), (0, sF.hb)(FV)
      }), [GV]), (0, JV.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, JV.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: lV(GV ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, JV.jsx)("span", {
          ref: fV
        }), (0, JV.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: lV("codeEditorWorld:lookingAt")
        }), (0, JV.jsx)("span", {
          ref: yV,
          hidden: FV
        }), FV && (0, JV.jsxs)(JV.Fragment, {
          children: [(0, JV.jsx)("span", {
            children: iV ? QF(iV.pos, !0) : "-"
          }), iV && (0, JV.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: iV.name
          })]
        })]
      })
    }
    var Gk = FV(42579),
      Fk = FV(1992);

    function kk(VV) {
      const GV = VV.currentTarget.getBoundingClientRect();
      return {
        x: (VV.clientX - GV.left) / GV.width,
        y: (VV.clientY - GV.top) / GV.height
      }
    }

    function ik(VV) {
      const [GV, FV] = (0, kV.useState)(!1), [iV, lV] = (0, kV.useState)(null), fV = (0, kV.useRef)(null);
      (0, kV.useEffect)((() => {
        if (!GV) return;
        let VV = null,
          FV = null,
          kV = 1 / 0;
        const iV = (0, sF.db)((GV => {
          kV += GV;
          const iV = fV.current;
          if (iV === FV && kV < 100) return;
          FV = iV, kV = 0;
          const yV = iV && KV.gameBridge.lookup("blockAtViewPoint", iV);
          var IV, dV;
          (IV = yV) === (dV = VV) || null !== IV && null !== dV && IV.name === dV.name && (0, Gk.f)(IV.pos, dV.pos) && (0, Gk.f)(IV.normal, dV.normal) || (VV = yV, lV(yV), KV.gameBridge.send("setBlockHighlight", yV))
        }));
        return () => {
          iV(), null !== VV && KV.gameBridge.send("setBlockHighlight", null), lV(null)
        }
      }), [GV]);
      const yV = (0, kV.useCallback)((() => {
        FV(!1)
      }), []);
      eF(GV, yV);
      const IV = kV => {
          if (!GV) return;
          const iV = KV.gameBridge.lookup("blockAtViewPoint", kk(kV));
          null !== iV && (FV(!1), VV(iV.pos))
        },
        dV = GV ? (0, Fk.i)(IV, "pointerup") : null,
        XV = {
          onPointerDown: VV => {
            null === dV || void 0 === dV || dV.onPointerDown(VV)
          },
          onPointerMove: VV => {
            fV.current = kk(VV)
          },
          onPointerLeave: () => {
            fV.current = null
          },
          onPointerUp: null === dV || void 0 === dV ? void 0 : dV.onPointerUp,
          onClick: VV => {
            "pointerType" in VV.nativeEvent && "touch" === VV.nativeEvent.pointerType || IV(VV)
          }
        };
      return {
        picking: GV,
        setPicking: FV,
        hovered: iV,
        slotHandlers: XV
      }
    }

    function lk(VV) {
      KV.gameBridge.send("setFreeCameraMovesFly", VV)
    }

    function fk(VV) {
      let {
        shown: GV,
        inView: FV,
        setShown: fV,
        canInsertCode: KV,
        unlock: yV
      } = VV;
      const {
        t: IV
      } = (0, tV.D)(), {
        isTouchScreen: XV
      } = (0, nF.l)(["isTouchScreen"]), MV = (0, kV.useRef)(null), LV = (0, kV.useCallback)((() => {
        var VV;
        null === (VV = MV.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === VV || VV.focus()
      }), []), {
        control: jV,
        take: gV,
        release: YV,
        blocked: wV
      } = function(VV, GV) {
        const [FV, iV] = (0, kV.useState)("none"), fV = (0, kV.useRef)("none"), [KV, yV] = (0, kV.useState)(!1), IV = VV => {
          fV.current = VV, iV(VV)
        }, dV = (0, kV.useCallback)((() => {
          const FV = fV.current;
          "none" !== FV && (IV("none"), (0, bF.w)(GV.request), "mouse" === FV && VV())
        }), [VV, GV]), XV = (0, kV.useCallback)((VV => {
          hF(GV.request) ? yV(!0) : (IV("mouse" === VV && "touchOnly" !== (0, ZF.b)() ? "mouse" : "touch"), (0, bF.u)(GV.request))
        }), [GV]);
        return (0, lV.d)("pointerLockUpdate", (VV => {
          VV && "touch" === fV.current && "touchOnly" !== (0, ZF.b)() ? IV("mouse") : VV || "mouse" !== fV.current || dV()
        })), (0, kV.useEffect)((() => {
          if (!KV) return;
          const VV = () => {
            hF(GV.request) || yV(!1)
          };
          return VV(), (0, bF.k)(VV)
        }), [KV, GV]), eF("none" !== FV, dV), (0, kV.useEffect)((() => {
          if ("none" === FV) return;
          const VV = VV => {
            (0, RF.isTextEntry)(VV.target) && dV()
          };
          return document.addEventListener("focusin", VV), () => {
            document.removeEventListener("focusin", VV)
          }
        }), [FV, dV]), (0, kV.useEffect)((() => (document.addEventListener("pointerlockerror", dV), () => {
          document.removeEventListener("pointerlockerror", dV)
        })), [dV]), (0, kV.useEffect)((() => () => {
          "none" !== fV.current && GV.wanted() && (0, bF.w)(GV.request)
        }), [GV]), {
          control: FV,
          take: XV,
          release: dV,
          blocked: KV
        }
      }(LV, yV), oV = (0, aG.g)(BG.g);
      (0, kV.useEffect)((() => {
        "touch" !== jV || "shown" !== GV || oV ? "none" === jV && "expanded" === GV && fV("shown") : fV("expanded")
      }), [jV, oV]),
      function(VV, GV, FV) {
        const iV = (0, kV.useRef)(GV);
        iV.current = GV;
        const lV = (0, kV.useRef)(null);
        (0, kV.useLayoutEffect)((() => {
          if (!FV) return;
          const GV = new NF((() => VV.current.getBoundingClientRect()), (VV => {
            var GV;
            "none" !== iV.current && zF(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.rect) && void 0 !== GV ? GV : null), (0, sF.jb)().setGameView(VV)
          }), (() => performance.now()));
          lV.current = GV, GV.sync();
          const kV = (0, sF.ab)((() => {
            GV.sync()
          }));
          return () => {
            kV(), nF.e.set({
              worldPanelHud: null
            }), GV.stop(), lV.current = null
          }
        }), [VV, FV]), (0, kV.useLayoutEffect)((() => {
          const VV = lV.current;
          VV && (VV.sync(), zF("none" === GV ? null : VV.rect), nF.e.set({
            worldPanelHud: GV
          }))
        }), [GV, FV])
      }(MV, "touch" === jV ? "touchControls" : "none", FV), (0, kV.useEffect)((() => {
        FV || YV()
      }), [FV, YV]);
      const {
        picking: qV,
        setPicking: AV,
        hovered: TV,
        slotHandlers: {
          onPointerDown: cV,
          ...pV
        }
      } = ik((VV => {
        iV.i.wX("CodeEditorInsertText", {
          text: `[${VV.join(", ")}]`,
          focus: !XV
        }), (0, BG.g)() && fV("hidden")
      })), aV = function() {
        const {
          allowed: VV,
          movesFly: GV
        } = (0, dV.i)("freeCamera"), FV = (0, kV.useRef)(GV), iV = (0, kV.useRef)(GV);
        return iV.current !== GV && (iV.current = GV, FV.current = GV), (0, kV.useEffect)((() => () => {
          FV.current && lk(!1)
        }), []), {
          allowed: VV,
          on: GV,
          toggle: () => {
            FV.current = !GV, lk(!GV)
          }
        }
      }(), BV = (0, RV.l)("hideCoordinates"), DV = (0, dV.i)("localPlayerAlive"), CV = !DV || wV;
      (0, kV.useEffect)((() => {
        DV || YV()
      }), [DV, YV]), (0, kV.useEffect)((() => {
        !CV && KV && FV || AV(!1)
      }), [CV, KV, FV, AV]);
      const UV = aV.on ? eV.h : eV.d,
        EV = qV ? eV.h : eV.d;
      return (0, JV.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, JV.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, JV.jsx)("span", {
            className: "WorldPanelTitle",
            children: IV("codeEditorWorld:title")
          }), "touch" === jV && !oV && (0, JV.jsx)(eV.d, {
            className: "WorldPanelButton",
            onClick: YV,
            children: IV("codeEditorWorld:backToCode")
          }), !CV && aV.allowed && !XV && (0, JV.jsx)(BF.i, {
            tooltipInner: IV("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, JV.jsx)(UV, {
              className: "WorldPanelButton",
              ariaPressed: aV.on,
              ariaLabel: IV("codeEditorWorld:freeCamera"),
              onClick: aV.toggle,
              children: (0, JV.jsx)(mV.e, {
                name: "video"
              })
            })
          }), !CV && KV && (0, JV.jsx)(BF.i, {
            tooltipInner: IV("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, JV.jsxs)(EV, {
              className: "WorldPanelButton",
              ariaPressed: qV,
              onClick: () => {
                YV(), AV(!qV)
              },
              children: [(0, JV.jsx)(mV.e, {
                name: "crosshairs"
              }), IV("codeEditorWorld:pick")]
            })
          })]
        }), !BV && (0, JV.jsx)(Vk, {
          freeCamera: aV.on,
          picking: qV,
          hovered: TV
        }), (0, JV.jsxs)("div", {
          ref: MV,
          className: OV()("WorldPanelSlot", {
            TouchControl: "touch" === jV,
            Picking: qV
          }),
          onPointerDown: VV => {
            0 !== VV.button || CV || qV || gV(VV.pointerType), cV(VV)
          },
          ...pV,
          children: [!CV && !qV && (0, JV.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !CV && "touch" !== jV && (0, JV.jsxs)("div", {
            className: "WorldPanelHint",
            children: [qV && IV(XV ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !qV && "none" === jV && !aV.on && IV(XV ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !qV && "none" === jV && aV.on && IV("codeEditorWorld:clickToFly"), "mouse" === jV && (0, JV.jsxs)(JV.Fragment, {
              children: [(0, JV.jsx)(xF.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), IV("codeEditorWorld:backToCode")]
            })]
          }), CV && (0, JV.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, JV.jsx)("span", {
              children: IV(DV ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, JV.jsx)(eV.d, {
              onClick: jF.g,
              children: IV("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Kk = FV(5086),
      yk = FV(4854),
      Ik = FV(42584),
      dk = FV(42590);

    function Xk(VV) {
      return "notStarted" === VV.verdict || "failed" === VV.verdict || "notRun" === VV.verdict
    }

    function Mk(VV, GV) {
      return "pending" === GV.verdict ? VV("codeEditorConsole:blockRunPending", {
        n: GV.id
      }) : "failed" === GV.verdict ? VV("codeEditorConsole:blockRunFailed", {
        n: GV.id
      }) : "notRun" === GV.verdict ? void 0 === GV.reason ? VV("codeEditorConsole:blockRunNotRun", {
        n: GV.id
      }) : VV("codeEditorConsole:blockRunNotRunBecause", {
        n: GV.id,
        reason: GV.reason
      }) : VV("codeEditorConsole:blockRunRan", {
        n: GV.id
      })
    }

    function Lk(VV, GV) {
      return "pending" === GV.verdict ? VV("codeEditorConsole:runPending", {
        n: GV.id
      }) : Xk(GV) ? VV("failed" === GV.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: GV.id
      }) : "unchanged" === GV.verdict ? VV("codeEditorConsole:runUnchanged", {
        n: GV.id
      }) : GV.callbacks.length > 0 ? VV("codeEditorConsole:runRunning", {
        n: GV.id,
        callbacks: GV.callbacks.join(", ")
      }) : VV("codeEditorConsole:runRunningNoCallbacks", {
        n: GV.id
      })
    }
    const jk = (0, kV.memo)((function(VV) {
      let {
        entry: GV,
        goToLine: FV
      } = VV;
      const {
        t: iV
      } = (0, tV.D)(), [lV, fV] = (0, kV.useState)(!1), KV = (0, wG.n)(GV.kind), {
        location: yV
      } = GV;
      return (0, JV.jsxs)("div", {
        className: OV()("ConsoleRow", {
          ConsoleRowError: KV,
          ConsoleRowNotice: "notice" === GV.kind,
          ConsoleRowResult: "result" === GV.kind
        }),
        children: [(0, JV.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== GV.callback && (0, JV.jsx)("span", {
            className: "ConsoleRowCallback",
            children: GV.callback
          }), (0, JV.jsx)("span", {
            className: "ConsoleRowText",
            children: KV ? (0, Ik.b)(GV.text, void 0, void 0 === GV.callback).text : GV.text
          }), GV.count > 1 && (0, JV.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": iV("codeEditorConsole:repeats", {
              count: GV.count
            }),
            children: ["\xd7", GV.count]
          }), yV && (0, JV.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": GV.codeBlock ? iV("codeEditorConsole:goToBlockLine", {
              line: yV.line
            }) : iV("codeEditorConsole:goToLine", {
              path: yV.path,
              line: yV.line
            }),
            onClick: () => {
              FV(yV)
            },
            children: GV.codeBlock ? iV("codeEditorConsole:blockLine", {
              line: yV.line
            }) : `${yV.path}:${yV.line}`
          }), KV && (0, JV.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": lV,
            onClick: () => {
              fV(!lV)
            },
            children: iV(lV ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), lV && (0, JV.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: GV.text
        })]
      })
    }));

    function Rk(VV) {
      var GV;
      let {
        state: FV,
        filter: iV,
        codeBlock: lV,
        goToLine: fV
      } = VV;
      const {
        t: KV
      } = (0, tV.D)(), yV = (0, kV.useRef)(null), IV = (0, kV.useRef)(!0), dV = (0, kV.useRef)(0);
      (0, kV.useLayoutEffect)((() => {
        const VV = yV.current;
        IV.current && (VV.scrollTop = VV.scrollHeight)
      }), [FV.entries, FV.runs, iV]), (0, kV.useEffect)((() => {
        const VV = yV.current,
          GV = new ResizeObserver((() => {
            IV.current && (VV.scrollTop = VV.scrollHeight)
          }));
        return GV.observe(VV), () => {
          GV.disconnect()
        }
      }), []);
      const XV = new Map;
      for (const kV of FV.entries) {
        if (!(0, dk.c)(kV, iV)) continue;
        const VV = XV.get(kV.runId);
        VV ? VV.push(kV) : XV.set(kV.runId, [kV])
      }
      const MV = VV => (0, JV.jsx)(jk, {
        entry: VV,
        goToLine: fV
      }, VV.id);
      return (0, JV.jsx)("div", {
        className: "ConsoleListView",
        children: (0, JV.jsxs)("div", {
          ref: yV,
          className: "ConsoleList",
          onScroll: VV => {
            const GV = VV.currentTarget,
              FV = GV.scrollTop < dV.current;
            dV.current = GV.scrollTop, IV.current = GV.scrollHeight - GV.scrollTop - GV.clientHeight < 8 || IV.current && !FV
          },
          children: [(null !== (GV = XV.get(0)) && void 0 !== GV ? GV : []).map(MV), FV.runs.map((VV => {
            var GV;
            return (0, JV.jsxs)(kV.Fragment, {
              children: [(0, JV.jsx)("div", {
                className: OV()("ConsoleRunDivider", {
                  ConsoleRunFailed: Xk(VV)
                }),
                children: lV ? Mk(KV, VV) : Lk(KV, VV)
              }), (null !== (GV = XV.get(VV.id)) && void 0 !== GV ? GV : []).map(MV)]
            }, VV.id)
          }))]
        })
      })
    }

    function ek(VV) {
      let {
        store: GV,
        codeBlock: FV,
        run: iV,
        goToLine: lV
      } = VV;
      const {
        t: fV
      } = (0, tV.D)(), KV = (0, yk.d)(GV), [yV, IV] = (0, kV.useState)("all"), dV = 0 === KV.entries.length && 0 === KV.runs.length;
      return (0, JV.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, JV.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, JV.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: fV("codeEditorConsole:title")
          }), iV && (0, JV.jsx)(BF.i, {
            tooltipInner: fV(FV ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, JV.jsxs)(eV.h, {
              className: "CodeEditorConsoleButton",
              onClick: iV,
              children: [(0, JV.jsx)(mV.e, {
                name: "play"
              }), fV("codeEditorConsole:run")]
            })
          }), (0, JV.jsx)(BF.i, {
            tooltipInner: fV("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, JV.jsx)(eV.d, {
              className: "CodeEditorConsoleButton",
              ariaLabel: fV("codeEditorConsole:clear"),
              onClick: () => {
                GV.clear()
              },
              children: (0, JV.jsx)(mV.e, {
                name: "trash-can"
              })
            })
          })]
        }), (0, JV.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, JV.jsx)(Kk.c, {
            options: [{
              value: "all",
              label: fV("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: fV("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: fV("codeEditorConsole:filterLogs")
            }],
            value: yV,
            onChange: IV,
            ariaLabel: fV("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), dV && (0, JV.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: fV(iV ? FV ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !dV && (0, JV.jsx)(Rk, {
          state: KV,
          filter: yV,
          codeBlock: FV,
          goToLine: lV
        })]
      })
    }
    var gk = FV(42599);

    function Yk(VV) {
      let {
        store: GV,
        codeBlock: FV,
        run: iV,
        goToLine: lV
      } = VV;
      const [fV, KV] = (0, TG.x)(TG.i), yV = null !== GV && fV, IV = (0, kV.useCallback)((() => {
        KV(!0), sG("console")
      }), [KV]), dV = (0, kV.useCallback)((() => {
        KV(!1)
      }), [KV]), XV = (0, kV.useCallback)((() => {
        fV ? dV() : IV()
      }), [fV, dV, IV]);
      (0, kV.useEffect)((() => {
        if (null !== GV) return function(VV, GV, FV) {
          var kV, iV;
          if (!GV) {
            let VV = 0;
            return gk.e.subscribeErrors((GV => {
              let {
                mine: kV,
                runId: iV
              } = GV;
              kV && iV !== VV && !(0, BG.g)() && (VV = iV, FV())
            }))
          }
          let lV = null !== (kV = null === (iV = VV.getState().runs.at(-1)) || void 0 === iV ? void 0 : iV.id) && void 0 !== kV ? kV : 0;
          return VV.subscribe((() => {
            const GV = VV.getState().runs.at(-1);
            "failed" !== (null === GV || void 0 === GV ? void 0 : GV.verdict) || GV.id === lV || (0, BG.g)() || (lV = GV.id, FV())
          }))
        }(GV, FV, IV)
      }), [GV, FV, IV]);
      const MV = (0, kV.useCallback)((VV => {
        let {
          path: GV,
          line: FV,
          column: kV
        } = VV;
        lV(GV, FV, void 0 === kV ? void 0 : kV - 1)
      }), [lV]);
      return {
        shown: yV,
        toggle: XV,
        close: dV,
        render: () => GV && (0, JV.jsx)(ek, {
          store: GV,
          codeBlock: FV,
          run: iV,
          goToLine: MV
        })
      }
    }
    var wk = FV(5661),
      Ok = FV(42162),
      tk = FV(42615),
      qk = FV(42604),
      Ak = FV(42613);

    function Tk(VV) {
      return VV.join(",")
    }
    const ck = {
      entries: [],
      runs: [],
      activity: null
    };
    class pk {
      constructor() {
        this.state = ck, this.nextRunId = 1, this.merger = new qk.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = VV => (this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const VV = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((GV => GV === VV || (0, dk.d)(GV)))
          })
        }
      }
      startRun(VV) {
        this.merger.forgetRepeats();
        const GV = {
            id: this.nextRunId++,
            startedAt: VV,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          FV = [...this.state.runs, GV],
          kV = FV.length > 50 ? FV[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === kV ? FV : FV.slice(1),
          entries: null === kV ? this.state.entries : this.state.entries.filter((VV => VV.runId > kV))
        }), GV
      }
      settle(VV, GV) {
        const FV = this.state.runs.find((GV => {
          let {
            id: FV
          } = GV;
          return FV === VV
        }));
        FV && (0, dk.d)(FV) && this.setState({
          ...this.state,
          runs: this.state.runs.map((VV => VV === FV ? {
            ...VV,
            ...GV
          } : VV))
        })
      }
      addLine(VV, GV, FV) {
        var kV, iV, lV;
        const fV = null === (kV = GV.codeBlock) || void 0 === kV ? void 0 : kV.line,
          KV = void 0 === fV ? GV : {
            ...GV,
            location: {
              path: tk.e,
              line: fV
            }
          },
          yV = null !== (iV = null === (lV = this.state.runs.at(-1)) || void 0 === lV ? void 0 : lV.id) && void 0 !== iV ? iV : 0,
          {
            entries: IV,
            runs: dV
          } = this.merger.add(this.state.entries, this.state.runs, KV, VV, yV, FV);
        this.setState({
          ...this.state,
          entries: IV,
          runs: dV
        })
      }
      setState(VV) {
        this.state = VV;
        for (const GV of this.listeners) GV()
      }
    }
    const ak = new class {
      constructor(VV) {
        this.deps = VV, this.blocks = new Map, this.leaveArmed = !1, VV.source.subscribeChat((VV => {
          this.addLine(VV)
        })), VV.source.subscribeRuns((VV => {
          this.settleRun(VV)
        }))
      }
      forBlock(VV) {
        return this.blockAt(VV)
      }
      startRun(VV) {
        const GV = this.blockAt(VV),
          FV = GV.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          GV.settle(FV.id, {
            verdict: "notRun"
          })
        }), gk.b), FV.id
      }
      blockAt(VV) {
        this.armLeave();
        const GV = Tk(VV);
        let FV = this.blocks.get(GV);
        return FV || (FV = new pk, this.blocks.set(GV, FV)), FV
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(VV) {
        var GV;
        null === (GV = this.blocks.get(Tk(VV.pos))) || void 0 === GV || GV.settle(VV.runId, {
          verdict: VV.verdict,
          ..."notRun" === VV.verdict && null !== VV.reason ? {
            reason: VV.reason
          } : {}
        })
      }
      addLine(VV) {
        let {
          content: GV,
          worldCodeOutput: FV
        } = VV;
        var kV;
        null !== FV && void 0 !== FV && FV.codeBlock && (null === (kV = this.blocks.get(Tk(FV.codeBlock.pos))) || void 0 === kV || kV.addLine((0, wk.e)(GV), FV, this.deps.now()))
      }
    }({
      source: new Ak.c,
      onNextLeave: Ok.d,
      now: Date.now,
      setTimeout: (VV, GV) => {
        window.setTimeout(VV, GV)
      }
    });

    function Bk(VV) {
      let {
        sX: GV,
        setWorld: FV,
        toggleWorld: kV,
        aiShown: iV,
        closeAi: lV
      } = VV;
      const {
        t: fV
      } = (0, tV.D)(), KV = iV ? "ai" : "hidden" !== GV ? "world" : "code", yV = [{
        value: "code",
        label: fV("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: fV("codeEditorWorld:title")
      }];
      iV && yV.push({
        value: "ai",
        label: fV("codeEditorWorld:aiPane")
      });
      return (0, JV.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, JV.jsx)(Kk.c, {
          options: yV,
          value: KV,
          onChange: VV => {
            "world" !== VV ? (iV && lV(), FV("hidden")) : "hidden" === GV ? kV() : lV()
          },
          ariaLabel: fV("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var mk = FV(1664),
      Dk = FV(2941);

    function Ck(VV) {
      let {
        forceOpen: GV,
        children: FV
      } = VV;
      const {
        t: iV
      } = (0, tV.D)(), [lV, fV] = (0, kV.useState)(!1), KV = lV || GV, yV = (0, kV.useRef)(null), IV = (0, kV.useRef)(null), dV = (0, kV.useCallback)((() => {
        fV(!1)
      }), []);
      return (0, Dk.e)(yV, dV), eF(lV, dV), (0, mk.v)("popup", IV, dV, KV), (0, JV.jsxs)("div", {
        ref: yV,
        className: "CodeEditorWindowsMenu",
        children: [(0, JV.jsx)(BF.i, {
          tooltipInner: iV("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: KV,
          children: (0, JV.jsxs)(eV.z, {
            className: "CodeEditorButton",
            ariaExpanded: KV,
            onClick: () => {
              fV(!lV)
            },
            children: [iV("codeEditorPanels:windows"), (0, JV.jsx)(mV.e, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), KV && (0, JV.jsx)(LV.e, {
          level: 3,
          surface: "raised",
          ref: IV,
          className: "CodeEditorWindowsList",
          children: FV
        })]
      })
    }
    const Uk = (0, kV.forwardRef)((function(VV, GV) {
      let {
        id: FV,
        shown: kV,
        toggle: iV,
        className: lV
      } = VV;
      const {
        t: fV
      } = (0, tV.D)();
      return (0, JV.jsxs)("label", {
        ref: GV,
        className: OV()("CodeEditorWindowEntry", lV),
        "data-pad-focusable": !0,
        children: [(0, JV.jsx)(mV.e, {
          name: CG[FV]
        }), (0, JV.jsx)("span", {
          className: "CodeEditorWindowName",
          children: fV(DG[FV])
        }), (0, JV.jsx)(tG.e, {
          checked: kV,
          onChange: iV
        })]
      })
    }));
    var Jk = FV(39146),
      Ek = FV(6507),
      uk = FV(1422),
      rk = FV(1428),
      Zk = FV(39062),
      Wk = FV(39059);
    const vk = {
        request: bF.c,
        wanted: () => (0, rk.i)(uk.f.stack())
      },
      Sk = {
        request: bF.e,
        wanted: () => null !== uk.f.topDialog()
      };
    var Pk = FV(1954),
      Hk = FV(2429);

    function nk() {
      return (0, Pk.m)({
        byPlayer: !0
      }), !0
    }

    function xk(VV, GV) {
      const FV = (0, kV.useRef)(GV);
      FV.current = GV, (0, kV.useEffect)((() => {
        if (!VV) return;
        const GV = VV => {
          (0, RF.isTextEntry)(VV.target) && !(0, Hk.d)(VV) && (0, YV.w)(VV.code) && (VV.stopPropagation(), VV.preventDefault(), function(VV) {
            const GV = FV => {
              FV.code === VV && ("keyup" === FV.type ? (window.removeEventListener("keydown", GV, !0), window.removeEventListener("keyup", GV, !0)) : FV.repeat && FV.stopPropagation())
            };
            window.addEventListener("keydown", GV, !0), window.addEventListener("keyup", GV, !0)
          }(VV.code), FV.current())
        };
        window.addEventListener("keydown", GV, !0);
        const kV = (0, jF.d)(nk);
        return () => {
          window.removeEventListener("keydown", GV, !0), kV()
        }
      }), [VV])
    }
    var sk = FV(42618),
      Nk = FV(1996),
      zk = FV(4295);
    const bk = (0, kV.lazy)((() => Promise.all([FV.e(361), FV.e(358), FV.e(360), FV.e(357), FV.e(117), FV.e(359), FV.e(136), FV.e(167), FV.e(356)]).then((() => FV(54445))))),
      hk = (0, kV.lazy)((() => Promise.all([FV.e(112), FV.e(114), FV.e(115), FV.e(113), FV.e(363)]).then((() => FV(54603))))),
      Qk = (0, kV.lazy)((() => Promise.all([FV.e(361), FV.e(360), FV.e(117), FV.e(114), FV.e(115), FV.e(113), FV.e(359), FV.e(136), FV.e(124)]).then((() => FV(54609)))));

    function Vi(VV) {
      return KV.gameBridge.query("worldCodeAiChunk", VV)
    }

    function Gi() {
      return KV.gameBridge.query("worldCodeAiGameState", null)
    }

    function Fi(VV) {
      const {
        gsUrl: GV,
        gameNameWithVariation: FV,
        lobbyName: kV
      } = yG();
      return (0, MV.postJsonWithMetricsCookiesAndJsonResponse)(`${GV}/code/get-lobby-code`, XV.Eb["get-lobby-code"].toBuffer({
        gameNameWithVariation: FV,
        lobbyName: kV,
        path: VV
      }), {
        retries: 1
      })
    }

    function ki(VV) {
      void 0 !== VV && (0, Nk.reportAnalyticsClick)({
        id: "code_editor.open",
        value: VV
      })
    }
    let ii = !1;
    const li = [],
      fi = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      Ki = (0, kV.memo)((function(VV) {
        var GV, FV, oV, UV;
        let {
          show: ZV,
          onOpen: vV,
          onClose: SV,
          isLobbyCode: nV
        } = VV;
        const xV = (0, kV.useRef)(""),
          [sV, NV] = (0, kV.useState)(null),
          zV = (0, kV.useRef)(nV),
          [VG, GG] = (0, kV.useState)({
            message: null,
            type: null
          }),
          [FG, kG] = (0, kV.useState)(""),
          iG = VG.message ? VG : {
            message: FG,
            type: "warning"
          },
          [lG, KG] = (0, kV.useState)(!0),
          [dG, XG] = (0, TG.x)(TG.n),
          [MG, LG] = (0, TG.x)(TG.g),
          [jG, wG] = (0, kV.useState)(!1),
          [oG, OG] = (0, kV.useState)(!1),
          tG = (0, kV.useRef)(null),
          qG = (0, kV.useRef)(!1);
        (0, kV.useEffect)((() => {
          var VV;
          oG && qG.current && (qG.current = !1, null === (VV = tG.current) || void 0 === VV || VV.focus())
        }), [oG]);
        const AG = (0, Jk.e)(),
          cG = (0, kV.useRef)(null),
          pG = (0, kV.useRef)(null);
        (0, kV.useEffect)((() => {
          ZV && (cG.current = null)
        }), [ZV]);
        const {
          worldPanelHud: aG
        } = (0, nF.l)(["worldPanelHud"]), DG = (0, uk.k)(), CG = VV => {
          !ZV || "report" === VV && nV || (nV || (cG.current = VV), IF.current = !0)
        };
        (0, lV.d)("OpenReportMenu", (() => {
          CG("report")
        })), (0, lV.d)("OpenStoreFromCodeEditor", (() => {
          CG("store")
        })), (0, kV.useEffect)((() => {
          const VV = cG.current,
            GV = (0, rk.x)(DG);
          null === VV || "report" === VV && ("makeReport" === GV || "makeDiscordReport" === GV) || "store" === VV && DG.some((VV => "page" === VV.kind)) || (cG.current = null, DG.every((VV => "pause" === VV.kind)) ? iV.i.wX("EditCodeBlock", {
            pos: sV,
            canChangePos: zV.current
          }) : (0, DF.F)())
        }), [DG, sV]);
        const UG = (0, kV.useRef)(!1);
        (0, kV.useEffect)((() => {
          nV && ((0, rk.l)(DG, fV.j.WORLD_CODE) ? ZV ? UG.current && (UG.current = !1, pG.current = hF.current, iV.i.wX("EditLobbyCode", {
            pos: sV
          })) : UG.current = !0 : UG.current && (UG.current = !1, (0, DF.F)()))
        }), [DG, ZV, nV, sV]), (0, kV.useEffect)((() => {
          if (ZV) return () => {
            pG.current = null
          }
        }), [ZV]);
        const [JG, EG] = function() {
          const [VV, GV] = (0, kV.useState)(ii);
          return (0, lV.d)("CodeEditorAiHelperShown", (VV => {
            GV(VV)
          })), [VV, (0, kV.useCallback)((VV => {
            ii = VV, iV.i.wX("CodeEditorAiHelperShown", VV)
          }), [])]
        }(), [uG, rG] = (0, kV.useState)(null), [ZG, WG] = (0, kV.useState)([]), [vG, SG] = (0, kV.useState)(0), [PG, HG] = (0, kV.useState)(0), [nG, xG] = (0, kV.useState)(""), NG = (0, kV.useRef)(null), [zG, bG] = (0, kV.useState)(nV ? sk.f : null), hG = nV || null !== sV, QG = (0, RV.l)("canEditCode"), VF = (0, RV.l)("canUseDevCreativeItems"), GF = (0, mF.k)("welcome"), FF = (0, mF.k)("docsOverview"), kF = FF ? "docsOverview" : "welcome", iF = null !== FF && void 0 !== FF ? FF : GF, lF = !!QG && ("docsButton" === iF || "hideDocsButton" === iF), fF = (0, mF.k)("aiHelperOverview"), KF = fF ? "aiHelperOverview" : "welcome", yF = null !== fF && void 0 !== fF ? fF : GF, IF = (0, kV.useRef)(!1), dF = (0, kV.useRef)(!1), XF = (0, kV.useRef)(null), [MF, LF] = (0, kV.useState)(""), [RF, eF] = (0, kV.useState)(!1), [gF, YF] = (0, kV.useState)(null), wF = (0, dV.i)("connectedGame"), oF = nV && QG && "classic" === wF.gameNameWithVariation && !(0, qV.B)(wF.lobbyName), [qF, AF] = (0, kV.useState)(null), [TF, cF] = (0, kV.useState)({
          [AV.c]: ""
        }), [pF, UF] = (0, kV.useState)(void 0), JF = `${wF.gameNameWithVariation}/${wF.lobbyName}`;
        (0, kV.useEffect)((() => {
          UF(void 0)
        }), [JF]);
        const [EF, uF] = (0, kV.useState)({
          assets: {},
          revision: 0
        }), ZF = (0, kV.useRef)(EF), WF = (0, kV.useCallback)((VV => {
          var GV;
          VV.revision < ZF.current.revision || (ZF.current = VV, uF(VV), kG(VV.startupError ? `Schematics could not load: ${VV.startupError}` : ""), null === (GV = Xk.current) || void 0 === GV || GV.onLobbyFilesChanged({
            ...kk.current,
            ...(0, WV.n)(VV.assets)
          }))
        }), []), [vF, SF] = (0, kV.useState)(AV.c), [PF, xF] = (0, kV.useState)(null), [sF, NF] = (0, kV.useState)(null), zF = (0, kV.useRef)(!1), bF = (0, kV.useRef)(null), hF = (0, kV.useRef)(vF);
        hF.current = vF;
        const QF = (0, kV.useRef)(PF);
        QF.current = PF;
        const Vk = PF ? null : gF,
          Gk = Vk && !Vk.engineLocked ? Vk.worldCodeEngine : null,
          Fk = (0, kV.useRef)(sF);
        Fk.current = sF;
        const kk = (0, kV.useRef)(TF);
        kk.current = TF;
        const ik = (0, kV.useRef)(null),
          lk = (0, kV.useRef)(null),
          [Kk, yk] = (0, kV.useState)(!1),
          Ik = (0, hV.k)(),
          dk = (0, kV.useRef)([]),
          Xk = (0, kV.useRef)(null),
          Mk = (0, kV.useRef)(null),
          Lk = (0, kV.useRef)(null);

        function jk(VV) {
          GG(VV), clearTimeout(XF.current), XF.current = setTimeout((() => {
            GG({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Rk = (0, kV.useCallback)((function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            zF.current && bF.current && (KV.gameBridge.send("sendCodeCollab", {
              Cl: TV.d.Leave,
              Ul: (0, TV.A)(bF.current),
              kX: !!VV || null
            }), zF.current = !1, bF.current = null), AF(null)
          }), []),
          ek = (0, kV.useCallback)((VV => {
            const GV = {
              kind: "lobby",
              path: VV
            };
            bF.current = GV, SF(VV), xV.current = "", KV.gameBridge.send("sendCodeCollab", {
              Cl: TV.d.Join,
              Ul: (0, TV.A)(GV)
            }), zF.current = !0
          }), []),
          wk = (0, kV.useCallback)((VV => {
            var GV;
            const FV = null === (GV = Mk.current) || void 0 === GV ? void 0 : GV.collabState;
            return FV && "lobby" === FV.docKey.kind && FV.docKey.path === VV && hF.current === VV ? Promise.resolve({
              doc: FV.doc,
              version: FV.version,
              clientID: FV.clientID,
              docKey: FV.docKey,
              httpConfig: FV.httpConfig
            }) : new Promise(((GV, FV) => {
              const kV = setTimeout((() => {
                  dk.current = dk.current.filter((VV => VV !== iV)), FV(new Error(`Timed out joining ${VV}`))
                }), 15e3),
                iV = FV => {
                  "lobby" === FV.docKey.kind && FV.docKey.path === VV && (clearTimeout(kV), dk.current = dk.current.filter((VV => VV !== iV)), GV(FV))
                };
              dk.current.push(iV), hF.current !== VV ? (Rk(!0), ek(VV)) : zF.current || ek(VV)
            }))
          }), [ek, Rk]),
          Ok = (0, kV.useCallback)((async function(VV, GV) {
            let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const kV = Date.now();
            let iV = VV in kk.current;
            for (; iV !== GV;) {
              if (Date.now() - kV > FV) throw new Error(`Timed out waiting for lobby path ${VV} present=${GV}`);
              await (0, QV.J)(50), iV = VV in kk.current
            }
          }), []),
          qk = (0, kV.useCallback)((VV => {
            const GV = kk.current,
              FV = AV.c in GV && AV.f in GV;
            if (!(0, cV.j)(VV) || FV) {
              if (hF.current === VV) {
                var kV;
                const iV = FV && (0, cV.j)(VV) ? VV === AV.c ? AV.f : AV.c : null !== (kV = (0, cV.d)(GV)) && void 0 !== kV ? kV : AV.c;
                lk.current = {
                  fromPath: VV,
                  toPath: iV
                }, SF(iV)
              }
              KV.gameBridge.send("sendCodeCollab", {
                Cl: TV.d.DeleteFile,
                Ul: (0, TV.A)({
                  kind: "lobby",
                  path: hF.current
                }),
                iX: VV
              })
            }
          }), []),
          Ak = (0, kV.useCallback)((VV => {
            pG.current = null, xF(null), NF(null), !nV || VV === hF.current && zF.current || (Rk(!0), ek(VV))
          }), [nV, Rk, ek]),
          Tk = (0, kV.useCallback)(((VV, GV) => {
            const FV = rV.g[VV],
              kV = FV && GV in FV.files ? GV : "index.ts";
            if (VV !== QF.current || kV !== Fk.current) {
              var iV;
              if (VV !== QF.current) null === (iV = Xk.current) || void 0 === iV || iV.stopContinuousSync(), Rk(!0);
              xF(VV), NF(kV)
            }
          }), [Rk]),
          ck = (0, kV.useCallback)((VV => {
            var GV;
            const FV = hF.current,
              kV = kk.current[FV],
              iV = zF.current && !QF.current && FV in VV && void 0 !== kV ? {
                ...VV,
                [FV]: kV
              } : VV;
            cF(iV);
            const lV = ik.current;
            if (lV && lV in VV) ik.current = null, lV !== hF.current && Ak(lV);
            else if (!(hF.current in VV) && zF.current && !QF.current) {
              var fV;
              Ak(null !== (fV = (0, cV.d)(VV)) && void 0 !== fV ? fV : AV.c)
            }
            null === (GV = Xk.current) || void 0 === GV || GV.onLobbyFilesChanged({
              ...iV,
              ...(0, WV.n)(ZF.current.assets)
            })
          }), [Ak]),
          pk = (0, kV.useCallback)((() => Fi(hF.current).then((async VV => {
            if (!zF.current || !VV.files) return null;
            ck(VV.files);
            const GV = await IG({
              action: "state"
            });
            return WF(GV), {
              ...VV.files,
              ...(0, WV.n)(GV.assets)
            }
          })).catch((VV => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", VV), jk({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [ck, WF]),
          mk = () => {
            SV()
          },
          Dk = ZV && (0, zk.i)(DG);
        xk(Dk, mk), (0, kV.useEffect)((() => {
          if (kG(""), !ZV || !nV) return;
          let VV = !1;
          return ZF.current = {
            assets: {},
            revision: 0
          }, uF(ZF.current), IG({
            action: "state"
          }).then((GV => {
            VV || WF(GV)
          })).catch((GV => {
            console.error("Could not load project schematics", GV), VV || kG("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            VV = !0
          }
        }), [ZV, nV, WF]);
        const Pk = (0, kV.useCallback)((function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            bF.current && ("lobby" === bF.current.kind && gk.e.startRun(), KV.gameBridge.send("sendCodeCollab", {
              Cl: TV.d.Submit,
              Ul: (0, TV.A)(bF.current),
              ...VV ? {
                rl: "keepOpen"
              } : {}
            }))
          }), []),
          Hk = function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === GF && ((0, DF.i)("exportButton"), IF.current = !0), (0, yV.h)(VV), dF.current = !0, mk()
          },
          Nk = (0, kV.useCallback)((() => {
            if (!bF.current || "lobby" !== bF.current.kind) return;
            const VV = MF.trim();
            (0, pV.z)(VV) ? (KV.gameBridge.send("sendCodeCollab", {
              Cl: TV.d.ReloadAsVariation,
              Ul: (0, TV.A)(bF.current),
              rl: VV
            }), eF(!1)) : jk({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [MF]),
          Ki = (0, kV.useCallback)((VV => {
            KV.gameBridge.send("sendCodeCollab", {
              Cl: TV.d.SetEngine,
              Ul: (0, TV.A)({
                kind: "lobby",
                path: hF.current
              }),
              rl: VV
            })
          }), []),
          yi = (0, kV.useCallback)((VV => {
            if (!QF.current && QG && (zV.current || nV)) {
              if (nV) {
                var GV;
                const FV = (0, cV.q)(kk.current, hF.current),
                  kV = (0, aV.p)(VV, FV);
                return xV.current = kV, cF((VV => ({
                  ...VV,
                  [hF.current]: kV
                }))), void(null === (GV = Xk.current) || void 0 === GV || GV.onDocTextChanged(hF.current, kV))
              }
              xV.current = VV, xG(VV)
            }
          }), [QG, nV]);
        (0, lV.d)("EditLobbyCode", (VV => {
          var GV;
          let {
            pos: FV,
            source: kV
          } = VV;
          gV.featureFlags.canSeePlayerWrittenText && nV && (Rk(), NV(FV), xV.current = "", cF({
            [AV.c]: ""
          }), YF(null), SF(AV.c), xF(null), NF(null), ik.current = null, lk.current = null, null === (GV = Xk.current) || void 0 === GV || GV.stopContinuousSync(), (0, rk.l)(uk.f.stack(), fV.j.WORLD_CODE) || vV(), ki(kV), ek(AV.c))
        })), (0, lV.d)("EditCodeBlock", (VV => {
          let {
            pos: GV,
            canChangePos: FV,
            source: kV
          } = VV;
          if (gV.featureFlags.canSeePlayerWrittenText && !nV)
            if (Rk(), null !== GV && (GV = [...GV]), NV(GV), zV.current = FV, null !== GV) {
              var iV;
              xV.current = "", xG(""), vV(), "codeEditor" === (null === (iV = uk.f.topDialog()) || void 0 === iV ? void 0 : iV.menu) && ki(kV);
              const VV = {
                  kind: "codeBlock",
                  pos: GV
                },
                lV = (0, TV.A)(VV);
              NG.current !== lV && (NG.current = lV, WG([]), HG(vG)), bG((0, sk.e)(lV, [GV[0], GV[1], GV[2]], !!FV)), bF.current = VV, KV.gameBridge.send("sendCodeCollab", {
                Cl: TV.d.Join,
                Ul: (0, TV.A)(VV)
              }), zF.current = !0
            } else ZV && SV()
        })), (0, lV.d)("codeCollabRejoin", (VV => {
          const GV = bF.current ? (0, TV.A)(bF.current) : null;
          GV && VV.docKey === GV && (xV.current = VV.doc, nV || xG(VV.doc), AF((GV => GV ? {
            ...GV,
            doc: VV.doc,
            version: VV.version,
            clientID: (0, uV.e)()
          } : GV)))
        })), (0, lV.d)("codeCollab", (VV => {
          var GV;
          const FV = bF.current ? (0, TV.A)(bF.current) : null;
          if (VV.type === TV.h.LobbyFilesChanged && nV) {
            if ("string" !== typeof VV.files) return void pk();
            try {
              ck(JSON.parse(VV.files))
            } catch (yV) {
              console.error("[CodeCollab] Failed to parse lobby files", yV), pk()
            }
            return
          }
          if (VV.type === TV.h.EngineSettings && nV) return void YF(eG(VV.engineSettings));
          const kV = VV.type === TV.h.Joined ? (0, TV.m)(VV.docKey) : null,
            lV = nV && "lobby" === (null === (GV = bF.current) || void 0 === GV ? void 0 : GV.kind) && (0, cV.j)(bF.current.path) && "lobby" === (null === kV || void 0 === kV ? void 0 : kV.kind) && (0, cV.j)(kV.path);
          if (!FV || VV.docKey === FV || lV)
            if (VV.type !== TV.h.ForceClose) {
              if (ZV)
                if (VV.type === TV.h.Joined) {
                  var fV;
                  const IV = JSON.parse(VV.peers),
                    dV = VV.existingCursors ? JSON.parse(VV.existingCursors) : [],
                    LV = (0, uV.e)(),
                    jV = yG(),
                    {
                      gsUrl: RV,
                      gameNameWithVariation: eV,
                      lobbyName: gV
                    } = jV,
                    YV = null !== (fV = (0, TV.m)(VV.docKey)) && void 0 !== fV ? fV : bF.current;
                  YV && (bF.current = YV, "lobby" === YV.kind && (SF(YV.path), hF.current = YV.path));
                  const wV = YV || (nV ? {
                    kind: "lobby",
                    path: hF.current
                  } : {
                    kind: "codeBlock",
                    pos: sV
                  });

                  function oV(GV) {
                    var FV, kV;
                    if (GV.schematicId && UF(GV.schematicId), !zF.current) return;
                    const iV = null !== (FV = GV.code) && void 0 !== FV ? FV : "",
                      lV = null !== (kV = GV.collabVersion) && void 0 !== kV ? kV : 0;
                    xV.current = iV, nV || xG(iV), nV && GV.files ? cF(GV.files) : nV && cF((VV => ({
                      ...VV,
                      [hF.current]: iV
                    })));
                    const fV = {
                      doc: iV,
                      version: lV,
                      clientID: LV,
                      docKey: wV,
                      peers: IV,
                      editorCount: VV.editorCount,
                      existingCursors: dV,
                      httpConfig: jV
                    };
                    if (AF(fV), "lobby" === wV.kind) {
                      var KV;
                      const VV = {
                        doc: iV,
                        version: lV,
                        clientID: LV,
                        docKey: wV,
                        httpConfig: jV
                      };
                      for (const GV of [...dk.current]) GV(VV);
                      null === (KV = Xk.current) || void 0 === KV || KV.startWhenReady()
                    }
                    GV.canSeeCode ? (clearTimeout(XF.current), GG({
                      message: null,
                      type: null
                    })) : function(VV) {
                      clearTimeout(XF.current), GG(VV)
                    }(fi);
                    const yV = pG.current;
                    pG.current = null, nV && yV && GV.files && yV in GV.files && yV !== hF.current && Ak(yV)
                  }
                  nV ? Fi(hF.current).then(oV).catch((VV => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", VV), Rk()
                  })) : (0, MV.postJsonWithMetricsCookiesAndJsonResponse)(`${RV}/code/get-code-block`, XV.Eb["get-code-block"].toBuffer({
                    gameNameWithVariation: eV,
                    lobbyName: gV,
                    pos: sV
                  }), {
                    retries: 1
                  }).then(oV).catch((VV => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", VV), Rk()
                  }))
                } else if (VV.type === TV.h.Presence) {
                if (!FV) return;
                const OV = JSON.parse(VV.peers);
                AF((GV => GV ? {
                  ...GV,
                  peers: OV,
                  editorCount: VV.editorCount
                } : GV))
              }
            } else {
              var KV;
              if (!FV) return;
              ZV && nV && "keptOpen" === VV.updates && iV.i.wX("CodeEditorKeepEdits");
              const tV = bF.current;
              zF.current = !1, bF.current = null, AF(null);
              if (!nV || "close" === VV.updates) return (0, Ek.h)(), void(ZV && SV());
              if (!ZV) return;
              const qV = kk.current,
                pV = lk.current;
              lk.current = null;
              const aV = "lobby" === (null === tV || void 0 === tV ? void 0 : tV.kind) && tV.path === (null === pV || void 0 === pV ? void 0 : pV.fromPath),
                BV = pV && (aV || pV.toPath in qV || (0, cV.j)(pV.toPath)) ? pV.toPath : hF.current in qV ? hF.current : null !== (KV = (0, cV.d)(qV)) && void 0 !== KV ? KV : AV.c;
              ek(BV)
            }
        })), (0, lV.d)("WorldLinkedSchematic", (VV => {
          UF(VV)
        })), (0, lV.d)("refetchCode", (() => {
          gV.featureFlags.canSeePlayerWrittenText && ZV && zF.current && (QG || (Rk(), nV ? iV.i.wX("EditLobbyCode", {
            pos: sV
          }) : iV.i.wX("EditCodeBlock", {
            pos: sV,
            canChangePos: zV.current
          })))
        }));
        const Ii = (0, kV.useCallback)((() => {
            ZV && (wG(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [ZV]),
          di = (0, kV.useCallback)((() => {
            wG(!1)
          }), []);
        (0, kV.useEffect)((() => {
          ZV && QG && ("docsButton" === iF && jG ? (0, DF.i)("docsButton") : iF && DF.m.includes(iF) && !jG && (wG(!0), EG(!1)))
        }), [ZV, QG, iF, jG, EG]);
        const Xi = (0, kV.useCallback)((() => {
          EG(!1)
        }), [EG]);
        (0, kV.useEffect)((() => {
          ZV && QG && hG && ("aiHelperButton" === yF && JG ? (0, DF.i)("aiHelperButton") : yF && DF.e.includes(yF) && !JG && (EG(!0), wG(!1)))
        }), [ZV, QG, hG, yF, JG, EG]), (0, kV.useEffect)((() => {
          if (!Dk || !QG) return;
          const VV = nV ? "worldCode" : "codeBlock";
          return (0, DF.I)(VV, !0), () => {
            (0, DF.I)(VV, !1)
          }
        }), [Dk, QG, nV]), (0, kV.useEffect)((() => {
          if (ZV) return () => {
            IF.current ? IF.current = !1 : (0, DF.F)()
          }
        }), [ZV]), (0, kV.useEffect)((() => {
          (0, DF.L)("exportButton", !!VF)
        }), [VF]);
        const {
          t: Mi
        } = (0, tV.D)(), Li = !JG && vG > PG, ji = Li ? eV.N : eV.z, Ri = (0, kV.useCallback)(((VV, GV, FV) => {
          iV.i.wX("CodeEditorGoToLine", {
            path: VV,
            line: GV,
            column: FV
          }), nV && Ak(VV)
        }), [nV, Ak]), ei = (0, kV.useMemo)((() => nV ? gk.e : sV && ak.forBlock(sV)), [nV, sV]), gi = (0, kV.useCallback)((() => {
          const VV = bF.current;
          "codeBlock" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? iV.i.wX("codeCollabRun", {
            docKey: (0, TV.A)(VV),
            runId: ak.startRun(VV.pos)
          }): Pk(!0)
        }), [Pk]), Yi = !!QG && (nV || !!zV.current), wi = Yk({
          store: ei,
          codeBlock: !nV,
          run: Yi ? gi : null,
          goToLine: Ri
        }), oi = (0, kV.useCallback)((VV => {
          Lk.current = VV
        }), []), Oi = function(VV, GV) {
          const [FV, iV] = (0, kV.useState)(null);
          return (0, kV.useEffect)((() => {
            if (!GV) return void iV(null);
            let FV = !1;
            return bV(VV).then((VV => {
              FV || iV(VV)
            }), (VV => {
              console.error("[CodeEditor] could not collect the imported plugins", VV), FV || iV(null)
            })), () => {
              FV = !0
            }
          }), [VV, GV]), FV
        }(TF, ZV);
        (0, kV.useEffect)((() => {
          Oi && PF && !Oi.includes(PF) && (xF(null), NF(null), nV && !zF.current && ek(hF.current))
        }), [PF, Oi, nV, ek]), Mk.current = {
          collabState: qF,
          ensureJoinedPath: wk,
          waitForLobbyPath: Ok,
          pullLobbyFiles: pk,
          t: Mi,
          canEditCode: !!QG
        }, Xk.current || (Xk.current = new fG({
          getLobbyFiles: () => ({
            ...kk.current,
            ...(0, WV.n)(ZF.current.assets)
          }),
          deleteSchematic: async VV => {
            const GV = await IG({
              action: "remove",
              path: VV,
              expectedRevision: ZF.current.revision
            });
            WF(GV)
          },
          getActivePath: () => hF.current,
          getCollabSnapshot: () => {
            var VV;
            if (QF.current) return null;
            const GV = null === (VV = Mk.current) || void 0 === VV ? void 0 : VV.collabState;
            return GV ? {
              doc: GV.doc,
              version: GV.version,
              clientID: GV.clientID,
              docKey: GV.docKey,
              httpConfig: GV.httpConfig
            } : null
          },
          replaceActiveDoc: (VV, GV) => {
            var FV, kV;
            return null !== (FV = null === (kV = Lk.current) || void 0 === kV ? void 0 : kV.call(Lk, VV, GV)) && void 0 !== FV && FV
          },
          ensureJoined: VV => Mk.current.ensureJoinedPath(VV),
          createFile: (VV, GV) => {
            !1 !== (null === GV || void 0 === GV ? void 0 : GV.focus) && (ik.current = VV), KV.gameBridge.send("sendCodeCollab", {
              Cl: TV.d.CreateFile,
              Ul: (0, TV.A)({
                kind: "lobby",
                path: hF.current
              }),
              iX: VV
            })
          },
          renameFile: (VV, GV) => {
            const FV = (0, TV.A)({
              kind: "lobby",
              path: hF.current
            });
            hF.current === VV && (lk.current = {
              fromPath: VV,
              toPath: GV
            }, SF(GV)), KV.gameBridge.send("sendCodeCollab", {
              Cl: TV.d.RenameFile,
              Ul: FV,
              iX: VV,
              lX: GV
            })
          },
          deleteFile: VV => {
            qk(VV)
          },
          waitForLobbyPath: (VV, GV, FV) => Mk.current.waitForLobbyPath(VV, GV, FV),
          pullLobbyFiles: () => Mk.current.pullLobbyFiles(),
          setMessage: (VV, GV) => {
            jk({
              message: VV,
              type: GV
            })
          },
          onUnlinked: () => {
            yk(!1)
          },
          t: VV => Mk.current.t(VV),
          canEditCode: () => Mk.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: VV,
              lobbyName: GV
            } = KV.gameBridge.latest("connectedGame");
            return (0, hV.d)(VV, GV)
          }
        }));
        const ti = (0, kV.useCallback)((async VV => {
            const GV = Xk.current;
            if (!GV) return !1;
            try {
              return await GV.writeLobbyFiles(VV)
            } catch (FV) {
              return console.error("World Code AI: couldn't write the change", FV), !1
            }
          }), []),
          qi = (0, kV.useCallback)((async VV => {
            var GV, FV;
            const kV = null === (GV = VV.find((VV => VV.path === tk.e))) || void 0 === GV ? void 0 : GV.text,
              iV = bF.current;
            return void 0 !== kV && "codeBlock" === (null === iV || void 0 === iV ? void 0 : iV.kind) && (!(null === (FV = Lk.current) || void 0 === FV || !FV.call(Lk, (0, TV.A)(iV), kV)) && (xV.current = kV, xG(kV), !0))
          }), []),
          Ai = (0, kV.useCallback)((async () => {
            try {
              var VV, GV;
              const FV = await Fi(AV.c);
              return !1 === FV.canSeeCode ? null : null !== (VV = FV.files) && void 0 !== VV ? VV : {
                [AV.c]: null !== (GV = FV.code) && void 0 !== GV ? GV : ""
              }
            } catch (FV) {
              return console.error("World Code AI: couldn't read World Code for a code block", FV), null
            }
          }), []),
          Ti = (0, kV.useMemo)((() => ({
            [tk.e]: nG
          })), [nG]),
          ci = (0, kV.useCallback)(((VV, GV) => {
            iV.i.wX("CodeEditorGoToLine", {
              path: tk.e,
              line: GV
            })
          }), []);
        (0, kV.useEffect)((() => {
          JG && ZV && HG(vG)
        }), [JG, ZV, vG]);
        const ai = (0, kV.useCallback)((() => {
            var VV, GV;
            Pk();
            const FV = (0, gV.isTouchscreen)() ? "open World Code again" : `press ${null!==(VV=null===(GV=YV.y.OpenCodeEditor)||void 0===GV?void 0:GV[0])&&void 0!==VV?VV:"F8"}`,
              kV = nV ? `\ud83e\udd16 Try out your change, then ${FV} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            iV.i.wX("chat", {
              content: [{
                str: kV,
                style: {
                  color: BV.s.cyanUiText
                }
              }]
            })
          }), [Pk, nV]),
          Bi = (0, kV.useCallback)((VV => {
            const GV = sV,
              FV = zV.current;
            nV || !GV || KV.gameBridge.lookup("codeBlockClickable", GV) ? (0, Ek.j)(VV, {
              submit: () => {
                Pk(), iV.i.wX("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: BV.s.cyanUiText
                    }
                  }]
                }), !nV && GV && setTimeout((() => {
                  KV.gameBridge.send("clickCodeBlock", GV)
                }), 1e3)
              },
              reopen: () => {
                (0, jF.n)() || (nV ? iV.i.wX("EditLobbyCode", {
                  pos: GV
                }) : iV.i.wX("EditCodeBlock", {
                  pos: GV,
                  canChangePos: FV
                }))
              }
            }) : ai()
          }), [Pk, nV, sV, ai]),
          mi = (0, kV.useCallback)((() => {
            EG(!1)
          }), [EG]),
          Di = (0, kV.useRef)(mk);
        Di.current = mk;
        const Ci = (0, kV.useCallback)((function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            iV.i.wX("WorldCodeAiDraft", {
              text: VV,
              send: GV
            }), iV.i.wX("EditLobbyCode", {
              pos: sV
            })
          }), [sV]),
          Ui = (0, kV.useCallback)((VV => {
            VV.codeBlock && !nV && Di.current(), VV.codeBlock ? iV.i.wX("EditCodeBlock", {
              pos: [...VV.pos],
              canChangePos: VV.canChangePos
            }) : iV.i.wX("EditLobbyCode", {
              pos: sV
            })
          }), [sV, nV]);
        (0, lV.d)("WorldCodeAiDraft", (VV => {
          nV && (rG(VV), EG(!0))
        }));
        const Ji = !!QG && !!iF && DF.m.includes(iF),
          Ei = !!QG && !!yF && DF.e.includes(yF);
        (0, kV.useEffect)((() => {
          ZV && JG && hG && !Ji && wG(!1)
        }), [ZV, JG, hG, Ji]);
        const ui = (0, kV.useCallback)((() => {
            EG(!1), wG(!1)
          }), [EG]),
          {
            sX: ri,
            setWorld: Zi,
            toggleWorld: Wi
          } = function(VV) {
            let {
              showAi: GV,
              showDocs: FV,
              showChat: iV,
              showConsole: lV,
              hideOtherRightPanels: fV
            } = VV;
            const [KV, yV] = (0, kV.useState)("hidden"), IV = (0, kV.useRef)(null), dV = (0, kV.useCallback)((() => {
              IV.current = null, yV((VV => "hidden" === VV ? VV : (0, BG.g)() ? "hidden" : "shown"))
            }), []);
            (0, kV.useEffect)((() => {
              (GV || FV) && dV()
            }), [GV, FV, dV]), (0, kV.useEffect)((() => {
              iV && dV()
            }), [iV, dV]), (0, kV.useEffect)((() => {
              lV && dV()
            }), [lV, dV]);
            const XV = "hidden" !== KV && (0, BG.g)();
            (0, kV.useLayoutEffect)((() => {
              if (XV) {
                const VV = document.activeElement;
                VV instanceof HTMLElement && VV.closest(".cm-content") && (IV.current = VV, VV.blur())
              } else {
                var VV;
                null === (VV = IV.current) || void 0 === VV || VV.focus(), IV.current = null
              }
            }), [XV]);
            const MV = (0, kV.useCallback)((() => {
              "hidden" === KV ? (yV("shown"), (0, BG.g)() && fV()) : yV("hidden")
            }), [KV, fV]);
            return {
              sX: KV,
              setWorld: yV,
              toggleWorld: MV
            }
          }({
            showAi: JG,
            showDocs: jG,
            showChat: oG,
            showConsole: wi.shown,
            hideOtherRightPanels: ui
          }),
          vi = (0, kV.useCallback)((() => {
            Zi("hidden")
          }), [Zi]),
          Si = (0, kV.useCallback)((() => {
            OG(!1)
          }), []),
          Pi = JG && null !== zG && hG,
          Hi = (0, kV.useCallback)((() => {
            rG(null)
          }), []),
          [ni, xi] = (0, kV.useState)(null);
        (0, lV.d)("WorldCodeAiSelection", (VV => {
          ZV && (xi(VV), EG(!0), wG(!1))
        }));
        const si = (0, kV.useCallback)((() => {
          xi(null)
        }), []);
        (0, kV.useEffect)((() => gk.e.subscribeErrors((VV => {
          let {
            text: GV
          } = VV;
          (nV || null !== NG.current) && (WG((VV => [...VV, GV].slice(-10))), SG((VV => VV + 1)), (0, Ek.d)(GV))
        }))), [nV]), (0, kV.useEffect)((() => {
          if (!ZV || !nV || !Ik) return;
          let VV = !1;
          return (async (GV, FV) => {
            const kV = await (null === (GV = Xk.current) || void 0 === GV ? void 0 : GV.tryRestoreHandle());
            !VV && kV && (yk(!0), null === (FV = Xk.current) || void 0 === FV || FV.startWhenReady())
          })(), () => {
            VV = !0
          }
        }), [ZV, nV, Ik]), (0, kV.useEffect)((() => {
          var VV;
          ZV || (null === (VV = Xk.current) || void 0 === VV || VV.stopContinuousSync(), Rk(!1), dF.current && (dF.current = !1, (0, IV.d)()))
        }), [ZV, Rk]);
        const Ni = (0, kV.useCallback)((async () => {
            if (Ik && Xk.current) try {
              if (!await Xk.current.linkFolder()) return;
              yk(!0), await Xk.current.startWhenReady()
            } catch (VV) {
              console.error("[WorldCodeDirectorySync] Link failed", VV), jk({
                message: Mi("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Ik, Mi]),
          zi = (0, kV.useCallback)((async () => {
            Xk.current && await Xk.current.unlinkFolder()
          }), []),
          bi = (0, kV.useCallback)((() => {
            Ik ? Kk ? zi() : Ni() : CV.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: PV.c
            })
          }), [Ik, Kk, Ni, zi]),
          Qi = {
            chat: oG && AG,
            console: wi.shown,
            worldView: "hidden" !== ri,
            docs: jG,
            ai: Pi
          },
          Vl = OF(mG.filter((VV => Qi[VV]))),
          Gl = VV => Vl.includes(VV),
          Fl = Gl("worldView") && !(nV && null !== (0, rk.N)(DG)),
          kl = VV => Qi[VV] && !Gl(VV),
          il = (VV, GV) => () => {
            kl(VV) ? sG(VV) : GV()
          },
          ll = Ji && kl("docs") ? "docs" : Ei && kl("ai") && "ai";
        (0, kV.useEffect)((() => {
          ll && sG(ll)
        }), [ll]);
        const fl = (0, JV.jsx)(fk, {
            shown: ri,
            inView: Fl,
            setShown: Zi,
            canInsertCode: !!QG && !PF,
            unlock: nV ? vk : Sk
          }),
          Kl = (0, JV.jsx)(kV.Suspense, {
            fallback: (0, JV.jsx)("div", {
              className: "DocsPanel",
              children: (0, JV.jsx)(wV.c, {})
            }),
            children: (0, JV.jsx)(hk, {
              popOutDocs: Ii,
              hideDocs: di,
              tutorialEnabled: !!QG
            })
          }),
          yl = Pi && (0, JV.jsx)(kV.Suspense, {
            fallback: (0, JV.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, JV.jsx)(wV.c, {})
            }),
            children: (0, JV.jsx)(Qk, {
              target: zG,
              chatKey: `${wF.gameNameWithVariation}/${wF.lobbyName}/aiHelper`,
              historyKey: `${wF.gameNameWithVariation}/${wF.lobbyName}/${zG.key}`,
              schematicId: pF,
              files: zG.codeBlock ? Ti : TF,
              activePath: zG.codeBlock ? tk.e : vF,
              canEdit: !!QG && (zG.codeBlock ? !!zV.current : !PF),
              isLoaded: null !== qF,
              errors: ZG,
              errorCount: vG,
              applyFiles: zG.codeBlock ? qi : ti,
              submit: ai,
              testRun: Bi,
              close: mi,
              goToLine: zG.codeBlock ? ci : Ri,
              openWorldCode: zG.codeBlock ? Ci : void 0,
              readWorldCode: zG.codeBlock ? Ai : void 0,
              viewChunk: Vi,
              viewGameState: Gi,
              openTarget: QG ? Ui : void 0,
              draft: uG,
              onDraftUsed: Hi,
              selection: ni,
              onSelectionUsed: si
            }, zG.key)
          }),
          Il = nV && "hidden" !== ri,
          dl = {
            CodeEditorLight: dG,
            WorldShown: Fl,
            WorldTouchControl: "touchControls" === aG
          },
          Xl = (0, JV.jsxs)(JV.Fragment, {
            children: [(0, JV.jsx)(BF.i, {
              tooltipInner: Mi(VF ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: VF ? void 0 : 0,
              hideTooltip: "exportButton" === GF,
              children: (0, JV.jsx)(mF.i, {
                tutorial: "welcome",
                step: "exportButton",
                text: Mi("codeEditor:tutorialExport"),
                enabled: !!QG,
                children: (0, JV.jsx)(eV.h, {
                  className: "CodeEditorButton",
                  disabled: !VF,
                  onClick: () => {
                    Hk()
                  },
                  padDestructive: !0,
                  children: Mi("codeEditor:exportWorld")
                })
              })
            }), VF && Date.now() < Date.UTC(2027, 0, 1) && (0, JV.jsx)(rF, {
              onExport: Hk
            }), (0, JV.jsx)(Bk, {
              sX: ri,
              setWorld: Zi,
              toggleWorld: Wi,
              aiShown: Pi,
              closeAi: mi
            })]
          }),
          Ml = QG && (0, JV.jsx)(BF.i, {
            tooltipInner: Mi("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === GF,
            children: (0, JV.jsx)(mF.i, {
              tutorial: "welcome",
              step: "helpButton",
              text: Mi("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, JV.jsx)(eV.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: Mi("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, DF.i)("helpButton"), CV.NotificationProvider.showCustomPopup({
                    body: VV => (0, JV.jsx)(CF, {
                      close: VV
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: PV.c
                  })
                },
                children: (0, JV.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, JV.jsx)(mV.e, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          Ll = (0, JV.jsxs)(JV.Fragment, {
            children: [(0, JV.jsx)(mF.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: Mi("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!QG && !nV
            }), (0, JV.jsx)(mF.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, JV.jsxs)(JV.Fragment, {
                children: [(0, JV.jsx)("p", {
                  children: Mi("codeEditor:tutorialWorldCodeWelcome")
                }), (0, JV.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, JV.jsx)("li", {
                    children: Mi("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, JV.jsx)("li", {
                    children: Mi("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, JV.jsx)("li", {
                    children: Mi("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!QG && nV
            }), (0, JV.jsx)(EV, {
              peers: null !== (GV = null === qF || void 0 === qF ? void 0 : qF.peers) && void 0 !== GV ? GV : []
            }), (0, JV.jsxs)("div", {
              className: OV()("CodeEditorMainArea", {
                WorldCovers: Fl && "expanded" === ri,
                WorldCoversWhenNarrow: Fl && "shown" === ri
              }),
              children: [(0, JV.jsxs)(tF, {
                panels: {
                  chat: Qi.chat && {
                    content: (0, JV.jsx)(HF, {
                      inputRef: tG
                    }),
                    close: Si
                  },
                  console: Qi.console && {
                    content: wi.render(),
                    close: wi.close
                  },
                  worldView: Qi.worldView && {
                    content: fl,
                    close: vi
                  },
                  docs: Qi.docs && {
                    content: Kl,
                    close: Ji ? void 0 : di
                  },
                  ai: Qi.ai && {
                    content: yl,
                    close: Ei ? void 0 : mi
                  }
                },
                worldExpanded: "expanded" === ri,
                children: [nV && (0, JV.jsx)(HV, {
                  schematics: EF.assets,
                  onManageSchematic: VV => {
                    QG && CV.NotificationProvider.showCustomPopup({
                      body: GV => (0, JV.jsx)(RG, {
                        initialPath: VV,
                        onChanged: WF,
                        onClose: GV
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: PV.c
                    })
                  },
                  files: TF,
                  activePath: vF,
                  canEdit: !!QG,
                  directoryLinked: Kk,
                  pluginNames: null !== Oi && void 0 !== Oi ? Oi : li,
                  activePluginName: PF,
                  activePluginFile: sF,
                  onSelect: Ak,
                  onSelectPlugin: Tk,
                  onToggleDirectorySync: bi,
                  onCreate: VV => {
                    ik.current = VV, KV.gameBridge.send("sendCodeCollab", {
                      Cl: TV.d.CreateFile,
                      Ul: (0, TV.A)({
                        kind: "lobby",
                        path: hF.current
                      }),
                      iX: VV
                    })
                  },
                  onRename: (VV, GV) => {
                    hF.current === VV && (lk.current = {
                      fromPath: VV,
                      toPath: GV
                    }, SF(GV)), KV.gameBridge.send("sendCodeCollab", {
                      Cl: TV.d.RenameFile,
                      Ul: (0, TV.A)({
                        kind: "lobby",
                        path: hF.current
                      }),
                      iX: VV,
                      lX: GV
                    })
                  },
                  onRenameFolder: (VV, GV) => {
                    const [FV] = (0, cV.m)([hF.current], VV, GV);
                    FV && (lk.current = {
                      fromPath: FV[0],
                      toPath: FV[1]
                    }, SF(FV[1])), KV.gameBridge.send("sendCodeCollab", {
                      Cl: TV.d.RenameFolder,
                      Ul: (0, TV.A)({
                        kind: "lobby",
                        path: hF.current
                      }),
                      iX: VV,
                      lX: GV
                    })
                  },
                  onDelete: qk
                }), (0, JV.jsx)(kV.Suspense, {
                  fallback: (0, JV.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, JV.jsx)(wV.c, {})
                  }),
                  children: (0, JV.jsx)(bk, {
                    isLobbyCode: nV,
                    code: qF ? qF.doc : xV.current,
                    files: nV ? TF : void 0,
                    activePath: nV ? vF : void 0,
                    pluginName: PF,
                    pluginFile: sF,
                    pluginSource: PF && sF ? null === (FV = rV.g[PF]) || void 0 === FV ? void 0 : FV.files[sF] : void 0,
                    onChange: yi,
                    canEditCode: QG,
                    setTemporaryMessage: jk,
                    onEscape: nk,
                    showTooltips: lG,
                    lightMode: dG,
                    collabState: qF,
                    setActiveDocReplacer: oi,
                    showAiHints: hG && MG,
                    canAiChangeCode: Yi,
                    consoleStore: ei,
                    onRemoteDocChange: VV => {
                      var GV;
                      (xV.current = VV, nV) ? (cF((GV => ({
                        ...GV,
                        [hF.current]: VV
                      }))), null === (GV = Xk.current) || void 0 === GV || GV.onDocTextChanged(hF.current, VV)) : xG(VV)
                    }
                  })
                })]
              }), (0, JV.jsx)("div", {
                className: OV()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !iG.message,
                  CodeEditorMessageSuccess: "success" === iG.type
                }),
                children: iG.message && (0, JV.jsx)(LV.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: iG.message
                })
              })]
            }), !nV && QG && zV.current && (0, JV.jsx)(gG, {
              length: nG.length
            }), nV && QG && !PF && (0, JV.jsx)(gG, {
              length: null !== (oV = null === (UV = TF[vF]) || void 0 === UV ? void 0 : UV.length) && void 0 !== oV ? oV : 0,
              worldCodeOtherFilesLength: (0, cV.q)(TF, vF)
            }), (null === Vk || void 0 === Vk ? void 0 : Vk.fallback) && (0, JV.jsx)(YG, {
              fallback: Vk.fallback,
              onGoToLine: Ri
            }), (0, JV.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, JV.jsx)(BF.i, {
                tooltipInner: Mi(dG ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, JV.jsx)(eV.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: Mi(dG ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    XG(!dG)
                  },
                  children: (0, JV.jsx)(mV.e, {
                    name: dG ? "moon" : "sun-bright"
                  })
                })
              }), (0, JV.jsx)(BF.i, {
                tooltipInner: Mi(Il ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, JV.jsx)(eV.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Pk(Il), Il && sG("worldView")
                  },
                  padDefaultFocus: !0,
                  children: Mi("codeEditor:submitCode")
                })
              }), (0, JV.jsxs)(Ck, {
                forceOpen: lF,
                children: [(0, JV.jsx)(mF.i, {
                  tutorial: kF,
                  step: jG ? "hideDocsButton" : "docsButton",
                  text: Mi(jG ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!QG,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: jG && "welcome" === kF ? di : void 0,
                  children: (0, JV.jsx)(Uk, {
                    id: "docs",
                    shown: Gl("docs"),
                    toggle: il("docs", (() => {
                      (0, DF.i)(jG ? "hideDocsButton" : "docsButton"), wG(!jG), EG(!1)
                    }))
                  })
                }), AG && (0, JV.jsx)(Uk, {
                  id: "chat",
                  shown: Gl("chat"),
                  toggle: il("chat", (() => {
                    qG.current = !oG, OG(!oG)
                  }))
                }), ei && (0, JV.jsx)(Uk, {
                  id: "console",
                  shown: Gl("console"),
                  toggle: il("console", wi.toggle)
                }), (0, JV.jsx)(Uk, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: Fl,
                  toggle: il("worldView", Wi)
                })]
              }), hG && (0, JV.jsx)(mF.i, {
                tutorial: KF,
                step: JG ? "hideAiHelperButton" : "aiHelperButton",
                text: Mi(JG ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === KF ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!QG,
                placement: "top",
                waitForClick: !0,
                onPrevious: JG && "welcome" === KF ? Xi : void 0,
                children: (0, JV.jsx)(ji, {
                  className: "CodeEditorButton",
                  onClick: il("ai", (() => {
                    (0, DF.i)(JG ? "hideAiHelperButton" : "aiHelperButton"), EG(!JG), wG(!1)
                  })),
                  children: JG && !kl("ai") ? "Hide AI Helper" : Li ? "Fix error with AI" : "AI Helper"
                })
              }), (0, JV.jsx)(BF.i, {
                tooltipInner: Mi("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, JV.jsx)(eV.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    iV.i.wX("FormatCode")
                  },
                  children: Mi("codeEditor:formatCode")
                })
              }), (0, JV.jsx)(BF.i, {
                tooltipInner: Mi("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, JV.jsx)(eV.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(xV.current).then((() => {
                      jk({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      jk({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: Mi("codeEditor:copyCode")
                })
              }), (0, JV.jsx)(BF.i, {
                tooltipInner: Mi(lG ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, JV.jsx)(eV.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    KG(!lG)
                  },
                  children: Mi(lG ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !nV && (0, JV.jsx)(BF.i, {
                tooltipInner: Mi("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === GF,
                children: (0, JV.jsx)(mF.i, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: Mi("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!QG,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, JV.jsx)(eV.z, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === GF && ((0, DF.i)("worldCodeButton"), IF.current = !0), iV.i.wX("EditLobbyCode", {
                        pos: sV
                      })
                    },
                    children: Mi("codeEditor:worldCode")
                  })
                })
              }), (nV || Gk || hG) && (0, JV.jsx)(BF.i, {
                tooltipInner: Mi("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, JV.jsx)(eV.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    eF(!0)
                  },
                  children: (0, JV.jsx)(mV.e, {
                    name: "ellipsis"
                  })
                })
              })]
            }), RF && (0, JV.jsx)(DV.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                eF(!1)
              },
              body: (0, JV.jsx)(aF, {
                engine: Gk,
                onSetEngine: Ki,
                aiHints: hG ? {
                  shown: MG,
                  setShown: LG
                } : null,
                isWorldCode: nV,
                variation: oF ? {
                  name: MF,
                  setName: LF,
                  reload: Nk
                } : null
              })
            })]
          });
        return nV ? ZV && (0, JV.jsxs)(Zk.c, {
          className: OV()("CodeEditorBg", dl),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, JV.jsx)(Wk.e, {
            children: (0, JV.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [Xl, Ml]
            })
          }), Ll]
        }) : (0, JV.jsxs)(jV.d, {
          className: OV()("CodeEditorBg", dl),
          close: mk,
          escDoesExit: !1,
          show: ZV,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, JV.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, JV.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, JV.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: Xl
            }), (0, JV.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Ml, (0, JV.jsx)(BF.i, {
                tooltipInner: Mi("codeEditor:closeTooltip"),
                children: (0, JV.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    mk()
                  },
                  children: (0, JV.jsx)(eV.g, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), Ll]
        })
      }))
  },
  42576: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      g: () => dV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1979),
      KV = FV(1444);
    const yV = 200,
      IV = 160;

    function dV() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function XV(VV) {
      let {
        side: GV,
        defaultSize: FV,
        covers: iV,
        onClose: dV,
        className: XV,
        children: MV
      } = VV;
      const LV = (0, kV.useRef)(null),
        [jV, RV] = (0, kV.useState)(null),
        [eV, gV] = (0, kV.useState)(FV);
      eV !== FV && (gV(FV), RV(null));
      const YV = (0, kV.useRef)(null),
        wV = "top" === GV || "bottom" === GV,
        oV = VV => wV ? VV.clientY : VV.clientX,
        OV = () => {
          YV.current = null
        };
      return (0, KV.jsxs)("div", {
        ref: LV,
        className: lV()("ResizableSidePanel", GV && `ResizableSidePanel-${GV}`, XV, {
          Covers: "always" === iV,
          CoversWhenNarrow: "narrow" === iV,
          Dragged: null !== jV
        }),
        style: {
          [wV ? "height" : "width"]: null !== jV && void 0 !== jV ? jV : FV
        },
        children: [MV, GV && (0, KV.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": wV ? "horizontal" : "vertical",
          onPointerDown: VV => {
            if (0 !== VV.button) return;
            VV.preventDefault();
            const GV = LV.current,
              FV = Array.from(GV.parentElement.children).reduce(((VV, FV) => {
                const kV = getComputedStyle(FV);
                if (FV === GV || "0" === kV.flexGrow) return VV;
                const iV = wV ? kV.minHeight : kV.minWidth,
                  lV = parseFloat(iV);
                "auto" === iV || iV.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${iV} isn't a length, so it may be squeezed`);
                const fV = Math.max(IV, lV || 0);
                return VV + Math.max(0, (VV => wV ? VV.clientHeight : VV.clientWidth)(FV) - fV)
              }), 0),
              kV = wV ? GV.offsetHeight : GV.offsetWidth,
              iV = Math.min(yV, kV),
              lV = Math.max(iV, kV + FV);
            YV.current = {
              start: oV(VV),
              startSize: kV,
              minSize: iV,
              maxSize: lV
            }, VV.currentTarget.setPointerCapture(VV.pointerId)
          },
          onPointerMove: VV => {
            const FV = YV.current;
            if (!FV) return;
            const kV = "right" === GV || "bottom" === GV ? FV.start - oV(VV) : oV(VV) - FV.start;
            RV(Math.min(FV.maxSize, Math.max(FV.minSize, FV.startSize + kV)))
          },
          onPointerUp: OV,
          onPointerCancel: OV,
          onLostPointerCapture: OV
        }), dV && (0, KV.jsx)(fV.g, {
          className: "ResizableSidePanelClose",
          onClick: dV
        })]
      })
    }
  },
  42584: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(42491);

    function iV(VV, GV) {
      var FV;
      const kV = lV(VV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        iV = null === (FV = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(kV)) || void 0 === FV ? void 0 : FV[1],
        fV = iV && void 0 !== GV ? function(VV, GV) {
          const FV = GV.replace(/[$.]/g, "\\$&"),
            kV = new RegExp(`(^|[^\\w$.])${FV}\\s*\\(`),
            iV = VV.split("\n").flatMap(((VV, GV) => kV.test(VV) ? [GV + 1] : []));
          return 1 === iV.length ? iV[0] : void 0
        }(GV, iV) : void 0;
      return fV ? {
        text: lV(VV, !1),
        line: fV
      } : {
        text: kV
      }
    }

    function lV(VV, GV) {
      const FV = VV.replace(kV.k, ""),
        [iV, ...lV] = FV.split("\n"),
        {
          when: fV,
          rest: KV
        } = function(VV) {
          const GV = /^Error in world code init:\s*/.exec(VV);
          if (GV) return {
            when: "when your world started",
            rest: VV.slice(GV[0].length)
          };
          const FV = /^World code (?:error|could not start):\s*/.exec(VV);
          if (FV) return {
            when: "",
            rest: VV.slice(FV[0].length)
          };
          const kV = /^World code (\w+):\s*/.exec(VV);
          return kV ? {
            when: `in ${kV[1]}`,
            rest: VV.slice(kV[0].length)
          } : {
            when: "",
            rest: VV
          }
        }(iV.trim()),
        yV = fV && GV ? ` ${fV}` : "",
        IV = /(?:ApiError:\s*)?(\w+) didn't work/.exec(KV);
      if (IV) {
        var dV, XV, MV, LV, jV;
        const VV = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (dV = null === (XV = lV[0]) || void 0 === XV ? void 0 : XV.trim()) && void 0 !== dV ? dV : ""),
          GV = null === (MV = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (LV = null === (jV = lV[1]) || void 0 === jV ? void 0 : jV.trim()) && void 0 !== LV ? LV : "")) || void 0 === MV ? void 0 : MV[1],
          FV = GV ? function(VV) {
            const GV = VV.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(GV) || !/^[a-z]/i.test(GV) ? GV : `${/^[aeiou]/i.test(GV)?"an":"a"} ${GV}`
          }(GV) : void 0;
        return FV && null !== VV && void 0 !== VV && VV[3] ? `api.${IV[1]} needs ${FV}, but it got ${VV[3]}${yV}.` : VV ? `api.${IV[1]} couldn't use its ${RV=Number(VV[1]),1===RV?"first":2===RV?"second":3===RV?"third":4===RV?"fourth":`#${RV}`} argument${yV}.${FV?` It needs ${FV}.`:""}` : `api.${IV[1]} didn't work${yV}.`
      }
      var RV;
      const eV = /TypeError:\s*(?:(.+?) is )?not a function/.exec(KV);
      if (eV) return eV[1] ? `${eV[1]} isn't a function${yV}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${yV}. Check each name it calls is spelt exactly right.`;
      const gV = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(KV);
      if (gV) return `${gV[1]} isn't defined${yV}. Check the spelling, or create it before using it.`;
      const YV = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(KV);
      if (YV) {
        var wV;
        const VV = null !== (wV = YV[1]) && void 0 !== wV ? wV : YV[3];
        return `Your code tried to read${VV?` .${VV}`:" something"} from ${YV[2]}${yV}: a value it expected wasn't there.`
      }
      const oV = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(KV);
      if (oV) {
        var OV;
        const VV = null !== (OV = oV[1]) && void 0 !== OV ? OV : oV[3];
        return `Your code tried to set ${VV?`.${VV}`:"something"} on ${oV[2]}${yV}: a value it expected wasn't there.`
      }
      const tV = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(KV);
      if (tV) {
        const [, VV, GV, FV] = tV, {
          thing: kV,
          kind: iV
        } = function(VV, GV) {
          return "string" === VV ? {
            thing: `the text "${GV}"`,
            kind: "text"
          } : "boolean" === VV ? {
            thing: `the value ${GV}`,
            kind: "true or false"
          } : {
            thing: `the number ${GV}`,
            kind: "a number"
          }
        }(GV, FV);
        return `Your code tried to give ${kV} a .${VV}${yV}, but ${iV} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(KV) ? `A function kept calling itself and never stopped${yV}.` : `Your code hit an error${yV}: ${KV.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42554: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      g: () => KV,
      h: () => fV
    });
    var kV = FV(42558),
      iV = FV(42560),
      lV = FV(1444);
    const fV = new kV.b("aiHelperMistralSafetyCheck"),
      KV = new iV.b((() => {
        fV.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: VV
          } = await FV.e(193).then((() => FV(10300)));
          return (0, lV.jsx)(VV, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            fV.set(!1)
          }
        }
      });
    async function yV() {
      return null !== await fV.refresh() ? fV.get() : null === fV.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await KV.ask(), fV.get())
    }
  },
  42560: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(42525);
    class iV {
      constructor(VV, GV) {
        this.accept = VV, this.popup = GV, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var VV, GV;
          const [{
            NotificationProvider: lV
          }, fV] = await Promise.all([Promise.resolve().then((() => FV(1863))), this.popup.notice()]), KV = lV.showPromptPopup({
            title: this.popup.title,
            subtitle: fV,
            confirmText: this.popup.confirmText,
            cancelText: null !== (VV = null === (GV = this.popup.optOut) || void 0 === GV ? void 0 : GV.cancelText) && void 0 !== VV ? VV : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: kV.c
          });
          this.closePopup = KV.tearDownNotification;
          const yV = await KV.getResult();
          if (!0 === yV) this.accept();
          else if (!1 === yV) {
            var iV;
            null === (iV = this.popup.optOut) || void 0 === iV || iV.decline()
          }
          return !0 === yV
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42618: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      f: () => kV
    });
    const kV = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function iV(VV, GV, FV) {
      return {
        key: VV,
        label: `Code block at ${GV.join(", ")}`,
        codeBlock: !0,
        pos: GV,
        canChangePos: FV
      }
    }
  },
  42615: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      h: () => lV,
      i: () => fV,
      j: () => iV
    });
    const kV = "code block",
      iV = "World Code/";

    function lV(VV) {
      return VV.trim().toLowerCase().startsWith(iV.toLowerCase())
    }

    function fV(VV) {
      return VV.trim().slice(iV.length).replace(/^\.?\//, "")
    }
  },
  42558: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV,
      e: () => dV
    });
    var kV = FV(76),
      iV = FV(27),
      lV = FV(36);
    let fV = null;
    async function KV() {
      var VV, GV;
      return fV ??= Promise.resolve().then((() => FV(1475))).then((VV => VV.userContextManager)), null !== (VV = null === (GV = (await fV).peekCurrentUserContextOwner()) || void 0 === GV ? void 0 : GV.whamm) && void 0 !== VV ? VV : null
    }
    class yV {
      constructor(VV) {
        this.storageKey = VV, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = VV => (this.listen(), this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        })
      }
      get() {
        var VV, GV;
        return null === this.player ? null : null !== (VV = null !== (GV = this.unsaved.get(this.player)) && void 0 !== GV ? GV : this.readAnswers()[this.player]) && void 0 !== VV ? VV : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const VV = this.accountChanges,
          GV = await KV().catch((VV => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, VV), null)));
        return null !== GV && GV !== this.player && VV === this.accountChanges && (this.player = GV, this.notify()), this.get()
      }
      set(VV) {
        null !== this.player ? (lV.j.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: VV
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, VV), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const VV = lV.j.getItem(this.storageKey);
        return null !== VV && "object" === typeof VV ? VV : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), iV.i.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    }

    function IV(VV) {
      return {
        answer: VV.get(),
        hasPlayer: null !== VV.getPlayer()
      }
    }

    function dV(VV) {
      const [GV, FV] = (0, kV.useState)((() => IV(VV)));
      return (0, kV.useEffect)((() => {
        const GV = VV.subscribe((() => {
          FV(IV(VV))
        }));
        return VV.refresh(), GV
      }), [VV]), GV
    }
  },
  42566: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => IV,
      h: () => dV,
      i: () => jV,
      l: () => XV,
      n: () => yV,
      p: () => MV,
      t: () => LV,
      x: () => RV
    });
    var kV = FV(76),
      iV = FV(36),
      lV = FV(116);
    class fV {
      constructor(VV, GV, FV) {
        let kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = VV, this.defaultValue = GV, this.parse = FV, this.canChange = kV, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var VV;
          null === this.value && (this.value = null !== (VV = this.parse(iV.j.getItem(this.storageKey))) && void 0 !== VV ? VV : this.defaultValue);
          return this.value
        }, this.set = VV => {
          this.value = VV, iV.j.setItem(this.storageKey, VV);
          for (const GV of this.listeners) GV(VV)
        }
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    }

    function KV(VV) {
      return "boolean" === typeof VV ? VV : null
    }
    const yV = new fV("codeEditorLightMode", !1, KV),
      IV = new fV("codeEditorAiHints", !0, KV),
      dV = new fV("codeEditorAiKeySafetyCheck", !0, KV, lV.featureFlags.isOwnTopLevelSite),
      XV = new fV("codeEditorErrorNotes", !0, KV),
      MV = new fV("codeEditorLogNotes", !1, KV),
      LV = new fV("codeEditorWhatRan", !1, KV),
      jV = new fV("codeEditorConsoleShown", !0, KV);

    function RV(VV) {
      const [GV, FV] = (0, kV.useState)(VV.get);
      return (0, kV.useEffect)((() => {
        const GV = VV.subscribe(FV);
        return FV(VV.get()), GV
      }), [VV]), [GV, VV.set]
    }
  },
  42525: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    const kV = "CodeEditorPopup"
  },
  42570: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      e: () => yV
    });
    var kV = FV(1863),
      iV = FV(42554),
      lV = FV(42566),
      fV = FV(42525);

    function KV(VV, GV, FV) {
      VV ? FV(!0) : kV.NotificationProvider.showPromptPopup({
        title: GV,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: fV.c
      }).getResult().then((VV => {
        !0 === VV && FV(!1)
      }))
    }

    function yV(VV) {
      KV(VV, "aiHelperSafetyCheck:offWarning", (VV => {
        iV.h.set(VV)
      }))
    }

    function IV(VV) {
      KV(VV, "codeEditorAiKeySafetyCheck:offWarning", lV.h.set)
    }
  },
  42590: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      d: () => lV,
      h: () => fV
    });
    var kV = FV(42491);

    function iV(VV, GV) {
      return "errors" === GV ? (0, kV.n)(VV.kind) : "logs" !== GV || ("log" === VV.kind || "result" === VV.kind)
    }

    function lV(VV) {
      return "pending" === VV.verdict
    }

    function fV(VV) {
      return VV.findLast((VV => !lV(VV)))
    }
  },
  42604: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV
    });
    var kV = FV(42491);

    function iV(VV) {
      var GV;
      let {
        kind: FV,
        text: kV,
        callback: iV,
        codeBlock: lV,
        location: fV
      } = VV;
      return JSON.stringify([FV, null !== iV && void 0 !== iV ? iV : null, null !== lV && void 0 !== lV ? lV : null, fV ? [fV.path, fV.line, null !== (GV = fV.column) && void 0 !== GV ? GV : null] : null, kV])
    }
    class lV {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(VV, GV, FV, lV, fV, KV) {
        var yV, IV;
        const dV = function(VV, GV) {
            return "log" === VV ? GV.replace(/^Log: /, "") : "error" === VV ? GV.replace(kV.k, "") : GV
          }(FV.kind, lV),
          XV = null !== (yV = FV.repeats) && void 0 !== yV ? yV : 1,
          MV = null === (IV = FV.codeBlock) || void 0 === IV ? void 0 : IV.pos,
          LV = iV({
            kind: FV.kind,
            text: dV,
            callback: FV.callback,
            codeBlock: MV,
            location: FV.location
          }),
          jV = this.outputRunEntryIds.get(LV),
          RV = void 0 === jV ? -1 : VV.findIndex((VV => VV.id === jV));
        if (-1 !== RV) {
          const FV = {
            ...VV[RV],
            count: VV[RV].count + XV,
            lastAt: KV
          };
          return {
            entries: [...VV.slice(0, RV), FV, ...VV.slice(RV + 1)],
            runs: GV
          }
        }
        const eV = {
          id: this.nextEntryId++,
          kind: FV.kind,
          text: dV,
          ...void 0 !== FV.callback ? {
            callback: FV.callback
          } : {},
          ...MV ? {
            codeBlock: MV
          } : {},
          ...FV.location ? {
            location: FV.location
          } : {},
          count: XV,
          lastAt: KV,
          runId: fV
        };
        if (this.outputRunEntryIds.set(LV, eV.id), VV.length < 500) return {
          entries: [...VV, eV],
          runs: GV
        };
        const gV = [...VV, eV],
          YV = gV.findIndex((VV => {
            let {
              kind: GV
            } = VV;
            return !(0, kV.n)(GV)
          })),
          wV = -1 === YV ? 0 : YV,
          oV = gV[wV],
          OV = [...gV.slice(0, wV), ...gV.slice(wV + 1)],
          tV = iV(oV);
        return this.outputRunEntryIds.get(tV) === oV.id && this.outputRunEntryIds.delete(tV), {
          entries: OV,
          runs: GV.filter((VV => VV.id >= OV[0].runId))
        }
      }
    }
  },
  42599: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      e: () => dV
    });
    var kV = FV(42491),
      iV = FV(5661),
      lV = FV(42162),
      fV = FV(42604),
      KV = FV(42590),
      yV = FV(42613);
    const IV = 2e4;
    const dV = new class {
      constructor(VV) {
        this.deps = VV, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new fV.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = VV => (this.listeners.add(VV), this.listen(), () => {
          this.listeners.delete(VV), this.stopIfUnheard()
        }), this.subscribeErrors = VV => (this.errorListeners.add(VV), this.listen(), () => {
          this.errorListeners.delete(VV), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), IV)
      }
      clear() {
        var VV, GV;
        this.entryMerger.forgetRepeats();
        const FV = null !== (VV = null === (GV = (0, KV.h)(this.state.runs)) || void 0 === GV ? void 0 : GV.id) && void 0 !== VV ? VV : 0,
          kV = this.state.runs.filter((VV => VV.id >= FV));
        this.setState({
          ...this.state,
          entries: [],
          runs: kV
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((VV => {
          this.addLine(VV)
        })), this.deps.source.subscribeActivity((VV => {
          this.addActivity(VV)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const VV of this.stopListening) VV();
          this.stopListening = []
        }
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.reset()
        })))
      }
      reset() {
        this.nextRunId = 1, this.entryMerger.forgetRepeats(), this.outputLoad = null, this.lateRunId = null, this.setState({
          entries: [],
          runs: [],
          activity: null
        })
      }
      withoutEmptyRuns(VV) {
        const GV = (0, KV.h)(this.state.runs),
          FV = new Set(this.state.entries.map((VV => VV.runId)));
        return VV.filter((VV => (0, KV.d)(VV) || VV === GV || FV.has(VV.id)))
      }
      addRun(VV, GV) {
        this.armLeave();
        const FV = "pending" === VV,
          kV = this.withoutEmptyRuns(this.state.runs),
          iV = kV.findIndex(KV.d),
          lV = FV || -1 === iV ? kV.length : iV,
          fV = lV === kV.length ? this.nextRunId : kV[lV].id;
        this.nextRunId++;
        const yV = {
            id: fV,
            startedAt: this.deps.now(),
            verdict: VV,
            callbacks: [],
            mine: GV
          },
          IV = kV.slice(lV).map((VV => ({
            ...VV,
            id: VV.id + 1
          }))),
          dV = [...kV.slice(0, lV), yV, ...IV];
        return FV ? this.setState({
          ...this.state,
          runs: dV
        }) : this.beginOutputRun(dV, VV), fV
      }
      beginOutputRun(VV, GV) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: VV,
          activity: "notStarted" === GV ? this.state.activity : null
        })
      }
      updateRun(VV, GV) {
        const FV = this.state.runs.map((FV => FV.id === VV ? {
          ...FV,
          ...GV
        } : FV));
        this.setState({
          ...this.state,
          runs: FV
        })
      }
      answerRun(VV) {
        var GV, FV, kV;
        const iV = this.state.runs.at(-1),
          lV = (null === iV || void 0 === iV ? void 0 : iV.id) === this.lateRunId && "unchanged" === iV.verdict && this.deps.now() - iV.startedAt < 6e4,
          fV = null !== (GV = this.state.runs.findLast(KV.d)) && void 0 !== GV ? GV : lV ? iV : void 0;
        if (!fV) return null;
        this.lateRunId = null;
        const yV = null !== (FV = null === (kV = (0, KV.h)(this.state.runs)) || void 0 === kV ? void 0 : kV.callbacks) && void 0 !== FV ? FV : [];
        return this.beginOutputRun(this.state.runs.map((GV => GV === fV ? {
          ...GV,
          verdict: VV,
          callbacks: []
        } : (0, KV.d)(GV) ? {
          ...GV,
          verdict: "unchanged",
          callbacks: yV
        } : GV)), VV), fV.id
      }
      settleUnansweredRuns() {
        var VV, GV;
        const FV = this.deps.now(),
          kV = this.state.runs.filter((VV => (0, KV.d)(VV) && FV - VV.startedAt >= IV));
        if (0 === kV.length) {
          const VV = this.state.runs.find(KV.d);
          return void(VV && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), VV.startedAt + IV - FV))
        }
        const iV = null !== (VV = null === (GV = (0, KV.h)(this.state.runs)) || void 0 === GV ? void 0 : GV.callbacks) && void 0 !== VV ? VV : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = kV[kV.length - 1].id;
        const lV = this.state.runs.map((VV => kV.includes(VV) ? {
          ...VV,
          verdict: "unchanged",
          callbacks: iV
        } : VV));
        this.setState({
          ...this.state,
          runs: lV
        })
      }
      followLoad(VV, GV) {
        var FV;
        const kV = this.outputLoad;
        if (null !== kV && VV <= kV.load && (null !== kV.runId || !GV)) return this.outputLoad = {
          ...kV,
          started: kV.started || GV
        }, this.outputLoad;
        const iV = null === kV && !GV && !this.state.runs.some(KV.d) ? null : null !== (FV = this.answerRun("running")) && void 0 !== FV ? FV : this.addRun("running", !1);
        return this.outputLoad = {
          load: VV,
          runId: iV,
          started: GV
        }, this.outputLoad
      }
      addLine(VV) {
        var GV;
        let {
          content: FV,
          worldCodeOutput: lV
        } = VV;
        if (!lV) return;
        this.armLeave();
        const fV = void 0 === lV.load ? null : this.followLoad(lV.load, "started" === lV.kind);
        if ("started" === lV.kind) {
          var yV;
          if (fV && null !== fV.runId) this.updateRun(fV.runId, {
            verdict: "running",
            callbacks: null !== (yV = lV.callbacks) && void 0 !== yV ? yV : [],
            mine: !0 === lV.submittedByYou
          });
          return
        }
        const IV = "notStarted" === lV.kind || "error" === lV.kind && lV.callback === kV.i;
        fV && null !== fV.runId && IV && !fV.started ? this.updateRun(fV.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== lV.kind || null !== (null === fV || void 0 === fV ? void 0 : fV.runId) && (fV || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const dV = (0, iV.e)(FV),
          XV = (0, KV.h)(this.state.runs),
          MV = null !== (GV = null === XV || void 0 === XV ? void 0 : XV.id) && void 0 !== GV ? GV : 0,
          LV = (0, kV.n)(lV.kind),
          {
            entries: jV,
            runs: RV
          } = this.entryMerger.add(this.state.entries, this.state.runs, lV, dV, MV, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: jV,
            runs: RV
          }), LV) {
          var eV;
          const VV = {
            text: dV,
            runId: MV,
            mine: null !== (eV = null === XV || void 0 === XV ? void 0 : XV.mine) && void 0 !== eV && eV
          };
          for (const GV of this.errorListeners) GV(VV)
        }
      }
      addActivity(VV) {
        let {
          load: GV,
          windowMs: FV,
          callbacks: kV
        } = VV;
        if (this.armLeave(), this.followLoad(GV, !1).load !== GV) return;
        const iV = this.deps.now(),
          lV = {
            windowMs: FV,
            callbacks: kV.map((VV => {
              let {
                callback: GV,
                runs: FV,
                recentRuns: kV,
                errors: lV,
                ms: fV,
                lastRanMsAgo: KV
              } = VV;
              return {
                callback: GV,
                runs: FV,
                recentRuns: kV,
                errors: lV,
                ms: fV,
                lastRanAt: null === KV ? null : iV - KV
              }
            })).sort(((VV, GV) => VV.callback.localeCompare(GV.callback)))
          };
        this.setState({
          ...this.state,
          activity: lV
        })
      }
      setState(VV) {
        this.state = VV;
        for (const GV of this.listeners) GV()
      }
    }({
      source: new yV.c,
      onNextLeave: lV.d,
      now: Date.now,
      setTimeout: (VV, GV) => {
        window.setTimeout(VV, GV)
      }
    })
  },
  42613: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(27);
    class iV {
      subscribeChat(VV) {
        return (0, kV.m)("chat", VV)
      }
      subscribeActivity(VV) {
        return (0, kV.m)("worldCodeCallbackActivity", VV)
      }
      subscribeRuns(VV) {
        return (0, kV.m)("codeBlockRun", VV)
      }
    }
  },
  42542: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => CV,
      E: () => AV,
      G: () => TV,
      J: () => DV,
      c: () => jV,
      d: () => yV,
      e: () => RV,
      h: () => pV,
      j: () => KV,
      k: () => dV,
      n: () => LV,
      o: () => eV,
      s: () => oV,
      t: () => aV,
      v: () => cV,
      x: () => MV
    });
    var kV = FV(4299),
      iV = FV(42537);
    const lV = "bloxd-world-code-directory-sync",
      fV = "handles",
      KV = "[INVALID SCHEMATIC PLACEHOLDER]";

    function yV(VV, GV) {
      return `${VV}::${GV}`
    }
    const IV = new Set(["node_modules", ".git"]);

    function dV() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function XV() {
      return new Promise(((VV, GV) => {
        const FV = indexedDB.open(lV, 1);
        FV.onupgradeneeded = () => {
          const VV = FV.result;
          VV.objectStoreNames.contains(fV) || VV.createObjectStore(fV)
        }, FV.onsuccess = () => {
          VV(FV.result)
        }, FV.onerror = () => {
          var VV;
          GV(null !== (VV = FV.error) && void 0 !== VV ? VV : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function MV(VV, GV) {
      const FV = await XV();
      try {
        await new Promise(((kV, iV) => {
          const lV = FV.transaction(fV, "readwrite");
          lV.objectStore(fV).put(GV, VV), lV.oncomplete = () => {
            kV()
          }, lV.onerror = () => {
            var VV;
            iV(null !== (VV = lV.error) && void 0 !== VV ? VV : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        FV.close()
      }
    }
    async function LV(VV) {
      const GV = await XV();
      try {
        return await new Promise(((FV, kV) => {
          const iV = GV.transaction(fV, "readonly").objectStore(fV).get(VV);
          iV.onsuccess = () => {
            var VV;
            FV(null !== (VV = iV.result) && void 0 !== VV ? VV : null)
          }, iV.onerror = () => {
            var VV;
            kV(null !== (VV = iV.error) && void 0 !== VV ? VV : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        GV.close()
      }
    }
    async function jV(VV) {
      const GV = await XV();
      try {
        await new Promise(((FV, kV) => {
          const iV = GV.transaction(fV, "readwrite");
          iV.objectStore(fV).delete(VV), iV.oncomplete = () => {
            FV()
          }, iV.onerror = () => {
            var VV;
            kV(null !== (VV = iV.error) && void 0 !== VV ? VV : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        GV.close()
      }
    }
    async function RV(VV) {
      const GV = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await VV.queryPermission(GV) || "granted" === await VV.requestPermission(GV)
    }
    async function eV(VV) {
      if (!dV()) return null;
      try {
        const GV = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await MV(VV, GV), GV
      } catch (GV) {
        if (function(VV) {
            return VV instanceof DOMException && "AbortError" === VV.name
          }(GV)) return null;
        throw GV
      }
    }

    function gV(VV) {
      return VV.startsWith(".") || IV.has(VV)
    }

    function YV(VV) {
      if (!VV) return !0;
      const GV = VV.split("/");
      for (const FV of GV)
        if ("" === FV || "." === FV || ".." === FV) return !1;
      return !0
    }
    async function wV(VV, GV, FV) {
      for await (const [lV, fV] of VV.entries()) {
        if ("directory" === fV.kind) {
          if (gV(lV)) continue;
          const VV = GV ? `${GV}/${lV}` : lV;
          if (!YV(VV)) continue;
          await wV(fV, VV, FV);
          continue
        }
        const VV = GV ? `${GV}/${lV}` : lV;
        if (!(0, kV.v)(VV) && !(0, iV.b)(VV)) continue;
        const KV = await fV.getFile();
        FV[VV] = (0, iV.b)(VV) ? await BV(KV) : await KV.text()
      }
    }
    async function oV(VV) {
      const GV = {};
      return await wV(VV, "", GV), GV
    }

    function OV(VV) {
      return !(!VV || VV !== VV.trim() || VV.startsWith("/") || VV.includes("\\") || VV.includes("\0")) && YV(VV)
    }
    async function tV(VV, GV, FV) {
      const kV = GV.split("/"),
        iV = kV[kV.length - 1];
      let lV = VV;
      for (let fV = 0; fV < kV.length - 1; fV++) lV = await lV.getDirectoryHandle(kV[fV], {
        create: FV
      });
      return {
        dir: lV,
        fileName: iV
      }
    }
    async function qV(VV, GV, FV) {
      if (!OV(GV)) throw new Error(`Refusing to write unsafe path: ${GV}`);
      const {
        dir: kV,
        fileName: iV
      } = await tV(VV, GV, !0), lV = await kV.getFileHandle(iV, {
        create: !0
      }), fV = await lV.createWritable();
      await fV.write(FV), await fV.close()
    }
    async function AV(VV, GV, FV) {
      const kV = await async function(VV, GV) {
        if (!OV(GV)) return null;
        try {
          const {
            dir: FV,
            fileName: kV
          } = await tV(VV, GV, !1), iV = await FV.getFileHandle(kV), lV = await iV.getFile();
          return await lV.text()
        } catch (FV) {
          if (FV instanceof DOMException && ("NotFoundError" === FV.name || "NotAllowedError" === FV.name)) return null;
          throw FV
        }
      }(VV, GV);
      kV !== FV && await qV(VV, GV, FV)
    }
    async function TV(VV, GV, FV) {
      if (!(0, kV.v)(GV) && !(0, iV.b)(GV)) throw new Error(`Refusing to write non-allowlisted path: ${GV}`);
      if ((0, iV.b)(GV)) {
        if (await mV(VV, GV) === KV) throw new Error(`Move the binary schematic ${GV} outside the linked folder before syncing its placeholder`)
      }
      await qV(VV, GV, FV)
    }
    async function cV(VV, GV) {
      if (!OV(GV)) throw new Error(`Refusing to remove unsafe path: ${GV}`);
      try {
        const {
          dir: FV,
          fileName: kV
        } = await tV(VV, GV, !1);
        await FV.removeEntry(kV)
      } catch (FV) {
        if (FV instanceof DOMException && ("NotFoundError" === FV.name || "NotAllowedError" === FV.name)) return;
        throw FV
      }
    }
    async function pV(VV, GV) {
      if (!OV(GV)) return null;
      try {
        const FV = GV.split("/");
        let kV = VV;
        for (const VV of FV) kV = await kV.getDirectoryHandle(VV);
        return kV
      } catch (FV) {
        if (FV instanceof DOMException && ("NotFoundError" === FV.name || "NotAllowedError" === FV.name)) return null;
        throw FV
      }
    }
    async function aV(VV, GV) {
      if ((0, kV.v)(GV) || (0, iV.b)(GV)) {
        if ((0, iV.b)(GV)) {
          if (await mV(VV, GV) === KV) throw new Error(`Refusing to remove a binary schematic: ${GV}`)
        }
        await cV(VV, GV)
      }
    }
    async function BV(VV) {
      if (VV.size > 64) return KV;
      const GV = await VV.text();
      return Array.from(GV).some((VV => {
        const GV = VV.charCodeAt(0);
        return GV < 9 || GV > 13 && GV < 32 || 65533 === GV
      })) ? KV : GV
    }
    async function mV(VV, GV) {
      try {
        const {
          dir: FV,
          fileName: kV
        } = await tV(VV, GV, !1);
        return await BV(await (await FV.getFileHandle(kV)).getFile())
      } catch (FV) {
        if (FV instanceof DOMException && "NotFoundError" === FV.name) return null;
        throw FV
      }
    }
    async function DV(VV, GV) {
      const FV = await oV(VV);
      for (const kV of Object.keys(FV)) kV in GV || (0, iV.b)(kV) || await aV(VV, kV);
      for (const [lV, fV] of Object.entries(GV))((0, kV.v)(lV) || (0, iV.b)(lV)) && await TV(VV, lV, fV)
    }

    function CV(VV, GV) {
      var FV, kV;
      let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const lV = null !== (FV = iV.debounceMs) && void 0 !== FV ? FV : 300,
        fV = null !== (kV = iV.pollMs) && void 0 !== kV ? kV : 1e3;
      let KV = !1,
        yV = null,
        IV = null,
        dV = null;
      const XV = () => {
          KV || (yV && clearTimeout(yV), yV = setTimeout((() => {
            yV = null, MV()
          }), lV))
        },
        MV = async () => {
          if (!KV) try {
            if (!await RV(VV, "readwrite")) return;
            const FV = await oV(VV);
            KV || GV(FV)
          } catch (FV) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", FV)
          }
        };
      MV();
      const LV = window.FileSystemObserver;
      if (LV) try {
        dV = new LV((() => {
          XV()
        })), dV.observe(VV, {
          recursive: !0
        })
      } catch (jV) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", jV), dV = null
      }
      return dV || (IV = setInterval((() => {
        XV()
      }), fV)), () => {
        KV = !0, yV && clearTimeout(yV), IV && clearInterval(IV), dV && dV.disconnect()
      }
    }
  },
  42193: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => YV
    });
    var kV = FV(1649),
      iV = FV(76),
      lV = FV(89),
      fV = FV(1565),
      KV = FV(1414),
      yV = FV.n(KV),
      IV = FV(2423),
      dV = FV(1897),
      XV = FV(1664),
      MV = FV(1996),
      LV = FV(2325),
      jV = FV(1992),
      RV = FV(1971),
      eV = FV(1444);
    const gV = 14;

    function YV(VV) {
      let {
        className: GV,
        triggerElementRef: FV,
        options: KV
      } = VV;
      const {
        t: YV
      } = (0, fV.D)(), [wV, oV] = (0, iV.useState)(!1), [OV, tV] = (0, iV.useState)({
        x: 0,
        y: 0
      }), qV = (0, iV.useRef)(null);
      (0, iV.useEffect)((() => {
        let VV = null;
        const GV = GV => {
            VV = {
              x: GV.clientX,
              y: GV.clientY
            }
          },
          kV = GV => {
            if (null === VV || !(0, jV.e)(VV, GV)) return;
            VV = null;
            const FV = gV * (0, IV.getRemInPx)();
            tV({
              x: Math.min(GV.clientX, window.innerWidth - FV - 5),
              y: GV.clientY
            }), oV((VV => !VV))
          },
          iV = VV => {
            var GV;
            null !== (GV = qV.current) && void 0 !== GV && GV.contains(VV.relatedTarget) || oV(!1)
          },
          lV = FV.current;
        return lV.addEventListener("pointerdown", GV), lV.addEventListener("pointerup", kV), lV.addEventListener("mouseleave", iV), () => {
          lV.removeEventListener("pointerdown", GV), lV.removeEventListener("pointerup", kV), lV.removeEventListener("mouseleave", iV)
        }
      }), [FV]), (0, iV.useEffect)((() => {
        if (wV) return (0, LV.c)("pointerdown", (VV => {
          !qV.current || qV.current.contains(VV.target) || FV.current.contains(VV.target) || oV(!1)
        }))
      }), [wV, FV]), (0, iV.useLayoutEffect)((() => {
        if (!wV || !qV.current) return;
        const VV = qV.current.getBoundingClientRect().height,
          GV = Math.max(5, window.innerHeight - VV - 5);
        OV.y > GV && tV({
          x: OV.x,
          y: GV
        })
      }), [wV, OV]), (0, XV.v)("popup", qV, (() => {
        oV(!1)
      }), wV);
      const AV = KV.filter((VV => !1 !== VV.show));
      return wV && 0 !== AV.length ? (0, lV.createPortal)((0, eV.jsx)(kV.e, {
        level: 3,
        surface: "raised",
        ref: qV,
        className: yV()("FloatingActions", {
          [GV]: GV
        }),
        style: {
          width: `${gV}rem`,
          top: OV.y,
          left: OV.x
        },
        children: AV.map((VV => {
          let {
            icon: GV,
            text: FV,
            onPointerDown: kV,
            analyticsClick: iV
          } = VV;
          return (0, eV.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: VV => {
              void 0 !== iV && (0, MV.reportAnalyticsClick)(iV), kV(VV), oV(!1), VV.stopPropagation()
            },
            children: [(0, eV.jsx)(dV.e, {
              name: GV
            }), (0, eV.jsx)("div", {
              children: YV(FV)
            })]
          }, FV)
        }))
      }), (0, RV.d)()) : null
    }
  },
  42197: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV
    });
    var kV = FV(2674),
      iV = FV(4316),
      lV = FV(42204),
      fV = FV(42213);
    const KV = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function yV(VV, GV) {
      return async () => function(VV, GV, FV) {
        return null === GV ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : GV.ok ? {
          message: {
            key: KV[VV.type]
          },
          next: FV
        } : {
          message: {
            fromServer: GV.message
          },
          next: null
        }
      }(VV, await (0, lV.f)(VV), GV())
    }

    function IV(VV) {
      return {
        kind: "act",
        icon: "gavel",
        text: "lobbyManageEntry:ban",
        destructive: !0,
        confirm: "lobbyManageEntry:banConfirm",
        analyticsClick: {
          id: "lobby_manage.ban",
          value: "profile_card"
        },
        run: yV({
          type: "ban",
          name: VV
        }, (() => function(VV) {
          return {
            kind: "act",
            icon: "user-unlock",
            text: "lobbyManageEntry:unban",
            destructive: !1,
            confirm: null,
            analyticsClick: {
              id: "lobby_manage.unban",
              value: "profile_card"
            },
            run: yV({
              type: "unban",
              name: VV
            }, (() => null))
          }
        }(VV)))
      }
    }

    function dV(VV, GV) {
      if (null === VV) return [];
      const FV = [],
        kV = function(VV, GV) {
          var FV, kV;
          return null !== (FV = null !== (kV = VV.here.find((VV => VV.name === GV))) && void 0 !== kV ? kV : VV.away.find((VV => VV.name === GV))) && void 0 !== FV ? FV : null
        }(VV, GV);
      var lV, KV;
      null !== kV && void 0 !== kV && kV.can.kick && FV.push((lV = GV, KV = kV.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: yV({
          type: "kick",
          name: lV
        }, (() => KV ? IV(lV) : null))
      })), null !== kV && void 0 !== kV && kV.can.ban && FV.push(IV(GV));
      const dV = null !== kV && (0, fV.k)(kV).length > 0;
      let XV = "lobbyManageEntry:manageLobby";
      return dV && (XV = "none" === kV.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), FV.push({
        kind: "leave",
        icon: "users-gear",
        text: XV,
        destructive: !1,
        onClick: () => {
          (0, iV.c)({
            page: "players",
            focusName: GV,
            source: dV ? "profile_card_role" : "profile_card"
          })
        }
      }), FV
    }

    function XV(VV) {
      var GV;
      return dV(null !== (GV = kV.b.get("lobbyManage")) && void 0 !== GV ? GV : null, VV)
    }
  },
  42204: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      f: () => yV
    });
    var kV = FV(1996),
      iV = FV(2674),
      lV = FV(2645);
    const fV = 1e4;
    let KV = 0;

    function yV(VV) {
      const GV = ++KV;
      return new Promise((FV => {
        const KV = GV => {
            yV(), clearTimeout(IV), !1 === (null === GV || void 0 === GV ? void 0 : GV.ok) && (0, kV.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: VV.type
            }), FV(GV)
          },
          yV = iV.b.subscribe("lobbyManage", (VV => {
            const FV = function(VV, GV) {
              var FV;
              return null !== (FV = null === VV || void 0 === VV ? void 0 : VV.results.find((VV => VV.requestId === GV))) && void 0 !== FV ? FV : null
            }(VV, GV);
            null !== FV && KV(FV)
          })),
          IV = setTimeout((() => {
            KV(null)
          }), fV);
        lV.gameBridge.send("lobbyManage", {
          ...VV,
          requestId: GV
        })
      }))
    }
    const IV = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class dV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yV;
        this.onChange = VV, this.sendAction = GV, this.pending = new Map, this.statuses = new Map
      }
      send(VV, GV, FV) {
        var kV;
        return this.statuses.delete(GV), this.pending.set(GV, (null !== (kV = this.pending.get(GV)) && void 0 !== kV ? kV : 0) + 1), this.sendAction(VV).then((VV => {
          var kV;
          const iV = null !== VV && void 0 !== VV ? VV : {
              requestId: -1,
              ok: !1,
              message: IV
            },
            lV = (null !== (kV = this.pending.get(GV)) && void 0 !== kV ? kV : 1) - 1;
          lV > 0 ? this.pending.set(GV, lV) : this.pending.delete(GV);
          const fV = !iV.ok || iV.message.length > 0 ? iV.message : null === FV ? null : [FV];
          return null !== fV && this.statuses.set(GV, {
            ok: iV.ok,
            text: fV,
            until: Date.now() + 4e3
          }), this.onChange(), iV
        }))
      }
      show(VV, GV) {
        this.statuses.set(VV, {
          ...GV,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(VV) {
        for (const [GV, FV] of this.statuses) FV.until <= VV && this.statuses.delete(GV)
      }
      nextDeadline() {
        let VV = null;
        for (const FV of this.statuses.values()) {
          var GV;
          VV = Math.min(null !== (GV = VV) && void 0 !== GV ? GV : 1 / 0, FV.until)
        }
        return VV
      }
      statusOf(VV, GV) {
        const FV = this.statuses.get(VV);
        return !FV || FV.until <= GV ? null : {
          ok: FV.ok,
          text: FV.text
        }
      }
      isPending(VV) {
        return this.pending.has(VV)
      }
    }
  },
  42213: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      f: () => XV,
      i: () => dV,
      k: () => IV,
      l: () => fV,
      m: () => kV,
      q: () => lV
    });
    const kV = 2;

    function iV(VV, GV, FV) {
      const kV = VV.filter((VV => VV.name !== GV)),
        iV = kV.filter((VV => "none" === VV.role)).sort(((VV, GV) => GV.at - VV.at)),
        lV = kV.filter((VV => "none" !== VV.role)).sort(((VV, GV) => FV.indexOf(VV.role) - FV.indexOf(GV.role) || GV.at - VV.at));
      return [...VV.some((VV => VV.name === GV)) && null !== GV ? [GV] : [], ...[...iV, ...lV].map((VV => VV.name))]
    }

    function lV(VV, GV) {
      const FV = VV.banned.map((VV => VV.name)),
        kV = new Set(FV);
      return {
        here: iV(VV.here, GV, VV.roles.map((VV => VV.role))),
        away: VV.away.filter((VV => !kV.has(VV.name))).map((VV => VV.name)),
        banned: FV
      }
    }

    function fV(VV, GV, FV) {
      const kV = new Set([...VV.here, ...VV.away, ...VV.banned]),
        iV = lV(GV, FV),
        fV = GV => {
          const FV = iV[GV].filter((VV => !kV.has(VV)));
          for (const VV of FV) kV.add(VV);
          return [...VV[GV], ...FV]
        };
      return {
        here: fV("here"),
        away: fV("away"),
        banned: fV("banned")
      }
    }

    function KV(VV, GV) {
      const FV = VV.here.find((VV => VV.name === GV));
      if (FV) return {
        section: "here",
        player: FV
      };
      const kV = VV.banned.find((VV => VV.name === GV));
      if (kV) return {
        section: "banned",
        bannedAt: kV.at
      };
      const iV = VV.away.find((VV => VV.name === GV));
      return iV ? {
        section: "away",
        player: iV
      } : {
        section: "gone"
      }
    }
    const yV = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function IV(VV) {
      const GV = VV.can.roles.filter((GV => "none" !== GV || "none" !== VV.role));
      return GV.some((GV => GV !== VV.role)) ? GV : []
    }

    function dV(VV, GV) {
      if ("banned" === VV.section) return {
        ...yV,
        unban: !0
      };
      if ("gone" === VV.section) return yV;
      const {
        player: FV
      } = VV, kV = "here" === VV.section, iV = IV(FV), lV = kV && GV && null !== FV.gamemode && FV.can.gamemode;
      return {
        gamemode: lV,
        roles: iV,
        fixedRole: 0 !== iV.length || "none" === FV.role && !lV ? null : FV.role,
        kick: kV && FV.can.kick,
        ban: FV.can.ban,
        unban: !1
      }
    }

    function XV(VV, GV) {
      return VV.here.filter((VV => VV.name !== GV && "none" === VV.role && VV.can.kick)).length
    }
  },
  42550: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      h: () => KV
    });
    var kV = FV(76),
      iV = FV(4304),
      lV = FV(42204);

    function fV() {
      const VV = (0, iV.l)("lobbyManage"),
        [GV, FV] = (0, kV.useReducer)((VV => VV + 1), 0),
        [fV] = (0, kV.useState)((() => new lV.c(FV)));
      return (0, kV.useEffect)((() => {
        const VV = fV.nextDeadline();
        if (null === VV) return;
        const GV = setTimeout((() => {
          fV.expire(Date.now()), FV()
        }), Math.max(0, VV - Date.now()));
        return () => {
          clearTimeout(GV)
        }
      })), (0, kV.useMemo)((() => null === VV ? null : {
        state: VV,
        send: (VV, GV, kV) => {
          const iV = fV.send(VV, GV, null !== kV && void 0 !== kV ? kV : null);
          return FV(), iV
        },
        statusOf: VV => fV.statusOf(VV, Date.now()),
        showStatus: (VV, GV) => {
          fV.show(VV, GV)
        },
        isPending: VV => fV.isPending(VV)
      }), [VV, GV, fV])
    }

    function KV() {
      const [VV, GV] = (0, kV.useState)(new Map);
      return {
        get: GV => VV.get(GV),
        hold: (0, kV.useCallback)(((VV, FV, kV) => {
          GV((GV => new Map(GV).set(VV, FV))), kV.then((() => {
            GV((GV => {
              const FV = new Map(GV);
              return FV.delete(VV), FV
            }))
          }))
        }), [])
      }
    }
  },
  38867: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      f: () => jV
    });
    var kV = FV(76),
      iV = FV(1863),
      lV = FV(1565),
      fV = FV(1988),
      KV = FV(6512),
      yV = FV(8007),
      IV = FV(1649),
      dV = FV(1683),
      XV = FV(1444);

    function MV(VV) {
      let {
        loading: GV,
        schematics: FV,
        onSchematicPicked: kV,
        selectedSchematicIdList: iV = [],
        disableAutoExport: yV
      } = VV;
      const {
        t: IV
      } = (0, lV.D)();
      return (0, XV.jsxs)("div", {
        className: "SchematicList",
        children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
          className: "NoSchematicsText",
          children: IV("worldBuilder:noSavedSchematic")
        }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
          source: {
            type: "schematic",
            schematic: VV
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kV(VV)
          },
          isSelected: iV.includes(VV.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: VV.isAutoExported && yV,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, VV.schematicId)))]
      })
    }

    function LV(VV) {
      let {
        ownedSchematics: GV,
        currentWorldSchematicId: FV,
        onClose: iV
      } = VV;
      const {
        t: fV
      } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
      return (0, XV.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KV && (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsx)(dV.d, {
            role: "heading",
            "aria-level": 1,
            children: fV("worldBuilder:schematicList")
          }), (0, XV.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, XV.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: fV("worldBuilder:clickSchematicForOptions")
            }), (0, XV.jsx)(IV.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, XV.jsx)(MV, {
                loading: !1,
                schematics: GV,
                onSchematicPicked: VV => {
                  LV(VV)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== KV && (0, XV.jsx)(yV.h, {
          schematic: KV,
          inSourceWorld: KV.schematicId === FV,
          onSchematicUpdate: VV => {
            LV(VV)
          },
          onClose: () => {
            LV(null), iV()
          }
        })]
      })
    }

    function jV(VV) {
      let {
        ownedSchematics: GV,
        currentWorldSchematicId: FV,
        onClose: kV
      } = VV;
      iV.NotificationProvider.showCustomPopup({
        body: VV => (0, XV.jsx)(LV, {
          ownedSchematics: GV,
          currentWorldSchematicId: FV,
          onClose: VV
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kV,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39026: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => AV,
      h: () => tV,
      i: () => qV,
      k: () => jV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(89),
      KV = FV(1880),
      yV = FV(1979),
      IV = FV(1878),
      dV = FV(1664),
      XV = FV(1565),
      MV = FV(39031),
      LV = FV(1444);

    function jV(VV) {
      const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
      return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
        FV((0, MV.r)(VV))
      })))), [VV]), GV
    }

    function RV(VV, GV) {
      "function" === typeof VV ? VV(GV) : VV && (VV.current = GV)
    }

    function eV(VV) {
      let {
        tutorial: GV,
        step: FV,
        enabled: kV = !0
      } = VV;
      const iV = jV(GV);
      return kV && iV === FV
    }

    function gV(VV, GV) {
      const FV = (0, MV.u)(VV),
        kV = FV.indexOf(GV);
      return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
    }

    function YV(VV, GV, FV, kV) {
      let {
        tutorial: iV,
        step: lV,
        waitForClick: fV = !1,
        onPrevious: KV
      } = VV;
      const yV = GV && (0, MV.z)(iV, lV),
        IV = GV && !gV(iV, lV),
        XV = fV ? kV : FV;
      let LV = null;
      yV ? LV = () => {
        null === KV || void 0 === KV || KV(), (0, MV.w)(iV, lV)
      } : IV && (LV = () => {
        (0, MV.n)(iV)
      }), (0, dV.v)("popup", null !== XV && void 0 !== XV ? XV : FV, LV, GV && null !== XV, null, yV ? void 0 : "controller:menusSkipTutorial")
    }

    function wV(VV) {
      let {
        tutorial: GV,
        step: FV,
        text: kV,
        waitForClick: iV = !1,
        onPrevious: lV
      } = VV;
      const {
        t: fV
      } = (0, XV.D)(), KV = gV(GV, FV);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialStepText",
          children: kV
        }), (0, LV.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
            },
            children: fV("tutorial:back")
          }), !iV && (0, LV.jsx)(yV.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.i)(FV)
            },
            padDefaultFocus: !0,
            children: fV(KV ? "tutorial:done" : "tutorial:next")
          }), !KV && (0, LV.jsx)(yV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, MV.n)(GV)
            },
            children: fV("tutorial:skip")
          })]
        })]
      })
    }
    const oV = 6;

    function OV(VV) {
      let {
        rect: GV,
        margin: FV
      } = VV;
      const kV = Math.max(0, GV.top - FV),
        iV = GV.bottom + FV,
        lV = Math.max(0, GV.left - FV),
        fV = GV.right + FV;
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: iV,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: 0,
            width: lV,
            height: iV - kV
          }
        }), (0, LV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kV,
            left: fV,
            right: 0,
            height: iV - kV
          }
        })]
      })
    }

    function tV(VV) {
      let {
        target: GV,
        placement: FV,
        boxRef: kV,
        className: yV,
        spotlight: dV = !0,
        spotlightMargin: XV = oV,
        children: MV
      } = VV;
      const {
        getArrowProps: jV,
        getTooltipProps: RV,
        setTooltipRef: eV,
        setTriggerRef: gV,
        update: YV
      } = (0, KV.c)({
        placement: FV,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, XV]
      });
      (0, lV.useLayoutEffect)((() => {
        gV(GV)
      }), [GV, gV]);
      const wV = function(VV, GV) {
        const [FV, kV] = (0, lV.useState)(null);
        return (0, lV.useEffect)((() => {
          if (!GV || !VV) return void kV(null);
          let FV = 0,
            iV = null;
          const lV = () => {
            const GV = VV.getBoundingClientRect();
            iV && GV.left === iV.left && GV.top === iV.top && GV.width === iV.width && GV.height === iV.height || (iV = GV, kV(GV)), FV = requestAnimationFrame(lV)
          };
          return lV(), () => {
            cancelAnimationFrame(FV)
          }
        }), [VV, GV]), FV
      }(GV, dV);
      (0, lV.useEffect)((() => {
        null === YV || void 0 === YV || YV()
      }), [wV, YV]), (0, lV.useEffect)((() => {
        if (dV || !GV || !YV) return;
        const VV = new ResizeObserver((() => {
          YV()
        }));
        return VV.observe(GV), GV.parentElement && VV.observe(GV.parentElement), () => {
          VV.disconnect()
        }
      }), [GV, dV, YV]), (0, lV.useEffect)((() => {
        dV && (null === GV || void 0 === GV || GV.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [GV, dV]);
      const tV = (0, lV.useCallback)((VV => {
        eV(VV), kV && (kV.current = VV)
      }), [eV, kV]);
      return (0, fV.createPortal)((0, LV.jsxs)(LV.Fragment, {
        children: [wV && (0, LV.jsx)(OV, {
          rect: wV,
          margin: XV
        }), (0, LV.jsxs)("div", {
          ref: tV,
          ...RV({
            className: iV()("tooltip-container SmallTextLight TutorialStep", yV)
          }),
          children: [MV, (0, LV.jsx)("div", {
            ...jV({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, IV.n)())
    }
    const qV = (0, lV.forwardRef)((function(VV, GV) {
      let {
        placement: FV = "right",
        children: kV,
        ...iV
      } = VV;
      const fV = eV(iV),
        KV = (0, lV.useRef)(null),
        yV = (0, lV.useRef)(null);
      YV(iV, fV, KV, yV);
      const [IV, dV] = (0, lV.useState)(null), XV = kV.ref, MV = (0, lV.useCallback)((VV => {
        yV.current = VV, dV(VV), RV(GV, VV), RV(XV, VV)
      }), [GV, XV]);
      return (0, LV.jsxs)(LV.Fragment, {
        children: [(0, lV.cloneElement)(kV, {
          ref: MV
        }), fV && (0, LV.jsx)(tV, {
          target: IV,
          placement: FV,
          boxRef: KV,
          children: (0, LV.jsx)(wV, {
            ...iV
          })
        })]
      })
    }));

    function AV(VV) {
      const GV = eV(VV),
        FV = (0, lV.useRef)(null);
      return YV(VV, GV, FV, null), GV ? (0, fV.createPortal)((0, LV.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LV.jsx)("div", {
          ref: FV,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LV.jsx)(wV, {
            ...VV
          })
        })
      }), (0, IV.n)()) : null
    }
  },
  42215: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => RV,
      l: () => dV,
      m: () => KV,
      q: () => XV,
      t: () => jV,
      x: () => fV,
      z: () => LV
    });
    var kV = FV(2423);
    let iV = !1;
    const lV = [];

    function fV(VV) {
      if (VV !== iV) {
        iV = VV;
        for (const VV of lV) VV()
      }
    }

    function KV(VV) {
      lV.push(VV)
    }

    function yV() {
      return iV
    }
    const IV = new Set;

    function dV() {
      for (const VV of IV) VV()
    }

    function XV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }
    let MV = null;

    function LV(VV) {
      MV = VV
    }

    function jV() {
      null !== MV ? MV() : console.warn("Chat button tapped with no chat box mounted")
    }

    function RV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return iV || (0, kV.isTextEntry)(VV)
    }
  },
  42512: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(2678),
      iV = FV(2674),
      lV = FV(2645);

    function fV() {
      var VV, GV;
      const FV = null === (VV = iV.b.get("shopInfo")) || void 0 === VV || null === (GV = VV[kV.n]) || void 0 === GV ? void 0 : GV.items[kV.o];
      !FV || FV.hidden ? lV.gameBridge.send("sendChatMessage", {
        Nd: "//export",
        channelName: null
      }) : lV.gameBridge.send("buyShopItem", {
        categoryKey: kV.n,
        itemKey: kV.o,
        userInput: ""
      })
    }
  },
  39031: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => TV,
      F: () => JV,
      I: () => EV,
      L: () => uV,
      O: () => UV,
      Q: () => rV,
      e: () => yV,
      i: () => aV,
      m: () => KV,
      n: () => CV,
      r: () => cV,
      u: () => tV,
      w: () => DV,
      z: () => mV
    });
    var kV = FV(36);
    const iV = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      lV = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      fV = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KV = lV.filter((VV => "docsButton" !== VV)),
      yV = fV.filter((VV => "aiHelperButton" !== VV)),
      IV = "codeEditorTutorials",
      dV = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      XV = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let MV = null,
      LV = null;
    const jV = new Set,
      RV = new Set;
    let eV = null;
    const gV = new Set,
      YV = new Set;

    function wV() {
      YV.forEach((VV => {
        VV()
      }))
    }

    function oV() {
      if (!MV) {
        const VV = kV.j.getItem(IV);
        MV = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof VV && null !== VV ? VV : {}
        }
      }
      return MV
    }

    function OV(VV) {
      const GV = oV();
      GV[VV] || (MV = {
        ...GV,
        [VV]: !0
      }, kV.j.setItem(IV, MV))
    }

    function tV(VV) {
      return "docsOverview" === VV ? lV : "aiHelperOverview" === VV ? fV : LV ? iV[LV] : []
    }

    function qV(VV) {
      return ("worldCodeButton" !== VV || !oV().worldCodeIntroShown) && !gV.has(VV)
    }

    function AV(VV) {
      var GV;
      return (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV ? eV.stepsDone : jV
    }

    function TV(VV, GV) {
      if (! function(VV) {
          return eV ? eV.name === VV : "welcome" === VV
        }(VV) || !qV(GV) || AV(VV).has(GV)) return !1;
      if (eV) return !0;
      const FV = dV[GV];
      return FV ? !oV()[FV] || RV.has(GV) : !oV()[XV[VV]]
    }

    function cV(VV) {
      var GV;
      return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
    }

    function pV(VV) {
      var GV;
      OV(XV[VV]), (null === (GV = eV) || void 0 === GV ? void 0 : GV.name) === VV && (eV = null)
    }

    function aV(VV) {
      const GV = (eV ? [eV.name] : ["welcome", "docsOverview"]).find((GV => cV(GV) === VV));
      if (!GV) return;
      AV(GV).add(VV);
      const FV = dV[VV];
      FV && (OV(FV), eV || RV.add(VV)), null === cV(GV) && pV(GV), wV()
    }

    function BV(VV, GV) {
      const FV = tV(VV),
        kV = AV(VV);
      for (let iV = FV.indexOf(GV) - 1; iV >= 0; iV--)
        if (kV.has(FV[iV]) && qV(FV[iV])) return FV[iV];
      return null
    }

    function mV(VV, GV) {
      return null !== BV(VV, GV)
    }

    function DV(VV, GV) {
      const FV = BV(VV, GV);
      FV && (AV(VV).delete(FV), wV())
    }

    function CV(VV) {
      pV(VV), "welcome" === VV && tV("welcome").forEach((VV => {
        const GV = dV[VV];
        GV && OV(GV)
      })), wV()
    }

    function UV(VV) {
      eV = {
        name: VV,
        stepsDone: new Set
      }, wV()
    }

    function JV() {
      (eV || 0 !== jV.size || 0 !== RV.size) && (eV = null, jV.clear(), RV.clear(), wV())
    }

    function EV(VV, GV) {
      const FV = GV ? VV : LV === VV ? null : LV;
      FV !== LV && (LV = FV, wV())
    }

    function uV(VV, GV) {
      gV.has(VV) === GV && (GV ? gV.delete(VV) : gV.add(VV), wV())
    }

    function rV(VV) {
      return YV.add(VV), () => {
        YV.delete(VV)
      }
    }
  },
  41595: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => XV,
      E: () => wV,
      G: () => gV,
      K: () => YV,
      O: () => OV,
      e: () => iV,
      f: () => jV,
      i: () => fV,
      m: () => RV,
      p: () => oV,
      r: () => MV,
      t: () => tV,
      v: () => lV,
      w: () => dV
    });
    var kV = FV(2603);
    const iV = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function lV(VV) {
      return (0, kV.p)(VV.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function fV(VV, GV) {
      const {
        numLines: FV,
        charsPerLine: kV
      } = iV[GV];
      return qV(VV, FV, kV, !1)
    }
    const KV = 7 / 8,
      yV = .25,
      IV = 8;

    function dV(VV, GV) {
      return {
        width: Math.min(VV, IV) - 2 * yV,
        height: Math.min(GV, IV) - 2 * yV
      }
    }

    function XV(VV, GV, FV) {
      const kV = dV(VV, GV),
        {
          numLines: lV,
          charsPerLine: fV
        } = iV[FV];
      return {
        numLines: Math.max(1, Math.floor(lV / KV * kV.height)),
        charsPerLine: Math.max(1, Math.floor(fV * kV.width))
      }
    }

    function MV(VV, GV, FV, kV) {
      const {
        numLines: iV,
        charsPerLine: lV
      } = XV(FV, kV, GV);
      return qV(VV, iV, lV, !1)
    }
    const LV = Math.max(...iV.map(((VV, GV) => {
        const {
          numLines: FV,
          charsPerLine: kV
        } = XV(IV, IV, GV);
        return FV * (3 * kV + 1)
      }))),
      jV = (Math.max(17e3, LV + 1e3), 32e3);

    function RV(VV) {
      return VV.slice(0, jV)
    }
    const eV = 512e3,
      gV = 64,
      YV = eV;

    function wV(VV) {
      const GV = Math.max(0, YV - VV);
      return Math.min(eV, GV)
    }

    function oV(VV, GV) {
      return VV.slice(0, wV(GV))
    }
    const OV = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Hf: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function tV(VV, GV) {
      const {
        numLines: FV,
        charsPerLine: kV
      } = OV[GV];
      return qV(VV, FV, kV, !1)
    }

    function qV(VV, GV, FV, kV, iV) {
      (iV || kV) && (VV = VV.slice(0, null !== iV && void 0 !== iV ? iV : GV * FV));
      const lV = VV.split("\n");
      if (lV.length > GV && lV.splice(GV, lV.length - GV), !kV)
        for (let fV = 0; fV < lV.length; fV++) {
          const VV = lV[fV];
          VV.length > FV && (lV[fV] = VV.substring(0, FV), lV.length < GV && lV.splice(fV + 1, 0, VV.substring(FV)))
        }
      return lV.join("\n")
    }
  },
  42579: (VV, GV, FV) => {
    function kV(VV, GV) {
      return null === VV || null === GV ? VV === GV : VV[0] === GV[0] && VV[1] === GV[1] && VV[2] === GV[2]
    }

    function iV(VV) {
      return [VV[0] + .5, VV[1] + .5, VV[2] + .5]
    }
    FV.d(GV, {
      e: () => iV,
      f: () => kV
    })
  },
  42520: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      g: () => KV
    });
    const kV = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      iV = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      lV = {
        files: {
          "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\nexport function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void) {\n\tconst block = api.getBlock(x, y, z)\n\tif (block !== "Unloaded") {\n\t\tonLoaded()\n\t\treturn\n\t}\n\n\tsetTimeout(() => {\n\t\tforceLoadChunk(x, y, z, onLoaded)\n\t}, 100)\n}\n',
          "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk"\nexport { randomInt, shuffleArray, getRandomItem } from "./random"\n',
          "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\nexport function randomInt(min: number, max: number, includeMax: boolean = false): number {\n\treturn Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min\n}\n\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\nexport function shuffleArray<T>(array: T[]): T[] {\n\tfor (let i = 0; i < array.length; i++) {\n\t\tconst j = randomInt(i, array.length)\n\t\t;[array[i], array[j]] = [array[j], array[i]]\n\t}\n\treturn array\n}\n\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\nexport function getRandomItem<T extends readonly any[]>(array: T): T[number]\nexport function getRandomItem<T>(array: readonly T[] | T[]): T | undefined {\n\treturn array[randomInt(0, array.length)]\n}\n",
          "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number = 1\nlet nextIntervalId: number = 1\ntype Callback = {\n\tcallback: () => void\n\tcallAt: number\n\tinterval?: number\n\tplayerId?: PlayerId\n}\nconst timeouts: Record<TimeoutId, Callback> = {}\nconst intervals: Record<IntervalId, Callback> = {}\n\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\nexport function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId {\n\tconst id = nextTimeoutId++\n\ttimeouts[id] = { callback, callAt: api.now() + delay, playerId }\n\treturn id as TimeoutId\n}\n\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\nexport function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId {\n\tconst id = nextIntervalId++\n\tintervals[id] = { callback, callAt: api.now() + interval, interval, playerId }\n\treturn id as IntervalId\n}\n\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\nexport function clearTimeout(id: TimeoutId) {\n\tdelete timeouts[id]\n}\n\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\nexport function clearInterval(id: IntervalId) {\n\tdelete intervals[id]\n}\n\nexport function handleTimers() {\n\tconst now = api.now()\n\tfor (const timeoutId in timeouts) {\n\t\tconst callback = timeouts[timeoutId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (!callback.playerId || api.checkValid(callback.playerId)) {\n\t\t\t\ttry {\n\t\t\t\t\tcallback.callback()\n\t\t\t\t} catch (e) {\n\t\t\t\t\tapi.log(`Error in timeout callback ${timeoutId}: ${e}`)\n\t\t\t\t}\n\t\t\t}\n\t\t\tdelete timeouts[timeoutId]\n\t\t}\n\t}\n\tfor (const intervalId in intervals) {\n\t\tconst callback = intervals[intervalId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (callback.playerId && !api.checkValid(callback.playerId)) {\n\t\t\t\tdelete intervals[intervalId]\n\t\t\t\tcontinue\n\t\t\t}\n\n\t\t\ttry {\n\t\t\t\tcallback.callback()\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error in interval callback ${intervalId}: ${e}`)\n\t\t\t}\n\t\t\tcallback.callAt += callback.interval\n\t\t}\n\t}\n}\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearInterval: () => clearInterval,\n  clearTimeout: () => clearTimeout,\n  forceLoadChunk: () => forceLoadChunk,\n  getRandomItem: () => getRandomItem,\n  randomInt: () => randomInt,\n  setInterval: () => setInterval,\n  setTimeout: () => setTimeout,\n  shuffleArray: () => shuffleArray\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:timers.ts\nvar nextTimeoutId = 1;\nvar nextIntervalId = 1;\nvar timeouts = {};\nvar intervals = {};\nfunction setTimeout(callback, delay, playerId) {\n  const id = nextTimeoutId++;\n  timeouts[id] = { callback, callAt: api.now() + delay, playerId };\n  return id;\n}\nfunction setInterval(callback, interval, playerId) {\n  const id = nextIntervalId++;\n  intervals[id] = { callback, callAt: api.now() + interval, interval, playerId };\n  return id;\n}\nfunction clearTimeout(id) {\n  delete timeouts[id];\n}\nfunction clearInterval(id) {\n  delete intervals[id];\n}\nfunction handleTimers() {\n  const now = api.now();\n  for (const timeoutId in timeouts) {\n    const callback = timeouts[timeoutId];\n    if (callback.callAt <= now) {\n      if (!callback.playerId || api.checkValid(callback.playerId)) {\n        try {\n          callback.callback();\n        } catch (e) {\n          api.log(`Error in timeout callback ${timeoutId}: ${e}`);\n        }\n      }\n      delete timeouts[timeoutId];\n    }\n  }\n  for (const intervalId in intervals) {\n    const callback = intervals[intervalId];\n    if (callback.callAt <= now) {\n      if (callback.playerId && !api.checkValid(callback.playerId)) {\n        delete intervals[intervalId];\n        continue;\n      }\n      try {\n        callback.callback();\n      } catch (e) {\n        api.log(`Error in interval callback ${intervalId}: ${e}`);\n      }\n      callback.callAt += callback.interval;\n    }\n  }\n}\n\n// world-code-plugin:chunk.ts\nfunction forceLoadChunk(x, y, z, onLoaded) {\n  const block = api.getBlock(x, y, z);\n  if (block !== "Unloaded") {\n    onLoaded();\n    return;\n  }\n  setTimeout(() => {\n    forceLoadChunk(x, y, z, onLoaded);\n  }, 100);\n}\n\n// world-code-plugin:random.ts\nfunction randomInt(min, max, includeMax = false) {\n  return Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min;\n}\nfunction shuffleArray(array) {\n  for (let i = 0; i < array.length; i++) {\n    const j = randomInt(i, array.length);\n    [array[i], array[j]] = [array[j], array[i]];\n  }\n  return array;\n}\nfunction getRandomItem(array) {\n  return array[randomInt(0, array.length)];\n}\n\n// world-code-plugin:index.ts\ntick = () => {\n  handleTimers();\n};\n',
        types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\ndeclare function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId;\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\ndeclare function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId;\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\ndeclare function clearTimeout(id: TimeoutId): void;\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\ndeclare function clearInterval(id: IntervalId): void;\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\ndeclare function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void): void;\n\n/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\ndeclare function randomInt(min: number, max: number, includeMax?: boolean): number;\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\ndeclare function shuffleArray<T>(array: T[]): T[];\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\ndeclare function getRandomItem<T extends readonly any[]>(array: T): T[number];\n\nexport { clearInterval, clearTimeout, forceLoadChunk, getRandomItem, randomInt, setInterval, setTimeout, shuffleArray };\nexport type { IntervalId, TimeoutId };\n'
      },
      fV = {
        files: {
          "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__"\nconst MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_"\n\nconst MAP_OPTION_COUNT = 4\n\nexport class MapVoter<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tprivate possibleMapOptions: MapInfo[] = []\n\tprivate mapVotes: Record<PlayerId, MapInfo["name"]> = {}\n\tprivate mapVotingActive: boolean = false\n\n\tconstructor(\n\t\treadonly maps: readonly MapInfo[],\n\t\treadonly players: Record<PlayerId, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {}\n\n\tcreateMapVoting(): void {\n\t\tif (this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = true\n\t\tapi.configureShopCategory(MAP_VOTING_CATEGORY, {\n\t\t\tcustomTitle: "Map Voting",\n\t\t\tsortPriority: 0.5,\n\t\t})\n\n\t\t// Delete previous map options\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\n\t\tconst possibleOptions = this.maps.slice()\n\t\tshuffleArray(possibleOptions)\n\t\tthis.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT)\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\timage: map.icon,\n\t\t\t\tcustomTitle: map.name,\n\t\t\t\tcanBuy: true,\n\t\t\t\tbuyButtonText: "Votes: 0",\n\t\t\t})\n\t\t}\n\n\t\tsetTimeout(() => {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t}\n\t\t}, 100)\n\t}\n\n\tonMapVote(playerId: PlayerId, categoryKey: string, shopItemKey: string) {\n\t\tif (categoryKey !== MAP_VOTING_CATEGORY) {\n\t\t\treturn\n\t\t}\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tif (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n\t\t\treturn\n\t\t}\n\t\tconst mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "")\n\t\tif (\n\t\t\t!this.possibleMapOptions.some((map) => {\n\t\t\t\treturn map.name === mapName\n\t\t\t})\n\t\t) {\n\t\t\treturn\n\t\t}\n\t\tconst hadVotedBefore = !!this.mapVotes[playerId]\n\t\tthis.mapVotes[playerId] = mapName\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tthis.updateMapCountsForEveryone()\n\t\tif (!hadVotedBefore) {\n\t\t\tapi.openShop(playerId, true)\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tsetTimeout(\n\t\t\t() => {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t},\n\t\t\t100,\n\t\t\tplayerId,\n\t\t)\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tdelete this.mapVotes[playerId]\n\t\tthis.updateMapCountsForEveryone()\n\t}\n\n\tprivate updateMapCountsForEveryone() {\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tconst votes = Object.values(this.mapVotes).filter((v) => {\n\t\t\t\treturn v === map.name\n\t\t\t}).length\n\t\t\tapi.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tbuyButtonText: `Votes: ${votes}`,\n\t\t\t})\n\t\t}\n\t}\n\tprivate updateMapVotingForPlayer(playerId: PlayerId) {\n\t\tapi.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n\t\t\tredDot: !this.mapVotes[playerId],\n\t\t})\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tcanBuy: this.mapVotes[playerId] !== map.name,\n\t\t\t\tisSelected: this.mapVotes[playerId] === map.name,\n\t\t\t})\n\t\t}\n\t}\n\n\tendMapVoting() {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = false\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\t\tthis.possibleMapOptions = []\n\t\tthis.mapVotes = {}\n\t}\n\n\tchooseMap(): MapInfo {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn null\n\t\t}\n\t\tconst votedPlayers = Object.keys(this.mapVotes)\n\t\tif (votedPlayers.length === 0) {\n\t\t\treturn getRandomItem(this.possibleMapOptions)\n\t\t}\n\n\t\tconst randomPlayer = getRandomItem(votedPlayers)\n\t\tconst choice = this.mapVotes[randomPlayer]\n\t\treturn this.maps.find((map) => {\n\t\t\treturn map.name === choice\n\t\t})\n\t}\n}\n',
          "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDimensions, getLowHigh, displayMs, getSourceRect } from "./helpers"\nimport { forceLoadChunk, setInterval, setTimeout, shuffleArray, getRandomItem } from "@plugins/helpers"\nimport { MapVoter } from "./MapVoter"\n\nexport class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n\tgamePhase: "beforeGame" | "inGame" | "gameFinished" = "beforeGame"\n\tprivate startingRound = false\n\tprivate players: Record<PlayerId, Player> = {}\n\tmap: MapInfo | null = null\n\tprivate gameStartTime: number = 0\n\tprivate startGameAt: number = Infinity\n\tprivate endGameAt: number = Infinity\n\tprivate mapVoter: MapVoter<TeamInfo, MapInfo>\n\t/** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n\tprivate mapLoadGeneration = 0\n\n\tmessageColours = {\n\t\terror: "#ff0000",\n\t\tsuccess: "#00ff00",\n\t\tinfo: "#ffffff",\n\t}\n\n\tprivate get playersForFullLobby() {\n\t\treturn this.gameOptions.teams.reduce((a, b) => {\n\t\t\treturn a + b.maxPlayers\n\t\t}, 0)\n\t}\n\n\tprivate get playerCount() {\n\t\treturn Object.keys(this.players).length\n\t}\n\n\tconstructor(readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>) {\n\t\tthis.mapVoter = new MapVoter(this.gameOptions.maps, this.players)\n\t\tthis.resetGame(false)\n\t\tsetInterval(() => {\n\t\t\tthis.sendRightInfoText()\n\t\t}, 1000)\n\t}\n\n\t/**\n\t * Gets the player object for a given player ID.\n\t * @param playerId The player ID to get the player for\n\t */\n\tgetPlayer(playerId: PlayerId) {\n\t\treturn this.players[playerId]\n\t}\n\n\t/**\n\t * Gets all the players in the game, including spectators.\n\t * @returns An iterator of all the players in the game.\n\t */\n\t*getPlayers(): Generator<Player> {\n\t\tfor (const playerId in this.players) {\n\t\t\tyield this.players[playerId]\n\t\t}\n\t}\n\n\tgetStartingInText(): string | CustomTextStyling {\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn []\n\t\t}\n\t\tconst timeLeft = this.startGameAt - api.now()\n\t\tif (timeLeft < 0) {\n\t\t\treturn []\n\t\t}\n\t\treturn [\n\t\t\t...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n\t\t\t" ",\n\t\t\t...style(`${displayMs(timeLeft)}`, timeLeft < 10_000 ? this.messageColours.success : this.messageColours.info),\n\t\t]\n\t}\n\t/**\n\t * Gives all players coloured armour based on their team name. Spectators will get black armour.\n\t * If their team name is not a valid colour, they will be skipped.\n\t */\n\tgiveColouredArmourToEveryone() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tconst prefix = player.team ? player.team.name : "Black"\n\t\t\ttry {\n\t\t\t\tapi.setItemSlot(playerId, 46, `${prefix} Wood Helmet`)\n\t\t\t\tapi.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`)\n\t\t\t\tapi.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`)\n\t\t\t\tapi.setItemSlot(playerId, 49, `${prefix} Wood Leggings`)\n\t\t\t\tapi.setItemSlot(playerId, 50, `${prefix} Wood Boots`)\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error giving coloured armour to player ${playerId}: ${e}`)\n\t\t\t}\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tthis.players[playerId] = new this.gameOptions.playerConstructor(playerId, this)\n\t\tthis.mapVoter.onPlayerJoin(playerId)\n\t\tthis.updateTimeTillStart()\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.players[playerId]) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst requestedTeam = this.players[playerId].requestedTeam\n\t\t\tif (requestedTeam) {\n\t\t\t\tthis.placeTeamPad(requestedTeam.name, false)\n\t\t\t}\n\t\t}\n\t\tdelete this.players[playerId]\n\t\tthis.checkWin()\n\t\tthis.mapVoter.onPlayerLeave(playerId)\n\t}\n\n\tonPlayerDie(playerId: PlayerId) {\n\t\tthis.checkWin()\n\t}\n\n\tcheckWin() {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tconst teamsAlive = this.getTeamsAlive()\n\t\tif (teamsAlive.length === 1) {\n\t\t\tthis.makeTeamWin(teamsAlive[0])\n\t\t}\n\t}\n\n\tonPlayerChat(playerId: PlayerId, message: string) {\n\t\treturn this.players[playerId].onMessage()\n\t}\n\n\tonPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string) {\n\t\tthis.mapVoter.onMapVote(playerId, categoryKey, itemKey)\n\t}\n\n\t/**\n\t * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n\t * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n\t */\n\tonPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined {\n\t\tif (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n\t\t\treturn "preventDamage"\n\t\t}\n\t\treturn undefined\n\t}\n\n\ttick() {\n\t\tthis.checkGameTransition()\n\t}\n\n\tprivate getTeamsAlive() {\n\t\tconst teamsAlive: TeamInfo[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.team && !teamsAlive.includes(player.team)) {\n\t\t\t\tteamsAlive.push(player.team)\n\t\t\t}\n\t\t}\n\t\treturn teamsAlive\n\t}\n\n\tprivate updateTimeTillStart() {\n\t\tif (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n\t\t\tthis.setStartGame(this.gameOptions.fullLobbyStartInSecs)\n\t\t}\n\t}\n\n\tprivate setStartGame(startInSecs: number) {\n\t\tconst newStartAt = api.now() + startInSecs * 1000\n\t\tthis.startGameAt = Math.min(this.startGameAt, newStartAt)\n\t\tapi.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info))\n\t}\n\n\tprivate checkGameTransition() {\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst timeLeft = this.startGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tif (this.playerCount < 2) {\n\t\t\t\t\tapi.broadcastMessage(style("Not enough players to start game", this.messageColours.error))\n\t\t\t\t\tthis.startGameAt = Infinity\n\t\t\t\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\t\t\t} else {\n\t\t\t\t\tthis.startGame()\n\t\t\t\t}\n\t\t\t\treturn\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tif (this.gamePhase === "gameFinished") {\n\t\t\tconst timeLeft = this.endGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tthis.resetGame(true)\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate sendRightInfoText() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId])\n\t\t\tif (rightInfoText) {\n\t\t\t\tapi.setClientOption(playerId, "RightInfoText", rightInfoText)\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate loadMap(source: MapSource) {\n\t\tconst rect = getSourceRect(source)\n\t\tconst mapDimensions = getDimensions(rect)\n\t\tconst { low: mapLow } = getLowHigh(rect)\n\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst generation = ++this.mapLoadGeneration\n\t\tconst isCurrent = () => {\n\t\t\treturn generation === this.mapLoadGeneration\n\t\t}\n\n\t\tfor (let x = 0; x < mapDimensions.l; x += 32) {\n\t\t\tfor (let y = 0; y < mapDimensions.w; y += 32) {\n\t\t\t\tfor (let z = 0; z < mapDimensions.h; z += 32) {\n\t\t\t\t\tconst mapChunkPos: Pos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z]\n\t\t\t\t\tconst playAreaChunkPos: Pos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z]\n\n\t\t\t\t\tif (source.schematic !== undefined) {\n\t\t\t\t\t\tapi.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t} else {\n\t\t\t\t\t\tforceLoadChunk(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n\t\t\t\t\t\t\tif (isCurrent()) {\n\t\t\t\t\t\t\t\tapi.copyChunk(mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t})\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\t// Replace the rest of the play area with air\n\t\tconst mapEnd: Pos = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h]\n\t\tclearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent)\n\t}\n\n\tprivate startGame() {\n\t\tapi.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\n\t\tthis.assignTeams()\n\n\t\tthis.map = null\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.map = this.mapVoter.chooseMap()\n\t\t\tthis.mapVoter.endMapVoting()\n\t\t}\n\n\t\tif (!this.map) {\n\t\t\tthis.map = getRandomItem(this.gameOptions.maps)\n\t\t}\n\n\t\t// finally: a throw here leaves the game in beforeGame, and a startingRound stuck true\n\t\t// would fade every player in the lobby it resets to\n\t\tthis.startingRound = true\n\t\ttry {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\tif (this.players[playerId].team) {\n\t\t\t\t\tthis.players[playerId].startPlaying()\n\t\t\t\t} else {\n\t\t\t\t\tthis.players[playerId].startSpectating()\n\t\t\t\t}\n\t\t\t}\n\n\t\t\tthis.loadMap(this.map.source)\n\n\t\t\tthis.gameStartTime = api.now()\n\t\t\tthis.gamePhase = "inGame"\n\t\t} finally {\n\t\t\tthis.startingRound = false\n\t\t}\n\t\tthis.gameOptions.onStart()\n\t}\n\n\t/**\n\t * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n\t * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n\t * along the way need fading too.\n\t */\n\tspectatorsAreFaded(): boolean {\n\t\treturn this.startingRound || this.gamePhase === "inGame"\n\t}\n\n\tprivate assignTeams() {\n\t\tconst teamCounts = Object.fromEntries(\n\t\t\tthis.gameOptions.teams.map((team) => {\n\t\t\t\treturn [team.name, 0]\n\t\t\t}),\n\t\t) as Record<string, number>\n\t\tconst requestedPlayers: PlayerId[] = []\n\t\tconst unrequestedPlayers: PlayerId[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\trequestedPlayers.push(playerId)\n\t\t\t} else {\n\t\t\t\tunrequestedPlayers.push(playerId)\n\t\t\t}\n\t\t}\n\t\tshuffleArray(unrequestedPlayers)\n\t\tconst playerIds = [...requestedPlayers, ...unrequestedPlayers]\n\t\tfor (const playerId of playerIds) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\tplayer.team = player.requestedTeam\n\t\t\t\tteamCounts[player.requestedTeam.name]++\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tlet smallestTeamPlayers = Infinity\n\t\t\tlet smallestTeam: TeamInfo | null = null\n\t\t\tfor (const team of this.gameOptions.teams) {\n\t\t\t\tconst numOnTeam = teamCounts[team.name]\n\t\t\t\tif (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n\t\t\t\t\tsmallestTeamPlayers = numOnTeam\n\t\t\t\t\tsmallestTeam = team\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (smallestTeam === null) {\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tthis.players[playerId].team = smallestTeam\n\t\t\tteamCounts[smallestTeam.name]++\n\t\t}\n\t}\n\n\t/**\n\t * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n\t * Automatically called when there is only one team left.\n\t * @param winningTeam - The team object that won the game.\n\t */\n\tmakeTeamWin(winningTeam: TeamInfo | null) {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tthis.gamePhase = "gameFinished"\n\t\tthis.gameOptions.onFinish(winningTeam)\n\t\tthis.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1000\n\t}\n\n\tprivate resetGame(restart: boolean) {\n\t\tthis.gamePhase = "beforeGame"\n\t\tthis.startGameAt = Infinity\n\t\tthis.endGameAt = Infinity\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tplayer.startSpectating()\n\t\t\tplayer.requestedTeam = null\n\t\t\tif (restart) {\n\t\t\t\tapi.killLifeform(playerId)\n\t\t\t}\n\t\t}\n\t\tapi.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\t\tthis.loadMap(this.gameOptions.lobby.source)\n\t\tif (this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPads()\n\t\t}\n\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.mapVoter.createMapVoting()\n\t\t}\n\t}\n\n\tonBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) {\n\t\tif (!this.gameOptions.lobby.teamPads) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn\n\t\t}\n\t\tconst player = this.players[playerId]\n\t\tlet team: TeamInfo | null = null\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tfor (const teamPadName in this.gameOptions.lobby.teamPads) {\n\t\t\tconst teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName]\n\t\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect)\n\t\t\trectLow[0] += playAreaLow[0]\n\t\t\trectLow[1] += playAreaLow[1]\n\t\t\trectLow[2] += playAreaLow[2]\n\t\t\trectHigh[0] += playAreaLow[0]\n\t\t\trectHigh[1] += playAreaLow[1]\n\t\t\trectHigh[2] += playAreaLow[2]\n\t\t\tif (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n\t\t\t\tteam = this.gameOptions.teams.find((team) => {\n\t\t\t\t\treturn team.name === teamPadName\n\t\t\t\t})\n\t\t\t\tbreak\n\t\t\t}\n\t\t}\n\t\tif (!team) {\n\t\t\treturn\n\t\t}\n\n\t\tconst oldTeam = player.requestedTeam\n\t\tif (oldTeam === team) {\n\t\t\treturn\n\t\t}\n\n\t\tlet requestCount = 0\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam === team) {\n\t\t\t\trequestCount++\n\t\t\t}\n\t\t}\n\n\t\tif (player.qTextId) {\n\t\t\tapi.removeFromQueue(player.qTextId)\n\t\t}\n\t\tif (requestCount >= team.maxPlayers) {\n\t\t\tif (player.requestedTeam !== team) {\n\t\t\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1000)\n\t\t\t}\n\t\t\t// Unneeded, but nice sanity check\n\t\t\tthis.placeTeamPad(team.name, true)\n\t\t\treturn\n\t\t}\n\n\t\tplayer.requestedTeam = team\n\n\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1000)\n\t\tif (oldTeam !== team) {\n\t\t\tif (oldTeam) {\n\t\t\t\tthis.placeTeamPad(oldTeam.name, false)\n\t\t\t}\n\t\t\tconst isFull = requestCount + 1 >= team.maxPlayers\n\t\t\tthis.placeTeamPad(team.name, isFull)\n\t\t}\n\t}\n\n\tprivate placeTeamPad(teamName: string, full: boolean) {\n\t\tconst { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName]\n\t\t// Only force load the first chunk - assumes the rest of the chunk is already loaded\n\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(rect)\n\t\tfor (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n\t\t\tfor (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n\t\t\t\tfor (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n\t\t\t\t\tforceLoadChunk(x, y, z, () => {\n\t\t\t\t\t\tconst endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0])\n\t\t\t\t\t\tconst endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1])\n\t\t\t\t\t\tconst endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2])\n\t\t\t\t\t\tfillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock)\n\t\t\t\t\t})\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate placeTeamPads() {\n\t\tfor (const teamName in this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPad(teamName, false)\n\t\t}\n\t}\n}\n\n/**\n * Empties the play area outside the pasted source\'s [low, sourceHigh): every chunk of the chunk-aligned [low, high), and the\n * far faces at high, which players may build on too (setCanChangeBlockRect is inclusive). Clears one such chunk block by\n * block and copies it over the rest, as filling every leftover chunk that way could pass World Code\'s init time limit.\n */\nfunction clearPlayAreaOutsideSource(low: Pos, high: Pos, sourceHigh: Pos, isCurrent: () => boolean) {\n\tif (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n\t\treturn\n\t}\n\tfillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air")\n\tfillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air")\n\tfillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air")\n\n\tconst chunks: Pos[] = []\n\tfor (let x = low[0]; x < high[0]; x += 32) {\n\t\tfor (let y = low[1]; y < high[1]; y += 32) {\n\t\t\tfor (let z = low[2]; z < high[2]; z += 32) {\n\t\t\t\tif (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n\t\t\t\t\tcontinue\n\t\t\t\t}\n\t\t\t\tchunks.push([x, y, z])\n\t\t\t}\n\t\t}\n\t}\n\tif (chunks.length === 0) {\n\t\treturn\n\t}\n\tconst clear = () => {\n\t\tif (!isCurrent()) {\n\t\t\treturn\n\t\t}\n\t\t// copyChunk skips an unloaded source: clear a loaded chunk, or wait for one (copying into an unloaded chunk works)\n\t\tconst emptyChunk = chunks.find((chunk) => {\n\t\t\treturn api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded"\n\t\t})\n\t\tif (!emptyChunk) {\n\t\t\tsetTimeout(clear, 100)\n\t\t\treturn\n\t\t}\n\t\tfillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air")\n\t\tfor (const chunk of chunks) {\n\t\t\tif (chunk !== emptyChunk) {\n\t\t\t\tapi.copyChunk(emptyChunk, chunk)\n\t\t\t}\n\t\t}\n\t}\n\tclear()\n}\n\nfunction fillBox(pos1: Pos, pos2: Pos, block: BlockName) {\n\t// api.setBlockRect caps at 360 blocks; slice along Z, then Y, then X so each call stays under the cap.\n\tconst maxRectVol = 360\n\tconst {\n\t\tlow: [x1, y1, z1],\n\t\thigh: [x2, y2, z2],\n\t} = getLowHigh([pos1, pos2])\n\tconst zSizeFull = z2 - z1 + 1\n\tconst zStep = Math.min(zSizeFull, maxRectVol)\n\tfor (let z = z1; z <= z2; z += zStep) {\n\t\tconst zEnd = Math.min(z2, z + zStep - 1)\n\t\tconst zSize = zEnd - z + 1\n\t\tconst yStep = Math.max(1, Math.floor(maxRectVol / zSize))\n\t\tfor (let y = y1; y <= y2; y += yStep) {\n\t\t\tconst yEnd = Math.min(y2, y + yStep - 1)\n\t\t\tconst yz = (yEnd - y + 1) * zSize\n\t\t\tconst xStep = Math.max(1, Math.floor(maxRectVol / yz))\n\t\t\tfor (let x = x1; x <= x2; x += xStep) {\n\t\t\t\tconst xEnd = Math.min(x2, x + xStep - 1)\n\t\t\t\tapi.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block)\n\t\t\t}\n\t\t}\n\t}\n}\n',
          "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spectator renders at. Only other spectators can see them, and themselves in third person. */\nexport const SPECTATOR_OPACITY = 0.5\n\nexport class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tisSpectating = true\n\tteam: TeamInfo | null = null\n\trequestedTeam: TeamInfo | null = null\n\tqTextId: string | null = null\n\n\tconstructor(\n\t\treadonly playerId: PlayerId,\n\t\treadonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {\n\t\tapi.setPlayerGamemode(this.playerId, "survival")\n\t\tthis.startSpectating()\n\t\tthis.spawn()\n\t}\n\n\tprivate spawn() {\n\t\tconst spawnPosition = this.onRespawnRequest()\n\t\tif (spawnPosition) {\n\t\t\tapi.setPosition(this.playerId, spawnPosition)\n\t\t}\n\t}\n\n\t/**\n\t * Sets the player as playing the game, setting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players assigned to a team.\n\t */\n\tstartPlaying() {\n\t\tthis.isSpectating = false\n\t\tconst maxHealth = api.getClientOption(this.playerId, "maxHealth")\n\t\tapi.setHealth(this.playerId, maxHealth)\n\t\tif (api.getHealth(this.playerId) !== null) {\n\t\t\tapi.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"))\n\t\t}\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tinitialHealth: maxHealth,\n\t\t\tcreative: false,\n\t\t\tcanAltAction: true,\n\t\t\tcanChange: false,\n\t\t\tuseFullInventory: true,\n\t\t\tcantBreakError: "",\n\t\t\tcantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: true,\n\t\t\tsecsToRespawn: 5,\n\t\t\trespawnButtonText: "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tthis.updateOtherEntitySettings(false)\n\t\tapi.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tif (this.team) {\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true)\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true)\n\t\t}\n\n\t\tthis.spawn()\n\t}\n\n\t/**\n\t * Sets the player as spectating the game, resetting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players not assigned to a team.\n\t * Call this function to turn a player into a spectator (for example, once they die).\n\t */\n\tstartSpectating() {\n\t\tthis.isSpectating = true\n\t\tthis.team = null\n\t\tconst isBeforeGame = this.game.gamePhase === "beforeGame"\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tcreative: !isBeforeGame,\n\t\t\tuseFullInventory: false,\n\t\t\tcanAltAction: isBeforeGame,\n\t\t\tcanChange: false,\n\t\t\tcantBreakError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcantBuildError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: false,\n\t\t\tsecsToRespawn: 3,\n\t\t\trespawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tapi.setEveryoneSettingForPlayer(this.playerId, "canSee", true)\n\t\tthis.updateOtherEntitySettings(true)\n\t\tapi.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tfor (const effect of api.getEffects(this.playerId)) {\n\t\t\tapi.removeEffect(this.playerId, effect)\n\t\t}\n\t\tapi.clearInventory(this.playerId)\n\n\t\tthis.game.checkWin()\n\t}\n\n\tprivate updateOtherEntitySettings(isSpectating: boolean) {\n\t\t// pass in isSpectating in case games set it after calling startPlaying()/startSpectating()\n\t\t// Lobby players all carry isSpectating, so fading there would grey out the whole lobby\n\t\tconst fadeSpectators = this.game.spectatorsAreFaded()\n\t\tfor (const player of this.game.getPlayers()) {\n\t\t\tconst canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team)\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack)\n\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating)\n\n\t\t\t// Our own fade, and the only place it gets cleared again. Also covers the self pair.\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1)\n\t\t\t// Others are only ever faded in, never cleared, so an opacity a game set for its own\n\t\t\t// effect survives until that player\'s own startPlaying clears it.\n\t\t\tif (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n\t\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY)\n\t\t\t}\n\t\t}\n\t}\n\n\tonMessage(): ChatTags {\n\t\tif (this.game.gamePhase === "beforeGame") {\n\t\t\treturn undefined\n\t\t}\n\t\tconst team = this.team\n\t\tif (!team) {\n\t\t\treturn [\n\t\t\t\tstyle("[", this.game.messageColours.info),\n\t\t\t\tstyle({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n\t\t\t\tstyle("]", this.game.messageColours.info),\n\t\t\t]\n\t\t}\n\n\t\treturn [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)]\n\t}\n\n\tonRespawnRequest(): Pos | undefined {\n\t\tlet spawnArea: RecursiveReadonly<{ spawn: Pos; spawnFacing: Pos }> | undefined\n\t\tif (this.team && this.game.map?.teams[this.team.name]) {\n\t\t\tspawnArea = this.game.map.teams[this.team.name]\n\t\t} else if (this.game.gameOptions.lobby) {\n\t\t\tspawnArea = this.game.gameOptions.lobby\n\t\t} else {\n\t\t\treturn undefined\n\t\t}\n\n\t\tconst { spawn, spawnFacing } = spawnArea\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst playAreaSpawn: Pos = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5]\n\t\tapi.setVelocity(this.playerId, 0, 0, 0)\n\t\tapi.setCameraDirection(this.playerId, spawnFacing as Pos)\n\t\treturn playAreaSpawn\n\t}\n\n\t/**\n\t * Gets the position of the player relative to the play area.\n\t * @returns The position of the player relative to the play area.\n\t */\n\tgetPositionInPlayArea(): Pos {\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst position = api.getPosition(this.playerId)\n\t\treturn [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]]\n\t}\n}\n',
          "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: msg, style: { colour: colour } }]\n}\n\nexport function roundOutwardsToChunkBoundary(rect: RecursiveReadonly<[Pos, Pos]>): [Pos, Pos] {\n\tconst { low, high } = getLowHigh(rect)\n\treturn [\n\t\t[Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n\t\t[Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32],\n\t]\n}\n\nexport function getDimensions(rect: MaybeRecursiveReadonly<[Pos, Pos]>): { l: number; w: number; h: number } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tl: Math.abs(pos1[0] - pos2[0]),\n\t\tw: Math.abs(pos1[1] - pos2[1]),\n\t\th: Math.abs(pos1[2] - pos2[2]),\n\t}\n}\n\nexport function getLowHigh(rect: RecursiveReadonly<[Pos, Pos]>): { low: Pos; high: Pos } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tlow: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n\t\thigh: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])],\n\t}\n}\n\nexport function getSourceRect(source: MapSource): [Pos, Pos] {\n\tif (source.schematic !== undefined) {\n\t\treturn roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)])\n\t}\n\treturn roundOutwardsToChunkBoundary(source.rect)\n}\n\nexport function preloadRect(rect: MaybeRecursiveReadonly<[Pos, Pos]>) {\n\t// Preloads the chunks in the rectangle to ensure they\'re loaded when the game starts\n\tconst { low: mapLow, high: mapHigh } = getLowHigh(rect)\n\tfor (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n\t\tfor (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n\t\t\tfor (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n\t\t\t\tapi.getBlock(x, y, z)\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunction numToTwoDigStr(n: number) {\n\treturn (n < 10 ? "0" : "") + n\n}\n\n/**\n * Display ms in format mm:ss, or hh:mm:ss if hours > 0\n * ss is rounded up (i.e. if ms > 0 then ss always 01 or more)\n */\nexport function displayMs(ms: number): string {\n\tconst totalS = Math.ceil(ms / 1000) // Round up to nearest second\n\tconst hours = Math.floor(totalS / 3600)\n\tconst min = Math.floor((totalS % 3600) / 60)\n\tconst sec = Math.floor(totalS % 60)\n\tif (hours > 0) {\n\t\treturn `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`\n\t}\n\treturn `${min}:${numToTwoDigStr(sec)}`\n}\n',
          "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { roundOutwardsToChunkBoundary, getDimensions, preloadRect, style, getSourceRect } from "./helpers"\n\nlet game: SessionBasedGame<any, any, SessionBasedPlayer<any, any>> | null = null\n\nonPlayerJoin = (playerId: PlayerId) => {\n\tgame?.onPlayerJoin(playerId)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tgame?.onPlayerLeave(playerId)\n}\n\ntick = () => {\n\tgame?.tick()\n}\n\nonPlayerChat = (playerId: PlayerId, message: string) => {\n\treturn game?.onPlayerChat(playerId, message)\n}\n\nonMobKilledPlayer = (mobId: EntityId, playerId: PlayerId) => {\n\tgame?.onPlayerDie(playerId)\n}\n\nonPlayerKilledOtherPlayer = (killerId: PlayerId, victimId: PlayerId) => {\n\tgame?.onPlayerDie(victimId)\n}\n\nonRespawnRequest = (playerId: PlayerId) => {\n\treturn game?.getPlayer(playerId)?.onRespawnRequest()\n}\n\nonPlayerDamagingMob = (playerId: PlayerId) => {\n\treturn game?.onPlayerDamagingMob(playerId)\n}\n\nonPlayerBoughtShopItem = (playerId: PlayerId, categoryKey: string, itemKey: string) => {\n\tgame?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey)\n}\n\nonBlockStandStart = (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => {\n\tgame?.onBlockStandStart(playerId, x, y, z, blockName)\n}\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\nexport function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(\n\topts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>,\n): SessionBasedGame<TeamInfo, MapInfo, Player> {\n\tif (game) {\n\t\tthrow new Error("Game already setup")\n\t}\n\tif (opts.maps.length === 0) {\n\t\tthrow new Error("No maps provided")\n\t}\n\tif (opts.teams.length < 2) {\n\t\tthrow new Error(`At least 2 teams are required (got ${opts.teams.length})`)\n\t}\n\tfor (const team of opts.teams) {\n\t\tif (team.maxPlayers < 1) {\n\t\t\tthrow new Error(`Team ${team.name} max players must be at least 1`)\n\t\t}\n\t}\n\topts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect)\n\tconst playAreaDimensions = getDimensions(opts.playAreaRect)\n\tpreloadRect(opts.playAreaRect)\n\n\tconst newMaps = []\n\tfor (const map of opts.maps) {\n\t\tconst newMap: MapInfo = {\n\t\t\t...map,\n\t\t\tsource: map.source.schematic !== undefined ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) },\n\t\t}\n\t\tconst mapDimensions = getDimensions(getSourceRect(newMap.source))\n\t\tif (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n\t\t\tthrow new Error(`Map ${map.name} is too large for play area`)\n\t\t}\n\n\t\t// preload the map chunks\n\t\tif (newMap.source.schematic === undefined) {\n\t\t\tpreloadRect(newMap.source.rect)\n\t\t}\n\t\tnewMaps.push(newMap)\n\t}\n\topts.maps = newMaps\n\n\topts.lobby = {\n\t\t...opts.lobby,\n\t\tsource:\n\t\t\topts.lobby.source.schematic !== undefined\n\t\t\t\t? opts.lobby.source\n\t\t\t\t: ({ ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) } as MapSource),\n\t}\n\tconst lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source))\n\tif (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n\t\tthrow new Error(`Lobby is too large for play area`)\n\t}\n\tif (opts.lobby.source.schematic === undefined) {\n\t\tpreloadRect(opts.lobby.source.rect)\n\t}\n\n\tconst newGame = new SessionBasedGame<TeamInfo, MapInfo, Player>({\n\t\t...defaultSessionBasedGameSetupOptions,\n\t\t...opts,\n\t} as Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>)\n\tgame = newGame\n\treturn newGame\n}\n\nconst defaultSessionBasedGameSetupOptions: Required<\n\tOmit<\n\t\tSessionBasedGameSetupOptions<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>, SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>>,\n\t\t"teams" | "maps" | "playAreaRect" | "lobby"\n\t>\n> = {\n\tmaxSpectators: 10,\n\temptyLobbyStartInSecs: 60,\n\tfullLobbyStartInSecs: 10,\n\tgameResetInSecs: 10,\n\tmapVotingEnabled: false,\n\tonStart: () => {\n\t\tapi.broadcastMessage(style("Game started", game?.messageColours.success))\n\t},\n\tonFinish: (winningTeam: BaseTeamInfo) => {\n\t\tapi.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour))\n\t},\n\tgetRightInfoText: (player: SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>) => {\n\t\treturn game?.getStartingInText()\n\t},\n\tplayerConstructor: SessionBasedPlayer,\n}\n\nexport { SessionBasedGame, SessionBasedPlayer, BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions }\n\nexport type { MapSource } from "./types"\n',
          "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\nexport type MapSource = RecursiveReadonly<{ rect: [Pos, Pos]; schematic?: never } | { schematic: string; rect?: never }>\n\nexport type BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n\t/** The name of the map */\n\tname: string\n\t/** The icon of the map - used in the Map Voting Shop UI */\n\ticon: string\n\tsource: MapSource\n}> & {\n\t// Kept out of the RecursiveReadonly above and made readonly explicitly: TypeScript can\'t index a\n\t// Record keyed by a still-generic type (TeamInfo["name"]) once RecursiveReadonly\'s recursive\n\t// conditional type has wrapped it.\n\treadonly teams: Record<\n\t\tTeamInfo["name"],\n\t\tRecursiveReadonly<{\n\t\t\tspawn: Pos // offset from the lowest corner of the map (after rounding outwards)\n\t\t\tspawnFacing: Pos\n\t\t}>\n\t>\n}\n\ntype Constructor<T> = new (...args: any[]) => T\n\nexport type TeamPadInfo = RecursiveReadonly<{\n\trect: [Pos, Pos]\n\temptyBlock: BlockName\n\tfullBlock: BlockName\n}>\n\nexport type SessionBasedGameSetupOptions<\n\tTeamInfo extends BaseTeamInfo,\n\tMapInfo extends BaseMapInfo<TeamInfo>,\n\tPlayer extends SessionBasedPlayer<TeamInfo, MapInfo>,\n> = {\n\tteams: readonly TeamInfo[]\n\tmaps: readonly MapInfo[]\n\t/** Lobby area information */\n\tlobby: RecursiveReadonly<{\n\t\tsource: MapSource\n\t\tspawn: Pos\n\t\tspawnFacing: Pos\n\t}> & {\n\t\t// Kept out of the RecursiveReadonly above: TeamPadInfo is already recursively readonly on its\n\t\t// own, and re-wrapping a Record keyed by a still-generic type (TeamInfo["name"]) breaks indexing.\n\t\t/** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n\t\tteamPads?: Record<TeamInfo["name"], TeamPadInfo>\n\t}\n\t/** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n\tplayAreaRect: readonly [Pos, Pos]\n\t/** Maximum number of spectators allowed in the game */\n\tmaxSpectators?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\temptyLobbyStartInSecs?: number\n\t/** The number of seconds to wait before starting the game when the lobby is full */\n\tfullLobbyStartInSecs?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\tgameResetInSecs?: number\n\t/** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n\tmapVotingEnabled?: boolean\n\t/** Function to call when the game starts */\n\tonStart?: () => void\n\t/** Function to call when the game finishes */\n\tonFinish?: (winningTeam: TeamInfo) => void\n\t/** Function to get the RightInfoText for a player */\n\tgetRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null\n\t/** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n\tplayerConstructor?: Constructor<Player>\n}\n\nexport type MaybeRecursiveReadonly<T> = RecursiveReadonly<T> | T\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\nvar __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  SessionBasedGame: () => SessionBasedGame2,\n  SessionBasedPlayer: () => SessionBasedPlayer,\n  createGame: () => createGame\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:helpers.ts\nfunction style(msg, colour) {\n  return [{ str: msg, style: { colour } }];\n}\nfunction roundOutwardsToChunkBoundary(rect) {\n  const { low, high } = getLowHigh(rect);\n  return [\n    [Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n    [Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32]\n  ];\n}\nfunction getDimensions(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    l: Math.abs(pos1[0] - pos2[0]),\n    w: Math.abs(pos1[1] - pos2[1]),\n    h: Math.abs(pos1[2] - pos2[2])\n  };\n}\nfunction getLowHigh(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    low: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n    high: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])]\n  };\n}\nfunction getSourceRect(source) {\n  if (source.schematic !== void 0) {\n    return roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)]);\n  }\n  return roundOutwardsToChunkBoundary(source.rect);\n}\nfunction preloadRect(rect) {\n  const { low: mapLow, high: mapHigh } = getLowHigh(rect);\n  for (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n    for (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n      for (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n        api.getBlock(x, y, z);\n      }\n    }\n  }\n}\nfunction numToTwoDigStr(n) {\n  return (n < 10 ? "0" : "") + n;\n}\nfunction displayMs(ms) {\n  const totalS = Math.ceil(ms / 1e3);\n  const hours = Math.floor(totalS / 3600);\n  const min = Math.floor(totalS % 3600 / 60);\n  const sec = Math.floor(totalS % 60);\n  if (hours > 0) {\n    return `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`;\n  }\n  return `${min}:${numToTwoDigStr(sec)}`;\n}\n\n// world-code-plugin:SessionBasedPlayer.ts\nvar SPECTATOR_OPACITY = 0.5;\nvar SessionBasedPlayer = class {\n  constructor(playerId, game2) {\n    __publicField(this, "playerId", playerId);\n    __publicField(this, "game", game2);\n    __publicField(this, "isSpectating", true);\n    __publicField(this, "team", null);\n    __publicField(this, "requestedTeam", null);\n    __publicField(this, "qTextId", null);\n    api.setPlayerGamemode(this.playerId, "survival");\n    this.startSpectating();\n    this.spawn();\n  }\n  spawn() {\n    const spawnPosition = this.onRespawnRequest();\n    if (spawnPosition) {\n      api.setPosition(this.playerId, spawnPosition);\n    }\n  }\n  /**\n   * Sets the player as playing the game, setting their health, shields, and other settings.\n   * Automatically called at the start of a game for players assigned to a team.\n   */\n  startPlaying() {\n    this.isSpectating = false;\n    const maxHealth = api.getClientOption(this.playerId, "maxHealth");\n    api.setHealth(this.playerId, maxHealth);\n    if (api.getHealth(this.playerId) !== null) {\n      api.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"));\n    }\n    api.setClientOptions(this.playerId, {\n      initialHealth: maxHealth,\n      creative: false,\n      canAltAction: true,\n      canChange: false,\n      useFullInventory: true,\n      cantBreakError: "",\n      cantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n      canPickUpItems: true,\n      autoRespawn: true,\n      secsToRespawn: 5,\n      respawnButtonText: "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    this.updateOtherEntitySettings(false);\n    api.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    if (this.team) {\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true);\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true);\n    }\n    this.spawn();\n  }\n  /**\n   * Sets the player as spectating the game, resetting their health, shields, and other settings.\n   * Automatically called at the start of a game for players not assigned to a team.\n   * Call this function to turn a player into a spectator (for example, once they die).\n   */\n  startSpectating() {\n    this.isSpectating = true;\n    this.team = null;\n    const isBeforeGame = this.game.gamePhase === "beforeGame";\n    api.setClientOptions(this.playerId, {\n      creative: !isBeforeGame,\n      useFullInventory: false,\n      canAltAction: isBeforeGame,\n      canChange: false,\n      cantBreakError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      cantBuildError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      canPickUpItems: true,\n      autoRespawn: false,\n      secsToRespawn: 3,\n      respawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    api.setEveryoneSettingForPlayer(this.playerId, "canSee", true);\n    this.updateOtherEntitySettings(true);\n    api.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    for (const effect of api.getEffects(this.playerId)) {\n      api.removeEffect(this.playerId, effect);\n    }\n    api.clearInventory(this.playerId);\n    this.game.checkWin();\n  }\n  updateOtherEntitySettings(isSpectating) {\n    const fadeSpectators = this.game.spectatorsAreFaded();\n    for (const player of this.game.getPlayers()) {\n      const canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1);\n      if (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n        api.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY);\n      }\n    }\n  }\n  onMessage() {\n    if (this.game.gamePhase === "beforeGame") {\n      return void 0;\n    }\n    const team = this.team;\n    if (!team) {\n      return [\n        style("[", this.game.messageColours.info),\n        style({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n        style("]", this.game.messageColours.info)\n      ];\n    }\n    return [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)];\n  }\n  onRespawnRequest() {\n    let spawnArea;\n    if (this.team && this.game.map?.teams[this.team.name]) {\n      spawnArea = this.game.map.teams[this.team.name];\n    } else if (this.game.gameOptions.lobby) {\n      spawnArea = this.game.gameOptions.lobby;\n    } else {\n      return void 0;\n    }\n    const { spawn, spawnFacing } = spawnArea;\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const playAreaSpawn = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5];\n    api.setVelocity(this.playerId, 0, 0, 0);\n    api.setCameraDirection(this.playerId, spawnFacing);\n    return playAreaSpawn;\n  }\n  /**\n   * Gets the position of the player relative to the play area.\n   * @returns The position of the player relative to the play area.\n   */\n  getPositionInPlayArea() {\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const position = api.getPosition(this.playerId);\n    return [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]];\n  }\n};\n\n// world-code-plugin:MapVoter.ts\nvar import_helpers2 = require("@plugins/helpers");\nvar MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__";\nvar MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_";\nvar MAP_OPTION_COUNT = 4;\nvar MapVoter = class {\n  constructor(maps, players) {\n    __publicField(this, "maps", maps);\n    __publicField(this, "players", players);\n    __publicField(this, "possibleMapOptions", []);\n    __publicField(this, "mapVotes", {});\n    __publicField(this, "mapVotingActive", false);\n  }\n  createMapVoting() {\n    if (this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = true;\n    api.configureShopCategory(MAP_VOTING_CATEGORY, {\n      customTitle: "Map Voting",\n      sortPriority: 0.5\n    });\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    const possibleOptions = this.maps.slice();\n    (0, import_helpers2.shuffleArray)(possibleOptions);\n    this.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT);\n    for (const map of this.possibleMapOptions) {\n      api.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        image: map.icon,\n        customTitle: map.name,\n        canBuy: true,\n        buyButtonText: "Votes: 0"\n      });\n    }\n    (0, import_helpers2.setTimeout)(() => {\n      for (const playerId in this.players) {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      }\n    }, 100);\n  }\n  onMapVote(playerId, categoryKey, shopItemKey) {\n    if (categoryKey !== MAP_VOTING_CATEGORY) {\n      return;\n    }\n    if (!this.mapVotingActive) {\n      return;\n    }\n    if (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n      return;\n    }\n    const mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "");\n    if (!this.possibleMapOptions.some((map) => {\n      return map.name === mapName;\n    })) {\n      return;\n    }\n    const hadVotedBefore = !!this.mapVotes[playerId];\n    this.mapVotes[playerId] = mapName;\n    this.updateMapVotingForPlayer(playerId);\n    this.updateMapCountsForEveryone();\n    if (!hadVotedBefore) {\n      api.openShop(playerId, true);\n    }\n  }\n  onPlayerJoin(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.updateMapVotingForPlayer(playerId);\n    (0, import_helpers2.setTimeout)(\n      () => {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      },\n      100,\n      playerId\n    );\n  }\n  onPlayerLeave(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    delete this.mapVotes[playerId];\n    this.updateMapCountsForEveryone();\n  }\n  updateMapCountsForEveryone() {\n    for (const map of this.possibleMapOptions) {\n      const votes = Object.values(this.mapVotes).filter((v) => {\n        return v === map.name;\n      }).length;\n      api.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        buyButtonText: `Votes: ${votes}`\n      });\n    }\n  }\n  updateMapVotingForPlayer(playerId) {\n    api.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n      redDot: !this.mapVotes[playerId]\n    });\n    for (const map of this.possibleMapOptions) {\n      api.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        canBuy: this.mapVotes[playerId] !== map.name,\n        isSelected: this.mapVotes[playerId] === map.name\n      });\n    }\n  }\n  endMapVoting() {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = false;\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    this.possibleMapOptions = [];\n    this.mapVotes = {};\n  }\n  chooseMap() {\n    if (!this.mapVotingActive) {\n      return null;\n    }\n    const votedPlayers = Object.keys(this.mapVotes);\n    if (votedPlayers.length === 0) {\n      return (0, import_helpers2.getRandomItem)(this.possibleMapOptions);\n    }\n    const randomPlayer = (0, import_helpers2.getRandomItem)(votedPlayers);\n    const choice = this.mapVotes[randomPlayer];\n    return this.maps.find((map) => {\n      return map.name === choice;\n    });\n  }\n};\n\n// world-code-plugin:SessionBasedGame.ts\nvar import_helpers4 = require("@plugins/helpers");\nvar SessionBasedGame2 = class {\n  constructor(gameOptions) {\n    __publicField(this, "gameOptions", gameOptions);\n    __publicField(this, "gamePhase", "beforeGame");\n    __publicField(this, "startingRound", false);\n    __publicField(this, "players", {});\n    __publicField(this, "map", null);\n    __publicField(this, "gameStartTime", 0);\n    __publicField(this, "startGameAt", Infinity);\n    __publicField(this, "endGameAt", Infinity);\n    __publicField(this, "mapVoter");\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    __publicField(this, "mapLoadGeneration", 0);\n    __publicField(this, "messageColours", {\n      error: "#ff0000",\n      success: "#00ff00",\n      info: "#ffffff"\n    });\n    this.mapVoter = new MapVoter(this.gameOptions.maps, this.players);\n    this.resetGame(false);\n    (0, import_helpers4.setInterval)(() => {\n      this.sendRightInfoText();\n    }, 1e3);\n  }\n  get playersForFullLobby() {\n    return this.gameOptions.teams.reduce((a, b) => {\n      return a + b.maxPlayers;\n    }, 0);\n  }\n  get playerCount() {\n    return Object.keys(this.players).length;\n  }\n  /**\n   * Gets the player object for a given player ID.\n   * @param playerId The player ID to get the player for\n   */\n  getPlayer(playerId) {\n    return this.players[playerId];\n  }\n  /**\n   * Gets all the players in the game, including spectators.\n   * @returns An iterator of all the players in the game.\n   */\n  *getPlayers() {\n    for (const playerId in this.players) {\n      yield this.players[playerId];\n    }\n  }\n  getStartingInText() {\n    if (this.gamePhase !== "beforeGame") {\n      return [];\n    }\n    const timeLeft = this.startGameAt - api.now();\n    if (timeLeft < 0) {\n      return [];\n    }\n    return [\n      ...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n      " ",\n      ...style(`${displayMs(timeLeft)}`, timeLeft < 1e4 ? this.messageColours.success : this.messageColours.info)\n    ];\n  }\n  /**\n   * Gives all players coloured armour based on their team name. Spectators will get black armour.\n   * If their team name is not a valid colour, they will be skipped.\n   */\n  giveColouredArmourToEveryone() {\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      const prefix = player.team ? player.team.name : "Black";\n      try {\n        api.setItemSlot(playerId, 46, `${prefix} Wood Helmet`);\n        api.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`);\n        api.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`);\n        api.setItemSlot(playerId, 49, `${prefix} Wood Leggings`);\n        api.setItemSlot(playerId, 50, `${prefix} Wood Boots`);\n      } catch (e) {\n        api.log(`Error giving coloured armour to player ${playerId}: ${e}`);\n      }\n    }\n  }\n  onPlayerJoin(playerId) {\n    this.players[playerId] = new this.gameOptions.playerConstructor(playerId, this);\n    this.mapVoter.onPlayerJoin(playerId);\n    this.updateTimeTillStart();\n  }\n  onPlayerLeave(playerId) {\n    if (!this.players[playerId]) {\n      return;\n    }\n    if (this.gamePhase === "beforeGame") {\n      const requestedTeam = this.players[playerId].requestedTeam;\n      if (requestedTeam) {\n        this.placeTeamPad(requestedTeam.name, false);\n      }\n    }\n    delete this.players[playerId];\n    this.checkWin();\n    this.mapVoter.onPlayerLeave(playerId);\n  }\n  onPlayerDie(playerId) {\n    this.checkWin();\n  }\n  checkWin() {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    const teamsAlive = this.getTeamsAlive();\n    if (teamsAlive.length === 1) {\n      this.makeTeamWin(teamsAlive[0]);\n    }\n  }\n  onPlayerChat(playerId, message) {\n    return this.players[playerId].onMessage();\n  }\n  onPlayerBoughtShopItem(playerId, categoryKey, itemKey) {\n    this.mapVoter.onMapVote(playerId, categoryKey, itemKey);\n  }\n  /**\n   * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n   * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n   */\n  onPlayerDamagingMob(playerId) {\n    if (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n      return "preventDamage";\n    }\n    return void 0;\n  }\n  tick() {\n    this.checkGameTransition();\n  }\n  getTeamsAlive() {\n    const teamsAlive = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.team && !teamsAlive.includes(player.team)) {\n        teamsAlive.push(player.team);\n      }\n    }\n    return teamsAlive;\n  }\n  updateTimeTillStart() {\n    if (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n      this.setStartGame(this.gameOptions.fullLobbyStartInSecs);\n    }\n  }\n  setStartGame(startInSecs) {\n    const newStartAt = api.now() + startInSecs * 1e3;\n    this.startGameAt = Math.min(this.startGameAt, newStartAt);\n    api.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info));\n  }\n  checkGameTransition() {\n    if (this.gamePhase === "beforeGame") {\n      const timeLeft = this.startGameAt - api.now();\n      if (timeLeft < 0) {\n        if (this.playerCount < 2) {\n          api.broadcastMessage(style("Not enough players to start game", this.messageColours.error));\n          this.startGameAt = Infinity;\n          this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n        } else {\n          this.startGame();\n        }\n        return;\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      } else {\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", []);\n        }\n      }\n    }\n    if (this.gamePhase === "gameFinished") {\n      const timeLeft = this.endGameAt - api.now();\n      if (timeLeft < 0) {\n        this.resetGame(true);\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      }\n    }\n  }\n  sendRightInfoText() {\n    for (const playerId in this.players) {\n      const rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId]);\n      if (rightInfoText) {\n        api.setClientOption(playerId, "RightInfoText", rightInfoText);\n      }\n    }\n  }\n  loadMap(source) {\n    const rect = getSourceRect(source);\n    const mapDimensions = getDimensions(rect);\n    const { low: mapLow } = getLowHigh(rect);\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    const generation = ++this.mapLoadGeneration;\n    const isCurrent = () => {\n      return generation === this.mapLoadGeneration;\n    };\n    for (let x = 0; x < mapDimensions.l; x += 32) {\n      for (let y = 0; y < mapDimensions.w; y += 32) {\n        for (let z = 0; z < mapDimensions.h; z += 32) {\n          const mapChunkPos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z];\n          const playAreaChunkPos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z];\n          if (source.schematic !== void 0) {\n            api.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos);\n          } else {\n            (0, import_helpers4.forceLoadChunk)(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n              if (isCurrent()) {\n                api.copyChunk(mapChunkPos, playAreaChunkPos);\n              }\n            });\n          }\n        }\n      }\n    }\n    const mapEnd = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h];\n    clearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent);\n  }\n  startGame() {\n    api.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.assignTeams();\n    this.map = null;\n    if (this.gameOptions.mapVotingEnabled) {\n      this.map = this.mapVoter.chooseMap();\n      this.mapVoter.endMapVoting();\n    }\n    if (!this.map) {\n      this.map = (0, import_helpers4.getRandomItem)(this.gameOptions.maps);\n    }\n    this.startingRound = true;\n    try {\n      for (const playerId in this.players) {\n        api.setClientOption(playerId, "middleTextUpper", []);\n        if (this.players[playerId].team) {\n          this.players[playerId].startPlaying();\n        } else {\n          this.players[playerId].startSpectating();\n        }\n      }\n      this.loadMap(this.map.source);\n      this.gameStartTime = api.now();\n      this.gamePhase = "inGame";\n    } finally {\n      this.startingRound = false;\n    }\n    this.gameOptions.onStart();\n  }\n  /**\n   * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n   * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n   * along the way need fading too.\n   */\n  spectatorsAreFaded() {\n    return this.startingRound || this.gamePhase === "inGame";\n  }\n  assignTeams() {\n    const teamCounts = Object.fromEntries(\n      this.gameOptions.teams.map((team) => {\n        return [team.name, 0];\n      })\n    );\n    const requestedPlayers = [];\n    const unrequestedPlayers = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        requestedPlayers.push(playerId);\n      } else {\n        unrequestedPlayers.push(playerId);\n      }\n    }\n    (0, import_helpers4.shuffleArray)(unrequestedPlayers);\n    const playerIds = [...requestedPlayers, ...unrequestedPlayers];\n    for (const playerId of playerIds) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        player.team = player.requestedTeam;\n        teamCounts[player.requestedTeam.name]++;\n        continue;\n      }\n      let smallestTeamPlayers = Infinity;\n      let smallestTeam = null;\n      for (const team of this.gameOptions.teams) {\n        const numOnTeam = teamCounts[team.name];\n        if (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n          smallestTeamPlayers = numOnTeam;\n          smallestTeam = team;\n        }\n      }\n      if (smallestTeam === null) {\n        continue;\n      }\n      this.players[playerId].team = smallestTeam;\n      teamCounts[smallestTeam.name]++;\n    }\n  }\n  /**\n   * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n   * Automatically called when there is only one team left.\n   * @param winningTeam - The team object that won the game.\n   */\n  makeTeamWin(winningTeam) {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    this.gamePhase = "gameFinished";\n    this.gameOptions.onFinish(winningTeam);\n    this.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1e3;\n  }\n  resetGame(restart) {\n    this.gamePhase = "beforeGame";\n    this.startGameAt = Infinity;\n    this.endGameAt = Infinity;\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      player.startSpectating();\n      player.requestedTeam = null;\n      if (restart) {\n        api.killLifeform(playerId);\n      }\n    }\n    api.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.loadMap(this.gameOptions.lobby.source);\n    if (this.gameOptions.lobby.teamPads) {\n      this.placeTeamPads();\n    }\n    this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n    if (this.gameOptions.mapVotingEnabled) {\n      this.mapVoter.createMapVoting();\n    }\n  }\n  onBlockStandStart(playerId, x, y, z, blockName) {\n    if (!this.gameOptions.lobby.teamPads) {\n      return;\n    }\n    if (this.gamePhase !== "beforeGame") {\n      return;\n    }\n    const player = this.players[playerId];\n    let team = null;\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    for (const teamPadName in this.gameOptions.lobby.teamPads) {\n      const teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName];\n      const { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect);\n      rectLow[0] += playAreaLow[0];\n      rectLow[1] += playAreaLow[1];\n      rectLow[2] += playAreaLow[2];\n      rectHigh[0] += playAreaLow[0];\n      rectHigh[1] += playAreaLow[1];\n      rectHigh[2] += playAreaLow[2];\n      if (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n        team = this.gameOptions.teams.find((team2) => {\n          return team2.name === teamPadName;\n        });\n        break;\n      }\n    }\n    if (!team) {\n      return;\n    }\n    const oldTeam = player.requestedTeam;\n    if (oldTeam === team) {\n      return;\n    }\n    let requestCount = 0;\n    for (const playerId2 in this.players) {\n      const player2 = this.players[playerId2];\n      if (player2.requestedTeam === team) {\n        requestCount++;\n      }\n    }\n    if (player.qTextId) {\n      api.removeFromQueue(player.qTextId);\n    }\n    if (requestCount >= team.maxPlayers) {\n      if (player.requestedTeam !== team) {\n        player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1e3);\n      }\n      this.placeTeamPad(team.name, true);\n      return;\n    }\n    player.requestedTeam = team;\n    player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1e3);\n    if (oldTeam !== team) {\n      if (oldTeam) {\n        this.placeTeamPad(oldTeam.name, false);\n      }\n      const isFull = requestCount + 1 >= team.maxPlayers;\n      this.placeTeamPad(team.name, isFull);\n    }\n  }\n  placeTeamPad(teamName, full) {\n    const { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect);\n    const { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName];\n    const { low: rectLow, high: rectHigh } = getLowHigh(rect);\n    for (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n      for (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n        for (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n          (0, import_helpers4.forceLoadChunk)(x, y, z, () => {\n            const endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0]);\n            const endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1]);\n            const endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2]);\n            fillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock);\n          });\n        }\n      }\n    }\n  }\n  placeTeamPads() {\n    for (const teamName in this.gameOptions.lobby.teamPads) {\n      this.placeTeamPad(teamName, false);\n    }\n  }\n};\nfunction clearPlayAreaOutsideSource(low, high, sourceHigh, isCurrent) {\n  if (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n    return;\n  }\n  fillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air");\n  fillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air");\n  fillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air");\n  const chunks = [];\n  for (let x = low[0]; x < high[0]; x += 32) {\n    for (let y = low[1]; y < high[1]; y += 32) {\n      for (let z = low[2]; z < high[2]; z += 32) {\n        if (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n          continue;\n        }\n        chunks.push([x, y, z]);\n      }\n    }\n  }\n  if (chunks.length === 0) {\n    return;\n  }\n  const clear = () => {\n    if (!isCurrent()) {\n      return;\n    }\n    const emptyChunk = chunks.find((chunk) => {\n      return api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded";\n    });\n    if (!emptyChunk) {\n      (0, import_helpers4.setTimeout)(clear, 100);\n      return;\n    }\n    fillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air");\n    for (const chunk of chunks) {\n      if (chunk !== emptyChunk) {\n        api.copyChunk(emptyChunk, chunk);\n      }\n    }\n  };\n  clear();\n}\nfunction fillBox(pos1, pos2, block) {\n  const maxRectVol = 360;\n  const {\n    low: [x1, y1, z1],\n    high: [x2, y2, z2]\n  } = getLowHigh([pos1, pos2]);\n  const zSizeFull = z2 - z1 + 1;\n  const zStep = Math.min(zSizeFull, maxRectVol);\n  for (let z = z1; z <= z2; z += zStep) {\n    const zEnd = Math.min(z2, z + zStep - 1);\n    const zSize = zEnd - z + 1;\n    const yStep = Math.max(1, Math.floor(maxRectVol / zSize));\n    for (let y = y1; y <= y2; y += yStep) {\n      const yEnd = Math.min(y2, y + yStep - 1);\n      const yz = (yEnd - y + 1) * zSize;\n      const xStep = Math.max(1, Math.floor(maxRectVol / yz));\n      for (let x = x1; x <= x2; x += xStep) {\n        const xEnd = Math.min(x2, x + xStep - 1);\n        api.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block);\n      }\n    }\n  }\n}\n\n// world-code-plugin:index.ts\nvar game = null;\nonPlayerJoin = (playerId) => {\n  game?.onPlayerJoin(playerId);\n};\nonPlayerLeave = (playerId) => {\n  game?.onPlayerLeave(playerId);\n};\ntick = () => {\n  game?.tick();\n};\nonPlayerChat = (playerId, message) => {\n  return game?.onPlayerChat(playerId, message);\n};\nonMobKilledPlayer = (mobId, playerId) => {\n  game?.onPlayerDie(playerId);\n};\nonPlayerKilledOtherPlayer = (killerId, victimId) => {\n  game?.onPlayerDie(victimId);\n};\nonRespawnRequest = (playerId) => {\n  return game?.getPlayer(playerId)?.onRespawnRequest();\n};\nonPlayerDamagingMob = (playerId) => {\n  return game?.onPlayerDamagingMob(playerId);\n};\nonPlayerBoughtShopItem = (playerId, categoryKey, itemKey) => {\n  game?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey);\n};\nonBlockStandStart = (playerId, x, y, z, blockName) => {\n  game?.onBlockStandStart(playerId, x, y, z, blockName);\n};\nfunction createGame(opts) {\n  if (game) {\n    throw new Error("Game already setup");\n  }\n  if (opts.maps.length === 0) {\n    throw new Error("No maps provided");\n  }\n  if (opts.teams.length < 2) {\n    throw new Error(`At least 2 teams are required (got ${opts.teams.length})`);\n  }\n  for (const team of opts.teams) {\n    if (team.maxPlayers < 1) {\n      throw new Error(`Team ${team.name} max players must be at least 1`);\n    }\n  }\n  opts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect);\n  const playAreaDimensions = getDimensions(opts.playAreaRect);\n  preloadRect(opts.playAreaRect);\n  const newMaps = [];\n  for (const map of opts.maps) {\n    const newMap = {\n      ...map,\n      source: map.source.schematic !== void 0 ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) }\n    };\n    const mapDimensions = getDimensions(getSourceRect(newMap.source));\n    if (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n      throw new Error(`Map ${map.name} is too large for play area`);\n    }\n    if (newMap.source.schematic === void 0) {\n      preloadRect(newMap.source.rect);\n    }\n    newMaps.push(newMap);\n  }\n  opts.maps = newMaps;\n  opts.lobby = {\n    ...opts.lobby,\n    source: opts.lobby.source.schematic !== void 0 ? opts.lobby.source : { ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) }\n  };\n  const lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source));\n  if (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n    throw new Error(`Lobby is too large for play area`);\n  }\n  if (opts.lobby.source.schematic === void 0) {\n    preloadRect(opts.lobby.source.rect);\n  }\n  const newGame = new SessionBasedGame2({\n    ...defaultSessionBasedGameSetupOptions,\n    ...opts\n  });\n  game = newGame;\n  return newGame;\n}\nvar defaultSessionBasedGameSetupOptions = {\n  maxSpectators: 10,\n  emptyLobbyStartInSecs: 60,\n  fullLobbyStartInSecs: 10,\n  gameResetInSecs: 10,\n  mapVotingEnabled: false,\n  onStart: () => {\n    api.broadcastMessage(style("Game started", game?.messageColours.success));\n  },\n  onFinish: (winningTeam) => {\n    api.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour));\n  },\n  getRightInfoText: (player) => {\n    return game?.getStartingInText();\n  },\n  playerConstructor: SessionBasedPlayer\n};\n',
        types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n    readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>;\n    gamePhase: "beforeGame" | "inGame" | "gameFinished";\n    private startingRound;\n    private players;\n    map: MapInfo | null;\n    private gameStartTime;\n    private startGameAt;\n    private endGameAt;\n    private mapVoter;\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    private mapLoadGeneration;\n    messageColours: {\n        error: string;\n        success: string;\n        info: string;\n    };\n    private get playersForFullLobby();\n    private get playerCount();\n    constructor(gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>);\n    /**\n     * Gets the player object for a given player ID.\n     * @param playerId The player ID to get the player for\n     */\n    getPlayer(playerId: PlayerId): Player;\n    /**\n     * Gets all the players in the game, including spectators.\n     * @returns An iterator of all the players in the game.\n     */\n    getPlayers(): Generator<Player>;\n    getStartingInText(): string | CustomTextStyling;\n    /**\n     * Gives all players coloured armour based on their team name. Spectators will get black armour.\n     * If their team name is not a valid colour, they will be skipped.\n     */\n    giveColouredArmourToEveryone(): void;\n    onPlayerJoin(playerId: PlayerId): void;\n    onPlayerLeave(playerId: PlayerId): void;\n    onPlayerDie(playerId: PlayerId): void;\n    checkWin(): void;\n    onPlayerChat(playerId: PlayerId, message: string): _bloxd.ChatTags;\n    onPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string): void;\n    /**\n     * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n     * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n     */\n    onPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined;\n    tick(): void;\n    private getTeamsAlive;\n    private updateTimeTillStart;\n    private setStartGame;\n    private checkGameTransition;\n    private sendRightInfoText;\n    private loadMap;\n    private startGame;\n    /**\n     * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n     * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n     * along the way need fading too.\n     */\n    spectatorsAreFaded(): boolean;\n    private assignTeams;\n    /**\n     * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n     * Automatically called when there is only one team left.\n     * @param winningTeam - The team object that won the game.\n     */\n    makeTeamWin(winningTeam: TeamInfo | null): void;\n    private resetGame;\n    onBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName): void;\n    private placeTeamPad;\n    private placeTeamPads;\n}\n\ndeclare class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n    readonly playerId: PlayerId;\n    readonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>;\n    isSpectating: boolean;\n    team: TeamInfo | null;\n    requestedTeam: TeamInfo | null;\n    qTextId: string | null;\n    constructor(playerId: PlayerId, game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>);\n    private spawn;\n    /**\n     * Sets the player as playing the game, setting their health, shields, and other settings.\n     * Automatically called at the start of a game for players assigned to a team.\n     */\n    startPlaying(): void;\n    /**\n     * Sets the player as spectating the game, resetting their health, shields, and other settings.\n     * Automatically called at the start of a game for players not assigned to a team.\n     * Call this function to turn a player into a spectator (for example, once they die).\n     */\n    startSpectating(): void;\n    private updateOtherEntitySettings;\n    onMessage(): ChatTags;\n    onRespawnRequest(): Pos | undefined;\n    /**\n     * Gets the position of the player relative to the play area.\n     * @returns The position of the player relative to the play area.\n     */\n    getPositionInPlayArea(): Pos;\n}\n\ntype BaseTeamInfo = RecursiveReadonly<{\n    name: string;\n    maxPlayers: number;\n    colour: string;\n}>;\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\ntype MapSource = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    schematic?: never;\n} | {\n    schematic: string;\n    rect?: never;\n}>;\ntype BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n    /** The name of the map */\n    name: string;\n    /** The icon of the map - used in the Map Voting Shop UI */\n    icon: string;\n    source: MapSource;\n}> & {\n    readonly teams: Record<TeamInfo["name"], RecursiveReadonly<{\n        spawn: Pos;\n        spawnFacing: Pos;\n    }>>;\n};\ntype Constructor<T> = new (...args: any[]) => T;\ntype TeamPadInfo = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    emptyBlock: BlockName;\n    fullBlock: BlockName;\n}>;\ntype SessionBasedGameSetupOptions<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> = {\n    teams: readonly TeamInfo[];\n    maps: readonly MapInfo[];\n    /** Lobby area information */\n    lobby: RecursiveReadonly<{\n        source: MapSource;\n        spawn: Pos;\n        spawnFacing: Pos;\n    }> & {\n        /** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n        teamPads?: Record<TeamInfo["name"], TeamPadInfo>;\n    };\n    /** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n    playAreaRect: readonly [Pos, Pos];\n    /** Maximum number of spectators allowed in the game */\n    maxSpectators?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    emptyLobbyStartInSecs?: number;\n    /** The number of seconds to wait before starting the game when the lobby is full */\n    fullLobbyStartInSecs?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    gameResetInSecs?: number;\n    /** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n    mapVotingEnabled?: boolean;\n    /** Function to call when the game starts */\n    onStart?: () => void;\n    /** Function to call when the game finishes */\n    onFinish?: (winningTeam: TeamInfo) => void;\n    /** Function to get the RightInfoText for a player */\n    getRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null;\n    /** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n    playerConstructor?: Constructor<Player>;\n};\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\ndeclare function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(opts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>): SessionBasedGame<TeamInfo, MapInfo, Player>;\n\nexport { SessionBasedGame, SessionBasedPlayer, createGame };\nexport type { BaseMapInfo, BaseTeamInfo, MapSource, SessionBasedGameSetupOptions };\n'
      },
      KV = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: kV.files,
          dependencies: kV.dependencies,
          bundledSource: kV.bundledSource,
          types: kV.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: iV.files,
          dependencies: iV.dependencies,
          bundledSource: iV.bundledSource,
          types: iV.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: lV.files,
          dependencies: lV.dependencies,
          bundledSource: lV.bundledSource,
          types: lV.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: fV.files,
          dependencies: fV.dependencies,
          bundledSource: fV.bundledSource,
          types: fV.types
        }
      };

    function yV(VV) {
      const GV = [],
        FV = new Set,
        kV = VV => {
          if (FV.has(VV)) return;
          const iV = KV[VV];
          if (iV) {
            FV.add(VV);
            for (const VV of iV.dependencies) kV(VV);
            GV.push(VV)
          }
        };
      for (const iV of VV) kV(iV);
      return GV
    }
  },
  42531: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      f: () => KV,
      j: () => fV,
      l: () => lV,
      m: () => IV,
      q: () => dV,
      r: () => jV,
      v: () => LV,
      w: () => MV
    });
    var kV = FV(799);
    const iV = ["quickjs", "ses"];

    function lV(VV) {
      return iV.includes(VV)
    }

    function fV(VV) {
      return VV === kV.c || VV === kV.f
    }

    function KV(VV, GV) {
      return VV === kV.c && GV === kV.f || VV === kV.f && GV === kV.c
    }

    function yV(VV) {
      const GV = kV.f in VV,
        FV = kV.c in VV;
      return GV && FV ? null : GV ? kV.f : FV ? kV.c : null
    }

    function IV(VV, GV, FV) {
      const kV = `${GV}/`;
      return VV.filter((VV => VV.startsWith(kV))).map((VV => [VV, `${FV}/${VV.slice(kV.length)}`]))
    }

    function dV(VV, GV) {
      let FV = 0;
      for (const [kV, iV] of Object.entries(VV)) kV !== GV && (FV += iV.length);
      return FV
    }
    const XV = "@plugins/";

    function MV(VV) {
      return `${XV}${VV}`
    }

    function LV(VV, GV) {
      return `/node_modules/@plugins/${VV}/${GV}`
    }

    function jV(VV) {
      if (!VV.startsWith(XV)) return null;
      const GV = VV.slice(XV.length);
      return function(VV) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(VV)
      }(GV) ? GV : null
    }
  },
  42537: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      f: () => iV,
      j: () => fV,
      n: () => yV,
      p: () => lV
    });
    var kV = FV(4299);
    const iV = 5,
      lV = "[SCHEMATIC]",
      fV = 1024e4;

    function KV(VV) {
      return VV.endsWith(".bloxdschem") && (0, kV.v)(VV.slice(0, -11) + ".ts") && VV.length <= 64
    }

    function yV(VV) {
      return Object.fromEntries(Object.keys(VV).map((VV => [VV, lV])))
    }
  },
  42217: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);