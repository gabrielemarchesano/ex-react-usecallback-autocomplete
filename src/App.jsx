import { useCallback, useEffect, useState } from "react"

function App() {

  const [searchQuery, setSearchQuery] = useState("");
  const [searchedProducts, setSearchedProducts] = useState([]);

  //console.log(searchQuery);

  function debounce(callback, delay) {
    let timer;
    return (value) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        callback(value);
      }, delay)
    }
  }

  const fetchProducts = useCallback(
    debounce((query) => {
      if(!query.trim()){
        setSearchedProducts([]);
        return
      }
      
      fetch(`http://localhost:3333/products?search=${query}`)
        .then(res => res.json())
        .then(data => setSearchedProducts(data))
        .catch(error => console.error(error))
        console.log(query)
    }, 500), []);

  useEffect(() => {
    fetchProducts(searchQuery);
  }, [searchQuery])



  return (
    <>
      <input type="text" onChange={event => setSearchQuery(event.target.value)} value={searchQuery} placeholder="Cerca..." />
      {
        searchedProducts.length > 0 && (
          <div>
            <h2>Ricerca per "{searchQuery.toLowerCase()}"</h2>
            <div className="products-list">
              
              {searchedProducts.map(product => (
                <div key={product.id}>
                  <p><strong>{product.name}</strong></p>
                </div>
              ))}
            </div>
          </div>
        )}
    </>
  )
}

export default App
