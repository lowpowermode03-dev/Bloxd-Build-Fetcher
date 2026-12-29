export const id = 123;
export const ids = [123];
export const modules = {
  8393: (hh, bh, Bh) => {
    Bh.d(bh, {
      $: () => nb,
      B: () => Kh,
      Cb: () => jh,
      Cc: () => qh,
      D: () => Xh,
      Eb: () => Gh,
      Ec: () => zh,
      F: () => Sh,
      G: () => vb,
      Hc: () => kb,
      Ib: () => yh,
      Ic: () => Vh,
      J: () => Hh,
      K: () => sh,
      Kb: () => eh,
      Lb: () => Ph,
      M: () => Ob,
      Mc: () => Rb,
      N: () => fh,
      Ob: () => Vb,
      Q: () => Fh,
      R: () => gh,
      Rb: () => Bb,
      Ub: () => uh,
      V: () => Oh,
      W: () => vh,
      Wb: () => rh,
      Y: () => xh,
      Z: () => kh,
      Zb: () => Mh,
      _: () => ah,
      bc: () => Uh,
      cb: () => Wh,
      d: () => Yh,
      eb: () => Th,
      ec: () => ph,
      fb: () => oh,
      g: () => ih,
      ic: () => dh,
      jb: () => nh,
      k: () => lh,
      l: () => Ch,
      lb: () => Zh,
      mc: () => Dh,
      n: () => mh,
      nc: () => ch,
      o: () => wh,
      pb: () => Nh,
      pc: () => Ah,
      q: () => th,
      t: () => Jh,
      tb: () => Rh,
      tc: () => xb,
      v: () => Ih,
      vb: () => Lh,
      wc: () => Eh,
      xc: () => hb,
      y: () => Zb,
      yb: () => Qh,
      yc: () => bb
    });
    const xh = 42,
      Vh = 33.333333333333336,
      kh = {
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
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      Oh = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      vh = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Zh = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Rh = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      nh = {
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
      oh = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      Wh = 22,
      Th = {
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
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      Hh = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      th = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      fh = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Xh = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Kh = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      mh = {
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
      wh = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      lh = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Ch = 16,
      ih = 524288,
      Yh = 1048576,
      Qh = 8,
      Lh = 1,
      ph = {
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
      dh = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Ih = 6,
      Jh = 1,
      Sh = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      ah = {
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
      Nh = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      gh = {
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
      Fh = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      sh = 4,
      qh = 4,
      zh = 65535,
      ch = {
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
      Dh = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      jh = 88,
      eh = 0,
      Gh = 24,
      yh = 48,
      Ph = 80,
      rh = {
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
      Uh = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Ah = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Mh = {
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
      Eh = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      uh = 65535,
      hb = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      bb = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Bb = 2,
      xb = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Vb = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      kb = {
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
      Ob = {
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
      vb = {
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
      Zb = 8,
      Rb = {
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
      nb = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39660: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      c: () => nh,
      d: () => Oh
    });
    var xh = Bh(87),
      Vh = Bh(777),
      kh = Bh(6528);

    function Oh(hh, bh, Bh) {
      if ("webgpu" === hh) return Bh ? ((0, xh.seedGpuVendor)(Bh), {
        vendor: Bh,
        renderer: ""
      }) : null;
      try {
        const Bh = oh(hh, bh);
        "webgl" === hh && Bh && (0, Vh.H)(Bh);
        const Oh = null === Bh || void 0 === Bh ? void 0 : Bh.getExtension("WEBGL_debug_renderer_info");
        if (Bh && Oh) {
          const hh = String(Bh.getParameter(Oh.UNMASKED_VENDOR_WEBGL)),
            bh = String(Bh.getParameter(Oh.UNMASKED_RENDERER_WEBGL));
          return (0, xh.seedGpuVendor)(hh), (0, Vh.L)(hh, bh), (0, kh.o)(bh), {
            vendor: hh,
            renderer: bh
          }
        }
        Bh && (0, Vh.L)(String(Bh.getParameter(Bh.VENDOR)), String(Bh.getParameter(Bh.RENDERER)))
      } catch {}
      return (0, kh.x)(), null
    }
    const vh = !0;
    let Zh = !1;

    function Rh(hh) {
      const bh = [];
      try {
        const Bh = oh("webgl", hh);
        if (Bh) {
          const hh = Bh.getExtension("WEBGL_debug_renderer_info"),
            xh = [Bh.VENDOR, Bh.RENDERER, ...hh ? [hh.UNMASKED_VENDOR_WEBGL, hh.UNMASKED_RENDERER_WEBGL] : []];
          bh.push(...xh.map((hh => String(Bh.getParameter(hh)))))
        }
      } catch {}
      const Bh = bh.join(" ");
      Zh = vh && /PowerVR|Imagination/.test(Bh) && Bh.includes("ANGLE"), Zh && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function nh() {
      return Zh
    }

    function oh(hh, bh) {
      return "transferControlToOffscreen" in bh ? "webgl" === hh ? bh.getContext("webgl2") : bh.getContext("webgl") : bh.getContext("webgl2")
    }
  },
  39674: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rh,
      h: () => Wh,
      j: () => oh
    });
    var xh = Bh(933),
      Vh = Bh(6377),
      kh = Bh(87),
      Oh = Bh(768),
      vh = Bh(1020);
    const Zh = new Set;

    function Rh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zh;
      if (vh.e) return;
      const bh = (0, kh.pageOperatingSystem)();
      if ("android" !== bh && "windows" !== bh) return;
      if ("windows" === bh) {
        if ((0, vh.b)("webgl_default")) return;
        return hh => "qualcomm" === (0, kh.normaliseGpuVendor)((0, Oh.e)(hh).vendor)
      }
      const Bh = (0, xh.t)();
      return null !== Bh && hh.has(Bh) ? hh => (0, xh.s)((0, Oh.e)(hh).vendor, Bh) : "compat" === (0, Vh.f)() ? function(hh) {
        if (null !== hh && Vh.b.has(hh)) return;
        return bh => {
          const {
            vendor: Bh,
            architecture: vh
          } = (0, Oh.e)(bh);
          return null !== hh ? function(hh, bh) {
            return (0, xh.s)(hh, bh) || (0, xh.m)(hh, "") === bh
          }(Bh, hh) : !nh.has((0, kh.normaliseGpuVendor)(Bh)) && !Vh.b.has((0, xh.m)(Bh, vh))
        }
      }(Bh) : void 0
    }
    const nh = new Set(["arm", "powervr"]);

    function oh(hh, bh) {
      return "override" === hh ? () => !0 : bh()
    }
    async function Wh() {
      try {
        const hh = Rh(),
          bh = navigator.gpu;
        if (void 0 === hh || void 0 === bh) return !1;
        const Bh = await (0, Oh.o)(bh, {
          seed: !1,
          compatibility: hh
        });
        return "string" !== typeof Bh && Bh.compatibility && !(0, Oh.i)(Bh.adapter)
      } catch (hh) {
        return console.error("WebGPU compatibility-mode adapter request failed.", hh), !1
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);