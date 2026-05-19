console.log("✅ project.js is connected and running!");
//const readline = require("readline-sync");
//const enter =readline.question("enter language ");

/* =========================
   LANGUAGE DATA
========================= */
const htmlQuiz = {
    data: [

        {
            question: "What does HTML stand for?",
            options: {
                a: "Hyper Text Markup Language",
                b: "High Text Machine Language",
                c: "Hyperlinks and Text Markup Language",
                d: "Home Tool Markup Language"
            },
            correctoption: "a"
        },

        {
            question: "Which tag is used to create a paragraph?",
            options: {
                a: "<div>",
                b: "<span>",
                c: "<p>",
                d: "<h1>"
            },
            correctoption: "c"
        },

        {
            question: "Which HTML tag is used for the largest heading?",
            options: {
                a: "<heading>",
                b: "<h6>",
                c: "<head>",
                d: "<h1>"
            },
            correctoption: "d"
        },

        {
            question: "Which tag is used to insert an image?",
            options: {
                a: "<image>",
                b: "<img>",
                c: "<src>",
                d: "<picture>"
            },
            correctoption: "b"
        },

        {
            question: "Which attribute specifies the image path?",
            options: {
                a: "href",
                b: "path",
                c: "src",
                d: "link"
            },
            correctoption: "c"
        },

        {
            question: "Which tag creates a hyperlink?",
            options: {
                a: "<a>",
                b: "<link>",
                c: "<href>",
                d: "<hyper>"
            },
            correctoption: "a"
        },

        {
            question: "Which attribute is used in anchor tag for URL?",
            options: {
                a: "src",
                b: "href",
                c: "link",
                d: "path"
            },
            correctoption: "b"
        },

        {
            question: "Which tag creates a line break?",
            options: {
                a: "<break>",
                b: "<br>",
                c: "<lb>",
                d: "<newline>"
            },
            correctoption: "b"
        },

        {
            question: "Which HTML tag creates an unordered list?",
            options: {
                a: "<ol>",
                b: "<ul>",
                c: "<li>",
                d: "<list>"
            },
            correctoption: "b"
        },

        {
            question: "Which tag is used for list items?",
            options: {
                a: "<ul>",
                b: "<ol>",
                c: "<li>",
                d: "<item>"
            },
            correctoption: "c"
        },

        {
            question: "Which tag creates a table row?",
            options: {
                a: "<td>",
                b: "<th>",
                c: "<table>",
                d: "<tr>"
            },
            correctoption: "d"
        },

        {
            question: "Which tag creates a table cell?",
            options: {
                a: "<tr>",
                b: "<td>",
                c: "<th>",
                d: "<cell>"
            },
            correctoption: "b"
        },

        {
            question: "Which tag is used for table heading?",
            options: {
                a: "<thead>",
                b: "<head>",
                c: "<th>",
                d: "<title>"
            },
            correctoption: "c"
        },

        {
            question: "Which HTML tag contains page title?",
            options: {
                a: "<meta>",
                b: "<head>",
                c: "<title>",
                d: "<body>"
            },
            correctoption: "c"
        },

        {
            question: "Which tag is used to create a form?",
            options: {
                a: "<input>",
                b: "<form>",
                c: "<label>",
                d: "<fieldset>"
            },
            correctoption: "b"
        },

        {
            question: "Which input type hides entered text?",
            options: {
                a: "text",
                b: "number",
                c: "password",
                d: "hidden"
            },
            correctoption: "c"
        },

        {
            question: "Which tag is used to create a button?",
            options: {
                a: "<input>",
                b: "<button>",
                c: "<click>",
                d: "<submit>"
            },
            correctoption: "b"
        },

        {
            question: "Which tag is used for inserting comments?",
            options: {
                a: "// comment",
                b: "# comment",
                c: "<!-- comment -->",
                d: "/* comment */"
            },
            correctoption: "c"
        },

        {
            question: "Which tag is used for bold text?",
            options: {
                a: "<strong>",
                b: "<bold>",
                c: "<b>",
                d: "Both a and c"
            },
            correctoption: "d"
        },

        {
            question: "Which tag is used for italic text?",
            options: {
                a: "<italic>",
                b: "<i>",
                c: "<em>",
                d: "Both b and c"
            },
            correctoption: "d"
        },

        {
            question: "Which HTML element is used for navigation links?",
            options: {
                a: "<navigate>",
                b: "<nav>",
                c: "<menu>",
                d: "<links>"
            },
            correctoption: "b"
        },

        {
            question: "Which tag is used to play audio?",
            options: {
                a: "<music>",
                b: "<sound>",
                c: "<audio>",
                d: "<media>"
            },
            correctoption: "c"
        },

        {
            question: "Which tag is used to play video?",
            options: {
                a: "<video>",
                b: "<media>",
                c: "<movie>",
                d: "<play>"
            },
            correctoption: "a"
        },

        {
            question: "Which HTML tag is used for footer section?",
            options: {
                a: "<bottom>",
                b: "<footer>",
                c: "<end>",
                d: "<section>"
            },
            correctoption: "b"
        },

        {
            question: "Which HTML tag is used for header section?",
            options: {
                a: "<header>",
                b: "<top>",
                c: "<head>",
                d: "<section>"
            },
            correctoption: "a"
        },

        {
            question: "Which attribute provides alternate text for images?",
            options: {
                a: "title",
                b: "alt",
                c: "src",
                d: "name"
            },
            correctoption: "b"
        },

        {
            question: "Which HTML tag is used to create a dropdown?",
            options: {
                a: "<input>",
                b: "<list>",
                c: "<select>",
                d: "<dropdown>"
            },
            correctoption: "c"
        },

        {
            question: "Which tag is used inside select tag?",
            options: {
                a: "<choice>",
                b: "<item>",
                c: "<option>",
                d: "<data>"
            },
            correctoption: "c"
        },

        {
            question: "Which HTML tag is used for horizontal line?",
            options: {
                a: "<line>",
                b: "<hr>",
                c: "<br>",
                d: "<border>"
            },
            correctoption: "b"
        },

        {
            question: "Which tag is used to define metadata?",
            options: {
                a: "<meta>",
                b: "<data>",
                c: "<head>",
                d: "<info>"
            },
            correctoption: "a"
        }

    ]
};
const cssQuiz = {
    data: [

        {
            question: "What does CSS stand for?",
            options: {
                a: "Creative Style Sheets",
                b: "Cascading Style Sheets",
                c: "Computer Style Sheets",
                d: "Colorful Style Sheets"
            },
            correctoption: "b"
        },

        {
            question: "Which property changes text color?",
            options: {
                a: "font-color",
                b: "text-color",
                c: "color",
                d: "background"
            },
            correctoption: "c"
        },

        {
            question: "Which property changes background color?",
            options: {
                a: "bgcolor",
                b: "background-color",
                c: "color",
                d: "background-image"
            },
            correctoption: "b"
        },

        {
            question: "Which property changes text size?",
            options: {
                a: "font-size",
                b: "text-size",
                c: "size",
                d: "font-style"
            },
            correctoption: "a"
        },

        {
            question: "Which property makes text bold?",
            options: {
                a: "font-style",
                b: "font-weight",
                c: "text-bold",
                d: "bold"
            },
            correctoption: "b"
        },

        {
            question: "Which property aligns text center?",
            options: {
                a: "align",
                b: "text-align",
                c: "justify-content",
                d: "center"
            },
            correctoption: "b"
        },

        {
            question: "Which property adds space inside element?",
            options: {
                a: "margin",
                b: "padding",
                c: "spacing",
                d: "border"
            },
            correctoption: "b"
        },

        {
            question: "Which property adds outside space?",
            options: {
                a: "padding",
                b: "gap",
                c: "margin",
                d: "spacing"
            },
            correctoption: "c"
        },

        {
            question: "Which property changes font family?",
            options: {
                a: "font-family",
                b: "font-style",
                c: "text-family",
                d: "font-name"
            },
            correctoption: "a"
        },

        {
            question: "Which value makes element invisible?",
            options: {
                a: "hidden",
                b: "display:none",
                c: "opacity:0",
                d: "Both b and c"
            },
            correctoption: "d"
        },

        {
            question: "Which property changes border color?",
            options: {
                a: "border-style",
                b: "border-color",
                c: "outline-color",
                d: "color"
            },
            correctoption: "b"
        },

        {
            question: "Which property creates rounded corners?",
            options: {
                a: "corner-radius",
                b: "radius",
                c: "border-radius",
                d: "round"
            },
            correctoption: "c"
        },

        {
            question: "Which property adds shadow to text?",
            options: {
                a: "box-shadow",
                b: "text-shadow",
                c: "shadow",
                d: "font-shadow"
            },
            correctoption: "b"
        },

        {
            question: "Which property adds shadow to box?",
            options: {
                a: "text-shadow",
                b: "shadow",
                c: "box-shadow",
                d: "border-shadow"
            },
            correctoption: "c"
        },

        {
            question: "Which display value creates flexbox?",
            options: {
                a: "display:block",
                b: "display:grid",
                c: "display:flex",
                d: "display:inline"
            },
            correctoption: "c"
        },

        {
            question: "Which property changes flex direction?",
            options: {
                a: "direction",
                b: "flex-direction",
                c: "justify-content",
                d: "align-items"
            },
            correctoption: "b"
        },

        {
            question: "Which property centers items horizontally in flex?",
            options: {
                a: "align-items",
                b: "justify-content",
                c: "text-align",
                d: "flex-direction"
            },
            correctoption: "b"
        },

        {
            question: "Which property centers items vertically in flex?",
            options: {
                a: "justify-content",
                b: "text-align",
                c: "align-items",
                d: "margin"
            },
            correctoption: "c"
        },

        {
            question: "Which display value creates grid?",
            options: {
                a: "display:flex",
                b: "display:block",
                c: "display:grid",
                d: "display:inline"
            },
            correctoption: "c"
        },

        {
            question: "Which property controls stacking order?",
            options: {
                a: "z-index",
                b: "position",
                c: "index",
                d: "layer"
            },
            correctoption: "a"
        },

        {
            question: "Which property changes transparency?",
            options: {
                a: "opacity",
                b: "transparent",
                c: "visibility",
                d: "display"
            },
            correctoption: "a"
        },

        {
            question: "Which property changes cursor type?",
            options: {
                a: "pointer",
                b: "mouse",
                c: "cursor",
                d: "hover"
            },
            correctoption: "c"
        },

        {
            question: "Which pseudo-class works on hover?",
            options: {
                a: "::hover",
                b: ":hover",
                c: "#hover",
                d: ".hover"
            },
            correctoption: "b"
        },

        {
            question: "Which property changes list bullet style?",
            options: {
                a: "list-style",
                b: "bullet-style",
                c: "list-type",
                d: "marker"
            },
            correctoption: "a"
        },

        {
            question: "Which property prevents background repeat?",
            options: {
                a: "background-repeat:no-repeat",
                b: "background:no-repeat",
                c: "repeat:none",
                d: "background-stop"
            },
            correctoption: "a"
        },

        {
            question: "Which property changes element width?",
            options: {
                a: "size",
                b: "length",
                c: "width",
                d: "max-width"
            },
            correctoption: "c"
        },

        {
            question: "Which property changes element height?",
            options: {
                a: "height",
                b: "length",
                c: "size",
                d: "max-height"
            },
            correctoption: "a"
        },

        {
            question: "Which property fixes element position?",
            options: {
                a: "position:absolute",
                b: "position:relative",
                c: "position:fixed",
                d: "position:sticky"
            },
            correctoption: "c"
        },

        {
            question: "Which property creates animation transition?",
            options: {
                a: "transition",
                b: "animation",
                c: "transform",
                d: "motion"
            },
            correctoption: "a"
        },

        {
            question: "Which transform value scales element?",
            options: {
                a: "rotate()",
                b: "translate()",
                c: "scale()",
                d: "skew()"
            },
            correctoption: "c"
        },

        {
            question: "Which transform rotates element?",
            options: {
                a: "rotate()",
                b: "scale()",
                c: "skew()",
                d: "translate()"
            },
            correctoption: "a"
        },

        {
            question: "Which property changes line spacing?",
            options: {
                a: "spacing",
                b: "line-height",
                c: "letter-spacing",
                d: "text-spacing"
            },
            correctoption: "b"
        },

        {
            question: "Which property changes spacing between letters?",
            options: {
                a: "line-height",
                b: "word-spacing",
                c: "letter-spacing",
                d: "font-spacing"
            },
            correctoption: "c"
        },

        {
            question: "Which unit is relative to viewport width?",
            options: {
                a: "vh",
                b: "vw",
                c: "%",
                d: "em"
            },
            correctoption: "b"
        },

        {
            question: "Which unit is relative to viewport height?",
            options: {
                a: "vw",
                b: "vh",
                c: "px",
                d: "%"
            },
            correctoption: "b"
        },

        {
            question: "Which property hides overflow content?",
            options: {
                a: "overflow:hidden",
                b: "display:none",
                c: "visibility:hidden",
                d: "opacity:0"
            },
            correctoption: "a"
        },

        {
            question: "Which property creates responsive layout?",
            options: {
                a: "media query",
                b: "responsive",
                c: "screen",
                d: "viewport"
            },
            correctoption: "a"
        },

        {
            question: "Which symbol starts class selector?",
            options: {
                a: "#",
                b: ".",
                c: "*",
                d: "@"
            },
            correctoption: "b"
        },

        {
            question: "Which symbol starts ID selector?",
            options: {
                a: ".",
                b: "*",
                c: "#",
                d: "@"
            },
            correctoption: "c"
        },

        {
            question: "Which selector selects all elements?",
            options: {
                a: "*",
                b: ".",
                c: "#",
                d: "all"
            },
            correctoption: "a"
        },

        {
            question: "Which property changes image fit inside container?",
            options: {
                a: "object-fit",
                b: "image-fit",
                c: "background-fit",
                d: "cover"
            },
            correctoption: "a"
        },

        {
            question: "Which property changes background image?",
            options: {
                a: "background-src",
                b: "background-image",
                c: "image",
                d: "bg-image"
            },
            correctoption: "b"
        },

        {
            question: "Which property controls animation duration?",
            options: {
                a: "animation-time",
                b: "transition-duration",
                c: "animation-duration",
                d: "duration"
            },
            correctoption: "c"
        },

        {
            question: "Which property changes font style italic?",
            options: {
                a: "font-weight",
                b: "font-style",
                c: "text-style",
                d: "italic"
            },
            correctoption: "b"
        },

        {
            question: "Which value makes text uppercase?",
            options: {
                a: "uppercase",
                b: "text-transform:uppercase",
                c: "font-uppercase",
                d: "transform:uppercase"
            },
            correctoption: "b"
        },

        {
            question: "Which property changes element order in flex?",
            options: {
                a: "z-index",
                b: "flex-order",
                c: "order",
                d: "arrange"
            },
            correctoption: "c"
        },

        {
            question: "Which property changes scrollbar behavior?",
            options: {
                a: "overflow",
                b: "scroll",
                c: "scroll-behavior",
                d: "behavior"
            },
            correctoption: "c"
        },

        {
            question: "Which media query targets mobile devices?",
            options: {
                a: "@media(max-width:768px)",
                b: "@media(max-height:768px)",
                c: "@media(width:100%)",
                d: "@media(screen)"
            },
            correctoption: "a"
        },

        {
            question: "Which property changes grid columns?",
            options: {
                a: "grid-column",
                b: "grid-template-columns",
                c: "grid-template",
                d: "columns"
            },
            correctoption: "b"
        },

        {
            question: "Which property changes grid rows?",
            options: {
                a: "grid-template-rows",
                b: "rows",
                c: "grid-row",
                d: "template-row"
            },
            correctoption: "a"
        },

        {
            question: "Which CSS property makes smooth scrolling?",
            options: {
                a: "scroll",
                b: "smooth-scroll",
                c: "scroll-behavior:smooth",
                d: "overflow:smooth"
            },
            correctoption: "c"
        }

    ]
};

