import { useState } from 'react'

function App() {
  // useState stores our data - display is what shows on screen, darkMode toggles the theme
  const [display, setDisplay] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  // Called when a number or operator button is clicked
  const handleButton = (value) => {
    setDisplay(display + value)
  }

  // Called when = is clicked - eval() calculates the math string
  const handleEquals = () => {
    try {
      setDisplay(String(eval(display)))
    } catch {
      setDisplay('Error')
    }
  }

  // Called when C is clicked - resets display to empty
  const handleClear = () => {
    setDisplay('')
  }

  // Our button layout - numbers and operators
  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '=', '+'
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: darkMode ? '#1a1a1a' : '#f0f0f0',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'Arial'
    }}>
      <div style={{
        background: darkMode ? '#333' : '#fff',
        borderRadius: '16px',
        padding: '24px',
        width: '260px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
      }}>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            marginBottom: '12px',
            padding: '6px 12px',
            borderRadius: '20px',
            border: 'none',
            background: darkMode ? '#555' : '#ddd',
            color: darkMode ? '#fff' : '#000',
            cursor: 'pointer',
            width: '100%'
          }}>
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

        {/* Display screen */}
        <div style={{
          background: darkMode ? '#222' : '#e8e8e8',
          color: darkMode ? '#00ff88' : '#000',
          padding: '12px',
          borderRadius: '8px',
          fontSize: '24px',
          textAlign: 'right',
          marginBottom: '16px',
          minHeight: '48px',
          wordBreak: 'break-all'
        }}>
          {display || '0'}
        </div>

        {/* Button grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px'
        }}>
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => btn === '=' ? handleEquals() : handleButton(btn)}
              style={{
                padding: '16px',
                fontSize: '18px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                background: btn === '=' ? '#00cc66' :
                            ['+','-','*','/'].includes(btn) ? (darkMode ? '#555' : '#ddd') :
                            darkMode ? '#444' : '#f5f5f5',
                color: btn === '=' ? '#fff' : darkMode ? '#fff' : '#000',
                fontWeight: 'bold'
              }}>
              {btn}
            </button>
          ))}
        </div>

        {/* Clear button */}
        <button
          onClick={handleClear}
          style={{
            marginTop: '10px',
            width: '100%',
            padding: '14px',
            fontSize: '18px',
            borderRadius: '8px',
            border: 'none',
            background: '#ff4444',
            color: '#fff',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
          C (Clear)
        </button>
      </div>
    </div>
  )
}

export default App