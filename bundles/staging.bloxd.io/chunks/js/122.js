export const id = 122;
export const ids = [122];
export const modules = {
  8524: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => Sw,
      $b: () => Dd,
      $c: () => sw.bc,
      $d: () => ow,
      $e: () => Id,
      Ab: () => sw.ib,
      Ae: () => zw,
      B: () => Yw,
      Bb: () => sw.jb,
      Be: () => Zw,
      C: () => md,
      Cc: () => td,
      Cd: () => sw.Ec,
      D: () => Jw,
      De: () => Fw,
      Fb: () => Qw,
      Fc: () => Kw.l,
      Fe: () => Hd,
      G: () => Ew,
      Gd: () => sw.Gc,
      Hd: () => sw.Ic,
      I: () => sw.A,
      Ic: () => nw,
      Ie: () => Vd,
      Jb: () => Sd,
      Jc: () => Od,
      Kd: () => bw,
      L: () => cd,
      Le: () => Nw,
      Md: () => pw,
      Nb: () => Cw,
      Nc: () => sw.Lb,
      O: () => Uw,
      Pd: () => sw.Kc,
      Pe: () => Xw,
      Q: () => vw,
      Qe: () => qw,
      Rb: () => sw.mb,
      Rc: () => sw.Pb,
      Rd: () => sw.Nc,
      S: () => Aw,
      Tb: () => ew,
      Td: () => xd,
      U: () => Md,
      Ub: () => sd,
      Ue: () => hw,
      Vb: () => Lw,
      Vc: () => sw.Rb,
      We: () => jw,
      X: () => gw,
      Xb: () => sw.ob,
      Xd: () => sw.Uc,
      Y: () => sw.I,
      Yb: () => Kd,
      Yc: () => sw.Sb,
      Ye: () => Ww,
      Zb: () => vd,
      Zc: () => sw.Tb,
      _b: () => sw.sb,
      _e: () => uw,
      ab: () => sw.M,
      ac: () => sw.Bb,
      af: () => Dw,
      ce: () => Mw,
      d: () => sw.b,
      db: () => dd,
      dc: () => Kw.g,
      dd: () => nd,
      ec: () => fw,
      fc: () => rw,
      fe: () => bd,
      h: () => sw.f,
      hb: () => sw.P,
      hc: () => iw,
      hd: () => Yd,
      id: () => Wd,
      j: () => sw.h,
      jc: () => Tw,
      je: () => kw,
      kb: () => Bw,
      ld: () => sw.dc,
      n: () => sw.k,
      nb: () => sw.$,
      nc: () => sw.Db,
      nd: () => sw.fc,
      ne: () => Rw,
      o: () => od,
      oc: () => aw,
      od: () => sw.hc,
      pb: () => sw.bb,
      qe: () => lw,
      rd: () => wd,
      s: () => tw,
      sb: () => sw.eb,
      sc: () => Pw,
      td: () => sw.qc,
      ud: () => sw.uc,
      ue: () => Gw,
      vb: () => Hw,
      w: () => sw.n,
      wc: () => Cd,
      y: () => sw.p,
      yb: () => Vw,
      yd: () => sw.xc,
      zc: () => Iw
    });
    var sw = xw(8527),
      Kw = xw(4964);
    const ow = Math.round(1e3 / sw.Uc),
      vw = 4,
      Ow = 2;

    function Ww() {
      return crypto.getRandomValues(new Uint32Array(Ow))
    }
    const Sw = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Cw = 16,
      Hw = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      bw = 3,
      mw = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Dw(ww) {
      return (ww.nametagsHidden ? yw.NametagsHidden : 0) | (ww.crouchToggle ? yw.CrouchToggle : 0) | (ww.bhopDisabled ? yw.BhopDisabled : 0) | (ww.disableBobbing ? yw.DisableBobbing : 0) | (ww.ezTowering ? yw.EzTowering | yw.EzTowerJump : 0) | (ww.ezBridging ? yw.EzBridging : 0) | (ww.showChunkBorders ? yw.ShowChunkBorders : 0) | (ww.touchWalk ? yw.TouchWalk : 0) | (ww.edgeGuard ? yw.EdgeGuard : 0) | (ww.plainOthers ? yw.PlainOthers : 0)
    }
    const Yw = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      tw = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Mw = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      nw = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Vw = 5,
      Iw = 4294967295;

    function Nw(ww) {
      const dw = {
        off: 0,
        lit: mw.CellLight,
        all: mw.CellLight | mw.CellLightUnlit
      } [ww.cellLight];
      return (ww.showFog ? mw.ShowFog : 0) | (ww.lighting ? mw.Lighting : 0) | (ww.chunkFade ? mw.ChunkFade : 0) | dw
    }
    const Pw = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      yw = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        PlainOthers: 2048,
        All: 4095
      },
      Ew = {
        Release: 1,
        KeepTouches: 2
      },
      fw = {
        Point: 1,
        Stamped: 2
      },
      Jw = {
        Add: 1,
        Clear: 2
      },
      pw = 1,
      Tw = 8,
      Uw = 16777215,
      iw = 4,
      aw = {
        Resume: 1
      },
      Aw = {
        Held: 1
      };

    function jw(ww, dw) {
      return (ww | dw << 8) >>> 0
    }

    function hw(ww) {
      return 255 & ww
    }

    function qw(ww) {
      return ww >>> 8
    }

    function uw(ww) {
      return ww + 3 & -4
    }
    const rw = 16777216,
      lw = 20;
    const kw = 8,
      Qw = 8,
      Rw = 16777216,
      zw = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      ew = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Gw = 16,
      Fw = {
        Lost: 0,
        Gone: 1
      },
      Zw = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Xw(ww) {
      return ww === Zw.WorldgenSeed || ww === Zw.Generate
    }
    const Bw = 4,
      Lw = 99,
      gw = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      wd = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      dd = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      xd = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      sd = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Kd = 12,
      od = 16,
      vd = 4,
      Od = 12,
      Wd = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Sd = 4,
      Cd = 8,
      Hd = 8,
      bd = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      md = {
        Crit: 1,
        HitSelf: 2
      },
      Dd = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Yd = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      td = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      cd = 12,
      Md = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      nd = 67108864;

    function Vd(ww) {
      for (const [dw, xw] of Object.entries(sw.I))
        if (xw === ww) return dw;
      return `Unknown${ww}`
    }

    function Id(ww) {
      return {
        status: ww[sw.jb.Status],
        lastError: ww[sw.jb.LastError],
        lastErrorDetail: ww[sw.jb.LastErrorDetail],
        errorCount: ww[sw.jb.ErrorCount],
        frameIndex: ww[sw.jb.FrameIndex],
        tickIndex: ww[sw.jb.TickIndex],
        renderPending: ww[sw.jb.RenderPending],
        firstView: ww[sw.jb.FirstView],
        chunksCancelled: ww[sw.jb.ChunksCancelled]
      }
    }
  },
  8516: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      h: () => ow,
      i: () => Kw
    });
    var sw = xw(8524);

    function Kw(ww) {
      return "none" !== ww
    }

    function ow(ww, dw) {
      if (!ww) return "none";
      switch (dw) {
        case sw.sb.Drawn:
          return "drawn";
        case sw.sb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function vw(ww) {
      return "drawn" === ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);