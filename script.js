// console.log("Hii");

// let array = document.querySelectorAll(".faqbox");
// console.log(array);
// console.log(array[0]);

// fq1.addEventListener("click", () => {
//     console.log("CLICKED 1");
//     rotation += 45;
//     sq1.style.transform = `rotate(${rotation}deg)`;
//     if (aq1.hidden == true) {
//         aq1.hidden = false;
//     }
//     else {
//         aq1.hidden = true;
//     }
// })


let rotation = 0;
document.addEventListener("DOMContentLoaded", function () {
    const faqBoxes = document.querySelectorAll('.faqbox');

    faqBoxes.forEach(function (box) {
        box.addEventListener('click', function () {
            // Get the numerical part of the ID and prepend 'aq'
            const idNumber = this.id.slice(2);
            console.log(idNumber);
            const answer = document.getElementById('aq' + idNumber);

            
            // Toggle the hidden attribute
            if (answer.hasAttribute('hidden')) {
                answer.removeAttribute('hidden');
            } else {
                answer.setAttribute('hidden', true);
            }


            const symbol = document.getElementById('sq' + idNumber);
            rotation += 45;
            symbol.style.transform = `rotate(${rotation}deg)`;
        });
    });
});

