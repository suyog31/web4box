document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.display = "grid";
document.body.style.height = "100vh";
document.body.style.backgroundColor = "white";
document.body.style.gridTemplateColumns = "1fr 1fr";
document.body.style.gridTemplateRows = "1fr 1fr";

const boxes = [];
for (let i = 0; i < 4; i++) {
    const box = document.createElement('div');
    box.style.border = '2px solid black';
    box.style.backgroundColor = 'white';
    box.style.display = 'flex';
    box.style.justifyContent = 'center';
    box.style.alignItems = 'center';
    box.style.fontSize = '50px';
    box.id = 'box' + (i + 1);
    document.body.appendChild(box);
    boxes.push(box);
}

const Colors = ["violet", "indigo", "pink", "green"];
const Texts = ["welcome to box1", "Now we are in box2", "we reached box3", "finally reached the last box"];

boxes.forEach((box, i) => {
    box.addEventListener('mouseenter', () => {
        box.style.backgroundColor = Colors[i];
        box.textContent = Texts[i];
    });
    box.addEventListener('mouseleave', () => {
        box.style.backgroundColor = 'white';
        box.textContent = '';
    });
});

