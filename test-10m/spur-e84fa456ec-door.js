;(() => {
  if (window.spurReady) return
  const btn = document.createElement('button'),
    frame = document.createElement('iframe'),
    queue = []
  let near = '',
    loaded = false,
    station = '',
    title = '',
    waits = {},
    join = ''
  btn.hidden = frame.hidden = true
  btn.style.cssText =
    'position:fixed;bottom:19%;left:50%;transform:translateX(-50%);border-radius:12px;background:#ffbc46;color:#282437;border:3px solid #282437;box-shadow:0 4px #282437;padding:10px 18px;font:900 16px system-ui;cursor:pointer;z-index:101'
  frame.title = 'Crude Crew'
  frame.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:5000;background:transparent'
  document.body.append(btn, frame)
  const send = (op, data) => {
    if (frame.src) frame.contentWindow.postMessage({ op, data }, location.origin)
  }
  // the game a friend waits for at this machine ("darts" = both kinds of darts), '' = nobody
  const waitsAt = (g) =>
    (g === 'darts' ? ['darts', 'clock'] : [g]).find((x) => Object.hasOwn(waits, x)) || ''
  function label() {
    const w = waitsAt(near)
    btn.textContent = title ? 'E  ·  ' + (w ? 'Join ' + waits[w] + '  ·  ' : '') + title : ''
  }
  function enter() {
    send('connected', window.spurConnected)
    send('waits', waits)
    if (join) send('join', join)
    else send('station', station)
  }
  function exit() {
    frame.hidden = true
    station = ''
    window.spurState = ''
    window.spurStation = ''
    window.spurFast = ''
    window.spurPixels = null
    document.querySelector('#canvas').focus()
    btn.hidden = !near
  }
  Object.assign(window, {
    spurReady: true,
    spurStation: '',
    spurState: '',
    spurPixels: null,
    spurProjection: '',
    spurConnected: false,
    spurPending: false,
    spurFast: '',
    spurNear(raw) {
      ;[near, title = ''] = raw.split('|')
      const key = near
      btn.hidden = !key || !frame.hidden
      label()
      if (station && station !== near) {
        send('close')
        exit()
      }
    },
    spurWaits(raw) {
      waits = JSON.parse(raw)
      label()
      if (loaded) send('waits', waits)
    },
    spurDrain() {
      const x = queue.shift() || ''
      window.spurPending = queue.length > 0
      return x
    },
    spurReceive(s) {
      send('packet', s)
    },
  })
  function open() {
    if (!near || !frame.hidden) return
    station = near
    join = window.spurConnected ? waitsAt(near) : ''
    window.spurStation = near
    document.exitPointerLock?.()
    if (!frame.src) frame.src = 'spur-e84fa456ec.html'
    frame.hidden = false
    frame.focus()
    btn.hidden = true
    if (loaded) enter()
  }
  btn.onclick = open
  // 21.12.: publish keeps only the newest builds. A game tab opened before a newer publish loses its
  // build folder, and the saloon page (loaded on the first E) was a GitHub 404. Then load it from
  // the newest build instead (same game protocol).
  let retried = false
  frame.addEventListener('load', () => {
    if (loaded || retried) return
    let ok = false
    try {
      ok = /Dusty Spur/.test(frame.contentDocument?.title || '')
    } catch (e) {}
    if (ok) return
    retried = true
    fetch('../latest.txt?' + Date.now(), { cache: 'no-store' })
      .then((r) => (r.ok ? r.text() : ''))
      .then((t) => {
        t = t.trim()
        if (/^play-[0-9]+$/.test(t)) frame.src = '../' + t + '/spur-e84fa456ec.html'
      })
      .catch(() => {})
  })
  window.addEventListener(
    'keydown',
    (e) => {
      if (
        near &&
        frame.hidden &&
        e.code === 'KeyE' &&
        !e.repeat &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !/INPUT|TEXTAREA/.test(e.target.tagName)
      ) {
        e.preventDefault()
        e.stopImmediatePropagation()
        open()
      }
    },
    true,
  )
  window.addEventListener('message', (e) => {
    if (e.source !== frame.contentWindow || e.origin !== location.origin) return
    const { op, data } = e.data || {}
    if (op === 'exit') exit()
    if (op === 'packet' && typeof data === 'string' && data.length <= 14000) {
      if (queue.length > 18) queue.splice(0, 1)
      queue.push(data)
      window.spurPending = true
    }
    if (op === 'ready') {
      loaded = true
      if (station) enter()
      else send('connected', window.spurConnected)
    }
  })
  setInterval(() => {
    if (loaded) send('connected', window.spurConnected)
  }, 450)
})()
