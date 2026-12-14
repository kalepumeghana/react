// import Navbar from './components/Navbar'
// import Footer from './components/Footer'
// import Home from './components/Home'

// export default function App() {
//   let name = "Meghana"
//   let loc = "Sklm"

//   return (
//     <div>
//       <Navbar />
//       <Home age="22" />
//       <Footer />
//     </div>
//   )
// }


// import { useState } from 'react'
// export default function App() {
//   const [count, setCount] = useState(0)

//   const incCount = () => {
//     setCount(prev => prev + 1)
//     setCount(prev => prev + 1)
//     setCount(prev => prev + 1)
//   }

//   const decCount = () => {
//     if (count > 0) {
//       setCount(count - 1)
//     }
//   }

//   return (
//     <div>
//       <h1>{count}</h1>

//       <button onClick={decCount}>-</button>
//       <button onClick={incCount}>+</button>
//     </div>
//   )
// }


import { useState } from 'react'

export default function App() {

  const [count, setCount] = useState(0)
  const [value, setValue] = useState("")
  const [flag, setFlag] = useState(false)

  const incCount = () => {
    setCount(prev => prev + 1)
  }

  const decCount = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <div>

      <p>{value}</p>
      <input type="text" onChange={(e) => setValue(e.target.value)} />

      <div></div>

      <input type={flag ? "text" : "password"} />
      <p onClick={() => setFlag(!flag)}>
        {flag ? "hide" : "show"} password
      </p>

      <h1>{count}</h1>

      <button onClick={decCount}>-</button>
      <button onClick={incCount}>+</button>
    </div>
  )
}