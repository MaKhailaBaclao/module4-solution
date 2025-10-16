(function (window) {
  // STEP 2: Create an object, 'helloSpeaker' to which you will attach
  // the method called 'speak'.
  var helloSpeaker = {};

  // STEP 3: Put the word "Hello" inside this variable
  var speakWord = "Hello";

  // STEP 4: Create a method called 'speak' for the helloSpeaker object
  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // STEP 5: Expose the 'helloSpeaker' object to the global scope
  window.helloSpeaker = helloSpeaker;
})(window);
