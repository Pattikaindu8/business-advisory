
import { useState } from 'react'
import './CompetitorAnalysis.css'

function CompetitorAnalysis() {
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [competitors, setCompetitors] = useState([])
  const [searched, setSearched] = useState(false)

  function handleSearch(event) {
    event.preventDefault()

    setCompetitors([
      {
        name: 'ABC Business',
        rating: '4.2 / 5',
        price: '₹200 - ₹500',
        service: 'Quality products and customer service'
      },
      {
        name: 'XYZ Business',
        rating: '4.0 / 5',
        price: '₹300 - ₹600',
        service: 'Affordable products and fast service'
      },
      {
        name: 'City Business',
        rating: '3.8 / 5',
        price: '₹150 - ₹400',
        service: 'Budget-friendly products'
      }
    ])

    setSearched(true)
  }

  return (
    <div className="competitor-page">
      <h1>Competitor Analysis</h1>
      <p>Analyze competing businesses in your preferred location.</p>

      <form className="competitor-form" onSubmit={handleSearch}>
        <label>Business Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select category</option>
          <option>Restaurant</option>
          <option>Retail Shop</option>
          <option>Educational Institute</option>
          <option>Healthcare</option>
          <option>Technology</option>
          <option>Other</option>
        </select>

        <label>Preferred Location</label>
        <input
          type="text"
          placeholder="Enter city or area"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <button type="submit">Analyze Competitors</button>
      </form>

      {searched && (
        <div className="competitor-results">
          <h2>Competitor Results</h2>
          <p>
            Category: {category} | Location: {location}
          </p>

          <div className="competitor-cards">
            {competitors.map((item, index) => (
              <div className="competitor-card" key={index}>
                <h3>{item.name}</h3>
                <p><strong>Rating:</strong> {item.rating}</p>
                <p><strong>Average Price:</strong> {item.price}</p>
                <p><strong>Services:</strong> {item.service}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CompetitorAnalysis
