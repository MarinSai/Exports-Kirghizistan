import './fonts.css';
import './base.css';
import { T } from './textes.js';
import App from './App.svelte';
document.documentElement.lang = T.lang;
document.title = T.titre;
export default new App({ target: document.getElementById('app') });
