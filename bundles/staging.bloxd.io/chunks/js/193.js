export const id = 193;
export const ids = [193];
export const modules = {
  54916: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => wC
    });
    const IC = 4;

    function wC(CC, FC, zC) {
      const wC = CC.length + zC.length;
      let cC;
      try {
        cC = new Uint8Array(wC + IC + FC.length)
      } catch (gC) {
        return console.warn("No memory for a replay file's section, saved without it", gC), CC
      }
      return cC.set(CC), cC.set(zC, CC.length), new DataView(cC.buffer).setUint32(wC, zC.length, !0), cC.set(FC, wC + IC), cC
    }

    function cC(CC, FC) {
      const zC = CC.length - FC.length - IC;
      if (!(zC >= 0 && FC.every(((FC, wC) => CC[zC + IC + wC] === FC)))) return null;
      const wC = zC - new DataView(CC.buffer, CC.byteOffset, CC.length).getUint32(zC, !0);
      return wC < 0 ? null : {
        before: CC.subarray(0, wC),
        payload: CC.subarray(wC, zC)
      }
    }
  },
  11124: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => GC,
      h: () => vC,
      l: () => kC
    });
    var IC = zC(37);
    const wC = 1500,
      cC = 1e3,
      gC = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      yC = new Set(Object.values(gC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function kC(CC) {
      return CC instanceof Error && yC.has(CC.message) ? CC.message : void 0
    }

    function GC(CC) {
      IC.k.sp("hideBottomMessage", CC.text)
    }

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.timeoutMs) && void 0 !== FC ? FC : "Error" === CC.type ? wC : cC;
      IC.k.sp("showBottomMessage", {
        message: CC.text,
        timeoutLength: zC,
        type: CC.type
      })
    }
  },
  54907: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => NC,
      e: () => SC,
      i: () => aC,
      l: () => PC
    });
    var IC = zC(481),
      wC = zC(450),
      cC = zC(489),
      gC = zC(29),
      yC = zC(2722),
      kC = zC(1598),
      GC = zC(1623),
      vC = zC(1628),
      pC = zC(54916),
      nC = zC(54921);
    const MC = (new TextEncoder).encode("BLXCHATS"),
      NC = 1e4,
      iC = 100,
      tC = 1e3,
      JC = 8388608,
      fC = /^[\w \-']{1,60}$/;

    function UC(CC, FC) {
      if ("object" !== typeof CC || null === CC) return "string" === typeof CC ? [{
        str: CC
      }] : [];
      const zC = "style" in CC ? (0, IC.xc)(CC.style) : void 0,
        cC = void 0 === zC ? {} : {
          style: {
            color: zC
          }
        };
      if ("icon" in CC) return [{
        icon: CC.icon,
        ...cC
      }];
      if ((0, IC.Ib)(CC)) {
        const zC = gC.b.get("isTouchScreen"),
          IC = (0, yC.t)(CC.action, zC);
        if (null !== IC) return UC({
          str: IC,
          style: CC.style
        }, FC);
        const wC = (0, yC.p)(CC.action);
        return zC || null === wC ? [] : [{
          str: `[${(0,yC.n)(wC)}]`,
          ...cC
        }]
      }
      const pC = "str" in CC ? CC.str : CC;
      if ("string" === typeof pC) return [{
        str: pC,
        ...cC
      }];
      if ("object" !== typeof pC || null === pC) return [];
      if ("entityName" in pC) {
        var nC;
        return [...("entityName" in CC && null !== (nC = CC.ranks) && void 0 !== nC ? nC : []).flatMap((CC => {
          const {
            visible: zC,
            icon: IC,
            mainRGB: cC
          } = wC.k[CC];
          return zC ? UC({
            icon: IC,
            style: {
              color: cC
            }
          }, FC) : []
        })), {
          str: (0, vC.f)(pC.entityName, FC),
          ...cC
        }]
      }
      if ("translationKey" in pC) {
        const CC = GC.e.get().getCurrentLanguageCode();
        return (0, kC.v)(CC, pC.translationKey, (0, vC.j)(pC.params, FC)).map((CC => "string" === typeof CC ? {
          str: CC,
          ...cC
        } : {
          icon: CC.icon
        }))
      }
      return []
    }

    function SC(CC, FC) {
      return CC.flatMap((CC => UC(CC, FC))).flatMap((CC => "icon" in CC ? [CC] : "" === CC.str ? [] : [{
        ...CC,
        str: CC.str.slice(0, tC)
      }])).slice(-iC)
    }

    function PC(CC, FC, zC) {
      const IC = FC.slice(-NC);
      if (0 === IC.length) return CC;
      const wC = (new TextEncoder).encode(JSON.stringify(IC.map((CC => {
        let {
          tn: FC,
          segments: IC,
          fromPlayer: wC
        } = CC;
        return wC ? [zC - FC, IC] : [zC - FC, IC, 0]
      }))));
      return wC.length > JC ? PC(CC, IC.slice(Math.ceil(IC.length / 2)), zC) : (0, pC.d)(CC, MC, wC)
    }

    function WC(CC) {
      const {
        str: FC,
        icon: zC,
        style: IC
      } = null !== CC && void 0 !== CC ? CC : {}, wC = null === IC || void 0 === IC ? void 0 : IC.color, gC = (0, cC.d)(wC) ? {
        style: {
          color: wC
        }
      } : {};
      return "string" === typeof FC ? "" === FC ? null : {
        str: FC.slice(0, tC),
        ...gC
      } : "string" === typeof zC && fC.test(zC) ? {
        icon: zC,
        ...gC
      } : null
    }

    function VC(CC) {
      try {
        const FC = JSON.parse((new TextDecoder).decode(CC));
        return Array.isArray(FC) ? FC.slice(-NC) : []
      } catch {
        return []
      }
    }

    function aC(CC, FC) {
      var zC;
      const IC = null === (zC = (0, pC.b)((0, nC.j)(CC), MC)) || void 0 === zC ? void 0 : zC.payload;
      if (void 0 === IC || IC.length > JC) return [];
      const wC = [];
      for (const cC of VC(IC)) {
        if (!Array.isArray(cC) || !Number.isSafeInteger(cC[0]) || !Array.isArray(cC[1])) continue;
        const CC = FC - cC[0],
          zC = cC[1].slice(-iC).flatMap((CC => {
            var FC;
            return null !== (FC = WC(CC)) && void 0 !== FC ? FC : []
          }));
        CC >= 0 && CC <= FC && zC.length > 0 && wC.push({
          tn: CC,
          segments: zC,
          fromPlayer: 0 !== cC[2]
        })
      }
      return wC.sort(((CC, FC) => CC.tn - FC.tn))
    }
  },
  11150: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      g: () => yC,
      k: () => GC
    });
    var IC = zC(11126);
    const wC = (new TextEncoder).encode("BLXFOLLO"),
      cC = "w",
      gC = "m";

    function yC(CC, FC) {
      if (null === FC || !IC.d.test(FC.Fw)) return CC;
      const zC = (new TextEncoder).encode(`${FC.whole?cC:gC}${FC.Fw}`),
        yC = new Uint8Array(CC.length + zC.length + 1 + wC.length);
      return yC.set(CC), yC.set(zC, CC.length), yC[CC.length + zC.length] = zC.length, yC.set(wC, CC.length + zC.length + 1), yC
    }

    function kC(CC) {
      const FC = CC.length - wC.length - 1,
        zC = wC.every(((zC, IC) => CC[FC + 1 + IC] === zC));
      return FC < 0 || !zC || CC[FC] > FC ? -1 : FC
    }

    function GC(CC) {
      const FC = kC(CC);
      return FC < 0 ? CC : CC.subarray(0, FC - CC[FC])
    }

    function vC(CC) {
      const FC = kC(CC);
      if (FC < 0) return null;
      const zC = (new TextDecoder).decode(CC.subarray(FC - CC[FC], FC)),
        wC = zC.slice(1);
      return (zC[0] === cC || zC[0] === gC) && IC.d.test(wC) ? {
        Fw: wC,
        whole: zC[0] === cC
      } : null
    }

    function pC(CC, FC) {
      var zC;
      const IC = null !== (zC = FC.followEntityId) && void 0 !== zC ? zC : null;
      return null !== IC ? {
        Fw: IC,
        whole: !0 === FC.fromStart
      } : void 0 === FC.matchKey ? vC(CC) : null
    }
  },
  54921: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      f: () => UC,
      i: () => JC,
      j: () => fC
    });
    var IC = zC(54916),
      wC = zC(11150);
    const cC = (new TextEncoder).encode("BLXMARKS"),
      gC = 8,
      yC = 5e4,
      kC = 0,
      GC = 1,
      vC = 2,
      pC = 3,
      nC = 65535,
      MC = 2 * Math.PI;

    function NC(CC) {
      return Math.round(2.54 * Math.min(100, Math.max(0, CC)))
    }

    function iC(CC) {
      if ("hit" === CC.type) {
        const {
          screenPos: FC
        } = CC;
        return [CC.gC ? GC : kC, null === FC ? nC : NC(FC.x) | NC(FC.y) << 8]
      }
      const {
        direction: FC
      } = CC;
      return null !== FC && Number.isFinite(FC) ? [vC, Math.round((FC % MC + MC) % MC * (65535 / MC))] : [pC, 0]
    }

    function tC(CC, FC) {
      switch (CC) {
        case kC:
        case GC:
          return {
            type: "hit", gC: CC === GC, screenPos: FC === nC ? null : {
              x: (255 & FC) / 2.54,
              y: (FC >> 8) / 2.54
            }
          };
        case vC:
          return {
            type: "damage", direction: FC * (MC / 65535)
          };
        case pC:
          return {
            type: "damage", direction: null
          };
        default:
          return null
      }
    }

    function JC(CC, FC, zC) {
      const wC = FC.slice(-yC);
      if (0 === wC.length) return CC;
      const kC = new Uint8Array(wC.length * gC),
        GC = new DataView(kC.buffer);
      return wC.forEach(((CC, FC) => {
        let {
          tn: IC,
          mark: wC
        } = CC;
        const [cC, yC] = iC(wC);
        GC.setUint32(FC * gC, zC - IC, !0), GC.setUint8(FC * gC + 4, cC), GC.setUint16(FC * gC + 6, yC, !0)
      })), (0, IC.d)(CC, cC, kC)
    }

    function fC(CC) {
      var FC, zC;
      const gC = (0, wC.k)(CC);
      return null !== (FC = null === (zC = (0, IC.b)(gC, cC)) || void 0 === zC ? void 0 : zC.before) && void 0 !== FC ? FC : gC
    }

    function UC(CC, FC) {
      var zC;
      const kC = null === (zC = (0, IC.b)((0, wC.k)(CC), cC)) || void 0 === zC ? void 0 : zC.payload;
      if (void 0 === kC || kC.length % gC !== 0 || kC.length > yC * gC) return [];
      const GC = new DataView(kC.buffer, kC.byteOffset, kC.length),
        vC = [];
      for (let IC = 0; IC < kC.length; IC += gC) {
        const CC = FC - GC.getUint32(IC, !0),
          zC = tC(GC.getUint8(IC + 4), GC.getUint16(IC + 6, !0));
        CC >= 0 && null !== zC && vC.push({
          tn: CC,
          mark: zC
        })
      }
      return vC.sort(((CC, FC) => CC.tn - FC.tn))
    }
  },
  54900: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      c: () => wC
    });
    const IC = ["recording", "freecam", "keyframe"];

    function wC() {
      const CC = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(CC[1]) << 32n | BigInt(CC[0])
    }
  },
  39923: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      i: () => vC,
      k: () => gC
    });
    var IC = zC(119),
      wC = zC(884),
      cC = zC(6839);

    function gC(CC, FC, zC) {
      if ("webgpu" === CC) return zC ? ((0, IC.seedGpuVendor)(zC), {
        vendor: zC,
        renderer: ""
      }) : null;
      try {
        const zC = pC(CC, FC);
        "webgl" === CC && zC && (0, wC.B)(zC);
        const gC = null === zC || void 0 === zC ? void 0 : zC.getExtension("WEBGL_debug_renderer_info");
        if (zC && gC) {
          const CC = String(zC.getParameter(gC.UNMASKED_VENDOR_WEBGL)),
            FC = String(zC.getParameter(gC.UNMASKED_RENDERER_WEBGL));
          return (0, IC.seedGpuVendor)(CC), (0, wC.F)(CC, FC), (0, cC.l)(FC), {
            vendor: CC,
            renderer: FC
          }
        }
        zC && (0, wC.F)(String(zC.getParameter(zC.VENDOR)), String(zC.getParameter(zC.RENDERER)))
      } catch {}
      return (0, cC.r)(), null
    }
    const yC = !0;
    let kC = !1;

    function GC(CC) {
      const FC = [];
      try {
        const zC = pC("webgl", CC);
        if (zC) {
          const CC = zC.getExtension("WEBGL_debug_renderer_info"),
            IC = [zC.VENDOR, zC.RENDERER, ...CC ? [CC.UNMASKED_VENDOR_WEBGL, CC.UNMASKED_RENDERER_WEBGL] : []];
          FC.push(...IC.map((CC => String(zC.getParameter(CC)))))
        }
      } catch {}
      const zC = FC.join(" ");
      kC = yC && /PowerVR|Imagination/.test(zC) && zC.includes("ANGLE"), kC && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function vC() {
      return kC
    }

    function pC(CC, FC) {
      return "transferControlToOffscreen" in FC ? "webgl" === CC ? FC.getContext("webgl2") : FC.getContext("webgl") : FC.getContext("webgl2")
    }
  },
  11126: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      g: () => gC,
      j: () => wC,
      n: () => MC
    });
    const IC = {
      reason: "matchNotKept"
    };

    function wC(CC) {
      return "object" === typeof CC && null !== CC && CC.reason === IC.reason
    }
    const cC = "replays/m/",
      gC = 7776e6,
      yC = "A-Za-z0-9_",
      kC = new RegExp(`^${cC.replace(/\//g,"\\/")}\\d{8}\\/[${yC}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GC(CC) {
      return "string" === typeof CC && kC.test(CC)
    }
    const vC = /^[0-9A-Za-z_-]{1,24}$/;
    const pC = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${kC.source})|(${pC.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nC(CC) {
      return "string" === typeof CC && pC.test(CC)
    }

    function MC(CC) {
      return GC(CC) || nC(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);