function changeBorderColor() {
    const allBobs = document.querySelectorAll('.insta-img');

    allBobs.forEach((bob) => {
        bob.addEventListener("click", function () {
            allBobs.forEach((item) => {
                item.classList.remove('color-white');
            })
            bob.classList.add('color-white');
        })
    })
}

changeBorderColor();