export const id = 121;
export const ids = [121];
export const modules = {
  8383: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => jZ,
      $c: () => aZ.Hb,
      Ab: () => aZ.$,
      Ad: () => aZ.pc,
      B: () => uZ,
      Bb: () => IZ,
      Be: () => HZ,
      Cc: () => aZ.vb,
      Cd: () => aZ.uc,
      D: () => Cf,
      Dd: () => aZ.vc,
      E: () => SZ,
      Ee: () => iZ,
      Fb: () => oZ,
      Fc: () => dZ,
      H: () => AZ,
      Hb: () => aZ.bb,
      Hd: () => aZ.yc,
      Ib: () => aZ.fb,
      Ie: () => tZ,
      Jc: () => cZ,
      Jd: () => CZ,
      K: () => aZ.w,
      Kc: () => Nf,
      Ke: () => rZ,
      Ld: () => LZ,
      Le: () => PZ,
      M: () => qf,
      Mb: () => DZ,
      Me: () => nf,
      Nb: () => rf,
      Nd: () => aZ.Bc,
      Ne: () => vZ,
      Oc: () => nZ,
      Pd: () => aZ.Dc,
      Q: () => MZ,
      Rb: () => gZ,
      Rc: () => uf,
      S: () => pZ,
      Sd: () => ff,
      Tc: () => sZ.n,
      Td: () => aZ.Kc,
      Ub: () => aZ.hb,
      Ud: () => GZ,
      V: () => EZ,
      Vb: () => FZ,
      Vc: () => hZ,
      Wc: () => pf,
      Wd: () => zZ,
      X: () => zf,
      Xb: () => Qf,
      Xd: () => If,
      Yc: () => aZ.Eb,
      Yd: () => VZ,
      Zb: () => wZ,
      _d: () => YZ,
      ac: () => aZ.mb,
      bb: () => aZ.H,
      bd: () => aZ.Ib,
      cd: () => aZ.Kb,
      ce: () => kZ,
      d: () => aZ.d,
      dc: () => af,
      dd: () => aZ.Nb,
      e: () => aZ.e,
      ec: () => Gf,
      ed: () => aZ.Wb,
      fb: () => NZ,
      fc: () => aZ.nb,
      fd: () => hf,
      gc: () => Kf,
      ge: () => TZ,
      hb: () => aZ.L,
      hd: () => vf,
      i: () => aZ.f,
      jc: () => aZ.sb,
      jd: () => yf,
      kd: () => aZ.Yb,
      ke: () => OZ,
      lb: () => Zf,
      ld: () => aZ.$b,
      le: () => mZ,
      m: () => aZ.g,
      nc: () => sZ.h,
      oc: () => WZ,
      p: () => sf,
      pb: () => aZ.P,
      pd: () => aZ.dc,
      pe: () => RZ,
      qc: () => UZ,
      qd: () => BZ,
      re: () => gf,
      t: () => qZ,
      tb: () => xZ,
      te: () => of,
      uc: () => XZ,
      ud: () => aZ.kc,
      v: () => aZ.h,
      we: () => JZ,
      x: () => aZ.l,
      xb: () => aZ.Y,
      xd: () => aZ.mc,
      yb: () => aZ._,
      yc: () => eZ,
      ze: () => lZ
    });
    var aZ = QZ(8385),
      sZ = QZ(4543);
    const GZ = Math.round(1e3 / aZ.Kc),
      pZ = 4,
      yZ = 2;

    function rZ() {
      return crypto.getRandomValues(new Uint32Array(yZ))
    }
    const NZ = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      gZ = 16,
      IZ = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      CZ = 3,
      KZ = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function vZ(ZZ) {
      return (ZZ.nametagsHidden ? bZ.NametagsHidden : 0) | (ZZ.crouchToggle ? bZ.CrouchToggle : 0) | (ZZ.bhopDisabled ? bZ.BhopDisabled : 0) | (ZZ.disableBobbing ? bZ.DisableBobbing : 0) | (ZZ.ezTowering ? bZ.EzTowering | bZ.EzTowerJump : 0) | (ZZ.ezBridging ? bZ.EzBridging : 0) | (ZZ.showChunkBorders ? bZ.ShowChunkBorders : 0) | (ZZ.touchWalk ? bZ.TouchWalk : 0) | (ZZ.edgeGuard ? bZ.EdgeGuard : 0) | (ZZ.plainOthers ? bZ.PlainOthers : 0)
    }
    const uZ = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      qZ = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      zZ = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      hZ = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      oZ = 5,
      nZ = 4294967295;

    function JZ(ZZ) {
      const fZ = {
        off: 0,
        lit: KZ.CellLight,
        all: KZ.CellLight | KZ.CellLightUnlit
      } [ZZ.cellLight];
      return (ZZ.showFog ? KZ.ShowFog : 0) | (ZZ.lighting ? KZ.Lighting : 0) | (ZZ.chunkFade ? KZ.ChunkFade : 0) | fZ
    }
    const cZ = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      bZ = {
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
      AZ = {
        Release: 1,
        KeepTouches: 2
      },
      WZ = {
        Point: 1,
        Stamped: 2
      },
      SZ = {
        Add: 1,
        Clear: 2
      },
      LZ = 1,
      eZ = 8,
      MZ = 16777215,
      XZ = 4,
      dZ = {
        Resume: 1
      },
      EZ = {
        Held: 1
      };

    function tZ(ZZ, fZ) {
      return (ZZ | fZ << 8) >>> 0
    }

    function iZ(ZZ) {
      return 255 & ZZ
    }

    function HZ(ZZ) {
      return ZZ >>> 8
    }

    function PZ(ZZ) {
      return ZZ + 3 & -4
    }
    const UZ = 16777216,
      kZ = 20;
    const VZ = 8,
      DZ = 8,
      YZ = 16777216,
      OZ = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      FZ = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      TZ = 16,
      RZ = {
        Lost: 0,
        Gone: 1
      },
      mZ = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function lZ(ZZ) {
      return ZZ === mZ.WorldgenSeed || ZZ === mZ.Generate
    }
    const xZ = 4,
      wZ = 99,
      jZ = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      BZ = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Zf = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      ff = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      Qf = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      af = 12,
      sf = 16,
      Gf = 4,
      pf = 12,
      yf = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      rf = 4,
      Nf = 8,
      gf = 8,
      If = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Cf = {
        Crit: 1,
        HitSelf: 2
      },
      Kf = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      vf = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      uf = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      qf = 12,
      zf = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      hf = 67108864;

    function of(ZZ) {
      for (const [fZ, QZ] of Object.entries(aZ.H))
        if (QZ === ZZ) return fZ;
      return `Unknown${ZZ}`
    }

    function nf(ZZ) {
      return {
        status: ZZ[aZ.fb.Status],
        lastError: ZZ[aZ.fb.LastError],
        lastErrorDetail: ZZ[aZ.fb.LastErrorDetail],
        errorCount: ZZ[aZ.fb.ErrorCount],
        frameIndex: ZZ[aZ.fb.FrameIndex],
        tickIndex: ZZ[aZ.fb.TickIndex],
        renderPending: ZZ[aZ.fb.RenderPending],
        firstView: ZZ[aZ.fb.FirstView],
        chunksCancelled: ZZ[aZ.fb.ChunksCancelled]
      }
    }
  },
  8376: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => GZ,
      f: () => sZ
    });
    var aZ = QZ(8383);

    function sZ(ZZ) {
      return "none" !== ZZ
    }

    function GZ(ZZ, fZ) {
      if (!ZZ) return "none";
      switch (fZ) {
        case aZ.Ab.Drawn:
          return "drawn";
        case aZ.Ab.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function pZ(ZZ) {
      return "drawn" === ZZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);