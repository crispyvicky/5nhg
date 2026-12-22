import type { VersionKit } from '../types';
import About from './About';
import { BlogIndex, BlogPost } from './Blog';
import Capabilities from './Capabilities';
import Contact from './Contact';
import Home from './Home';
import Products from './Products';
import Shell from './Shell';

const v5: VersionKit = { Shell, Home, About, Products, Capabilities, Contact, BlogIndex, BlogPost };
export default v5;
