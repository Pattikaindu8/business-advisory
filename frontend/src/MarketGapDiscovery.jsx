
import { useState, useRef } from 'react'
import './MarketGapDiscovery.css'

function MarketGapDiscovery() {
  const businessRef = useRef(null)
  const complaintsRef = useRef(null)
  const servicesRef = useRef(null)

  const [businessType, setBusinessType] = useState('')
  const [complaints, setComplaints] = useState('')
  const [services, setServices] = useState('')
  const [analyzed, setAnalyzed] = useState(false)

  const complaintList = complaints
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)

  const serviceList = services
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)

  function handleEnter(event, nextRef) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      nextRef.current?.focus()
    }
  }

  function discoverGaps() {
    if (!businessType.trim()) {
      alert('Please enter the business category.')
      businessRef.current?.focus()
      return
    }

    if (!complaints.trim()) {
      alert('Please enter customer complaints.')
      complaintsRef.current?.focus()
      return
    }

    if (!services.trim()) {
      alert('Please enter existing services.')
      servicesRef.current?.focus()
      return
    }

    setAnalyzed(true)
  }

  return (
    <div className="market-gap-page">

      <div className="market-gap-header">
        <div>
          <h1>Market Gap Discovery</h1>
          <p>
            Identify unmet customer needs and discover new business opportunities.
          </p>
        </div>
        <div className="gap-header-tag">MARKET ANALYSIS</div>
      </div>

      <div className="gap-form">

        <div className="gap-section-heading">
          <h2>Business Market Information</h2>
          <p>Enter the following details to analyze market opportunities.</p>
        </div>

        <div className="gap-field">
          <label>Business Category <span>*</span></label>
          <input
            ref={businessRef}
            type="text"
            value={businessType}
            onChange={e => {
              setBusinessType(e.target.value)
              setAnalyzed(false)
            }}
            onKeyDown={e => handleEnter(e, complaintsRef)}
            placeholder="Example: Restaurant"
          />
        </div>

        <div className="gap-field">
          <label>Common Customer Complaints <span>*</span></label>
          <textarea
            ref={complaintsRef}
            value={complaints}
            onChange={e => {
              setComplaints(e.target.value)
              setAnalyzed(false)
            }}
            onKeyDown={e => handleEnter(e, servicesRef)}
            placeholder="Example: High prices, slow delivery, poor service"
            rows="4"
          />
          <small>Separate complaints using commas. Press Enter to move to the next field.</small>
        </div>

        <div className="gap-field">
          <label>Services Currently Available <span>*</span></label>
          <textarea
            ref={servicesRef}
            value={services}
            onChange={e => {
              setServices(e.target.value)
              setAnalyzed(false)
            }}
            placeholder="Example: Dine-in, takeaway, home delivery"
            rows="4"
          />
          <small>Separate available services using commas.</small>
        </div>

        <button className="discover-button" onClick={discoverGaps}>
          Discover Market Gaps
        </button>

      </div>

      {analyzed && (
        <div className="gap-results">

          <div className="results-header">
            <h2>Market Gap Analysis Results</h2>
            <span>Analysis Completed</span>
          </div>

          <div className="gap-category">
            <span>BUSINESS CATEGORY</span>
            <h3>{businessType}</h3>
          </div>

          <div className="gap-result-grid">

            <div className="gap-card">
              <h3>Customer Needs and Complaints</h3>
              <ul>
                {complaintList.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="gap-card">
              <h3>Existing Market Services</h3>
              <ul>
                {serviceList.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

          </div>

          <div className="gap-card opportunity">
            <h3>Potential Business Opportunities</h3>
            <ul>
              {complaintList.map((item, index) => (
                <li key={index}>
                  <strong>Opportunity {index + 1}</strong>
                  <p>Explore offering an improved solution for {item}.</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="gap-note">
            <strong>Note:</strong> These are preliminary opportunities based
            on the information entered. Actual customer and market data should
            be used to validate these findings.
          </div>

        </div>
      )}

    </div>
  )
}

export default MarketGapDiscovery
