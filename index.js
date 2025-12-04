//step 1: Require the modules we need.
const fs = require("fs");
const http = require("http");

// Read templates ONCE when server starts (not on every request)
const tempOverview = fs.readFileSync("./templates/template-overview.html", "utf-8");
const tempCard = fs.readFileSync("./templates/template-card.html", "utf-8");

//step 2: These next line reads our data.json file, then converts it from text into a JavaScript object.
const data = fs.readFileSync("./dev-data/data.json", "utf-8");
const dataObj = JSON.parse(data);

//Replaces all placeholders with real data...Returns the filled-in HTML
const replaceTemplate = (temp, person) => {
  let output = temp.replace(/{%NAME%}/g, person.name);
  output = output.replace(/{%AGE%}/g, person.age);
  output = output.replace(/{%LOCATION%}/g, person.location);
  output = output.replace(/{%HOBBIES%}/g, person.hobbies);
  output = output.replace(/{%FAVORITEFOOD%}/g, person.favoriteFood);
  output = output.replace(/{%TRIBALMARK%}/g, person.tribalMark ? "Yes" : "No");
  return output;
};

//step 3a: Creating the server
const server = http.createServer((req, res) => {
  const pathname = req.url;

  //step 4: This displays a welcome message when you're in the homepage
  if (pathname === "/" || pathname === "/overview") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end(tempOverview);
  } else if (pathname === "/api") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
    //This part displays the data in your JSON if they visit your API
  } else if (pathname === "/about") {
    res.writeHead(200, { "content-type": "text/html" });

    const cardsHTML = dataObj.map((person) => replaceTemplate(tempCard, person)).join(""); //This loops through all people and create cards

    const output = `
      <html>
        <head><title>About Us</title></head>
        <body>
          <h1>Meet the Team</h1>
          ${cardsHTML}
        </body>
      </html>
    `;

    res.end(output);
    // What this does is; it creates an html page using your json data. Then shows your name, age, and other info.
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>Page Not Found!</h1>");
  }
});

//step 3b: Listening on port 8080
server.listen(8080, "127.0.0.1", () => {
  console.log("Server is running on port 8080");
});
