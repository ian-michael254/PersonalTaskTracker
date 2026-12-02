import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { RiArrowRightLine, RiCalendarTodoLine, RiCheckboxCircleLine, RiEyeLine, RiEyeOffLine } from '@remixicon/react'
import { APP_META } from '../data/appData'

export default function AuthPage({ mode = 'login' }) {
  const navigate = useNavigate()
  const isLogin = mode === 'login'
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  function submit(event) {
    event.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="auth-shell">
      <div className="auth-aside">
        <Link to="/login" className="auth-brand"><span className="brand-mark"><RiCalendarTodoLine size={20} /></span><span className="brand-name">{APP_META.name}</span></Link>
        <div className="auth-aside-copy">
          <p className="eyebrow eyebrow-light">A calmer way to work</p>
          <h1 className="auth-display">Make room for the work that matters.</h1>
          <p>Taskflow keeps your next actions close, your priorities visible, and your workspace pleasantly quiet.</p>
        </div>
        <div className="auth-checks"><span><RiCheckboxCircleLine size={18} /> No clutter, just tasks</span><span><RiCheckboxCircleLine size={18} /> Built for focused weeks</span></div>
      </div>
      <div className="auth-main">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand"><span className="brand-mark"><RiCalendarTodoLine size={20} /></span><span className="brand-name">{APP_META.name}</span></div>
          <p className="eyebrow">{isLogin ? 'Welcome back' : 'Start simply'}</p>
          <h2 className="auth-title">{isLogin ? 'Log in to your workspace.' : 'Create your workspace.'}</h2>
          <p className="auth-description">{isLogin ? 'Pick up where you left off.' : 'A clear place for the work that moves the week forward.'}</p>
          <form className="auth-form" onSubmit={submit}>
            {!isLogin && <label className="field"><span>Your name</span><input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Ian Michael" /></label>}
            <label className="field"><span>Email address</span><input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
            <label className="field"><span>Password</span><span className="password-field"><input required type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="••••••••" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}</button></span></label>
            <button type="submit" className="button button-primary button-full">{isLogin ? 'Log in' : 'Create account'} <RiArrowRightLine size={18} /></button>
          </form>
          <p className="auth-switch">{isLogin ? 'New to Taskflow?' : 'Already have an account?'} <Link to={isLogin ? '/signup' : '/login'}>{isLogin ? 'Create an account' : 'Log in'}</Link></p>
        </div>
      </div>
    </div>
  )
}
