const bookFaqItems = document.querySelectorAll('.book-faq-item');

bookFaqItems.forEach(item => {
    const question = item.querySelector('.book-faq-question');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items
        bookFaqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        if (isActive) {
            item.classList.remove('active');
        } else {
            item.classList.add('active');
        }
    });
});


// document.getElementById('contactBookForm').addEventListener('submit', function (e) {
//     e.preventDefault();
//     alert('Message sent successfully!');
//     this.reset();
// });





// const faqItems = document.querySelectorAll('.faq-item');

// faqItems.forEach(item => {
//     const question = item.querySelector('.faq-question');

//     question.addEventListener('click', () => {
//         const isActive = item.classList.contains('active');

//         // Close all other items
//         faqItems.forEach(otherItem => {
//             if (otherItem !== item) {
//                 otherItem.classList.remove('active');
//             }
//         });

//         // Toggle current item
//         if (isActive) {
//             item.classList.remove('active');
//         } else {
//             item.classList.add('active');
//         }
//     });
// });