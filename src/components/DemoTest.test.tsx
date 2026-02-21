import React from 'react';
import { render, screen } from '@testing-library/react';
import DemoTest from './DemoTest';

test("demo test component", () => {
  render(<DemoTest />);
  let element = screen.getByText(/hello demo test/i); //case sensitive regx
  expect(element).toBeInTheDocument();
})

// render and screen we are taking from react libraray

//test and expect function these are not importing from any where but react-create-app globally make these avilable from jest library