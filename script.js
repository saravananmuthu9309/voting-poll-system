let pollData = JSON.parse(localStorage.getItem('poll')) || null;

function startPoll() {
    const q = document.getElementById('poll-q').value;
    const opts = Array.from(document.querySelectorAll('.opt'))
                      .map(i => ({ text: i.value, votes: 0 }))
                      .filter(o => o.text !== "");

    if (!q || opts.length < 2) return alert("Fill in the question and 2 options!");

    pollData = { question: q, options: opts };
    localStorage.setItem('poll', JSON.stringify(pollData));
    updateUI();
}

function handleVote() {
    const selected = document.querySelector('input[name="p-opt"]:checked');
    if (!selected) return alert("Select an option!");

    pollData.options[selected.value].votes++;
    localStorage.setItem('poll', JSON.stringify(pollData));
    localStorage.setItem('voted', 'true');
    updateUI();
}

function updateUI() {
    if (!pollData) return;

    if (localStorage.getItem('voted')) {
        showResults();
    } else {
        showVoteScreen();
    }
}

function showVoteScreen() {
    document.getElementById('create-area').style.display = 'none';
    document.getElementById('vote-area').style.display = 'block';
    document.getElementById('display-q').innerText = pollData.question;
    document.getElementById('vote-options').innerHTML = pollData.options.map((o, i) => 
        `<label><input type="radio" name="p-opt" value="${i}"> ${o.text}</label>`
    ).join('<br>');
}

function showResults() {
    document.getElementById('vote-area').style.display = 'none';
    document.getElementById('result-area').style.display = 'block';
    const total = pollData.options.reduce((s, o) => s + o.votes, 0);
    
    document.getElementById('results-list').innerHTML = pollData.options.map(o => {
        const per = total === 0 ? 0 : Math.round((o.votes / total) * 100);
        return `<p>${o.text}: ${per}%</p><div class="bar"><div style="width:${per}%"></div></div>`;
    }).join('');
}

function resetAll() {
    localStorage.clear();
    location.reload();
}

// Check if a poll already exists on load
if (pollData) updateUI();