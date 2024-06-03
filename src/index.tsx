import React from 'react';
import Root from '@/app/Root';
import { createRoot } from 'react-dom/client';

const container = document.getElementById('root')!;
const root = createRoot(container);

root.render(<Root />)