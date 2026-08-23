import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
      <style>{`
        .home {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          text-align: center;
          padding: 24px;
        }

        .home h1 {
          font-size: 40px;
          margin-bottom: 12px;
        }

        .home p {
          color: #a9b6ac;
          margin-bottom: 32px;
        }

        .home-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .button {
          display: inline-block;
          padding: 12px 24px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
        }

        .button-primary {
          background-color: #c9a24b;
          color: #0e1f1a;
        }

        .button-secondary {
          background-color: transparent;
          border: 1px solid #c9a24b;
          color: #c9a24b;
        }

        .features {
          display: flex;
          gap: 48px;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 48px;
          text-align: left;
        }

        .feature-block {
          max-width: 280px;
        }

        .feature-block h2 {
          font-size: 16px;
          color: #c9a24b;
          margin-bottom: 12px;
        }

        .feature-block ul {
          list-style: disc;
          padding-left: 20px;
          color: #a9b6ac;
          font-size: 14px;
          line-height: 1.8;
        }
      `}</style>

      <main className="home">
        <h1>Waypoint</h1>
        <p>Plan trips with friends, or decide where to eat right now — all in one place.</p>

        <div className="home-actions">
          <Link to="/login" className="button button-secondary">Log In</Link>
          <Link to="/signup" className="button button-primary">Sign Up</Link>
        </div>

        <section className="features">
          <div className="feature-block">
            <h2>Trip Planner</h2>
            <ul>
              <li>Plan trips manually or let AI build an itinerary for you</li>
              <li>Invite friends to plan together in real time</li>
              <li>Vote on activities as a group</li>
              <li>Track shared expenses and settle up easily</li>
              <li>Keep everyone's contact and plans in one shared space</li>
            </ul>
          </div>

          <div className="feature-block">
            <h2>Quick Decide</h2>
            <ul>
              <li>Can't decide where to eat? Start a session in seconds</li>
              <li>Share a link — friends join instantly, no account needed</li>
              <li>Everyone swipes yes or no on nearby places</li>
              <li>The group's top pick is chosen automatically</li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}