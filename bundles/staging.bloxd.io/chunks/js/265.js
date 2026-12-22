export const id = 265;
export const ids = [265];
export const modules = {
  42146: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => vk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(5656),
      Hk = Gk(27),
      Jk = Gk(3149),
      dk = Gk(5442),
      Zk = Gk(2620),
      jk = Gk(19),
      Mk = Gk(2548),
      nk = Gk(42152),
      ek = Gk(4002),
      Xk = Gk(5566),
      Uk = Gk(4950),
      gk = Gk(4937),
      lk = Gk(4931),
      pk = Gk(6561),
      qk = Gk(42159),
      Ck = Gk(3117),
      Rk = Gk(2629),
      Pk = Gk(42183);
    const Lk = 15e3,
      ik = 6e4;
    Gk(42191);
    var Ik = Gk(1322);

    function Tk(kk) {
      for (let Gk = kk.length - 1; Gk >= 0; Gk--) {
        const Qk = "string" === typeof(mk = kk[Gk]) ? mk : "str" in mk && "string" === typeof mk.str ? mk.str : "";
        if ("" !== Qk.trim()) return Qk
      }
      var mk;
      return ""
    }

    function vk(kk) {
      let {
        messages: mk,
        reportedPlayers: Gk,
        linesLimited: hk = !1
      } = kk;
      const ck = function(kk, mk) {
        const [Gk, hk] = (0, Qk.useState)(null), [ck, xk] = (0, Qk.useState)(0);
        (0, Qk.useEffect)((() => {
          if (mk) return (0, Pk.i)((() => {
            hk(performance.now())
          }))
        }), [mk]);
        const Hk = performance.now(),
          Jk = null !== Gk && Hk - Gk < ik,
          dk = Math.min(Jk ? 6 : 3, kk.length);
        let Zk = 0;
        for (; Zk < dk && Hk - kk[Zk].receivedAt < Lk;) Zk++;
        const jk = Zk > 0 ? kk[Zk - 1].receivedAt + Lk : 1 / 0,
          Mk = Math.min(jk, Jk ? Gk + ik : 1 / 0);
        return (0, Qk.useEffect)((() => {
          if (!mk || Mk === 1 / 0) return;
          const kk = setTimeout((() => {
            xk((kk => kk + 1))
          }), Math.max(0, Math.ceil(Mk - performance.now())));
          return () => {
            clearTimeout(kk)
          }
        }), [mk, Mk, ck]), mk ? Zk : void 0
      }(mk, hk);
      return (0, Ik.jsx)(Ik.Fragment, {
        children: mk.map(((kk, mk) => (0, Ik.jsx)(Sk, {
          message: kk,
          reportedPlayers: Gk,
          hidden: void 0 !== ck && mk >= ck
        }, kk.clientChatMsgId)))
      })
    }
    const Sk = (0, Qk.memo)((function(kk) {
      var mk;
      let {
        message: Gk,
        reportedPlayers: hk,
        hidden: Pk
      } = kk;
      const Lk = (0, Qk.useRef)(null),
        [ik] = (0, Qk.useState)(Ck.l),
        vk = (0, Qk.useRef)(!1);
      vk.current ||= Pk;
      const {
        author: Sk
      } = Gk, uk = null === Sk || void 0 === Sk ? void 0 : Sk.id, Dk = null !== (mk = null === Sk || void 0 === Sk ? void 0 : Sk.name) && void 0 !== mk ? mk : void 0, ak = (0, Zk.e)(Dk), wk = null !== Sk && void 0 !== Sk && Sk.profileEffect ? ek.g[Sk.profileEffect] : void 0, Ek = null !== Sk && !Sk.local, {
        worldCodeLineId: Yk
      } = Gk, Ok = (0, Rk.j)("hiddenPlayerNames", (kk => (0, Xk.p)(Ek, Dk, kk))), Kk = null === Gk.serverChatMsgId || null === Sk ? null : {
        text: Tk(Gk.content),
        hiddenFromReplay: Gk.hiddenFromReplay,
        serverChatMsgId: Gk.serverChatMsgId,
        authorId: Sk.id
      }, bk = (0, dk.f)(Ek && null !== Dk && void 0 !== Dk ? Dk : null), tk = (0, lk.h)(Lk);
      (0, Qk.useEffect)((() => () => {
        lk.b.closeIfOwner(Lk)
      }), []);
      const Bk = null !== Sk && null !== Yk,
        Nk = [];
      Ek && null !== Kk && !hk.includes(uk) && Nk.push({
        icon: "flag",
        text: Bk ? "general:reportPlayer" : "general:report",
        onClick: () => {
          Hk.l.Ij("OpenReportMenu", {
            playerEId: uk,
            playerName: Dk,
            ej: Kk,
            serverChatMsgId: Kk.serverChatMsgId
          })
        }
      }), null !== Yk && Nk.push({
        icon: "flag",
        text: Bk ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          Hk.l.Ij("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            ej: {
              text: (0, xk.g)(Gk.content),
              hiddenFromReplay: Gk.hiddenFromReplay
            },
            serverChatMsgId: Yk
          })
        }
      });
      const Wk = Ek && void 0 !== Dk ? (0, pk.c)(bk, Dk, Kk) : [];
      return (0, Ik.jsxs)("div", {
        ref: Lk,
        className: ck()("MessageWrapper", {
          ChatMsgSelectWrapper: uk,
          Still: ik || vk.current,
          HiddenLine: Pk
        }),
        "data-replay-hidden": Gk.hiddenFromReplay ? "" : void 0,
        onContextMenu: Ok ? kk => {
          (0, Uk.f)(Lk, kk, {
            ...(0, Xk.m)(uk, Dk),
            showLocation: !1,
            status: null,
            extraActions: Nk,
            moderationActions: (0, qk.b)(Dk),
            friendRequestSource: "chat"
          }, jk.b.get("isTouchScreen"))
        } : void 0,
        onPointerDown: Ok ? kk => {
          (0, gk.d)(kk, (() => (0, Xk.m)(uk, Dk).playerSocialPreview))
        } : void 0,
        children: [wk && (0, Ik.jsx)(wk, {
          className: "ChatMessageBackground",
          simple: !0
        }), (Ek || null !== Yk) && !tk && (0, Ik.jsx)(nk.e, {
          className: "ChatFloatingActions",
          triggerElementRef: Lk,
          options: [...Nk.map((kk => {
            let {
              icon: mk,
              text: Gk,
              onClick: Qk
            } = kk;
            return {
              icon: mk,
              text: Gk,
              onPointerDown: Qk
            }
          })), ...Wk, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: kk => {
              (0, Jk.n)(Dk, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: Ok && "blocked" !== bk
          }]
        }), (0, Ik.jsx)(Mk.d, {
          text: Gk.content,
          friendBadgeFor: ak ? Dk : void 0
        }, Gk.clientChatMsgId)]
      }, Gk.clientChatMsgId)
    }))
  },
  42487: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      CodeEditor: () => Jh
    });
    var Qk = Gk(68),
      hk = Gk(27),
      ck = Gk(1905),
      xk = Gk(439),
      Hk = Gk(2579),
      Jk = Gk(42489),
      dk = Gk(42519),
      Zk = Gk(2629),
      jk = Gk(3433),
      Mk = Gk(1362),
      nk = Gk(1500),
      ek = Gk(6948),
      Xk = Gk(4249),
      Uk = Gk(1913),
      gk = Gk(110),
      lk = Gk(2560),
      pk = Gk(1922),
      qk = Gk(1291),
      Ck = Gk.n(qk),
      Rk = Gk(1424),
      Pk = Gk(434),
      Lk = Gk(767),
      ik = Gk(4243),
      Ik = Gk(42535),
      Tk = Gk(757),
      vk = Gk(41571),
      Sk = Gk(450),
      uk = Gk(1807),
      Dk = Gk(1762),
      ak = Gk(1757),
      wk = Gk(4191),
      Ek = Gk(1322);

    function Yk(kk) {
      let {
        peers: mk
      } = kk;
      const [Gk, hk] = (0, Qk.useState)(null), ck = (0, Zk.l)("players"), xk = (0, Qk.useRef)(mk);
      mk.length > 0 && (xk.current = mk);
      const Hk = xk.current;
      return 0 === Hk.length ? null : (0, Ek.jsx)("div", {
        className: "CodeEditorPresence",
        children: Hk.map((kk => {
          var mk, Qk;
          const xk = null !== (mk = null === (Qk = ck.byId[kk.playerId]) || void 0 === Qk ? void 0 : Qk.cosmetics) && void 0 !== mk ? mk : {};
          return (0, Ek.jsxs)("div", {
            className: Ck()("PresenceIcon", {
              Viewer: !kk.isEditor
            }),
            style: {
              backgroundColor: kk.colour
            },
            onMouseEnter: () => {
              hk(kk.playerId)
            },
            onMouseLeave: () => {
              hk(null)
            },
            children: [(0, Ek.jsx)(wk.c, {
              cosmetics: xk
            }), Gk === kk.playerId && (0, Ek.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: kk.colour
              },
              children: kk.playerName
            })]
          }, kk.playerId)
        }))
      })
    }
    var Ok = Gk(1098),
      Kk = Gk(42524),
      bk = Gk(42152),
      tk = Gk(42541);

    function Bk(kk) {
      const mk = kk.split("/"),
        Gk = [];
      for (let Qk = 1; Qk < mk.length; Qk++) Gk.push(mk.slice(0, Qk).join("/"));
      return Gk
    }

    function Nk(kk) {
      return kk.slice(kk.lastIndexOf("/") + 1)
    }
    var Wk = Gk(42533);
    const Vk = (0, Qk.memo)((function(kk) {
      var mk;
      let {
        files: Gk,
        activePath: hk,
        canEdit: ck,
        directoryLinked: xk,
        pluginNames: Hk,
        activePluginName: Jk,
        activePluginFile: dk,
        onSelect: Zk,
        onSelectPlugin: jk,
        onCreate: Mk,
        onRename: nk,
        onRenameFolder: ek,
        onDelete: Xk,
        onToggleDirectorySync: gk,
        schematics: lk,
        onManageSchematic: pk
      } = kk;
      const {
        t: qk
      } = (0, Rk.F)(), Ck = null !== (mk = (0, Ik.c)(Gk)) && void 0 !== mk ? mk : Lk.h, Pk = Object.keys(Gk), [Tk, Sk] = (0, Qk.useState)((() => new Set)), Dk = function(kk, mk, Gk) {
        const Qk = {
          folders: new Map,
          files: []
        };
        for (const xk of kk) {
          if (xk === mk) continue;
          let kk = Qk;
          for (const mk of Bk(xk)) {
            let Gk = kk.folders.get(mk);
            Gk || (Gk = {
              folders: new Map,
              files: []
            }, kk.folders.set(mk, Gk)), kk = Gk
          }
          kk.files.push(xk)
        }
        const hk = [];
        kk.includes(mk) && hk.push({
          kind: "file",
          path: mk,
          name: Nk(mk),
          depth: 0
        });
        const ck = (kk, mk) => {
          const Qk = [...kk.folders.entries()].sort(((kk, mk) => {
            let [Gk] = kk, [Qk] = mk;
            return Gk.localeCompare(Qk)
          }));
          for (const [xk, Hk] of Qk) {
            const kk = Gk.has(xk);
            hk.push({
              kind: "folder",
              path: xk,
              name: Nk(xk),
              depth: mk,
              collapsed: kk
            }), kk || ck(Hk, mk + 1)
          }
          kk.files.sort(((kk, mk) => kk.localeCompare(mk)));
          for (const Gk of kk.files) hk.push({
            kind: "file",
            path: Gk,
            name: Nk(Gk),
            depth: mk
          })
        };
        return ck(Qk, 0), hk
      }(Pk, Ck, Tk);
      (0, Qk.useEffect)((() => {
        Sk((kk => {
          const mk = new Set(kk);
          let Gk = !1;
          for (const Qk of Bk(hk)) Gk = mk.delete(Qk) || Gk;
          return Gk ? mk : kk
        }))
      }), [hk]);
      const wk = Pk.length >= vk.H,
        Yk = (kk, mk) => {
          if (kk.length > ik.p) return `Path must be at most ${ik.p} characters`;
          if (!(0, ik.n)(kk)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === kk) return "index.d.ts cannot be the world-code entry";
          const Qk = !!mk && (0, Ik.d)(mk, kk);
          if (mk && (0, Ik.h)(mk) && !Qk) return `Cannot rename ${mk} (only swapping ${Lk.h} and ${Lk.i} is allowed)`;
          if (kk in Gk) return "A file with that path already exists";
          if ((0, Ik.h)(kk) && !Qk) {
            if ((kk === Lk.h ? Lk.i : Lk.h) in Gk) return `World code cannot have both ${Lk.h} and ${Lk.i}`
          }
          return null
        },
        Ok = kk => {
          ak.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === kk ? void 0 : `${kk}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Wk.d}`,
            validate: kk => Yk(kk)
          }).getResult().then((kk => {
            "notificationTornDown" !== kk && null !== kk && "submit" === kk.type && Mk(kk.value)
          }))
        },
        bk = kk => {
          ak.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: kk,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Wk.d}`,
            validate: mk => mk === kk ? "That is already the file's path" : Yk(mk, kk)
          }).getResult().then((mk => {
            "notificationTornDown" !== mk && null !== mk && "submit" === mk.type && nk(kk, mk.value)
          }))
        },
        Vk = kk => {
          const mk = kk => kk.replace(/\/+$/, "");
          ak.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: kk,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Wk.d}`,
            validate: Gk => {
              const Qk = mk(Gk);
              if (Qk === kk) return "That is already the folder's path";
              for (const [mk, hk] of(0, Ik.j)(Pk, kk, Qk)) {
                const kk = Yk(hk, mk);
                if (null !== kk) return kk
              }
              return null
            }
          }).getResult().then((Gk => {
            "notificationTornDown" !== Gk && null !== Gk && "submit" === Gk.type && ek(kk, mk(Gk.value))
          }))
        },
        zk = kk => {
          ak.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: kk
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: Wk.d
          }).getResult().then((mk => {
            !0 === mk && Xk(kk)
          }))
        };
      return (0, Ek.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, Ek.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, Ek.jsx)("span", {
            children: "Files"
          }), ck && !wk && (0, Ek.jsx)(Uk.p, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              Ok()
            },
            children: (0, Ek.jsx)(uk.c, {
              name: "plus"
            })
          })]
        }), (0, Ek.jsxs)("div", {
          className: "FileTreeList",
          children: [Dk.map((kk => {
            const mk = kk.path;
            if ("folder" === kk.kind) return (0, Ek.jsx)(yk, {
              path: mk,
              name: kk.name,
              depth: kk.depth,
              collapsed: kk.collapsed,
              onToggle: () => {
                var kk;
                kk = mk, Sk((mk => {
                  const Gk = new Set(mk);
                  return Gk.delete(kk) || Gk.add(kk), Gk
                }))
              },
              canCreate: ck && !wk,
              canRename: ck,
              onCreate: Ok,
              onRename: Vk
            }, `folder:${mk}`);
            const Qk = (0, Ik.h)(mk),
              xk = Lk.h in Gk && Lk.i in Gk,
              Hk = !Qk || xk,
              dk = null === Jk && mk === hk;
            return (0, Ek.jsx)(fk, {
              path: mk,
              label: kk.name,
              depth: kk.depth,
              isActive: dk,
              canRename: ck,
              onSelect: Zk,
              onRename: bk,
              onDelete: zk,
              canDelete: Hk && ck
            }, mk)
          })), (0, Ek.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, Ek.jsxs)("span", {
              children: ["Schematics (", Object.keys(lk).length, "/", tk.h, ")"]
            }), ck && (0, Ek.jsx)(Uk.p, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(lk).length >= tk.h,
              onClick: () => {
                pk("")
              },
              children: (0, Ek.jsx)(uk.c, {
                name: "plus"
              })
            })]
          }), Object.keys(lk).sort().map((kk => (0, Ek.jsx)(fk, {
            path: kk,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: pk
          }, kk))), Hk.length > 0 && (0, Ek.jsxs)(Ek.Fragment, {
            children: [(0, Ek.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, Ek.jsx)("span", {
                children: "Plugins"
              })
            }), Hk.map((kk => {
              var mk;
              const Gk = Kk.f[kk],
                Qk = Object.keys(null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.files) && void 0 !== mk ? mk : {
                  "index.ts": ""
                }).sort(((kk, mk) => "index.ts" === kk ? -1 : "index.ts" === mk ? 1 : kk.localeCompare(mk)));
              return (0, Ek.jsxs)("div", {
                children: [(0, Ek.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Ik.u)(kk)
                }), Qk.map((mk => (0, Ek.jsx)(fk, {
                  path: mk,
                  nested: !0,
                  isActive: Jk === kk && dk === mk,
                  canRename: !1,
                  onSelect: () => {
                    jk(kk, mk)
                  },
                  canDelete: !1
                }, mk)))]
              }, kk)
            }))]
          })]
        }), (0, Ek.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, Ek.jsx)(Uk.d, {
            className: "FileTreeFooterButton",
            onClick: gk,
            children: qk(xk ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function zk(kk) {
      return kk > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": kk
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function Ak(kk) {
      let {
        depth: mk
      } = kk;
      return (0, Ek.jsx)(Ek.Fragment, {
        children: Array.from({
          length: mk
        }, ((kk, mk) => (0, Ek.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": mk
          }
        }, mk)))
      })
    }

    function yk(kk) {
      let {
        path: mk,
        name: Gk,
        depth: Qk,
        collapsed: hk,
        onToggle: ck,
        canCreate: xk,
        canRename: Hk,
        onCreate: Jk,
        onRename: dk
      } = kk;
      const Zk = [];
      xk && Zk.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Jk(mk)
        }
      }), Hk && Zk.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          dk(mk)
        }
      });
      const jk = zk(Qk);
      return (0, Ek.jsxs)("div", {
        className: Ck()("FileTreeItem FileTreeFolder", jk.className),
        style: jk.style,
        children: [(0, Ek.jsx)(Ak, {
          depth: Qk
        }), (0, Ek.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !hk,
          onClick: ck,
          children: [(0, Ek.jsx)(uk.c, {
            className: "FileTreeFolderCaret",
            name: hk ? "caret-right" : "caret-down"
          }), (0, Ek.jsx)(uk.c, {
            className: "FileTreeFolderIcon",
            name: hk ? "folder" : "folder-open"
          }), Gk]
        }), (0, Ek.jsx)(Fk, {
          path: mk,
          actions: Zk
        })]
      })
    }

    function Fk(kk) {
      let {
        path: mk,
        actions: Gk
      } = kk;
      const hk = (0, Qk.useRef)(null);
      return 0 === Gk.length ? null : (0, Ek.jsxs)("div", {
        ref: hk,
        className: "FileTreeItemActions",
        children: [(0, Ek.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${mk}`,
          children: (0, Ek.jsx)(uk.c, {
            name: "ellipsis"
          })
        }), (0, Ek.jsx)(bk.e, {
          triggerElementRef: hk,
          options: Gk
        })]
      })
    }

    function fk(kk) {
      let {
        path: mk,
        label: Gk = mk,
        depth: Qk = 0,
        isActive: hk,
        canRename: ck,
        onSelect: xk,
        onRename: Hk,
        onDelete: Jk,
        canDelete: dk,
        nested: Zk
      } = kk;
      const jk = [];
      ck && Hk && jk.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          Hk(mk)
        }
      }), dk && Jk && jk.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Jk(mk)
        }
      });
      const Mk = zk(Qk);
      return (0, Ek.jsxs)("div", {
        className: Ck()("FileTreeItem", Mk.className, {
          Active: hk,
          Nested: Zk
        }),
        style: Mk.style,
        children: [(0, Ek.jsx)(Ak, {
          depth: Qk
        }), (0, Ek.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Gk === mk ? void 0 : mk,
          onClick: () => {
            xk(mk)
          },
          children: Gk
        }), (0, Ek.jsx)(Fk, {
          path: mk,
          actions: jk
        })]
      })
    }
    async function rk(kk) {
      const mk = (0, Ik.c)(kk);
      if (!mk || "" === kk[mk].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: Qk
      } = await Promise.all([Gk.e(362), Gk.e(363)]).then((() => Gk(54954)));
      return (0, Kk.e)(Qk(kk))
    }
    var sk = Gk(42550),
      km = Gk(745),
      mm = Gk(1533);

    function Gm(kk, mk) {
      const Gk = Object.keys(kk),
        Qk = Object.keys(mk);
      if (Gk.length !== Qk.length) return !1;
      for (const hk of Gk)
        if (!(hk in mk) || kk[hk] !== mk[hk]) return !1;
      return !0
    }

    function Qm(kk, mk) {
      const Gk = [],
        Qk = [],
        hk = [];
      for (const ck of Object.keys(mk)) ck in kk ? kk[ck] !== mk[ck] && hk.push(ck) : Gk.push(ck);
      for (const ck of Object.keys(kk)) ck in mk || Qk.push(ck);
      return Gk.sort(), Qk.sort(), hk.sort(), {
        creates: Gk,
        deletes: Qk,
        updates: hk
      }
    }

    function hm(kk, mk) {
      var Gk;
      const Qk = {
          ...kk
        },
        hk = (0, Ik.c)(mk),
        ck = (0, Ik.c)(Qk);
      if (Lk.h in Qk && Lk.i in Qk) {
        const kk = null !== hk && void 0 !== hk ? hk : Lk.i,
          Gk = kk === Lk.h ? Lk.i : Lk.h;
        var xk;
        if (!(kk in Qk)) Qk[kk] = null !== (xk = mk[kk]) && void 0 !== xk ? xk : "";
        return delete Qk[Gk], Qk
      }
      var Hk;
      return hk && !(hk in Qk) ? (ck || (Qk[hk] = null !== (Hk = mk[hk]) && void 0 !== Hk ? Hk : ""), Qk) : (ck || hk || (Qk[Lk.h] = null !== (Gk = Qk[Lk.h]) && void 0 !== Gk ? Gk : "", delete Qk[Lk.i]), Qk)
    }

    function cm(kk, mk) {
      const Gk = (0, Ik.c)(mk),
        Qk = Lk.h in mk && Lk.i in mk;
      return kk.filter((kk => !(0, Ik.h)(kk) || (!!Qk || Gk !== kk)))
    }
    async function xm(kk, mk, Qk) {
      const hk = kk.getLobbyFiles(),
        ck = (0, vk.l)(Qk, (0, Ik.m)(hk, mk)),
        xk = await kk.ensureJoined(mk),
        Jk = (0, ik.t)(xk.docKey);
      if (xk.doc === ck) return;
      for (let Gk = 0; Gk < 100; Gk++) {
        const Gk = kk.getCollabSnapshot();
        if (Gk && (0, ik.t)(Gk.docKey) === Jk && kk.getActivePath() === mk) {
          if (kk.replaceActiveDoc(Jk, ck)) return;
          await (0, km.L)(40)
        } else await (0, km.L)(40)
      }
      const {
        ChangeSet: dk
      } = await Gk.e(359).then((() => Gk(54586))), Zk = kk.getCollabSnapshot(), nk = Zk && (0, ik.t)(Zk.docKey) === Jk ? Zk : xk;
      await async function(kk, mk, Gk, Qk) {
        const hk = kk.of({
            from: 0,
            to: Gk.length,
            insert: Qk
          }, Gk.length),
          ck = JSON.stringify([{
            clientID: mk.clientID,
            changes: hk.toJSON()
          }]),
          xk = (0, ik.t)(mk.docKey);
        ck.length <= ik.f ? Hk.gameBridge.send("sendCodeCollab", {
          Am: ik.c.Push,
          ym: xk,
          Fm: mk.version,
          sm: ck
        }) : await (0, Mk.postJsonWithMetricsCookiesAndJsonResponse)(`${mk.httpConfig.gsUrl}/code/collab-push`, jk.j["collab-push"].toBuffer({
          gameNameWithVariation: mk.httpConfig.gameNameWithVariation,
          lobbyName: mk.httpConfig.lobbyName,
          docKey: xk,
          version: mk.version,
          updates: ck
        }), {
          retries: 0
        })
      }(dk, nk, nk.doc, ck)
    }
    class Hm {
      constructor(kk) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = kk
      }
      async writeLobbyFiles(kk) {
        const mk = {
            ...this.bridge.getLobbyFiles()
          },
          Gk = {
            ...mk
          };
        for (const {
            path: ck,
            text: xk
          }
          of kk) Gk[ck] = xk;
        if (!kk.every((kk => {
            let {
              path: mk,
              text: Qk
            } = kk;
            return (0, vk.l)(Qk, (0, Ik.m)(Gk, mk)) === Qk
          }))) return !1;
        const Qk = [];
        try {
          for (const {
              path: mk,
              text: Gk
            }
            of kk) Qk.push(mk), mk in this.bridge.getLobbyFiles() || (this.bridge.createFile(mk, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(mk, !0)), await xm(this.bridge, mk, Gk)
        } catch (hk) {
          for (const kk of Qk) kk in mk ? await xm(this.bridge, kk, mk[kk]).catch((mk => {
            console.error("World Code AI: couldn't put back", kk, mk)
          })) : this.bridge.deleteFile(kk);
          throw hk
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const kk = await (0, sk.u)(this.bridge.getStorageKey());
        return !!kk && (this.handle = kk, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(kk), !0)
      }
      async unlinkFolder() {
        const kk = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, sk.b)(kk), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const kk = this.bridge.getStorageKey(),
          mk = await (0, sk.q)(kk);
        return !!mk && (!!await (0, sk.e)(mk, "readwrite") && (this.handle = mk, this.linked = !0, await (0, sk.D)(kk, mk), await this.scaffoldLocalTypes(mk), !0))
      }
      scaffoldLocalTypes(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const Qk = (await rk(mk)).map((kk => Kk.f[kk])),
              hk = Qk.map((kk => {
                var mk;
                return `${kk.name}:${Object.keys(null!==(mk=null===kk||void 0===kk?void 0:kk.files)&&void 0!==mk?mk:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === hk) return;
            const {
              ensureLocalBloxdTypes: ck
            } = await Promise.all([Gk.e(117), Gk.e(360), Gk.e(367)]).then((() => Gk(54960)));
            await ck(kk, Qk), this.scaffoldedPluginNamesKey = hk
          } catch (Qk) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", Qk)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(kk) {
        this.handle && await this.scaffoldLocalTypes(this.handle, kk), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(kk)
      }
      async onDocTextChanged(kk, mk) {
        if (!this.handle) return;
        const Gk = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [kk]: mk
        })];
        this.running && (this.pendingDocText.set(kk, mk), Gk.push(this.flushDocTextToDisk())), await Promise.all(Gk)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const kk = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const mk = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Gk, Qk] of mk) this.lastSynced[Gk] !== Qk && (await (0, sk.M)(kk, Gk, Qk), this.lastSynced = {
              ...this.lastSynced,
              [Gk]: Qk
            })
          }
        } catch (mk) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", mk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, sk.w)(this.handle))
          } catch (kk) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", kk)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, sk.e)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const mk = this.bridge.getLobbyFiles(),
              Gk = await (0, sk.w)(this.handle);
            for (const kk of Object.keys(mk).filter(tk.e)) {
              if (Gk[kk] === sk.k) return void this.bridge.setMessage(`Move ${kk} outside the linked folder before syncing its placeholder.`, "warning");
              Gk[kk] = tk.n
            }
            if (Gm(Gk, mk)) {
              for (const kk of Object.keys(mk).filter(tk.e)) await (0, sk.M)(this.handle, kk, tk.n);
              return this.lastSynced = {
                ...Gk
              }, void this.beginWatch()
            }
            const Qk = await this.promptReconcile(function(kk) {
              return null !== (0, Ik.c)(kk)
            }(Gk));
            if ("unlink" === Qk) return void await this.unlinkFolder();
            if ("dismissed" === Qk) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === Qk) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Gk);
                for (const kk of Object.keys(mk).filter(tk.e)) await (0, sk.M)(this.handle, kk, tk.n);
                this.lastSynced = {
                  ...await (0, sk.w)(this.handle)
                }
              } else await (0, sk.N)(this.handle, mk), this.lastSynced = {
                ...mk
              }
            } catch (kk) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", kk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(kk) {
        return await new Promise((mk => {
          const Gk = [{
              choice: "local",
              Button: Uk.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Uk.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Uk.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            Qk = (0, Ek.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, Ek.jsx)(mm.d, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, Ek.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: kk ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, Ek.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Gk.filter((mk => "local" !== mk.choice || kk)).map((kk => {
                  let {
                    choice: Gk,
                    Button: Qk,
                    labelKey: ck,
                    descriptionKey: xk
                  } = kk;
                  return (0, Ek.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, Ek.jsx)(Qk, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (kk => {
                          hk.tearDownNotification(), mk(kk)
                        })(Gk)
                      },
                      children: this.bridge.t(`codeEditor:${ck}`)
                    }), (0, Ek.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${xk}`)
                    })]
                  }, Gk)
                }))
              })]
            }),
            hk = ak.NotificationProvider.showCustomPopup({
              body: Qk,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: Wk.d
            });
          hk.getResult().then((kk => {
            "notificationTornDown" === kk && mk("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, sk.F)(this.handle, (kk => {
          this.onDiskFilesChanged(kk)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (kk) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", kk)
        }
      }
      async onDiskFilesChanged(kk) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const mk = this.bridge.getLobbyFiles();
        let Gk = hm(kk, this.lastSynced);
        for (const ck in mk)
          if ((0, tk.e)(ck) && Gk[ck] === sk.k) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const Qk = Object.keys(Gk).filter((kk => (0, tk.e)(kk) && !(kk in mk)));
        Qk.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const ck of Object.keys(mk).filter(tk.e))(ck in Gk || Qk.length > 0 || !(ck in this.lastSynced)) && (Gk[ck] = tk.n);
        if (!Gm(Gk, kk)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(kk, Gk), Gk = hm(await (0, sk.w)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!Gm(Gk, this.lastSynced)) {
          this.applying = !0;
          try {
            const kk = Qm(this.lastSynced, Gk);
            if (await this.pushDiskDeltaToLobby(Gk, mk), null !== this.lastLobbySeen)
              for (const Gk of [...kk.creates, ...kk.updates, ...kk.deletes])(0, tk.e)(Gk) || (Gk in mk ? this.lastLobbySeen[Gk] = mk[Gk] : delete this.lastLobbySeen[Gk]);
            this.lastSynced = {
              ...Gk
            }
          } catch (hk) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", hk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(kk, mk) {
        if (this.handle) {
          for (const Gk of Object.keys(kk)) Gk in mk || await (0, sk.z)(this.handle, Gk);
          for (const [Gk, Qk] of Object.entries(mk)) kk[Gk] !== Qk && await (0, sk.M)(this.handle, Gk, Qk)
        }
      }
      async applyRemoteTreeToDisk(kk) {
        if (!this.handle) return;
        const mk = this.lastLobbySeen;
        if (null === mk) return void(this.lastLobbySeen = {
          ...kk
        });
        const Gk = Object.keys(kk).filter((Gk => mk[Gk] !== kk[Gk])),
          Qk = Object.keys(mk).filter((mk => !(mk in kk)));
        if (0 !== Gk.length || 0 !== Qk.length) {
          this.applying = !0;
          try {
            for (const mk of [...Qk, ...Gk]) try {
              if (mk in kk) await (0, sk.M)(this.handle, mk, kk[mk]), this.lastSynced = {
                ...this.lastSynced,
                [mk]: kk[mk]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [mk]: kk[mk]
              };
              else {
                await (0, sk.z)(this.handle, mk);
                const kk = {
                  ...this.lastSynced
                };
                delete kk[mk], this.lastSynced = kk;
                const Gk = {
                  ...this.lastLobbySeen
                };
                delete Gk[mk], this.lastLobbySeen = Gk
              }
            } catch (hk) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", hk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(kk, mk) {
        const Gk = function(kk, mk) {
          const Gk = (0, Ik.c)(kk),
            Qk = (0, Ik.c)(mk);
          return Gk && Qk && Gk !== Qk ? {
            from: Gk,
            to: Qk
          } : null
        }(kk, mk);
        return !!Gk && (this.bridge.renameFile(Gk.from, Gk.to), await this.bridge.waitForLobbyPath(Gk.to, !0), !0)
      }
      async applyLocalTreeToLobby(kk) {
        var mk;
        const Gk = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), kk);
        const Qk = this.bridge.getLobbyFiles(),
          hk = Qm(Qk, kk),
          ck = cm(hk.deletes, Qk);
        for (const dk of hk.creates)(0, tk.e)(dk) || (this.bridge.createFile(dk, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(dk, !0));
        for (const dk of ck)(0, tk.e)(dk) || (this.bridge.deleteFile(dk), await this.bridge.waitForLobbyPath(dk, !1));
        if (!(0, Ik.c)(this.bridge.getLobbyFiles()) && !(0, Ik.c)(kk)) {
          if (this.bridge.createFile(Lk.h, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(Lk.h, !0), !this.handle) return;
          await (0, sk.M)(this.handle, Lk.h, ""), kk = {
            ...kk,
            [Lk.h]: ""
          }
        }
        const xk = this.bridge.getLobbyFiles();
        for (const dk of Object.keys(kk))(0, tk.e)(dk) || xk[dk] !== kk[dk] && await xm(this.bridge, dk, kk[dk]);
        const Hk = this.bridge.getLobbyFiles(),
          Jk = Gk in Hk ? Gk : null !== (mk = (0, Ik.c)(Hk)) && void 0 !== mk ? mk : Lk.h;
        await this.bridge.ensureJoined(Jk)
      }
      async pushDiskDeltaToLobby(kk, mk) {
        const Gk = this.bridge.getActivePath(),
          Qk = await this.renameLobbyEntryIfSwitched(mk, kk) ? this.bridge.getLobbyFiles() : mk,
          hk = Qm(this.lastSynced, kk),
          ck = cm(hk.deletes, Qk).filter((kk => kk in Qk));
        for (const xk of hk.creates)(0, tk.e)(xk) || (xk in this.bridge.getLobbyFiles() || (this.bridge.createFile(xk, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(xk, !0)), await xm(this.bridge, xk, kk[xk]));
        for (const xk of ck)(0, tk.e)(xk) ? await this.bridge.deleteSchematic(xk) : (this.bridge.deleteFile(xk), await this.bridge.waitForLobbyPath(xk, !1));
        for (const xk of hk.updates)(0, tk.e)(xk) || await xm(this.bridge, xk, kk[xk]);
        Gk in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Gk && await this.bridge.ensureJoined(Gk)
      }
    }
    var Jm = Gk(1439);

    function dm() {
      const {
        websocketUrl: kk,
        gameNameWithVariation: mk,
        lobbyName: Gk
      } = Hk.gameBridge.latest("connectedGame");
      return {
        gsUrl: Jm.clientSideServerUrls.getHttpUrlFromWebSocketUrl(kk),
        gameNameWithVariation: mk,
        lobbyName: Gk
      }
    }
    async function Zm(kk) {
      const {
        gsUrl: mk,
        gameNameWithVariation: Gk,
        lobbyName: Qk
      } = dm();
      return await (0, Mk.postBinaryWithMetricsCookiesAndCustomResponse)(`${mk}/code/schematics`, jk.Bb.schematics.toBuffer({
        gameNameWithVariation: Gk,
        lobbyName: Qk,
        request: JSON.stringify(kk)
      }), {
        retries: 0
      }, Mk.HttpPayloadType.json)
    }
    var jm = Gk(730),
      Mm = Gk(2214),
      nm = Gk(38753);

    function em(kk) {
      let {
        path: mk,
        revision: Gk
      } = kk;
      const [hk, ck] = (0, Qk.useState)(""), [xk, Hk] = (0, Qk.useState)(!1), [Jk, dk] = (0, Qk.useState)(0);
      return (0, Qk.useEffect)((() => {
        let kk = !1;
        return ck(""), Hk(!1), Zm({
          action: "preview",
          path: mk
        }).then((mk => {
          kk || ck(`data:image/webp;base64,${mk.previewBase64}`)
        })).catch((mk => {
          console.error("Could not load schematic preview", mk), kk || Hk(!0)
        })), () => {
          kk = !0
        }
      }), [mk, Gk, Jk]), (0, Ek.jsxs)("div", {
        className: "SchematicPreview",
        children: [hk && (0, Ek.jsx)("img", {
          src: hk,
          alt: `Preview of ${mk}`
        }), !hk && !xk && (0, Ek.jsx)(pk.b, {
          loaderType: "Secondary"
        }), xk && (0, Ek.jsxs)(Ek.Fragment, {
          children: [(0, Ek.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, Ek.jsx)(Uk.d, {
            onClick: () => {
              dk(Jk + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var Xm = Gk(6081);

    function Um(kk) {
      var mk;
      let {
        initialPath: Gk,
        onChanged: hk,
        onClose: ck
      } = kk;
      const xk = "" === Gk,
        [Hk, Jk] = (0, Qk.useState)(null),
        [dk, Zk] = (0, Qk.useState)(Gk),
        [jk, nk] = (0, Qk.useState)(!1),
        [ek, Xk] = (0, Qk.useState)(!1),
        [gk, lk] = (0, Qk.useState)(null),
        [pk, qk] = (0, Qk.useState)(!1),
        [Ck, Rk] = (0, Qk.useState)(""),
        Pk = (0, Qk.useRef)(null),
        Lk = (0, Qk.useRef)(!1),
        ik = (0, Qk.useRef)(!0);
      (0, Qk.useEffect)((() => (ik.current = !0, Zm({
        action: "state"
      }).then((kk => {
        ik.current && Jk(kk)
      })).catch((kk => {
        console.error("Could not load schematic assets", kk), ik.current && Rk("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        ik.current = !1
      })), []);
      const Ik = null === Hk || void 0 === Hk ? void 0 : Hk.assets[Gk],
        Tk = Object.keys(null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.assets) && void 0 !== mk ? mk : {}).length,
        vk = dk.trim(),
        Sk = vk ? (0, tk.e)(vk) ? null !== Hk && void 0 !== Hk && Hk.assets[vk] && (xk || vk !== Gk) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        uk = !!vk && !Sk && (xk ? Tk < tk.h : vk !== Gk),
        Dk = pk || !Hk;
      async function ak(kk) {
        if (!Lk.current && ik.current) {
          Lk.current = !0, qk(!0), Rk("");
          try {
            const mk = await Zm({
              ...kk,
              expectedRevision: Hk.revision
            });
            hk(mk), ik.current && ck()
          } catch (Gk) {
            var mk;
            if (console.error("Schematic asset operation failed", Gk), ik.current) Rk(Gk instanceof jm.b ? null !== (mk = Gk.errorMessageForUser) && void 0 !== mk ? mk : Gk.message : String(Gk));
            try {
              const kk = await Zm({
                action: "state"
              });
              hk(kk), ik.current && Jk(kk)
            } catch (Qk) {
              console.error("Could not refresh schematic assets", Qk)
            }
          } finally {
            Lk.current = !1, ik.current && qk(!1)
          }
        }
      }
      return (0, Ek.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, Ek.jsx)(mm.d, {
          children: xk ? "New schematic" : jk ? "Rename schematic" : "Schematic"
        }), Ck && (0, Ek.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Ck
        }), !Hk && !Ck && (0, Ek.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, Ek.jsxs)("fieldset", {
          disabled: Dk,
          children: [xk || jk ? (0, Ek.jsxs)("label", {
            className: "SchematicField",
            children: [(0, Ek.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, Ek.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, Ek.jsx)(Mm.d, {
                className: "InputGenericPopupInput",
                defaultValue: Gk,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Zk
              }, jk ? "rename" : "create")
            })]
          }) : (0, Ek.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Gk
          }), (xk || jk) && Sk && (0, Ek.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: Sk
          }), xk ? (0, Ek.jsxs)(Ek.Fragment, {
            children: [Tk >= tk.h && (0, Ek.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", tk.h, " maximum)."]
            }), ek ? (0, Ek.jsxs)(Ek.Fragment, {
              children: [(0, Ek.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, Ek.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": Dk || !uk,
                children: (0, Ek.jsx)(nm.c, {
                  loading: null === gk,
                  schematics: null !== gk && void 0 !== gk ? gk : [],
                  disableAutoExport: !0,
                  onSchematicPicked: kk => {
                    !Dk && uk && ak({
                      action: "profile",
                      path: vk,
                      schematicId: kk.schematicId
                    })
                  }
                })
              }), (0, Ek.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, Ek.jsx)(Uk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Dk,
                  onClick: () => {
                    Xk(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, Ek.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, Ek.jsx)(Uk.d, {
                className: "InputGenericPopupButton",
                disabled: Dk || !uk,
                onClick: () => {
                  (0, Xm.f)(Pk.current)
                },
                children: "Upload Schematic"
              }), (0, Ek.jsx)(Uk.d, {
                className: "InputGenericPopupButton",
                disabled: Dk || !uk,
                onClick: () => {
                  !async function() {
                    if (Xk(!0), Rk(""), !gk) try {
                      const kk = await (0, Mk.postJsonWithMetricsCookiesAndJsonResponse)(`${Jm.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      ik.current && lk(kk)
                    } catch (kk) {
                      console.error("Could not load profile schematics", kk), ik.current && (Xk(!1), Rk("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, Ek.jsx)("input", {
              ref: Pk,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: kk => {
                var mk;
                const Gk = null === (mk = kk.target.files) || void 0 === mk ? void 0 : mk[0];
                if (kk.target.value = "", !Gk) return;
                if (Gk.size > tk.k) return void Rk("The schematic file is too large.");
                const Qk = vk;
                qk(!0);
                const hk = new FileReader;
                hk.onload = () => {
                  ak({
                    action: "upload",
                    path: Qk,
                    base64: String(hk.result).split(",")[1]
                  })
                }, hk.onerror = () => {
                  console.error("Could not read schematic file", hk.error), ik.current && (qk(!1), Rk("Could not read the selected file."))
                }, hk.readAsDataURL(Gk)
              }
            })]
          }) : Ik ? (0, Ek.jsxs)(Ek.Fragment, {
            children: [!jk && (0, Ek.jsx)(em, {
              path: Gk,
              revision: Hk.revision
            }), !jk && (0, Ek.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(Ik.byteSize / 1024), " KB \xb7 ", Ik.dimensions.join(" \xd7 "), " blocks"]
            }), (0, Ek.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: jk ? (0, Ek.jsxs)(Ek.Fragment, {
                children: [(0, Ek.jsx)(Uk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Dk || !uk,
                  onClick: () => {
                    ak({
                      action: "rename",
                      path: Gk,
                      newPath: vk
                    })
                  },
                  children: "Rename"
                }), (0, Ek.jsx)(Uk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Dk,
                  onClick: () => {
                    nk(!1), Zk(Gk)
                  },
                  children: "Cancel"
                })]
              }) : (0, Ek.jsxs)(Ek.Fragment, {
                children: [(0, Ek.jsx)(Uk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Dk,
                  onClick: () => {
                    nk(!0)
                  },
                  children: "Rename"
                }), (0, Ek.jsx)(Uk.S, {
                  className: "InputGenericPopupButton",
                  disabled: Dk,
                  onClick: () => {
                    ak({
                      action: "remove",
                      path: Gk
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : Hk && (0, Ek.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function gm(kk) {
      if ("string" !== typeof kk) return null;
      try {
        const mk = JSON.parse(kk);
        return (0, Ik.i)(null === mk || void 0 === mk ? void 0 : mk.worldCodeEngine) && "boolean" === typeof mk.engineLocked && function(kk) {
          if (null === kk) return !0;
          const mk = null === kk || void 0 === kk ? void 0 : kk.location;
          return "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.reason) && (null === mk || "string" === typeof(null === mk || void 0 === mk ? void 0 : mk.path) && Number.isInteger(mk.line))
        }(mk.fallback) ? mk : (console.error("[CodeCollab] Malformed engine settings", kk), null)
      } catch (mk) {
        return console.error("[CodeCollab] Failed to parse engine settings", mk), null
      }
    }

    function lm(kk) {
      let {
        length: mk,
        worldCodeOtherFilesLength: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: hk
      } = (0, Rk.F)(), ck = void 0 !== Gk, xk = ck ? (Jk = Gk, (Hk = mk) >= (0, vk.D)(Jk) ? "full" : Hk + Jk >= 48e4 ? "counter" : "none") : function(kk) {
        return kk >= vk.g ? "full" : kk >= 3e4 ? "counter" : "none"
      }(mk);
      var Hk, Jk;
      const dk = "full" === xk ? ck ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Zk = (0, Rk.o)(hk.code, dk),
        jk = (ck ? vk.L : vk.g).toLocaleString(Zk),
        Mk = ck ? mk + Gk : mk;
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: ["counter" === xk && (0, Ek.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: Qk(dk, {
            length: Mk.toLocaleString(Zk),
            max: jk
          })
        }), (0, Ek.jsx)("div", {
          className: "full" === xk ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === xk && Qk(dk, {
            max: jk
          })
        })]
      })
    }

    function pm(kk) {
      let {
        fallback: mk,
        onGoToLine: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Rk.F)(), {
        location: hk
      } = mk;
      return (0, Ek.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [Qk("codeEditorEngine:notice", {
          reason: mk.reason
        }), hk && (0, Ek.jsxs)(Ek.Fragment, {
          children: [" ", (0, Ek.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Gk(hk.path, hk.line)
            },
            children: Qk("codeEditorEngine:goToLine", {
              line: String(hk.line)
            })
          })]
        })]
      })
    }
    var qm = Gk(42496),
      Cm = Gk(7941),
      om = Gk(42559),
      Rm = Gk(6769),
      Pm = Gk(42568),
      Lm = Gk(42570),
      im = Gk(42581),
      Im = Gk(42590),
      Tm = Gk(87),
      Sm = Gk(1111),
      um = Gk(42596);
    const Dm = ["chat", "console", "worldView", "docs", "ai"],
      am = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      wm = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      Em = ["left", "right", "top", "bottom"];

    function Ym(kk) {
      return {
        ids: [kk],
        active: kk
      }
    }
    const Om = {
      left: [Ym("chat")],
      right: [Ym("worldView"), Ym("docs"), Ym("ai")],
      top: [],
      bottom: [Ym("console")]
    };

    function Km(kk) {
      return "left" === kk || "right" === kk
    }

    function bm(kk, mk) {
      return Em.find((Gk => kk[Gk].some((kk => kk.ids.includes(mk)))))
    }

    function tm(kk, mk) {
      return kk[bm(kk, mk)].find((kk => kk.ids.includes(mk)))
    }

    function Bm(kk, mk) {
      return Object.fromEntries(Em.map((Gk => [Gk, kk[Gk].map(mk).filter((kk => kk.ids.length > 0))])))
    }

    function Nm(kk, mk) {
      const Gk = kk.ids.indexOf(mk);
      if (-1 === Gk) return kk;
      const Qk = kk.ids.filter((kk => kk !== mk));
      return {
        ids: Qk,
        active: kk.active === mk ? Qk[Math.min(Gk, Qk.length - 1)] : kk.active
      }
    }

    function Wm(kk, mk, Gk) {
      if ("join" in Gk) return Gk.join === mk ? kk : Bm(kk, (kk => {
        const Qk = Nm(kk, mk);
        return Qk.ids.includes(Gk.join) ? {
          ids: [...Qk.ids, mk],
          active: mk
        } : Qk
      }));
      const Qk = Bm(kk, (kk => Nm(kk, mk)));
      return Qk[Gk.dock].push(Ym(mk)), Qk
    }

    function Vm(kk, mk) {
      return tm(kk, mk).active === mk ? kk : Bm(kk, (kk => kk.ids.includes(mk) ? {
        ...kk,
        active: mk
      } : kk))
    }

    function zm(kk, mk) {
      return Bm(kk, (kk => {
        const Gk = kk.ids.filter((kk => mk.includes(kk)));
        return {
          ids: Gk,
          active: Gk.includes(kk.active) ? kk.active : Gk[0]
        }
      }))
    }

    function Am(kk, mk) {
      return Em.every((Gk => kk[Gk].length === mk[Gk].length && kk[Gk].every(((kk, Qk) => {
        const hk = mk[Gk][Qk];
        return kk.active === hk.active && kk.ids.length === hk.ids.length && kk.ids.every(((kk, mk) => hk.ids[mk] === kk))
      }))))
    }
    const ym = new im.e("codeEditorPanelDocks", Om, (function(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const mk = new Set,
        Gk = Object.fromEntries(Em.map((Gk => {
          const Qk = kk[Gk],
            hk = (Array.isArray(Qk) ? Qk : []).flatMap((kk => {
              if ("object" !== typeof kk || null === kk) return [];
              const {
                ids: Gk,
                active: Qk
              } = kk, hk = (Array.isArray(Gk) ? Gk : []).filter((kk => !(!Dm.includes(kk) || mk.has(kk)) && (mk.add(kk), !0)));
              return 0 === hk.length ? [] : [{
                ids: hk,
                active: hk.includes(Qk) ? Qk : hk[0]
              }]
            }));
          return [Gk, hk]
        })));
      for (const Qk of Dm) mk.has(Qk) || Gk[bm(Om, Qk)].push(Ym(Qk));
      return Gk
    }));

    function Fm(kk) {
      ym.set(Vm(ym.get(), kk))
    }

    function fm(kk) {
      let {
        ids: mk,
        front: Gk,
        closers: Qk,
        activate: hk,
        onPress: ck,
        consumeClick: xk
      } = kk;
      const {
        t: Hk
      } = (0, Rk.F)();
      return (0, Ek.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: mk.map((kk => {
          const mk = Hk(am[kk]),
            Jk = Qk[kk],
            dk = "worldView" === kk && kk !== Gk;
          return (0, Ek.jsxs)("div", {
            className: Ck()("PanelTab", {
              Front: kk === Gk,
              Closable: !!Jk,
              Paused: dk
            }),
            children: [(0, Ek.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": kk === Gk,
              "data-pad-tab": !0,
              "data-pad-selected": kk === Gk ? "true" : "false",
              "data-pad-key": `panelTab-${kk}`,
              onPointerDown: ck && (mk => {
                ck(kk, mk)
              }),
              onClick: () => {
                xk() || hk(kk)
              },
              children: [ck && (0, Ek.jsx)(uk.c, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, Ek.jsx)(uk.c, {
                name: dk ? "pause" : wm[kk]
              }), (0, Ek.jsx)("span", {
                className: "PanelTabTitle",
                children: dk ? Hk("codeEditorPanels:worldPaused") : mk
              })]
            }), Jk && (0, Ek.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": Hk("codeEditorPanels:closeTab", {
                panel: mk
              }),
              onClick: Jk,
              children: (0, Ek.jsx)(uk.c, {
                name: "xmark"
              })
            })]
          }, kk)
        }))
      })
    }
    const rm = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      sm = ["ai", "docs"];

    function kG(kk) {
      return kk.includes("console") ? "max(10rem, 45%)" : kk.some((kk => sm.includes(kk))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function mG(kk) {
      let {
        id: mk,
        host: Gk,
        front: hk
      } = kk;
      const ck = (0, Qk.useRef)(null);
      return (0, Qk.useLayoutEffect)((() => {
        const kk = ck.current;
        return kk.appendChild(Gk), () => {
          kk.removeChild(Gk)
        }
      }), [Gk]), (0, Ek.jsx)("div", {
        ref: ck,
        className: Ck()("CodeEditorPanelSlot", {
          Behind: !hk
        }),
        "data-panel-id": mk
      })
    }

    function GG(kk) {
      let {
        dock: mk,
        groups: Gk,
        groupKey: Qk,
        size: hk,
        hostFor: ck,
        closers: xk,
        worldExpanded: Hk,
        movable: Jk,
        onPress: dk,
        consumeClick: Zk,
        activate: jk,
        hint: Mk
      } = kk;
      const ek = Km(mk),
        Xk = Gk.some((kk => "worldView" === kk.active)),
        Uk = Xk && Hk,
        gk = kk => Gk.some((mk => mk.ids.includes(kk)));
      return (0, Ek.jsx)(um.b, {
        side: mk,
        defaultSize: hk,
        covers: Uk ? "always" : gk("worldView") || gk("ai") ? "narrow" : void 0,
        className: Ck()({
          HoldsWorld: gk("worldView")
        }),
        children: (0, Ek.jsx)("div", {
          className: Ck()("CodeEditorDock", ek ? "Vertical" : "Horizontal", {
            WorldInFront: Xk,
            WorldExpanded: Uk,
            Movable: Jk
          }),
          "data-dock": mk,
          children: Gk.map(((kk, mk) => {
            const hk = mk === Gk.length - 1,
              Hk = kk.active,
              Xk = kk.ids.length > 1,
              Uk = "worldView" === Hk && !Xk && ek ? void 0 : 100 / Gk.length + "%";
            return (0, Ek.jsx)(um.b, {
              side: hk ? void 0 : ek ? "top" : "left",
              defaultSize: hk ? void 0 : Uk,
              onClose: Xk ? void 0 : xk[Hk],
              className: Ck()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === Hk,
                Tabbed: Xk
              }),
              children: (0, Ek.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": Hk,
                children: [Xk && (0, Ek.jsx)(fm, {
                  ids: kk.ids,
                  front: Hk,
                  closers: xk,
                  activate: jk,
                  onPress: Jk ? dk : void 0,
                  consumeClick: Zk
                }), (0, Ek.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: kk.ids.map((kk => (0, Ek.jsx)(mG, {
                    id: kk,
                    host: ck(kk),
                    front: kk === Hk
                  }, kk)))
                }), (null === Mk || void 0 === Mk ? void 0 : Mk.front) === Hk && (0, Ek.jsx)(nk.c, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: Mk.content
                })]
              })
            }, Qk(kk))
          }))
        })
      })
    }
    const QG = 40,
      hG = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function cG(kk) {
      return [kk.left + kk.width / 2, kk.top + kk.height / 2]
    }

    function xG(kk) {
      const [mk, Gk] = cG(kk);
      return {
        left: mk - 70,
        top: Gk - 70,
        width: 140,
        height: 140
      }
    }

    function HG(kk, mk) {
      const {
        left: Gk,
        top: Qk,
        width: hk,
        height: ck
      } = kk;
      return mk ? {
        left: Gk,
        top: Qk + ck / 2,
        width: hk,
        height: ck / 2
      } : {
        left: Gk + hk / 2,
        top: Qk,
        width: hk / 2,
        height: ck
      }
    }

    function JG(kk, mk) {
      let {
        main: Gk,
        centre: Qk
      } = mk;
      if (Km(kk)) {
        const mk = .3 * Qk.width;
        return {
          left: "left" === kk ? Qk.left : Qk.left + Qk.width - mk,
          top: Gk.top,
          width: mk,
          height: Gk.height
        }
      }
      const hk = .3 * Qk.height;
      return {
        left: Qk.left,
        top: "top" === kk ? Qk.top : Qk.top + Qk.height - hk,
        width: Qk.width,
        height: hk
      }
    }

    function dG(kk, mk, Gk, Qk) {
      return Km(kk) ? Gk.codeWidth + Qk - mk.width < 280 : Gk.code.height + Qk - mk.height < 160
    }

    function ZG(kk, mk, Gk) {
      const [Qk, hk] = cG(mk), ck = kk.filter((kk => "worldView" !== kk));
      let xk = null,
        Hk = 1 / 0;
      for (const Jk of ck.length > 0 ? ck : kk) {
        const kk = Gk.groups[Jk];
        if (kk) {
          const [mk, Gk] = cG(kk), ck = Math.hypot(mk - Qk, Gk - hk);
          ck < Hk && (xk = Jk, Hk = ck)
        }
      }
      return xk
    }

    function jG(kk, mk, Gk, Qk) {
      const hk = zm(kk, mk),
        ck = Em.flatMap((kk => hk[kk].filter((kk => !kk.ids.includes(Gk))).map((kk => kk.active)))),
        xk = kk => hk[kk].filter((kk => kk.ids.some((kk => kk !== Gk)))).length + 1,
        Hk = bm(kk, Gk),
        Jk = 1 === hk[Hk].length && 1 === hk[Hk][0].ids.length && !!Qk.docks[Hk],
        dk = kk => Jk && Km(kk) === Km(Hk) ? Km(kk) ? Qk.docks[Hk].width : Qk.docks[Hk].height : 0,
        Zk = hk[Hk].some((kk => 1 === kk.ids.length && kk.ids[0] === Gk)),
        jk = kk => {
          const mk = Qk.docks[kk];
          if (!mk || kk === Hk && Zk) return !1;
          const ck = ((kk, mk) => {
            const ck = hk[kk].findIndex((kk => kk.ids.includes("worldView"))),
              xk = hk[kk][ck],
              Hk = null === xk || void 0 === xk ? void 0 : xk.ids.filter((kk => kk !== Gk));
            return Km(kk) && "worldView" !== Gk && "worldView" === (null === Hk || void 0 === Hk ? void 0 : Hk.join()) ? 1 === xk.ids.length && ck < hk[kk].length - 1 ? Qk.groups.worldView.height : Math.min(9 * mk.width / 16, mk.height / 2) : 0
          })(kk, mk);
          return ((Km(kk) ? mk.height : mk.width) - ck) / (xk(kk) - (ck > 0 ? 1 : 0)) < 160
        },
        Mk = [],
        nk = (ck, xk) => {
          var Hk;
          xk ? Mk.push({
            ...ck,
            place: {
              join: xk
            },
            preview: Qk.groups[xk],
            keepsCodeRoom: !0
          }) : (Hk = ck.place, Am(zm(Wm(kk, Gk, Hk), mk), hk) || Mk.push({
            ...ck,
            keepsCodeRoom: !1
          }))
        },
        [ek, Xk] = cG(Qk.main),
        [Uk, gk] = cG(Qk.code),
        lk = {
          left: [Qk.main.left + 10 + 20, Xk],
          right: [Qk.main.left + Qk.main.width - 10 - 20, Xk],
          top: [ek, Qk.main.top + 10 + 20],
          bottom: [ek, Qk.main.top + Qk.main.height - 10 - 20]
        };
      for (const pk of Em) {
        const kk = {
            dock: pk
          },
          mk = Qk.docks[pk],
          Gk = xk(pk) > 1 && mk ? HG(mk, Km(pk)) : JG(pk, Qk),
          Hk = (0 === hk[pk].length ? dG(pk, Gk, Qk, dk(pk)) : jk(pk)) ? ZG(ck, Gk, Qk) : null,
          [Jk, Zk] = hG[pk];
        nk({
          key: `edge-${pk}`,
          kind: "edge",
          arrow: pk,
          x: lk[pk][0],
          y: lk[pk][1],
          place: kk,
          preview: Gk
        }, Hk), nk({
          key: `compass-${pk}`,
          kind: "compass",
          arrow: pk,
          x: Uk + 44 * Jk,
          y: gk + 44 * Zk,
          place: kk,
          preview: Gk
        }, Hk)
      }
      for (const pk of ck) {
        const kk = Qk.groups[pk];
        if (kk) {
          const [mk, Gk] = cG(kk);
          Mk.push({
            key: `tab-${pk}`,
            kind: "tab",
            arrow: null,
            x: mk,
            y: Gk,
            place: {
              join: pk
            },
            preview: kk,
            keepsCodeRoom: !1
          })
        }
      }
      return Mk
    }

    function MG(kk, mk, Gk) {
      var Qk, hk;
      return null !== (Qk = null !== (hk = kk.find((kk => Math.abs(mk - kk.x) <= 20 && Math.abs(Gk - kk.y) <= 20))) && void 0 !== hk ? hk : kk.find((kk => "tab" === kk.kind && (kk => {
        let {
          left: Qk,
          top: hk,
          width: ck,
          height: xk
        } = kk;
        return mk >= Qk && mk <= Qk + ck && Gk >= hk && Gk <= hk + xk
      })(kk.preview)))) && void 0 !== Qk ? Qk : null
    }
    const nG = {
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

    function eG(kk) {
      let {
        drag: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), {
        main: Qk,
        guides: hk,
        target: ck
      } = mk, xk = kk => ({
        left: kk.left - Qk.left,
        top: kk.top - Qk.top,
        width: kk.width,
        height: kk.height
      }), Hk = hk.some((kk => "compass" === kk.kind)), Jk = mk.x - Qk.left > Qk.width - 200;
      return (0, Ek.jsxs)("div", {
        className: "PanelDockGuides",
        children: [ck && (0, Ek.jsx)("div", {
          className: "PanelDockPreview",
          style: xk(ck.preview)
        }), Hk && (0, Ek.jsx)(nk.c, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: xk(xG(mk.code))
        }), hk.map((kk => {
          const mk = kk.arrow && nG[kk.arrow];
          return (0, Ek.jsxs)("div", {
            className: Ck()("PanelDockGuide", `PanelDockGuide-${kk.kind}`, {
              Targeted: kk === ck
            }),
            style: xk({
              left: kk.x - 20,
              top: kk.y - 20,
              width: QG,
              height: QG
            }),
            children: [mk && (0, Ek.jsx)(uk.c, {
              name: mk.name,
              flip: mk.flip
            }), !mk && (0, Ek.jsx)(uk.c, {
              name: "layer-group"
            })]
          }, kk.key)
        })), (0, Ek.jsxs)(nk.c, {
          level: 2,
          className: Ck()("PanelDockDragLabel", {
            Left: Jk
          }),
          style: {
            left: mk.x - Qk.left,
            top: mk.y - Qk.top
          },
          children: [Gk(am[mk.id]), ck && "join" in ck.place && (0, Ek.jsx)("div", {
            className: "PanelDockDragNote",
            children: Gk(ck.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Gk(am[ck.place.join])
            })
          })]
        })]
      })
    }
    var XG = Gk(60),
      UG = Gk(2113),
      gG = Gk(2300);

    function lG(kk, mk) {
      (0, Qk.useEffect)((() => {
        if (!kk) return;
        const Gk = kk => {
          if ("Escape" === kk.key) {
            if (!(0, UG.t)(mk)) return;
            kk.stopPropagation(), kk.preventDefault(), mk()
          } else Gk = kk.code, Object.entries(lk.A).some((kk => {
            let [mk, Qk] = kk;
            const hk = XG.f[mk];
            return hk.includes("ui") && !hk.includes("core") && Qk.includes(Gk)
          })) && !(0, gG.isTextEntry)(kk.target) && kk.preventDefault();
          var Gk
        };
        window.addEventListener("keydown", Gk, !0);
        const Qk = (0, UG.o)(mk);
        return () => {
          window.removeEventListener("keydown", Gk, !0), Qk()
        }
      }), [kk, mk])
    }

    function pG(kk) {
      const {
        left: mk,
        top: Gk,
        width: Qk,
        height: hk
      } = kk.getBoundingClientRect();
      return {
        left: mk,
        top: Gk,
        width: Qk,
        height: hk
      }
    }

    function qG(kk) {
      var mk, Gk;
      const Qk = pG(kk.querySelector(".CodeEditorCentreRow")),
        hk = {
          main: pG(kk),
          centre: pG(kk.querySelector(".CodeEditorCentre")),
          code: Qk,
          codeWidth: Qk.width - (null !== (mk = null === (Gk = kk.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().width) && void 0 !== mk ? mk : 0),
          docks: {},
          groups: {}
        };
      for (const ck of kk.querySelectorAll("[data-dock]")) hk.docks[ck.dataset.dock] = pG(ck);
      for (const ck of kk.querySelectorAll("[data-group-front]")) hk.groups[ck.dataset.groupFront] = pG(ck);
      return hk
    }

    function CG(kk, mk, Gk) {
      const [hk, ck] = (0, Qk.useState)(null), xk = (0, Qk.useRef)({
        layout: kk,
        shown: mk,
        onDrop: Gk
      });
      xk.current = {
        layout: kk,
        shown: mk,
        onDrop: Gk
      };
      const Hk = (0, Qk.useRef)(null),
        Jk = (0, Qk.useRef)(!1);
      lG(null !== hk, (0, Qk.useCallback)((() => {
        var kk;
        null === (kk = Hk.current) || void 0 === kk || kk.call(Hk)
      }), []));
      const dk = (0, Qk.useCallback)(((kk, mk) => {
        if (0 !== mk.button || Hk.current) return;
        mk.preventDefault();
        const Gk = mk.currentTarget,
          Qk = Gk.closest(".CodeEditorMainArea"),
          {
            pointerId: hk,
            clientX: dk,
            clientY: Zk
          } = mk;
        let jk = null;
        Jk.current = !1;
        const Mk = mk => {
            if (mk.pointerId === hk) {
              if (!jk) {
                if (Math.hypot(mk.clientX - dk, mk.clientY - Zk) < 6) return;
                const {
                  layout: Gk,
                  shown: hk
                } = xk.current, ck = qG(Qk);
                jk = {
                  id: kk,
                  x: 0,
                  y: 0,
                  main: ck.main,
                  code: ck.code,
                  guides: jG(Gk, hk, kk, ck),
                  target: null
                }, Jk.current = !0
              }
              mk.preventDefault(), jk = {
                ...jk,
                x: mk.clientX,
                y: mk.clientY,
                target: MG(jk.guides, mk.clientX, mk.clientY)
              }, ck(jk)
            }
          },
          nk = mk => {
            if (mk.pointerId !== hk) return;
            const Gk = jk && MG(jk.guides, mk.clientX, mk.clientY);
            Uk(), Xk(), Gk && xk.current.onDrop(kk, Gk.place, Gk.keepsCodeRoom)
          },
          ek = kk => {
            kk.pointerId === hk && gk()
          },
          Xk = () => {
            setTimeout((() => {
              Jk.current = !1
            }))
          },
          Uk = () => {
            Hk.current = null, window.removeEventListener("pointermove", Mk), window.removeEventListener("pointerup", nk), window.removeEventListener("lostpointercapture", ek), Gk.isConnected && Gk.hasPointerCapture(hk) && Gk.releasePointerCapture(hk), ck(null)
          },
          gk = () => {
            Uk(), Jk.current && window.addEventListener("pointerup", Xk, {
              once: !0
            })
          };
        Hk.current = gk, Gk.setPointerCapture(hk), window.addEventListener("pointermove", Mk), window.addEventListener("pointerup", nk), window.addEventListener("lostpointercapture", ek)
      }), []);
      return {
        drag: hk,
        press: dk,
        consumeClick: (0, Qk.useCallback)((() => Jk.current), [])
      }
    }

    function oG() {
      const kk = (0, Sm.i)(um.e),
        [mk, Gk] = (0, im.y)(ym),
        Qk = kk ? Om : mk,
        hk = Am(Qk, Om) ? null : () => {
          Gk(Om)
        };
      return {
        narrow: kk,
        layout: Qk,
        setLayout: Gk,
        reset: hk
      }
    }

    function RG(kk) {
      const {
        layout: mk
      } = oG();
      return function(kk, mk) {
        const Gk = zm(kk, mk);
        return Em.flatMap((kk => Gk[kk].map((kk => kk.active))))
      }(mk, kk)
    }

    function PG(kk) {
      let {
        panels: mk,
        worldExpanded: Gk,
        children: hk
      } = kk;
      const {
        t: ck
      } = (0, Rk.F)(), {
        narrow: xk,
        layout: Hk,
        setLayout: Jk
      } = oG(), dk = !xk && !Gk, Zk = Dm.filter((kk => !1 !== mk[kk])), jk = kk => mk[kk], [Mk] = (0, Qk.useState)((() => new Map)), nk = (0, Qk.useRef)(Hk), ek = (0, Qk.useRef)(null);
      Am(nk.current, Hk) || (ek.current ??= function(kk) {
        const mk = [],
          Gk = document.activeElement;
        let Qk = null;
        for (const hk of kk) {
          for (const kk of hk.querySelectorAll("*")) 0 === kk.scrollTop && 0 === kk.scrollLeft || mk.push([kk, kk.scrollTop, kk.scrollLeft]);
          Gk instanceof HTMLElement && hk.contains(Gk) && (Qk = () => Gk)
        }
        return () => {
          var kk, Gk;
          for (const [Qk, hk, ck] of mk) Qk.scrollTop = hk, Qk.scrollLeft = ck;
          null === (kk = Qk) || void 0 === kk || null === (Gk = kk()) || void 0 === Gk || Gk.focus({
            preventScroll: !0
          })
        }
      }(Mk.values())), (0, Qk.useLayoutEffect)((() => {
        var kk;
        nk.current = Hk, null === (kk = ek.current) || void 0 === kk || kk.call(ek), ek.current = null
      }), [Hk]);
      const [Xk, Uk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        if (!Xk) return;
        const kk = setTimeout((() => {
          Uk(null)
        }), 5e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Xk]);
      const gk = (0, Qk.useCallback)(((kk, mk) => {
          Uk({
            front: kk,
            content: ck("codeEditorPanels:joinedForCode", {
              panel: ck(am[kk]),
              group: ck(am[mk])
            })
          })
        }), [ck]),
        lk = (0, Qk.useCallback)(((kk, mk, Gk) => {
          Jk(Wm(ym.get(), kk, mk)), Gk && "join" in mk && gk(kk, mk.join)
        }), [Jk, gk]),
        {
          drag: pk,
          press: qk,
          consumeClick: Pk
        } = CG(Hk, Zk, lk),
        Lk = (0, Qk.useRef)(null);
      Lk.current = (kk, mk) => {
        const Gk = mk.target;
        dk && Gk.closest("[data-panel-drag]") && !Gk.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && qk(kk, mk)
      };
      const ik = kk => {
          let mk = Mk.get(kk);
          return mk || (mk = document.createElement("div"), mk.className = "CodeEditorPanelHost", mk.addEventListener("pointerdown", (mk => {
            Lk.current(kk, mk)
          })), Mk.set(kk, mk)), mk
        },
        Ik = (kk, mk) => {
          const Gk = function(kk, mk, Gk, Qk) {
            const hk = bm(kk, Gk),
              ck = zm(kk, mk)[hk],
              xk = Qk.groups[Gk];
            if (!ck.some((kk => 1 === kk.ids.length && kk.ids[0] === Gk)) || !xk) return null;
            const Hk = Km(hk);
            return (ck.length > 1 ? (Hk ? xk.height : xk.width) < 160 : Hk ? Qk.codeWidth < 280 : Qk.code.height < 160) ? ZG(Object.keys(Qk.groups).filter((kk => kk !== Gk)), xk, Qk) : null
          }(mk, Zk, kk, qG(ik(kk).closest(".CodeEditorMainArea")));
          return Gk ? (gk(kk, Gk), Wm(mk, kk, {
            join: Gk
          })) : mk
        },
        Tk = (0, Qk.useRef)(null),
        vk = Zk.join();
      (0, Qk.useLayoutEffect)((() => {
        const kk = Tk.current;
        Tk.current = Zk;
        const mk = Zk.filter((mk => kk && !kk.includes(mk)));
        if (xk || 0 === mk.length) return;
        const Gk = ym.get(),
          Qk = mk.reduce(Vm, Gk),
          hk = 1 === mk.length ? Ik(mk[0], Qk) : Qk;
        Am(hk, Gk) || Jk(hk)
      }), [vk, xk]);
      const Sk = Object.fromEntries(Zk.map((kk => [kk, jk(kk).close]))),
        uk = zm(Hk, Zk),
        Dk = kk => tm(Hk, kk.ids[0]).ids[0],
        ak = function(kk) {
          const mk = mk => kk[mk].flatMap((kk => kk.ids)),
            Gk = kk => {
              const Gk = mk(kk);
              return Gk.length > 0 ? rm.find((kk => {
                let [mk] = kk;
                return Gk.includes(mk)
              }))[1] : "0px"
            },
            Qk = mk("left").some((kk => "chat" !== kk));
          return {
            left: Gk("left"),
            right: Qk ? `min(${Gk("right")}, calc(70% - ${Gk("left")}))` : Gk("right"),
            top: kG(mk("top")),
            bottom: kG(mk("bottom"))
          }
        }(uk),
        wk = kk => uk[kk].length > 0 && (0, Ek.jsx)(GG, {
          dock: kk,
          groups: uk[kk],
          groupKey: Dk,
          size: ak[kk],
          hostFor: ik,
          closers: Sk,
          worldExpanded: Gk,
          movable: dk,
          onPress: qk,
          consumeClick: Pk,
          activate: Fm,
          hint: Xk
        });
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [wk("left"), (0, Ek.jsxs)("div", {
          className: Ck()("CodeEditorCentre", {
            HoldsWorld: [...uk.top, ...uk.bottom].some((kk => kk.ids.includes("worldView")))
          }),
          children: [wk("top"), (0, Ek.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: hk
          }), wk("bottom")]
        }), wk("right"), pk && (0, Ek.jsx)(eG, {
          drag: pk
        }), Zk.map((kk => (0, Tm.createPortal)(jk(kk).content, ik(kk), kk)))]
      })
    }

    function LG(kk) {
      let {
        label: mk,
        hint: Gk
      } = kk;
      return (0, Ek.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, Ek.jsx)("span", {
          children: mk
        }), (0, Ek.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Gk
        })]
      })
    }

    function iG(kk) {
      let {
        label: mk,
        hint: Gk,
        checked: Qk,
        onChange: hk
      } = kk;
      return (0, Ek.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, Ek.jsx)(LG, {
          label: mk,
          hint: Gk
        }), (0, Ek.jsx)(Rm.d, {
          checked: Qk,
          onChange: kk => {
            hk(kk.target.checked)
          }
        })]
      })
    }

    function IG(kk) {
      let {
        setting: mk,
        label: Gk,
        hint: Qk
      } = kk;
      const [hk, ck] = (0, im.y)(mk);
      return (0, Ek.jsx)(iG, {
        label: Gk,
        hint: Qk,
        checked: hk,
        onChange: ck
      })
    }

    function TG() {
      const {
        t: kk
      } = (0, Rk.F)(), mk = (0, om.b)(), Gk = (0, om.e)();
      return mk ? (0, Ek.jsx)(Ek.Fragment, {
        children: ["logs", "errors"].map((Qk => {
          var hk;
          const ck = qm.n[Qk],
            xk = mk.state.rules.find((kk => kk.key === ck));
          return xk ? (0, Ek.jsx)(iG, {
            label: kk("logs" === Qk ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: kk("codeEditorConsole:inChatHint"),
            checked: null !== (hk = Gk.get(ck)) && void 0 !== hk ? hk : !0 === xk.value,
            onChange: kk => {
              Gk.hold(ck, kk, mk.send({
                type: "setRule",
                key: ck,
                value: kk
              }, `rule:${ck}`))
            }
          }, ck) : null
        }))
      }) : null
    }

    function vG() {
      const {
        t: kk
      } = (0, Rk.F)(), {
        reset: mk
      } = oG();
      return mk ? (0, Ek.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, Ek.jsx)(LG, {
          label: kk("codeEditorPanels:panelLayout"),
          hint: kk("codeEditorPanels:panelLayoutHint")
        }), (0, Ek.jsx)(Uk.f, {
          className: "CodeEditorButton",
          onClick: mk,
          children: kk("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function SG(kk) {
      let {
        engine: mk,
        onSetEngine: Gk,
        aiHints: Qk,
        isWorldCode: hk,
        variation: ck
      } = kk;
      const {
        t: xk
      } = (0, Rk.F)(), [Hk] = (0, im.y)(im.k), {
        answer: Jk,
        hasPlayer: dk
      } = (0, Lm.i)(Pm.f);
      return (0, Ek.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, Ek.jsx)(mm.d, {
          children: xk("codeEditor:moreOptions")
        }), mk && (0, Ek.jsx)(iG, {
          label: xk("codeEditorEngine:toggle"),
          hint: xk("codeEditorEngine:toggleHint"),
          checked: "ses" === mk,
          onChange: kk => {
            Gk(kk ? "ses" : "quickjs")
          }
        }), Qk && (0, Ek.jsx)(iG, {
          label: xk("codeEditorAiHints:toggle"),
          hint: xk("codeEditorAiHints:toggleHint"),
          checked: Qk.shown,
          onChange: Qk.setShown
        }), Qk && dk && (0, Ek.jsx)(iG, {
          label: xk("aiHelperSafetyCheck:toggle"),
          hint: xk("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Jk,
          onChange: Im.f
        }), Qk && im.k.canChange && (0, Ek.jsx)(iG, {
          label: xk("codeEditorAiKeySafetyCheck:toggle"),
          hint: xk("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: Hk,
          onChange: Im.d
        }), (0, Ek.jsx)(IG, {
          setting: im.p,
          label: xk("codeEditorConsole:errorNotes"),
          hint: xk("codeEditorConsole:errorNotesHint")
        }), (0, Ek.jsx)(IG, {
          setting: im.v,
          label: xk("codeEditorConsole:logNotes"),
          hint: xk("codeEditorConsole:logNotesHint")
        }), hk && (0, Ek.jsx)(IG, {
          setting: im.w,
          label: xk("codeEditorWhatRan:toggle"),
          hint: xk("codeEditorWhatRan:toggleHint")
        }), (0, Ek.jsx)(TG, {}), (0, Ek.jsx)(vG, {}), ck && (0, Ek.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, Ek.jsx)(Cm.g, {
            label: "codeEditor:variationLabel",
            children: (0, Ek.jsx)(Mm.d, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: ck.name,
              onValueChange: ck.setName,
              onEnter: ck.reload
            })
          }), (0, Ek.jsx)(Uk.B, {
            className: "CodeEditorButton",
            onClick: ck.reload,
            children: xk("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var uG = Gk(1770),
      DG = Gk(38892),
      aG = Gk(38899);

    function wG(kk) {
      let {
        close: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), Qk = [{
        name: Gk("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Gk("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Gk("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, Ek.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, Ek.jsx)(mm.d, {
          children: Gk("codeEditor:tutorialsTitle")
        }), (0, Ek.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: Qk.map((kk => (0, Ek.jsx)(Uk.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              mk(), (0, aG.G)(kk.tutorial)
            },
            children: kk.name
          }, kk.tutorial)))
        })]
      })
    }
    var EG = Gk(39);

    function YG() {
      const {
        t: kk
      } = (0, Rk.F)();
      return (0, Ek.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, Ek.jsx)("p", {
          children: kk("winterGameJam:enter")
        }), (0, Ek.jsx)("p", {
          children: kk("winterGameJam:prize")
        })]
      })
    }
    const OG = "winterGameJamPopupShown",
      KG = ["welcome", "docsOverview", "aiHelperOverview"];

    function bG(kk) {
      let {
        onExport: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), hk = (0, Qk.useRef)(null), ck = (0, Qk.useRef)(mk);
      ck.current = mk;
      const xk = () => {
        EG.j.setItem(OG, !0), hk.current = function(kk) {
          let {
            onPublish: mk
          } = kk;
          return ak.NotificationProvider.showCustomPopup({
            body: kk => (0, Ek.jsx)(Dk.k, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, Ek.jsx)(YG, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  kk(), mk()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: Wk.d
          })
        }({
          onPublish: () => {
            ck.current("Holiday")
          }
        })
      };
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          !0 === EG.j.getItem(OG) || KG.some((kk => null !== (0, aG.o)(kk))) || ak.NotificationProvider.hasPopup() || xk()
        };
        let mk = setTimeout(kk, 0);
        const Gk = () => {
            clearTimeout(mk), mk = setTimeout(kk, 0)
          },
          Qk = (0, aG.K)(Gk),
          ck = ak.NotificationProvider.subscribePopupChanges(Gk);
        return () => {
          var kk;
          clearTimeout(mk), Qk(), ck(), null === (kk = hk.current) || void 0 === kk || kk.tearDownNotification()
        }
      }), []), (0, Ek.jsxs)(Uk.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Gk("winterGameJam:button"),
        onClick: xk,
        children: [(0, Ek.jsx)(uk.c, {
          name: "snowflake"
        }), (0, Ek.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Gk("winterGameJam:button")
        })]
      })
    }
    var tG = Gk(780),
      BG = Gk(2548),
      NG = Gk(42146),
      WG = Gk(5647);
    const VG = (0, Qk.forwardRef)((function(kk, mk) {
      let {
        value: Gk,
        onChange: Qk,
        onSubmit: hk,
        placeholder: ck,
        maxLength: xk,
        rows: Hk = 2,
        allowNewLines: Jk = !1,
        onKeyDown: dk,
        before: Zk
      } = kk;
      const {
        t: jk
      } = (0, Rk.F)(), Mk = "" !== Gk.trim(), nk = () => {
        Mk && hk()
      };
      return (0, Ek.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Zk, (0, Ek.jsx)("textarea", {
          ref: mk,
          className: "PanelPromptInput",
          value: Gk,
          maxLength: xk,
          rows: Hk,
          placeholder: ck,
          spellCheck: !1,
          autoComplete: "off",
          onChange: kk => {
            Qk(Jk ? kk.target.value : kk.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: kk => {
            kk.nativeEvent.isComposing || 229 === kk.nativeEvent.keyCode ? kk.stopPropagation() : "Escape" !== kk.key && (kk.stopPropagation(), null === dk || void 0 === dk || dk(kk), kk.defaultPrevented || "Enter" !== kk.key || Jk && kk.shiftKey || (kk.preventDefault(), nk()))
          }
        }), (0, Ek.jsx)(Uk.d, {
          className: "PanelPromptSend",
          disabled: !Mk,
          onClick: nk,
          ariaLabel: jk("codeEditorPanels:send"),
          children: (0, Ek.jsx)(uk.c, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function zG(kk) {
      let {
        inputRef: mk
      } = kk;
      const {
        t: Gk
      } = (0, Rk.F)(), {
        messages: hk,
        reportedPlayers: ck,
        channel: xk
      } = (0, WG.p)(), [Hk, Jk] = (0, Qk.useState)(""), dk = (0, Qk.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, Ek.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, Ek.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, Ek.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Gk("codeEditorChat:title")
          })
        }), 0 === hk.length ? (0, Ek.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Gk("codeEditorChat:empty")
        }) : (0, Ek.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, Ek.jsx)(NG.d, {
            messages: hk,
            reportedPlayers: ck
          })
        }), (0, Ek.jsx)(VG, {
          ref: mk,
          value: Hk,
          onChange: Jk,
          onSubmit: () => {
            (0, WG.l)(Hk), Jk(""), dk.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: Sk.Bc,
          rows: 1,
          placeholder: xk ? Gk("touchOnly" === (0, tG.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: xk.channelName
          }) : Gk("codeEditorChat:placeholder"),
          before: xk && (0, Ek.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: xk.elementBgColor
            },
            onClick: () => {
              WG.d.selectNextChannel(), mk.current.focus()
            },
            children: (0, Ek.jsx)(BG.d, {
              text: xk.elementContent
            })
          }),
          onKeyDown: kk => {
            const mk = Hk === dk.current.text;
            if ("ArrowUp" !== kk.key && "ArrowDown" !== kk.key || !mk && "" !== Hk) "Tab" === kk.key && !kk.shiftKey && xk && (kk.preventDefault(), WG.d.selectNextChannel());
            else {
              kk.preventDefault();
              const Gk = mk ? dk.current.stepsBack : 0;
              dk.current = (0, WG.i)(Gk + ("ArrowUp" === kk.key ? 1 : -1)), Jk(dk.current.text)
            }
          }
        })]
      })
    }
    var AG = Gk(19),
      yG = Gk(2556),
      FG = Gk(1553);
    class fG {
      constructor(kk, mk, Gk) {
        this.measure = kk, this.apply = mk, this.now = Gk, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var kk, mk;
        return null !== (kk = null === (mk = this.last) || void 0 === mk ? void 0 : mk.rect) && void 0 !== kk ? kk : null
      }
      sync() {
        const kk = function(kk) {
          const mk = Math.round(kk.left),
            Gk = Math.round(kk.top);
          return {
            left: mk,
            top: Gk,
            width: Math.round(kk.right) - mk,
            height: Math.round(kk.bottom) - Gk
          }
        }(this.measure());
        if (kk.width <= 0 || kk.height <= 0) return;
        const mk = this.now(),
          Gk = this.last;
        let Qk = {
          width: kk.width,
          height: kk.height
        };
        null === Gk || kk.width === Gk.rect.width && kk.height === Gk.rect.height || (this.resizing = mk - this.resizedAt < 100, this.resizedAt = mk);
        const hk = null !== Gk && this.resizing && mk - this.resizedAt < 100 && (kk.width !== Gk.bufferSize.width || kk.height !== Gk.bufferSize.height);
        hk && (this.stretchedAt ??= mk), hk && mk - this.stretchedAt < 250 ? Qk = Gk.bufferSize : this.stretchedAt = null;
        const ck = {
          rect: kk,
          bufferSize: Qk
        };
        var xk, Hk;
        null !== Gk && (Hk = ck, (xk = Gk).rect.left === Hk.rect.left && xk.rect.top === Hk.rect.top && xk.rect.width === Hk.rect.width && xk.rect.height === Hk.rect.height && xk.bufferSize.width === Hk.bufferSize.width && xk.bufferSize.height === Hk.bufferSize.height) || (this.last = ck, this.apply(ck))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function rG(kk) {
      const {
        style: mk
      } = document.documentElement;
      for (const [Gk, Qk] of [
          ["--worldViewLeft", null === kk || void 0 === kk ? void 0 : kk.left],
          ["--worldViewTop", null === kk || void 0 === kk ? void 0 : kk.top],
          ["--worldViewWidth", null === kk || void 0 === kk ? void 0 : kk.width],
          ["--worldViewHeight", null === kk || void 0 === kk ? void 0 : kk.height]
        ]) void 0 === Qk ? mk.removeProperty(Gk) : mk.setProperty(Gk, `${Qk}px`)
    }
    var sG = Gk(1542);

    function kQ(kk) {
      return (0, sG.v)().some((mk => mk !== kk))
    }

    function mQ(kk, mk) {
      return kk.map((kk => mk ? String(kk) : kk.toFixed(1))).join(", ")
    }

    function GQ(kk) {
      let {
        freeCamera: mk,
        picking: Gk,
        hovered: hk
      } = kk;
      const {
        t: ck
      } = (0, Rk.F)(), xk = (0, Qk.useRef)(null), Jk = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => {
        const kk = (kk, mk) => {
            kk.textContent !== mk && (kk.textContent = mk)
          },
          Gk = () => {
            const Gk = mk ? Hk.gameBridge.lookup("freeCameraPos", null) : null;
            kk(xk.current, mQ(null !== Gk && void 0 !== Gk ? Gk : Hk.gameBridge.lookup("localPos", null), !1));
            const Qk = Hk.gameBridge.lookup("targetedBlockPos", null);
            kk(Jk.current, Qk ? mQ(Qk, !0) : "-")
          };
        return Gk(), (0, FG.U)(Gk)
      }), [mk]), (0, Ek.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, Ek.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: ck(mk ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, Ek.jsx)("span", {
          ref: xk
        }), (0, Ek.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: ck("codeEditorWorld:lookingAt")
        }), (0, Ek.jsx)("span", {
          ref: Jk,
          hidden: Gk
        }), Gk && (0, Ek.jsxs)(Ek.Fragment, {
          children: [(0, Ek.jsx)("span", {
            children: hk ? mQ(hk.pos, !0) : "-"
          }), hk && (0, Ek.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: hk.name
          })]
        })]
      })
    }
    var QQ = Gk(42598),
      hQ = Gk(1931);

    function cQ(kk) {
      const mk = kk.currentTarget.getBoundingClientRect();
      return {
        x: (kk.clientX - mk.left) / mk.width,
        y: (kk.clientY - mk.top) / mk.height
      }
    }

    function xQ(kk) {
      const [mk, Gk] = (0, Qk.useState)(!1), [hk, ck] = (0, Qk.useState)(null), xk = (0, Qk.useRef)(null);
      (0, Qk.useEffect)((() => {
        if (!mk) return;
        let kk = null,
          Gk = null,
          Qk = 1 / 0;
        const hk = (0, FG.S)((mk => {
          Qk += mk;
          const hk = xk.current;
          if (hk === Gk && Qk < 100) return;
          Gk = hk, Qk = 0;
          const Jk = hk && Hk.gameBridge.lookup("blockAtViewPoint", hk);
          var dk, Zk;
          (dk = Jk) === (Zk = kk) || null !== dk && null !== Zk && dk.name === Zk.name && (0, QQ.h)(dk.pos, Zk.pos) && (0, QQ.h)(dk.normal, Zk.normal) || (kk = Jk, ck(Jk), Hk.gameBridge.send("setBlockHighlight", Jk))
        }));
        return () => {
          hk(), null !== kk && Hk.gameBridge.send("setBlockHighlight", null), ck(null)
        }
      }), [mk]);
      const Jk = (0, Qk.useCallback)((() => {
        Gk(!1)
      }), []);
      lG(mk, Jk);
      const dk = Qk => {
          if (!mk) return;
          const hk = Hk.gameBridge.lookup("blockAtViewPoint", cQ(Qk));
          null !== hk && (Gk(!1), kk(hk.pos))
        },
        Zk = mk ? (0, hQ.f)(dk, "pointerup") : null,
        jk = {
          onPointerDown: kk => {
            null === Zk || void 0 === Zk || Zk.onPointerDown(kk)
          },
          onPointerMove: kk => {
            xk.current = cQ(kk)
          },
          onPointerLeave: () => {
            xk.current = null
          },
          onPointerUp: null === Zk || void 0 === Zk ? void 0 : Zk.onPointerUp,
          onClick: kk => {
            "pointerType" in kk.nativeEvent && "touch" === kk.nativeEvent.pointerType || dk(kk)
          }
        };
      return {
        picking: mk,
        setPicking: Gk,
        hovered: hk,
        slotHandlers: jk
      }
    }

    function HQ(kk) {
      Hk.gameBridge.send("setFreeCameraMovesFly", kk)
    }

    function JQ(kk) {
      let {
        shown: mk,
        inView: Gk,
        setShown: xk,
        canInsertCode: Hk,
        unlock: Jk
      } = kk;
      const {
        t: dk
      } = (0, Rk.F)(), {
        isTouchScreen: jk
      } = (0, AG.o)(["isTouchScreen"]), Mk = (0, Qk.useRef)(null), nk = (0, Qk.useCallback)((() => {
        var kk;
        null === (kk = Mk.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === kk || kk.focus()
      }), []), {
        control: ek,
        take: gk,
        release: lk,
        blocked: pk
      } = function(kk, mk) {
        const [Gk, hk] = (0, Qk.useState)("none"), xk = (0, Qk.useRef)("none"), [Hk, Jk] = (0, Qk.useState)(!1), dk = kk => {
          xk.current = kk, hk(kk)
        }, Zk = (0, Qk.useCallback)((() => {
          const Gk = xk.current;
          "none" !== Gk && (dk("none"), (0, sG.C)(mk.request), "mouse" === Gk && kk())
        }), [kk, mk]), jk = (0, Qk.useCallback)((kk => {
          kQ(mk.request) ? Jk(!0) : (dk("mouse" === kk && "touchOnly" !== (0, tG.b)() ? "mouse" : "touch"), (0, sG.y)(mk.request))
        }), [mk]);
        return (0, ck.h)("pointerLockUpdate", (kk => {
          kk && "touch" === xk.current && "touchOnly" !== (0, tG.b)() ? dk("mouse") : kk || "mouse" !== xk.current || Zk()
        })), (0, Qk.useEffect)((() => {
          if (!Hk) return;
          const kk = () => {
            kQ(mk.request) || Jk(!1)
          };
          return kk(), (0, sG.s)(kk)
        }), [Hk, mk]), lG("none" !== Gk, Zk), (0, Qk.useEffect)((() => {
          if ("none" === Gk) return;
          const kk = kk => {
            (0, gG.isTextEntry)(kk.target) && Zk()
          };
          return document.addEventListener("focusin", kk), () => {
            document.removeEventListener("focusin", kk)
          }
        }), [Gk, Zk]), (0, Qk.useEffect)((() => (document.addEventListener("pointerlockerror", Zk), () => {
          document.removeEventListener("pointerlockerror", Zk)
        })), [Zk]), (0, Qk.useEffect)((() => () => {
          "none" !== xk.current && mk.wanted() && (0, sG.C)(mk.request)
        }), [mk]), {
          control: Gk,
          take: jk,
          release: Zk,
          blocked: Hk
        }
      }(nk, Jk), qk = (0, Sm.i)(um.e);
      (0, Qk.useEffect)((() => {
        "touch" !== ek || "shown" !== mk || qk ? "none" === ek && "expanded" === mk && xk("shown") : xk("expanded")
      }), [ek, qk]),
      function(kk, mk, Gk) {
        const hk = (0, Qk.useRef)(mk);
        hk.current = mk;
        const ck = (0, Qk.useRef)(null);
        (0, Qk.useLayoutEffect)((() => {
          if (!Gk) return;
          const mk = new fG((() => kk.current.getBoundingClientRect()), (kk => {
            var mk;
            "none" !== hk.current && rG(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.rect) && void 0 !== mk ? mk : null), (0, FG.Z)().setGameView(kk)
          }), (() => performance.now()));
          ck.current = mk, mk.sync();
          const Qk = (0, FG.Q)((() => {
            mk.sync()
          }));
          return () => {
            Qk(), AG.b.set({
              worldPanelHud: null
            }), mk.stop(), ck.current = null
          }
        }), [kk, Gk]), (0, Qk.useLayoutEffect)((() => {
          const kk = ck.current;
          kk && (kk.sync(), rG("none" === mk ? null : kk.rect), AG.b.set({
            worldPanelHud: mk
          }))
        }), [mk, Gk])
      }(Mk, "touch" === ek ? "touchControls" : "none", Gk), (0, Qk.useEffect)((() => {
        Gk || lk()
      }), [Gk, lk]);
      const {
        picking: Pk,
        setPicking: Lk,
        hovered: ik,
        slotHandlers: {
          onPointerDown: Ik,
          ...Tk
        }
      } = xQ((kk => {
        hk.l.Ij("CodeEditorInsertText", {
          text: `[${kk.join(", ")}]`,
          focus: !jk
        }), (0, um.e)() && xk("hidden")
      })), vk = function() {
        const {
          allowed: kk,
          movesFly: mk
        } = (0, Zk.l)("freeCamera"), Gk = (0, Qk.useRef)(mk), hk = (0, Qk.useRef)(mk);
        return hk.current !== mk && (hk.current = mk, Gk.current = mk), (0, Qk.useEffect)((() => () => {
          Gk.current && HQ(!1)
        }), []), {
          allowed: kk,
          on: mk,
          toggle: () => {
            Gk.current = !mk, HQ(!mk)
          }
        }
      }(), Sk = (0, Xk.n)("hideCoordinates"), Dk = (0, Zk.l)("localPlayerAlive"), ak = !Dk || pk;
      (0, Qk.useEffect)((() => {
        Dk || lk()
      }), [Dk, lk]), (0, Qk.useEffect)((() => {
        !ak && Hk && Gk || Lk(!1)
      }), [ak, Hk, Gk, Lk]);
      const wk = vk.on ? Uk.k : Uk.d,
        Yk = Pk ? Uk.k : Uk.d;
      return (0, Ek.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, Ek.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, Ek.jsx)("span", {
            className: "WorldPanelTitle",
            children: dk("codeEditorWorld:title")
          }), "touch" === ek && !qk && (0, Ek.jsx)(Uk.d, {
            className: "WorldPanelButton",
            onClick: lk,
            children: dk("codeEditorWorld:backToCode")
          }), !ak && vk.allowed && !jk && (0, Ek.jsx)(uG.h, {
            tooltipInner: dk("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, Ek.jsx)(wk, {
              className: "WorldPanelButton",
              ariaPressed: vk.on,
              ariaLabel: dk("codeEditorWorld:freeCamera"),
              onClick: vk.toggle,
              children: (0, Ek.jsx)(uk.c, {
                name: "video"
              })
            })
          }), !ak && Hk && (0, Ek.jsx)(uG.h, {
            tooltipInner: dk("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, Ek.jsxs)(Yk, {
              className: "WorldPanelButton",
              ariaPressed: Pk,
              onClick: () => {
                lk(), Lk(!Pk)
              },
              children: [(0, Ek.jsx)(uk.c, {
                name: "crosshairs"
              }), dk("codeEditorWorld:pick")]
            })
          })]
        }), !Sk && (0, Ek.jsx)(GQ, {
          freeCamera: vk.on,
          picking: Pk,
          hovered: ik
        }), (0, Ek.jsxs)("div", {
          ref: Mk,
          className: Ck()("WorldPanelSlot", {
            TouchControl: "touch" === ek,
            Picking: Pk
          }),
          onPointerDown: kk => {
            0 !== kk.button || ak || Pk || gk(kk.pointerType), Ik(kk)
          },
          ...Tk,
          children: [!ak && !Pk && (0, Ek.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !ak && "touch" !== ek && (0, Ek.jsxs)("div", {
            className: "WorldPanelHint",
            children: [Pk && dk(jk ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !Pk && "none" === ek && !vk.on && dk(jk ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !Pk && "none" === ek && vk.on && dk("codeEditorWorld:clickToFly"), "mouse" === ek && (0, Ek.jsxs)(Ek.Fragment, {
              children: [(0, Ek.jsx)(yG.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), dk("codeEditorWorld:backToCode")]
            })]
          }), ak && (0, Ek.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, Ek.jsx)("span", {
              children: dk(Dk ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, Ek.jsx)(Uk.d, {
              onClick: UG.h,
              children: dk("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var dQ = Gk(5066),
      ZQ = Gk(4786),
      jQ = Gk(42605),
      MQ = Gk(42611);

    function nQ(kk) {
      return "notStarted" === kk.verdict || "failed" === kk.verdict || "notRun" === kk.verdict
    }

    function eQ(kk, mk) {
      return "pending" === mk.verdict ? kk("codeEditorConsole:blockRunPending", {
        n: mk.id
      }) : "failed" === mk.verdict ? kk("codeEditorConsole:blockRunFailed", {
        n: mk.id
      }) : "notRun" === mk.verdict ? void 0 === mk.reason ? kk("codeEditorConsole:blockRunNotRun", {
        n: mk.id
      }) : kk("codeEditorConsole:blockRunNotRunBecause", {
        n: mk.id,
        reason: mk.reason
      }) : kk("codeEditorConsole:blockRunRan", {
        n: mk.id
      })
    }

    function XQ(kk, mk) {
      return "pending" === mk.verdict ? kk("codeEditorConsole:runPending", {
        n: mk.id
      }) : nQ(mk) ? kk("failed" === mk.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: mk.id
      }) : "unchanged" === mk.verdict ? kk("codeEditorConsole:runUnchanged", {
        n: mk.id
      }) : mk.callbacks.length > 0 ? kk("codeEditorConsole:runRunning", {
        n: mk.id,
        callbacks: mk.callbacks.join(", ")
      }) : kk("codeEditorConsole:runRunningNoCallbacks", {
        n: mk.id
      })
    }
    const UQ = (0, Qk.memo)((function(kk) {
      let {
        entry: mk,
        goToLine: Gk
      } = kk;
      const {
        t: hk
      } = (0, Rk.F)(), [ck, xk] = (0, Qk.useState)(!1), Hk = (0, qm.l)(mk.kind), {
        location: Jk
      } = mk;
      return (0, Ek.jsxs)("div", {
        className: Ck()("ConsoleRow", {
          ConsoleRowError: Hk,
          ConsoleRowNotice: "notice" === mk.kind,
          ConsoleRowResult: "result" === mk.kind
        }),
        children: [(0, Ek.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== mk.callback && (0, Ek.jsx)("span", {
            className: "ConsoleRowCallback",
            children: mk.callback
          }), (0, Ek.jsx)("span", {
            className: "ConsoleRowText",
            children: Hk ? (0, jQ.c)(mk.text, void 0, void 0 === mk.callback).text : mk.text
          }), mk.count > 1 && (0, Ek.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": hk("codeEditorConsole:repeats", {
              count: mk.count
            }),
            children: ["\xd7", mk.count]
          }), Jk && (0, Ek.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": mk.codeBlock ? hk("codeEditorConsole:goToBlockLine", {
              line: Jk.line
            }) : hk("codeEditorConsole:goToLine", {
              path: Jk.path,
              line: Jk.line
            }),
            onClick: () => {
              Gk(Jk)
            },
            children: mk.codeBlock ? hk("codeEditorConsole:blockLine", {
              line: Jk.line
            }) : `${Jk.path}:${Jk.line}`
          }), Hk && (0, Ek.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": ck,
            onClick: () => {
              xk(!ck)
            },
            children: hk(ck ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), ck && (0, Ek.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: mk.text
        })]
      })
    }));

    function gQ(kk) {
      var mk;
      let {
        state: Gk,
        filter: hk,
        codeBlock: ck,
        goToLine: xk
      } = kk;
      const {
        t: Hk
      } = (0, Rk.F)(), Jk = (0, Qk.useRef)(null), dk = (0, Qk.useRef)(!0), Zk = (0, Qk.useRef)(0);
      (0, Qk.useLayoutEffect)((() => {
        const kk = Jk.current;
        dk.current && (kk.scrollTop = kk.scrollHeight)
      }), [Gk.entries, Gk.runs, hk]), (0, Qk.useEffect)((() => {
        const kk = Jk.current,
          mk = new ResizeObserver((() => {
            dk.current && (kk.scrollTop = kk.scrollHeight)
          }));
        return mk.observe(kk), () => {
          mk.disconnect()
        }
      }), []);
      const jk = new Map;
      for (const Qk of Gk.entries) {
        if (!(0, MQ.e)(Qk, hk)) continue;
        const kk = jk.get(Qk.runId);
        kk ? kk.push(Qk) : jk.set(Qk.runId, [Qk])
      }
      const Mk = kk => (0, Ek.jsx)(UQ, {
        entry: kk,
        goToLine: xk
      }, kk.id);
      return (0, Ek.jsx)("div", {
        className: "ConsoleListView",
        children: (0, Ek.jsxs)("div", {
          ref: Jk,
          className: "ConsoleList",
          onScroll: kk => {
            const mk = kk.currentTarget,
              Gk = mk.scrollTop < Zk.current;
            Zk.current = mk.scrollTop, dk.current = mk.scrollHeight - mk.scrollTop - mk.clientHeight < 8 || dk.current && !Gk
          },
          children: [(null !== (mk = jk.get(0)) && void 0 !== mk ? mk : []).map(Mk), Gk.runs.map((kk => {
            var mk;
            return (0, Ek.jsxs)(Qk.Fragment, {
              children: [(0, Ek.jsx)("div", {
                className: Ck()("ConsoleRunDivider", {
                  ConsoleRunFailed: nQ(kk)
                }),
                children: ck ? eQ(Hk, kk) : XQ(Hk, kk)
              }), (null !== (mk = jk.get(kk.id)) && void 0 !== mk ? mk : []).map(Mk)]
            }, kk.id)
          }))]
        })
      })
    }

    function lQ(kk) {
      let {
        store: mk,
        codeBlock: Gk,
        run: hk,
        goToLine: ck
      } = kk;
      const {
        t: xk
      } = (0, Rk.F)(), Hk = (0, ZQ.e)(mk), [Jk, dk] = (0, Qk.useState)("all"), Zk = 0 === Hk.entries.length && 0 === Hk.runs.length;
      return (0, Ek.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, Ek.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, Ek.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: xk("codeEditorConsole:title")
          }), hk && (0, Ek.jsx)(uG.h, {
            tooltipInner: xk(Gk ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, Ek.jsxs)(Uk.k, {
              className: "CodeEditorConsoleButton",
              onClick: hk,
              children: [(0, Ek.jsx)(uk.c, {
                name: "play"
              }), xk("codeEditorConsole:run")]
            })
          }), (0, Ek.jsx)(uG.h, {
            tooltipInner: xk("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, Ek.jsx)(Uk.d, {
              className: "CodeEditorConsoleButton",
              ariaLabel: xk("codeEditorConsole:clear"),
              onClick: () => {
                mk.clear()
              },
              children: (0, Ek.jsx)(uk.c, {
                name: "trash-can"
              })
            })
          })]
        }), (0, Ek.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, Ek.jsx)(dQ.d, {
            options: [{
              value: "all",
              label: xk("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: xk("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: xk("codeEditorConsole:filterLogs")
            }],
            value: Jk,
            onChange: dk,
            ariaLabel: xk("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Zk && (0, Ek.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: xk(hk ? Gk ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Zk && (0, Ek.jsx)(gQ, {
          state: Hk,
          filter: Jk,
          codeBlock: Gk,
          goToLine: ck
        })]
      })
    }
    var pQ = Gk(42613);

    function qQ(kk) {
      let {
        store: mk,
        codeBlock: Gk,
        run: hk,
        goToLine: ck
      } = kk;
      const [xk, Hk] = (0, im.y)(im.l), Jk = null !== mk && xk, dk = (0, Qk.useCallback)((() => {
        Hk(!0), Fm("console")
      }), [Hk]), Zk = (0, Qk.useCallback)((() => {
        Hk(!1)
      }), [Hk]), jk = (0, Qk.useCallback)((() => {
        xk ? Zk() : dk()
      }), [xk, Zk, dk]);
      (0, Qk.useEffect)((() => {
        if (null !== mk) return function(kk, mk, Gk) {
          var Qk, hk;
          if (!mk) {
            let kk = 0;
            return pQ.d.subscribeErrors((mk => {
              let {
                mine: Qk,
                runId: hk
              } = mk;
              Qk && hk !== kk && !(0, um.e)() && (kk = hk, Gk())
            }))
          }
          let ck = null !== (Qk = null === (hk = kk.getState().runs.at(-1)) || void 0 === hk ? void 0 : hk.id) && void 0 !== Qk ? Qk : 0;
          return kk.subscribe((() => {
            const mk = kk.getState().runs.at(-1);
            "failed" !== (null === mk || void 0 === mk ? void 0 : mk.verdict) || mk.id === ck || (0, um.e)() || (ck = mk.id, Gk())
          }))
        }(mk, Gk, dk)
      }), [mk, Gk, dk]);
      const Mk = (0, Qk.useCallback)((kk => {
        let {
          path: mk,
          line: Gk,
          column: Qk
        } = kk;
        ck(mk, Gk, void 0 === Qk ? void 0 : Qk - 1)
      }), [ck]);
      return {
        shown: Jk,
        toggle: jk,
        close: Zk,
        render: () => mk && (0, Ek.jsx)(lQ, {
          store: mk,
          codeBlock: Gk,
          run: hk,
          goToLine: Mk
        })
      }
    }
    var CQ = Gk(5656),
      oQ = Gk(42122),
      RQ = Gk(42632),
      PQ = Gk(42622),
      LQ = Gk(42629);

    function iQ(kk) {
      return kk.join(",")
    }
    const IQ = {
      entries: [],
      runs: [],
      activity: null
    };
    class TQ {
      constructor() {
        this.state = IQ, this.nextRunId = 1, this.merger = new PQ.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const kk = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((mk => mk === kk || (0, MQ.g)(mk)))
          })
        }
      }
      startRun(kk) {
        this.merger.forgetRepeats();
        const mk = {
            id: this.nextRunId++,
            startedAt: kk,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Gk = [...this.state.runs, mk],
          Qk = Gk.length > 50 ? Gk[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === Qk ? Gk : Gk.slice(1),
          entries: null === Qk ? this.state.entries : this.state.entries.filter((kk => kk.runId > Qk))
        }), mk
      }
      settle(kk, mk) {
        const Gk = this.state.runs.find((mk => {
          let {
            id: Gk
          } = mk;
          return Gk === kk
        }));
        Gk && (0, MQ.g)(Gk) && this.setState({
          ...this.state,
          runs: this.state.runs.map((kk => kk === Gk ? {
            ...kk,
            ...mk
          } : kk))
        })
      }
      addLine(kk, mk, Gk) {
        var Qk, hk, ck;
        const xk = null === (Qk = mk.codeBlock) || void 0 === Qk ? void 0 : Qk.line,
          Hk = void 0 === xk ? mk : {
            ...mk,
            location: {
              path: RQ.c,
              line: xk
            }
          },
          Jk = null !== (hk = null === (ck = this.state.runs.at(-1)) || void 0 === ck ? void 0 : ck.id) && void 0 !== hk ? hk : 0,
          {
            entries: dk,
            runs: Zk
          } = this.merger.add(this.state.entries, this.state.runs, Hk, kk, Jk, Gk);
        this.setState({
          ...this.state,
          entries: dk,
          runs: Zk
        })
      }
      setState(kk) {
        this.state = kk;
        for (const mk of this.listeners) mk()
      }
    }
    const vQ = new class {
      constructor(kk) {
        this.deps = kk, this.blocks = new Map, this.leaveArmed = !1, kk.source.subscribeChat((kk => {
          this.addLine(kk)
        })), kk.source.subscribeRuns((kk => {
          this.settleRun(kk)
        }))
      }
      forBlock(kk) {
        return this.blockAt(kk)
      }
      startRun(kk) {
        const mk = this.blockAt(kk),
          Gk = mk.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          mk.settle(Gk.id, {
            verdict: "notRun"
          })
        }), pQ.c), Gk.id
      }
      blockAt(kk) {
        this.armLeave();
        const mk = iQ(kk);
        let Gk = this.blocks.get(mk);
        return Gk || (Gk = new TQ, this.blocks.set(mk, Gk)), Gk
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(kk) {
        var mk;
        null === (mk = this.blocks.get(iQ(kk.pos))) || void 0 === mk || mk.settle(kk.runId, {
          verdict: kk.verdict,
          ..."notRun" === kk.verdict && null !== kk.reason ? {
            reason: kk.reason
          } : {}
        })
      }
      addLine(kk) {
        let {
          content: mk,
          worldCodeOutput: Gk
        } = kk;
        var Qk;
        null !== Gk && void 0 !== Gk && Gk.codeBlock && (null === (Qk = this.blocks.get(iQ(Gk.codeBlock.pos))) || void 0 === Qk || Qk.addLine((0, CQ.g)(mk), Gk, this.deps.now()))
      }
    }({
      source: new LQ.b,
      onNextLeave: oQ.d,
      now: Date.now,
      setTimeout: (kk, mk) => {
        window.setTimeout(kk, mk)
      }
    });

    function SQ(kk) {
      let {
        hM: mk,
        setWorld: Gk,
        toggleWorld: Qk,
        aiShown: hk,
        closeAi: ck
      } = kk;
      const {
        t: xk
      } = (0, Rk.F)(), Hk = hk ? "ai" : "hidden" !== mk ? "world" : "code", Jk = [{
        value: "code",
        label: xk("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: xk("codeEditorWorld:title")
      }];
      hk && Jk.push({
        value: "ai",
        label: xk("codeEditorWorld:aiPane")
      });
      return (0, Ek.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, Ek.jsx)(dQ.d, {
          options: Jk,
          value: Hk,
          onChange: kk => {
            "world" !== kk ? (hk && ck(), Gk("hidden")) : "hidden" === mk ? Qk() : ck()
          },
          ariaLabel: xk("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var uQ = Gk(1513),
      DQ = Gk(2902);

    function aQ(kk) {
      let {
        forceOpen: mk,
        children: Gk
      } = kk;
      const {
        t: hk
      } = (0, Rk.F)(), [ck, xk] = (0, Qk.useState)(!1), Hk = ck || mk, Jk = (0, Qk.useRef)(null), dk = (0, Qk.useRef)(null), Zk = (0, Qk.useCallback)((() => {
        xk(!1)
      }), []);
      return (0, DQ.d)(Jk, Zk), lG(ck, Zk), (0, uQ.w)("popup", dk, Zk, Hk), (0, Ek.jsxs)("div", {
        ref: Jk,
        className: "CodeEditorWindowsMenu",
        children: [(0, Ek.jsx)(uG.h, {
          tooltipInner: hk("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: Hk,
          children: (0, Ek.jsxs)(Uk.B, {
            className: "CodeEditorButton",
            ariaExpanded: Hk,
            onClick: () => {
              xk(!ck)
            },
            children: [hk("codeEditorPanels:windows"), (0, Ek.jsx)(uk.c, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), Hk && (0, Ek.jsx)(nk.c, {
          level: 3,
          surface: "raised",
          ref: dk,
          className: "CodeEditorWindowsList",
          children: Gk
        })]
      })
    }
    const wQ = (0, Qk.forwardRef)((function(kk, mk) {
      let {
        id: Gk,
        shown: Qk,
        toggle: hk,
        className: ck
      } = kk;
      const {
        t: xk
      } = (0, Rk.F)();
      return (0, Ek.jsxs)("label", {
        ref: mk,
        className: Ck()("CodeEditorWindowEntry", ck),
        "data-pad-focusable": !0,
        children: [(0, Ek.jsx)(uk.c, {
          name: wm[Gk]
        }), (0, Ek.jsx)("span", {
          className: "CodeEditorWindowName",
          children: xk(am[Gk])
        }), (0, Ek.jsx)(Rm.d, {
          checked: Qk,
          onChange: hk
        })]
      })
    }));
    var EQ = Gk(39012),
      YQ = Gk(6469),
      OQ = Gk(1298),
      KQ = Gk(1307),
      bQ = Gk(38941),
      tQ = Gk(38935);
    const BQ = {
        request: sG.d,
        wanted: () => (0, KQ.e)(OQ.f.stack())
      },
      NQ = {
        request: sG.h,
        wanted: () => null !== OQ.f.topDialog()
      };
    var WQ = Gk(1892),
      VQ = Gk(2308);

    function zQ() {
      return (0, WQ.o)({
        byPlayer: !0
      }), !0
    }

    function AQ(kk, mk) {
      const Gk = (0, Qk.useRef)(mk);
      Gk.current = mk, (0, Qk.useEffect)((() => {
        if (!kk) return;
        const mk = kk => {
          (0, gG.isTextEntry)(kk.target) && !(0, VQ.d)(kk) && (0, lk.w)(kk.code) && (kk.stopPropagation(), kk.preventDefault(), function(kk) {
            const mk = Gk => {
              Gk.code === kk && ("keyup" === Gk.type ? (window.removeEventListener("keydown", mk, !0), window.removeEventListener("keyup", mk, !0)) : Gk.repeat && Gk.stopPropagation())
            };
            window.addEventListener("keydown", mk, !0), window.addEventListener("keyup", mk, !0)
          }(kk.code), Gk.current())
        };
        window.addEventListener("keydown", mk, !0);
        const Qk = (0, UG.e)(zQ);
        return () => {
          window.removeEventListener("keydown", mk, !0), Qk()
        }
      }), [kk])
    }
    var yQ = Gk(42636),
      FQ = Gk(1935),
      fQ = Gk(4236);
    const rQ = (0, Qk.lazy)((() => Promise.all([Gk.e(362), Gk.e(359), Gk.e(361), Gk.e(358), Gk.e(117), Gk.e(360), Gk.e(135), Gk.e(165), Gk.e(357)]).then((() => Gk(54573))))),
      sQ = (0, Qk.lazy)((() => Promise.all([Gk.e(112), Gk.e(114), Gk.e(115), Gk.e(113), Gk.e(364)]).then((() => Gk(54727))))),
      kh = (0, Qk.lazy)((() => Promise.all([Gk.e(362), Gk.e(361), Gk.e(117), Gk.e(114), Gk.e(115), Gk.e(113), Gk.e(360), Gk.e(135), Gk.e(124)]).then((() => Gk(54729)))));

    function mh(kk) {
      return Hk.gameBridge.query("worldCodeAiChunk", kk)
    }

    function Gh() {
      return Hk.gameBridge.query("worldCodeAiGameState", null)
    }

    function Qh(kk) {
      const {
        gsUrl: mk,
        gameNameWithVariation: Gk,
        lobbyName: Qk
      } = dm();
      return (0, Mk.postJsonWithMetricsCookiesAndJsonResponse)(`${mk}/code/get-lobby-code`, jk.Bb["get-lobby-code"].toBuffer({
        gameNameWithVariation: Gk,
        lobbyName: Qk,
        path: kk
      }), {
        retries: 1
      })
    }

    function hh(kk) {
      void 0 !== kk && (0, FQ.reportAnalyticsClick)({
        id: "code_editor.open",
        value: kk
      })
    }
    let ch = !1;
    const xh = [],
      Hh = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      Jh = (0, Qk.memo)((function(kk) {
        var mk, Gk, qk, wk;
        let {
          show: bk,
          onOpen: Bk,
          onClose: Nk,
          isLobbyCode: zk
        } = kk;
        const Ak = (0, Qk.useRef)(""),
          [yk, Fk] = (0, Qk.useState)(null),
          fk = (0, Qk.useRef)(zk),
          [mm, Gm] = (0, Qk.useState)({
            message: null,
            type: null
          }),
          [Qm, hm] = (0, Qk.useState)(""),
          cm = mm.message ? mm : {
            message: Qm,
            type: "warning"
          },
          [xm, Jm] = (0, Qk.useState)(!0),
          [jm, Mm] = (0, im.y)(im.r),
          [nm, em] = (0, im.y)(im.i),
          [Xm, qm] = (0, Qk.useState)(!1),
          [Cm, om] = (0, Qk.useState)(!1),
          Rm = (0, Qk.useRef)(null),
          Pm = (0, Qk.useRef)(!1);
        (0, Qk.useEffect)((() => {
          var kk;
          Cm && Pm.current && (Pm.current = !1, null === (kk = Rm.current) || void 0 === kk || kk.focus())
        }), [Cm]);
        const Lm = (0, EQ.f)(),
          Im = (0, Qk.useRef)(null),
          Tm = (0, Qk.useRef)(null);
        (0, Qk.useEffect)((() => {
          bk && (Im.current = null)
        }), [bk]);
        const {
          worldPanelHud: Sm
        } = (0, AG.o)(["worldPanelHud"]), am = (0, OQ.j)(), wm = kk => {
          !bk || "Ej" === kk && zk || (zk || (Im.current = kk), jG.current = !0)
        };
        (0, ck.h)("OpenReportMenu", (() => {
          wm("Ej")
        })), (0, ck.h)("OpenStoreFromCodeEditor", (() => {
          wm("store")
        })), (0, Qk.useEffect)((() => {
          const kk = Im.current,
            mk = (0, KQ.p)(am);
          null === kk || "Ej" === kk && ("makeReport" === mk || "makeDiscordReport" === mk) || "store" === kk && am.some((kk => "page" === kk.kind)) || (Im.current = null, am.every((kk => "pause" === kk.kind)) ? hk.l.Ij("EditCodeBlock", {
            pos: yk,
            canChangePos: fk.current
          }) : (0, aG.z)())
        }), [am, yk]);
        const Em = (0, Qk.useRef)(!1);
        (0, Qk.useEffect)((() => {
          zk && ((0, KQ.g)(am, xk.p.WORLD_CODE) ? bk ? Em.current && (Em.current = !1, Tm.current = kQ.current, hk.l.Ij("EditLobbyCode", {
            pos: yk
          })) : Em.current = !0 : Em.current && (Em.current = !1, (0, aG.z)()))
        }), [am, bk, zk, yk]), (0, Qk.useEffect)((() => {
          if (bk) return () => {
            Tm.current = null
          }
        }), [bk]);
        const [Ym, Om] = function() {
          const [kk, mk] = (0, Qk.useState)(ch);
          return (0, ck.h)("CodeEditorAiHelperShown", (kk => {
            mk(kk)
          })), [kk, (0, Qk.useCallback)((kk => {
            ch = kk, hk.l.Ij("CodeEditorAiHelperShown", kk)
          }), [])]
        }(), [Km, bm] = (0, Qk.useState)(null), [tm, Bm] = (0, Qk.useState)([]), [Nm, Wm] = (0, Qk.useState)(0), [Vm, zm] = (0, Qk.useState)(0), [Am, ym] = (0, Qk.useState)(""), fm = (0, Qk.useRef)(null), [rm, sm] = (0, Qk.useState)(zk ? yQ.e : null), kG = zk || null !== yk, mG = (0, Xk.n)("canEditCode"), GG = (0, Xk.n)("canUseDevCreativeItems"), QG = (0, DG.i)("welcome"), hG = (0, DG.i)("docsOverview"), cG = hG ? "docsOverview" : "welcome", xG = null !== hG && void 0 !== hG ? hG : QG, HG = !!mG && ("docsButton" === xG || "hideDocsButton" === xG), JG = (0, DG.i)("aiHelperOverview"), dG = JG ? "aiHelperOverview" : "welcome", ZG = null !== JG && void 0 !== JG ? JG : QG, jG = (0, Qk.useRef)(!1), MG = (0, Qk.useRef)(!1), nG = (0, Qk.useRef)(null), [eG, XG] = (0, Qk.useState)(""), [gG, lG] = (0, Qk.useState)(!1), [pG, qG] = (0, Qk.useState)(null), CG = (0, Zk.l)("connectedGame"), oG = zk && mG && "classic" === CG.gameNameWithVariation && !(0, Pk.t)(CG.lobbyName), [LG, iG] = (0, Qk.useState)(null), [IG, TG] = (0, Qk.useState)({
          [Lk.h]: ""
        }), [vG, EG] = (0, Qk.useState)(void 0), YG = `${CG.gameNameWithVariation}/${CG.lobbyName}`;
        (0, Qk.useEffect)((() => {
          EG(void 0)
        }), [YG]);
        const [OG, KG] = (0, Qk.useState)({
          assets: {},
          revision: 0
        }), tG = (0, Qk.useRef)(OG), BG = (0, Qk.useCallback)((kk => {
          var mk;
          kk.revision < tG.current.revision || (tG.current = kk, KG(kk), hm(kk.startupError ? `Schematics could not load: ${kk.startupError}` : ""), null === (mk = nQ.current) || void 0 === mk || mk.onLobbyFilesChanged({
            ...cQ.current,
            ...(0, tk.l)(kk.assets)
          }))
        }), []), [NG, WG] = (0, Qk.useState)(Lk.h), [VG, yG] = (0, Qk.useState)(null), [FG, fG] = (0, Qk.useState)(null), rG = (0, Qk.useRef)(!1), sG = (0, Qk.useRef)(null), kQ = (0, Qk.useRef)(NG);
        kQ.current = NG;
        const mQ = (0, Qk.useRef)(VG);
        mQ.current = VG;
        const GQ = VG ? null : pG,
          QQ = GQ && !GQ.engineLocked ? GQ.worldCodeEngine : null,
          hQ = (0, Qk.useRef)(FG);
        hQ.current = FG;
        const cQ = (0, Qk.useRef)(IG);
        cQ.current = IG;
        const xQ = (0, Qk.useRef)(null),
          HQ = (0, Qk.useRef)(null),
          [dQ, ZQ] = (0, Qk.useState)(!1),
          jQ = (0, sk.o)(),
          MQ = (0, Qk.useRef)([]),
          nQ = (0, Qk.useRef)(null),
          eQ = (0, Qk.useRef)(null),
          XQ = (0, Qk.useRef)(null);

        function UQ(kk) {
          Gm(kk), clearTimeout(nG.current), nG.current = setTimeout((() => {
            Gm({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const gQ = (0, Qk.useCallback)((function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            rG.current && sG.current && (Hk.gameBridge.send("sendCodeCollab", {
              Am: ik.c.Leave,
              ym: (0, ik.t)(sG.current),
              lj: !!kk || null
            }), rG.current = !1, sG.current = null), iG(null)
          }), []),
          lQ = (0, Qk.useCallback)((kk => {
            const mk = {
              kind: "lobby",
              path: kk
            };
            sG.current = mk, WG(kk), Ak.current = "", Hk.gameBridge.send("sendCodeCollab", {
              Am: ik.c.Join,
              ym: (0, ik.t)(mk)
            }), rG.current = !0
          }), []),
          CQ = (0, Qk.useCallback)((kk => {
            var mk;
            const Gk = null === (mk = eQ.current) || void 0 === mk ? void 0 : mk.collabState;
            return Gk && "lobby" === Gk.docKey.kind && Gk.docKey.path === kk && kQ.current === kk ? Promise.resolve({
              doc: Gk.doc,
              version: Gk.version,
              clientID: Gk.clientID,
              docKey: Gk.docKey,
              httpConfig: Gk.httpConfig
            }) : new Promise(((mk, Gk) => {
              const Qk = setTimeout((() => {
                  MQ.current = MQ.current.filter((kk => kk !== hk)), Gk(new Error(`Timed out joining ${kk}`))
                }), 15e3),
                hk = Gk => {
                  "lobby" === Gk.docKey.kind && Gk.docKey.path === kk && (clearTimeout(Qk), MQ.current = MQ.current.filter((kk => kk !== hk)), mk(Gk))
                };
              MQ.current.push(hk), kQ.current !== kk ? (gQ(!0), lQ(kk)) : rG.current || lQ(kk)
            }))
          }), [lQ, gQ]),
          oQ = (0, Qk.useCallback)((async function(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const Qk = Date.now();
            let hk = kk in cQ.current;
            for (; hk !== mk;) {
              if (Date.now() - Qk > Gk) throw new Error(`Timed out waiting for lobby path ${kk} present=${mk}`);
              await (0, km.L)(50), hk = kk in cQ.current
            }
          }), []),
          PQ = (0, Qk.useCallback)((kk => {
            const mk = cQ.current,
              Gk = Lk.h in mk && Lk.i in mk;
            if (!(0, Ik.h)(kk) || Gk) {
              if (kQ.current === kk) {
                var Qk;
                const hk = Gk && (0, Ik.h)(kk) ? kk === Lk.h ? Lk.i : Lk.h : null !== (Qk = (0, Ik.c)(mk)) && void 0 !== Qk ? Qk : Lk.h;
                HQ.current = {
                  fromPath: kk,
                  toPath: hk
                }, WG(hk)
              }
              Hk.gameBridge.send("sendCodeCollab", {
                Am: ik.c.DeleteFile,
                ym: (0, ik.t)({
                  kind: "lobby",
                  path: kQ.current
                }),
                pj: kk
              })
            }
          }), []),
          LQ = (0, Qk.useCallback)((kk => {
            Tm.current = null, yG(null), fG(null), !zk || kk === kQ.current && rG.current || (gQ(!0), lQ(kk))
          }), [zk, gQ, lQ]),
          iQ = (0, Qk.useCallback)(((kk, mk) => {
            const Gk = Kk.f[kk],
              Qk = Gk && mk in Gk.files ? mk : "index.ts";
            if (kk !== mQ.current || Qk !== hQ.current) {
              var hk;
              if (kk !== mQ.current) null === (hk = nQ.current) || void 0 === hk || hk.stopContinuousSync(), gQ(!0);
              yG(kk), fG(Qk)
            }
          }), [gQ]),
          IQ = (0, Qk.useCallback)((kk => {
            var mk;
            const Gk = kQ.current,
              Qk = cQ.current[Gk],
              hk = rG.current && !mQ.current && Gk in kk && void 0 !== Qk ? {
                ...kk,
                [Gk]: Qk
              } : kk;
            TG(hk);
            const ck = xQ.current;
            if (ck && ck in kk) xQ.current = null, ck !== kQ.current && LQ(ck);
            else if (!(kQ.current in kk) && rG.current && !mQ.current) {
              var xk;
              LQ(null !== (xk = (0, Ik.c)(kk)) && void 0 !== xk ? xk : Lk.h)
            }
            null === (mk = nQ.current) || void 0 === mk || mk.onLobbyFilesChanged({
              ...hk,
              ...(0, tk.l)(tG.current.assets)
            })
          }), [LQ]),
          TQ = (0, Qk.useCallback)((() => Qh(kQ.current).then((async kk => {
            if (!rG.current || !kk.files) return null;
            IQ(kk.files);
            const mk = await Zm({
              action: "state"
            });
            return BG(mk), {
              ...kk.files,
              ...(0, tk.l)(mk.assets)
            }
          })).catch((kk => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", kk), UQ({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [IQ, BG]),
          uQ = () => {
            Nk()
          },
          DQ = bk && (0, fQ.f)(am);
        AQ(DQ, uQ), (0, Qk.useEffect)((() => {
          if (hm(""), !bk || !zk) return;
          let kk = !1;
          return tG.current = {
            assets: {},
            revision: 0
          }, KG(tG.current), Zm({
            action: "state"
          }).then((mk => {
            kk || BG(mk)
          })).catch((mk => {
            console.error("Could not load project schematics", mk), kk || hm("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            kk = !0
          }
        }), [bk, zk, BG]);
        const WQ = (0, Qk.useCallback)((function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            sG.current && ("lobby" === sG.current.kind && pQ.d.startRun(), Hk.gameBridge.send("sendCodeCollab", {
              Am: ik.c.Submit,
              ym: (0, ik.t)(sG.current),
              ...kk ? {
                sm: "keepOpen"
              } : {}
            }))
          }), []),
          VQ = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === QG && ((0, aG.e)("exportButton"), jG.current = !0), (0, Jk.i)(kk), MG.current = !0, uQ()
          },
          FQ = (0, Qk.useCallback)((() => {
            if (!sG.current || "lobby" !== sG.current.kind) return;
            const kk = eG.trim();
            (0, Tk.w)(kk) ? (Hk.gameBridge.send("sendCodeCollab", {
              Am: ik.c.ReloadAsVariation,
              ym: (0, ik.t)(sG.current),
              sm: kk
            }), lG(!1)) : UQ({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [eG]),
          Jh = (0, Qk.useCallback)((kk => {
            Hk.gameBridge.send("sendCodeCollab", {
              Am: ik.c.SetEngine,
              ym: (0, ik.t)({
                kind: "lobby",
                path: kQ.current
              }),
              sm: kk
            })
          }), []),
          dh = (0, Qk.useCallback)((kk => {
            if (!mQ.current && mG && (fk.current || zk)) {
              if (zk) {
                var mk;
                const Gk = (0, Ik.m)(cQ.current, kQ.current),
                  Qk = (0, vk.l)(kk, Gk);
                return Ak.current = Qk, TG((kk => ({
                  ...kk,
                  [kQ.current]: Qk
                }))), void(null === (mk = nQ.current) || void 0 === mk || mk.onDocTextChanged(kQ.current, Qk))
              }
              Ak.current = kk, ym(kk)
            }
          }), [mG, zk]);
        (0, ck.h)("EditLobbyCode", (kk => {
          var mk;
          let {
            pos: Gk,
            source: Qk
          } = kk;
          gk.featureFlags.canSeePlayerWrittenText && zk && (gQ(), Fk(Gk), Ak.current = "", TG({
            [Lk.h]: ""
          }), qG(null), WG(Lk.h), yG(null), fG(null), xQ.current = null, HQ.current = null, null === (mk = nQ.current) || void 0 === mk || mk.stopContinuousSync(), (0, KQ.g)(OQ.f.stack(), xk.p.WORLD_CODE) || Bk(), hh(Qk), lQ(Lk.h))
        })), (0, ck.h)("EditCodeBlock", (kk => {
          let {
            pos: mk,
            canChangePos: Gk,
            source: Qk
          } = kk;
          if (gk.featureFlags.canSeePlayerWrittenText && !zk)
            if (gQ(), null !== mk && (mk = [...mk]), Fk(mk), fk.current = Gk, null !== mk) {
              var hk;
              Ak.current = "", ym(""), Bk(), "codeEditor" === (null === (hk = OQ.f.topDialog()) || void 0 === hk ? void 0 : hk.menu) && hh(Qk);
              const kk = {
                  kind: "codeBlock",
                  pos: mk
                },
                ck = (0, ik.t)(kk);
              fm.current !== ck && (fm.current = ck, Bm([]), zm(Nm)), sm((0, yQ.b)(ck, [mk[0], mk[1], mk[2]], !!Gk)), sG.current = kk, Hk.gameBridge.send("sendCodeCollab", {
                Am: ik.c.Join,
                ym: (0, ik.t)(kk)
              }), rG.current = !0
            } else bk && Nk()
        })), (0, ck.h)("codeCollabRejoin", (kk => {
          const mk = sG.current ? (0, ik.t)(sG.current) : null;
          mk && kk.docKey === mk && (Ak.current = kk.doc, zk || ym(kk.doc), iG((mk => mk ? {
            ...mk,
            doc: kk.doc,
            version: kk.version,
            clientID: (0, Ok.h)()
          } : mk)))
        })), (0, ck.h)("codeCollab", (kk => {
          var mk;
          const Gk = sG.current ? (0, ik.t)(sG.current) : null;
          if (kk.type === ik.e.LobbyFilesChanged && zk) {
            if ("string" !== typeof kk.files) return void TQ();
            try {
              IQ(JSON.parse(kk.files))
            } catch (Jk) {
              console.error("[CodeCollab] Failed to parse lobby files", Jk), TQ()
            }
            return
          }
          if (kk.type === ik.e.EngineSettings && zk) return void qG(gm(kk.engineSettings));
          const Qk = kk.type === ik.e.Joined ? (0, ik.g)(kk.docKey) : null,
            ck = zk && "lobby" === (null === (mk = sG.current) || void 0 === mk ? void 0 : mk.kind) && (0, Ik.h)(sG.current.path) && "lobby" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && (0, Ik.h)(Qk.path);
          if (!Gk || kk.docKey === Gk || ck)
            if (kk.type !== ik.e.ForceClose) {
              if (bk)
                if (kk.type === ik.e.Joined) {
                  var xk;
                  const dk = JSON.parse(kk.peers),
                    Zk = kk.existingCursors ? JSON.parse(kk.existingCursors) : [],
                    nk = (0, Ok.h)(),
                    ek = dm(),
                    {
                      gsUrl: Xk,
                      gameNameWithVariation: Uk,
                      lobbyName: gk
                    } = ek,
                    lk = null !== (xk = (0, ik.g)(kk.docKey)) && void 0 !== xk ? xk : sG.current;
                  lk && (sG.current = lk, "lobby" === lk.kind && (WG(lk.path), kQ.current = lk.path));
                  const pk = lk || (zk ? {
                    kind: "lobby",
                    path: kQ.current
                  } : {
                    kind: "codeBlock",
                    pos: yk
                  });

                  function qk(mk) {
                    var Gk, Qk;
                    if (mk.schematicId && EG(mk.schematicId), !rG.current) return;
                    const hk = null !== (Gk = mk.code) && void 0 !== Gk ? Gk : "",
                      ck = null !== (Qk = mk.collabVersion) && void 0 !== Qk ? Qk : 0;
                    Ak.current = hk, zk || ym(hk), zk && mk.files ? TG(mk.files) : zk && TG((kk => ({
                      ...kk,
                      [kQ.current]: hk
                    })));
                    const xk = {
                      doc: hk,
                      version: ck,
                      clientID: nk,
                      docKey: pk,
                      peers: dk,
                      editorCount: kk.editorCount,
                      existingCursors: Zk,
                      httpConfig: ek
                    };
                    if (iG(xk), "lobby" === pk.kind) {
                      var Hk;
                      const kk = {
                        doc: hk,
                        version: ck,
                        clientID: nk,
                        docKey: pk,
                        httpConfig: ek
                      };
                      for (const mk of [...MQ.current]) mk(kk);
                      null === (Hk = nQ.current) || void 0 === Hk || Hk.startWhenReady()
                    }
                    mk.canSeeCode ? (clearTimeout(nG.current), Gm({
                      message: null,
                      type: null
                    })) : function(kk) {
                      clearTimeout(nG.current), Gm(kk)
                    }(Hh);
                    const Jk = Tm.current;
                    Tm.current = null, zk && Jk && mk.files && Jk in mk.files && Jk !== kQ.current && LQ(Jk)
                  }
                  zk ? Qh(kQ.current).then(qk).catch((kk => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", kk), gQ()
                  })) : (0, Mk.postJsonWithMetricsCookiesAndJsonResponse)(`${Xk}/code/get-code-block`, jk.Bb["get-code-block"].toBuffer({
                    gameNameWithVariation: Uk,
                    lobbyName: gk,
                    pos: yk
                  }), {
                    retries: 1
                  }).then(qk).catch((kk => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", kk), gQ()
                  }))
                } else if (kk.type === ik.e.Presence) {
                if (!Gk) return;
                const Ck = JSON.parse(kk.peers);
                iG((mk => mk ? {
                  ...mk,
                  peers: Ck,
                  editorCount: kk.editorCount
                } : mk))
              }
            } else {
              var Hk;
              if (!Gk) return;
              bk && zk && "keptOpen" === kk.updates && hk.l.Ij("CodeEditorKeepEdits");
              const Rk = sG.current;
              rG.current = !1, sG.current = null, iG(null);
              if (!zk || "close" === kk.updates) return (0, YQ.i)(), void(bk && Nk());
              if (!bk) return;
              const Pk = cQ.current,
                Tk = HQ.current;
              HQ.current = null;
              const vk = "lobby" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && Rk.path === (null === Tk || void 0 === Tk ? void 0 : Tk.fromPath),
                Sk = Tk && (vk || Tk.toPath in Pk || (0, Ik.h)(Tk.toPath)) ? Tk.toPath : kQ.current in Pk ? kQ.current : null !== (Hk = (0, Ik.c)(Pk)) && void 0 !== Hk ? Hk : Lk.h;
              lQ(Sk)
            }
        })), (0, ck.h)("WorldLinkedSchematic", (kk => {
          EG(kk)
        })), (0, ck.h)("refetchCode", (() => {
          gk.featureFlags.canSeePlayerWrittenText && bk && rG.current && (mG || (gQ(), zk ? hk.l.Ij("EditLobbyCode", {
            pos: yk
          }) : hk.l.Ij("EditCodeBlock", {
            pos: yk,
            canChangePos: fk.current
          })))
        }));
        const Zh = (0, Qk.useCallback)((() => {
            bk && (qm(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [bk]),
          jh = (0, Qk.useCallback)((() => {
            qm(!1)
          }), []);
        (0, Qk.useEffect)((() => {
          bk && mG && ("docsButton" === xG && Xm ? (0, aG.e)("docsButton") : xG && aG.i.includes(xG) && !Xm && (qm(!0), Om(!1)))
        }), [bk, mG, xG, Xm, Om]);
        const Mh = (0, Qk.useCallback)((() => {
          Om(!1)
        }), [Om]);
        (0, Qk.useEffect)((() => {
          bk && mG && kG && ("aiHelperButton" === ZG && Ym ? (0, aG.e)("aiHelperButton") : ZG && aG.c.includes(ZG) && !Ym && (Om(!0), qm(!1)))
        }), [bk, mG, kG, ZG, Ym, Om]), (0, Qk.useEffect)((() => {
          if (!DQ || !mG) return;
          const kk = zk ? "worldCode" : "codeBlock";
          return (0, aG.B)(kk, !0), () => {
            (0, aG.B)(kk, !1)
          }
        }), [DQ, mG, zk]), (0, Qk.useEffect)((() => {
          if (bk) return () => {
            jG.current ? jG.current = !1 : (0, aG.z)()
          }
        }), [bk]), (0, Qk.useEffect)((() => {
          (0, aG.E)("exportButton", !!GG)
        }), [GG]);
        const {
          t: nh
        } = (0, Rk.F)(), eh = !Ym && Nm > Vm, Xh = eh ? Uk.S : Uk.B, Uh = (0, Qk.useCallback)(((kk, mk, Gk) => {
          hk.l.Ij("CodeEditorGoToLine", {
            path: kk,
            line: mk,
            column: Gk
          }), zk && LQ(kk)
        }), [zk, LQ]), gh = (0, Qk.useMemo)((() => zk ? pQ.d : yk && vQ.forBlock(yk)), [zk, yk]), lh = (0, Qk.useCallback)((() => {
          const kk = sG.current;
          "codeBlock" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? hk.l.Ij("codeCollabRun", {
            docKey: (0, ik.t)(kk),
            runId: vQ.startRun(kk.pos)
          }): WQ(!0)
        }), [WQ]), ph = !!mG && (zk || !!fk.current), qh = qQ({
          store: gh,
          codeBlock: !zk,
          run: ph ? lh : null,
          goToLine: Uh
        }), Ch = (0, Qk.useCallback)((kk => {
          XQ.current = kk
        }), []), oh = function(kk, mk) {
          const [Gk, hk] = (0, Qk.useState)(null);
          return (0, Qk.useEffect)((() => {
            if (!mk) return void hk(null);
            let Gk = !1;
            return rk(kk).then((kk => {
              Gk || hk(kk)
            }), (kk => {
              console.error("[CodeEditor] could not collect the imported plugins", kk), Gk || hk(null)
            })), () => {
              Gk = !0
            }
          }), [kk, mk]), Gk
        }(IG, bk);
        (0, Qk.useEffect)((() => {
          oh && VG && !oh.includes(VG) && (yG(null), fG(null), zk && !rG.current && lQ(kQ.current))
        }), [VG, oh, zk, lQ]), eQ.current = {
          collabState: LG,
          ensureJoinedPath: CQ,
          waitForLobbyPath: oQ,
          pullLobbyFiles: TQ,
          t: nh,
          canEditCode: !!mG
        }, nQ.current || (nQ.current = new Hm({
          getLobbyFiles: () => ({
            ...cQ.current,
            ...(0, tk.l)(tG.current.assets)
          }),
          deleteSchematic: async kk => {
            const mk = await Zm({
              action: "remove",
              path: kk,
              expectedRevision: tG.current.revision
            });
            BG(mk)
          },
          getActivePath: () => kQ.current,
          getCollabSnapshot: () => {
            var kk;
            if (mQ.current) return null;
            const mk = null === (kk = eQ.current) || void 0 === kk ? void 0 : kk.collabState;
            return mk ? {
              doc: mk.doc,
              version: mk.version,
              clientID: mk.clientID,
              docKey: mk.docKey,
              httpConfig: mk.httpConfig
            } : null
          },
          replaceActiveDoc: (kk, mk) => {
            var Gk, Qk;
            return null !== (Gk = null === (Qk = XQ.current) || void 0 === Qk ? void 0 : Qk.call(XQ, kk, mk)) && void 0 !== Gk && Gk
          },
          ensureJoined: kk => eQ.current.ensureJoinedPath(kk),
          createFile: (kk, mk) => {
            !1 !== (null === mk || void 0 === mk ? void 0 : mk.focus) && (xQ.current = kk), Hk.gameBridge.send("sendCodeCollab", {
              Am: ik.c.CreateFile,
              ym: (0, ik.t)({
                kind: "lobby",
                path: kQ.current
              }),
              pj: kk
            })
          },
          renameFile: (kk, mk) => {
            const Gk = (0, ik.t)({
              kind: "lobby",
              path: kQ.current
            });
            kQ.current === kk && (HQ.current = {
              fromPath: kk,
              toPath: mk
            }, WG(mk)), Hk.gameBridge.send("sendCodeCollab", {
              Am: ik.c.RenameFile,
              ym: Gk,
              pj: kk,
              qj: mk
            })
          },
          deleteFile: kk => {
            PQ(kk)
          },
          waitForLobbyPath: (kk, mk, Gk) => eQ.current.waitForLobbyPath(kk, mk, Gk),
          pullLobbyFiles: () => eQ.current.pullLobbyFiles(),
          setMessage: (kk, mk) => {
            UQ({
              message: kk,
              type: mk
            })
          },
          onUnlinked: () => {
            ZQ(!1)
          },
          t: kk => eQ.current.t(kk),
          canEditCode: () => eQ.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: kk,
              lobbyName: mk
            } = Hk.gameBridge.latest("connectedGame");
            return (0, sk.c)(kk, mk)
          }
        }));
        const Rh = (0, Qk.useCallback)((async kk => {
            const mk = nQ.current;
            if (!mk) return !1;
            try {
              return await mk.writeLobbyFiles(kk)
            } catch (Gk) {
              return console.error("World Code AI: couldn't write the change", Gk), !1
            }
          }), []),
          Ph = (0, Qk.useCallback)((async kk => {
            var mk, Gk;
            const Qk = null === (mk = kk.find((kk => kk.path === RQ.c))) || void 0 === mk ? void 0 : mk.text,
              hk = sG.current;
            return void 0 !== Qk && "codeBlock" === (null === hk || void 0 === hk ? void 0 : hk.kind) && (!(null === (Gk = XQ.current) || void 0 === Gk || !Gk.call(XQ, (0, ik.t)(hk), Qk)) && (Ak.current = Qk, ym(Qk), !0))
          }), []),
          Lh = (0, Qk.useCallback)((async () => {
            try {
              var kk, mk;
              const Gk = await Qh(Lk.h);
              return !1 === Gk.canSeeCode ? null : null !== (kk = Gk.files) && void 0 !== kk ? kk : {
                [Lk.h]: null !== (mk = Gk.code) && void 0 !== mk ? mk : ""
              }
            } catch (Gk) {
              return console.error("World Code AI: couldn't read World Code for a code block", Gk), null
            }
          }), []),
          ih = (0, Qk.useMemo)((() => ({
            [RQ.c]: Am
          })), [Am]),
          Ih = (0, Qk.useCallback)(((kk, mk) => {
            hk.l.Ij("CodeEditorGoToLine", {
              path: RQ.c,
              line: mk
            })
          }), []);
        (0, Qk.useEffect)((() => {
          Ym && bk && zm(Nm)
        }), [Ym, bk, Nm]);
        const Th = (0, Qk.useCallback)((() => {
            var kk, mk;
            WQ();
            const Gk = (0, gk.isTouchscreen)() ? "open World Code again" : `press ${null!==(kk=null===(mk=lk.A.OpenCodeEditor)||void 0===mk?void 0:mk[0])&&void 0!==kk?kk:"F8"}`,
              Qk = zk ? `\ud83e\udd16 Try out your change, then ${Gk} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            hk.l.Ij("chat", {
              content: [{
                str: Qk,
                style: {
                  color: Sk.t.cyanUiText
                }
              }]
            })
          }), [WQ, zk]),
          vh = (0, Qk.useCallback)((kk => {
            const mk = yk,
              Gk = fk.current;
            zk || !mk || Hk.gameBridge.lookup("codeBlockClickable", mk) ? (0, YQ.j)(kk, {
              submit: () => {
                WQ(), hk.l.Ij("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: Sk.t.cyanUiText
                    }
                  }]
                }), !zk && mk && setTimeout((() => {
                  Hk.gameBridge.send("clickCodeBlock", mk)
                }), 1e3)
              },
              reopen: () => {
                (0, UG.p)() || (zk ? hk.l.Ij("EditLobbyCode", {
                  pos: mk
                }) : hk.l.Ij("EditCodeBlock", {
                  pos: mk,
                  canChangePos: Gk
                }))
              }
            }) : Th()
          }), [WQ, zk, yk, Th]),
          Sh = (0, Qk.useCallback)((() => {
            Om(!1)
          }), [Om]),
          uh = (0, Qk.useRef)(uQ);
        uh.current = uQ;
        const Dh = (0, Qk.useCallback)((function(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            hk.l.Ij("WorldCodeAiDraft", {
              text: kk,
              send: mk
            }), hk.l.Ij("EditLobbyCode", {
              pos: yk
            })
          }), [yk]),
          ah = (0, Qk.useCallback)((kk => {
            kk.codeBlock && !zk && uh.current(), kk.codeBlock ? hk.l.Ij("EditCodeBlock", {
              pos: [...kk.pos],
              canChangePos: kk.canChangePos
            }) : hk.l.Ij("EditLobbyCode", {
              pos: yk
            })
          }), [yk, zk]);
        (0, ck.h)("WorldCodeAiDraft", (kk => {
          zk && (bm(kk), Om(!0))
        }));
        const wh = !!mG && !!xG && aG.i.includes(xG),
          Eh = !!mG && !!ZG && aG.c.includes(ZG);
        (0, Qk.useEffect)((() => {
          bk && Ym && kG && !wh && qm(!1)
        }), [bk, Ym, kG, wh]);
        const Yh = (0, Qk.useCallback)((() => {
            Om(!1), qm(!1)
          }), [Om]),
          {
            hM: Oh,
            setWorld: Kh,
            toggleWorld: bh
          } = function(kk) {
            let {
              showAi: mk,
              showDocs: Gk,
              showChat: hk,
              showConsole: ck,
              hideOtherRightPanels: xk
            } = kk;
            const [Hk, Jk] = (0, Qk.useState)("hidden"), dk = (0, Qk.useRef)(null), Zk = (0, Qk.useCallback)((() => {
              dk.current = null, Jk((kk => "hidden" === kk ? kk : (0, um.e)() ? "hidden" : "shown"))
            }), []);
            (0, Qk.useEffect)((() => {
              (mk || Gk) && Zk()
            }), [mk, Gk, Zk]), (0, Qk.useEffect)((() => {
              hk && Zk()
            }), [hk, Zk]), (0, Qk.useEffect)((() => {
              ck && Zk()
            }), [ck, Zk]);
            const jk = "hidden" !== Hk && (0, um.e)();
            (0, Qk.useLayoutEffect)((() => {
              if (jk) {
                const kk = document.activeElement;
                kk instanceof HTMLElement && kk.closest(".cm-content") && (dk.current = kk, kk.blur())
              } else {
                var kk;
                null === (kk = dk.current) || void 0 === kk || kk.focus(), dk.current = null
              }
            }), [jk]);
            const Mk = (0, Qk.useCallback)((() => {
              "hidden" === Hk ? (Jk("shown"), (0, um.e)() && xk()) : Jk("hidden")
            }), [Hk, xk]);
            return {
              hM: Hk,
              setWorld: Jk,
              toggleWorld: Mk
            }
          }({
            showAi: Ym,
            showDocs: Xm,
            showChat: Cm,
            showConsole: qh.shown,
            hideOtherRightPanels: Yh
          }),
          th = (0, Qk.useCallback)((() => {
            Kh("hidden")
          }), [Kh]),
          Bh = (0, Qk.useCallback)((() => {
            om(!1)
          }), []),
          Nh = Ym && null !== rm && kG,
          Wh = (0, Qk.useCallback)((() => {
            bm(null)
          }), []),
          [Vh, zh] = (0, Qk.useState)(null);
        (0, ck.h)("WorldCodeAiSelection", (kk => {
          bk && (zh(kk), Om(!0), qm(!1))
        }));
        const Ah = (0, Qk.useCallback)((() => {
          zh(null)
        }), []);
        (0, Qk.useEffect)((() => pQ.d.subscribeErrors((kk => {
          let {
            text: mk
          } = kk;
          (zk || null !== fm.current) && (Bm((kk => [...kk, mk].slice(-10))), Wm((kk => kk + 1)), (0, YQ.f)(mk))
        }))), [zk]), (0, Qk.useEffect)((() => {
          if (!bk || !zk || !jQ) return;
          let kk = !1;
          return (async (mk, Gk) => {
            const Qk = await (null === (mk = nQ.current) || void 0 === mk ? void 0 : mk.tryRestoreHandle());
            !kk && Qk && (ZQ(!0), null === (Gk = nQ.current) || void 0 === Gk || Gk.startWhenReady())
          })(), () => {
            kk = !0
          }
        }), [bk, zk, jQ]), (0, Qk.useEffect)((() => {
          var kk;
          bk || (null === (kk = nQ.current) || void 0 === kk || kk.stopContinuousSync(), gQ(!1), MG.current && (MG.current = !1, (0, dk.c)()))
        }), [bk, gQ]);
        const yh = (0, Qk.useCallback)((async () => {
            if (jQ && nQ.current) try {
              if (!await nQ.current.linkFolder()) return;
              ZQ(!0), await nQ.current.startWhenReady()
            } catch (kk) {
              console.error("[WorldCodeDirectorySync] Link failed", kk), UQ({
                message: nh("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [jQ, nh]),
          Fh = (0, Qk.useCallback)((async () => {
            nQ.current && await nQ.current.unlinkFolder()
          }), []),
          fh = (0, Qk.useCallback)((() => {
            jQ ? dQ ? Fh() : yh() : ak.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: Wk.d
            })
          }), [jQ, dQ, yh, Fh]),
          rh = {
            chat: Cm && Lm,
            console: qh.shown,
            worldView: "hidden" !== Oh,
            docs: Xm,
            ai: Nh
          },
          sh = RG(Dm.filter((kk => rh[kk]))),
          kc = kk => sh.includes(kk),
          mc = kc("worldView") && !(zk && null !== (0, KQ.D)(am)),
          Gc = kk => rh[kk] && !kc(kk),
          Qc = (kk, mk) => () => {
            Gc(kk) ? Fm(kk) : mk()
          },
          hc = wh && Gc("docs") ? "docs" : Eh && Gc("ai") && "ai";
        (0, Qk.useEffect)((() => {
          hc && Fm(hc)
        }), [hc]);
        const cc = (0, Ek.jsx)(JQ, {
            shown: Oh,
            inView: mc,
            setShown: Kh,
            canInsertCode: !!mG && !VG,
            unlock: zk ? BQ : NQ
          }),
          xc = (0, Ek.jsx)(Qk.Suspense, {
            fallback: (0, Ek.jsx)("div", {
              className: "DocsPanel",
              children: (0, Ek.jsx)(pk.b, {})
            }),
            children: (0, Ek.jsx)(sQ, {
              popOutDocs: Zh,
              hideDocs: jh,
              tutorialEnabled: !!mG
            })
          }),
          Hc = Nh && (0, Ek.jsx)(Qk.Suspense, {
            fallback: (0, Ek.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, Ek.jsx)(pk.b, {})
            }),
            children: (0, Ek.jsx)(kh, {
              target: rm,
              chatKey: `${CG.gameNameWithVariation}/${CG.lobbyName}/aiHelper`,
              historyKey: `${CG.gameNameWithVariation}/${CG.lobbyName}/${rm.key}`,
              schematicId: vG,
              files: rm.codeBlock ? ih : IG,
              activePath: rm.codeBlock ? RQ.c : NG,
              canEdit: !!mG && (rm.codeBlock ? !!fk.current : !VG),
              isLoaded: null !== LG,
              errors: tm,
              errorCount: Nm,
              applyFiles: rm.codeBlock ? Ph : Rh,
              submit: Th,
              testRun: vh,
              close: Sh,
              goToLine: rm.codeBlock ? Ih : Uh,
              openWorldCode: rm.codeBlock ? Dh : void 0,
              readWorldCode: rm.codeBlock ? Lh : void 0,
              viewChunk: mh,
              viewGameState: Gh,
              openTarget: mG ? ah : void 0,
              draft: Km,
              onDraftUsed: Wh,
              selection: Vh,
              onSelectionUsed: Ah
            }, rm.key)
          }),
          Jc = zk && "hidden" !== Oh,
          dc = {
            CodeEditorLight: jm,
            WorldShown: mc,
            WorldTouchControl: "touchControls" === Sm
          },
          Zc = (0, Ek.jsxs)(Ek.Fragment, {
            children: [(0, Ek.jsx)(uG.h, {
              tooltipInner: nh(GG ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: GG ? void 0 : 0,
              hideTooltip: "exportButton" === QG,
              children: (0, Ek.jsx)(DG.e, {
                tutorial: "welcome",
                step: "exportButton",
                text: nh("codeEditor:tutorialExport"),
                enabled: !!mG,
                children: (0, Ek.jsx)(Uk.k, {
                  className: "CodeEditorButton",
                  disabled: !GG,
                  onClick: () => {
                    VQ()
                  },
                  padDestructive: !0,
                  children: nh("codeEditor:exportWorld")
                })
              })
            }), GG && Date.now() < Date.UTC(2027, 0, 1) && (0, Ek.jsx)(bG, {
              onExport: VQ
            }), (0, Ek.jsx)(SQ, {
              hM: Oh,
              setWorld: Kh,
              toggleWorld: bh,
              aiShown: Nh,
              closeAi: Sh
            })]
          }),
          jc = mG && (0, Ek.jsx)(uG.h, {
            tooltipInner: nh("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === QG,
            children: (0, Ek.jsx)(DG.e, {
              tutorial: "welcome",
              step: "helpButton",
              text: nh("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, Ek.jsx)(Uk.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: nh("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, aG.e)("helpButton"), ak.NotificationProvider.showCustomPopup({
                    body: kk => (0, Ek.jsx)(wG, {
                      close: kk
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: Wk.d
                  })
                },
                children: (0, Ek.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, Ek.jsx)(uk.c, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          Mc = (0, Ek.jsxs)(Ek.Fragment, {
            children: [(0, Ek.jsx)(DG.b, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: nh("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!mG && !zk
            }), (0, Ek.jsx)(DG.b, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, Ek.jsxs)(Ek.Fragment, {
                children: [(0, Ek.jsx)("p", {
                  children: nh("codeEditor:tutorialWorldCodeWelcome")
                }), (0, Ek.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, Ek.jsx)("li", {
                    children: nh("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, Ek.jsx)("li", {
                    children: nh("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, Ek.jsx)("li", {
                    children: nh("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!mG && zk
            }), (0, Ek.jsx)(Yk, {
              peers: null !== (mk = null === LG || void 0 === LG ? void 0 : LG.peers) && void 0 !== mk ? mk : []
            }), (0, Ek.jsxs)("div", {
              className: Ck()("CodeEditorMainArea", {
                WorldCovers: mc && "expanded" === Oh,
                WorldCoversWhenNarrow: mc && "shown" === Oh
              }),
              children: [(0, Ek.jsxs)(PG, {
                panels: {
                  chat: rh.chat && {
                    content: (0, Ek.jsx)(zG, {
                      inputRef: Rm
                    }),
                    close: Bh
                  },
                  console: rh.console && {
                    content: qh.render(),
                    close: qh.close
                  },
                  worldView: rh.worldView && {
                    content: cc,
                    close: th
                  },
                  docs: rh.docs && {
                    content: xc,
                    close: wh ? void 0 : jh
                  },
                  ai: rh.ai && {
                    content: Hc,
                    close: Eh ? void 0 : Sh
                  }
                },
                worldExpanded: "expanded" === Oh,
                children: [zk && (0, Ek.jsx)(Vk, {
                  schematics: OG.assets,
                  onManageSchematic: kk => {
                    mG && ak.NotificationProvider.showCustomPopup({
                      body: mk => (0, Ek.jsx)(Um, {
                        initialPath: kk,
                        onChanged: BG,
                        onClose: mk
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: Wk.d
                    })
                  },
                  files: IG,
                  activePath: NG,
                  canEdit: !!mG,
                  directoryLinked: dQ,
                  pluginNames: null !== oh && void 0 !== oh ? oh : xh,
                  activePluginName: VG,
                  activePluginFile: FG,
                  onSelect: LQ,
                  onSelectPlugin: iQ,
                  onToggleDirectorySync: fh,
                  onCreate: kk => {
                    xQ.current = kk, Hk.gameBridge.send("sendCodeCollab", {
                      Am: ik.c.CreateFile,
                      ym: (0, ik.t)({
                        kind: "lobby",
                        path: kQ.current
                      }),
                      pj: kk
                    })
                  },
                  onRename: (kk, mk) => {
                    kQ.current === kk && (HQ.current = {
                      fromPath: kk,
                      toPath: mk
                    }, WG(mk)), Hk.gameBridge.send("sendCodeCollab", {
                      Am: ik.c.RenameFile,
                      ym: (0, ik.t)({
                        kind: "lobby",
                        path: kQ.current
                      }),
                      pj: kk,
                      qj: mk
                    })
                  },
                  onRenameFolder: (kk, mk) => {
                    const [Gk] = (0, Ik.j)([kQ.current], kk, mk);
                    Gk && (HQ.current = {
                      fromPath: Gk[0],
                      toPath: Gk[1]
                    }, WG(Gk[1])), Hk.gameBridge.send("sendCodeCollab", {
                      Am: ik.c.RenameFolder,
                      ym: (0, ik.t)({
                        kind: "lobby",
                        path: kQ.current
                      }),
                      pj: kk,
                      qj: mk
                    })
                  },
                  onDelete: PQ
                }), (0, Ek.jsx)(Qk.Suspense, {
                  fallback: (0, Ek.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, Ek.jsx)(pk.b, {})
                  }),
                  children: (0, Ek.jsx)(rQ, {
                    isLobbyCode: zk,
                    code: LG ? LG.doc : Ak.current,
                    files: zk ? IG : void 0,
                    activePath: zk ? NG : void 0,
                    pluginName: VG,
                    pluginFile: FG,
                    pluginSource: VG && FG ? null === (Gk = Kk.f[VG]) || void 0 === Gk ? void 0 : Gk.files[FG] : void 0,
                    onChange: dh,
                    canEditCode: mG,
                    setTemporaryMessage: UQ,
                    onEscape: zQ,
                    showTooltips: xm,
                    lightMode: jm,
                    collabState: LG,
                    setActiveDocReplacer: Ch,
                    showAiHints: kG && nm,
                    canAiChangeCode: ph,
                    consoleStore: gh,
                    onRemoteDocChange: kk => {
                      var mk;
                      (Ak.current = kk, zk) ? (TG((mk => ({
                        ...mk,
                        [kQ.current]: kk
                      }))), null === (mk = nQ.current) || void 0 === mk || mk.onDocTextChanged(kQ.current, kk)) : ym(kk)
                    }
                  })
                })]
              }), (0, Ek.jsx)("div", {
                className: Ck()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !cm.message,
                  CodeEditorMessageSuccess: "success" === cm.type
                }),
                children: cm.message && (0, Ek.jsx)(nk.c, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: cm.message
                })
              })]
            }), !zk && mG && fk.current && (0, Ek.jsx)(lm, {
              length: Am.length
            }), zk && mG && !VG && (0, Ek.jsx)(lm, {
              length: null !== (qk = null === (wk = IG[NG]) || void 0 === wk ? void 0 : wk.length) && void 0 !== qk ? qk : 0,
              worldCodeOtherFilesLength: (0, Ik.m)(IG, NG)
            }), (null === GQ || void 0 === GQ ? void 0 : GQ.fallback) && (0, Ek.jsx)(pm, {
              fallback: GQ.fallback,
              onGoToLine: Uh
            }), (0, Ek.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, Ek.jsx)(uG.h, {
                tooltipInner: nh(jm ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, Ek.jsx)(Uk.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: nh(jm ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    Mm(!jm)
                  },
                  children: (0, Ek.jsx)(uk.c, {
                    name: jm ? "moon" : "sun-bright"
                  })
                })
              }), (0, Ek.jsx)(uG.h, {
                tooltipInner: nh(Jc ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, Ek.jsx)(Uk.k, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    WQ(Jc), Jc && Fm("worldView")
                  },
                  padDefaultFocus: !0,
                  children: nh("codeEditor:submitCode")
                })
              }), (0, Ek.jsxs)(aQ, {
                forceOpen: HG,
                children: [(0, Ek.jsx)(DG.e, {
                  tutorial: cG,
                  step: Xm ? "hideDocsButton" : "docsButton",
                  text: nh(Xm ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!mG,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Xm && "welcome" === cG ? jh : void 0,
                  children: (0, Ek.jsx)(wQ, {
                    id: "docs",
                    shown: kc("docs"),
                    toggle: Qc("docs", (() => {
                      (0, aG.e)(Xm ? "hideDocsButton" : "docsButton"), qm(!Xm), Om(!1)
                    }))
                  })
                }), Lm && (0, Ek.jsx)(wQ, {
                  id: "chat",
                  shown: kc("chat"),
                  toggle: Qc("chat", (() => {
                    Pm.current = !Cm, om(!Cm)
                  }))
                }), gh && (0, Ek.jsx)(wQ, {
                  id: "console",
                  shown: kc("console"),
                  toggle: Qc("console", qh.toggle)
                }), (0, Ek.jsx)(wQ, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: mc,
                  toggle: Qc("worldView", bh)
                })]
              }), kG && (0, Ek.jsx)(DG.e, {
                tutorial: dG,
                step: Ym ? "hideAiHelperButton" : "aiHelperButton",
                text: nh(Ym ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === dG ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!mG,
                placement: "top",
                waitForClick: !0,
                onPrevious: Ym && "welcome" === dG ? Mh : void 0,
                children: (0, Ek.jsx)(Xh, {
                  className: "CodeEditorButton",
                  onClick: Qc("ai", (() => {
                    (0, aG.e)(Ym ? "hideAiHelperButton" : "aiHelperButton"), Om(!Ym), qm(!1)
                  })),
                  children: Ym && !Gc("ai") ? "Hide AI Helper" : eh ? "Fix error with AI" : "AI Helper"
                })
              }), (0, Ek.jsx)(uG.h, {
                tooltipInner: nh("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, Ek.jsx)(Uk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    hk.l.Ij("FormatCode")
                  },
                  children: nh("codeEditor:formatCode")
                })
              }), (0, Ek.jsx)(uG.h, {
                tooltipInner: nh("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, Ek.jsx)(Uk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Ak.current).then((() => {
                      UQ({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      UQ({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: nh("codeEditor:copyCode")
                })
              }), (0, Ek.jsx)(uG.h, {
                tooltipInner: nh(xm ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, Ek.jsx)(Uk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Jm(!xm)
                  },
                  children: nh(xm ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !zk && (0, Ek.jsx)(uG.h, {
                tooltipInner: nh("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === QG,
                children: (0, Ek.jsx)(DG.e, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: nh("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!mG,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, Ek.jsx)(Uk.B, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === QG && ((0, aG.e)("worldCodeButton"), jG.current = !0), hk.l.Ij("EditLobbyCode", {
                        pos: yk
                      })
                    },
                    children: nh("codeEditor:worldCode")
                  })
                })
              }), (zk || QQ || kG) && (0, Ek.jsx)(uG.h, {
                tooltipInner: nh("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, Ek.jsx)(Uk.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    lG(!0)
                  },
                  children: (0, Ek.jsx)(uk.c, {
                    name: "ellipsis"
                  })
                })
              })]
            }), gG && (0, Ek.jsx)(Dk.e, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                lG(!1)
              },
              body: (0, Ek.jsx)(SG, {
                engine: QQ,
                onSetEngine: Jh,
                aiHints: kG ? {
                  shown: nm,
                  setShown: em
                } : null,
                isWorldCode: zk,
                variation: oG ? {
                  name: eG,
                  setName: XG,
                  reload: FQ
                } : null
              })
            })]
          });
        return zk ? bk && (0, Ek.jsxs)(bQ.d, {
          className: Ck()("CodeEditorBg", dc),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, Ek.jsx)(tQ.g, {
            children: (0, Ek.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [Zc, jc]
            })
          }), Mc]
        }) : (0, Ek.jsxs)(ek.b, {
          className: Ck()("CodeEditorBg", dc),
          close: uQ,
          escDoesExit: !1,
          show: bk,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, Ek.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, Ek.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, Ek.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: Zc
            }), (0, Ek.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [jc, (0, Ek.jsx)(uG.h, {
                tooltipInner: nh("codeEditor:closeTooltip"),
                children: (0, Ek.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    uQ()
                  },
                  children: (0, Ek.jsx)(Uk.g, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), Mc]
        })
      }))
  },
  42596: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk,
      e: () => Zk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1913),
      Hk = Gk(1322);
    const Jk = 200,
      dk = 160;

    function Zk() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function jk(kk) {
      let {
        side: mk,
        defaultSize: Gk,
        covers: hk,
        onClose: Zk,
        className: jk,
        children: Mk
      } = kk;
      const nk = (0, Qk.useRef)(null),
        [ek, Xk] = (0, Qk.useState)(null),
        [Uk, gk] = (0, Qk.useState)(Gk);
      Uk !== Gk && (gk(Gk), Xk(null));
      const lk = (0, Qk.useRef)(null),
        pk = "top" === mk || "bottom" === mk,
        qk = kk => pk ? kk.clientY : kk.clientX,
        Ck = () => {
          lk.current = null
        };
      return (0, Hk.jsxs)("div", {
        ref: nk,
        className: ck()("ResizableSidePanel", mk && `ResizableSidePanel-${mk}`, jk, {
          Covers: "always" === hk,
          CoversWhenNarrow: "narrow" === hk,
          Dragged: null !== ek
        }),
        style: {
          [pk ? "height" : "width"]: null !== ek && void 0 !== ek ? ek : Gk
        },
        children: [Mk, mk && (0, Hk.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": pk ? "horizontal" : "vertical",
          onPointerDown: kk => {
            if (0 !== kk.button) return;
            kk.preventDefault();
            const mk = nk.current,
              Gk = Array.from(mk.parentElement.children).reduce(((kk, Gk) => {
                const Qk = getComputedStyle(Gk);
                if (Gk === mk || "0" === Qk.flexGrow) return kk;
                const hk = pk ? Qk.minHeight : Qk.minWidth,
                  ck = parseFloat(hk);
                "auto" === hk || hk.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${hk} isn't a length, so it may be squeezed`);
                const xk = Math.max(dk, ck || 0);
                return kk + Math.max(0, (kk => pk ? kk.clientHeight : kk.clientWidth)(Gk) - xk)
              }), 0),
              Qk = pk ? mk.offsetHeight : mk.offsetWidth,
              hk = Math.min(Jk, Qk),
              ck = Math.max(hk, Qk + Gk);
            lk.current = {
              start: qk(kk),
              startSize: Qk,
              minSize: hk,
              maxSize: ck
            }, kk.currentTarget.setPointerCapture(kk.pointerId)
          },
          onPointerMove: kk => {
            const Gk = lk.current;
            if (!Gk) return;
            const Qk = "right" === mk || "bottom" === mk ? Gk.start - qk(kk) : qk(kk) - Gk.start;
            Xk(Math.min(Gk.maxSize, Math.max(Gk.minSize, Gk.startSize + Qk)))
          },
          onPointerUp: Ck,
          onPointerCancel: Ck,
          onLostPointerCapture: Ck
        }), Zk && (0, Hk.jsx)(xk.g, {
          className: "ResizableSidePanelClose",
          onClick: Zk
        })]
      })
    }
  },
  42605: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    var Qk = Gk(42496);

    function hk(kk, mk) {
      var Gk;
      const Qk = ck(kk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        hk = null === (Gk = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(Qk)) || void 0 === Gk ? void 0 : Gk[1],
        xk = hk && void 0 !== mk ? function(kk, mk) {
          const Gk = mk.replace(/[$.]/g, "\\$&"),
            Qk = new RegExp(`(^|[^\\w$.])${Gk}\\s*\\(`),
            hk = kk.split("\n").flatMap(((kk, mk) => Qk.test(kk) ? [mk + 1] : []));
          return 1 === hk.length ? hk[0] : void 0
        }(mk, hk) : void 0;
      return xk ? {
        text: ck(kk, !1),
        line: xk
      } : {
        text: Qk
      }
    }

    function ck(kk, mk) {
      const Gk = kk.replace(Qk.k, ""),
        [hk, ...ck] = Gk.split("\n"),
        {
          when: xk,
          rest: Hk
        } = function(kk) {
          const mk = /^Error in world code init:\s*/.exec(kk);
          if (mk) return {
            when: "when your world started",
            rest: kk.slice(mk[0].length)
          };
          const Gk = /^World code (?:error|could not start):\s*/.exec(kk);
          if (Gk) return {
            when: "",
            rest: kk.slice(Gk[0].length)
          };
          const Qk = /^World code (\w+):\s*/.exec(kk);
          return Qk ? {
            when: `in ${Qk[1]}`,
            rest: kk.slice(Qk[0].length)
          } : {
            when: "",
            rest: kk
          }
        }(hk.trim()),
        Jk = xk && mk ? ` ${xk}` : "",
        dk = /(?:ApiError:\s*)?(\w+) didn't work/.exec(Hk);
      if (dk) {
        var Zk, jk, Mk, nk, ek;
        const kk = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Zk = null === (jk = ck[0]) || void 0 === jk ? void 0 : jk.trim()) && void 0 !== Zk ? Zk : ""),
          mk = null === (Mk = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (nk = null === (ek = ck[1]) || void 0 === ek ? void 0 : ek.trim()) && void 0 !== nk ? nk : "")) || void 0 === Mk ? void 0 : Mk[1],
          Gk = mk ? function(kk) {
            const mk = kk.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(mk) || !/^[a-z]/i.test(mk) ? mk : `${/^[aeiou]/i.test(mk)?"an":"a"} ${mk}`
          }(mk) : void 0;
        return Gk && null !== kk && void 0 !== kk && kk[3] ? `api.${dk[1]} needs ${Gk}, but it got ${kk[3]}${Jk}.` : kk ? `api.${dk[1]} couldn't use its ${Xk=Number(kk[1]),1===Xk?"first":2===Xk?"second":3===Xk?"third":4===Xk?"fourth":`#${Xk}`} argument${Jk}.${Gk?` It needs ${Gk}.`:""}` : `api.${dk[1]} didn't work${Jk}.`
      }
      var Xk;
      const Uk = /TypeError:\s*(?:(.+?) is )?not a function/.exec(Hk);
      if (Uk) return Uk[1] ? `${Uk[1]} isn't a function${Jk}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Jk}. Check each name it calls is spelt exactly right.`;
      const gk = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(Hk);
      if (gk) return `${gk[1]} isn't defined${Jk}. Check the spelling, or create it before using it.`;
      const lk = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(Hk);
      if (lk) {
        var pk;
        const kk = null !== (pk = lk[1]) && void 0 !== pk ? pk : lk[3];
        return `Your code tried to read${kk?` .${kk}`:" something"} from ${lk[2]}${Jk}: a value it expected wasn't there.`
      }
      const qk = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(Hk);
      if (qk) {
        var Ck;
        const kk = null !== (Ck = qk[1]) && void 0 !== Ck ? Ck : qk[3];
        return `Your code tried to set ${kk?`.${kk}`:"something"} on ${qk[2]}${Jk}: a value it expected wasn't there.`
      }
      const Rk = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(Hk);
      if (Rk) {
        const [, kk, mk, Gk] = Rk, {
          thing: Qk,
          kind: hk
        } = function(kk, mk) {
          return "string" === kk ? {
            thing: `the text "${mk}"`,
            kind: "text"
          } : "boolean" === kk ? {
            thing: `the value ${mk}`,
            kind: "true or false"
          } : {
            thing: `the number ${mk}`,
            kind: "a number"
          }
        }(mk, Gk);
        return `Your code tried to give ${Qk} a .${kk}${Jk}, but ${hk} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(Hk) ? `A function kept calling itself and never stopped${Jk}.` : `Your code hit an error${Jk}: ${Hk.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42568: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      e: () => Hk,
      f: () => xk
    });
    var Qk = Gk(42570),
      hk = Gk(42576),
      ck = Gk(1322);
    const xk = new Qk.e("aiHelperMistralSafetyCheck"),
      Hk = new hk.b((() => {
        xk.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: kk
          } = await Gk.e(192).then((() => Gk(10268)));
          return (0, ck.jsx)(kk, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            xk.set(!1)
          }
        }
      });
    async function Jk() {
      return null !== await xk.refresh() ? xk.get() : null === xk.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Hk.ask(), xk.get())
    }
  },
  42576: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(42533);
    class hk {
      constructor(kk, mk) {
        this.accept = kk, this.popup = mk, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var kk, mk;
          const [{
            NotificationProvider: ck
          }, xk] = await Promise.all([Promise.resolve().then((() => Gk(1757))), this.popup.notice()]), Hk = ck.showPromptPopup({
            title: this.popup.title,
            subtitle: xk,
            confirmText: this.popup.confirmText,
            cancelText: null !== (kk = null === (mk = this.popup.optOut) || void 0 === mk ? void 0 : mk.cancelText) && void 0 !== kk ? kk : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: Qk.d
          });
          this.closePopup = Hk.tearDownNotification;
          const Jk = await Hk.getResult();
          if (!0 === Jk) this.accept();
          else if (!1 === Jk) {
            var hk;
            null === (hk = this.popup.optOut) || void 0 === hk || hk.decline()
          }
          return !0 === Jk
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42636: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      e: () => Qk
    });
    const Qk = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function hk(kk, mk, Gk) {
      return {
        key: kk,
        label: `Code block at ${mk.join(", ")}`,
        codeBlock: !0,
        pos: mk,
        canChangePos: Gk
      }
    }
  },
  42632: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      f: () => ck,
      i: () => xk,
      k: () => hk
    });
    const Qk = "code block",
      hk = "World Code/";

    function ck(kk) {
      return kk.trim().toLowerCase().startsWith(hk.toLowerCase())
    }

    function xk(kk) {
      return kk.trim().slice(hk.length).replace(/^\.?\//, "")
    }
  },
  42570: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      i: () => Zk
    });
    var Qk = Gk(68),
      hk = Gk(27),
      ck = Gk(39);
    let xk = null;
    async function Hk() {
      var kk, mk;
      return xk ??= Promise.resolve().then((() => Gk(1362))).then((kk => kk.userContextManager)), null !== (kk = null === (mk = (await xk).peekCurrentUserContextOwner()) || void 0 === mk ? void 0 : mk.whamm) && void 0 !== kk ? kk : null
    }
    class Jk {
      constructor(kk) {
        this.storageKey = kk, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = kk => (this.listen(), this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        })
      }
      get() {
        var kk, mk;
        return null === this.player ? null : null !== (kk = null !== (mk = this.unsaved.get(this.player)) && void 0 !== mk ? mk : this.readAnswers()[this.player]) && void 0 !== kk ? kk : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const kk = this.accountChanges,
          mk = await Hk().catch((kk => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, kk), null)));
        return null !== mk && mk !== this.player && kk === this.accountChanges && (this.player = mk, this.notify()), this.get()
      }
      set(kk) {
        null !== this.player ? (ck.j.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: kk
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, kk), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const kk = ck.j.getItem(this.storageKey);
        return null !== kk && "object" === typeof kk ? kk : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), hk.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }

    function dk(kk) {
      return {
        answer: kk.get(),
        hasPlayer: null !== kk.getPlayer()
      }
    }

    function Zk(kk) {
      const [mk, Gk] = (0, Qk.useState)((() => dk(kk)));
      return (0, Qk.useEffect)((() => {
        const mk = kk.subscribe((() => {
          Gk(dk(kk))
        }));
        return kk.refresh(), mk
      }), [kk]), mk
    }
  },
  42581: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      i: () => dk,
      k: () => Zk,
      l: () => ek,
      p: () => jk,
      r: () => Jk,
      v: () => Mk,
      w: () => nk,
      y: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(39),
      ck = Gk(110);
    class xk {
      constructor(kk, mk, Gk) {
        let Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = kk, this.defaultValue = mk, this.parse = Gk, this.canChange = Qk, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var kk;
          null === this.value && (this.value = null !== (kk = this.parse(hk.j.getItem(this.storageKey))) && void 0 !== kk ? kk : this.defaultValue);
          return this.value
        }, this.set = kk => {
          this.value = kk, hk.j.setItem(this.storageKey, kk);
          for (const mk of this.listeners) mk(kk)
        }
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    }

    function Hk(kk) {
      return "boolean" === typeof kk ? kk : null
    }
    const Jk = new xk("codeEditorLightMode", !1, Hk),
      dk = new xk("codeEditorAiHints", !0, Hk),
      Zk = new xk("codeEditorAiKeySafetyCheck", !0, Hk, ck.featureFlags.isOwnTopLevelSite),
      jk = new xk("codeEditorErrorNotes", !0, Hk),
      Mk = new xk("codeEditorLogNotes", !1, Hk),
      nk = new xk("codeEditorWhatRan", !1, Hk),
      ek = new xk("codeEditorConsoleShown", !0, Hk);

    function Xk(kk) {
      const [mk, Gk] = (0, Qk.useState)(kk.get);
      return (0, Qk.useEffect)((() => {
        const mk = kk.subscribe(Gk);
        return Gk(kk.get()), mk
      }), [kk]), [mk, kk.set]
    }
  },
  42533: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = "CodeEditorPopup"
  },
  42590: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk,
      f: () => Jk
    });
    var Qk = Gk(1757),
      hk = Gk(42568),
      ck = Gk(42581),
      xk = Gk(42533);

    function Hk(kk, mk, Gk) {
      kk ? Gk(!0) : Qk.NotificationProvider.showPromptPopup({
        title: mk,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: xk.d
      }).getResult().then((kk => {
        !0 === kk && Gk(!1)
      }))
    }

    function Jk(kk) {
      Hk(kk, "aiHelperSafetyCheck:offWarning", (kk => {
        hk.f.set(kk)
      }))
    }

    function dk(kk) {
      Hk(kk, "codeEditorAiKeySafetyCheck:offWarning", ck.k.set)
    }
  },
  42611: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk,
      g: () => ck,
      k: () => xk
    });
    var Qk = Gk(42496);

    function hk(kk, mk) {
      return "errors" === mk ? (0, Qk.l)(kk.kind) : "logs" !== mk || ("log" === kk.kind || "result" === kk.kind)
    }

    function ck(kk) {
      return "pending" === kk.verdict
    }

    function xk(kk) {
      return kk.findLast((kk => !ck(kk)))
    }
  },
  42622: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck
    });
    var Qk = Gk(42496);

    function hk(kk) {
      var mk;
      let {
        kind: Gk,
        text: Qk,
        callback: hk,
        codeBlock: ck,
        location: xk
      } = kk;
      return JSON.stringify([Gk, null !== hk && void 0 !== hk ? hk : null, null !== ck && void 0 !== ck ? ck : null, xk ? [xk.path, xk.line, null !== (mk = xk.column) && void 0 !== mk ? mk : null] : null, Qk])
    }
    class ck {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(kk, mk, Gk, ck, xk, Hk) {
        var Jk, dk;
        const Zk = function(kk, mk) {
            return "log" === kk ? mk.replace(/^Log: /, "") : "error" === kk ? mk.replace(Qk.k, "") : mk
          }(Gk.kind, ck),
          jk = null !== (Jk = Gk.repeats) && void 0 !== Jk ? Jk : 1,
          Mk = null === (dk = Gk.codeBlock) || void 0 === dk ? void 0 : dk.pos,
          nk = hk({
            kind: Gk.kind,
            text: Zk,
            callback: Gk.callback,
            codeBlock: Mk,
            location: Gk.location
          }),
          ek = this.outputRunEntryIds.get(nk),
          Xk = void 0 === ek ? -1 : kk.findIndex((kk => kk.id === ek));
        if (-1 !== Xk) {
          const Gk = {
            ...kk[Xk],
            count: kk[Xk].count + jk,
            lastAt: Hk
          };
          return {
            entries: [...kk.slice(0, Xk), Gk, ...kk.slice(Xk + 1)],
            runs: mk
          }
        }
        const Uk = {
          id: this.nextEntryId++,
          kind: Gk.kind,
          text: Zk,
          ...void 0 !== Gk.callback ? {
            callback: Gk.callback
          } : {},
          ...Mk ? {
            codeBlock: Mk
          } : {},
          ...Gk.location ? {
            location: Gk.location
          } : {},
          count: jk,
          lastAt: Hk,
          runId: xk
        };
        if (this.outputRunEntryIds.set(nk, Uk.id), kk.length < 500) return {
          entries: [...kk, Uk],
          runs: mk
        };
        const gk = [...kk, Uk],
          lk = gk.findIndex((kk => {
            let {
              kind: mk
            } = kk;
            return !(0, Qk.l)(mk)
          })),
          pk = -1 === lk ? 0 : lk,
          qk = gk[pk],
          Ck = [...gk.slice(0, pk), ...gk.slice(pk + 1)],
          Rk = hk(qk);
        return this.outputRunEntryIds.get(Rk) === qk.id && this.outputRunEntryIds.delete(Rk), {
          entries: Ck,
          runs: mk.filter((kk => kk.id >= Ck[0].runId))
        }
      }
    }
  },
  42613: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      d: () => Zk
    });
    var Qk = Gk(42496),
      hk = Gk(5656),
      ck = Gk(42122),
      xk = Gk(42622),
      Hk = Gk(42611),
      Jk = Gk(42629);
    const dk = 2e4;
    const Zk = new class {
      constructor(kk) {
        this.deps = kk, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new xk.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), this.listen(), () => {
          this.listeners.delete(kk), this.stopIfUnheard()
        }), this.subscribeErrors = kk => (this.errorListeners.add(kk), this.listen(), () => {
          this.errorListeners.delete(kk), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), dk)
      }
      clear() {
        var kk, mk;
        this.entryMerger.forgetRepeats();
        const Gk = null !== (kk = null === (mk = (0, Hk.k)(this.state.runs)) || void 0 === mk ? void 0 : mk.id) && void 0 !== kk ? kk : 0,
          Qk = this.state.runs.filter((kk => kk.id >= Gk));
        this.setState({
          ...this.state,
          entries: [],
          runs: Qk
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((kk => {
          this.addLine(kk)
        })), this.deps.source.subscribeActivity((kk => {
          this.addActivity(kk)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const kk of this.stopListening) kk();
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
      withoutEmptyRuns(kk) {
        const mk = (0, Hk.k)(this.state.runs),
          Gk = new Set(this.state.entries.map((kk => kk.runId)));
        return kk.filter((kk => (0, Hk.g)(kk) || kk === mk || Gk.has(kk.id)))
      }
      addRun(kk, mk) {
        this.armLeave();
        const Gk = "pending" === kk,
          Qk = this.withoutEmptyRuns(this.state.runs),
          hk = Qk.findIndex(Hk.g),
          ck = Gk || -1 === hk ? Qk.length : hk,
          xk = ck === Qk.length ? this.nextRunId : Qk[ck].id;
        this.nextRunId++;
        const Jk = {
            id: xk,
            startedAt: this.deps.now(),
            verdict: kk,
            callbacks: [],
            mine: mk
          },
          dk = Qk.slice(ck).map((kk => ({
            ...kk,
            id: kk.id + 1
          }))),
          Zk = [...Qk.slice(0, ck), Jk, ...dk];
        return Gk ? this.setState({
          ...this.state,
          runs: Zk
        }) : this.beginOutputRun(Zk, kk), xk
      }
      beginOutputRun(kk, mk) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: kk,
          activity: "notStarted" === mk ? this.state.activity : null
        })
      }
      updateRun(kk, mk) {
        const Gk = this.state.runs.map((Gk => Gk.id === kk ? {
          ...Gk,
          ...mk
        } : Gk));
        this.setState({
          ...this.state,
          runs: Gk
        })
      }
      answerRun(kk) {
        var mk, Gk, Qk;
        const hk = this.state.runs.at(-1),
          ck = (null === hk || void 0 === hk ? void 0 : hk.id) === this.lateRunId && "unchanged" === hk.verdict && this.deps.now() - hk.startedAt < 6e4,
          xk = null !== (mk = this.state.runs.findLast(Hk.g)) && void 0 !== mk ? mk : ck ? hk : void 0;
        if (!xk) return null;
        this.lateRunId = null;
        const Jk = null !== (Gk = null === (Qk = (0, Hk.k)(this.state.runs)) || void 0 === Qk ? void 0 : Qk.callbacks) && void 0 !== Gk ? Gk : [];
        return this.beginOutputRun(this.state.runs.map((mk => mk === xk ? {
          ...mk,
          verdict: kk,
          callbacks: []
        } : (0, Hk.g)(mk) ? {
          ...mk,
          verdict: "unchanged",
          callbacks: Jk
        } : mk)), kk), xk.id
      }
      settleUnansweredRuns() {
        var kk, mk;
        const Gk = this.deps.now(),
          Qk = this.state.runs.filter((kk => (0, Hk.g)(kk) && Gk - kk.startedAt >= dk));
        if (0 === Qk.length) {
          const kk = this.state.runs.find(Hk.g);
          return void(kk && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), kk.startedAt + dk - Gk))
        }
        const hk = null !== (kk = null === (mk = (0, Hk.k)(this.state.runs)) || void 0 === mk ? void 0 : mk.callbacks) && void 0 !== kk ? kk : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = Qk[Qk.length - 1].id;
        const ck = this.state.runs.map((kk => Qk.includes(kk) ? {
          ...kk,
          verdict: "unchanged",
          callbacks: hk
        } : kk));
        this.setState({
          ...this.state,
          runs: ck
        })
      }
      followLoad(kk, mk) {
        var Gk;
        const Qk = this.outputLoad;
        if (null !== Qk && kk <= Qk.load && (null !== Qk.runId || !mk)) return this.outputLoad = {
          ...Qk,
          started: Qk.started || mk
        }, this.outputLoad;
        const hk = null === Qk && !mk && !this.state.runs.some(Hk.g) ? null : null !== (Gk = this.answerRun("running")) && void 0 !== Gk ? Gk : this.addRun("running", !1);
        return this.outputLoad = {
          load: kk,
          runId: hk,
          started: mk
        }, this.outputLoad
      }
      addLine(kk) {
        var mk;
        let {
          content: Gk,
          worldCodeOutput: ck
        } = kk;
        if (!ck) return;
        this.armLeave();
        const xk = void 0 === ck.load ? null : this.followLoad(ck.load, "started" === ck.kind);
        if ("started" === ck.kind) {
          var Jk;
          if (xk && null !== xk.runId) this.updateRun(xk.runId, {
            verdict: "running",
            callbacks: null !== (Jk = ck.callbacks) && void 0 !== Jk ? Jk : [],
            mine: !0 === ck.submittedByYou
          });
          return
        }
        const dk = "notStarted" === ck.kind || "error" === ck.kind && ck.callback === Qk.i;
        xk && null !== xk.runId && dk && !xk.started ? this.updateRun(xk.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== ck.kind || null !== (null === xk || void 0 === xk ? void 0 : xk.runId) && (xk || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Zk = (0, hk.g)(Gk),
          jk = (0, Hk.k)(this.state.runs),
          Mk = null !== (mk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== mk ? mk : 0,
          nk = (0, Qk.l)(ck.kind),
          {
            entries: ek,
            runs: Xk
          } = this.entryMerger.add(this.state.entries, this.state.runs, ck, Zk, Mk, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: ek,
            runs: Xk
          }), nk) {
          var Uk;
          const kk = {
            text: Zk,
            runId: Mk,
            mine: null !== (Uk = null === jk || void 0 === jk ? void 0 : jk.mine) && void 0 !== Uk && Uk
          };
          for (const mk of this.errorListeners) mk(kk)
        }
      }
      addActivity(kk) {
        let {
          load: mk,
          windowMs: Gk,
          callbacks: Qk
        } = kk;
        if (this.armLeave(), this.followLoad(mk, !1).load !== mk) return;
        const hk = this.deps.now(),
          ck = {
            windowMs: Gk,
            callbacks: Qk.map((kk => {
              let {
                callback: mk,
                runs: Gk,
                recentRuns: Qk,
                errors: ck,
                ms: xk,
                lastRanMsAgo: Hk
              } = kk;
              return {
                callback: mk,
                runs: Gk,
                recentRuns: Qk,
                errors: ck,
                ms: xk,
                lastRanAt: null === Hk ? null : hk - Hk
              }
            })).sort(((kk, mk) => kk.callback.localeCompare(mk.callback)))
          };
        this.setState({
          ...this.state,
          activity: ck
        })
      }
      setState(kk) {
        this.state = kk;
        for (const mk of this.listeners) mk()
      }
    }({
      source: new Jk.b,
      onNextLeave: ck.d,
      now: Date.now,
      setTimeout: (kk, mk) => {
        window.setTimeout(kk, mk)
      }
    })
  },
  42629: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(27);
    class hk {
      subscribeChat(kk) {
        return (0, Qk.n)("chat", kk)
      }
      subscribeActivity(kk) {
        return (0, Qk.n)("worldCodeCallbackActivity", kk)
      }
      subscribeRuns(kk) {
        return (0, Qk.n)("codeBlockRun", kk)
      }
    }
  },
  42550: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Ik,
      D: () => Mk,
      F: () => ak,
      I: () => Lk,
      M: () => ik,
      N: () => Dk,
      b: () => ek,
      c: () => Jk,
      e: () => Xk,
      g: () => Tk,
      k: () => Hk,
      o: () => Zk,
      q: () => nk,
      u: () => Uk,
      w: () => qk,
      z: () => vk
    });
    var Qk = Gk(4243),
      hk = Gk(42541);
    const ck = "bloxd-world-code-directory-sync",
      xk = "handles",
      Hk = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Jk(kk, mk) {
      return `${kk}::${mk}`
    }
    const dk = new Set(["node_modules", ".git"]);

    function Zk() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function jk() {
      return new Promise(((kk, mk) => {
        const Gk = indexedDB.open(ck, 1);
        Gk.onupgradeneeded = () => {
          const kk = Gk.result;
          kk.objectStoreNames.contains(xk) || kk.createObjectStore(xk)
        }, Gk.onsuccess = () => {
          kk(Gk.result)
        }, Gk.onerror = () => {
          var kk;
          mk(null !== (kk = Gk.error) && void 0 !== kk ? kk : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function Mk(kk, mk) {
      const Gk = await jk();
      try {
        await new Promise(((Qk, hk) => {
          const ck = Gk.transaction(xk, "readwrite");
          ck.objectStore(xk).put(mk, kk), ck.oncomplete = () => {
            Qk()
          }, ck.onerror = () => {
            var kk;
            hk(null !== (kk = ck.error) && void 0 !== kk ? kk : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Gk.close()
      }
    }
    async function nk(kk) {
      const mk = await jk();
      try {
        return await new Promise(((Gk, Qk) => {
          const hk = mk.transaction(xk, "readonly").objectStore(xk).get(kk);
          hk.onsuccess = () => {
            var kk;
            Gk(null !== (kk = hk.result) && void 0 !== kk ? kk : null)
          }, hk.onerror = () => {
            var kk;
            Qk(null !== (kk = hk.error) && void 0 !== kk ? kk : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        mk.close()
      }
    }
    async function ek(kk) {
      const mk = await jk();
      try {
        await new Promise(((Gk, Qk) => {
          const hk = mk.transaction(xk, "readwrite");
          hk.objectStore(xk).delete(kk), hk.oncomplete = () => {
            Gk()
          }, hk.onerror = () => {
            var kk;
            Qk(null !== (kk = hk.error) && void 0 !== kk ? kk : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        mk.close()
      }
    }
    async function Xk(kk) {
      const mk = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await kk.queryPermission(mk) || "granted" === await kk.requestPermission(mk)
    }
    async function Uk(kk) {
      if (!Zk()) return null;
      try {
        const mk = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await Mk(kk, mk), mk
      } catch (mk) {
        if (function(kk) {
            return kk instanceof DOMException && "AbortError" === kk.name
          }(mk)) return null;
        throw mk
      }
    }

    function gk(kk) {
      return kk.startsWith(".") || dk.has(kk)
    }

    function lk(kk) {
      if (!kk) return !0;
      const mk = kk.split("/");
      for (const Gk of mk)
        if ("" === Gk || "." === Gk || ".." === Gk) return !1;
      return !0
    }
    async function pk(kk, mk, Gk) {
      for await (const [ck, xk] of kk.entries()) {
        if ("directory" === xk.kind) {
          if (gk(ck)) continue;
          const kk = mk ? `${mk}/${ck}` : ck;
          if (!lk(kk)) continue;
          await pk(xk, kk, Gk);
          continue
        }
        const kk = mk ? `${mk}/${ck}` : ck;
        if (!(0, Qk.n)(kk) && !(0, hk.e)(kk)) continue;
        const Hk = await xk.getFile();
        Gk[kk] = (0, hk.e)(kk) ? await Sk(Hk) : await Hk.text()
      }
    }
    async function qk(kk) {
      const mk = {};
      return await pk(kk, "", mk), mk
    }

    function Ck(kk) {
      return !(!kk || kk !== kk.trim() || kk.startsWith("/") || kk.includes("\\") || kk.includes("\0")) && lk(kk)
    }
    async function Rk(kk, mk, Gk) {
      const Qk = mk.split("/"),
        hk = Qk[Qk.length - 1];
      let ck = kk;
      for (let xk = 0; xk < Qk.length - 1; xk++) ck = await ck.getDirectoryHandle(Qk[xk], {
        create: Gk
      });
      return {
        dir: ck,
        fileName: hk
      }
    }
    async function Pk(kk, mk, Gk) {
      if (!Ck(mk)) throw new Error(`Refusing to write unsafe path: ${mk}`);
      const {
        dir: Qk,
        fileName: hk
      } = await Rk(kk, mk, !0), ck = await Qk.getFileHandle(hk, {
        create: !0
      }), xk = await ck.createWritable();
      await xk.write(Gk), await xk.close()
    }
    async function Lk(kk, mk, Gk) {
      const Qk = await async function(kk, mk) {
        if (!Ck(mk)) return null;
        try {
          const {
            dir: Gk,
            fileName: Qk
          } = await Rk(kk, mk, !1), hk = await Gk.getFileHandle(Qk), ck = await hk.getFile();
          return await ck.text()
        } catch (Gk) {
          if (Gk instanceof DOMException && ("NotFoundError" === Gk.name || "NotAllowedError" === Gk.name)) return null;
          throw Gk
        }
      }(kk, mk);
      Qk !== Gk && await Pk(kk, mk, Gk)
    }
    async function ik(kk, mk, Gk) {
      if (!(0, Qk.n)(mk) && !(0, hk.e)(mk)) throw new Error(`Refusing to write non-allowlisted path: ${mk}`);
      if ((0, hk.e)(mk)) {
        if (await uk(kk, mk) === Hk) throw new Error(`Move the binary schematic ${mk} outside the linked folder before syncing its placeholder`)
      }
      await Pk(kk, mk, Gk)
    }
    async function Ik(kk, mk) {
      if (!Ck(mk)) throw new Error(`Refusing to remove unsafe path: ${mk}`);
      try {
        const {
          dir: Gk,
          fileName: Qk
        } = await Rk(kk, mk, !1);
        await Gk.removeEntry(Qk)
      } catch (Gk) {
        if (Gk instanceof DOMException && ("NotFoundError" === Gk.name || "NotAllowedError" === Gk.name)) return;
        throw Gk
      }
    }
    async function Tk(kk, mk) {
      if (!Ck(mk)) return null;
      try {
        const Gk = mk.split("/");
        let Qk = kk;
        for (const kk of Gk) Qk = await Qk.getDirectoryHandle(kk);
        return Qk
      } catch (Gk) {
        if (Gk instanceof DOMException && ("NotFoundError" === Gk.name || "NotAllowedError" === Gk.name)) return null;
        throw Gk
      }
    }
    async function vk(kk, mk) {
      if ((0, Qk.n)(mk) || (0, hk.e)(mk)) {
        if ((0, hk.e)(mk)) {
          if (await uk(kk, mk) === Hk) throw new Error(`Refusing to remove a binary schematic: ${mk}`)
        }
        await Ik(kk, mk)
      }
    }
    async function Sk(kk) {
      if (kk.size > 64) return Hk;
      const mk = await kk.text();
      return Array.from(mk).some((kk => {
        const mk = kk.charCodeAt(0);
        return mk < 9 || mk > 13 && mk < 32 || 65533 === mk
      })) ? Hk : mk
    }
    async function uk(kk, mk) {
      try {
        const {
          dir: Gk,
          fileName: Qk
        } = await Rk(kk, mk, !1);
        return await Sk(await (await Gk.getFileHandle(Qk)).getFile())
      } catch (Gk) {
        if (Gk instanceof DOMException && "NotFoundError" === Gk.name) return null;
        throw Gk
      }
    }
    async function Dk(kk, mk) {
      const Gk = await qk(kk);
      for (const Qk of Object.keys(Gk)) Qk in mk || (0, hk.e)(Qk) || await vk(kk, Qk);
      for (const [ck, xk] of Object.entries(mk))((0, Qk.n)(ck) || (0, hk.e)(ck)) && await ik(kk, ck, xk)
    }

    function ak(kk, mk) {
      var Gk, Qk;
      let hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ck = null !== (Gk = hk.debounceMs) && void 0 !== Gk ? Gk : 300,
        xk = null !== (Qk = hk.pollMs) && void 0 !== Qk ? Qk : 1e3;
      let Hk = !1,
        Jk = null,
        dk = null,
        Zk = null;
      const jk = () => {
          Hk || (Jk && clearTimeout(Jk), Jk = setTimeout((() => {
            Jk = null, Mk()
          }), ck))
        },
        Mk = async () => {
          if (!Hk) try {
            if (!await Xk(kk, "readwrite")) return;
            const Gk = await qk(kk);
            Hk || mk(Gk)
          } catch (Gk) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Gk)
          }
        };
      Mk();
      const nk = window.FileSystemObserver;
      if (nk) try {
        Zk = new nk((() => {
          jk()
        })), Zk.observe(kk, {
          recursive: !0
        })
      } catch (ek) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", ek), Zk = null
      }
      return Zk || (dk = setInterval((() => {
        jk()
      }), xk)), () => {
        Hk = !0, Jk && clearTimeout(Jk), dk && clearInterval(dk), Zk && Zk.disconnect()
      }
    }
  },
  42152: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => lk
    });
    var Qk = Gk(1500),
      hk = Gk(68),
      ck = Gk(87),
      xk = Gk(1424),
      Hk = Gk(1291),
      Jk = Gk.n(Hk),
      dk = Gk(2300),
      Zk = Gk(1807),
      jk = Gk(1513),
      Mk = Gk(1935),
      nk = Gk(2202),
      ek = Gk(1931),
      Xk = Gk(1909),
      Uk = Gk(1322);
    const gk = 14;

    function lk(kk) {
      let {
        className: mk,
        triggerElementRef: Gk,
        options: Hk
      } = kk;
      const {
        t: lk
      } = (0, xk.F)(), [pk, qk] = (0, hk.useState)(!1), [Ck, Rk] = (0, hk.useState)({
        x: 0,
        y: 0
      }), Pk = (0, hk.useRef)(null);
      (0, hk.useEffect)((() => {
        let kk = null;
        const mk = mk => {
            kk = {
              x: mk.clientX,
              y: mk.clientY
            }
          },
          Qk = mk => {
            if (null === kk || !(0, ek.d)(kk, mk)) return;
            kk = null;
            const Gk = gk * (0, dk.getRemInPx)();
            Rk({
              x: Math.min(mk.clientX, window.innerWidth - Gk - 5),
              y: mk.clientY
            }), qk((kk => !kk))
          },
          hk = kk => {
            var mk;
            null !== (mk = Pk.current) && void 0 !== mk && mk.contains(kk.relatedTarget) || qk(!1)
          },
          ck = Gk.current;
        return ck.addEventListener("pointerdown", mk), ck.addEventListener("pointerup", Qk), ck.addEventListener("mouseleave", hk), () => {
          ck.removeEventListener("pointerdown", mk), ck.removeEventListener("pointerup", Qk), ck.removeEventListener("mouseleave", hk)
        }
      }), [Gk]), (0, hk.useEffect)((() => {
        if (pk) return (0, nk.b)("pointerdown", (kk => {
          !Pk.current || Pk.current.contains(kk.target) || Gk.current.contains(kk.target) || qk(!1)
        }))
      }), [pk, Gk]), (0, hk.useLayoutEffect)((() => {
        if (!pk || !Pk.current) return;
        const kk = Pk.current.getBoundingClientRect().height,
          mk = Math.max(5, window.innerHeight - kk - 5);
        Ck.y > mk && Rk({
          x: Ck.x,
          y: mk
        })
      }), [pk, Ck]), (0, jk.w)("popup", Pk, (() => {
        qk(!1)
      }), pk);
      const Lk = Hk.filter((kk => !1 !== kk.show));
      return pk && 0 !== Lk.length ? (0, ck.createPortal)((0, Uk.jsx)(Qk.c, {
        level: 3,
        surface: "raised",
        ref: Pk,
        className: Jk()("FloatingActions", {
          [mk]: mk
        }),
        style: {
          width: `${gk}rem`,
          top: Ck.y,
          left: Ck.x
        },
        children: Lk.map((kk => {
          let {
            icon: mk,
            text: Gk,
            onPointerDown: Qk,
            analyticsClick: hk
          } = kk;
          return (0, Uk.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: kk => {
              void 0 !== hk && (0, Mk.reportAnalyticsClick)(hk), Qk(kk), qk(!1), kk.stopPropagation()
            },
            children: [(0, Uk.jsx)(Zk.c, {
              name: mk
            }), (0, Uk.jsx)("div", {
              children: lk(Gk)
            })]
          }, Gk)
        }))
      }), (0, Xk.c)()) : null
    }
  },
  42159: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk
    });
    var Qk = Gk(2600),
      hk = Gk(4275),
      ck = Gk(42168),
      xk = Gk(42175);
    const Hk = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Jk(kk, mk) {
      return async () => function(kk, mk, Gk) {
        return null === mk ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : mk.ok ? {
          message: {
            key: Hk[kk.type]
          },
          next: Gk
        } : {
          message: {
            fromServer: mk.message
          },
          next: null
        }
      }(kk, await (0, ck.f)(kk), mk())
    }

    function dk(kk) {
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
        run: Jk({
          type: "ban",
          name: kk
        }, (() => function(kk) {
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
            run: Jk({
              type: "unban",
              name: kk
            }, (() => null))
          }
        }(kk)))
      }
    }

    function Zk(kk, mk) {
      if (null === kk) return [];
      const Gk = [],
        Qk = function(kk, mk) {
          var Gk, Qk;
          return null !== (Gk = null !== (Qk = kk.here.find((kk => kk.name === mk))) && void 0 !== Qk ? Qk : kk.away.find((kk => kk.name === mk))) && void 0 !== Gk ? Gk : null
        }(kk, mk);
      var ck, Hk;
      null !== Qk && void 0 !== Qk && Qk.can.kick && Gk.push((ck = mk, Hk = Qk.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Jk({
          type: "kick",
          name: ck
        }, (() => Hk ? dk(ck) : null))
      })), null !== Qk && void 0 !== Qk && Qk.can.ban && Gk.push(dk(mk));
      const Zk = null !== Qk && (0, xk.h)(Qk).length > 0;
      let jk = "lobbyManageEntry:manageLobby";
      return Zk && (jk = "none" === Qk.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Gk.push({
        kind: "leave",
        icon: "users-gear",
        text: jk,
        destructive: !1,
        onClick: () => {
          (0, hk.c)({
            page: "players",
            focusName: mk,
            source: Zk ? "profile_card_role" : "profile_card"
          })
        }
      }), Gk
    }

    function jk(kk) {
      var mk;
      return Zk(null !== (mk = Qk.c.get("lobbyManage")) && void 0 !== mk ? mk : null, kk)
    }
  },
  42168: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => Jk
    });
    var Qk = Gk(1935),
      hk = Gk(2600),
      ck = Gk(2579);
    const xk = 1e4;
    let Hk = 0;

    function Jk(kk) {
      const mk = ++Hk;
      return new Promise((Gk => {
        const Hk = mk => {
            Jk(), clearTimeout(dk), !1 === (null === mk || void 0 === mk ? void 0 : mk.ok) && (0, Qk.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: kk.type
            }), Gk(mk)
          },
          Jk = hk.c.subscribe("lobbyManage", (kk => {
            const Gk = function(kk, mk) {
              var Gk;
              return null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === mk))) && void 0 !== Gk ? Gk : null
            }(kk, mk);
            null !== Gk && Hk(Gk)
          })),
          dk = setTimeout((() => {
            Hk(null)
          }), xk);
        ck.gameBridge.send("lobbyManage", {
          ...kk,
          requestId: mk
        })
      }))
    }
    const dk = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Zk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk;
        this.onChange = kk, this.sendAction = mk, this.pending = new Map, this.statuses = new Map
      }
      send(kk, mk, Gk) {
        var Qk;
        return this.statuses.delete(mk), this.pending.set(mk, (null !== (Qk = this.pending.get(mk)) && void 0 !== Qk ? Qk : 0) + 1), this.sendAction(kk).then((kk => {
          var Qk;
          const hk = null !== kk && void 0 !== kk ? kk : {
              requestId: -1,
              ok: !1,
              message: dk
            },
            ck = (null !== (Qk = this.pending.get(mk)) && void 0 !== Qk ? Qk : 1) - 1;
          ck > 0 ? this.pending.set(mk, ck) : this.pending.delete(mk);
          const xk = !hk.ok || hk.message.length > 0 ? hk.message : null === Gk ? null : [Gk];
          return null !== xk && this.statuses.set(mk, {
            ok: hk.ok,
            text: xk,
            until: Date.now() + 4e3
          }), this.onChange(), hk
        }))
      }
      show(kk, mk) {
        this.statuses.set(kk, {
          ...mk,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(kk) {
        for (const [mk, Gk] of this.statuses) Gk.until <= kk && this.statuses.delete(mk)
      }
      nextDeadline() {
        let kk = null;
        for (const Gk of this.statuses.values()) {
          var mk;
          kk = Math.min(null !== (mk = kk) && void 0 !== mk ? mk : 1 / 0, Gk.until)
        }
        return kk
      }
      statusOf(kk, mk) {
        const Gk = this.statuses.get(kk);
        return !Gk || Gk.until <= mk ? null : {
          ok: Gk.ok,
          text: Gk.text
        }
      }
      isPending(kk) {
        return this.pending.has(kk)
      }
    }
  },
  42175: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk,
      f: () => jk,
      g: () => Zk,
      h: () => dk,
      i: () => xk,
      j: () => Qk,
      n: () => ck
    });
    const Qk = 2;

    function hk(kk, mk, Gk) {
      const Qk = kk.filter((kk => kk.name !== mk)),
        hk = Qk.filter((kk => "none" === kk.role)).sort(((kk, mk) => mk.at - kk.at)),
        ck = Qk.filter((kk => "none" !== kk.role)).sort(((kk, mk) => Gk.indexOf(kk.role) - Gk.indexOf(mk.role) || mk.at - kk.at));
      return [...kk.some((kk => kk.name === mk)) && null !== mk ? [mk] : [], ...[...hk, ...ck].map((kk => kk.name))]
    }

    function ck(kk, mk) {
      const Gk = kk.banned.map((kk => kk.name)),
        Qk = new Set(Gk);
      return {
        here: hk(kk.here, mk, kk.roles.map((kk => kk.role))),
        away: kk.away.filter((kk => !Qk.has(kk.name))).map((kk => kk.name)),
        banned: Gk
      }
    }

    function xk(kk, mk, Gk) {
      const Qk = new Set([...kk.here, ...kk.away, ...kk.banned]),
        hk = ck(mk, Gk),
        xk = mk => {
          const Gk = hk[mk].filter((kk => !Qk.has(kk)));
          for (const kk of Gk) Qk.add(kk);
          return [...kk[mk], ...Gk]
        };
      return {
        here: xk("here"),
        away: xk("away"),
        banned: xk("banned")
      }
    }

    function Hk(kk, mk) {
      const Gk = kk.here.find((kk => kk.name === mk));
      if (Gk) return {
        section: "here",
        player: Gk
      };
      const Qk = kk.banned.find((kk => kk.name === mk));
      if (Qk) return {
        section: "banned",
        bannedAt: Qk.at
      };
      const hk = kk.away.find((kk => kk.name === mk));
      return hk ? {
        section: "away",
        player: hk
      } : {
        section: "gone"
      }
    }
    const Jk = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function dk(kk) {
      const mk = kk.can.roles.filter((mk => "none" !== mk || "none" !== kk.role));
      return mk.some((mk => mk !== kk.role)) ? mk : []
    }

    function Zk(kk, mk) {
      if ("banned" === kk.section) return {
        ...Jk,
        unban: !0
      };
      if ("gone" === kk.section) return Jk;
      const {
        player: Gk
      } = kk, Qk = "here" === kk.section, hk = dk(Gk), ck = Qk && mk && null !== Gk.gamemode && Gk.can.gamemode;
      return {
        gamemode: ck,
        roles: hk,
        fixedRole: 0 !== hk.length || "none" === Gk.role && !ck ? null : Gk.role,
        kick: Qk && Gk.can.kick,
        ban: Gk.can.ban,
        unban: !1
      }
    }

    function jk(kk, mk) {
      return kk.here.filter((kk => kk.name !== mk && "none" === kk.role && kk.can.kick)).length
    }
  },
  42559: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      e: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(4249),
      ck = Gk(42168);

    function xk() {
      const kk = (0, hk.n)("lobbyManage"),
        [mk, Gk] = (0, Qk.useReducer)((kk => kk + 1), 0),
        [xk] = (0, Qk.useState)((() => new ck.d(Gk)));
      return (0, Qk.useEffect)((() => {
        const kk = xk.nextDeadline();
        if (null === kk) return;
        const mk = setTimeout((() => {
          xk.expire(Date.now()), Gk()
        }), Math.max(0, kk - Date.now()));
        return () => {
          clearTimeout(mk)
        }
      })), (0, Qk.useMemo)((() => null === kk ? null : {
        state: kk,
        send: (kk, mk, Qk) => {
          const hk = xk.send(kk, mk, null !== Qk && void 0 !== Qk ? Qk : null);
          return Gk(), hk
        },
        statusOf: kk => xk.statusOf(kk, Date.now()),
        showStatus: (kk, mk) => {
          xk.show(kk, mk)
        },
        isPending: kk => xk.isPending(kk)
      }), [kk, mk, xk])
    }

    function Hk() {
      const [kk, mk] = (0, Qk.useState)(new Map);
      return {
        get: mk => kk.get(mk),
        hold: (0, Qk.useCallback)(((kk, Gk, Qk) => {
          mk((mk => new Map(mk).set(kk, Gk))), Qk.then((() => {
            mk((mk => {
              const Gk = new Map(mk);
              return Gk.delete(kk), Gk
            }))
          }))
        }), [])
      }
    }
  },
  38753: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk,
      e: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(1757),
      ck = Gk(1424),
      xk = Gk(1922),
      Hk = Gk(6471),
      Jk = Gk(7932),
      dk = Gk(1500),
      Zk = Gk(1533),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        loading: mk,
        schematics: Gk,
        onSchematicPicked: Qk,
        selectedSchematicIdList: hk = [],
        disableAutoExport: Jk
      } = kk;
      const {
        t: dk
      } = (0, ck.F)();
      return (0, jk.jsxs)("div", {
        className: "SchematicList",
        children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
          className: "NoSchematicsText",
          children: dk("worldBuilder:noSavedSchematic")
        }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Qk(kk)
          },
          isSelected: hk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && Jk,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function nk(kk) {
      let {
        ownedSchematics: mk,
        currentWorldSchematicId: Gk,
        onClose: hk
      } = kk;
      const {
        t: xk
      } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
      return (0, jk.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Hk && (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsx)(Zk.d, {
            role: "heading",
            "aria-level": 1,
            children: xk("worldBuilder:schematicList")
          }), (0, jk.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, jk.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: xk("worldBuilder:clickSchematicForOptions")
            }), (0, jk.jsx)(dk.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, jk.jsx)(Mk, {
                loading: !1,
                schematics: mk,
                onSchematicPicked: kk => {
                  nk(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Hk && (0, jk.jsx)(Jk.j, {
          schematic: Hk,
          inSourceWorld: Hk.schematicId === Gk,
          onSchematicUpdate: kk => {
            nk(kk)
          },
          onClose: () => {
            nk(null), hk()
          }
        })]
      })
    }

    function ek(kk) {
      let {
        ownedSchematics: mk,
        currentWorldSchematicId: Gk,
        onClose: Qk
      } = kk;
      hk.NotificationProvider.showCustomPopup({
        body: kk => (0, jk.jsx)(nk, {
          ownedSchematics: mk,
          currentWorldSchematicId: Gk,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Qk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38892: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Lk,
      c: () => Rk,
      e: () => Pk,
      i: () => ek
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(87),
      Hk = Gk(1778),
      Jk = Gk(1913),
      dk = Gk(1770),
      Zk = Gk(1513),
      jk = Gk(1424),
      Mk = Gk(38899),
      nk = Gk(1322);

    function ek(kk) {
      const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
      return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
        Gk((0, Mk.o)(kk))
      })))), [kk]), mk
    }

    function Xk(kk, mk) {
      "function" === typeof kk ? kk(mk) : kk && (kk.current = mk)
    }

    function Uk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        enabled: Qk = !0
      } = kk;
      const hk = ek(mk);
      return Qk && hk === Gk
    }

    function gk(kk, mk) {
      const Gk = (0, Mk.p)(kk),
        Qk = Gk.indexOf(mk);
      return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
    }

    function lk(kk, mk, Gk, Qk) {
      let {
        tutorial: hk,
        step: ck,
        waitForClick: xk = !1,
        onPrevious: Hk
      } = kk;
      const Jk = mk && (0, Mk.u)(hk, ck),
        dk = mk && !gk(hk, ck),
        jk = xk ? Qk : Gk;
      let nk = null;
      Jk ? nk = () => {
        null === Hk || void 0 === Hk || Hk(), (0, Mk.s)(hk, ck)
      } : dk && (nk = () => {
        (0, Mk.m)(hk)
      }), (0, Zk.w)("popup", null !== jk && void 0 !== jk ? jk : Gk, nk, mk && null !== jk, null, Jk ? void 0 : "controller:menusSkipTutorial")
    }

    function pk(kk) {
      let {
        tutorial: mk,
        step: Gk,
        text: Qk,
        waitForClick: hk = !1,
        onPrevious: ck
      } = kk;
      const {
        t: xk
      } = (0, jk.F)(), Hk = gk(mk, Gk);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialStepText",
          children: Qk
        }), (0, nk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Mk.u)(mk, Gk) && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ck || void 0 === ck || ck(), (0, Mk.s)(mk, Gk)
            },
            children: xk("tutorial:back")
          }), !hk && (0, nk.jsx)(Jk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.e)(Gk)
            },
            padDefaultFocus: !0,
            children: xk(Hk ? "tutorial:done" : "tutorial:next")
          }), !Hk && (0, nk.jsx)(Jk.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Mk.m)(mk)
            },
            children: xk("tutorial:skip")
          })]
        })]
      })
    }
    const qk = 6;

    function Ck(kk) {
      let {
        rect: mk,
        margin: Gk
      } = kk;
      const Qk = Math.max(0, mk.top - Gk),
        hk = mk.bottom + Gk,
        ck = Math.max(0, mk.left - Gk),
        xk = mk.right + Gk;
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: hk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: 0,
            width: ck,
            height: hk - Qk
          }
        }), (0, nk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Qk,
            left: xk,
            right: 0,
            height: hk - Qk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: mk,
        placement: Gk,
        boxRef: Qk,
        className: Jk,
        spotlight: Zk = !0,
        spotlightMargin: jk = qk,
        children: Mk
      } = kk;
      const {
        getArrowProps: ek,
        getTooltipProps: Xk,
        setTooltipRef: Uk,
        setTriggerRef: gk,
        update: lk
      } = (0, Hk.e)({
        placement: Gk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jk]
      });
      (0, ck.useLayoutEffect)((() => {
        gk(mk)
      }), [mk, gk]);
      const pk = function(kk, mk) {
        const [Gk, Qk] = (0, ck.useState)(null);
        return (0, ck.useEffect)((() => {
          if (!mk || !kk) return void Qk(null);
          let Gk = 0,
            hk = null;
          const ck = () => {
            const mk = kk.getBoundingClientRect();
            hk && mk.left === hk.left && mk.top === hk.top && mk.width === hk.width && mk.height === hk.height || (hk = mk, Qk(mk)), Gk = requestAnimationFrame(ck)
          };
          return ck(), () => {
            cancelAnimationFrame(Gk)
          }
        }), [kk, mk]), Gk
      }(mk, Zk);
      (0, ck.useEffect)((() => {
        null === lk || void 0 === lk || lk()
      }), [pk, lk]), (0, ck.useEffect)((() => {
        if (Zk || !mk || !lk) return;
        const kk = new ResizeObserver((() => {
          lk()
        }));
        return kk.observe(mk), mk.parentElement && kk.observe(mk.parentElement), () => {
          kk.disconnect()
        }
      }), [mk, Zk, lk]), (0, ck.useEffect)((() => {
        Zk && (null === mk || void 0 === mk || mk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mk, Zk]);
      const Rk = (0, ck.useCallback)((kk => {
        Uk(kk), Qk && (Qk.current = kk)
      }), [Uk, Qk]);
      return (0, xk.createPortal)((0, nk.jsxs)(nk.Fragment, {
        children: [pk && (0, nk.jsx)(Ck, {
          rect: pk,
          margin: jk
        }), (0, nk.jsxs)("div", {
          ref: Rk,
          ...Xk({
            className: hk()("tooltip-container SmallTextLight TutorialStep", Jk)
          }),
          children: [Mk, (0, nk.jsx)("div", {
            ...ek({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, dk.o)())
    }
    const Pk = (0, ck.forwardRef)((function(kk, mk) {
      let {
        placement: Gk = "right",
        children: Qk,
        ...hk
      } = kk;
      const xk = Uk(hk),
        Hk = (0, ck.useRef)(null),
        Jk = (0, ck.useRef)(null);
      lk(hk, xk, Hk, Jk);
      const [dk, Zk] = (0, ck.useState)(null), jk = Qk.ref, Mk = (0, ck.useCallback)((kk => {
        Jk.current = kk, Zk(kk), Xk(mk, kk), Xk(jk, kk)
      }), [mk, jk]);
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, ck.cloneElement)(Qk, {
          ref: Mk
        }), xk && (0, nk.jsx)(Rk, {
          target: dk,
          placement: Gk,
          boxRef: Hk,
          children: (0, nk.jsx)(pk, {
            ...hk
          })
        })]
      })
    }));

    function Lk(kk) {
      const mk = Uk(kk),
        Gk = (0, ck.useRef)(null);
      return lk(kk, mk, Gk, null), mk ? (0, xk.createPortal)((0, nk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nk.jsx)("div", {
          ref: Gk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nk.jsx)(pk, {
            ...kk
          })
        })
      }), (0, dk.o)()) : null
    }
  },
  42183: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      f: () => Xk,
      g: () => Zk,
      h: () => Hk,
      i: () => jk,
      m: () => ek,
      o: () => xk,
      p: () => nk
    });
    var Qk = Gk(2300);
    let hk = !1;
    const ck = [];

    function xk(kk) {
      if (kk !== hk) {
        hk = kk;
        for (const kk of ck) kk()
      }
    }

    function Hk(kk) {
      ck.push(kk)
    }

    function Jk() {
      return hk
    }
    const dk = new Set;

    function Zk() {
      for (const kk of dk) kk()
    }

    function jk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }
    let Mk = null;

    function nk(kk) {
      Mk = kk
    }

    function ek() {
      null !== Mk ? Mk() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Xk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return hk || (0, Qk.isTextEntry)(kk)
    }
  },
  42519: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(2609),
      hk = Gk(2600),
      ck = Gk(2579);

    function xk() {
      var kk, mk;
      const Gk = null === (kk = hk.c.get("shopInfo")) || void 0 === kk || null === (mk = kk[Qk.n]) || void 0 === mk ? void 0 : mk.items[Qk.p];
      !Gk || Gk.hidden ? ck.gameBridge.send("sendChatMessage", {
        ej: "//export",
        channelName: null
      }) : ck.gameBridge.send("buyShopItem", {
        categoryKey: Qk.n,
        itemKey: Qk.p,
        userInput: ""
      })
    }
  },
  38899: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Yk,
      E: () => Ok,
      G: () => wk,
      K: () => Kk,
      c: () => Jk,
      e: () => vk,
      i: () => Hk,
      m: () => ak,
      o: () => Ik,
      p: () => Rk,
      s: () => Dk,
      u: () => uk,
      w: () => ik,
      z: () => Ek
    });
    var Qk = Gk(39);
    const hk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ck = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Hk = ck.filter((kk => "docsButton" !== kk)),
      Jk = xk.filter((kk => "aiHelperButton" !== kk)),
      dk = "codeEditorTutorials",
      Zk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Mk = null,
      nk = null;
    const ek = new Set,
      Xk = new Set;
    let Uk = null;
    const gk = new Set,
      lk = new Set;

    function pk() {
      lk.forEach((kk => {
        kk()
      }))
    }

    function qk() {
      if (!Mk) {
        const kk = Qk.j.getItem(dk);
        Mk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Mk
    }

    function Ck(kk) {
      const mk = qk();
      mk[kk] || (Mk = {
        ...mk,
        [kk]: !0
      }, Qk.j.setItem(dk, Mk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? ck : "aiHelperOverview" === kk ? xk : nk ? hk[nk] : []
    }

    function Pk(kk) {
      return ("worldCodeButton" !== kk || !qk().worldCodeIntroShown) && !gk.has(kk)
    }

    function Lk(kk) {
      var mk;
      return (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk ? Uk.stepsDone : ek
    }

    function ik(kk, mk) {
      if (! function(kk) {
          return Uk ? Uk.name === kk : "welcome" === kk
        }(kk) || !Pk(mk) || Lk(kk).has(mk)) return !1;
      if (Uk) return !0;
      const Gk = Zk[mk];
      return Gk ? !qk()[Gk] || Xk.has(mk) : !qk()[jk[kk]]
    }

    function Ik(kk) {
      var mk;
      return null !== (mk = Rk(kk).find((mk => ik(kk, mk)))) && void 0 !== mk ? mk : null
    }

    function Tk(kk) {
      var mk;
      Ck(jk[kk]), (null === (mk = Uk) || void 0 === mk ? void 0 : mk.name) === kk && (Uk = null)
    }

    function vk(kk) {
      const mk = (Uk ? [Uk.name] : ["welcome", "docsOverview"]).find((mk => Ik(mk) === kk));
      if (!mk) return;
      Lk(mk).add(kk);
      const Gk = Zk[kk];
      Gk && (Ck(Gk), Uk || Xk.add(kk)), null === Ik(mk) && Tk(mk), pk()
    }

    function Sk(kk, mk) {
      const Gk = Rk(kk),
        Qk = Lk(kk);
      for (let hk = Gk.indexOf(mk) - 1; hk >= 0; hk--)
        if (Qk.has(Gk[hk]) && Pk(Gk[hk])) return Gk[hk];
      return null
    }

    function uk(kk, mk) {
      return null !== Sk(kk, mk)
    }

    function Dk(kk, mk) {
      const Gk = Sk(kk, mk);
      Gk && (Lk(kk).delete(Gk), pk())
    }

    function ak(kk) {
      Tk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const mk = Zk[kk];
        mk && Ck(mk)
      })), pk()
    }

    function wk(kk) {
      Uk = {
        name: kk,
        stepsDone: new Set
      }, pk()
    }

    function Ek() {
      (Uk || 0 !== ek.size || 0 !== Xk.size) && (Uk = null, ek.clear(), Xk.clear(), pk())
    }

    function Yk(kk, mk) {
      const Gk = mk ? kk : nk === kk ? null : nk;
      Gk !== nk && (nk = Gk, pk())
    }

    function Ok(kk, mk) {
      gk.has(kk) === mk && (mk ? gk.delete(kk) : gk.add(kk), pk())
    }

    function Kk(kk) {
      return lk.add(kk), () => {
        lk.delete(kk)
      }
    }
  },
  41571: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => jk,
      D: () => pk,
      H: () => gk,
      L: () => lk,
      P: () => Ck,
      c: () => hk,
      g: () => ek,
      h: () => xk,
      i: () => Xk,
      l: () => qk,
      n: () => Mk,
      q: () => Rk,
      u: () => ck,
      y: () => Zk
    });
    var Qk = Gk(2542);
    const hk = [{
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

    function ck(kk) {
      return (0, Qk.o)(kk.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function xk(kk, mk) {
      const {
        numLines: Gk,
        charsPerLine: Qk
      } = hk[mk];
      return Pk(kk, Gk, Qk, !1)
    }
    const Hk = 7 / 8,
      Jk = .25,
      dk = 8;

    function Zk(kk, mk) {
      return {
        width: Math.min(kk, dk) - 2 * Jk,
        height: Math.min(mk, dk) - 2 * Jk
      }
    }

    function jk(kk, mk, Gk) {
      const Qk = Zk(kk, mk),
        {
          numLines: ck,
          charsPerLine: xk
        } = hk[Gk];
      return {
        numLines: Math.max(1, Math.floor(ck / Hk * Qk.height)),
        charsPerLine: Math.max(1, Math.floor(xk * Qk.width))
      }
    }

    function Mk(kk, mk, Gk, Qk) {
      const {
        numLines: hk,
        charsPerLine: ck
      } = jk(Gk, Qk, mk);
      return Pk(kk, hk, ck, !1)
    }
    const nk = Math.max(...hk.map(((kk, mk) => {
        const {
          numLines: Gk,
          charsPerLine: Qk
        } = jk(dk, dk, mk);
        return Gk * (3 * Qk + 1)
      }))),
      ek = (Math.max(17e3, nk + 1e3), 32e3);

    function Xk(kk) {
      return kk.slice(0, ek)
    }
    const Uk = 512e3,
      gk = 64,
      lk = Uk;

    function pk(kk) {
      const mk = Math.max(0, lk - kk);
      return Math.min(Uk, mk)
    }

    function qk(kk, mk) {
      return kk.slice(0, pk(mk))
    }
    const Ck = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      jj: {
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

    function Rk(kk, mk) {
      const {
        numLines: Gk,
        charsPerLine: Qk
      } = Ck[mk];
      return Pk(kk, Gk, Qk, !1)
    }

    function Pk(kk, mk, Gk, Qk, hk) {
      (hk || Qk) && (kk = kk.slice(0, null !== hk && void 0 !== hk ? hk : mk * Gk));
      const ck = kk.split("\n");
      if (ck.length > mk && ck.splice(mk, ck.length - mk), !Qk)
        for (let xk = 0; xk < ck.length; xk++) {
          const kk = ck[xk];
          kk.length > Gk && (ck[xk] = kk.substring(0, Gk), ck.length < mk && ck.splice(xk + 1, 0, kk.substring(Gk)))
        }
      return ck.join("\n")
    }
  },
  42598: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return null === kk || null === mk ? kk === mk : kk[0] === mk[0] && kk[1] === mk[1] && kk[2] === mk[2]
    }

    function hk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    Gk.d(mk, {
      d: () => hk,
      h: () => Qk
    })
  },
  42524: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      f: () => Hk
    });
    const Qk = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      hk = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      ck = {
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
      xk = {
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
      Hk = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: Qk.files,
          dependencies: Qk.dependencies,
          bundledSource: Qk.bundledSource,
          types: Qk.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: hk.files,
          dependencies: hk.dependencies,
          bundledSource: hk.bundledSource,
          types: hk.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: ck.files,
          dependencies: ck.dependencies,
          bundledSource: ck.bundledSource,
          types: ck.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: xk.files,
          dependencies: xk.dependencies,
          bundledSource: xk.bundledSource,
          types: xk.types
        }
      };

    function Jk(kk) {
      const mk = [],
        Gk = new Set,
        Qk = kk => {
          if (Gk.has(kk)) return;
          const hk = Hk[kk];
          if (hk) {
            Gk.add(kk);
            for (const kk of hk.dependencies) Qk(kk);
            mk.push(kk)
          }
        };
      for (const hk of kk) Qk(hk);
      return mk
    }
  },
  42535: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      d: () => Hk,
      h: () => xk,
      i: () => ck,
      j: () => dk,
      m: () => Zk,
      n: () => ek,
      r: () => nk,
      u: () => Mk
    });
    var Qk = Gk(767);
    const hk = ["quickjs", "ses"];

    function ck(kk) {
      return hk.includes(kk)
    }

    function xk(kk) {
      return kk === Qk.h || kk === Qk.i
    }

    function Hk(kk, mk) {
      return kk === Qk.h && mk === Qk.i || kk === Qk.i && mk === Qk.h
    }

    function Jk(kk) {
      const mk = Qk.i in kk,
        Gk = Qk.h in kk;
      return mk && Gk ? null : mk ? Qk.i : Gk ? Qk.h : null
    }

    function dk(kk, mk, Gk) {
      const Qk = `${mk}/`;
      return kk.filter((kk => kk.startsWith(Qk))).map((kk => [kk, `${Gk}/${kk.slice(Qk.length)}`]))
    }

    function Zk(kk, mk) {
      let Gk = 0;
      for (const [Qk, hk] of Object.entries(kk)) Qk !== mk && (Gk += hk.length);
      return Gk
    }
    const jk = "@plugins/";

    function Mk(kk) {
      return `${jk}${kk}`
    }

    function nk(kk, mk) {
      return `/node_modules/@plugins/${kk}/${mk}`
    }

    function ek(kk) {
      if (!kk.startsWith(jk)) return null;
      const mk = kk.slice(jk.length);
      return function(kk) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(kk)
      }(mk) ? mk : null
    }
  },
  42541: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      h: () => hk,
      k: () => xk,
      l: () => Jk,
      n: () => ck
    });
    var Qk = Gk(4243);
    const hk = 5,
      ck = "[SCHEMATIC]",
      xk = 1024e4;

    function Hk(kk) {
      return kk.endsWith(".bloxdschem") && (0, Qk.n)(kk.slice(0, -11) + ".ts") && kk.length <= 64
    }

    function Jk(kk) {
      return Object.fromEntries(Object.keys(kk).map((kk => [kk, ck])))
    }
  },
  42191: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);