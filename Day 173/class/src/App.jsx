import React, { useState, useMemo } from 'react';

function App() {

  // const [numbers, setNumbers] = useState([2, 3, 1, 4, 5, 2, 1, 3, 2, 1])

  // const [counter, setCounter] = useState(0)

  // const calculatedProduct = useMemo(() => {
  //   console.log(">the sum is counting again")
  //   return numbers.reduce((accumulator, current) => accumulator * current, 1)
  // }, [numbers])

  // const addRandomNumber = () => {
  //   const randomNum = Math.floor(Math.random() * 10) + 1
  //   setNumbers(prevNumbers => [...prevNumbers, randomNum])
  // }

  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 2500 },
    { id: 2, name: "Mouse", price: 80 },
    { id: 3, name: "Keyboard", price: 150 },
    { id: 4, name: "Monitor", price: 700 },
    { id: 5, name: "Headphones", price: 200 }
  ])

  const idk = useMemo(() => {
    const sum = products.reduce((a, b) => a.price + b.price, 0)
    return sum
  }, [products])

  return (
    <>
      {/* <div style={{ padding: '20px' }}>
      
      <div>
        <p>{numbers.join(', ')}</p>
        <button onClick={addRandomNumber}>click me</button>
        <p>calculate {calculatedProduct}</p>
      </div>

      <hr style={{ margin: '20px' }} />

      <div>
        <h3>counter {counter}</h3>
        <button onClick={() => setCounter(prev => prev + 1)}>click me</button>
      </div>

        useMemo gvadzlevs perfomans da ar shoba bevr renderings rom ar gadaitvirtos saiti amijtomac sjobs useMemo gamoviyenot roca ar gvinda renderingi rom moxdes
      
    </div> */}
      {/* 1. შექმენით products state, რომელშიც შეინახავთ 5 პროდუქტს. თითოეულ პროდუქტს უნდა ჰქონდეს id, name და price.

    2. შექმენით ფუნქცია, რომელიც გამოთვლის ყველა პროდუქტის საერთო ფასს (useMemo).
    
    3. useMemo დამოკიდებული უნდა იყოს მხოლოდ products state-ზე.
    
    4. დაამატეთ ღილაკი Add Product, რომელიც სიაში დაამატებს ახალ პროდუქტს შემთხვევითი სახელითა და ფასით.
    
    5. დაამატეთ ღილაკი Remove Product, რომელიც ბოლო პროდუქტს წაშლის.
    
    6. შექმენით მეორე state darkMode, რომლის საწყისი მნიშვნელობა იქნება false.
    
    7. დაამატეთ ღილაკი, რომელიც ჩართავს და გამორთავს Dark Mode-ს.
    
    8. ეკრანზე გამოიტანეთ პროდუქტების სია, თითოეული პროდუქტის ფასი და მათი საერთო ღირებულება. */}

    <button>addProduct</button>
    </>
  )
}

export default App