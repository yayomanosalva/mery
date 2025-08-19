// public/client/entry.js
import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Root from '../../src/root'

hydrateRoot(
  document.getElementById('root'),
  React.createElement(() => (
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  ))
)