import './ui/styles.css';
import { AnchorStoreApp } from './ui/app';

const root = document.getElementById('app');
if (root) {
  new AnchorStoreApp(root);
}
