import './App.css'

function App() {
  // DATA ARRAYS
  const names = ['Alice', 'Bob', 'Charlie', 'Diana', 'Ethan'];
  const favoriteFoods = ['Pizza', 'Sushi', 'Tacos', 'Pasta', 'Burgers'];
  const numbers = [10, 20, 30, 40, 50];
  const animals = ['🐶', '🐱', '🐰', '🐼', '🦊'];
  const cities = ['london', 'paris', 'tokyo', 'new york', 'berlin'];
  const colors = ['red', 'blue', 'green', 'yellow', 'purple'];
  const books = ['1984', 'To Kill a Mockingbird', 'The Great Gatsby', 'Moby Dick', 'Pride and Prejudice'];
  const numArray = [54, 23, 67, 12, 2, 89, 103, 43];

  return (
    <>
      {/* Exercise 1: Names */}
      <div className="exercise-wrap">
        <h1>Exercise 1: Names</h1>
        <ul>
          {names.map((name, index) => (
            <li key={index}>{name}</li>
          ))}
        </ul>
      </div>

      {/* Exercise 2: Foods */}
      <div className="exercise-wrap">
        <h1>Exercise 2: Foods</h1>
        {favoriteFoods.map((food, index) => (
          <p key={index}>{food}</p>
        ))}
      </div>

      {/* Exercise 3: Numbers */}
      <div className="exercise-wrap">
        <h1>Exercise 3: Numbers</h1>
        <ul>
          {numbers.map((num, index) => (
            <li key={index}>{num}</li>
          ))}
        </ul>
      </div>

      {/* Exercise 4: Animal Emojis */}
      <div className="exercise-wrap">
        <h1>Exercise 4: Animals</h1>
        {animals.map((emoji, index) => (
          <div key={index}>{emoji}</div>
        ))}
      </div>

      {/* Exercise 5: Capitalizing Cities */}
      <div className="exercise-wrap">
        <h1>Exercise 5: Cities</h1>
        <ul>
          {cities.map((city, index) => (
            <li key={index}>
              {city.charAt(0).toUpperCase() + city.slice(1)}
            </li>
          ))}
        </ul>
      </div>

      {/* Exercise 6: Button Colors */}
      <div className="exercise-wrap">
        <h1>Exercise 6: Colors</h1>
        {colors.map((color, index) => (
          <button key={index} style={{
            color: color,
            margin: '5px',
            // padding: '10px',
            // color: 'white',
            // border: 'none',
            // borderRadius: '4px'
          }}>
            {color}
          </button>
        ))}
      </div>

      {/* Exercise 7: List of Books */}
      <div className="exercise-wrap">
        <h1>Exercise 7: Books</h1>
        {books.map((book, index) => (
          <h3 key={index}>{book}</h3>
        ))}
      </div>

      {/* Exercise 8: Filtering Numbers */}
      <div className="exercise-wrap">
        <h1>Exercise 8: Numbers</h1>
        <ul>
          {numArray
            .filter(num => num > 50)
            .map((num, index) => (
              <li key={index}>{num}</li>
            ))
          }
        </ul>
      </div>
    </>
  );
}

export default App;