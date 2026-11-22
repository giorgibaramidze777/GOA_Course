import { useState } from 'react'

function App() {
  const Ref = useRef(null)

  const handleClick = () => {
    Ref.current.textContent = 'Text changed!'
  }

  const Ref2 = useRef(null)

  const hide = () => {
    Ref2.current.textContent = 'display: hidden'
  }

  const boxRef = useRef(null)

  const handleHide = () => {
    if (boxRef.current) {
      boxRef.current.style.display = 'none'
    }
  }

  const handleShow = () => {
    if (boxRef.current) {
      boxRef.current.style.display = 'block'
    }
  }

  const inputRef = useRef(null)

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = ''
      inputRef.current.focus()
    }
  }

  return (
    <>
      <div>
        <p ref={Ref}>Hello World 1</p>
        <button onClick={handleClick}>change</button>
      </div>

      <div ref={boxRef}><p>hello world 2</p></div>
      <button onClick={handleHide}>Hide</button>
      <button onClick={handleShow}>Show</button>

      <div>
        <input ref={inputRef} type="text" placeholder="type something..." />
        <button onClick={handleClear}>Clear</button>
      </div>

    </>
  )

  //   1. პარაგრაფის ტექსტის შეცვლა

  //   შექმენი < p > და < button >.

  // < p > -ს მიაბი ref
  // ღილაკზე დაჭერისას პარაგრაფის ტექსტი შეიცვალოს:
  // Hello World → Text changed!


  //   2. ელემენტის დამალვა / გამოჩენა

  //   შექმენი < div > და ორი ღილაკი:

  //   Hide
  //   Show

  //   useRef - ის საშუალებით:
  //   Hide - ზე დაჭერისას div გაქრეს
  //   Show - ზე დაჭერისას ისევ გამოჩნდეს


  //   3. Input - ის გასუფთავება

  //   შექმენი:

  //   <input>
  //     Clear ღილაკი

  //     მომხმარებელმა უნდა შეძლოს ტექსტის ჩაწერა, ხოლო Clear-ზე დაჭერისას input მთლიანად უნდა გასუფთავდეს.
}

export default App
