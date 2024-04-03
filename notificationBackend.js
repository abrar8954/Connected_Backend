const admin = require('firebase-admin')
const express = require('express')
require("dotenv").config();
const app = express()
const port = process.env.PORT || 3000

var serviceAccount = require("./connectedapp-2d030-firebase-adminsdk-1is2a-4fbb41bd27.json");
// var serviceAccount = {
//     "type": process.env.type,
//     "project_id": process.env.project_id,
//     "private_key_id": process.env.private_key_id,
//     "private_key": process.env.private_key,
//     "client_email": process.env.client_email,
//     "client_id": process.env.client_id,
//     "auth_uri": process.env.auth_uri,
//     "token_uri": process.env.token_uri,
//     "auth_provider_x509_cert_url": process.env.auth_provider_x509_cert_url,
//     "client_x509_cert_url": process.env.client_x509_cert_url,
//     "universe_domain": process.env.universe_domain

// };

app.use(express.json())
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

app.post('/send-noti', (req, res) => {
    console.log('req.body: ', req.body)
    let message;
    // if (req.body.type == 'chat') {
        message = {
            // tokens: [req.body.token],
            token: req.body.token,
            // priority: 'high',
            data: {
                title: req.body.name,
                body: req.body.msg,
                largeIcon: req.body.image,
                number: req.body.id,
                uid: req.body.uid,
                type: req.body.type

            },
            android: {
                priority: 'high', // Android priority
            },
            // apns: {
            //     payload: {
            //         aps: {
            //             priority: 'high',
            //         },
            //     },
            //     headers: {
            //         'apns-push-type': 'background',
            //         'apns-priority': '5',
            //         'apns-topic': '', // your app bundle identifier
            //     },
            // },
            // notification: {
            //     title: req.body.name,
            //     body: req.body.msg,
            //     imageUrl: req.body.image,
            //     // number: req.body.id,
            //     // uid: req.body.uid,
            // },
            // apns: {
            //     headers: {
            //         'apns-priority': '5',
            //     },
            //     payload: {
            //         aps: {
            //             category: 'NEW_MESSAGE_CATEGORY',
            //         },
            //     },
            // },

        }
    // } else {
    //     message = {
    //         // tokens: [req.body.token],
    //         token: req.body.token,
    //         // priority: 'high',
    //         data: {
    //             title: req.body.name,
    //             body: req.body.msg,
    //             largeIcon: req.body.image,
    //             number: req.body.id,
    //             uid: req.body.uid,

    //         },
    //         android: {
    //             priority: 'high', // Android priority
    //         },
           

    //     }
    // }


    admin.messaging().send(message).then(res => {
        console.log('send success')
    }).catch(err => {
        console.log(err)
    })
})

app.listen(port, () => {
    console.log('server running', port)
})