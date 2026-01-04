const questions = [
    "What exciting things have you done so far this week?",
    "How long has your family lived in your current home?",
    "Who is the most interesting person you have ever met?",
    "What's the best movie you have watched since the year started?",
    "How many times have you traveled to another city by yourself?",
    "What is the strangest food you have ever tasted?",
    "How has your life changed since you started middle school?",
    "What has been your favorite school project so far?",
    "Where have you been on vacation that you never want to leave?",
    "How long has your best friend known you?",
    "What new hobby have you started recently?",
    "How many books have you read since the beginning of the year?",
    "What is the most beautiful place you have ever visited?",
    "How long have you been interested in your favorite music band?",
    "What have you learned in English class that you find most useful?",
    "Who have you talked to today that made you laugh?",
    "What has been the most difficult thing you've ever learned?",
    "How many different sports have you tried since you were little?",
    "What is the coolest thing you have already achieved this year?",
    "Where have you hidden something you never want anyone to find?",
    "How long have you had your favorite possession?",
    "What has your favorite teacher taught you so far?",
    "How many times have you broken a rule and got caught?",
    "What's the most unusual dream you've ever had?",
    "How long has your favorite YouTuber been making videos?",
    "What have you done today that made you proud of yourself?",
    "Where have you seen the most amazing sunset of your life?",
    "How many states or provinces have you visited so far?",
    "What has been the best gift you have ever received?",
    "How has your neighborhood changed since you were five?",
    "What kind of music have you listened to lately?",
    "How many times have you seen your favorite movie?",
    "What has been the funniest thing to happen in your class this week?",
    "Where have you traveled to that felt like a different world?",
    "How long have you known how to use a computer?",
    "What is the most expensive thing you have ever bought with your own money?",
    "How many photos have you taken since this morning?",
    "What has been the most exciting thing to happen to you recently?",
    "Where have you lost something that you never found again?",
    "How long has your favorite pet been part of your family?",
    "What have your parents already told you to do today?",
    "How many hours have you spent on your phone since you woke up?",
    "What's the most delicious meal you've eaten since last Sunday?",
    "Where have you been that you would love to visit again?",
    "How long have you been a fan of your favorite sports team?",
    "What have you already finished that was on your to-do list?",
    "How many times have you performed in front of other people?",
    "What has been the most surprising news you've heard lately?",
    "Where have you spent the most time hanging out with friends?",
    "What have you dreamed about since you last fell asleep?"
];

const card = document.getElementById('questionCard');
const spinBtn = document.getElementById('spinBtn');
const questionText = document.getElementById('questionText');

let isSpinning = false;
let lastIndex = -1;

function getRandomQuestion() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * questions.length);
    } while (newIndex === lastIndex);

    lastIndex = newIndex;
    return questions[newIndex];
}

function toggleSpin() {
    if (!isSpinning) {
        // Start Spinning
        isSpinning = true;
        spinBtn.textContent = 'STOP';
        spinBtn.classList.add('stopping');
        card.classList.add('spinning');
        card.classList.remove('is-flipped');
    } else {
        // Stop Spinning
        isSpinning = false;
        spinBtn.textContent = 'SPIN';
        spinBtn.classList.remove('stopping');
        card.classList.remove('spinning');

        // Reveal question
        const question = getRandomQuestion();
        questionText.textContent = question;

        // Short delay for the "stop" feel before flipping
        setTimeout(() => {
            card.classList.add('is-flipped');
        }, 100);
    }
}

spinBtn.addEventListener('click', toggleSpin);

// Allow clicking the card to spin it back or reset if it's flipped
card.addEventListener('click', () => {
    if (card.classList.contains('is-flipped') && !isSpinning) {
        card.classList.remove('is-flipped');
    }
});
