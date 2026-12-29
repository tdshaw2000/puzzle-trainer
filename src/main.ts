import { renderRoute, resolve } from './app/router';
import { createScreenWake } from './app/wake';
import './styles.css';

const root = document.getElementById('app')!;
const screenWake = createScreenWake(navigator.wakeLock);
const render = () => {
  renderRoute(root, location.hash);
  screenWake.setWanted(resolve(location.hash).kind === 'trainer');
};
window.addEventListener('hashchange', render);
render();
