
import { useState } from 'react'
import './App.css'
import BusinessInput from './BusinessInput'
import CompetitorAnalysis from './CompetitorAnalysis'
import CustomerReviewAnalysis from './CustomerReviewAnalysis'
import MarketGapDiscovery from './MarketGapDiscovery'
import LocationRecommendation from './LocationRecommendation'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const menuItems = [
    'Dashboard',
    'Business Input',
    'Competitor Analysis',
    'Customer Review Analysis',
    'Market Gap Discovery',
    'Location Recommendation',
    'Financial Feasibility',
    'Business Risk Assessment',
    'Final Recommendations'
  ]

  function showPage(page) {
    setActivePage(page)
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>BizAdvisor AI</h2>
        <p className="menu-title">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => (
            <a
              href="#"
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={(event) => {
                event.preventDefault()
                showPage(item)
              }}
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="main-content">

        {activePage === 'Dashboard' && (
          <>
            <header className="topbar">
              <div>
                <h1>Business Dashboard</h1>
                <p>Discover and evaluate business opportunities with AI</p>
              </div>
              <span className="user">Entrepreneur</span>
            </header>

            <section className="welcome">
              <h2>Welcome to BizAdvisor AI!</h2>
              <p>
                Make smarter business decisions using data-driven insights.
              </p>
            </section>

            <section className="cards">

              <div className="card" onClick={() => showPage('Business Input')}>
                <h3>Business Opportunities</h3>
                <h2>Explore</h2>
                <p>Discover potential business ideas</p>
              </div>

              <div className="card" onClick={() => showPage('Competitor Analysis')}>
                <h3>Competitor Analysis</h3>
                <h2>Analyze</h2>
                <p>Understand your local competition</p>
              </div>

              <div className="card" onClick={() => showPage('Financial Feasibility')}>
                <h3>Financial Feasibility</h3>
                <h2>Evaluate</h2>
                <p>Estimate costs and profitability</p>
              </div>

              <div className="card" onClick={() => showPage('Business Risk Assessment')}>
                <h3>Business Risk</h3>
                <h2>Assess</h2>
                <p>Identify possible business risks</p>
              </div>

            </section>

            <section className="info-section">
              <h2>How your business analysis works</h2>
              <p>
                Enter your business details to begin analyzing opportunities.
              </p>
              <button onClick={() => showPage('Business Input')}>
                Start Business Analysis
              </button>
            </section>
          </>
        )}

        {activePage === 'Business Input' && <BusinessInput />}

        {activePage === 'Competitor Analysis' && <CompetitorAnalysis />}

        {activePage === 'Customer Review Analysis' && <CustomerReviewAnalysis />}
        {activePage === 'Market Gap Discovery' && <MarketGapDiscovery />}
        {activePage === 'Location Recommendation' && <LocationRecommendation />}
        {activePage !== 'Dashboard' &&
          activePage !== 'Business Input' &&
          activePage !== 'Competitor Analysis' && 
          activePage !== 'Customer Review Analysis' &&
          activePage !== 'Market Gap Discovery' &&
          activePage !== 'Location Recommendation' &&(
            <section className="info-section">
              <h1>{activePage}</h1>
              <p>
                Welcome to the {activePage} module.
              </p>
              <p>We will develop this module step by step.</p>
              <button onClick={() => showPage('Dashboard')}>
                Back to Dashboard
              </button>
            </section>
          )}

      </main>
    </div>
  )
}

export default App
