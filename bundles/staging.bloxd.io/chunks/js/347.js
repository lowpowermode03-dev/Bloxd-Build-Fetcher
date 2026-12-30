/*! For license information please see f61kqq.347.a651a8c9.chunk.js.LICENSE.txt */
export const id = 347;
export const ids = [347];
export const modules = {
    44361: (mm, xm, Qm) => {
        Qm.r(xm), Qm.d(xm, {
          ActionCodeOperation: () => em,
          ActionCodeURL: () => Rx,
          AuthCredential: () => Ex,
          AuthErrorCodes: () => um,
          EmailAuthCredential: () => jx,
          EmailAuthProvider: () => mQ,
          FacebookAuthProvider: () => XQ,
          FactorId: () => Ym,
          GithubAuthProvider: () => nQ,
          GoogleAuthProvider: () => OQ,
          OAuthCredential: () => zx,
          OAuthProvider: () => aQ,
          OperationType: () => ym,
          PhoneAuthCredential: () => Cx,
          PhoneAuthProvider: () => QX,
          PhoneMultiFactorGenerator: () => xO,
          ProviderId: () => cm,
          RecaptchaVerifier: () => za,
          SAMLAuthProvider: () => YQ,
          SignInMethod: () => Km,
          TotpMultiFactorGenerator: () => QO,
          TotpSecret: () => XO,
          TwitterAuthProvider: () => vQ,
          applyActionCode: () => fQ,
          beforeAuthStateChanged: () => Oa,
          browserLocalPersistence: () => ta,
          browserPopupRedirectResolver: () => RX,
          browserSessionPersistence: () => Aa,
          checkActionCode: () => hQ,
          confirmPasswordReset: () => GQ,
          connectAuthEmulator: () => Nx,
          createUserWithEmailAndPassword: () => NQ,
          debugErrorMap: () => bm,
          deleteUser: () => ca,
          fetchSignInMethodsForEmail: () => pQ,
          getAdditionalUserInfo: () => xa,
          getAuth: () => yO,
          getIdToken: () => jm,
          getIdTokenResult: () => qm,
          getMultiFactorResolver: () => ea,
          getRedirectResult: () => kX,
          inMemoryPersistence: () => Yx,
          indexedDBLocalPersistence: () => Ia,
          initializeAuth: () => Ux,
          initializeRecaptchaConfig: () => aa,
          isSignInWithEmailLink: () => EQ,
          linkWithCredential: () => ZQ,
          linkWithPhoneNumber: () => Ra,
          linkWithPopup: () => yX,
          linkWithRedirect: () => ZX,
          multiFactor: () => Va,
          onAuthStateChanged: () => na,
          onIdTokenChanged: () => Xa,
          parseActionCodeURL: () => Hx,
          prodErrorMap: () => Vm,
          reauthenticateWithCredential: () => kQ,
          reauthenticateWithPhoneNumber: () => Ha,
          reauthenticateWithPopup: () => KX,
          reauthenticateWithRedirect: () => AX,
          reload: () => xx,
          sendEmailVerification: () => lQ,
          sendPasswordResetEmail: () => sQ,
          sendSignInLinkToEmail: () => IQ,
          setPersistence: () => Qa,
          signInAnonymously: () => eQ,
          signInWithCredential: () => AQ,
          signInWithCustomToken: () => oQ,
          signInWithEmailAndPassword: () => wQ,
          signInWithEmailLink: () => BQ,
          signInWithPhoneNumber: () => Ca,
          signInWithPopup: () => cX,
          signInWithRedirect: () => JX,
          signOut: () => va,
          unlink: () => DQ,
          updateCurrentUser: () => Ya,
          updateEmail: () => WQ,
          updatePassword: () => jQ,
          updatePhoneNumber: () => xX,
          updateProfile: () => iQ,
          useDeviceLanguage: () => ga,
          verifyBeforeUpdateEmail: () => MQ,
          verifyPasswordResetCode: () => UQ
        });
        var am = Qm(44343),
          Xm = Qm(44329);

        function Om(mm, xm) {
          var Qm = {};
          for (var am in mm) Object.prototype.hasOwnProperty.call(mm, am) && xm.indexOf(am) < 0 && (Qm[am] = mm[am]);
          if (null != mm && "function" === typeof Object.getOwnPropertySymbols) {
            var Xm = 0;
            for (am = Object.getOwnPropertySymbols(mm); Xm < am.length; Xm++) xm.indexOf(am[Xm]) < 0 && Object.prototype.propertyIsEnumerable.call(mm, am[Xm]) && (Qm[am[Xm]] = mm[am[Xm]])
          }
          return Qm
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var nm = Qm(44345),
          gm = Qm(44337);
        const Ym = {
            PHONE: "phone",
            TOTP: "totp"
          },
          cm = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Km = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          ym = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          em = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Fm() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const bm = function() {
            return {
              "admin-restricted-operation": "This operation is restricted to administrators only.",
              "argument-error": "",
              "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
              "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
              "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
              "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
              "cordova-not-ready": "Cordova framework is not ready.",
              "cors-unsupported": "This browser is not supported.",
              "credential-already-in-use": "This credential is already associated with a different user account.",
              "custom-token-mismatch": "The custom token corresponds to a different audience.",
              "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
              "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
              "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
              "email-change-needs-verification": "Multi-factor users must always have a verified email.",
              "email-already-in-use": "The email address is already in use by another account.",
              "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
              "expired-action-code": "The action code has expired.",
              "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.",
              "internal-error": "An internal AuthError has occurred.",
              "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.",
              "invalid-app-id": "The mobile app identifier is not registed for the current project.",
              "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.",
              "invalid-auth-event": "An internal AuthError has occurred.",
              "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.",
              "invalid-continue-uri": "The continue URL provided in the request is invalid.",
              "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.",
              "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.",
              "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.",
              "invalid-email": "The email address is badly formatted.",
              "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).",
              "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.",
              "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.",
              "invalid-credential": "The supplied auth credential is malformed or has expired.",
              "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.",
              "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.",
              "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.",
              "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.",
              "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.",
              "wrong-password": "The password is invalid or the user does not have a password.",
              "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.",
              "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].",
              "invalid-provider-id": "The specified provider ID is invalid.",
              "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.",
              "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.",
              "invalid-tenant-id": "The Auth instance's tenant ID is invalid.",
              "login-blocked": "Login blocked by user-provided method: {$originalMessage}",
              "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.",
              "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.",
              "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.",
              "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.",
              "missing-continue-uri": "A continue URL must be provided in the request.",
              "missing-iframe-start": "An internal AuthError has occurred.",
              "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.",
              "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.",
              "missing-password": "A non-empty password must be provided",
              "missing-multi-factor-info": "No second factor identifier is provided.",
              "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.",
              "missing-phone-number": "To send verification codes, provide a phone number for the recipient.",
              "missing-verification-id": "The phone auth credential was created with an empty verification ID.",
              "app-deleted": "This instance of FirebaseApp has been deleted.",
              "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.",
              "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.",
              "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.",
              "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.",
              "no-auth-event": "An internal AuthError has occurred.",
              "no-such-provider": "User was not linked to an account with the given provider.",
              "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.",
              "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.",
              "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',
              "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.",
              "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.",
              "provider-already-linked": "User can only be linked to one identity for the given provider.",
              "quota-exceeded": "The project's quota for this operation has been exceeded.",
              "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.",
              "redirect-operation-pending": "A redirect sign-in operation is already pending.",
              "rejected-credential": "The request contains malformed or mismatching credentials.",
              "second-factor-already-in-use": "The second factor is already enrolled on this account.",
              "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.",
              "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID",
              timeout: "The operation has timed out.",
              "user-token-expired": "The user's credential is no longer valid. The user must sign in again.",
              "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
              "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.",
              "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.",
              "unsupported-persistence-type": "The current environment does not support the specified persistence type.",
              "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.",
              "unverified-email": "The operation requires a verified email.",
              "user-cancelled": "The user did not grant your application the permissions it requested.",
              "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.",
              "user-disabled": "The user account has been disabled by an administrator.",
              "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.",
              "user-signed-out": "",
              "weak-password": "The password must be 6 characters long or more.",
              "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.",
              "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.",
              "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.",
              "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.",
              "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.",
              "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.",
              "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.",
              "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.",
              "invalid-req-type": "Invalid request parameters.",
              "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend."
            }
          },
          Vm = Fm,
          Dm = new am.d("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          um = {
            ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
            ARGUMENT_ERROR: "auth/argument-error",
            APP_NOT_AUTHORIZED: "auth/app-not-authorized",
            APP_NOT_INSTALLED: "auth/app-not-installed",
            CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
            CODE_EXPIRED: "auth/code-expired",
            CORDOVA_NOT_READY: "auth/cordova-not-ready",
            CORS_UNSUPPORTED: "auth/cors-unsupported",
            CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
            CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
            DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
            DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
            EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
            EMAIL_EXISTS: "auth/email-already-in-use",
            EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
            EXPIRED_OOB_CODE: "auth/expired-action-code",
            EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request",
            INTERNAL_ERROR: "auth/internal-error",
            INVALID_API_KEY: "auth/invalid-api-key",
            INVALID_APP_CREDENTIAL: "auth/invalid-app-credential",
            INVALID_APP_ID: "auth/invalid-app-id",
            INVALID_AUTH: "auth/invalid-user-token",
            INVALID_AUTH_EVENT: "auth/invalid-auth-event",
            INVALID_CERT_HASH: "auth/invalid-cert-hash",
            INVALID_CODE: "auth/invalid-verification-code",
            INVALID_CONTINUE_URI: "auth/invalid-continue-uri",
            INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration",
            INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token",
            INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain",
            INVALID_EMAIL: "auth/invalid-email",
            INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme",
            INVALID_IDP_RESPONSE: "auth/invalid-credential",
            INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload",
            INVALID_MFA_SESSION: "auth/invalid-multi-factor-session",
            INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id",
            INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider",
            INVALID_OOB_CODE: "auth/invalid-action-code",
            INVALID_ORIGIN: "auth/unauthorized-domain",
            INVALID_PASSWORD: "auth/wrong-password",
            INVALID_PERSISTENCE: "auth/invalid-persistence-type",
            INVALID_PHONE_NUMBER: "auth/invalid-phone-number",
            INVALID_PROVIDER_ID: "auth/invalid-provider-id",
            INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email",
            INVALID_SENDER: "auth/invalid-sender",
            INVALID_SESSION_INFO: "auth/invalid-verification-id",
            INVALID_TENANT_ID: "auth/invalid-tenant-id",
            MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found",
            MFA_REQUIRED: "auth/multi-factor-auth-required",
            MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name",
            MISSING_APP_CREDENTIAL: "auth/missing-app-credential",
            MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required",
            MISSING_CODE: "auth/missing-verification-code",
            MISSING_CONTINUE_URI: "auth/missing-continue-uri",
            MISSING_IFRAME_START: "auth/missing-iframe-start",
            MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id",
            MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce",
            MISSING_MFA_INFO: "auth/missing-multi-factor-info",
            MISSING_MFA_SESSION: "auth/missing-multi-factor-session",
            MISSING_PHONE_NUMBER: "auth/missing-phone-number",
            MISSING_SESSION_INFO: "auth/missing-verification-id",
            MODULE_DESTROYED: "auth/app-deleted",
            NEED_CONFIRMATION: "auth/account-exists-with-different-credential",
            NETWORK_REQUEST_FAILED: "auth/network-request-failed",
            NULL_USER: "auth/null-user",
            NO_AUTH_EVENT: "auth/no-auth-event",
            NO_SUCH_PROVIDER: "auth/no-such-provider",
            OPERATION_NOT_ALLOWED: "auth/operation-not-allowed",
            OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment",
            POPUP_BLOCKED: "auth/popup-blocked",
            POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user",
            PROVIDER_ALREADY_LINKED: "auth/provider-already-linked",
            QUOTA_EXCEEDED: "auth/quota-exceeded",
            REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user",
            REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending",
            REJECTED_CREDENTIAL: "auth/rejected-credential",
            SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded",
            TENANT_ID_MISMATCH: "auth/tenant-id-mismatch",
            TIMEOUT: "auth/timeout",
            TOKEN_EXPIRED: "auth/user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests",
            UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri",
            UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor",
            UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type",
            UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation",
            UNVERIFIED_EMAIL: "auth/unverified-email",
            USER_CANCELLED: "auth/user-cancelled",
            USER_DELETED: "auth/user-not-found",
            USER_DISABLED: "auth/user-disabled",
            USER_MISMATCH: "auth/user-mismatch",
            USER_SIGNED_OUT: "auth/user-signed-out",
            WEAK_PASSWORD: "auth/weak-password",
            WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported",
            ALREADY_INITIALIZED: "auth/already-initialized",
            RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "auth/missing-client-type",
            MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version",
            INVALID_REQ_TYPE: "auth/invalid-req-type"
          },
          Pm = new nm.g("@firebase/auth");

        function tm(mm) {
          if (Pm.logLevel <= nm.c.ERROR) {
            for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
            Pm.error(`Auth (${Xm.c}): ${mm}`, ...Qm)
          }
        }

        function Jm(mm) {
          for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
          throw om(mm, ...Qm)
        }

        function Am(mm) {
          for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
          return om(mm, ...Qm)
        }

        function Zm(mm, xm, Qm) {
          const Xm = Object.assign(Object.assign({}, Vm()), {
            [xm]: Qm
          });
          return new am.d("auth", "Firebase", Xm).create(xm, {
            appName: mm.name
          })
        }

        function km(mm, xm, Qm) {
          if (!(xm instanceof Qm)) throw Qm.name !== xm.constructor.name && Jm(mm, "argument-error"), Zm(mm, "argument-error", `Type of ${xm.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function om(mm) {
          for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
          if ("string" !== typeof mm) {
            const xm = Qm[0],
              am = [...Qm.slice(1)];
            return am[0] && (am[0].appName = mm.name), mm._errorFactory.create(xm, ...am)
          }
          return Dm.create(mm, ...Qm)
        }

        function Sm(mm, xm) {
          if (!mm) {
            for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm];
            throw om(xm, ...am)
          }
        }

        function Tm(mm) {
          const xm = "INTERNAL ASSERTION FAILED: " + mm;
          throw tm(xm), new Error(xm)
        }

        function rm(mm, xm) {
          mm || Tm(xm)
        }

        function dm() {
          var mm;
          return "undefined" !== typeof self && (null === (mm = self.location) || void 0 === mm ? void 0 : mm.href) || ""
        }

        function sm() {
          return "http:" === Gm() || "https:" === Gm()
        }

        function Gm() {
          var mm;
          return "undefined" !== typeof self && (null === (mm = self.location) || void 0 === mm ? void 0 : mm.protocol) || null
        }
        class fm {
          constructor(mm, xm) {
            this.shortDelay = mm, this.longDelay = xm, rm(xm > mm, "Short delay should be less than long delay!"), this.isMobile = (0, am.S)() || (0, am.U)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (sm() || (0, am.I)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function hm(mm, xm) {
          rm(mm.emulator, "Emulator should always be set here");
          const {
            url: Qm
          } = mm.emulator;
          return xm ? `${Qm}${xm.startsWith("/")?xm.slice(1):xm}` : Qm
        }
        class Um {
          static initialize(mm, xm, Qm) {
            this.fetchImpl = mm, xm && (this.headersImpl = xm), Qm && (this.responseImpl = Qm)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Tm("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Tm("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Tm("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Nm = {
            CREDENTIAL_MISMATCH: "custom-token-mismatch",
            MISSING_CUSTOM_TOKEN: "internal-error",
            INVALID_IDENTIFIER: "invalid-email",
            MISSING_CONTINUE_URI: "internal-error",
            INVALID_PASSWORD: "wrong-password",
            MISSING_PASSWORD: "missing-password",
            EMAIL_EXISTS: "email-already-in-use",
            PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
            INVALID_IDP_RESPONSE: "invalid-credential",
            INVALID_PENDING_TOKEN: "invalid-credential",
            FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
            MISSING_REQ_TYPE: "internal-error",
            EMAIL_NOT_FOUND: "user-not-found",
            RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
            EXPIRED_OOB_CODE: "expired-action-code",
            INVALID_OOB_CODE: "invalid-action-code",
            MISSING_OOB_CODE: "internal-error",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
            INVALID_ID_TOKEN: "invalid-user-token",
            TOKEN_EXPIRED: "user-token-expired",
            USER_NOT_FOUND: "user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
            INVALID_CODE: "invalid-verification-code",
            INVALID_SESSION_INFO: "invalid-verification-id",
            INVALID_TEMPORARY_PROOF: "invalid-credential",
            MISSING_SESSION_INFO: "missing-verification-id",
            SESSION_EXPIRED: "code-expired",
            MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
            UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
            INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
            ADMIN_ONLY_OPERATION: "admin-restricted-operation",
            INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
            MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
            MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
            MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
            SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
            BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
            RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "missing-client-type",
            MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
            INVALID_REQ_TYPE: "invalid-req-type"
          },
          wm = new fm(3e4, 6e4);

        function Im(mm, xm) {
          return mm.tenantId && !xm.tenantId ? Object.assign(Object.assign({}, xm), {
            tenantId: mm.tenantId
          }) : xm
        }
        async function Em(mm, xm, Qm, Xm) {
          return Bm(mm, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Om = {},
              nm = {};
            Xm && ("GET" === xm ? nm = Xm : Om = {
              body: JSON.stringify(Xm)
            });
            const gm = (0, am.Z)(Object.assign({
                key: mm.config.apiKey
              }, nm)).slice(1),
              Ym = await mm._getAdditionalHeaders();
            return Ym["Content-Type"] = "application/json", mm.languageCode && (Ym["X-Firebase-Locale"] = mm.languageCode), Um.fetch()(lm(mm, mm.config.apiHost, Qm, gm), Object.assign({
              method: xm,
              headers: Ym,
              referrerPolicy: "no-referrer"
            }, Om))
          }))
        }
        async function Bm(mm, xm, Qm) {
          mm._canInitEmulator = !1;
          const Xm = Object.assign(Object.assign({}, Nm), xm);
          try {
            const xm = new Mm(mm),
              am = await Promise.race([Qm(), xm.promise]);
            xm.clearNetworkTimeout();
            const Om = await am.json();
            if ("needConfirmation" in Om) throw im(mm, "account-exists-with-different-credential", Om);
            if (am.ok && !("errorMessage" in Om)) return Om;
            {
              const xm = am.ok ? Om.errorMessage : Om.error.message,
                [Qm, nm] = xm.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Qm) throw im(mm, "credential-already-in-use", Om);
              if ("EMAIL_EXISTS" === Qm) throw im(mm, "email-already-in-use", Om);
              if ("USER_DISABLED" === Qm) throw im(mm, "user-disabled", Om);
              const gm = Xm[Qm] || Qm.toLowerCase().replace(/[_\s]+/g, "-");
              if (nm) throw Zm(mm, gm, nm);
              Jm(mm, gm)
            }
          } catch (Om) {
            if (Om instanceof am.f) throw Om;
            Jm(mm, "network-request-failed", {
              message: String(Om)
            })
          }
        }
        async function pm(mm, xm, Qm, am) {
          let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Om = await Em(mm, xm, Qm, am, Xm);
          return "mfaPendingCredential" in Om && Jm(mm, "multi-factor-auth-required", {
            _serverResponse: Om
          }), Om
        }

        function lm(mm, xm, Qm, am) {
          const Xm = `${xm}${Qm}?${am}`;
          return mm.config.emulator ? hm(mm.config, Xm) : `${mm.config.apiScheme}://${Xm}`
        }
        class Mm {
          constructor(mm) {
            this.auth = mm, this.timer = null, this.promise = new Promise(((mm, xm) => {
              this.timer = setTimeout((() => xm(Am(this.auth, "network-request-failed"))), wm.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function im(mm, xm, Qm) {
          const am = {
            appName: mm.name
          };
          Qm.email && (am.email = Qm.email), Qm.phoneNumber && (am.phoneNumber = Qm.phoneNumber);
          const Xm = Am(mm, xm, am);
          return Xm.customData._tokenResponse = Qm, Xm
        }

        function Wm(mm) {
          if (mm) try {
            const xm = new Date(Number(mm));
            if (!isNaN(xm.getTime())) return xm.toUTCString()
          } catch (xm) {}
        }

        function jm(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, am.C)(mm).getIdToken(xm)
        }
        async function qm(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Qm = (0, am.C)(mm),
            Xm = await Qm.getIdToken(xm),
            Om = Lm(Xm);
          Sm(Om && Om.exp && Om.auth_time && Om.iat, Qm.auth, "internal-error");
          const nm = "object" === typeof Om.firebase ? Om.firebase : void 0,
            gm = null === nm || void 0 === nm ? void 0 : nm.sign_in_provider;
          return {
            claims: Om,
            token: Xm,
            authTime: Wm(zm(Om.auth_time)),
            issuedAtTime: Wm(zm(Om.iat)),
            expirationTime: Wm(zm(Om.exp)),
            signInProvider: gm || null,
            signInSecondFactor: (null === nm || void 0 === nm ? void 0 : nm.sign_in_second_factor) || null
          }
        }

        function zm(mm) {
          return 1e3 * Number(mm)
        }

        function Lm(mm) {
          const [xm, Qm, Xm] = mm.split(".");
          if (void 0 === xm || void 0 === Qm || void 0 === Xm) return tm("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const mm = (0, am.h)(Qm);
            return mm ? JSON.parse(mm) : (tm("Failed to decode base64 JWT payload"), null)
          } catch (Om) {
            return tm("Caught error parsing JWT payload as JSON", null === Om || void 0 === Om ? void 0 : Om.toString()), null
          }
        }
        async function Cm(mm, xm) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return xm;
          try {
            return await xm
          } catch (Qm) {
            throw Qm instanceof am.f && function(mm) {
              let {
                code: xm
              } = mm;
              return "auth/user-disabled" === xm || "auth/user-token-expired" === xm
            }(Qm) && mm.auth.currentUser === mm && await mm.auth.signOut(), Qm
          }
        }
        class Rm {
          constructor(mm) {
            this.user = mm, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(mm) {
            var xm;
            if (mm) {
              const mm = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), mm
            } {
              this.errorBackoff = 3e4;
              const mm = (null !== (xm = this.user.stsTokenManager.expirationTime) && void 0 !== xm ? xm : 0) - Date.now() - 3e5;
              return Math.max(0, mm)
            }
          }
          schedule() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const xm = this.getInterval(mm);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), xm)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (mm) {
              return void("auth/network-request-failed" === (null === mm || void 0 === mm ? void 0 : mm.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Hm {
          constructor(mm, xm) {
            this.createdAt = mm, this.lastLoginAt = xm, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Wm(this.lastLoginAt), this.creationTime = Wm(this.createdAt)
          }
          _copy(mm) {
            this.createdAt = mm.createdAt, this.lastLoginAt = mm.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function mx(mm) {
          var xm;
          const Qm = mm.auth,
            am = await mm.getIdToken(),
            Xm = await Cm(mm, async function(mm, xm) {
              return Em(mm, "POST", "/v1/accounts:lookup", xm)
            }(Qm, {
              idToken: am
            }));
          Sm(null === Xm || void 0 === Xm ? void 0 : Xm.users.length, Qm, "internal-error");
          const nm = Xm.users[0];
          mm._notifyReloadListener(nm);
          const gm = (null === (xm = nm.providerUserInfo) || void 0 === xm ? void 0 : xm.length) ? nm.providerUserInfo.map((mm => {
            var {
              providerId: xm
            } = mm, Qm = Om(mm, ["providerId"]);
            return {
              providerId: xm,
              uid: Qm.rawId || "",
              displayName: Qm.displayName || null,
              email: Qm.email || null,
              phoneNumber: Qm.phoneNumber || null,
              photoURL: Qm.photoUrl || null
            }
          })) : [];
          const Ym = (cm = mm.providerData, Km = gm, [...cm.filter((mm => !Km.some((xm => xm.providerId === mm.providerId)))), ...Km]);
          var cm, Km;
          const ym = mm.isAnonymous,
            em = !(mm.email && nm.passwordHash) && !(null === Ym || void 0 === Ym ? void 0 : Ym.length),
            Fm = !!ym && em,
            bm = {
              uid: nm.localId,
              displayName: nm.displayName || null,
              photoURL: nm.photoUrl || null,
              email: nm.email || null,
              emailVerified: nm.emailVerified || !1,
              phoneNumber: nm.phoneNumber || null,
              tenantId: nm.tenantId || null,
              providerData: Ym,
              metadata: new Hm(nm.createdAt, nm.lastLoginAt),
              isAnonymous: Fm
            };
          Object.assign(mm, bm)
        }
        async function xx(mm) {
          const xm = (0, am.C)(mm);
          await mx(xm), await xm.auth._persistUserIfCurrent(xm), xm.auth._notifyListenersIfCurrent(xm)
        }
        class Qx {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(mm) {
            Sm(mm.idToken, "internal-error"), Sm("undefined" !== typeof mm.idToken, "internal-error"), Sm("undefined" !== typeof mm.refreshToken, "internal-error");
            const xm = "expiresIn" in mm && "undefined" !== typeof mm.expiresIn ? Number(mm.expiresIn) : function(mm) {
              const xm = Lm(mm);
              return Sm(xm, "internal-error"), Sm("undefined" !== typeof xm.exp, "internal-error"), Sm("undefined" !== typeof xm.iat, "internal-error"), Number(xm.exp) - Number(xm.iat)
            }(mm.idToken);
            this.updateTokensAndExpiration(mm.idToken, mm.refreshToken, xm)
          }
          async getToken(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Sm(!this.accessToken || this.refreshToken, mm, "user-token-expired"), xm || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(mm, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(mm, xm) {
            const {
              accessToken: Qm,
              refreshToken: Xm,
              expiresIn: Om
            } = await async function(mm, xm) {
              const Qm = await Bm(mm, {}, (async () => {
                const Qm = (0, am.Z)({
                    grant_type: "refresh_token",
                    refresh_token: xm
                  }).slice(1),
                  {
                    tokenApiHost: Xm,
                    apiKey: Om
                  } = mm.config,
                  nm = lm(mm, Xm, "/v1/token", `key=${Om}`),
                  gm = await mm._getAdditionalHeaders();
                return gm["Content-Type"] = "application/x-www-form-urlencoded", Um.fetch()(nm, {
                  method: "POST",
                  headers: gm,
                  body: Qm
                })
              }));
              return {
                accessToken: Qm.access_token,
                expiresIn: Qm.expires_in,
                refreshToken: Qm.refresh_token
              }
            }(mm, xm);
            this.updateTokensAndExpiration(Qm, Xm, Number(Om))
          }
          updateTokensAndExpiration(mm, xm, Qm) {
            this.refreshToken = xm || null, this.accessToken = mm || null, this.expirationTime = Date.now() + 1e3 * Qm
          }
          static fromJSON(mm, xm) {
            const {
              refreshToken: Qm,
              accessToken: am,
              expirationTime: Xm
            } = xm, Om = new Qx;
            return Qm && (Sm("string" === typeof Qm, "internal-error", {
              appName: mm
            }), Om.refreshToken = Qm), am && (Sm("string" === typeof am, "internal-error", {
              appName: mm
            }), Om.accessToken = am), Xm && (Sm("number" === typeof Xm, "internal-error", {
              appName: mm
            }), Om.expirationTime = Xm), Om
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(mm) {
            this.accessToken = mm.accessToken, this.refreshToken = mm.refreshToken, this.expirationTime = mm.expirationTime
          }
          _clone() {
            return Object.assign(new Qx, this.toJSON())
          }
          _performRefresh() {
            return Tm("not implemented")
          }
        }

        function ax(mm, xm) {
          Sm("string" === typeof mm || "undefined" === typeof mm, "internal-error", {
            appName: xm
          })
        }
        class Xx {
          constructor(mm) {
            var {
              uid: xm,
              auth: Qm,
              stsTokenManager: am
            } = mm, Xm = Om(mm, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Rm(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = xm, this.auth = Qm, this.stsTokenManager = am, this.accessToken = am.accessToken, this.displayName = Xm.displayName || null, this.email = Xm.email || null, this.emailVerified = Xm.emailVerified || !1, this.phoneNumber = Xm.phoneNumber || null, this.photoURL = Xm.photoURL || null, this.isAnonymous = Xm.isAnonymous || !1, this.tenantId = Xm.tenantId || null, this.providerData = Xm.providerData ? [...Xm.providerData] : [], this.metadata = new Hm(Xm.createdAt || void 0, Xm.lastLoginAt || void 0)
          }
          async getIdToken(mm) {
            const xm = await Cm(this, this.stsTokenManager.getToken(this.auth, mm));
            return Sm(xm, this.auth, "internal-error"), this.accessToken !== xm && (this.accessToken = xm, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), xm
          }
          getIdTokenResult(mm) {
            return qm(this, mm)
          }
          reload() {
            return xx(this)
          }
          _assign(mm) {
            this !== mm && (Sm(this.uid === mm.uid, this.auth, "internal-error"), this.displayName = mm.displayName, this.photoURL = mm.photoURL, this.email = mm.email, this.emailVerified = mm.emailVerified, this.phoneNumber = mm.phoneNumber, this.isAnonymous = mm.isAnonymous, this.tenantId = mm.tenantId, this.providerData = mm.providerData.map((mm => Object.assign({}, mm))), this.metadata._copy(mm.metadata), this.stsTokenManager._assign(mm.stsTokenManager))
          }
          _clone(mm) {
            const xm = new Xx(Object.assign(Object.assign({}, this), {
              auth: mm,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return xm.metadata._copy(this.metadata), xm
          }
          _onReload(mm) {
            Sm(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = mm, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(mm) {
            this.reloadListener ? this.reloadListener(mm) : this.reloadUserInfo = mm
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Qm = !1;
            mm.idToken && mm.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(mm), Qm = !0), xm && await mx(this), await this.auth._persistUserIfCurrent(this), Qm && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const mm = await this.getIdToken();
            return await Cm(this, async function(mm, xm) {
              return Em(mm, "POST", "/v1/accounts:delete", xm)
            }(this.auth, {
              idToken: mm
            })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
          }
          toJSON() {
            return Object.assign(Object.assign({
              uid: this.uid,
              email: this.email || void 0,
              emailVerified: this.emailVerified,
              displayName: this.displayName || void 0,
              isAnonymous: this.isAnonymous,
              photoURL: this.photoURL || void 0,
              phoneNumber: this.phoneNumber || void 0,
              tenantId: this.tenantId || void 0,
              providerData: this.providerData.map((mm => Object.assign({}, mm))),
              stsTokenManager: this.stsTokenManager.toJSON(),
              _redirectEventId: this._redirectEventId
            }, this.metadata.toJSON()), {
              apiKey: this.auth.config.apiKey,
              appName: this.auth.name
            })
          }
          get refreshToken() {
            return this.stsTokenManager.refreshToken || ""
          }
          static _fromJSON(mm, xm) {
            var Qm, am, Xm, Om, nm, gm, Ym, cm;
            const Km = null !== (Qm = xm.displayName) && void 0 !== Qm ? Qm : void 0,
              ym = null !== (am = xm.email) && void 0 !== am ? am : void 0,
              em = null !== (Xm = xm.phoneNumber) && void 0 !== Xm ? Xm : void 0,
              Fm = null !== (Om = xm.photoURL) && void 0 !== Om ? Om : void 0,
              bm = null !== (nm = xm.tenantId) && void 0 !== nm ? nm : void 0,
              Vm = null !== (gm = xm._redirectEventId) && void 0 !== gm ? gm : void 0,
              Dm = null !== (Ym = xm.createdAt) && void 0 !== Ym ? Ym : void 0,
              um = null !== (cm = xm.lastLoginAt) && void 0 !== cm ? cm : void 0,
              {
                uid: Pm,
                emailVerified: tm,
                isAnonymous: Jm,
                providerData: Am,
                stsTokenManager: Zm
              } = xm;
            Sm(Pm && Zm, mm, "internal-error");
            const km = Qx.fromJSON(this.name, Zm);
            Sm("string" === typeof Pm, mm, "internal-error"), ax(Km, mm.name), ax(ym, mm.name), Sm("boolean" === typeof tm, mm, "internal-error"), Sm("boolean" === typeof Jm, mm, "internal-error"), ax(em, mm.name), ax(Fm, mm.name), ax(bm, mm.name), ax(Vm, mm.name), ax(Dm, mm.name), ax(um, mm.name);
            const om = new Xx({
              uid: Pm,
              auth: mm,
              email: ym,
              emailVerified: tm,
              displayName: Km,
              isAnonymous: Jm,
              photoURL: Fm,
              phoneNumber: em,
              tenantId: bm,
              stsTokenManager: km,
              createdAt: Dm,
              lastLoginAt: um
            });
            return Am && Array.isArray(Am) && (om.providerData = Am.map((mm => Object.assign({}, mm)))), Vm && (om._redirectEventId = Vm), om
          }
          static async _fromIdTokenResponse(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const am = new Qx;
            am.updateFromServerResponse(xm);
            const Xm = new Xx({
              uid: xm.localId,
              auth: mm,
              stsTokenManager: am,
              isAnonymous: Qm
            });
            return await mx(Xm), Xm
          }
        }
        const Ox = new Map;

        function nx(mm) {
          rm(mm instanceof Function, "Expected a class definition");
          let xm = Ox.get(mm);
          return xm ? (rm(xm instanceof mm, "Instance stored in cache mismatched with class"), xm) : (xm = new mm, Ox.set(mm, xm), xm)
        }
        class gx {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(mm, xm) {
            this.storage[mm] = xm
          }
          async _get(mm) {
            const xm = this.storage[mm];
            return void 0 === xm ? null : xm
          }
          async _remove(mm) {
            delete this.storage[mm]
          }
          _addListener(mm, xm) {}
          _removeListener(mm, xm) {}
        }
        gx.type = "NONE";
        const Yx = gx;

        function vx(mm, xm, Qm) {
          return `firebase:${mm}:${xm}:${Qm}`
        }
        class cx {
          constructor(mm, xm, Qm) {
            this.persistence = mm, this.auth = xm, this.userKey = Qm;
            const {
              config: am,
              name: Xm
            } = this.auth;
            this.fullUserKey = vx(this.userKey, am.apiKey, Xm), this.fullPersistenceKey = vx("persistence", am.apiKey, Xm), this.boundEventHandler = xm._onStorageEvent.bind(xm), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(mm) {
            return this.persistence._set(this.fullUserKey, mm.toJSON())
          }
          async getCurrentUser() {
            const mm = await this.persistence._get(this.fullUserKey);
            return mm ? Xx._fromJSON(this.auth, mm) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(mm) {
            if (this.persistence === mm) return;
            const xm = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = mm, xm ? this.setCurrentUser(xm) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!xm.length) return new cx(nx(Yx), mm, Qm);
            const am = (await Promise.all(xm.map((async mm => {
              if (await mm._isAvailable()) return mm
            })))).filter((mm => mm));
            let Xm = am[0] || nx(Yx);
            const Om = vx(Qm, mm.config.apiKey, mm.name);
            let nm = null;
            for (const cm of xm) try {
              const xm = await cm._get(Om);
              if (xm) {
                const Qm = Xx._fromJSON(mm, xm);
                cm !== Xm && (nm = Qm), Xm = cm;
                break
              }
            } catch (Ym) {}
            const gm = am.filter((mm => mm._shouldAllowMigration));
            return Xm._shouldAllowMigration && gm.length ? (Xm = gm[0], nm && await Xm._set(Om, nm.toJSON()), await Promise.all(xm.map((async mm => {
              if (mm !== Xm) try {
                await mm._remove(Om)
              } catch (Ym) {}
            }))), new cx(Xm, mm, Qm)) : new cx(Xm, mm, Qm)
          }
        }

        function Kx(mm) {
          const xm = mm.toLowerCase();
          if (xm.includes("opera/") || xm.includes("opr/") || xm.includes("opios/")) return "Opera";
          if (bx(xm)) return "IEMobile";
          if (xm.includes("msie") || xm.includes("trident/")) return "IE";
          if (xm.includes("edge/")) return "Edge";
          if (yx(xm)) return "Firefox";
          if (xm.includes("silk/")) return "Silk";
          if (Dx(xm)) return "Blackberry";
          if (ux(xm)) return "Webos";
          if (ex(xm)) return "Safari";
          if ((xm.includes("chrome/") || Fx(xm)) && !xm.includes("edge/")) return "Chrome";
          if (Vx(xm)) return "Android";
          {
            const xm = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Qm = mm.match(xm);
            if (2 === (null === Qm || void 0 === Qm ? void 0 : Qm.length)) return Qm[1]
          }
          return "Other"
        }

        function yx() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return /firefox\//i.test(mm)
        }

        function ex() {
          const mm = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)()).toLowerCase();
          return mm.includes("safari/") && !mm.includes("chrome/") && !mm.includes("crios/") && !mm.includes("android")
        }

        function Fx() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return /crios\//i.test(mm)
        }

        function bx() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return /iemobile/i.test(mm)
        }

        function Vx() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return /android/i.test(mm)
        }

        function Dx() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return /blackberry/i.test(mm)
        }

        function ux() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return /webos/i.test(mm)
        }

        function Px() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return /iphone|ipad|ipod/i.test(mm) || /macintosh/i.test(mm) && /mobile/i.test(mm)
        }

        function tx() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)();
          return Px(mm) || Vx(mm) || ux(mm) || Dx(mm) || /windows phone/i.test(mm) || bx(mm)
        }

        function Jx(mm) {
          let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (mm) {
            case "Browser":
              xm = Kx((0, am.G)());
              break;
            case "Worker":
              xm = `${Kx((0,am.G)())}-${mm}`;
              break;
            default:
              xm = mm
          }
          const Om = Qm.length ? Qm.join(",") : "FirebaseCore-web";
          return `${xm}/JsCore/${Xm.c}/${Om}`
        }
        async function Ax(mm, xm) {
          return Em(mm, "GET", "/v2/recaptchaConfig", Im(mm, xm))
        }

        function Zx(mm) {
          return void 0 !== mm && void 0 !== mm.getResponse
        }

        function kx(mm) {
          return void 0 !== mm && void 0 !== mm.enterprise
        }
        class ox {
          constructor(mm) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === mm.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = mm.recaptchaKey.split("/")[3], this.emailPasswordEnabled = mm.recaptchaEnforcementState.some((mm => "EMAIL_PASSWORD_PROVIDER" === mm.provider && "OFF" !== mm.enforcementState))
          }
        }

        function Sx(mm) {
          return new Promise(((xm, Qm) => {
            const am = document.createElement("script");
            am.setAttribute("src", mm), am.onload = xm, am.onerror = mm => {
                const xm = Am("internal-error");
                xm.customData = mm, Qm(xm)
              }, am.type = "text/javascript", am.charset = "UTF-8",
              function() {
                var mm, xm;
                return null !== (xm = null === (mm = document.getElementsByTagName("head")) || void 0 === mm ? void 0 : mm[0]) && void 0 !== xm ? xm : document
              }().appendChild(am)
          }))
        }

        function Tx(mm) {
          return `__${mm}${Math.floor(1e6*Math.random())}`
        }
        class rx {
          constructor(mm) {
            this.type = "recaptcha-enterprise", this.auth = fx(mm)
          }
          async verify() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Qm(xm, Qm, am) {
              const Xm = window.grecaptcha;
              kx(Xm) ? Xm.enterprise.ready((() => {
                Xm.enterprise.execute(xm, {
                  action: mm
                }).then((mm => {
                  Qm(mm)
                })).catch((() => {
                  Qm("NO_RECAPTCHA")
                }))
              })) : am(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((mm, am) => {
              (async function(mm) {
                if (!xm) {
                  if (null == mm.tenantId && null != mm._agentRecaptchaConfig) return mm._agentRecaptchaConfig.siteKey;
                  if (null != mm.tenantId && void 0 !== mm._tenantRecaptchaConfigs[mm.tenantId]) return mm._tenantRecaptchaConfigs[mm.tenantId].siteKey
                }
                return new Promise((async (xm, Qm) => {
                  Ax(mm, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((am => {
                    if (void 0 !== am.recaptchaKey) {
                      const Qm = new ox(am);
                      return null == mm.tenantId ? mm._agentRecaptchaConfig = Qm : mm._tenantRecaptchaConfigs[mm.tenantId] = Qm, xm(Qm.siteKey)
                    }
                    Qm(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((mm => {
                    Qm(mm)
                  }))
                }))
              })(this.auth).then((Xm => {
                if (!xm && kx(window.grecaptcha)) Qm(Xm, mm, am);
                else {
                  if ("undefined" === typeof window) return void am(new Error("RecaptchaVerifier is only supported in browser"));
                  Sx("https://www.google.com/recaptcha/enterprise.js?render=" + Xm).then((() => {
                    Qm(Xm, mm, am)
                  })).catch((mm => {
                    am(mm)
                  }))
                }
              })).catch((mm => {
                am(mm)
              }))
            }))
          }
        }
        async function dx(mm, xm, Qm) {
          let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Xm = new rx(mm);
          let Om;
          try {
            Om = await Xm.verify(Qm)
          } catch (gm) {
            Om = await Xm.verify(Qm, !0)
          }
          const nm = Object.assign({}, xm);
          return am ? Object.assign(nm, {
            captchaResp: Om
          }) : Object.assign(nm, {
            captchaResponse: Om
          }), Object.assign(nm, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(nm, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), nm
        }
        class sx {
          constructor(mm) {
            this.auth = mm, this.queue = []
          }
          pushCallback(mm, xm) {
            const Qm = xm => new Promise(((Qm, am) => {
              try {
                Qm(mm(xm))
              } catch (Xm) {
                am(Xm)
              }
            }));
            Qm.onAbort = xm, this.queue.push(Qm);
            const am = this.queue.length - 1;
            return () => {
              this.queue[am] = () => Promise.resolve()
            }
          }
          async runMiddleware(mm) {
            if (this.auth.currentUser === mm) return;
            const xm = [];
            try {
              for (const Qm of this.queue) await Qm(mm), Qm.onAbort && xm.push(Qm.onAbort)
            } catch (Qm) {
              xm.reverse();
              for (const mm of xm) try {
                mm()
              } catch (am) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Qm || void 0 === Qm ? void 0 : Qm.message
              })
            }
          }
        }
        class Gx {
          constructor(mm, xm, Qm, am) {
            this.app = mm, this.heartbeatServiceProvider = xm, this.appCheckServiceProvider = Qm, this.config = am, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new hx(this), this.idTokenSubscription = new hx(this), this.beforeStateQueue = new sx(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Dm, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = mm.name, this.clientVersion = am.sdkClientVersion
          }
          _initializeWithPersistence(mm, xm) {
            return xm && (this._popupRedirectResolver = nx(xm)), this._initializationPromise = this.queue((async () => {
              var Qm, am;
              if (!this._deleted && (this.persistenceManager = await cx.create(this, mm), !this._deleted)) {
                if (null === (Qm = this._popupRedirectResolver) || void 0 === Qm ? void 0 : Qm._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Xm) {}
                await this.initializeCurrentUser(xm), this.lastNotifiedUid = (null === (am = this.currentUser) || void 0 === am ? void 0 : am.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const mm = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || mm ? this.currentUser && mm && this.currentUser.uid === mm.uid ? (this._currentUser._assign(mm), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(mm, !0) : void 0
          }
          async initializeCurrentUser(mm) {
            var xm;
            const Qm = await this.assertedPersistence.getCurrentUser();
            let am = Qm,
              Xm = !1;
            if (mm && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Qm = null === (xm = this.redirectUser) || void 0 === xm ? void 0 : xm._redirectEventId,
                Om = null === am || void 0 === am ? void 0 : am._redirectEventId,
                nm = await this.tryRedirectSignIn(mm);
              Qm && Qm !== Om || !(null === nm || void 0 === nm ? void 0 : nm.user) || (am = nm.user, Xm = !0)
            }
            if (!am) return this.directlySetCurrentUser(null);
            if (!am._redirectEventId) {
              if (Xm) try {
                await this.beforeStateQueue.runMiddleware(am)
              } catch (Om) {
                am = Qm, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Om)))
              }
              return am ? this.reloadAndSetCurrentUserOrClear(am) : this.directlySetCurrentUser(null)
            }
            return Sm(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === am._redirectEventId ? this.directlySetCurrentUser(am) : this.reloadAndSetCurrentUserOrClear(am)
          }
          async tryRedirectSignIn(mm) {
            let xm = null;
            try {
              xm = await this._popupRedirectResolver._completeRedirectFn(this, mm, !0)
            } catch (Qm) {
              await this._setRedirectUser(null)
            }
            return xm
          }
          async reloadAndSetCurrentUserOrClear(mm) {
            try {
              await mx(mm)
            } catch (xm) {
              if ("auth/network-request-failed" !== (null === xm || void 0 === xm ? void 0 : xm.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(mm)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const mm = navigator;
              return mm.languages && mm.languages[0] || mm.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(mm) {
            const xm = mm ? (0, am.C)(mm) : null;
            return xm && Sm(xm.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(xm && xm._clone(this))
          }
          async _updateCurrentUser(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return mm && Sm(this.tenantId === mm.tenantId, this, "tenant-id-mismatch"), xm || await this.beforeStateQueue.runMiddleware(mm), this.queue((async () => {
              await this.directlySetCurrentUser(mm), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(mm) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(nx(mm))
            }))
          }
          async initializeRecaptchaConfig() {
            const mm = await Ax(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              xm = new ox(mm);
            if (null == this.tenantId ? this._agentRecaptchaConfig = xm : this._tenantRecaptchaConfigs[this.tenantId] = xm, xm.emailPasswordEnabled) {
              new rx(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(mm) {
            this._errorFactory = new am.d("auth", "Firebase", mm())
          }
          onAuthStateChanged(mm, xm, Qm) {
            return this.registerStateListener(this.authStateSubscription, mm, xm, Qm)
          }
          beforeAuthStateChanged(mm, xm) {
            return this.beforeStateQueue.pushCallback(mm, xm)
          }
          onIdTokenChanged(mm, xm, Qm) {
            return this.registerStateListener(this.idTokenSubscription, mm, xm, Qm)
          }
          toJSON() {
            var mm;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (mm = this._currentUser) || void 0 === mm ? void 0 : mm.toJSON()
            }
          }
          async _setRedirectUser(mm, xm) {
            const Qm = await this.getOrInitRedirectPersistenceManager(xm);
            return null === mm ? Qm.removeCurrentUser() : Qm.setCurrentUser(mm)
          }
          async getOrInitRedirectPersistenceManager(mm) {
            if (!this.redirectPersistenceManager) {
              const xm = mm && nx(mm) || this._popupRedirectResolver;
              Sm(xm, this, "argument-error"), this.redirectPersistenceManager = await cx.create(this, [nx(xm._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(mm) {
            var xm, Qm;
            return this._isInitialized && await this.queue((async () => {})), (null === (xm = this._currentUser) || void 0 === xm ? void 0 : xm._redirectEventId) === mm ? this._currentUser : (null === (Qm = this.redirectUser) || void 0 === Qm ? void 0 : Qm._redirectEventId) === mm ? this.redirectUser : null
          }
          async _persistUserIfCurrent(mm) {
            if (mm === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(mm)))
          }
          _notifyListenersIfCurrent(mm) {
            mm === this.currentUser && this.notifyAuthListeners()
          }
          _key() {
            return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
          }
          _startProactiveRefresh() {
            this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
          }
          _stopProactiveRefresh() {
            this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
          }
          get _currentUser() {
            return this.currentUser
          }
          notifyAuthListeners() {
            var mm, xm;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Qm = null !== (xm = null === (mm = this.currentUser) || void 0 === mm ? void 0 : mm.uid) && void 0 !== xm ? xm : null;
            this.lastNotifiedUid !== Qm && (this.lastNotifiedUid = Qm, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(mm, xm, Qm, am) {
            if (this._deleted) return () => {};
            const Xm = "function" === typeof xm ? xm : xm.next.bind(xm),
              Om = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Sm(Om, this, "internal-error"), Om.then((() => Xm(this.currentUser))), "function" === typeof xm ? mm.addObserver(xm, Qm, am) : mm.addObserver(xm)
          }
          async directlySetCurrentUser(mm) {
            this.currentUser && this.currentUser !== mm && this._currentUser._stopProactiveRefresh(), mm && this.isProactiveRefreshEnabled && mm._startProactiveRefresh(), this.currentUser = mm, mm ? await this.assertedPersistence.setCurrentUser(mm) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(mm) {
            return this.operations = this.operations.then(mm, mm), this.operations
          }
          get assertedPersistence() {
            return Sm(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(mm) {
            mm && !this.frameworks.includes(mm) && (this.frameworks.push(mm), this.frameworks.sort(), this.clientVersion = Jx(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var mm;
            const xm = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (xm["X-Firebase-gmpid"] = this.app.options.appId);
            const Qm = await (null === (mm = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === mm ? void 0 : mm.getHeartbeatsHeader());
            Qm && (xm["X-Firebase-Client"] = Qm);
            const am = await this._getAppCheckToken();
            return am && (xm["X-Firebase-AppCheck"] = am), xm
          }
          async _getAppCheckToken() {
            var mm;
            const xm = await (null === (mm = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === mm ? void 0 : mm.getToken());
            return (null === xm || void 0 === xm ? void 0 : xm.error) && function(mm) {
              if (Pm.logLevel <= nm.c.WARN) {
                for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
                Pm.warn(`Auth (${Xm.c}): ${mm}`, ...Qm)
              }
            }(`Error while retrieving App Check token: ${xm.error}`), null === xm || void 0 === xm ? void 0 : xm.token
          }
        }

        function fx(mm) {
          return (0, am.C)(mm)
        }
        class hx {
          constructor(mm) {
            this.auth = mm, this.observer = null, this.addObserver = (0, am.s)((mm => this.observer = mm))
          }
          get next() {
            return Sm(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Ux(mm, xm) {
          const Qm = (0, Xm.u)(mm, "auth");
          if (Qm.isInitialized()) {
            const mm = Qm.getImmediate(),
              Xm = Qm.getOptions();
            if ((0, am.u)(Xm, null !== xm && void 0 !== xm ? xm : {})) return mm;
            Jm(mm, "already-initialized")
          }
          return Qm.initialize({
            options: xm
          })
        }

        function Nx(mm, xm, Qm) {
          const am = fx(mm);
          Sm(am._canInitEmulator, am, "emulator-config-failed"), Sm(/^https?:\/\//.test(xm), am, "invalid-emulator-scheme");
          const Xm = !!(null === Qm || void 0 === Qm ? void 0 : Qm.disableWarnings),
            Om = wx(xm),
            {
              host: nm,
              port: gm
            } = function(mm) {
              const xm = wx(mm),
                Qm = /(\/\/)?([^?#/]+)/.exec(mm.substr(xm.length));
              if (!Qm) return {
                host: "",
                port: null
              };
              const am = Qm[2].split("@").pop() || "",
                Xm = /^(\[[^\]]+\])(:|$)/.exec(am);
              if (Xm) {
                const mm = Xm[1];
                return {
                  host: mm,
                  port: Ix(am.substr(mm.length + 1))
                }
              } {
                const [mm, xm] = am.split(":");
                return {
                  host: mm,
                  port: Ix(xm)
                }
              }
            }(xm),
            Ym = null === gm ? "" : `:${gm}`;
          am.config.emulator = {
            url: `${Om}//${nm}${Ym}/`
          }, am.settings.appVerificationDisabledForTesting = !0, am.emulatorConfig = Object.freeze({
            host: nm,
            port: gm,
            protocol: Om.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Xm
            })
          }), Xm || function() {
            function mm() {
              const mm = document.createElement("p"),
                xm = mm.style;
              mm.innerText = "Running in emulator mode. Do not use with production credentials.", xm.position = "fixed", xm.width = "100%", xm.backgroundColor = "#ffffff", xm.border = ".1em solid #000000", xm.color = "#b50000", xm.bottom = "0px", xm.left = "0px", xm.margin = "0px", xm.zIndex = "10000", xm.textAlign = "center", mm.classList.add("firebase-emulator-warning"), document.body.appendChild(mm)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", mm) : mm())
          }()
        }

        function wx(mm) {
          const xm = mm.indexOf(":");
          return xm < 0 ? "" : mm.substr(0, xm + 1)
        }

        function Ix(mm) {
          if (!mm) return null;
          const xm = Number(mm);
          return isNaN(xm) ? null : xm
        }
        class Ex {
          constructor(mm, xm) {
            this.providerId = mm, this.signInMethod = xm
          }
          toJSON() {
            return Tm("not implemented")
          }
          _getIdTokenResponse(mm) {
            return Tm("not implemented")
          }
          _linkToIdToken(mm, xm) {
            return Tm("not implemented")
          }
          _getReauthenticationResolver(mm) {
            return Tm("not implemented")
          }
        }
        async function Bx(mm, xm) {
          return Em(mm, "POST", "/v1/accounts:resetPassword", Im(mm, xm))
        }
        async function px(mm, xm) {
          return Em(mm, "POST", "/v1/accounts:update", xm)
        }
        async function lx(mm, xm) {
          return pm(mm, "POST", "/v1/accounts:signInWithPassword", Im(mm, xm))
        }
        async function Mx(mm, xm) {
          return Em(mm, "POST", "/v1/accounts:sendOobCode", Im(mm, xm))
        }
        async function ix(mm, xm) {
          return Mx(mm, xm)
        }
        async function Wx(mm, xm) {
          return Mx(mm, xm)
        }
        class jx extends Ex {
          constructor(mm, xm, Qm) {
            let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Qm), this._email = mm, this._password = xm, this._tenantId = am
          }
          static _fromEmailAndPassword(mm, xm) {
            return new jx(mm, xm, "password")
          }
          static _fromEmailAndCode(mm, xm) {
            return new jx(mm, xm, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(mm) {
            const xm = "string" === typeof mm ? JSON.parse(mm) : mm;
            if ((null === xm || void 0 === xm ? void 0 : xm.email) && (null === xm || void 0 === xm ? void 0 : xm.password)) {
              if ("password" === xm.signInMethod) return this._fromEmailAndPassword(xm.email, xm.password);
              if ("emailLink" === xm.signInMethod) return this._fromEmailAndCode(xm.email, xm.password, xm.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(mm) {
            var xm;
            switch (this.signInMethod) {
              case "password":
                const Qm = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (xm = mm._getRecaptchaConfig()) || void 0 === xm ? void 0 : xm.emailPasswordEnabled) {
                  const xm = await dx(mm, Qm, "signInWithPassword");
                  return lx(mm, xm)
                }
                return lx(mm, Qm).catch((async xm => {
                  if ("auth/missing-recaptcha-token" === xm.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const xm = await dx(mm, Qm, "signInWithPassword");
                    return lx(mm, xm)
                  }
                  return Promise.reject(xm)
                }));
              case "emailLink":
                return async function(mm, xm) {
                  return pm(mm, "POST", "/v1/accounts:signInWithEmailLink", Im(mm, xm))
                }(mm, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Jm(mm, "internal-error")
            }
          }
          async _linkToIdToken(mm, xm) {
            switch (this.signInMethod) {
              case "password":
                return px(mm, {
                  idToken: xm,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(mm, xm) {
                  return pm(mm, "POST", "/v1/accounts:signInWithEmailLink", Im(mm, xm))
                }(mm, {
                  idToken: xm,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Jm(mm, "internal-error")
            }
          }
          _getReauthenticationResolver(mm) {
            return this._getIdTokenResponse(mm)
          }
        }
        async function qx(mm, xm) {
          return pm(mm, "POST", "/v1/accounts:signInWithIdp", Im(mm, xm))
        }
        class zx extends Ex {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(mm) {
            const xm = new zx(mm.providerId, mm.signInMethod);
            return mm.idToken || mm.accessToken ? (mm.idToken && (xm.idToken = mm.idToken), mm.accessToken && (xm.accessToken = mm.accessToken), mm.nonce && !mm.pendingToken && (xm.nonce = mm.nonce), mm.pendingToken && (xm.pendingToken = mm.pendingToken)) : mm.oauthToken && mm.oauthTokenSecret ? (xm.accessToken = mm.oauthToken, xm.secret = mm.oauthTokenSecret) : Jm("argument-error"), xm
          }
          toJSON() {
            return {
              idToken: this.idToken,
              accessToken: this.accessToken,
              secret: this.secret,
              nonce: this.nonce,
              pendingToken: this.pendingToken,
              providerId: this.providerId,
              signInMethod: this.signInMethod
            }
          }
          static fromJSON(mm) {
            const xm = "string" === typeof mm ? JSON.parse(mm) : mm,
              {
                providerId: Qm,
                signInMethod: am
              } = xm,
              Xm = Om(xm, ["providerId", "signInMethod"]);
            if (!Qm || !am) return null;
            const nm = new zx(Qm, am);
            return nm.idToken = Xm.idToken || void 0, nm.accessToken = Xm.accessToken || void 0, nm.secret = Xm.secret, nm.nonce = Xm.nonce, nm.pendingToken = Xm.pendingToken || null, nm
          }
          _getIdTokenResponse(mm) {
            return qx(mm, this.buildRequest())
          }
          _linkToIdToken(mm, xm) {
            const Qm = this.buildRequest();
            return Qm.idToken = xm, qx(mm, Qm)
          }
          _getReauthenticationResolver(mm) {
            const xm = this.buildRequest();
            return xm.autoCreate = !1, qx(mm, xm)
          }
          buildRequest() {
            const mm = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) mm.pendingToken = this.pendingToken;
            else {
              const xm = {};
              this.idToken && (xm.id_token = this.idToken), this.accessToken && (xm.access_token = this.accessToken), this.secret && (xm.oauth_token_secret = this.secret), xm.providerId = this.providerId, this.nonce && !this.pendingToken && (xm.nonce = this.nonce), mm.postBody = (0, am.Z)(xm)
            }
            return mm
          }
        }
        const Lx = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Cx extends Ex {
          constructor(mm) {
            super("phone", "phone"), this.params = mm
          }
          static _fromVerification(mm, xm) {
            return new Cx({
              verificationId: mm,
              verificationCode: xm
            })
          }
          static _fromTokenResponse(mm, xm) {
            return new Cx({
              phoneNumber: mm,
              temporaryProof: xm
            })
          }
          _getIdTokenResponse(mm) {
            return async function(mm, xm) {
              return pm(mm, "POST", "/v1/accounts:signInWithPhoneNumber", Im(mm, xm))
            }(mm, this._makeVerificationRequest())
          }
          _linkToIdToken(mm, xm) {
            return async function(mm, xm) {
              const Qm = await pm(mm, "POST", "/v1/accounts:signInWithPhoneNumber", Im(mm, xm));
              if (Qm.temporaryProof) throw im(mm, "account-exists-with-different-credential", Qm);
              return Qm
            }(mm, Object.assign({
              idToken: xm
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(mm) {
            return async function(mm, xm) {
              return pm(mm, "POST", "/v1/accounts:signInWithPhoneNumber", Im(mm, Object.assign(Object.assign({}, xm), {
                operation: "REAUTH"
              })), Lx)
            }(mm, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: mm,
              phoneNumber: xm,
              verificationId: Qm,
              verificationCode: am
            } = this.params;
            return mm && xm ? {
              temporaryProof: mm,
              phoneNumber: xm
            } : {
              sessionInfo: Qm,
              code: am
            }
          }
          toJSON() {
            const mm = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (mm.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (mm.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (mm.verificationCode = this.params.verificationCode), this.params.verificationId && (mm.verificationId = this.params.verificationId), mm
          }
          static fromJSON(mm) {
            "string" === typeof mm && (mm = JSON.parse(mm));
            const {
              verificationId: xm,
              verificationCode: Qm,
              phoneNumber: am,
              temporaryProof: Xm
            } = mm;
            return Qm || xm || am || Xm ? new Cx({
              verificationId: xm,
              verificationCode: Qm,
              phoneNumber: am,
              temporaryProof: Xm
            }) : null
          }
        }
        class Rx {
          constructor(mm) {
            var xm, Qm, Xm, Om, nm, gm;
            const Ym = (0, am.W)((0, am.v)(mm)),
              cm = null !== (xm = Ym.apiKey) && void 0 !== xm ? xm : null,
              Km = null !== (Qm = Ym.oobCode) && void 0 !== Qm ? Qm : null,
              ym = function(mm) {
                switch (mm) {
                  case "recoverEmail":
                    return "RECOVER_EMAIL";
                  case "resetPassword":
                    return "PASSWORD_RESET";
                  case "signIn":
                    return "EMAIL_SIGNIN";
                  case "verifyEmail":
                    return "VERIFY_EMAIL";
                  case "verifyAndChangeEmail":
                    return "VERIFY_AND_CHANGE_EMAIL";
                  case "revertSecondFactorAddition":
                    return "REVERT_SECOND_FACTOR_ADDITION";
                  default:
                    return null
                }
              }(null !== (Xm = Ym.mode) && void 0 !== Xm ? Xm : null);
            Sm(cm && Km && ym, "argument-error"), this.apiKey = cm, this.operation = ym, this.code = Km, this.continueUrl = null !== (Om = Ym.continueUrl) && void 0 !== Om ? Om : null, this.languageCode = null !== (nm = Ym.languageCode) && void 0 !== nm ? nm : null, this.tenantId = null !== (gm = Ym.tenantId) && void 0 !== gm ? gm : null
          }
          static parseLink(mm) {
            const xm = function(mm) {
              const xm = (0, am.W)((0, am.v)(mm)).link,
                Qm = xm ? (0, am.W)((0, am.v)(xm)).deep_link_id : null,
                Xm = (0, am.W)((0, am.v)(mm)).deep_link_id;
              return (Xm ? (0, am.W)((0, am.v)(Xm)).link : null) || Xm || Qm || xm || mm
            }(mm);
            try {
              return new Rx(xm)
            } catch (Qm) {
              return null
            }
          }
        }

        function Hx(mm) {
          return Rx.parseLink(mm)
        }
        class mQ {
          constructor() {
            this.providerId = mQ.PROVIDER_ID
          }
          static credential(mm, xm) {
            return jx._fromEmailAndPassword(mm, xm)
          }
          static credentialWithLink(mm, xm) {
            const Qm = Rx.parseLink(xm);
            return Sm(Qm, "argument-error"), jx._fromEmailAndCode(mm, Qm.code, Qm.tenantId)
          }
        }
        mQ.PROVIDER_ID = "password", mQ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", mQ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class xQ {
          constructor(mm) {
            this.providerId = mm, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(mm) {
            this.defaultLanguageCode = mm
          }
          setCustomParameters(mm) {
            return this.customParameters = mm, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class QQ extends xQ {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(mm) {
            return this.scopes.includes(mm) || this.scopes.push(mm), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class aQ extends QQ {
          static credentialFromJSON(mm) {
            const xm = "string" === typeof mm ? JSON.parse(mm) : mm;
            return Sm("providerId" in xm && "signInMethod" in xm, "argument-error"), zx._fromParams(xm)
          }
          credential(mm) {
            return this._credential(Object.assign(Object.assign({}, mm), {
              nonce: mm.rawNonce
            }))
          }
          _credential(mm) {
            return Sm(mm.idToken || mm.accessToken, "argument-error"), zx._fromParams(Object.assign(Object.assign({}, mm), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(mm) {
            return aQ.oauthCredentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return aQ.oauthCredentialFromTaggedObject(mm.customData || {})
          }
          static oauthCredentialFromTaggedObject(mm) {
            let {
              _tokenResponse: xm
            } = mm;
            if (!xm) return null;
            const {
              oauthIdToken: Qm,
              oauthAccessToken: am,
              oauthTokenSecret: Xm,
              pendingToken: Om,
              nonce: nm,
              providerId: gm
            } = xm;
            if (!am && !Xm && !Qm && !Om) return null;
            if (!gm) return null;
            try {
              return new aQ(gm)._credential({
                idToken: Qm,
                accessToken: am,
                nonce: nm,
                pendingToken: Om
              })
            } catch (Ym) {
              return null
            }
          }
        }
        class XQ extends QQ {
          constructor() {
            super("facebook.com")
          }
          static credential(mm) {
            return zx._fromParams({
              providerId: XQ.PROVIDER_ID,
              signInMethod: XQ.FACEBOOK_SIGN_IN_METHOD,
              accessToken: mm
            })
          }
          static credentialFromResult(mm) {
            return XQ.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return XQ.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: xm
            } = mm;
            if (!xm || !("oauthAccessToken" in xm)) return null;
            if (!xm.oauthAccessToken) return null;
            try {
              return XQ.credential(xm.oauthAccessToken)
            } catch (Qm) {
              return null
            }
          }
        }
        XQ.FACEBOOK_SIGN_IN_METHOD = "facebook.com", XQ.PROVIDER_ID = "facebook.com";
        class OQ extends QQ {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(mm, xm) {
            return zx._fromParams({
              providerId: OQ.PROVIDER_ID,
              signInMethod: OQ.GOOGLE_SIGN_IN_METHOD,
              idToken: mm,
              accessToken: xm
            })
          }
          static credentialFromResult(mm) {
            return OQ.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return OQ.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: xm
            } = mm;
            if (!xm) return null;
            const {
              oauthIdToken: Qm,
              oauthAccessToken: am
            } = xm;
            if (!Qm && !am) return null;
            try {
              return OQ.credential(Qm, am)
            } catch (Xm) {
              return null
            }
          }
        }
        OQ.GOOGLE_SIGN_IN_METHOD = "google.com", OQ.PROVIDER_ID = "google.com";
        class nQ extends QQ {
          constructor() {
            super("github.com")
          }
          static credential(mm) {
            return zx._fromParams({
              providerId: nQ.PROVIDER_ID,
              signInMethod: nQ.GITHUB_SIGN_IN_METHOD,
              accessToken: mm
            })
          }
          static credentialFromResult(mm) {
            return nQ.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return nQ.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: xm
            } = mm;
            if (!xm || !("oauthAccessToken" in xm)) return null;
            if (!xm.oauthAccessToken) return null;
            try {
              return nQ.credential(xm.oauthAccessToken)
            } catch (Qm) {
              return null
            }
          }
        }
        nQ.GITHUB_SIGN_IN_METHOD = "github.com", nQ.PROVIDER_ID = "github.com";
        class gQ extends Ex {
          constructor(mm, xm) {
            super(mm, mm), this.pendingToken = xm
          }
          _getIdTokenResponse(mm) {
            return qx(mm, this.buildRequest())
          }
          _linkToIdToken(mm, xm) {
            const Qm = this.buildRequest();
            return Qm.idToken = xm, qx(mm, Qm)
          }
          _getReauthenticationResolver(mm) {
            const xm = this.buildRequest();
            return xm.autoCreate = !1, qx(mm, xm)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(mm) {
            const xm = "string" === typeof mm ? JSON.parse(mm) : mm,
              {
                providerId: Qm,
                signInMethod: am,
                pendingToken: Xm
              } = xm;
            return Qm && am && Xm && Qm === am ? new gQ(Qm, Xm) : null
          }
          static _create(mm, xm) {
            return new gQ(mm, xm)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class YQ extends xQ {
          constructor(mm) {
            Sm(mm.startsWith("saml."), "argument-error"), super(mm)
          }
          static credentialFromResult(mm) {
            return YQ.samlCredentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return YQ.samlCredentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromJSON(mm) {
            const xm = gQ.fromJSON(mm);
            return Sm(xm, "argument-error"), xm
          }
          static samlCredentialFromTaggedObject(mm) {
            let {
              _tokenResponse: xm
            } = mm;
            if (!xm) return null;
            const {
              pendingToken: Qm,
              providerId: am
            } = xm;
            if (!Qm || !am) return null;
            try {
              return gQ._create(am, Qm)
            } catch (Xm) {
              return null
            }
          }
        }
        class vQ extends QQ {
          constructor() {
            super("twitter.com")
          }
          static credential(mm, xm) {
            return zx._fromParams({
              providerId: vQ.PROVIDER_ID,
              signInMethod: vQ.TWITTER_SIGN_IN_METHOD,
              oauthToken: mm,
              oauthTokenSecret: xm
            })
          }
          static credentialFromResult(mm) {
            return vQ.credentialFromTaggedObject(mm)
          }
          static credentialFromError(mm) {
            return vQ.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: xm
            } = mm;
            if (!xm) return null;
            const {
              oauthAccessToken: Qm,
              oauthTokenSecret: am
            } = xm;
            if (!Qm || !am) return null;
            try {
              return vQ.credential(Qm, am)
            } catch (Xm) {
              return null
            }
          }
        }
        async function cQ(mm, xm) {
          return pm(mm, "POST", "/v1/accounts:signUp", Im(mm, xm))
        }
        vQ.TWITTER_SIGN_IN_METHOD = "twitter.com", vQ.PROVIDER_ID = "twitter.com";
        class KQ {
          constructor(mm) {
            this.user = mm.user, this.providerId = mm.providerId, this._tokenResponse = mm._tokenResponse, this.operationType = mm.operationType
          }
          static async _fromIdTokenResponse(mm, xm, Qm) {
            let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Xm = await Xx._fromIdTokenResponse(mm, Qm, am),
              Om = yQ(Qm);
            return new KQ({
              user: Xm,
              providerId: Om,
              _tokenResponse: Qm,
              operationType: xm
            })
          }
          static async _forOperation(mm, xm, Qm) {
            await mm._updateTokensIfNecessary(Qm, !0);
            const am = yQ(Qm);
            return new KQ({
              user: mm,
              providerId: am,
              _tokenResponse: Qm,
              operationType: xm
            })
          }
        }

        function yQ(mm) {
          return mm.providerId ? mm.providerId : "phoneNumber" in mm ? "phone" : null
        }
        async function eQ(mm) {
          var xm;
          const Qm = fx(mm);
          if (await Qm._initializationPromise, null === (xm = Qm.currentUser) || void 0 === xm ? void 0 : xm.isAnonymous) return new KQ({
            user: Qm.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const am = await cQ(Qm, {
              returnSecureToken: !0
            }),
            Xm = await KQ._fromIdTokenResponse(Qm, "signIn", am, !0);
          return await Qm._updateCurrentUser(Xm.user), Xm
        }
        class FQ extends am.f {
          constructor(mm, xm, Qm, am) {
            var Xm;
            super(xm.code, xm.message), this.operationType = Qm, this.user = am, Object.setPrototypeOf(this, FQ.prototype), this.customData = {
              appName: mm.name,
              tenantId: null !== (Xm = mm.tenantId) && void 0 !== Xm ? Xm : void 0,
              _serverResponse: xm.customData._serverResponse,
              operationType: Qm
            }
          }
          static _fromErrorAndOperation(mm, xm, Qm, am) {
            return new FQ(mm, xm, Qm, am)
          }
        }

        function bQ(mm, xm, Qm, am) {
          return ("reauthenticate" === xm ? Qm._getReauthenticationResolver(mm) : Qm._getIdTokenResponse(mm)).catch((Qm => {
            if ("auth/multi-factor-auth-required" === Qm.code) throw FQ._fromErrorAndOperation(mm, Qm, xm, am);
            throw Qm
          }))
        }

        function VQ(mm) {
          return new Set(mm.map((mm => {
            let {
              providerId: xm
            } = mm;
            return xm
          })).filter((mm => !!mm)))
        }
        async function DQ(mm, xm) {
          const Qm = (0, am.C)(mm);
          await PQ(!0, Qm, xm);
          const {
            providerUserInfo: Xm
          } = await async function(mm, xm) {
            return Em(mm, "POST", "/v1/accounts:update", xm)
          }(Qm.auth, {
            idToken: await Qm.getIdToken(),
            deleteProvider: [xm]
          }), Om = VQ(Xm || []);
          return Qm.providerData = Qm.providerData.filter((mm => Om.has(mm.providerId))), Om.has("phone") || (Qm.phoneNumber = null), await Qm.auth._persistUserIfCurrent(Qm), Qm
        }
        async function uQ(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const am = await Cm(mm, xm._linkToIdToken(mm.auth, await mm.getIdToken()), Qm);
          return KQ._forOperation(mm, "link", am)
        }
        async function PQ(mm, xm, Qm) {
          await mx(xm);
          const am = !1 === mm ? "provider-already-linked" : "no-such-provider";
          Sm(VQ(xm.providerData).has(Qm) === mm, xm.auth, am)
        }
        async function tQ(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: am
          } = mm, Xm = "reauthenticate";
          try {
            const Om = await Cm(mm, bQ(am, Xm, xm, mm), Qm);
            Sm(Om.idToken, am, "internal-error");
            const nm = Lm(Om.idToken);
            Sm(nm, am, "internal-error");
            const {
              sub: gm
            } = nm;
            return Sm(mm.uid === gm, am, "user-mismatch"), KQ._forOperation(mm, Xm, Om)
          } catch (Om) {
            throw "auth/user-not-found" === (null === Om || void 0 === Om ? void 0 : Om.code) && Jm(am, "user-mismatch"), Om
          }
        }
        async function JQ(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const am = "signIn",
            Xm = await bQ(mm, am, xm),
            Om = await KQ._fromIdTokenResponse(mm, am, Xm);
          return Qm || await mm._updateCurrentUser(Om.user), Om
        }
        async function AQ(mm, xm) {
          return JQ(fx(mm), xm)
        }
        async function ZQ(mm, xm) {
          const Qm = (0, am.C)(mm);
          return await PQ(!1, Qm, xm.providerId), uQ(Qm, xm)
        }
        async function kQ(mm, xm) {
          return tQ((0, am.C)(mm), xm)
        }
        async function oQ(mm, xm) {
          const Qm = fx(mm),
            am = await async function(mm, xm) {
              return pm(mm, "POST", "/v1/accounts:signInWithCustomToken", Im(mm, xm))
            }(Qm, {
              token: xm,
              returnSecureToken: !0
            }), Xm = await KQ._fromIdTokenResponse(Qm, "signIn", am);
          return await Qm._updateCurrentUser(Xm.user), Xm
        }
        class SQ {
          constructor(mm, xm) {
            this.factorId = mm, this.uid = xm.mfaEnrollmentId, this.enrollmentTime = new Date(xm.enrolledAt).toUTCString(), this.displayName = xm.displayName
          }
          static _fromServerResponse(mm, xm) {
            return "phoneInfo" in xm ? TQ._fromServerResponse(mm, xm) : "totpInfo" in xm ? rQ._fromServerResponse(mm, xm) : Jm(mm, "internal-error")
          }
        }
        class TQ extends SQ {
          constructor(mm) {
            super("phone", mm), this.phoneNumber = mm.phoneInfo
          }
          static _fromServerResponse(mm, xm) {
            return new TQ(xm)
          }
        }
        class rQ extends SQ {
          constructor(mm) {
            super("totp", mm)
          }
          static _fromServerResponse(mm, xm) {
            return new rQ(xm)
          }
        }

        function dQ(mm, xm, Qm) {
          var am;
          Sm((null === (am = Qm.url) || void 0 === am ? void 0 : am.length) > 0, mm, "invalid-continue-uri"), Sm("undefined" === typeof Qm.dynamicLinkDomain || Qm.dynamicLinkDomain.length > 0, mm, "invalid-dynamic-link-domain"), xm.continueUrl = Qm.url, xm.dynamicLinkDomain = Qm.dynamicLinkDomain, xm.canHandleCodeInApp = Qm.handleCodeInApp, Qm.iOS && (Sm(Qm.iOS.bundleId.length > 0, mm, "missing-ios-bundle-id"), xm.iOSBundleId = Qm.iOS.bundleId), Qm.android && (Sm(Qm.android.packageName.length > 0, mm, "missing-android-pkg-name"), xm.androidInstallApp = Qm.android.installApp, xm.androidMinimumVersionCode = Qm.android.minimumVersion, xm.androidPackageName = Qm.android.packageName)
        }
        async function sQ(mm, xm, Qm) {
          var am;
          const Xm = fx(mm),
            Om = {
              requestType: "PASSWORD_RESET",
              email: xm,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (am = Xm._getRecaptchaConfig()) || void 0 === am ? void 0 : am.emailPasswordEnabled) {
            const mm = await dx(Xm, Om, "getOobCode", !0);
            Qm && dQ(Xm, mm, Qm), await ix(Xm, mm)
          } else Qm && dQ(Xm, Om, Qm), await ix(Xm, Om).catch((async mm => {
            if ("auth/missing-recaptcha-token" !== mm.code) return Promise.reject(mm);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const mm = await dx(Xm, Om, "getOobCode", !0);
              Qm && dQ(Xm, mm, Qm), await ix(Xm, mm)
            }
          }))
        }
        async function GQ(mm, xm, Qm) {
          await Bx((0, am.C)(mm), {
            oobCode: xm,
            newPassword: Qm
          })
        }
        async function fQ(mm, xm) {
          await async function(mm, xm) {
            return Em(mm, "POST", "/v1/accounts:update", Im(mm, xm))
          }((0, am.C)(mm), {
            oobCode: xm
          })
        }
        async function hQ(mm, xm) {
          const Qm = (0, am.C)(mm),
            Xm = await Bx(Qm, {
              oobCode: xm
            }),
            Om = Xm.requestType;
          switch (Sm(Om, Qm, "internal-error"), Om) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Sm(Xm.newEmail, Qm, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Sm(Xm.mfaInfo, Qm, "internal-error");
            default:
              Sm(Xm.email, Qm, "internal-error")
          }
          let nm = null;
          return Xm.mfaInfo && (nm = SQ._fromServerResponse(fx(Qm), Xm.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Xm.requestType ? Xm.newEmail : Xm.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Xm.requestType ? Xm.email : Xm.newEmail) || null,
              multiFactorInfo: nm
            },
            operation: Om
          }
        }
        async function UQ(mm, xm) {
          const {
            data: Qm
          } = await hQ((0, am.C)(mm), xm);
          return Qm.email
        }
        async function NQ(mm, xm, Qm) {
          var am;
          const Xm = fx(mm),
            Om = {
              returnSecureToken: !0,
              email: xm,
              password: Qm,
              clientType: "CLIENT_TYPE_WEB"
            };
          let nm;
          if (null === (am = Xm._getRecaptchaConfig()) || void 0 === am ? void 0 : am.emailPasswordEnabled) {
            const mm = await dx(Xm, Om, "signUpPassword");
            nm = cQ(Xm, mm)
          } else nm = cQ(Xm, Om).catch((async mm => {
            if ("auth/missing-recaptcha-token" === mm.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const mm = await dx(Xm, Om, "signUpPassword");
              return cQ(Xm, mm)
            }
            return Promise.reject(mm)
          }));
          const gm = await nm.catch((mm => Promise.reject(mm))),
            Ym = await KQ._fromIdTokenResponse(Xm, "signIn", gm);
          return await Xm._updateCurrentUser(Ym.user), Ym
        }

        function wQ(mm, xm, Qm) {
          return AQ((0, am.C)(mm), mQ.credential(xm, Qm))
        }
        async function IQ(mm, xm, Qm) {
          var am;
          const Xm = fx(mm),
            Om = {
              requestType: "EMAIL_SIGNIN",
              email: xm,
              clientType: "CLIENT_TYPE_WEB"
            };

          function nm(mm, xm) {
            Sm(xm.handleCodeInApp, Xm, "argument-error"), xm && dQ(Xm, mm, xm)
          }
          if (null === (am = Xm._getRecaptchaConfig()) || void 0 === am ? void 0 : am.emailPasswordEnabled) {
            const mm = await dx(Xm, Om, "getOobCode", !0);
            nm(mm, Qm), await Wx(Xm, mm)
          } else nm(Om, Qm), await Wx(Xm, Om).catch((async mm => {
            if ("auth/missing-recaptcha-token" !== mm.code) return Promise.reject(mm);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const mm = await dx(Xm, Om, "getOobCode", !0);
              nm(mm, Qm), await Wx(Xm, mm)
            }
          }))
        }

        function EQ(mm, xm) {
          const Qm = Rx.parseLink(xm);
          return "EMAIL_SIGNIN" === (null === Qm || void 0 === Qm ? void 0 : Qm.operation)
        }
        async function BQ(mm, xm, Qm) {
          const Xm = (0, am.C)(mm),
            Om = mQ.credentialWithLink(xm, Qm || dm());
          return Sm(Om._tenantId === (Xm.tenantId || null), Xm, "tenant-id-mismatch"), AQ(Xm, Om)
        }
        async function pQ(mm, xm) {
          const Qm = {
              identifier: xm,
              continueUri: sm() ? dm() : "http://localhost"
            },
            {
              signinMethods: Xm
            } = await async function(mm, xm) {
              return Em(mm, "POST", "/v1/accounts:createAuthUri", Im(mm, xm))
            }((0, am.C)(mm), Qm);
          return Xm || []
        }
        async function lQ(mm, xm) {
          const Qm = (0, am.C)(mm),
            Xm = {
              requestType: "VERIFY_EMAIL",
              idToken: await mm.getIdToken()
            };
          xm && dQ(Qm.auth, Xm, xm);
          const {
            email: Om
          } = await async function(mm, xm) {
            return Mx(mm, xm)
          }(Qm.auth, Xm);
          Om !== mm.email && await mm.reload()
        }
        async function MQ(mm, xm, Qm) {
          const Xm = (0, am.C)(mm),
            Om = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await mm.getIdToken(),
              newEmail: xm
            };
          Qm && dQ(Xm.auth, Om, Qm);
          const {
            email: nm
          } = await async function(mm, xm) {
            return Mx(mm, xm)
          }(Xm.auth, Om);
          nm !== mm.email && await mm.reload()
        }
        async function iQ(mm, xm) {
          let {
            displayName: Qm,
            photoURL: Xm
          } = xm;
          if (void 0 === Qm && void 0 === Xm) return;
          const Om = (0, am.C)(mm),
            nm = {
              idToken: await Om.getIdToken(),
              displayName: Qm,
              photoUrl: Xm,
              returnSecureToken: !0
            },
            gm = await Cm(Om, async function(mm, xm) {
              return Em(mm, "POST", "/v1/accounts:update", xm)
            }(Om.auth, nm));
          Om.displayName = gm.displayName || null, Om.photoURL = gm.photoUrl || null;
          const Ym = Om.providerData.find((mm => {
            let {
              providerId: xm
            } = mm;
            return "password" === xm
          }));
          Ym && (Ym.displayName = Om.displayName, Ym.photoURL = Om.photoURL), await Om._updateTokensIfNecessary(gm)
        }

        function WQ(mm, xm) {
          return qQ((0, am.C)(mm), xm, null)
        }

        function jQ(mm, xm) {
          return qQ((0, am.C)(mm), null, xm)
        }
        async function qQ(mm, xm, Qm) {
          const {
            auth: am
          } = mm, Xm = {
            idToken: await mm.getIdToken(),
            returnSecureToken: !0
          };
          xm && (Xm.email = xm), Qm && (Xm.password = Qm);
          const Om = await Cm(mm, px(am, Xm));
          await mm._updateTokensIfNecessary(Om, !0)
        }
        class zQ {
          constructor(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = mm, this.providerId = xm, this.profile = Qm
          }
        }
        class LQ extends zQ {
          constructor(mm, xm, Qm, am) {
            super(mm, xm, Qm), this.username = am
          }
        }
        class CQ extends zQ {
          constructor(mm, xm) {
            super(mm, "facebook.com", xm)
          }
        }
        class RQ extends LQ {
          constructor(mm, xm) {
            super(mm, "github.com", xm, "string" === typeof(null === xm || void 0 === xm ? void 0 : xm.login) ? null === xm || void 0 === xm ? void 0 : xm.login : null)
          }
        }
        class HQ extends zQ {
          constructor(mm, xm) {
            super(mm, "google.com", xm)
          }
        }
        class ma extends LQ {
          constructor(mm, xm, Qm) {
            super(mm, "twitter.com", xm, Qm)
          }
        }

        function xa(mm) {
          const {
            user: xm,
            _tokenResponse: Qm
          } = mm;
          return xm.isAnonymous && !Qm ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(mm) {
            var xm, Qm;
            if (!mm) return null;
            const {
              providerId: am
            } = mm, Xm = mm.rawUserInfo ? JSON.parse(mm.rawUserInfo) : {}, Om = mm.isNewUser || "identitytoolkit#SignupNewUserResponse" === mm.kind;
            if (!am && (null === mm || void 0 === mm ? void 0 : mm.idToken)) {
              const am = null === (Qm = null === (xm = Lm(mm.idToken)) || void 0 === xm ? void 0 : xm.firebase) || void 0 === Qm ? void 0 : Qm.sign_in_provider;
              if (am) return new zQ(Om, "anonymous" !== am && "custom" !== am ? am : null)
            }
            if (!am) return null;
            switch (am) {
              case "facebook.com":
                return new CQ(Om, Xm);
              case "github.com":
                return new RQ(Om, Xm);
              case "google.com":
                return new HQ(Om, Xm);
              case "twitter.com":
                return new ma(Om, Xm, mm.screenName || null);
              case "custom":
              case "anonymous":
                return new zQ(Om, null);
              default:
                return new zQ(Om, am, Xm)
            }
          }(Qm)
        }

        function Qa(mm, xm) {
          return (0, am.C)(mm).setPersistence(xm)
        }

        function aa(mm) {
          return fx(mm).initializeRecaptchaConfig()
        }

        function Xa(mm, xm, Qm, Xm) {
          return (0, am.C)(mm).onIdTokenChanged(xm, Qm, Xm)
        }

        function Oa(mm, xm, Qm) {
          return (0, am.C)(mm).beforeAuthStateChanged(xm, Qm)
        }

        function na(mm, xm, Qm, Xm) {
          return (0, am.C)(mm).onAuthStateChanged(xm, Qm, Xm)
        }

        function ga(mm) {
          (0, am.C)(mm).useDeviceLanguage()
        }

        function Ya(mm, xm) {
          return (0, am.C)(mm).updateCurrentUser(xm)
        }

        function va(mm) {
          return (0, am.C)(mm).signOut()
        }
        async function ca(mm) {
          return (0, am.C)(mm).delete()
        }
        class Ka {
          constructor(mm, xm, Qm) {
            this.type = mm, this.credential = xm, this.auth = Qm
          }
          static _fromIdtoken(mm, xm) {
            return new Ka("enroll", mm, xm)
          }
          static _fromMfaPendingCredential(mm) {
            return new Ka("signin", mm)
          }
          toJSON() {
            const mm = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [mm]: this.credential
              }
            }
          }
          static fromJSON(mm) {
            var xm, Qm;
            if (null === mm || void 0 === mm ? void 0 : mm.multiFactorSession) {
              if (null === (xm = mm.multiFactorSession) || void 0 === xm ? void 0 : xm.pendingCredential) return Ka._fromMfaPendingCredential(mm.multiFactorSession.pendingCredential);
              if (null === (Qm = mm.multiFactorSession) || void 0 === Qm ? void 0 : Qm.idToken) return Ka._fromIdtoken(mm.multiFactorSession.idToken)
            }
            return null
          }
        }
        class ya {
          constructor(mm, xm, Qm) {
            this.session = mm, this.hints = xm, this.signInResolver = Qm
          }
          static _fromError(mm, xm) {
            const Qm = fx(mm),
              am = xm.customData._serverResponse,
              Xm = (am.mfaInfo || []).map((mm => SQ._fromServerResponse(Qm, mm)));
            Sm(am.mfaPendingCredential, Qm, "internal-error");
            const Om = Ka._fromMfaPendingCredential(am.mfaPendingCredential);
            return new ya(Om, Xm, (async mm => {
              const Xm = await mm._process(Qm, Om);
              delete am.mfaInfo, delete am.mfaPendingCredential;
              const nm = Object.assign(Object.assign({}, am), {
                idToken: Xm.idToken,
                refreshToken: Xm.refreshToken
              });
              switch (xm.operationType) {
                case "signIn":
                  const mm = await KQ._fromIdTokenResponse(Qm, xm.operationType, nm);
                  return await Qm._updateCurrentUser(mm.user), mm;
                case "reauthenticate":
                  return Sm(xm.user, Qm, "internal-error"), KQ._forOperation(xm.user, xm.operationType, nm);
                default:
                  Jm(Qm, "internal-error")
              }
            }))
          }
          async resolveSignIn(mm) {
            const xm = mm;
            return this.signInResolver(xm)
          }
        }

        function ea(mm, xm) {
          var Qm;
          const Xm = (0, am.C)(mm),
            Om = xm;
          return Sm(xm.customData.operationType, Xm, "argument-error"), Sm(null === (Qm = Om.customData._serverResponse) || void 0 === Qm ? void 0 : Qm.mfaPendingCredential, Xm, "argument-error"), ya._fromError(Xm, Om)
        }
        class Fa {
          constructor(mm) {
            this.user = mm, this.enrolledFactors = [], mm._onReload((xm => {
              xm.mfaInfo && (this.enrolledFactors = xm.mfaInfo.map((xm => SQ._fromServerResponse(mm.auth, xm))))
            }))
          }
          static _fromUser(mm) {
            return new Fa(mm)
          }
          async getSession() {
            return Ka._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(mm, xm) {
            const Qm = mm,
              am = await this.getSession(),
              Xm = await Cm(this.user, Qm._process(this.user.auth, am, xm));
            return await this.user._updateTokensIfNecessary(Xm), this.user.reload()
          }
          async unenroll(mm) {
            const xm = "string" === typeof mm ? mm : mm.uid,
              Qm = await this.user.getIdToken();
            try {
              const mm = await Cm(this.user, (am = this.user.auth, Xm = {
                idToken: Qm,
                mfaEnrollmentId: xm
              }, Em(am, "POST", "/v2/accounts/mfaEnrollment:withdraw", Im(am, Xm))));
              this.enrolledFactors = this.enrolledFactors.filter((mm => {
                let {
                  uid: Qm
                } = mm;
                return Qm !== xm
              })), await this.user._updateTokensIfNecessary(mm), await this.user.reload()
            } catch (Om) {
              throw Om
            }
            var am, Xm
          }
        }
        const ba = new WeakMap;

        function Va(mm) {
          const xm = (0, am.C)(mm);
          return ba.has(xm) || ba.set(xm, Fa._fromUser(xm)), ba.get(xm)
        }
        const Da = "__sak";
        class ua {
          constructor(mm, xm) {
            this.storageRetriever = mm, this.type = xm
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Da, "1"), this.storage.removeItem(Da), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (mm) {
              return Promise.resolve(!1)
            }
          }
          _set(mm, xm) {
            return this.storage.setItem(mm, JSON.stringify(xm)), Promise.resolve()
          }
          _get(mm) {
            const xm = this.storage.getItem(mm);
            return Promise.resolve(xm ? JSON.parse(xm) : null)
          }
          _remove(mm) {
            return this.storage.removeItem(mm), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Pa extends ua {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (mm, xm) => this.onStorageEvent(mm, xm), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const mm = (0, am.G)();
              return ex(mm) || Px(mm)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (mm) {
                return !1
              }
            }(), this.fallbackToPolling = tx(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(mm) {
            for (const xm of Object.keys(this.listeners)) {
              const Qm = this.storage.getItem(xm),
                am = this.localCache[xm];
              Qm !== am && mm(xm, am, Qm)
            }
          }
          onStorageEvent(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!mm.key) return void this.forAllChangedKeys(((mm, xm, Qm) => {
              this.notifyListeners(mm, Qm)
            }));
            const Qm = mm.key;
            if (xm ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const am = this.storage.getItem(Qm);
              if (mm.newValue !== am) null !== mm.newValue ? this.storage.setItem(Qm, mm.newValue) : this.storage.removeItem(Qm);
              else if (this.localCache[Qm] === mm.newValue && !xm) return
            }
            const Xm = () => {
                const mm = this.storage.getItem(Qm);
                (xm || this.localCache[Qm] !== mm) && this.notifyListeners(Qm, mm)
              },
              Om = this.storage.getItem(Qm);
            (0, am.N)() && 10 === document.documentMode && Om !== mm.newValue && mm.newValue !== mm.oldValue ? setTimeout(Xm, 10) : Xm()
          }
          notifyListeners(mm, xm) {
            this.localCache[mm] = xm;
            const Qm = this.listeners[mm];
            if (Qm)
              for (const am of Array.from(Qm)) am(xm ? JSON.parse(xm) : xm)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((mm, xm, Qm) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: mm,
                  oldValue: xm,
                  newValue: Qm
                }), !0)
              }))
            }), 1e3)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          attachListener() {
            window.addEventListener("storage", this.boundEventHandler)
          }
          detachListener() {
            window.removeEventListener("storage", this.boundEventHandler)
          }
          _addListener(mm, xm) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[mm] || (this.listeners[mm] = new Set, this.localCache[mm] = this.storage.getItem(mm)), this.listeners[mm].add(xm)
          }
          _removeListener(mm, xm) {
            this.listeners[mm] && (this.listeners[mm].delete(xm), 0 === this.listeners[mm].size && delete this.listeners[mm]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(mm, xm) {
            await super._set(mm, xm), this.localCache[mm] = JSON.stringify(xm)
          }
          async _get(mm) {
            const xm = await super._get(mm);
            return this.localCache[mm] = JSON.stringify(xm), xm
          }
          async _remove(mm) {
            await super._remove(mm), delete this.localCache[mm]
          }
        }
        Pa.type = "LOCAL";
        const ta = Pa;
        class Ja extends ua {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(mm, xm) {}
          _removeListener(mm, xm) {}
        }
        Ja.type = "SESSION";
        const Aa = Ja;
        class Za {
          constructor(mm) {
            this.eventTarget = mm, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(mm) {
            const xm = this.receivers.find((xm => xm.isListeningto(mm)));
            if (xm) return xm;
            const Qm = new Za(mm);
            return this.receivers.push(Qm), Qm
          }
          isListeningto(mm) {
            return this.eventTarget === mm
          }
          async handleEvent(mm) {
            const xm = mm,
              {
                eventId: Qm,
                eventType: am,
                data: Xm
              } = xm.data,
              Om = this.handlersMap[am];
            if (!(null === Om || void 0 === Om ? void 0 : Om.size)) return;
            xm.ports[0].postMessage({
              status: "ack",
              eventId: Qm,
              eventType: am
            });
            const nm = Array.from(Om).map((async mm => mm(xm.origin, Xm))),
              gm = await
            function(mm) {
              return Promise.all(mm.map((async mm => {
                try {
                  return {
                    fulfilled: !0,
                    value: await mm
                  }
                } catch (xm) {
                  return {
                    fulfilled: !1,
                    reason: xm
                  }
                }
              })))
            }(nm);
            xm.ports[0].postMessage({
              status: "done",
              eventId: Qm,
              eventType: am,
              response: gm
            })
          }
          _subscribe(mm, xm) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[mm] || (this.handlersMap[mm] = new Set), this.handlersMap[mm].add(xm)
          }
          _unsubscribe(mm, xm) {
            this.handlersMap[mm] && xm && this.handlersMap[mm].delete(xm), xm && 0 !== this.handlersMap[mm].size || delete this.handlersMap[mm], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function ka() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Qm = "";
          for (let am = 0; am < xm; am++) Qm += Math.floor(10 * Math.random());
          return mm + Qm
        }
        Za.receivers = [];
        class oa {
          constructor(mm) {
            this.target = mm, this.handlers = new Set
          }
          removeMessageHandler(mm) {
            mm.messageChannel && (mm.messageChannel.port1.removeEventListener("message", mm.My), mm.messageChannel.port1.close()), this.handlers.delete(mm)
          }
          async _send(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const am = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!am) throw new Error("connection_unavailable");
            let Xm, Om;
            return new Promise(((nm, gm) => {
              const Ym = ka("", 20);
              am.port1.start();
              const cm = setTimeout((() => {
                gm(new Error("unsupported_event"))
              }), Qm);
              Om = {
                messageChannel: am,
                My(mm) {
                  const xm = mm;
                  if (xm.data.eventId === Ym) switch (xm.data.status) {
                    case "ack":
                      clearTimeout(cm), Xm = setTimeout((() => {
                        gm(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Xm), nm(xm.data.response);
                      break;
                    default:
                      clearTimeout(cm), clearTimeout(Xm), gm(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Om), am.port1.addEventListener("message", Om.My), this.target.postMessage({
                eventType: mm,
                eventId: Ym,
                data: xm
              }, [am.port2])
            })).finally((() => {
              Om && this.removeMessageHandler(Om)
            }))
          }
        }

        function Sa() {
          return window
        }

        function Ta() {
          return "undefined" !== typeof Sa().WorkerGlobalScope && "function" === typeof Sa().importScripts
        }
        const ra = "firebaseLocalStorageDb",
          da = "firebaseLocalStorage",
          sa = "fbase_key";
        class Ga {
          constructor(mm) {
            this.request = mm
          }
          toPromise() {
            return new Promise(((mm, xm) => {
              this.request.addEventListener("success", (() => {
                mm(this.request.result)
              })), this.request.addEventListener("error", (() => {
                xm(this.request.error)
              }))
            }))
          }
        }

        function fa(mm, xm) {
          return mm.transaction([da], xm ? "readwrite" : "readonly").objectStore(da)
        }

        function ha() {
          const mm = indexedDB.open(ra, 1);
          return new Promise(((xm, Qm) => {
            mm.addEventListener("error", (() => {
              Qm(mm.error)
            })), mm.addEventListener("upgradeneeded", (() => {
              const xm = mm.result;
              try {
                xm.createObjectStore(da, {
                  keyPath: sa
                })
              } catch (am) {
                Qm(am)
              }
            })), mm.addEventListener("success", (async () => {
              const Qm = mm.result;
              Qm.objectStoreNames.contains(da) ? xm(Qm) : (Qm.close(), await
                function() {
                  const mm = indexedDB.deleteDatabase(ra);
                  return new Ga(mm).toPromise()
                }(), xm(await ha()))
            }))
          }))
        }
        async function Ua(mm, xm, Qm) {
          const am = fa(mm, !0).put({
            [sa]: xm,
            value: Qm
          });
          return new Ga(am).toPromise()
        }

        function Na(mm, xm) {
          const Qm = fa(mm, !0).delete(xm);
          return new Ga(Qm).toPromise()
        }
        class wa {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await ha()), this.db
          }
          async _withRetries(mm) {
            let xm = 0;
            for (;;) try {
              const xm = await this._openDb();
              return await mm(xm)
            } catch (Qm) {
              if (xm++ > 3) throw Qm;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Ta() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Za._getInstance(Ta() ? self : null), this.receiver._subscribe("keyChanged", (async (mm, xm) => ({
              keyProcessed: (await this._poll()).includes(xm.key)
            }))), this.receiver._subscribe("ping", (async (mm, xm) => ["keyChanged"]))
          }
          async initializeSender() {
            var mm, xm;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (mm) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new oa(this.activeServiceWorker);
            const Qm = await this.sender._send("ping", {}, 800);
            Qm && (null === (mm = Qm[0]) || void 0 === mm ? void 0 : mm.fulfilled) && (null === (xm = Qm[0]) || void 0 === xm ? void 0 : xm.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(mm) {
            if (this.sender && this.activeServiceWorker && function() {
                var mm;
                return (null === (mm = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === mm ? void 0 : mm.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: mm
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (xm) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const mm = await ha();
              return await Ua(mm, Da, "1"), await Na(mm, Da), !0
            } catch (mm) {}
            return !1
          }
          async _withPendingWrite(mm) {
            this.pendingWrites++;
            try {
              await mm()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(mm, xm) {
            return this._withPendingWrite((async () => (await this._withRetries((Qm => Ua(Qm, mm, xm))), this.localCache[mm] = xm, this.notifyServiceWorker(mm))))
          }
          async _get(mm) {
            const xm = await this._withRetries((xm => async function(mm, xm) {
              const Qm = fa(mm, !1).get(xm),
                am = await new Ga(Qm).toPromise();
              return void 0 === am ? null : am.value
            }(xm, mm)));
            return this.localCache[mm] = xm, xm
          }
          async _remove(mm) {
            return this._withPendingWrite((async () => (await this._withRetries((xm => Na(xm, mm))), delete this.localCache[mm], this.notifyServiceWorker(mm))))
          }
          async _poll() {
            const mm = await this._withRetries((mm => {
              const xm = fa(mm, !1).getAll();
              return new Ga(xm).toPromise()
            }));
            if (!mm) return [];
            if (0 !== this.pendingWrites) return [];
            const xm = [],
              Qm = new Set;
            for (const {
                fbase_key: am,
                value: Xm
              }
              of mm) Qm.add(am), JSON.stringify(this.localCache[am]) !== JSON.stringify(Xm) && (this.notifyListeners(am, Xm), xm.push(am));
            for (const am of Object.keys(this.localCache)) this.localCache[am] && !Qm.has(am) && (this.notifyListeners(am, null), xm.push(am));
            return xm
          }
          notifyListeners(mm, xm) {
            this.localCache[mm] = xm;
            const Qm = this.listeners[mm];
            if (Qm)
              for (const am of Array.from(Qm)) am(xm)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(mm, xm) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[mm] || (this.listeners[mm] = new Set, this._get(mm)), this.listeners[mm].add(xm)
          }
          _removeListener(mm, xm) {
            this.listeners[mm] && (this.listeners[mm].delete(xm), 0 === this.listeners[mm].size && delete this.listeners[mm]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        wa.type = "LOCAL";
        const Ia = wa;
        const Ea = 1e12;
        class Ba {
          constructor(mm) {
            this.auth = mm, this.counter = Ea, this._widgets = new Map
          }
          render(mm, xm) {
            const Qm = this.counter;
            return this._widgets.set(Qm, new pa(mm, this.auth.name, xm || {})), this.counter++, Qm
          }
          reset(mm) {
            var xm;
            const Qm = mm || Ea;
            null === (xm = this._widgets.get(Qm)) || void 0 === xm || xm.delete(), this._widgets.delete(Qm)
          }
          getResponse(mm) {
            var xm;
            const Qm = mm || Ea;
            return (null === (xm = this._widgets.get(Qm)) || void 0 === xm ? void 0 : xm.getResponse()) || ""
          }
          async execute(mm) {
            var xm;
            const Qm = mm || Ea;
            return null === (xm = this._widgets.get(Qm)) || void 0 === xm || xm.execute(), ""
          }
        }
        class pa {
          constructor(mm, xm, Qm) {
            this.params = Qm, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const am = "string" === typeof mm ? document.getElementById(mm) : mm;
            Sm(am, "argument-error", {
              appName: xm
            }), this.container = am, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(mm) {
                const xm = [],
                  Qm = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let am = 0; am < mm; am++) xm.push(Qm.charAt(Math.floor(Math.random() * Qm.length)));
                return xm.join("")
              }(50);
              const {
                callback: mm,
                "expired-callback": xm
              } = this.params;
              if (mm) try {
                mm(this.responseToken)
              } catch (Qm) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, xm) try {
                  xm()
                } catch (Qm) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const la = Tx("rcb"),
          Ma = new fm(3e4, 6e4);
        class ia {
          constructor() {
            var mm;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (mm = Sa().grecaptcha) || void 0 === mm ? void 0 : mm.render)
          }
          load(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Sm(function(mm) {
              return mm.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(mm)
            }(xm), mm, "argument-error"), this.shouldResolveImmediately(xm) && Zx(Sa().grecaptcha) ? Promise.resolve(Sa().grecaptcha) : new Promise(((Qm, Xm) => {
              const Om = Sa().setTimeout((() => {
                Xm(Am(mm, "network-request-failed"))
              }), Ma.get());
              Sa()[la] = () => {
                Sa().clearTimeout(Om), delete Sa()[la];
                const am = Sa().grecaptcha;
                if (!am || !Zx(am)) return void Xm(Am(mm, "internal-error"));
                const nm = am.render;
                am.render = (mm, xm) => {
                  const Qm = nm(mm, xm);
                  return this.counter++, Qm
                }, this.hostLanguage = xm, Qm(am)
              };
              Sx(`https://www.google.com/recaptcha/api.js??${(0,am.Z)({onload:la,render:"explicit",hl:xm})}`).catch((() => {
                clearTimeout(Om), Xm(Am(mm, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(mm) {
            var xm;
            return !!(null === (xm = Sa().grecaptcha) || void 0 === xm ? void 0 : xm.render) && (mm === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Wa {
          async load(mm) {
            return new Ba(mm)
          }
          clearedOneInstance() {}
        }
        const ja = "recaptcha",
          qa = {
            theme: "light",
            type: "image"
          };
        class za {
          constructor(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, qa),
              Qm = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = xm, this.type = ja, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = fx(Qm), this.isInvisible = "invisible" === this.parameters.size, Sm("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const am = "string" === typeof mm ? document.getElementById(mm) : mm;
            Sm(am, this.auth, "argument-error"), this.container = am, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Wa : new ia, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const mm = await this.render(),
              xm = this.getAssertedRecaptcha(),
              Qm = xm.getResponse(mm);
            return Qm || new Promise((Qm => {
              const am = mm => {
                mm && (this.tokenChangeListeners.delete(am), Qm(mm))
              };
              this.tokenChangeListeners.add(am), this.isInvisible && xm.execute(mm)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (mm) {
              return Promise.reject(mm)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((mm => {
              throw this.renderPromise = null, mm
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((mm => {
              this.container.removeChild(mm)
            }))
          }
          validateStartingState() {
            Sm(!this.parameters.sitekey, this.auth, "argument-error"), Sm(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Sm("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(mm) {
            return xm => {
              if (this.tokenChangeListeners.forEach((mm => mm(xm))), "function" === typeof mm) mm(xm);
              else if ("string" === typeof mm) {
                const Qm = Sa()[mm];
                "function" === typeof Qm && Qm(xm)
              }
            }
          }
          assertNotDestroyed() {
            Sm(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let mm = this.container;
              if (!this.isInvisible) {
                const xm = document.createElement("div");
                mm.appendChild(xm), mm = xm
              }
              this.widgetId = this.getAssertedRecaptcha().render(mm, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Sm(sm() && !Ta(), this.auth, "internal-error"), await
            function() {
              let mm = null;
              return new Promise((xm => {
                "complete" !== document.readyState ? (mm = () => xm(), window.addEventListener("load", mm)) : xm()
              })).catch((xm => {
                throw mm && window.removeEventListener("load", mm), xm
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const mm = await async function(mm) {
              return (await Em(mm, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Sm(mm, this.auth, "internal-error"), this.parameters.sitekey = mm
          }
          getAssertedRecaptcha() {
            return Sm(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class La {
          constructor(mm, xm) {
            this.verificationId = mm, this.onConfirmation = xm
          }
          confirm(mm) {
            const xm = Cx._fromVerification(this.verificationId, mm);
            return this.onConfirmation(xm)
          }
        }
        async function Ca(mm, xm, Qm) {
          const Xm = fx(mm),
            Om = await mX(Xm, xm, (0, am.C)(Qm));
          return new La(Om, (mm => AQ(Xm, mm)))
        }
        async function Ra(mm, xm, Qm) {
          const Xm = (0, am.C)(mm);
          await PQ(!1, Xm, "phone");
          const Om = await mX(Xm.auth, xm, (0, am.C)(Qm));
          return new La(Om, (mm => ZQ(Xm, mm)))
        }
        async function Ha(mm, xm, Qm) {
          const Xm = (0, am.C)(mm),
            Om = await mX(Xm.auth, xm, (0, am.C)(Qm));
          return new La(Om, (mm => kQ(Xm, mm)))
        }
        async function mX(mm, xm, Qm) {
          var am;
          const Xm = await Qm.verify();
          try {
            let Om;
            if (Sm("string" === typeof Xm, mm, "argument-error"), Sm(Qm.type === ja, mm, "argument-error"), Om = "string" === typeof xm ? {
                phoneNumber: xm
              } : xm, "session" in Om) {
              const xm = Om.session;
              if ("phoneNumber" in Om) {
                Sm("enroll" === xm.type, mm, "internal-error");
                const Qm = await
                function(mm, xm) {
                  return Em(mm, "POST", "/v2/accounts/mfaEnrollment:start", Im(mm, xm))
                }(mm, {
                  idToken: xm.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Om.phoneNumber,
                    recaptchaToken: Xm
                  }
                });
                return Qm.phoneSessionInfo.sessionInfo
              } {
                Sm("signin" === xm.type, mm, "internal-error");
                const Qm = (null === (am = Om.multiFactorHint) || void 0 === am ? void 0 : am.uid) || Om.multiFactorUid;
                Sm(Qm, mm, "missing-multi-factor-info");
                const nm = await
                function(mm, xm) {
                  return Em(mm, "POST", "/v2/accounts/mfaSignIn:start", Im(mm, xm))
                }(mm, {
                  mfaPendingCredential: xm.credential,
                  mfaEnrollmentId: Qm,
                  phoneSignInInfo: {
                    recaptchaToken: Xm
                  }
                });
                return nm.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: xm
              } = await async function(mm, xm) {
                return Em(mm, "POST", "/v1/accounts:sendVerificationCode", Im(mm, xm))
              }(mm, {
                phoneNumber: Om.phoneNumber,
                recaptchaToken: Xm
              });
              return xm
            }
          } finally {
            Qm._reset()
          }
        }
        async function xX(mm, xm) {
          await uQ((0, am.C)(mm), xm)
        }
        class QX {
          constructor(mm) {
            this.providerId = QX.PROVIDER_ID, this.auth = fx(mm)
          }
          verifyPhoneNumber(mm, xm) {
            return mX(this.auth, mm, (0, am.C)(xm))
          }
          static credential(mm, xm) {
            return Cx._fromVerification(mm, xm)
          }
          static credentialFromResult(mm) {
            const xm = mm;
            return QX.credentialFromTaggedObject(xm)
          }
          static credentialFromError(mm) {
            return QX.credentialFromTaggedObject(mm.customData || {})
          }
          static credentialFromTaggedObject(mm) {
            let {
              _tokenResponse: xm
            } = mm;
            if (!xm) return null;
            const {
              phoneNumber: Qm,
              temporaryProof: am
            } = xm;
            return Qm && am ? Cx._fromTokenResponse(Qm, am) : null
          }
        }

        function aX(mm, xm) {
          return xm ? nx(xm) : (Sm(mm._popupRedirectResolver, mm, "argument-error"), mm._popupRedirectResolver)
        }
        QX.PROVIDER_ID = "phone", QX.PHONE_SIGN_IN_METHOD = "phone";
        class XX extends Ex {
          constructor(mm) {
            super("custom", "custom"), this.params = mm
          }
          _getIdTokenResponse(mm) {
            return qx(mm, this._buildIdpRequest())
          }
          _linkToIdToken(mm, xm) {
            return qx(mm, this._buildIdpRequest(xm))
          }
          _getReauthenticationResolver(mm) {
            return qx(mm, this._buildIdpRequest())
          }
          _buildIdpRequest(mm) {
            const xm = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return mm && (xm.idToken = mm), xm
          }
        }

        function OX(mm) {
          return JQ(mm.auth, new XX(mm), mm.bypassAuthState)
        }

        function nX(mm) {
          const {
            auth: xm,
            user: Qm
          } = mm;
          return Sm(Qm, xm, "internal-error"), tQ(Qm, new XX(mm), mm.bypassAuthState)
        }
        async function gX(mm) {
          const {
            auth: xm,
            user: Qm
          } = mm;
          return Sm(Qm, xm, "internal-error"), uQ(Qm, new XX(mm), mm.bypassAuthState)
        }
        class YX {
          constructor(mm, xm, Qm, am) {
            let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = mm, this.resolver = Qm, this.user = am, this.bypassAuthState = Xm, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(xm) ? xm : [xm]
          }
          execute() {
            return new Promise((async (mm, xm) => {
              this.pendingPromise = {
                resolve: mm,
                reject: xm
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Qm) {
                this.reject(Qm)
              }
            }))
          }
          async onAuthEvent(mm) {
            const {
              urlResponse: xm,
              sessionId: Qm,
              postBody: am,
              tenantId: Xm,
              error: Om,
              type: nm
            } = mm;
            if (Om) return void this.reject(Om);
            const gm = {
              auth: this.auth,
              requestUri: xm,
              sessionId: Qm,
              tenantId: Xm || void 0,
              postBody: am || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(nm)(gm))
            } catch (Ym) {
              this.reject(Ym)
            }
          }
          onError(mm) {
            this.reject(mm)
          }
          getIdpTask(mm) {
            switch (mm) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return OX;
              case "linkViaPopup":
              case "linkViaRedirect":
                return gX;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return nX;
              default:
                Jm(this.auth, "internal-error")
            }
          }
          resolve(mm) {
            rm(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(mm), this.unregisterAndCleanUp()
          }
          reject(mm) {
            rm(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(mm), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const vX = new fm(2e3, 1e4);
        async function cX(mm, xm, Qm) {
          const am = fx(mm);
          km(mm, xm, xQ);
          const Xm = aX(am, Qm);
          return new eX(am, "signInViaPopup", xm, Xm).executeNotNull()
        }
        async function KX(mm, xm, Qm) {
          const Xm = (0, am.C)(mm);
          km(Xm.auth, xm, xQ);
          const Om = aX(Xm.auth, Qm);
          return new eX(Xm.auth, "reauthViaPopup", xm, Om, Xm).executeNotNull()
        }
        async function yX(mm, xm, Qm) {
          const Xm = (0, am.C)(mm);
          km(Xm.auth, xm, xQ);
          const Om = aX(Xm.auth, Qm);
          return new eX(Xm.auth, "linkViaPopup", xm, Om, Xm).executeNotNull()
        }
        class eX extends YX {
          constructor(mm, xm, Qm, am, Xm) {
            super(mm, xm, am, Xm), this.provider = Qm, this.authWindow = null, this.pollId = null, eX.currentPopupAction && eX.currentPopupAction.cancel(), eX.currentPopupAction = this
          }
          async executeNotNull() {
            const mm = await this.execute();
            return Sm(mm, this.auth, "internal-error"), mm
          }
          async onExecution() {
            rm(1 === this.filter.length, "Popup operations only handle one event");
            const mm = ka();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], mm), this.authWindow.associatedEvent = mm, this.resolver._originValidation(this.auth).catch((mm => {
              this.reject(mm)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (mm => {
              mm || this.reject(Am(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var mm;
            return (null === (mm = this.authWindow) || void 0 === mm ? void 0 : mm.associatedEvent) || null
          }
          cancel() {
            this.reject(Am(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, eX.currentPopupAction = null
          }
          pollUserCancellation() {
            const mm = () => {
              var xm, Qm;
              (null === (Qm = null === (xm = this.authWindow) || void 0 === xm ? void 0 : xm.window) || void 0 === Qm ? void 0 : Qm.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Am(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(mm, vX.get())
            };
            mm()
          }
        }
        eX.currentPopupAction = null;
        const FX = "pendingRedirect",
          bX = new Map;
        class VX extends YX {
          constructor(mm, xm) {
            super(mm, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], xm, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let mm = bX.get(this.auth._key());
            if (!mm) {
              try {
                const xm = await async function(mm, xm) {
                  const Qm = tX(xm),
                    am = PX(mm);
                  if (!await am._isAvailable()) return !1;
                  const Xm = "true" === await am._get(Qm);
                  return await am._remove(Qm), Xm
                }(this.resolver, this.auth) ? await super.execute() : null;
                mm = () => Promise.resolve(xm)
              } catch (xm) {
                mm = () => Promise.reject(xm)
              }
              bX.set(this.auth._key(), mm)
            }
            return this.bypassAuthState || bX.set(this.auth._key(), (() => Promise.resolve(null))), mm()
          }
          async onAuthEvent(mm) {
            if ("signInViaRedirect" === mm.type) return super.onAuthEvent(mm);
            if ("unknown" !== mm.type) {
              if (mm.eventId) {
                const xm = await this.auth._redirectUserForId(mm.eventId);
                if (xm) return this.user = xm, super.onAuthEvent(mm);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function DX(mm, xm) {
          return PX(mm)._set(tX(xm), "true")
        }

        function uX(mm, xm) {
          bX.set(mm._key(), xm)
        }

        function PX(mm) {
          return nx(mm._redirectPersistence)
        }

        function tX(mm) {
          return vx(FX, mm.config.apiKey, mm.name)
        }

        function JX(mm, xm, Qm) {
          return async function(mm, xm, Qm) {
            const am = fx(mm);
            km(mm, xm, xQ), await am._initializationPromise;
            const Xm = aX(am, Qm);
            return await DX(Xm, am), Xm._openRedirect(am, xm, "signInViaRedirect")
          }(mm, xm, Qm)
        }

        function AX(mm, xm, Qm) {
          return async function(mm, xm, Qm) {
            const Xm = (0, am.C)(mm);
            km(Xm.auth, xm, xQ), await Xm.auth._initializationPromise;
            const Om = aX(Xm.auth, Qm);
            await DX(Om, Xm.auth);
            const nm = await SX(Xm);
            return Om._openRedirect(Xm.auth, xm, "reauthViaRedirect", nm)
          }(mm, xm, Qm)
        }

        function ZX(mm, xm, Qm) {
          return async function(mm, xm, Qm) {
            const Xm = (0, am.C)(mm);
            km(Xm.auth, xm, xQ), await Xm.auth._initializationPromise;
            const Om = aX(Xm.auth, Qm);
            await PQ(!1, Xm, xm.providerId), await DX(Om, Xm.auth);
            const nm = await SX(Xm);
            return Om._openRedirect(Xm.auth, xm, "linkViaRedirect", nm)
          }(mm, xm, Qm)
        }
        async function kX(mm, xm) {
          return await fx(mm)._initializationPromise, oX(mm, xm, !1)
        }
        async function oX(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const am = fx(mm),
            Xm = aX(am, xm),
            Om = new VX(am, Xm, Qm),
            nm = await Om.execute();
          return nm && !Qm && (delete nm.user._redirectEventId, await am._persistUserIfCurrent(nm.user), await am._setRedirectUser(null, xm)), nm
        }
        async function SX(mm) {
          const xm = ka(`${mm.uid}:::`);
          return mm._redirectEventId = xm, await mm.auth._setRedirectUser(mm), await mm.auth._persistUserIfCurrent(mm), xm
        }
        class TX {
          constructor(mm) {
            this.auth = mm, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(mm) {
            this.consumers.add(mm), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, mm) && (this.sendToConsumer(this.queuedRedirectEvent, mm), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(mm) {
            this.consumers.delete(mm)
          }
          onEvent(mm) {
            if (this.hasEventBeenHandled(mm)) return !1;
            let xm = !1;
            return this.consumers.forEach((Qm => {
              this.isEventForConsumer(mm, Qm) && (xm = !0, this.sendToConsumer(mm, Qm), this.saveEventToCache(mm))
            })), this.hasHandledPotentialRedirect || ! function(mm) {
              switch (mm.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return dX(mm);
                default:
                  return !1
              }
            }(mm) || (this.hasHandledPotentialRedirect = !0, xm || (this.queuedRedirectEvent = mm, xm = !0)), xm
          }
          sendToConsumer(mm, xm) {
            var Qm;
            if (mm.error && !dX(mm)) {
              const am = (null === (Qm = mm.error.code) || void 0 === Qm ? void 0 : Qm.split("auth/")[1]) || "internal-error";
              xm.onError(Am(this.auth, am))
            } else xm.onAuthEvent(mm)
          }
          isEventForConsumer(mm, xm) {
            const Qm = null === xm.eventId || !!mm.eventId && mm.eventId === xm.eventId;
            return xm.filter.includes(mm.type) && Qm
          }
          hasEventBeenHandled(mm) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(rX(mm))
          }
          saveEventToCache(mm) {
            this.cachedEventUids.add(rX(mm)), this.lastProcessedEventTime = Date.now()
          }
        }

        function rX(mm) {
          return [mm.type, mm.eventId, mm.sessionId, mm.tenantId].filter((mm => mm)).join("-")
        }

        function dX(mm) {
          let {
            type: xm,
            error: Qm
          } = mm;
          return "unknown" === xm && "auth/no-auth-event" === (null === Qm || void 0 === Qm ? void 0 : Qm.code)
        }
        const sX = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          GX = /^https?/;
        async function fX(mm) {
          if (mm.config.emulator) return;
          const {
            authorizedDomains: xm
          } = await async function(mm) {
            return Em(mm, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(mm);
          for (const am of xm) try {
            if (hX(am)) return
          } catch (Qm) {}
          Jm(mm, "unauthorized-domain")
        }

        function hX(mm) {
          const xm = dm(),
            {
              protocol: Qm,
              hostname: am
            } = new URL(xm);
          if (mm.startsWith("chrome-extension://")) {
            const Xm = new URL(mm);
            return "" === Xm.hostname && "" === am ? "chrome-extension:" === Qm && mm.replace("chrome-extension://", "") === xm.replace("chrome-extension://", "") : "chrome-extension:" === Qm && Xm.hostname === am
          }
          if (!GX.test(Qm)) return !1;
          if (sX.test(mm)) return am === mm;
          const Xm = mm.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Xm + "|" + Xm + ")$", "i").test(am)
        }
        const UX = new fm(3e4, 6e4);

        function NX() {
          const mm = Sa().___jsl;
          if (null === mm || void 0 === mm ? void 0 : mm.H)
            for (const xm of Object.keys(mm.H))
              if (mm.H[xm].r = mm.H[xm].r || [], mm.H[xm].L = mm.H[xm].L || [], mm.H[xm].r = [...mm.H[xm].L], mm.CP)
                for (let Qm = 0; Qm < mm.CP.length; Qm++) mm.CP[Qm] = null
        }
        let wX = null;

        function IX(mm) {
          return wX = wX || function(mm) {
            return new Promise(((xm, Qm) => {
              var am, Xm, Om;

              function nm() {
                NX(), gapi.load("gapi.iframes", {
                  callback: () => {
                    xm(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    NX(), Qm(Am(mm, "network-request-failed"))
                  },
                  timeout: UX.get()
                })
              }
              if (null === (Xm = null === (am = Sa().gapi) || void 0 === am ? void 0 : am.iframes) || void 0 === Xm ? void 0 : Xm.Iframe) xm(gapi.iframes.getContext());
              else {
                if (!(null === (Om = Sa().gapi) || void 0 === Om ? void 0 : Om.load)) {
                  const xm = Tx("iframefcb");
                  return Sa()[xm] = () => {
                    gapi.load ? nm() : Qm(Am(mm, "network-request-failed"))
                  }, Sx(`https://apis.google.com/js/api.js?onload=${xm}`).catch((mm => Qm(mm)))
                }
                nm()
              }
            })).catch((mm => {
              throw wX = null, mm
            }))
          }(mm), wX
        }
        const EX = new fm(5e3, 15e3),
          BX = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          pX = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function lX(mm) {
          const xm = mm.config;
          Sm(xm.authDomain, mm, "auth-domain-config-required");
          const Qm = xm.emulator ? hm(xm, "emulator/auth/iframe") : `https://${mm.config.authDomain}/__/auth/iframe`,
            Om = {
              apiKey: xm.apiKey,
              appName: mm.name,
              v: Xm.c
            },
            nm = pX.get(mm.config.apiHost);
          nm && (Om.eid = nm);
          const gm = mm._getFrameworks();
          return gm.length && (Om.fw = gm.join(",")), `${Qm}?${(0,am.Z)(Om).slice(1)}`
        }
        const MX = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class iX {
          constructor(mm) {
            this.window = mm, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (mm) {}
          }
        }

        function WX(mm, xm, Qm) {
          let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const nm = Math.max((window.screen.availHeight - Om) / 2, 0).toString(),
            gm = Math.max((window.screen.availWidth - Xm) / 2, 0).toString();
          let Ym = "";
          const cm = Object.assign(Object.assign({}, MX), {
              width: Xm.toString(),
              height: Om.toString(),
              top: nm,
              left: gm
            }),
            Km = (0, am.G)().toLowerCase();
          Qm && (Ym = Fx(Km) ? "_blank" : Qm), yx(Km) && (xm = xm || "http://localhost", cm.scrollbars = "yes");
          const ym = Object.entries(cm).reduce(((mm, xm) => {
            let [Qm, am] = xm;
            return `${mm}${Qm}=${am},`
          }), "");
          if (function() {
              var mm;
              return Px(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.G)()) && !!(null === (mm = window.navigator) || void 0 === mm ? void 0 : mm.standalone)
            }(Km) && "_self" !== Ym) return function(mm, xm) {
            const Qm = document.createElement("a");
            Qm.href = mm, Qm.target = xm;
            const am = document.createEvent("MouseEvent");
            am.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Qm.dispatchEvent(am)
          }(xm || "", Ym), new iX(null);
          const em = window.open(xm || "", Ym, ym);
          Sm(em, mm, "popup-blocked");
          try {
            em.focus()
          } catch (Fm) {}
          return new iX(em)
        }
        const jX = "__/auth/handler",
          qX = "emulator/auth/handler",
          zX = encodeURIComponent("fac");
        async function LX(mm, xm, Qm, Om, nm, gm) {
            Sm(mm.config.authDomain, mm, "auth-domain-config-required"), Sm(mm.config.apiKey, mm, "invalid-api-key");
            const Ym = {
              apiKey: mm.config.apiKey,
              appName: mm.name,
              authType: Qm,
              redirectUrl: Om,
              v: Xm.c,
              eventId: nm
            };
            if (xm instanceof xQ) {
              xm.setDefaultLanguage(mm.languageCode), Ym.providerId = xm.providerId || "", (0, am.L)(xm.getCustomParameters()) || (Ym.customParameters = JSON.stringify(xm.getCustomParameters()));
              for (const [mm, xm] of Object.entries(gm || {})) Ym[mm] = xm
            }
            if (xm instanceof QQ) {
              const mm = xm.getScopes().filter((mm => "" !== mm));
              mm.length > 0 && (Ym.scopes = mm.join(","))
            }
            mm.tenantId && (Ym.tid = mm.tenantId);
            const cm = Ym;
            for (const am of Object.keys(cm)) void 0 === cm[am] && delete cm[am];
            const Km = await mm._getAppCheckToken(),
              ym = Km ? `#${zX}=${encodeURIComponent(Km)}` : "";
            return `${function(mm){let{config:xm}=mm;if(!xm.emulator)return`
            https: //${xm.authDomain}/${jX}`;return hm(xm,qX)}(mm)}?${(0,am.Z)(cm).slice(1)}${ym}`}const CX="webStorageSupport";const RX=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Aa,this._completeRedirectFn=oX,this._overrideRedirectResult=uX}async _openPopup(mm,xm,Qm,am){var Xm;rm(null===(Xm=this.eventManagers[mm._key()])||void 0===Xm?void 0:Xm.manager,"_initialize() not called before _openPopup()");return WX(mm,await LX(mm,xm,Qm,dm(),am),ka())}async _openRedirect(mm,xm,Qm,am){await this._originValidation(mm);return function(mm){Sa().location.href=mm}(await LX(mm,xm,Qm,dm(),am)),new Promise((()=>{}))}_initialize(mm){const xm=mm._key();if(this.eventManagers[xm]){const{manager:mm,promise:Qm}=this.eventManagers[xm];return mm?Promise.resolve(mm):(rm(Qm,"If manager is not set, promise should be"),Qm)}const Qm=this.initAndGetManager(mm);return this.eventManagers[xm]={promise:Qm},Qm.catch((()=>{delete this.eventManagers[xm]})),Qm}async initAndGetManager(mm){const xm=await async function(mm){const xm=await IX(mm),Qm=Sa().gapi;return Sm(Qm,mm,"internal-error"),xm.open({where:document.body,url:lX(mm),messageHandlersFilter:Qm.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:BX,dontclear:!0},(xm=>new Promise((async(Qm,am)=>{await xm.restyle({setHideOnLeave:!1});const Xm=Am(mm,"network-request-failed"),Om=Sa().setTimeout((()=>{am(Xm)}),EX.get());function nm(){Sa().clearTimeout(Om),Qm(xm)}xm.ping(nm).then(nm,(()=>{am(Xm)}))}))))}(mm),Qm=new TX(mm);return xm.register("authEvent",(xm=>{Sm(null===xm||void 0===xm?void 0:xm.authEvent,mm,"invalid-auth-event");return{status:Qm.onEvent(xm.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[mm._key()]={manager:Qm},this.iframes[mm._key()]=xm,Qm}_isIframeWebStorageSupported(mm,xm){this.iframes[mm._key()].send(CX,{type:CX},(Qm=>{var am;const Xm=null===(am=null===Qm||void 0===Qm?void 0:Qm[0])||void 0===am?void 0:am[CX];void 0!==Xm&&xm(!!Xm),Jm(mm,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(mm){const xm=mm._key();return this.originValidationPromises[xm]||(this.originValidationPromises[xm]=fX(mm)),this.originValidationPromises[xm]}get _shouldInitProactively(){return tx()||ex()||Px()}};class HX{constructor(mm){this.factorId=mm}_process(mm,xm,Qm){switch(xm.type){case"enroll":return this._finalizeEnroll(mm,xm.credential,Qm);case"signin":return this._finalizeSignIn(mm,xm.credential);default:return Tm("unexpected MultiFactorSessionType")}}}class mO extends HX{constructor(mm){super("phone"),this.credential=mm}static _fromCredential(mm){return new mO(mm)}_finalizeEnroll(mm,xm,Qm){return function(mm,xm){return Em(mm,"POST","/v2/accounts/mfaEnrollment:finalize",Im(mm,xm))}(mm,{idToken:xm,displayName:Qm,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(mm,xm){return function(mm,xm){return Em(mm,"POST","/v2/accounts/mfaSignIn:finalize",Im(mm,xm))}(mm,{mfaPendingCredential:xm,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class xO{constructor(){}static assertion(mm){return mO._fromCredential(mm)}}xO.FACTOR_ID="phone";class QO{static assertionForEnrollment(mm,xm){return aO._fromSecret(mm,xm)}static assertionForSignIn(mm,xm){return aO._fromEnrollmentId(mm,xm)}static async generateSecret(mm){const xm=mm;Sm("undefined"!==typeof xm.auth,"internal-error");const Qm=await(am=xm.auth,Xm={idToken:xm.credential,totpEnrollmentInfo:{}},Em(am,"POST","/v2/accounts/mfaEnrollment:start",Im(am,Xm)));var am,Xm;return XO._fromStartTotpMfaEnrollmentResponse(Qm,xm.auth)}}QO.FACTOR_ID="totp";class aO extends HX{constructor(mm,xm,Qm){super("totp"),this.otp=mm,this.enrollmentId=xm,this.secret=Qm}static _fromSecret(mm,xm){return new aO(xm,void 0,mm)}static _fromEnrollmentId(mm,xm){return new aO(xm,mm)}async _finalizeEnroll(mm,xm,Qm){return Sm("undefined"!==typeof this.secret,mm,"argument-error"),function(mm,xm){return Em(mm,"POST","/v2/accounts/mfaEnrollment:finalize",Im(mm,xm))}(mm,{idToken:xm,displayName:Qm,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(mm,xm){Sm(void 0!==this.enrollmentId&&void 0!==this.otp,mm,"argument-error");const Qm={verificationCode:this.otp};return function(mm,xm){return Em(mm,"POST","/v2/accounts/mfaSignIn:finalize",Im(mm,xm))}(mm,{mfaPendingCredential:xm,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Qm})}}class XO{constructor(mm,xm,Qm,am,Xm,Om,nm){this.sessionInfo=Om,this.auth=nm,this.secretKey=mm,this.hashingAlgorithm=xm,this.codeLength=Qm,this.codeIntervalSeconds=am,this.enrollmentCompletionDeadline=Xm}static _fromStartTotpMfaEnrollmentResponse(mm,xm){return new XO(mm.totpSessionInfo.sharedSecretKey,mm.totpSessionInfo.hashingAlgorithm,mm.totpSessionInfo.verificationCodeLength,mm.totpSessionInfo.periodSec,new Date(mm.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),mm.totpSessionInfo.sessionInfo,xm)}_makeTotpVerificationInfo(mm){return{sessionInfo:this.sessionInfo,verificationCode:mm}}generateQrCodeUrl(mm,xm){var Qm;let am=!1;return(OO(mm)||OO(xm))&&(am=!0),am&&(OO(mm)&&(mm=(null===(Qm=this.auth.currentUser)||void 0===Qm?void 0:Qm.email)||"unknownuser"),OO(xm)&&(xm=this.auth.name)),`otpauth://totp/${xm}:${mm}?secret=${this.secretKey}&issuer=${xm}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function OO(mm){return"undefined"===typeof mm||0===(null===mm||void 0===mm?void 0:mm.length)}var nO="@firebase/auth",gO="0.23.2";class YO{constructor(mm){this.auth=mm,this.internalListeners=new Map}getUid(){var mm;return this.assertAuthConfigured(),(null===(mm=this.auth.currentUser)||void 0===mm?void 0:mm.uid)||null}async getToken(mm){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(mm)}}addAuthTokenListener(mm){if(this.assertAuthConfigured(),this.internalListeners.has(mm))return;const xm=this.auth.onIdTokenChanged((xm=>{mm((null===xm||void 0===xm?void 0:xm.stsTokenManager.accessToken)||null)}));this.internalListeners.set(mm,xm),this.updateProactiveRefresh()}removeAuthTokenListener(mm){this.assertAuthConfigured();const xm=this.internalListeners.get(mm);xm&&(this.internalListeners.delete(mm),xm(),this.updateProactiveRefresh())}assertAuthConfigured(){Sm(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const vO=(0,am.A)("authIdTokenMaxAge")||300;let cO=null;const KO=mm=>async xm=>{const Qm=xm&&await xm.getIdTokenResult(),am=Qm&&((new Date).getTime()-Date.parse(Qm.issuedAtTime))/1e3;if(am&&am>vO)return;const Xm=null===Qm||void 0===Qm?void 0:Qm.token;cO!==Xm&&(cO=Xm,await fetch(mm,{method:Xm?"POST":"DELETE",headers:Xm?{Authorization:`Bearer ${Xm}`}:{}}))};function yO(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Xm.F)();const xm=(0,Xm.u)(mm,"auth");if(xm.isInitialized())return xm.getImmediate();const Qm=Ux(mm,{popupRedirectResolver:RX,persistence:[Ia,ta,Aa]}),Om=(0,am.A)("authTokenSyncURL");if(Om){const mm=KO(Om);Oa(Qm,mm,(()=>mm(Qm.currentUser))),Xa(Qm,(xm=>mm(xm)))}const nm=(0,am.y)("auth");return nm&&Nx(Qm,`http://${nm}`),Qm}var eO;eO="Browser",(0,Xm.y)(new gm.h("auth",((mm,xm)=>{let{options:Qm}=xm;const am=mm.getProvider("app").getImmediate(),Xm=mm.getProvider("heartbeat"),Om=mm.getProvider("app-check-internal"),{apiKey:nm,authDomain:gm}=am.options;Sm(nm&&!nm.includes(":"),"invalid-api-key",{appName:am.name});const Ym={apiKey:nm,authDomain:gm,clientPlatform:eO,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Jx(eO)},cm=new Gx(am,Xm,Om,Ym);return function(mm,xm){const Qm=(null===xm||void 0===xm?void 0:xm.persistence)||[],am=(Array.isArray(Qm)?Qm:[Qm]).map(nx);(null===xm||void 0===xm?void 0:xm.errorMap)&&mm._updateErrorMap(xm.errorMap),mm._initializeWithPersistence(am,null===xm||void 0===xm?void 0:xm.popupRedirectResolver)}(cm,Qm),cm}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((mm,xm,Qm)=>{mm.getProvider("auth-internal").initialize()}))),(0,Xm.y)(new gm.h("auth-internal",(mm=>(mm=>new YO(mm))(fx(mm.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Xm.O)(nO,gO,function(mm){switch(mm){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(eO)),(0,Xm.O)(nO,gO,"esm2017")}};Object.freeze(modules);for(const mm in modules)Object.freeze(modules[mm]);