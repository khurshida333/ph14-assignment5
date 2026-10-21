function matchWinner(teamAGoals, teamBGoals) {
    if(typeof teamAGoals !== 'number' || typeof teamBGoals !== 'number' ||  Number.isNaN(teamAGoals) ||
    Number.isNaN(teamBGoals)) {
        return "Invalid";
    }
    
    if(teamAGoals > teamBGoals) {
        return "Team A Won";
    } else if(teamBGoals > teamAGoals) {
        return "Team B Won";
    } else {
        return "Draw";
    }
}
// matchWinner(2, 1);    // "Team A Won"
// matchWinner(1, 3);    // "Team B Won"
// matchWinner(2, 2);    // "Draw"
// matchWinner("3", 2);  // "Invalid"

// console.log(matchWinner(2, 1));    // "Team A Won"
// console.log(matchWinner(1, 3));    // "Team B Won"
// console.log(matchWinner(2, 2));
// console.log(matchWinner("3", 2));  // "Invalid"