import './assets/stylesheets/sanitize.min.css'
import './assets/stylesheets/index.css'
import './assets/stylesheets/ReactDeReversi.css'

import React from 'react'
import { createRoot } from 'react-dom/client'
import { legacy_createStore as createStore } from 'redux'
import { Provider } from 'react-redux'
import ReactDeReversiContainer from './containers/ReactDeReversiContainer'
import reducer from './reducers'

const store = createStore(reducer)
const root = createRoot(document.getElementById('react-de-reversi'))

root.render(
  <Provider store={store}>
    <ReactDeReversiContainer />
  </Provider>
)
