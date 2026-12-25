export const id = 123;
export const ids = [122, 123];
export const modules = {
  8095: (tt, rt, Bt) => {
    Bt.d(rt, {
      $b: () => Gt,
      A: () => yt,
      Bb: () => jt,
      Bc: () => rr,
      D: () => Lr,
      Db: () => Ot,
      Ec: () => Tt,
      F: () => Mt,
      G: () => Vt,
      Gc: () => ut,
      Hb: () => qt,
      I: () => gr,
      Jb: () => lt,
      Kb: () => ot,
      Kc: () => Nr,
      L: () => Wt,
      Mc: () => St,
      Ob: () => zt,
      P: () => Ct,
      Pb: () => et,
      Pc: () => Dr,
      R: () => st,
      Sb: () => Sr,
      T: () => gt,
      Tb: () => Br,
      Ub: () => Et,
      X: () => Lt,
      Y: () => kt,
      Yb: () => Ht,
      Z: () => Nt,
      ab: () => Ft,
      b: () => ht,
      bc: () => vt,
      c: () => wt,
      dc: () => Pt,
      e: () => Qt,
      eb: () => dr,
      h: () => Zt,
      hb: () => nt,
      hc: () => ct,
      jc: () => At,
      kb: () => Ut,
      l: () => Xt,
      lb: () => xt,
      m: () => it,
      mc: () => Jt,
      pb: () => dt,
      q: () => mt,
      qc: () => It,
      rb: () => Yt,
      s: () => bt,
      ub: () => pt,
      uc: () => kr,
      w: () => Yr,
      wc: () => Rt,
      x: () => Kt,
      xb: () => Dt,
      y: () => ft,
      yc: () => tr
    });
    const kt = 38,
      St = 33.333333333333336,
      Nt = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37
      },
      gt = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Lt = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Yt = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Dt = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      dt = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      xt = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      nt = 18,
      Ut = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17
      },
      Mt = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      it = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        Words: 15
      },
      Wt = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      ft = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Kt = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      Zt = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      Xt = {
        Low: 0,
        Default: 1,
        High: 2
      },
      Qt = 16,
      wt = 262144,
      ht = 524288,
      Ot = 8,
      jt = 1,
      Pt = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      ct = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      bt = 6,
      mt = 1,
      yt = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Ft = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      pt = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      st = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Ct = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Vt = 4,
      Tt = 4,
      ut = 65535,
      Jt = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      At = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      qt = 88,
      zt = 0,
      lt = 24,
      ot = 48,
      et = 80,
      Ht = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      vt = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      It = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Gt = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Rt = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Et = 65535,
      tr = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      rr = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Br = 2,
      kr = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Sr = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Nr = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      gr = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Lr = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Yr = 8,
      Dr = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      dr = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39279: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      h: () => Dt,
      l: () => Nt
    });
    var kt = Bt(112),
      St = Bt(824);

    function Nt(tt, rt, Bt) {
      if ("webgpu" === tt) return Bt ? ((0, kt.seedGpuVendor)(Bt), {
        vendor: Bt,
        renderer: ""
      }) : null;
      try {
        const Bt = dt(tt, rt);
        "webgl" === tt && Bt && (0, St.C)(Bt);
        const Nt = null === Bt || void 0 === Bt ? void 0 : Bt.getExtension("WEBGL_debug_renderer_info");
        if (Bt && Nt) {
          const tt = String(Bt.getParameter(Nt.UNMASKED_VENDOR_WEBGL)),
            rt = String(Bt.getParameter(Nt.UNMASKED_RENDERER_WEBGL));
          return (0, kt.seedGpuVendor)(tt), (0, St.F)(tt, rt), {
            vendor: tt,
            renderer: rt
          }
        }
        Bt && (0, St.F)(String(Bt.getParameter(Bt.VENDOR)), String(Bt.getParameter(Bt.RENDERER)))
      } catch {}
      return null
    }
    const gt = !0;
    let Lt = !1;

    function Yt(tt) {
      const rt = [];
      try {
        const Bt = dt("webgl", tt);
        if (Bt) {
          const tt = Bt.getExtension("WEBGL_debug_renderer_info"),
            kt = [Bt.VENDOR, Bt.RENDERER, ...tt ? [tt.UNMASKED_VENDOR_WEBGL, tt.UNMASKED_RENDERER_WEBGL] : []];
          rt.push(...kt.map((tt => String(Bt.getParameter(tt)))))
        }
      } catch {}
      const Bt = rt.join(" ");
      Lt = gt && /PowerVR|Imagination/.test(Bt) && Bt.includes("ANGLE"), Lt && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Dt() {
      return Lt
    }

    function dt(tt, rt) {
      return "transferControlToOffscreen" in rt ? "webgl" === tt ? rt.getContext("webgl2") : rt.getContext("webgl") : rt.getContext("webgl2")
    }
  },
  39298: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Dt,
      d: () => nt,
      e: () => xt
    });
    var kt = Bt(969),
      St = Bt(6096),
      Nt = Bt(112),
      gt = Bt(816),
      Lt = Bt(1025);
    const Yt = new Set;

    function Dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yt;
      if (Lt.i) return;
      const rt = (0, Nt.pageOperatingSystem)();
      if ("android" !== rt && "windows" !== rt) return;
      if ("windows" === rt) {
        if ((0, Lt.e)("webgl_default")) return;
        return tt => "qualcomm" === (0, Nt.normaliseGpuVendor)((0, gt.d)(tt).vendor)
      }
      const Bt = (0, kt.r)();
      return null !== Bt && tt.has(Bt) ? tt => (0, kt.p)((0, gt.d)(tt).vendor, Bt) : "compat" === (0, St.e)() ? function(tt) {
        if (null !== tt && St.b.has(tt)) return;
        return rt => {
          const {
            vendor: Bt,
            architecture: Lt
          } = (0, gt.d)(rt);
          return null !== tt ? function(tt, rt) {
            return (0, kt.p)(tt, rt) || (0, kt.f)(tt, "") === rt
          }(Bt, tt) : !dt.has((0, Nt.normaliseGpuVendor)(Bt)) && !St.b.has((0, kt.f)(Bt, Lt))
        }
      }(Bt) : void 0
    }
    const dt = new Set(["arm", "powervr"]);

    function xt(tt, rt) {
      return "override" === tt ? () => !0 : rt()
    }
    async function nt() {
      try {
        const tt = Dt(),
          rt = navigator.gpu;
        if (void 0 === tt || void 0 === rt) return !1;
        const Bt = await (0, gt.m)(rt, {
          seed: !1,
          compatibility: tt
        });
        return "string" !== typeof Bt && Bt.compatibility && !(0, gt.i)(Bt.adapter)
      } catch (tt) {
        return console.error("WebGPU compatibility-mode adapter request failed.", tt), !1
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);