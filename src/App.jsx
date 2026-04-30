import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0) // counting the number
  const [game, setGame] = useState('') // input being pushed into the state using String
  const [list, setList] = useState([]) // creation of an empty array to hold strings
  const [editingIndex, setEditingIndex] = useState(null) // tracks which item is being edited

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wishlist')) //JSON converts the string into array

    if (saved) {
      setList(saved)
      setCount(saved.length)
    } // if data exists: restore the list && update the count with length
  }, [])

  const handleEdit = (index) => {
    setEditingIndex(index) // stores the selected item's index
    setGame(list[index]) // loads selected game into input field
  }

  const handleDelete = (index) => {
    const newList = list.filter((_, i) => i !== index) // keeps everything except the clicked index

    setList(newList) // updates the state with a new list
    setCount(newList.length) // updates the count
    localStorage.setItem('wishlist', JSON.stringify(newList)) // saves updated state into local storage

    if (editingIndex === index) {
      setEditingIndex(null) // exits edit mode if deleted item was being edited
      setGame('') // clears input field
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault() // stops page from reloading entirely

    if (!game.trim()) return

    let updatedList

    if (editingIndex !== null) {
      updatedList = list.map((item, i) =>
        i === editingIndex ? game : item
      ) // replaces selected item with updated input
    } else {
      updatedList = [...list, game]
    } // copies existing array + adds new game

    updatedList.sort((a, b) => a.localeCompare(b)) // sorts from A -> Z using localeCompare

    setList(updatedList) // updates UI state
    setCount(updatedList.length)

    localStorage.setItem('wishlist', JSON.stringify(updatedList)) // saves to storage

    setGame('') // clears input field
    setEditingIndex(null) // exits edit mode
  }

  return (
    <>
      <section id="center">
        <div className="hero"></div>

        <div>
          <h1>Your Wish List ({count} games so far)</h1>

          <form onSubmit={handleSubmit}>
            <input // controlled by REACT
              type="text"
              placeholder="Game Title"
              value={game} // tied to state
              onChange={(e) => setGame(e.target.value)} // updates state as user inputs
            />
            <br />
            <button type="submit">
              {editingIndex !== null ? 'Save Edit' : 'Add Game'}
            </button>
          </form>

          <ul>
            {list.map((item, index) => ( // loops through the list
              <li key={index}>
                {item}
                <button onClick={() => handleEdit(index)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(index)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default App