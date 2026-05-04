import { mount } from 'svelte';
import App from './App.svelte';
import './app.css';
import { initMoonbit } from './lib/moonbit-bridge';

async function boot() {
  await initMoonbit();
  const app = mount(App, { target: document.getElementById('app')! });
}

boot();
