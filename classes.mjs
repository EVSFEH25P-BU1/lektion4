const obj = {
  name: "Ironman",
  age: 45,
};

/*



*/

const post = {
  title: "",
  content: "",
  image: "",
  comments: [],
};

const post2 = {
  title: "",
  content: "",
  image: "",
  comments: [],
  numberOfDoors: 4,
};

class Post {
  constructor(title, content, image, comments) {
    this.title = title;
    this.content = content;
    this.image = image;
    this.comments = comments;
  }

  print() {
    console.log(this.title);
  }
}

const post3 = new Post("Jag badade igår!", "Det var kul!", "ebiu", []);
const post4 = new Post(
  "Programmering är kul!",
  "Jag lär mig JavaScript just nu!",
  "ebiu",
  []
);

post3.print();

console.log(post3);
