import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('Sign-in is ready to connect to the Coastal Breeze account service.')
  }

  return (
    <main className="cb-account">
      <style>{`
        .cb-account{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#FAF6EF;color:#0A1931;font-family:Poppins,sans-serif}
        .cb-scene{min-height:100vh;padding:48px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;background:linear-gradient(180deg,rgba(10,25,49,.24),rgba(10,25,49,.82)),url('/images/frontview.jpg') center/cover,#0A1931}
        .cb-brand{color:#fff;font:600 19px 'Playfair Display',serif;text-decoration:none}.cb-brand small{display:block;margin-top:5px;color:#C9A227;font:10px Poppins,sans-serif;letter-spacing:.18em}
        .cb-scene-copy{max-width:470px;margin:auto 0;padding:48px 0}.cb-kicker{color:#C9A227;font-size:11px;font-weight:600;letter-spacing:.18em}
        .cb-scene h1{margin:16px 0;color:#fff;font:600 clamp(42px,5vw,66px)/1.08 'Playfair Display',serif}.cb-scene p{max-width:390px;color:rgba(255,255,255,.82);font-size:14px;line-height:1.8}
        .cb-panel{display:flex;min-height:100vh;flex-direction:column;align-items:center;justify-content:center;padding:48px 7vw 24px}.cb-card{width:min(100%,450px)}
        .cb-card h2{margin:12px 0 8px;font:600 clamp(32px,3vw,40px)/1.2 'Playfair Display',serif}.cb-description{margin:0 0 28px;color:#647084;font-size:13px;line-height:1.7}
        .cb-form{display:grid;gap:11px}.cb-form label{margin-top:7px;font-size:12px;font-weight:500}.cb-form input{width:100%;min-height:48px;padding:12px;border:1px solid #e1dfd8;border-radius:6px;background:#fff;font:13px Poppins,sans-serif}
        .cb-form input:focus{border-color:#1D4ED8;outline:3px solid rgba(29,78,216,.12)}.cb-submit{min-height:49px;margin-top:12px;border:0;border-radius:6px;background:#0A1931;color:#fff;font:500 14px Poppins,sans-serif;cursor:pointer}.cb-submit:hover{background:#1D4ED8}
        .cb-message{margin:4px 0;padding:11px 13px;border-radius:5px;background:#fff8df;color:#66500f;font-size:12px;line-height:1.6}.cb-switch{margin-top:24px;color:#647084;text-align:center;font-size:12px}.cb-switch a{color:#1D4ED8;font-weight:600;text-decoration:none}.cb-switch a:hover{color:#C9A227}.cb-legal{margin:32px 0 0;color:#8790a0;font-size:10px}
        @media(max-width:800px){.cb-account{grid-template-columns:1fr}.cb-scene{min-height:280px;padding:28px 7vw}.cb-scene-copy{margin:36px 0 8px;padding:0}.cb-scene h1{max-width:440px;margin:10px 0;font-size:39px}.cb-scene p{margin:0;font-size:13px}.cb-panel{min-height:auto;padding:45px 7vw 24px}}
        @media(max-width:460px){.cb-scene{min-height:250px}.cb-scene h1{font-size:34px}.cb-panel{padding-right:22px;padding-left:22px}}
      `}</style>
      <section className="cb-scene" aria-label="Coastal Breeze Hotel">
        <a className="cb-brand" href="/">Coastal Breeze <small>HOTEL &amp; RETREAT</small></a>
        <div className="cb-scene-copy">
          <span className="cb-kicker">YOUR COASTAL ESCAPE</span>
          <h1>Where the sea meets serenity.</h1>
          <p>Make yourself at home. Your next peaceful stay is just a few moments away.</p>
        </div>
        <span className="cb-kicker">A LITTLE MORE COAST. A LOT MORE CALM.</span>
      </section>
      <section className="cb-panel">
        <div className="cb-card">
          <span className="cb-kicker">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="cb-description">Your next relaxing getaway is waiting.</p>
          <form className="cb-form" onSubmit={handleSubmit}>
            {message && <p className="cb-message" role="status">{message}</p>}
            <label htmlFor="login-email">Email address</label>
            <input id="login-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <label htmlFor="login-password">Password</label>
            <input id="login-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            <button className="cb-submit" type="submit">Sign in</button>
          </form>
          <p className="cb-switch">New to Coastal Breeze? <a href="/register">Create an account</a></p>
        </div>
        <p className="cb-legal">© {new Date().getFullYear()} Coastal Breeze Hotel</p>
      </section>
    </main>
  )
}
