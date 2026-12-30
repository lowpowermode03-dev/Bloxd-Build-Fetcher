export const id = 270;
export const ids = [270];
export const modules = {
  42758: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => bK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(3928),
      VK = iK(29),
      rK = iK(3319),
      QK = iK(3384),
      WK = iK(2789),
      UK = iK(26),
      vK = iK(2713),
      sK = iK(42767),
      jK = iK(3423),
      tK = iK(3931),
      RK = iK(3825),
      cK = iK(3769),
      PK = iK(3765),
      uK = iK(3842),
      YK = iK(42775),
      qK = iK(3295),
      gK = iK(2796),
      IK = iK(42792);
    const LK = 15e3,
      HK = 6e4;
    iK(42797);
    var hK = iK(1368);

    function NK(KK) {
      for (let iK = KK.length - 1; iK >= 0; iK--) {
        const pK = "string" === typeof(wK = KK[iK]) ? wK : "str" in wK && "string" === typeof wK.str ? wK.str : "";
        if ("" !== pK.trim()) return pK
      }
      var wK;
      return ""
    }

    function bK(KK) {
      let {
        messages: wK,
        reportedPlayers: iK,
        linesLimited: aK = !1
      } = KK;
      const AK = function(KK, wK) {
        const [iK, aK] = (0, pK.useState)(null), [AK, XK] = (0, pK.useState)(0);
        (0, pK.useEffect)((() => {
          if (wK) return (0, IK.k)((() => {
            aK(performance.now())
          }))
        }), [wK]);
        const VK = performance.now(),
          rK = null !== iK && VK - iK < HK,
          QK = Math.min(rK ? 6 : 3, KK.length);
        let WK = 0;
        for (; WK < QK && VK - KK[WK].receivedAt < LK;) WK++;
        const UK = WK > 0 ? KK[WK - 1].receivedAt + LK : 1 / 0,
          vK = Math.min(UK, rK ? iK + HK : 1 / 0);
        return (0, pK.useEffect)((() => {
          if (!wK || vK === 1 / 0) return;
          const KK = setTimeout((() => {
            XK((KK => KK + 1))
          }), Math.max(0, Math.ceil(vK - performance.now())));
          return () => {
            clearTimeout(KK)
          }
        }), [wK, vK, AK]), wK ? WK : void 0
      }(wK, aK);
      return (0, hK.jsx)(hK.Fragment, {
        children: wK.map(((KK, wK) => (0, hK.jsx)(CK, {
          message: KK,
          reportedPlayers: iK,
          hidden: void 0 !== AK && wK >= AK
        }, KK.clientChatMsgId)))
      })
    }
    const CK = (0, pK.memo)((function(KK) {
      var wK;
      let {
        message: iK,
        reportedPlayers: aK,
        hidden: IK
      } = KK;
      const LK = (0, pK.useRef)(null),
        [HK] = (0, pK.useState)(qK.f),
        bK = (0, pK.useRef)(!1);
      bK.current ||= IK;
      const {
        author: CK
      } = iK, DK = null === CK || void 0 === CK ? void 0 : CK.id, JK = null !== (wK = null === CK || void 0 === CK ? void 0 : CK.name) && void 0 !== wK ? wK : void 0, MK = (0, WK.e)(JK), OK = null !== CK && void 0 !== CK && CK.profileEffect ? jK.g[CK.profileEffect] : void 0, dK = null !== CK && !CK.local, {
        worldCodeLineId: fK
      } = iK, eK = (0, gK.h)("hiddenPlayerNames", (KK => (0, tK.l)(dK, JK, KK))), oK = null === iK.serverChatMsgId || null === CK ? null : {
        text: NK(iK.content),
        hiddenFromReplay: iK.hiddenFromReplay,
        serverChatMsgId: iK.serverChatMsgId,
        authorId: CK.id
      }, FK = (0, QK.h)(dK && null !== JK && void 0 !== JK ? JK : null), ZK = (0, PK.h)(LK);
      (0, pK.useEffect)((() => () => {
        PK.c.closeIfOwner(LK)
      }), []);
      const xK = null !== CK && null !== fK,
        yK = [];
      dK && null !== oK && !aK.includes(DK) && yK.push({
        icon: "flag",
        text: xK ? "general:reportPlayer" : "general:report",
        onClick: () => {
          VK.m.OU("OpenReportMenu", {
            playerEId: DK,
            playerName: JK,
            EX: oK,
            serverChatMsgId: oK.serverChatMsgId
          })
        }
      }), null !== fK && yK.push({
        icon: "flag",
        text: xK ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          VK.m.OU("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            EX: {
              text: (0, XK.i)(iK.content),
              hiddenFromReplay: iK.hiddenFromReplay
            },
            serverChatMsgId: fK
          })
        }
      });
      const zK = dK && void 0 !== JK ? (0, uK.b)(FK, JK, oK) : [];
      return (0, hK.jsxs)("div", {
        ref: LK,
        className: AK()("MessageWrapper", {
          ChatMsgSelectWrapper: DK,
          Still: HK || bK.current,
          HiddenLine: IK
        }),
        "data-replay-hidden": iK.hiddenFromReplay ? "" : void 0,
        onContextMenu: eK ? KK => {
          (0, RK.f)(LK, KK, {
            ...(0, tK.h)(DK, JK),
            showLocation: !1,
            status: null,
            extraActions: yK,
            moderationActions: (0, YK.e)(JK),
            friendRequestSource: "chat"
          }, UK.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: eK ? KK => {
          (0, cK.e)(KK, (() => (0, tK.h)(DK, JK).playerSocialPreview))
        } : void 0,
        children: [OK && (0, hK.jsx)(OK, {
          className: "ChatMessageBackground",
          simple: !0
        }), (dK || null !== fK) && !ZK && (0, hK.jsx)(sK.e, {
          className: "ChatFloatingActions",
          triggerElementRef: LK,
          options: [...yK.map((KK => {
            let {
              icon: wK,
              text: iK,
              onClick: pK
            } = KK;
            return {
              icon: wK,
              text: iK,
              onPointerDown: pK
            }
          })), ...zK, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: KK => {
              (0, rK.h)(JK, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: eK && "blocked" !== FK
          }]
        }), (0, hK.jsx)(vK.b, {
          text: iK.content,
          friendBadgeFor: MK ? JK : void 0
        }, iK.clientChatMsgId)]
      }, iK.clientChatMsgId)
    }))
  },
  42934: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      CodeEditor: () => Wa
    });
    var pK = iK(59),
      aK = iK(6135),
      AK = iK(29),
      XK = iK(1966),
      VK = iK(2742),
      rK = iK(42936),
      QK = iK(42951),
      WK = iK(2796),
      UK = iK(4211),
      vK = iK(1403),
      sK = iK(1574),
      jK = iK(7700),
      tK = iK(4996),
      RK = iK(1974),
      cK = iK(96),
      PK = iK(2722),
      uK = iK(1988),
      YK = iK(1340),
      qK = iK.n(YK),
      gK = iK(1496),
      IK = iK(710),
      LK = iK(722),
      HK = iK(4988),
      hK = iK(42973),
      NK = iK(140),
      bK = iK(42153),
      CK = iK(146),
      DK = iK(1884),
      JK = iK(1856),
      MK = iK(1854),
      OK = iK(3745),
      dK = iK(1368);

    function fK(KK) {
      let {
        peers: wK
      } = KK;
      const [iK, aK] = (0, pK.useState)(null), AK = (0, WK.k)("players"), XK = (0, pK.useRef)(wK);
      wK.length > 0 && (XK.current = wK);
      const VK = XK.current;
      return 0 === VK.length ? null : (0, dK.jsx)("div", {
        className: "CodeEditorPresence",
        children: VK.map((KK => {
          var wK, pK;
          const XK = null !== (wK = null === (pK = AK.byId[KK.playerId]) || void 0 === pK ? void 0 : pK.cosmetics) && void 0 !== wK ? wK : {};
          return (0, dK.jsxs)("div", {
            className: qK()("PresenceIcon", {
              Viewer: !KK.isEditor
            }),
            style: {
              backgroundColor: KK.colour
            },
            onMouseEnter: () => {
              aK(KK.playerId)
            },
            onMouseLeave: () => {
              aK(null)
            },
            children: [(0, dK.jsx)(OK.b, {
              cosmetics: XK
            }), iK === KK.playerId && (0, dK.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: KK.colour
              },
              children: KK.playerName
            })]
          }, KK.playerId)
        }))
      })
    }
    var eK = iK(1105),
      oK = iK(42959),
      FK = iK(42767),
      ZK = iK(42981);

    function xK(KK) {
      const wK = KK.split("/"),
        iK = [];
      for (let pK = 1; pK < wK.length; pK++) iK.push(wK.slice(0, pK).join("/"));
      return iK
    }

    function yK(KK) {
      return KK.slice(KK.lastIndexOf("/") + 1)
    }
    var zK = iK(42967);
    const SK = (0, pK.memo)((function(KK) {
      var wK;
      let {
        files: iK,
        activePath: aK,
        canEdit: AK,
        directoryLinked: XK,
        pluginNames: VK,
        activePluginName: rK,
        activePluginFile: QK,
        onSelect: WK,
        onSelectPlugin: UK,
        onCreate: vK,
        onRename: sK,
        onRenameFolder: jK,
        onDelete: tK,
        onToggleDirectorySync: cK,
        schematics: PK,
        onManageSchematic: uK
      } = KK;
      const {
        t: YK
      } = (0, gK.C)(), qK = null !== (wK = (0, hK.e)(iK)) && void 0 !== wK ? wK : LK.d, IK = Object.keys(iK), [NK, CK] = (0, pK.useState)((() => new Set)), JK = function(KK, wK, iK) {
        const pK = {
          folders: new Map,
          files: []
        };
        for (const XK of KK) {
          if (XK === wK) continue;
          let KK = pK;
          for (const wK of xK(XK)) {
            let iK = KK.folders.get(wK);
            iK || (iK = {
              folders: new Map,
              files: []
            }, KK.folders.set(wK, iK)), KK = iK
          }
          KK.files.push(XK)
        }
        const aK = [];
        KK.includes(wK) && aK.push({
          kind: "file",
          path: wK,
          name: yK(wK),
          depth: 0
        });
        const AK = (KK, wK) => {
          const pK = [...KK.folders.entries()].sort(((KK, wK) => {
            let [iK] = KK, [pK] = wK;
            return iK.localeCompare(pK)
          }));
          for (const [XK, VK] of pK) {
            const KK = iK.has(XK);
            aK.push({
              kind: "folder",
              path: XK,
              name: yK(XK),
              depth: wK,
              collapsed: KK
            }), KK || AK(VK, wK + 1)
          }
          KK.files.sort(((KK, wK) => KK.localeCompare(wK)));
          for (const iK of KK.files) aK.push({
            kind: "file",
            path: iK,
            name: yK(iK),
            depth: wK
          })
        };
        return AK(pK, 0), aK
      }(IK, qK, NK);
      (0, pK.useEffect)((() => {
        CK((KK => {
          const wK = new Set(KK);
          let iK = !1;
          for (const pK of xK(aK)) iK = wK.delete(pK) || iK;
          return iK ? wK : KK
        }))
      }), [aK]);
      const OK = IK.length >= bK.F,
        fK = (KK, wK) => {
          if (KK.length > HK.q) return `Path must be at most ${HK.q} characters`;
          if (!(0, HK.p)(KK)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === KK) return "index.d.ts cannot be the world-code entry";
          const pK = !!wK && (0, hK.i)(wK, KK);
          if (wK && (0, hK.l)(wK) && !pK) return `Cannot rename ${wK} (only swapping ${LK.d} and ${LK.e} is allowed)`;
          if (KK in iK) return "A file with that path already exists";
          if ((0, hK.l)(KK) && !pK) {
            if ((KK === LK.d ? LK.e : LK.d) in iK) return `World code cannot have both ${LK.d} and ${LK.e}`
          }
          return null
        },
        eK = KK => {
          MK.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === KK ? void 0 : `${KK}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${zK.b}`,
            validate: KK => fK(KK)
          }).getResult().then((KK => {
            "notificationTornDown" !== KK && null !== KK && "submit" === KK.type && vK(KK.value)
          }))
        },
        FK = KK => {
          MK.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: KK,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${zK.b}`,
            validate: wK => wK === KK ? "That is already the file's path" : fK(wK, KK)
          }).getResult().then((wK => {
            "notificationTornDown" !== wK && null !== wK && "submit" === wK.type && sK(KK, wK.value)
          }))
        },
        SK = KK => {
          const wK = KK => KK.replace(/\/+$/, "");
          MK.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: KK,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${zK.b}`,
            validate: iK => {
              const pK = wK(iK);
              if (pK === KK) return "That is already the folder's path";
              for (const [wK, aK] of(0, hK.q)(IK, KK, pK)) {
                const KK = fK(aK, wK);
                if (null !== KK) return KK
              }
              return null
            }
          }).getResult().then((iK => {
            "notificationTornDown" !== iK && null !== iK && "submit" === iK.type && jK(KK, wK(iK.value))
          }))
        },
        mK = KK => {
          MK.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: KK
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: zK.b
          }).getResult().then((wK => {
            !0 === wK && tK(KK)
          }))
        };
      return (0, dK.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, dK.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, dK.jsx)("span", {
            children: "Files"
          }), AK && !OK && (0, dK.jsx)(RK.q, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              eK()
            },
            children: (0, dK.jsx)(DK.b, {
              name: "plus"
            })
          })]
        }), (0, dK.jsxs)("div", {
          className: "FileTreeList",
          children: [JK.map((KK => {
            const wK = KK.path;
            if ("folder" === KK.kind) return (0, dK.jsx)(GK, {
              path: wK,
              name: KK.name,
              depth: KK.depth,
              collapsed: KK.collapsed,
              onToggle: () => {
                var KK;
                KK = wK, CK((wK => {
                  const iK = new Set(wK);
                  return iK.delete(KK) || iK.add(KK), iK
                }))
              },
              canCreate: AK && !OK,
              canRename: AK,
              onCreate: eK,
              onRename: SK
            }, `folder:${wK}`);
            const pK = (0, hK.l)(wK),
              XK = LK.d in iK && LK.e in iK,
              VK = !pK || XK,
              QK = null === rK && wK === aK;
            return (0, dK.jsx)(kK, {
              path: wK,
              label: KK.name,
              depth: KK.depth,
              isActive: QK,
              canRename: AK,
              onSelect: WK,
              onRename: FK,
              onDelete: mK,
              canDelete: VK && AK
            }, wK)
          })), (0, dK.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, dK.jsxs)("span", {
              children: ["Schematics (", Object.keys(PK).length, "/", ZK.d, ")"]
            }), AK && (0, dK.jsx)(RK.q, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(PK).length >= ZK.d,
              onClick: () => {
                uK("")
              },
              children: (0, dK.jsx)(DK.b, {
                name: "plus"
              })
            })]
          }), Object.keys(PK).sort().map((KK => (0, dK.jsx)(kK, {
            path: KK,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: uK
          }, KK))), VK.length > 0 && (0, dK.jsxs)(dK.Fragment, {
            children: [(0, dK.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, dK.jsx)("span", {
                children: "Plugins"
              })
            }), VK.map((KK => {
              var wK;
              const iK = oK.d[KK],
                pK = Object.keys(null !== (wK = null === iK || void 0 === iK ? void 0 : iK.files) && void 0 !== wK ? wK : {
                  "index.ts": ""
                }).sort(((KK, wK) => "index.ts" === KK ? -1 : "index.ts" === wK ? 1 : KK.localeCompare(wK)));
              return (0, dK.jsxs)("div", {
                children: [(0, dK.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, hK.z)(KK)
                }), pK.map((wK => (0, dK.jsx)(kK, {
                  path: wK,
                  nested: !0,
                  isActive: rK === KK && QK === wK,
                  canRename: !1,
                  onSelect: () => {
                    UK(KK, wK)
                  },
                  canDelete: !1
                }, wK)))]
              }, KK)
            }))]
          })]
        }), (0, dK.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, dK.jsx)(RK.f, {
            className: "FileTreeFooterButton",
            onClick: cK,
            children: YK(XK ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function mK(KK) {
      return KK > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": KK
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function TK(KK) {
      let {
        depth: wK
      } = KK;
      return (0, dK.jsx)(dK.Fragment, {
        children: Array.from({
          length: wK
        }, ((KK, wK) => (0, dK.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": wK
          }
        }, wK)))
      })
    }

    function GK(KK) {
      let {
        path: wK,
        name: iK,
        depth: pK,
        collapsed: aK,
        onToggle: AK,
        canCreate: XK,
        canRename: VK,
        onCreate: rK,
        onRename: QK
      } = KK;
      const WK = [];
      XK && WK.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          rK(wK)
        }
      }), VK && WK.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          QK(wK)
        }
      });
      const UK = mK(pK);
      return (0, dK.jsxs)("div", {
        className: qK()("FileTreeItem FileTreeFolder", UK.className),
        style: UK.style,
        children: [(0, dK.jsx)(TK, {
          depth: pK
        }), (0, dK.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !aK,
          onClick: AK,
          children: [(0, dK.jsx)(DK.b, {
            className: "FileTreeFolderCaret",
            name: aK ? "caret-right" : "caret-down"
          }), (0, dK.jsx)(DK.b, {
            className: "FileTreeFolderIcon",
            name: aK ? "folder" : "folder-open"
          }), iK]
        }), (0, dK.jsx)(EK, {
          path: wK,
          actions: WK
        })]
      })
    }

    function EK(KK) {
      let {
        path: wK,
        actions: iK
      } = KK;
      const aK = (0, pK.useRef)(null);
      return 0 === iK.length ? null : (0, dK.jsxs)("div", {
        ref: aK,
        className: "FileTreeItemActions",
        children: [(0, dK.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${wK}`,
          children: (0, dK.jsx)(DK.b, {
            name: "ellipsis"
          })
        }), (0, dK.jsx)(FK.e, {
          triggerElementRef: aK,
          options: iK
        })]
      })
    }

    function kK(KK) {
      let {
        path: wK,
        label: iK = wK,
        depth: pK = 0,
        isActive: aK,
        canRename: AK,
        onSelect: XK,
        onRename: VK,
        onDelete: rK,
        canDelete: QK,
        nested: WK
      } = KK;
      const UK = [];
      AK && VK && UK.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          VK(wK)
        }
      }), QK && rK && UK.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          rK(wK)
        }
      });
      const vK = mK(pK);
      return (0, dK.jsxs)("div", {
        className: qK()("FileTreeItem", vK.className, {
          Active: aK,
          Nested: WK
        }),
        style: vK.style,
        children: [(0, dK.jsx)(TK, {
          depth: pK
        }), (0, dK.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: iK === wK ? void 0 : wK,
          onClick: () => {
            XK(wK)
          },
          children: iK
        }), (0, dK.jsx)(EK, {
          path: wK,
          actions: UK
        })]
      })
    }
    async function lK(KK) {
      const wK = (0, hK.e)(KK);
      if (!wK || "" === KK[wK].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: pK
      } = await Promise.all([iK.e(367), iK.e(368)]).then((() => iK(55675)));
      return (0, oK.b)(pK(KK))
    }
    var nK = iK(42988),
      BK = iK(430),
      Kw = iK(1606);

    function ww(KK, wK) {
      const iK = Object.keys(KK),
        pK = Object.keys(wK);
      if (iK.length !== pK.length) return !1;
      for (const aK of iK)
        if (!(aK in wK) || KK[aK] !== wK[aK]) return !1;
      return !0
    }

    function iw(KK, wK) {
      const iK = [],
        pK = [],
        aK = [];
      for (const AK of Object.keys(wK)) AK in KK ? KK[AK] !== wK[AK] && aK.push(AK) : iK.push(AK);
      for (const AK of Object.keys(KK)) AK in wK || pK.push(AK);
      return iK.sort(), pK.sort(), aK.sort(), {
        creates: iK,
        deletes: pK,
        updates: aK
      }
    }

    function pw(KK, wK) {
      var iK;
      const pK = {
          ...KK
        },
        aK = (0, hK.e)(wK),
        AK = (0, hK.e)(pK);
      if (LK.d in pK && LK.e in pK) {
        const KK = null !== aK && void 0 !== aK ? aK : LK.e,
          iK = KK === LK.d ? LK.e : LK.d;
        var XK;
        if (!(KK in pK)) pK[KK] = null !== (XK = wK[KK]) && void 0 !== XK ? XK : "";
        return delete pK[iK], pK
      }
      var VK;
      return aK && !(aK in pK) ? (AK || (pK[aK] = null !== (VK = wK[aK]) && void 0 !== VK ? VK : ""), pK) : (AK || aK || (pK[LK.d] = null !== (iK = pK[LK.d]) && void 0 !== iK ? iK : "", delete pK[LK.e]), pK)
    }

    function aw(KK, wK) {
      const iK = (0, hK.e)(wK),
        pK = LK.d in wK && LK.e in wK;
      return KK.filter((KK => !(0, hK.l)(KK) || (!!pK || iK !== KK)))
    }
    async function Aw(KK, wK, pK) {
      const aK = KK.getLobbyFiles(),
        AK = (0, bK.o)(pK, (0, hK.t)(aK, wK)),
        XK = await KK.ensureJoined(wK),
        rK = (0, HK.u)(XK.docKey);
      if (XK.doc === AK) return;
      for (let iK = 0; iK < 100; iK++) {
        const iK = KK.getCollabSnapshot();
        if (iK && (0, HK.u)(iK.docKey) === rK && KK.getActivePath() === wK) {
          if (KK.replaceActiveDoc(rK, AK)) return;
          await (0, BK.Q)(40)
        } else await (0, BK.Q)(40)
      }
      const {
        ChangeSet: QK
      } = await iK.e(364).then((() => iK(55280))), WK = KK.getCollabSnapshot(), sK = WK && (0, HK.u)(WK.docKey) === rK ? WK : XK;
      await async function(KK, wK, iK, pK) {
        const aK = KK.of({
            from: 0,
            to: iK.length,
            insert: pK
          }, iK.length),
          AK = JSON.stringify([{
            clientID: wK.clientID,
            changes: aK.toJSON()
          }]),
          XK = (0, HK.u)(wK.docKey);
        AK.length <= HK.d ? VK.gameBridge.send("sendCodeCollab", {
          Vp: HK.b.Push,
          rp: XK,
          Qp: wK.version,
          vp: AK
        }) : await (0, vK.postJsonWithMetricsCookiesAndJsonResponse)(`${wK.httpConfig.gsUrl}/code/collab-push`, UK.i["collab-push"].toBuffer({
          gameNameWithVariation: wK.httpConfig.gameNameWithVariation,
          lobbyName: wK.httpConfig.lobbyName,
          docKey: XK,
          version: wK.version,
          updates: AK
        }), {
          retries: 0
        })
      }(QK, sK, sK.doc, AK)
    }
    class Xw {
      constructor(KK) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = KK
      }
      async writeLobbyFiles(KK) {
        const wK = {
            ...this.bridge.getLobbyFiles()
          },
          iK = {
            ...wK
          };
        for (const {
            path: AK,
            text: XK
          }
          of KK) iK[AK] = XK;
        if (!KK.every((KK => {
            let {
              path: wK,
              text: pK
            } = KK;
            return (0, bK.o)(pK, (0, hK.t)(iK, wK)) === pK
          }))) return !1;
        const pK = [];
        try {
          for (const {
              path: wK,
              text: iK
            }
            of KK) pK.push(wK), wK in this.bridge.getLobbyFiles() || (this.bridge.createFile(wK, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(wK, !0)), await Aw(this.bridge, wK, iK)
        } catch (aK) {
          for (const KK of pK) KK in wK ? await Aw(this.bridge, KK, wK[KK]).catch((wK => {
            console.error("World Code AI: couldn't put back", KK, wK)
          })) : this.bridge.deleteFile(KK);
          throw aK
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const KK = await (0, nK.r)(this.bridge.getStorageKey());
        return !!KK && (this.handle = KK, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(KK), !0)
      }
      async unlinkFolder() {
        const KK = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, nK.b)(KK), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const KK = this.bridge.getStorageKey(),
          wK = await (0, nK.n)(KK);
        return !!wK && (!!await (0, nK.f)(wK, "readwrite") && (this.handle = wK, this.linked = !0, await (0, nK.D)(KK, wK), await this.scaffoldLocalTypes(wK), !0))
      }
      scaffoldLocalTypes(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const pK = (await lK(wK)).map((KK => oK.d[KK])),
              aK = pK.map((KK => {
                var wK;
                return `${KK.name}:${Object.keys(null!==(wK=null===KK||void 0===KK?void 0:KK.files)&&void 0!==wK?wK:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === aK) return;
            const {
              ensureLocalBloxdTypes: AK
            } = await Promise.all([iK.e(120), iK.e(365), iK.e(372)]).then((() => iK(55684)));
            await AK(KK, pK), this.scaffoldedPluginNamesKey = aK
          } catch (pK) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", pK)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(KK) {
        this.handle && await this.scaffoldLocalTypes(this.handle, KK), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(KK)
      }
      async onDocTextChanged(KK, wK) {
        if (!this.handle) return;
        const iK = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [KK]: wK
        })];
        this.running && (this.pendingDocText.set(KK, wK), iK.push(this.flushDocTextToDisk())), await Promise.all(iK)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const KK = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const wK = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [iK, pK] of wK) this.lastSynced[iK] !== pK && (await (0, nK.N)(KK, iK, pK), this.lastSynced = {
              ...this.lastSynced,
              [iK]: pK
            })
          }
        } catch (wK) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", wK), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, nK.u)(this.handle))
          } catch (KK) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", KK)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, nK.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const wK = this.bridge.getLobbyFiles(),
              iK = await (0, nK.u)(this.handle);
            for (const KK of Object.keys(wK).filter(ZK.b)) {
              if (iK[KK] === nK.l) return void this.bridge.setMessage(`Move ${KK} outside the linked folder before syncing its placeholder.`, "warning");
              iK[KK] = ZK.j
            }
            if (ww(iK, wK)) {
              for (const KK of Object.keys(wK).filter(ZK.b)) await (0, nK.N)(this.handle, KK, ZK.j);
              return this.lastSynced = {
                ...iK
              }, void this.beginWatch()
            }
            const pK = await this.promptReconcile(function(KK) {
              return null !== (0, hK.e)(KK)
            }(iK));
            if ("unlink" === pK) return void await this.unlinkFolder();
            if ("dismissed" === pK) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === pK) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(iK);
                for (const KK of Object.keys(wK).filter(ZK.b)) await (0, nK.N)(this.handle, KK, ZK.j);
                this.lastSynced = {
                  ...await (0, nK.u)(this.handle)
                }
              } else await (0, nK.R)(this.handle, wK), this.lastSynced = {
                ...wK
              }
            } catch (KK) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", KK), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(KK) {
        return await new Promise((wK => {
          const iK = [{
              choice: "local",
              Button: RK.f,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: RK.f,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: RK.f,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            pK = (0, dK.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, dK.jsx)(Kw.d, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, dK.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: KK ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, dK.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: iK.filter((wK => "local" !== wK.choice || KK)).map((KK => {
                  let {
                    choice: iK,
                    Button: pK,
                    labelKey: AK,
                    descriptionKey: XK
                  } = KK;
                  return (0, dK.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, dK.jsx)(pK, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (KK => {
                          aK.tearDownNotification(), wK(KK)
                        })(iK)
                      },
                      children: this.bridge.t(`codeEditor:${AK}`)
                    }), (0, dK.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${XK}`)
                    })]
                  }, iK)
                }))
              })]
            }),
            aK = MK.NotificationProvider.showCustomPopup({
              body: pK,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: zK.b
            });
          aK.getResult().then((KK => {
            "notificationTornDown" === KK && wK("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, nK.H)(this.handle, (KK => {
          this.onDiskFilesChanged(KK)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (KK) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", KK)
        }
      }
      async onDiskFilesChanged(KK) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const wK = this.bridge.getLobbyFiles();
        let iK = pw(KK, this.lastSynced);
        for (const AK in wK)
          if ((0, ZK.b)(AK) && iK[AK] === nK.l) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const pK = Object.keys(iK).filter((KK => (0, ZK.b)(KK) && !(KK in wK)));
        pK.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const AK of Object.keys(wK).filter(ZK.b))(AK in iK || pK.length > 0 || !(AK in this.lastSynced)) && (iK[AK] = ZK.j);
        if (!ww(iK, KK)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(KK, iK), iK = pw(await (0, nK.u)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!ww(iK, this.lastSynced)) {
          this.applying = !0;
          try {
            const KK = iw(this.lastSynced, iK);
            if (await this.pushDiskDeltaToLobby(iK, wK), null !== this.lastLobbySeen)
              for (const iK of [...KK.creates, ...KK.updates, ...KK.deletes])(0, ZK.b)(iK) || (iK in wK ? this.lastLobbySeen[iK] = wK[iK] : delete this.lastLobbySeen[iK]);
            this.lastSynced = {
              ...iK
            }
          } catch (aK) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", aK), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(KK, wK) {
        if (this.handle) {
          for (const iK of Object.keys(KK)) iK in wK || await (0, nK.x)(this.handle, iK);
          for (const [iK, pK] of Object.entries(wK)) KK[iK] !== pK && await (0, nK.N)(this.handle, iK, pK)
        }
      }
      async applyRemoteTreeToDisk(KK) {
        if (!this.handle) return;
        const wK = this.lastLobbySeen;
        if (null === wK) return void(this.lastLobbySeen = {
          ...KK
        });
        const iK = Object.keys(KK).filter((iK => wK[iK] !== KK[iK])),
          pK = Object.keys(wK).filter((wK => !(wK in KK)));
        if (0 !== iK.length || 0 !== pK.length) {
          this.applying = !0;
          try {
            for (const wK of [...pK, ...iK]) try {
              if (wK in KK) await (0, nK.N)(this.handle, wK, KK[wK]), this.lastSynced = {
                ...this.lastSynced,
                [wK]: KK[wK]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [wK]: KK[wK]
              };
              else {
                await (0, nK.x)(this.handle, wK);
                const KK = {
                  ...this.lastSynced
                };
                delete KK[wK], this.lastSynced = KK;
                const iK = {
                  ...this.lastLobbySeen
                };
                delete iK[wK], this.lastLobbySeen = iK
              }
            } catch (aK) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", aK), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(KK, wK) {
        const iK = function(KK, wK) {
          const iK = (0, hK.e)(KK),
            pK = (0, hK.e)(wK);
          return iK && pK && iK !== pK ? {
            from: iK,
            to: pK
          } : null
        }(KK, wK);
        return !!iK && (this.bridge.renameFile(iK.from, iK.to), await this.bridge.waitForLobbyPath(iK.to, !0), !0)
      }
      async applyLocalTreeToLobby(KK) {
        var wK;
        const iK = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), KK);
        const pK = this.bridge.getLobbyFiles(),
          aK = iw(pK, KK),
          AK = aw(aK.deletes, pK);
        for (const QK of aK.creates)(0, ZK.b)(QK) || (this.bridge.createFile(QK, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(QK, !0));
        for (const QK of AK)(0, ZK.b)(QK) || (this.bridge.deleteFile(QK), await this.bridge.waitForLobbyPath(QK, !1));
        if (!(0, hK.e)(this.bridge.getLobbyFiles()) && !(0, hK.e)(KK)) {
          if (this.bridge.createFile(LK.d, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(LK.d, !0), !this.handle) return;
          await (0, nK.N)(this.handle, LK.d, ""), KK = {
            ...KK,
            [LK.d]: ""
          }
        }
        const XK = this.bridge.getLobbyFiles();
        for (const QK of Object.keys(KK))(0, ZK.b)(QK) || XK[QK] !== KK[QK] && await Aw(this.bridge, QK, KK[QK]);
        const VK = this.bridge.getLobbyFiles(),
          rK = iK in VK ? iK : null !== (wK = (0, hK.e)(VK)) && void 0 !== wK ? wK : LK.d;
        await this.bridge.ensureJoined(rK)
      }
      async pushDiskDeltaToLobby(KK, wK) {
        const iK = this.bridge.getActivePath(),
          pK = await this.renameLobbyEntryIfSwitched(wK, KK) ? this.bridge.getLobbyFiles() : wK,
          aK = iw(this.lastSynced, KK),
          AK = aw(aK.deletes, pK).filter((KK => KK in pK));
        for (const XK of aK.creates)(0, ZK.b)(XK) || (XK in this.bridge.getLobbyFiles() || (this.bridge.createFile(XK, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(XK, !0)), await Aw(this.bridge, XK, KK[XK]));
        for (const XK of AK)(0, ZK.b)(XK) ? await this.bridge.deleteSchematic(XK) : (this.bridge.deleteFile(XK), await this.bridge.waitForLobbyPath(XK, !1));
        for (const XK of aK.updates)(0, ZK.b)(XK) || await Aw(this.bridge, XK, KK[XK]);
        iK in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== iK && await this.bridge.ensureJoined(iK)
      }
    }
    var Vw = iK(1505);

    function rw() {
      const {
        websocketUrl: KK,
        gameNameWithVariation: wK,
        lobbyName: iK
      } = VK.gameBridge.latest("connectedGame");
      return {
        gsUrl: Vw.clientSideServerUrls.getHttpUrlFromWebSocketUrl(KK),
        gameNameWithVariation: wK,
        lobbyName: iK
      }
    }
    async function Qw(KK) {
      const {
        gsUrl: wK,
        gameNameWithVariation: iK,
        lobbyName: pK
      } = rw();
      return await (0, vK.postBinaryWithMetricsCookiesAndCustomResponse)(`${wK}/code/schematics`, UK.zb.schematics.toBuffer({
        gameNameWithVariation: iK,
        lobbyName: pK,
        request: JSON.stringify(KK)
      }), {
        retries: 0
      }, vK.HttpPayloadType.json)
    }
    var Ww = iK(414),
      Uw = iK(2337),
      vw = iK(39428);

    function sw(KK) {
      let {
        path: wK,
        revision: iK
      } = KK;
      const [aK, AK] = (0, pK.useState)(""), [XK, VK] = (0, pK.useState)(!1), [rK, QK] = (0, pK.useState)(0);
      return (0, pK.useEffect)((() => {
        let KK = !1;
        return AK(""), VK(!1), Qw({
          action: "preview",
          path: wK
        }).then((wK => {
          KK || AK(`data:image/webp;base64,${wK.previewBase64}`)
        })).catch((wK => {
          console.error("Could not load schematic preview", wK), KK || VK(!0)
        })), () => {
          KK = !0
        }
      }), [wK, iK, rK]), (0, dK.jsxs)("div", {
        className: "SchematicPreview",
        children: [aK && (0, dK.jsx)("img", {
          src: aK,
          alt: `Preview of ${wK}`
        }), !aK && !XK && (0, dK.jsx)(uK.e, {
          loaderType: "Secondary"
        }), XK && (0, dK.jsxs)(dK.Fragment, {
          children: [(0, dK.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, dK.jsx)(RK.f, {
            onClick: () => {
              QK(rK + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var jw = iK(6709);

    function tw(KK) {
      var wK;
      let {
        initialPath: iK,
        onChanged: aK,
        onClose: AK
      } = KK;
      const XK = "" === iK,
        [VK, rK] = (0, pK.useState)(null),
        [QK, WK] = (0, pK.useState)(iK),
        [UK, sK] = (0, pK.useState)(!1),
        [jK, tK] = (0, pK.useState)(!1),
        [cK, PK] = (0, pK.useState)(null),
        [uK, YK] = (0, pK.useState)(!1),
        [qK, gK] = (0, pK.useState)(""),
        IK = (0, pK.useRef)(null),
        LK = (0, pK.useRef)(!1),
        HK = (0, pK.useRef)(!0);
      (0, pK.useEffect)((() => (HK.current = !0, Qw({
        action: "state"
      }).then((KK => {
        HK.current && rK(KK)
      })).catch((KK => {
        console.error("Could not load schematic assets", KK), HK.current && gK("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        HK.current = !1
      })), []);
      const hK = null === VK || void 0 === VK ? void 0 : VK.assets[iK],
        NK = Object.keys(null !== (wK = null === VK || void 0 === VK ? void 0 : VK.assets) && void 0 !== wK ? wK : {}).length,
        bK = QK.trim(),
        CK = bK ? (0, ZK.b)(bK) ? null !== VK && void 0 !== VK && VK.assets[bK] && (XK || bK !== iK) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        DK = !!bK && !CK && (XK ? NK < ZK.d : bK !== iK),
        JK = uK || !VK;
      async function MK(KK) {
        if (!LK.current && HK.current) {
          LK.current = !0, YK(!0), gK("");
          try {
            const wK = await Qw({
              ...KK,
              expectedRevision: VK.revision
            });
            aK(wK), HK.current && AK()
          } catch (iK) {
            var wK;
            if (console.error("Schematic asset operation failed", iK), HK.current) gK(iK instanceof Ww.b ? null !== (wK = iK.errorMessageForUser) && void 0 !== wK ? wK : iK.message : String(iK));
            try {
              const KK = await Qw({
                action: "state"
              });
              aK(KK), HK.current && rK(KK)
            } catch (pK) {
              console.error("Could not refresh schematic assets", pK)
            }
          } finally {
            LK.current = !1, HK.current && YK(!1)
          }
        }
      }
      return (0, dK.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, dK.jsx)(Kw.d, {
          children: XK ? "New schematic" : UK ? "Rename schematic" : "Schematic"
        }), qK && (0, dK.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: qK
        }), !VK && !qK && (0, dK.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, dK.jsxs)("fieldset", {
          disabled: JK,
          children: [XK || UK ? (0, dK.jsxs)("label", {
            className: "SchematicField",
            children: [(0, dK.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, dK.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, dK.jsx)(Uw.d, {
                className: "InputGenericPopupInput",
                defaultValue: iK,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: WK
              }, UK ? "rename" : "create")
            })]
          }) : (0, dK.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: iK
          }), (XK || UK) && CK && (0, dK.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: CK
          }), XK ? (0, dK.jsxs)(dK.Fragment, {
            children: [NK >= ZK.d && (0, dK.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", ZK.d, " maximum)."]
            }), jK ? (0, dK.jsxs)(dK.Fragment, {
              children: [(0, dK.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, dK.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": JK || !DK,
                children: (0, dK.jsx)(vw.b, {
                  loading: null === cK,
                  schematics: null !== cK && void 0 !== cK ? cK : [],
                  disableAutoExport: !0,
                  onSchematicPicked: KK => {
                    !JK && DK && MK({
                      action: "profile",
                      path: bK,
                      schematicId: KK.schematicId
                    })
                  }
                })
              }), (0, dK.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, dK.jsx)(RK.f, {
                  className: "InputGenericPopupButton",
                  disabled: JK,
                  onClick: () => {
                    tK(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, dK.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, dK.jsx)(RK.f, {
                className: "InputGenericPopupButton",
                disabled: JK || !DK,
                onClick: () => {
                  (0, jw.c)(IK.current)
                },
                children: "Upload Schematic"
              }), (0, dK.jsx)(RK.f, {
                className: "InputGenericPopupButton",
                disabled: JK || !DK,
                onClick: () => {
                  !async function() {
                    if (tK(!0), gK(""), !cK) try {
                      const KK = await (0, vK.postJsonWithMetricsCookiesAndJsonResponse)(`${Vw.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      HK.current && PK(KK)
                    } catch (KK) {
                      console.error("Could not load profile schematics", KK), HK.current && (tK(!1), gK("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, dK.jsx)("input", {
              ref: IK,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: KK => {
                var wK;
                const iK = null === (wK = KK.target.files) || void 0 === wK ? void 0 : wK[0];
                if (KK.target.value = "", !iK) return;
                if (iK.size > ZK.e) return void gK("The schematic file is too large.");
                const pK = bK;
                YK(!0);
                const aK = new FileReader;
                aK.onload = () => {
                  MK({
                    action: "upload",
                    path: pK,
                    base64: String(aK.result).split(",")[1]
                  })
                }, aK.onerror = () => {
                  console.error("Could not read schematic file", aK.error), HK.current && (YK(!1), gK("Could not read the selected file."))
                }, aK.readAsDataURL(iK)
              }
            })]
          }) : hK ? (0, dK.jsxs)(dK.Fragment, {
            children: [!UK && (0, dK.jsx)(sw, {
              path: iK,
              revision: VK.revision
            }), !UK && (0, dK.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(hK.byteSize / 1024), " KB \xb7 ", hK.dimensions.join(" \xd7 "), " blocks"]
            }), (0, dK.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: UK ? (0, dK.jsxs)(dK.Fragment, {
                children: [(0, dK.jsx)(RK.f, {
                  className: "InputGenericPopupButton",
                  disabled: JK || !DK,
                  onClick: () => {
                    MK({
                      action: "rename",
                      path: iK,
                      newPath: bK
                    })
                  },
                  children: "Rename"
                }), (0, dK.jsx)(RK.f, {
                  className: "InputGenericPopupButton",
                  disabled: JK,
                  onClick: () => {
                    sK(!1), WK(iK)
                  },
                  children: "Cancel"
                })]
              }) : (0, dK.jsxs)(dK.Fragment, {
                children: [(0, dK.jsx)(RK.f, {
                  className: "InputGenericPopupButton",
                  disabled: JK,
                  onClick: () => {
                    sK(!0)
                  },
                  children: "Rename"
                }), (0, dK.jsx)(RK.R, {
                  className: "InputGenericPopupButton",
                  disabled: JK,
                  onClick: () => {
                    MK({
                      action: "remove",
                      path: iK
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : VK && (0, dK.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function Rw(KK) {
      if ("string" !== typeof KK) return null;
      try {
        const wK = JSON.parse(KK);
        return (0, hK.m)(null === wK || void 0 === wK ? void 0 : wK.worldCodeEngine) && "boolean" === typeof wK.engineLocked && function(KK) {
          if (null === KK) return !0;
          const wK = null === KK || void 0 === KK ? void 0 : KK.location;
          return "string" === typeof(null === KK || void 0 === KK ? void 0 : KK.reason) && (null === wK || "string" === typeof(null === wK || void 0 === wK ? void 0 : wK.path) && Number.isInteger(wK.line))
        }(wK.fallback) ? wK : (console.error("[CodeCollab] Malformed engine settings", KK), null)
      } catch (wK) {
        return console.error("[CodeCollab] Failed to parse engine settings", wK), null
      }
    }

    function Pw(KK) {
      let {
        length: wK,
        worldCodeOtherFilesLength: iK
      } = KK;
      const {
        t: pK,
        selectedLanguage: aK
      } = (0, gK.C)(), AK = void 0 !== iK, XK = AK ? (rK = iK, (VK = wK) >= (0, bK.D)(rK) ? "full" : VK + rK >= 48e4 ? "counter" : "none") : function(KK) {
        return KK >= bK.f ? "full" : KK >= 3e4 ? "counter" : "none"
      }(wK);
      var VK, rK;
      const QK = "full" === XK ? AK ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        WK = (0, gK.m)(aK.code, QK),
        UK = (AK ? bK.G : bK.f).toLocaleString(WK),
        vK = AK ? wK + iK : wK;
      return (0, dK.jsxs)(dK.Fragment, {
        children: ["counter" === XK && (0, dK.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: pK(QK, {
            length: vK.toLocaleString(WK),
            max: UK
          })
        }), (0, dK.jsx)("div", {
          className: "full" === XK ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === XK && pK(QK, {
            max: UK
          })
        })]
      })
    }

    function uw(KK) {
      let {
        fallback: wK,
        onGoToLine: iK
      } = KK;
      const {
        t: pK
      } = (0, gK.C)(), {
        location: aK
      } = wK;
      return (0, dK.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [pK("codeEditorEngine:notice", {
          reason: wK.reason
        }), aK && (0, dK.jsxs)(dK.Fragment, {
          children: [" ", (0, dK.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              iK(aK.path, aK.line)
            },
            children: pK("codeEditorEngine:goToLine", {
              line: String(aK.line)
            })
          })]
        })]
      })
    }
    var Yw = iK(42943),
      qw = iK(8761),
      gw = iK(42995),
      Iw = iK(7487),
      Lw = iK(43002),
      Hw = iK(43011),
      hw = iK(43022),
      Nw = iK(43026),
      bw = iK(78),
      Cw = iK(1135),
      Dw = iK(43031);
    const Jw = ["chat", "console", "worldView", "docs", "ai"],
      Mw = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      Ow = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      dw = ["left", "right", "top", "bottom"];

    function fw(KK) {
      return {
        ids: [KK],
        active: KK
      }
    }
    const ew = {
      left: [fw("chat")],
      right: [fw("worldView"), fw("docs"), fw("ai")],
      top: [],
      bottom: [fw("console")]
    };

    function ow(KK) {
      return "left" === KK || "right" === KK
    }

    function Fw(KK, wK) {
      return dw.find((iK => KK[iK].some((KK => KK.ids.includes(wK)))))
    }

    function Zw(KK, wK) {
      return KK[Fw(KK, wK)].find((KK => KK.ids.includes(wK)))
    }

    function xw(KK, wK) {
      return Object.fromEntries(dw.map((iK => [iK, KK[iK].map(wK).filter((KK => KK.ids.length > 0))])))
    }

    function yw(KK, wK) {
      const iK = KK.ids.indexOf(wK);
      if (-1 === iK) return KK;
      const pK = KK.ids.filter((KK => KK !== wK));
      return {
        ids: pK,
        active: KK.active === wK ? pK[Math.min(iK, pK.length - 1)] : KK.active
      }
    }

    function zw(KK, wK, iK) {
      if ("join" in iK) return iK.join === wK ? KK : xw(KK, (KK => {
        const pK = yw(KK, wK);
        return pK.ids.includes(iK.join) ? {
          ids: [...pK.ids, wK],
          active: wK
        } : pK
      }));
      const pK = xw(KK, (KK => yw(KK, wK)));
      return pK[iK.dock].push(fw(wK)), pK
    }

    function Sw(KK, wK) {
      return Zw(KK, wK).active === wK ? KK : xw(KK, (KK => KK.ids.includes(wK) ? {
        ...KK,
        active: wK
      } : KK))
    }

    function mw(KK, wK) {
      return xw(KK, (KK => {
        const iK = KK.ids.filter((KK => wK.includes(KK)));
        return {
          ids: iK,
          active: iK.includes(KK.active) ? KK.active : iK[0]
        }
      }))
    }

    function Tw(KK, wK) {
      return dw.every((iK => KK[iK].length === wK[iK].length && KK[iK].every(((KK, pK) => {
        const aK = wK[iK][pK];
        return KK.active === aK.active && KK.ids.length === aK.ids.length && KK.ids.every(((KK, wK) => aK.ids[wK] === KK))
      }))))
    }
    const Gw = new hw.d("codeEditorPanelDocks", ew, (function(KK) {
      if ("object" !== typeof KK || null === KK) return null;
      const wK = new Set,
        iK = Object.fromEntries(dw.map((iK => {
          const pK = KK[iK],
            aK = (Array.isArray(pK) ? pK : []).flatMap((KK => {
              if ("object" !== typeof KK || null === KK) return [];
              const {
                ids: iK,
                active: pK
              } = KK, aK = (Array.isArray(iK) ? iK : []).filter((KK => !(!Jw.includes(KK) || wK.has(KK)) && (wK.add(KK), !0)));
              return 0 === aK.length ? [] : [{
                ids: aK,
                active: aK.includes(pK) ? pK : aK[0]
              }]
            }));
          return [iK, aK]
        })));
      for (const pK of Jw) wK.has(pK) || iK[Fw(ew, pK)].push(fw(pK));
      return iK
    }));

    function Ew(KK) {
      Gw.set(Sw(Gw.get(), KK))
    }

    function kw(KK) {
      let {
        ids: wK,
        front: iK,
        closers: pK,
        activate: aK,
        onPress: AK,
        consumeClick: XK
      } = KK;
      const {
        t: VK
      } = (0, gK.C)();
      return (0, dK.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: wK.map((KK => {
          const wK = VK(Mw[KK]),
            rK = pK[KK],
            QK = "worldView" === KK && KK !== iK;
          return (0, dK.jsxs)("div", {
            className: qK()("PanelTab", {
              Front: KK === iK,
              Closable: !!rK,
              Paused: QK
            }),
            children: [(0, dK.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": KK === iK,
              "data-pad-tab": !0,
              "data-pad-selected": KK === iK ? "true" : "false",
              "data-pad-key": `panelTab-${KK}`,
              onPointerDown: AK && (wK => {
                AK(KK, wK)
              }),
              onClick: () => {
                XK() || aK(KK)
              },
              children: [AK && (0, dK.jsx)(DK.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, dK.jsx)(DK.b, {
                name: QK ? "pause" : Ow[KK]
              }), (0, dK.jsx)("span", {
                className: "PanelTabTitle",
                children: QK ? VK("codeEditorPanels:worldPaused") : wK
              })]
            }), rK && (0, dK.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": VK("codeEditorPanels:closeTab", {
                panel: wK
              }),
              onClick: rK,
              children: (0, dK.jsx)(DK.b, {
                name: "xmark"
              })
            })]
          }, KK)
        }))
      })
    }
    const lw = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      nw = ["ai", "docs"];

    function Bw(KK) {
      return KK.includes("console") ? "max(10rem, 45%)" : KK.some((KK => nw.includes(KK))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function Ki(KK) {
      let {
        id: wK,
        host: iK,
        front: aK
      } = KK;
      const AK = (0, pK.useRef)(null);
      return (0, pK.useLayoutEffect)((() => {
        const KK = AK.current;
        return KK.appendChild(iK), () => {
          KK.removeChild(iK)
        }
      }), [iK]), (0, dK.jsx)("div", {
        ref: AK,
        className: qK()("CodeEditorPanelSlot", {
          Behind: !aK
        }),
        "data-panel-id": wK
      })
    }

    function wi(KK) {
      let {
        dock: wK,
        groups: iK,
        groupKey: pK,
        size: aK,
        hostFor: AK,
        closers: XK,
        worldExpanded: VK,
        movable: rK,
        onPress: QK,
        consumeClick: WK,
        activate: UK,
        hint: vK
      } = KK;
      const jK = ow(wK),
        tK = iK.some((KK => "worldView" === KK.active)),
        RK = tK && VK,
        cK = KK => iK.some((wK => wK.ids.includes(KK)));
      return (0, dK.jsx)(Dw.e, {
        side: wK,
        defaultSize: aK,
        covers: RK ? "always" : cK("worldView") || cK("ai") ? "narrow" : void 0,
        className: qK()({
          HoldsWorld: cK("worldView")
        }),
        children: (0, dK.jsx)("div", {
          className: qK()("CodeEditorDock", jK ? "Vertical" : "Horizontal", {
            WorldInFront: tK,
            WorldExpanded: RK,
            Movable: rK
          }),
          "data-dock": wK,
          children: iK.map(((KK, wK) => {
            const aK = wK === iK.length - 1,
              VK = KK.active,
              tK = KK.ids.length > 1,
              RK = "worldView" === VK && !tK && jK ? void 0 : 100 / iK.length + "%";
            return (0, dK.jsx)(Dw.e, {
              side: aK ? void 0 : jK ? "top" : "left",
              defaultSize: aK ? void 0 : RK,
              onClose: tK ? void 0 : XK[VK],
              className: qK()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === VK,
                Tabbed: tK
              }),
              children: (0, dK.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": VK,
                children: [tK && (0, dK.jsx)(kw, {
                  ids: KK.ids,
                  front: VK,
                  closers: XK,
                  activate: UK,
                  onPress: rK ? QK : void 0,
                  consumeClick: WK
                }), (0, dK.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: KK.ids.map((KK => (0, dK.jsx)(Ki, {
                    id: KK,
                    host: AK(KK),
                    front: KK === VK
                  }, KK)))
                }), (null === vK || void 0 === vK ? void 0 : vK.front) === VK && (0, dK.jsx)(sK.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: vK.content
                })]
              })
            }, pK(KK))
          }))
        })
      })
    }
    const ii = 40,
      ai = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function Ai(KK) {
      return [KK.left + KK.width / 2, KK.top + KK.height / 2]
    }

    function Xi(KK) {
      const [wK, iK] = Ai(KK);
      return {
        left: wK - 70,
        top: iK - 70,
        width: 140,
        height: 140
      }
    }

    function Vi(KK, wK) {
      const {
        left: iK,
        top: pK,
        width: aK,
        height: AK
      } = KK;
      return wK ? {
        left: iK,
        top: pK + AK / 2,
        width: aK,
        height: AK / 2
      } : {
        left: iK + aK / 2,
        top: pK,
        width: aK / 2,
        height: AK
      }
    }

    function ri(KK, wK) {
      let {
        main: iK,
        centre: pK
      } = wK;
      if (ow(KK)) {
        const wK = .3 * pK.width;
        return {
          left: "left" === KK ? pK.left : pK.left + pK.width - wK,
          top: iK.top,
          width: wK,
          height: iK.height
        }
      }
      const aK = .3 * pK.height;
      return {
        left: pK.left,
        top: "top" === KK ? pK.top : pK.top + pK.height - aK,
        width: pK.width,
        height: aK
      }
    }

    function Qi(KK, wK, iK, pK) {
      return ow(KK) ? iK.codeWidth + pK - wK.width < 280 : iK.code.height + pK - wK.height < 160
    }

    function Wi(KK, wK, iK) {
      const [pK, aK] = Ai(wK), AK = KK.filter((KK => "worldView" !== KK));
      let XK = null,
        VK = 1 / 0;
      for (const rK of AK.length > 0 ? AK : KK) {
        const KK = iK.groups[rK];
        if (KK) {
          const [wK, iK] = Ai(KK), AK = Math.hypot(wK - pK, iK - aK);
          AK < VK && (XK = rK, VK = AK)
        }
      }
      return XK
    }

    function Ui(KK, wK, iK, pK) {
      const aK = mw(KK, wK),
        AK = dw.flatMap((KK => aK[KK].filter((KK => !KK.ids.includes(iK))).map((KK => KK.active)))),
        XK = KK => aK[KK].filter((KK => KK.ids.some((KK => KK !== iK)))).length + 1,
        VK = Fw(KK, iK),
        rK = 1 === aK[VK].length && 1 === aK[VK][0].ids.length && !!pK.docks[VK],
        QK = KK => rK && ow(KK) === ow(VK) ? ow(KK) ? pK.docks[VK].width : pK.docks[VK].height : 0,
        WK = aK[VK].some((KK => 1 === KK.ids.length && KK.ids[0] === iK)),
        UK = KK => {
          const wK = pK.docks[KK];
          if (!wK || KK === VK && WK) return !1;
          const AK = ((KK, wK) => {
            const AK = aK[KK].findIndex((KK => KK.ids.includes("worldView"))),
              XK = aK[KK][AK],
              VK = null === XK || void 0 === XK ? void 0 : XK.ids.filter((KK => KK !== iK));
            return ow(KK) && "worldView" !== iK && "worldView" === (null === VK || void 0 === VK ? void 0 : VK.join()) ? 1 === XK.ids.length && AK < aK[KK].length - 1 ? pK.groups.worldView.height : Math.min(9 * wK.width / 16, wK.height / 2) : 0
          })(KK, wK);
          return ((ow(KK) ? wK.height : wK.width) - AK) / (XK(KK) - (AK > 0 ? 1 : 0)) < 160
        },
        vK = [],
        sK = (AK, XK) => {
          var VK;
          XK ? vK.push({
            ...AK,
            place: {
              join: XK
            },
            preview: pK.groups[XK],
            keepsCodeRoom: !0
          }) : (VK = AK.place, Tw(mw(zw(KK, iK, VK), wK), aK) || vK.push({
            ...AK,
            keepsCodeRoom: !1
          }))
        },
        [jK, tK] = Ai(pK.main),
        [RK, cK] = Ai(pK.code),
        PK = {
          left: [pK.main.left + 10 + 20, tK],
          right: [pK.main.left + pK.main.width - 10 - 20, tK],
          top: [jK, pK.main.top + 10 + 20],
          bottom: [jK, pK.main.top + pK.main.height - 10 - 20]
        };
      for (const uK of dw) {
        const KK = {
            dock: uK
          },
          wK = pK.docks[uK],
          iK = XK(uK) > 1 && wK ? Vi(wK, ow(uK)) : ri(uK, pK),
          VK = (0 === aK[uK].length ? Qi(uK, iK, pK, QK(uK)) : UK(uK)) ? Wi(AK, iK, pK) : null,
          [rK, WK] = ai[uK];
        sK({
          key: `edge-${uK}`,
          kind: "edge",
          arrow: uK,
          x: PK[uK][0],
          y: PK[uK][1],
          place: KK,
          preview: iK
        }, VK), sK({
          key: `compass-${uK}`,
          kind: "compass",
          arrow: uK,
          x: RK + 44 * rK,
          y: cK + 44 * WK,
          place: KK,
          preview: iK
        }, VK)
      }
      for (const uK of AK) {
        const KK = pK.groups[uK];
        if (KK) {
          const [wK, iK] = Ai(KK);
          vK.push({
            key: `tab-${uK}`,
            kind: "tab",
            arrow: null,
            x: wK,
            y: iK,
            place: {
              join: uK
            },
            preview: KK,
            keepsCodeRoom: !1
          })
        }
      }
      return vK
    }

    function vi(KK, wK, iK) {
      var pK, aK;
      return null !== (pK = null !== (aK = KK.find((KK => Math.abs(wK - KK.x) <= 20 && Math.abs(iK - KK.y) <= 20))) && void 0 !== aK ? aK : KK.find((KK => "tab" === KK.kind && (KK => {
        let {
          left: pK,
          top: aK,
          width: AK,
          height: XK
        } = KK;
        return wK >= pK && wK <= pK + AK && iK >= aK && iK <= aK + XK
      })(KK.preview)))) && void 0 !== pK ? pK : null
    }
    const si = {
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

    function ji(KK) {
      let {
        drag: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), {
        main: pK,
        guides: aK,
        target: AK
      } = wK, XK = KK => ({
        left: KK.left - pK.left,
        top: KK.top - pK.top,
        width: KK.width,
        height: KK.height
      }), VK = aK.some((KK => "compass" === KK.kind)), rK = wK.x - pK.left > pK.width - 200;
      return (0, dK.jsxs)("div", {
        className: "PanelDockGuides",
        children: [AK && (0, dK.jsx)("div", {
          className: "PanelDockPreview",
          style: XK(AK.preview)
        }), VK && (0, dK.jsx)(sK.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: XK(Xi(wK.code))
        }), aK.map((KK => {
          const wK = KK.arrow && si[KK.arrow];
          return (0, dK.jsxs)("div", {
            className: qK()("PanelDockGuide", `PanelDockGuide-${KK.kind}`, {
              Targeted: KK === AK
            }),
            style: XK({
              left: KK.x - 20,
              top: KK.y - 20,
              width: ii,
              height: ii
            }),
            children: [wK && (0, dK.jsx)(DK.b, {
              name: wK.name,
              flip: wK.flip
            }), !wK && (0, dK.jsx)(DK.b, {
              name: "layer-group"
            })]
          }, KK.key)
        })), (0, dK.jsxs)(sK.d, {
          level: 2,
          className: qK()("PanelDockDragLabel", {
            Left: rK
          }),
          style: {
            left: wK.x - pK.left,
            top: wK.y - pK.top
          },
          children: [iK(Mw[wK.id]), AK && "join" in AK.place && (0, dK.jsx)("div", {
            className: "PanelDockDragNote",
            children: iK(AK.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: iK(Mw[AK.place.join])
            })
          })]
        })]
      })
    }
    var ti = iK(2319),
      Ri = iK(53),
      ci = iK(2190),
      Pi = iK(7609);

    function ui(KK, wK) {
      (0, pK.useEffect)((() => {
        if (!KK) return;
        const iK = KK => {
          if ("Escape" === KK.key) {
            if (!(0, ci.y)(wK)) return;
            KK.stopPropagation(), KK.preventDefault(), wK()
          } else iK = KK.code, Object.entries(PK.A).some((KK => {
            let [wK, pK] = KK;
            const aK = Ri.h[wK];
            return aK.includes("ui") && !aK.includes("core") && pK.includes(iK)
          })) && !(0, Pi.f)(KK.target) && KK.preventDefault();
          var iK
        };
        window.addEventListener("keydown", iK, !0);
        const pK = (0, ci.o)(wK);
        return () => {
          window.removeEventListener("keydown", iK, !0), pK()
        }
      }), [KK, wK])
    }

    function Yi(KK) {
      const {
        left: wK,
        top: iK,
        width: pK,
        height: aK
      } = KK.getBoundingClientRect();
      return {
        left: wK,
        top: iK,
        width: pK,
        height: aK
      }
    }

    function qi(KK) {
      var wK, iK;
      const pK = Yi(KK.querySelector(".CodeEditorCentreRow")),
        aK = {
          main: Yi(KK),
          centre: Yi(KK.querySelector(".CodeEditorCentre")),
          code: pK,
          codeWidth: pK.width - (null !== (wK = null === (iK = KK.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === iK ? void 0 : iK.getBoundingClientRect().width) && void 0 !== wK ? wK : 0),
          docks: {},
          groups: {}
        };
      for (const AK of KK.querySelectorAll("[data-dock]")) aK.docks[AK.dataset.dock] = Yi(AK);
      for (const AK of KK.querySelectorAll("[data-group-front]")) aK.groups[AK.dataset.groupFront] = Yi(AK);
      return aK
    }

    function gi(KK, wK, iK) {
      const [aK, AK] = (0, pK.useState)(null), XK = (0, pK.useRef)({
        layout: KK,
        shown: wK,
        onDrop: iK
      });
      XK.current = {
        layout: KK,
        shown: wK,
        onDrop: iK
      };
      const VK = (0, pK.useRef)(null),
        rK = (0, pK.useRef)(!1);
      ui(null !== aK, (0, pK.useCallback)((() => {
        var KK;
        null === (KK = VK.current) || void 0 === KK || KK.call(VK)
      }), []));
      const QK = (0, pK.useCallback)(((KK, wK) => {
        if (0 !== wK.button || VK.current) return;
        wK.preventDefault();
        const iK = wK.currentTarget,
          pK = iK.closest(".CodeEditorMainArea"),
          {
            pointerId: aK,
            clientX: QK,
            clientY: WK
          } = wK;
        let UK = null;
        rK.current = !1;
        const vK = wK => {
            if (wK.pointerId === aK) {
              if (!UK) {
                if (Math.hypot(wK.clientX - QK, wK.clientY - WK) < 6) return;
                const {
                  layout: iK,
                  shown: aK
                } = XK.current, AK = qi(pK);
                UK = {
                  id: KK,
                  x: 0,
                  y: 0,
                  main: AK.main,
                  code: AK.code,
                  guides: Ui(iK, aK, KK, AK),
                  target: null
                }, rK.current = !0, (0, ti.r)()
              }
              wK.preventDefault(), UK = {
                ...UK,
                x: wK.clientX,
                y: wK.clientY,
                target: vi(UK.guides, wK.clientX, wK.clientY)
              }, AK(UK)
            }
          },
          sK = wK => {
            if (wK.pointerId !== aK) return;
            const iK = UK && vi(UK.guides, wK.clientX, wK.clientY);
            RK(), tK(), iK && XK.current.onDrop(KK, iK.place, iK.keepsCodeRoom)
          },
          jK = KK => {
            KK.pointerId === aK && cK()
          },
          tK = () => {
            setTimeout((() => {
              rK.current = !1
            }))
          },
          RK = () => {
            VK.current = null, window.removeEventListener("pointermove", vK), window.removeEventListener("pointerup", sK), window.removeEventListener("lostpointercapture", jK), iK.isConnected && iK.hasPointerCapture(aK) && iK.releasePointerCapture(aK), AK(null)
          },
          cK = () => {
            RK(), rK.current && window.addEventListener("pointerup", tK, {
              once: !0
            })
          };
        VK.current = cK, iK.setPointerCapture(aK), window.addEventListener("pointermove", vK), window.addEventListener("pointerup", sK), window.addEventListener("lostpointercapture", jK)
      }), []);
      return {
        drag: aK,
        press: QK,
        consumeClick: (0, pK.useCallback)((() => rK.current), [])
      }
    }

    function Ii() {
      const KK = (0, Cw.l)(Dw.i),
        [wK, iK] = (0, hw.w)(Gw),
        pK = KK ? ew : wK,
        aK = Tw(pK, ew) ? null : () => {
          iK(ew)
        };
      return {
        narrow: KK,
        layout: pK,
        setLayout: iK,
        reset: aK
      }
    }

    function Li(KK) {
      const {
        layout: wK
      } = Ii();
      return function(KK, wK) {
        const iK = mw(KK, wK);
        return dw.flatMap((KK => iK[KK].map((KK => KK.active))))
      }(wK, KK)
    }

    function Hi(KK) {
      let {
        panels: wK,
        worldExpanded: iK,
        children: aK
      } = KK;
      const {
        t: AK
      } = (0, gK.C)(), {
        narrow: XK,
        layout: VK,
        setLayout: rK
      } = Ii(), QK = !XK && !iK, WK = Jw.filter((KK => !1 !== wK[KK])), UK = KK => wK[KK], [vK] = (0, pK.useState)((() => new Map)), sK = (0, pK.useRef)(VK), jK = (0, pK.useRef)(null);
      Tw(sK.current, VK) || (jK.current ??= function(KK) {
        const wK = [],
          iK = document.activeElement;
        let pK = null;
        for (const aK of KK) {
          for (const KK of aK.querySelectorAll("*")) 0 === KK.scrollTop && 0 === KK.scrollLeft || wK.push([KK, KK.scrollTop, KK.scrollLeft]);
          iK instanceof HTMLElement && aK.contains(iK) && (pK = () => iK)
        }
        return () => {
          var KK, iK;
          for (const [pK, aK, AK] of wK) pK.scrollTop = aK, pK.scrollLeft = AK;
          null === (KK = pK) || void 0 === KK || null === (iK = KK()) || void 0 === iK || iK.focus({
            preventScroll: !0
          })
        }
      }(vK.values())), (0, pK.useLayoutEffect)((() => {
        var KK;
        sK.current = VK, null === (KK = jK.current) || void 0 === KK || KK.call(jK), jK.current = null
      }), [VK]);
      const [tK, RK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        if (!tK) return;
        const KK = setTimeout((() => {
          RK(null)
        }), 5e3);
        return () => {
          clearTimeout(KK)
        }
      }), [tK]);
      const cK = (0, pK.useCallback)(((KK, wK) => {
          RK({
            front: KK,
            content: AK("codeEditorPanels:joinedForCode", {
              panel: AK(Mw[KK]),
              group: AK(Mw[wK])
            })
          })
        }), [AK]),
        PK = (0, pK.useCallback)(((KK, wK, iK) => {
          rK(zw(Gw.get(), KK, wK)), iK && "join" in wK && cK(KK, wK.join)
        }), [rK, cK]),
        {
          drag: uK,
          press: YK,
          consumeClick: IK
        } = gi(VK, WK, PK),
        LK = (0, pK.useRef)(null);
      LK.current = (KK, wK) => {
        const iK = wK.target;
        QK && iK.closest("[data-panel-drag]") && !iK.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && YK(KK, wK)
      };
      const HK = KK => {
          let wK = vK.get(KK);
          return wK || (wK = document.createElement("div"), wK.className = "CodeEditorPanelHost", wK.addEventListener("pointerdown", (wK => {
            LK.current(KK, wK)
          })), vK.set(KK, wK)), wK
        },
        hK = (KK, wK) => {
          const iK = function(KK, wK, iK, pK) {
            const aK = Fw(KK, iK),
              AK = mw(KK, wK)[aK],
              XK = pK.groups[iK];
            if (!AK.some((KK => 1 === KK.ids.length && KK.ids[0] === iK)) || !XK) return null;
            const VK = ow(aK);
            return (AK.length > 1 ? (VK ? XK.height : XK.width) < 160 : VK ? pK.codeWidth < 280 : pK.code.height < 160) ? Wi(Object.keys(pK.groups).filter((KK => KK !== iK)), XK, pK) : null
          }(wK, WK, KK, qi(HK(KK).closest(".CodeEditorMainArea")));
          return iK ? (cK(KK, iK), zw(wK, KK, {
            join: iK
          })) : wK
        },
        NK = (0, pK.useRef)(null),
        bK = WK.join();
      (0, pK.useLayoutEffect)((() => {
        const KK = NK.current;
        NK.current = WK;
        const wK = WK.filter((wK => KK && !KK.includes(wK)));
        if (XK || 0 === wK.length) return;
        const iK = Gw.get(),
          pK = wK.reduce(Sw, iK),
          aK = 1 === wK.length ? hK(wK[0], pK) : pK;
        Tw(aK, iK) || rK(aK)
      }), [bK, XK]);
      const CK = Object.fromEntries(WK.map((KK => [KK, UK(KK).close]))),
        DK = mw(VK, WK),
        JK = KK => Zw(VK, KK.ids[0]).ids[0],
        MK = function(KK) {
          const wK = wK => KK[wK].flatMap((KK => KK.ids)),
            iK = KK => {
              const iK = wK(KK);
              return iK.length > 0 ? lw.find((KK => {
                let [wK] = KK;
                return iK.includes(wK)
              }))[1] : "0px"
            },
            pK = wK("left").some((KK => "chat" !== KK));
          return {
            left: iK("left"),
            right: pK ? `min(${iK("right")}, calc(70% - ${iK("left")}))` : iK("right"),
            top: Bw(wK("top")),
            bottom: Bw(wK("bottom"))
          }
        }(DK),
        OK = KK => DK[KK].length > 0 && (0, dK.jsx)(wi, {
          dock: KK,
          groups: DK[KK],
          groupKey: JK,
          size: MK[KK],
          hostFor: HK,
          closers: CK,
          worldExpanded: iK,
          movable: QK,
          onPress: YK,
          consumeClick: IK,
          activate: Ew,
          hint: tK
        });
      return (0, dK.jsxs)(dK.Fragment, {
        children: [OK("left"), (0, dK.jsxs)("div", {
          className: qK()("CodeEditorCentre", {
            HoldsWorld: [...DK.top, ...DK.bottom].some((KK => KK.ids.includes("worldView")))
          }),
          children: [OK("top"), (0, dK.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: aK
          }), OK("bottom")]
        }), OK("right"), uK && (0, dK.jsx)(ji, {
          drag: uK
        }), WK.map((KK => (0, bw.createPortal)(UK(KK).content, HK(KK), KK)))]
      })
    }

    function Ni(KK) {
      let {
        label: wK,
        hint: iK
      } = KK;
      return (0, dK.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, dK.jsx)("span", {
          children: wK
        }), (0, dK.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: iK
        })]
      })
    }

    function bi(KK) {
      let {
        label: wK,
        hint: iK,
        checked: pK,
        onChange: aK
      } = KK;
      return (0, dK.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, dK.jsx)(Ni, {
          label: wK,
          hint: iK
        }), (0, dK.jsx)(Iw.d, {
          checked: pK,
          onChange: KK => {
            aK(KK.target.checked)
          }
        })]
      })
    }

    function Ci(KK) {
      let {
        setting: wK,
        label: iK,
        hint: pK
      } = KK;
      const [aK, AK] = (0, hw.w)(wK);
      return (0, dK.jsx)(bi, {
        label: iK,
        hint: pK,
        checked: aK,
        onChange: AK
      })
    }

    function Di() {
      const {
        t: KK
      } = (0, gK.C)(), wK = (0, gw.e)(), iK = (0, gw.g)();
      return wK ? (0, dK.jsx)(dK.Fragment, {
        children: ["logs", "errors"].map((pK => {
          var aK;
          const AK = Yw.s[pK],
            XK = wK.state.rules.find((KK => KK.key === AK));
          return XK ? (0, dK.jsx)(bi, {
            label: KK("logs" === pK ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: KK("codeEditorConsole:inChatHint"),
            checked: null !== (aK = iK.get(AK)) && void 0 !== aK ? aK : !0 === XK.value,
            onChange: KK => {
              iK.hold(AK, KK, wK.send({
                type: "setRule",
                key: AK,
                value: KK
              }, `rule:${AK}`))
            }
          }, AK) : null
        }))
      }) : null
    }

    function Ji() {
      const {
        t: KK
      } = (0, gK.C)(), {
        reset: wK
      } = Ii();
      return wK ? (0, dK.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, dK.jsx)(Ni, {
          label: KK("codeEditorPanels:panelLayout"),
          hint: KK("codeEditorPanels:panelLayoutHint")
        }), (0, dK.jsx)(RK.h, {
          className: "CodeEditorButton",
          onClick: wK,
          children: KK("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Mi(KK) {
      let {
        engine: wK,
        onSetEngine: iK,
        aiHints: pK,
        isWorldCode: aK,
        variation: AK
      } = KK;
      const {
        t: XK
      } = (0, gK.C)(), [VK] = (0, hw.w)(hw.h), {
        answer: rK,
        hasPlayer: QK
      } = (0, Hw.i)(Lw.m);
      return (0, dK.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, dK.jsx)(Kw.d, {
          children: XK("codeEditor:moreOptions")
        }), wK && (0, dK.jsx)(bi, {
          label: XK("codeEditorEngine:toggle"),
          hint: XK("codeEditorEngine:toggleHint"),
          checked: "ses" === wK,
          onChange: KK => {
            iK(KK ? "ses" : "quickjs")
          }
        }), pK && (0, dK.jsx)(bi, {
          label: XK("codeEditorAiHints:toggle"),
          hint: XK("codeEditorAiHints:toggleHint"),
          checked: pK.shown,
          onChange: pK.setShown
        }), pK && QK && (0, dK.jsx)(bi, {
          label: XK("aiHelperSafetyCheck:toggle"),
          hint: XK("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === rK,
          onChange: Nw.e
        }), pK && hw.h.canChange && (0, dK.jsx)(bi, {
          label: XK("codeEditorAiKeySafetyCheck:toggle"),
          hint: XK("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: VK,
          onChange: Nw.b
        }), (0, dK.jsx)(Ci, {
          setting: hw.m,
          label: XK("codeEditorConsole:errorNotes"),
          hint: XK("codeEditorConsole:errorNotesHint")
        }), (0, dK.jsx)(Ci, {
          setting: hw.q,
          label: XK("codeEditorConsole:logNotes"),
          hint: XK("codeEditorConsole:logNotesHint")
        }), aK && (0, dK.jsx)(Ci, {
          setting: hw.u,
          label: XK("codeEditorWhatRan:toggle"),
          hint: XK("codeEditorWhatRan:toggleHint")
        }), (0, dK.jsx)(Di, {}), (0, dK.jsx)(Ji, {}), AK && (0, dK.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, dK.jsx)(qw.h, {
            label: "codeEditor:variationLabel",
            children: (0, dK.jsx)(Uw.d, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: AK.name,
              onValueChange: AK.setName,
              onEnter: AK.reload
            })
          }), (0, dK.jsx)(RK.C, {
            className: "CodeEditorButton",
            onClick: AK.reload,
            children: XK("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var Oi = iK(1862),
      di = iK(39565),
      fi = iK(39573);

    function ei(KK) {
      let {
        close: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), pK = [{
        name: iK("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: iK("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: iK("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, dK.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, dK.jsx)(Kw.d, {
          children: iK("codeEditor:tutorialsTitle")
        }), (0, dK.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: pK.map((KK => (0, dK.jsx)(RK.f, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              wK(), (0, fi.P)(KK.tutorial)
            },
            children: KK.name
          }, KK.tutorial)))
        })]
      })
    }
    var oi = iK(36);

    function Fi() {
      const {
        t: KK
      } = (0, gK.C)();
      return (0, dK.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, dK.jsx)("p", {
          children: KK("winterGameJam:enter")
        }), (0, dK.jsx)("p", {
          children: KK("winterGameJam:prize")
        })]
      })
    }
    const Zi = "winterGameJamPopupShown",
      xi = ["welcome", "docsOverview", "aiHelperOverview"];

    function yi(KK) {
      let {
        onExport: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), aK = (0, pK.useRef)(null), AK = (0, pK.useRef)(wK);
      AK.current = wK;
      const XK = () => {
        oi.f.setItem(Zi, !0), aK.current = function(KK) {
          let {
            onPublish: wK
          } = KK;
          return MK.NotificationProvider.showCustomPopup({
            body: KK => (0, dK.jsx)(JK.j, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, dK.jsx)(Fi, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  KK(), wK()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: zK.b
          })
        }({
          onPublish: () => {
            AK.current("Holiday")
          }
        })
      };
      return (0, pK.useEffect)((() => {
        const KK = () => {
          !0 === oi.f.getItem(Zi) || xi.some((KK => null !== (0, fi.r)(KK))) || MK.NotificationProvider.hasPopup() || XK()
        };
        let wK = setTimeout(KK, 0);
        const iK = () => {
            clearTimeout(wK), wK = setTimeout(KK, 0)
          },
          pK = (0, fi.Q)(iK),
          AK = MK.NotificationProvider.subscribePopupChanges(iK);
        return () => {
          var KK;
          clearTimeout(wK), pK(), AK(), null === (KK = aK.current) || void 0 === KK || KK.tearDownNotification()
        }
      }), []), (0, dK.jsxs)(RK.f, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: iK("winterGameJam:button"),
        onClick: XK,
        children: [(0, dK.jsx)(DK.b, {
          name: "snowflake"
        }), (0, dK.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: iK("winterGameJam:button")
        })]
      })
    }
    var zi = iK(732),
      Si = iK(2713),
      mi = iK(42758),
      Ti = iK(3886);
    const Gi = (0, pK.forwardRef)((function(KK, wK) {
      let {
        value: iK,
        onChange: pK,
        onSubmit: aK,
        placeholder: AK,
        maxLength: XK,
        rows: VK = 2,
        allowNewLines: rK = !1,
        onKeyDown: QK,
        before: WK
      } = KK;
      const {
        t: UK
      } = (0, gK.C)(), vK = "" !== iK.trim(), sK = () => {
        vK && aK()
      };
      return (0, dK.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [WK, (0, dK.jsx)("textarea", {
          ref: wK,
          className: "PanelPromptInput",
          value: iK,
          maxLength: XK,
          rows: VK,
          placeholder: AK,
          spellCheck: !1,
          autoComplete: "off",
          onChange: KK => {
            pK(rK ? KK.target.value : KK.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: KK => {
            KK.nativeEvent.isComposing || 229 === KK.nativeEvent.keyCode ? KK.stopPropagation() : "Escape" !== KK.key && (KK.stopPropagation(), null === QK || void 0 === QK || QK(KK), KK.defaultPrevented || "Enter" !== KK.key || rK && KK.shiftKey || (KK.preventDefault(), sK()))
          }
        }), (0, dK.jsx)(RK.f, {
          className: "PanelPromptSend",
          disabled: !vK,
          onClick: sK,
          ariaLabel: UK("codeEditorPanels:send"),
          children: (0, dK.jsx)(DK.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function Ei(KK) {
      let {
        inputRef: wK
      } = KK;
      const {
        t: iK
      } = (0, gK.C)(), {
        messages: aK,
        reportedPlayers: AK,
        channel: XK
      } = (0, Ti.l)(), [VK, rK] = (0, pK.useState)(""), QK = (0, pK.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, dK.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, dK.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, dK.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: iK("codeEditorChat:title")
          })
        }), 0 === aK.length ? (0, dK.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: iK("codeEditorChat:empty")
        }) : (0, dK.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, dK.jsx)(mi.d, {
            messages: aK,
            reportedPlayers: AK
          })
        }), (0, dK.jsx)(Gi, {
          ref: wK,
          value: VK,
          onChange: rK,
          onSubmit: () => {
            (0, Ti.k)(VK), rK(""), QK.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: CK.tc,
          rows: 1,
          placeholder: XK ? iK("touchOnly" === (0, zi.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: XK.channelName
          }) : iK("codeEditorChat:placeholder"),
          before: XK && (0, dK.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: XK.elementBgColor
            },
            onClick: () => {
              Ti.d.selectNextChannel(), wK.current.focus()
            },
            children: (0, dK.jsx)(Si.b, {
              text: XK.elementContent
            })
          }),
          onKeyDown: KK => {
            const wK = VK === QK.current.text;
            if ("ArrowUp" !== KK.key && "ArrowDown" !== KK.key || !wK && "" !== VK) "Tab" === KK.key && !KK.shiftKey && XK && (KK.preventDefault(), Ti.d.selectNextChannel());
            else {
              KK.preventDefault();
              const iK = wK ? QK.current.stepsBack : 0;
              QK.current = (0, Ti.i)(iK + ("ArrowUp" === KK.key ? 1 : -1)), rK(QK.current.text)
            }
          }
        })]
      })
    }
    var ki = iK(26),
      li = iK(2720),
      ni = iK(1616);
    class Bi {
      constructor(KK, wK, iK) {
        this.measure = KK, this.apply = wK, this.now = iK, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var KK, wK;
        return null !== (KK = null === (wK = this.last) || void 0 === wK ? void 0 : wK.rect) && void 0 !== KK ? KK : null
      }
      sync() {
        const KK = function(KK) {
          const wK = Math.round(KK.left),
            iK = Math.round(KK.top);
          return {
            left: wK,
            top: iK,
            width: Math.round(KK.right) - wK,
            height: Math.round(KK.bottom) - iK
          }
        }(this.measure());
        if (KK.width <= 0 || KK.height <= 0) return;
        const wK = this.now(),
          iK = this.last;
        let pK = {
          width: KK.width,
          height: KK.height
        };
        null === iK || KK.width === iK.rect.width && KK.height === iK.rect.height || (this.resizing = wK - this.resizedAt < 100, this.resizedAt = wK);
        const aK = null !== iK && this.resizing && wK - this.resizedAt < 100 && (KK.width !== iK.bufferSize.width || KK.height !== iK.bufferSize.height);
        aK && (this.stretchedAt ??= wK), aK && wK - this.stretchedAt < 250 ? pK = iK.bufferSize : this.stretchedAt = null;
        const AK = {
          rect: KK,
          bufferSize: pK
        };
        var XK, VK;
        null !== iK && (VK = AK, (XK = iK).rect.left === VK.rect.left && XK.rect.top === VK.rect.top && XK.rect.width === VK.rect.width && XK.rect.height === VK.rect.height && XK.bufferSize.width === VK.bufferSize.width && XK.bufferSize.height === VK.bufferSize.height) || (this.last = AK, this.apply(AK))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function Kp(KK) {
      const {
        style: wK
      } = document.documentElement;
      for (const [iK, pK] of [
          ["--worldViewLeft", null === KK || void 0 === KK ? void 0 : KK.left],
          ["--worldViewTop", null === KK || void 0 === KK ? void 0 : KK.top],
          ["--worldViewWidth", null === KK || void 0 === KK ? void 0 : KK.width],
          ["--worldViewHeight", null === KK || void 0 === KK ? void 0 : KK.height]
        ]) void 0 === pK ? wK.removeProperty(iK) : wK.setProperty(iK, `${pK}px`)
    }
    var wp = iK(1610);

    function ip(KK) {
      return (0, wp.q)().some((wK => wK !== KK))
    }

    function pp(KK, wK) {
      return KK.map((KK => wK ? String(KK) : KK.toFixed(1))).join(", ")
    }

    function ap(KK) {
      let {
        freeCamera: wK,
        picking: iK,
        hovered: aK
      } = KK;
      const {
        t: AK
      } = (0, gK.C)(), XK = (0, pK.useRef)(null), rK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => {
        const KK = (KK, wK) => {
            KK.textContent !== wK && (KK.textContent = wK)
          },
          iK = () => {
            const iK = wK ? VK.gameBridge.lookup("freeCameraPos", null) : null;
            KK(XK.current, pp(null !== iK && void 0 !== iK ? iK : VK.gameBridge.lookup("localPos", null), !1));
            const pK = VK.gameBridge.lookup("targetedBlockPos", null);
            KK(rK.current, pK ? pp(pK, !0) : "-")
          };
        return iK(), (0, ni.lb)(iK)
      }), [wK]), (0, dK.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, dK.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: AK(wK ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, dK.jsx)("span", {
          ref: XK
        }), (0, dK.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: AK("codeEditorWorld:lookingAt")
        }), (0, dK.jsx)("span", {
          ref: rK,
          hidden: iK
        }), iK && (0, dK.jsxs)(dK.Fragment, {
          children: [(0, dK.jsx)("span", {
            children: aK ? pp(aK.pos, !0) : "-"
          }), aK && (0, dK.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: aK.name
          })]
        })]
      })
    }
    var Ap = iK(43034),
      Xp = iK(1998);

    function Vp(KK) {
      const wK = KK.currentTarget.getBoundingClientRect();
      return {
        x: (KK.clientX - wK.left) / wK.width,
        y: (KK.clientY - wK.top) / wK.height
      }
    }

    function rp(KK) {
      const [wK, iK] = (0, pK.useState)(!1), [aK, AK] = (0, pK.useState)(null), XK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => {
        if (!wK) return;
        let KK = null,
          iK = null,
          pK = 1 / 0;
        const aK = (0, ni.fb)((wK => {
          pK += wK;
          const aK = XK.current;
          if (aK === iK && pK < 100) return;
          iK = aK, pK = 0;
          const rK = aK && VK.gameBridge.lookup("blockAtViewPoint", aK);
          var QK, WK;
          (QK = rK) === (WK = KK) || null !== QK && null !== WK && QK.name === WK.name && (0, Ap.h)(QK.pos, WK.pos) && (0, Ap.h)(QK.normal, WK.normal) || (KK = rK, AK(rK), VK.gameBridge.send("setBlockHighlight", rK))
        }));
        return () => {
          aK(), null !== KK && VK.gameBridge.send("setBlockHighlight", null), AK(null)
        }
      }), [wK]);
      const rK = (0, pK.useCallback)((() => {
        iK(!1)
      }), []);
      ui(wK, rK);
      const QK = pK => {
          if (!wK) return;
          const aK = VK.gameBridge.lookup("blockAtViewPoint", Vp(pK));
          null !== aK && (iK(!1), KK(aK.pos))
        },
        WK = wK ? (0, Xp.g)(QK, "pointerup") : null,
        UK = {
          onPointerDown: KK => {
            null === WK || void 0 === WK || WK.onPointerDown(KK)
          },
          onPointerMove: KK => {
            XK.current = Vp(KK)
          },
          onPointerLeave: () => {
            XK.current = null
          },
          onPointerUp: null === WK || void 0 === WK ? void 0 : WK.onPointerUp,
          onClick: KK => {
            "pointerType" in KK.nativeEvent && "touch" === KK.nativeEvent.pointerType || QK(KK)
          }
        };
      return {
        picking: wK,
        setPicking: iK,
        hovered: aK,
        slotHandlers: UK
      }
    }

    function Qp(KK) {
      VK.gameBridge.send("setFreeCameraMovesFly", KK)
    }

    function Wp(KK) {
      let {
        shown: wK,
        inView: iK,
        setShown: aK,
        canInsertCode: VK,
        unlock: rK
      } = KK;
      const {
        t: QK
      } = (0, gK.C)(), {
        isTouchScreen: UK
      } = (0, ki.t)(["isTouchScreen"]), vK = (0, pK.useRef)(null), sK = (0, pK.useCallback)((() => {
        var KK;
        null === (KK = vK.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === KK || KK.focus()
      }), []), {
        control: jK,
        take: cK,
        release: PK,
        blocked: uK
      } = function(KK, wK) {
        const [iK, aK] = (0, pK.useState)("none"), AK = (0, pK.useRef)("none"), [VK, rK] = (0, pK.useState)(!1), QK = KK => {
          AK.current = KK, aK(KK)
        }, WK = (0, pK.useCallback)((() => {
          const iK = AK.current;
          "none" !== iK && (QK("none"), (0, wp.w)(wK.request), "mouse" === iK && KK())
        }), [KK, wK]), UK = (0, pK.useCallback)((KK => {
          ip(wK.request) ? rK(!0) : (QK("mouse" === KK && "touchOnly" !== (0, zi.b)() ? "mouse" : "touch"), (0, wp.s)(wK.request))
        }), [wK]);
        return (0, XK.f)("pointerLockUpdate", (KK => {
          KK && "touch" === AK.current && "touchOnly" !== (0, zi.b)() ? QK("mouse") : KK || "mouse" !== AK.current || WK()
        })), (0, pK.useEffect)((() => {
          if (!VK) return;
          const KK = () => {
            ip(wK.request) || rK(!1)
          };
          return KK(), (0, wp.n)(KK)
        }), [VK, wK]), ui("none" !== iK, WK), (0, pK.useEffect)((() => {
          if ("none" === iK) return;
          const KK = KK => {
            (0, Pi.f)(KK.target) && WK()
          };
          return document.addEventListener("focusin", KK), () => {
            document.removeEventListener("focusin", KK)
          }
        }), [iK, WK]), (0, pK.useEffect)((() => (document.addEventListener("pointerlockerror", WK), () => {
          document.removeEventListener("pointerlockerror", WK)
        })), [WK]), (0, pK.useEffect)((() => () => {
          "none" !== AK.current && wK.wanted() && (0, wp.w)(wK.request)
        }), [wK]), {
          control: iK,
          take: UK,
          release: WK,
          blocked: VK
        }
      }(sK, rK), YK = (0, Cw.l)(Dw.i);
      (0, pK.useEffect)((() => {
        "touch" !== jK || "shown" !== wK || YK ? "none" === jK && "expanded" === wK && aK("shown") : aK("expanded")
      }), [jK, YK]),
      function(KK, wK, iK) {
        const aK = (0, pK.useRef)(wK);
        aK.current = wK;
        const AK = (0, pK.useRef)(null);
        (0, pK.useLayoutEffect)((() => {
          if (!iK) return;
          const wK = new Bi((() => KK.current.getBoundingClientRect()), (KK => {
            var wK;
            "none" !== aK.current && Kp(null !== (wK = null === KK || void 0 === KK ? void 0 : KK.rect) && void 0 !== wK ? wK : null), (0, ni.sb)().setGameView(KK)
          }), (() => performance.now()));
          AK.current = wK, wK.sync();
          const pK = (0, ni.eb)((() => {
            wK.sync()
          }));
          return () => {
            pK(), ki.e.set({
              worldPanelHud: null
            }), wK.stop(), AK.current = null
          }
        }), [KK, iK]), (0, pK.useLayoutEffect)((() => {
          const KK = AK.current;
          KK && (KK.sync(), Kp("none" === wK ? null : KK.rect), ki.e.set({
            worldPanelHud: wK
          }))
        }), [wK, iK])
      }(vK, "touch" === jK ? "touchControls" : "none", iK), (0, pK.useEffect)((() => {
        iK || PK()
      }), [iK, PK]);
      const {
        picking: IK,
        setPicking: LK,
        hovered: HK,
        slotHandlers: {
          onPointerDown: hK,
          ...NK
        }
      } = rp((KK => {
        AK.m.OU("CodeEditorInsertText", {
          text: `[${KK.join(", ")}]`,
          focus: !UK
        }), (0, Dw.i)() && aK("hidden")
      })), bK = function() {
        const {
          allowed: KK,
          movesFly: wK
        } = (0, WK.k)("freeCamera"), iK = (0, pK.useRef)(wK), aK = (0, pK.useRef)(wK);
        return aK.current !== wK && (aK.current = wK, iK.current = wK), (0, pK.useEffect)((() => () => {
          iK.current && Qp(!1)
        }), []), {
          allowed: KK,
          on: wK,
          toggle: () => {
            iK.current = !wK, Qp(!wK)
          }
        }
      }(), CK = (0, tK.h)("hideCoordinates"), JK = (0, WK.k)("localPlayerAlive"), MK = !JK || uK;
      (0, pK.useEffect)((() => {
        JK || PK()
      }), [JK, PK]), (0, pK.useEffect)((() => {
        !MK && VK && iK || LK(!1)
      }), [MK, VK, iK, LK]);
      const OK = bK.on ? RK.k : RK.f,
        fK = IK ? RK.k : RK.f;
      return (0, dK.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, dK.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, dK.jsx)("span", {
            className: "WorldPanelTitle",
            children: QK("codeEditorWorld:title")
          }), "touch" === jK && !YK && (0, dK.jsx)(RK.f, {
            className: "WorldPanelButton",
            onClick: PK,
            children: QK("codeEditorWorld:backToCode")
          }), !MK && bK.allowed && !UK && (0, dK.jsx)(Oi.d, {
            tooltipInner: QK("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, dK.jsx)(OK, {
              className: "WorldPanelButton",
              ariaPressed: bK.on,
              ariaLabel: QK("codeEditorWorld:freeCamera"),
              onClick: bK.toggle,
              children: (0, dK.jsx)(DK.b, {
                name: "video"
              })
            })
          }), !MK && VK && (0, dK.jsx)(Oi.d, {
            tooltipInner: QK("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, dK.jsxs)(fK, {
              className: "WorldPanelButton",
              ariaPressed: IK,
              onClick: () => {
                PK(), LK(!IK)
              },
              children: [(0, dK.jsx)(DK.b, {
                name: "crosshairs"
              }), QK("codeEditorWorld:pick")]
            })
          })]
        }), !CK && (0, dK.jsx)(ap, {
          freeCamera: bK.on,
          picking: IK,
          hovered: HK
        }), (0, dK.jsxs)("div", {
          ref: vK,
          className: qK()("WorldPanelSlot", {
            TouchControl: "touch" === jK,
            Picking: IK
          }),
          onPointerDown: KK => {
            0 !== KK.button || MK || IK || cK(KK.pointerType), hK(KK)
          },
          ...NK,
          children: [!MK && !IK && (0, dK.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !MK && "touch" !== jK && (0, dK.jsxs)("div", {
            className: "WorldPanelHint",
            children: [IK && QK(UK ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !IK && "none" === jK && !bK.on && QK(UK ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !IK && "none" === jK && bK.on && QK("codeEditorWorld:clickToFly"), "mouse" === jK && (0, dK.jsxs)(dK.Fragment, {
              children: [(0, dK.jsx)(li.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), QK("codeEditorWorld:backToCode")]
            })]
          }), MK && (0, dK.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, dK.jsx)("span", {
              children: QK(JK ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, dK.jsx)(RK.f, {
              onClick: ci.g,
              children: QK("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Up = iK(5819),
      vp = iK(5614),
      sp = iK(43036),
      jp = iK(43042);

    function tp(KK) {
      return "notStarted" === KK.verdict || "failed" === KK.verdict || "notRun" === KK.verdict
    }

    function Rp(KK, wK) {
      return "pending" === wK.verdict ? KK("codeEditorConsole:blockRunPending", {
        n: wK.id
      }) : "failed" === wK.verdict ? KK("codeEditorConsole:blockRunFailed", {
        n: wK.id
      }) : "notRun" === wK.verdict ? void 0 === wK.reason ? KK("codeEditorConsole:blockRunNotRun", {
        n: wK.id
      }) : KK("codeEditorConsole:blockRunNotRunBecause", {
        n: wK.id,
        reason: wK.reason
      }) : KK("codeEditorConsole:blockRunRan", {
        n: wK.id
      })
    }

    function cp(KK, wK) {
      return "pending" === wK.verdict ? KK("codeEditorConsole:runPending", {
        n: wK.id
      }) : tp(wK) ? KK("failed" === wK.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: wK.id
      }) : "unchanged" === wK.verdict ? KK("codeEditorConsole:runUnchanged", {
        n: wK.id
      }) : wK.callbacks.length > 0 ? KK("codeEditorConsole:runRunning", {
        n: wK.id,
        callbacks: wK.callbacks.join(", ")
      }) : KK("codeEditorConsole:runRunningNoCallbacks", {
        n: wK.id
      })
    }
    const Pp = (0, pK.memo)((function(KK) {
      let {
        entry: wK,
        goToLine: iK
      } = KK;
      const {
        t: aK
      } = (0, gK.C)(), [AK, XK] = (0, pK.useState)(!1), VK = (0, Yw.o)(wK.kind), {
        location: rK
      } = wK;
      return (0, dK.jsxs)("div", {
        className: qK()("ConsoleRow", {
          ConsoleRowError: VK,
          ConsoleRowNotice: "notice" === wK.kind,
          ConsoleRowResult: "result" === wK.kind
        }),
        children: [(0, dK.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== wK.callback && (0, dK.jsx)("span", {
            className: "ConsoleRowCallback",
            children: wK.callback
          }), (0, dK.jsx)("span", {
            className: "ConsoleRowText",
            children: VK ? (0, sp.e)(wK.text, void 0, void 0 === wK.callback).text : wK.text
          }), wK.count > 1 && (0, dK.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": aK("codeEditorConsole:repeats", {
              count: wK.count
            }),
            children: ["\xd7", wK.count]
          }), rK && (0, dK.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": wK.codeBlock ? aK("codeEditorConsole:goToBlockLine", {
              line: rK.line
            }) : aK("codeEditorConsole:goToLine", {
              path: rK.path,
              line: rK.line
            }),
            onClick: () => {
              iK(rK)
            },
            children: wK.codeBlock ? aK("codeEditorConsole:blockLine", {
              line: rK.line
            }) : `${rK.path}:${rK.line}`
          }), VK && (0, dK.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": AK,
            onClick: () => {
              XK(!AK)
            },
            children: aK(AK ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), AK && (0, dK.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: wK.text
        })]
      })
    }));

    function Yp(KK) {
      var wK;
      let {
        state: iK,
        filter: aK,
        codeBlock: AK,
        goToLine: XK
      } = KK;
      const {
        t: VK
      } = (0, gK.C)(), rK = (0, pK.useRef)(null), QK = (0, pK.useRef)(!0), WK = (0, pK.useRef)(0);
      (0, pK.useLayoutEffect)((() => {
        const KK = rK.current;
        QK.current && (KK.scrollTop = KK.scrollHeight)
      }), [iK.entries, iK.runs, aK]), (0, pK.useEffect)((() => {
        const KK = rK.current,
          wK = new ResizeObserver((() => {
            QK.current && (KK.scrollTop = KK.scrollHeight)
          }));
        return wK.observe(KK), () => {
          wK.disconnect()
        }
      }), []);
      const UK = new Map;
      for (const pK of iK.entries) {
        if (!(0, jp.d)(pK, aK)) continue;
        const KK = UK.get(pK.runId);
        KK ? KK.push(pK) : UK.set(pK.runId, [pK])
      }
      const vK = KK => (0, dK.jsx)(Pp, {
        entry: KK,
        goToLine: XK
      }, KK.id);
      return (0, dK.jsx)("div", {
        className: "ConsoleListView",
        children: (0, dK.jsxs)("div", {
          ref: rK,
          className: "ConsoleList",
          onScroll: KK => {
            const wK = KK.currentTarget,
              iK = wK.scrollTop < WK.current;
            WK.current = wK.scrollTop, QK.current = wK.scrollHeight - wK.scrollTop - wK.clientHeight < 8 || QK.current && !iK
          },
          children: [(null !== (wK = UK.get(0)) && void 0 !== wK ? wK : []).map(vK), iK.runs.map((KK => {
            var wK;
            return (0, dK.jsxs)(pK.Fragment, {
              children: [(0, dK.jsx)("div", {
                className: qK()("ConsoleRunDivider", {
                  ConsoleRunFailed: tp(KK)
                }),
                children: AK ? Rp(VK, KK) : cp(VK, KK)
              }), (null !== (wK = UK.get(KK.id)) && void 0 !== wK ? wK : []).map(vK)]
            }, KK.id)
          }))]
        })
      })
    }

    function qp(KK) {
      let {
        store: wK,
        codeBlock: iK,
        run: aK,
        goToLine: AK
      } = KK;
      const {
        t: XK
      } = (0, gK.C)(), VK = (0, vp.d)(wK), [rK, QK] = (0, pK.useState)("all"), WK = 0 === VK.entries.length && 0 === VK.runs.length;
      return (0, dK.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, dK.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, dK.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: XK("codeEditorConsole:title")
          }), aK && (0, dK.jsx)(Oi.d, {
            tooltipInner: XK(iK ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, dK.jsxs)(RK.k, {
              className: "CodeEditorConsoleButton",
              onClick: aK,
              children: [(0, dK.jsx)(DK.b, {
                name: "play"
              }), XK("codeEditorConsole:run")]
            })
          }), (0, dK.jsx)(Oi.d, {
            tooltipInner: XK("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, dK.jsx)(RK.f, {
              className: "CodeEditorConsoleButton",
              ariaLabel: XK("codeEditorConsole:clear"),
              onClick: () => {
                wK.clear()
              },
              children: (0, dK.jsx)(DK.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, dK.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, dK.jsx)(Up.e, {
            options: [{
              value: "all",
              label: XK("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: XK("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: XK("codeEditorConsole:filterLogs")
            }],
            value: rK,
            onChange: QK,
            ariaLabel: XK("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), WK && (0, dK.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: XK(aK ? iK ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !WK && (0, dK.jsx)(Yp, {
          state: VK,
          filter: rK,
          codeBlock: iK,
          goToLine: AK
        })]
      })
    }
    var gp = iK(43045);

    function Ip(KK) {
      let {
        store: wK,
        codeBlock: iK,
        run: aK,
        goToLine: AK
      } = KK;
      const [XK, VK] = (0, hw.w)(hw.l), rK = null !== wK && XK, QK = (0, pK.useCallback)((() => {
        VK(!0), Ew("console")
      }), [VK]), WK = (0, pK.useCallback)((() => {
        VK(!1)
      }), [VK]), UK = (0, pK.useCallback)((() => {
        XK ? WK() : QK()
      }), [XK, WK, QK]);
      (0, pK.useEffect)((() => {
        if (null !== wK) return function(KK, wK, iK) {
          var pK, aK;
          if (!wK) {
            let KK = 0;
            return gp.c.subscribeErrors((wK => {
              let {
                mine: pK,
                runId: aK
              } = wK;
              pK && aK !== KK && !(0, Dw.i)() && (KK = aK, iK())
            }))
          }
          let AK = null !== (pK = null === (aK = KK.getState().runs.at(-1)) || void 0 === aK ? void 0 : aK.id) && void 0 !== pK ? pK : 0;
          return KK.subscribe((() => {
            const wK = KK.getState().runs.at(-1);
            "failed" !== (null === wK || void 0 === wK ? void 0 : wK.verdict) || wK.id === AK || (0, Dw.i)() || (AK = wK.id, iK())
          }))
        }(wK, iK, QK)
      }), [wK, iK, QK]);
      const vK = (0, pK.useCallback)((KK => {
        let {
          path: wK,
          line: iK,
          column: pK
        } = KK;
        AK(wK, iK, void 0 === pK ? void 0 : pK - 1)
      }), [AK]);
      return {
        shown: rK,
        toggle: UK,
        close: WK,
        render: () => wK && (0, dK.jsx)(qp, {
          store: wK,
          codeBlock: iK,
          run: aK,
          goToLine: vK
        })
      }
    }
    var Lp = iK(3928),
      Hp = iK(42725),
      hp = iK(43062),
      Np = iK(43052),
      bp = iK(43059);

    function Cp(KK) {
      return KK.join(",")
    }
    const Dp = {
      entries: [],
      runs: [],
      activity: null
    };
    class Jp {
      constructor() {
        this.state = Dp, this.nextRunId = 1, this.merger = new Np.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = KK => (this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const KK = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((wK => wK === KK || (0, jp.e)(wK)))
          })
        }
      }
      startRun(KK) {
        this.merger.forgetRepeats();
        const wK = {
            id: this.nextRunId++,
            startedAt: KK,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          iK = [...this.state.runs, wK],
          pK = iK.length > 50 ? iK[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === pK ? iK : iK.slice(1),
          entries: null === pK ? this.state.entries : this.state.entries.filter((KK => KK.runId > pK))
        }), wK
      }
      settle(KK, wK) {
        const iK = this.state.runs.find((wK => {
          let {
            id: iK
          } = wK;
          return iK === KK
        }));
        iK && (0, jp.e)(iK) && this.setState({
          ...this.state,
          runs: this.state.runs.map((KK => KK === iK ? {
            ...KK,
            ...wK
          } : KK))
        })
      }
      addLine(KK, wK, iK) {
        var pK, aK, AK;
        const XK = null === (pK = wK.codeBlock) || void 0 === pK ? void 0 : pK.line,
          VK = void 0 === XK ? wK : {
            ...wK,
            location: {
              path: hp.e,
              line: XK
            }
          },
          rK = null !== (aK = null === (AK = this.state.runs.at(-1)) || void 0 === AK ? void 0 : AK.id) && void 0 !== aK ? aK : 0,
          {
            entries: QK,
            runs: WK
          } = this.merger.add(this.state.entries, this.state.runs, VK, KK, rK, iK);
        this.setState({
          ...this.state,
          entries: QK,
          runs: WK
        })
      }
      setState(KK) {
        this.state = KK;
        for (const wK of this.listeners) wK()
      }
    }
    const Mp = new class {
      constructor(KK) {
        this.deps = KK, this.blocks = new Map, this.leaveArmed = !1, KK.source.subscribeChat((KK => {
          this.addLine(KK)
        })), KK.source.subscribeRuns((KK => {
          this.settleRun(KK)
        }))
      }
      forBlock(KK) {
        return this.blockAt(KK)
      }
      startRun(KK) {
        const wK = this.blockAt(KK),
          iK = wK.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          wK.settle(iK.id, {
            verdict: "notRun"
          })
        }), gp.b), iK.id
      }
      blockAt(KK) {
        this.armLeave();
        const wK = Cp(KK);
        let iK = this.blocks.get(wK);
        return iK || (iK = new Jp, this.blocks.set(wK, iK)), iK
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(KK) {
        var wK;
        null === (wK = this.blocks.get(Cp(KK.pos))) || void 0 === wK || wK.settle(KK.runId, {
          verdict: KK.verdict,
          ..."notRun" === KK.verdict && null !== KK.reason ? {
            reason: KK.reason
          } : {}
        })
      }
      addLine(KK) {
        let {
          content: wK,
          worldCodeOutput: iK
        } = KK;
        var pK;
        null !== iK && void 0 !== iK && iK.codeBlock && (null === (pK = this.blocks.get(Cp(iK.codeBlock.pos))) || void 0 === pK || pK.addLine((0, Lp.i)(wK), iK, this.deps.now()))
      }
    }({
      source: new bp.e,
      onNextLeave: Hp.b,
      now: Date.now,
      setTimeout: (KK, wK) => {
        window.setTimeout(KK, wK)
      }
    });

    function Op(KK) {
      let {
        pv: wK,
        setWorld: iK,
        toggleWorld: pK,
        aiShown: aK,
        closeAi: AK
      } = KK;
      const {
        t: XK
      } = (0, gK.C)(), VK = aK ? "ai" : "hidden" !== wK ? "world" : "code", rK = [{
        value: "code",
        label: XK("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: XK("codeEditorWorld:title")
      }];
      aK && rK.push({
        value: "ai",
        label: XK("codeEditorWorld:aiPane")
      });
      return (0, dK.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, dK.jsx)(Up.e, {
          options: rK,
          value: VK,
          onChange: KK => {
            "world" !== KK ? (aK && AK(), iK("hidden")) : "hidden" === wK ? pK() : AK()
          },
          ariaLabel: XK("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var dp = iK(1591),
      fp = iK(3060);

    function ep(KK) {
      let {
        forceOpen: wK,
        children: iK
      } = KK;
      const {
        t: aK
      } = (0, gK.C)(), [AK, XK] = (0, pK.useState)(!1), VK = AK || wK, rK = (0, pK.useRef)(null), QK = (0, pK.useRef)(null), WK = (0, pK.useCallback)((() => {
        XK(!1)
      }), []);
      return (0, fp.c)(rK, WK), ui(AK, WK), (0, dp.m)("popup", QK, WK, VK), (0, dK.jsxs)("div", {
        ref: rK,
        className: "CodeEditorWindowsMenu",
        children: [(0, dK.jsx)(Oi.d, {
          tooltipInner: aK("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: VK,
          children: (0, dK.jsxs)(RK.C, {
            className: "CodeEditorButton",
            ariaExpanded: VK,
            onClick: () => {
              XK(!AK)
            },
            children: [aK("codeEditorPanels:windows"), (0, dK.jsx)(DK.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), VK && (0, dK.jsx)(sK.d, {
          level: 3,
          surface: "raised",
          ref: QK,
          className: "CodeEditorWindowsList",
          children: iK
        })]
      })
    }
    const op = (0, pK.forwardRef)((function(KK, wK) {
      let {
        id: iK,
        shown: pK,
        toggle: aK,
        className: AK
      } = KK;
      const {
        t: XK
      } = (0, gK.C)();
      return (0, dK.jsxs)("label", {
        ref: wK,
        className: qK()("CodeEditorWindowEntry", AK),
        "data-pad-focusable": !0,
        children: [(0, dK.jsx)(DK.b, {
          name: Ow[iK]
        }), (0, dK.jsx)("span", {
          className: "CodeEditorWindowName",
          children: XK(Mw[iK])
        }), (0, dK.jsx)(Iw.d, {
          checked: pK,
          onChange: aK
        })]
      })
    }));
    var Fp = iK(7225),
      Zp = iK(7133),
      xp = iK(1342),
      yp = iK(1353),
      zp = iK(39595),
      Sp = iK(39588);
    const mp = {
        request: wp.b,
        wanted: () => (0, yp.f)(xp.h.stack())
      },
      Tp = {
        request: wp.e,
        wanted: () => null !== xp.h.topDialog()
      };
    var Gp = iK(1948);

    function Ep() {
      return (0, Gp.l)({
        byPlayer: !0
      }), !0
    }

    function kp(KK, wK) {
      const iK = (0, pK.useRef)(wK);
      iK.current = wK, (0, pK.useEffect)((() => {
        if (!KK) return;
        const wK = KK => {
          (0, Pi.f)(KK.target) && !(0, Pi.b)(KK) && (0, PK.y)(KK.code) && (KK.stopPropagation(), KK.preventDefault(), function(KK) {
            const wK = iK => {
              iK.code === KK && ("keyup" === iK.type ? (window.removeEventListener("keydown", wK, !0), window.removeEventListener("keyup", wK, !0)) : iK.repeat && iK.stopPropagation())
            };
            window.addEventListener("keydown", wK, !0), window.addEventListener("keyup", wK, !0)
          }(KK.code), iK.current())
        };
        window.addEventListener("keydown", wK, !0);
        const pK = (0, ci.c)(Ep);
        return () => {
          window.removeEventListener("keydown", wK, !0), pK()
        }
      }), [KK])
    }
    var lp = iK(43067),
      np = iK(2004),
      Bp = iK(4986);
    const Ka = (0, pK.lazy)((() => Promise.all([iK.e(367), iK.e(364), iK.e(366), iK.e(363), iK.e(120), iK.e(365), iK.e(141), iK.e(169), iK.e(362)]).then((() => iK(55265))))),
      wa = (0, pK.lazy)((() => Promise.all([iK.e(115), iK.e(117), iK.e(118), iK.e(116), iK.e(369)]).then((() => iK(55457))))),
      ia = (0, pK.lazy)((() => Promise.all([iK.e(367), iK.e(366), iK.e(120), iK.e(117), iK.e(118), iK.e(116), iK.e(365), iK.e(141), iK.e(129)]).then((() => iK(55460)))));

    function pa(KK) {
      return VK.gameBridge.query("worldCodeAiChunk", KK)
    }

    function aa() {
      return VK.gameBridge.query("worldCodeAiGameState", null)
    }

    function Aa(KK) {
      const {
        gsUrl: wK,
        gameNameWithVariation: iK,
        lobbyName: pK
      } = rw();
      return (0, vK.postJsonWithMetricsCookiesAndJsonResponse)(`${wK}/code/get-lobby-code`, UK.zb["get-lobby-code"].toBuffer({
        gameNameWithVariation: iK,
        lobbyName: pK,
        path: KK
      }), {
        retries: 1
      })
    }

    function Xa(KK) {
      void 0 !== KK && (0, np.reportAnalyticsClick)({
        id: "code_editor.open",
        value: KK
      })
    }
    let Va = !1;
    const ra = [],
      Qa = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      Wa = (0, pK.memo)((function(KK) {
        var wK, iK, YK, OK;
        let {
          show: FK,
          onOpen: xK,
          onClose: yK,
          isLobbyCode: mK
        } = KK;
        const TK = (0, pK.useRef)(""),
          [GK, EK] = (0, pK.useState)(null),
          kK = (0, pK.useRef)(mK),
          [Kw, ww] = (0, pK.useState)({
            message: null,
            type: null
          }),
          [iw, pw] = (0, pK.useState)(""),
          aw = Kw.message ? Kw : {
            message: iw,
            type: "warning"
          },
          [Aw, Vw] = (0, pK.useState)(!0),
          [Ww, Uw] = (0, hw.w)(hw.n),
          [vw, sw] = (0, hw.w)(hw.f),
          [jw, Yw] = (0, pK.useState)(!1),
          [qw, gw] = (0, pK.useState)(!1),
          Iw = (0, pK.useRef)(null),
          Lw = (0, pK.useRef)(!1);
        (0, pK.useEffect)((() => {
          var KK;
          qw && Lw.current && (Lw.current = !1, null === (KK = Iw.current) || void 0 === KK || KK.focus())
        }), [qw]);
        const Hw = (0, Fp.i)(),
          Nw = (0, pK.useRef)(null),
          bw = (0, pK.useRef)(null);
        (0, pK.useEffect)((() => {
          FK && (Nw.current = null)
        }), [FK]);
        const {
          worldPanelHud: Cw
        } = (0, ki.t)(["worldPanelHud"]), Mw = (0, xp.m)(yp.z), Ow = (0, xp.m)(yp.e), dw = (0, xp.m)(yp.g), fw = (0, xp.m)(Bp.r), ew = (0, xp.m)(Bp.o), ow = KK => {
          !FK || "report" === KK && mK || (mK || (Nw.current = KK), ti.current = !0)
        };
        (0, XK.f)("OpenReportMenu", (() => {
          ow("report")
        })), (0, XK.f)("OpenStoreFromCodeEditor", (() => {
          ow("store")
        })), (0, pK.useEffect)((() => {
          const KK = Nw.current;
          null === KK || "report" === KK && ("makeReport" === Mw || "makeDiscordReport" === Mw) || "store" === KK && Ow || (Nw.current = null, dw ? AK.m.OU("EditCodeBlock", {
            pos: GK,
            canChangePos: kK.current
          }) : (0, fi.J)())
        }), [Mw, Ow, dw, GK]);
        const Fw = (0, pK.useRef)(!1);
        (0, pK.useEffect)((() => {
          mK && (fw ? FK ? Fw.current && (Fw.current = !1, bw.current = Ap.current, AK.m.OU("EditLobbyCode", {
            pos: GK
          })) : Fw.current = !0 : Fw.current && (Fw.current = !1, (0, fi.J)()))
        }), [fw, FK, mK, GK]), (0, pK.useEffect)((() => {
          if (FK) return () => {
            bw.current = null
          }
        }), [FK]);
        const [Zw, xw] = function() {
          const [KK, wK] = (0, pK.useState)(Va);
          return (0, XK.f)("CodeEditorAiHelperShown", (KK => {
            wK(KK)
          })), [KK, (0, pK.useCallback)((KK => {
            Va = KK, AK.m.OU("CodeEditorAiHelperShown", KK)
          }), [])]
        }(), [yw, zw] = (0, pK.useState)(null), [Sw, mw] = (0, pK.useState)([]), [Tw, Gw] = (0, pK.useState)(0), [kw, lw] = (0, pK.useState)(0), [nw, Bw] = (0, pK.useState)(""), Ki = (0, pK.useRef)(null), [wi, ii] = (0, pK.useState)(mK ? lp.f : null), ai = mK || null !== GK, Ai = (0, tK.h)("canEditCode"), Xi = (0, tK.h)("canUseDevCreativeItems"), Vi = (0, di.p)("welcome"), ri = (0, di.p)("docsOverview"), Qi = ri ? "docsOverview" : "welcome", Wi = null !== ri && void 0 !== ri ? ri : Vi, Ui = !!Ai && ("docsButton" === Wi || "hideDocsButton" === Wi), vi = (0, di.p)("aiHelperOverview"), si = vi ? "aiHelperOverview" : "welcome", ji = null !== vi && void 0 !== vi ? vi : Vi, ti = (0, pK.useRef)(!1), Ri = (0, pK.useRef)(!1), Pi = (0, pK.useRef)(null), [ui, Yi] = (0, pK.useState)(""), [qi, gi] = (0, pK.useState)(!1), [Ii, Ni] = (0, pK.useState)(null), bi = (0, WK.k)("connectedGame"), Ci = mK && Ai && "classic" === bi.gameNameWithVariation && !(0, IK.B)(bi.lobbyName), [Di, Ji] = (0, pK.useState)(null), [oi, Fi] = (0, pK.useState)({
          [LK.d]: ""
        }), [Zi, xi] = (0, pK.useState)(void 0), zi = `${bi.gameNameWithVariation}/${bi.lobbyName}`;
        (0, pK.useEffect)((() => {
          xi(void 0)
        }), [zi]);
        const [Si, mi] = (0, pK.useState)({
          assets: {},
          revision: 0
        }), Ti = (0, pK.useRef)(Si), Gi = (0, pK.useCallback)((KK => {
          var wK;
          KK.revision < Ti.current.revision || (Ti.current = KK, mi(KK), pw(KK.startupError ? `Schematics could not load: ${KK.startupError}` : ""), null === (wK = Pp.current) || void 0 === wK || wK.onLobbyFilesChanged({
            ...Up.current,
            ...(0, ZK.i)(KK.assets)
          }))
        }), []), [li, ni] = (0, pK.useState)(LK.d), [Bi, Kp] = (0, pK.useState)(null), [wp, ip] = (0, pK.useState)(null), pp = (0, pK.useRef)(!1), ap = (0, pK.useRef)(null), Ap = (0, pK.useRef)(li);
        Ap.current = li;
        const Xp = (0, pK.useRef)(Bi);
        Xp.current = Bi;
        const Vp = Bi ? null : Ii,
          rp = Vp && !Vp.engineLocked ? Vp.worldCodeEngine : null,
          Qp = (0, pK.useRef)(wp);
        Qp.current = wp;
        const Up = (0, pK.useRef)(oi);
        Up.current = oi;
        const vp = (0, pK.useRef)(null),
          sp = (0, pK.useRef)(null),
          [jp, tp] = (0, pK.useState)(!1),
          Rp = (0, nK.m)(),
          cp = (0, pK.useRef)([]),
          Pp = (0, pK.useRef)(null),
          Yp = (0, pK.useRef)(null),
          qp = (0, pK.useRef)(null);

        function Lp(KK) {
          ww(KK), clearTimeout(Pi.current), Pi.current = setTimeout((() => {
            ww({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Hp = (0, pK.useCallback)((function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            pp.current && ap.current && (VK.gameBridge.send("sendCodeCollab", {
              Vp: HK.b.Leave,
              rp: (0, HK.u)(ap.current),
              cQ: !!KK || null
            }), pp.current = !1, ap.current = null), Ji(null)
          }), []),
          Np = (0, pK.useCallback)((KK => {
            const wK = {
              kind: "lobby",
              path: KK
            };
            ap.current = wK, ni(KK), TK.current = "", VK.gameBridge.send("sendCodeCollab", {
              Vp: HK.b.Join,
              rp: (0, HK.u)(wK)
            }), pp.current = !0
          }), []),
          bp = (0, pK.useCallback)((KK => {
            var wK;
            const iK = null === (wK = Yp.current) || void 0 === wK ? void 0 : wK.collabState;
            return iK && "lobby" === iK.docKey.kind && iK.docKey.path === KK && Ap.current === KK ? Promise.resolve({
              doc: iK.doc,
              version: iK.version,
              clientID: iK.clientID,
              docKey: iK.docKey,
              httpConfig: iK.httpConfig
            }) : new Promise(((wK, iK) => {
              const pK = setTimeout((() => {
                  cp.current = cp.current.filter((KK => KK !== aK)), iK(new Error(`Timed out joining ${KK}`))
                }), 15e3),
                aK = iK => {
                  "lobby" === iK.docKey.kind && iK.docKey.path === KK && (clearTimeout(pK), cp.current = cp.current.filter((KK => KK !== aK)), wK(iK))
                };
              cp.current.push(aK), Ap.current !== KK ? (Hp(!0), Np(KK)) : pp.current || Np(KK)
            }))
          }), [Np, Hp]),
          Cp = (0, pK.useCallback)((async function(KK, wK) {
            let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const pK = Date.now();
            let aK = KK in Up.current;
            for (; aK !== wK;) {
              if (Date.now() - pK > iK) throw new Error(`Timed out waiting for lobby path ${KK} present=${wK}`);
              await (0, BK.Q)(50), aK = KK in Up.current
            }
          }), []),
          Dp = (0, pK.useCallback)((KK => {
            const wK = Up.current,
              iK = LK.d in wK && LK.e in wK;
            if (!(0, hK.l)(KK) || iK) {
              if (Ap.current === KK) {
                var pK;
                const aK = iK && (0, hK.l)(KK) ? KK === LK.d ? LK.e : LK.d : null !== (pK = (0, hK.e)(wK)) && void 0 !== pK ? pK : LK.d;
                sp.current = {
                  fromPath: KK,
                  toPath: aK
                }, ni(aK)
              }
              VK.gameBridge.send("sendCodeCollab", {
                Vp: HK.b.DeleteFile,
                rp: (0, HK.u)({
                  kind: "lobby",
                  path: Ap.current
                }),
                uQ: KK
              })
            }
          }), []),
          Jp = (0, pK.useCallback)((KK => {
            bw.current = null, Kp(null), ip(null), !mK || KK === Ap.current && pp.current || (Hp(!0), Np(KK))
          }), [mK, Hp, Np]),
          dp = (0, pK.useCallback)(((KK, wK) => {
            const iK = oK.d[KK],
              pK = iK && wK in iK.files ? wK : "index.ts";
            if (KK !== Xp.current || pK !== Qp.current) {
              var aK;
              if (KK !== Xp.current) null === (aK = Pp.current) || void 0 === aK || aK.stopContinuousSync(), Hp(!0);
              Kp(KK), ip(pK)
            }
          }), [Hp]),
          fp = (0, pK.useCallback)((KK => {
            var wK;
            const iK = Ap.current,
              pK = Up.current[iK],
              aK = pp.current && !Xp.current && iK in KK && void 0 !== pK ? {
                ...KK,
                [iK]: pK
              } : KK;
            Fi(aK);
            const AK = vp.current;
            if (AK && AK in KK) vp.current = null, AK !== Ap.current && Jp(AK);
            else if (!(Ap.current in KK) && pp.current && !Xp.current) {
              var XK;
              Jp(null !== (XK = (0, hK.e)(KK)) && void 0 !== XK ? XK : LK.d)
            }
            null === (wK = Pp.current) || void 0 === wK || wK.onLobbyFilesChanged({
              ...aK,
              ...(0, ZK.i)(Ti.current.assets)
            })
          }), [Jp]),
          Gp = (0, pK.useCallback)((() => Aa(Ap.current).then((async KK => {
            if (!pp.current || !KK.files) return null;
            fp(KK.files);
            const wK = await Qw({
              action: "state"
            });
            return Gi(wK), {
              ...KK.files,
              ...(0, ZK.i)(wK.assets)
            }
          })).catch((KK => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", KK), Lp({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [fp, Gi]),
          np = () => {
            yK()
          },
          Wa = FK && ew;
        kp(Wa, np), (0, pK.useEffect)((() => {
          if (pw(""), !FK || !mK) return;
          let KK = !1;
          return Ti.current = {
            assets: {},
            revision: 0
          }, mi(Ti.current), Qw({
            action: "state"
          }).then((wK => {
            KK || Gi(wK)
          })).catch((wK => {
            console.error("Could not load project schematics", wK), KK || pw("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            KK = !0
          }
        }), [FK, mK, Gi]);
        const Ua = (0, pK.useCallback)((function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ap.current && ("lobby" === ap.current.kind && gp.c.startRun(), VK.gameBridge.send("sendCodeCollab", {
              Vp: HK.b.Submit,
              rp: (0, HK.u)(ap.current),
              ...KK ? {
                vp: "keepOpen"
              } : {}
            }))
          }), []),
          va = function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Vi && ((0, fi.h)("exportButton"), ti.current = !0), (0, rK.j)(KK), Ri.current = !0, np()
          },
          sa = (0, pK.useCallback)((() => {
            if (!ap.current || "lobby" !== ap.current.kind) return;
            const KK = ui.trim();
            (0, NK.z)(KK) ? (VK.gameBridge.send("sendCodeCollab", {
              Vp: HK.b.ReloadAsVariation,
              rp: (0, HK.u)(ap.current),
              vp: KK
            }), gi(!1)) : Lp({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [ui]),
          ja = (0, pK.useCallback)((KK => {
            VK.gameBridge.send("sendCodeCollab", {
              Vp: HK.b.SetEngine,
              rp: (0, HK.u)({
                kind: "lobby",
                path: Ap.current
              }),
              vp: KK
            })
          }), []),
          ta = (0, pK.useCallback)((KK => {
            if (!Xp.current && Ai && (kK.current || mK)) {
              if (mK) {
                var wK;
                const iK = (0, hK.t)(Up.current, Ap.current),
                  pK = (0, bK.o)(KK, iK);
                return TK.current = pK, Fi((KK => ({
                  ...KK,
                  [Ap.current]: pK
                }))), void(null === (wK = Pp.current) || void 0 === wK || wK.onDocTextChanged(Ap.current, pK))
              }
              TK.current = KK, Bw(KK)
            }
          }), [Ai, mK]);
        (0, XK.f)("EditLobbyCode", (KK => {
          var wK;
          let {
            pos: iK,
            source: pK
          } = KK;
          cK.featureFlags.canSeePlayerWrittenText && mK && (Hp(), EK(iK), TK.current = "", Fi({
            [LK.d]: ""
          }), Ni(null), ni(LK.d), Kp(null), ip(null), vp.current = null, sp.current = null, null === (wK = Pp.current) || void 0 === wK || wK.stopContinuousSync(), (0, Bp.r)(xp.h.stack()) || xK(), Xa(pK), Np(LK.d))
        })), (0, XK.f)("EditCodeBlock", (KK => {
          let {
            pos: wK,
            canChangePos: iK,
            source: pK
          } = KK;
          if (cK.featureFlags.canSeePlayerWrittenText && !mK)
            if (Hp(), null !== wK && (wK = [...wK]), EK(wK), kK.current = iK, null !== wK) {
              var aK;
              TK.current = "", Bw(""), xK(), "codeEditor" === (null === (aK = xp.h.topDialog()) || void 0 === aK ? void 0 : aK.menu) && Xa(pK);
              const KK = {
                  kind: "codeBlock",
                  pos: wK
                },
                AK = (0, HK.u)(KK);
              Ki.current !== AK && (Ki.current = AK, mw([]), lw(Tw)), ii((0, lp.c)(AK, [wK[0], wK[1], wK[2]], !!iK)), ap.current = KK, VK.gameBridge.send("sendCodeCollab", {
                Vp: HK.b.Join,
                rp: (0, HK.u)(KK)
              }), pp.current = !0
            } else FK && yK()
        })), (0, XK.f)("codeCollabRejoin", (KK => {
          const wK = ap.current ? (0, HK.u)(ap.current) : null;
          wK && KK.docKey === wK && (TK.current = KK.doc, mK || Bw(KK.doc), Ji((wK => wK ? {
            ...wK,
            doc: KK.doc,
            version: KK.version,
            clientID: (0, eK.d)()
          } : wK)))
        })), (0, XK.f)("codeCollab", (KK => {
          var wK;
          const iK = ap.current ? (0, HK.u)(ap.current) : null;
          if (KK.type === HK.c.LobbyFilesChanged && mK) {
            if ("string" !== typeof KK.files) return void Gp();
            try {
              fp(JSON.parse(KK.files))
            } catch (rK) {
              console.error("[CodeCollab] Failed to parse lobby files", rK), Gp()
            }
            return
          }
          if (KK.type === HK.c.EngineSettings && mK) return void Ni(Rw(KK.engineSettings));
          const pK = KK.type === HK.c.Joined ? (0, HK.e)(KK.docKey) : null,
            aK = mK && "lobby" === (null === (wK = ap.current) || void 0 === wK ? void 0 : wK.kind) && (0, hK.l)(ap.current.path) && "lobby" === (null === pK || void 0 === pK ? void 0 : pK.kind) && (0, hK.l)(pK.path);
          if (!iK || KK.docKey === iK || aK)
            if (KK.type !== HK.c.ForceClose) {
              if (FK)
                if (KK.type === HK.c.Joined) {
                  var XK;
                  const QK = JSON.parse(KK.peers),
                    WK = KK.existingCursors ? JSON.parse(KK.existingCursors) : [],
                    sK = (0, eK.d)(),
                    jK = rw(),
                    {
                      gsUrl: tK,
                      gameNameWithVariation: RK,
                      lobbyName: cK
                    } = jK,
                    PK = null !== (XK = (0, HK.e)(KK.docKey)) && void 0 !== XK ? XK : ap.current;
                  PK && (ap.current = PK, "lobby" === PK.kind && (ni(PK.path), Ap.current = PK.path));
                  const uK = PK || (mK ? {
                    kind: "lobby",
                    path: Ap.current
                  } : {
                    kind: "codeBlock",
                    pos: GK
                  });

                  function YK(wK) {
                    var iK, pK;
                    if (wK.schematicId && xi(wK.schematicId), !pp.current) return;
                    const aK = null !== (iK = wK.code) && void 0 !== iK ? iK : "",
                      AK = null !== (pK = wK.collabVersion) && void 0 !== pK ? pK : 0;
                    TK.current = aK, mK || Bw(aK), mK && wK.files ? Fi(wK.files) : mK && Fi((KK => ({
                      ...KK,
                      [Ap.current]: aK
                    })));
                    const XK = {
                      doc: aK,
                      version: AK,
                      clientID: sK,
                      docKey: uK,
                      peers: QK,
                      editorCount: KK.editorCount,
                      existingCursors: WK,
                      httpConfig: jK
                    };
                    if (Ji(XK), "lobby" === uK.kind) {
                      var VK;
                      const KK = {
                        doc: aK,
                        version: AK,
                        clientID: sK,
                        docKey: uK,
                        httpConfig: jK
                      };
                      for (const wK of [...cp.current]) wK(KK);
                      null === (VK = Pp.current) || void 0 === VK || VK.startWhenReady()
                    }
                    wK.canSeeCode ? (clearTimeout(Pi.current), ww({
                      message: null,
                      type: null
                    })) : function(KK) {
                      clearTimeout(Pi.current), ww(KK)
                    }(Qa);
                    const rK = bw.current;
                    bw.current = null, mK && rK && wK.files && rK in wK.files && rK !== Ap.current && Jp(rK)
                  }
                  mK ? Aa(Ap.current).then(YK).catch((KK => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", KK), Hp()
                  })) : (0, vK.postJsonWithMetricsCookiesAndJsonResponse)(`${tK}/code/get-code-block`, UK.zb["get-code-block"].toBuffer({
                    gameNameWithVariation: RK,
                    lobbyName: cK,
                    pos: GK
                  }), {
                    retries: 1
                  }).then(YK).catch((KK => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", KK), Hp()
                  }))
                } else if (KK.type === HK.c.Presence) {
                if (!iK) return;
                const qK = JSON.parse(KK.peers);
                Ji((wK => wK ? {
                  ...wK,
                  peers: qK,
                  editorCount: KK.editorCount
                } : wK))
              }
            } else {
              var VK;
              if (!iK) return;
              FK && mK && "keptOpen" === KK.updates && AK.m.OU("CodeEditorKeepEdits");
              const gK = ap.current;
              pp.current = !1, ap.current = null, Ji(null);
              if (!mK || "close" === KK.updates) return (0, Zp.i)(), void(FK && yK());
              if (!FK) return;
              const IK = Up.current,
                NK = sp.current;
              sp.current = null;
              const bK = "lobby" === (null === gK || void 0 === gK ? void 0 : gK.kind) && gK.path === (null === NK || void 0 === NK ? void 0 : NK.fromPath),
                CK = NK && (bK || NK.toPath in IK || (0, hK.l)(NK.toPath)) ? NK.toPath : Ap.current in IK ? Ap.current : null !== (VK = (0, hK.e)(IK)) && void 0 !== VK ? VK : LK.d;
              Np(CK)
            }
        })), (0, XK.f)("WorldLinkedSchematic", (KK => {
          xi(KK)
        })), (0, XK.f)("refetchCode", (() => {
          cK.featureFlags.canSeePlayerWrittenText && FK && pp.current && (Ai || (Hp(), mK ? AK.m.OU("EditLobbyCode", {
            pos: GK
          }) : AK.m.OU("EditCodeBlock", {
            pos: GK,
            canChangePos: kK.current
          })))
        }));
        const Ra = (0, pK.useCallback)((() => {
            FK && (Yw(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [FK]),
          ca = (0, pK.useCallback)((() => {
            Yw(!1)
          }), []);
        (0, pK.useEffect)((() => {
          FK && Ai && ("docsButton" === Wi && jw ? (0, fi.h)("docsButton") : Wi && fi.j.includes(Wi) && !jw && (Yw(!0), xw(!1)))
        }), [FK, Ai, Wi, jw, xw]);
        const Pa = (0, pK.useCallback)((() => {
          xw(!1)
        }), [xw]);
        (0, pK.useEffect)((() => {
          FK && Ai && ai && ("aiHelperButton" === ji && Zw ? (0, fi.h)("aiHelperButton") : ji && fi.e.includes(ji) && !Zw && (xw(!0), Yw(!1)))
        }), [FK, Ai, ai, ji, Zw, xw]), (0, pK.useEffect)((() => {
          if (!Wa || !Ai) return;
          const KK = mK ? "worldCode" : "codeBlock";
          return (0, fi.M)(KK, !0), () => {
            (0, fi.M)(KK, !1)
          }
        }), [Wa, Ai, mK]), (0, pK.useEffect)((() => {
          if (FK) return () => {
            ti.current ? ti.current = !1 : (0, fi.J)()
          }
        }), [FK]), (0, pK.useEffect)((() => {
          (0, fi.N)("exportButton", !!Xi)
        }), [Xi]);
        const {
          t: ua
        } = (0, gK.C)(), Ya = !Zw && Tw > kw, qa = Ya ? RK.R : RK.C, ga = (0, pK.useCallback)(((KK, wK, iK) => {
          AK.m.OU("CodeEditorGoToLine", {
            path: KK,
            line: wK,
            column: iK
          }), mK && Jp(KK)
        }), [mK, Jp]), Ia = (0, pK.useMemo)((() => mK ? gp.c : GK && Mp.forBlock(GK)), [mK, GK]), La = (0, pK.useCallback)((() => {
          const KK = ap.current;
          "codeBlock" === (null === KK || void 0 === KK ? void 0 : KK.kind) ? AK.m.OU("codeCollabRun", {
            docKey: (0, HK.u)(KK),
            runId: Mp.startRun(KK.pos)
          }): Ua(!0)
        }), [Ua]), Ha = !!Ai && (mK || !!kK.current), ha = Ip({
          store: Ia,
          codeBlock: !mK,
          run: Ha ? La : null,
          goToLine: ga
        }), Na = (0, pK.useCallback)((KK => {
          qp.current = KK
        }), []), ba = function(KK, wK) {
          const [iK, aK] = (0, pK.useState)(null);
          return (0, pK.useEffect)((() => {
            if (!wK) return void aK(null);
            let iK = !1;
            return lK(KK).then((KK => {
              iK || aK(KK)
            }), (KK => {
              console.error("[CodeEditor] could not collect the imported plugins", KK), iK || aK(null)
            })), () => {
              iK = !0
            }
          }), [KK, wK]), iK
        }(oi, FK);
        (0, pK.useEffect)((() => {
          ba && Bi && !ba.includes(Bi) && (Kp(null), ip(null), mK && !pp.current && Np(Ap.current))
        }), [Bi, ba, mK, Np]), Yp.current = {
          collabState: Di,
          ensureJoinedPath: bp,
          waitForLobbyPath: Cp,
          pullLobbyFiles: Gp,
          t: ua,
          canEditCode: !!Ai
        }, Pp.current || (Pp.current = new Xw({
          getLobbyFiles: () => ({
            ...Up.current,
            ...(0, ZK.i)(Ti.current.assets)
          }),
          deleteSchematic: async KK => {
            const wK = await Qw({
              action: "remove",
              path: KK,
              expectedRevision: Ti.current.revision
            });
            Gi(wK)
          },
          getActivePath: () => Ap.current,
          getCollabSnapshot: () => {
            var KK;
            if (Xp.current) return null;
            const wK = null === (KK = Yp.current) || void 0 === KK ? void 0 : KK.collabState;
            return wK ? {
              doc: wK.doc,
              version: wK.version,
              clientID: wK.clientID,
              docKey: wK.docKey,
              httpConfig: wK.httpConfig
            } : null
          },
          replaceActiveDoc: (KK, wK) => {
            var iK, pK;
            return null !== (iK = null === (pK = qp.current) || void 0 === pK ? void 0 : pK.call(qp, KK, wK)) && void 0 !== iK && iK
          },
          ensureJoined: KK => Yp.current.ensureJoinedPath(KK),
          createFile: (KK, wK) => {
            !1 !== (null === wK || void 0 === wK ? void 0 : wK.focus) && (vp.current = KK), VK.gameBridge.send("sendCodeCollab", {
              Vp: HK.b.CreateFile,
              rp: (0, HK.u)({
                kind: "lobby",
                path: Ap.current
              }),
              uQ: KK
            })
          },
          renameFile: (KK, wK) => {
            const iK = (0, HK.u)({
              kind: "lobby",
              path: Ap.current
            });
            Ap.current === KK && (sp.current = {
              fromPath: KK,
              toPath: wK
            }, ni(wK)), VK.gameBridge.send("sendCodeCollab", {
              Vp: HK.b.RenameFile,
              rp: iK,
              uQ: KK,
              YQ: wK
            })
          },
          deleteFile: KK => {
            Dp(KK)
          },
          waitForLobbyPath: (KK, wK, iK) => Yp.current.waitForLobbyPath(KK, wK, iK),
          pullLobbyFiles: () => Yp.current.pullLobbyFiles(),
          setMessage: (KK, wK) => {
            Lp({
              message: KK,
              type: wK
            })
          },
          onUnlinked: () => {
            tp(!1)
          },
          t: KK => Yp.current.t(KK),
          canEditCode: () => Yp.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: KK,
              lobbyName: wK
            } = VK.gameBridge.latest("connectedGame");
            return (0, nK.d)(KK, wK)
          }
        }));
        const Ca = (0, pK.useCallback)((async KK => {
            const wK = Pp.current;
            if (!wK) return !1;
            try {
              return await wK.writeLobbyFiles(KK)
            } catch (iK) {
              return console.error("World Code AI: couldn't write the change", iK), !1
            }
          }), []),
          Da = (0, pK.useCallback)((async KK => {
            var wK, iK;
            const pK = null === (wK = KK.find((KK => KK.path === hp.e))) || void 0 === wK ? void 0 : wK.text,
              aK = ap.current;
            return void 0 !== pK && "codeBlock" === (null === aK || void 0 === aK ? void 0 : aK.kind) && (!(null === (iK = qp.current) || void 0 === iK || !iK.call(qp, (0, HK.u)(aK), pK)) && (TK.current = pK, Bw(pK), !0))
          }), []),
          Ja = (0, pK.useCallback)((async () => {
            try {
              var KK, wK;
              const iK = await Aa(LK.d);
              return !1 === iK.canSeeCode ? null : null !== (KK = iK.files) && void 0 !== KK ? KK : {
                [LK.d]: null !== (wK = iK.code) && void 0 !== wK ? wK : ""
              }
            } catch (iK) {
              return console.error("World Code AI: couldn't read World Code for a code block", iK), null
            }
          }), []),
          Ma = (0, pK.useMemo)((() => ({
            [hp.e]: nw
          })), [nw]),
          Oa = (0, pK.useCallback)(((KK, wK) => {
            AK.m.OU("CodeEditorGoToLine", {
              path: hp.e,
              line: wK
            })
          }), []);
        (0, pK.useEffect)((() => {
          Zw && FK && lw(Tw)
        }), [Zw, FK, Tw]);
        const da = (0, pK.useCallback)((() => {
            var KK, wK;
            Ua();
            const iK = (0, cK.isTouchscreen)() ? "open World Code again" : `press ${null!==(KK=null===(wK=PK.A.OpenCodeEditor)||void 0===wK?void 0:wK[0])&&void 0!==KK?KK:"F8"}`,
              pK = mK ? `\ud83e\udd16 Try out your change, then ${iK} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            AK.m.OU("chat", {
              content: [{
                str: pK,
                style: {
                  color: CK.r.cyanUiText
                }
              }]
            })
          }), [Ua, mK]),
          fa = (0, pK.useCallback)((KK => {
            const wK = GK,
              iK = kK.current;
            mK || !wK || VK.gameBridge.lookup("codeBlockClickable", wK) ? (0, Zp.k)(KK, {
              submit: () => {
                Ua(), AK.m.OU("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: CK.r.cyanUiText
                    }
                  }]
                }), !mK && wK && setTimeout((() => {
                  VK.gameBridge.send("clickCodeBlock", wK)
                }), 1e3)
              },
              reopen: () => {
                (0, ci.s)() || (mK ? AK.m.OU("EditLobbyCode", {
                  pos: wK
                }) : AK.m.OU("EditCodeBlock", {
                  pos: wK,
                  canChangePos: iK
                }))
              }
            }) : da()
          }), [Ua, mK, GK, da]),
          ea = (0, pK.useCallback)((() => {
            xw(!1)
          }), [xw]),
          oa = (0, pK.useRef)(np);
        oa.current = np;
        const Fa = (0, pK.useCallback)((function(KK) {
            let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            AK.m.OU("WorldCodeAiDraft", {
              text: KK,
              send: wK
            }), AK.m.OU("EditLobbyCode", {
              pos: GK
            })
          }), [GK]),
          Za = (0, pK.useCallback)((KK => {
            KK.codeBlock && !mK && oa.current(), KK.codeBlock ? AK.m.OU("EditCodeBlock", {
              pos: [...KK.pos],
              canChangePos: KK.canChangePos
            }) : AK.m.OU("EditLobbyCode", {
              pos: GK
            })
          }), [GK, mK]);
        (0, XK.f)("WorldCodeAiDraft", (KK => {
          mK && (zw(KK), xw(!0))
        }));
        const xa = !!Ai && !!Wi && fi.j.includes(Wi),
          ya = !!Ai && !!ji && fi.e.includes(ji);
        (0, pK.useEffect)((() => {
          FK && Zw && ai && !xa && Yw(!1)
        }), [FK, Zw, ai, xa]);
        const za = (0, pK.useCallback)((() => {
            xw(!1), Yw(!1)
          }), [xw]),
          {
            pv: Sa,
            setWorld: ma,
            toggleWorld: Ta
          } = function(KK) {
            let {
              showAi: wK,
              showDocs: iK,
              showChat: aK,
              showConsole: AK,
              hideOtherRightPanels: XK
            } = KK;
            const [VK, rK] = (0, pK.useState)("hidden"), QK = (0, pK.useRef)(null), WK = (0, pK.useCallback)((() => {
              QK.current = null, rK((KK => "hidden" === KK ? KK : (0, Dw.i)() ? "hidden" : "shown"))
            }), []);
            (0, pK.useEffect)((() => {
              (wK || iK) && WK()
            }), [wK, iK, WK]), (0, pK.useEffect)((() => {
              aK && WK()
            }), [aK, WK]), (0, pK.useEffect)((() => {
              AK && WK()
            }), [AK, WK]);
            const UK = "hidden" !== VK && (0, Dw.i)();
            (0, pK.useLayoutEffect)((() => {
              if (UK) {
                const KK = document.activeElement;
                KK instanceof HTMLElement && KK.closest(".cm-content") && (QK.current = KK, KK.blur())
              } else {
                var KK;
                null === (KK = QK.current) || void 0 === KK || KK.focus(), QK.current = null
              }
            }), [UK]);
            const vK = (0, pK.useCallback)((() => {
              "hidden" === VK ? (rK("shown"), (0, Dw.i)() && XK()) : rK("hidden")
            }), [VK, XK]);
            return {
              pv: VK,
              setWorld: rK,
              toggleWorld: vK
            }
          }({
            showAi: Zw,
            showDocs: jw,
            showChat: qw,
            showConsole: ha.shown,
            hideOtherRightPanels: za
          }),
          Ga = (0, pK.useCallback)((() => {
            ma("hidden")
          }), [ma]),
          Ea = (0, pK.useCallback)((() => {
            gw(!1)
          }), []),
          ka = Zw && null !== wi && ai,
          la = (0, pK.useCallback)((() => {
            zw(null)
          }), []),
          [na, Ba] = (0, pK.useState)(null);
        (0, XK.f)("WorldCodeAiSelection", (KK => {
          FK && (Ba(KK), xw(!0), Yw(!1))
        }));
        const KA = (0, pK.useCallback)((() => {
          Ba(null)
        }), []);
        (0, pK.useEffect)((() => gp.c.subscribeErrors((KK => {
          let {
            text: wK
          } = KK;
          (mK || null !== Ki.current) && (mw((KK => [...KK, wK].slice(-10))), Gw((KK => KK + 1)), (0, Zp.f)(wK))
        }))), [mK]), (0, pK.useEffect)((() => {
          if (!FK || !mK || !Rp) return;
          let KK = !1;
          return (async (wK, iK) => {
            const pK = await (null === (wK = Pp.current) || void 0 === wK ? void 0 : wK.tryRestoreHandle());
            !KK && pK && (tp(!0), null === (iK = Pp.current) || void 0 === iK || iK.startWhenReady())
          })(), () => {
            KK = !0
          }
        }), [FK, mK, Rp]), (0, pK.useEffect)((() => {
          var KK;
          FK || (null === (KK = Pp.current) || void 0 === KK || KK.stopContinuousSync(), Hp(!1), Ri.current && (Ri.current = !1, (0, QK.b)()))
        }), [FK, Hp]);
        const wA = (0, pK.useCallback)((async () => {
            if (Rp && Pp.current) try {
              if (!await Pp.current.linkFolder()) return;
              tp(!0), await Pp.current.startWhenReady()
            } catch (KK) {
              console.error("[WorldCodeDirectorySync] Link failed", KK), Lp({
                message: ua("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Rp, ua]),
          iA = (0, pK.useCallback)((async () => {
            Pp.current && await Pp.current.unlinkFolder()
          }), []),
          pA = (0, pK.useCallback)((() => {
            Rp ? jp ? iA() : wA() : MK.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: zK.b
            })
          }), [Rp, jp, wA, iA]),
          aA = {
            chat: qw && Hw,
            console: ha.shown,
            worldView: "hidden" !== Sa,
            docs: jw,
            ai: ka
          },
          AA = Li(Jw.filter((KK => aA[KK]))),
          XA = KK => AA.includes(KK),
          VA = XA("worldView") && !(mK && null !== Mw),
          rA = KK => aA[KK] && !XA(KK),
          QA = (KK, wK) => () => {
            rA(KK) ? Ew(KK) : wK()
          },
          WA = xa && rA("docs") ? "docs" : ya && rA("ai") && "ai";
        (0, pK.useEffect)((() => {
          WA && Ew(WA)
        }), [WA]);
        const UA = (0, dK.jsx)(Wp, {
            shown: Sa,
            inView: VA,
            setShown: ma,
            canInsertCode: !!Ai && !Bi,
            unlock: mK ? mp : Tp
          }),
          vA = (0, dK.jsx)(pK.Suspense, {
            fallback: (0, dK.jsx)("div", {
              className: "DocsPanel",
              children: (0, dK.jsx)(uK.e, {})
            }),
            children: (0, dK.jsx)(wa, {
              popOutDocs: Ra,
              hideDocs: ca,
              tutorialEnabled: !!Ai
            })
          }),
          sA = ka && (0, dK.jsx)(pK.Suspense, {
            fallback: (0, dK.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, dK.jsx)(uK.e, {})
            }),
            children: (0, dK.jsx)(ia, {
              target: wi,
              chatKey: `${bi.gameNameWithVariation}/${bi.lobbyName}/aiHelper`,
              historyKey: `${bi.gameNameWithVariation}/${bi.lobbyName}/${wi.key}`,
              schematicId: Zi,
              files: wi.codeBlock ? Ma : oi,
              activePath: wi.codeBlock ? hp.e : li,
              canEdit: !!Ai && (wi.codeBlock ? !!kK.current : !Bi),
              isLoaded: null !== Di,
              errors: Sw,
              errorCount: Tw,
              applyFiles: wi.codeBlock ? Da : Ca,
              submit: da,
              testRun: fa,
              close: ea,
              goToLine: wi.codeBlock ? Oa : ga,
              openWorldCode: wi.codeBlock ? Fa : void 0,
              readWorldCode: wi.codeBlock ? Ja : void 0,
              viewChunk: pa,
              viewGameState: aa,
              openTarget: Ai ? Za : void 0,
              draft: yw,
              onDraftUsed: la,
              selection: na,
              onSelectionUsed: KA
            }, wi.key)
          }),
          jA = mK && "hidden" !== Sa,
          tA = {
            CodeEditorLight: Ww,
            WorldShown: VA,
            WorldTouchControl: "touchControls" === Cw
          },
          RA = (0, dK.jsxs)(dK.Fragment, {
            children: [(0, dK.jsx)(Oi.d, {
              tooltipInner: ua(Xi ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: Xi ? void 0 : 0,
              hideTooltip: "exportButton" === Vi,
              children: (0, dK.jsx)(di.l, {
                tutorial: "welcome",
                step: "exportButton",
                text: ua("codeEditor:tutorialExport"),
                enabled: !!Ai,
                children: (0, dK.jsx)(RK.k, {
                  className: "CodeEditorButton",
                  disabled: !Xi,
                  onClick: () => {
                    va()
                  },
                  padDestructive: !0,
                  children: ua("codeEditor:exportWorld")
                })
              })
            }), Xi && Date.now() < Date.UTC(2027, 0, 1) && (0, dK.jsx)(yi, {
              onExport: va
            }), (0, dK.jsx)(Op, {
              pv: Sa,
              setWorld: ma,
              toggleWorld: Ta,
              aiShown: ka,
              closeAi: ea
            })]
          }),
          cA = Ai && (0, dK.jsx)(Oi.d, {
            tooltipInner: ua("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Vi,
            children: (0, dK.jsx)(di.l, {
              tutorial: "welcome",
              step: "helpButton",
              text: ua("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, dK.jsx)(RK.f, {
                className: "CodeEditorHelpButton",
                ariaLabel: ua("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, fi.h)("helpButton"), MK.NotificationProvider.showCustomPopup({
                    body: KK => (0, dK.jsx)(ei, {
                      close: KK
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: zK.b
                  })
                },
                children: (0, dK.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, dK.jsx)(DK.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          PA = (0, dK.jsxs)(dK.Fragment, {
            children: [(0, dK.jsx)(di.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: ua("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!Ai && !mK
            }), (0, dK.jsx)(di.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, dK.jsxs)(dK.Fragment, {
                children: [(0, dK.jsx)("p", {
                  children: ua("codeEditor:tutorialWorldCodeWelcome")
                }), (0, dK.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, dK.jsx)("li", {
                    children: ua("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, dK.jsx)("li", {
                    children: ua("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, dK.jsx)("li", {
                    children: ua("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!Ai && mK
            }), (0, dK.jsx)(fK, {
              peers: null !== (wK = null === Di || void 0 === Di ? void 0 : Di.peers) && void 0 !== wK ? wK : []
            }), (0, dK.jsxs)("div", {
              className: qK()("CodeEditorMainArea", {
                WorldCovers: VA && "expanded" === Sa,
                WorldCoversWhenNarrow: VA && "shown" === Sa
              }),
              children: [(0, dK.jsxs)(Hi, {
                panels: {
                  chat: aA.chat && {
                    content: (0, dK.jsx)(Ei, {
                      inputRef: Iw
                    }),
                    close: Ea
                  },
                  console: aA.console && {
                    content: ha.render(),
                    close: ha.close
                  },
                  worldView: aA.worldView && {
                    content: UA,
                    close: Ga
                  },
                  docs: aA.docs && {
                    content: vA,
                    close: xa ? void 0 : ca
                  },
                  ai: aA.ai && {
                    content: sA,
                    close: ya ? void 0 : ea
                  }
                },
                worldExpanded: "expanded" === Sa,
                children: [mK && (0, dK.jsx)(SK, {
                  schematics: Si.assets,
                  onManageSchematic: KK => {
                    Ai && MK.NotificationProvider.showCustomPopup({
                      body: wK => (0, dK.jsx)(tw, {
                        initialPath: KK,
                        onChanged: Gi,
                        onClose: wK
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: zK.b
                    })
                  },
                  files: oi,
                  activePath: li,
                  canEdit: !!Ai,
                  directoryLinked: jp,
                  pluginNames: null !== ba && void 0 !== ba ? ba : ra,
                  activePluginName: Bi,
                  activePluginFile: wp,
                  onSelect: Jp,
                  onSelectPlugin: dp,
                  onToggleDirectorySync: pA,
                  onCreate: KK => {
                    vp.current = KK, VK.gameBridge.send("sendCodeCollab", {
                      Vp: HK.b.CreateFile,
                      rp: (0, HK.u)({
                        kind: "lobby",
                        path: Ap.current
                      }),
                      uQ: KK
                    })
                  },
                  onRename: (KK, wK) => {
                    Ap.current === KK && (sp.current = {
                      fromPath: KK,
                      toPath: wK
                    }, ni(wK)), VK.gameBridge.send("sendCodeCollab", {
                      Vp: HK.b.RenameFile,
                      rp: (0, HK.u)({
                        kind: "lobby",
                        path: Ap.current
                      }),
                      uQ: KK,
                      YQ: wK
                    })
                  },
                  onRenameFolder: (KK, wK) => {
                    const [iK] = (0, hK.q)([Ap.current], KK, wK);
                    iK && (sp.current = {
                      fromPath: iK[0],
                      toPath: iK[1]
                    }, ni(iK[1])), VK.gameBridge.send("sendCodeCollab", {
                      Vp: HK.b.RenameFolder,
                      rp: (0, HK.u)({
                        kind: "lobby",
                        path: Ap.current
                      }),
                      uQ: KK,
                      YQ: wK
                    })
                  },
                  onDelete: Dp
                }), (0, dK.jsx)(pK.Suspense, {
                  fallback: (0, dK.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, dK.jsx)(uK.e, {})
                  }),
                  children: (0, dK.jsx)(Ka, {
                    isLobbyCode: mK,
                    code: Di ? Di.doc : TK.current,
                    files: mK ? oi : void 0,
                    activePath: mK ? li : void 0,
                    pluginName: Bi,
                    pluginFile: wp,
                    pluginSource: Bi && wp ? null === (iK = oK.d[Bi]) || void 0 === iK ? void 0 : iK.files[wp] : void 0,
                    onChange: ta,
                    canEditCode: Ai,
                    setTemporaryMessage: Lp,
                    onEscape: Ep,
                    showTooltips: Aw,
                    lightMode: Ww,
                    collabState: Di,
                    setActiveDocReplacer: Na,
                    showAiHints: ai && vw,
                    canAiChangeCode: Ha,
                    consoleStore: Ia,
                    onRemoteDocChange: KK => {
                      var wK;
                      (TK.current = KK, mK) ? (Fi((wK => ({
                        ...wK,
                        [Ap.current]: KK
                      }))), null === (wK = Pp.current) || void 0 === wK || wK.onDocTextChanged(Ap.current, KK)) : Bw(KK)
                    }
                  })
                })]
              }), (0, dK.jsx)("div", {
                className: qK()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !aw.message,
                  CodeEditorMessageSuccess: "success" === aw.type
                }),
                children: aw.message && (0, dK.jsx)(sK.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: aw.message
                })
              })]
            }), !mK && Ai && kK.current && (0, dK.jsx)(Pw, {
              length: nw.length
            }), mK && Ai && !Bi && (0, dK.jsx)(Pw, {
              length: null !== (YK = null === (OK = oi[li]) || void 0 === OK ? void 0 : OK.length) && void 0 !== YK ? YK : 0,
              worldCodeOtherFilesLength: (0, hK.t)(oi, li)
            }), (null === Vp || void 0 === Vp ? void 0 : Vp.fallback) && (0, dK.jsx)(uw, {
              fallback: Vp.fallback,
              onGoToLine: ga
            }), (0, dK.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, dK.jsx)(Oi.d, {
                tooltipInner: ua(Ww ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, dK.jsx)(RK.f, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: ua(Ww ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    Uw(!Ww)
                  },
                  children: (0, dK.jsx)(DK.b, {
                    name: Ww ? "moon" : "sun-bright"
                  })
                })
              }), (0, dK.jsx)(Oi.d, {
                tooltipInner: ua(jA ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, dK.jsx)(RK.k, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Ua(jA), jA && Ew("worldView")
                  },
                  padDefaultFocus: !0,
                  children: ua("codeEditor:submitCode")
                })
              }), (0, dK.jsxs)(ep, {
                forceOpen: Ui,
                children: [(0, dK.jsx)(di.l, {
                  tutorial: Qi,
                  step: jw ? "hideDocsButton" : "docsButton",
                  text: ua(jw ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!Ai,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: jw && "welcome" === Qi ? ca : void 0,
                  children: (0, dK.jsx)(op, {
                    id: "docs",
                    shown: XA("docs"),
                    toggle: QA("docs", (() => {
                      (0, fi.h)(jw ? "hideDocsButton" : "docsButton"), Yw(!jw), xw(!1)
                    }))
                  })
                }), Hw && (0, dK.jsx)(op, {
                  id: "chat",
                  shown: XA("chat"),
                  toggle: QA("chat", (() => {
                    Lw.current = !qw, gw(!qw)
                  }))
                }), Ia && (0, dK.jsx)(op, {
                  id: "console",
                  shown: XA("console"),
                  toggle: QA("console", ha.toggle)
                }), (0, dK.jsx)(op, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: VA,
                  toggle: QA("worldView", Ta)
                })]
              }), ai && (0, dK.jsx)(di.l, {
                tutorial: si,
                step: Zw ? "hideAiHelperButton" : "aiHelperButton",
                text: ua(Zw ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === si ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!Ai,
                placement: "top",
                waitForClick: !0,
                onPrevious: Zw && "welcome" === si ? Pa : void 0,
                children: (0, dK.jsx)(qa, {
                  className: "CodeEditorButton",
                  onClick: QA("ai", (() => {
                    (0, fi.h)(Zw ? "hideAiHelperButton" : "aiHelperButton"), xw(!Zw), Yw(!1)
                  })),
                  children: Zw && !rA("ai") ? "Hide AI Helper" : Ya ? "Fix error with AI" : "AI Helper"
                })
              }), (0, dK.jsx)(Oi.d, {
                tooltipInner: ua("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, dK.jsx)(RK.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    AK.m.OU("FormatCode")
                  },
                  children: ua("codeEditor:formatCode")
                })
              }), (0, dK.jsx)(Oi.d, {
                tooltipInner: ua("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, dK.jsx)(RK.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, aK.h)(TK.current).then((() => {
                      Lp({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Lp({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: ua("codeEditor:copyCode")
                })
              }), (0, dK.jsx)(Oi.d, {
                tooltipInner: ua(Aw ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, dK.jsx)(RK.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Vw(!Aw)
                  },
                  children: ua(Aw ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !mK && (0, dK.jsx)(Oi.d, {
                tooltipInner: ua("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Vi,
                children: (0, dK.jsx)(di.l, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: ua("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!Ai,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, dK.jsx)(RK.C, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Vi && ((0, fi.h)("worldCodeButton"), ti.current = !0), AK.m.OU("EditLobbyCode", {
                        pos: GK
                      })
                    },
                    children: ua("codeEditor:worldCode")
                  })
                })
              }), (mK || rp || ai) && (0, dK.jsx)(Oi.d, {
                tooltipInner: ua("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, dK.jsx)(RK.f, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    gi(!0)
                  },
                  children: (0, dK.jsx)(DK.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), qi && (0, dK.jsx)(JK.c, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                gi(!1)
              },
              body: (0, dK.jsx)(Mi, {
                engine: rp,
                onSetEngine: ja,
                aiHints: ai ? {
                  shown: vw,
                  setShown: sw
                } : null,
                isWorldCode: mK,
                variation: Ci ? {
                  name: ui,
                  setName: Yi,
                  reload: sa
                } : null
              })
            })]
          });
        return mK ? FK && (0, dK.jsxs)(zp.d, {
          className: qK()("CodeEditorBg", tA),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, dK.jsx)(Sp.f, {
            children: (0, dK.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [RA, cA]
            })
          }), PA]
        }) : (0, dK.jsxs)(jK.b, {
          className: qK()("CodeEditorBg", tA),
          close: np,
          escDoesExit: !1,
          show: FK,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, dK.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, dK.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, dK.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: RA
            }), (0, dK.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [cA, (0, dK.jsx)(Oi.d, {
                tooltipInner: ua("codeEditor:closeTooltip"),
                children: (0, dK.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    np()
                  },
                  children: (0, dK.jsx)(RK.j, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), PA]
        })
      }))
  },
  43031: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      i: () => WK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1974),
      VK = iK(1368);
    const rK = 200,
      QK = 160;

    function WK() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function UK(KK) {
      let {
        side: wK,
        defaultSize: iK,
        covers: aK,
        onClose: WK,
        className: UK,
        children: vK
      } = KK;
      const sK = (0, pK.useRef)(null),
        [jK, tK] = (0, pK.useState)(null),
        [RK, cK] = (0, pK.useState)(iK);
      RK !== iK && (cK(iK), tK(null));
      const PK = (0, pK.useRef)(null),
        uK = "top" === wK || "bottom" === wK,
        YK = KK => uK ? KK.clientY : KK.clientX,
        qK = () => {
          PK.current = null
        };
      return (0, VK.jsxs)("div", {
        ref: sK,
        className: AK()("ResizableSidePanel", wK && `ResizableSidePanel-${wK}`, UK, {
          Covers: "always" === aK,
          CoversWhenNarrow: "narrow" === aK,
          Dragged: null !== jK
        }),
        style: {
          [uK ? "height" : "width"]: null !== jK && void 0 !== jK ? jK : iK
        },
        children: [vK, wK && (0, VK.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": uK ? "horizontal" : "vertical",
          onPointerDown: KK => {
            if (0 !== KK.button) return;
            KK.preventDefault();
            const wK = sK.current,
              iK = Array.from(wK.parentElement.children).reduce(((KK, iK) => {
                const pK = getComputedStyle(iK);
                if (iK === wK || "0" === pK.flexGrow) return KK;
                const aK = uK ? pK.minHeight : pK.minWidth,
                  AK = parseFloat(aK);
                "auto" === aK || aK.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${aK} isn't a length, so it may be squeezed`);
                const XK = Math.max(QK, AK || 0);
                return KK + Math.max(0, (KK => uK ? KK.clientHeight : KK.clientWidth)(iK) - XK)
              }), 0),
              pK = uK ? wK.offsetHeight : wK.offsetWidth,
              aK = Math.min(rK, pK),
              AK = Math.max(aK, pK + iK);
            PK.current = {
              start: YK(KK),
              startSize: pK,
              minSize: aK,
              maxSize: AK
            }, KK.currentTarget.setPointerCapture(KK.pointerId)
          },
          onPointerMove: KK => {
            const iK = PK.current;
            if (!iK) return;
            const pK = "right" === wK || "bottom" === wK ? iK.start - YK(KK) : YK(KK) - iK.start;
            tK(Math.min(iK.maxSize, Math.max(iK.minSize, iK.startSize + pK)))
          },
          onPointerUp: qK,
          onPointerCancel: qK,
          onLostPointerCapture: qK
        }), WK && (0, VK.jsx)(XK.j, {
          className: "ResizableSidePanelClose",
          onClick: WK
        })]
      })
    }
  },
  43036: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = iK(42943);

    function aK(KK, wK) {
      var iK;
      const pK = AK(KK, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        aK = null === (iK = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(pK)) || void 0 === iK ? void 0 : iK[1],
        XK = aK && void 0 !== wK ? function(KK, wK) {
          const iK = wK.replace(/[$.]/g, "\\$&"),
            pK = new RegExp(`(^|[^\\w$.])${iK}\\s*\\(`),
            aK = KK.split("\n").flatMap(((KK, wK) => pK.test(KK) ? [wK + 1] : []));
          return 1 === aK.length ? aK[0] : void 0
        }(wK, aK) : void 0;
      return XK ? {
        text: AK(KK, !1),
        line: XK
      } : {
        text: pK
      }
    }

    function AK(KK, wK) {
      const iK = KK.replace(pK.k, ""),
        [aK, ...AK] = iK.split("\n"),
        {
          when: XK,
          rest: VK
        } = function(KK) {
          const wK = /^Error in world code init:\s*/.exec(KK);
          if (wK) return {
            when: "when your world started",
            rest: KK.slice(wK[0].length)
          };
          const iK = /^World code (?:error|could not start):\s*/.exec(KK);
          if (iK) return {
            when: "",
            rest: KK.slice(iK[0].length)
          };
          const pK = /^World code (\w+):\s*/.exec(KK);
          return pK ? {
            when: `in ${pK[1]}`,
            rest: KK.slice(pK[0].length)
          } : {
            when: "",
            rest: KK
          }
        }(aK.trim()),
        rK = XK && wK ? ` ${XK}` : "",
        QK = /(?:ApiError:\s*)?(\w+) didn't work/.exec(VK);
      if (QK) {
        var WK, UK, vK, sK, jK;
        const KK = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (WK = null === (UK = AK[0]) || void 0 === UK ? void 0 : UK.trim()) && void 0 !== WK ? WK : ""),
          wK = null === (vK = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (sK = null === (jK = AK[1]) || void 0 === jK ? void 0 : jK.trim()) && void 0 !== sK ? sK : "")) || void 0 === vK ? void 0 : vK[1],
          iK = wK ? function(KK) {
            const wK = KK.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(wK) || !/^[a-z]/i.test(wK) ? wK : `${/^[aeiou]/i.test(wK)?"an":"a"} ${wK}`
          }(wK) : void 0;
        return iK && null !== KK && void 0 !== KK && KK[3] ? `api.${QK[1]} needs ${iK}, but it got ${KK[3]}${rK}.` : KK ? `api.${QK[1]} couldn't use its ${tK=Number(KK[1]),1===tK?"first":2===tK?"second":3===tK?"third":4===tK?"fourth":`#${tK}`} argument${rK}.${iK?` It needs ${iK}.`:""}` : `api.${QK[1]} didn't work${rK}.`
      }
      var tK;
      const RK = /TypeError:\s*(?:(.+?) is )?not a function/.exec(VK);
      if (RK) return RK[1] ? `${RK[1]} isn't a function${rK}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${rK}. Check each name it calls is spelt exactly right.`;
      const cK = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(VK);
      if (cK) return `${cK[1]} isn't defined${rK}. Check the spelling, or create it before using it.`;
      const PK = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(VK);
      if (PK) {
        var uK;
        const KK = null !== (uK = PK[1]) && void 0 !== uK ? uK : PK[3];
        return `Your code tried to read${KK?` .${KK}`:" something"} from ${PK[2]}${rK}: a value it expected wasn't there.`
      }
      const YK = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(VK);
      if (YK) {
        var qK;
        const KK = null !== (qK = YK[1]) && void 0 !== qK ? qK : YK[3];
        return `Your code tried to set ${KK?`.${KK}`:"something"} on ${YK[2]}${rK}: a value it expected wasn't there.`
      }
      const gK = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(VK);
      if (gK) {
        const [, KK, wK, iK] = gK, {
          thing: pK,
          kind: aK
        } = function(KK, wK) {
          return "string" === KK ? {
            thing: `the text "${wK}"`,
            kind: "text"
          } : "boolean" === KK ? {
            thing: `the value ${wK}`,
            kind: "true or false"
          } : {
            thing: `the number ${wK}`,
            kind: "a number"
          }
        }(wK, iK);
        return `Your code tried to give ${pK} a .${KK}${rK}, but ${aK} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(VK) ? `A function kept calling itself and never stopped${rK}.` : `Your code hit an error${rK}: ${VK.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43002: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      i: () => VK,
      m: () => XK
    });
    var pK = iK(43011),
      aK = iK(43017),
      AK = iK(1368);
    const XK = new pK.e("aiHelperMistralSafetyCheck"),
      VK = new aK.b((() => {
        XK.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: KK
          } = await iK.e(194).then((() => iK(11118)));
          return (0, AK.jsx)(KK, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            XK.set(!1)
          }
        }
      });
    async function rK() {
      return null !== await XK.refresh() ? XK.get() : null === XK.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await VK.ask(), XK.get())
    }
  },
  43017: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(42967);
    class aK {
      constructor(KK, wK) {
        this.accept = KK, this.popup = wK, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var KK, wK;
          const [{
            NotificationProvider: AK
          }, XK] = await Promise.all([Promise.resolve().then((() => iK(1854))), this.popup.notice()]), VK = AK.showPromptPopup({
            title: this.popup.title,
            subtitle: XK,
            confirmText: this.popup.confirmText,
            cancelText: null !== (KK = null === (wK = this.popup.optOut) || void 0 === wK ? void 0 : wK.cancelText) && void 0 !== KK ? KK : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: pK.b
          });
          this.closePopup = VK.tearDownNotification;
          const rK = await VK.getResult();
          if (!0 === rK) this.accept();
          else if (!1 === rK) {
            var aK;
            null === (aK = this.popup.optOut) || void 0 === aK || aK.decline()
          }
          return !0 === rK
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43067: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      f: () => pK
    });
    const pK = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function aK(KK, wK, iK) {
      return {
        key: KK,
        label: `Code block at ${wK.join(", ")}`,
        codeBlock: !0,
        pos: wK,
        canChangePos: iK
      }
    }
  },
  43062: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      h: () => AK,
      k: () => XK,
      o: () => aK
    });
    const pK = "code block",
      aK = "World Code/";

    function AK(KK) {
      return KK.trim().toLowerCase().startsWith(aK.toLowerCase())
    }

    function XK(KK) {
      return KK.trim().slice(aK.length).replace(/^\.?\//, "")
    }
  },
  43011: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      i: () => WK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(36);
    let XK = null;
    async function VK() {
      var KK, wK;
      return XK ??= Promise.resolve().then((() => iK(1403))).then((KK => KK.userContextManager)), null !== (KK = null === (wK = (await XK).peekCurrentUserContextOwner()) || void 0 === wK ? void 0 : wK.whamm) && void 0 !== KK ? KK : null
    }
    class rK {
      constructor(KK) {
        this.storageKey = KK, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = KK => (this.listen(), this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        })
      }
      get() {
        var KK, wK;
        return null === this.player ? null : null !== (KK = null !== (wK = this.unsaved.get(this.player)) && void 0 !== wK ? wK : this.readAnswers()[this.player]) && void 0 !== KK ? KK : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const KK = this.accountChanges,
          wK = await VK().catch((KK => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, KK), null)));
        return null !== wK && wK !== this.player && KK === this.accountChanges && (this.player = wK, this.notify()), this.get()
      }
      set(KK) {
        null !== this.player ? (AK.f.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: KK
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, KK), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const KK = AK.f.getItem(this.storageKey);
        return null !== KK && "object" === typeof KK ? KK : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), aK.m.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const KK of this.listeners) KK()
      }
    }

    function QK(KK) {
      return {
        answer: KK.get(),
        hasPlayer: null !== KK.getPlayer()
      }
    }

    function WK(KK) {
      const [wK, iK] = (0, pK.useState)((() => QK(KK)));
      return (0, pK.useEffect)((() => {
        const wK = KK.subscribe((() => {
          iK(QK(KK))
        }));
        return KK.refresh(), wK
      }), [KK]), wK
    }
  },
  43022: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => QK,
      h: () => WK,
      l: () => jK,
      m: () => UK,
      n: () => rK,
      q: () => vK,
      u: () => sK,
      w: () => tK
    });
    var pK = iK(59),
      aK = iK(36),
      AK = iK(96);
    class XK {
      constructor(KK, wK, iK) {
        let pK = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = KK, this.defaultValue = wK, this.parse = iK, this.canChange = pK, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var KK;
          null === this.value && (this.value = null !== (KK = this.parse(aK.f.getItem(this.storageKey))) && void 0 !== KK ? KK : this.defaultValue);
          return this.value
        }, this.set = KK => {
          this.value = KK, aK.f.setItem(this.storageKey, KK);
          for (const wK of this.listeners) wK(KK)
        }
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
    }

    function VK(KK) {
      return "boolean" === typeof KK ? KK : null
    }
    const rK = new XK("codeEditorLightMode", !1, VK),
      QK = new XK("codeEditorAiHints", !0, VK),
      WK = new XK("codeEditorAiKeySafetyCheck", !0, VK, AK.featureFlags.isOwnTopLevelSite),
      UK = new XK("codeEditorErrorNotes", !0, VK),
      vK = new XK("codeEditorLogNotes", !1, VK),
      sK = new XK("codeEditorWhatRan", !1, VK),
      jK = new XK("codeEditorConsoleShown", !0, VK);

    function tK(KK) {
      const [wK, iK] = (0, pK.useState)(KK.get);
      return (0, pK.useEffect)((() => {
        const wK = KK.subscribe(iK);
        return iK(KK.get()), wK
      }), [KK]), [wK, KK.set]
    }
  },
  42967: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = "CodeEditorPopup"
  },
  43026: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK,
      e: () => rK
    });
    var pK = iK(1854),
      aK = iK(43002),
      AK = iK(43022),
      XK = iK(42967);

    function VK(KK, wK, iK) {
      KK ? iK(!0) : pK.NotificationProvider.showPromptPopup({
        title: wK,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: XK.b
      }).getResult().then((KK => {
        !0 === KK && iK(!1)
      }))
    }

    function rK(KK) {
      VK(KK, "aiHelperSafetyCheck:offWarning", (KK => {
        aK.m.set(KK)
      }))
    }

    function QK(KK) {
      VK(KK, "codeEditorAiKeySafetyCheck:offWarning", AK.h.set)
    }
  },
  43042: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK,
      e: () => AK,
      h: () => XK
    });
    var pK = iK(42943);

    function aK(KK, wK) {
      return "errors" === wK ? (0, pK.o)(KK.kind) : "logs" !== wK || ("log" === KK.kind || "result" === KK.kind)
    }

    function AK(KK) {
      return "pending" === KK.verdict
    }

    function XK(KK) {
      return KK.findLast((KK => !AK(KK)))
    }
  },
  43052: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK
    });
    var pK = iK(42943);

    function aK(KK) {
      var wK;
      let {
        kind: iK,
        text: pK,
        callback: aK,
        codeBlock: AK,
        location: XK
      } = KK;
      return JSON.stringify([iK, null !== aK && void 0 !== aK ? aK : null, null !== AK && void 0 !== AK ? AK : null, XK ? [XK.path, XK.line, null !== (wK = XK.column) && void 0 !== wK ? wK : null] : null, pK])
    }
    class AK {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(KK, wK, iK, AK, XK, VK) {
        var rK, QK;
        const WK = function(KK, wK) {
            return "log" === KK ? wK.replace(/^Log: /, "") : "error" === KK ? wK.replace(pK.k, "") : wK
          }(iK.kind, AK),
          UK = null !== (rK = iK.repeats) && void 0 !== rK ? rK : 1,
          vK = null === (QK = iK.codeBlock) || void 0 === QK ? void 0 : QK.pos,
          sK = aK({
            kind: iK.kind,
            text: WK,
            callback: iK.callback,
            codeBlock: vK,
            location: iK.location
          }),
          jK = this.outputRunEntryIds.get(sK),
          tK = void 0 === jK ? -1 : KK.findIndex((KK => KK.id === jK));
        if (-1 !== tK) {
          const iK = {
            ...KK[tK],
            count: KK[tK].count + UK,
            lastAt: VK
          };
          return {
            entries: [...KK.slice(0, tK), iK, ...KK.slice(tK + 1)],
            runs: wK
          }
        }
        const RK = {
          id: this.nextEntryId++,
          kind: iK.kind,
          text: WK,
          ...void 0 !== iK.callback ? {
            callback: iK.callback
          } : {},
          ...vK ? {
            codeBlock: vK
          } : {},
          ...iK.location ? {
            location: iK.location
          } : {},
          count: UK,
          lastAt: VK,
          runId: XK
        };
        if (this.outputRunEntryIds.set(sK, RK.id), KK.length < 500) return {
          entries: [...KK, RK],
          runs: wK
        };
        const cK = [...KK, RK],
          PK = cK.findIndex((KK => {
            let {
              kind: wK
            } = KK;
            return !(0, pK.o)(wK)
          })),
          uK = -1 === PK ? 0 : PK,
          YK = cK[uK],
          qK = [...cK.slice(0, uK), ...cK.slice(uK + 1)],
          gK = aK(YK);
        return this.outputRunEntryIds.get(gK) === YK.id && this.outputRunEntryIds.delete(gK), {
          entries: qK,
          runs: wK.filter((KK => KK.id >= qK[0].runId))
        }
      }
    }
  },
  43045: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK,
      c: () => WK
    });
    var pK = iK(42943),
      aK = iK(3928),
      AK = iK(42725),
      XK = iK(43052),
      VK = iK(43042),
      rK = iK(43059);
    const QK = 2e4;
    const WK = new class {
      constructor(KK) {
        this.deps = KK, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new XK.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = KK => (this.listeners.add(KK), this.listen(), () => {
          this.listeners.delete(KK), this.stopIfUnheard()
        }), this.subscribeErrors = KK => (this.errorListeners.add(KK), this.listen(), () => {
          this.errorListeners.delete(KK), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), QK)
      }
      clear() {
        var KK, wK;
        this.entryMerger.forgetRepeats();
        const iK = null !== (KK = null === (wK = (0, VK.h)(this.state.runs)) || void 0 === wK ? void 0 : wK.id) && void 0 !== KK ? KK : 0,
          pK = this.state.runs.filter((KK => KK.id >= iK));
        this.setState({
          ...this.state,
          entries: [],
          runs: pK
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((KK => {
          this.addLine(KK)
        })), this.deps.source.subscribeActivity((KK => {
          this.addActivity(KK)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const KK of this.stopListening) KK();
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
      withoutEmptyRuns(KK) {
        const wK = (0, VK.h)(this.state.runs),
          iK = new Set(this.state.entries.map((KK => KK.runId)));
        return KK.filter((KK => (0, VK.e)(KK) || KK === wK || iK.has(KK.id)))
      }
      addRun(KK, wK) {
        this.armLeave();
        const iK = "pending" === KK,
          pK = this.withoutEmptyRuns(this.state.runs),
          aK = pK.findIndex(VK.e),
          AK = iK || -1 === aK ? pK.length : aK,
          XK = AK === pK.length ? this.nextRunId : pK[AK].id;
        this.nextRunId++;
        const rK = {
            id: XK,
            startedAt: this.deps.now(),
            verdict: KK,
            callbacks: [],
            mine: wK
          },
          QK = pK.slice(AK).map((KK => ({
            ...KK,
            id: KK.id + 1
          }))),
          WK = [...pK.slice(0, AK), rK, ...QK];
        return iK ? this.setState({
          ...this.state,
          runs: WK
        }) : this.beginOutputRun(WK, KK), XK
      }
      beginOutputRun(KK, wK) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: KK,
          activity: "notStarted" === wK ? this.state.activity : null
        })
      }
      updateRun(KK, wK) {
        const iK = this.state.runs.map((iK => iK.id === KK ? {
          ...iK,
          ...wK
        } : iK));
        this.setState({
          ...this.state,
          runs: iK
        })
      }
      answerRun(KK) {
        var wK, iK, pK;
        const aK = this.state.runs.at(-1),
          AK = (null === aK || void 0 === aK ? void 0 : aK.id) === this.lateRunId && "unchanged" === aK.verdict && this.deps.now() - aK.startedAt < 6e4,
          XK = null !== (wK = this.state.runs.findLast(VK.e)) && void 0 !== wK ? wK : AK ? aK : void 0;
        if (!XK) return null;
        this.lateRunId = null;
        const rK = null !== (iK = null === (pK = (0, VK.h)(this.state.runs)) || void 0 === pK ? void 0 : pK.callbacks) && void 0 !== iK ? iK : [];
        return this.beginOutputRun(this.state.runs.map((wK => wK === XK ? {
          ...wK,
          verdict: KK,
          callbacks: []
        } : (0, VK.e)(wK) ? {
          ...wK,
          verdict: "unchanged",
          callbacks: rK
        } : wK)), KK), XK.id
      }
      settleUnansweredRuns() {
        var KK, wK;
        const iK = this.deps.now(),
          pK = this.state.runs.filter((KK => (0, VK.e)(KK) && iK - KK.startedAt >= QK));
        if (0 === pK.length) {
          const KK = this.state.runs.find(VK.e);
          return void(KK && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), KK.startedAt + QK - iK))
        }
        const aK = null !== (KK = null === (wK = (0, VK.h)(this.state.runs)) || void 0 === wK ? void 0 : wK.callbacks) && void 0 !== KK ? KK : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = pK[pK.length - 1].id;
        const AK = this.state.runs.map((KK => pK.includes(KK) ? {
          ...KK,
          verdict: "unchanged",
          callbacks: aK
        } : KK));
        this.setState({
          ...this.state,
          runs: AK
        })
      }
      followLoad(KK, wK) {
        var iK;
        const pK = this.outputLoad;
        if (null !== pK && KK <= pK.load && (null !== pK.runId || !wK)) return this.outputLoad = {
          ...pK,
          started: pK.started || wK
        }, this.outputLoad;
        const aK = null === pK && !wK && !this.state.runs.some(VK.e) ? null : null !== (iK = this.answerRun("running")) && void 0 !== iK ? iK : this.addRun("running", !1);
        return this.outputLoad = {
          load: KK,
          runId: aK,
          started: wK
        }, this.outputLoad
      }
      addLine(KK) {
        var wK;
        let {
          content: iK,
          worldCodeOutput: AK
        } = KK;
        if (!AK) return;
        this.armLeave();
        const XK = void 0 === AK.load ? null : this.followLoad(AK.load, "started" === AK.kind);
        if ("started" === AK.kind) {
          var rK;
          if (XK && null !== XK.runId) this.updateRun(XK.runId, {
            verdict: "running",
            callbacks: null !== (rK = AK.callbacks) && void 0 !== rK ? rK : [],
            mine: !0 === AK.submittedByYou
          });
          return
        }
        const QK = "notStarted" === AK.kind || "error" === AK.kind && AK.callback === pK.g;
        XK && null !== XK.runId && QK && !XK.started ? this.updateRun(XK.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== AK.kind || null !== (null === XK || void 0 === XK ? void 0 : XK.runId) && (XK || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const WK = (0, aK.i)(iK),
          UK = (0, VK.h)(this.state.runs),
          vK = null !== (wK = null === UK || void 0 === UK ? void 0 : UK.id) && void 0 !== wK ? wK : 0,
          sK = (0, pK.o)(AK.kind),
          {
            entries: jK,
            runs: tK
          } = this.entryMerger.add(this.state.entries, this.state.runs, AK, WK, vK, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: jK,
            runs: tK
          }), sK) {
          var RK;
          const KK = {
            text: WK,
            runId: vK,
            mine: null !== (RK = null === UK || void 0 === UK ? void 0 : UK.mine) && void 0 !== RK && RK
          };
          for (const wK of this.errorListeners) wK(KK)
        }
      }
      addActivity(KK) {
        let {
          load: wK,
          windowMs: iK,
          callbacks: pK
        } = KK;
        if (this.armLeave(), this.followLoad(wK, !1).load !== wK) return;
        const aK = this.deps.now(),
          AK = {
            windowMs: iK,
            callbacks: pK.map((KK => {
              let {
                callback: wK,
                runs: iK,
                recentRuns: pK,
                errors: AK,
                ms: XK,
                lastRanMsAgo: VK
              } = KK;
              return {
                callback: wK,
                runs: iK,
                recentRuns: pK,
                errors: AK,
                ms: XK,
                lastRanAt: null === VK ? null : aK - VK
              }
            })).sort(((KK, wK) => KK.callback.localeCompare(wK.callback)))
          };
        this.setState({
          ...this.state,
          activity: AK
        })
      }
      setState(KK) {
        this.state = KK;
        for (const wK of this.listeners) wK()
      }
    }({
      source: new rK.e,
      onNextLeave: AK.b,
      now: Date.now,
      setTimeout: (KK, wK) => {
        window.setTimeout(KK, wK)
      }
    })
  },
  43059: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    var pK = iK(29);
    class aK {
      subscribeChat(KK) {
        return (0, pK.o)("chat", KK)
      }
      subscribeActivity(KK) {
        return (0, pK.o)("worldCodeCallbackActivity", KK)
      }
      subscribeRuns(KK) {
        return (0, pK.o)("codeBlockRun", KK)
      }
    }
  },
  42988: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => hK,
      D: () => vK,
      H: () => MK,
      L: () => LK,
      N: () => HK,
      R: () => JK,
      b: () => jK,
      d: () => rK,
      f: () => tK,
      h: () => NK,
      l: () => VK,
      m: () => WK,
      n: () => sK,
      r: () => RK,
      u: () => YK,
      x: () => bK
    });
    var pK = iK(4988),
      aK = iK(42981);
    const AK = "bloxd-world-code-directory-sync",
      XK = "handles",
      VK = "[INVALID SCHEMATIC PLACEHOLDER]";

    function rK(KK, wK) {
      return `${KK}::${wK}`
    }
    const QK = new Set(["node_modules", ".git"]);

    function WK() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function UK() {
      return new Promise(((KK, wK) => {
        const iK = indexedDB.open(AK, 1);
        iK.onupgradeneeded = () => {
          const KK = iK.result;
          KK.objectStoreNames.contains(XK) || KK.createObjectStore(XK)
        }, iK.onsuccess = () => {
          KK(iK.result)
        }, iK.onerror = () => {
          var KK;
          wK(null !== (KK = iK.error) && void 0 !== KK ? KK : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function vK(KK, wK) {
      const iK = await UK();
      try {
        await new Promise(((pK, aK) => {
          const AK = iK.transaction(XK, "readwrite");
          AK.objectStore(XK).put(wK, KK), AK.oncomplete = () => {
            pK()
          }, AK.onerror = () => {
            var KK;
            aK(null !== (KK = AK.error) && void 0 !== KK ? KK : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        iK.close()
      }
    }
    async function sK(KK) {
      const wK = await UK();
      try {
        return await new Promise(((iK, pK) => {
          const aK = wK.transaction(XK, "readonly").objectStore(XK).get(KK);
          aK.onsuccess = () => {
            var KK;
            iK(null !== (KK = aK.result) && void 0 !== KK ? KK : null)
          }, aK.onerror = () => {
            var KK;
            pK(null !== (KK = aK.error) && void 0 !== KK ? KK : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        wK.close()
      }
    }
    async function jK(KK) {
      const wK = await UK();
      try {
        await new Promise(((iK, pK) => {
          const aK = wK.transaction(XK, "readwrite");
          aK.objectStore(XK).delete(KK), aK.oncomplete = () => {
            iK()
          }, aK.onerror = () => {
            var KK;
            pK(null !== (KK = aK.error) && void 0 !== KK ? KK : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        wK.close()
      }
    }
    async function tK(KK) {
      const wK = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await KK.queryPermission(wK) || "granted" === await KK.requestPermission(wK)
    }
    async function RK(KK) {
      if (!WK()) return null;
      try {
        const wK = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await vK(KK, wK), wK
      } catch (wK) {
        if (function(KK) {
            return KK instanceof DOMException && "AbortError" === KK.name
          }(wK)) return null;
        throw wK
      }
    }

    function cK(KK) {
      return KK.startsWith(".") || QK.has(KK)
    }

    function PK(KK) {
      if (!KK) return !0;
      const wK = KK.split("/");
      for (const iK of wK)
        if ("" === iK || "." === iK || ".." === iK) return !1;
      return !0
    }
    async function uK(KK, wK, iK) {
      for await (const [AK, XK] of KK.entries()) {
        if ("directory" === XK.kind) {
          if (cK(AK)) continue;
          const KK = wK ? `${wK}/${AK}` : AK;
          if (!PK(KK)) continue;
          await uK(XK, KK, iK);
          continue
        }
        const KK = wK ? `${wK}/${AK}` : AK;
        if (!(0, pK.p)(KK) && !(0, aK.b)(KK)) continue;
        const VK = await XK.getFile();
        iK[KK] = (0, aK.b)(KK) ? await CK(VK) : await VK.text()
      }
    }
    async function YK(KK) {
      const wK = {};
      return await uK(KK, "", wK), wK
    }

    function qK(KK) {
      return !(!KK || KK !== KK.trim() || KK.startsWith("/") || KK.includes("\\") || KK.includes("\0")) && PK(KK)
    }
    async function gK(KK, wK, iK) {
      const pK = wK.split("/"),
        aK = pK[pK.length - 1];
      let AK = KK;
      for (let XK = 0; XK < pK.length - 1; XK++) AK = await AK.getDirectoryHandle(pK[XK], {
        create: iK
      });
      return {
        dir: AK,
        fileName: aK
      }
    }
    async function IK(KK, wK, iK) {
      if (!qK(wK)) throw new Error(`Refusing to write unsafe path: ${wK}`);
      const {
        dir: pK,
        fileName: aK
      } = await gK(KK, wK, !0), AK = await pK.getFileHandle(aK, {
        create: !0
      }), XK = await AK.createWritable();
      await XK.write(iK), await XK.close()
    }
    async function LK(KK, wK, iK) {
      const pK = await async function(KK, wK) {
        if (!qK(wK)) return null;
        try {
          const {
            dir: iK,
            fileName: pK
          } = await gK(KK, wK, !1), aK = await iK.getFileHandle(pK), AK = await aK.getFile();
          return await AK.text()
        } catch (iK) {
          if (iK instanceof DOMException && ("NotFoundError" === iK.name || "NotAllowedError" === iK.name)) return null;
          throw iK
        }
      }(KK, wK);
      pK !== iK && await IK(KK, wK, iK)
    }
    async function HK(KK, wK, iK) {
      if (!(0, pK.p)(wK) && !(0, aK.b)(wK)) throw new Error(`Refusing to write non-allowlisted path: ${wK}`);
      if ((0, aK.b)(wK)) {
        if (await DK(KK, wK) === VK) throw new Error(`Move the binary schematic ${wK} outside the linked folder before syncing its placeholder`)
      }
      await IK(KK, wK, iK)
    }
    async function hK(KK, wK) {
      if (!qK(wK)) throw new Error(`Refusing to remove unsafe path: ${wK}`);
      try {
        const {
          dir: iK,
          fileName: pK
        } = await gK(KK, wK, !1);
        await iK.removeEntry(pK)
      } catch (iK) {
        if (iK instanceof DOMException && ("NotFoundError" === iK.name || "NotAllowedError" === iK.name)) return;
        throw iK
      }
    }
    async function NK(KK, wK) {
      if (!qK(wK)) return null;
      try {
        const iK = wK.split("/");
        let pK = KK;
        for (const KK of iK) pK = await pK.getDirectoryHandle(KK);
        return pK
      } catch (iK) {
        if (iK instanceof DOMException && ("NotFoundError" === iK.name || "NotAllowedError" === iK.name)) return null;
        throw iK
      }
    }
    async function bK(KK, wK) {
      if ((0, pK.p)(wK) || (0, aK.b)(wK)) {
        if ((0, aK.b)(wK)) {
          if (await DK(KK, wK) === VK) throw new Error(`Refusing to remove a binary schematic: ${wK}`)
        }
        await hK(KK, wK)
      }
    }
    async function CK(KK) {
      if (KK.size > 64) return VK;
      const wK = await KK.text();
      return Array.from(wK).some((KK => {
        const wK = KK.charCodeAt(0);
        return wK < 9 || wK > 13 && wK < 32 || 65533 === wK
      })) ? VK : wK
    }
    async function DK(KK, wK) {
      try {
        const {
          dir: iK,
          fileName: pK
        } = await gK(KK, wK, !1);
        return await CK(await (await iK.getFileHandle(pK)).getFile())
      } catch (iK) {
        if (iK instanceof DOMException && "NotFoundError" === iK.name) return null;
        throw iK
      }
    }
    async function JK(KK, wK) {
      const iK = await YK(KK);
      for (const pK of Object.keys(iK)) pK in wK || (0, aK.b)(pK) || await bK(KK, pK);
      for (const [AK, XK] of Object.entries(wK))((0, pK.p)(AK) || (0, aK.b)(AK)) && await HK(KK, AK, XK)
    }

    function MK(KK, wK) {
      var iK, pK;
      let aK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AK = null !== (iK = aK.debounceMs) && void 0 !== iK ? iK : 300,
        XK = null !== (pK = aK.pollMs) && void 0 !== pK ? pK : 1e3;
      let VK = !1,
        rK = null,
        QK = null,
        WK = null;
      const UK = () => {
          VK || (rK && clearTimeout(rK), rK = setTimeout((() => {
            rK = null, vK()
          }), AK))
        },
        vK = async () => {
          if (!VK) try {
            if (!await tK(KK, "readwrite")) return;
            const iK = await YK(KK);
            VK || wK(iK)
          } catch (iK) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", iK)
          }
        };
      vK();
      const sK = window.FileSystemObserver;
      if (sK) try {
        WK = new sK((() => {
          UK()
        })), WK.observe(KK, {
          recursive: !0
        })
      } catch (jK) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", jK), WK = null
      }
      return WK || (QK = setInterval((() => {
        UK()
      }), XK)), () => {
        VK = !0, rK && clearTimeout(rK), QK && clearInterval(QK), WK && WK.disconnect()
      }
    }
  },
  42767: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => uK
    });
    var pK = iK(1574),
      aK = iK(59),
      AK = iK(78),
      XK = iK(1496),
      VK = iK(1340),
      rK = iK.n(VK),
      QK = iK(2477),
      WK = iK(1884),
      UK = iK(1591),
      vK = iK(2004),
      sK = iK(2309),
      jK = iK(1998),
      tK = iK(2319),
      RK = iK(1969),
      cK = iK(1368);
    const PK = 14;

    function uK(KK) {
      let {
        className: wK,
        triggerElementRef: iK,
        options: VK
      } = KK;
      const {
        t: uK
      } = (0, XK.C)(), [YK, qK] = (0, aK.useState)(!1), [gK, IK] = (0, aK.useState)({
        x: 0,
        y: 0
      }), LK = (0, aK.useRef)(null), HK = VK.filter((KK => !1 !== KK.show)), hK = (0, aK.useRef)(!1);
      return hK.current = HK.length > 0, (0, aK.useEffect)((() => {
        let KK = null;
        const wK = wK => {
            KK = {
              x: wK.clientX,
              y: wK.clientY
            }
          },
          pK = wK => {
            if (null === KK || !(0, jK.d)(KK, wK)) return;
            KK = null, hK.current && (0, tK.k)();
            const iK = PK * (0, QK.getRemInPx)();
            IK({
              x: Math.min(wK.clientX, window.innerWidth - iK - 5),
              y: wK.clientY
            }), qK((KK => !KK))
          },
          aK = KK => {
            var wK;
            null !== (wK = LK.current) && void 0 !== wK && wK.contains(KK.relatedTarget) || qK(!1)
          },
          AK = iK.current;
        return AK.addEventListener("pointerdown", wK), AK.addEventListener("pointerup", pK), AK.addEventListener("mouseleave", aK), () => {
          AK.removeEventListener("pointerdown", wK), AK.removeEventListener("pointerup", pK), AK.removeEventListener("mouseleave", aK)
        }
      }), [iK]), (0, aK.useEffect)((() => {
        if (YK) return (0, sK.e)("pointerdown", (KK => {
          !LK.current || LK.current.contains(KK.target) || iK.current.contains(KK.target) || qK(!1)
        }))
      }), [YK, iK]), (0, aK.useLayoutEffect)((() => {
        if (!YK || !LK.current) return;
        const KK = LK.current.getBoundingClientRect().height,
          wK = Math.max(5, window.innerHeight - KK - 5);
        gK.y > wK && IK({
          x: gK.x,
          y: wK
        })
      }), [YK, gK]), (0, UK.m)("popup", LK, (() => {
        qK(!1)
      }), YK), YK && 0 !== HK.length ? (0, AK.createPortal)((0, cK.jsx)(pK.d, {
        level: 3,
        surface: "raised",
        ref: LK,
        className: rK()("FloatingActions", {
          [wK]: wK
        }),
        style: {
          width: `${PK}rem`,
          top: gK.y,
          left: gK.x
        },
        children: HK.map((KK => {
          let {
            icon: wK,
            text: iK,
            onPointerDown: pK,
            analyticsClick: aK
          } = KK;
          return (0, cK.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: KK => {
              (0, tK.p)(), void 0 !== aK && (0, vK.reportAnalyticsClick)(aK), pK(KK), qK(!1), KK.stopPropagation()
            },
            children: [(0, cK.jsx)(WK.b, {
              name: wK
            }), (0, cK.jsx)("div", {
              children: uK(iK)
            })]
          }, iK)
        }))
      }), (0, RK.e)()) : null
    }
  },
  42775: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK
    });
    var pK = iK(2765),
      aK = iK(5021),
      AK = iK(42781),
      XK = iK(42790);
    const VK = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function rK(KK, wK) {
      return async () => function(KK, wK, iK) {
        return null === wK ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : wK.ok ? {
          message: {
            key: VK[KK.type]
          },
          next: iK
        } : {
          message: {
            fromServer: wK.message
          },
          next: null
        }
      }(KK, await (0, AK.e)(KK), wK())
    }

    function QK(KK) {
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
        run: rK({
          type: "ban",
          name: KK
        }, (() => function(KK) {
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
            run: rK({
              type: "unban",
              name: KK
            }, (() => null))
          }
        }(KK)))
      }
    }

    function WK(KK, wK) {
      if (null === KK) return [];
      const iK = [],
        pK = function(KK, wK) {
          var iK, pK;
          return null !== (iK = null !== (pK = KK.here.find((KK => KK.name === wK))) && void 0 !== pK ? pK : KK.away.find((KK => KK.name === wK))) && void 0 !== iK ? iK : null
        }(KK, wK);
      var AK, VK;
      null !== pK && void 0 !== pK && pK.can.kick && iK.push((AK = wK, VK = pK.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: rK({
          type: "kick",
          name: AK
        }, (() => VK ? QK(AK) : null))
      })), null !== pK && void 0 !== pK && pK.can.ban && iK.push(QK(wK));
      const WK = null !== pK && (0, XK.j)(pK).length > 0;
      let UK = "lobbyManageEntry:manageLobby";
      return WK && (UK = "none" === pK.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), iK.push({
        kind: "leave",
        icon: "users-gear",
        text: UK,
        destructive: !1,
        onClick: () => {
          (0, aK.f)({
            page: "players",
            focusName: wK,
            source: WK ? "profile_card_role" : "profile_card"
          })
        }
      }), iK
    }

    function UK(KK) {
      var wK;
      return WK(null !== (wK = pK.e.get("lobbyManage")) && void 0 !== wK ? wK : null, KK)
    }
  },
  42781: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      e: () => rK
    });
    var pK = iK(2004),
      aK = iK(2765),
      AK = iK(2742);
    const XK = 1e4;
    let VK = 0;

    function rK(KK) {
      const wK = ++VK;
      return new Promise((iK => {
        const VK = wK => {
            rK(), clearTimeout(QK), !1 === (null === wK || void 0 === wK ? void 0 : wK.ok) && (0, pK.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: KK.type
            }), iK(wK)
          },
          rK = aK.e.subscribe("lobbyManage", (KK => {
            const iK = function(KK, wK) {
              var iK;
              return null !== (iK = null === KK || void 0 === KK ? void 0 : KK.results.find((KK => KK.requestId === wK))) && void 0 !== iK ? iK : null
            }(KK, wK);
            null !== iK && VK(iK)
          })),
          QK = setTimeout((() => {
            VK(null)
          }), XK);
        AK.gameBridge.send("lobbyManage", {
          ...KK,
          requestId: wK
        })
      }))
    }
    const QK = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class WK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rK;
        this.onChange = KK, this.sendAction = wK, this.pending = new Map, this.statuses = new Map
      }
      send(KK, wK, iK) {
        var pK;
        return this.statuses.delete(wK), this.pending.set(wK, (null !== (pK = this.pending.get(wK)) && void 0 !== pK ? pK : 0) + 1), this.sendAction(KK).then((KK => {
          var pK;
          const aK = null !== KK && void 0 !== KK ? KK : {
              requestId: -1,
              ok: !1,
              message: QK
            },
            AK = (null !== (pK = this.pending.get(wK)) && void 0 !== pK ? pK : 1) - 1;
          AK > 0 ? this.pending.set(wK, AK) : this.pending.delete(wK);
          const XK = !aK.ok || aK.message.length > 0 ? aK.message : null === iK ? null : [iK];
          return null !== XK && this.statuses.set(wK, {
            ok: aK.ok,
            text: XK,
            until: Date.now() + 4e3
          }), this.onChange(), aK
        }))
      }
      show(KK, wK) {
        this.statuses.set(KK, {
          ...wK,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(KK) {
        for (const [wK, iK] of this.statuses) iK.until <= KK && this.statuses.delete(wK)
      }
      nextDeadline() {
        let KK = null;
        for (const iK of this.statuses.values()) {
          var wK;
          KK = Math.min(null !== (wK = KK) && void 0 !== wK ? wK : 1 / 0, iK.until)
        }
        return KK
      }
      statusOf(KK, wK) {
        const iK = this.statuses.get(KK);
        return !iK || iK.until <= wK ? null : {
          ok: iK.ok,
          text: iK.text
        }
      }
      isPending(KK) {
        return this.pending.has(KK)
      }
    }
  },
  42790: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => UK,
      h: () => WK,
      j: () => QK,
      n: () => XK,
      o: () => pK,
      p: () => AK
    });
    const pK = 2;

    function aK(KK, wK, iK) {
      const pK = KK.filter((KK => KK.name !== wK)),
        aK = pK.filter((KK => "none" === KK.role)).sort(((KK, wK) => wK.at - KK.at)),
        AK = pK.filter((KK => "none" !== KK.role)).sort(((KK, wK) => iK.indexOf(KK.role) - iK.indexOf(wK.role) || wK.at - KK.at));
      return [...KK.some((KK => KK.name === wK)) && null !== wK ? [wK] : [], ...[...aK, ...AK].map((KK => KK.name))]
    }

    function AK(KK, wK) {
      const iK = KK.banned.map((KK => KK.name)),
        pK = new Set(iK);
      return {
        here: aK(KK.here, wK, KK.roles.map((KK => KK.role))),
        away: KK.away.filter((KK => !pK.has(KK.name))).map((KK => KK.name)),
        banned: iK
      }
    }

    function XK(KK, wK, iK) {
      const pK = new Set([...KK.here, ...KK.away, ...KK.banned]),
        aK = AK(wK, iK),
        XK = wK => {
          const iK = aK[wK].filter((KK => !pK.has(KK)));
          for (const KK of iK) pK.add(KK);
          return [...KK[wK], ...iK]
        };
      return {
        here: XK("here"),
        away: XK("away"),
        banned: XK("banned")
      }
    }

    function VK(KK, wK) {
      const iK = KK.here.find((KK => KK.name === wK));
      if (iK) return {
        section: "here",
        player: iK
      };
      const pK = KK.banned.find((KK => KK.name === wK));
      if (pK) return {
        section: "banned",
        bannedAt: pK.at
      };
      const aK = KK.away.find((KK => KK.name === wK));
      return aK ? {
        section: "away",
        player: aK
      } : {
        section: "gone"
      }
    }
    const rK = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function QK(KK) {
      const wK = KK.can.roles.filter((wK => "none" !== wK || "none" !== KK.role));
      return wK.some((wK => wK !== KK.role)) ? wK : []
    }

    function WK(KK, wK) {
      if ("banned" === KK.section) return {
        ...rK,
        unban: !0
      };
      if ("gone" === KK.section) return rK;
      const {
        player: iK
      } = KK, pK = "here" === KK.section, aK = QK(iK), AK = pK && wK && null !== iK.gamemode && iK.can.gamemode;
      return {
        gamemode: AK,
        roles: aK,
        fixedRole: 0 !== aK.length || "none" === iK.role && !AK ? null : iK.role,
        kick: pK && iK.can.kick,
        ban: iK.can.ban,
        unban: !1
      }
    }

    function UK(KK, wK) {
      return KK.here.filter((KK => KK.name !== wK && "none" === KK.role && KK.can.kick)).length
    }
  },
  42995: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      g: () => VK
    });
    var pK = iK(59),
      aK = iK(4996),
      AK = iK(42781);

    function XK() {
      const KK = (0, aK.h)("lobbyManage"),
        [wK, iK] = (0, pK.useReducer)((KK => KK + 1), 0),
        [XK] = (0, pK.useState)((() => new AK.c(iK)));
      return (0, pK.useEffect)((() => {
        const KK = XK.nextDeadline();
        if (null === KK) return;
        const wK = setTimeout((() => {
          XK.expire(Date.now()), iK()
        }), Math.max(0, KK - Date.now()));
        return () => {
          clearTimeout(wK)
        }
      })), (0, pK.useMemo)((() => null === KK ? null : {
        state: KK,
        send: (KK, wK, pK) => {
          const aK = XK.send(KK, wK, null !== pK && void 0 !== pK ? pK : null);
          return iK(), aK
        },
        statusOf: KK => XK.statusOf(KK, Date.now()),
        showStatus: (KK, wK) => {
          XK.show(KK, wK)
        },
        isPending: KK => XK.isPending(KK)
      }), [KK, wK, XK])
    }

    function VK() {
      const [KK, wK] = (0, pK.useState)(new Map);
      return {
        get: wK => KK.get(wK),
        hold: (0, pK.useCallback)(((KK, iK, pK) => {
          wK((wK => new Map(wK).set(KK, iK))), pK.then((() => {
            wK((wK => {
              const iK = new Map(wK);
              return iK.delete(KK), iK
            }))
          }))
        }), [])
      }
    }
  },
  39428: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      e: () => jK
    });
    var pK = iK(59),
      aK = iK(1854),
      AK = iK(1496),
      XK = iK(1988),
      VK = iK(7142),
      rK = iK(8751),
      QK = iK(1574),
      WK = iK(1606),
      UK = iK(1368);

    function vK(KK) {
      let {
        loading: wK,
        schematics: iK,
        onSchematicPicked: pK,
        selectedSchematicIdList: aK = [],
        disableAutoExport: rK
      } = KK;
      const {
        t: QK
      } = (0, AK.C)();
      return (0, UK.jsxs)("div", {
        className: "SchematicList",
        children: [wK && (0, UK.jsx)(XK.e, {}), !wK && 0 === iK.length && (0, UK.jsx)("div", {
          className: "NoSchematicsText",
          children: QK("worldBuilder:noSavedSchematic")
        }), !wK && iK.map((KK => (0, UK.jsx)(VK.i, {
          source: {
            type: "schematic",
            schematic: KK
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pK(KK)
          },
          isSelected: aK.includes(KK.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: KK.isAutoExported && rK,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, KK.schematicId)))]
      })
    }

    function sK(KK) {
      let {
        ownedSchematics: wK,
        currentWorldSchematicId: iK,
        onClose: aK
      } = KK;
      const {
        t: XK
      } = (0, AK.C)(), [VK, sK] = (0, pK.useState)(null);
      return (0, UK.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === VK && (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)(WK.d, {
            role: "heading",
            "aria-level": 1,
            children: XK("worldBuilder:schematicList")
          }), (0, UK.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, UK.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: XK("worldBuilder:clickSchematicForOptions")
            }), (0, UK.jsx)(QK.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, UK.jsx)(vK, {
                loading: !1,
                schematics: wK,
                onSchematicPicked: KK => {
                  sK(KK)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== VK && (0, UK.jsx)(rK.h, {
          schematic: VK,
          inSourceWorld: VK.schematicId === iK,
          onSchematicUpdate: KK => {
            sK(KK)
          },
          onClose: () => {
            sK(null), aK()
          }
        })]
      })
    }

    function jK(KK) {
      let {
        ownedSchematics: wK,
        currentWorldSchematicId: iK,
        onClose: pK
      } = KK;
      aK.NotificationProvider.showCustomPopup({
        body: KK => (0, UK.jsx)(sK, {
          ownedSchematics: wK,
          currentWorldSchematicId: iK,
          onClose: KK
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pK,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39565: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => LK,
      h: () => gK,
      l: () => IK,
      p: () => jK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(78),
      VK = iK(1865),
      rK = iK(1974),
      QK = iK(1862),
      WK = iK(1591),
      UK = iK(1496),
      vK = iK(39573),
      sK = iK(1368);

    function jK(KK) {
      const [wK, iK] = (0, AK.useState)((() => (0, vK.r)(KK)));
      return (0, AK.useEffect)((() => (iK((0, vK.r)(KK)), (0, vK.Q)((() => {
        iK((0, vK.r)(KK))
      })))), [KK]), wK
    }

    function tK(KK, wK) {
      "function" === typeof KK ? KK(wK) : KK && (KK.current = wK)
    }

    function RK(KK) {
      let {
        tutorial: wK,
        step: iK,
        enabled: pK = !0
      } = KK;
      const aK = jK(wK);
      return pK && aK === iK
    }

    function cK(KK, wK) {
      const iK = (0, vK.v)(KK),
        pK = iK.indexOf(wK);
      return !iK.slice(pK + 1).some((wK => (0, vK.F)(KK, wK)))
    }

    function PK(KK, wK, iK, pK) {
      let {
        tutorial: aK,
        step: AK,
        waitForClick: XK = !1,
        onPrevious: VK
      } = KK;
      const rK = wK && (0, vK.C)(aK, AK),
        QK = wK && !cK(aK, AK),
        UK = XK ? pK : iK;
      let sK = null;
      rK ? sK = () => {
        null === VK || void 0 === VK || VK(), (0, vK.y)(aK, AK)
      } : QK && (sK = () => {
        (0, vK.n)(aK)
      }), (0, WK.m)("popup", null !== UK && void 0 !== UK ? UK : iK, sK, wK && null !== UK, null, rK ? void 0 : "controller:menusSkipTutorial")
    }

    function uK(KK) {
      let {
        tutorial: wK,
        step: iK,
        text: pK,
        waitForClick: aK = !1,
        onPrevious: AK
      } = KK;
      const {
        t: XK
      } = (0, UK.C)(), VK = cK(wK, iK);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialStepText",
          children: pK
        }), (0, sK.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, vK.C)(wK, iK) && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === AK || void 0 === AK || AK(), (0, vK.y)(wK, iK)
            },
            children: XK("tutorial:back")
          }), !aK && (0, sK.jsx)(rK.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.h)(iK)
            },
            padDefaultFocus: !0,
            children: XK(VK ? "tutorial:done" : "tutorial:next")
          }), !VK && (0, sK.jsx)(rK.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, vK.n)(wK)
            },
            children: XK("tutorial:skip")
          })]
        })]
      })
    }
    const YK = 6;

    function qK(KK) {
      let {
        rect: wK,
        margin: iK
      } = KK;
      const pK = Math.max(0, wK.top - iK),
        aK = wK.bottom + iK,
        AK = Math.max(0, wK.left - iK),
        XK = wK.right + iK;
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aK,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: 0,
            width: AK,
            height: aK - pK
          }
        }), (0, sK.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pK,
            left: XK,
            right: 0,
            height: aK - pK
          }
        })]
      })
    }

    function gK(KK) {
      let {
        target: wK,
        placement: iK,
        boxRef: pK,
        className: rK,
        spotlight: WK = !0,
        spotlightMargin: UK = YK,
        children: vK
      } = KK;
      const {
        getArrowProps: jK,
        getTooltipProps: tK,
        setTooltipRef: RK,
        setTriggerRef: cK,
        update: PK
      } = (0, VK.e)({
        placement: iK,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, UK]
      });
      (0, AK.useLayoutEffect)((() => {
        cK(wK)
      }), [wK, cK]);
      const uK = function(KK, wK) {
        const [iK, pK] = (0, AK.useState)(null);
        return (0, AK.useEffect)((() => {
          if (!wK || !KK) return void pK(null);
          let iK = 0,
            aK = null;
          const AK = () => {
            const wK = KK.getBoundingClientRect();
            aK && wK.left === aK.left && wK.top === aK.top && wK.width === aK.width && wK.height === aK.height || (aK = wK, pK(wK)), iK = requestAnimationFrame(AK)
          };
          return AK(), () => {
            cancelAnimationFrame(iK)
          }
        }), [KK, wK]), iK
      }(wK, WK);
      (0, AK.useEffect)((() => {
        null === PK || void 0 === PK || PK()
      }), [uK, PK]), (0, AK.useEffect)((() => {
        if (WK || !wK || !PK) return;
        const KK = new ResizeObserver((() => {
          PK()
        }));
        return KK.observe(wK), wK.parentElement && KK.observe(wK.parentElement), () => {
          KK.disconnect()
        }
      }), [wK, WK, PK]), (0, AK.useEffect)((() => {
        WK && (null === wK || void 0 === wK || wK.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [wK, WK]);
      const gK = (0, AK.useCallback)((KK => {
        RK(KK), pK && (pK.current = KK)
      }), [RK, pK]);
      return (0, XK.createPortal)((0, sK.jsxs)(sK.Fragment, {
        children: [uK && (0, sK.jsx)(qK, {
          rect: uK,
          margin: UK
        }), (0, sK.jsxs)("div", {
          ref: gK,
          ...tK({
            className: aK()("tooltip-container SmallTextLight TutorialStep", rK)
          }),
          children: [vK, (0, sK.jsx)("div", {
            ...jK({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, QK.i)())
    }
    const IK = (0, AK.forwardRef)((function(KK, wK) {
      let {
        placement: iK = "right",
        children: pK,
        ...aK
      } = KK;
      const XK = RK(aK),
        VK = (0, AK.useRef)(null),
        rK = (0, AK.useRef)(null);
      PK(aK, XK, VK, rK);
      const [QK, WK] = (0, AK.useState)(null), UK = pK.ref, vK = (0, AK.useCallback)((KK => {
        rK.current = KK, WK(KK), tK(wK, KK), tK(UK, KK)
      }), [wK, UK]);
      return (0, sK.jsxs)(sK.Fragment, {
        children: [(0, AK.cloneElement)(pK, {
          ref: vK
        }), XK && (0, sK.jsx)(gK, {
          target: QK,
          placement: iK,
          boxRef: VK,
          children: (0, sK.jsx)(uK, {
            ...aK
          })
        })]
      })
    }));

    function LK(KK) {
      const wK = RK(KK),
        iK = (0, AK.useRef)(null);
      return PK(KK, wK, iK, null), wK ? (0, XK.createPortal)((0, sK.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, sK.jsx)("div", {
          ref: iK,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, sK.jsx)(uK, {
            ...KK
          })
        })
      }), (0, QK.i)()) : null
    }
  },
  42951: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(2773),
      aK = iK(2765),
      AK = iK(2742);

    function XK() {
      var KK, wK;
      const iK = null === (KK = aK.e.get("shopInfo")) || void 0 === KK || null === (wK = KK[pK.r]) || void 0 === wK ? void 0 : wK.items[pK.t];
      !iK || iK.hidden ? AK.gameBridge.send("sendChatMessage", {
        EX: "//export",
        channelName: null
      }) : AK.gameBridge.send("buyShopItem", {
        categoryKey: pK.r,
        itemKey: pK.t,
        userInput: ""
      })
    }
  },
  39573: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => DK,
      F: () => HK,
      J: () => dK,
      M: () => fK,
      N: () => eK,
      P: () => OK,
      Q: () => oK,
      e: () => rK,
      h: () => bK,
      j: () => VK,
      n: () => MK,
      r: () => hK,
      v: () => gK,
      y: () => JK
    });
    var pK = iK(36);
    const aK = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      AK = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      XK = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      VK = AK.filter((KK => "docsButton" !== KK)),
      rK = XK.filter((KK => "aiHelperButton" !== KK)),
      QK = "codeEditorTutorials",
      WK = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      UK = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let vK = null,
      sK = null;
    const jK = new Set,
      tK = new Set;
    let RK = null;
    const cK = new Set,
      PK = new Set;

    function uK() {
      PK.forEach((KK => {
        KK()
      }))
    }

    function YK() {
      if (!vK) {
        const KK = pK.f.getItem(QK);
        vK = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof KK && null !== KK ? KK : {}
        }
      }
      return vK
    }

    function qK(KK) {
      const wK = YK();
      wK[KK] || (vK = {
        ...wK,
        [KK]: !0
      }, pK.f.setItem(QK, vK))
    }

    function gK(KK) {
      return "docsOverview" === KK ? AK : "aiHelperOverview" === KK ? XK : sK ? aK[sK] : []
    }

    function IK(KK) {
      return ("worldCodeButton" !== KK || !YK().worldCodeIntroShown) && !cK.has(KK)
    }

    function LK(KK) {
      var wK;
      return (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK ? RK.stepsDone : jK
    }

    function HK(KK, wK) {
      if (! function(KK) {
          return RK ? RK.name === KK : "welcome" === KK
        }(KK) || !IK(wK) || LK(KK).has(wK)) return !1;
      if (RK) return !0;
      const iK = WK[wK];
      return iK ? !YK()[iK] || tK.has(wK) : !YK()[UK[KK]]
    }

    function hK(KK) {
      var wK;
      return null !== (wK = gK(KK).find((wK => HK(KK, wK)))) && void 0 !== wK ? wK : null
    }

    function NK(KK) {
      var wK;
      qK(UK[KK]), (null === (wK = RK) || void 0 === wK ? void 0 : wK.name) === KK && (RK = null)
    }

    function bK(KK) {
      const wK = (RK ? [RK.name] : ["welcome", "docsOverview"]).find((wK => hK(wK) === KK));
      if (!wK) return;
      LK(wK).add(KK);
      const iK = WK[KK];
      iK && (qK(iK), RK || tK.add(KK)), null === hK(wK) && NK(wK), uK()
    }

    function CK(KK, wK) {
      const iK = gK(KK),
        pK = LK(KK);
      for (let aK = iK.indexOf(wK) - 1; aK >= 0; aK--)
        if (pK.has(iK[aK]) && IK(iK[aK])) return iK[aK];
      return null
    }

    function DK(KK, wK) {
      return null !== CK(KK, wK)
    }

    function JK(KK, wK) {
      const iK = CK(KK, wK);
      iK && (LK(KK).delete(iK), uK())
    }

    function MK(KK) {
      NK(KK), "welcome" === KK && gK("welcome").forEach((KK => {
        const wK = WK[KK];
        wK && qK(wK)
      })), uK()
    }

    function OK(KK) {
      RK = {
        name: KK,
        stepsDone: new Set
      }, uK()
    }

    function dK() {
      (RK || 0 !== jK.size || 0 !== tK.size) && (RK = null, jK.clear(), tK.clear(), uK())
    }

    function fK(KK, wK) {
      const iK = wK ? KK : sK === KK ? null : sK;
      iK !== sK && (sK = iK, uK())
    }

    function eK(KK, wK) {
      cK.has(KK) === wK && (wK ? cK.delete(KK) : cK.add(KK), uK())
    }

    function oK(KK) {
      return PK.add(KK), () => {
        PK.delete(KK)
      }
    }
  },
  42153: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => WK,
      B: () => UK,
      D: () => uK,
      F: () => cK,
      G: () => PK,
      I: () => qK,
      c: () => aK,
      f: () => jK,
      g: () => XK,
      k: () => tK,
      o: () => YK,
      q: () => vK,
      s: () => gK,
      w: () => AK
    });
    var pK = iK(2708);
    const aK = [{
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

    function AK(KK) {
      return (0, pK.k)(KK.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function XK(KK, wK) {
      const {
        numLines: iK,
        charsPerLine: pK
      } = aK[wK];
      return LK(KK, iK, pK, !1)
    }
    const VK = 7 / 8,
      rK = .25,
      QK = 8;

    function WK(KK, wK) {
      return {
        width: Math.min(KK, QK) - 2 * rK,
        height: Math.min(wK, QK) - 2 * rK
      }
    }

    function UK(KK, wK, iK) {
      const pK = WK(KK, wK),
        {
          numLines: AK,
          charsPerLine: XK
        } = aK[iK];
      return {
        numLines: Math.max(1, Math.floor(AK / VK * pK.height)),
        charsPerLine: Math.max(1, Math.floor(XK * pK.width))
      }
    }

    function vK(KK, wK, iK, pK) {
      const {
        numLines: aK,
        charsPerLine: AK
      } = UK(iK, pK, wK);
      return LK(KK, aK, AK, !1)
    }
    const sK = Math.max(...aK.map(((KK, wK) => {
        const {
          numLines: iK,
          charsPerLine: pK
        } = UK(QK, QK, wK);
        return iK * (3 * pK + 1)
      }))),
      jK = (Math.max(17e3, sK + 1e3), 32e3);

    function tK(KK) {
      return KK.slice(0, jK)
    }
    const RK = 512e3,
      cK = 64,
      PK = RK;

    function uK(KK) {
      const wK = Math.max(0, PK - KK);
      return Math.min(RK, wK)
    }

    function YK(KK, wK) {
      return KK.slice(0, uK(wK))
    }
    const qK = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      BX: {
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

    function gK(KK, wK) {
      const {
        numLines: iK,
        charsPerLine: pK
      } = qK[wK];
      return LK(KK, iK, pK, !1)
    }

    function IK(KK, wK) {
      var iK;
      return (null !== (iK = KK.codePointAt(wK)) && void 0 !== iK ? iK : 0) > 65535
    }

    function LK(KK, wK, iK, pK, aK) {
      (aK || pK) && (KK = KK.slice(0, null !== aK && void 0 !== aK ? aK : wK * iK));
      const AK = KK.split("\n");
      if (AK.length > wK && AK.splice(wK, AK.length - wK), !pK)
        for (let XK = 0; XK < AK.length; XK++) {
          const KK = AK[XK];
          if (KK.length > iK) {
            const pK = iK > 1 && IK(KK, iK - 1) ? iK - 1 : iK;
            AK[XK] = KK.substring(0, pK), AK.length < wK && AK.splice(XK + 1, 0, KK.substring(pK))
          }
        }
      return AK.join("\n")
    }
  },
  43034: (KK, wK, iK) => {
    function pK(KK, wK) {
      return null === KK || null === wK ? KK === wK : KK[0] === wK[0] && KK[1] === wK[1] && KK[2] === wK[2]
    }

    function aK(KK) {
      return [KK[0] + .5, KK[1] + .5, KK[2] + .5]
    }
    iK.d(wK, {
      d: () => aK,
      h: () => pK
    })
  },
  42959: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      d: () => VK
    });
    const pK = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      aK = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      AK = {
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
      XK = {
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
      VK = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: pK.files,
          dependencies: pK.dependencies,
          bundledSource: pK.bundledSource,
          types: pK.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: aK.files,
          dependencies: aK.dependencies,
          bundledSource: aK.bundledSource,
          types: aK.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: AK.files,
          dependencies: AK.dependencies,
          bundledSource: AK.bundledSource,
          types: AK.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: XK.files,
          dependencies: XK.dependencies,
          bundledSource: XK.bundledSource,
          types: XK.types
        }
      };

    function rK(KK) {
      const wK = [],
        iK = new Set,
        pK = KK => {
          if (iK.has(KK)) return;
          const aK = VK[KK];
          if (aK) {
            iK.add(KK);
            for (const KK of aK.dependencies) pK(KK);
            wK.push(KK)
          }
        };
      for (const aK of KK) pK(aK);
      return wK
    }
  },
  42973: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      i: () => VK,
      l: () => XK,
      m: () => AK,
      q: () => QK,
      t: () => WK,
      u: () => jK,
      x: () => sK,
      z: () => vK
    });
    var pK = iK(722);
    const aK = ["quickjs", "ses"];

    function AK(KK) {
      return aK.includes(KK)
    }

    function XK(KK) {
      return KK === pK.d || KK === pK.e
    }

    function VK(KK, wK) {
      return KK === pK.d && wK === pK.e || KK === pK.e && wK === pK.d
    }

    function rK(KK) {
      const wK = pK.e in KK,
        iK = pK.d in KK;
      return wK && iK ? null : wK ? pK.e : iK ? pK.d : null
    }

    function QK(KK, wK, iK) {
      const pK = `${wK}/`;
      return KK.filter((KK => KK.startsWith(pK))).map((KK => [KK, `${iK}/${KK.slice(pK.length)}`]))
    }

    function WK(KK, wK) {
      let iK = 0;
      for (const [pK, aK] of Object.entries(KK)) pK !== wK && (iK += aK.length);
      return iK
    }
    const UK = "@plugins/";

    function vK(KK) {
      return `${UK}${KK}`
    }

    function sK(KK, wK) {
      return `/node_modules/@plugins/${KK}/${wK}`
    }

    function jK(KK) {
      if (!KK.startsWith(UK)) return null;
      const wK = KK.slice(UK.length);
      return function(KK) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(KK)
      }(wK) ? wK : null
    }
  },
  42981: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      d: () => aK,
      e: () => XK,
      i: () => rK,
      j: () => AK
    });
    var pK = iK(4988);
    const aK = 5,
      AK = "[SCHEMATIC]",
      XK = 1024e4;

    function VK(KK) {
      return KK.endsWith(".bloxdschem") && (0, pK.p)(KK.slice(0, -11) + ".ts") && KK.length <= 64
    }

    function rK(KK) {
      return Object.fromEntries(Object.keys(KK).map((KK => [KK, AK])))
    }
  },
  42797: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);