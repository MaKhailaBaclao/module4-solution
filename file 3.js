(function (window) {
  // STEP 6: Create an object, 'byeSpeaker' to which you will attach
  // the method called 'speak'.
  var byeSpeaker = {};

  // STEP 7: Put the word "Good Bye" inside this variable
  var speakWord = "Good Bye";

  // STEP 8: Create a method called 'speak' for the byeSpeaker object
  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // STEP 9: Expose the 'byeSpeaker' object to the global scope
  window.byeSpeaker = byeSpeaker;
})(window);
