
import { useState, useRef } from 'react'
import './LocationRecommendation.css'

function LocationRecommendation() {
  const countryRef = useRef(null)
  const stateRef = useRef(null)
  const cityRef = useRef(null)
  const areaRef = useRef(null)
  const businessRef = useRef(null)
  const budgetRef = useRef(null)

  const [country, setCountry] = useState('')
  const [state, setState] = useState('')
  const [city, setCity] = useState('')
  const [area, setArea] = useState('')
  const [businessType, setBusinessType] = useState('')
  const [budget, setBudget] = useState('')
  const [demand, setDemand] = useState('Medium')
  const [competition, setCompetition] = useState('Medium')
  const [accessibility, setAccessibility] = useState('Good')
  const [rent, setRent] = useState('Medium')
  const [analyzed, setAnalyzed] = useState(false)
  const [score, setScore] = useState(0)

  function handleEnter(event, nextRef) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      nextRef.current?.focus()
    }
  }

  function analyzeLocation() {
    if (!country.trim() || !state.trim() || !city.trim() ||
        !area.trim() || !businessType.trim() || !budget.trim()) {
      alert('Please fill in all required fields.')
      return
    }

    let total = 0

    total += demand === 'High' ? 30 : demand === 'Medium' ? 20 : 10
    total += competition === 'Low' ? 30 : competition === 'Medium' ? 20 : 10
    total += accessibility === 'Excellent' ? 20 : accessibility === 'Good' ? 15 : 5
    total += rent === 'Low' ? 20 : rent === 'Medium' ? 15 : 5

    setScore(total)
    setAnalyzed(true)
  }

  return (
    <div className="location-page">

      <div className="location-header">
        <h1>Location Recommendation</h1>
        <p>Find suitable locations for your business based on regional market conditions.</p>
      </div>

      <div className="location-form">

        <div className="location-section-heading">
          <h2>Business Location Details</h2>
          <p>Enter your preferred region and business information.</p>
        </div>

        <div className="location-grid">

          <div className="location-field">
            <label>Country <span>*</span></label>
            <input
              ref={countryRef}
              value={country}
              onChange={e => {setCountry(e.target.value); setAnalyzed(false)}}
              onKeyDown={e => handleEnter(e, stateRef)}
              placeholder="Example: India"
            />
          </div>

          <div className="location-field">
            <label>State / Province <span>*</span></label>
            <input
              ref={stateRef}
              value={state}
              onChange={e => {setState(e.target.value); setAnalyzed(false)}}
              onKeyDown={e => handleEnter(e, cityRef)}
              placeholder="Example: Andhra Pradesh"
            />
          </div>

          <div className="location-field">
            <label>City <span>*</span></label>
            <input
              ref={cityRef}
              value={city}
              onChange={e => {setCity(e.target.value); setAnalyzed(false)}}
              onKeyDown={e => handleEnter(e, areaRef)}
              placeholder="Example: Nellore"
            />
          </div>

          <div className="location-field">
            <label>Area / Locality <span>*</span></label>
            <input
              ref={areaRef}
              value={area}
              onChange={e => {setArea(e.target.value); setAnalyzed(false)}}
              onKeyDown={e => handleEnter(e, businessRef)}
              placeholder="Example: Magunta Layout"
            />
          </div>

          <div className="location-field">
            <label>Business Category <span>*</span></label>
            <input
              ref={businessRef}
              value={businessType}
              onChange={e => {setBusinessType(e.target.value); setAnalyzed(false)}}
              onKeyDown={e => handleEnter(e, budgetRef)}
              placeholder="Example: Restaurant"
            />
          </div>

          <div className="location-field">
            <label>Available Budget <span>*</span></label>
            <input
              ref={budgetRef}
              type="number"
              min="1"
              value={budget}
              onChange={e => {setBudget(e.target.value); setAnalyzed(false)}}
              onKeyDown={e => handleEnter(e, null)}
              placeholder="Enter your budget"
            />
          </div>

        </div>

        <div className="location-section-heading analysis-heading">
          <h2>Location Evaluation</h2>
          <p>Provide estimated details about the selected area.</p>
        </div>

        <div className="location-grid">

          <div className="location-field">
            <label>Customer Demand</label>
            <select value={demand} onChange={e => {setDemand(e.target.value); setAnalyzed(false)}}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <div className="location-field">
            <label>Competitor Density</label>
            <select value={competition} onChange={e => {setCompetition(e.target.value); setAnalyzed(false)}}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div className="location-field">
            <label>Accessibility</label>
            <select value={accessibility} onChange={e => {setAccessibility(e.target.value); setAnalyzed(false)}}>
              <option>Excellent</option>
              <option>Good</option>
              <option>Poor</option>
            </select>
          </div>

          <div className="location-field">
            <label>Estimated Rent</label>
            <select value={rent} onChange={e => {setRent(e.target.value); setAnalyzed(false)}}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

        </div>

        <button className="location-button" onClick={analyzeLocation}>
          Analyze Location
        </button>

      </div>

      {analyzed && (
        <div className="location-results">

          <h2>Location Analysis Results</h2>

          <div className="location-summary">
            <span>SELECTED LOCATION</span>
            <h3>{area}, {city}, {state}, {country}</h3>
            <p>Business Category: {businessType}</p>
            <p>Available Budget: {budget}</p>
          </div>

          <div className="location-score">
            <span>LOCATION SUITABILITY SCORE</span>
            <h2>{score}/100</h2>
            <p>
              {score >= 75
                ? 'Promising based on the details entered.'
                : score >= 50
                ? 'Moderately suitable based on the details entered.'
                : 'Further evaluation is recommended.'}
            </p>
          </div>

          <div className="location-result-grid">
            <div className="location-result-card">
              <h3>Customer Demand</h3>
              <p>{demand}</p>
            </div>

            <div className="location-result-card">
              <h3>Competitor Density</h3>
              <p>{competition}</p>
            </div>

            <div className="location-result-card">
              <h3>Accessibility</h3>
              <p>{accessibility}</p>
            </div>

            <div className="location-result-card">
              <h3>Estimated Rent</h3>
              <p>{rent}</p>
            </div>
          </div>

          <div className="location-note">
            <strong>Note:</strong> This is a preliminary score calculated from
            your selected evaluation levels. It is not based on live business
            or geographic data yet. Actual recommendations will require
            regional datasets and location API integration.
          </div>

        </div>
      )}

    </div>
  )
}

export default LocationRecommendation
