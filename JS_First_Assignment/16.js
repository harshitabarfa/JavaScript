function outerFunction() {
    console.log("Outer function");

    function innerFunction() {
        console.log("Inner function");
    }

    innerFunction();
}

outerFunction();