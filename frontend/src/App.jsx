import React from "https://esm.sh/react@18.2.0";
import ReactMarkdown from "https://esm.sh/react-markdown";
import { useState } from 'react'

var defaultMarkdown = `
# Welcome to my React Markdown Previewer!

## This is a sub-heading...
### And here's some other cool stuff:

Heres some code, \`<div></div>\`, between 2 backticks.

\`\`\`
// this is a multi-line code:

function anotherExample(firstLine, lastLine) {
  if(firstLine == '\`\`\`' & lastLine == '\`\`\`') {
  return multiLineCode;
  }
}

\`\`\`

You can also make text **bold**... whoa!
Or _italic_.
Or... **_both!_**

There's also [links](https://www.freecodecamp.com), and
> Block Quotes!

![Logo w/Text](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg),

- And of course there are lists.
  - Some are bulleted.
    - With different indentation levels.
      1. Some with numbers.
`;

function App(){
  
    const [markdownText, setMarkdownText] = useState(defaultMarkdown);
  
  
  const handleChange = (event) => {
   setMarkdownText(event.target.value)
 };
  
  
  return (
  <div>
  <h1 id="heading">Markdown Previewer</h1>
  <h2 id="sub-heading">Preview the behaviour of Markdown as HTML elements</h2>
   <div className="container">
       <div id="editor-box">
          <h1 className="box-identity">Editor:</h1>
          <textarea id="editor" value={markdownText} onChange={handleChange} />
        </div>
       <div id="preview-box">
         <h1 className="box-identity">Previewer:</h1>
          <div id="preview">
             <ReactMarkdown>{markdownText}</ReactMarkdown>
           </div>
        </div>
    </div>
    <footer>
      <h2>Producted by J.S</h2>
      <h2>Do not be shy to use my code</h2>
      <h2>Created in 2025</h2>
    </footer> 
   </div>
  )
    }

 

export default App;


/* I need containers - previewer, editor
   I need elements and divs
   I need the editor id on a textarea element
   I need an element with the previewer id
   I need to make sure that when I type in the editor, it updates the previewer
   I need to make sure that the previewer renders markdown put in the editor
   I need to have a H1, H2, link, inline cide, code block, list item, a blockquote, an image and bolded text
   I need to make the inital load of the editor render the default markdown as HTML in the previewer

   I can have the markdown preveiwer interpret line breaks without needing two spaces at the end of a line - bonus

   I want buttons for fullscreening containers 
*/