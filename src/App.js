
    import React from 'react';
    import ReactDOM from 'react-dom/client';
   import Header from './Components/Header';
   import Footer from './Components/Footer';
   import Body from './Components/Body';




   //demonstrating the props 


//creating lay out component

//first we need to define the components of header,body and footer and then we will render them in the body

const AppLayout=()=>{
    return (
 <div className="app">
    
    <Header/>
    <Body/>
    <Footer/>

 </div>
    );
};
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>);

    //lets build our app layout
    
/***
const heading=React.createElement("h1",{id:"child11"},"Hello World from React");
    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(heading);
    console.log(heading);
    console.log(root);

/*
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



      




    // starting jsx code
    const jsxHeading=(<h1 >
        Getting started with React JSX
    </h1>);
    console.log(jsxHeading);
    console.log(heading);
    const root4=ReactDOM.createRoot(document.getElementById("structure1"));
    root4.render(jsxHeading);
    
//react functional component- It must start with a capital letter
 const HeadingComponent=()=>{
    return (
        <h1>
            I am in functional component
        </h1>
    );
 };
 const root5=ReactDOM.createRoot(document.getElementById("structure2"));
 root5.render(<HeadingComponent/>);

 //Normal function
 const normalFunction=(
    <h1> i am inside the normal function</h1>
 );




 //create another functional component called title

 const TitleComponent=()=>{
    return(
        <h1>
            I am in the title component
        </h1>
    );
 };

 //demonstrating nesting of components(component omposition)

 const HeadingComponent1=()=>{
    return (
        <div>
            <TitleComponent/>
           <h1>Demonstrating nesting of components</h1>
        </div>
    );
 };

  root5.render(<HeadingComponent1/>);

  // demonstrating function as a component 

  const FunctionAsComponent=function(){
    return(
        <h1>
      Demonstrating function as a component
        </h1>
    );
  };

  root5.render(<FunctionAsComponent/>);
  
  

  //creating the react element using jsx
const elem=<span> i am a react element</span>
  // let us keep this element inside an element
  const reactElement=(
    <h1>
        i am react element
        {elem}
    </h1>
  );

  root5.render(reactElement);
  //previously we have kept an component inside an component  and title inside a title now we will keep an element inside an component 


   const HeadingComponent2=()=>{
    return (
        <div>
          {elem}
           <h1>Demonstrating element inside component</h1>
        </div>
    );
 };
   root5.render(HeadingComponent2());
   //NOTE: while rendering a component we use <ComponentName/> but while rendering an element inside component we use {elementName}

// we can call normal function inside component as well as we call element inside component




 */




