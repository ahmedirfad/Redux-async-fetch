import React from 'react'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import Counter from './components/Counter'
import Users from './components/Users'

function App() {
  return (
    <Provider store={store}>
      <Counter/>
      <Users/>
    </Provider>
  )
}

export default App
