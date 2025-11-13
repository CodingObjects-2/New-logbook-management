importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

firebase.initializeApp({
   
    //apiKey: "AIzaSyCeyROtDwJGYXXTosUCjF1eoxt2cXkV--U",
    //authDomain: "demotestproject-d57fe.firebaseapp.com",
    //projectId: "demotestproject-d57fe",
    //storageBucket: "demotestproject-d57fe.appspot.com",
    //messagingSenderId: "745170195523",
    //appId: "1:745170195523:web:d5d9f5b3f5d0eaa80370f6",
    //measurementId: "G-9H3Q9FME5R"
    apiKey: "AIzaSyC3U4Wo3SXzHeokNRxrkPhKJRmplvSuCWI",
    authDomain: "test-c48d9.firebaseapp.com",
    projectId: "test-c48d9",
    storageBucket: "test-c48d9.appspot.com",
    messagingSenderId: "864378438670",
    appId: "1:864378438670:web:7da7138d529764d6bfa85f",
    measurementId: "G-TH5CHWKFSN"
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
    console.log(
        '[firebase-messaging-sw.js] Received background message ',
        payload
    );
    // Customize notification here
    //const notificationTitle = 'Background Message Title';
    //const notificationOptions = {
    //    body: 'Background Message body.',
    //    icon: '/firebase-logo.png'
    //};

    //self.registration.showNotification(notificationTitle, notificationOptions);
});