const jsQuiz = {
    data: [

        {
            question: "Which keyword declares a variable in JavaScript?",
            options: {
                a: "int",
                b: "string",
                c: "let",
                d: "define"
            },
            correctoption: "c"
        },

        {
            question: "What is the output of typeof null?",
            options: {
                a: "null",
                b: "object",
                c: "undefined",
                d: "boolean"
            },
            correctoption: "b"
        },

        {
            question: "Which symbol is used for comments?",
            options: {
                a: "//",
                b: "#",
                c: "<!--",
                d: "**"
            },
            correctoption: "a"
        },

        {
            question: "Which method converts JSON to object?",
            options: {
                a: "JSON.stringify()",
                b: "JSON.parse()",
                c: "JSON.object()",
                d: "parse.JSON()"
            },
            correctoption: "b"
        },

        {
            question: "Which keyword creates constant variable?",
            options: {
                a: "var",
                b: "let",
                c: "const",
                d: "constant"
            },
            correctoption: "c"
        },

        {
            question: "What is output of 2 + '2'?",
            options: {
                a: "4",
                b: "22",
                c: "NaN",
                d: "undefined"
            },
            correctoption: "b"
        },

        {
            question: "Which method adds element at end of array?",
            options: {
                a: "push()",
                b: "pop()",
                c: "shift()",
                d: "unshift()"
            },
            correctoption: "a"
        },

        {
            question: "Which method removes last array element?",
            options: {
                a: "shift()",
                b: "splice()",
                c: "pop()",
                d: "remove()"
            },
            correctoption: "c"
        },

        {
            question: "Which operator checks value and datatype?",
            options: {
                a: "==",
                b: "=",
                c: "===",
                d: "!="
            },
            correctoption: "c"
        },

        {
            question: "What is output of Boolean(0)?",
            options: {
                a: "true",
                b: "false",
                c: "0",
                d: "undefined"
            },
            correctoption: "b"
        },

        {
            question: "Which function displays alert box?",
            options: {
                a: "prompt()",
                b: "alert()",
                c: "console.log()",
                d: "confirm()"
            },
            correctoption: "b"
        },

        {
            question: "Which method prints in console?",
            options: {
                a: "document.write()",
                b: "alert()",
                c: "console.log()",
                d: "print()"
            },
            correctoption: "c"
        },

        {
            question: "Which loop runs at least once?",
            options: {
                a: "for",
                b: "while",
                c: "do while",
                d: "foreach"
            },
            correctoption: "c"
        },

        {
            question: "Which datatype stores true/false?",
            options: {
                a: "String",
                b: "Boolean",
                c: "Number",
                d: "Array"
            },
            correctoption: "b"
        },

        {
            question: "Which method joins array elements?",
            options: {
                a: "join()",
                b: "concat()",
                c: "push()",
                d: "split()"
            },
            correctoption: "a"
        },

        {
            question: "Which keyword defines function?",
            options: {
                a: "method",
                b: "function",
                c: "define",
                d: "func"
            },
            correctoption: "b"
        },

        {
            question: "Which event occurs on button click?",
            options: {
                a: "onchange",
                b: "onhover",
                c: "onclick",
                d: "onsubmit"
            },
            correctoption: "c"
        },

        {
            question: "What is output of typeof undefined?",
            options: {
                a: "object",
                b: "undefined",
                c: "null",
                d: "NaN"
            },
            correctoption: "b"
        },

        {
            question: "Which method converts object to JSON string?",
            options: {
                a: "JSON.parse()",
                b: "JSON.stringify()",
                c: "JSON.convert()",
                d: "JSON.object()"
            },
            correctoption: "b"
        },

        {
            question: "Which array method creates new array?",
            options: {
                a: "map()",
                b: "forEach()",
                c: "push()",
                d: "pop()"
            },
            correctoption: "a"
        },

        {
            question: "Which keyword stops loop?",
            options: {
                a: "continue",
                b: "stop",
                c: "break",
                d: "return"
            },
            correctoption: "c"
        },

        {
            question: "What is output of 5 == '5'?",
            options: {
                a: "false",
                b: "true",
                c: "undefined",
                d: "error"
            },
            correctoption: "b"
        },

        {
            question: "Which method removes first array element?",
            options: {
                a: "pop()",
                b: "shift()",
                c: "splice()",
                d: "slice()"
            },
            correctoption: "b"
        },

        {
            question: "Which keyword skips current loop iteration?",
            options: {
                a: "break",
                b: "continue",
                c: "skip",
                d: "next"
            },
            correctoption: "b"
        },

        {
            question: "Which symbol is used for arrow function?",
            options: {
                a: "=>",
                b: "->",
                c: "::",
                d: "<="
            },
            correctoption: "a"
        },

        {
            question: "What is output of typeof []?",
            options: {
                a: "array",
                b: "object",
                c: "list",
                d: "undefined"
            },
            correctoption: "b"
        },

        {
            question: "Which method selects element by ID?",
            options: {
                a: "querySelector()",
                b: "getElementById()",
                c: "getElementsByClassName()",
                d: "Both a and b"
            },
            correctoption: "d"
        },

        {
            question: "Which method adds event listener?",
            options: {
                a: "addEvent()",
                b: "eventListener()",
                c: "addEventListener()",
                d: "listen()"
            },
            correctoption: "c"
        },

        {
            question: "What is output of 0.1 + 0.2 === 0.3?",
            options: {
                a: "true",
                b: "false",
                c: "NaN",
                d: "undefined"
            },
            correctoption: "b"
        },

        {
            question: "Which statement creates Promise?",
            options: {
                a: "new Promise()",
                b: "Promise.create()",
                c: "createPromise()",
                d: "async Promise()"
            },
            correctoption: "a"
        },

        {
            question: "Which keyword handles errors?",
            options: {
                a: "error",
                b: "catch",
                c: "handle",
                d: "trap"
            },
            correctoption: "b"
        },

        {
            question: "Which keyword creates asynchronous function?",
            options: {
                a: "await",
                b: "async",
                c: "promise",
                d: "defer"
            },
            correctoption: "b"
        },

        {
            question: "Which operator spreads arrays/objects?",
            options: {
                a: "...",
                b: "===",
                c: ">>",
                d: "**"
            },
            correctoption: "a"
        },

        {
            question: "What is output of typeof NaN?",
            options: {
                a: "NaN",
                b: "number",
                c: "undefined",
                d: "object"
            },
            correctoption: "b"
        },

        {
            question: "Which method combines arrays?",
            options: {
                a: "merge()",
                b: "join()",
                c: "concat()",
                d: "append()"
            },
            correctoption: "c"
        },

        {
            question: "Which method converts string to integer?",
            options: {
                a: "parseInt()",
                b: "Number()",
                c: "Both a and b",
                d: "integer()"
            },
            correctoption: "c"
        },

        {
            question: "Which keyword returns value from function?",
            options: {
                a: "break",
                b: "return",
                c: "yield",
                d: "send"
            },
            correctoption: "b"
        },

        {
            question: "Which object stores key-value pairs?",
            options: {
                a: "Array",
                b: "Map",
                c: "Set",
                d: "List"
            },
            correctoption: "b"
        },

        {
            question: "Which method checks array length?",
            options: {
                a: "size()",
                b: "count()",
                c: "length",
                d: "index"
            },
            correctoption: "c"
        },

        {
            question: "What is output of true + true?",
            options: {
                a: "2",
                b: "truetrue",
                c: "1",
                d: "NaN"
            },
            correctoption: "a"
        },

        {
            question: "Which keyword creates block scope?",
            options: {
                a: "var",
                b: "let",
                c: "const",
                d: "Both b and c"
            },
            correctoption: "d"
        },

        {
            question: "Which loop works on arrays?",
            options: {
                a: "for...of",
                b: "for...in",
                c: "while",
                d: "switch"
            },
            correctoption: "a"
        },

        {
            question: "Which method delays execution?",
            options: {
                a: "setTimeout()",
                b: "setInterval()",
                c: "delay()",
                d: "wait()"
            },
            correctoption: "a"
        },

        {
            question: "Which method repeats execution?",
            options: {
                a: "repeat()",
                b: "setTimeout()",
                c: "setInterval()",
                d: "loop()"
            },
            correctoption: "c"
        },

        {
            question: "Which method converts string to lowercase?",
            options: {
                a: "toLowerCase()",
                b: "lower()",
                c: "small()",
                d: "toSmallCase()"
            },
            correctoption: "a"
        },

        {
            question: "Which method converts string to uppercase?",
            options: {
                a: "upper()",
                b: "toUpperCase()",
                c: "capital()",
                d: "big()"
            },
            correctoption: "b"
        },

        {
            question: "Which operator checks inequality?",
            options: {
                a: "!=",
                b: "!==",
                c: "Both a and b",
                d: "none"
            },
            correctoption: "c"
        },

        {
            question: "Which method checks if array includes value?",
            options: {
                a: "contains()",
                b: "has()",
                c: "includes()",
                d: "exists()"
            },
            correctoption: "c"
        },

        {
            question: "Which keyword creates class?",
            options: {
                a: "object",
                b: "class",
                c: "Class",
                d: "define"
            },
            correctoption: "b"
        },

        {
            question: "Which method removes whitespace?",
            options: {
                a: "trim()",
                b: "removeSpace()",
                c: "clean()",
                d: "strip()"
            },
            correctoption: "a"
        },

        {
            question: "What is DOM?",
            options: {
                a: "Document Object Model",
                b: "Data Object Management",
                c: "Document Orientation Method",
                d: "Display Object Management"
            },
            correctoption: "a"
        }

    ]
};

