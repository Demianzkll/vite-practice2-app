// src/about.js
import './style.css'
import { renderHeader } from './components/header.js'
import { renderFooter } from './components/footer.js'

document.getElementById('header').innerHTML = renderHeader('about')
document.getElementById('footer').innerHTML = renderFooter()
