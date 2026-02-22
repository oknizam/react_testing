import React from 'react';
import { render, screen } from '@testing-library/react';
import DemoTest from '../components/DemoTest';


test("Demo test without name", () => {
  render(<DemoTest />);
  let element = screen.getByText(/hello /i); //case sensitive regx
  expect(element).toBeInTheDocument();
})


test("Demo test with name", () => {
  render(<DemoTest name="Nizam" />);
  let element = screen.getByText(/hello nizam/i); //case sensitive regx
  expect(element).toBeInTheDocument();
})


// grouping

describe("Demo Group", () => {
  test("Demo test without name", () => {
    render(<DemoTest />);
    let element = screen.getByText(/hello /i); //case sensitive regx
    expect(element).toBeInTheDocument();
  })

  // nested
  describe("nested", () => {  //skip test
    test("Demo test with name", () => {
      render(<DemoTest name="Nizam" />);
      let element = screen.getByText(/hello nizam/i); //case sensitive regx
      expect(element).toBeInTheDocument();
    })
  })

})

// with skip
describe.skip("Demo Group skip", () => {
  test("Demo test without name", () => {
    render(<DemoTest />);
    let element = screen.getByText(/hello /i); //case sensitive regx
    expect(element).toBeInTheDocument();
  })

});


// describe.only("Demo Group only", () => {
//   test("Demo test without name", () => {
//     render(<DemoTest />);
//     let element = screen.getByText(/hello /i); //case sensitive regx
//     expect(element).toBeInTheDocument();
//   })

// })


// render and screen we are taking from react libraray

//test and expect function these are not importing from any where but react-create-app globally make these avilable from jest library