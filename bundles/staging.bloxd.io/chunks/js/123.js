export const id = 123;
export const ids = [123];
export const modules = {
  8645: (KK, wK, iK) => {
    iK.d(wK, {
      $: () => dK,
      $b: () => BK,
      A: () => PK,
      Bb: () => OK,
      Cc: () => Kw,
      D: () => cK,
      Db: () => QK,
      Ec: () => ww,
      F: () => JK,
      Hb: () => hK,
      Hc: () => oK,
      Ib: () => HK,
      J: () => Vw,
      Jb: () => yK,
      Kc: () => FK,
      L: () => jK,
      Lc: () => Aw,
      Mb: () => SK,
      N: () => eK,
      Nc: () => aK,
      Ob: () => mK,
      Qc: () => Qw,
      R: () => Xw,
      Sb: () => zK,
      Tb: () => TK,
      Ub: () => aw,
      V: () => RK,
      X: () => fK,
      Yb: () => iw,
      ac: () => GK,
      cb: () => XK,
      dc: () => lK,
      e: () => LK,
      g: () => IK,
      gb: () => VK,
      hc: () => EK,
      i: () => qK,
      jb: () => pK,
      k: () => gK,
      lc: () => NK,
      mb: () => AK,
      nb: () => MK,
      o: () => uK,
      ob: () => Ww,
      oc: () => bK,
      p: () => YK,
      pc: () => xK,
      q: () => tK,
      qb: () => vK,
      s: () => DK,
      sc: () => ZK,
      tb: () => sK,
      u: () => CK,
      vb: () => UK,
      w: () => rw,
      wc: () => kK,
      xb: () => WK,
      xc: () => pw,
      yb: () => rK,
      zc: () => nK
    });
    const pK = 42,
      aK = 33.333333333333336,
      AK = {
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
      XK = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      VK = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      rK = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      QK = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      WK = {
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
      UK = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      vK = 22,
      sK = {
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
      jK = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      tK = {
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
      RK = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      cK = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      PK = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      uK = {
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
      YK = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      qK = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      gK = 16,
      IK = 524288,
      LK = 1048576,
      HK = 8,
      hK = 1,
      NK = {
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
      bK = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      CK = 6,
      DK = 1,
      JK = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      MK = {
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
      OK = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      dK = {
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
      fK = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      eK = 4,
      oK = 4,
      FK = 65535,
      ZK = {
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
      xK = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      yK = 88,
      zK = 0,
      SK = 24,
      mK = 48,
      TK = 80,
      GK = {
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
      EK = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      kK = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      lK = {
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
      nK = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      BK = 65535,
      Kw = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      ww = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      iw = 2,
      pw = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      aw = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Aw = {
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
      Xw = {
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
      Vw = {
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
      rw = 8,
      Qw = {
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
      Ww = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39700: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK,
      f: () => WK,
      i: () => XK
    });
    var pK = iK(96),
      aK = iK(746),
      AK = iK(6655);

    function XK(KK, wK, iK) {
      if ("webgpu" === KK) return iK ? ((0, pK.seedGpuVendor)(iK), {
        vendor: iK,
        renderer: ""
      }) : null;
      try {
        const iK = UK(KK, wK);
        "webgl" === KK && iK && (0, aK.v)(iK);
        const XK = null === iK || void 0 === iK ? void 0 : iK.getExtension("WEBGL_debug_renderer_info");
        if (iK && XK) {
          const KK = String(iK.getParameter(XK.UNMASKED_VENDOR_WEBGL)),
            wK = String(iK.getParameter(XK.UNMASKED_RENDERER_WEBGL));
          return (0, pK.seedGpuVendor)(KK), (0, aK.C)(KK, wK), (0, AK.k)(wK), {
            vendor: KK,
            renderer: wK
          }
        }
        iK && (0, aK.C)(String(iK.getParameter(iK.VENDOR)), String(iK.getParameter(iK.RENDERER)))
      } catch {}
      return (0, AK.t)(), null
    }
    const VK = !0;
    let rK = !1;

    function QK(KK) {
      const wK = [];
      try {
        const iK = UK("webgl", KK);
        if (iK) {
          const KK = iK.getExtension("WEBGL_debug_renderer_info"),
            pK = [iK.VENDOR, iK.RENDERER, ...KK ? [KK.UNMASKED_VENDOR_WEBGL, KK.UNMASKED_RENDERER_WEBGL] : []];
          wK.push(...pK.map((KK => String(iK.getParameter(KK)))))
        }
      } catch {}
      const iK = wK.join(" ");
      rK = VK && /PowerVR|Imagination/.test(iK) && iK.includes("ANGLE"), rK && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function WK() {
      return rK
    }

    function UK(KK, wK) {
      return "transferControlToOffscreen" in wK ? "webgl" === KK ? wK.getContext("webgl2") : wK.getContext("webgl") : wK.getContext("webgl2")
    }
  },
  39710: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK,
      g: () => vK,
      k: () => UK
    });
    var pK = iK(905),
      aK = iK(6533),
      AK = iK(96),
      XK = iK(743),
      VK = iK(1018);
    const rK = new Set;

    function QK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rK;
      if (VK.e) return;
      const wK = (0, AK.pageOperatingSystem)();
      if ("android" !== wK && "windows" !== wK) return;
      if ("windows" === wK) {
        if ((0, VK.d)("webgl_default")) return;
        return KK => "qualcomm" === (0, AK.normaliseGpuVendor)((0, XK.d)(KK).vendor)
      }
      const iK = (0, pK.q)();
      return null !== iK && KK.has(iK) ? KK => (0, pK.p)((0, XK.d)(KK).vendor, iK) : "compat" === (0, aK.c)() ? function(KK) {
        if (null !== KK && aK.b.has(KK)) return;
        return wK => {
          const {
            vendor: iK,
            architecture: VK
          } = (0, XK.d)(wK);
          return null !== KK ? function(KK, wK) {
            return (0, pK.p)(KK, wK) || (0, pK.g)(KK, "") === wK
          }(iK, KK) : !WK.has((0, AK.normaliseGpuVendor)(iK)) && !aK.b.has((0, pK.g)(iK, VK))
        }
      }(iK) : void 0
    }
    const WK = new Set(["arm", "powervr"]);

    function UK(KK, wK) {
      return "override" === KK ? () => !0 : wK()
    }
    async function vK() {
      try {
        const KK = QK(),
          wK = navigator.gpu;
        if (void 0 === KK || void 0 === wK) return !1;
        const iK = await (0, XK.l)(wK, {
          seed: !1,
          compatibility: KK
        });
        return "string" !== typeof iK && iK.compatibility && !(0, XK.f)(iK.adapter)
      } catch (KK) {
        return console.error("WebGPU compatibility-mode adapter request failed.", KK), !1
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);