const roles = ["Java Developer", "Spring Boot Developer", "Backend Engineer"];
let i = 0, j = 0;
let current = "";
let deleting = false;

function type() {
  if (i < roles.length) {
    if (!deleting && j <= roles[i].length) {
      current = roles[i].substring(0, j++);
    } else if (deleting && j >= 0) {
      current = roles[i].substring(0, j--);
    }

    document.getElementById("typing").innerText = current;

    if (j === roles[i].length) deleting = true;
    if (j === 0) {
      deleting = false;
      i++;
    }
  }

  setTimeout(type, 120);
}

type();