const js = {
    data: [
        {
            question: "What is the output of console.log(typeof null)?",
            options: {
                a: "null",
                b: "object",
                c: "undefined",
                d: "boolean",
            },
            correctoption: "b",
        },
        {
            question: "Which of the following is a correct way to declare a JavaScript variable?",
            options: {
                a: "variable name : John",
                b: "v name John",
                c: "let name = 'John'",
                d: "name John"
            },
            correctoption: "c",
        },
        {
            question: "Which method converts a JSON string into a JavaScript object?",
            options: {
                a: "JSON.parse()",
                b: "JSON.stringify()",
                c: "JSON.toObject()",
                d: "parse.JSON()",
            },
            correctoption: "a"
        },
        {
            question: "What is the default value of an uninitialized variable?",
            options: {
                a: "null",
                b: "0",
                c: "undefined",
                d: "false",
            },
            correctoption: "c"
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            options: {
                a: "<!--",
                b: "#",
                c: "//",
                d: "/*",
            },
            correctoption: "c"
        },
        {
            question: "console.log(2 + 2)",
            options: {
                a: "4",
                b: "22",
                c: "NaN",
                d: "error",
            },
            correctoption: "a"
        },
        {
            question: "What keyword is used to define a constant in JavaScript?",
            options: {
                a: "const",
                b: "constant",
                c: "var",
                d: "let"
            },
            correctoption: "a"
        },
        {
            question: "Which method is used to remove the last element from an array?",
            options: {
                a: "pop()",
                b: "shift()",
                c: "splice()",
                d: "delete()"
            },
            correctoption: "a"
        },
        {
            question: "console.log([1, 2] + [3, 4])",
            options: {
                a: "[1,2,3,4]",
                b: "1,23,4",
                c: "1,23,4",
                d: "1,23,4"
            },
            correctoption: "d"
        },
        {
            question: "What does the == operator do in JavaScript?",
            options: {
                a: "Compares value and type",
                b: "Assigns value",
                c: "Compares value only",
                d: "Always returns false"
            },
            correctoption: "c"
        },
        {
            question: "Which statement is true about let, var, and const?",
            options: {
                a: "var is block-scoped",
                b: "let and const are block-scoped",
                c: "All are function-scoped",
                d: "const can be reassigned"
            },
            correctoption: "b"
        },
        {
            question: "let a = [1, 2, 3]; let b = a; b.push(4); console.log(a);",
            options: {
                a: "[1, 2, 3]",
                b: "[1, 2, 3, 4]",
                c: "[4]",
                d: "undefined"
            },
            correctoption: "b"
        },
        {
            question: "Which built-in method calls a function for each array element?",
            options: {
                a: "forEach()",
                b: "map()",
                c: "filter()",
                d: "reduce()"
            },
            correctoption: "a"
        },
        {
            question: "How can you write an arrow function in JavaScript?",
            options: {
                a: "function => {}",
                b: "(args) => {}",
                c: "=> (args) {}",
                d: "function() => {}"
            },
            correctoption: "b"
        },
        {
            question: "What is a closure in JavaScript?",
            options: {
                a: "A function inside a class",
                b: "A function having access to its outer function scope even after the outer function has returned",
                c: "A loop that never ends",
                d: "A callback function"
            },
            correctoption: "b"
        },
        {
            question: "Which of the following is used to create a Promise?",
            options: {
                a: "new Promise()",
                b: "Promise.create()",
                c: "async Promise()",
                d: "Promise.make()"
            },
            correctoption: "a"
        },
        {
            question: "What does async/await simplify?",
            options: {
                a: "Array handling",
                b: "Asynchronous code",
                c: "CSS styling",
                d: "Class creation"
            },
            correctoption: "b"
        },
        {
            question: "console.log(typeof NaN);",
            options: {
                a: "NaN",
                b: "number",
                c: "undefined",
                d: "object"
            },
            correctoption: "b"
        },
        {
            question: "Which of the following is not a primitive type in JavaScript?",
            options: {
                a: "String",
                b: "Object",
                c: "Boolean",
                d: "Symbol"
            },
            correctoption: "b"
        },
        {
            question: "console.log(0.1 + 0.2 === 0.3);",
            options: {
                a: "true",
                b: "false",
                c: "NaN",
                d: "Error"
            },
            correctoption: "b"
        },
        {
        question: "Which keyword is used to define a function in JavaScript?",
        options: {
            a: "def",
            b: "function",
            c: "func",
            d: "define"
        },
        correctoption: "b"
        },
        {
        question: "What does the 'typeof' operator return for an array?",
        options: {
            a: "array",
            b: "object",
            c: "list",
            d: "undefined"
        },
        correctoption: "b"
        },
        {
        question: "Which of these is NOT a looping structure in JavaScript?",
        options: {
            a: "for",
            b: "while",
            c: "loop",
            d: "do...while"
        },
        correctoption: "c"
        },
        {
        question: "How do you write a strict equality comparison?",
        options: {
            a: "==",
            b: "=",
            c: "===",
            d: "!="
        },
        correctoption: "c"
        },
        {
        question: "Which built-in method returns the characters in a string beginning at the specified location?",
        options: {
            a: "getCharAt()",
            b: "slice()",
            c: "substr()",
            d: "charAt()"
        },
        correctoption: "d"
        },
        {
        question: "Which function is used to schedule code execution after a delay?",
        options: {
            a: "setTimeout()",
            b: "setInterval()",
            c: "delay()",
            d: "wait()"
        },
        correctoption: "a"
        },
        {
        question: "What does DOM stand for?",
        options: {
            a: "Document Object Mapper",
            b: "Document Object Model",
            c: "Data Object Model",
            d: "Data Order Mechanism"
        },
        correctoption: "b"
        },
        {
        question: "Which method joins array elements into a string?",
        options: {
            a: "join()",
            b: "concat()",
            c: "split()",
            d: "push()"
        },
        correctoption: "a"
        },
        {
        question: "What will this return: typeof NaN?",
        options: {
            a: "NaN",
            b: "undefined",
            c: "number",
            d: "object"
        },
        correctoption: "c"
        },
        {
        question: "Which of the following is a falsy value?",
        options: {
            a: "true",
            b: "[]",
            c: "0",
            d: "'false'"
        },
        correctoption: "c"
        },
        {
        question: "What is the scope of a variable declared with let?",
        options: {
            a: "Global",
            b: "Function",
            c: "Block",
            d: "None"
        },
        correctoption: "c"
        },
        {
        question: "Which array method creates a new array with the results of calling a function on every element?",
        options: {
            a: "forEach()",
            b: "map()",
            c: "filter()",
            d: "reduce()"
        },
        correctoption: "b"
        },
        {
        question: "Which JavaScript type is NOT primitive?",
        options: {
            a: "string",
            b: "number",
            c: "object",
            d: "boolean"
        },
        correctoption: "c"
        },
        {
        question: "What will the output be? console.log(typeof undefined);",
        options: {
            a: "null",
            b: "undefined",
            c: "object",
            d: "NaN"
        },
        correctoption: "b"
        },
        {
        question: "What is the purpose of the 'break' statement in loops?",
        options: {
            a: "Skips one iteration",
            b: "Exits the loop entirely",
            c: "Continues the next iteration",
            d: "Restarts the loop"
        },
        correctoption: "b"
        },
        {
        question: "How do you write an if statement in JavaScript?",
        options: {
            a: "if i == 5 then",
            b: "if i = 5",
            c: "if (i == 5)",
            d: "if i = 5 then"
        },
        correctoption: "c"
        },
        {
        question: "How can you add a comment that spans multiple lines in JavaScript?",
        options: {
            a: "// This is a comment",
            b: "/* This is a multi-line comment */",
            c: "# This is a comment",
            d: "<!-- Comment -->"
        },
        correctoption: "b"
        },
        {
        question: "What will this print? console.log(3 + '3');",
        options: {
            a: "6",
            b: "33",
            c: "NaN",
            d: "error"
        },
        correctoption: "b"
        },
        {
        question: "Which method is used to convert a number to a string?",
        options: {
            a: "parseInt()",
            b: "Number()",
            c: "toString()",
            d: "stringify()"
        },
        correctoption: "c"
        },
        {
        question: "Which event occurs when the user clicks on an HTML element?",
        options: {
            a: "onmouseover",
            b: "onchange",
            c: "onclick",
            d: "onsubmit"
        },
        correctoption: "c"
        },
        {
        question: "Which keyword is used to exit a loop in JavaScript?",
        options: {
            a: "stop",
            b: "exit",
            c: "break",
            d: "return"
        },
        correctoption: "c"
        },
        {
        question: "How do you declare an async function?",
        options: {
            a: "function async myFunc()",
            b: "async function myFunc()",
            c: "function myFunc(async)",
            d: "myFunc = async()"
        },
        correctoption: "b"
        },
        {
        question: "What is the correct syntax for a ternary operator?",
        options: {
            a: "condition ? true : false",
            b: "if condition then true else false",
            c: "condition then true else false",
            d: "true if condition else false"
        },
        correctoption: "a"
        },
        {
        question: "Which keyword is used to catch errors in JavaScript?",
        options: {
            a: "catch",
            b: "handle",
            c: "error",
            d: "trap"
        },
        correctoption: "a"
        },
        {
        question: "What is the value of 'null == undefined'?",
        options: {
            a: "true",
            b: "false",
            c: "TypeError",
            d: "undefined"
        },
        correctoption: "a"
        },
        {
        question: "Which operator is used to spread elements in arrays or objects?",
        options: {
            a: ">>",
            b: "...",
            c: "**",
            d: "==="
        },
        correctoption: "b"
        },
        {
        question: "What will this output: console.log([] == false);",
        options: {
            a: "true",
            b: "false",
            c: "TypeError",
            d: "undefined"
        },
        correctoption: "a"
        },
        {
        question: "Which statement creates a new Promise?",
        options: {
            a: "Promise p = create()",
            b: "new Promise(function(resolve, reject) {})",
            c: "create Promise()",
            d: "async.Promise()"
        },
        correctoption: "b"
        },
        {
        question: "How can you prevent event bubbling?",
        options: {
            a: "event.stop()",
            b: "event.cancelBubble = true",
            c: "event.stopPropagation()",
            d: "event.preventBubble()"
        },
        correctoption: "c"
        },
        {
        question: "What is the result of 1 + true in JavaScript?",
        options: {
            a: "1true",
            b: "NaN",
            c: "2",
            d: "true1"
        },
        correctoption: "c"
        },
        {
        question: "Which method returns the index of the first match in a string?",
        options: {
            a: "matchIndex()",
            b: "indexOf()",
            c: "find()",
            d: "searchIndex()"
        },
        correctoption: "b"
        },
        {
        question: "Which function is used to serialize a JavaScript object into a JSON string?",
        options: {
            a: "JSON.encode()",
            b: "JSON.convert()",
            c: "JSON.stringify()",
            d: "JSON.parse()"
        },
        correctoption: "c"
        },
        {
        question: "Which JavaScript object allows you to store key-value pairs?",
        options: {
            a: "Map",
            b: "Set",
            c: "List",
            d: "Array"
        },
        correctoption: "a"
        },
        {
        question: "Which of the following is not a JavaScript data type?",
        options: {
            a: "string",
            b: "number",
            c: "float",
            d: "boolean"
        },
        correctoption: "c"
        },
        {
        question: "Which of the following variables is NOT hoisted?",
        options: {
            a: "var",
            b: "let",
            c: "function",
            d: "all are hoisted"
        },
        correctoption: "b"
        },
        {
        question: "What is a pure function?",
        options: {
            a: "A function that accesses global variables",
            b: "A function with no return value",
            c: "A function with no side effects",
            d: "A function that modifies its arguments"
        },
        correctoption: "c"
        },
        {
        question: "How do you check if a variable is an array?",
        options: {
            a: "typeof variable === 'array'",
            b: "variable instanceof Array",
            c: "Array.check(variable)",
            d: "typeof variable == 'object[]'"
        },
        correctoption: "b"
        },
        {
        question: "What does 'this' refer to in a regular function (not strict mode)?",
        options: {
            a: "The function itself",
            b: "The global object",
            c: "undefined",
            d: "The class"
        },
        correctoption: "b"
        },
        {
        question: "Which method is used to remove the first element of an array?",
        options: {
            a: "pop()",
            b: "shift()",
            c: "splice(0,1)",
            d: "remove()"
        },
        correctoption: "b"
        },
        {
        question: "What will this output: console.log(typeof function() {});",
        options: {
            a: "object",
            b: "function",
            c: "method",
            d: "undefined"
        },
        correctoption: "b"
        },
        {
        question: "What does the 'bind' method do in JavaScript?",
        options: {
            a: "Creates a new function with bound arguments",
            b: "Creates a new function with bound 'this'",
            c: "Links two variables together",
            d: "Locks the function from mutation"
        },
        correctoption: "b"
        },
        {
        question: "What will be the output of 'typeof NaN'?",
        options: {
            a: "NaN",
            b: "undefined",
            c: "number",
            d: "object"
        },
        correctoption: "c"
        },
        {
        question: "What is the result of this expression: '[] == ![]'?",
        options: {
            a: "true",
            b: "false",
            c: "TypeError",
            d: "undefined"
        },
        correctoption: "true"
        },
        {
        question: "Which of the following is a side effect of using 'eval()'?",
        options: {
            a: "Performance improvement",
            b: "Security vulnerability",
            c: "Faster parsing",
            d: "Memory optimization"
        },
        correctoption: "b"
        },
        {
        question: "What does the 'arguments' object represent?",
        options: {
            a: "All parameters passed to a function",
            b: "Only named parameters",
            c: "Global arguments",
            d: "Function return values"
        },
        correctoption: "a"
        },
        {
        question: "What will this log? console.log(typeof typeof 1);",
        options: {
            a: "'number'",
            b: "'string'",
            c: "'undefined'",
            d: "'object'"
        },
        correctoption: "b"
        },
        {
        question: "What is the prototype of an array in JavaScript?",
        options: {
            a: "Object",
            b: "Array",
            c: "Function",
            d: "Array.prototype"
        },
        correctoption: "d"
        },
        {
        question: "Which concept does JavaScript use for inheritance?",
        options: {
            a: "Class-based",
            b: "Prototype-based",
            c: "Object-based",
            d: "Inheritance tree"
        },
        correctoption: "b"
        },
        {
        question: "What does 'use strict' do?",
        options: {
            a: "Allows ES6 syntax",
            b: "Disables global variable declarations",
            c: "Enables strict mode, catching common mistakes",
            d: "Improves runtime speed"
        },
        correctoption: "c"
        },
        {
        question: "What is an Immediately Invoked Function Expression (IIFE)?",
        options: {
            a: "A function that runs after 1 second",
            b: "A function that runs once declared",
            c: "A function that returns another function",
            d: "A class constructor"
        },
        correctoption: "b"
        },
        {
        question: "What does the 'new' keyword do?",
        options: {
            a: "Creates a new primitive",
            b: "Creates a new instance and binds this",
            c: "Creates a constant",
            d: "Clones an object"
        },
        correctoption: "b"
        },
        {
        question: "Which event occurs when the DOM is fully loaded?",
        options: {
            a: "onload",
            b: "DOMContentLoaded",
            c: "window.ready",
            d: "rendered"
        },
        correctoption: "b"
        },
        {
        question: "What is a generator in JavaScript?",
        options: {
            a: "Function that executes once",
            b: "Function that returns a stream",
            c: "Function that can pause and resume",
            d: "Async arrow function"
        },
        correctoption: "c"
        },
        {
        question: "What will this output? console.log(1 < 2 < 3);",
        options: {
            a: "true",
            b: "false",
            c: "NaN",
            d: "SyntaxError"
        },
        correctoption: "a"
        },
        {
        question: "What will this output? console.log(3 > 2 > 1);",
        options: {
            a: "true",
            b: "false",
            c: "NaN",
            d: "Error"
        },
        correctoption: "b"
        },
        {
        question: "What is the role of the event loop?",
        options: {
            a: "Executes all code in parallel",
            b: "Handles promises and async operations",
            c: "Blocks synchronous code",
            d: "Executes infinite loops"
        },
        correctoption: "b"
        },
        {
        question: "How can you deep clone an object?",
        options: {
            a: "Object.assign()",
            b: "spread operator",
            c: "JSON.parse(JSON.stringify(obj))",
            d: "obj.clone()"
        },
        correctoption: "c"
        },
        {
        question: "What is a memory leak?",
        options: {
            a: "When memory usage increases quickly",
            b: "When references are never released",
            c: "When RAM overflows",
            d: "When code fails to compile"
        },
        correctoption: "b"
        },
        {
        question: "What does the `setTimeout` function return?",
        options: {
            a: "Nothing",
            b: "Delay in ms",
            c: "Timer ID",
            d: "Promise"
        },
        correctoption: "c"
        },
        {
        question: "What is hoisting?",
        options: {
            a: "Declaring variables only at top",
            b: "Lifting functions and vars to top scope",
            c: "Event bubbling",
            d: "Asynchronous calling"
        },
        correctoption: "b"
        },
        {
        question: "What will this log: console.log(typeof null)?",
        options: {
            a: "null",
            b: "undefined",
            c: "object",
            d: "string"
        },
        correctoption: "c"
        },
        {
        question: "What is the output of: !!false == false",
        options: {
            a: "true",
            b: "false",
            c: "undefined",
            d: "Error"
        },
        correctoption: "a"
        },
        {
        question: "Which feature allows default parameter values?",
        options: {
            a: "ES5",
            b: "ES6",
            c: "ES3",
            d: "None"
        },
        correctoption: "b"
        },
        {
        question: "How can you make a property non-writable?",
        options: {
            a: "writable: false",
            b: "configurable: false",
            c: "Object.seal",
            d: "makeNonWritable()"
        },
        correctoption: "a"
        },
        {
        question: "How do closures retain access to variables?",
        options: {
            a: "Prototype chain",
            b: "Lexical environment",
            c: "Scope chain",
            d: "Call stack"
        },
        correctoption: "b"
        },
        {
        question: "What’s the output: console.log([] + {})",
        options: {
            a: "'[object Object]'",
            b: "'[]{}'",
            c: "'{}[]'",
            d: "'[object Object][object Object]'"
        },
        correctoption: "a"
        },
        {
        question: "Which value is falsy in JavaScript?",
        options: {
            a: "[]",
            b: "{}",
            c: "''",
            d: "'false'"
        },
        correctoption: "c"
        },
        {
        question: "What does 'Object.freeze' do?",
        options: {
            a: "Makes object immutable",
            b: "Deletes object keys",
            c: "Protects only values",
            d: "Throws an error"
        },
        correctoption: "a"
        },
        {
        question: "What will happen here?\nconst a = [1]; a[10] = 2; console.log(a.length);",
        options: {
            a: "2",
            b: "10",
            c: "11",
            d: "undefined"
        },
        correctoption: "c"
        },
        {
        question: "What is the output of console.log(typeof Symbol())?",
        options: {
            a: "symbol",
            b: "object",
            c: "function",
            d: "string"
        },
        correctoption: "a"
        },
        {
        question: "How to detect if a variable is undefined?",
        options: {
            a: "var == null",
            b: "typeof var === 'undefined'",
            c: "var == undefined",
            d: "typeof var == undefined"
        },
        correctoption: "b"
        },
        {
        question: "Which loop is guaranteed to run at least once?",
        options: {
            a: "for",
            b: "while",
            c: "do...while",
            d: "none"
        },
        correctoption: "c"
        },
        {
        question: "What will this output? console.log('5' - 3);",
        options: {
            a: "'2'",
            b: "2",
            c: "53",
            d: "undefined"
        },
        correctoption: "b"
        },
        {
        question: "Which method copies enumerable properties?",
        options: {
            a: "copy()",
            b: "assign()",
            c: "Object.assign()",
            d: "Object.copy()"
        },
        correctoption: "c"
        },
        {
        question: "What is typeof Infinity?",
        options: {
            a: "undefined",
            b: "number",
            c: "object",
            d: "Infinity"
        },
        correctoption: "b"
        },
        {
        question: "What is tail call optimization?",
        options: {
            a: "Recursion that throws",
            b: "Storing return values on the stack",
            c: "Calling function without growing call stack",
            d: "Rewriting recursive functions"
        },
        correctoption: "c"
        },
        {
        question: "What is the result of typeof new Function()?",
        options: {
            a: "object",
            b: "function",
            c: "string",
            d: "undefined"
        },
        correctoption: "b"
        },
        {
        question: "Which keyword creates a block scope?",
        options: {
            a: "var",
            b: "const",
            c: "let",
            d: "Both b and c"
        },
        correctoption: "d"
        },
        {
        question: "Which operator checks both type and value?",
        options: {
            a: "==",
            b: "===",
            c: "=",
            d: "equals"
        },
        correctoption: "b"
        },
        {
        question: "What is a thunk in JavaScript?",
        options: {
            a: "A special loop",
            b: "A function returning another function",
            c: "An object with deferred computation",
            d: "A memory leak"
        },
        correctoption: "b"
        }
    ]
    };
