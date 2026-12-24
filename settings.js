/* ════════════════════════════════════════════════════════════
   MECULS — settings.js (v=4)
   Date: 2026-05-09
   ════════════════════════════════════════════════════════════
   v=4 changes:
     - Calls record_user_activity() on load — bumps last_active_at
       and auto-restores archived users
     - Populates new "Last active" field with relative time
       ("3 months ago" alongside the date)
   v=3 changes:
     - Eye-icon show/hide toggle on both password inputs (only
       visible to non-Google users since the password section
       itself is hidden for Google sign-in users)
   v=2 fixes (from v=1):
     - Sign-in method detection now uses app_metadata.providers
       (authoritative), not identities[] (which falsely showed
       "email" identity for Google-only users)
     - Password change row hidden for Google-only users; instead
       shows a hint linking to Google Account security settings
   ════════════════════════════════════════════════════════════
   Drives the settings page. Reuses MC.* helpers for consistent
   auth + RLS + error handling with the rest of the portal.

   Sections:
     - Profile     (read-only display of name, email, slug, member-since)
     - Security    (password change, sign-out everywhere)
     - Consents    (toggle the 3 optional consents; required ones locked)
     - Visibility  (public/private toggle for is_public column)
     - Danger zone (delete-my-account flow with type-DELETE confirmation)

   Auth model: this page is for signed-in users only. If no session
   on load, redirect to login.html. If session expires mid-session,
   any save attempt will surface a clear error.
   ════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  // ── DOM refs ────────────────────────────────────────────────
  const $ = (id) => document.getElementById(id);

  // ── Small helpers ───────────────────────────────────────────
  function showMsg(id, text, kind /* 'ok' | 'err' | 'info' */) {
    const el = $(id);
    if (!el) return;
    el.className = "st-msg st-msg--" + (kind || "info");
    el.textContent = text;
  }
  function hideMsg(id) {
    const el = $(id);
    if (!el) return;
    el.className = "st-msg hidden";
    el.textContent = "";
  }

  function fmtDateLong(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return d.toLocaleDateString(undefined, {
      year: "numeric", month: "long", day: "numeric"
    });
  }
  function fmtDateShort(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleDateString(undefined, {
      year: "numeric", month: "short", day: "numeric"
    });
  }

  function setBtnLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
      btn.dataset.originalText = btn.textContent;
      btn.disabled = true;
      btn.innerHTML = '<span class="st-spinner"></span>' +
        (btn.dataset.busyText || "Saving…");
    } else {
      btn.disabled = false;
      btn.textContent = btn.dataset.originalText || btn.textContent;
    }
  }

  // ── Page load ───────────────────────────────────────────────
  let SB = null;
  let CURRENT_USER = null;
  let CURRENT_PROFILE = null;

  async function init() {
    if (typeof SUPABASE_URL === "undefined" ||
        typeof SUPABASE_ANON_KEY === "undefined") {
      console.error("[settings] config.js not loaded");
      window.location.href = "login.html";
      return;
    }

    SB = window.MC_SB && window.MC_SB.getClient
      ? window.MC_SB.getClient()
      : window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // Confirm session
    const { data: sessionData, error: sessionErr } = await SB.auth.getSession();
    if (sessionErr || !sessionData || !sessionData.session) {
      window.location.href = "login.html";
      return;
    }
    CURRENT_USER = sessionData.session.user;

    // Fetch the user's profile row
    const { data: prof, error: profErr } = await SB
      .from("profiles")
      .select("*")
      .eq("user_id", CURRENT_USER.id)
      .maybeSingle();

    if (profErr) {
      console.error("[settings] load profile error:", profErr);
      // Show page anyway with what we have from auth
    }
    CURRENT_PROFILE = prof || {};

    /* Record activity. This bumps last_active_at to NOW() and
       auto-restores the user if their account was archived.
       We update the local CURRENT_PROFILE so the "Last active"
       display shows the freshest value. Failures are non-fatal —
       the function may not be deployed yet on older databases. */
    try {
      const { data: act, error: actErr } = await SB.rpc("record_user_activity");
      if (!actErr && act && act.last_active_at) {
        CURRENT_PROFILE.last_active_at = act.last_active_at;
        if (act.restored) {
          /* User was archived and we just auto-restored them.
             Clear the archived state in our local copy. */
          CURRENT_PROFILE.account_status = "active";
          CURRENT_PROFILE.archived_at = null;
        }
      }
    } catch (e) {
      console.warn("[settings] record_user_activity unavailable:", e);
    }

    // Populate the page
    populateProfile();
    populateSecurity();
    populateConsents();
    populateVisibility();

    // Reveal page
    $("stLoading").hidden = true;
    $("stReady").hidden = false;

    // Wire up event handlers
    wireUpEvents();
    setupNavSpy();
  }

  // ── Populate sections ───────────────────────────────────────
  function populateProfile() {
    const p = CURRENT_PROFILE;
    $("stProfileName").textContent  = p.full_name || CURRENT_USER.user_metadata?.full_name || "—";
    $("stProfileEmail").textContent = p.email || CURRENT_USER.email || "—";

    const slug = p.slug || "";
    const linkEl = $("stPublicUrl");
    if (slug) {
      const url = "https://meculs.com/p/" + slug;
      linkEl.textContent = "meculs.com/p/" + slug;
      linkEl.href = url;
      linkEl.dataset.url = url;
    } else {
      linkEl.textContent = "Available once your profile is published";
      linkEl.removeAttribute("href");
      linkEl.style.color = "var(--text-muted)";
      linkEl.style.borderBottom = "none";
      $("stCopyUrlBtn").disabled = true;
    }

    const created = CURRENT_USER.created_at || p.created_at;
    $("stMemberSince").textContent = fmtDateLong(created);

    /* Last active — show formatted date plus relative time
       ("today", "5 days ago", "3 months ago"). When we just
       called record_user_activity it bumps to NOW(), so the
       freshest value appears. */
    const lastActive = p.last_active_at || created;
    const el = $("stLastActive");
    if (el) {
      const dateStr = fmtDateLong(lastActive);
      const rel = relativeTimeAgo(lastActive);
      el.textContent = rel ? (dateStr + " · " + rel) : dateStr;
    }
  }

  /* Returns "today", "yesterday", "N days ago", "N months ago" etc.
     for use alongside the formatted date. Returns empty string for
     null/invalid input or for dates in the future. */
  function relativeTimeAgo(iso) {
    if (!iso) return "";
    const then = new Date(iso);
    if (isNaN(then)) return "";
    const diffMs = Date.now() - then.getTime();
    if (diffMs < 0) return "";
    const days = Math.floor(diffMs / 86400000);
    if (days === 0)   return "today";
    if (days === 1)   return "yesterday";
    if (days < 30)    return days + " days ago";
    if (days < 365)   {
      const months = Math.floor(days / 30);
      return months === 1 ? "1 month ago" : months + " months ago";
    }
    const years = Math.floor(days / 365);
    return years === 1 ? "1 year ago" : years + " years ago";
  }

  function populateSecurity() {
    /* Determine sign-in method authoritatively from the providers
       Supabase recorded for this user. Two reliable sources:
         - user.app_metadata.provider    (primary provider)
         - user.app_metadata.providers   (array of all linked providers)
       The identities[] array can be misleading because Supabase
       creates an "email" identity row for users whose Google
       account email seeded the auth.users.email column — even
       though they NEVER set a password. We use providers instead. */
    const meta = CURRENT_USER.app_metadata || {};
    const providers = Array.isArray(meta.providers)
      ? meta.providers
      : (meta.provider ? [meta.provider] : []);

    const hasGoogle = providers.indexOf("google") !== -1;
    /* "email" provider in Supabase = the user signed up with email
       and password, OR a magic link, OR an OTP. We treat all of
       those as having a password they can change. */
    const hasPassword = providers.indexOf("email") !== -1;

    let methodText = "";
    if (hasGoogle && hasPassword)  methodText = "Google + email/password";
    else if (hasGoogle)            methodText = "Google sign-in";
    else if (hasPassword)          methodText = "Email and password";
    else                           methodText = providers[0] || "Unknown";

    $("stSigninMethod").textContent = methodText;

    /* Show password change row ONLY if the user actually has a
       password to change. Google-only users see a hint instead. */
    if (hasPassword) {
      $("stPasswordRow").hidden = false;
    } else {
      /* Add a hint row explaining password is managed via Google */
      const securityCard = $("stPasswordRow").parentElement;
      const hint = document.createElement("div");
      hint.className = "st-field";
      hint.innerHTML =
        '<div class="st-field__label">Password' +
          '<div class="st-field__hint">Managed by your Google account.</div>' +
        '</div>' +
        '<div class="st-field__value" style="color:var(--text-soft);">' +
          'Your sign-in is handled by Google. To change your password, ' +
          'visit <a href="https://myaccount.google.com/security" target="_blank" ' +
          'rel="noopener" style="color:var(--gold);">your Google Account security settings</a>.' +
        '</div>';
      $("stPasswordRow").parentElement.insertBefore(hint, $("stPasswordRow"));
    }
  }

  function populateConsents() {
    const p = CURRENT_PROFILE;

    // Required consents — display as locked-on
    $("stToggleTerms").checked = !!p.terms_consent;
    $("stToggleAge").checked   = !!p.age_18_confirmed;

    if (p.terms_consent_at) {
      $("stTermsAt").textContent = "Granted " + fmtDateShort(p.terms_consent_at);
    } else {
      $("stTermsAt").textContent = "Granted at sign-up";
    }
    if (p.age_18_confirmed_at) {
      $("stAgeAt").textContent = "Confirmed " + fmtDateShort(p.age_18_confirmed_at);
    } else {
      $("stAgeAt").textContent = "Confirmed at sign-up";
    }

    // Optional consents
    $("stToggleEmailShare").checked = !!p.email_share_consent;
    $("stToggleNotif").checked      = !!p.notif_consent;
    $("stToggleMarketing").checked  = !!p.marketing_consent;

    setConsentMeta("stEmailShareAt", p.email_share_consent, p.email_share_consent_at);
    setConsentMeta("stNotifAt",      p.notif_consent,       p.notif_consent_at);
    setConsentMeta("stMarketingAt",  p.marketing_consent,   p.marketing_consent_at);
  }

  function setConsentMeta(elId, isOn, at) {
    const el = $(elId);
    if (!el) return;
    if (isOn && at) {
      el.textContent = "Granted " + fmtDateShort(at);
    } else if (isOn) {
      el.textContent = "Granted";
    } else if (at) {
      el.textContent = "Last withdrawn " + fmtDateShort(at);
    } else {
      el.textContent = "Not granted";
    }
  }

  function populateVisibility() {
    const p = CURRENT_PROFILE;
    // is_public defaults to true if column exists; treat null/undefined as true
    const isPublic = p.is_public !== false;
    $("stToggleVisibility").checked = isPublic;
    $("stVisibilityState").textContent = isPublic
      ? "Currently public — anyone with your link can view it"
      : "Currently private — your link shows a private notice";
  }

  // ── Event wiring ────────────────────────────────────────────
  function wireUpEvents() {
    // Copy public profile link
    $("stCopyUrlBtn").addEventListener("click", onCopyUrl);

    // Smooth scroll for in-page nav
    document.querySelectorAll(".st-nav__link").forEach(a => {
      a.addEventListener("click", e => {
        e.preventDefault();
        const target = $(a.getAttribute("data-target"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Password change
    $("stChangePwBtn").addEventListener("click", onChangePassword);

    // Password show/hide toggles. Each eye button has data-target
    // pointing at the input it toggles. We attach one listener per
    // toggle (the toggles only exist in the DOM if the password
    // section is rendered, i.e. for non-Google users).
    ["stNewPwToggle", "stConfirmPwToggle"].forEach(id => {
      const btn = $(id);
      if (btn) btn.addEventListener("click", onPasswordToggle);
    });

    // Sign out everywhere
    $("stSignOutBtn").addEventListener("click", onSignOutEverywhere);

    // Consent toggles (only the 3 optional ones)
    ["stToggleEmailShare", "stToggleNotif", "stToggleMarketing"].forEach(id => {
      $(id).addEventListener("change", onConsentToggle);
    });

    // Visibility toggle
    $("stToggleVisibility").addEventListener("change", onVisibilityToggle);

    // Delete account flow
    $("stDeleteBtn").addEventListener("click", openDeleteModal);
    $("stDeleteCancel").addEventListener("click", closeDeleteModal);
    $("stDeleteConfirmInput").addEventListener("input", onDeleteInputChange);
    $("stDeleteConfirm").addEventListener("click", onDeleteConfirm);

    // Close modal on backdrop click
    $("stDeleteModal").addEventListener("click", e => {
      if (e.target === $("stDeleteModal")) closeDeleteModal();
    });
    // Esc to close modal
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && $("stDeleteModal").classList.contains("is-open")) {
        closeDeleteModal();
      }
    });
  }

  function setupNavSpy() {
    if (!("IntersectionObserver" in window)) return;
    const links = document.querySelectorAll(".st-nav__link");
    const linksByTarget = {};
    links.forEach(a => {
      linksByTarget[a.getAttribute("data-target")] = a;
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(a => a.classList.remove("is-active"));
          const a = linksByTarget[entry.target.id];
          if (a) a.classList.add("is-active");
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });

    ["secProfile", "secSecurity", "secConsents", "secVisibility", "secDanger"].forEach(id => {
      const el = $(id);
      if (el) observer.observe(el);
    });
  }

  // ── Profile actions ─────────────────────────────────────────
  async function onCopyUrl(e) {
    const btn = e.currentTarget;
    const url = $("stPublicUrl").dataset.url;
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      const orig = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = orig; }, 1500);
    } catch (err) {
      console.error("[settings] copy failed:", err);
      btn.textContent = "Copy failed";
    }
  }

  // ── Security actions ────────────────────────────────────────

  /* Password show/hide toggle. Reads data-target on the button
     to find the input it controls. Flipping type between
     "password" and "text" lets the user see what they typed —
     standard pattern for password fields. We also flip aria-label
     so screen readers announce the new state. */
  function onPasswordToggle(e) {
    const btn = e.currentTarget;
    const targetId = btn.getAttribute("data-target");
    const input = $(targetId);
    if (!input) return;
    const isCurrentlyPassword = input.type === "password";
    input.type = isCurrentlyPassword ? "text" : "password";
    btn.classList.toggle("is-showing", isCurrentlyPassword);
    const newLabel = isCurrentlyPassword ? "Hide password" : "Show password";
    btn.setAttribute("aria-label", newLabel);
    btn.setAttribute("title", newLabel);
  }

  async function onChangePassword() {
    const btn = $("stChangePwBtn");
    const newPw  = $("stNewPassword").value;
    const confPw = $("stConfirmPassword").value;
    hideMsg("stPasswordMsg");

    /* Same password rule as sign-up (register.js) and reset (login.js):
       8+ characters, 1 capital, 1 number, 1 special character. */
    if (!newPw || newPw.length < 8) {
      showMsg("stPasswordMsg", "Password must be at least 8 characters long.", "err");
      return;
    }
    if (!/[A-Z]/.test(newPw)) {
      showMsg("stPasswordMsg", "Password must contain at least one capital letter (A-Z).", "err");
      return;
    }
    if (!/[0-9]/.test(newPw)) {
      showMsg("stPasswordMsg", "Password must contain at least one number (0-9).", "err");
      return;
    }
    if (!/[^A-Za-z0-9]/.test(newPw)) {
      showMsg("stPasswordMsg", "Password must contain at least one special character (e.g. !@#$%).", "err");
      return;
    }
    if (newPw !== confPw) {
      showMsg("stPasswordMsg", "The two passwords don't match.", "err");
      return;
    }

    btn.dataset.busyText = "Updating…";
    setBtnLoading(btn, true);

    const { error } = await SB.auth.updateUser({ password: newPw });
    setBtnLoading(btn, false);

    if (error) {
      console.error("[settings] password update error:", error);
      showMsg("stPasswordMsg", error.message || "Could not update password.", "err");
      return;
    }
    $("stNewPassword").value = "";
    $("stConfirmPassword").value = "";
    showMsg("stPasswordMsg", "Password updated successfully.", "ok");
  }

  async function onSignOutEverywhere(e) {
    const btn = e.currentTarget;
    btn.dataset.busyText = "Signing out…";
    setBtnLoading(btn, true);

    // global scope = invalidate all refresh tokens for this user
    const { error } = await SB.auth.signOut({ scope: "global" });
    setBtnLoading(btn, false);

    if (error) {
      console.error("[settings] sign-out error:", error);
      // Even on error, try local cleanup + redirect
    }
    // Local storage cleanup (consistent with login.js behaviour)
    if (window.MC_STORAGE && typeof window.MC_STORAGE.wipeAll === "function") {
      window.MC_STORAGE.wipeAll();
    }
    window.location.href = "login.html";
  }

  // ── Consent toggle ──────────────────────────────────────────
  async function onConsentToggle(e) {
    const input = e.currentTarget;
    const column = input.getAttribute("data-consent");
    if (!column) return;

    const newValue = !!input.checked;
    const atColumn = column + "_at";

    // Optimistic UI: assume success, revert on error
    hideMsg("stConsentMsg");

    // Build payload — write timestamp on grant, leave existing _at on withdraw
    // (we want to know the LAST grant date even after withdrawal)
    const payload = {};
    payload[column] = newValue;
    if (newValue) {
      payload[atColumn] = new Date().toISOString();
    }
    // On withdraw, we DON'T null out the _at — that history is useful for audit

    const { error } = await SB
      .from("profiles")
      .update(payload)
      .eq("user_id", CURRENT_USER.id);

    if (error) {
      console.error("[settings] consent update error:", error);
      input.checked = !newValue;  // revert
      showMsg("stConsentMsg", "Could not save change. Please try again.", "err");
      return;
    }

    // Update local cached profile so meta lines re-render correctly
    CURRENT_PROFILE[column] = newValue;
    if (newValue) CURRENT_PROFILE[atColumn] = payload[atColumn];

    // Update meta line below the toggle
    const metaMap = {
      email_share_consent: "stEmailShareAt",
      notif_consent: "stNotifAt",
      marketing_consent: "stMarketingAt"
    };
    const metaId = metaMap[column];
    if (metaId) {
      setConsentMeta(metaId, newValue, CURRENT_PROFILE[atColumn]);
    }

    showMsg("stConsentMsg",
      newValue ? "Consent granted." : "Consent withdrawn.",
      "ok");

    // Auto-clear the success message after a moment
    setTimeout(() => hideMsg("stConsentMsg"), 2500);
  }

  // ── Visibility toggle ───────────────────────────────────────
  async function onVisibilityToggle(e) {
    const input = e.currentTarget;
    const newValue = !!input.checked;
    hideMsg("stVisibilityMsg");

    const { error } = await SB
      .from("profiles")
      .update({ is_public: newValue })
      .eq("user_id", CURRENT_USER.id);

    if (error) {
      console.error("[settings] visibility update error:", error);
      input.checked = !newValue;
      showMsg("stVisibilityMsg", "Could not save change. Please try again.", "err");
      return;
    }

    CURRENT_PROFILE.is_public = newValue;
    $("stVisibilityState").textContent = newValue
      ? "Currently public — anyone with your link can view it"
      : "Currently private — your link shows a private notice";

    showMsg("stVisibilityMsg",
      newValue ? "Profile is now public." : "Profile is now private.",
      "ok");
    setTimeout(() => hideMsg("stVisibilityMsg"), 2500);
  }

  // ── Account deletion flow ───────────────────────────────────
  function openDeleteModal() {
    hideMsg("stDeleteMsg");
    $("stDeleteConfirmInput").value = "";
    $("stDeleteConfirm").disabled = true;
    $("stDeleteModal").classList.add("is-open");
    setTimeout(() => $("stDeleteConfirmInput").focus(), 100);
  }

  function closeDeleteModal() {
    $("stDeleteModal").classList.remove("is-open");
  }

  function onDeleteInputChange(e) {
    const v = e.currentTarget.value.trim();
    $("stDeleteConfirm").disabled = v !== "DELETE";
  }

  /* ── Storage clean-up for account deletion ──
     Lists every file under "<user id>/" in each bucket the portal has
     used (photos today; cvs and portfolios from earlier versions) and
     removes them. Storage policies allow a signed-in user to list and
     delete only files inside their own "<user id>/" folder. */
  const MY_FILE_BUCKETS = ["photos", "cvs", "portfolios"];

  async function listMyFiles(bucket, prefix) {
    const out = [];
    let offset = 0;
    const PAGE = 1000;
    for (;;) {
      const { data, error } = await SB.storage.from(bucket).list(prefix, { limit: PAGE, offset: offset });
      if (error) throw new Error("Could not list files in " + bucket + ": " + error.message);
      const items = data || [];
      for (const item of items) {
        const path = prefix + "/" + item.name;
        if (item.id == null) {
          /* A sub-folder: look inside it too. */
          const inner = await listMyFiles(bucket, path);
          inner.forEach(p => out.push(p));
        } else {
          out.push(path);
        }
      }
      if (items.length < PAGE) break;
      offset += PAGE;
    }
    return out;
  }

  async function removeMyStorageFiles(uid) {
    if (!uid) throw new Error("No signed-in user");
    for (const bucket of MY_FILE_BUCKETS) {
      const paths = await listMyFiles(bucket, uid);
      if (paths.length === 0) continue;
      const { error } = await SB.storage.from(bucket).remove(paths);
      if (error) throw new Error("Could not remove files in " + bucket + ": " + error.message);
    }
  }

  async function onDeleteConfirm() {
    const btn = $("stDeleteConfirm");
    const cancelBtn = $("stDeleteCancel");

    if ($("stDeleteConfirmInput").value.trim() !== "DELETE") {
      showMsg("stDeleteMsg", "Type DELETE to confirm.", "err");
      return;
    }

    btn.dataset.busyText = "Deleting…";
    setBtnLoading(btn, true);
    cancelBtn.disabled = true;

    try {
      /* Remove the photo / CV / portfolio files FIRST, through the
         Storage API. Supabase blocks deleting storage files from SQL,
         so delete_my_account cannot remove them itself (its attempt
         fails silently). If this step fails, we stop before deleting
         the account, so the person can try again and no file is left
         behind without an owner. */
      await removeMyStorageFiles(CURRENT_USER.id);
      const { error } = await SB.rpc("delete_my_account");
      if (error) throw error;
    } catch (err) {
      console.error("[settings] delete error:", err);
      setBtnLoading(btn, false);
      cancelBtn.disabled = false;
      showMsg("stDeleteMsg",
        "Could not delete account. " + (err.message || "Please try again or contact support."),
        "err");
      return;
    }

    // Success — clean local state and redirect to goodbye page
    if (window.MC_STORAGE && typeof window.MC_STORAGE.wipeAll === "function") {
      window.MC_STORAGE.wipeAll();
    }
    try { await SB.auth.signOut({ scope: "local" }); } catch (e) {}

    window.location.href = "goodbye.html";
  }

  // ── Boot ────────────────────────────────────────────────────
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
