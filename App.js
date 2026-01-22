
    import React from 'react';
    import ReactDOM from 'react-dom/client';

const heading=React.createElement("h1",{id:"child11"},"Hello World from React");
    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(heading);
    console.log(heading);
    console.log(root);


    /*********
     * html structure which we are going to implement in react
     * 
     * 
     * <div id="parent">
     *      <div id="child">
     *                 <h1> I am h1 tag in 1st structure
     *                                    </h1>
     *        </div>
     * </div>
     * 
     */



    const heading1=React.createElement("div",{id:"parent"}
        ,React.createElement(
        "div",{id:"child1"},
    React.createElement("h1",{id:"child12"},"I am created by structure1 that is div inside an div")));
    const root1=ReactDOM.createRoot(document.getElementById("structure1"));
    root1.render(heading1);




    /****
     * html structure which we are going to implement in react
     * here we are going to demonstrate some thing like having siblings
     * * <div id="parent">
     *      <div id="child">
     *                 <h1> I am h1 tag in 2nd structure </h1>
     *                  <h2> I am h2 tag in 2nd structure </h2>
     *        </div>
     * </div>
     * 
     * 
     */


      const heading2=React.createElement("div",{id:"parent1"},React.createElement(
        "div",{id:"child2"},
    [React.createElement("h1",{key:"child13"},"I am created by structure2 "),React.createElement("h1",{key:"child14"},"siblings example ")]
    ));
    const root2=ReactDOM.createRoot(document.getElementById("structure2"));
    root2.render(heading2);


    /****
     * html complex  structure which we are going to implement in react
     * here we are going to demonstrate some thing like having siblings
     * * <div id="parent">
     *      <div id="child">
     *                 <h1> I am h1 tag of child 1 in 3rd structure </h1>
     *                  <h2> I am h2 tag of child 1 in 3rd structure </h2>
     *        </div>
     *       <div id="child2">
     *                 <h1> I am h1 tag of child 2 in 3rd structure </h1>
     *                  <h2> I am h2 tag of child 2 in 3rd structure </h2>
     *        </div>
     * </div>
     * 
     * 
     */

const heading3 = React.createElement("div",{ id:"parent" },[
  React.createElement("div",{ id:"child1", key:"child1" },[
    React.createElement("h1",{ key:"child15" },"I am h1 tag of child 1 in 3rd structure"),
    React.createElement("h2",{ key:"child16" },"I am h2 tag of child 1 in 3rd structure")
  ]),

  React.createElement("div",{ id:"child2", key:"child2" },[
    React.createElement("h1",{ key:"child17" },"I am h1 tag of child 2 in 3rd structure"),
    React.createElement("h2",{ key:"child18" },"I am h2 tag of child 2 in 3rd structure")
  ])
]);

    const root3=ReactDOM.createRoot(document.getElementById("structure3"));
    root3.render(heading3);
