function dt(value) {
    return `[data-testid="${value}"]`;
}

const clipboardIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
  <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/>
  <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>
</svg>
`;

const clipboardCheckIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
  <path fill-rule="evenodd" d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0"/>
  <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z"/>
  <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"/>
</svg>
`;

function readQuestions() {
    const questions = document.querySelectorAll(dt("feedback-container"));
    let output = "";
    for (const question of questions ) {
        output += "QUESTÃO " + question.querySelector(dt("badge-box")).textContent + ":\n";
        output += question.querySelector(dt("question-typography")).textContent.replaceAll("\\n", "\n") + "\n\n";
        
        const alternatives = question.querySelectorAll('button[data-testid^="alternative-"]');

        for (const alternative of alternatives) {
            output += alternative.querySelector("small").textContent + ". ";
            output += alternative.querySelector(dt("question-typography")).textContent;
            if (alternative.querySelector(dt("circle-letter")).getAttribute("color") == "green") {
                output += " (ALTERNATIVA CORRETA)";
            }
            output += "\n";
        }
        output += "\n"
        output += "Gabarito Comentado: \n";
        output += question.querySelector(dt("info-box")).querySelector(dt("question-typography")).textContent;
        output += "\n\n";
    }
    return output;
}

const button = document.createElement("button");

button.className = "copy-estacio-button";
button.type = "button";
button.ariaLabel = "Copiar lista de exercicios";
button.innerHTML = clipboardIcon;
document.body.appendChild(button);


button.addEventListener("click", async () => {
    button.innerHTML = clipboardCheckIcon;

    try {
        const output = readQuestions();
        await navigator.clipboard.writeText(output);
    } catch (error) {
        console.error("copy-estacio-list: failed to copy questions", error);
    }
});
