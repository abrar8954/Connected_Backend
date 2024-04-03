const admin = require('firebase-admin')
const express = require('express')
require("dotenv").config();

const app = express()
const port = process.env.PORT || 3000

var serviceAccount = require("./connectedapp-2d030-firebase-adminsdk-1is2a-d7004835e7.json");

app.use(express.json())
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: "gs://connectedapp-2d030.appspot.com"
});

// Get Firestore reference
// const firestore = admin.firestore();
// const auth = admin.auth();

var bucket = admin.storage().bucket();

app.post('/uploadStatus-data', async (req, res) => {
    console.log('req.body: ', req.body)

    async function uploadFileToStorage() {
        try {


            await bucket.upload('./testimg/test.jpg', {
                destination: `status/${req.body.phoneNumber}/${req.body.pushId}`,
                contentType: 'image/jpeg'
            })

            const file = bucket.file(`status/${req.body.phoneNumber}/${req.body.pushId}`);
            // Get the download URL
            const [url] = await file.getSignedUrl({
                action: 'read',
                expires: '03-10-2024', // Specify expiration date
            });

            // Add the URL to Firestore
            await admin.firestore().collection("status").add({
                status: url,
                name: req.body.displayName,
                phoneNumber: req.body.phoneNumber,
                photoURL: req.body.photoURL,
                seen: false,
                type: req.body.type,
                timestamp: req.body.timestamp,
                currentSeen: false,
                statusSeenFriends: req.body.statusSeenFriends,
            });

            console.log('Status has been Uploaded');

            res.status(200).json({ message: 'Data received successfully' });

        } catch (error) {

            console.log('Error:', error);
        }
    }


    uploadFileToStorage();


})


app.listen(port, () => {
    console.log("status data");
    console.log('server running', port)
})