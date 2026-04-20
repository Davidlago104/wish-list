import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [game, setGame] = useState('')
  const [list, setList] = useState([])
  // Future feature: sorting order
  // const [ascending, setAscending] = useState(true)

  // loads from localStorage when the component mounts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wishlist'))
    if (saved) {
      setList(saved)
      setCount(saved.length)
    }
  }, [])

  const handleDelete = (index) => {
    const newList = list.filter((_, i) => i !== index)

    setList(newList)
    setCount(newList.length)
    localStorage.setItem('wishlist', JSON.stringify(newList))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!game.trim()) return

    const updatedList = [...list, game].sort((a, b) => a.localeCompare(b))

    console.log(updatedList)
    setList(updatedList)
    setCount(updatedList.length)

    localStorage.setItem('wishlist', JSON.stringify(updatedList))

    setGame('')
  }

  return (
    <>
      <section id="center">
        <div className="hero"></div>

        <div>
          <h1>Your Wish List</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Game Title"
              value={game}
              onChange={(e) => setGame(e.target.value)}
            />
            <br />
            <button type="submit">Add Game</button>
          </form>

          <ul>
            {list.map((item, index) => (
              <li key={index}>{item}<button onClick={() => {handleDelete(index)
            }}>
              Delete
            </button></li>
            ))}
  

          </ul>
        </div>

        {/* <button
          className="counter"
          onClick={() => (`You have ${count} items in your wish list!`)}
        >
          Your total wish list items: {count}
        </button> */}
        // Future feature: toggle sorting order
        {/* <button onClick={() => setAscending(!ascending)}>
          Sort: {ascending ? 'A → Z' : 'Z → A'}
        </button> */}
        
      </section>
    </>
  )
}

export default App