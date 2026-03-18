// ── Rutas disponibles ─────────────────────────────────────────
// Cada ruta tiene un nombre y apunta a un archivo HTML
const routes = {
  '/':        '/src/pages/home/home.html',
  '/login':   '/src/pages/auth/auth.html',
  '/post':    '/src/pages/post/post.html',
  '/profile': '/src/pages/profile/profile.html',   // futuro
  '/chat':    '/src/pages/chat/chat.html',          // futuro
}

// ── Elemento donde se renderizan las páginas ──────────────────
const appContainer = document.getElementById('app')

// ── Cargar una página ─────────────────────────────────────────
async function loadPage(path) {
  const filePath = routes[path]

  // Si la ruta no existe, redirige al home
  if (!filePath) {
    navigateTo('/')
    return
  }

  try {
    // Muestra spinner mientras carga
    appContainer.innerHTML = `
      <div class="flex-center" style="height: 60vh;">
        <div class="spinner"></div>
      </div>
    `

    // Trae el HTML de la página
    const response = await fetch(filePath)
    const html = await response.text()
    appContainer.innerHTML = html

    // Carga el JS de la página si existe
    await loadPageScript(path)

  } catch (error) {
    appContainer.innerHTML = `
      <div class="container" style="padding-top: 40px;">
        <div class="alert alert-error">Error al cargar la página.</div>
      </div>
    `
  }
}

// ── Cargar el script JS de la página ─────────────────────────
async function loadPageScript(path) {
  const scriptMap = {
    '/':        '/src/pages/home/home.js',
    '/login':   '/src/pages/auth/auth.js',
    '/post':    '/src/pages/post/post.js',
  }

  const scriptPath = scriptMap[path]
  if (!scriptPath) return

  // Elimina el script anterior si existía
  const old = document.getElementById('page-script')
  if (old) old.remove()

  const script = document.createElement('script')
  script.id = 'page-script'
  script.type = 'module'
  script.src = scriptPath
  document.body.appendChild(script)
}

// ── Navegar a una ruta ────────────────────────────────────────
export function navigateTo(path) {
  window.history.pushState({}, '', path)
  loadPage(path)
}

// ── Inicializar el router ─────────────────────────────────────
export function initRouter() {
  // Cuando el usuario usa el botón atrás/adelante del navegador
  window.addEventListener('popstate', () => {
    loadPage(window.location.pathname)
  })

  // Interceptar clics en links internos <a href="/ruta">
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]')
    if (!link) return

    const href = link.getAttribute('href')

    // Solo intercepta links internos (que empiecen con /)
    if (href.startsWith('/')) {
      e.preventDefault()
      navigateTo(href)
    }
  })

  // Cargar la página actual al iniciar
  loadPage(window.location.pathname)
}