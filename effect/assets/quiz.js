/* ============================================================
   Reusable quiz component — retrieval practice with instant,
   per-question feedback and a running score.

   Usage in a lesson/reference HTML file:

     <div class="quiz" data-quiz></div>
     <script type="application/json" data-quiz-data>
       {
         "questions": [
           {
             "q": "Question text",
             "options": ["A option", "B option", "C option", "D option"],
             "answer": 1,
             "why": "Why the right answer is right (and the others are not)."
           }
         ]
       }
     </script>
     <script src="../assets/quiz.js" defer></script>

   Rules honoured here: option order is whatever the author wrote
   (lessons are responsible for equal-length options and varied
   answer positions), each question locks after one attempt, and
   "show answer" is always available for the stuck learner.
   ============================================================ */
(function () {
  "use strict"

  function el(tag, cls, text) {
    const node = document.createElement(tag)
    if (cls) node.className = cls
    if (text !== undefined) node.textContent = text
    return node
  }

  function render(mount, data) {
    const questions = data.questions || []
    let correctCount = 0
    let answeredCount = 0

    const scoreLine = el("div", "quiz-score")
    mount.appendChild(scoreLine)
    const updateScore = () => {
      scoreLine.textContent = answeredCount === 0
        ? "Answer all questions to see your score."
        : `Score: ${correctCount} / ${questions.length} — answers are locked in.`
    }
    updateScore()

    questions.forEach((question, qIndex) => {
      const item = el("div", "quiz-item")
      const qText = el("p", "quiz-q")
      qText.appendChild(el("span", "qnum", `Q${qIndex + 1}`))
      qText.appendChild(document.createTextNode(question.q))
      item.appendChild(qText)

      const opts = el("div", "quiz-opts")
      const buttons = []

      const lock = (picked, revealed) => {
        if (item.classList.contains("answered")) return
        item.classList.add("answered")
        buttons.forEach(({ node, index }) => {
          node.disabled = true
          if (index === question.answer) {
            node.classList.add(index === picked ? "picked-correct" : "reveal-correct")
          } else if (index === picked) {
            node.classList.add("picked-wrong")
          }
        })
        const status = revealed
          ? "Answer revealed."
          : picked === question.answer
            ? "Correct."
            : "Not quite — the highlighted option is correct."
        item.appendChild(el("div", "quiz-status", status))
        answeredCount += 1
        if (picked === question.answer) correctCount += 1
        updateScore()
      }

      question.options.forEach((option, index) => {
        const btn = el("button", "quiz-opt")
        btn.type = "button"
        btn.appendChild(el("span", "letter", String.fromCharCode(65 + index)))
        btn.appendChild(document.createTextNode(option))
        btn.addEventListener("click", () => lock(index, false))
        buttons.push({ node: btn, index })
        opts.appendChild(btn)
      })
      item.appendChild(opts)

      const why = el("div", "quiz-why")
      why.textContent = question.why
      item.appendChild(why)

      const reveal = el("button", "quiz-reveal")
      reveal.type = "button"
      reveal.textContent = "show answer"
      reveal.style.cssText =
        "margin-top:.5rem;font-family:var(--sans);font-size:.72rem;color:var(--faint);" +
        "background:none;border:none;padding:0;cursor:pointer;text-decoration:underline"
      reveal.addEventListener("click", () => {
        reveal.remove()
        lock(-1, true)
      })
      item.appendChild(reveal)

      mount.appendChild(item)
    })
  }

  function init() {
    const mount = document.querySelector("[data-quiz]")
    const dataNode = document.querySelector("[data-quiz-data]")
    if (!mount || !dataNode) return
    try {
      render(mount, JSON.parse(dataNode.textContent))
    } catch (error) {
      mount.appendChild(el("p", null, "Quiz failed to load: " + error.message))
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init)
  } else {
    init()
  }
})();