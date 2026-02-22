# Jest vs React Test library

1. Jest -> Javscript testing frame work, it is test runner, finds the tests, determine whether tests passed or failed

2. RTL -> Javascript testing utility that provides virtual DOM for testing React components 

# types of tests

 1. Unit test -> testing individual building blocks of applications like class, function or components 
    1. they are quick
 2. Integration test -> testing combination of units (developed and other building blocks ) and make sure they work together
    2. they take time to test
 3. End to end test

    testing entire application flow and ensuring it works as designed from start to end

3. what is test

    we have to ensure written code giving expected output , otherwise return error


4. if we create react app using npx create-react-app 

   -> jest dependency will not belisted in dependencies
   -> but react-script need jest dependency so as part of react-script it is present in node_modules


5. where we need jest 

   To actully run the test written we need jest, In package.json there is script which will run test for us 

6. test function
   ex: test('renders learn react link', () => {
   render(<App />);
   const linkElement = screen.getByText(/learn react/i);
   expect(linkElement).toBeInTheDocument();
   });

   test(name,function,timeout);

   name -> identify test (what test case is doing)
   function -> writing code to test the expected result
   timeout -> delay to run tests -> optional argument

7. watch mode only run test on changed files from last commit


8. Grouping test using decribe

   describe(name, fn)

   1. name -> group name
   2. function which  expectation to  test

   3. we can also nested grouping

9. describe come with skip and only

   1. skip -> skip current test
   2. only -> skip all test except current


10. file convention

   1. .test.tsx , .test.js
   2. .spec.tsx , .spec.js
   3. folder __tests__/ .tsx ,js


11. we can use "it" instead of "test"  function both are same

12. getByRole -> to access element by name like button , from inouts

13. getByText -> get element by text

14. fireEvent for event triggering

   fireEvent.click();
   fireEvent.change();



