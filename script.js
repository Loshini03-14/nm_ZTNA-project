function openLogin() {
    document.getElementById('loginModal').style.display = 'flex';
}

window.onclick = function(event) {
    let modal = document.getElementById('loginModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function simulateZTNA() {
    const user = document.getElementById('user').value;
    const msg = document.getElementById('statusMsg');
    
    if(user === "admin") {
        msg.innerText = "Analyzing Behavior... Trust Score: 98%. Redirecting...";
        msg.style.color = "#00ff00";
        
        setTimeout(() => {
            document.getElementById('loginModal').style.display = 'none';
            alert("Access Granted to Secure Enterprise Applications!");
            document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
        }, 2000);
    } else {
        msg.innerText = "Access Denied: AIUP Identity Mismatch.";
        msg.style.color = "#ff4b2b";
    }
}