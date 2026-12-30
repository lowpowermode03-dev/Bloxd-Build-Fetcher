export const id = 349;
export const ids = [349];
export const modules = {
  44745: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => pD,
      Ac: () => GD,
      B: () => YE,
      Bd: () => nD,
      Be: () => Ya,
      Bf: () => mc,
      Cb: () => VD,
      Cc: () => sE,
      Cd: () => ID,
      Db: () => eE,
      Dd: () => jE,
      Dg: () => Ca,
      E: () => yD,
      Ec: () => nE,
      Ee: () => qa,
      Ef: () => Ec,
      F: () => mE,
      Fe: () => Ja,
      Gb: () => gD,
      Gd: () => hE,
      Gf: () => cc,
      Hb: () => Da,
      Hc: () => aE,
      Id: () => xD,
      Ie: () => Ba,
      J: () => tD,
      Jc: () => ND,
      K: () => HD,
      Kf: () => kc,
      L: () => KD,
      Lb: () => QD,
      Mc: () => WD,
      Md: () => yE,
      Me: () => Oa,
      N: () => zE,
      Nf: () => ga,
      Ob: () => OD,
      Oc: () => cD,
      Oe: () => ra,
      Pd: () => pE,
      Pf: () => Ma,
      Q: () => SD,
      Qd: () => xE,
      Rb: () => ZD,
      Sc: () => PD,
      Se: () => La,
      T: () => fD,
      Tb: () => EE,
      Td: () => DE,
      Tf: () => ja,
      Ue: () => Qa,
      V: () => sc,
      Vb: () => FE,
      Vf: () => Za,
      Wc: () => TE,
      Wf: () => Xa,
      X: () => dE,
      Xd: () => dD,
      Yb: () => YD,
      Ye: () => za,
      Zb: () => rD,
      Zc: () => jD,
      _d: () => zD,
      _e: () => ia,
      _f: () => oa,
      ae: () => wD,
      ag: () => ba,
      bb: () => ZE,
      bc: () => kE,
      bd: () => FD,
      be: () => uD,
      bf: () => xa,
      bg: () => la,
      c: () => kD,
      cb: () => OE,
      cc: () => eD,
      e: () => TD,
      eb: () => UD,
      ed: () => CD,
      fb: () => gE,
      fc: () => bD,
      fe: () => na,
      ff: () => nc,
      fg: () => Fa,
      ge: () => Tc,
      hb: () => oD,
      hc: () => IE,
      hd: () => ka,
      hf: () => Pa,
      i: () => AD,
      ib: () => ca,
      ig: () => Ra,
      jd: () => Ta,
      ke: () => da,
      kf: () => Ka,
      l: () => XD,
      lb: () => ma,
      lc: () => sD,
      ld: () => MD,
      lf: () => Na,
      m: () => sa,
      me: () => Va,
      mg: () => Aa,
      nc: () => lE,
      o: () => va,
      ob: () => LD,
      pc: () => iD,
      pd: () => BD,
      pe: () => wa,
      pf: () => Ha,
      q: () => vD,
      qb: () => aa,
      qe: () => fa,
      qg: () => Wa,
      r: () => iE,
      rc: () => hD,
      sc: () => UE,
      sf: () => ta,
      sg: () => Ua,
      t: () => fE,
      tb: () => Ea,
      td: () => qD,
      tf: () => Ga,
      ub: () => SE,
      ue: () => Sa,
      uf: () => Dc,
      vb: () => vE,
      vc: () => cE,
      vd: () => RD,
      vg: () => ea,
      wd: () => JD,
      wf: () => vc,
      x: () => lD,
      xd: () => CE,
      xf: () => ac,
      xg: () => ha,
      yc: () => uE,
      ye: () => pa,
      zb: () => mD,
      zg: () => ya
    });
    const cD = -2147483648,
      mD = 12,
      kD = 12,
      TD = 4095,
      vD = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      nD = {
        Alive: 1,
        Crouching: 2,
        OnGround: 4,
        InFluid: 8,
        Spectating: 16,
        AttemptingBreak: 32,
        Aiming: 64,
        FirstPerson: 128,
        Replay: 256,
        Breaking: 512,
        CursorAim: 1024,
        FreeCam: 2048,
        ZoomFirstPerson: 4096,
        JumpHeld: 8192,
        Flying: 16384,
        CanFly: 32768,
        PadSneakToggled: 65536,
        DropAhead: 131072,
        FreeCamMoves: 262144
      },
      sD = {
        None: 0,
        Entity: 1,
        Open: 2,
        Close: 3,
        Milk: 4,
        Shear: 5,
        Tame: 6,
        TameWith: 7,
        Feed: 8,
        Ride: 9
      },
      ID = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      uD = {
        Alive: 16
      },
      yD = 32,
      SD = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      CD = {
        opacity: 0,
        zIndex: 1,
        overlayColour: 2,
        canAttack: 3,
        canSee: 4,
        interactable: 5,
        interactionPrompt: 6,
        showDamageAmounts: 7,
        lockHeadToBody: 8,
        killfeedColour: 9,
        meshScaling: 10,
        colorInLobbyLeaderboard: 11,
        lobbyLeaderboardValues: 12,
        lobbyLeaderboardTags: 13,
        nameTagInfo: 14,
        hasPriorityNametag: 15,
        alwaysInInterest: 16,
        multilineTextBox: 17,
        ranks: 18,
        nameColour: 19,
        hideNameSeed: 20,
        _leaderboardAround: 21,
        _invincible: 22,
        _isAlive: 23,
        _invisibleEffect: 24,
        _glowingEffect: 25,
        _armourReductionSum: 26,
        _protectionEnchantSum: 27,
        _receivingDamageMultiplier: 28
      },
      FD = 4294967295,
      jD = 0,
      VD = 4294967295,
      eD = 4,
      bD = 123,
      WD = -2147483648,
      wD = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      MD = 51,
      AD = 5,
      PD = 4294967295,
      ND = 4294967295,
      GD = 128,
      tD = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      KD = 16,
      HD = 255,
      QD = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      rD = {
        AltVeto: 1,
        AltAction: 2,
        Click: 3,
        ChangeBlock: 4,
        DropItem: 5,
        Tick: 6,
        Message: 7,
        Create: 8,
        Director: 11
      },
      qD = {
        Hotbar: 256,
        Drop: 257
      },
      BD = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      JD = {
        Rate: 0,
        Gyro: 1
      },
      RD = {
        Active: 1,
        JumpHeld: 2,
        JumpPressed: 4,
        Running: 8,
        SprintHeld: 16,
        SneakHeld: 32,
        SneakHoldMode: 64,
        Peek: 128,
        EndToggle: 256
      },
      XD = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      oD = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      LD = {
        LookPointed: 1,
        Held: 2
      },
      xD = 3,
      iD = {
        Synced: 0,
        ChestOpened: 1,
        ChestClosed: 2,
        ChestRefreshed: 3,
        EnchantingTable: 4,
        HotbarRequest: 5,
        Scrolled: 6,
        NumberKey: 7,
        DropRequested: 8
      },
      zD = {
        ToggleMenu: 0,
        EditBoard: 1,
        EditCodeBlock: 2,
        ViewCodeBlock: 3,
        EditCustomLobbyBlock: 4,
        OpenIronChest: 5,
        EditNameTag: 6,
        EditBook: 7,
        CantChangeBlock: 8,
        MiddleBarStart: 9,
        MiddleBarStop: 10,
        AimingOverlay: 11,
        BottomMessage: 12,
        Hitmarker: 13,
        ShotsLeft: 14,
        Crosshair: 15,
        ChargeStage: 16,
        EmoteWheelClose: 17,
        BlockMined: 18
      },
      fD = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      lD = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      hD = {
        Stackable: 1
      },
      YD = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      UD = {
        Detail: 1,
        RoomForOne: 2
      },
      pD = {
        HaveIngredients: 1,
        Listed: 2
      },
      gD = {
        HasOpts: 1
      },
      ZD = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      OD = {
        Up: 1,
        Down: 2
      },
      dD = {
        TwoD: 1,
        Loop: 2
      },
      DE = {
        StopAfter: 1
      },
      EE = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      aE = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8,
        Opacity: 16
      },
      cE = 255,
      mE = 65535,
      kE = 255,
      TE = 65535,
      vE = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      nE = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      sE = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      IE = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      uE = 4294967295,
      yE = 4294967295,
      SE = 255,
      CE = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        Local: 2,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      FE = {
        critical: 123
      },
      jE = 4294967295,
      VE = {
        BYTES: 4,
        My: (DD, ED) => DD.getUint32(ED + 0, !0)
      },
      eE = {
        BYTES: 12,
        serverId: (DD, ED) => DD.getInt32(ED + 0, !0),
        index: (DD, ED) => DD.getUint32(ED + 4, !0),
        kind: (DD, ED) => DD.getUint16(ED + 8, !0)
      },
      bE = {
        BYTES: 20,
        pos: (DD, ED, aD) => DD.getInt32(ED + 0 + 4 * aD, !0),
        actual: (DD, ED) => DD.getUint32(ED + 12, !0),
        dataLen: (DD, ED) => DD.getUint32(ED + 16, !0)
      },
      WE = {
        BYTES: 20,
        what: (DD, ED) => DD.getUint8(ED + 0),
        value: (DD, ED) => DD.getInt16(ED + 2, !0),
        pos: (DD, ED, aD) => DD.getInt32(ED + 4 + 4 * aD, !0),
        block: (DD, ED) => DD.getUint32(ED + 16, !0)
      },
      wE = {
        BYTES: 4,
        item: (DD, ED) => DD.getUint16(ED + 0, !0),
        slot: (DD, ED) => DD.getUint8(ED + 2)
      },
      ME = {
        BYTES: 16,
        target: (DD, ED) => DD.getInt32(ED + 0, !0),
        damage: (DD, ED) => DD.getFloat32(ED + 4, !0),
        distance: (DD, ED) => DD.getFloat32(ED + 8, !0),
        crit: (DD, ED) => DD.getUint8(ED + 12)
      },
      AE = {
        BYTES: 4,
        slot: (DD, ED) => DD.getUint16(ED + 0, !0)
      },
      PE = {
        BYTES: 20,
        what: (DD, ED) => DD.getUint8(ED + 0),
        value: (DD, ED) => DD.getInt16(ED + 2, !0),
        pos: (DD, ED, aD) => DD.getInt32(ED + 4 + 4 * aD, !0),
        block: (DD, ED) => DD.getUint32(ED + 16, !0)
      },
      NE = {
        BYTES: 12,
        serverId: (DD, ED) => DD.getInt32(ED + 0, !0),
        index: (DD, ED) => DD.getUint32(ED + 4, !0),
        what: (DD, ED) => DD.getUint16(ED + 8, !0)
      },
      GE = {
        BYTES: 24,
        cx: (DD, ED) => DD.getInt32(ED + 0, !0),
        cy: (DD, ED) => DD.getInt32(ED + 4, !0),
        cz: (DD, ED) => DD.getInt32(ED + 8, !0),
        slot: (DD, ED) => DD.getUint32(ED + 12, !0),
        generation: (DD, ED) => DD.getUint32(ED + 16, !0),
        flags: (DD, ED) => DD.getUint32(ED + 20, !0)
      },
      tE = {
        BYTES: 44,
        pos: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
        sound: (DD, ED) => DD.getUint16(ED + 24, !0),
        flags: (DD, ED) => DD.getUint16(ED + 26, !0),
        handle: (DD, ED) => DD.getUint32(ED + 28, !0),
        volume: (DD, ED) => DD.getFloat32(ED + 32, !0),
        rate: (DD, ED) => DD.getFloat32(ED + 36, !0),
        refDist: (DD, ED) => DD.getFloat32(ED + 40, !0)
      },
      KE = {
        BYTES: 28,
        pos: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
        handle: (DD, ED) => DD.getUint32(ED + 24, !0)
      },
      HE = {
        BYTES: 16,
        handle: (DD, ED) => DD.getUint32(ED + 0, !0),
        volume: (DD, ED) => DD.getFloat32(ED + 4, !0),
        rate: (DD, ED) => DD.getFloat32(ED + 8, !0),
        refDist: (DD, ED) => DD.getFloat32(ED + 12, !0)
      },
      QE = {
        BYTES: 12,
        handle: (DD, ED) => DD.getUint32(ED + 0, !0),
        to: (DD, ED) => DD.getFloat32(ED + 4, !0),
        ms: (DD, ED) => DD.getUint16(ED + 8, !0),
        flags: (DD, ED) => DD.getUint16(ED + 10, !0)
      },
      rE = {
        BYTES: 4,
        handle: (DD, ED) => DD.getUint32(ED + 0, !0)
      },
      qE = {
        BYTES: 8,
        reason: (DD, ED) => DD.getUint8(ED + 0),
        code: (DD, ED) => DD.getUint8(ED + 1),
        version: (DD, ED) => DD.getUint32(ED + 4, !0)
      },
      BE = {
        BYTES: 4,
        key: (DD, ED) => DD.getUint8(ED + 0),
        tag: (DD, ED) => DD.getUint8(ED + 1)
      },
      JE = {
        BYTES: 16,
        save: (DD, ED) => DD.getUint32(ED + 0, !0),
        index: (DD, ED) => DD.getUint32(ED + 4, !0),
        ptr: (DD, ED) => DD.getUint32(ED + 8, !0),
        len: (DD, ED) => DD.getUint32(ED + 12, !0)
      },
      RE = {
        BYTES: 16,
        save: (DD, ED) => DD.getUint32(ED + 0, !0),
        kind: (DD, ED) => DD.getUint8(ED + 4),
        parts: (DD, ED) => DD.getUint32(ED + 8, !0),
        bytes: (DD, ED) => DD.getUint32(ED + 12, !0)
      },
      XE = {
        BYTES: 4,
        totalTicks: (DD, ED) => DD.getUint32(ED + 0, !0)
      },
      oE = {
        BYTES: 24,
        what: (DD, ED) => DD.getUint8(ED + 0),
        int: (DD, ED) => DD.getInt32(ED + 4, !0),
        x: (DD, ED) => DD.getFloat64(ED + 8, !0),
        y: (DD, ED) => DD.getFloat64(ED + 16, !0)
      },
      LE = {
        BYTES: 8,
        what: (DD, ED) => DD.getUint8(ED + 0),
        kind: (DD, ED) => DD.getUint8(ED + 1),
        save: (DD, ED) => DD.getUint32(ED + 4, !0)
      },
      xE = {
        BYTES: 4,
        eu: (DD, ED) => DD.getUint16(ED + 0, !0)
      },
      iE = {
        BYTES: 360,
        eye: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
        localPos: (DD, ED, aD) => DD.getFloat64(ED + 24 + 8 * aD, !0),
        aED: (DD, ED, aD) => DD.getFloat64(ED + 48 + 8 * aD, !0),
        viewProj: (DD, ED, aD) => DD.getFloat32(ED + 72 + 4 * aD, !0),
        origin: (DD, ED, aD) => DD.getInt32(ED + 136 + 4 * aD, !0),
        heading: (DD, ED) => DD.getFloat32(ED + 148, !0),
        pitch: (DD, ED) => DD.getFloat32(ED + 152, !0),
        tanHalfFovX: (DD, ED) => DD.getFloat32(ED + 156, !0),
        tanHalfFovY: (DD, ED) => DD.getFloat32(ED + 160, !0),
        viewportCss: (DD, ED, aD) => DD.getFloat32(ED + 164 + 4 * aD, !0),
        localVel: (DD, ED, aD) => DD.getFloat32(ED + 172 + 4 * aD, !0),
        actionDir: (DD, ED, aD) => DD.getFloat32(ED + 184 + 4 * aD, !0),
        localId: (DD, ED) => DD.getInt32(ED + 196, !0),
        playerFlags: (DD, ED) => DD.getUint32(ED + 200, !0),
        targetBlock: (DD, ED, aD) => DD.getInt32(ED + 204 + 4 * aD, !0),
        targetAdjacent: (DD, ED, aD) => DD.getInt32(ED + 216 + 4 * aD, !0),
        targetBlockId: (DD, ED) => DD.getUint32(ED + 228, !0),
        targetNormal: (DD, ED, aD) => DD.getInt8(ED + 232 + 1 * aD),
        targetFlags: (DD, ED) => DD.getUint8(ED + 235),
        pickedEntity: (DD, ED) => DD.getInt32(ED + 236, !0),
        breakingPos: (DD, ED, aD) => DD.getInt32(ED + 240 + 4 * aD, !0),
        breakingProgress: (DD, ED) => DD.getFloat32(ED + 252, !0),
        hG: (DD, ED) => DD.getUint16(ED + 256, !0),
        selectedSlot: (DD, ED) => DD.getUint8(ED + 258),
        heldFlags: (DD, ED) => DD.getUint8(ED + 259),
        heldAttrVersion: (DD, ED) => DD.getUint32(ED + 260, !0),
        inventoryVersion: (DD, ED) => DD.getUint32(ED + 264, !0),
        effectsVersion: (DD, ED) => DD.getUint32(ED + 268, !0),
        entitiesVersion: (DD, ED) => DD.getUint32(ED + 272, !0),
        entRenderPtr: (DD, ED) => DD.getUint32(ED + 276, !0),
        entCapacity: (DD, ED) => DD.getUint32(ED + 280, !0),
        frameMs: (DD, ED) => DD.getFloat32(ED + 284, !0),
        fps: (DD, ED) => DD.getFloat32(ED + 288, !0),
        entVisPtr: (DD, ED) => DD.getUint32(ED + 292, !0),
        momentumFrac: (DD, ED) => DD.getFloat32(ED + 296, !0),
        chunkSlotsPtr: (DD, ED) => DD.getUint32(ED + 300, !0),
        chunkSlotsLen: (DD, ED) => DD.getUint32(ED + 304, !0),
        walkThroughPtr: (DD, ED) => DD.getUint32(ED + 308, !0),
        walkThroughLen: (DD, ED) => DD.getUint32(ED + 312, !0),
        audioViewPtr: (DD, ED) => DD.getUint32(ED + 316, !0),
        inventoryViewPtr: (DD, ED) => DD.getUint32(ED + 320, !0),
        eventOverflowGen: (DD, ED) => DD.getUint32(ED + 324, !0),
        eventOverflowMask: (DD, ED) => DD.getUint32(ED + 328, !0),
        promptEntity: (DD, ED) => DD.getInt32(ED + 332, !0),
        replayViewPtr: (DD, ED) => DD.getUint32(ED + 336, !0),
        slotIcon: (DD, ED) => DD.getUint32(ED + 340, !0),
        localDeaths: (DD, ED) => DD.getUint32(ED + 344, !0),
        cameraFar: (DD, ED) => DD.getFloat32(ED + 348, !0),
        gliderBoostFuel: (DD, ED) => DD.getUint32(ED + 352, !0),
        interactLabel: (DD, ED) => DD.getUint16(ED + 356, !0),
        interactIcon: (DD, ED) => DD.getUint16(ED + 358, !0)
      },
      zE = {
        BYTES: 16,
        voxelsPtr: (DD, ED) => DD.getUint32(ED + 0, !0),
        version: (DD, ED) => DD.getUint32(ED + 4, !0),
        generation: (DD, ED) => DD.getUint32(ED + 8, !0),
        held: (DD, ED) => DD.getUint32(ED + 12, !0)
      },
      fE = {
        BYTES: 64,
        listener: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
        forward: (DD, ED, aD) => DD.getFloat32(ED + 24 + 4 * aD, !0),
        up: (DD, ED, aD) => DD.getFloat32(ED + 36 + 4 * aD, !0),
        dropped: (DD, ED) => DD.getUint32(ED + 48, !0),
        unfollowed: (DD, ED) => DD.getUint32(ED + 52, !0),
        underwater: (DD, ED) => DD.getUint32(ED + 56, !0),
        waterNear: (DD, ED) => DD.getUint32(ED + 60, !0)
      },
      lE = {
        BYTES: 8,
        item: (DD, ED) => DD.getUint16(ED + 0, !0),
        amount: (DD, ED) => DD.getUint16(ED + 2, !0),
        attrVersion: (DD, ED) => DD.getUint32(ED + 4, !0)
      },
      hE = {
        BYTES: 76,
        version: (DD, ED) => DD.getUint32(ED + 0, !0),
        state: (DD, ED) => DD.getUint8(ED + 4),
        cameraMode: (DD, ED) => DD.getUint8(ED + 5),
        My: (DD, ED) => DD.getUint32(ED + 8, !0),
        totalTicks: (DD, ED) => DD.getUint32(ED + 12, !0),
        speed: (DD, ED) => DD.getFloat32(ED + 16, !0),
        markIn: (DD, ED) => DD.getUint32(ED + 20, !0),
        markOut: (DD, ED) => DD.getUint32(ED + 24, !0),
        editVersion: (DD, ED) => DD.getUint32(ED + 28, !0),
        drops: (DD, ED, aD) => DD.getUint32(ED + 32 + 4 * aD, !0)
      },
      YE = {
        BYTES: 6,
        flags: (DD, ED) => DD.getUint8(ED + 0),
        harvestType: (DD, ED) => DD.getUint8(ED + 1),
        harvestLevel: (DD, ED) => DD.getUint8(ED + 2),
        attachedTop: (DD, ED) => DD.getUint16(ED + 4, !0)
      },
      UE = {
        BYTES: 3,
        flags: (DD, ED) => DD.getUint8(ED + 0),
        harvests: (DD, ED) => DD.getUint8(ED + 1),
        level: (DD, ED) => DD.getUint8(ED + 2)
      },
      pE = {
        BYTES: 12,
        item: (DD, ED) => DD.getUint32(ED + 0, !0),
        amount: (DD, ED) => DD.getFloat64(ED + 4, !0)
      },
      gE = {
        BYTES: 16,
        recipes: (DD, ED) => DD.getUint32(ED + 0, !0),
        ingredients: (DD, ED) => DD.getUint32(ED + 4, !0),
        craftAllTimes: (DD, ED) => DD.getUint32(ED + 8, !0),
        flags: (DD, ED) => DD.getUint32(ED + 12, !0)
      },
      ZE = {
        BYTES: 10,
        item: (DD, ED) => DD.getUint16(ED + 0, !0),
        recipe: (DD, ED) => DD.getUint16(ED + 2, !0),
        produces: (DD, ED) => DD.getUint16(ED + 4, !0),
        requires: (DD, ED) => DD.getUint16(ED + 6, !0),
        flags: (DD, ED) => DD.getUint8(ED + 8)
      },
      OE = {
        BYTES: 4,
        amount: (DD, ED) => DD.getUint16(ED + 0, !0),
        items: (DD, ED) => DD.getUint16(ED + 2, !0)
      },
      dE = {
        BYTES: 8,
        amount: (DD, ED) => DD.getUint32(ED + 0, !0),
        item: (DD, ED) => DD.getUint16(ED + 4, !0),
        from: (DD, ED) => DD.getUint16(ED + 6, !0)
      },
      Da = {
        BYTES: 16,
        serverId: (DD, ED) => DD.getInt32(ED + 0, !0),
        len: (DD, ED) => DD.getUint32(ED + 4, !0),
        kind: (DD, ED) => DD.getUint16(ED + 8, !0),
        variation: (DD, ED) => DD.getUint16(ED + 10, !0),
        pose: (DD, ED) => DD.getUint8(ED + 12),
        meta: (DD, ED) => DD.getUint8(ED + 13),
        mesh: (DD, ED) => DD.getUint8(ED + 14),
        flags: (DD, ED) => DD.getUint8(ED + 15)
      },
      Ea = {
        BYTES: 104,
        terrainOpaque: (DD, ED) => DD.getUint32(ED + 0, !0),
        terrainTransparent: (DD, ED) => DD.getUint32(ED + 4, !0),
        terrainPack: (DD, ED) => DD.getUint32(ED + 8, !0),
        earthSky: (DD, ED) => DD.getUint32(ED + 12, !0),
        skyMeshes: (DD, ED) => DD.getUint32(ED + 16, !0),
        regular: (DD, ED) => DD.getUint32(ED + 20, !0),
        thin: (DD, ED) => DD.getUint32(ED + 24, !0),
        line: (DD, ED) => DD.getUint32(ED + 28, !0),
        text: (DD, ED) => DD.getUint32(ED + 32, !0),
        particles: (DD, ED) => DD.getUint32(ED + 36, !0),
        terrainParts: (DD, ED) => DD.getUint32(ED + 40, !0),
        terrainCompiling: (DD, ED) => DD.getUint32(ED + 44, !0),
        ringCopiesMax: (DD, ED) => DD.getUint32(ED + 48, !0),
        ringBusyWrites: (DD, ED) => DD.getUint32(ED + 52, !0),
        glCalls: (DD, ED) => DD.getUint32(ED + 56, !0),
        glDraws: (DD, ED) => DD.getUint32(ED + 60, !0),
        glBufferBinds: (DD, ED) => DD.getUint32(ED + 64, !0),
        glRangeBinds: (DD, ED) => DD.getUint32(ED + 68, !0),
        glAttributes: (DD, ED) => DD.getUint32(ED + 72, !0),
        glUniforms: (DD, ED) => DD.getUint32(ED + 76, !0),
        glBufferWrites: (DD, ED) => DD.getUint32(ED + 80, !0),
        glBufferBytes: (DD, ED) => DD.getUint32(ED + 84, !0),
        glTextureUploads: (DD, ED) => DD.getUint32(ED + 88, !0),
        glTextureBytes: (DD, ED) => DD.getUint32(ED + 92, !0),
        glPrograms: (DD, ED) => DD.getUint32(ED + 96, !0),
        glTextureBinds: (DD, ED) => DD.getUint32(ED + 100, !0)
      },
      aa = {
        BYTES: 16,
        fov: (DD, ED) => DD.getFloat32(ED + 0, !0),
        baseFov: (DD, ED) => DD.getFloat32(ED + 4, !0),
        aspect: (DD, ED) => DD.getFloat32(ED + 8, !0),
        bodyHeading: (DD, ED) => DD.getFloat32(ED + 12, !0)
      },
      ca = {
        BYTES: 32,
        eye: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
        heading: (DD, ED) => DD.getFloat32(ED + 24, !0),
        pitch: (DD, ED) => DD.getFloat32(ED + 28, !0)
      },
      ma = {
        BYTES: 56,
        feet: (DD, ED, aD) => DD.getFloat64(ED + 0 + 8 * aD, !0),
        eyeHeight: (DD, ED) => DD.getFloat32(ED + 24, !0),
        heading: (DD, ED) => DD.getFloat32(ED + 28, !0),
        headingIsDrawn: (DD, ED) => DD.getUint32(ED + 32, !0),
        pitch: (DD, ED) => DD.getFloat32(ED + 36, !0),
        lookHeading: (DD, ED) => DD.getFloat32(ED + 40, !0),
        armourWorn: (DD, ED) => DD.getUint32(ED + 44, !0),
        opacity: (DD, ED) => DD.getFloat32(ED + 48, !0)
      },
      ka = 32,
      Ta = 63,
      va = {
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
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62
      };

    function na(DD, ED, aD, cD, mD) {
      var kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD, wD, MD, AD, PD, ND, GD, tD, KD, HD;
      switch (DD) {
        case 32:
          return 4 === cD && (null === (kD = mD.tickEnd) || void 0 === kD || kD.call(mD, VE.My(ED, aD)), !0);
        case 33:
          return 12 === cD && (null === (TD = mD.entitySpawned) || void 0 === TD || TD.call(mD, eE.serverId(ED, aD), eE.index(ED, aD), eE.kind(ED, aD)), !0);
        case 34:
          return 12 === cD && (null === (vD = mD.entityDespawned) || void 0 === vD || vD.call(mD, eE.serverId(ED, aD), eE.index(ED, aD), eE.kind(ED, aD)), !0);
        case 39:
          return !(cD < 20) && (null === (nD = mD.changeBlockFail) || void 0 === nD || nD.call(mD, bE.pos(ED, aD, 0), bE.pos(ED, aD, 1), bE.pos(ED, aD, 2), bE.actual(ED, aD), bE.dataLen(ED, aD), aD + 20, cD - 20), !0);
        case 46:
          return 0 === cD && (null === (sD = mD.changeBlockFailEnd) || void 0 === sD || sD.call(mD), !0);
        case 48:
          return 20 === cD && (null === (ID = mD.inventoryEvent) || void 0 === ID || ID.call(mD, WE.what(ED, aD), WE.value(ED, aD), WE.pos(ED, aD, 0), WE.pos(ED, aD, 1), WE.pos(ED, aD, 2), WE.block(ED, aD)), !0);
        case 49:
          return 4 === cD && (null === (uD = mD.heldItemChanged) || void 0 === uD || uD.call(mD, wE.item(ED, aD), wE.slot(ED, aD)), !0);
        case 50:
          return 16 === cD && (null === (yD = mD.shotDamage) || void 0 === yD || yD.call(mD, ME.target(ED, aD), ME.damage(ED, aD), ME.distance(ED, aD), ME.crit(ED, aD)), !0);
        case 51:
          return !(cD < 4) && (null === (SD = mD.enchantOffer) || void 0 === SD || SD.call(mD, AE.slot(ED, aD), aD + 4, cD - 4), !0);
        case 52:
          return !(cD < 20) && (null === (CD = mD.uiEvent) || void 0 === CD || CD.call(mD, PE.what(ED, aD), PE.value(ED, aD), PE.pos(ED, aD, 0), PE.pos(ED, aD, 1), PE.pos(ED, aD, 2), PE.block(ED, aD), aD + 20, cD - 20), !0);
        case 53:
          return 12 === cD && (null === (FD = mD.entityInfoChanged) || void 0 === FD || FD.call(mD, NE.serverId(ED, aD), NE.index(ED, aD), NE.what(ED, aD)), !0);
        case 55:
          return 24 === cD && (null === (jD = mD.chunkSlot) || void 0 === jD || jD.call(mD, GE.cx(ED, aD), GE.cy(ED, aD), GE.cz(ED, aD), GE.slot(ED, aD), GE.generation(ED, aD), GE.flags(ED, aD)), !0);
        case 40:
          return 44 === cD && (null === (VD = mD.playSound) || void 0 === VD || VD.call(mD, tE.pos(ED, aD, 0), tE.pos(ED, aD, 1), tE.pos(ED, aD, 2), tE.sound(ED, aD), tE.flags(ED, aD), tE.handle(ED, aD), tE.volume(ED, aD), tE.rate(ED, aD), tE.refDist(ED, aD)), !0);
        case 41:
          return 28 === cD && (null === (eD = mD.soundPos) || void 0 === eD || eD.call(mD, KE.pos(ED, aD, 0), KE.pos(ED, aD, 1), KE.pos(ED, aD, 2), KE.handle(ED, aD)), !0);
        case 42:
          return 16 === cD && (null === (bD = mD.soundSet) || void 0 === bD || bD.call(mD, HE.handle(ED, aD), HE.volume(ED, aD), HE.rate(ED, aD), HE.refDist(ED, aD)), !0);
        case 43:
          return 12 === cD && (null === (WD = mD.soundFade) || void 0 === WD || WD.call(mD, QE.handle(ED, aD), QE.to(ED, aD), QE.ms(ED, aD), QE.flags(ED, aD)), !0);
        case 44:
          return 4 === cD && (null === (wD = mD.soundStop) || void 0 === wD || wD.call(mD, rE.handle(ED, aD)), !0);
        case 45:
          return 0 === cD && (null === (MD = mD.soundReset) || void 0 === MD || MD.call(mD), !0);
        case 56:
          return 8 === cD && (null === (AD = mD.replayFailed) || void 0 === AD || AD.call(mD, qE.reason(ED, aD), qE.code(ED, aD), qE.version(ED, aD)), !0);
        case 57:
          return !(cD < 4) && (null === (PD = mD.replayOption) || void 0 === PD || PD.call(mD, BE.key(ED, aD), BE.tag(ED, aD), aD + 4, cD - 4), !0);
        case 58:
          return 16 === cD && (null === (ND = mD.replayFilePart) || void 0 === ND || ND.call(mD, JE.save(ED, aD), JE.index(ED, aD), JE.ptr(ED, aD), JE.len(ED, aD)), !0);
        case 59:
          return 16 === cD && (null === (GD = mD.replayFileReady) || void 0 === GD || GD.call(mD, RE.save(ED, aD), RE.kind(ED, aD), RE.parts(ED, aD), RE.bytes(ED, aD)), !0);
        case 60:
          return !(cD < 4) && (null === (tD = mD.replayOpened) || void 0 === tD || tD.call(mD, XE.totalTicks(ED, aD), aD + 4, cD - 4), !0);
        case 61:
          return !(cD < 24) && (null === (KD = mD.replayUiEvent) || void 0 === KD || KD.call(mD, oE.what(ED, aD), oE.int(ED, aD), oE.x(ED, aD), oE.y(ED, aD), aD + 24, cD - 24), !0);
        case 62:
          return 8 === cD && (null === (HD = mD.recorderEvent) || void 0 === HD || HD.call(mD, LE.what(ED, aD), LE.kind(ED, aD), LE.save(ED, aD)), !0);
        default:
          return !1
      }
    }
    const sa = {
      SetChunkAddDistance: 2,
      WatchEntityInfo: 66,
      EventResync: 67,
      WatchPromptPick: 68,
      SetLocalDbId: 69,
      SetAltVeto: 128,
      EnchantOfferRequest: 130,
      ClearPickupDelay: 131,
      SyncOpMarker: 132,
      SetHooks: 133,
      SetPublicLobby: 144,
      ClickCodeBlock: 145,
      Send: 256,
      Leave: 257,
      SetPaused: 258,
      ParticleBurst: 320,
      ParticleStart: 321,
      ParticleUpdate: 322,
      ParticleStop: 323,
      ParticleEmitPoints: 324,
      ParticleStopAll: 325,
      InstancePool: 384,
      InstanceCommit: 385,
      GameMeshCreate: 386,
      GameMeshSet: 387,
      GameMeshDispose: 388,
      SetNametagOffset: 389,
      SetFacingTolerance: 390,
      SetGroundArrowStyle: 391,
      InstancePoolDispose: 392,
      MobModel: 393,
      MobModelSet: 394,
      MobModelDispose: 398,
      CosmeticModel: 399,
      SetLavaLights: 400,
      ThirdPersonFor: 448,
      FreecamMove: 450,
      ScriptedRelease: 451,
      SetZoom: 452,
      SwapZoom: 453,
      FreecamCmd: 454,
      SecondCentres: 455,
      SetCameraFar: 456,
      HighlightCell: 457,
      CameraTurn: 458,
      PredictFollowTarget: 459,
      RecorderOption: 530,
      RecorderFlyingText: 531,
      RecorderPlayerKilled: 532,
      RecorderKillfeed: 533,
      Respawn: 576,
      BindCustomButtonKeys: 577,
      PressCustomButton: 578,
      PadMove: 579
    };
    let Ia = new Uint8Array(0);

    function ua(DD) {
      return Ia.buffer !== DD.buffer && (Ia = new Uint8Array(DD.buffer)), Ia
    }

    function ya(DD, ED, aD) {
      const cD = DD.Fy(66, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint8(cD + 0, aD), !0
    }

    function Sa(DD, ED, aD) {
      const cD = DD.Fy(67, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint32(cD + 0, aD, !0), !0
    }

    function Ca(DD, ED, aD) {
      const cD = DD.Fy(68, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint8(cD + 0, aD), !0
    }

    function Fa(DD, ED, aD, cD) {
      const mD = DD.Fy(69, ED, 4 + cD.length);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setUint8(mD + 0, aD), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
    }

    function ja(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(128, ED, 4 + mD.length);
      if (kD < 0) return !1;
      const TD = DD.view;
      return TD.setUint8(kD + 0, aD), TD.setUint16(kD + 2, cD, !0), ua(TD).set(mD, TD.byteOffset + kD + 4), !0
    }

    function Va(DD, ED, aD) {
      const cD = DD.Fy(131, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setInt32(cD + 0, aD, !0), !0
    }

    function ea(DD, ED, aD) {
      const cD = DD.Fy(132, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint32(cD + 0, aD, !0), !0
    }

    function ba(DD, ED, aD) {
      const cD = DD.Fy(133, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint32(cD + 0, aD, !0), !0
    }

    function Wa(DD, ED, aD) {
      const cD = DD.Fy(144, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint8(cD + 0, aD), !0
    }

    function wa(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(145, ED, 12);
      if (kD < 0) return !1;
      const TD = DD.view;
      return TD.setInt32(kD + 0, aD, !0), TD.setInt32(kD + 4, cD, !0), TD.setInt32(kD + 8, mD, !0), !0
    }

    function Ma(DD, ED, aD, cD) {
      const mD = DD.Fy(256, ED, 4 + cD.length);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setUint16(mD + 0, aD, !0), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
    }

    function Aa(DD, ED, aD) {
      const cD = DD.Fy(258, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint8(cD + 0, aD), !0
    }

    function Pa(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
      const sD = DD.Fy(320, ED, 48 + nD.length);
      if (sD < 0) return !1;
      const ID = DD.view;
      ID.setUint32(sD + 0, aD, !0), ID.setUint16(sD + 4, cD, !0), ID.setUint16(sD + 6, mD, !0), ID.setUint32(sD + 8, kD, !0);
      for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 12 + 8 * uD, TD[uD], !0);
      for (let uD = 0; uD < 3; uD++) ID.setFloat32(sD + 36 + 4 * uD, vD[uD], !0);
      return ua(ID).set(nD, ID.byteOffset + sD + 48), !0
    }

    function Na(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
      const sD = DD.Fy(321, ED, 48 + nD.length);
      if (sD < 0) return !1;
      const ID = DD.view;
      ID.setUint32(sD + 0, aD, !0), ID.setInt32(sD + 4, cD, !0), ID.setUint16(sD + 8, mD, !0), ID.setUint16(sD + 10, kD, !0);
      for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 12 + 8 * uD, TD[uD], !0);
      for (let uD = 0; uD < 3; uD++) ID.setFloat32(sD + 36 + 4 * uD, vD[uD], !0);
      return ua(ID).set(nD, ID.byteOffset + sD + 48), !0
    }

    function Ga(DD, ED, aD, cD, mD, kD, TD) {
      const vD = DD.Fy(322, ED, 44 + TD.length);
      if (vD < 0) return !1;
      const nD = DD.view;
      nD.setUint32(vD + 0, aD, !0), nD.setUint32(vD + 4, cD, !0);
      for (let sD = 0; sD < 3; sD++) nD.setFloat64(vD + 8 + 8 * sD, mD[sD], !0);
      for (let sD = 0; sD < 3; sD++) nD.setFloat32(vD + 32 + 4 * sD, kD[sD], !0);
      return ua(nD).set(TD, nD.byteOffset + vD + 44), !0
    }

    function ta(DD, ED, aD) {
      const cD = DD.Fy(323, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint32(cD + 0, aD, !0), !0
    }

    function Ka(DD, ED, aD, cD, mD, kD) {
      const TD = DD.Fy(324, ED, 32 + kD.length);
      if (TD < 0) return !1;
      const vD = DD.view;
      vD.setUint32(TD + 0, aD, !0), vD.setUint32(TD + 4, cD, !0);
      for (let nD = 0; nD < 3; nD++) vD.setFloat64(TD + 8 + 8 * nD, mD[nD], !0);
      return ua(vD).set(kD, vD.byteOffset + TD + 32), !0
    }

    function Ha(DD, ED) {
      return !(DD.Fy(325, ED, 0) < 0)
    }

    function Qa(DD, ED, aD, cD, mD, kD) {
      const TD = DD.Fy(384, ED, 16);
      if (TD < 0) return !1;
      const vD = DD.view;
      return vD.setUint32(TD + 0, aD, !0), vD.setUint32(TD + 4, cD, !0), vD.setFloat32(TD + 8, mD, !0), vD.setFloat32(TD + 12, kD, !0), !0
    }

    function ra(DD, ED, aD, cD, mD, kD, TD) {
      const vD = DD.Fy(385, ED, 36 + TD.length);
      if (vD < 0) return !1;
      const nD = DD.view;
      nD.setUint32(vD + 0, aD, !0), nD.setUint32(vD + 4, cD, !0);
      for (let sD = 0; sD < 3; sD++) nD.setFloat64(vD + 8 + 8 * sD, mD[sD], !0);
      return nD.setUint32(vD + 32, kD, !0), ua(nD).set(TD, nD.byteOffset + vD + 36), !0
    }

    function qa(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
      const sD = DD.Fy(386, ED, 56 + nD.length);
      if (sD < 0) return !1;
      const ID = DD.view;
      ID.setUint32(sD + 0, aD, !0), ID.setUint8(sD + 4, cD);
      for (let uD = 0; uD < 4; uD++) ID.setFloat32(sD + 8 + 4 * uD, mD[uD], !0);
      for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 24 + 8 * uD, kD[uD], !0);
      return ID.setUint32(sD + 48, TD, !0), ID.setUint32(sD + 52, vD, !0), ua(ID).set(nD, ID.byteOffset + sD + 56), !0
    }

    function Ba(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
      const sD = DD.Fy(387, ED, 56);
      if (sD < 0) return !1;
      const ID = DD.view;
      ID.setUint32(sD + 0, aD, !0), ID.setUint16(sD + 4, cD, !0), ID.setUint8(sD + 6, mD);
      for (let uD = 0; uD < 3; uD++) ID.setFloat64(sD + 8 + 8 * uD, kD[uD], !0);
      for (let uD = 0; uD < 2; uD++) ID.setFloat32(sD + 32 + 4 * uD, TD[uD], !0);
      ID.setFloat32(sD + 40, vD, !0);
      for (let uD = 0; uD < 3; uD++) ID.setFloat32(sD + 44 + 4 * uD, nD[uD], !0);
      return !0
    }

    function Ja(DD, ED, aD) {
      const cD = DD.Fy(388, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint32(cD + 0, aD, !0), !0
    }

    function Ra(DD, ED, aD, cD) {
      const mD = DD.Fy(389, ED, 8);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setInt32(mD + 0, aD, !0), kD.setFloat32(mD + 4, cD, !0), !0
    }

    function Xa(DD, ED, aD, cD) {
      const mD = DD.Fy(390, ED, 8);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setInt32(mD + 0, aD, !0), kD.setFloat32(mD + 4, cD, !0), !0
    }

    function oa(DD, ED, aD, cD, mD, kD) {
      const TD = DD.Fy(391, ED, 12);
      if (TD < 0) return !1;
      const vD = DD.view;
      return vD.setFloat32(TD + 0, aD, !0), vD.setFloat32(TD + 4, cD, !0), vD.setUint8(TD + 8, mD), vD.setUint8(TD + 9, kD), !0
    }

    function La(DD, ED, aD) {
      const cD = DD.Fy(392, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint32(cD + 0, aD, !0), !0
    }

    function xa(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(393, ED, 12);
      if (kD < 0) return !1;
      const TD = DD.view;
      return TD.setUint32(kD + 0, aD, !0), TD.setUint16(kD + 4, cD, !0), TD.setFloat32(kD + 8, mD, !0), !0
    }

    function ia(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD) {
      const SD = DD.Fy(394, ED, 60 + yD.length);
      if (SD < 0) return !1;
      const CD = DD.view;
      CD.setUint32(SD + 0, aD, !0), CD.setUint16(SD + 4, cD, !0), CD.setUint8(SD + 6, mD), CD.setUint8(SD + 7, kD);
      for (let FD = 0; FD < 3; FD++) CD.setFloat64(SD + 8 + 8 * FD, TD[FD], !0);
      CD.setFloat32(SD + 32, vD, !0), CD.setInt32(SD + 36, nD, !0);
      for (let FD = 0; FD < 3; FD++) CD.setFloat32(SD + 40 + 4 * FD, sD[FD], !0);
      return CD.setFloat32(SD + 52, ID, !0), CD.setFloat32(SD + 56, uD, !0), ua(CD).set(yD, CD.byteOffset + SD + 60), !0
    }

    function za(DD, ED, aD) {
      const cD = DD.Fy(398, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setUint32(cD + 0, aD, !0), !0
    }

    function fa(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(399, ED, 12);
      if (kD < 0) return !1;
      const TD = DD.view;
      return TD.setUint32(kD + 0, aD, !0), TD.setUint32(kD + 4, cD, !0), TD.setFloat32(kD + 8, mD, !0), !0
    }

    function la(DD, ED, aD) {
      const cD = DD.Fy(400, ED, 128);
      if (cD < 0) return !1;
      const mD = DD.view;
      for (let kD = 0; kD < 32; kD++) mD.setFloat32(cD + 0 + 4 * kD, aD[kD], !0);
      return !0
    }

    function ha(DD, ED, aD) {
      const cD = DD.Fy(448, ED, 4);
      if (cD < 0) return !1;
      return DD.view.setFloat32(cD + 0, aD, !0), !0
    }

    function Ya(DD, ED, aD, cD) {
      const mD = DD.Fy(450, ED, 12);
      if (mD < 0) return !1;
      const kD = DD.view;
      for (let TD = 0; TD < 2; TD++) kD.setFloat32(mD + 0 + 4 * TD, aD[TD], !0);
      return kD.setUint8(mD + 8, cD), !0
    }

    function Ua(DD, ED, aD, cD) {
      const mD = DD.Fy(452, ED, 8);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setFloat32(mD + 0, aD, !0), kD.setUint8(mD + 4, cD), !0
    }

    function pa(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(454, ED, 4);
      if (kD < 0) return !1;
      const TD = DD.view;
      return TD.setUint8(kD + 0, aD), TD.setUint8(kD + 1, cD), TD.setUint8(kD + 2, mD), !0
    }

    function ga(DD, ED, aD, cD) {
      const mD = DD.Fy(455, ED, 40);
      if (mD < 0) return !1;
      const kD = DD.view;
      for (let TD = 0; TD < 9; TD++) kD.setInt32(mD + 0 + 4 * TD, aD[TD], !0);
      return kD.setUint32(mD + 36, cD, !0), !0
    }

    function Za(DD, ED, aD, cD) {
      const mD = DD.Fy(456, ED, 8);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setFloat32(mD + 0, aD, !0), kD.setUint8(mD + 4, cD), !0
    }

    function Oa(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(457, ED, 16);
      if (kD < 0) return !1;
      const TD = DD.view;
      for (let vD = 0; vD < 3; vD++) TD.setInt32(kD + 0 + 4 * vD, aD[vD], !0);
      for (let vD = 0; vD < 3; vD++) TD.setInt8(kD + 12 + 1 * vD, cD[vD]);
      return TD.setUint8(kD + 15, mD), !0
    }

    function da(DD, ED, aD, cD) {
      const mD = DD.Fy(458, ED, 16);
      if (mD < 0) return !1;
      const kD = DD.view;
      for (let TD = 0; TD < 3; TD++) kD.setFloat32(mD + 0 + 4 * TD, aD[TD], !0);
      return kD.setFloat32(mD + 12, cD, !0), !0
    }

    function Dc(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(459, ED, 12);
      if (kD < 0) return !1;
      const TD = DD.view;
      return TD.setInt32(kD + 0, aD, !0), TD.setUint32(kD + 4, cD, !0), TD.setUint8(kD + 8, mD), !0
    }

    function Ec(DD, ED, aD, cD) {
      const mD = DD.Fy(530, ED, 4 + cD.length);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setUint8(mD + 0, aD), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
    }

    function ac(DD, ED, aD, cD, mD, kD) {
      const TD = DD.Fy(531, ED, 12 + kD.length);
      if (TD < 0) return !1;
      const vD = DD.view;
      return vD.setFloat32(TD + 0, aD, !0), vD.setFloat32(TD + 4, cD, !0), vD.setUint32(TD + 8, mD, !0), ua(vD).set(kD, vD.byteOffset + TD + 12), !0
    }

    function cc(DD, ED, aD, cD, mD, kD) {
      const TD = DD.Fy(532, ED, 12 + kD.length);
      if (TD < 0) return !1;
      const vD = DD.view;
      return vD.setInt32(TD + 0, aD, !0), vD.setInt32(TD + 4, cD, !0), vD.setUint32(TD + 8, mD, !0), ua(vD).set(kD, vD.byteOffset + TD + 12), !0
    }

    function mc(DD, ED, aD, cD, mD) {
      const kD = DD.Fy(533, ED, 8 + mD.length);
      if (kD < 0) return !1;
      const TD = DD.view;
      return TD.setInt32(kD + 0, aD, !0), TD.setInt32(kD + 4, cD, !0), ua(TD).set(mD, TD.byteOffset + kD + 8), !0
    }

    function kc(DD, ED) {
      return !(DD.Fy(576, ED, 0) < 0)
    }

    function Tc(DD, ED, aD, cD, mD, kD) {
      const TD = DD.Fy(577, ED, 36 + kD.length);
      if (TD < 0) return !1;
      const vD = DD.view;
      vD.setUint8(TD + 0, aD);
      for (let nD = 0; nD < 16; nD++) vD.setUint8(TD + 4 + 1 * nD, cD[nD]);
      for (let nD = 0; nD < 16; nD++) vD.setUint8(TD + 20 + 1 * nD, mD[nD]);
      return ua(vD).set(kD, vD.byteOffset + TD + 36), !0
    }

    function vc(DD, ED, aD, cD) {
      const mD = DD.Fy(578, ED, 4 + cD.length);
      if (mD < 0) return !1;
      const kD = DD.view;
      return kD.setUint8(mD + 0, aD), ua(kD).set(cD, kD.byteOffset + mD + 4), !0
    }

    function nc(DD, ED, aD, cD, mD, kD, TD, vD) {
      const nD = DD.Fy(579, ED, 36);
      if (nD < 0) return !1;
      const sD = DD.view;
      return sD.setFloat64(nD + 0, aD, !0), sD.setFloat64(nD + 8, cD, !0), sD.setFloat64(nD + 16, mD, !0), sD.setFloat64(nD + 24, kD, !0), sD.setUint16(nD + 32, TD, !0), sD.setUint8(nD + 34, vD), !0
    }
    class sc {
      constructor(DD, ED) {
        this.core = DD, this.afterCall = ED
      }
      canModify(DD, ED, aD) {
        const cD = this.core.Qp(DD, ED, aD);
        return this.afterCall(), cD
      }
      terrainBlocked(DD, ED, aD, cD, mD) {
        const kD = this.core.VDD(DD, ED, aD, cD, mD);
        return this.afterCall(), kD
      }
      Uy(DD, ED, aD, cD) {
        const mD = this.core.Y1(DD, ED, aD, cD);
        return this.afterCall(), mD
      }
      blockData(DD, ED, aD) {
        const cD = this.core.pU(DD, ED, aD);
        return this.afterCall(), cD
      }
      cameraSweep(DD, ED, aD, cD, mD, kD, TD) {
        const vD = this.core.Cp(DD, ED, aD, cD, mD, kD, TD);
        return this.afterCall(), vD
      }
      hasServerTarget(DD) {
        const ED = this.core.o5(DD);
        return this.afterCall(), ED
      }
      entityInteractable(DD) {
        const ED = this.core.O4(DD);
        return this.afterCall(), ED
      }
      entityCrouching(DD) {
        const ED = this.core.K9(DD);
        return this.afterCall(), ED
      }
      entityDrawn(DD) {
        const ED = this.core.W4(DD);
        return this.afterCall(), ED
      }
      predictServerPosition(DD, ED, aD, cD) {
        const mD = this.core.Q_(DD, ED, aD, cD);
        return this.afterCall(), mD
      }
      setOtherEntitySetting(DD, ED, aD) {
        const cD = this.core.DDD(DD, ED, aD);
        return this.afterCall(), cD
      }
      entityInfoBatch(DD) {
        const ED = this.core.K4(DD);
        return this.afterCall(), ED
      }
      entityName(DD) {
        const ED = this.core.I6(DD);
        return this.afterCall(), ED
      }
      hasEffect(DD, ED) {
        const aD = this.core.I5(DD, ED);
        return this.afterCall(), aD
      }
      scratchPtr() {
        const DD = this.core.h_();
        return this.afterCall(), DD
      }
      invSwap(DD, ED) {
        const aD = this.core.n_(DD, ED);
        return this.afterCall(), aD
      }
      invMove(DD, ED, aD) {
        const cD = this.core.k_(DD, ED, aD);
        return this.afterCall(), cD
      }
      invQuickMove(DD, ED, aD, cD) {
        const mD = this.core.T_(DD, ED, aD, cD);
        return this.afterCall(), mD
      }
      invRemove(DD, ED, aD) {
        const cD = this.core.v_(DD, ED, aD);
        return this.afterCall(), cD
      }
      invEnchant(DD, ED, aD, cD, mD) {
        const kD = this.core.m_(DD, ED, aD, cD, mD);
        return this.afterCall(), kD
      }
      craft(DD, ED, aD) {
        const cD = this.core.craft(DD, ED, aD);
        return this.afterCall(), cD
      }
      salvage(DD, ED, aD) {
        const cD = this.core.salvage(DD, ED, aD);
        return this.afterCall(), cD
      }
      selectSlot(DD) {
        const ED = this.core.Y_(DD);
        return this.afterCall(), ED
      }
      closeChest() {
        const DD = this.core.Bp();
        return this.afterCall(), DD
      }
      itemAttributesBatch(DD) {
        const ED = this.core.y_(DD);
        return this.afterCall(), ED
      }
      itemNames() {
        const DD = this.core.DH();
        return this.afterCall(), DD
      }
      blockProps() {
        const DD = this.core.kp();
        return this.afterCall(), DD
      }
      itemProps() {
        const DD = this.core.S_();
        return this.afterCall(), DD
      }
      salvageRecipe(DD) {
        const ED = this.core.l_(DD);
        return this.afterCall(), ED
      }
      craftingView(DD, ED, aD) {
        const cD = this.core.wZ(DD, ED, aD);
        return this.afterCall(), cD
      }
      directorView() {
        const DD = this.core.I9();
        return this.afterCall(), DD
      }
      directorDefaultPose() {
        const DD = this.core.HZ();
        return this.afterCall(), DD
      }
      directorEntity(DD) {
        const ED = this.core.W8(DD);
        return this.afterCall(), ED
      }
      directorPose(DD, ED, aD, cD, mD, kD) {
        const TD = this.core.K8(DD, ED, aD, cD, mD, kD);
        return this.afterCall(), TD
      }
      passTimings(DD) {
        const ED = this.core.b_(DD);
        return this.afterCall(), ED
      }
      drawCensus() {
        const DD = this.core.G9();
        return this.afterCall(), DD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);