/* =========================
   ELEMENTS
========================= */

const language =
document.querySelector("#language");

const startQuiz =
document.querySelector("#startQuiz");

const question =
document.querySelector("#question");

const a =
document.querySelector("#a");

const b =
document.querySelector("#b");

const c =
document.querySelector("#c");

const d =
document.querySelector("#d");

const submit =
document.querySelector("#submit");

const score =
document.querySelector("#score");

const reset =
document.querySelector("#reset");

const result =
document.querySelector("#result");

/* =========================
   VARIABLES
========================= */

let currentQuiz = null;

let currentQuestion = 0;

let totalScore = 0;

let selectedAnswer = null;

let randomQuestions = [];

/* =========================
   GENERATE RANDOM QUESTIONS
========================= */

function generateRandomQuestions(total) {

    randomQuestions = [];

    while (
        randomQuestions.length < total
    ) {

        const random =
        Math.floor(
        Math.random() *
        currentQuiz.data.length
        );

        if (
            !randomQuestions.includes(random)
        ) {

            randomQuestions.push(random);
        }
    }
}

/* =========================
   START QUIZ
========================= */

startQuiz.onclick = function () {

    const selectedLanguage =
    language.value;

    if (selectedLanguage === "") {

        alert(
        "Please select language"
        );

        return;
    }

    if (selectedLanguage === "html") {

        currentQuiz = htmlQuiz;
    }

    if (selectedLanguage === "css") {

        currentQuiz = cssQuiz;
    }

    if (selectedLanguage === "java") {

        currentQuiz = javaQuiz;
    }

    if (selectedLanguage === "javascript") {

        currentQuiz = jsQuiz;
    }

    currentQuestion = 0;

    totalScore = 0;

    selectedAnswer = null;

    result.textContent = "";

    a.style.display = "block";
    b.style.display = "block";
    c.style.display = "block";
    d.style.display = "block";

    submit.style.display =
    "inline-block";

    generateRandomQuestions(10);

    showQuestion();
};

