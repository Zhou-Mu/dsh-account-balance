window.__ModuleLoader__.load({
  id: '@local/dsh-account-balance',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'accountBalance'
    const POLL_INTERVAL_MS = 30_000
    const RESUME_FRESHNESS_MS = 5_000
    const EMPTY_WALLETS = Object.freeze([])

    const en = {
      title: 'Account balance',
      label: 'Balance',
      bonus: 'Bonus',
      refresh: 'Refresh balance',
      refreshing: 'Refreshing balance',
      openUsage: 'Open usage page',
      backToHarness: 'Back to DeepSeek Harness',
      platformFailed: 'Could not complete the operation. Try again.',
      platformRetry: 'Retry',
      stale: 'Update failed · showing the last balance. Click to retry',
      loading: 'Loading…',
      unavailable: 'Unavailable',
    }
    const zh = {
      title: '账户余额',
      label: '余额',
      bonus: '赠金',
      refresh: '刷新余额',
      refreshing: '正在刷新余额',
      openUsage: '点击查询用量',
      backToHarness: '返回 DeepSeek Harness',
      platformFailed: '操作未完成，请重试',
      platformRetry: '重试',
      stale: '更新失败 · 当前显示上次余额，点击重试',
      loading: '读取中…',
      unavailable: '暂不可用',
    }
    const ja = {
      title: 'アカウント残高',
      label: '残高',
      bonus: 'ボーナス',
      refresh: '残高を更新',
      refreshing: '残高を更新中',
      openUsage: '使用量ページを開く',
      backToHarness: 'DeepSeek Harness に戻る',
      platformFailed: '操作を完了できませんでした。再試行してください。',
      platformRetry: '再試行',
      stale: '更新に失敗 · 前回の残高を表示中。クリックして再試行',
      loading: '読み込み中…',
      unavailable: '利用できません',
    }
    const es = {
      title: 'Saldo de la cuenta',
      label: 'Saldo',
      bonus: 'Bono',
      refresh: 'Actualizar saldo',
      refreshing: 'Actualizando saldo',
      openUsage: 'Abrir la página de uso',
      backToHarness: 'Volver a DeepSeek Harness',
      platformFailed: 'No se pudo completar la operación. Intentar otra vez.',
      platformRetry: 'Reintentar',
      stale: 'Error de actualización · se muestra el último saldo. Haz clic para reintentar',
      loading: 'Cargando…',
      unavailable: 'No disponible',
    }
    const fr = {
      title: 'Solde du compte',
      label: 'Solde',
      bonus: 'Bonus',
      refresh: 'Actualiser le solde',
      refreshing: 'Actualisation du solde',
      openUsage: 'Ouvrir la page d’utilisation',
      backToHarness: 'Retour à DeepSeek Harness',
      platformFailed: "Impossible de terminer l'opération. Essayer à nouveau.",
      platformRetry: 'Réessayer',
      stale: 'Échec de la mise à jour · dernier solde affiché. Cliquez pour réessayer',
      loading: 'Chargement…',
      unavailable: 'Indisponible',
    }
    const de = {
      title: 'Kontoguthaben',
      label: 'Guthaben',
      bonus: 'Bonus',
      refresh: 'Guthaben aktualisieren',
      refreshing: 'Guthaben wird aktualisiert',
      openUsage: 'Nutzungsseite öffnen',
      backToHarness: 'Zurück zu DeepSeek Harness',
      platformFailed: 'Der Vorgang konnte nicht abgeschlossen werden. Versuchen Sie es erneut.',
      platformRetry: 'Erneut versuchen',
      stale: 'Aktualisierung fehlgeschlagen · letztes Guthaben wird angezeigt. Zum Wiederholen klicken',
      loading: 'Wird geladen…',
      unavailable: 'Nicht verfügbar',
    }
    const ru = {
      title: 'Баланс аккаунта',
      label: 'Баланс',
      bonus: 'Бонус',
      refresh: 'Обновить баланс',
      refreshing: 'Обновление баланса',
      openUsage: 'Открыть страницу использования',
      backToHarness: 'Вернуться к DeepSeek Harness',
      platformFailed: 'Не удалось завершить операцию. Попробуйте еще раз.',
      platformRetry: 'Повторить',
      stale: 'Не удалось обновить · показан прошлый баланс. Нажмите, чтобы повторить',
      loading: 'Загрузка…',
      unavailable: 'Недоступно',
    }
    const pt = {
      title: 'Saldo da conta',
      label: 'Saldo',
      bonus: 'Bônus',
      refresh: 'Atualizar saldo',
      refreshing: 'Atualizando saldo',
      openUsage: 'Abrir página de uso',
      backToHarness: 'Voltar para DeepSeek Harness',
      platformFailed: 'Não foi possível concluir a operação. Tente novamente.',
      platformRetry: 'Tentar novamente',
      stale: 'Falha na atualização · exibindo o último saldo. Clique para tentar novamente',
      loading: 'Carregando…',
      unavailable: 'Indisponível',
    }

    // The strip is an additive sidebar-footer entry directly above the account
    // launcher (the avatar row). It is a plain inline row: no surface, frame,
    // gradient, or shadow. Colors come only from DSH theme tokens.
    const css = `
.dsab-wrap {
  flex: 1 1 auto;
  min-width: 0;
  padding: 6px 2px;
}
.dsab-card {
  container-type: inline-size;
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 28px;
  padding: 1px 4px 1px 8px;
  border: 0;
  border-radius: var(--dsw-radius-md, 10px);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-variant-numeric: tabular-nums;
}
@media (hover: hover) {
  .dsab-card:hover {
    background-color: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsab-link {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}
.dsab-link:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.dsab-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  color: var(--dsw-alias-brand-primary);
}
.dsab-icon > svg {
  display: block;
  width: 12.5px;
  height: 12.5px;
}
.dsab-title {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0;
  white-space: nowrap;
}
.dsab-refresh {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.9;
  cursor: pointer;
  transition: opacity 120ms ease, color 120ms ease;
}
.dsab-refresh::after {
  position: absolute;
  inset: -2px;
  content: '';
}
.dsab-refresh > svg {
  display: block;
  width: 13px;
  height: 13px;
}
@media (hover: hover) {
  .dsab-refresh:hover {
    color: var(--dsw-alias-label-primary);
    opacity: 1;
  }
}
.dsab-refresh[data-stale='true'] {
  color: var(--dsw-alias-state-warn-primary);
  opacity: 1;
}
@media (hover: hover) {
  .dsab-refresh[data-stale='true']:hover {
    color: var(--dsw-alias-state-warn-primary);
  }
}
.dsab-refresh:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
  opacity: 1;
}
.dsab-refresh[disabled] {
  cursor: default;
}
.dsab-refresh[data-refreshing='true'] > svg {
  animation: dsab-spin 900ms linear infinite;
}
@keyframes dsab-spin {
  to { transform: rotate(360deg); }
}
.dsab-value {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-size: clamp(13px, 6.2cqi, 14px);
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsab-value[data-kind='text'] {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0;
}
.dsab-value[data-kind='error'] {
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0;
}
.dsab-usage-overlay {
  position: fixed;
  inset: 0;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
}
html[data-windows-titlebar] .dsab-usage-overlay {
  padding-top: var(--dsh-windows-titlebar-height);
}
.dsab-usage-header {
  flex: none;
  box-sizing: border-box;
  height: 48px;
  padding: 6px 16px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  -webkit-app-region: initial;
}
.dsab-usage-controls {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-top: 5px;
}
.dsab-usage-traffic {
  display: none;
  flex: none;
  width: 60.667px;
  height: 14px;
}
html[data-platform='darwin'] .dsab-usage-traffic {
  display: block;
}
.dsab-usage-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-sizing: border-box;
  height: 28px;
  padding: 0 6px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dsab-usage-back > svg {
  display: block;
  width: 16px;
  height: 16px;
}
@media (hover: hover) {
  .dsab-usage-back:hover {
    background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
    color: var(--dsw-alias-label-primary);
  }
}
.dsab-usage-back:focus-visible,
.dsab-usage-retry:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.dsab-usage-viewport {
  position: relative;
  flex: 1;
  min-height: 0;
  color: var(--dsw-alias-label-secondary);
}
.dsab-usage-status {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  background: var(--dsw-alias-bg-base);
}
.dsab-usage-failure {
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  line-height: 22px;
  text-align: center;
}
.dsab-usage-retry {
  box-sizing: border-box;
  height: 32px;
  min-width: 58px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
}
@media (hover: hover) {
  .dsab-usage-retry:hover {
    background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, var(--dsw-alias-bg-layer-1));
  }
}
.dsab-usage-spinner {
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border: 2px solid color-mix(in srgb, var(--dsw-alias-label-secondary) 22%, transparent);
  border-top-color: var(--dsw-alias-label-secondary);
  border-radius: 50%;
  animation: dsab-spin 1s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .dsab-refresh { transition: none; }
  .dsab-refresh[data-refreshing='true'] > svg { animation: none; }
  .dsab-usage-spinner { animation: none; }
}
`

    /**
     * Parse a non-empty decimal string, including scientific notation, into
     * an exact sign/digits/exponent form. The Host validates Platform amounts,
     * so this is only a defensive guard around formatting.
     */
    function parseDecimal(input) {
      if (typeof input !== 'string') return null
      const match = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(input.trim())
      if (match === null) return null
      const whole = match[2] || ''
      const fraction = match[3] || match[4] || ''
      const digits = (whole + fraction).replace(/^0+/, '')
      if (digits === '') return { negative: false, digits: '0', exponent: 0 }
      const explicitExponent = match[5] === undefined ? 0 : Number(match[5])
      if (!Number.isSafeInteger(explicitExponent)) return null
      const exponent = explicitExponent - fraction.length
      if (!Number.isSafeInteger(exponent) || exponent > 4096 || exponent < -4096) return null
      return { negative: match[1] === '-', digits, exponent }
    }

    function groupThousands(integer) {
      return integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    }

    /** Format an integer count of cents, padding the fractional part and grouping digits. */
    function formatCents(centsDigits) {
      const padded = (centsDigits || '').padStart(3, '0')
      const integer = padded.slice(0, -2).replace(/^0+(?=\d)/, '')
      return `${groupThousands(integer)}.${padded.slice(-2)}`
    }

    /** Truncate a non-negative exact decimal toward zero to cents. */
    function truncateToCents(parsed) {
      const shift = parsed.exponent + 2
      if (shift >= 0) return parsed.digits + '0'.repeat(shift)
      const keep = parsed.digits.length + shift
      return keep > 0 ? parsed.digits.slice(0, keep) : ''
    }

    /** Round a non-negative exact decimal half up to cents. */
    function roundToCents(parsed) {
      const shift = parsed.exponent + 2
      if (shift >= 0) return parsed.digits + '0'.repeat(shift)
      const dropped = -shift
      if (dropped > parsed.digits.length) return ''
      if (dropped === parsed.digits.length) return parsed.digits[0] >= '5' ? '1' : ''
      const kept = parsed.digits.slice(0, parsed.digits.length - dropped)
      const next = parsed.digits.charAt(parsed.digits.length - dropped)
      return next >= '5' ? (BigInt(kept) + 1n).toString() : kept
    }

    /**
     * Platform Web currency formatting, matching DSH's Account settings:
     * two decimals, digit grouping, positive amounts truncated to cents,
     * positive sub-cent amounts as "<0.01", and a minimum magnitude of 0.01
     * for negative amounts. The raw balance is never converted to a float.
     */
    function formatBalance(amount, symbol) {
      const parsed = parseDecimal(amount)
      if (parsed === null) return null
      if (parsed.digits === '0') return `${symbol}0.00`
      if (parsed.negative) {
        if (truncateToCents(parsed) === '') return `-${symbol}0.01`
        return `-${symbol}${formatCents(roundToCents(parsed))}`
      }
      if (truncateToCents(parsed) === '') return `<${symbol}0.01`
      return `${symbol}${formatCents(truncateToCents(parsed))}`
    }

    function cleanWallets(input) {
      if (!Array.isArray(input)) return null
      const wallets = []
      for (const wallet of input) {
        if (wallet === null || typeof wallet !== 'object') return null
        if (wallet.currency !== 'CNY' && wallet.currency !== 'USD') return null
        if (typeof wallet.balance !== 'string' || parseDecimal(wallet.balance) === null) return null
        wallets.push(Object.freeze({ currency: wallet.currency, balance: wallet.balance }))
      }
      return wallets.length === 0 ? EMPTY_WALLETS : Object.freeze(wallets)
    }

    function isPositiveAmount(amount) {
      const parsed = parseDecimal(amount)
      return parsed !== null && parsed.digits !== '0' && !parsed.negative
    }

    function formatWalletList(wallets) {
      const amounts = wallets.map(wallet => formatBalance(
        wallet.balance,
        wallet.currency === 'CNY' ? '¥' : '$',
      )).filter(amount => amount !== null)
      return amounts.length === 0 ? null : amounts.join(' + ')
    }

    const LOADING_REVEAL_MS = 180
    const BALANCE_TIMEOUT_MS = 12_000

    function getOptionalService(ctx, key) {
      if (typeof ctx.get !== 'function') return undefined
      try { return ctx.get(key) } catch { return undefined }
    }

    /** The Desktop preload bridge used by official embedded Platform pages.
     * Ordinary Web clients do not expose it and use a normal new-tab link. */
    function getPlatformBridge() {
      try {
        if (typeof window === 'undefined') return undefined
        const bridge = window.dshPlatform
        if (bridge
          && typeof bridge.open === 'function'
          && typeof bridge.setBounds === 'function'
          && typeof bridge.close === 'function') return bridge
      } catch { /* treat an unavailable bridge as the Web case */ }
      return undefined
    }

    /**
     * Resolve the account Remote at call time. Namespace access stays on
     * `ctx.remote.account`; the associated Cordis key changed from
     * `remote.account` to `remote:account` in 0.4, so both lookup keys are
     * accepted here instead of making activation depend on one spelling.
     */
    function resolveAccountApi(ctx) {
      try {
        const direct = ctx.remote && ctx.remote.account
        if (direct && typeof direct.getBalance === 'function') return direct
      } catch { /* fall through to explicit service lookup */ }
      for (const key of ['remote:account', 'remote.account']) {
        const service = getOptionalService(ctx, key)
        if (service && typeof service.getBalance === 'function') return service
      }
      return undefined
    }

    /** Resolve the same account Remote for the usage link, independent of its
     * balance method so a partial future API still lets the link work. */
    function resolveUsageApi(ctx) {
      try {
        const direct = ctx.remote && ctx.remote.account
        if (direct && typeof direct.getState === 'function') return direct
      } catch { /* fall through to explicit service lookup */ }
      for (const key of ['remote:account', 'remote.account']) {
        const service = getOptionalService(ctx, key)
        if (service && typeof service.getState === 'function') return service
      }
      return undefined
    }

    /** Accept only ordinary HTTP(S) links without embedded credentials. The URL
     * itself comes from the Host; this guard keeps a malformed reply harmless. */
    function safeUsageUrl(input) {
      if (typeof input !== 'string' || input.length === 0) return null
      try {
        const url = new URL(input)
        if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
        if (url.username !== '' || url.password !== '') return null
        return url.href
      } catch {
        return null
      }
    }

    /** Account settings already holds the live AccountView; reuse its
     * Host-provided link when present, without depending on that plugin. */
    function readCachedUsageUrl(ctx) {
      const accountUi = getOptionalService(ctx, 'accountUi')
      if (!accountUi || typeof accountUi.getSnapshot !== 'function') return null
      try {
        const snapshot = accountUi.getSnapshot()
        return safeUsageUrl(snapshot && snapshot.view && snapshot.view.links && snapshot.view.links.usageUrl)
      } catch {
        return null
      }
    }

    /**
     * Prefer Account settings' client identity helper while it is available.
     * The same metadata is built locally if that optional service is absent,
     * so a layout or settings refactor cannot prevent the balance from loading.
     */
    function buildClientMetadata(ctx) {
      let locale = 'en'
      try {
        const localeSnapshot = ctx.locale.getSnapshot()
        if (typeof localeSnapshot.active === 'string') locale = localeSnapshot.active
      } catch { /* use the neutral locale */ }

      const accountUi = getOptionalService(ctx, 'accountUi')
      if (accountUi && typeof accountUi.clientMetadata === 'function') {
        try {
          const metadata = accountUi.clientMetadata(locale)
          if (metadata && typeof metadata.version === 'string' && metadata.version.length > 0
            && typeof metadata.locale === 'string'
            && typeof metadata.timezoneOffsetSeconds === 'number') return metadata
        } catch { /* fall back to the same public request metadata shape */ }
      }

      let version = '0.0.0'
      try {
        const clientVersion = typeof process !== 'undefined' && process.env
          ? process.env.DSH_CLIENT_VERSION : undefined
        if (typeof clientVersion === 'string' && clientVersion.length > 0) version = clientVersion
      } catch { /* keep a valid neutral client version */ }
      return {
        version,
        locale,
        timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
      }
    }

    /** Bound one balance read so a stalled transport cannot disable the refresh
     * control forever. The underlying Remote call remains owned by the client. */
    function withTimeout(promise, timeoutMs) {
      let timer
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => { reject(new Error('account balance request timed out')) }, timeoutMs)
      })
      return Promise.race([promise, timeout]).finally(() => { clearTimeout(timer) })
    }

    /**
     * Own the balance reads without requiring a particular DSH release or the
     * Account settings plugin to be mounted. Account UI events are optional
     * invalidation hints; the account Remote's result is the source of truth.
     * Late results are ignored after account changes and plugin disposal.
     */
    function createBalanceController(ctx) {
      let snapshot = Object.freeze({
        phase: 'idle',
        wallets: EMPTY_WALLETS,
        bonusWallets: EMPTY_WALLETS,
        refreshing: false,
        stale: false,
        usageUrl: readCachedUsageUrl(ctx) || '',
        usageOpen: false,
      })
      const listeners = new Set()
      let generation = 0
      let disposed = false
      let inFlight = null
      let lastAttemptAt = 0
      let revealTimer = null
      let usageSeq = 0
      let usageInFlight = null

      function publish(next) {
        snapshot = Object.freeze(next)
        for (const listener of [...listeners]) listener()
      }

      function state(phase, refreshing = false, stale = false, usageOpen = snapshot.usageOpen) {
        return {
          phase,
          wallets: EMPTY_WALLETS,
          bonusWallets: EMPTY_WALLETS,
          refreshing,
          stale,
          usageUrl: snapshot.usageUrl,
          usageOpen,
        }
      }

      function cancelReveal() {
        if (revealTimer !== null) {
          clearTimeout(revealTimer)
          revealTimer = null
        }
      }

      /**
       * Do not flash "loading" for the common signed-out case: the hidden
       * checking state becomes visible only if the first read takes a moment.
       */
      function revealAfterDelay(expectedGeneration) {
        cancelReveal()
        revealTimer = setTimeout(() => {
          revealTimer = null
          if (!disposed && generation === expectedGeneration && snapshot.phase === 'checking') {
            publish({ ...snapshot, phase: 'loading', refreshing: true, stale: false })
          }
        }, LOADING_REVEAL_MS)
      }

      function showChecking() {
        if (snapshot.phase !== 'checking') publish(state('checking'))
        if (snapshot.refreshing) publish({ ...snapshot, refreshing: false, stale: false })
        revealAfterDelay(generation)
      }

      function beginCheck() {
        if (snapshot.phase === 'idle' || snapshot.phase === 'error') showChecking()
      }

      function failCheck() {
        cancelReveal()
        if (snapshot.phase !== 'ready') publish(state('error'))
        // Keep the last successful amount, but make the failure visible on the
        // refresh control instead of presenting stale data as current.
        else publish({ ...snapshot, refreshing: false, stale: true })
      }

      /** Load the Host-provided usage link independently from the balance. A
       * link failure never hides or invalidates a readable balance. */
      function loadUsageUrl() {
        if (disposed) return Promise.resolve('')
        if (usageInFlight !== null) return usageInFlight
        const cached = readCachedUsageUrl(ctx)
        if (cached !== null && cached !== snapshot.usageUrl) publish({ ...snapshot, usageUrl: cached })
        const api = resolveUsageApi(ctx)
        if (api === undefined) return Promise.resolve(snapshot.usageUrl)
        const seq = ++usageSeq
        const request = (async () => {
          let next = ''
          try {
            const result = await api.getState()
            if (result && result.ok === true) {
              next = safeUsageUrl(result.value && result.value.links && result.value.links.usageUrl) || ''
            }
          } catch { /* keep the last known URL or try the cached link below */ }
          if (disposed || seq !== usageSeq) return snapshot.usageUrl
          if (next === '') next = readCachedUsageUrl(ctx) || ''
          if (next !== '' && next !== snapshot.usageUrl) publish({ ...snapshot, usageUrl: next })
          return snapshot.usageUrl
        })()
        usageInFlight = request
        void request.finally(() => { if (usageInFlight === request) usageInFlight = null })
        return request
      }

      /** Used only when the user clicks before the background link read landed. */
      async function resolveUsageUrl() {
        if (disposed) return ''
        if (snapshot.usageUrl !== '') return snapshot.usageUrl
        await loadUsageUrl()
        if (snapshot.usageUrl !== '') return snapshot.usageUrl
        const cached = readCachedUsageUrl(ctx)
        if (cached !== null) {
          publish({ ...snapshot, usageUrl: cached })
          return cached
        }
        return ''
      }

      function refresh(options = {}) {
        const force = options.force === true
        const minAgeMs = options.minAgeMs || 0
        if (disposed) return
        if (snapshot.usageUrl === '') void loadUsageUrl()
        if (inFlight !== null) {
          // A newer refresh request must not be lost while an older read is
          // finishing; retire that reply and immediately start a fresh read.
          if (force) inFlight.superseded = true
          return
        }
        const now = Date.now()
        if (!force && now - lastAttemptAt < minAgeMs) return
        lastAttemptAt = now
        beginCheck()
        if (!snapshot.refreshing) publish({ ...snapshot, refreshing: true })

        const flight = { generation, superseded: false }
        inFlight = flight
        void (async () => {
          let value
          try {
            const account = resolveAccountApi(ctx)
            if (account !== undefined) {
              const result = await withTimeout(account.getBalance(buildClientMetadata(ctx)), BALANCE_TIMEOUT_MS)
              if (result === null || typeof result !== 'object') value = undefined
              else if (result.ok !== true) value = undefined
              else value = result.value
            }
          } catch {
            value = undefined
          }

          if (disposed || generation !== flight.generation || flight.superseded) return

          if (value === undefined) {
            failCheck()
            return
          }
          if (value === null) {
            cancelReveal()
            if (snapshot.phase !== 'idle' || snapshot.refreshing) publish(state('idle'))
            return
          }
          if (typeof value !== 'object' || value.status !== 'ready') {
            failCheck()
            return
          }

          const wallets = cleanWallets(value.value)
          const bonusWallets = cleanWallets(value.bonusWallets)
          // Never turn malformed wallet data into a manufactured zero balance.
          if (wallets === null || bonusWallets === null) {
            failCheck()
            return
          }
          cancelReveal()
          publish({
            phase: 'ready',
            wallets,
            // Match Account settings: the bonus reading appears only while
            // the account actually holds positive granted credit.
            bonusWallets: bonusWallets.filter(wallet => isPositiveAmount(wallet.balance)),
            refreshing: false,
            stale: false,
            usageUrl: snapshot.usageUrl,
            usageOpen: snapshot.usageOpen,
          })
        })().finally(() => {
          if (inFlight === flight) inFlight = null
          if (flight.superseded && !disposed && flight.generation === generation) {
            refresh({ force: true })
          }
        })
      }

      function retire() {
        // Retire every request from the previous account lifetime. The result
        // may still resolve, but it can no longer reach the visible snapshot.
        generation += 1
        inFlight = null
        usageSeq += 1
        usageInFlight = null
        cancelReveal()
      }

      /**
       * Account UI lifecycle events are optional integration, not a hard
       * dependency. They make login/sign-out and top-up refreshes immediate.
       */
      function accountChanged(accountState, reset) {
        if (disposed || reset !== true) return
        const signedIn = accountState !== undefined && accountState !== null
          && accountState.failed !== true
          && accountState.view !== undefined
          && accountState.view !== null
          && accountState.view.status === 'credential-stored'
        retire()
        lastAttemptAt = 0
        if (!signedIn) {
          if (snapshot.phase !== 'idle' || snapshot.refreshing || snapshot.usageOpen) publish(state('idle', false, false, false))
          return
        }
        void loadUsageUrl()
        showChecking()
        refresh({ force: true })
      }

      function start() {
        if (disposed) return
        lastAttemptAt = 0
        void loadUsageUrl()
        refresh({ force: true })
      }

      /** Desktop embedded usage view state; Web never sets this flag. */
      function openUsageView() {
        if (disposed || snapshot.usageOpen) return
        publish({ ...snapshot, usageOpen: true })
      }

      function closeUsageView() {
        if (disposed || !snapshot.usageOpen) return
        publish({ ...snapshot, usageOpen: false })
      }

      const timer = setInterval(() => {
        if (document.visibilityState === 'visible') {
          refresh({ minAgeMs: POLL_INTERVAL_MS - 1_000 })
        }
      }, POLL_INTERVAL_MS)
      const onVisibilityChange = () => {
        if (document.visibilityState === 'visible') refresh({ minAgeMs: RESUME_FRESHNESS_MS })
      }
      document.addEventListener('visibilitychange', onVisibilityChange)

      function dispose() {
        if (disposed) return
        disposed = true
        generation += 1
        inFlight = null
        usageSeq += 1
        usageInFlight = null
        cancelReveal()
        clearInterval(timer)
        document.removeEventListener('visibilitychange', onVisibilityChange)
        listeners.clear()
      }

      return {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        start,
        refresh,
        resolveUsageUrl,
        openUsageView,
        closeUsageView,
        accountChanged,
        dispose,
      }
    }

    function WalletIcon() {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: 15,
        height: 15,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.3,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
      },
      h('rect', { x: 2.1, y: 3.6, width: 11.8, height: 9.4, rx: 2.3 }),
      h('path', { d: 'M2.1 6.35A2.75 2.75 0 0 1 4.85 3.6h6.5' }),
      h('path', { d: 'M10.15 6.85h3.75v3.2h-3.75a1.6 1.6 0 0 1 0-3.2Z' }),
      h('circle', { cx: 11.15, cy: 8.45, r: 0.55, fill: 'currentColor', stroke: 'none' }))
    }

    function RefreshIcon() {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: 14,
        height: 14,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.3,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
      },
      h('path', { d: 'M13.2 6.7A5.35 5.35 0 1 0 13 10.2' }),
      h('path', { d: 'M13.3 3.3v3.5H9.8' }))
    }

    function WarningIcon() {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: 13,
        height: 13,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.3,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
      },
      h('path', { d: 'M8 2.3 14.1 12.8H1.9L8 2.3Z' }),
      h('path', { d: 'M8 6.2v3.2' }),
      h('circle', { cx: 8, cy: 11.1, r: 0.55, fill: 'currentColor', stroke: 'none' }))
    }

    function BackIcon() {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: 16,
        height: 16,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
      },
      h('path', { d: 'M10.2 3.4 5.6 8l4.6 4.6' }))
    }

    /** Full-window chrome around the shared Desktop Platform view. The native
     * child is owned by Electron; this layer only supplies the return control,
     * focus handling, and load-failure feedback, as the official usage page does. */
    function UsageLayer({ bridge, t, controller }) {
      const layer = React.useRef(null)
      const back = React.useRef(null)
      const viewport = React.useRef(null)
      const previousFocus = React.useRef(null)
      const [attempt, setAttempt] = React.useState(0)
      const [status, setStatus] = React.useState('loading')

      React.useEffect(() => {
        previousFocus.current = document.activeElement
        if (back.current && typeof back.current.focus === 'function') back.current.focus()
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            if (typeof event.stopPropagation === 'function') event.stopPropagation()
            controller.closeUsageView()
            return
          }
          if (event.key !== 'Tab') return
          const root = layer.current
          if (!root) return
          const target = document.activeElement
          const focusable = Array.from(root.querySelectorAll('button:not([disabled])'))
          if (focusable.length === 0) {
            event.preventDefault()
            return
          }
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          const inside = typeof root.contains === 'function' && root.contains(target)
          if (!inside) {
            event.preventDefault()
            ;(event.shiftKey ? last : first).focus()
          } else if (event.shiftKey && target === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && target === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => {
          document.removeEventListener('keydown', onKeyDown, true)
          const prior = previousFocus.current
          if (prior && typeof prior.focus === 'function' && prior.isConnected !== false) {
            try { prior.focus() } catch { /* the opener may have unmounted */ }
          }
        }
      }, [controller])

      React.useEffect(() => {
        const element = viewport.current
        if (!element) return undefined
        let closed = false
        const bounds = () => {
          const rect = element.getBoundingClientRect()
          return { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
        }
        const fail = () => { if (!closed) setStatus('failed') }
        setStatus('loading')
        let opening
        try {
          opening = Promise.resolve(bridge.open('usage', bounds()))
        } catch {
          fail()
          return () => { closed = true }
        }
        opening.then(() => { if (!closed) setStatus('loaded') }, fail)
        let observer
        if (typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(() => {
            if (closed) return
            try {
              void Promise.resolve(bridge.setBounds(bounds())).catch(fail)
            } catch {
              fail()
            }
          })
          observer.observe(element)
        }
        return () => {
          closed = true
          if (observer !== undefined) observer.disconnect()
          try {
            void Promise.resolve(bridge.close()).catch(() => {
              // Window teardown may remove the IPC receiver before React unmounts.
            })
          } catch { /* the bridge is already gone */ }
        }
      }, [bridge, attempt])

      return h('div', {
        ref: layer,
        className: 'dsab-usage-overlay',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': t('openUsage'),
        'data-shortcut-modal': 'platform',
        'data-balance-usage': '',
      },
      h('header', { className: 'dsab-usage-header', 'data-window-drag': '' },
        h('div', { className: 'dsab-usage-controls' },
          h('span', { className: 'dsab-usage-traffic', 'aria-hidden': true }),
          h('button', {
            ref: back,
            type: 'button',
            className: 'dsab-usage-back',
            onClick: () => { controller.closeUsageView() },
          }, h(BackIcon), t('backToHarness')))),
      h('div', { ref: viewport, className: 'dsab-usage-viewport' },
        status !== 'loaded' && h('div', {
          className: 'dsab-usage-status',
          role: 'status',
          'aria-label': status === 'loading' ? t('loading') : undefined,
        },
        status === 'failed'
          ? [
              h('span', { key: 'failure', className: 'dsab-usage-failure' }, t('platformFailed')),
              h('button', {
                key: 'retry',
                type: 'button',
                className: 'dsab-usage-retry',
                onClick: () => { setAttempt(value => value + 1) },
              }, t('platformRetry')),
            ]
          : h('span', { key: 'spinner', className: 'dsab-usage-spinner', 'aria-hidden': true }))))
    }

    function UsageOverlay({ t, controller }) {
      const snapshot = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot)
      if (!snapshot.usageOpen) return null
      const bridge = getPlatformBridge()
      if (bridge === undefined) return null
      return h(UsageLayer, { bridge, t, controller })
    }

    function AccountBalanceCard({ wide, t, controller }) {
      const snapshot = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot)
      // Rail mode has no room for a readable balance; signing out stays silent.
      if (!wide || snapshot.phase === 'idle' || snapshot.phase === 'checking') return null

      const ready = snapshot.phase === 'ready'
      const main = ready ? formatWalletList(snapshot.wallets) : null
      const bonus = ready ? formatWalletList(snapshot.bonusWallets) : null

      let kind = 'amount'
      let display = main
      if (display === null) {
        if (ready) {
          kind = 'text'
          display = '—'
        } else if (snapshot.phase === 'error') {
          kind = 'error'
          display = t('unavailable')
        } else {
          kind = 'text'
          display = t('loading')
        }
      }

      const refreshing = snapshot.refreshing
      const stale = ready && snapshot.stale === true
      const summary = ready && main !== null
        ? `${t('label')} ${main}${bonus !== null ? ` · ${t('bonus')} ${bonus}` : ''}`
        : undefined
      const usageUrl = typeof snapshot.usageUrl === 'string' ? snapshot.usageUrl : ''
      const usageLabel = `${summary ?? t('title')} · ${t('openUsage')}`
      const nativePlatform = getPlatformBridge()
      const refreshLabel = refreshing ? t('refreshing') : stale ? t('stale') : t('refresh')
      const RefreshOrWarningIcon = stale && !refreshing ? WarningIcon : RefreshIcon
      const openUsage = (event) => {
        if (nativePlatform !== undefined) {
          if (event && typeof event.preventDefault === 'function') event.preventDefault()
          controller.openUsageView()
          return
        }
        if (usageUrl !== '') return
        if (event && typeof event.preventDefault === 'function') event.preventDefault()
        void controller.resolveUsageUrl().then((url) => {
          if (url !== '' && typeof window !== 'undefined') {
            window.open(url, '_blank', 'noopener,noreferrer')
          }
        })
      }
      const onUsageKeyDown = (event) => {
        if (usageUrl === '' && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          openUsage(event)
        }
      }

      return h('div', { className: 'dsab-wrap' },
        h('section', {
          className: 'dsab-card',
          'data-avatar-balance': '',
          'data-state': snapshot.phase,
          'data-stale': stale ? 'true' : undefined,
          role: 'group',
          'aria-label': summary ?? t('title'),
          'aria-busy': snapshot.phase === 'loading' || refreshing ? true : undefined,
          title: summary,
        },
        h('a', {
          className: 'dsab-link',
          href: usageUrl || undefined,
          target: '_blank',
          rel: 'noopener noreferrer',
          role: usageUrl ? undefined : 'link',
          tabIndex: usageUrl ? undefined : 0,
          'aria-label': usageLabel,
          title: usageLabel,
          'data-open-usage': '',
          onClick: openUsage,
          onKeyDown: onUsageKeyDown,
        },
          h('span', { className: 'dsab-icon', 'aria-hidden': true }, h(WalletIcon)),
          h('span', { className: 'dsab-title' }, t('label')),
          h('span', { className: 'dsab-value', 'data-kind': kind }, display)),
        h('button', {
          type: 'button',
          className: 'dsab-refresh',
          'data-refresh-balance': '',
          'data-refreshing': refreshing ? 'true' : 'false',
          'data-stale': stale && !refreshing ? 'true' : 'false',
          'aria-label': refreshLabel,
          title: refreshLabel,
          disabled: refreshing,
          onClick: () => { controller.refresh({ force: true }) },
        }, h(RefreshOrWarningIcon))))
    }

    return {
      // Only stable base services are hard dependencies. The account namespace,
      // Account settings' accountUi face, and the sidebar slot are resolved at
      // call time or through slots.inject so optional parts can disappear
      // without rejecting the plugin at activation.
      inject: ['slots', 'locale', 'remote'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, { en, zh, ja, es, fr, de, ru, pt }),
          'account-balance: locale',
        )
        ctx.effect(() => {
          const style = document.createElement('style')
          style.setAttribute('data-dsh-account-balance-style', '')
          style.textContent = css
          document.head.appendChild(style)
          return () => { style.remove() }
        }, 'account-balance: styles')

        const controller = createBalanceController(ctx)
        ctx.effect(() => () => { controller.dispose() }, 'account-balance: balance lifetime')
        ctx.on('account-ui/change', (state, reset) => { controller.accountChanged(state, reset) })
        ctx.on('account-ui/refresh', () => { controller.refresh({ force: true }) })

        // Additive list slot directly above the sidebar account launcher.
        // The owner hides footer actions in the collapsed rail. order 10 keeps
        // this compact row adjacent to the launcher if other footer actions appear.
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'account-balance-card',
          order: 10,
          locale: NS,
          inject: () => ({ controller }),
        }, AccountBalanceCard))

        // Desktop usage page, mirroring the official Settings → Usage action.
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'account-balance-usage',
          order: 60,
          locale: NS,
          inject: () => ({ controller }),
        }, UsageOverlay))

        controller.start()
      },
    }
  },
})
