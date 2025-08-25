import { auth } from './firebase';
     import './App.css';
     
     function App() {
       console.log('Firebase Auth:', auth);
       return (
         <div>
           <h1>Frontend Mastery Tracker</h1>
           <p>Firebase is set up!</p>
         </div>
       );
     }
     export default App;