/* =========================
   SHOW QUESTION
========================= */

function showQuestion() {

    if (currentQuestion >= 10) {

        question.textContent =
        "Quiz Ended";

        result.textContent =
        `Your Score is ${totalScore} out of 10`;

        a.style.display = "none";
        b.style.display = "none";
        c.style.display = "none";
        d.style.display = "none";

        submit.style.display =
        "none";

        return;
    }

    const currentIndex =
    randomQuestions[currentQuestion];

    const currentData =
    currentQuiz.data[currentIndex];

    question.textContent =
    `Q${currentQuestion + 1}: ${currentData.question}`;

    a.textContent =
    `A) ${currentData.options.a}`;

    b.textContent =
    `B) ${currentData.options.b}`;

    c.textContent =
    `C) ${currentData.options.c}`;

    d.textContent =
    `D) ${currentData.options.d}`;

    selectedAnswer = null;

    const options =
    [a, b, c, d];

    for (
        let i = 0;
        i < options.length;
        i++
    ) {

        options[i].style.background =
        "";
    }
}

/* =========================
   SELECT OPTION
========================= */

function selectOption(option) {

    selectedAnswer = option;

    const options =
    [a, b, c, d];

    for (
        let i = 0;
        i < options.length;
        i++
    ) {

        options[i].style.background =
        "";
    }

    if (option === "a") {

        a.style.background =
        "lightblue";
    }

    if (option === "b") {

        b.style.background =
        "lightblue";
    }

    if (option === "c") {

        c.style.background =
        "lightblue";
    }

    if (option === "d") {

        d.style.background =
        "lightblue";
    }
}

