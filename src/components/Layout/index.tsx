'use client';

import StyledComponentsRegistry from '../../../libs/registry';
import { GlobalStyles } from './GlobalStyles';

const Layout = ({ children }: { children: React.ReactNode }) => (
  <StyledComponentsRegistry>
    <GlobalStyles />
    {children}
  </StyledComponentsRegistry>
);

export default Layout;
