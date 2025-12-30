const ImageKit = require('imagekit');
const { default: mongoose } = require('mongoose');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY, 
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT 
}); 

function uploadFile(file) {
    return new Promise((res, rej) => {
        imagekit.upload({
            file: file.buffer.toString("base64"),
            fileName:file.originalname || `${new mongoose.Types.ObjectId().toString()}.mp3`,
            folder: 'Moodyplayer_songs'
        }, (err, result) => {
            if (err) {
                rej(err);
            } else {
                res(result);
            }
        });
    });
}

module.exports = uploadFile