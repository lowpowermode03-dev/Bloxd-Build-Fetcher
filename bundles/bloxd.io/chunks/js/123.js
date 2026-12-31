export const id = 123;
export const ids = [123];
export const modules = {
  8668: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => EU.M,
      $d: () => EU.Sc,
      $e: () => LU,
      Bc: () => hp,
      Bd: () => EU.uc,
      Be: () => kU,
      C: () => FU,
      Cb: () => jU,
      Ec: () => TU,
      Fb: () => sp,
      Fc: () => Kp,
      Fd: () => EU.vc,
      Fe: () => yU,
      G: () => lU,
      Gd: () => EU.zc,
      Hc: () => cU.g,
      He: () => Dp,
      I: () => EU.F,
      Ib: () => DU,
      Kd: () => EU.Fc,
      Lc: () => CU,
      Ld: () => EU.Ic,
      Le: () => rp,
      M: () => Vp,
      Mb: () => EU.pb,
      Md: () => EU.Kc,
      Ne: () => fU,
      Oc: () => dp,
      Oe: () => oU,
      Pd: () => AU,
      Q: () => ZU,
      Qb: () => tU,
      Qc: () => EU.Wb,
      Qe: () => NU,
      Rb: () => ap,
      Rd: () => PU,
      Re: () => YU,
      S: () => dU,
      Ub: () => mU,
      Uc: () => EU.Yb,
      Ud: () => EU.Lc,
      Ue: () => uU,
      Vb: () => EU.xb,
      W: () => BU,
      X: () => bp,
      Xc: () => EU.$b,
      Xd: () => EU.Oc,
      Yd: () => pp,
      Ye: () => sU,
      Zb: () => Ep,
      _: () => wU,
      _c: () => EU.ac,
      ac: () => Xp,
      bb: () => hU,
      bc: () => EU.Bb,
      bd: () => EU.cc,
      bf: () => Tp,
      c: () => EU.e,
      d: () => EU.g,
      de: () => XU,
      e: () => EU.i,
      eb: () => EU.Q,
      ec: () => np,
      f: () => EU.m,
      fd: () => EU.jc,
      ff: () => MU,
      gb: () => Up,
      hc: () => EU.Jb,
      he: () => bU,
      i: () => cp,
      id: () => Cp,
      kb: () => EU.U,
      kc: () => cU.e,
      ke: () => vp,
      l: () => VU,
      lb: () => gU,
      lc: () => RU,
      ld: () => Mp,
      nb: () => EU.cb,
      ne: () => iU,
      o: () => EU.q,
      ob: () => EU.gb,
      oc: () => GU,
      pd: () => Hp,
      pe: () => eU,
      qb: () => EU.kb,
      qc: () => xU,
      r: () => EU.s,
      rc: () => IU,
      sc: () => EU.Nb,
      sd: () => EU.lc,
      tb: () => vU,
      te: () => SU,
      ue: () => JU,
      v: () => KU,
      vb: () => rU,
      vd: () => EU.mc,
      wc: () => zU,
      wd: () => EU.oc,
      xb: () => EU.lb,
      xd: () => OU,
      y: () => Ap,
      yb: () => EU.mb,
      yc: () => WU,
      ye: () => QU
    });
    var EU = aU(8673),
      cU = aU(5061);
    const XU = Math.round(1e3 / EU.Sc),
      dU = 4,
      HU = 2;

    function sU() {
      return crypto.getRandomValues(new Uint32Array(HU))
    }
    const hU = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      DU = 16,
      vU = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4,
        Covered: 8
      },
      AU = 3,
      nU = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function MU(UU) {
      return (UU.nametagsHidden ? qU.NametagsHidden : 0) | (UU.crouchToggle ? qU.CrouchToggle : 0) | (UU.bhopDisabled ? qU.BhopDisabled : 0) | (UU.disableBobbing ? qU.DisableBobbing : 0) | (UU.ezTowering ? qU.EzTowering | qU.EzTowerJump : 0) | (UU.ezBridging ? qU.EzBridging : 0) | (UU.showChunkBorders ? qU.ShowChunkBorders : 0) | (UU.touchWalk ? qU.TouchWalk : 0) | (UU.edgeGuard ? qU.EdgeGuard : 0) | (UU.plainOthers ? qU.PlainOthers : 0)
    }
    const KU = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      VU = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      bU = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      CU = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      rU = 5,
      TU = 4294967295;

    function fU(UU) {
      const pU = {
        off: 0,
        lit: nU.CellLight,
        all: nU.CellLight | nU.CellLightUnlit
      } [UU.cellLight];
      return (UU.showFog ? nU.ShowFog : 0) | (UU.lighting ? nU.Lighting : 0) | (UU.chunkFade ? nU.ChunkFade : 0) | pU
    }
    const WU = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      qU = {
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
      lU = {
        Release: 1,
        KeepTouches: 2
      },
      RU = {
        Point: 1,
        Stamped: 2
      },
      FU = {
        Add: 1,
        Clear: 2
      },
      PU = 1,
      IU = 8,
      ZU = 16777215,
      xU = 4,
      zU = {
        Resume: 1
      },
      BU = {
        Held: 1
      };

    function uU(UU, pU) {
      return (UU | pU << 8) >>> 0
    }

    function YU(UU) {
      return 255 & UU
    }

    function NU(UU) {
      return UU >>> 8
    }

    function LU(UU) {
      return UU + 3 & -4
    }
    const GU = 16777216,
      SU = 20;
    const iU = 8,
      jU = 8,
      eU = 16777216,
      QU = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      tU = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      JU = 16,
      yU = {
        Lost: 0,
        Gone: 1
      },
      kU = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function oU(UU) {
      return UU === kU.WorldgenSeed || UU === kU.Generate
    }
    const gU = 4,
      mU = 99,
      wU = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      OU = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Up = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      pp = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      ap = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Ep = 12,
      cp = 16,
      Xp = 4,
      dp = 12,
      Hp = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      sp = 4,
      hp = 8,
      Dp = 8,
      vp = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Ap = {
        Crit: 1,
        HitSelf: 2
      },
      np = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Mp = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Kp = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Vp = 12,
      bp = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Cp = 67108864;

    function rp(UU) {
      for (const [pU, aU] of Object.entries(EU.M))
        if (aU === UU) return pU;
      return `Unknown${UU}`
    }

    function Tp(UU) {
      return {
        status: UU[EU.mb.Status],
        lastError: UU[EU.mb.LastError],
        lastErrorDetail: UU[EU.mb.LastErrorDetail],
        errorCount: UU[EU.mb.ErrorCount],
        frameIndex: UU[EU.mb.FrameIndex],
        tickIndex: UU[EU.mb.TickIndex],
        renderPending: UU[EU.mb.RenderPending],
        firstView: UU[EU.mb.FirstView],
        chunksCancelled: UU[EU.mb.ChunksCancelled]
      }
    }
  },
  8662: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      h: () => XU,
      i: () => cU
    });
    var EU = aU(8668);

    function cU(UU) {
      return "none" !== UU
    }

    function XU(UU, pU) {
      if (!UU) return "none";
      switch (pU) {
        case EU.qb.Drawn:
          return "drawn";
        case EU.qb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function dU(UU) {
      return "drawn" === UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);