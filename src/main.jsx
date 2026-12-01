import React, { Component } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

class AppErrorBoundary extends Component {
  state={error:null}
  static getDerivedStateFromError(error){return {error}}
  render(){
    if(this.state.error){
      return <div style={{minHeight:'100vh',padding:'32px',background:'#171614',color:'#f4ead7',fontFamily:'system-ui'}}>
        <div style={{maxWidth:'760px',margin:'60px auto',padding:'28px',border:'1px solid #5d4b35',borderRadius:'14px',background:'#24211c'}}>
          <div style={{fontSize:'12px',letterSpacing:'2px',opacity:.7}}>LIFE RPG · RECOVERY MODE</div>
          <h1>The realm hit an unexpected error</h1>
          <p>Your save data has not been deleted. The error below will help us repair the exact problem.</p>
          <pre style={{whiteSpace:'pre-wrap',fontSize:'13px',lineHeight:1.5,opacity:.85}}>{String(this.state.error?.stack||this.state.error?.message||this.state.error)}</pre>
          <button onClick={()=>location.reload()} style={{marginTop:'16px',padding:'10px 16px',cursor:'pointer'}}>Reload</button>
        </div>
      </div>
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>
)
