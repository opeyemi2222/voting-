let apcDisplayVoteCount = document.getElementById("apcDisplayVoteCount");
let pdpDisplayVoteCount = document.getElementById("pdpDisplayVoteCount");
let accordDisplayVoteCount = document.getElementById("accordDisplayVoteCount");

let apcVoteBtn = document.getElementsByClassName("apvVoteBtn");

let apcVoteCount = 0;
let pdpVoteCount = 0;
let accordVoteCount = 0;

function incrementApcVote() {
  apcVoteCount++;
  return (apcDisplayVoteCount.innerHTML = apcVoteCount);
}

apcVoteBtn[0].addEventListener("click", incrementApcVote);


             //   pdp party vote button
function incrementPdpVote() {
  pdpVoteCount++;
  return (pdpDisplayVoteCount.innerHTML = pdpVoteCount);
}

                
let pdpVoteBtn = document.getElementsByClassName("pdpVote-btn");
pdpVoteBtn[0].addEventListener("click", incrementPdpVote);


    //   accord party vote button
function incrementAccordVote() {
  accordVoteCount++;
  return (accordDisplayVoteCount.innerHTML = accordVoteCount);
}

                
let accordVoteBtn = document.getElementsByClassName("accordVote-btn");
accordVoteBtn[0].addEventListener("click", incrementAccordVote);
function incrementApcVote() {
  apcVoteCount++;
  return (apcDisplayVoteCount.innerHTML = apcVoteCount);
}

apcVoteBtn[0].addEventListener("click", incrementApcVote);


// fisrt party to reach 2o votes wins and should disable other buttons and the winning party should be highlighted as the winner.
// if (condition)