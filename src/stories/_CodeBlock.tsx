import { useState } from 'react'

interface CodeBlockProps {
  code: string
  language?: string
}

export function CodeBlock({ code, language = 'tsx' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div
      style={{
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-default-1)',
        overflow: 'hidden',
        fontFamily: 'monospace',
        marginTop: 'var(--spacing-lg)',
      }}
    >
      {/* 헤더 */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '6px 12px',
          backgroundColor: '#2d2d2d',
          borderBottom: '1px solid #3d3d3d',
        }}
      >
        <span style={{ color: '#888', fontSize: 11, letterSpacing: '0.04em' }}>{language}</span>
        <button
          onClick={handleCopy}
          style={{
            padding: '2px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid #555',
            backgroundColor: copied ? 'var(--accent-primary)' : 'transparent',
            color: copied ? '#fff' : '#aaa',
            fontSize: 11,
            cursor: 'pointer',
            transition: 'background-color 0.15s, color 0.15s',
          }}
        >
          {copied ? '✓ 복사됨' : '복사'}
        </button>
      </div>
      {/* 코드 본문 */}
      <pre
        style={{
          margin: 0,
          padding: '12px 16px',
          overflowX: 'auto',
          fontSize: 12.5,
          lineHeight: 1.65,
          color: '#d4d4d4',
          backgroundColor: '#1e1e1e',
          whiteSpace: 'pre',
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  )
}

/** Story 내 컴포넌트 + 코드를 함께 보여주는 래퍼 */
export function WithCode({
  children,
  code,
}: {
  children: React.ReactNode
  code: string
}) {
  return (
    <div style={{ width: '100%' }}>
      {children}
      <CodeBlock code={code} />
    </div>
  )
}
