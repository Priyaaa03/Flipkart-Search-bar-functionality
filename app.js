// this function by itself will make an api call on every key stroke. on key up makes sure the function is called once finger is lifted from teh key
//this is not really efficient and can causse performance issue if user types really fast

let counter = 0;
const searchFunction =()=> {
  console.log("searching...", ++counter);
}


// we would want that a function should call after user has stopped typing for a certain amount of time.
//THIS IS CALLED DEBOUNCING
// so we need a function which will take up the actual function and the delay time as parameters 
// and then return a new function which will be called after the delay time has passed since the last time it was called.
// also we want to make sure the timer starts once the user stops writing an dif aother key is stroked then timer should reset 

const debounceFunc = (func, delay) => {
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout( () => {
            searchFunction.apply(this, args);
        }, delay)
    }
}

const solutionFunc = debounceFunc(searchFunction, 500);
