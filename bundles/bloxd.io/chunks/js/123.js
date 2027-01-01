export const id = 123;
export const ids = [123];
export const modules = {
  8707: (CC, FC, zC) => {
    zC.d(FC, {
      $: () => GC,
      $d: () => eC,
      Ac: () => WC,
      Ae: () => dC,
      B: () => nF,
      Bc: () => GF,
      Bd: () => IC.Dc,
      Cb: () => IC.Z,
      Cc: () => SC,
      Eb: () => IC.bb,
      Ec: () => iF,
      Ee: () => SF,
      F: () => RC,
      Fc: () => wC.n,
      Fd: () => IC.Fc,
      Hb: () => XC,
      Hc: () => fC,
      Hd: () => FF,
      Ie: () => NC,
      J: () => aC,
      Jb: () => kF,
      Kc: () => gF,
      L: () => IC.A,
      Lb: () => vC,
      Lc: () => IC.Ab,
      Ld: () => IC.Ic,
      M: () => tF,
      Mb: () => IC.eb,
      Md: () => cC,
      Nc: () => IC.Bb,
      Nd: () => JC,
      O: () => xC,
      Ob: () => lC,
      P: () => gC,
      Pb: () => zF,
      Pc: () => IC.Db,
      R: () => QC,
      Rb: () => rC,
      Rd: () => pF,
      S: () => JF,
      Sb: () => IC.jb,
      Tc: () => IC.Hb,
      Uc: () => IC.Jb,
      Vb: () => IF,
      Vd: () => BC,
      W: () => AC,
      Wc: () => IC.Pb,
      Xb: () => cF,
      Yc: () => fF,
      Yd: () => mC,
      Zc: () => NF,
      Zd: () => TC,
      _: () => IC.G,
      _b: () => IC.lb,
      _c: () => yF,
      ab: () => IC.H,
      ac: () => MF,
      ad: () => IC.Sb,
      bd: () => IC.Wb,
      cd: () => IC.Xb,
      ce: () => LC,
      e: () => IC.e,
      eb: () => CF,
      ec: () => IC.pb,
      ed: () => oC,
      ee: () => jC,
      f: () => IC.f,
      fe: () => sC,
      gc: () => wC.i,
      gd: () => IC.ec,
      hb: () => IC.I,
      id: () => IC.ic,
      j: () => IC.i,
      je: () => vF,
      kc: () => HC,
      lb: () => YC,
      md: () => IC.mc,
      n: () => IC.l,
      nc: () => hC,
      ne: () => UF,
      o: () => wF,
      ob: () => IC.T,
      oe: () => PC,
      pb: () => IC.X,
      pd: () => IC.uc,
      pe: () => KC,
      rc: () => ZC,
      rd: () => IC.xc,
      s: () => tC,
      sb: () => IC.Y,
      sc: () => bC,
      sd: () => IC.Bc,
      se: () => qC,
      u: () => IC.m,
      ud: () => nC,
      ue: () => uC,
      w: () => IC.q,
      wb: () => pC,
      wc: () => IC.qb,
      xe: () => DC,
      yb: () => UC,
      yc: () => EC,
      yd: () => OC,
      z: () => iC,
      ze: () => kC
    });
    var IC = zC(8710),
      wC = zC(5071);
    const cC = Math.round(1e3 / IC.Ic),
      gC = 4,
      yC = 2;

    function kC() {
      return crypto.getRandomValues(new Uint32Array(yC))
    }
    const GC = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      vC = 16,
      pC = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4,
        Covered: 8
      },
      nC = 3,
      MC = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function NC(CC) {
      return (CC.nametagsHidden ? VC.NametagsHidden : 0) | (CC.crouchToggle ? VC.CrouchToggle : 0) | (CC.bhopDisabled ? VC.BhopDisabled : 0) | (CC.disableBobbing ? VC.DisableBobbing : 0) | (CC.ezTowering ? VC.EzTowering | VC.EzTowerJump : 0) | (CC.ezBridging ? VC.EzBridging : 0) | (CC.showChunkBorders ? VC.ShowChunkBorders : 0) | (CC.touchWalk ? VC.TouchWalk : 0) | (CC.edgeGuard ? VC.EdgeGuard : 0) | (CC.plainOthers ? VC.PlainOthers : 0)
    }
    const iC = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      tC = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      JC = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      fC = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      UC = 5,
      SC = 4294967295;

    function PC(CC) {
      const FC = {
        off: 0,
        lit: MC.CellLight,
        all: MC.CellLight | MC.CellLightUnlit
      } [CC.cellLight];
      return (CC.showFog ? MC.ShowFog : 0) | (CC.lighting ? MC.Lighting : 0) | (CC.chunkFade ? MC.ChunkFade : 0) | FC
    }
    const WC = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      VC = {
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
      aC = {
        Release: 1,
        KeepTouches: 2
      },
      HC = {
        Point: 1,
        Stamped: 2
      },
      RC = {
        Add: 1,
        Clear: 2
      },
      OC = 1,
      bC = 8,
      xC = 16777215,
      ZC = 4,
      EC = {
        Resume: 1
      },
      QC = {
        Held: 1
      };

    function DC(CC, FC) {
      return (CC | FC << 8) >>> 0
    }

    function uC(CC) {
      return 255 & CC
    }

    function qC(CC) {
      return CC >>> 8
    }

    function dC(CC) {
      return CC + 3 & -4
    }
    const hC = 16777216,
      TC = 20;
    const BC = 8,
      XC = 8,
      mC = 16777216,
      LC = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      lC = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      eC = 16,
      sC = {
        Lost: 0,
        Gone: 1
      },
      jC = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function KC(CC) {
      return CC === jC.WorldgenSeed || CC === jC.Generate
    }
    const YC = 4,
      rC = 99,
      AC = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      oC = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      CF = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      FF = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      zF = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      IF = 12,
      wF = 16,
      cF = 4,
      gF = 12,
      yF = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      kF = 4,
      GF = 8,
      vF = 8,
      pF = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      nF = {
        Crit: 1,
        HitSelf: 2
      },
      MF = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      NF = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      iF = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      tF = 12,
      JF = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      fF = 67108864;

    function UF(CC) {
      for (const [FC, zC] of Object.entries(IC.G))
        if (zC === CC) return FC;
      return `Unknown${CC}`
    }

    function SF(CC) {
      return {
        status: CC[IC.bb.Status],
        lastError: CC[IC.bb.LastError],
        lastErrorDetail: CC[IC.bb.LastErrorDetail],
        errorCount: CC[IC.bb.ErrorCount],
        frameIndex: CC[IC.bb.FrameIndex],
        tickIndex: CC[IC.bb.TickIndex],
        renderPending: CC[IC.bb.RenderPending],
        firstView: CC[IC.bb.FirstView],
        chunksCancelled: CC[IC.bb.ChunksCancelled]
      }
    }
  },
  8702: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => cC,
      e: () => wC
    });
    var IC = zC(8707);

    function wC(CC) {
      return "none" !== CC
    }

    function cC(CC, FC) {
      if (!CC) return "none";
      switch (FC) {
        case IC.sb.Drawn:
          return "drawn";
        case IC.sb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function gC(CC) {
      return "drawn" === CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);