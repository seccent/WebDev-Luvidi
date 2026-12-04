const typingElements = document.getElementsByClassName("typing");

for (const typingElement of typingElements) {
    const text = typingElement.textContent;

    typingElement.textContent = "";

    let index = 0;

    function type() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 60);
        } else {
            typingElement.style.borderRight = "none";
        }
    }

    window.addEventListener("DOMContentLoaded", type);
}