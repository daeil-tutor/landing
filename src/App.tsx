import Page from './pages/Page'

function App() {
  const path = window.location.pathname

  if (path === '/page') {
    return <Page />
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-family-sans)',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 'var(--text-lg)',
            fontWeight: 'var(--font-weight-semibold)',
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--spacing-sm)',
          }}
        >
          프로젝트 준비 완료
        </h1>
        <p
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
          }}
        >
          Vite 6 + React 19 + TypeScript 5 + Tailwind CSS v4
        </p>
        <p style={{ marginTop: 'var(--spacing-sm)' }}>
          <a href="/page" style={{ color: 'var(--accent-primary)' }}>/page 로 이동 →</a>
        </p>
      </div>
    </div>
  )
}

export default App
