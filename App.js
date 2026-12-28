import React from "react";
import ReactDOM from "react-dom/client";

// const parent = React.createElement("div", { id: "parent" }, [
//   React.createElement("div", { id: "child" }, [
//     React.createElement("h1", {}, "This is Namaste React 🚀"),
//     React.createElement("h2", {}, "by Akshay Saini"),
//   ]),
//   React.createElement("div", { id: "child2" }, [
//     React.createElement("h1", {}, "I'm an h1 tag"),
//     React.createElement("h2", {}, "I'm an h2 tag"),
//   ]),
// ]);

// const heading = React.createElement("h1",
//     {id: "h1", key: "h1"},
//     "this is react element"
// )

// const jsxElement = <h1>This is jsx element</h1>

// console.log(heading);
// console.log(jsxElement);
// // same objects 

// //jsx => babel transpiles => react.createElement => js object => html render

// console.log(parent); // object

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(parent);

//functional compoenents 
const HeadingComponent = () => {
    return (
        <div>
            <h1>
                This is functional compoenents
            </h1>
            <Title/> 
            {/* // compoenents composition calling compoenent inside compoennet */}
        </div>
    )
}

const Title = () => {
    return <h2>I am Title</h2>
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);