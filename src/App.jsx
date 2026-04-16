import { useEffect, useState } from "react"

function App() {

  const [searchQuery, setSearchQuery] = useState("");
  const [searchedProducts, setSearchedProducts] = useState([]);

  //console.log(searchQuery);

  useEffect(() => {
    fetch(`http://localhost:3333/products?search=${searchQuery}`)
      .then(res => res.json())
      .then(data => setSearchedProducts(data))
      .catch(error => console.error(error))
  }, [searchQuery])

  return (
    <>
      <input type="text" onChange={event => setSearchQuery(event.target.value)} value={searchQuery} placeholder="Cerca..." />
      {
        searchQuery.trim().length > 0 && (
          <div>
            <h2>Ricerca per "{searchQuery.toLowerCase()}"</h2>
            {searchedProducts.map(product => (
              <div className="products-list" key={product.id}>
                <h4>Nome prodotto</h4>
                <p>{product.name}</p>
              </div>
            ))}
          </div>
        )}
    </>
  )
}

export default App
