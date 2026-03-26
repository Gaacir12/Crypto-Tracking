import React, {  useEffect, useState } from 'react'

import { CryptoCard } from '../components/CryptoCard'
import { Link } from 'react-router'
import fetchCryptos from '../api/coinGecko'

const Home = () => {

  const [cryptoList, setCryptoList] = useState([])
  const [filteredList, setFilteredList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('market_cap_rank')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchCryptoData()
  }, [])

  useEffect(() => {
    filteredAndSort()
  }, [sortBy, cryptoList, searchQuery]);

  const fetchCryptoData = async () => {
    try {
      const data = await fetchCryptos()
      setCryptoList(data)
    } catch (error) {
      console.error('Error fetching crypto data:', error)
    } finally {
      setIsLoading(false)
    }
  }
  const filteredAndSort = () => {
    let filtered = cryptoList.filter(crypto => crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) || crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()))
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'price':
          return a.current_price - b.current_price
        case 'price_desc':
          return b.current_price - a.current_price
        case 'change':
          return b.price_change_percentage_24h - a.price_change_percentage_24h
        case 'market-cap':
          return b.market_cap - a.market_cap
        default:
          return a.market_cap_rank - b.market_cap_rank
      }
    })
    setFilteredList(filtered)
   
  }

  return (
    <Link to={`/coin/${crypto.id}`} style={{textDecoration:"none"}}>
    <div className='app'>
        <header className='header'>
            <div className='header-content'>
                <div className='logo-section'>
                    <h1>Som Crypto</h1>
                    <p>Your one-stop shop for all things crypto</p>
                </div>
                <div className='search-section'>
                    <input type="text" placeholder="Search cryptocurrencies..." className='search-input' onChange={(e)=> setSearchQuery(e.target.value) } value={searchQuery}/>

                </div>
            </div>
        </header>
        <div className='controls'>
            <div className='filter-group'>
                <label >Sort by:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                   
                    <option value="market_cap_rank">Rank</option>
                    <option value="name">Name</option>
                    <option value="price">Price (Low to High)</option>
                    <option value="price_desc">Price (High to Low)</option>
                    <option value="change">24h Change</option>
                    <option value="market-cap">Market Cap</option>
                </select>
            </div>
            <div className='view-toggle'>
                <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}>
                    Grid
                </button>
                <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')}>
                    List
                </button>
            </div>
        </div>


      {isLoading ? (
        <div className='loading'>
          <div className='spinner'></div>
          <p>Loading crypto data ...</p>
        </div>
      ) : (
        <div className={`crypto-container ${viewMode === 'grid' ? 'grid' : 'list'}`}>
          {filteredList.map((crypto) => (
            <CryptoCard key={crypto.id} crypto={crypto} />
          ))}
        </div>
      )}
    </div>
    </Link>
  )
}

export default Home