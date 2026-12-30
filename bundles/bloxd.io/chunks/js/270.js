export const id = 270;
export const ids = [270];
export const modules = {
  42819: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(3948),
      Ow = xw(17),
      Ww = xw(3344),
      Sw = xw(3417),
      Cw = xw(2875),
      Hw = xw(14),
      bw = xw(2797),
      mw = xw(42826),
      Dw = xw(3450),
      Yw = xw(3957),
      tw = xw(3843),
      Mw = xw(3788),
      nw = xw(3783),
      Vw = xw(3866),
      Iw = xw(42830),
      Nw = xw(3322),
      Pw = xw(2877),
      yw = xw(42846);
    const Ew = 15e3,
      fw = 6e4;
    xw(42851);
    var Jw = xw(1446);

    function pw(ww) {
      for (let xw = ww.length - 1; xw >= 0; xw--) {
        const sw = "string" === typeof(dw = ww[xw]) ? dw : "str" in dw && "string" === typeof dw.str ? dw.str : "";
        if ("" !== sw.trim()) return sw
      }
      var dw;
      return ""
    }

    function Tw(ww) {
      let {
        messages: dw,
        reportedPlayers: xw,
        linesLimited: Kw = !1
      } = ww;
      const ow = function(ww, dw) {
        const [xw, Kw] = (0, sw.useState)(null), [ow, vw] = (0, sw.useState)(0);
        (0, sw.useEffect)((() => {
          if (dw) return (0, yw.p)((() => {
            Kw(performance.now())
          }))
        }), [dw]);
        const Ow = performance.now(),
          Ww = null !== xw && Ow - xw < fw,
          Sw = Math.min(Ww ? 6 : 3, ww.length);
        let Cw = 0;
        for (; Cw < Sw && Ow - ww[Cw].receivedAt < Ew;) Cw++;
        const Hw = Cw > 0 ? ww[Cw - 1].receivedAt + Ew : 1 / 0,
          bw = Math.min(Hw, Ww ? xw + fw : 1 / 0);
        return (0, sw.useEffect)((() => {
          if (!dw || bw === 1 / 0) return;
          const ww = setTimeout((() => {
            vw((ww => ww + 1))
          }), Math.max(0, Math.ceil(bw - performance.now())));
          return () => {
            clearTimeout(ww)
          }
        }), [dw, bw, ow]), dw ? Cw : void 0
      }(dw, Kw);
      return (0, Jw.jsx)(Jw.Fragment, {
        children: dw.map(((ww, dw) => (0, Jw.jsx)(Uw, {
          message: ww,
          reportedPlayers: xw,
          hidden: void 0 !== ow && dw >= ow
        }, ww.clientChatMsgId)))
      })
    }
    const Uw = (0, sw.memo)((function(ww) {
      var dw;
      let {
        message: xw,
        reportedPlayers: Kw,
        hidden: yw
      } = ww;
      const Ew = (0, sw.useRef)(null),
        [fw] = (0, sw.useState)(Nw.j),
        Tw = (0, sw.useRef)(!1);
      Tw.current ||= yw;
      const {
        author: Uw
      } = xw, iw = null === Uw || void 0 === Uw ? void 0 : Uw.id, aw = null !== (dw = null === Uw || void 0 === Uw ? void 0 : Uw.name) && void 0 !== dw ? dw : void 0, Aw = (0, Cw.e)(aw), jw = null !== Uw && void 0 !== Uw && Uw.profileEffect ? Dw.e[Uw.profileEffect] : void 0, hw = null !== Uw && !Uw.local, {
        worldCodeLineId: qw
      } = xw, uw = (0, Pw.j)("hiddenPlayerNames", (ww => (0, Yw.l)(hw, aw, ww))), rw = null === xw.serverChatMsgId || null === Uw ? null : {
        text: pw(xw.content),
        hiddenFromReplay: xw.hiddenFromReplay,
        serverChatMsgId: xw.serverChatMsgId,
        authorId: Uw.id
      }, lw = (0, Sw.j)(hw && null !== aw && void 0 !== aw ? aw : null), kw = (0, nw.i)(Ew);
      (0, sw.useEffect)((() => () => {
        nw.e.closeIfOwner(Ew)
      }), []);
      const Qw = null !== Uw && null !== qw,
        Rw = [];
      hw && null !== rw && !Kw.includes(iw) && Rw.push({
        icon: "flag",
        text: Qw ? "general:reportPlayer" : "general:report",
        onClick: () => {
          Ow.m.Mb("OpenReportMenu", {
            playerEId: iw,
            playerName: aw,
            yO: rw,
            serverChatMsgId: rw.serverChatMsgId
          })
        }
      }), null !== qw && Rw.push({
        icon: "flag",
        text: Qw ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          Ow.m.Mb("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            yO: {
              text: (0, vw.c)(xw.content),
              hiddenFromReplay: xw.hiddenFromReplay
            },
            serverChatMsgId: qw
          })
        }
      });
      const zw = hw && void 0 !== aw ? (0, Vw.b)(lw, aw, rw) : [];
      return (0, Jw.jsxs)("div", {
        ref: Ew,
        className: ow()("MessageWrapper", {
          ChatMsgSelectWrapper: iw,
          Still: fw || Tw.current,
          HiddenLine: yw
        }),
        "data-replay-hidden": xw.hiddenFromReplay ? "" : void 0,
        onContextMenu: uw ? ww => {
          (0, tw.d)(Ew, ww, {
            ...(0, Yw.k)(iw, aw),
            showLocation: !1,
            status: null,
            extraActions: Rw,
            moderationActions: (0, Iw.e)(aw),
            friendRequestSource: "chat"
          }, Hw.c.get("isTouchScreen"))
        } : void 0,
        onPointerDown: uw ? ww => {
          (0, Mw.e)(ww, (() => (0, Yw.k)(iw, aw).playerSocialPreview))
        } : void 0,
        children: [jw && (0, Jw.jsx)(jw, {
          className: "ChatMessageBackground",
          simple: !0
        }), (hw || null !== qw) && !kw && (0, Jw.jsx)(mw.c, {
          className: "ChatFloatingActions",
          triggerElementRef: Ew,
          options: [...Rw.map((ww => {
            let {
              icon: dw,
              text: xw,
              onClick: sw
            } = ww;
            return {
              icon: dw,
              text: xw,
              onPointerDown: sw
            }
          })), ...zw, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: ww => {
              (0, Ww.o)(aw, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: uw && "blocked" !== lw
          }]
        }), (0, Jw.jsx)(bw.c, {
          text: xw.content,
          friendBadgeFor: Aw ? aw : void 0
        }, xw.clientChatMsgId)]
      }, xw.clientChatMsgId)
    }))
  },
  42988: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      CodeEditor: () => bK
    });
    var sw = xw(66),
      Kw = xw(6096),
      ow = xw(17),
      vw = xw(2038),
      Ow = xw(2826),
      Ww = xw(42994),
      Sw = xw(43015),
      Cw = xw(2877),
      Hw = xw(4242),
      bw = xw(1481),
      mw = xw(1649),
      Dw = xw(7621),
      Yw = xw(4993),
      tw = xw(2053),
      Mw = xw(106),
      nw = xw(2805),
      Vw = xw(2059),
      Iw = xw(1412),
      Nw = xw.n(Iw),
      Pw = xw(1567),
      yw = xw(801),
      Ew = xw(821),
      fw = xw(4987),
      Jw = xw(43033),
      pw = xw(156),
      Tw = xw(42243),
      Uw = xw(161),
      iw = xw(1943),
      aw = xw(1904),
      Aw = xw(1897),
      jw = xw(3765),
      hw = xw(1446);

    function qw(ww) {
      let {
        peers: dw
      } = ww;
      const [xw, Kw] = (0, sw.useState)(null), ow = (0, Cw.k)("players"), vw = (0, sw.useRef)(dw);
      dw.length > 0 && (vw.current = dw);
      const Ow = vw.current;
      return 0 === Ow.length ? null : (0, hw.jsx)("div", {
        className: "CodeEditorPresence",
        children: Ow.map((ww => {
          var dw, sw;
          const vw = null !== (dw = null === (sw = ow.byId[ww.playerId]) || void 0 === sw ? void 0 : sw.cosmetics) && void 0 !== dw ? dw : {};
          return (0, hw.jsxs)("div", {
            className: Nw()("PresenceIcon", {
              Viewer: !ww.isEditor
            }),
            style: {
              backgroundColor: ww.colour
            },
            onMouseEnter: () => {
              Kw(ww.playerId)
            },
            onMouseLeave: () => {
              Kw(null)
            },
            children: [(0, hw.jsx)(jw.e, {
              cosmetics: vw
            }), xw === ww.playerId && (0, hw.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: ww.colour
              },
              children: ww.playerName
            })]
          }, ww.playerId)
        }))
      })
    }
    var uw = xw(1164),
      rw = xw(43022),
      lw = xw(42826),
      kw = xw(43035);

    function Qw(ww) {
      const dw = ww.split("/"),
        xw = [];
      for (let sw = 1; sw < dw.length; sw++) xw.push(dw.slice(0, sw).join("/"));
      return xw
    }

    function Rw(ww) {
      return ww.slice(ww.lastIndexOf("/") + 1)
    }
    var zw = xw(43031);
    const ew = (0, sw.memo)((function(ww) {
      var dw;
      let {
        files: xw,
        activePath: Kw,
        canEdit: ow,
        directoryLinked: vw,
        pluginNames: Ow,
        activePluginName: Ww,
        activePluginFile: Sw,
        onSelect: Cw,
        onSelectPlugin: Hw,
        onCreate: bw,
        onRename: mw,
        onRenameFolder: Dw,
        onDelete: Yw,
        onToggleDirectorySync: Mw,
        schematics: nw,
        onManageSchematic: Vw
      } = ww;
      const {
        t: Iw
      } = (0, Pw.I)(), Nw = null !== (dw = (0, Jw.b)(xw)) && void 0 !== dw ? dw : Ew.f, yw = Object.keys(xw), [pw, Uw] = (0, sw.useState)((() => new Set)), aw = function(ww, dw, xw) {
        const sw = {
          folders: new Map,
          files: []
        };
        for (const vw of ww) {
          if (vw === dw) continue;
          let ww = sw;
          for (const dw of Qw(vw)) {
            let xw = ww.folders.get(dw);
            xw || (xw = {
              folders: new Map,
              files: []
            }, ww.folders.set(dw, xw)), ww = xw
          }
          ww.files.push(vw)
        }
        const Kw = [];
        ww.includes(dw) && Kw.push({
          kind: "file",
          path: dw,
          name: Rw(dw),
          depth: 0
        });
        const ow = (ww, dw) => {
          const sw = [...ww.folders.entries()].sort(((ww, dw) => {
            let [xw] = ww, [sw] = dw;
            return xw.localeCompare(sw)
          }));
          for (const [vw, Ow] of sw) {
            const ww = xw.has(vw);
            Kw.push({
              kind: "folder",
              path: vw,
              name: Rw(vw),
              depth: dw,
              collapsed: ww
            }), ww || ow(Ow, dw + 1)
          }
          ww.files.sort(((ww, dw) => ww.localeCompare(dw)));
          for (const xw of ww.files) Kw.push({
            kind: "file",
            path: xw,
            name: Rw(xw),
            depth: dw
          })
        };
        return ow(sw, 0), Kw
      }(yw, Nw, pw);
      (0, sw.useEffect)((() => {
        Uw((ww => {
          const dw = new Set(ww);
          let xw = !1;
          for (const sw of Qw(Kw)) xw = dw.delete(sw) || xw;
          return xw ? dw : ww
        }))
      }), [Kw]);
      const jw = yw.length >= Tw.C,
        qw = (ww, dw) => {
          if (ww.length > fw.v) return `Path must be at most ${fw.v} characters`;
          if (!(0, fw.s)(ww)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === ww) return "index.d.ts cannot be the world-code entry";
          const sw = !!dw && (0, Jw.d)(dw, ww);
          if (dw && (0, Jw.e)(dw) && !sw) return `Cannot rename ${dw} (only swapping ${Ew.f} and ${Ew.j} is allowed)`;
          if (ww in xw) return "A file with that path already exists";
          if ((0, Jw.e)(ww) && !sw) {
            if ((ww === Ew.f ? Ew.j : Ew.f) in xw) return `World code cannot have both ${Ew.f} and ${Ew.j}`
          }
          return null
        },
        uw = ww => {
          Aw.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === ww ? void 0 : `${ww}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${zw.b}`,
            validate: ww => qw(ww)
          }).getResult().then((ww => {
            "notificationTornDown" !== ww && null !== ww && "submit" === ww.type && bw(ww.value)
          }))
        },
        lw = ww => {
          Aw.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: ww,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${zw.b}`,
            validate: dw => dw === ww ? "That is already the file's path" : qw(dw, ww)
          }).getResult().then((dw => {
            "notificationTornDown" !== dw && null !== dw && "submit" === dw.type && mw(ww, dw.value)
          }))
        },
        ew = ww => {
          const dw = ww => ww.replace(/\/+$/, "");
          Aw.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: ww,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${zw.b}`,
            validate: xw => {
              const sw = dw(xw);
              if (sw === ww) return "That is already the folder's path";
              for (const [dw, Kw] of(0, Jw.j)(yw, ww, sw)) {
                const ww = qw(Kw, dw);
                if (null !== ww) return ww
              }
              return null
            }
          }).getResult().then((xw => {
            "notificationTornDown" !== xw && null !== xw && "submit" === xw.type && Dw(ww, dw(xw.value))
          }))
        },
        Gw = ww => {
          Aw.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: ww
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: zw.b
          }).getResult().then((dw => {
            !0 === dw && Yw(ww)
          }))
        };
      return (0, hw.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, hw.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, hw.jsx)("span", {
            children: "Files"
          }), ow && !jw && (0, hw.jsx)(tw.r, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              uw()
            },
            children: (0, hw.jsx)(iw.b, {
              name: "plus"
            })
          })]
        }), (0, hw.jsxs)("div", {
          className: "FileTreeList",
          children: [aw.map((ww => {
            const dw = ww.path;
            if ("folder" === ww.kind) return (0, hw.jsx)(Zw, {
              path: dw,
              name: ww.name,
              depth: ww.depth,
              collapsed: ww.collapsed,
              onToggle: () => {
                var ww;
                ww = dw, Uw((dw => {
                  const xw = new Set(dw);
                  return xw.delete(ww) || xw.add(ww), xw
                }))
              },
              canCreate: ow && !jw,
              canRename: ow,
              onCreate: uw,
              onRename: ew
            }, `folder:${dw}`);
            const sw = (0, Jw.e)(dw),
              vw = Ew.f in xw && Ew.j in xw,
              Ow = !sw || vw,
              Sw = null === Ww && dw === Kw;
            return (0, hw.jsx)(Bw, {
              path: dw,
              label: ww.name,
              depth: ww.depth,
              isActive: Sw,
              canRename: ow,
              onSelect: Cw,
              onRename: lw,
              onDelete: Gw,
              canDelete: Ow && ow
            }, dw)
          })), (0, hw.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, hw.jsxs)("span", {
              children: ["Schematics (", Object.keys(nw).length, "/", kw.h, ")"]
            }), ow && (0, hw.jsx)(tw.r, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(nw).length >= kw.h,
              onClick: () => {
                Vw("")
              },
              children: (0, hw.jsx)(iw.b, {
                name: "plus"
              })
            })]
          }), Object.keys(nw).sort().map((ww => (0, hw.jsx)(Bw, {
            path: ww,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: Vw
          }, ww))), Ow.length > 0 && (0, hw.jsxs)(hw.Fragment, {
            children: [(0, hw.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, hw.jsx)("span", {
                children: "Plugins"
              })
            }), Ow.map((ww => {
              var dw;
              const xw = rw.f[ww],
                sw = Object.keys(null !== (dw = null === xw || void 0 === xw ? void 0 : xw.files) && void 0 !== dw ? dw : {
                  "index.ts": ""
                }).sort(((ww, dw) => "index.ts" === ww ? -1 : "index.ts" === dw ? 1 : ww.localeCompare(dw)));
              return (0, hw.jsxs)("div", {
                children: [(0, hw.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Jw.v)(ww)
                }), sw.map((dw => (0, hw.jsx)(Bw, {
                  path: dw,
                  nested: !0,
                  isActive: Ww === ww && Sw === dw,
                  canRename: !1,
                  onSelect: () => {
                    Hw(ww, dw)
                  },
                  canDelete: !1
                }, dw)))]
              }, ww)
            }))]
          })]
        }), (0, hw.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, hw.jsx)(tw.f, {
            className: "FileTreeFooterButton",
            onClick: Mw,
            children: Iw(vw ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function Gw(ww) {
      return ww > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": ww
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function Fw(ww) {
      let {
        depth: dw
      } = ww;
      return (0, hw.jsx)(hw.Fragment, {
        children: Array.from({
          length: dw
        }, ((ww, dw) => (0, hw.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": dw
          }
        }, dw)))
      })
    }

    function Zw(ww) {
      let {
        path: dw,
        name: xw,
        depth: sw,
        collapsed: Kw,
        onToggle: ow,
        canCreate: vw,
        canRename: Ow,
        onCreate: Ww,
        onRename: Sw
      } = ww;
      const Cw = [];
      vw && Cw.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Ww(dw)
        }
      }), Ow && Cw.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Sw(dw)
        }
      });
      const Hw = Gw(sw);
      return (0, hw.jsxs)("div", {
        className: Nw()("FileTreeItem FileTreeFolder", Hw.className),
        style: Hw.style,
        children: [(0, hw.jsx)(Fw, {
          depth: sw
        }), (0, hw.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Kw,
          onClick: ow,
          children: [(0, hw.jsx)(iw.b, {
            className: "FileTreeFolderCaret",
            name: Kw ? "caret-right" : "caret-down"
          }), (0, hw.jsx)(iw.b, {
            className: "FileTreeFolderIcon",
            name: Kw ? "folder" : "folder-open"
          }), xw]
        }), (0, hw.jsx)(Xw, {
          path: dw,
          actions: Cw
        })]
      })
    }

    function Xw(ww) {
      let {
        path: dw,
        actions: xw
      } = ww;
      const Kw = (0, sw.useRef)(null);
      return 0 === xw.length ? null : (0, hw.jsxs)("div", {
        ref: Kw,
        className: "FileTreeItemActions",
        children: [(0, hw.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${dw}`,
          children: (0, hw.jsx)(iw.b, {
            name: "ellipsis"
          })
        }), (0, hw.jsx)(lw.c, {
          triggerElementRef: Kw,
          options: xw
        })]
      })
    }

    function Bw(ww) {
      let {
        path: dw,
        label: xw = dw,
        depth: sw = 0,
        isActive: Kw,
        canRename: ow,
        onSelect: vw,
        onRename: Ow,
        onDelete: Ww,
        canDelete: Sw,
        nested: Cw
      } = ww;
      const Hw = [];
      ow && Ow && Hw.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          Ow(dw)
        }
      }), Sw && Ww && Hw.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Ww(dw)
        }
      });
      const bw = Gw(sw);
      return (0, hw.jsxs)("div", {
        className: Nw()("FileTreeItem", bw.className, {
          Active: Kw,
          Nested: Cw
        }),
        style: bw.style,
        children: [(0, hw.jsx)(Fw, {
          depth: sw
        }), (0, hw.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: xw === dw ? void 0 : dw,
          onClick: () => {
            vw(dw)
          },
          children: xw
        }), (0, hw.jsx)(Xw, {
          path: dw,
          actions: Hw
        })]
      })
    }
    async function Lw(ww) {
      const dw = (0, Jw.b)(ww);
      if (!dw || "" === ww[dw].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: sw
      } = await Promise.all([xw.e(367), xw.e(368)]).then((() => xw(55536)));
      return (0, rw.b)(sw(ww))
    }
    var gw = xw(43037),
      wd = xw(476),
      dd = xw(1685);

    function xd(ww, dw) {
      const xw = Object.keys(ww),
        sw = Object.keys(dw);
      if (xw.length !== sw.length) return !1;
      for (const Kw of xw)
        if (!(Kw in dw) || ww[Kw] !== dw[Kw]) return !1;
      return !0
    }

    function sd(ww, dw) {
      const xw = [],
        sw = [],
        Kw = [];
      for (const ow of Object.keys(dw)) ow in ww ? ww[ow] !== dw[ow] && Kw.push(ow) : xw.push(ow);
      for (const ow of Object.keys(ww)) ow in dw || sw.push(ow);
      return xw.sort(), sw.sort(), Kw.sort(), {
        creates: xw,
        deletes: sw,
        updates: Kw
      }
    }

    function Kd(ww, dw) {
      var xw;
      const sw = {
          ...ww
        },
        Kw = (0, Jw.b)(dw),
        ow = (0, Jw.b)(sw);
      if (Ew.f in sw && Ew.j in sw) {
        const ww = null !== Kw && void 0 !== Kw ? Kw : Ew.j,
          xw = ww === Ew.f ? Ew.j : Ew.f;
        var vw;
        if (!(ww in sw)) sw[ww] = null !== (vw = dw[ww]) && void 0 !== vw ? vw : "";
        return delete sw[xw], sw
      }
      var Ow;
      return Kw && !(Kw in sw) ? (ow || (sw[Kw] = null !== (Ow = dw[Kw]) && void 0 !== Ow ? Ow : ""), sw) : (ow || Kw || (sw[Ew.f] = null !== (xw = sw[Ew.f]) && void 0 !== xw ? xw : "", delete sw[Ew.j]), sw)
    }

    function od(ww, dw) {
      const xw = (0, Jw.b)(dw),
        sw = Ew.f in dw && Ew.j in dw;
      return ww.filter((ww => !(0, Jw.e)(ww) || (!!sw || xw !== ww)))
    }
    async function vd(ww, dw, sw) {
      const Kw = ww.getLobbyFiles(),
        ow = (0, Tw.k)(sw, (0, Jw.n)(Kw, dw)),
        vw = await ww.ensureJoined(dw),
        Ww = (0, fw.z)(vw.docKey);
      if (vw.doc === ow) return;
      for (let xw = 0; xw < 100; xw++) {
        const xw = ww.getCollabSnapshot();
        if (xw && (0, fw.z)(xw.docKey) === Ww && ww.getActivePath() === dw) {
          if (ww.replaceActiveDoc(Ww, ow)) return;
          await (0, wd.O)(40)
        } else await (0, wd.O)(40)
      }
      const {
        ChangeSet: Sw
      } = await xw.e(364).then((() => xw(55133))), Cw = ww.getCollabSnapshot(), mw = Cw && (0, fw.z)(Cw.docKey) === Ww ? Cw : vw;
      await async function(ww, dw, xw, sw) {
        const Kw = ww.of({
            from: 0,
            to: xw.length,
            insert: sw
          }, xw.length),
          ow = JSON.stringify([{
            clientID: dw.clientID,
            changes: Kw.toJSON()
          }]),
          vw = (0, fw.z)(dw.docKey);
        ow.length <= fw.k ? Ow.gameBridge.send("sendCodeCollab", {
          Ms: fw.d.Push,
          Vs: vw,
          Is: dw.version,
          ys: ow
        }) : await (0, bw.postJsonWithMetricsCookiesAndJsonResponse)(`${dw.httpConfig.gsUrl}/code/collab-push`, Hw.i["collab-push"].toBuffer({
          gameNameWithVariation: dw.httpConfig.gameNameWithVariation,
          lobbyName: dw.httpConfig.lobbyName,
          docKey: vw,
          version: dw.version,
          updates: ow
        }), {
          retries: 0
        })
      }(Sw, mw, mw.doc, ow)
    }
    class Od {
      constructor(ww) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = ww
      }
      async writeLobbyFiles(ww) {
        const dw = {
            ...this.bridge.getLobbyFiles()
          },
          xw = {
            ...dw
          };
        for (const {
            path: ow,
            text: vw
          }
          of ww) xw[ow] = vw;
        if (!ww.every((ww => {
            let {
              path: dw,
              text: sw
            } = ww;
            return (0, Tw.k)(sw, (0, Jw.n)(xw, dw)) === sw
          }))) return !1;
        const sw = [];
        try {
          for (const {
              path: dw,
              text: xw
            }
            of ww) sw.push(dw), dw in this.bridge.getLobbyFiles() || (this.bridge.createFile(dw, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(dw, !0)), await vd(this.bridge, dw, xw)
        } catch (Kw) {
          for (const ww of sw) ww in dw ? await vd(this.bridge, ww, dw[ww]).catch((dw => {
            console.error("World Code AI: couldn't put back", ww, dw)
          })) : this.bridge.deleteFile(ww);
          throw Kw
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const ww = await (0, gw.t)(this.bridge.getStorageKey());
        return !!ww && (this.handle = ww, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(ww), !0)
      }
      async unlinkFolder() {
        const ww = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, gw.b)(ww), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const ww = this.bridge.getStorageKey(),
          dw = await (0, gw.q)(ww);
        return !!dw && (!!await (0, gw.f)(dw, "readwrite") && (this.handle = dw, this.linked = !0, await (0, gw.B)(ww, dw), await this.scaffoldLocalTypes(dw), !0))
      }
      scaffoldLocalTypes(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const sw = (await Lw(dw)).map((ww => rw.f[ww])),
              Kw = sw.map((ww => {
                var dw;
                return `${ww.name}:${Object.keys(null!==(dw=null===ww||void 0===ww?void 0:ww.files)&&void 0!==dw?dw:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Kw) return;
            const {
              ensureLocalBloxdTypes: ow
            } = await Promise.all([xw.e(120), xw.e(365), xw.e(372)]).then((() => xw(55542)));
            await ow(ww, sw), this.scaffoldedPluginNamesKey = Kw
          } catch (sw) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", sw)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(ww) {
        this.handle && await this.scaffoldLocalTypes(this.handle, ww), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(ww)
      }
      async onDocTextChanged(ww, dw) {
        if (!this.handle) return;
        const xw = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [ww]: dw
        })];
        this.running && (this.pendingDocText.set(ww, dw), xw.push(this.flushDocTextToDisk())), await Promise.all(xw)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const ww = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const dw = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [xw, sw] of dw) this.lastSynced[xw] !== sw && (await (0, gw.K)(ww, xw, sw), this.lastSynced = {
              ...this.lastSynced,
              [xw]: sw
            })
          }
        } catch (dw) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", dw), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, gw.u)(this.handle))
          } catch (ww) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", ww)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, gw.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const dw = this.bridge.getLobbyFiles(),
              xw = await (0, gw.u)(this.handle);
            for (const ww of Object.keys(dw).filter(kw.e)) {
              if (xw[ww] === gw.j) return void this.bridge.setMessage(`Move ${ww} outside the linked folder before syncing its placeholder.`, "warning");
              xw[ww] = kw.p
            }
            if (xd(xw, dw)) {
              for (const ww of Object.keys(dw).filter(kw.e)) await (0, gw.K)(this.handle, ww, kw.p);
              return this.lastSynced = {
                ...xw
              }, void this.beginWatch()
            }
            const sw = await this.promptReconcile(function(ww) {
              return null !== (0, Jw.b)(ww)
            }(xw));
            if ("unlink" === sw) return void await this.unlinkFolder();
            if ("dismissed" === sw) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === sw) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(xw);
                for (const ww of Object.keys(dw).filter(kw.e)) await (0, gw.K)(this.handle, ww, kw.p);
                this.lastSynced = {
                  ...await (0, gw.u)(this.handle)
                }
              } else await (0, gw.L)(this.handle, dw), this.lastSynced = {
                ...dw
              }
            } catch (ww) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", ww), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(ww) {
        return await new Promise((dw => {
          const xw = [{
              choice: "local",
              Button: tw.f,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: tw.f,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: tw.f,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            sw = (0, hw.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, hw.jsx)(dd.d, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, hw.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: ww ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, hw.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: xw.filter((dw => "local" !== dw.choice || ww)).map((ww => {
                  let {
                    choice: xw,
                    Button: sw,
                    labelKey: ow,
                    descriptionKey: vw
                  } = ww;
                  return (0, hw.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, hw.jsx)(sw, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (ww => {
                          Kw.tearDownNotification(), dw(ww)
                        })(xw)
                      },
                      children: this.bridge.t(`codeEditor:${ow}`)
                    }), (0, hw.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${vw}`)
                    })]
                  }, xw)
                }))
              })]
            }),
            Kw = Aw.NotificationProvider.showCustomPopup({
              body: sw,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: zw.b
            });
          Kw.getResult().then((ww => {
            "notificationTornDown" === ww && dw("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, gw.D)(this.handle, (ww => {
          this.onDiskFilesChanged(ww)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (ww) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", ww)
        }
      }
      async onDiskFilesChanged(ww) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const dw = this.bridge.getLobbyFiles();
        let xw = Kd(ww, this.lastSynced);
        for (const ow in dw)
          if ((0, kw.e)(ow) && xw[ow] === gw.j) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const sw = Object.keys(xw).filter((ww => (0, kw.e)(ww) && !(ww in dw)));
        sw.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const ow of Object.keys(dw).filter(kw.e))(ow in xw || sw.length > 0 || !(ow in this.lastSynced)) && (xw[ow] = kw.p);
        if (!xd(xw, ww)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(ww, xw), xw = Kd(await (0, gw.u)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!xd(xw, this.lastSynced)) {
          this.applying = !0;
          try {
            const ww = sd(this.lastSynced, xw);
            if (await this.pushDiskDeltaToLobby(xw, dw), null !== this.lastLobbySeen)
              for (const xw of [...ww.creates, ...ww.updates, ...ww.deletes])(0, kw.e)(xw) || (xw in dw ? this.lastLobbySeen[xw] = dw[xw] : delete this.lastLobbySeen[xw]);
            this.lastSynced = {
              ...xw
            }
          } catch (Kw) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Kw), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(ww, dw) {
        if (this.handle) {
          for (const xw of Object.keys(ww)) xw in dw || await (0, gw.x)(this.handle, xw);
          for (const [xw, sw] of Object.entries(dw)) ww[xw] !== sw && await (0, gw.K)(this.handle, xw, sw)
        }
      }
      async applyRemoteTreeToDisk(ww) {
        if (!this.handle) return;
        const dw = this.lastLobbySeen;
        if (null === dw) return void(this.lastLobbySeen = {
          ...ww
        });
        const xw = Object.keys(ww).filter((xw => dw[xw] !== ww[xw])),
          sw = Object.keys(dw).filter((dw => !(dw in ww)));
        if (0 !== xw.length || 0 !== sw.length) {
          this.applying = !0;
          try {
            for (const dw of [...sw, ...xw]) try {
              if (dw in ww) await (0, gw.K)(this.handle, dw, ww[dw]), this.lastSynced = {
                ...this.lastSynced,
                [dw]: ww[dw]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [dw]: ww[dw]
              };
              else {
                await (0, gw.x)(this.handle, dw);
                const ww = {
                  ...this.lastSynced
                };
                delete ww[dw], this.lastSynced = ww;
                const xw = {
                  ...this.lastLobbySeen
                };
                delete xw[dw], this.lastLobbySeen = xw
              }
            } catch (Kw) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Kw), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(ww, dw) {
        const xw = function(ww, dw) {
          const xw = (0, Jw.b)(ww),
            sw = (0, Jw.b)(dw);
          return xw && sw && xw !== sw ? {
            from: xw,
            to: sw
          } : null
        }(ww, dw);
        return !!xw && (this.bridge.renameFile(xw.from, xw.to), await this.bridge.waitForLobbyPath(xw.to, !0), !0)
      }
      async applyLocalTreeToLobby(ww) {
        var dw;
        const xw = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), ww);
        const sw = this.bridge.getLobbyFiles(),
          Kw = sd(sw, ww),
          ow = od(Kw.deletes, sw);
        for (const Sw of Kw.creates)(0, kw.e)(Sw) || (this.bridge.createFile(Sw, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Sw, !0));
        for (const Sw of ow)(0, kw.e)(Sw) || (this.bridge.deleteFile(Sw), await this.bridge.waitForLobbyPath(Sw, !1));
        if (!(0, Jw.b)(this.bridge.getLobbyFiles()) && !(0, Jw.b)(ww)) {
          if (this.bridge.createFile(Ew.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(Ew.f, !0), !this.handle) return;
          await (0, gw.K)(this.handle, Ew.f, ""), ww = {
            ...ww,
            [Ew.f]: ""
          }
        }
        const vw = this.bridge.getLobbyFiles();
        for (const Sw of Object.keys(ww))(0, kw.e)(Sw) || vw[Sw] !== ww[Sw] && await vd(this.bridge, Sw, ww[Sw]);
        const Ow = this.bridge.getLobbyFiles(),
          Ww = xw in Ow ? xw : null !== (dw = (0, Jw.b)(Ow)) && void 0 !== dw ? dw : Ew.f;
        await this.bridge.ensureJoined(Ww)
      }
      async pushDiskDeltaToLobby(ww, dw) {
        const xw = this.bridge.getActivePath(),
          sw = await this.renameLobbyEntryIfSwitched(dw, ww) ? this.bridge.getLobbyFiles() : dw,
          Kw = sd(this.lastSynced, ww),
          ow = od(Kw.deletes, sw).filter((ww => ww in sw));
        for (const vw of Kw.creates)(0, kw.e)(vw) || (vw in this.bridge.getLobbyFiles() || (this.bridge.createFile(vw, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(vw, !0)), await vd(this.bridge, vw, ww[vw]));
        for (const vw of ow)(0, kw.e)(vw) ? await this.bridge.deleteSchematic(vw) : (this.bridge.deleteFile(vw), await this.bridge.waitForLobbyPath(vw, !1));
        for (const vw of Kw.updates)(0, kw.e)(vw) || await vd(this.bridge, vw, ww[vw]);
        xw in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== xw && await this.bridge.ensureJoined(xw)
      }
    }
    var Wd = xw(1584);

    function Sd() {
      const {
        websocketUrl: ww,
        gameNameWithVariation: dw,
        lobbyName: xw
      } = Ow.gameBridge.latest("connectedGame");
      return {
        gsUrl: Wd.clientSideServerUrls.getHttpUrlFromWebSocketUrl(ww),
        gameNameWithVariation: dw,
        lobbyName: xw
      }
    }
    async function Cd(ww) {
      const {
        gsUrl: dw,
        gameNameWithVariation: xw,
        lobbyName: sw
      } = Sd();
      return await (0, bw.postBinaryWithMetricsCookiesAndCustomResponse)(`${dw}/code/schematics`, Hw.Ib.schematics.toBuffer({
        gameNameWithVariation: xw,
        lobbyName: sw,
        request: JSON.stringify(ww)
      }), {
        retries: 0
      }, bw.HttpPayloadType.json)
    }
    var Hd = xw(456),
      bd = xw(2456),
      md = xw(39525);

    function Dd(ww) {
      let {
        path: dw,
        revision: xw
      } = ww;
      const [Kw, ow] = (0, sw.useState)(""), [vw, Ow] = (0, sw.useState)(!1), [Ww, Sw] = (0, sw.useState)(0);
      return (0, sw.useEffect)((() => {
        let ww = !1;
        return ow(""), Ow(!1), Cd({
          action: "preview",
          path: dw
        }).then((dw => {
          ww || ow(`data:image/webp;base64,${dw.previewBase64}`)
        })).catch((dw => {
          console.error("Could not load schematic preview", dw), ww || Ow(!0)
        })), () => {
          ww = !0
        }
      }), [dw, xw, Ww]), (0, hw.jsxs)("div", {
        className: "SchematicPreview",
        children: [Kw && (0, hw.jsx)("img", {
          src: Kw,
          alt: `Preview of ${dw}`
        }), !Kw && !vw && (0, hw.jsx)(Vw.b, {
          loaderType: "Secondary"
        }), vw && (0, hw.jsxs)(hw.Fragment, {
          children: [(0, hw.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, hw.jsx)(tw.f, {
            onClick: () => {
              Sw(Ww + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var Yd = xw(6629);

    function td(ww) {
      var dw;
      let {
        initialPath: xw,
        onChanged: Kw,
        onClose: ow
      } = ww;
      const vw = "" === xw,
        [Ow, Ww] = (0, sw.useState)(null),
        [Sw, Cw] = (0, sw.useState)(xw),
        [Hw, mw] = (0, sw.useState)(!1),
        [Dw, Yw] = (0, sw.useState)(!1),
        [Mw, nw] = (0, sw.useState)(null),
        [Vw, Iw] = (0, sw.useState)(!1),
        [Nw, Pw] = (0, sw.useState)(""),
        yw = (0, sw.useRef)(null),
        Ew = (0, sw.useRef)(!1),
        fw = (0, sw.useRef)(!0);
      (0, sw.useEffect)((() => (fw.current = !0, Cd({
        action: "state"
      }).then((ww => {
        fw.current && Ww(ww)
      })).catch((ww => {
        console.error("Could not load schematic assets", ww), fw.current && Pw("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        fw.current = !1
      })), []);
      const Jw = null === Ow || void 0 === Ow ? void 0 : Ow.assets[xw],
        pw = Object.keys(null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.assets) && void 0 !== dw ? dw : {}).length,
        Tw = Sw.trim(),
        Uw = Tw ? (0, kw.e)(Tw) ? null !== Ow && void 0 !== Ow && Ow.assets[Tw] && (vw || Tw !== xw) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        iw = !!Tw && !Uw && (vw ? pw < kw.h : Tw !== xw),
        aw = Vw || !Ow;
      async function Aw(ww) {
        if (!Ew.current && fw.current) {
          Ew.current = !0, Iw(!0), Pw("");
          try {
            const dw = await Cd({
              ...ww,
              expectedRevision: Ow.revision
            });
            Kw(dw), fw.current && ow()
          } catch (xw) {
            var dw;
            if (console.error("Schematic asset operation failed", xw), fw.current) Pw(xw instanceof Hd.d ? null !== (dw = xw.errorMessageForUser) && void 0 !== dw ? dw : xw.message : String(xw));
            try {
              const ww = await Cd({
                action: "state"
              });
              Kw(ww), fw.current && Ww(ww)
            } catch (sw) {
              console.error("Could not refresh schematic assets", sw)
            }
          } finally {
            Ew.current = !1, fw.current && Iw(!1)
          }
        }
      }
      return (0, hw.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, hw.jsx)(dd.d, {
          children: vw ? "New schematic" : Hw ? "Rename schematic" : "Schematic"
        }), Nw && (0, hw.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Nw
        }), !Ow && !Nw && (0, hw.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, hw.jsxs)("fieldset", {
          disabled: aw,
          children: [vw || Hw ? (0, hw.jsxs)("label", {
            className: "SchematicField",
            children: [(0, hw.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, hw.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, hw.jsx)(bd.b, {
                className: "InputGenericPopupInput",
                defaultValue: xw,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Cw
              }, Hw ? "rename" : "create")
            })]
          }) : (0, hw.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: xw
          }), (vw || Hw) && Uw && (0, hw.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: Uw
          }), vw ? (0, hw.jsxs)(hw.Fragment, {
            children: [pw >= kw.h && (0, hw.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", kw.h, " maximum)."]
            }), Dw ? (0, hw.jsxs)(hw.Fragment, {
              children: [(0, hw.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, hw.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": aw || !iw,
                children: (0, hw.jsx)(md.b, {
                  loading: null === Mw,
                  schematics: null !== Mw && void 0 !== Mw ? Mw : [],
                  disableAutoExport: !0,
                  onSchematicPicked: ww => {
                    !aw && iw && Aw({
                      action: "profile",
                      path: Tw,
                      schematicId: ww.schematicId
                    })
                  }
                })
              }), (0, hw.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, hw.jsx)(tw.f, {
                  className: "InputGenericPopupButton",
                  disabled: aw,
                  onClick: () => {
                    Yw(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, hw.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, hw.jsx)(tw.f, {
                className: "InputGenericPopupButton",
                disabled: aw || !iw,
                onClick: () => {
                  (0, Yd.g)(yw.current)
                },
                children: "Upload Schematic"
              }), (0, hw.jsx)(tw.f, {
                className: "InputGenericPopupButton",
                disabled: aw || !iw,
                onClick: () => {
                  !async function() {
                    if (Yw(!0), Pw(""), !Mw) try {
                      const ww = await (0, bw.postJsonWithMetricsCookiesAndJsonResponse)(`${Wd.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      fw.current && nw(ww)
                    } catch (ww) {
                      console.error("Could not load profile schematics", ww), fw.current && (Yw(!1), Pw("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, hw.jsx)("input", {
              ref: yw,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: ww => {
                var dw;
                const xw = null === (dw = ww.target.files) || void 0 === dw ? void 0 : dw[0];
                if (ww.target.value = "", !xw) return;
                if (xw.size > kw.k) return void Pw("The schematic file is too large.");
                const sw = Tw;
                Iw(!0);
                const Kw = new FileReader;
                Kw.onload = () => {
                  Aw({
                    action: "upload",
                    path: sw,
                    base64: String(Kw.result).split(",")[1]
                  })
                }, Kw.onerror = () => {
                  console.error("Could not read schematic file", Kw.error), fw.current && (Iw(!1), Pw("Could not read the selected file."))
                }, Kw.readAsDataURL(xw)
              }
            })]
          }) : Jw ? (0, hw.jsxs)(hw.Fragment, {
            children: [!Hw && (0, hw.jsx)(Dd, {
              path: xw,
              revision: Ow.revision
            }), !Hw && (0, hw.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(Jw.byteSize / 1024), " KB \xb7 ", Jw.dimensions.join(" \xd7 "), " blocks"]
            }), (0, hw.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: Hw ? (0, hw.jsxs)(hw.Fragment, {
                children: [(0, hw.jsx)(tw.f, {
                  className: "InputGenericPopupButton",
                  disabled: aw || !iw,
                  onClick: () => {
                    Aw({
                      action: "rename",
                      path: xw,
                      newPath: Tw
                    })
                  },
                  children: "Rename"
                }), (0, hw.jsx)(tw.f, {
                  className: "InputGenericPopupButton",
                  disabled: aw,
                  onClick: () => {
                    mw(!1), Cw(xw)
                  },
                  children: "Cancel"
                })]
              }) : (0, hw.jsxs)(hw.Fragment, {
                children: [(0, hw.jsx)(tw.f, {
                  className: "InputGenericPopupButton",
                  disabled: aw,
                  onClick: () => {
                    mw(!0)
                  },
                  children: "Rename"
                }), (0, hw.jsx)(tw.P, {
                  className: "InputGenericPopupButton",
                  disabled: aw,
                  onClick: () => {
                    Aw({
                      action: "remove",
                      path: xw
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : Ow && (0, hw.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function cd(ww) {
      if ("string" !== typeof ww) return null;
      try {
        const dw = JSON.parse(ww);
        return (0, Jw.g)(null === dw || void 0 === dw ? void 0 : dw.worldCodeEngine) && "boolean" === typeof dw.engineLocked && function(ww) {
          if (null === ww) return !0;
          const dw = null === ww || void 0 === ww ? void 0 : ww.location;
          return "string" === typeof(null === ww || void 0 === ww ? void 0 : ww.reason) && (null === dw || "string" === typeof(null === dw || void 0 === dw ? void 0 : dw.path) && Number.isInteger(dw.line))
        }(dw.fallback) ? dw : (console.error("[CodeCollab] Malformed engine settings", ww), null)
      } catch (dw) {
        return console.error("[CodeCollab] Failed to parse engine settings", dw), null
      }
    }

    function Md(ww) {
      let {
        length: dw,
        worldCodeOtherFilesLength: xw
      } = ww;
      const {
        t: sw,
        selectedLanguage: Kw
      } = (0, Pw.I)(), ow = void 0 !== xw, vw = ow ? (Ww = xw, (Ow = dw) >= (0, Tw.A)(Ww) ? "full" : Ow + Ww >= 48e4 ? "counter" : "none") : function(ww) {
        return ww >= Tw.e ? "full" : ww >= 3e4 ? "counter" : "none"
      }(dw);
      var Ow, Ww;
      const Sw = "full" === vw ? ow ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Cw = (0, Pw.t)(Kw.code, Sw),
        Hw = (ow ? Tw.D : Tw.e).toLocaleString(Cw),
        bw = ow ? dw + xw : dw;
      return (0, hw.jsxs)(hw.Fragment, {
        children: ["counter" === vw && (0, hw.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: sw(Sw, {
            length: bw.toLocaleString(Cw),
            max: Hw
          })
        }), (0, hw.jsx)("div", {
          className: "full" === vw ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === vw && sw(Sw, {
            max: Hw
          })
        })]
      })
    }

    function nd(ww) {
      let {
        fallback: dw,
        onGoToLine: xw
      } = ww;
      const {
        t: sw
      } = (0, Pw.I)(), {
        location: Kw
      } = dw;
      return (0, hw.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [sw("codeEditorEngine:notice", {
          reason: dw.reason
        }), Kw && (0, hw.jsxs)(hw.Fragment, {
          children: [" ", (0, hw.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              xw(Kw.path, Kw.line)
            },
            children: sw("codeEditorEngine:goToLine", {
              line: String(Kw.line)
            })
          })]
        })]
      })
    }
    var Vd = xw(43e3),
      Id = xw(8654),
      Nd = xw(43042),
      Pd = xw(7419),
      yd = xw(43047),
      Ed = xw(43052),
      fd = xw(43060),
      Jd = xw(43066),
      pd = xw(77),
      Td = xw(1189),
      Ud = xw(43073);
    const Ad = ["chat", "console", "worldView", "docs", "ai"],
      jd = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      hd = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      qd = ["left", "right", "top", "bottom"];

    function ud(ww) {
      return {
        ids: [ww],
        active: ww
      }
    }
    const rd = {
      left: [ud("chat")],
      right: [ud("worldView"), ud("docs"), ud("ai")],
      top: [],
      bottom: [ud("console")]
    };

    function ld(ww) {
      return "left" === ww || "right" === ww
    }

    function kd(ww, dw) {
      return qd.find((xw => ww[xw].some((ww => ww.ids.includes(dw)))))
    }

    function Qd(ww, dw) {
      return ww[kd(ww, dw)].find((ww => ww.ids.includes(dw)))
    }

    function Rd(ww, dw) {
      return Object.fromEntries(qd.map((xw => [xw, ww[xw].map(dw).filter((ww => ww.ids.length > 0))])))
    }

    function zd(ww, dw) {
      const xw = ww.ids.indexOf(dw);
      if (-1 === xw) return ww;
      const sw = ww.ids.filter((ww => ww !== dw));
      return {
        ids: sw,
        active: ww.active === dw ? sw[Math.min(xw, sw.length - 1)] : ww.active
      }
    }

    function ed(ww, dw, xw) {
      if ("join" in xw) return xw.join === dw ? ww : Rd(ww, (ww => {
        const sw = zd(ww, dw);
        return sw.ids.includes(xw.join) ? {
          ids: [...sw.ids, dw],
          active: dw
        } : sw
      }));
      const sw = Rd(ww, (ww => zd(ww, dw)));
      return sw[xw.dock].push(ud(dw)), sw
    }

    function Gd(ww, dw) {
      return Qd(ww, dw).active === dw ? ww : Rd(ww, (ww => ww.ids.includes(dw) ? {
        ...ww,
        active: dw
      } : ww))
    }

    function Fd(ww, dw) {
      return Rd(ww, (ww => {
        const xw = ww.ids.filter((ww => dw.includes(ww)));
        return {
          ids: xw,
          active: xw.includes(ww.active) ? ww.active : xw[0]
        }
      }))
    }

    function Zd(ww, dw) {
      return qd.every((xw => ww[xw].length === dw[xw].length && ww[xw].every(((ww, sw) => {
        const Kw = dw[xw][sw];
        return ww.active === Kw.active && ww.ids.length === Kw.ids.length && ww.ids.every(((ww, dw) => Kw.ids[dw] === ww))
      }))))
    }
    const Xd = new fd.b("codeEditorPanelDocks", rd, (function(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const dw = new Set,
        xw = Object.fromEntries(qd.map((xw => {
          const sw = ww[xw],
            Kw = (Array.isArray(sw) ? sw : []).flatMap((ww => {
              if ("object" !== typeof ww || null === ww) return [];
              const {
                ids: xw,
                active: sw
              } = ww, Kw = (Array.isArray(xw) ? xw : []).filter((ww => !(!Ad.includes(ww) || dw.has(ww)) && (dw.add(ww), !0)));
              return 0 === Kw.length ? [] : [{
                ids: Kw,
                active: Kw.includes(sw) ? sw : Kw[0]
              }]
            }));
          return [xw, Kw]
        })));
      for (const sw of Ad) dw.has(sw) || xw[kd(rd, sw)].push(ud(sw));
      return xw
    }));

    function Bd(ww) {
      Xd.set(Gd(Xd.get(), ww))
    }

    function Ld(ww) {
      let {
        ids: dw,
        front: xw,
        closers: sw,
        activate: Kw,
        onPress: ow,
        consumeClick: vw
      } = ww;
      const {
        t: Ow
      } = (0, Pw.I)();
      return (0, hw.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: dw.map((ww => {
          const dw = Ow(jd[ww]),
            Ww = sw[ww],
            Sw = "worldView" === ww && ww !== xw;
          return (0, hw.jsxs)("div", {
            className: Nw()("PanelTab", {
              Front: ww === xw,
              Closable: !!Ww,
              Paused: Sw
            }),
            children: [(0, hw.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": ww === xw,
              "data-pad-tab": !0,
              "data-pad-selected": ww === xw ? "true" : "false",
              "data-pad-key": `panelTab-${ww}`,
              onPointerDown: ow && (dw => {
                ow(ww, dw)
              }),
              onClick: () => {
                vw() || Kw(ww)
              },
              children: [ow && (0, hw.jsx)(iw.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, hw.jsx)(iw.b, {
                name: Sw ? "pause" : hd[ww]
              }), (0, hw.jsx)("span", {
                className: "PanelTabTitle",
                children: Sw ? Ow("codeEditorPanels:worldPaused") : dw
              })]
            }), Ww && (0, hw.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": Ow("codeEditorPanels:closeTab", {
                panel: dw
              }),
              onClick: Ww,
              children: (0, hw.jsx)(iw.b, {
                name: "xmark"
              })
            })]
          }, ww)
        }))
      })
    }
    const gd = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      wx = ["ai", "docs"];

    function dx(ww) {
      return ww.includes("console") ? "max(10rem, 45%)" : ww.some((ww => wx.includes(ww))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function xx(ww) {
      let {
        id: dw,
        host: xw,
        front: Kw
      } = ww;
      const ow = (0, sw.useRef)(null);
      return (0, sw.useLayoutEffect)((() => {
        const ww = ow.current;
        return ww.appendChild(xw), () => {
          ww.removeChild(xw)
        }
      }), [xw]), (0, hw.jsx)("div", {
        ref: ow,
        className: Nw()("CodeEditorPanelSlot", {
          Behind: !Kw
        }),
        "data-panel-id": dw
      })
    }

    function sx(ww) {
      let {
        dock: dw,
        groups: xw,
        groupKey: sw,
        size: Kw,
        hostFor: ow,
        closers: vw,
        worldExpanded: Ow,
        movable: Ww,
        onPress: Sw,
        consumeClick: Cw,
        activate: Hw,
        hint: bw
      } = ww;
      const Dw = ld(dw),
        Yw = xw.some((ww => "worldView" === ww.active)),
        tw = Yw && Ow,
        Mw = ww => xw.some((dw => dw.ids.includes(ww)));
      return (0, hw.jsx)(Ud.b, {
        side: dw,
        defaultSize: Kw,
        covers: tw ? "always" : Mw("worldView") || Mw("ai") ? "narrow" : void 0,
        className: Nw()({
          HoldsWorld: Mw("worldView")
        }),
        children: (0, hw.jsx)("div", {
          className: Nw()("CodeEditorDock", Dw ? "Vertical" : "Horizontal", {
            WorldInFront: Yw,
            WorldExpanded: tw,
            Movable: Ww
          }),
          "data-dock": dw,
          children: xw.map(((ww, dw) => {
            const Kw = dw === xw.length - 1,
              Ow = ww.active,
              Yw = ww.ids.length > 1,
              tw = "worldView" === Ow && !Yw && Dw ? void 0 : 100 / xw.length + "%";
            return (0, hw.jsx)(Ud.b, {
              side: Kw ? void 0 : Dw ? "top" : "left",
              defaultSize: Kw ? void 0 : tw,
              onClose: Yw ? void 0 : vw[Ow],
              className: Nw()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === Ow,
                Tabbed: Yw
              }),
              children: (0, hw.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": Ow,
                children: [Yw && (0, hw.jsx)(Ld, {
                  ids: ww.ids,
                  front: Ow,
                  closers: vw,
                  activate: Hw,
                  onPress: Ww ? Sw : void 0,
                  consumeClick: Cw
                }), (0, hw.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: ww.ids.map((ww => (0, hw.jsx)(xx, {
                    id: ww,
                    host: ow(ww),
                    front: ww === Ow
                  }, ww)))
                }), (null === bw || void 0 === bw ? void 0 : bw.front) === Ow && (0, hw.jsx)(mw.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: bw.content
                })]
              })
            }, sw(ww))
          }))
        })
      })
    }
    const Kx = 40,
      ox = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function vx(ww) {
      return [ww.left + ww.width / 2, ww.top + ww.height / 2]
    }

    function Ox(ww) {
      const [dw, xw] = vx(ww);
      return {
        left: dw - 70,
        top: xw - 70,
        width: 140,
        height: 140
      }
    }

    function Wx(ww, dw) {
      const {
        left: xw,
        top: sw,
        width: Kw,
        height: ow
      } = ww;
      return dw ? {
        left: xw,
        top: sw + ow / 2,
        width: Kw,
        height: ow / 2
      } : {
        left: xw + Kw / 2,
        top: sw,
        width: Kw / 2,
        height: ow
      }
    }

    function Sx(ww, dw) {
      let {
        main: xw,
        centre: sw
      } = dw;
      if (ld(ww)) {
        const dw = .3 * sw.width;
        return {
          left: "left" === ww ? sw.left : sw.left + sw.width - dw,
          top: xw.top,
          width: dw,
          height: xw.height
        }
      }
      const Kw = .3 * sw.height;
      return {
        left: sw.left,
        top: "top" === ww ? sw.top : sw.top + sw.height - Kw,
        width: sw.width,
        height: Kw
      }
    }

    function Cx(ww, dw, xw, sw) {
      return ld(ww) ? xw.codeWidth + sw - dw.width < 280 : xw.code.height + sw - dw.height < 160
    }

    function Hx(ww, dw, xw) {
      const [sw, Kw] = vx(dw), ow = ww.filter((ww => "worldView" !== ww));
      let vw = null,
        Ow = 1 / 0;
      for (const Ww of ow.length > 0 ? ow : ww) {
        const ww = xw.groups[Ww];
        if (ww) {
          const [dw, xw] = vx(ww), ow = Math.hypot(dw - sw, xw - Kw);
          ow < Ow && (vw = Ww, Ow = ow)
        }
      }
      return vw
    }

    function bx(ww, dw, xw, sw) {
      const Kw = Fd(ww, dw),
        ow = qd.flatMap((ww => Kw[ww].filter((ww => !ww.ids.includes(xw))).map((ww => ww.active)))),
        vw = ww => Kw[ww].filter((ww => ww.ids.some((ww => ww !== xw)))).length + 1,
        Ow = kd(ww, xw),
        Ww = 1 === Kw[Ow].length && 1 === Kw[Ow][0].ids.length && !!sw.docks[Ow],
        Sw = ww => Ww && ld(ww) === ld(Ow) ? ld(ww) ? sw.docks[Ow].width : sw.docks[Ow].height : 0,
        Cw = Kw[Ow].some((ww => 1 === ww.ids.length && ww.ids[0] === xw)),
        Hw = ww => {
          const dw = sw.docks[ww];
          if (!dw || ww === Ow && Cw) return !1;
          const ow = ((ww, dw) => {
            const ow = Kw[ww].findIndex((ww => ww.ids.includes("worldView"))),
              vw = Kw[ww][ow],
              Ow = null === vw || void 0 === vw ? void 0 : vw.ids.filter((ww => ww !== xw));
            return ld(ww) && "worldView" !== xw && "worldView" === (null === Ow || void 0 === Ow ? void 0 : Ow.join()) ? 1 === vw.ids.length && ow < Kw[ww].length - 1 ? sw.groups.worldView.height : Math.min(9 * dw.width / 16, dw.height / 2) : 0
          })(ww, dw);
          return ((ld(ww) ? dw.height : dw.width) - ow) / (vw(ww) - (ow > 0 ? 1 : 0)) < 160
        },
        bw = [],
        mw = (ow, vw) => {
          var Ow;
          vw ? bw.push({
            ...ow,
            place: {
              join: vw
            },
            preview: sw.groups[vw],
            keepsCodeRoom: !0
          }) : (Ow = ow.place, Zd(Fd(ed(ww, xw, Ow), dw), Kw) || bw.push({
            ...ow,
            keepsCodeRoom: !1
          }))
        },
        [Dw, Yw] = vx(sw.main),
        [tw, Mw] = vx(sw.code),
        nw = {
          left: [sw.main.left + 10 + 20, Yw],
          right: [sw.main.left + sw.main.width - 10 - 20, Yw],
          top: [Dw, sw.main.top + 10 + 20],
          bottom: [Dw, sw.main.top + sw.main.height - 10 - 20]
        };
      for (const Vw of qd) {
        const ww = {
            dock: Vw
          },
          dw = sw.docks[Vw],
          xw = vw(Vw) > 1 && dw ? Wx(dw, ld(Vw)) : Sx(Vw, sw),
          Ow = (0 === Kw[Vw].length ? Cx(Vw, xw, sw, Sw(Vw)) : Hw(Vw)) ? Hx(ow, xw, sw) : null,
          [Ww, Cw] = ox[Vw];
        mw({
          key: `edge-${Vw}`,
          kind: "edge",
          arrow: Vw,
          x: nw[Vw][0],
          y: nw[Vw][1],
          place: ww,
          preview: xw
        }, Ow), mw({
          key: `compass-${Vw}`,
          kind: "compass",
          arrow: Vw,
          x: tw + 44 * Ww,
          y: Mw + 44 * Cw,
          place: ww,
          preview: xw
        }, Ow)
      }
      for (const Vw of ow) {
        const ww = sw.groups[Vw];
        if (ww) {
          const [dw, xw] = vx(ww);
          bw.push({
            key: `tab-${Vw}`,
            kind: "tab",
            arrow: null,
            x: dw,
            y: xw,
            place: {
              join: Vw
            },
            preview: ww,
            keepsCodeRoom: !1
          })
        }
      }
      return bw
    }

    function mx(ww, dw, xw) {
      var sw, Kw;
      return null !== (sw = null !== (Kw = ww.find((ww => Math.abs(dw - ww.x) <= 20 && Math.abs(xw - ww.y) <= 20))) && void 0 !== Kw ? Kw : ww.find((ww => "tab" === ww.kind && (ww => {
        let {
          left: sw,
          top: Kw,
          width: ow,
          height: vw
        } = ww;
        return dw >= sw && dw <= sw + ow && xw >= Kw && xw <= Kw + vw
      })(ww.preview)))) && void 0 !== sw ? sw : null
    }
    const Dx = {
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

    function Yx(ww) {
      let {
        drag: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), {
        main: sw,
        guides: Kw,
        target: ow
      } = dw, vw = ww => ({
        left: ww.left - sw.left,
        top: ww.top - sw.top,
        width: ww.width,
        height: ww.height
      }), Ow = Kw.some((ww => "compass" === ww.kind)), Ww = dw.x - sw.left > sw.width - 200;
      return (0, hw.jsxs)("div", {
        className: "PanelDockGuides",
        children: [ow && (0, hw.jsx)("div", {
          className: "PanelDockPreview",
          style: vw(ow.preview)
        }), Ow && (0, hw.jsx)(mw.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: vw(Ox(dw.code))
        }), Kw.map((ww => {
          const dw = ww.arrow && Dx[ww.arrow];
          return (0, hw.jsxs)("div", {
            className: Nw()("PanelDockGuide", `PanelDockGuide-${ww.kind}`, {
              Targeted: ww === ow
            }),
            style: vw({
              left: ww.x - 20,
              top: ww.y - 20,
              width: Kx,
              height: Kx
            }),
            children: [dw && (0, hw.jsx)(iw.b, {
              name: dw.name,
              flip: dw.flip
            }), !dw && (0, hw.jsx)(iw.b, {
              name: "layer-group"
            })]
          }, ww.key)
        })), (0, hw.jsxs)(mw.e, {
          level: 2,
          className: Nw()("PanelDockDragLabel", {
            Left: Ww
          }),
          style: {
            left: dw.x - sw.left,
            top: dw.y - sw.top
          },
          children: [xw(jd[dw.id]), ow && "join" in ow.place && (0, hw.jsx)("div", {
            className: "PanelDockDragNote",
            children: xw(ow.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: xw(jd[ow.place.join])
            })
          })]
        })]
      })
    }
    var tx = xw(2443),
      cx = xw(55),
      Mx = xw(2303),
      nx = xw(7539);

    function Vx(ww, dw) {
      (0, sw.useEffect)((() => {
        if (!ww) return;
        const xw = ww => {
          if ("Escape" === ww.key) {
            if (!(0, Mx.t)(dw)) return;
            ww.stopPropagation(), ww.preventDefault(), dw()
          } else xw = ww.code, Object.entries(nw.v).some((ww => {
            let [dw, sw] = ww;
            const Kw = cx.e[dw];
            return Kw.includes("ui") && !Kw.includes("core") && sw.includes(xw)
          })) && !(0, nx.f)(ww.target) && ww.preventDefault();
          var xw
        };
        window.addEventListener("keydown", xw, !0);
        const sw = (0, Mx.p)(dw);
        return () => {
          window.removeEventListener("keydown", xw, !0), sw()
        }
      }), [ww, dw])
    }

    function Ix(ww) {
      const {
        left: dw,
        top: xw,
        width: sw,
        height: Kw
      } = ww.getBoundingClientRect();
      return {
        left: dw,
        top: xw,
        width: sw,
        height: Kw
      }
    }

    function Nx(ww) {
      var dw, xw;
      const sw = Ix(ww.querySelector(".CodeEditorCentreRow")),
        Kw = {
          main: Ix(ww),
          centre: Ix(ww.querySelector(".CodeEditorCentre")),
          code: sw,
          codeWidth: sw.width - (null !== (dw = null === (xw = ww.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === xw ? void 0 : xw.getBoundingClientRect().width) && void 0 !== dw ? dw : 0),
          docks: {},
          groups: {}
        };
      for (const ow of ww.querySelectorAll("[data-dock]")) Kw.docks[ow.dataset.dock] = Ix(ow);
      for (const ow of ww.querySelectorAll("[data-group-front]")) Kw.groups[ow.dataset.groupFront] = Ix(ow);
      return Kw
    }

    function Px(ww, dw, xw) {
      const [Kw, ow] = (0, sw.useState)(null), vw = (0, sw.useRef)({
        layout: ww,
        shown: dw,
        onDrop: xw
      });
      vw.current = {
        layout: ww,
        shown: dw,
        onDrop: xw
      };
      const Ow = (0, sw.useRef)(null),
        Ww = (0, sw.useRef)(!1);
      Vx(null !== Kw, (0, sw.useCallback)((() => {
        var ww;
        null === (ww = Ow.current) || void 0 === ww || ww.call(Ow)
      }), []));
      const Sw = (0, sw.useCallback)(((ww, dw) => {
        if (0 !== dw.button || Ow.current) return;
        dw.preventDefault();
        const xw = dw.currentTarget,
          sw = xw.closest(".CodeEditorMainArea"),
          {
            pointerId: Kw,
            clientX: Sw,
            clientY: Cw
          } = dw;
        let Hw = null;
        Ww.current = !1;
        const bw = dw => {
            if (dw.pointerId === Kw) {
              if (!Hw) {
                if (Math.hypot(dw.clientX - Sw, dw.clientY - Cw) < 6) return;
                const {
                  layout: xw,
                  shown: Kw
                } = vw.current, ow = Nx(sw);
                Hw = {
                  id: ww,
                  x: 0,
                  y: 0,
                  main: ow.main,
                  code: ow.code,
                  guides: bx(xw, Kw, ww, ow),
                  target: null
                }, Ww.current = !0, (0, tx.x)()
              }
              dw.preventDefault(), Hw = {
                ...Hw,
                x: dw.clientX,
                y: dw.clientY,
                target: mx(Hw.guides, dw.clientX, dw.clientY)
              }, ow(Hw)
            }
          },
          mw = dw => {
            if (dw.pointerId !== Kw) return;
            const xw = Hw && mx(Hw.guides, dw.clientX, dw.clientY);
            tw(), Yw(), xw && vw.current.onDrop(ww, xw.place, xw.keepsCodeRoom)
          },
          Dw = ww => {
            ww.pointerId === Kw && Mw()
          },
          Yw = () => {
            setTimeout((() => {
              Ww.current = !1
            }))
          },
          tw = () => {
            Ow.current = null, window.removeEventListener("pointermove", bw), window.removeEventListener("pointerup", mw), window.removeEventListener("lostpointercapture", Dw), xw.isConnected && xw.hasPointerCapture(Kw) && xw.releasePointerCapture(Kw), ow(null)
          },
          Mw = () => {
            tw(), Ww.current && window.addEventListener("pointerup", Yw, {
              once: !0
            })
          };
        Ow.current = Mw, xw.setPointerCapture(Kw), window.addEventListener("pointermove", bw), window.addEventListener("pointerup", mw), window.addEventListener("lostpointercapture", Dw)
      }), []);
      return {
        drag: Kw,
        press: Sw,
        consumeClick: (0, sw.useCallback)((() => Ww.current), [])
      }
    }

    function yx() {
      const ww = (0, Td.j)(Ud.e),
        [dw, xw] = (0, fd.v)(Xd),
        sw = ww ? rd : dw,
        Kw = Zd(sw, rd) ? null : () => {
          xw(rd)
        };
      return {
        narrow: ww,
        layout: sw,
        setLayout: xw,
        reset: Kw
      }
    }

    function Ex(ww) {
      const {
        layout: dw
      } = yx();
      return function(ww, dw) {
        const xw = Fd(ww, dw);
        return qd.flatMap((ww => xw[ww].map((ww => ww.active))))
      }(dw, ww)
    }

    function fx(ww) {
      let {
        panels: dw,
        worldExpanded: xw,
        children: Kw
      } = ww;
      const {
        t: ow
      } = (0, Pw.I)(), {
        narrow: vw,
        layout: Ow,
        setLayout: Ww
      } = yx(), Sw = !vw && !xw, Cw = Ad.filter((ww => !1 !== dw[ww])), Hw = ww => dw[ww], [bw] = (0, sw.useState)((() => new Map)), mw = (0, sw.useRef)(Ow), Dw = (0, sw.useRef)(null);
      Zd(mw.current, Ow) || (Dw.current ??= function(ww) {
        const dw = [],
          xw = document.activeElement;
        let sw = null;
        for (const Kw of ww) {
          for (const ww of Kw.querySelectorAll("*")) 0 === ww.scrollTop && 0 === ww.scrollLeft || dw.push([ww, ww.scrollTop, ww.scrollLeft]);
          xw instanceof HTMLElement && Kw.contains(xw) && (sw = () => xw)
        }
        return () => {
          var ww, xw;
          for (const [sw, Kw, ow] of dw) sw.scrollTop = Kw, sw.scrollLeft = ow;
          null === (ww = sw) || void 0 === ww || null === (xw = ww()) || void 0 === xw || xw.focus({
            preventScroll: !0
          })
        }
      }(bw.values())), (0, sw.useLayoutEffect)((() => {
        var ww;
        mw.current = Ow, null === (ww = Dw.current) || void 0 === ww || ww.call(Dw), Dw.current = null
      }), [Ow]);
      const [Yw, tw] = (0, sw.useState)(null);
      (0, sw.useEffect)((() => {
        if (!Yw) return;
        const ww = setTimeout((() => {
          tw(null)
        }), 5e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Yw]);
      const Mw = (0, sw.useCallback)(((ww, dw) => {
          tw({
            front: ww,
            content: ow("codeEditorPanels:joinedForCode", {
              panel: ow(jd[ww]),
              group: ow(jd[dw])
            })
          })
        }), [ow]),
        nw = (0, sw.useCallback)(((ww, dw, xw) => {
          Ww(ed(Xd.get(), ww, dw)), xw && "join" in dw && Mw(ww, dw.join)
        }), [Ww, Mw]),
        {
          drag: Vw,
          press: Iw,
          consumeClick: yw
        } = Px(Ow, Cw, nw),
        Ew = (0, sw.useRef)(null);
      Ew.current = (ww, dw) => {
        const xw = dw.target;
        Sw && xw.closest("[data-panel-drag]") && !xw.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Iw(ww, dw)
      };
      const fw = ww => {
          let dw = bw.get(ww);
          return dw || (dw = document.createElement("div"), dw.className = "CodeEditorPanelHost", dw.addEventListener("pointerdown", (dw => {
            Ew.current(ww, dw)
          })), bw.set(ww, dw)), dw
        },
        Jw = (ww, dw) => {
          const xw = function(ww, dw, xw, sw) {
            const Kw = kd(ww, xw),
              ow = Fd(ww, dw)[Kw],
              vw = sw.groups[xw];
            if (!ow.some((ww => 1 === ww.ids.length && ww.ids[0] === xw)) || !vw) return null;
            const Ow = ld(Kw);
            return (ow.length > 1 ? (Ow ? vw.height : vw.width) < 160 : Ow ? sw.codeWidth < 280 : sw.code.height < 160) ? Hx(Object.keys(sw.groups).filter((ww => ww !== xw)), vw, sw) : null
          }(dw, Cw, ww, Nx(fw(ww).closest(".CodeEditorMainArea")));
          return xw ? (Mw(ww, xw), ed(dw, ww, {
            join: xw
          })) : dw
        },
        pw = (0, sw.useRef)(null),
        Tw = Cw.join();
      (0, sw.useLayoutEffect)((() => {
        const ww = pw.current;
        pw.current = Cw;
        const dw = Cw.filter((dw => ww && !ww.includes(dw)));
        if (vw || 0 === dw.length) return;
        const xw = Xd.get(),
          sw = dw.reduce(Gd, xw),
          Kw = 1 === dw.length ? Jw(dw[0], sw) : sw;
        Zd(Kw, xw) || Ww(Kw)
      }), [Tw, vw]);
      const Uw = Object.fromEntries(Cw.map((ww => [ww, Hw(ww).close]))),
        iw = Fd(Ow, Cw),
        aw = ww => Qd(Ow, ww.ids[0]).ids[0],
        Aw = function(ww) {
          const dw = dw => ww[dw].flatMap((ww => ww.ids)),
            xw = ww => {
              const xw = dw(ww);
              return xw.length > 0 ? gd.find((ww => {
                let [dw] = ww;
                return xw.includes(dw)
              }))[1] : "0px"
            },
            sw = dw("left").some((ww => "chat" !== ww));
          return {
            left: xw("left"),
            right: sw ? `min(${xw("right")}, calc(70% - ${xw("left")}))` : xw("right"),
            top: dx(dw("top")),
            bottom: dx(dw("bottom"))
          }
        }(iw),
        jw = ww => iw[ww].length > 0 && (0, hw.jsx)(sx, {
          dock: ww,
          groups: iw[ww],
          groupKey: aw,
          size: Aw[ww],
          hostFor: fw,
          closers: Uw,
          worldExpanded: xw,
          movable: Sw,
          onPress: Iw,
          consumeClick: yw,
          activate: Bd,
          hint: Yw
        });
      return (0, hw.jsxs)(hw.Fragment, {
        children: [jw("left"), (0, hw.jsxs)("div", {
          className: Nw()("CodeEditorCentre", {
            HoldsWorld: [...iw.top, ...iw.bottom].some((ww => ww.ids.includes("worldView")))
          }),
          children: [jw("top"), (0, hw.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Kw
          }), jw("bottom")]
        }), jw("right"), Vw && (0, hw.jsx)(Yx, {
          drag: Vw
        }), Cw.map((ww => (0, pd.createPortal)(Hw(ww).content, fw(ww), ww)))]
      })
    }

    function Jx(ww) {
      let {
        label: dw,
        hint: xw
      } = ww;
      return (0, hw.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, hw.jsx)("span", {
          children: dw
        }), (0, hw.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: xw
        })]
      })
    }

    function px(ww) {
      let {
        label: dw,
        hint: xw,
        checked: sw,
        onChange: Kw
      } = ww;
      return (0, hw.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, hw.jsx)(Jx, {
          label: dw,
          hint: xw
        }), (0, hw.jsx)(Pd.e, {
          checked: sw,
          onChange: ww => {
            Kw(ww.target.checked)
          }
        })]
      })
    }

    function Tx(ww) {
      let {
        setting: dw,
        label: xw,
        hint: sw
      } = ww;
      const [Kw, ow] = (0, fd.v)(dw);
      return (0, hw.jsx)(px, {
        label: xw,
        hint: sw,
        checked: Kw,
        onChange: ow
      })
    }

    function Ux() {
      const {
        t: ww
      } = (0, Pw.I)(), dw = (0, Nd.c)(), xw = (0, Nd.d)();
      return dw ? (0, hw.jsx)(hw.Fragment, {
        children: ["logs", "errors"].map((sw => {
          var Kw;
          const ow = Vd.q[sw],
            vw = dw.state.rules.find((ww => ww.key === ow));
          return vw ? (0, hw.jsx)(px, {
            label: ww("logs" === sw ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: ww("codeEditorConsole:inChatHint"),
            checked: null !== (Kw = xw.get(ow)) && void 0 !== Kw ? Kw : !0 === vw.value,
            onChange: ww => {
              xw.hold(ow, ww, dw.send({
                type: "setRule",
                key: ow,
                value: ww
              }, `rule:${ow}`))
            }
          }, ow) : null
        }))
      }) : null
    }

    function ix() {
      const {
        t: ww
      } = (0, Pw.I)(), {
        reset: dw
      } = yx();
      return dw ? (0, hw.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, hw.jsx)(Jx, {
          label: ww("codeEditorPanels:panelLayout"),
          hint: ww("codeEditorPanels:panelLayoutHint")
        }), (0, hw.jsx)(tw.h, {
          className: "CodeEditorButton",
          onClick: dw,
          children: ww("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function ax(ww) {
      let {
        engine: dw,
        onSetEngine: xw,
        aiHints: sw,
        isWorldCode: Kw,
        variation: ow
      } = ww;
      const {
        t: vw
      } = (0, Pw.I)(), [Ow] = (0, fd.v)(fd.f), {
        answer: Ww,
        hasPlayer: Sw
      } = (0, Ed.f)(yd.i);
      return (0, hw.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, hw.jsx)(dd.d, {
          children: vw("codeEditor:moreOptions")
        }), dw && (0, hw.jsx)(px, {
          label: vw("codeEditorEngine:toggle"),
          hint: vw("codeEditorEngine:toggleHint"),
          checked: "ses" === dw,
          onChange: ww => {
            xw(ww ? "ses" : "quickjs")
          }
        }), sw && (0, hw.jsx)(px, {
          label: vw("codeEditorAiHints:toggle"),
          hint: vw("codeEditorAiHints:toggleHint"),
          checked: sw.shown,
          onChange: sw.setShown
        }), sw && Sw && (0, hw.jsx)(px, {
          label: vw("aiHelperSafetyCheck:toggle"),
          hint: vw("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Ww,
          onChange: Jd.h
        }), sw && fd.f.canChange && (0, hw.jsx)(px, {
          label: vw("codeEditorAiKeySafetyCheck:toggle"),
          hint: vw("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: Ow,
          onChange: Jd.e
        }), (0, hw.jsx)(Tx, {
          setting: fd.j,
          label: vw("codeEditorConsole:errorNotes"),
          hint: vw("codeEditorConsole:errorNotesHint")
        }), (0, hw.jsx)(Tx, {
          setting: fd.o,
          label: vw("codeEditorConsole:logNotes"),
          hint: vw("codeEditorConsole:logNotesHint")
        }), Kw && (0, hw.jsx)(Tx, {
          setting: fd.s,
          label: vw("codeEditorWhatRan:toggle"),
          hint: vw("codeEditorWhatRan:toggleHint")
        }), (0, hw.jsx)(Ux, {}), (0, hw.jsx)(ix, {}), ow && (0, hw.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, hw.jsx)(Id.e, {
            label: "codeEditor:variationLabel",
            children: (0, hw.jsx)(bd.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: ow.name,
              onValueChange: ow.setName,
              onEnter: ow.reload
            })
          }), (0, hw.jsx)(tw.C, {
            className: "CodeEditorButton",
            onClick: ow.reload,
            children: vw("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var Ax = xw(1912),
      jx = xw(39637),
      hx = xw(39644);

    function qx(ww) {
      let {
        close: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), sw = [{
        name: xw("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: xw("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: xw("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, hw.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, hw.jsx)(dd.d, {
          children: xw("codeEditor:tutorialsTitle")
        }), (0, hw.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: sw.map((ww => (0, hw.jsx)(tw.f, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              dw(), (0, hx.B)(ww.tutorial)
            },
            children: ww.name
          }, ww.tutorial)))
        })]
      })
    }
    var ux = xw(30);

    function rx() {
      const {
        t: ww
      } = (0, Pw.I)();
      return (0, hw.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, hw.jsx)("p", {
          children: ww("winterGameJam:enter")
        }), (0, hw.jsx)("p", {
          children: ww("winterGameJam:prize")
        })]
      })
    }
    const lx = "winterGameJamPopupShown",
      kx = ["welcome", "docsOverview", "aiHelperOverview"];

    function Qx(ww) {
      let {
        onExport: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), Kw = (0, sw.useRef)(null), ow = (0, sw.useRef)(dw);
      ow.current = dw;
      const vw = () => {
        ux.k.setItem(lx, !0), Kw.current = function(ww) {
          let {
            onPublish: dw
          } = ww;
          return Aw.NotificationProvider.showCustomPopup({
            body: ww => (0, hw.jsx)(aw.j, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, hw.jsx)(rx, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  ww(), dw()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: zw.b
          })
        }({
          onPublish: () => {
            ow.current("Holiday")
          }
        })
      };
      return (0, sw.useEffect)((() => {
        const ww = () => {
          !0 === ux.k.getItem(lx) || kx.some((ww => null !== (0, hx.n)(ww))) || Aw.NotificationProvider.hasPopup() || vw()
        };
        let dw = setTimeout(ww, 0);
        const xw = () => {
            clearTimeout(dw), dw = setTimeout(ww, 0)
          },
          sw = (0, hx.F)(xw),
          ow = Aw.NotificationProvider.subscribePopupChanges(xw);
        return () => {
          var ww;
          clearTimeout(dw), sw(), ow(), null === (ww = Kw.current) || void 0 === ww || ww.tearDownNotification()
        }
      }), []), (0, hw.jsxs)(tw.f, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: xw("winterGameJam:button"),
        onClick: vw,
        children: [(0, hw.jsx)(iw.b, {
          name: "snowflake"
        }), (0, hw.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: xw("winterGameJam:button")
        })]
      })
    }
    var Rx = xw(836),
      zx = xw(2797),
      ex = xw(42819),
      Gx = xw(3911);
    const Fx = (0, sw.forwardRef)((function(ww, dw) {
      let {
        value: xw,
        onChange: sw,
        onSubmit: Kw,
        placeholder: ow,
        maxLength: vw,
        rows: Ow = 2,
        allowNewLines: Ww = !1,
        onKeyDown: Sw,
        before: Cw
      } = ww;
      const {
        t: Hw
      } = (0, Pw.I)(), bw = "" !== xw.trim(), mw = () => {
        bw && Kw()
      };
      return (0, hw.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Cw, (0, hw.jsx)("textarea", {
          ref: dw,
          className: "PanelPromptInput",
          value: xw,
          maxLength: vw,
          rows: Ow,
          placeholder: ow,
          spellCheck: !1,
          autoComplete: "off",
          onChange: ww => {
            sw(Ww ? ww.target.value : ww.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: ww => {
            ww.nativeEvent.isComposing || 229 === ww.nativeEvent.keyCode ? ww.stopPropagation() : "Escape" !== ww.key && (ww.stopPropagation(), null === Sw || void 0 === Sw || Sw(ww), ww.defaultPrevented || "Enter" !== ww.key || Ww && ww.shiftKey || (ww.preventDefault(), mw()))
          }
        }), (0, hw.jsx)(tw.f, {
          className: "PanelPromptSend",
          disabled: !bw,
          onClick: mw,
          ariaLabel: Hw("codeEditorPanels:send"),
          children: (0, hw.jsx)(iw.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function Zx(ww) {
      let {
        inputRef: dw
      } = ww;
      const {
        t: xw
      } = (0, Pw.I)(), {
        messages: Kw,
        reportedPlayers: ow,
        channel: vw
      } = (0, Gx.n)(), [Ow, Ww] = (0, sw.useState)(""), Sw = (0, sw.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, hw.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, hw.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, hw.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: xw("codeEditorChat:title")
          })
        }), 0 === Kw.length ? (0, hw.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: xw("codeEditorChat:empty")
        }) : (0, hw.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, hw.jsx)(ex.b, {
            messages: Kw,
            reportedPlayers: ow
          })
        }), (0, hw.jsx)(Fx, {
          ref: dw,
          value: Ow,
          onChange: Ww,
          onSubmit: () => {
            (0, Gx.j)(Ow), Ww(""), Sw.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: Uw.zc,
          rows: 1,
          placeholder: vw ? xw("touchOnly" === (0, Rx.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: vw.channelName
          }) : xw("codeEditorChat:placeholder"),
          before: vw && (0, hw.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: vw.elementBgColor
            },
            onClick: () => {
              Gx.c.selectNextChannel(), dw.current.focus()
            },
            children: (0, hw.jsx)(zx.c, {
              text: vw.elementContent
            })
          }),
          onKeyDown: ww => {
            const dw = Ow === Sw.current.text;
            if ("ArrowUp" !== ww.key && "ArrowDown" !== ww.key || !dw && "" !== Ow) "Tab" === ww.key && !ww.shiftKey && vw && (ww.preventDefault(), Gx.c.selectNextChannel());
            else {
              ww.preventDefault();
              const xw = dw ? Sw.current.stepsBack : 0;
              Sw.current = (0, Gx.f)(xw + ("ArrowUp" === ww.key ? 1 : -1)), Ww(Sw.current.text)
            }
          }
        })]
      })
    }
    var Xx = xw(14),
      Bx = xw(2802),
      Lx = xw(1693);
    class gx {
      constructor(ww, dw, xw) {
        this.measure = ww, this.apply = dw, this.now = xw, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var ww, dw;
        return null !== (ww = null === (dw = this.last) || void 0 === dw ? void 0 : dw.rect) && void 0 !== ww ? ww : null
      }
      sync() {
        const ww = function(ww) {
          const dw = Math.round(ww.left),
            xw = Math.round(ww.top);
          return {
            left: dw,
            top: xw,
            width: Math.round(ww.right) - dw,
            height: Math.round(ww.bottom) - xw
          }
        }(this.measure());
        if (ww.width <= 0 || ww.height <= 0) return;
        const dw = this.now(),
          xw = this.last;
        let sw = {
          width: ww.width,
          height: ww.height
        };
        null === xw || ww.width === xw.rect.width && ww.height === xw.rect.height || (this.resizing = dw - this.resizedAt < 100, this.resizedAt = dw);
        const Kw = null !== xw && this.resizing && dw - this.resizedAt < 100 && (ww.width !== xw.bufferSize.width || ww.height !== xw.bufferSize.height);
        Kw && (this.stretchedAt ??= dw), Kw && dw - this.stretchedAt < 250 ? sw = xw.bufferSize : this.stretchedAt = null;
        const ow = {
          rect: ww,
          bufferSize: sw
        };
        var vw, Ow;
        null !== xw && (Ow = ow, (vw = xw).rect.left === Ow.rect.left && vw.rect.top === Ow.rect.top && vw.rect.width === Ow.rect.width && vw.rect.height === Ow.rect.height && vw.bufferSize.width === Ow.bufferSize.width && vw.bufferSize.height === Ow.bufferSize.height) || (this.last = ow, this.apply(ow))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function ws(ww) {
      const {
        style: dw
      } = document.documentElement;
      for (const [xw, sw] of [
          ["--worldViewLeft", null === ww || void 0 === ww ? void 0 : ww.left],
          ["--worldViewTop", null === ww || void 0 === ww ? void 0 : ww.top],
          ["--worldViewWidth", null === ww || void 0 === ww ? void 0 : ww.width],
          ["--worldViewHeight", null === ww || void 0 === ww ? void 0 : ww.height]
        ]) void 0 === sw ? dw.removeProperty(xw) : dw.setProperty(xw, `${sw}px`)
    }
    var ds = xw(1688);

    function xs(ww) {
      return (0, ds.y)().some((dw => dw !== ww))
    }

    function ss(ww, dw) {
      return ww.map((ww => dw ? String(ww) : ww.toFixed(1))).join(", ")
    }

    function Ks(ww) {
      let {
        freeCamera: dw,
        picking: xw,
        hovered: Kw
      } = ww;
      const {
        t: ow
      } = (0, Pw.I)(), vw = (0, sw.useRef)(null), Ww = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => {
        const ww = (ww, dw) => {
            ww.textContent !== dw && (ww.textContent = dw)
          },
          xw = () => {
            const xw = dw ? Ow.gameBridge.lookup("freeCameraPos", null) : null;
            ww(vw.current, ss(null !== xw && void 0 !== xw ? xw : Ow.gameBridge.lookup("localPos", null), !1));
            const sw = Ow.gameBridge.lookup("targetedBlockPos", null);
            ww(Ww.current, sw ? ss(sw, !0) : "-")
          };
        return xw(), (0, Lx.tb)(xw)
      }), [dw]), (0, hw.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, hw.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: ow(dw ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, hw.jsx)("span", {
          ref: vw
        }), (0, hw.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: ow("codeEditorWorld:lookingAt")
        }), (0, hw.jsx)("span", {
          ref: Ww,
          hidden: xw
        }), xw && (0, hw.jsxs)(hw.Fragment, {
          children: [(0, hw.jsx)("span", {
            children: Kw ? ss(Kw.pos, !0) : "-"
          }), Kw && (0, hw.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Kw.name
          })]
        })]
      })
    }
    var os = xw(43079),
      vs = xw(2071);

    function Os(ww) {
      const dw = ww.currentTarget.getBoundingClientRect();
      return {
        x: (ww.clientX - dw.left) / dw.width,
        y: (ww.clientY - dw.top) / dw.height
      }
    }

    function Ws(ww) {
      const [dw, xw] = (0, sw.useState)(!1), [Kw, ow] = (0, sw.useState)(null), vw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => {
        if (!dw) return;
        let ww = null,
          xw = null,
          sw = 1 / 0;
        const Kw = (0, Lx.nb)((dw => {
          sw += dw;
          const Kw = vw.current;
          if (Kw === xw && sw < 100) return;
          xw = Kw, sw = 0;
          const Ww = Kw && Ow.gameBridge.lookup("blockAtViewPoint", Kw);
          var Sw, Cw;
          (Sw = Ww) === (Cw = ww) || null !== Sw && null !== Cw && Sw.name === Cw.name && (0, os.h)(Sw.pos, Cw.pos) && (0, os.h)(Sw.normal, Cw.normal) || (ww = Ww, ow(Ww), Ow.gameBridge.send("setBlockHighlight", Ww))
        }));
        return () => {
          Kw(), null !== ww && Ow.gameBridge.send("setBlockHighlight", null), ow(null)
        }
      }), [dw]);
      const Ww = (0, sw.useCallback)((() => {
        xw(!1)
      }), []);
      Vx(dw, Ww);
      const Sw = sw => {
          if (!dw) return;
          const Kw = Ow.gameBridge.lookup("blockAtViewPoint", Os(sw));
          null !== Kw && (xw(!1), ww(Kw.pos))
        },
        Cw = dw ? (0, vs.f)(Sw, "pointerup") : null,
        Hw = {
          onPointerDown: ww => {
            null === Cw || void 0 === Cw || Cw.onPointerDown(ww)
          },
          onPointerMove: ww => {
            vw.current = Os(ww)
          },
          onPointerLeave: () => {
            vw.current = null
          },
          onPointerUp: null === Cw || void 0 === Cw ? void 0 : Cw.onPointerUp,
          onClick: ww => {
            "pointerType" in ww.nativeEvent && "touch" === ww.nativeEvent.pointerType || Sw(ww)
          }
        };
      return {
        picking: dw,
        setPicking: xw,
        hovered: Kw,
        slotHandlers: Hw
      }
    }

    function Ss(ww) {
      Ow.gameBridge.send("setFreeCameraMovesFly", ww)
    }

    function Cs(ww) {
      let {
        shown: dw,
        inView: xw,
        setShown: Kw,
        canInsertCode: Ow,
        unlock: Ww
      } = ww;
      const {
        t: Sw
      } = (0, Pw.I)(), {
        isTouchScreen: Hw
      } = (0, Xx.o)(["isTouchScreen"]), bw = (0, sw.useRef)(null), mw = (0, sw.useCallback)((() => {
        var ww;
        null === (ww = bw.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === ww || ww.focus()
      }), []), {
        control: Dw,
        take: Mw,
        release: nw,
        blocked: Vw
      } = function(ww, dw) {
        const [xw, Kw] = (0, sw.useState)("none"), ow = (0, sw.useRef)("none"), [Ow, Ww] = (0, sw.useState)(!1), Sw = ww => {
          ow.current = ww, Kw(ww)
        }, Cw = (0, sw.useCallback)((() => {
          const xw = ow.current;
          "none" !== xw && (Sw("none"), (0, ds.B)(dw.request), "mouse" === xw && ww())
        }), [ww, dw]), Hw = (0, sw.useCallback)((ww => {
          xs(dw.request) ? Ww(!0) : (Sw("mouse" === ww && "touchOnly" !== (0, Rx.d)() ? "mouse" : "touch"), (0, ds.z)(dw.request))
        }), [dw]);
        return (0, vw.h)("pointerLockUpdate", (ww => {
          ww && "touch" === ow.current && "touchOnly" !== (0, Rx.d)() ? Sw("mouse") : ww || "mouse" !== ow.current || Cw()
        })), (0, sw.useEffect)((() => {
          if (!Ow) return;
          const ww = () => {
            xs(dw.request) || Ww(!1)
          };
          return ww(), (0, ds.q)(ww)
        }), [Ow, dw]), Vx("none" !== xw, Cw), (0, sw.useEffect)((() => {
          if ("none" === xw) return;
          const ww = ww => {
            (0, nx.f)(ww.target) && Cw()
          };
          return document.addEventListener("focusin", ww), () => {
            document.removeEventListener("focusin", ww)
          }
        }), [xw, Cw]), (0, sw.useEffect)((() => (document.addEventListener("pointerlockerror", Cw), () => {
          document.removeEventListener("pointerlockerror", Cw)
        })), [Cw]), (0, sw.useEffect)((() => () => {
          "none" !== ow.current && dw.wanted() && (0, ds.B)(dw.request)
        }), [dw]), {
          control: xw,
          take: Hw,
          release: Cw,
          blocked: Ow
        }
      }(mw, Ww), Iw = (0, Td.j)(Ud.e);
      (0, sw.useEffect)((() => {
        "touch" !== Dw || "shown" !== dw || Iw ? "none" === Dw && "expanded" === dw && Kw("shown") : Kw("expanded")
      }), [Dw, Iw]),
      function(ww, dw, xw) {
        const Kw = (0, sw.useRef)(dw);
        Kw.current = dw;
        const ow = (0, sw.useRef)(null);
        (0, sw.useLayoutEffect)((() => {
          if (!xw) return;
          const dw = new gx((() => ww.current.getBoundingClientRect()), (ww => {
            var dw;
            "none" !== Kw.current && ws(null !== (dw = null === ww || void 0 === ww ? void 0 : ww.rect) && void 0 !== dw ? dw : null), (0, Lx.Bb)().setGameView(ww)
          }), (() => performance.now()));
          ow.current = dw, dw.sync();
          const sw = (0, Lx.jb)((() => {
            dw.sync()
          }));
          return () => {
            sw(), Xx.c.set({
              worldPanelHud: null
            }), dw.stop(), ow.current = null
          }
        }), [ww, xw]), (0, sw.useLayoutEffect)((() => {
          const ww = ow.current;
          ww && (ww.sync(), ws("none" === dw ? null : ww.rect), Xx.c.set({
            worldPanelHud: dw
          }))
        }), [dw, xw])
      }(bw, "touch" === Dw ? "touchControls" : "none", xw), (0, sw.useEffect)((() => {
        xw || nw()
      }), [xw, nw]);
      const {
        picking: yw,
        setPicking: Ew,
        hovered: fw,
        slotHandlers: {
          onPointerDown: Jw,
          ...pw
        }
      } = Ws((ww => {
        ow.m.Mb("CodeEditorInsertText", {
          text: `[${ww.join(", ")}]`,
          focus: !Hw
        }), (0, Ud.e)() && Kw("hidden")
      })), Tw = function() {
        const {
          allowed: ww,
          movesFly: dw
        } = (0, Cw.k)("freeCamera"), xw = (0, sw.useRef)(dw), Kw = (0, sw.useRef)(dw);
        return Kw.current !== dw && (Kw.current = dw, xw.current = dw), (0, sw.useEffect)((() => () => {
          xw.current && Ss(!1)
        }), []), {
          allowed: ww,
          on: dw,
          toggle: () => {
            xw.current = !dw, Ss(!dw)
          }
        }
      }(), Uw = (0, Yw.l)("hideCoordinates"), aw = (0, Cw.k)("localPlayerAlive"), Aw = !aw || Vw;
      (0, sw.useEffect)((() => {
        aw || nw()
      }), [aw, nw]), (0, sw.useEffect)((() => {
        !Aw && Ow && xw || Ew(!1)
      }), [Aw, Ow, xw, Ew]);
      const jw = Tw.on ? tw.m : tw.f,
        qw = yw ? tw.m : tw.f;
      return (0, hw.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, hw.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, hw.jsx)("span", {
            className: "WorldPanelTitle",
            children: Sw("codeEditorWorld:title")
          }), "touch" === Dw && !Iw && (0, hw.jsx)(tw.f, {
            className: "WorldPanelButton",
            onClick: nw,
            children: Sw("codeEditorWorld:backToCode")
          }), !Aw && Tw.allowed && !Hw && (0, hw.jsx)(Ax.g, {
            tooltipInner: Sw("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, hw.jsx)(jw, {
              className: "WorldPanelButton",
              ariaPressed: Tw.on,
              ariaLabel: Sw("codeEditorWorld:freeCamera"),
              onClick: Tw.toggle,
              children: (0, hw.jsx)(iw.b, {
                name: "video"
              })
            })
          }), !Aw && Ow && (0, hw.jsx)(Ax.g, {
            tooltipInner: Sw("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, hw.jsxs)(qw, {
              className: "WorldPanelButton",
              ariaPressed: yw,
              onClick: () => {
                nw(), Ew(!yw)
              },
              children: [(0, hw.jsx)(iw.b, {
                name: "crosshairs"
              }), Sw("codeEditorWorld:pick")]
            })
          })]
        }), !Uw && (0, hw.jsx)(Ks, {
          freeCamera: Tw.on,
          picking: yw,
          hovered: fw
        }), (0, hw.jsxs)("div", {
          ref: bw,
          className: Nw()("WorldPanelSlot", {
            TouchControl: "touch" === Dw,
            Picking: yw
          }),
          onPointerDown: ww => {
            0 !== ww.button || Aw || yw || Mw(ww.pointerType), Jw(ww)
          },
          ...pw,
          children: [!Aw && !yw && (0, hw.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !Aw && "touch" !== Dw && (0, hw.jsxs)("div", {
            className: "WorldPanelHint",
            children: [yw && Sw(Hw ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !yw && "none" === Dw && !Tw.on && Sw(Hw ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !yw && "none" === Dw && Tw.on && Sw("codeEditorWorld:clickToFly"), "mouse" === Dw && (0, hw.jsxs)(hw.Fragment, {
              children: [(0, hw.jsx)(Bx.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), Sw("codeEditorWorld:backToCode")]
            })]
          }), Aw && (0, hw.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, hw.jsx)("span", {
              children: Sw(aw ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, hw.jsx)(tw.f, {
              onClick: Mx.i,
              children: Sw("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Hs = xw(5756),
      bs = xw(5538),
      ms = xw(43088),
      Ds = xw(43095);

    function Ys(ww) {
      return "notStarted" === ww.verdict || "failed" === ww.verdict || "notRun" === ww.verdict
    }

    function ts(ww, dw) {
      return "pending" === dw.verdict ? ww("codeEditorConsole:blockRunPending", {
        n: dw.id
      }) : "failed" === dw.verdict ? ww("codeEditorConsole:blockRunFailed", {
        n: dw.id
      }) : "notRun" === dw.verdict ? void 0 === dw.reason ? ww("codeEditorConsole:blockRunNotRun", {
        n: dw.id
      }) : ww("codeEditorConsole:blockRunNotRunBecause", {
        n: dw.id,
        reason: dw.reason
      }) : ww("codeEditorConsole:blockRunRan", {
        n: dw.id
      })
    }

    function cs(ww, dw) {
      return "pending" === dw.verdict ? ww("codeEditorConsole:runPending", {
        n: dw.id
      }) : Ys(dw) ? ww("failed" === dw.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: dw.id
      }) : "unchanged" === dw.verdict ? ww("codeEditorConsole:runUnchanged", {
        n: dw.id
      }) : dw.callbacks.length > 0 ? ww("codeEditorConsole:runRunning", {
        n: dw.id,
        callbacks: dw.callbacks.join(", ")
      }) : ww("codeEditorConsole:runRunningNoCallbacks", {
        n: dw.id
      })
    }
    const Ms = (0, sw.memo)((function(ww) {
      let {
        entry: dw,
        goToLine: xw
      } = ww;
      const {
        t: Kw
      } = (0, Pw.I)(), [ow, vw] = (0, sw.useState)(!1), Ow = (0, Vd.o)(dw.kind), {
        location: Ww
      } = dw;
      return (0, hw.jsxs)("div", {
        className: Nw()("ConsoleRow", {
          ConsoleRowError: Ow,
          ConsoleRowNotice: "notice" === dw.kind,
          ConsoleRowResult: "result" === dw.kind
        }),
        children: [(0, hw.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== dw.callback && (0, hw.jsx)("span", {
            className: "ConsoleRowCallback",
            children: dw.callback
          }), (0, hw.jsx)("span", {
            className: "ConsoleRowText",
            children: Ow ? (0, ms.e)(dw.text, void 0, void 0 === dw.callback).text : dw.text
          }), dw.count > 1 && (0, hw.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": Kw("codeEditorConsole:repeats", {
              count: dw.count
            }),
            children: ["\xd7", dw.count]
          }), Ww && (0, hw.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": dw.codeBlock ? Kw("codeEditorConsole:goToBlockLine", {
              line: Ww.line
            }) : Kw("codeEditorConsole:goToLine", {
              path: Ww.path,
              line: Ww.line
            }),
            onClick: () => {
              xw(Ww)
            },
            children: dw.codeBlock ? Kw("codeEditorConsole:blockLine", {
              line: Ww.line
            }) : `${Ww.path}:${Ww.line}`
          }), Ow && (0, hw.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": ow,
            onClick: () => {
              vw(!ow)
            },
            children: Kw(ow ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), ow && (0, hw.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: dw.text
        })]
      })
    }));

    function ns(ww) {
      var dw;
      let {
        state: xw,
        filter: Kw,
        codeBlock: ow,
        goToLine: vw
      } = ww;
      const {
        t: Ow
      } = (0, Pw.I)(), Ww = (0, sw.useRef)(null), Sw = (0, sw.useRef)(!0), Cw = (0, sw.useRef)(0);
      (0, sw.useLayoutEffect)((() => {
        const ww = Ww.current;
        Sw.current && (ww.scrollTop = ww.scrollHeight)
      }), [xw.entries, xw.runs, Kw]), (0, sw.useEffect)((() => {
        const ww = Ww.current,
          dw = new ResizeObserver((() => {
            Sw.current && (ww.scrollTop = ww.scrollHeight)
          }));
        return dw.observe(ww), () => {
          dw.disconnect()
        }
      }), []);
      const Hw = new Map;
      for (const sw of xw.entries) {
        if (!(0, Ds.e)(sw, Kw)) continue;
        const ww = Hw.get(sw.runId);
        ww ? ww.push(sw) : Hw.set(sw.runId, [sw])
      }
      const bw = ww => (0, hw.jsx)(Ms, {
        entry: ww,
        goToLine: vw
      }, ww.id);
      return (0, hw.jsx)("div", {
        className: "ConsoleListView",
        children: (0, hw.jsxs)("div", {
          ref: Ww,
          className: "ConsoleList",
          onScroll: ww => {
            const dw = ww.currentTarget,
              xw = dw.scrollTop < Cw.current;
            Cw.current = dw.scrollTop, Sw.current = dw.scrollHeight - dw.scrollTop - dw.clientHeight < 8 || Sw.current && !xw
          },
          children: [(null !== (dw = Hw.get(0)) && void 0 !== dw ? dw : []).map(bw), xw.runs.map((ww => {
            var dw;
            return (0, hw.jsxs)(sw.Fragment, {
              children: [(0, hw.jsx)("div", {
                className: Nw()("ConsoleRunDivider", {
                  ConsoleRunFailed: Ys(ww)
                }),
                children: ow ? ts(Ow, ww) : cs(Ow, ww)
              }), (null !== (dw = Hw.get(ww.id)) && void 0 !== dw ? dw : []).map(bw)]
            }, ww.id)
          }))]
        })
      })
    }

    function Vs(ww) {
      let {
        store: dw,
        codeBlock: xw,
        run: Kw,
        goToLine: ow
      } = ww;
      const {
        t: vw
      } = (0, Pw.I)(), Ow = (0, bs.c)(dw), [Ww, Sw] = (0, sw.useState)("all"), Cw = 0 === Ow.entries.length && 0 === Ow.runs.length;
      return (0, hw.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, hw.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, hw.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: vw("codeEditorConsole:title")
          }), Kw && (0, hw.jsx)(Ax.g, {
            tooltipInner: vw(xw ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, hw.jsxs)(tw.m, {
              className: "CodeEditorConsoleButton",
              onClick: Kw,
              children: [(0, hw.jsx)(iw.b, {
                name: "play"
              }), vw("codeEditorConsole:run")]
            })
          }), (0, hw.jsx)(Ax.g, {
            tooltipInner: vw("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, hw.jsx)(tw.f, {
              className: "CodeEditorConsoleButton",
              ariaLabel: vw("codeEditorConsole:clear"),
              onClick: () => {
                dw.clear()
              },
              children: (0, hw.jsx)(iw.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, hw.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, hw.jsx)(Hs.b, {
            options: [{
              value: "all",
              label: vw("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: vw("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: vw("codeEditorConsole:filterLogs")
            }],
            value: Ww,
            onChange: Sw,
            ariaLabel: vw("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Cw && (0, hw.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: vw(Kw ? xw ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Cw && (0, hw.jsx)(ns, {
          state: Ow,
          filter: Ww,
          codeBlock: xw,
          goToLine: ow
        })]
      })
    }
    var Is = xw(43101);

    function Ns(ww) {
      let {
        store: dw,
        codeBlock: xw,
        run: Kw,
        goToLine: ow
      } = ww;
      const [vw, Ow] = (0, fd.v)(fd.i), Ww = null !== dw && vw, Sw = (0, sw.useCallback)((() => {
        Ow(!0), Bd("console")
      }), [Ow]), Cw = (0, sw.useCallback)((() => {
        Ow(!1)
      }), [Ow]), Hw = (0, sw.useCallback)((() => {
        vw ? Cw() : Sw()
      }), [vw, Cw, Sw]);
      (0, sw.useEffect)((() => {
        if (null !== dw) return function(ww, dw, xw) {
          var sw, Kw;
          if (!dw) {
            let ww = 0;
            return Is.e.subscribeErrors((dw => {
              let {
                mine: sw,
                runId: Kw
              } = dw;
              sw && Kw !== ww && !(0, Ud.e)() && (ww = Kw, xw())
            }))
          }
          let ow = null !== (sw = null === (Kw = ww.getState().runs.at(-1)) || void 0 === Kw ? void 0 : Kw.id) && void 0 !== sw ? sw : 0;
          return ww.subscribe((() => {
            const dw = ww.getState().runs.at(-1);
            "failed" !== (null === dw || void 0 === dw ? void 0 : dw.verdict) || dw.id === ow || (0, Ud.e)() || (ow = dw.id, xw())
          }))
        }(dw, xw, Sw)
      }), [dw, xw, Sw]);
      const bw = (0, sw.useCallback)((ww => {
        let {
          path: dw,
          line: xw,
          column: sw
        } = ww;
        ow(dw, xw, void 0 === sw ? void 0 : sw - 1)
      }), [ow]);
      return {
        shown: Ww,
        toggle: Hw,
        close: Cw,
        render: () => dw && (0, hw.jsx)(Vs, {
          store: dw,
          codeBlock: xw,
          run: Kw,
          goToLine: bw
        })
      }
    }
    var Ps = xw(3948),
      ys = xw(42795),
      Es = xw(43115),
      fs = xw(43105),
      ps = xw(43111);

    function Ts(ww) {
      return ww.join(",")
    }
    const Us = {
      entries: [],
      runs: [],
      activity: null
    };
    class as {
      constructor() {
        this.state = Us, this.nextRunId = 1, this.merger = new fs.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = ww => (this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const ww = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((dw => dw === ww || (0, Ds.i)(dw)))
          })
        }
      }
      startRun(ww) {
        this.merger.forgetRepeats();
        const dw = {
            id: this.nextRunId++,
            startedAt: ww,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          xw = [...this.state.runs, dw],
          sw = xw.length > 50 ? xw[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === sw ? xw : xw.slice(1),
          entries: null === sw ? this.state.entries : this.state.entries.filter((ww => ww.runId > sw))
        }), dw
      }
      settle(ww, dw) {
        const xw = this.state.runs.find((dw => {
          let {
            id: xw
          } = dw;
          return xw === ww
        }));
        xw && (0, Ds.i)(xw) && this.setState({
          ...this.state,
          runs: this.state.runs.map((ww => ww === xw ? {
            ...ww,
            ...dw
          } : ww))
        })
      }
      addLine(ww, dw, xw) {
        var sw, Kw, ow;
        const vw = null === (sw = dw.codeBlock) || void 0 === sw ? void 0 : sw.line,
          Ow = void 0 === vw ? dw : {
            ...dw,
            location: {
              path: Es.e,
              line: vw
            }
          },
          Ww = null !== (Kw = null === (ow = this.state.runs.at(-1)) || void 0 === ow ? void 0 : ow.id) && void 0 !== Kw ? Kw : 0,
          {
            entries: Sw,
            runs: Cw
          } = this.merger.add(this.state.entries, this.state.runs, Ow, ww, Ww, xw);
        this.setState({
          ...this.state,
          entries: Sw,
          runs: Cw
        })
      }
      setState(ww) {
        this.state = ww;
        for (const dw of this.listeners) dw()
      }
    }
    const As = new class {
      constructor(ww) {
        this.deps = ww, this.blocks = new Map, this.leaveArmed = !1, ww.source.subscribeChat((ww => {
          this.addLine(ww)
        })), ww.source.subscribeRuns((ww => {
          this.settleRun(ww)
        }))
      }
      forBlock(ww) {
        return this.blockAt(ww)
      }
      startRun(ww) {
        const dw = this.blockAt(ww),
          xw = dw.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          dw.settle(xw.id, {
            verdict: "notRun"
          })
        }), Is.c), xw.id
      }
      blockAt(ww) {
        this.armLeave();
        const dw = Ts(ww);
        let xw = this.blocks.get(dw);
        return xw || (xw = new as, this.blocks.set(dw, xw)), xw
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(ww) {
        var dw;
        null === (dw = this.blocks.get(Ts(ww.pos))) || void 0 === dw || dw.settle(ww.runId, {
          verdict: ww.verdict,
          ..."notRun" === ww.verdict && null !== ww.reason ? {
            reason: ww.reason
          } : {}
        })
      }
      addLine(ww) {
        let {
          content: dw,
          worldCodeOutput: xw
        } = ww;
        var sw;
        null !== xw && void 0 !== xw && xw.codeBlock && (null === (sw = this.blocks.get(Ts(xw.codeBlock.pos))) || void 0 === sw || sw.addLine((0, Ps.c)(dw), xw, this.deps.now()))
      }
    }({
      source: new ps.b,
      onNextLeave: ys.b,
      now: Date.now,
      setTimeout: (ww, dw) => {
        window.setTimeout(ww, dw)
      }
    });

    function hs(ww) {
      let {
        kb: dw,
        setWorld: xw,
        toggleWorld: sw,
        aiShown: Kw,
        closeAi: ow
      } = ww;
      const {
        t: vw
      } = (0, Pw.I)(), Ow = Kw ? "ai" : "hidden" !== dw ? "world" : "code", Ww = [{
        value: "code",
        label: vw("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: vw("codeEditorWorld:title")
      }];
      Kw && Ww.push({
        value: "ai",
        label: vw("codeEditorWorld:aiPane")
      });
      return (0, hw.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, hw.jsx)(Hs.b, {
          options: Ww,
          value: Ow,
          onChange: ww => {
            "world" !== ww ? (Kw && ow(), xw("hidden")) : "hidden" === dw ? sw() : ow()
          },
          ariaLabel: vw("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var qs = xw(1664),
      us = xw(3129);

    function rs(ww) {
      let {
        forceOpen: dw,
        children: xw
      } = ww;
      const {
        t: Kw
      } = (0, Pw.I)(), [ow, vw] = (0, sw.useState)(!1), Ow = ow || dw, Ww = (0, sw.useRef)(null), Sw = (0, sw.useRef)(null), Cw = (0, sw.useCallback)((() => {
        vw(!1)
      }), []);
      return (0, us.b)(Ww, Cw), Vx(ow, Cw), (0, qs.s)("popup", Sw, Cw, Ow), (0, hw.jsxs)("div", {
        ref: Ww,
        className: "CodeEditorWindowsMenu",
        children: [(0, hw.jsx)(Ax.g, {
          tooltipInner: Kw("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: Ow,
          children: (0, hw.jsxs)(tw.C, {
            className: "CodeEditorButton",
            ariaExpanded: Ow,
            onClick: () => {
              vw(!ow)
            },
            children: [Kw("codeEditorPanels:windows"), (0, hw.jsx)(iw.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), Ow && (0, hw.jsx)(mw.e, {
          level: 3,
          surface: "raised",
          ref: Sw,
          className: "CodeEditorWindowsList",
          children: xw
        })]
      })
    }
    const ls = (0, sw.forwardRef)((function(ww, dw) {
      let {
        id: xw,
        shown: sw,
        toggle: Kw,
        className: ow
      } = ww;
      const {
        t: vw
      } = (0, Pw.I)();
      return (0, hw.jsxs)("label", {
        ref: dw,
        className: Nw()("CodeEditorWindowEntry", ow),
        "data-pad-focusable": !0,
        children: [(0, hw.jsx)(iw.b, {
          name: hd[xw]
        }), (0, hw.jsx)("span", {
          className: "CodeEditorWindowName",
          children: vw(jd[xw])
        }), (0, hw.jsx)(Pd.e, {
          checked: sw,
          onChange: Kw
        })]
      })
    }));
    var ks = xw(7172),
      Qs = xw(7074),
      Rs = xw(1417),
      zs = xw(1428),
      es = xw(39671),
      Gs = xw(39662);
    const Fs = {
        request: ds.e,
        wanted: () => (0, zs.j)(Rs.f.stack())
      },
      Zs = {
        request: ds.i,
        wanted: () => null !== Rs.f.topDialog()
      };
    var Xs = xw(2024);

    function Bs() {
      return (0, Xs.m)({
        byPlayer: !0
      }), !0
    }

    function Ls(ww, dw) {
      const xw = (0, sw.useRef)(dw);
      xw.current = dw, (0, sw.useEffect)((() => {
        if (!ww) return;
        const dw = ww => {
          (0, nx.f)(ww.target) && !(0, nx.b)(ww) && (0, nw.t)(ww.code) && (ww.stopPropagation(), ww.preventDefault(), function(ww) {
            const dw = xw => {
              xw.code === ww && ("keyup" === xw.type ? (window.removeEventListener("keydown", dw, !0), window.removeEventListener("keyup", dw, !0)) : xw.repeat && xw.stopPropagation())
            };
            window.addEventListener("keydown", dw, !0), window.addEventListener("keyup", dw, !0)
          }(ww.code), xw.current())
        };
        window.addEventListener("keydown", dw, !0);
        const sw = (0, Mx.d)(Bs);
        return () => {
          window.removeEventListener("keydown", dw, !0), sw()
        }
      }), [ww])
    }
    var gs = xw(43118),
      wK = xw(2073),
      dK = xw(4982);
    const xK = (0, sw.lazy)((() => Promise.all([xw.e(367), xw.e(364), xw.e(366), xw.e(363), xw.e(120), xw.e(365), xw.e(141), xw.e(169), xw.e(362)]).then((() => xw(55119))))),
      sK = (0, sw.lazy)((() => Promise.all([xw.e(115), xw.e(117), xw.e(118), xw.e(116), xw.e(369)]).then((() => xw(55300))))),
      KK = (0, sw.lazy)((() => Promise.all([xw.e(367), xw.e(366), xw.e(120), xw.e(117), xw.e(118), xw.e(116), xw.e(365), xw.e(141), xw.e(129)]).then((() => xw(55302)))));

    function oK(ww) {
      return Ow.gameBridge.query("worldCodeAiChunk", ww)
    }

    function vK() {
      return Ow.gameBridge.query("worldCodeAiGameState", null)
    }

    function OK(ww) {
      const {
        gsUrl: dw,
        gameNameWithVariation: xw,
        lobbyName: sw
      } = Sd();
      return (0, bw.postJsonWithMetricsCookiesAndJsonResponse)(`${dw}/code/get-lobby-code`, Hw.Ib["get-lobby-code"].toBuffer({
        gameNameWithVariation: xw,
        lobbyName: sw,
        path: ww
      }), {
        retries: 1
      })
    }

    function WK(ww) {
      void 0 !== ww && (0, wK.reportAnalyticsClick)({
        id: "code_editor.open",
        value: ww
      })
    }
    let SK = !1;
    const CK = [],
      HK = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      bK = (0, sw.memo)((function(ww) {
        var dw, xw, Iw, jw;
        let {
          show: lw,
          onOpen: Qw,
          onClose: Rw,
          isLobbyCode: Gw
        } = ww;
        const Fw = (0, sw.useRef)(""),
          [Zw, Xw] = (0, sw.useState)(null),
          Bw = (0, sw.useRef)(Gw),
          [dd, xd] = (0, sw.useState)({
            message: null,
            type: null
          }),
          [sd, Kd] = (0, sw.useState)(""),
          od = dd.message ? dd : {
            message: sd,
            type: "warning"
          },
          [vd, Wd] = (0, sw.useState)(!0),
          [Hd, bd] = (0, fd.v)(fd.l),
          [md, Dd] = (0, fd.v)(fd.c),
          [Yd, Vd] = (0, sw.useState)(!1),
          [Id, Nd] = (0, sw.useState)(!1),
          Pd = (0, sw.useRef)(null),
          yd = (0, sw.useRef)(!1);
        (0, sw.useEffect)((() => {
          var ww;
          Id && yd.current && (yd.current = !1, null === (ww = Pd.current) || void 0 === ww || ww.focus())
        }), [Id]);
        const Ed = (0, ks.g)(),
          Jd = (0, sw.useRef)(null),
          pd = (0, sw.useRef)(null);
        (0, sw.useEffect)((() => {
          lw && (Jd.current = null)
        }), [lw]);
        const {
          worldPanelHud: Td
        } = (0, Xx.o)(["worldPanelHud"]), jd = (0, Rs.l)(zs.C), hd = (0, Rs.l)(zs.i), qd = (0, Rs.l)(zs.n), ud = (0, Rs.l)(dK.n), rd = (0, Rs.l)(dK.k), ld = ww => {
          !lw || "report" === ww && Gw || (Gw || (Jd.current = ww), tx.current = !0)
        };
        (0, vw.h)("OpenReportMenu", (() => {
          ld("report")
        })), (0, vw.h)("OpenStoreFromCodeEditor", (() => {
          ld("store")
        })), (0, sw.useEffect)((() => {
          const ww = Jd.current;
          null === ww || "report" === ww && ("makeReport" === jd || "makeDiscordReport" === jd) || "store" === ww && hd || (Jd.current = null, qd ? ow.m.Mb("EditCodeBlock", {
            pos: Zw,
            canChangePos: Bw.current
          }) : (0, hx.v)())
        }), [jd, hd, qd, Zw]);
        const kd = (0, sw.useRef)(!1);
        (0, sw.useEffect)((() => {
          Gw && (ud ? lw ? kd.current && (kd.current = !1, pd.current = os.current, ow.m.Mb("EditLobbyCode", {
            pos: Zw
          })) : kd.current = !0 : kd.current && (kd.current = !1, (0, hx.v)()))
        }), [ud, lw, Gw, Zw]), (0, sw.useEffect)((() => {
          if (lw) return () => {
            pd.current = null
          }
        }), [lw]);
        const [Qd, Rd] = function() {
          const [ww, dw] = (0, sw.useState)(SK);
          return (0, vw.h)("CodeEditorAiHelperShown", (ww => {
            dw(ww)
          })), [ww, (0, sw.useCallback)((ww => {
            SK = ww, ow.m.Mb("CodeEditorAiHelperShown", ww)
          }), [])]
        }(), [zd, ed] = (0, sw.useState)(null), [Gd, Fd] = (0, sw.useState)([]), [Zd, Xd] = (0, sw.useState)(0), [Ld, gd] = (0, sw.useState)(0), [wx, dx] = (0, sw.useState)(""), xx = (0, sw.useRef)(null), [sx, Kx] = (0, sw.useState)(Gw ? gs.f : null), ox = Gw || null !== Zw, vx = (0, Yw.l)("canEditCode"), Ox = (0, Yw.l)("canUseDevCreativeItems"), Wx = (0, jx.o)("welcome"), Sx = (0, jx.o)("docsOverview"), Cx = Sx ? "docsOverview" : "welcome", Hx = null !== Sx && void 0 !== Sx ? Sx : Wx, bx = !!vx && ("docsButton" === Hx || "hideDocsButton" === Hx), mx = (0, jx.o)("aiHelperOverview"), Dx = mx ? "aiHelperOverview" : "welcome", Yx = null !== mx && void 0 !== mx ? mx : Wx, tx = (0, sw.useRef)(!1), cx = (0, sw.useRef)(!1), nx = (0, sw.useRef)(null), [Vx, Ix] = (0, sw.useState)(""), [Nx, Px] = (0, sw.useState)(!1), [yx, Jx] = (0, sw.useState)(null), px = (0, Cw.k)("connectedGame"), Tx = Gw && vx && "classic" === px.gameNameWithVariation && !(0, yw.D)(px.lobbyName), [Ux, ix] = (0, sw.useState)(null), [ux, rx] = (0, sw.useState)({
          [Ew.f]: ""
        }), [lx, kx] = (0, sw.useState)(void 0), Rx = `${px.gameNameWithVariation}/${px.lobbyName}`;
        (0, sw.useEffect)((() => {
          kx(void 0)
        }), [Rx]);
        const [zx, ex] = (0, sw.useState)({
          assets: {},
          revision: 0
        }), Gx = (0, sw.useRef)(zx), Fx = (0, sw.useCallback)((ww => {
          var dw;
          ww.revision < Gx.current.revision || (Gx.current = ww, ex(ww), Kd(ww.startupError ? `Schematics could not load: ${ww.startupError}` : ""), null === (dw = Ms.current) || void 0 === dw || dw.onLobbyFilesChanged({
            ...Hs.current,
            ...(0, kw.o)(ww.assets)
          }))
        }), []), [Bx, Lx] = (0, sw.useState)(Ew.f), [gx, ws] = (0, sw.useState)(null), [ds, xs] = (0, sw.useState)(null), ss = (0, sw.useRef)(!1), Ks = (0, sw.useRef)(null), os = (0, sw.useRef)(Bx);
        os.current = Bx;
        const vs = (0, sw.useRef)(gx);
        vs.current = gx;
        const Os = gx ? null : yx,
          Ws = Os && !Os.engineLocked ? Os.worldCodeEngine : null,
          Ss = (0, sw.useRef)(ds);
        Ss.current = ds;
        const Hs = (0, sw.useRef)(ux);
        Hs.current = ux;
        const bs = (0, sw.useRef)(null),
          ms = (0, sw.useRef)(null),
          [Ds, Ys] = (0, sw.useState)(!1),
          ts = (0, gw.n)(),
          cs = (0, sw.useRef)([]),
          Ms = (0, sw.useRef)(null),
          ns = (0, sw.useRef)(null),
          Vs = (0, sw.useRef)(null);

        function Ps(ww) {
          xd(ww), clearTimeout(nx.current), nx.current = setTimeout((() => {
            xd({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const ys = (0, sw.useCallback)((function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ss.current && Ks.current && (Ow.gameBridge.send("sendCodeCollab", {
              Ms: fw.d.Leave,
              Vs: (0, fw.z)(Ks.current),
              BS: !!ww || null
            }), ss.current = !1, Ks.current = null), ix(null)
          }), []),
          fs = (0, sw.useCallback)((ww => {
            const dw = {
              kind: "lobby",
              path: ww
            };
            Ks.current = dw, Lx(ww), Fw.current = "", Ow.gameBridge.send("sendCodeCollab", {
              Ms: fw.d.Join,
              Vs: (0, fw.z)(dw)
            }), ss.current = !0
          }), []),
          ps = (0, sw.useCallback)((ww => {
            var dw;
            const xw = null === (dw = ns.current) || void 0 === dw ? void 0 : dw.collabState;
            return xw && "lobby" === xw.docKey.kind && xw.docKey.path === ww && os.current === ww ? Promise.resolve({
              doc: xw.doc,
              version: xw.version,
              clientID: xw.clientID,
              docKey: xw.docKey,
              httpConfig: xw.httpConfig
            }) : new Promise(((dw, xw) => {
              const sw = setTimeout((() => {
                  cs.current = cs.current.filter((ww => ww !== Kw)), xw(new Error(`Timed out joining ${ww}`))
                }), 15e3),
                Kw = xw => {
                  "lobby" === xw.docKey.kind && xw.docKey.path === ww && (clearTimeout(sw), cs.current = cs.current.filter((ww => ww !== Kw)), dw(xw))
                };
              cs.current.push(Kw), os.current !== ww ? (ys(!0), fs(ww)) : ss.current || fs(ww)
            }))
          }), [fs, ys]),
          Ts = (0, sw.useCallback)((async function(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const sw = Date.now();
            let Kw = ww in Hs.current;
            for (; Kw !== dw;) {
              if (Date.now() - sw > xw) throw new Error(`Timed out waiting for lobby path ${ww} present=${dw}`);
              await (0, wd.O)(50), Kw = ww in Hs.current
            }
          }), []),
          Us = (0, sw.useCallback)((ww => {
            const dw = Hs.current,
              xw = Ew.f in dw && Ew.j in dw;
            if (!(0, Jw.e)(ww) || xw) {
              if (os.current === ww) {
                var sw;
                const Kw = xw && (0, Jw.e)(ww) ? ww === Ew.f ? Ew.j : Ew.f : null !== (sw = (0, Jw.b)(dw)) && void 0 !== sw ? sw : Ew.f;
                ms.current = {
                  fromPath: ww,
                  toPath: Kw
                }, Lx(Kw)
              }
              Ow.gameBridge.send("sendCodeCollab", {
                Ms: fw.d.DeleteFile,
                Vs: (0, fw.z)({
                  kind: "lobby",
                  path: os.current
                }),
                LS: ww
              })
            }
          }), []),
          as = (0, sw.useCallback)((ww => {
            pd.current = null, ws(null), xs(null), !Gw || ww === os.current && ss.current || (ys(!0), fs(ww))
          }), [Gw, ys, fs]),
          qs = (0, sw.useCallback)(((ww, dw) => {
            const xw = rw.f[ww],
              sw = xw && dw in xw.files ? dw : "index.ts";
            if (ww !== vs.current || sw !== Ss.current) {
              var Kw;
              if (ww !== vs.current) null === (Kw = Ms.current) || void 0 === Kw || Kw.stopContinuousSync(), ys(!0);
              ws(ww), xs(sw)
            }
          }), [ys]),
          us = (0, sw.useCallback)((ww => {
            var dw;
            const xw = os.current,
              sw = Hs.current[xw],
              Kw = ss.current && !vs.current && xw in ww && void 0 !== sw ? {
                ...ww,
                [xw]: sw
              } : ww;
            rx(Kw);
            const ow = bs.current;
            if (ow && ow in ww) bs.current = null, ow !== os.current && as(ow);
            else if (!(os.current in ww) && ss.current && !vs.current) {
              var vw;
              as(null !== (vw = (0, Jw.b)(ww)) && void 0 !== vw ? vw : Ew.f)
            }
            null === (dw = Ms.current) || void 0 === dw || dw.onLobbyFilesChanged({
              ...Kw,
              ...(0, kw.o)(Gx.current.assets)
            })
          }), [as]),
          Xs = (0, sw.useCallback)((() => OK(os.current).then((async ww => {
            if (!ss.current || !ww.files) return null;
            us(ww.files);
            const dw = await Cd({
              action: "state"
            });
            return Fx(dw), {
              ...ww.files,
              ...(0, kw.o)(dw.assets)
            }
          })).catch((ww => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", ww), Ps({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [us, Fx]),
          wK = () => {
            Rw()
          },
          bK = lw && rd;
        Ls(bK, wK), (0, sw.useEffect)((() => {
          if (Kd(""), !lw || !Gw) return;
          let ww = !1;
          return Gx.current = {
            assets: {},
            revision: 0
          }, ex(Gx.current), Cd({
            action: "state"
          }).then((dw => {
            ww || Fx(dw)
          })).catch((dw => {
            console.error("Could not load project schematics", dw), ww || Kd("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            ww = !0
          }
        }), [lw, Gw, Fx]);
        const mK = (0, sw.useCallback)((function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Ks.current && ("lobby" === Ks.current.kind && Is.e.startRun(), Ow.gameBridge.send("sendCodeCollab", {
              Ms: fw.d.Submit,
              Vs: (0, fw.z)(Ks.current),
              ...ww ? {
                ys: "keepOpen"
              } : {}
            }))
          }), []),
          DK = function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Wx && ((0, hx.g)("exportButton"), tx.current = !0), (0, Ww.g)(ww), cx.current = !0, wK()
          },
          YK = (0, sw.useCallback)((() => {
            if (!Ks.current || "lobby" !== Ks.current.kind) return;
            const ww = Vx.trim();
            (0, pw.x)(ww) ? (Ow.gameBridge.send("sendCodeCollab", {
              Ms: fw.d.ReloadAsVariation,
              Vs: (0, fw.z)(Ks.current),
              ys: ww
            }), Px(!1)) : Ps({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [Vx]),
          tK = (0, sw.useCallback)((ww => {
            Ow.gameBridge.send("sendCodeCollab", {
              Ms: fw.d.SetEngine,
              Vs: (0, fw.z)({
                kind: "lobby",
                path: os.current
              }),
              ys: ww
            })
          }), []),
          cK = (0, sw.useCallback)((ww => {
            if (!vs.current && vx && (Bw.current || Gw)) {
              if (Gw) {
                var dw;
                const xw = (0, Jw.n)(Hs.current, os.current),
                  sw = (0, Tw.k)(ww, xw);
                return Fw.current = sw, rx((ww => ({
                  ...ww,
                  [os.current]: sw
                }))), void(null === (dw = Ms.current) || void 0 === dw || dw.onDocTextChanged(os.current, sw))
              }
              Fw.current = ww, dx(ww)
            }
          }), [vx, Gw]);
        (0, vw.h)("EditLobbyCode", (ww => {
          var dw;
          let {
            pos: xw,
            source: sw
          } = ww;
          Mw.featureFlags.canSeePlayerWrittenText && Gw && (ys(), Xw(xw), Fw.current = "", rx({
            [Ew.f]: ""
          }), Jx(null), Lx(Ew.f), ws(null), xs(null), bs.current = null, ms.current = null, null === (dw = Ms.current) || void 0 === dw || dw.stopContinuousSync(), (0, dK.n)(Rs.f.stack()) || Qw(), WK(sw), fs(Ew.f))
        })), (0, vw.h)("EditCodeBlock", (ww => {
          let {
            pos: dw,
            canChangePos: xw,
            source: sw
          } = ww;
          if (Mw.featureFlags.canSeePlayerWrittenText && !Gw)
            if (ys(), null !== dw && (dw = [...dw]), Xw(dw), Bw.current = xw, null !== dw) {
              var Kw;
              Fw.current = "", dx(""), Qw(), "codeEditor" === (null === (Kw = Rs.f.topDialog()) || void 0 === Kw ? void 0 : Kw.menu) && WK(sw);
              const ww = {
                  kind: "codeBlock",
                  pos: dw
                },
                ow = (0, fw.z)(ww);
              xx.current !== ow && (xx.current = ow, Fd([]), gd(Zd)), Kx((0, gs.d)(ow, [dw[0], dw[1], dw[2]], !!xw)), Ks.current = ww, Ow.gameBridge.send("sendCodeCollab", {
                Ms: fw.d.Join,
                Vs: (0, fw.z)(ww)
              }), ss.current = !0
            } else lw && Rw()
        })), (0, vw.h)("codeCollabRejoin", (ww => {
          const dw = Ks.current ? (0, fw.z)(Ks.current) : null;
          dw && ww.docKey === dw && (Fw.current = ww.doc, Gw || dx(ww.doc), ix((dw => dw ? {
            ...dw,
            doc: ww.doc,
            version: ww.version,
            clientID: (0, uw.f)()
          } : dw)))
        })), (0, vw.h)("codeCollab", (ww => {
          var dw;
          const xw = Ks.current ? (0, fw.z)(Ks.current) : null;
          if (ww.type === fw.g.LobbyFilesChanged && Gw) {
            if ("string" !== typeof ww.files) return void Xs();
            try {
              us(JSON.parse(ww.files))
            } catch (Ww) {
              console.error("[CodeCollab] Failed to parse lobby files", Ww), Xs()
            }
            return
          }
          if (ww.type === fw.g.EngineSettings && Gw) return void Jx(cd(ww.engineSettings));
          const sw = ww.type === fw.g.Joined ? (0, fw.m)(ww.docKey) : null,
            Kw = Gw && "lobby" === (null === (dw = Ks.current) || void 0 === dw ? void 0 : dw.kind) && (0, Jw.e)(Ks.current.path) && "lobby" === (null === sw || void 0 === sw ? void 0 : sw.kind) && (0, Jw.e)(sw.path);
          if (!xw || ww.docKey === xw || Kw)
            if (ww.type !== fw.g.ForceClose) {
              if (lw)
                if (ww.type === fw.g.Joined) {
                  var vw;
                  const Sw = JSON.parse(ww.peers),
                    Cw = ww.existingCursors ? JSON.parse(ww.existingCursors) : [],
                    mw = (0, uw.f)(),
                    Dw = Sd(),
                    {
                      gsUrl: Yw,
                      gameNameWithVariation: tw,
                      lobbyName: Mw
                    } = Dw,
                    nw = null !== (vw = (0, fw.m)(ww.docKey)) && void 0 !== vw ? vw : Ks.current;
                  nw && (Ks.current = nw, "lobby" === nw.kind && (Lx(nw.path), os.current = nw.path));
                  const Vw = nw || (Gw ? {
                    kind: "lobby",
                    path: os.current
                  } : {
                    kind: "codeBlock",
                    pos: Zw
                  });

                  function Iw(dw) {
                    var xw, sw;
                    if (dw.schematicId && kx(dw.schematicId), !ss.current) return;
                    const Kw = null !== (xw = dw.code) && void 0 !== xw ? xw : "",
                      ow = null !== (sw = dw.collabVersion) && void 0 !== sw ? sw : 0;
                    Fw.current = Kw, Gw || dx(Kw), Gw && dw.files ? rx(dw.files) : Gw && rx((ww => ({
                      ...ww,
                      [os.current]: Kw
                    })));
                    const vw = {
                      doc: Kw,
                      version: ow,
                      clientID: mw,
                      docKey: Vw,
                      peers: Sw,
                      editorCount: ww.editorCount,
                      existingCursors: Cw,
                      httpConfig: Dw
                    };
                    if (ix(vw), "lobby" === Vw.kind) {
                      var Ow;
                      const ww = {
                        doc: Kw,
                        version: ow,
                        clientID: mw,
                        docKey: Vw,
                        httpConfig: Dw
                      };
                      for (const dw of [...cs.current]) dw(ww);
                      null === (Ow = Ms.current) || void 0 === Ow || Ow.startWhenReady()
                    }
                    dw.canSeeCode ? (clearTimeout(nx.current), xd({
                      message: null,
                      type: null
                    })) : function(ww) {
                      clearTimeout(nx.current), xd(ww)
                    }(HK);
                    const Ww = pd.current;
                    pd.current = null, Gw && Ww && dw.files && Ww in dw.files && Ww !== os.current && as(Ww)
                  }
                  Gw ? OK(os.current).then(Iw).catch((ww => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", ww), ys()
                  })) : (0, bw.postJsonWithMetricsCookiesAndJsonResponse)(`${Yw}/code/get-code-block`, Hw.Ib["get-code-block"].toBuffer({
                    gameNameWithVariation: tw,
                    lobbyName: Mw,
                    pos: Zw
                  }), {
                    retries: 1
                  }).then(Iw).catch((ww => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", ww), ys()
                  }))
                } else if (ww.type === fw.g.Presence) {
                if (!xw) return;
                const Nw = JSON.parse(ww.peers);
                ix((dw => dw ? {
                  ...dw,
                  peers: Nw,
                  editorCount: ww.editorCount
                } : dw))
              }
            } else {
              var Ow;
              if (!xw) return;
              lw && Gw && "keptOpen" === ww.updates && ow.m.Mb("CodeEditorKeepEdits");
              const Pw = Ks.current;
              ss.current = !1, Ks.current = null, ix(null);
              if (!Gw || "close" === ww.updates) return (0, Qs.i)(), void(lw && Rw());
              if (!lw) return;
              const yw = Hs.current,
                pw = ms.current;
              ms.current = null;
              const Tw = "lobby" === (null === Pw || void 0 === Pw ? void 0 : Pw.kind) && Pw.path === (null === pw || void 0 === pw ? void 0 : pw.fromPath),
                Uw = pw && (Tw || pw.toPath in yw || (0, Jw.e)(pw.toPath)) ? pw.toPath : os.current in yw ? os.current : null !== (Ow = (0, Jw.b)(yw)) && void 0 !== Ow ? Ow : Ew.f;
              fs(Uw)
            }
        })), (0, vw.h)("WorldLinkedSchematic", (ww => {
          kx(ww)
        })), (0, vw.h)("refetchCode", (() => {
          Mw.featureFlags.canSeePlayerWrittenText && lw && ss.current && (vx || (ys(), Gw ? ow.m.Mb("EditLobbyCode", {
            pos: Zw
          }) : ow.m.Mb("EditCodeBlock", {
            pos: Zw,
            canChangePos: Bw.current
          })))
        }));
        const MK = (0, sw.useCallback)((() => {
            lw && (Vd(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [lw]),
          nK = (0, sw.useCallback)((() => {
            Vd(!1)
          }), []);
        (0, sw.useEffect)((() => {
          lw && vx && ("docsButton" === Hx && Yd ? (0, hx.g)("docsButton") : Hx && hx.h.includes(Hx) && !Yd && (Vd(!0), Rd(!1)))
        }), [lw, vx, Hx, Yd, Rd]);
        const VK = (0, sw.useCallback)((() => {
          Rd(!1)
        }), [Rd]);
        (0, sw.useEffect)((() => {
          lw && vx && ox && ("aiHelperButton" === Yx && Qd ? (0, hx.g)("aiHelperButton") : Yx && hx.e.includes(Yx) && !Qd && (Rd(!0), Vd(!1)))
        }), [lw, vx, ox, Yx, Qd, Rd]), (0, sw.useEffect)((() => {
          if (!bK || !vx) return;
          const ww = Gw ? "worldCode" : "codeBlock";
          return (0, hx.y)(ww, !0), () => {
            (0, hx.y)(ww, !1)
          }
        }), [bK, vx, Gw]), (0, sw.useEffect)((() => {
          if (lw) return () => {
            tx.current ? tx.current = !1 : (0, hx.v)()
          }
        }), [lw]), (0, sw.useEffect)((() => {
          (0, hx.z)("exportButton", !!Ox)
        }), [Ox]);
        const {
          t: IK
        } = (0, Pw.I)(), NK = !Qd && Zd > Ld, PK = NK ? tw.P : tw.C, yK = (0, sw.useCallback)(((ww, dw, xw) => {
          ow.m.Mb("CodeEditorGoToLine", {
            path: ww,
            line: dw,
            column: xw
          }), Gw && as(ww)
        }), [Gw, as]), EK = (0, sw.useMemo)((() => Gw ? Is.e : Zw && As.forBlock(Zw)), [Gw, Zw]), fK = (0, sw.useCallback)((() => {
          const ww = Ks.current;
          "codeBlock" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ow.m.Mb("codeCollabRun", {
            docKey: (0, fw.z)(ww),
            runId: As.startRun(ww.pos)
          }): mK(!0)
        }), [mK]), JK = !!vx && (Gw || !!Bw.current), pK = Ns({
          store: EK,
          codeBlock: !Gw,
          run: JK ? fK : null,
          goToLine: yK
        }), TK = (0, sw.useCallback)((ww => {
          Vs.current = ww
        }), []), UK = function(ww, dw) {
          const [xw, Kw] = (0, sw.useState)(null);
          return (0, sw.useEffect)((() => {
            if (!dw) return void Kw(null);
            let xw = !1;
            return Lw(ww).then((ww => {
              xw || Kw(ww)
            }), (ww => {
              console.error("[CodeEditor] could not collect the imported plugins", ww), xw || Kw(null)
            })), () => {
              xw = !0
            }
          }), [ww, dw]), xw
        }(ux, lw);
        (0, sw.useEffect)((() => {
          UK && gx && !UK.includes(gx) && (ws(null), xs(null), Gw && !ss.current && fs(os.current))
        }), [gx, UK, Gw, fs]), ns.current = {
          collabState: Ux,
          ensureJoinedPath: ps,
          waitForLobbyPath: Ts,
          pullLobbyFiles: Xs,
          t: IK,
          canEditCode: !!vx
        }, Ms.current || (Ms.current = new Od({
          getLobbyFiles: () => ({
            ...Hs.current,
            ...(0, kw.o)(Gx.current.assets)
          }),
          deleteSchematic: async ww => {
            const dw = await Cd({
              action: "remove",
              path: ww,
              expectedRevision: Gx.current.revision
            });
            Fx(dw)
          },
          getActivePath: () => os.current,
          getCollabSnapshot: () => {
            var ww;
            if (vs.current) return null;
            const dw = null === (ww = ns.current) || void 0 === ww ? void 0 : ww.collabState;
            return dw ? {
              doc: dw.doc,
              version: dw.version,
              clientID: dw.clientID,
              docKey: dw.docKey,
              httpConfig: dw.httpConfig
            } : null
          },
          replaceActiveDoc: (ww, dw) => {
            var xw, sw;
            return null !== (xw = null === (sw = Vs.current) || void 0 === sw ? void 0 : sw.call(Vs, ww, dw)) && void 0 !== xw && xw
          },
          ensureJoined: ww => ns.current.ensureJoinedPath(ww),
          createFile: (ww, dw) => {
            !1 !== (null === dw || void 0 === dw ? void 0 : dw.focus) && (bs.current = ww), Ow.gameBridge.send("sendCodeCollab", {
              Ms: fw.d.CreateFile,
              Vs: (0, fw.z)({
                kind: "lobby",
                path: os.current
              }),
              LS: ww
            })
          },
          renameFile: (ww, dw) => {
            const xw = (0, fw.z)({
              kind: "lobby",
              path: os.current
            });
            os.current === ww && (ms.current = {
              fromPath: ww,
              toPath: dw
            }, Lx(dw)), Ow.gameBridge.send("sendCodeCollab", {
              Ms: fw.d.RenameFile,
              Vs: xw,
              LS: ww,
              gS: dw
            })
          },
          deleteFile: ww => {
            Us(ww)
          },
          waitForLobbyPath: (ww, dw, xw) => ns.current.waitForLobbyPath(ww, dw, xw),
          pullLobbyFiles: () => ns.current.pullLobbyFiles(),
          setMessage: (ww, dw) => {
            Ps({
              message: ww,
              type: dw
            })
          },
          onUnlinked: () => {
            Ys(!1)
          },
          t: ww => ns.current.t(ww),
          canEditCode: () => ns.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: ww,
              lobbyName: dw
            } = Ow.gameBridge.latest("connectedGame");
            return (0, gw.e)(ww, dw)
          }
        }));
        const iK = (0, sw.useCallback)((async ww => {
            const dw = Ms.current;
            if (!dw) return !1;
            try {
              return await dw.writeLobbyFiles(ww)
            } catch (xw) {
              return console.error("World Code AI: couldn't write the change", xw), !1
            }
          }), []),
          aK = (0, sw.useCallback)((async ww => {
            var dw, xw;
            const sw = null === (dw = ww.find((ww => ww.path === Es.e))) || void 0 === dw ? void 0 : dw.text,
              Kw = Ks.current;
            return void 0 !== sw && "codeBlock" === (null === Kw || void 0 === Kw ? void 0 : Kw.kind) && (!(null === (xw = Vs.current) || void 0 === xw || !xw.call(Vs, (0, fw.z)(Kw), sw)) && (Fw.current = sw, dx(sw), !0))
          }), []),
          AK = (0, sw.useCallback)((async () => {
            try {
              var ww, dw;
              const xw = await OK(Ew.f);
              return !1 === xw.canSeeCode ? null : null !== (ww = xw.files) && void 0 !== ww ? ww : {
                [Ew.f]: null !== (dw = xw.code) && void 0 !== dw ? dw : ""
              }
            } catch (xw) {
              return console.error("World Code AI: couldn't read World Code for a code block", xw), null
            }
          }), []),
          jK = (0, sw.useMemo)((() => ({
            [Es.e]: wx
          })), [wx]),
          hK = (0, sw.useCallback)(((ww, dw) => {
            ow.m.Mb("CodeEditorGoToLine", {
              path: Es.e,
              line: dw
            })
          }), []);
        (0, sw.useEffect)((() => {
          Qd && lw && gd(Zd)
        }), [Qd, lw, Zd]);
        const qK = (0, sw.useCallback)((() => {
            var ww, dw;
            mK();
            const xw = (0, Mw.isTouchscreen)() ? "open World Code again" : `press ${null!==(ww=null===(dw=nw.v.OpenCodeEditor)||void 0===dw?void 0:dw[0])&&void 0!==ww?ww:"F8"}`,
              sw = Gw ? `\ud83e\udd16 Try out your change, then ${xw} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            ow.m.Mb("chat", {
              content: [{
                str: sw,
                style: {
                  color: Uw.w.cyanUiText
                }
              }]
            })
          }), [mK, Gw]),
          uK = (0, sw.useCallback)((ww => {
            const dw = Zw,
              xw = Bw.current;
            Gw || !dw || Ow.gameBridge.lookup("codeBlockClickable", dw) ? (0, Qs.l)(ww, {
              submit: () => {
                mK(), ow.m.Mb("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: Uw.w.cyanUiText
                    }
                  }]
                }), !Gw && dw && setTimeout((() => {
                  Ow.gameBridge.send("clickCodeBlock", dw)
                }), 1e3)
              },
              reopen: () => {
                (0, Mx.q)() || (Gw ? ow.m.Mb("EditLobbyCode", {
                  pos: dw
                }) : ow.m.Mb("EditCodeBlock", {
                  pos: dw,
                  canChangePos: xw
                }))
              }
            }) : qK()
          }), [mK, Gw, Zw, qK]),
          rK = (0, sw.useCallback)((() => {
            Rd(!1)
          }), [Rd]),
          lK = (0, sw.useRef)(wK);
        lK.current = wK;
        const kK = (0, sw.useCallback)((function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            ow.m.Mb("WorldCodeAiDraft", {
              text: ww,
              send: dw
            }), ow.m.Mb("EditLobbyCode", {
              pos: Zw
            })
          }), [Zw]),
          QK = (0, sw.useCallback)((ww => {
            ww.codeBlock && !Gw && lK.current(), ww.codeBlock ? ow.m.Mb("EditCodeBlock", {
              pos: [...ww.pos],
              canChangePos: ww.canChangePos
            }) : ow.m.Mb("EditLobbyCode", {
              pos: Zw
            })
          }), [Zw, Gw]);
        (0, vw.h)("WorldCodeAiDraft", (ww => {
          Gw && (ed(ww), Rd(!0))
        }));
        const RK = !!vx && !!Hx && hx.h.includes(Hx),
          zK = !!vx && !!Yx && hx.e.includes(Yx);
        (0, sw.useEffect)((() => {
          lw && Qd && ox && !RK && Vd(!1)
        }), [lw, Qd, ox, RK]);
        const eK = (0, sw.useCallback)((() => {
            Rd(!1), Vd(!1)
          }), [Rd]),
          {
            kb: GK,
            setWorld: FK,
            toggleWorld: ZK
          } = function(ww) {
            let {
              showAi: dw,
              showDocs: xw,
              showChat: Kw,
              showConsole: ow,
              hideOtherRightPanels: vw
            } = ww;
            const [Ow, Ww] = (0, sw.useState)("hidden"), Sw = (0, sw.useRef)(null), Cw = (0, sw.useCallback)((() => {
              Sw.current = null, Ww((ww => "hidden" === ww ? ww : (0, Ud.e)() ? "hidden" : "shown"))
            }), []);
            (0, sw.useEffect)((() => {
              (dw || xw) && Cw()
            }), [dw, xw, Cw]), (0, sw.useEffect)((() => {
              Kw && Cw()
            }), [Kw, Cw]), (0, sw.useEffect)((() => {
              ow && Cw()
            }), [ow, Cw]);
            const Hw = "hidden" !== Ow && (0, Ud.e)();
            (0, sw.useLayoutEffect)((() => {
              if (Hw) {
                const ww = document.activeElement;
                ww instanceof HTMLElement && ww.closest(".cm-content") && (Sw.current = ww, ww.blur())
              } else {
                var ww;
                null === (ww = Sw.current) || void 0 === ww || ww.focus(), Sw.current = null
              }
            }), [Hw]);
            const bw = (0, sw.useCallback)((() => {
              "hidden" === Ow ? (Ww("shown"), (0, Ud.e)() && vw()) : Ww("hidden")
            }), [Ow, vw]);
            return {
              kb: Ow,
              setWorld: Ww,
              toggleWorld: bw
            }
          }({
            showAi: Qd,
            showDocs: Yd,
            showChat: Id,
            showConsole: pK.shown,
            hideOtherRightPanels: eK
          }),
          XK = (0, sw.useCallback)((() => {
            FK("hidden")
          }), [FK]),
          BK = (0, sw.useCallback)((() => {
            Nd(!1)
          }), []),
          LK = Qd && null !== sx && ox,
          gK = (0, sw.useCallback)((() => {
            ed(null)
          }), []),
          [wo, xo] = (0, sw.useState)(null);
        (0, vw.h)("WorldCodeAiSelection", (ww => {
          lw && (xo(ww), Rd(!0), Vd(!1))
        }));
        const so = (0, sw.useCallback)((() => {
          xo(null)
        }), []);
        (0, sw.useEffect)((() => Is.e.subscribeErrors((ww => {
          let {
            text: dw
          } = ww;
          (Gw || null !== xx.current) && (Fd((ww => [...ww, dw].slice(-10))), Xd((ww => ww + 1)), (0, Qs.g)(dw))
        }))), [Gw]), (0, sw.useEffect)((() => {
          if (!lw || !Gw || !ts) return;
          let ww = !1;
          return (async (dw, xw) => {
            const sw = await (null === (dw = Ms.current) || void 0 === dw ? void 0 : dw.tryRestoreHandle());
            !ww && sw && (Ys(!0), null === (xw = Ms.current) || void 0 === xw || xw.startWhenReady())
          })(), () => {
            ww = !0
          }
        }), [lw, Gw, ts]), (0, sw.useEffect)((() => {
          var ww;
          lw || (null === (ww = Ms.current) || void 0 === ww || ww.stopContinuousSync(), ys(!1), cx.current && (cx.current = !1, (0, Sw.e)()))
        }), [lw, ys]);
        const Ko = (0, sw.useCallback)((async () => {
            if (ts && Ms.current) try {
              if (!await Ms.current.linkFolder()) return;
              Ys(!0), await Ms.current.startWhenReady()
            } catch (ww) {
              console.error("[WorldCodeDirectorySync] Link failed", ww), Ps({
                message: IK("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [ts, IK]),
          oo = (0, sw.useCallback)((async () => {
            Ms.current && await Ms.current.unlinkFolder()
          }), []),
          vo = (0, sw.useCallback)((() => {
            ts ? Ds ? oo() : Ko() : Aw.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: zw.b
            })
          }), [ts, Ds, Ko, oo]),
          Oo = {
            chat: Id && Ed,
            console: pK.shown,
            worldView: "hidden" !== GK,
            docs: Yd,
            ai: LK
          },
          Wo = Ex(Ad.filter((ww => Oo[ww]))),
          So = ww => Wo.includes(ww),
          Co = So("worldView") && !(Gw && null !== jd),
          Ho = ww => Oo[ww] && !So(ww),
          bo = (ww, dw) => () => {
            Ho(ww) ? Bd(ww) : dw()
          },
          mo = RK && Ho("docs") ? "docs" : zK && Ho("ai") && "ai";
        (0, sw.useEffect)((() => {
          mo && Bd(mo)
        }), [mo]);
        const Do = (0, hw.jsx)(Cs, {
            shown: GK,
            inView: Co,
            setShown: FK,
            canInsertCode: !!vx && !gx,
            unlock: Gw ? Fs : Zs
          }),
          Yo = (0, hw.jsx)(sw.Suspense, {
            fallback: (0, hw.jsx)("div", {
              className: "DocsPanel",
              children: (0, hw.jsx)(Vw.b, {})
            }),
            children: (0, hw.jsx)(sK, {
              popOutDocs: MK,
              hideDocs: nK,
              tutorialEnabled: !!vx
            })
          }),
          to = LK && (0, hw.jsx)(sw.Suspense, {
            fallback: (0, hw.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, hw.jsx)(Vw.b, {})
            }),
            children: (0, hw.jsx)(KK, {
              target: sx,
              chatKey: `${px.gameNameWithVariation}/${px.lobbyName}/aiHelper`,
              historyKey: `${px.gameNameWithVariation}/${px.lobbyName}/${sx.key}`,
              schematicId: lx,
              files: sx.codeBlock ? jK : ux,
              activePath: sx.codeBlock ? Es.e : Bx,
              canEdit: !!vx && (sx.codeBlock ? !!Bw.current : !gx),
              isLoaded: null !== Ux,
              errors: Gd,
              errorCount: Zd,
              applyFiles: sx.codeBlock ? aK : iK,
              submit: qK,
              testRun: uK,
              close: rK,
              goToLine: sx.codeBlock ? hK : yK,
              openWorldCode: sx.codeBlock ? kK : void 0,
              readWorldCode: sx.codeBlock ? AK : void 0,
              viewChunk: oK,
              viewGameState: vK,
              openTarget: vx ? QK : void 0,
              draft: zd,
              onDraftUsed: gK,
              selection: wo,
              onSelectionUsed: so
            }, sx.key)
          }),
          co = Gw && "hidden" !== GK,
          Mo = {
            CodeEditorLight: Hd,
            WorldShown: Co,
            WorldTouchControl: "touchControls" === Td
          },
          no = (0, hw.jsxs)(hw.Fragment, {
            children: [(0, hw.jsx)(Ax.g, {
              tooltipInner: IK(Ox ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: Ox ? void 0 : 0,
              hideTooltip: "exportButton" === Wx,
              children: (0, hw.jsx)(jx.k, {
                tutorial: "welcome",
                step: "exportButton",
                text: IK("codeEditor:tutorialExport"),
                enabled: !!vx,
                children: (0, hw.jsx)(tw.m, {
                  className: "CodeEditorButton",
                  disabled: !Ox,
                  onClick: () => {
                    DK()
                  },
                  padDestructive: !0,
                  children: IK("codeEditor:exportWorld")
                })
              })
            }), Ox && Date.now() < Date.UTC(2027, 0, 1) && (0, hw.jsx)(Qx, {
              onExport: DK
            }), (0, hw.jsx)(hs, {
              kb: GK,
              setWorld: FK,
              toggleWorld: ZK,
              aiShown: LK,
              closeAi: rK
            })]
          }),
          Vo = vx && (0, hw.jsx)(Ax.g, {
            tooltipInner: IK("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Wx,
            children: (0, hw.jsx)(jx.k, {
              tutorial: "welcome",
              step: "helpButton",
              text: IK("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, hw.jsx)(tw.f, {
                className: "CodeEditorHelpButton",
                ariaLabel: IK("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, hx.g)("helpButton"), Aw.NotificationProvider.showCustomPopup({
                    body: ww => (0, hw.jsx)(qx, {
                      close: ww
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: zw.b
                  })
                },
                children: (0, hw.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, hw.jsx)(iw.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          Io = (0, hw.jsxs)(hw.Fragment, {
            children: [(0, hw.jsx)(jx.e, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: IK("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!vx && !Gw
            }), (0, hw.jsx)(jx.e, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, hw.jsxs)(hw.Fragment, {
                children: [(0, hw.jsx)("p", {
                  children: IK("codeEditor:tutorialWorldCodeWelcome")
                }), (0, hw.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, hw.jsx)("li", {
                    children: IK("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, hw.jsx)("li", {
                    children: IK("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, hw.jsx)("li", {
                    children: IK("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!vx && Gw
            }), (0, hw.jsx)(qw, {
              peers: null !== (dw = null === Ux || void 0 === Ux ? void 0 : Ux.peers) && void 0 !== dw ? dw : []
            }), (0, hw.jsxs)("div", {
              className: Nw()("CodeEditorMainArea", {
                WorldCovers: Co && "expanded" === GK,
                WorldCoversWhenNarrow: Co && "shown" === GK
              }),
              children: [(0, hw.jsxs)(fx, {
                panels: {
                  chat: Oo.chat && {
                    content: (0, hw.jsx)(Zx, {
                      inputRef: Pd
                    }),
                    close: BK
                  },
                  console: Oo.console && {
                    content: pK.render(),
                    close: pK.close
                  },
                  worldView: Oo.worldView && {
                    content: Do,
                    close: XK
                  },
                  docs: Oo.docs && {
                    content: Yo,
                    close: RK ? void 0 : nK
                  },
                  ai: Oo.ai && {
                    content: to,
                    close: zK ? void 0 : rK
                  }
                },
                worldExpanded: "expanded" === GK,
                children: [Gw && (0, hw.jsx)(ew, {
                  schematics: zx.assets,
                  onManageSchematic: ww => {
                    vx && Aw.NotificationProvider.showCustomPopup({
                      body: dw => (0, hw.jsx)(td, {
                        initialPath: ww,
                        onChanged: Fx,
                        onClose: dw
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: zw.b
                    })
                  },
                  files: ux,
                  activePath: Bx,
                  canEdit: !!vx,
                  directoryLinked: Ds,
                  pluginNames: null !== UK && void 0 !== UK ? UK : CK,
                  activePluginName: gx,
                  activePluginFile: ds,
                  onSelect: as,
                  onSelectPlugin: qs,
                  onToggleDirectorySync: vo,
                  onCreate: ww => {
                    bs.current = ww, Ow.gameBridge.send("sendCodeCollab", {
                      Ms: fw.d.CreateFile,
                      Vs: (0, fw.z)({
                        kind: "lobby",
                        path: os.current
                      }),
                      LS: ww
                    })
                  },
                  onRename: (ww, dw) => {
                    os.current === ww && (ms.current = {
                      fromPath: ww,
                      toPath: dw
                    }, Lx(dw)), Ow.gameBridge.send("sendCodeCollab", {
                      Ms: fw.d.RenameFile,
                      Vs: (0, fw.z)({
                        kind: "lobby",
                        path: os.current
                      }),
                      LS: ww,
                      gS: dw
                    })
                  },
                  onRenameFolder: (ww, dw) => {
                    const [xw] = (0, Jw.j)([os.current], ww, dw);
                    xw && (ms.current = {
                      fromPath: xw[0],
                      toPath: xw[1]
                    }, Lx(xw[1])), Ow.gameBridge.send("sendCodeCollab", {
                      Ms: fw.d.RenameFolder,
                      Vs: (0, fw.z)({
                        kind: "lobby",
                        path: os.current
                      }),
                      LS: ww,
                      gS: dw
                    })
                  },
                  onDelete: Us
                }), (0, hw.jsx)(sw.Suspense, {
                  fallback: (0, hw.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, hw.jsx)(Vw.b, {})
                  }),
                  children: (0, hw.jsx)(xK, {
                    isLobbyCode: Gw,
                    code: Ux ? Ux.doc : Fw.current,
                    files: Gw ? ux : void 0,
                    activePath: Gw ? Bx : void 0,
                    pluginName: gx,
                    pluginFile: ds,
                    pluginSource: gx && ds ? null === (xw = rw.f[gx]) || void 0 === xw ? void 0 : xw.files[ds] : void 0,
                    onChange: cK,
                    canEditCode: vx,
                    setTemporaryMessage: Ps,
                    onEscape: Bs,
                    showTooltips: vd,
                    lightMode: Hd,
                    collabState: Ux,
                    setActiveDocReplacer: TK,
                    showAiHints: ox && md,
                    canAiChangeCode: JK,
                    consoleStore: EK,
                    onRemoteDocChange: ww => {
                      var dw;
                      (Fw.current = ww, Gw) ? (rx((dw => ({
                        ...dw,
                        [os.current]: ww
                      }))), null === (dw = Ms.current) || void 0 === dw || dw.onDocTextChanged(os.current, ww)) : dx(ww)
                    }
                  })
                })]
              }), (0, hw.jsx)("div", {
                className: Nw()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !od.message,
                  CodeEditorMessageSuccess: "success" === od.type
                }),
                children: od.message && (0, hw.jsx)(mw.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: od.message
                })
              })]
            }), !Gw && vx && Bw.current && (0, hw.jsx)(Md, {
              length: wx.length
            }), Gw && vx && !gx && (0, hw.jsx)(Md, {
              length: null !== (Iw = null === (jw = ux[Bx]) || void 0 === jw ? void 0 : jw.length) && void 0 !== Iw ? Iw : 0,
              worldCodeOtherFilesLength: (0, Jw.n)(ux, Bx)
            }), (null === Os || void 0 === Os ? void 0 : Os.fallback) && (0, hw.jsx)(nd, {
              fallback: Os.fallback,
              onGoToLine: yK
            }), (0, hw.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, hw.jsx)(Ax.g, {
                tooltipInner: IK(Hd ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, hw.jsx)(tw.f, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: IK(Hd ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    bd(!Hd)
                  },
                  children: (0, hw.jsx)(iw.b, {
                    name: Hd ? "moon" : "sun-bright"
                  })
                })
              }), (0, hw.jsx)(Ax.g, {
                tooltipInner: IK(co ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, hw.jsx)(tw.m, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    mK(co), co && Bd("worldView")
                  },
                  padDefaultFocus: !0,
                  children: IK("codeEditor:submitCode")
                })
              }), (0, hw.jsxs)(rs, {
                forceOpen: bx,
                children: [(0, hw.jsx)(jx.k, {
                  tutorial: Cx,
                  step: Yd ? "hideDocsButton" : "docsButton",
                  text: IK(Yd ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!vx,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Yd && "welcome" === Cx ? nK : void 0,
                  children: (0, hw.jsx)(ls, {
                    id: "docs",
                    shown: So("docs"),
                    toggle: bo("docs", (() => {
                      (0, hx.g)(Yd ? "hideDocsButton" : "docsButton"), Vd(!Yd), Rd(!1)
                    }))
                  })
                }), Ed && (0, hw.jsx)(ls, {
                  id: "chat",
                  shown: So("chat"),
                  toggle: bo("chat", (() => {
                    yd.current = !Id, Nd(!Id)
                  }))
                }), EK && (0, hw.jsx)(ls, {
                  id: "console",
                  shown: So("console"),
                  toggle: bo("console", pK.toggle)
                }), (0, hw.jsx)(ls, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: Co,
                  toggle: bo("worldView", ZK)
                })]
              }), ox && (0, hw.jsx)(jx.k, {
                tutorial: Dx,
                step: Qd ? "hideAiHelperButton" : "aiHelperButton",
                text: IK(Qd ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === Dx ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!vx,
                placement: "top",
                waitForClick: !0,
                onPrevious: Qd && "welcome" === Dx ? VK : void 0,
                children: (0, hw.jsx)(PK, {
                  className: "CodeEditorButton",
                  onClick: bo("ai", (() => {
                    (0, hx.g)(Qd ? "hideAiHelperButton" : "aiHelperButton"), Rd(!Qd), Vd(!1)
                  })),
                  children: Qd && !Ho("ai") ? "Hide AI Helper" : NK ? "Fix error with AI" : "AI Helper"
                })
              }), (0, hw.jsx)(Ax.g, {
                tooltipInner: IK("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, hw.jsx)(tw.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    ow.m.Mb("FormatCode")
                  },
                  children: IK("codeEditor:formatCode")
                })
              }), (0, hw.jsx)(Ax.g, {
                tooltipInner: IK("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, hw.jsx)(tw.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, Kw.g)(Fw.current).then((() => {
                      Ps({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Ps({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: IK("codeEditor:copyCode")
                })
              }), (0, hw.jsx)(Ax.g, {
                tooltipInner: IK(vd ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, hw.jsx)(tw.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Wd(!vd)
                  },
                  children: IK(vd ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !Gw && (0, hw.jsx)(Ax.g, {
                tooltipInner: IK("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Wx,
                children: (0, hw.jsx)(jx.k, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: IK("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!vx,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, hw.jsx)(tw.C, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Wx && ((0, hx.g)("worldCodeButton"), tx.current = !0), ow.m.Mb("EditLobbyCode", {
                        pos: Zw
                      })
                    },
                    children: IK("codeEditor:worldCode")
                  })
                })
              }), (Gw || Ws || ox) && (0, hw.jsx)(Ax.g, {
                tooltipInner: IK("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, hw.jsx)(tw.f, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    Px(!0)
                  },
                  children: (0, hw.jsx)(iw.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), Nx && (0, hw.jsx)(aw.c, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                Px(!1)
              },
              body: (0, hw.jsx)(ax, {
                engine: Ws,
                onSetEngine: tK,
                aiHints: ox ? {
                  shown: md,
                  setShown: Dd
                } : null,
                isWorldCode: Gw,
                variation: Tx ? {
                  name: Vx,
                  setName: Ix,
                  reload: YK
                } : null
              })
            })]
          });
        return Gw ? lw && (0, hw.jsxs)(es.c, {
          className: Nw()("CodeEditorBg", Mo),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, hw.jsx)(Gs.h, {
            children: (0, hw.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [no, Vo]
            })
          }), Io]
        }) : (0, hw.jsxs)(Dw.d, {
          className: Nw()("CodeEditorBg", Mo),
          close: wK,
          escDoesExit: !1,
          show: lw,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, hw.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, hw.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, hw.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: no
            }), (0, hw.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Vo, (0, hw.jsx)(Ax.g, {
                tooltipInner: IK("codeEditor:closeTooltip"),
                children: (0, hw.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    wK()
                  },
                  children: (0, hw.jsx)(tw.i, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), Io]
        })
      }))
  },
  43073: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Hw,
      e: () => Cw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2053),
      Ow = xw(1446);
    const Ww = 200,
      Sw = 160;

    function Cw() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function Hw(ww) {
      let {
        side: dw,
        defaultSize: xw,
        covers: Kw,
        onClose: Cw,
        className: Hw,
        children: bw
      } = ww;
      const mw = (0, sw.useRef)(null),
        [Dw, Yw] = (0, sw.useState)(null),
        [tw, Mw] = (0, sw.useState)(xw);
      tw !== xw && (Mw(xw), Yw(null));
      const nw = (0, sw.useRef)(null),
        Vw = "top" === dw || "bottom" === dw,
        Iw = ww => Vw ? ww.clientY : ww.clientX,
        Nw = () => {
          nw.current = null
        };
      return (0, Ow.jsxs)("div", {
        ref: mw,
        className: ow()("ResizableSidePanel", dw && `ResizableSidePanel-${dw}`, Hw, {
          Covers: "always" === Kw,
          CoversWhenNarrow: "narrow" === Kw,
          Dragged: null !== Dw
        }),
        style: {
          [Vw ? "height" : "width"]: null !== Dw && void 0 !== Dw ? Dw : xw
        },
        children: [bw, dw && (0, Ow.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": Vw ? "horizontal" : "vertical",
          onPointerDown: ww => {
            if (0 !== ww.button) return;
            ww.preventDefault();
            const dw = mw.current,
              xw = Array.from(dw.parentElement.children).reduce(((ww, xw) => {
                const sw = getComputedStyle(xw);
                if (xw === dw || "0" === sw.flexGrow) return ww;
                const Kw = Vw ? sw.minHeight : sw.minWidth,
                  ow = parseFloat(Kw);
                "auto" === Kw || Kw.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Kw} isn't a length, so it may be squeezed`);
                const vw = Math.max(Sw, ow || 0);
                return ww + Math.max(0, (ww => Vw ? ww.clientHeight : ww.clientWidth)(xw) - vw)
              }), 0),
              sw = Vw ? dw.offsetHeight : dw.offsetWidth,
              Kw = Math.min(Ww, sw),
              ow = Math.max(Kw, sw + xw);
            nw.current = {
              start: Iw(ww),
              startSize: sw,
              minSize: Kw,
              maxSize: ow
            }, ww.currentTarget.setPointerCapture(ww.pointerId)
          },
          onPointerMove: ww => {
            const xw = nw.current;
            if (!xw) return;
            const sw = "right" === dw || "bottom" === dw ? xw.start - Iw(ww) : Iw(ww) - xw.start;
            Yw(Math.min(xw.maxSize, Math.max(xw.minSize, xw.startSize + sw)))
          },
          onPointerUp: Nw,
          onPointerCancel: Nw,
          onLostPointerCapture: Nw
        }), Cw && (0, Ow.jsx)(vw.i, {
          className: "ResizableSidePanelClose",
          onClick: Cw
        })]
      })
    }
  },
  43088: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(43e3);

    function Kw(ww, dw) {
      var xw;
      const sw = ow(ww, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        Kw = null === (xw = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(sw)) || void 0 === xw ? void 0 : xw[1],
        vw = Kw && void 0 !== dw ? function(ww, dw) {
          const xw = dw.replace(/[$.]/g, "\\$&"),
            sw = new RegExp(`(^|[^\\w$.])${xw}\\s*\\(`),
            Kw = ww.split("\n").flatMap(((ww, dw) => sw.test(ww) ? [dw + 1] : []));
          return 1 === Kw.length ? Kw[0] : void 0
        }(dw, Kw) : void 0;
      return vw ? {
        text: ow(ww, !1),
        line: vw
      } : {
        text: sw
      }
    }

    function ow(ww, dw) {
      const xw = ww.replace(sw.l, ""),
        [Kw, ...ow] = xw.split("\n"),
        {
          when: vw,
          rest: Ow
        } = function(ww) {
          const dw = /^Error in world code init:\s*/.exec(ww);
          if (dw) return {
            when: "when your world started",
            rest: ww.slice(dw[0].length)
          };
          const xw = /^World code (?:error|could not start):\s*/.exec(ww);
          if (xw) return {
            when: "",
            rest: ww.slice(xw[0].length)
          };
          const sw = /^World code (\w+):\s*/.exec(ww);
          return sw ? {
            when: `in ${sw[1]}`,
            rest: ww.slice(sw[0].length)
          } : {
            when: "",
            rest: ww
          }
        }(Kw.trim()),
        Ww = vw && dw ? ` ${vw}` : "",
        Sw = /(?:ApiError:\s*)?(\w+) didn't work/.exec(Ow);
      if (Sw) {
        var Cw, Hw, bw, mw, Dw;
        const ww = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Cw = null === (Hw = ow[0]) || void 0 === Hw ? void 0 : Hw.trim()) && void 0 !== Cw ? Cw : ""),
          dw = null === (bw = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (mw = null === (Dw = ow[1]) || void 0 === Dw ? void 0 : Dw.trim()) && void 0 !== mw ? mw : "")) || void 0 === bw ? void 0 : bw[1],
          xw = dw ? function(ww) {
            const dw = ww.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(dw) || !/^[a-z]/i.test(dw) ? dw : `${/^[aeiou]/i.test(dw)?"an":"a"} ${dw}`
          }(dw) : void 0;
        return xw && null !== ww && void 0 !== ww && ww[3] ? `api.${Sw[1]} needs ${xw}, but it got ${ww[3]}${Ww}.` : ww ? `api.${Sw[1]} couldn't use its ${Yw=Number(ww[1]),1===Yw?"first":2===Yw?"second":3===Yw?"third":4===Yw?"fourth":`#${Yw}`} argument${Ww}.${xw?` It needs ${xw}.`:""}` : `api.${Sw[1]} didn't work${Ww}.`
      }
      var Yw;
      const tw = /TypeError:\s*(?:(.+?) is )?not a function/.exec(Ow);
      if (tw) return tw[1] ? `${tw[1]} isn't a function${Ww}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Ww}. Check each name it calls is spelt exactly right.`;
      const Mw = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(Ow);
      if (Mw) return `${Mw[1]} isn't defined${Ww}. Check the spelling, or create it before using it.`;
      const nw = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(Ow);
      if (nw) {
        var Vw;
        const ww = null !== (Vw = nw[1]) && void 0 !== Vw ? Vw : nw[3];
        return `Your code tried to read${ww?` .${ww}`:" something"} from ${nw[2]}${Ww}: a value it expected wasn't there.`
      }
      const Iw = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(Ow);
      if (Iw) {
        var Nw;
        const ww = null !== (Nw = Iw[1]) && void 0 !== Nw ? Nw : Iw[3];
        return `Your code tried to set ${ww?`.${ww}`:"something"} on ${Iw[2]}${Ww}: a value it expected wasn't there.`
      }
      const Pw = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(Ow);
      if (Pw) {
        const [, ww, dw, xw] = Pw, {
          thing: sw,
          kind: Kw
        } = function(ww, dw) {
          return "string" === ww ? {
            thing: `the text "${dw}"`,
            kind: "text"
          } : "boolean" === ww ? {
            thing: `the value ${dw}`,
            kind: "true or false"
          } : {
            thing: `the number ${dw}`,
            kind: "a number"
          }
        }(dw, xw);
        return `Your code tried to give ${sw} a .${ww}${Ww}, but ${Kw} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(Ow) ? `A function kept calling itself and never stopped${Ww}.` : `Your code hit an error${Ww}: ${Ow.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43047: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      f: () => Ow,
      i: () => vw
    });
    var sw = xw(43052),
      Kw = xw(43054),
      ow = xw(1446);
    const vw = new sw.e("aiHelperMistralSafetyCheck"),
      Ow = new Kw.b((() => {
        vw.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: ww
          } = await xw.e(194).then((() => xw(10901)));
          return (0, ow.jsx)(ww, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            vw.set(!1)
          }
        }
      });
    async function Ww() {
      return null !== await vw.refresh() ? vw.get() : null === vw.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Ow.ask(), vw.get())
    }
  },
  43054: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(43031);
    class Kw {
      constructor(ww, dw) {
        this.accept = ww, this.popup = dw, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var ww, dw;
          const [{
            NotificationProvider: ow
          }, vw] = await Promise.all([Promise.resolve().then((() => xw(1897))), this.popup.notice()]), Ow = ow.showPromptPopup({
            title: this.popup.title,
            subtitle: vw,
            confirmText: this.popup.confirmText,
            cancelText: null !== (ww = null === (dw = this.popup.optOut) || void 0 === dw ? void 0 : dw.cancelText) && void 0 !== ww ? ww : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: sw.b
          });
          this.closePopup = Ow.tearDownNotification;
          const Ww = await Ow.getResult();
          if (!0 === Ww) this.accept();
          else if (!1 === Ww) {
            var Kw;
            null === (Kw = this.popup.optOut) || void 0 === Kw || Kw.decline()
          }
          return !0 === Ww
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43118: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      f: () => sw
    });
    const sw = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Kw(ww, dw, xw) {
      return {
        key: ww,
        label: `Code block at ${dw.join(", ")}`,
        codeBlock: !0,
        pos: dw,
        canChangePos: xw
      }
    }
  },
  43115: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      f: () => ow,
      g: () => vw,
      k: () => Kw
    });
    const sw = "code block",
      Kw = "World Code/";

    function ow(ww) {
      return ww.trim().toLowerCase().startsWith(Kw.toLowerCase())
    }

    function vw(ww) {
      return ww.trim().slice(Kw.length).replace(/^\.?\//, "")
    }
  },
  43052: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      f: () => Cw
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(30);
    let vw = null;
    async function Ow() {
      var ww, dw;
      return vw ??= Promise.resolve().then((() => xw(1481))).then((ww => ww.userContextManager)), null !== (ww = null === (dw = (await vw).peekCurrentUserContextOwner()) || void 0 === dw ? void 0 : dw.whamm) && void 0 !== ww ? ww : null
    }
    class Ww {
      constructor(ww) {
        this.storageKey = ww, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = ww => (this.listen(), this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        })
      }
      get() {
        var ww, dw;
        return null === this.player ? null : null !== (ww = null !== (dw = this.unsaved.get(this.player)) && void 0 !== dw ? dw : this.readAnswers()[this.player]) && void 0 !== ww ? ww : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const ww = this.accountChanges,
          dw = await Ow().catch((ww => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, ww), null)));
        return null !== dw && dw !== this.player && ww === this.accountChanges && (this.player = dw, this.notify()), this.get()
      }
      set(ww) {
        null !== this.player ? (ow.k.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: ww
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, ww), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const ww = ow.k.getItem(this.storageKey);
        return null !== ww && "object" === typeof ww ? ww : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Kw.m.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }

    function Sw(ww) {
      return {
        answer: ww.get(),
        hasPlayer: null !== ww.getPlayer()
      }
    }

    function Cw(ww) {
      const [dw, xw] = (0, sw.useState)((() => Sw(ww)));
      return (0, sw.useEffect)((() => {
        const dw = ww.subscribe((() => {
          xw(Sw(ww))
        }));
        return ww.refresh(), dw
      }), [ww]), dw
    }
  },
  43060: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      c: () => Sw,
      f: () => Cw,
      i: () => Dw,
      j: () => Hw,
      l: () => Ww,
      o: () => bw,
      s: () => mw,
      v: () => Yw
    });
    var sw = xw(66),
      Kw = xw(30),
      ow = xw(106);
    class vw {
      constructor(ww, dw, xw) {
        let sw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = ww, this.defaultValue = dw, this.parse = xw, this.canChange = sw, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var ww;
          null === this.value && (this.value = null !== (ww = this.parse(Kw.k.getItem(this.storageKey))) && void 0 !== ww ? ww : this.defaultValue);
          return this.value
        }, this.set = ww => {
          this.value = ww, Kw.k.setItem(this.storageKey, ww);
          for (const dw of this.listeners) dw(ww)
        }
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    }

    function Ow(ww) {
      return "boolean" === typeof ww ? ww : null
    }
    const Ww = new vw("codeEditorLightMode", !1, Ow),
      Sw = new vw("codeEditorAiHints", !0, Ow),
      Cw = new vw("codeEditorAiKeySafetyCheck", !0, Ow, ow.featureFlags.isOwnTopLevelSite),
      Hw = new vw("codeEditorErrorNotes", !0, Ow),
      bw = new vw("codeEditorLogNotes", !1, Ow),
      mw = new vw("codeEditorWhatRan", !1, Ow),
      Dw = new vw("codeEditorConsoleShown", !0, Ow);

    function Yw(ww) {
      const [dw, xw] = (0, sw.useState)(ww.get);
      return (0, sw.useEffect)((() => {
        const dw = ww.subscribe(xw);
        return xw(ww.get()), dw
      }), [ww]), [dw, ww.set]
    }
  },
  43031: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = "CodeEditorPopup"
  },
  43066: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw,
      h: () => Ww
    });
    var sw = xw(1897),
      Kw = xw(43047),
      ow = xw(43060),
      vw = xw(43031);

    function Ow(ww, dw, xw) {
      ww ? xw(!0) : sw.NotificationProvider.showPromptPopup({
        title: dw,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: vw.b
      }).getResult().then((ww => {
        !0 === ww && xw(!1)
      }))
    }

    function Ww(ww) {
      Ow(ww, "aiHelperSafetyCheck:offWarning", (ww => {
        Kw.i.set(ww)
      }))
    }

    function Sw(ww) {
      Ow(ww, "codeEditorAiKeySafetyCheck:offWarning", ow.f.set)
    }
  },
  43095: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      i: () => ow,
      j: () => vw
    });
    var sw = xw(43e3);

    function Kw(ww, dw) {
      return "errors" === dw ? (0, sw.o)(ww.kind) : "logs" !== dw || ("log" === ww.kind || "result" === ww.kind)
    }

    function ow(ww) {
      return "pending" === ww.verdict
    }

    function vw(ww) {
      return ww.findLast((ww => !ow(ww)))
    }
  },
  43105: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow
    });
    var sw = xw(43e3);

    function Kw(ww) {
      var dw;
      let {
        kind: xw,
        text: sw,
        callback: Kw,
        codeBlock: ow,
        location: vw
      } = ww;
      return JSON.stringify([xw, null !== Kw && void 0 !== Kw ? Kw : null, null !== ow && void 0 !== ow ? ow : null, vw ? [vw.path, vw.line, null !== (dw = vw.column) && void 0 !== dw ? dw : null] : null, sw])
    }
    class ow {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(ww, dw, xw, ow, vw, Ow) {
        var Ww, Sw;
        const Cw = function(ww, dw) {
            return "log" === ww ? dw.replace(/^Log: /, "") : "error" === ww ? dw.replace(sw.l, "") : dw
          }(xw.kind, ow),
          Hw = null !== (Ww = xw.repeats) && void 0 !== Ww ? Ww : 1,
          bw = null === (Sw = xw.codeBlock) || void 0 === Sw ? void 0 : Sw.pos,
          mw = Kw({
            kind: xw.kind,
            text: Cw,
            callback: xw.callback,
            codeBlock: bw,
            location: xw.location
          }),
          Dw = this.outputRunEntryIds.get(mw),
          Yw = void 0 === Dw ? -1 : ww.findIndex((ww => ww.id === Dw));
        if (-1 !== Yw) {
          const xw = {
            ...ww[Yw],
            count: ww[Yw].count + Hw,
            lastAt: Ow
          };
          return {
            entries: [...ww.slice(0, Yw), xw, ...ww.slice(Yw + 1)],
            runs: dw
          }
        }
        const tw = {
          id: this.nextEntryId++,
          kind: xw.kind,
          text: Cw,
          ...void 0 !== xw.callback ? {
            callback: xw.callback
          } : {},
          ...bw ? {
            codeBlock: bw
          } : {},
          ...xw.location ? {
            location: xw.location
          } : {},
          count: Hw,
          lastAt: Ow,
          runId: vw
        };
        if (this.outputRunEntryIds.set(mw, tw.id), ww.length < 500) return {
          entries: [...ww, tw],
          runs: dw
        };
        const Mw = [...ww, tw],
          nw = Mw.findIndex((ww => {
            let {
              kind: dw
            } = ww;
            return !(0, sw.o)(dw)
          })),
          Vw = -1 === nw ? 0 : nw,
          Iw = Mw[Vw],
          Nw = [...Mw.slice(0, Vw), ...Mw.slice(Vw + 1)],
          Pw = Kw(Iw);
        return this.outputRunEntryIds.get(Pw) === Iw.id && this.outputRunEntryIds.delete(Pw), {
          entries: Nw,
          runs: dw.filter((ww => ww.id >= Nw[0].runId))
        }
      }
    }
  },
  43101: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      e: () => Cw
    });
    var sw = xw(43e3),
      Kw = xw(3948),
      ow = xw(42795),
      vw = xw(43105),
      Ow = xw(43095),
      Ww = xw(43111);
    const Sw = 2e4;
    const Cw = new class {
      constructor(ww) {
        this.deps = ww, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new vw.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = ww => (this.listeners.add(ww), this.listen(), () => {
          this.listeners.delete(ww), this.stopIfUnheard()
        }), this.subscribeErrors = ww => (this.errorListeners.add(ww), this.listen(), () => {
          this.errorListeners.delete(ww), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), Sw)
      }
      clear() {
        var ww, dw;
        this.entryMerger.forgetRepeats();
        const xw = null !== (ww = null === (dw = (0, Ow.j)(this.state.runs)) || void 0 === dw ? void 0 : dw.id) && void 0 !== ww ? ww : 0,
          sw = this.state.runs.filter((ww => ww.id >= xw));
        this.setState({
          ...this.state,
          entries: [],
          runs: sw
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((ww => {
          this.addLine(ww)
        })), this.deps.source.subscribeActivity((ww => {
          this.addActivity(ww)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const ww of this.stopListening) ww();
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
      withoutEmptyRuns(ww) {
        const dw = (0, Ow.j)(this.state.runs),
          xw = new Set(this.state.entries.map((ww => ww.runId)));
        return ww.filter((ww => (0, Ow.i)(ww) || ww === dw || xw.has(ww.id)))
      }
      addRun(ww, dw) {
        this.armLeave();
        const xw = "pending" === ww,
          sw = this.withoutEmptyRuns(this.state.runs),
          Kw = sw.findIndex(Ow.i),
          ow = xw || -1 === Kw ? sw.length : Kw,
          vw = ow === sw.length ? this.nextRunId : sw[ow].id;
        this.nextRunId++;
        const Ww = {
            id: vw,
            startedAt: this.deps.now(),
            verdict: ww,
            callbacks: [],
            mine: dw
          },
          Sw = sw.slice(ow).map((ww => ({
            ...ww,
            id: ww.id + 1
          }))),
          Cw = [...sw.slice(0, ow), Ww, ...Sw];
        return xw ? this.setState({
          ...this.state,
          runs: Cw
        }) : this.beginOutputRun(Cw, ww), vw
      }
      beginOutputRun(ww, dw) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: ww,
          activity: "notStarted" === dw ? this.state.activity : null
        })
      }
      updateRun(ww, dw) {
        const xw = this.state.runs.map((xw => xw.id === ww ? {
          ...xw,
          ...dw
        } : xw));
        this.setState({
          ...this.state,
          runs: xw
        })
      }
      answerRun(ww) {
        var dw, xw, sw;
        const Kw = this.state.runs.at(-1),
          ow = (null === Kw || void 0 === Kw ? void 0 : Kw.id) === this.lateRunId && "unchanged" === Kw.verdict && this.deps.now() - Kw.startedAt < 6e4,
          vw = null !== (dw = this.state.runs.findLast(Ow.i)) && void 0 !== dw ? dw : ow ? Kw : void 0;
        if (!vw) return null;
        this.lateRunId = null;
        const Ww = null !== (xw = null === (sw = (0, Ow.j)(this.state.runs)) || void 0 === sw ? void 0 : sw.callbacks) && void 0 !== xw ? xw : [];
        return this.beginOutputRun(this.state.runs.map((dw => dw === vw ? {
          ...dw,
          verdict: ww,
          callbacks: []
        } : (0, Ow.i)(dw) ? {
          ...dw,
          verdict: "unchanged",
          callbacks: Ww
        } : dw)), ww), vw.id
      }
      settleUnansweredRuns() {
        var ww, dw;
        const xw = this.deps.now(),
          sw = this.state.runs.filter((ww => (0, Ow.i)(ww) && xw - ww.startedAt >= Sw));
        if (0 === sw.length) {
          const ww = this.state.runs.find(Ow.i);
          return void(ww && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), ww.startedAt + Sw - xw))
        }
        const Kw = null !== (ww = null === (dw = (0, Ow.j)(this.state.runs)) || void 0 === dw ? void 0 : dw.callbacks) && void 0 !== ww ? ww : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = sw[sw.length - 1].id;
        const ow = this.state.runs.map((ww => sw.includes(ww) ? {
          ...ww,
          verdict: "unchanged",
          callbacks: Kw
        } : ww));
        this.setState({
          ...this.state,
          runs: ow
        })
      }
      followLoad(ww, dw) {
        var xw;
        const sw = this.outputLoad;
        if (null !== sw && ww <= sw.load && (null !== sw.runId || !dw)) return this.outputLoad = {
          ...sw,
          started: sw.started || dw
        }, this.outputLoad;
        const Kw = null === sw && !dw && !this.state.runs.some(Ow.i) ? null : null !== (xw = this.answerRun("running")) && void 0 !== xw ? xw : this.addRun("running", !1);
        return this.outputLoad = {
          load: ww,
          runId: Kw,
          started: dw
        }, this.outputLoad
      }
      addLine(ww) {
        var dw;
        let {
          content: xw,
          worldCodeOutput: ow
        } = ww;
        if (!ow) return;
        this.armLeave();
        const vw = void 0 === ow.load ? null : this.followLoad(ow.load, "started" === ow.kind);
        if ("started" === ow.kind) {
          var Ww;
          if (vw && null !== vw.runId) this.updateRun(vw.runId, {
            verdict: "running",
            callbacks: null !== (Ww = ow.callbacks) && void 0 !== Ww ? Ww : [],
            mine: !0 === ow.submittedByYou
          });
          return
        }
        const Sw = "notStarted" === ow.kind || "error" === ow.kind && ow.callback === sw.k;
        vw && null !== vw.runId && Sw && !vw.started ? this.updateRun(vw.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== ow.kind || null !== (null === vw || void 0 === vw ? void 0 : vw.runId) && (vw || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Cw = (0, Kw.c)(xw),
          Hw = (0, Ow.j)(this.state.runs),
          bw = null !== (dw = null === Hw || void 0 === Hw ? void 0 : Hw.id) && void 0 !== dw ? dw : 0,
          mw = (0, sw.o)(ow.kind),
          {
            entries: Dw,
            runs: Yw
          } = this.entryMerger.add(this.state.entries, this.state.runs, ow, Cw, bw, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: Dw,
            runs: Yw
          }), mw) {
          var tw;
          const ww = {
            text: Cw,
            runId: bw,
            mine: null !== (tw = null === Hw || void 0 === Hw ? void 0 : Hw.mine) && void 0 !== tw && tw
          };
          for (const dw of this.errorListeners) dw(ww)
        }
      }
      addActivity(ww) {
        let {
          load: dw,
          windowMs: xw,
          callbacks: sw
        } = ww;
        if (this.armLeave(), this.followLoad(dw, !1).load !== dw) return;
        const Kw = this.deps.now(),
          ow = {
            windowMs: xw,
            callbacks: sw.map((ww => {
              let {
                callback: dw,
                runs: xw,
                recentRuns: sw,
                errors: ow,
                ms: vw,
                lastRanMsAgo: Ow
              } = ww;
              return {
                callback: dw,
                runs: xw,
                recentRuns: sw,
                errors: ow,
                ms: vw,
                lastRanAt: null === Ow ? null : Kw - Ow
              }
            })).sort(((ww, dw) => ww.callback.localeCompare(dw.callback)))
          };
        this.setState({
          ...this.state,
          activity: ow
        })
      }
      setState(ww) {
        this.state = ww;
        for (const dw of this.listeners) dw()
      }
    }({
      source: new Ww.b,
      onNextLeave: ow.b,
      now: Date.now,
      setTimeout: (ww, dw) => {
        window.setTimeout(ww, dw)
      }
    })
  },
  43111: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(17);
    class Kw {
      subscribeChat(ww) {
        return (0, sw.q)("chat", ww)
      }
      subscribeActivity(ww) {
        return (0, sw.q)("worldCodeCallbackActivity", ww)
      }
      subscribeRuns(ww) {
        return (0, sw.q)("codeBlockRun", ww)
      }
    }
  },
  43037: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => bw,
      D: () => Aw,
      G: () => Ew,
      K: () => fw,
      L: () => aw,
      b: () => Dw,
      e: () => Ww,
      f: () => Yw,
      g: () => pw,
      j: () => Ow,
      n: () => Cw,
      q: () => mw,
      t: () => tw,
      u: () => Iw,
      x: () => Tw,
      y: () => Jw
    });
    var sw = xw(4987),
      Kw = xw(43035);
    const ow = "bloxd-world-code-directory-sync",
      vw = "handles",
      Ow = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Ww(ww, dw) {
      return `${ww}::${dw}`
    }
    const Sw = new Set(["node_modules", ".git"]);

    function Cw() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function Hw() {
      return new Promise(((ww, dw) => {
        const xw = indexedDB.open(ow, 1);
        xw.onupgradeneeded = () => {
          const ww = xw.result;
          ww.objectStoreNames.contains(vw) || ww.createObjectStore(vw)
        }, xw.onsuccess = () => {
          ww(xw.result)
        }, xw.onerror = () => {
          var ww;
          dw(null !== (ww = xw.error) && void 0 !== ww ? ww : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function bw(ww, dw) {
      const xw = await Hw();
      try {
        await new Promise(((sw, Kw) => {
          const ow = xw.transaction(vw, "readwrite");
          ow.objectStore(vw).put(dw, ww), ow.oncomplete = () => {
            sw()
          }, ow.onerror = () => {
            var ww;
            Kw(null !== (ww = ow.error) && void 0 !== ww ? ww : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        xw.close()
      }
    }
    async function mw(ww) {
      const dw = await Hw();
      try {
        return await new Promise(((xw, sw) => {
          const Kw = dw.transaction(vw, "readonly").objectStore(vw).get(ww);
          Kw.onsuccess = () => {
            var ww;
            xw(null !== (ww = Kw.result) && void 0 !== ww ? ww : null)
          }, Kw.onerror = () => {
            var ww;
            sw(null !== (ww = Kw.error) && void 0 !== ww ? ww : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        dw.close()
      }
    }
    async function Dw(ww) {
      const dw = await Hw();
      try {
        await new Promise(((xw, sw) => {
          const Kw = dw.transaction(vw, "readwrite");
          Kw.objectStore(vw).delete(ww), Kw.oncomplete = () => {
            xw()
          }, Kw.onerror = () => {
            var ww;
            sw(null !== (ww = Kw.error) && void 0 !== ww ? ww : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        dw.close()
      }
    }
    async function Yw(ww) {
      const dw = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await ww.queryPermission(dw) || "granted" === await ww.requestPermission(dw)
    }
    async function tw(ww) {
      if (!Cw()) return null;
      try {
        const dw = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await bw(ww, dw), dw
      } catch (dw) {
        if (function(ww) {
            return ww instanceof DOMException && "AbortError" === ww.name
          }(dw)) return null;
        throw dw
      }
    }

    function Mw(ww) {
      return ww.startsWith(".") || Sw.has(ww)
    }

    function nw(ww) {
      if (!ww) return !0;
      const dw = ww.split("/");
      for (const xw of dw)
        if ("" === xw || "." === xw || ".." === xw) return !1;
      return !0
    }
    async function Vw(ww, dw, xw) {
      for await (const [ow, vw] of ww.entries()) {
        if ("directory" === vw.kind) {
          if (Mw(ow)) continue;
          const ww = dw ? `${dw}/${ow}` : ow;
          if (!nw(ww)) continue;
          await Vw(vw, ww, xw);
          continue
        }
        const ww = dw ? `${dw}/${ow}` : ow;
        if (!(0, sw.s)(ww) && !(0, Kw.e)(ww)) continue;
        const Ow = await vw.getFile();
        xw[ww] = (0, Kw.e)(ww) ? await Uw(Ow) : await Ow.text()
      }
    }
    async function Iw(ww) {
      const dw = {};
      return await Vw(ww, "", dw), dw
    }

    function Nw(ww) {
      return !(!ww || ww !== ww.trim() || ww.startsWith("/") || ww.includes("\\") || ww.includes("\0")) && nw(ww)
    }
    async function Pw(ww, dw, xw) {
      const sw = dw.split("/"),
        Kw = sw[sw.length - 1];
      let ow = ww;
      for (let vw = 0; vw < sw.length - 1; vw++) ow = await ow.getDirectoryHandle(sw[vw], {
        create: xw
      });
      return {
        dir: ow,
        fileName: Kw
      }
    }
    async function yw(ww, dw, xw) {
      if (!Nw(dw)) throw new Error(`Refusing to write unsafe path: ${dw}`);
      const {
        dir: sw,
        fileName: Kw
      } = await Pw(ww, dw, !0), ow = await sw.getFileHandle(Kw, {
        create: !0
      }), vw = await ow.createWritable();
      await vw.write(xw), await vw.close()
    }
    async function Ew(ww, dw, xw) {
      const sw = await async function(ww, dw) {
        if (!Nw(dw)) return null;
        try {
          const {
            dir: xw,
            fileName: sw
          } = await Pw(ww, dw, !1), Kw = await xw.getFileHandle(sw), ow = await Kw.getFile();
          return await ow.text()
        } catch (xw) {
          if (xw instanceof DOMException && ("NotFoundError" === xw.name || "NotAllowedError" === xw.name)) return null;
          throw xw
        }
      }(ww, dw);
      sw !== xw && await yw(ww, dw, xw)
    }
    async function fw(ww, dw, xw) {
      if (!(0, sw.s)(dw) && !(0, Kw.e)(dw)) throw new Error(`Refusing to write non-allowlisted path: ${dw}`);
      if ((0, Kw.e)(dw)) {
        if (await iw(ww, dw) === Ow) throw new Error(`Move the binary schematic ${dw} outside the linked folder before syncing its placeholder`)
      }
      await yw(ww, dw, xw)
    }
    async function Jw(ww, dw) {
      if (!Nw(dw)) throw new Error(`Refusing to remove unsafe path: ${dw}`);
      try {
        const {
          dir: xw,
          fileName: sw
        } = await Pw(ww, dw, !1);
        await xw.removeEntry(sw)
      } catch (xw) {
        if (xw instanceof DOMException && ("NotFoundError" === xw.name || "NotAllowedError" === xw.name)) return;
        throw xw
      }
    }
    async function pw(ww, dw) {
      if (!Nw(dw)) return null;
      try {
        const xw = dw.split("/");
        let sw = ww;
        for (const ww of xw) sw = await sw.getDirectoryHandle(ww);
        return sw
      } catch (xw) {
        if (xw instanceof DOMException && ("NotFoundError" === xw.name || "NotAllowedError" === xw.name)) return null;
        throw xw
      }
    }
    async function Tw(ww, dw) {
      if ((0, sw.s)(dw) || (0, Kw.e)(dw)) {
        if ((0, Kw.e)(dw)) {
          if (await iw(ww, dw) === Ow) throw new Error(`Refusing to remove a binary schematic: ${dw}`)
        }
        await Jw(ww, dw)
      }
    }
    async function Uw(ww) {
      if (ww.size > 64) return Ow;
      const dw = await ww.text();
      return Array.from(dw).some((ww => {
        const dw = ww.charCodeAt(0);
        return dw < 9 || dw > 13 && dw < 32 || 65533 === dw
      })) ? Ow : dw
    }
    async function iw(ww, dw) {
      try {
        const {
          dir: xw,
          fileName: sw
        } = await Pw(ww, dw, !1);
        return await Uw(await (await xw.getFileHandle(sw)).getFile())
      } catch (xw) {
        if (xw instanceof DOMException && "NotFoundError" === xw.name) return null;
        throw xw
      }
    }
    async function aw(ww, dw) {
      const xw = await Iw(ww);
      for (const sw of Object.keys(xw)) sw in dw || (0, Kw.e)(sw) || await Tw(ww, sw);
      for (const [ow, vw] of Object.entries(dw))((0, sw.s)(ow) || (0, Kw.e)(ow)) && await fw(ww, ow, vw)
    }

    function Aw(ww, dw) {
      var xw, sw;
      let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ow = null !== (xw = Kw.debounceMs) && void 0 !== xw ? xw : 300,
        vw = null !== (sw = Kw.pollMs) && void 0 !== sw ? sw : 1e3;
      let Ow = !1,
        Ww = null,
        Sw = null,
        Cw = null;
      const Hw = () => {
          Ow || (Ww && clearTimeout(Ww), Ww = setTimeout((() => {
            Ww = null, bw()
          }), ow))
        },
        bw = async () => {
          if (!Ow) try {
            if (!await Yw(ww, "readwrite")) return;
            const xw = await Iw(ww);
            Ow || dw(xw)
          } catch (xw) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", xw)
          }
        };
      bw();
      const mw = window.FileSystemObserver;
      if (mw) try {
        Cw = new mw((() => {
          Hw()
        })), Cw.observe(ww, {
          recursive: !0
        })
      } catch (Dw) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", Dw), Cw = null
      }
      return Cw || (Sw = setInterval((() => {
        Hw()
      }), vw)), () => {
        Ow = !0, Ww && clearTimeout(Ww), Sw && clearInterval(Sw), Cw && Cw.disconnect()
      }
    }
  },
  42826: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Vw
    });
    var sw = xw(1649),
      Kw = xw(66),
      ow = xw(77),
      vw = xw(1567),
      Ow = xw(1412),
      Ww = xw.n(Ow),
      Sw = xw(2579),
      Cw = xw(1943),
      Hw = xw(1664),
      bw = xw(2073),
      mw = xw(2428),
      Dw = xw(2071),
      Yw = xw(2443),
      tw = xw(2044),
      Mw = xw(1446);
    const nw = 14;

    function Vw(ww) {
      let {
        className: dw,
        triggerElementRef: xw,
        options: Ow
      } = ww;
      const {
        t: Vw
      } = (0, vw.I)(), [Iw, Nw] = (0, Kw.useState)(!1), [Pw, yw] = (0, Kw.useState)({
        x: 0,
        y: 0
      }), Ew = (0, Kw.useRef)(null), fw = Ow.filter((ww => !1 !== ww.show)), Jw = (0, Kw.useRef)(!1);
      return Jw.current = fw.length > 0, (0, Kw.useEffect)((() => {
        let ww = null;
        const dw = dw => {
            ww = {
              x: dw.clientX,
              y: dw.clientY
            }
          },
          sw = dw => {
            if (null === ww || !(0, Dw.c)(ww, dw)) return;
            ww = null, Jw.current && (0, Yw.l)();
            const xw = nw * (0, Sw.getRemInPx)();
            yw({
              x: Math.min(dw.clientX, window.innerWidth - xw - 5),
              y: dw.clientY
            }), Nw((ww => !ww))
          },
          Kw = ww => {
            var dw;
            null !== (dw = Ew.current) && void 0 !== dw && dw.contains(ww.relatedTarget) || Nw(!1)
          },
          ow = xw.current;
        return ow.addEventListener("pointerdown", dw), ow.addEventListener("pointerup", sw), ow.addEventListener("mouseleave", Kw), () => {
          ow.removeEventListener("pointerdown", dw), ow.removeEventListener("pointerup", sw), ow.removeEventListener("mouseleave", Kw)
        }
      }), [xw]), (0, Kw.useEffect)((() => {
        if (Iw) return (0, mw.b)("pointerdown", (ww => {
          !Ew.current || Ew.current.contains(ww.target) || xw.current.contains(ww.target) || Nw(!1)
        }))
      }), [Iw, xw]), (0, Kw.useLayoutEffect)((() => {
        if (!Iw || !Ew.current) return;
        const ww = Ew.current.getBoundingClientRect().height,
          dw = Math.max(5, window.innerHeight - ww - 5);
        Pw.y > dw && yw({
          x: Pw.x,
          y: dw
        })
      }), [Iw, Pw]), (0, Hw.s)("popup", Ew, (() => {
        Nw(!1)
      }), Iw), Iw && 0 !== fw.length ? (0, ow.createPortal)((0, Mw.jsx)(sw.e, {
        level: 3,
        surface: "raised",
        ref: Ew,
        className: Ww()("FloatingActions", {
          [dw]: dw
        }),
        style: {
          width: `${nw}rem`,
          top: Pw.y,
          left: Pw.x
        },
        children: fw.map((ww => {
          let {
            icon: dw,
            text: xw,
            onPointerDown: sw,
            analyticsClick: Kw
          } = ww;
          return (0, Mw.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: ww => {
              (0, Yw.t)(), void 0 !== Kw && (0, bw.reportAnalyticsClick)(Kw), sw(ww), Nw(!1), ww.stopPropagation()
            },
            children: [(0, Mw.jsx)(Cw.b, {
              name: dw
            }), (0, Mw.jsx)("div", {
              children: Vw(xw)
            })]
          }, xw)
        }))
      }), (0, tw.b)()) : null
    }
  },
  42830: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw
    });
    var sw = xw(2849),
      Kw = xw(5014),
      ow = xw(42835),
      vw = xw(42844);
    const Ow = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Ww(ww, dw) {
      return async () => function(ww, dw, xw) {
        return null === dw ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : dw.ok ? {
          message: {
            key: Ow[ww.type]
          },
          next: xw
        } : {
          message: {
            fromServer: dw.message
          },
          next: null
        }
      }(ww, await (0, ow.h)(ww), dw())
    }

    function Sw(ww) {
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
        run: Ww({
          type: "ban",
          name: ww
        }, (() => function(ww) {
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
            run: Ww({
              type: "unban",
              name: ww
            }, (() => null))
          }
        }(ww)))
      }
    }

    function Cw(ww, dw) {
      if (null === ww) return [];
      const xw = [],
        sw = function(ww, dw) {
          var xw, sw;
          return null !== (xw = null !== (sw = ww.here.find((ww => ww.name === dw))) && void 0 !== sw ? sw : ww.away.find((ww => ww.name === dw))) && void 0 !== xw ? xw : null
        }(ww, dw);
      var ow, Ow;
      null !== sw && void 0 !== sw && sw.can.kick && xw.push((ow = dw, Ow = sw.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Ww({
          type: "kick",
          name: ow
        }, (() => Ow ? Sw(ow) : null))
      })), null !== sw && void 0 !== sw && sw.can.ban && xw.push(Sw(dw));
      const Cw = null !== sw && (0, vw.m)(sw).length > 0;
      let Hw = "lobbyManageEntry:manageLobby";
      return Cw && (Hw = "none" === sw.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), xw.push({
        kind: "leave",
        icon: "users-gear",
        text: Hw,
        destructive: !1,
        onClick: () => {
          (0, Kw.g)({
            page: "players",
            focusName: dw,
            source: Cw ? "profile_card_role" : "profile_card"
          })
        }
      }), xw
    }

    function Hw(ww) {
      var dw;
      return Cw(null !== (dw = sw.c.get("lobbyManage")) && void 0 !== dw ? dw : null, ww)
    }
  },
  42835: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw,
      h: () => Ww
    });
    var sw = xw(2073),
      Kw = xw(2849),
      ow = xw(2826);
    const vw = 1e4;
    let Ow = 0;

    function Ww(ww) {
      const dw = ++Ow;
      return new Promise((xw => {
        const Ow = dw => {
            Ww(), clearTimeout(Sw), !1 === (null === dw || void 0 === dw ? void 0 : dw.ok) && (0, sw.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ww.type
            }), xw(dw)
          },
          Ww = Kw.c.subscribe("lobbyManage", (ww => {
            const xw = function(ww, dw) {
              var xw;
              return null !== (xw = null === ww || void 0 === ww ? void 0 : ww.results.find((ww => ww.requestId === dw))) && void 0 !== xw ? xw : null
            }(ww, dw);
            null !== xw && Ow(xw)
          })),
          Sw = setTimeout((() => {
            Ow(null)
          }), vw);
        ow.gameBridge.send("lobbyManage", {
          ...ww,
          requestId: dw
        })
      }))
    }
    const Sw = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Cw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ww;
        this.onChange = ww, this.sendAction = dw, this.pending = new Map, this.statuses = new Map
      }
      send(ww, dw, xw) {
        var sw;
        return this.statuses.delete(dw), this.pending.set(dw, (null !== (sw = this.pending.get(dw)) && void 0 !== sw ? sw : 0) + 1), this.sendAction(ww).then((ww => {
          var sw;
          const Kw = null !== ww && void 0 !== ww ? ww : {
              requestId: -1,
              ok: !1,
              message: Sw
            },
            ow = (null !== (sw = this.pending.get(dw)) && void 0 !== sw ? sw : 1) - 1;
          ow > 0 ? this.pending.set(dw, ow) : this.pending.delete(dw);
          const vw = !Kw.ok || Kw.message.length > 0 ? Kw.message : null === xw ? null : [xw];
          return null !== vw && this.statuses.set(dw, {
            ok: Kw.ok,
            text: vw,
            until: Date.now() + 4e3
          }), this.onChange(), Kw
        }))
      }
      show(ww, dw) {
        this.statuses.set(ww, {
          ...dw,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ww) {
        for (const [dw, xw] of this.statuses) xw.until <= ww && this.statuses.delete(dw)
      }
      nextDeadline() {
        let ww = null;
        for (const xw of this.statuses.values()) {
          var dw;
          ww = Math.min(null !== (dw = ww) && void 0 !== dw ? dw : 1 / 0, xw.until)
        }
        return ww
      }
      statusOf(ww, dw) {
        const xw = this.statuses.get(ww);
        return !xw || xw.until <= dw ? null : {
          ok: xw.ok,
          text: xw.text
        }
      }
      isPending(ww) {
        return this.pending.has(ww)
      }
    }
  },
  42844: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => Hw,
      l: () => Cw,
      m: () => Sw,
      p: () => vw,
      r: () => sw,
      u: () => ow
    });
    const sw = 2;

    function Kw(ww, dw, xw) {
      const sw = ww.filter((ww => ww.name !== dw)),
        Kw = sw.filter((ww => "none" === ww.role)).sort(((ww, dw) => dw.at - ww.at)),
        ow = sw.filter((ww => "none" !== ww.role)).sort(((ww, dw) => xw.indexOf(ww.role) - xw.indexOf(dw.role) || dw.at - ww.at));
      return [...ww.some((ww => ww.name === dw)) && null !== dw ? [dw] : [], ...[...Kw, ...ow].map((ww => ww.name))]
    }

    function ow(ww, dw) {
      const xw = ww.banned.map((ww => ww.name)),
        sw = new Set(xw);
      return {
        here: Kw(ww.here, dw, ww.roles.map((ww => ww.role))),
        away: ww.away.filter((ww => !sw.has(ww.name))).map((ww => ww.name)),
        banned: xw
      }
    }

    function vw(ww, dw, xw) {
      const sw = new Set([...ww.here, ...ww.away, ...ww.banned]),
        Kw = ow(dw, xw),
        vw = dw => {
          const xw = Kw[dw].filter((ww => !sw.has(ww)));
          for (const ww of xw) sw.add(ww);
          return [...ww[dw], ...xw]
        };
      return {
        here: vw("here"),
        away: vw("away"),
        banned: vw("banned")
      }
    }

    function Ow(ww, dw) {
      const xw = ww.here.find((ww => ww.name === dw));
      if (xw) return {
        section: "here",
        player: xw
      };
      const sw = ww.banned.find((ww => ww.name === dw));
      if (sw) return {
        section: "banned",
        bannedAt: sw.at
      };
      const Kw = ww.away.find((ww => ww.name === dw));
      return Kw ? {
        section: "away",
        player: Kw
      } : {
        section: "gone"
      }
    }
    const Ww = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Sw(ww) {
      const dw = ww.can.roles.filter((dw => "none" !== dw || "none" !== ww.role));
      return dw.some((dw => dw !== ww.role)) ? dw : []
    }

    function Cw(ww, dw) {
      if ("banned" === ww.section) return {
        ...Ww,
        unban: !0
      };
      if ("gone" === ww.section) return Ww;
      const {
        player: xw
      } = ww, sw = "here" === ww.section, Kw = Sw(xw), ow = sw && dw && null !== xw.gamemode && xw.can.gamemode;
      return {
        gamemode: ow,
        roles: Kw,
        fixedRole: 0 !== Kw.length || "none" === xw.role && !ow ? null : xw.role,
        kick: sw && xw.can.kick,
        ban: xw.can.ban,
        unban: !1
      }
    }

    function Hw(ww, dw) {
      return ww.here.filter((ww => ww.name !== dw && "none" === ww.role && ww.can.kick)).length
    }
  },
  43042: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Ow
    });
    var sw = xw(66),
      Kw = xw(4993),
      ow = xw(42835);

    function vw() {
      const ww = (0, Kw.l)("lobbyManage"),
        [dw, xw] = (0, sw.useReducer)((ww => ww + 1), 0),
        [vw] = (0, sw.useState)((() => new ow.e(xw)));
      return (0, sw.useEffect)((() => {
        const ww = vw.nextDeadline();
        if (null === ww) return;
        const dw = setTimeout((() => {
          vw.expire(Date.now()), xw()
        }), Math.max(0, ww - Date.now()));
        return () => {
          clearTimeout(dw)
        }
      })), (0, sw.useMemo)((() => null === ww ? null : {
        state: ww,
        send: (ww, dw, sw) => {
          const Kw = vw.send(ww, dw, null !== sw && void 0 !== sw ? sw : null);
          return xw(), Kw
        },
        statusOf: ww => vw.statusOf(ww, Date.now()),
        showStatus: (ww, dw) => {
          vw.show(ww, dw)
        },
        isPending: ww => vw.isPending(ww)
      }), [ww, dw, vw])
    }

    function Ow() {
      const [ww, dw] = (0, sw.useState)(new Map);
      return {
        get: dw => ww.get(dw),
        hold: (0, sw.useCallback)(((ww, xw, sw) => {
          dw((dw => new Map(dw).set(ww, xw))), sw.then((() => {
            dw((dw => {
              const xw = new Map(dw);
              return xw.delete(ww), xw
            }))
          }))
        }), [])
      }
    }
  },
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
  39637: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ew,
      h: () => Pw,
      k: () => yw,
      o: () => Dw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(77),
      Ow = xw(1921),
      Ww = xw(2053),
      Sw = xw(1912),
      Cw = xw(1664),
      Hw = xw(1567),
      bw = xw(39644),
      mw = xw(1446);

    function Dw(ww) {
      const [dw, xw] = (0, ow.useState)((() => (0, bw.n)(ww)));
      return (0, ow.useEffect)((() => (xw((0, bw.n)(ww)), (0, bw.F)((() => {
        xw((0, bw.n)(ww))
      })))), [ww]), dw
    }

    function Yw(ww, dw) {
      "function" === typeof ww ? ww(dw) : ww && (ww.current = dw)
    }

    function tw(ww) {
      let {
        tutorial: dw,
        step: xw,
        enabled: sw = !0
      } = ww;
      const Kw = Dw(dw);
      return sw && Kw === xw
    }

    function Mw(ww, dw) {
      const xw = (0, bw.p)(ww),
        sw = xw.indexOf(dw);
      return !xw.slice(sw + 1).some((dw => (0, bw.u)(ww, dw)))
    }

    function nw(ww, dw, xw, sw) {
      let {
        tutorial: Kw,
        step: ow,
        waitForClick: vw = !1,
        onPrevious: Ow
      } = ww;
      const Ww = dw && (0, bw.t)(Kw, ow),
        Sw = dw && !Mw(Kw, ow),
        Hw = vw ? sw : xw;
      let mw = null;
      Ww ? mw = () => {
        null === Ow || void 0 === Ow || Ow(), (0, bw.q)(Kw, ow)
      } : Sw && (mw = () => {
        (0, bw.k)(Kw)
      }), (0, Cw.s)("popup", null !== Hw && void 0 !== Hw ? Hw : xw, mw, dw && null !== Hw, null, Ww ? void 0 : "controller:menusSkipTutorial")
    }

    function Vw(ww) {
      let {
        tutorial: dw,
        step: xw,
        text: sw,
        waitForClick: Kw = !1,
        onPrevious: ow
      } = ww;
      const {
        t: vw
      } = (0, Hw.I)(), Ow = Mw(dw, xw);
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, mw.jsx)("div", {
          className: "TutorialStepText",
          children: sw
        }), (0, mw.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bw.t)(dw, xw) && (0, mw.jsx)(Ww.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ow || void 0 === ow || ow(), (0, bw.q)(dw, xw)
            },
            children: vw("tutorial:back")
          }), !Kw && (0, mw.jsx)(Ww.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bw.g)(xw)
            },
            padDefaultFocus: !0,
            children: vw(Ow ? "tutorial:done" : "tutorial:next")
          }), !Ow && (0, mw.jsx)(Ww.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bw.k)(dw)
            },
            children: vw("tutorial:skip")
          })]
        })]
      })
    }
    const Iw = 6;

    function Nw(ww) {
      let {
        rect: dw,
        margin: xw
      } = ww;
      const sw = Math.max(0, dw.top - xw),
        Kw = dw.bottom + xw,
        ow = Math.max(0, dw.left - xw),
        vw = dw.right + xw;
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: sw
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kw,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sw,
            left: 0,
            width: ow,
            height: Kw - sw
          }
        }), (0, mw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sw,
            left: vw,
            right: 0,
            height: Kw - sw
          }
        })]
      })
    }

    function Pw(ww) {
      let {
        target: dw,
        placement: xw,
        boxRef: sw,
        className: Ww,
        spotlight: Cw = !0,
        spotlightMargin: Hw = Iw,
        children: bw
      } = ww;
      const {
        getArrowProps: Dw,
        getTooltipProps: Yw,
        setTooltipRef: tw,
        setTriggerRef: Mw,
        update: nw
      } = (0, Ow.e)({
        placement: xw,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Hw]
      });
      (0, ow.useLayoutEffect)((() => {
        Mw(dw)
      }), [dw, Mw]);
      const Vw = function(ww, dw) {
        const [xw, sw] = (0, ow.useState)(null);
        return (0, ow.useEffect)((() => {
          if (!dw || !ww) return void sw(null);
          let xw = 0,
            Kw = null;
          const ow = () => {
            const dw = ww.getBoundingClientRect();
            Kw && dw.left === Kw.left && dw.top === Kw.top && dw.width === Kw.width && dw.height === Kw.height || (Kw = dw, sw(dw)), xw = requestAnimationFrame(ow)
          };
          return ow(), () => {
            cancelAnimationFrame(xw)
          }
        }), [ww, dw]), xw
      }(dw, Cw);
      (0, ow.useEffect)((() => {
        null === nw || void 0 === nw || nw()
      }), [Vw, nw]), (0, ow.useEffect)((() => {
        if (Cw || !dw || !nw) return;
        const ww = new ResizeObserver((() => {
          nw()
        }));
        return ww.observe(dw), dw.parentElement && ww.observe(dw.parentElement), () => {
          ww.disconnect()
        }
      }), [dw, Cw, nw]), (0, ow.useEffect)((() => {
        Cw && (null === dw || void 0 === dw || dw.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [dw, Cw]);
      const Pw = (0, ow.useCallback)((ww => {
        tw(ww), sw && (sw.current = ww)
      }), [tw, sw]);
      return (0, vw.createPortal)((0, mw.jsxs)(mw.Fragment, {
        children: [Vw && (0, mw.jsx)(Nw, {
          rect: Vw,
          margin: Hw
        }), (0, mw.jsxs)("div", {
          ref: Pw,
          ...Yw({
            className: Kw()("tooltip-container SmallTextLight TutorialStep", Ww)
          }),
          children: [bw, (0, mw.jsx)("div", {
            ...Dw({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Sw.o)())
    }
    const yw = (0, ow.forwardRef)((function(ww, dw) {
      let {
        placement: xw = "right",
        children: sw,
        ...Kw
      } = ww;
      const vw = tw(Kw),
        Ow = (0, ow.useRef)(null),
        Ww = (0, ow.useRef)(null);
      nw(Kw, vw, Ow, Ww);
      const [Sw, Cw] = (0, ow.useState)(null), Hw = sw.ref, bw = (0, ow.useCallback)((ww => {
        Ww.current = ww, Cw(ww), Yw(dw, ww), Yw(Hw, ww)
      }), [dw, Hw]);
      return (0, mw.jsxs)(mw.Fragment, {
        children: [(0, ow.cloneElement)(sw, {
          ref: bw
        }), vw && (0, mw.jsx)(Pw, {
          target: Sw,
          placement: xw,
          boxRef: Ow,
          children: (0, mw.jsx)(Vw, {
            ...Kw
          })
        })]
      })
    }));

    function Ew(ww) {
      const dw = tw(ww),
        xw = (0, ow.useRef)(null);
      return nw(ww, dw, xw, null), dw ? (0, vw.createPortal)((0, mw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, mw.jsx)("div", {
          ref: xw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, mw.jsx)(Vw, {
            ...ww
          })
        })
      }), (0, Sw.o)()) : null
    }
  },
  43015: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(2858),
      Kw = xw(2849),
      ow = xw(2826);

    function vw() {
      var ww, dw;
      const xw = null === (ww = Kw.c.get("shopInfo")) || void 0 === ww || null === (dw = ww[sw.k]) || void 0 === dw ? void 0 : dw.items[sw.o];
      !xw || xw.hidden ? ow.gameBridge.send("sendChatMessage", {
        yO: "//export",
        channelName: null
      }) : ow.gameBridge.send("buyShopItem", {
        categoryKey: sw.k,
        itemKey: sw.o,
        userInput: ""
      })
    }
  },
  39644: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => jw,
      F: () => rw,
      e: () => Ww,
      g: () => Tw,
      h: () => Ow,
      k: () => Aw,
      n: () => Jw,
      p: () => Pw,
      q: () => aw,
      t: () => iw,
      u: () => fw,
      v: () => hw,
      y: () => qw,
      z: () => uw
    });
    var sw = xw(30);
    const Kw = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ow = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      vw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ow = ow.filter((ww => "docsButton" !== ww)),
      Ww = vw.filter((ww => "aiHelperButton" !== ww)),
      Sw = "codeEditorTutorials",
      Cw = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Hw = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bw = null,
      mw = null;
    const Dw = new Set,
      Yw = new Set;
    let tw = null;
    const Mw = new Set,
      nw = new Set;

    function Vw() {
      nw.forEach((ww => {
        ww()
      }))
    }

    function Iw() {
      if (!bw) {
        const ww = sw.k.getItem(Sw);
        bw = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ww && null !== ww ? ww : {}
        }
      }
      return bw
    }

    function Nw(ww) {
      const dw = Iw();
      dw[ww] || (bw = {
        ...dw,
        [ww]: !0
      }, sw.k.setItem(Sw, bw))
    }

    function Pw(ww) {
      return "docsOverview" === ww ? ow : "aiHelperOverview" === ww ? vw : mw ? Kw[mw] : []
    }

    function yw(ww) {
      return ("worldCodeButton" !== ww || !Iw().worldCodeIntroShown) && !Mw.has(ww)
    }

    function Ew(ww) {
      var dw;
      return (null === (dw = tw) || void 0 === dw ? void 0 : dw.name) === ww ? tw.stepsDone : Dw
    }

    function fw(ww, dw) {
      if (! function(ww) {
          return tw ? tw.name === ww : "welcome" === ww
        }(ww) || !yw(dw) || Ew(ww).has(dw)) return !1;
      if (tw) return !0;
      const xw = Cw[dw];
      return xw ? !Iw()[xw] || Yw.has(dw) : !Iw()[Hw[ww]]
    }

    function Jw(ww) {
      var dw;
      return null !== (dw = Pw(ww).find((dw => fw(ww, dw)))) && void 0 !== dw ? dw : null
    }

    function pw(ww) {
      var dw;
      Nw(Hw[ww]), (null === (dw = tw) || void 0 === dw ? void 0 : dw.name) === ww && (tw = null)
    }

    function Tw(ww) {
      const dw = (tw ? [tw.name] : ["welcome", "docsOverview"]).find((dw => Jw(dw) === ww));
      if (!dw) return;
      Ew(dw).add(ww);
      const xw = Cw[ww];
      xw && (Nw(xw), tw || Yw.add(ww)), null === Jw(dw) && pw(dw), Vw()
    }

    function Uw(ww, dw) {
      const xw = Pw(ww),
        sw = Ew(ww);
      for (let Kw = xw.indexOf(dw) - 1; Kw >= 0; Kw--)
        if (sw.has(xw[Kw]) && yw(xw[Kw])) return xw[Kw];
      return null
    }

    function iw(ww, dw) {
      return null !== Uw(ww, dw)
    }

    function aw(ww, dw) {
      const xw = Uw(ww, dw);
      xw && (Ew(ww).delete(xw), Vw())
    }

    function Aw(ww) {
      pw(ww), "welcome" === ww && Pw("welcome").forEach((ww => {
        const dw = Cw[ww];
        dw && Nw(dw)
      })), Vw()
    }

    function jw(ww) {
      tw = {
        name: ww,
        stepsDone: new Set
      }, Vw()
    }

    function hw() {
      (tw || 0 !== Dw.size || 0 !== Yw.size) && (tw = null, Dw.clear(), Yw.clear(), Vw())
    }

    function qw(ww, dw) {
      const xw = dw ? ww : mw === ww ? null : mw;
      xw !== mw && (mw = xw, Vw())
    }

    function uw(ww, dw) {
      Mw.has(ww) === dw && (dw ? Mw.delete(ww) : Mw.add(ww), Vw())
    }

    function rw(ww) {
      return nw.add(ww), () => {
        nw.delete(ww)
      }
    }
  },
  42243: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => Vw,
      C: () => Mw,
      D: () => nw,
      E: () => Nw,
      d: () => Kw,
      e: () => Dw,
      f: () => vw,
      h: () => Yw,
      k: () => Iw,
      l: () => bw,
      o: () => Pw,
      s: () => ow,
      v: () => Cw,
      x: () => Hw
    });
    var sw = xw(2792);
    const Kw = [{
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

    function ow(ww) {
      return (0, sw.r)(ww.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function vw(ww, dw) {
      const {
        numLines: xw,
        charsPerLine: sw
      } = Kw[dw];
      return Ew(ww, xw, sw, !1)
    }
    const Ow = 7 / 8,
      Ww = .25,
      Sw = 8;

    function Cw(ww, dw) {
      return {
        width: Math.min(ww, Sw) - 2 * Ww,
        height: Math.min(dw, Sw) - 2 * Ww
      }
    }

    function Hw(ww, dw, xw) {
      const sw = Cw(ww, dw),
        {
          numLines: ow,
          charsPerLine: vw
        } = Kw[xw];
      return {
        numLines: Math.max(1, Math.floor(ow / Ow * sw.height)),
        charsPerLine: Math.max(1, Math.floor(vw * sw.width))
      }
    }

    function bw(ww, dw, xw, sw) {
      const {
        numLines: Kw,
        charsPerLine: ow
      } = Hw(xw, sw, dw);
      return Ew(ww, Kw, ow, !1)
    }
    const mw = Math.max(...Kw.map(((ww, dw) => {
        const {
          numLines: xw,
          charsPerLine: sw
        } = Hw(Sw, Sw, dw);
        return xw * (3 * sw + 1)
      }))),
      Dw = (Math.max(17e3, mw + 1e3), 32e3);

    function Yw(ww) {
      return ww.slice(0, Dw)
    }
    const tw = 512e3,
      Mw = 64,
      nw = tw;

    function Vw(ww) {
      const dw = Math.max(0, nw - ww);
      return Math.min(tw, dw)
    }

    function Iw(ww, dw) {
      return ww.slice(0, Vw(dw))
    }
    const Nw = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      pO: {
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

    function Pw(ww, dw) {
      const {
        numLines: xw,
        charsPerLine: sw
      } = Nw[dw];
      return Ew(ww, xw, sw, !1)
    }

    function yw(ww, dw) {
      var xw;
      return (null !== (xw = ww.codePointAt(dw)) && void 0 !== xw ? xw : 0) > 65535
    }

    function Ew(ww, dw, xw, sw, Kw) {
      (Kw || sw) && (ww = ww.slice(0, null !== Kw && void 0 !== Kw ? Kw : dw * xw));
      const ow = ww.split("\n");
      if (ow.length > dw && ow.splice(dw, ow.length - dw), !sw)
        for (let vw = 0; vw < ow.length; vw++) {
          const ww = ow[vw];
          if (ww.length > xw) {
            const sw = xw > 1 && yw(ww, xw - 1) ? xw - 1 : xw;
            ow[vw] = ww.substring(0, sw), ow.length < dw && ow.splice(vw + 1, 0, ww.substring(sw))
          }
        }
      return ow.join("\n")
    }
  },
  43079: (ww, dw, xw) => {
    function sw(ww, dw) {
      return null === ww || null === dw ? ww === dw : ww[0] === dw[0] && ww[1] === dw[1] && ww[2] === dw[2]
    }

    function Kw(ww) {
      return [ww[0] + .5, ww[1] + .5, ww[2] + .5]
    }
    xw.d(dw, {
      e: () => Kw,
      h: () => sw
    })
  },
  43022: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      f: () => Ow
    });
    const sw = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Kw = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      ow = {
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
      vw = {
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
      Ow = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: sw.files,
          dependencies: sw.dependencies,
          bundledSource: sw.bundledSource,
          types: sw.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Kw.files,
          dependencies: Kw.dependencies,
          bundledSource: Kw.bundledSource,
          types: Kw.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: ow.files,
          dependencies: ow.dependencies,
          bundledSource: ow.bundledSource,
          types: ow.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: vw.files,
          dependencies: vw.dependencies,
          bundledSource: vw.bundledSource,
          types: vw.types
        }
      };

    function Ww(ww) {
      const dw = [],
        xw = new Set,
        sw = ww => {
          if (xw.has(ww)) return;
          const Kw = Ow[ww];
          if (Kw) {
            xw.add(ww);
            for (const ww of Kw.dependencies) sw(ww);
            dw.push(ww)
          }
        };
      for (const Kw of ww) sw(Kw);
      return dw
    }
  },
  43033: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      d: () => Ow,
      e: () => vw,
      g: () => ow,
      j: () => Sw,
      n: () => Cw,
      p: () => Dw,
      s: () => mw,
      v: () => bw
    });
    var sw = xw(821);
    const Kw = ["quickjs", "ses"];

    function ow(ww) {
      return Kw.includes(ww)
    }

    function vw(ww) {
      return ww === sw.f || ww === sw.j
    }

    function Ow(ww, dw) {
      return ww === sw.f && dw === sw.j || ww === sw.j && dw === sw.f
    }

    function Ww(ww) {
      const dw = sw.j in ww,
        xw = sw.f in ww;
      return dw && xw ? null : dw ? sw.j : xw ? sw.f : null
    }

    function Sw(ww, dw, xw) {
      const sw = `${dw}/`;
      return ww.filter((ww => ww.startsWith(sw))).map((ww => [ww, `${xw}/${ww.slice(sw.length)}`]))
    }

    function Cw(ww, dw) {
      let xw = 0;
      for (const [sw, Kw] of Object.entries(ww)) sw !== dw && (xw += Kw.length);
      return xw
    }
    const Hw = "@plugins/";

    function bw(ww) {
      return `${Hw}${ww}`
    }

    function mw(ww, dw) {
      return `/node_modules/@plugins/${ww}/${dw}`
    }

    function Dw(ww) {
      if (!ww.startsWith(Hw)) return null;
      const dw = ww.slice(Hw.length);
      return function(ww) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(ww)
      }(dw) ? dw : null
    }
  },
  43035: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      h: () => Kw,
      k: () => vw,
      o: () => Ww,
      p: () => ow
    });
    var sw = xw(4987);
    const Kw = 5,
      ow = "[SCHEMATIC]",
      vw = 1024e4;

    function Ow(ww) {
      return ww.endsWith(".bloxdschem") && (0, sw.s)(ww.slice(0, -11) + ".ts") && ww.length <= 64
    }

    function Ww(ww) {
      return Object.fromEntries(Object.keys(ww).map((ww => [ww, ow])))
    }
  },
  42851: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);