/* =========================
   OPTION EVENTS
========================= */

a.onclick =
() => selectOption("a");

b.onclick =
() => selectOption("b");

c.onclick =
() => selectOption("c");

d.onclick =
() => selectOption("d");

/* =========================
   SUBMIT ANSWER
========================= */

submit.onclick = function () {

    if (selectedAnswer === null) {

        alert(
        "Please select option"
        );

        return;
    }

    const currentIndex =
    randomQuestions[currentQuestion];

    if (
        selectedAnswer ===
        currentQuiz.data[currentIndex]
        .correctoption
    ) {

        totalScore++;
    }

    currentQuestion++;

    showQuestion();
};

/* =========================
   SCORE BUTTON
========================= */

score.onclick = function () {

    result.textContent =
    `Current Score: ${totalScore}`;
};

/* =========================
   RESET QUIZ
========================= */

reset.onclick = function () {

    if (
        currentQuestion > 0 &&
        currentQuestion < 10
    ) {

        alert(
        "You cannot reset during quiz"
        );

        return;
    }

    currentQuestion = 0;

    totalScore = 0;

    selectedAnswer = null;

    result.textContent = "";

    question.textContent =
    "Question:";

    a.style.display = "block";
    b.style.display = "block";
    c.style.display = "block";
    d.style.display = "block";

    submit.style.display =
    "inline-block";

    const options =
    [a, b, c, d];

    for (
        let i = 0;
        i < options.length;
        i++
    ) {

        options[i].style.background =
        "";
    }
};