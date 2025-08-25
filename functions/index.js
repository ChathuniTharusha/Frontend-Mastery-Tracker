const functions = require('firebase-functions');
     const admin = require('firebase-admin');
     
     admin.initializeApp();
     
     exports.setAdmin = functions.https.onCall(async (data, context) => {
       const uid = data.uid;
       if (!context.auth || !context.auth.token.isAdmin) {
         throw new functions.https.HttpsError('permission-denied', 'Only admins can assign admin roles.');
       }
       try {
         await admin.auth().setCustomUserClaims(uid, { isAdmin: true });
         return { message: `Admin role assigned to UID: ${uid}` };
       } catch (error) {
         throw new functions.https.HttpsError('internal', 'Failed to set admin role: ' + error.message);
       }
     });