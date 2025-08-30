import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {ContadorApp} from './ContadorApp'
import {ListadoApp} from './ListadoApp'
import { UserApp } from './UserApp';
import { ContadorComponent } from './components/ContadorComponent';
import { HooksApp } from './HooksApp'
import { App } from './App';
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
<BrowserRouter>
  <StrictMode>
      <hr />
      <ListadoApp/>
      <hr />
      <UserApp/>
      <hr />
      <ContadorComponent></ContadorComponent>
      <hr />
      <HooksApp></HooksApp>
      <hr />
      <App></App>
  </StrictMode>
</BrowserRouter>
  
  
);