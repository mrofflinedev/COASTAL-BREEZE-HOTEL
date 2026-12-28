import { useState } from 'react'

export default function Profile() {
  const [profile, setProfile] = useState({ firstName: '', lastName: '', email: '', phone: '' })
  const [message, setMessage] = useState('')

  function updateField(event) {
    setProfile({ ...profile, [event.target.name]: event.target.value })
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Your profile details are ready to connect to the Coastal Breeze account service.')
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
        .cb-card h2{margin:12px 0 8px;font:600 clamp(32px,3vw,40px)/1.2 'Playfair Display',serif}.cb-description{margin:0 0 25px;color:#647084;font-size:13px;line-height:1.7}
        .cb-form{display:grid;gap:10px}.cb-form label{margin-top:6px;font-size:12px;font-weight:500}.cb-form input{width:100%;min-height:47px;padding:12px;border:1px solid #e1dfd8;border-radius:6px;background:#fff;font:13px Poppins,sans-serif}
        .cb-form input:focus{border-color:#1D4ED8;outline:3px solid rgba(29,78,216,.12)}.cb-submit{min-height:49px;margin-top:12px;border:0;border-radius:6px;background:#0A1931;color:#fff;font:500 14px Poppins,sans-serif;cursor:pointer}.cb-submit:hover{background:#1D4ED8}
        .cb-message{margin:4px 0;padding:10px 12px;border-radius:5px;background:#fff8df;color:#66500f;font-size:12px;line-height:1.6}.cb-legal{margin:32px 0 0;color:#8790a0;font-size:10px}
        .cb-signout{display:block;margin:14px auto 0;padding:8px 12px;color:#647084;font:500 12px Poppins,sans-serif;text-decoration:none}.cb-signout:hover{color:#1D4ED8}
        @media(max-width:800px){.cb-account{grid-template-columns:1fr}.cb-scene{min-height:280px;padding:28px 7vw}.cb-scene-copy{margin:36px 0 8px;padding:0}.cb-scene h1{max-width:440px;margin:10px 0;font-size:39px}.cb-scene p{margin:0;font-size:13px}.cb-panel{min-height:auto;padding:45px 7vw 24px}}
        @media(max-width:460px){.cb-scene{min-height:250px}.cb-scene h1{font-size:34px}.cb-panel{padding-right:22px;padding-left:22px}}
      `}</style>
      <section className="cb-scene" aria-label="Coastal Breeze Hotel">
        <a className="cb-brand" href="/">Coastal Breeze <small>HOTEL &amp; RETREAT</small></a>
        <div className="cb-scene-copy">
          <span className="cb-kicker">YOUR COASTAL ESCAPE</span>
          <h1>A stay that feels like yours.</h1>
          <p>Keep your details close and make every visit feel a little more like coming home.</p>
        </div>
        <span className="cb-kicker">HERE’S TO YOUR NEXT GETAWAY</span>
      </section>
      <section className="cb-panel">
        <div className="cb-card">
          <span className="cb-kicker">YOUR ACCOUNT</span>
          <h2>Your profile</h2>
          <p className="cb-description">Review and update your personal details.</p>
          <form className="cb-form" onSubmit={handleSubmit}>
            {message && <p className="cb-message" role="status">{message}</p>}
            <div className="cb-row">
              <div><label htmlFor="profile-first-name">First name</label><input id="profile-first-name" name="firstName" autoComplete="given-name" value={profile.firstName} onChange={updateField} required /></div>
              <div><label htmlFor="profile-last-name">Last name</label><input id="profile-last-name" name="lastName" autoComplete="family-name" value={profile.lastName} onChange={updateField} required /></div>
            </div>
            <label htmlFor="profile-email">Email address</label>
            <input id="profile-email" name="email" type="email" autoComplete="email" value={profile.email} onChange={updateField} required />
            <label htmlFor="profile-phone">Phone number <span aria-hidden="true">(optional)</span></label>
            <input id="profile-phone" name="phone" type="tel" autoComplete="tel" value={profile.phone} onChange={updateField} />
            <button className="cb-submit" type="submit">Save changes</button>
          </form>
          <a className="cb-signout" href="/login">Return to sign in</a>
        </div>
        <p className="cb-legal">© {new Date().getFullYear()} Coastal Breeze Hotel</p>
      </section>
    </main>
  )
}