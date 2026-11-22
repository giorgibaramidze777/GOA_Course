import { useRef, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  let focusS = useRef()

  let reff = useRef()

  return (
    <>
      {/* 1. Focus Input-ზე
      შექმენი:
      - <input>
      - Focus ღილაკი
      - Remove Focus ღილაკი
      useRef-ის საშუალებით:
      - Focus-ზე დაჭერისას input ავტომატურად გააქტიურდეს.
      - Remove Focus-ზე დაჭერისას input-მა დაკარგოს აქტიურობა.
      
      2. Background Color-ის შეცვლა
      შექმენი:
      - <div>
      - სამი ღილაკი: Red, Blue, Green.
      useRef-ის საშუალებით:
      - Red-ზე დაჭერისას div-ის ფონი გახდეს წითელი.
      - Blue-ზე დაჭერისას გახდეს ლურჯი.
      - Green-ზე დაჭერისას გახდეს მწვანე.
      შენიშვნა: ორივე დავალება შეასრულე useRef-ით და არა useState-ით. */}

      <input type="text" placeholder='aiii aiiii aiiiiiii' ref={focusS} />
      <button onClick={() => {
        focusS.current.disabled = false
      }}>focus</button>
      <button onClick={() => {
        focusS.current.disabled = true
      }}>remove focus</button>


      <div ref={reff} style={ { width: '100px', height: '100px' } }>
        <button onClick={() => {
          reff.current.style.backgroundColor = 'red'
        }}>red</button>
        <button onClick={() => {
          reff.current.style.backgroundColor = 'blue'
        }}>blue</button>
        <button onClick={() => {
          reff.current.style.backgroundColor = 'green'
        }}>green</button>
      </div>
    </>
  )
}

export default App